# Local / CI Feedback Loop Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Split the verify gate into a fast local path and a strict CI path so that 8 GB RAM machines never OOM during routine development.

**Architecture:** Five I/O-heavy drift-detection checks move from `checkTasks` into a new `ciOnlyCheckTasks` array in `tasks.ts`; a new `verify-ci.ts` script concatenates both arrays and replaces `npm run verify` in CI. Git hooks enforce the right tier automatically: `check:fast` on commit, `verify:changed` on push.

**Tech Stack:** TypeScript (`scripts/lib/tasks.ts`), Vitest, `simple-git-hooks` ^2.11.0, GitHub Actions YAML.

---

## File Map

| File | Action | Purpose |
|------|--------|---------|
| `.npmrc` | Create | Cap Node V8 heap to 512 MB per process |
| `scripts/lib/tasks.ts` | Modify | Extract `ciOnlyCheckTasks`; fix `contentCheckTasks` source pool |
| `tests/scripts/tasks.test.ts` | Create | Contract tests for the new arrays |
| `scripts/verify-ci.ts` | Create | CI gate: `checkTasks + ciOnlyCheckTasks` |
| `package.json` | Modify | Add `verify:ci` script, `simple-git-hooks` dep + config, `prepare` script |
| `tools/automation-registry.yml` | Modify | Register `script:verify-ci` |
| `.github/workflows/verify.yml` | Modify | Run `verify:ci` instead of `verify` |
| `docs/verify-gate.md` | Modify | Document the new split |

---

## Task 1: Node memory cap

**Files:**
- Create: `.npmrc`

- [ ] **Step 1: Create `.npmrc`**

```ini
node-options=--max-old-space-size=512
```

- [ ] **Step 2: Verify it doesn't break a fast check**

```bash
npm run check:fast
```

Expected: all tasks pass (exit 0).

- [ ] **Step 3: Commit**

```bash
git add .npmrc
git commit -m "chore: cap Node heap to 512 MB via .npmrc (#493)"
```

---

## Task 2: Write contract tests for the new task arrays

**Files:**
- Create: `tests/scripts/tasks.test.ts`

- [ ] **Step 1: Write the failing tests**

```typescript
import { describe, it, expect } from "vitest";
import {
  checkTasks,
  ciOnlyCheckTasks,
  contentCheckTasks,
} from "../../scripts/lib/tasks.js";

const CI_ONLY_NAMES = [
  "check:links",
  "check:obsidian",
  "check:obsidian-assets",
  "check:sites-tokens-mirror",
  "check:claude-plugin",
] as const;

describe("ciOnlyCheckTasks", () => {
  it("exports exactly the five CI-only checks", () => {
    const names = ciOnlyCheckTasks.map((t) => t.name);
    expect(names.sort()).toEqual([...CI_ONLY_NAMES].sort());
  });

  it("every entry has name, label, and either script or command", () => {
    for (const task of ciOnlyCheckTasks) {
      expect(typeof task.name).toBe("string");
      expect(typeof task.label).toBe("string");
      expect(task.script !== undefined || task.command !== undefined).toBe(true);
    }
  });
});

describe("checkTasks after extraction", () => {
  it("contains no CI-only check names", () => {
    const names = new Set(checkTasks.map((t) => t.name));
    for (const ciName of CI_ONLY_NAMES) {
      expect(names.has(ciName)).toBe(false);
    }
  });
});

describe("contentCheckTasks", () => {
  it("still includes check:links even after it moved to ciOnlyCheckTasks", () => {
    const names = contentCheckTasks.map((t) => t.name);
    expect(names).toContain("check:links");
  });

  it("still includes check:obsidian", () => {
    const names = contentCheckTasks.map((t) => t.name);
    expect(names).toContain("check:obsidian");
  });

  it("still includes check:obsidian-assets", () => {
    const names = contentCheckTasks.map((t) => t.name);
    expect(names).toContain("check:obsidian-assets");
  });

  it("still includes check:claude-plugin", () => {
    const names = contentCheckTasks.map((t) => t.name);
    expect(names).toContain("check:claude-plugin");
  });
});
```

- [ ] **Step 2: Run tests — confirm they fail**

```bash
npm run test:scripts -- tests/scripts/tasks.test.ts
```

Expected: fails with `ciOnlyCheckTasks is not exported` (or similar import error). If check:links is still in checkTasks the second test block may pass — that's fine at this stage.

---

## Task 3: Extract `ciOnlyCheckTasks` in `tasks.ts`

**Files:**
- Modify: `scripts/lib/tasks.ts`

- [ ] **Step 1: Add `ciOnlyCheckTasks` export (just after `checkTasks` definition, before `fastCheckTasks`)**

Remove these five entries from `checkTasks`:

```
{ name: "check:links", ... }
{ name: "check:obsidian", ... }
{ name: "check:obsidian-assets", ... }
{ name: "check:sites-tokens-mirror", ... }
{ name: "check:claude-plugin", ... }
```

