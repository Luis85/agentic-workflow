# Local / CI Feedback Loop — Design

**Date:** 2026-05-11  
**Status:** Approved — pending implementation  
**Goal:** Fast, precise feedback locally on 8 GB RAM; strict, complete validation in CI.

---

## Problem

Running `npm run verify` (20+ checks) on every change saturates 8 GB RAM and creates a slow feedback loop. Vitest's parallel worker pool compounds the issue; CI reports flaky test results due to memory pressure.

---

## Gate Taxonomy

| Gate | Command | Trigger | Scope |
|------|---------|---------|-------|
| Pre-commit | `npm run check:fast` | `git commit` | typecheck, unit tests, automation-registry, agents, cli-contract |
| Pre-push | `npm run verify:changed` | `git push` | changed-file scoped subset |
| Full local | `npm run verify` | manual, before opening PR | all checks *except* CI-only set |
| CI | `npm run verify:ci` | PR + push to `main` | full verify + CI-only checks |

---

## Check Reclassification

### CI-only (removed from local `verify`, added to `verify:ci` only)

| Check | Reason |
|-------|--------|
| `check:links` | Full Markdown link crawl — slow file + potential network I/O |
| `check:obsidian` | Content formatting scan across all docs |
| `check:obsidian-assets` | Asset inventory across vault — slow file walk |
| `check:sites-tokens-mirror` | Cross-project check requiring `sites/` tree |
| `check:claude-plugin` | Pack + validate subprocess cycle |

These are drift-detection checks that rarely fail. Catching them on push is as useful as catching them locally.

### Stays in local `verify`

All structural, type, generated-doc, and workflow-state checks:
`typecheck:scripts`, `typecheck:sites-tests`, `test:scripts`, `check:automation-registry`, `check:agents`, `check:cli-contract`, `check:adr-index`, `check:commands`, `check:script-docs`, `check:workflow-docs`, `check:product-page`, `check:public-surfaces`, `check:frontmatter`, `check:specs`, `check:roadmaps`, `check:traceability`, `check:token-budget`.

---

## Implementation

### 1. Git hooks — `simple-git-hooks`

Add to `package.json`:

```json
"devDependencies": {
  "simple-git-hooks": "^2.11.0"
},
"simple-git-hooks": {
  "pre-commit": "npm run check:fast",
  "pre-push": "npm run verify:changed"
},
"scripts": {
  "prepare": "simple-git-hooks || node -e \"\""
}
```

Run `npm install` once to activate hooks. The `|| node -e ""` fallback makes the prepare step non-fatal in environments where `.git` may be absent; `node -e ""` exits 0 on all platforms (unlike `|| true`, which is POSIX-only and fails on Windows `cmd.exe`).

**Windows:** `simple-git-hooks` writes POSIX shell scripts; Git Bash on Windows executes them. No extra setup needed.

### 2. New `ciOnlyCheckTasks` in `scripts/lib/tasks.ts`

Extract the five CI-only checks from `checkTasks` into a new exported array:

```typescript
export const ciOnlyCheckTasks: NodeTask[] = [
  { name: "check:links",               label: "Markdown links",          script: "scripts/check-markdown-links.ts",     jsonDiagnostics: true },
  { name: "check:obsidian",            label: "Obsidian MD compat",      script: "scripts/check-obsidian.ts",           jsonDiagnostics: true },
  { name: "check:obsidian-assets",     label: "Obsidian vault assets",   script: "scripts/check-obsidian-assets.ts",    jsonDiagnostics: true },
  { name: "check:sites-tokens-mirror", label: "Sites tokens mirror",     script: "scripts/check-sites-tokens-mirror.ts" },
  { name: "check:claude-plugin",       label: "Claude plugin package",   command: ["npm", "run", "check:claude-plugin"] },
];
```

Remove the same five entries from `checkTasks`.

### 3. New `scripts/verify-ci.ts`

```typescript
import { checkTasks, ciOnlyCheckTasks } from "./lib/tasks.js";
import { runNodeTasks } from "./lib/runner.js";

runNodeTasks([...checkTasks, ...ciOnlyCheckTasks], { heading: "verify:ci" });
```

### 4. New npm script

```json
"verify:ci": "tsx scripts/verify-ci.ts"
```

### 5. Update `.github/workflows/verify.yml`

Change:
```yaml
- name: Verify
  run: npm run verify
```
To:
```yaml
- name: Verify
  run: npm run verify:ci
```

### 6. Node memory cap — `.npmrc`

Add to repo-root `.npmrc`:

```ini
node-options=--max-old-space-size=512
```

Caps V8 heap to 512 MB per npm-launched Node process. Forces GC earlier; prevents any single check or Vitest worker from consuming all available RAM. CI's 7 GB runner is unaffected in practice (512 MB is enough for these scripts).

### 7. CI test flakiness (separate investigation)

Flaky tests in CI are likely memory-pressure-induced OOM kills on workers, not logic-level race conditions. The `.npmrc` cap above reduces the chance significantly. If flakiness persists after this change, add `--reporter=verbose` to the Vitest invocation in CI to surface which tests fail and what the actual error is before diagnosing further.

---

## Files Touched

| File | Change |
|------|--------|
| `package.json` | Add `simple-git-hooks` devDep + config + `prepare` script + `verify:ci` script |
| `scripts/lib/tasks.ts` | Extract `ciOnlyCheckTasks`; remove those 5 from `checkTasks` |
| `scripts/verify-ci.ts` | New file |
| `.github/workflows/verify.yml` | `npm run verify` → `npm run verify:ci` |
| `.npmrc` | Add `node-options=--max-old-space-size=512` |

---

## Non-Goals

- Changing Vitest `poolOptions` in `vitest.config.ts` (forbidden per SPEC-VITEST-005).
- Removing or weakening any existing check.
- Changing the pre-push gate to anything heavier than `verify:changed`.