Add this new export immediately after the closing `];` of `checkTasks`:

```typescript
/**
 * Checks that run in CI only. Too slow or I/O-heavy for routine local iteration.
 * Concatenated with checkTasks by verify-ci.ts.
 *
 * @type {NodeTask[]}
 */
export const ciOnlyCheckTasks = [
  {
    name: "check:links",
    label: "Markdown links",
    script: "scripts/check-markdown-links.ts",
    jsonDiagnostics: true,
  },
  {
    name: "check:obsidian",
    label: "Obsidian Markdown compatibility",
    script: "scripts/check-obsidian.ts",
    jsonDiagnostics: true,
  },
  {
    name: "check:obsidian-assets",
    label: "Obsidian vault assets",
    script: "scripts/check-obsidian-assets.ts",
    jsonDiagnostics: true,
  },
  {
    name: "check:sites-tokens-mirror",
    label: "Sites tokens mirror",
    script: "scripts/check-sites-tokens-mirror.ts",
  },
  {
    name: "check:claude-plugin",
    label: "Claude Code plugin package",
    command: ["npm", "run", "check:claude-plugin"],
  },
];
```

- [ ] **Step 2: Fix `contentCheckTasks` to source from the combined pool**

Find the `contentCheckTasks` definition and change the filter source from `checkTasks` to `[...checkTasks, ...ciOnlyCheckTasks]`:

```typescript
export const contentCheckTasks = [...checkTasks, ...ciOnlyCheckTasks].filter((task) =>
  [
    "check:links",
    "check:adr-index",
    "check:commands",
    "check:script-docs",
    "check:workflow-docs",
    "check:product-page",
    "check:public-surfaces",
    "check:frontmatter",
    "check:obsidian",
    "check:obsidian-assets",
    "check:claude-plugin",
  ].includes(task.name),
);
```

`workflowCheckTasks` and `fastCheckTasks` filter from `checkTasks` only — leave them unchanged.

- [ ] **Step 3: Update `scripts/verify-json.ts` to include `ciOnlyCheckTasks`**

`verify-json.ts` currently imports only `checkTasks`. After this extraction it must also include `ciOnlyCheckTasks` so the full-gate JSON output (used by `self-check` and CI machine-readable parsing) continues to report all checks.

Change the file to:

```typescript
import { checkTasks, ciOnlyCheckTasks } from "./lib/tasks.js";
import { runNodeTasksJson } from "./lib/runner.js";

runNodeTasksJson([...checkTasks, ...ciOnlyCheckTasks], { heading: "verify" });
```

- [ ] **Step 4: Run the tests — confirm they now pass**

```bash
npm run test:scripts -- tests/scripts/tasks.test.ts
```

Expected: all 7 tests pass.

- [ ] **Step 5: Commit**

```bash
git add scripts/lib/tasks.ts tests/scripts/tasks.test.ts scripts/verify-json.ts
git commit -m "refactor(verify): extract ciOnlyCheckTasks for CI-only checks (#493)"
```

---

## Task 4: Create `scripts/verify-ci.ts`

**Files:**
- Create: `scripts/verify-ci.ts`

- [ ] **Step 1: Write the file**

```typescript
import { checkTasks, ciOnlyCheckTasks } from "./lib/tasks.js";
import { runNodeTasks } from "./lib/runner.js";

runNodeTasks([...checkTasks, ...ciOnlyCheckTasks], { heading: "verify:ci" });
```

- [ ] **Step 2: Run it directly to confirm it at least starts**

```bash
npx tsx scripts/verify-ci.ts
```

Expected: runs all tasks (same as current `npm run verify` but with 5 extra checks at the end). May take a few minutes. Confirm exit 0.

- [ ] **Step 3: Commit**

```bash
git add scripts/verify-ci.ts
git commit -m "feat(verify): add verify-ci script for full CI gate (#493)"
```

---

## Task 5: Update `package.json`

**Files:**
- Modify: `package.json`

Three additions needed: new script, new devDependency, hooks config + prepare script.

- [ ] **Step 1: Add `verify:ci` script**

In the `"scripts"` block, add after `"verify:changed"`:

```json
"verify:ci": "tsx scripts/verify-ci.ts",
```

- [ ] **Step 2: Add `simple-git-hooks` devDependency**

In `"devDependencies"`, add (keep alphabetical order):

```json
"simple-git-hooks": "^2.11.0",
```

- [ ] **Step 3: Add `simple-git-hooks` config block + `prepare` script**

Add at the top-level of `package.json` (after `"devDependencies"`):

```json
"simple-git-hooks": {
  "pre-commit": "npm run check:fast",
  "pre-push": "npm run verify:changed"
},
```

Add `"prepare"` script in `"scripts"` (before `"doctor"` to keep it near the top):

```json
"prepare": "simple-git-hooks || node -e \"\"",
```

- [ ] **Step 4: Confirm JSON is valid**

```bash
node -e "require('./package.json'); console.log('valid')"
```

Expected: `valid`

- [ ] **Step 5: Install, update lockfile, and commit**

```bash
npm install
git add package.json package-lock.json
git commit -m "feat(dx): add verify:ci script and simple-git-hooks pre-commit/pre-push (#493)"
```

---

## Task 6: Install `simple-git-hooks` and activate hooks

**Files:**
- No file changes — runtime step.

- [ ] **Step 1: Install the new dependency**

```bash
npm install
```

Expected: installs `simple-git-hooks`, then `prepare` runs `simple-git-hooks` which writes `.git/hooks/pre-commit` and `.git/hooks/pre-push`.

- [ ] **Step 2: Verify hooks were written**

```bash
cat .git/hooks/pre-commit
cat .git/hooks/pre-push
```

Expected:
- `pre-commit` contains `npm run check:fast`
- `pre-push` contains `npm run verify:changed`

- [ ] **Step 3: Smoke-test the pre-commit hook manually**

```bash
bash .git/hooks/pre-commit
```

Expected: `check:fast` runs and exits 0.

---

## Task 7: Register `script:verify-ci` in the automation registry

**Files:**
- Modify: `tools/automation-registry.yml`

- [ ] **Step 1: Add the entry**

In `tools/automation-registry.yml`, find the `script:verify-changed` entry (around line 53) and add immediately after its closing line:

```yaml
  - id: script:verify-ci
    kind: script
    command: npm run verify:ci
    path: scripts/verify-ci.ts
    purpose: Run the full CI gate — all local checks plus CI-only drift-detection checks (links, obsidian, sites-tokens, claude-plugin).
    read_only: true
    safe_to_run_locally: true
    emits_json: false
    used_by: [ci, local]
    rerun_command: npm run verify:ci
```

- [ ] **Step 2: Run the automation registry check**

```bash
npm run check:automation-registry
```

Expected: exit 0. If it reports `script:verify-ci` as unregistered, the entry is missing or indented wrong — check YAML indentation (2-space, entry under the `scripts:` sequence).

- [ ] **Step 3: Commit**

```bash
git add tools/automation-registry.yml
git commit -m "chore(registry): register verify:ci in automation registry (#493)"
```

---

## Task 8: Update the CI workflow

**Files:**
- Modify: `.github/workflows/verify.yml`

- [ ] **Step 1: Change the Verify step**

Find:

```yaml
      - name: Verify
        run: npm run verify
```

Replace with:

```yaml
      - name: Verify
        run: npm run verify:ci
```

- [ ] **Step 2: Commit**

```bash
git add .github/workflows/verify.yml
git commit -m "ci: run verify:ci (full gate + CI-only checks) in workflow (#493)"
```

---

## Task 9: Update `docs/verify-gate.md`

**Files:**
- Modify: `docs/verify-gate.md`

- [ ] **Step 1: Update the tiered gates table**

Find the existing tiered-gates table (the one with `check:fast`, `check:content`, `check:workflow`, `verify:changed`) and add a row for `verify:ci`:

```markdown
| `npm run verify:ci` | Full CI gate: all local checks plus I/O-heavy drift checks (`check:links`, `check:obsidian`, `check:obsidian-assets`, `check:sites-tokens-mirror`, `check:claude-plugin`). Run by CI; safe to run locally but slow. |
```

- [ ] **Step 2: Add a "CI vs local" note under the main table**

After the existing five-stage table, add:

```markdown
> **Local vs CI split:** `npm run verify` omits five I/O-heavy drift-detection checks to stay fast on 8 GB RAM machines. Those checks run in CI via `npm run verify:ci`. If you need to reproduce a CI failure locally, run `npm run verify:ci`.
```

- [ ] **Step 3: Commit**

```bash
git add docs/verify-gate.md
git commit -m "docs(verify): document local/CI gate split and verify:ci (#493)"
```

---

## Task 10: Final verification

- [ ] **Step 1: Run local gate**

```bash
npm run verify
```

Expected: exit 0. The five CI-only checks should NOT appear in the output.

- [ ] **Step 2: Confirm check:content still includes the CI-only content checks**

```bash
npm run check:content
```

Expected: output includes `check:links`, `check:obsidian`, `check:obsidian-assets`, `check:claude-plugin` tasks (they're in `contentCheckTasks` which now sources from the combined pool).

- [ ] **Step 3: Run full test suite**

```bash
npm run test:scripts
```

Expected: all tests pass including the new `tasks.test.ts`.

- [ ] **Step 4: Run `check:fast` — confirms pre-commit hook behavior**

```bash
npm run check:fast
```

Expected: exit 0, only typecheck + tests + registry + agents + cli-contract appear.
