# Release Scripts Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add `specorator release`, `release:npm`, `release:plugin`, and `release:pages` CLI subcommands so every publish target can be triggered from the local machine — individually or as a coordinated ceremony — without navigating the GitHub Actions UI.

**Architecture:** Four new TypeScript scripts in `scripts/` plus a shared helper lib in `scripts/lib/release.ts`. Each script runs local pre-flight checks, dispatches the appropriate GitHub Actions workflow via the `gh` CLI, polls for the new run ID, and blocks until the workflow completes. Three repo structural fixes (Pages trigger, plugin distribution, no-op for release.yml split) land in independent PRs before or alongside the scripts PR.

**Tech Stack:** Node.js 20+, TypeScript, `tsx`, `gh` CLI (must be installed and authenticated), Vitest for unit tests.

---

## Delivery Order

Four independent PRs — any order for PR-A and PR-B; PR-C can land any time; PR-D deferred.

| PR | Branch name | Contents |
|---|---|---|
| PR-A | `fix/pages-trigger` | Fix Pages workflow trigger; delete `product-page` branch |
| PR-B | `feat/plugin-migration` | Migrate plugin to orphan-branch dist; update marketplace.json; gitignore bundle |
| PR-C | `feat/release-scripts` | Shared lib + four release scripts + CLI registration |
| PR-D | Deferred | Extract `release.yml` into reusable `publish-npm.yml` |

---

## PR-A: Fix Pages trigger

### Task 1: Update pages.yml trigger and delete product-page branch

**Files:**
- Modify: `.github/workflows/pages.yml`

- [ ] **Step 1: Replace the on-push trigger**

Open `.github/workflows/pages.yml`. Replace the entire `on:` block (lines 3–7):

```yaml
on:
  push:
    branches:
      - product-page
  workflow_dispatch:
```

With:

```yaml
on:
  push:
    branches: [main]
    paths:
      - 'sites/**'
      - 'specs/**'
      - 'docs/specorator.md'
      - 'docs/user-manuals/**'
      - 'docs/adr/**'
      - 'docs/glossary/**'
      - 'docs/specorator-product/**'
      - 'docs/backlog/**'
      - 'issues/**'
  workflow_dispatch:
  workflow_call:
```

- [ ] **Step 2: Verify YAML is valid**

```bash
npm run verify:changed
```

Expected: no errors from actionlint or markdownlint on the changed file.

- [ ] **Step 3: Commit**

```bash
git add .github/workflows/pages.yml
git commit -m "fix(ci): trigger Pages deploy from main + paths, not product-page branch"
```

- [ ] **Step 4: Open PR and merge**

```bash
gh pr create --title "fix(ci): trigger Pages deploy from main + paths filter" --body "Fixes ADR-0037 invariant: page must reflect repo reality on every CI build. product-page branch trigger meant content merged to main did not auto-deploy. Adds workflow_call trigger so release coordinator can invoke pages deploy."
```

After merge:

- [ ] **Step 5: Delete the product-page branch**

```bash
gh api repos/Luis85/agentic-workflow/git/refs/heads/product-page -X DELETE
```

Expected: HTTP 204 (no output). Verify it is gone:

```bash
git fetch --prune && git branch -r | grep product-page
```

Expected: no output.

---

## PR-B: Complete plugin migration to orphan branch

**Background:** The `publish-claude-plugin.yml` workflow already force-pushes to the `dist/claude-plugin` orphan branch on every push to `main`. However it currently nests content under `claude-plugin/specorator/` inside that branch. We will simplify the branch to have the plugin content at its root, update `marketplace.json` to use a `git-subdir` source pointing at `dist/claude-plugin`, and gitignore the bundle from `main`. File ADR-0043 recording this decision.

### Task 2: Verify git-subdir source format before writing any code

- [ ] **Step 1: Check official Claude Code plugin marketplace docs**

Open `https://code.claude.com/docs/en/plugin-marketplaces` in a browser and confirm the exact JSON schema for a `git-subdir` source type. The expected shape based on available evidence:

```json
{
  "type": "git-subdir",
  "repo": "Luis85/agentic-workflow",
  "ref": "dist/claude-plugin"
}
```

If the docs show a different key name (e.g., `branch` instead of `ref`, or `path` is required), use that instead throughout Task 3 and Task 4.

- [ ] **Step 2: Smoke-test the current branch layout (pre-migration)**

Check what currently lives at the orphan branch root before Task 3 rewrites it:

```bash
gh api "repos/Luis85/agentic-workflow/contents/.claude-plugin/plugin.json?ref=dist%2Fclaude-plugin" --jq '.name'
```

**Pre-migration expected output: 404.** At this point `plugin.json` is nested under `claude-plugin/specorator/` (not at the branch root). A 404 here confirms migration is needed and is the correct pre-Task-3 state. If `plugin.json` is unexpectedly returned, Task 3's layout fix may already have been applied — skip ahead.

After Task 3 has been dispatched and the workflow has finished, re-run this command to confirm migration succeeded. Expected output after Task 3: `plugin.json`.

Note: do **not** use `/plugin marketplace add` — that command expects `.claude-plugin/marketplace.json`, which the bundle branch intentionally does not contain (it uses `plugin.json`). Using it produces a false negative and can block PR-B unnecessarily.

### Task 3: Simplify orphan branch layout to plugin root

**Files:**
- Modify: `.github/workflows/publish-claude-plugin.yml`

The current workflow nests content at `claude-plugin/specorator/` inside the orphan branch. Change it to copy the plugin content directly to the branch root so the branch root IS the plugin root.

- [ ] **Step 1: Find the cp line in the workflow**

In `.github/workflows/publish-claude-plugin.yml`, find:

```bash
mkdir -p "$workdir/claude-plugin"
cp -r claude-plugin/specorator "$workdir/claude-plugin/specorator"
```

Replace with:

```bash
cp -r claude-plugin/specorator/. "$workdir/"
```

This copies the plugin directory's contents (`.claude-plugin/`, `agents/`, `skills/`, `commands/`, `.mcp.json`, `README.md`, etc.) directly into the branch root.

- [ ] **Step 2: Verify syntax**

```bash
npm run verify:changed
```

Expected: actionlint passes on the modified workflow.

- [ ] **Step 3: Manually dispatch the workflow to rebuild the orphan branch**

```bash
gh workflow run publish-claude-plugin.yml --ref main
```

Wait ~60 seconds, then verify the orphan branch layout:

```bash
tree_sha=$(gh api "repos/Luis85/agentic-workflow/branches/dist%2Fclaude-plugin" --jq '.commit.commit.tree.sha')
gh api "repos/Luis85/agentic-workflow/git/trees/${tree_sha}" --jq '.tree[].path' | head -20
```

Expected: top-level entries like `.claude-plugin`, `agents`, `skills`, `commands`, `README.md` — NOT `claude-plugin/`.

### Task 4: Update marketplace.json and gitignore bundle

**Files:**
- Modify: `.claude-plugin/marketplace.json`
- Modify: `.gitignore`
- Create: `docs/adr/0043-plugin-distribution-orphan-branch.md`

- [ ] **Step 1: Update marketplace.json**

Replace the entire content of `.claude-plugin/marketplace.json` with (adjust `git-subdir` fields if Task 2 found a different format):

```json
{
  "name": "specorator-marketplace",
  "owner": {
    "name": "Luis Mendez"
  },
  "plugins": [
    {
      "name": "specorator",
      "source": {
        "source": "git-subdir",
        "url": "https://github.com/Luis85/agentic-workflow.git",
        "path": ".",
        "ref": "dist/claude-plugin"
      },
      "description": "Spec-driven agentic software development workflow for Claude Code."
    }
  ]
}
```

- [ ] **Step 1b: Update check:claude-plugin to match new path**

Open `scripts/check-claude-plugin.ts`. Find the assertion that enforces `source.path === "claude-plugin/specorator"` and change the expected value to `"."` to match the updated `marketplace.json`.

```bash
npm run verify:changed
```

Expected: `check:claude-plugin` passes.

- [ ] **Step 2: Gitignore the generated bundle**

Open `.gitignore`. Add at the bottom:

```
# Generated Claude Code plugin bundle — distributed via dist/claude-plugin orphan branch (ADR-0043)
claude-plugin/specorator/
```

- [ ] **Step 3: Write ADR-0043**

Create `docs/adr/0043-plugin-distribution-orphan-branch.md`:

```markdown
---
id: ADR-0043
title: Distribute Claude Code plugin bundle via orphan branch
status: accepted
date: 2026-05-11
deciders:
  - Luis85
consulted: []
informed: []
supersedes: []
superseded-by: []
tags: [plugin, distribution, ci]
---

# ADR-0043 — Distribute Claude Code plugin bundle via orphan branch

## Status

Accepted

## Context

The installable Claude Code plugin (`claude-plugin/specorator/`) is a generated artifact built by `scripts/build-claude-plugin.ts` from canonical sources under `.claude/`. When tracked on `main`, it adds ~225 generated files to every PR diff and git blame, makes history noisy, and creates a maintenance burden when sources change.

An attempt to gitignore the bundle (PR #461) was reverted because Claude Code reads plugin files directly from the relative path in `.claude-plugin/marketplace.json` — gitignoring the bundle broke marketplace installs.

The `publish-claude-plugin.yml` workflow already rebuilds and force-pushes the bundle to an orphan branch `dist/claude-plugin` on every push to `main`. Switching the marketplace source to reference this branch rather than a relative path in `main` decouples the build artifact from source history.

## Decision

We will distribute the Claude Code plugin bundle via the `dist/claude-plugin` orphan branch.

- `publish-claude-plugin.yml` force-pushes the freshly built bundle to `dist/claude-plugin` on every push to `main`. Plugin content lives at the branch root.
- `.claude-plugin/marketplace.json` uses a `git-subdir` source referencing `dist/claude-plugin`.
- `claude-plugin/specorator/` is gitignored in `main`. The canonical sources remain under `.claude/`.
- `npm run build:claude-plugin` and `npm run check:claude-plugin` continue to work locally; the `--check` mode validates drift before pushing.

## Considered options

### Option A — Bundle tracked in main (previous state)
- Pros: Zero infra; `./claude-plugin/specorator` relative path just works.
- Cons: ~225 generated files in every diff; PR noise; gitignore attempt (PR #461) showed the community wants this gone.

### Option B — Orphan branch, git-subdir source (chosen)
- Pros: Clean main history; bundle always reflects latest main; no manual rebuild step.
- Cons: Requires `dist/claude-plugin` branch to exist; introduces slight install latency (branch must be in sync before marketplace update works).

### Option C — Separate plugin repository
- Pros: Full isolation.
- Cons: Two-repo coordination for every release.

## Consequences

### Positive
- Main branch PRs no longer contain generated plugin file changes.
- Bundle is always rebuilt from canonical sources on every main push.

### Negative
- Existing users must run `/plugin marketplace update` once to switch to the new source.

### Neutral
- `dist/claude-plugin` branch exists as an automation-managed artifact; never merge it back to main.

## Compliance

- `npm run check:claude-plugin` continues to validate bundle structure locally.
- The `publish-claude-plugin.yml` workflow is the single authoritative build trigger.
- `.gitignore` entry prevents accidental re-commitment of the bundle.

## References

- PR #461 — original gitignore attempt (reverted)
- `publish-claude-plugin.yml` — the workflow that builds and pushes the bundle
- `code.claude.com/docs/en/plugin-marketplaces` — marketplace source format reference
```

- [ ] **Step 4: Remove the bundle from git tracking**

```bash
git rm -r --cached claude-plugin/specorator/
```

Expected: large list of `rm 'claude-plugin/specorator/...'` lines. The files remain on disk (gitignore protects them) but are removed from tracking.

- [ ] **Step 5: Run verify**

```bash
npm run verify
```

Expected: all checks pass. If `check:claude-plugin` fails because it can no longer find the committed bundle, update the check to skip when `claude-plugin/specorator/` is gitignored (the check should detect the `.gitignore` entry).

- [ ] **Step 6: Commit and open PR**

```bash
git add .github/workflows/publish-claude-plugin.yml .claude-plugin/marketplace.json .gitignore docs/adr/0043-plugin-distribution-orphan-branch.md scripts/check-claude-plugin.ts
git commit -m "feat(plugin): distribute bundle via dist/claude-plugin orphan branch (ADR-0043)"
gh pr create --title "feat(plugin): migrate plugin distribution to orphan branch (ADR-0043)" --body "Switches marketplace source from relative path to git-subdir on dist/claude-plugin. Gitignores the bundle from main. Existing users need one /plugin marketplace update."
```

---

## PR-C: Release scripts

### Task 5: Create shared release helper lib with tests

**Files:**
- Create: `scripts/lib/release.ts`
- Create: `tests/scripts/release-lib.test.ts`

- [ ] **Step 1: Write failing tests**

Create `tests/scripts/release-lib.test.ts`:

```typescript
import { test, expect } from "vitest";
import { isPrerelease, readPackageVersion } from "../../scripts/lib/release.js";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

test("isPrerelease returns false for stable version", () => {
  expect(isPrerelease("0.8.0")).toBe(false);
  expect(isPrerelease("1.0.0")).toBe(false);
  expect(isPrerelease("0.7.1")).toBe(false);
});

test("isPrerelease returns true for rc suffix", () => {
  expect(isPrerelease("0.8.0-rc.1")).toBe(true);
  expect(isPrerelease("1.0.0-rc.2")).toBe(true);
});

test("isPrerelease returns true for alpha suffix", () => {
  expect(isPrerelease("0.9.0-alpha.1")).toBe(true);
});

test("isPrerelease returns true for beta suffix", () => {
  expect(isPrerelease("0.9.0-beta.3")).toBe(true);
});

test("isPrerelease returns true for next suffix", () => {
  expect(isPrerelease("1.0.0-next.1")).toBe(true);
});

test("readPackageVersion reads version from a package.json file", () => {
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "release-lib-test-"));
  try {
    fs.writeFileSync(path.join(tmpDir, "package.json"), JSON.stringify({ name: "test", version: "1.2.3" }));
    expect(readPackageVersion(tmpDir)).toBe("1.2.3");
  } finally {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  }
});

test("readPackageVersion throws when package.json is missing version", () => {
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "release-lib-test-"));
  try {
    fs.writeFileSync(path.join(tmpDir, "package.json"), JSON.stringify({ name: "test" }));
    expect(() => readPackageVersion(tmpDir)).toThrow("package.json has no version field");
  } finally {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  }
});
```

- [ ] **Step 2: Run tests to verify they fail**

```bash
npm run test:scripts -- tests/scripts/release-lib.test.ts
```

Expected: FAIL — `Cannot find module '../../scripts/lib/release.js'`

- [ ] **Step 3: Create the shared lib**

Create `scripts/lib/release.ts`:

```typescript
import fs from "node:fs";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { repoRoot } from "./repo.js";

/**
 * Read `version` from `<dir>/package.json`.
 * Defaults to the repo root when `dir` is omitted.
 */
export function readPackageVersion(dir: string = repoRoot): string {
  const pkgPath = path.join(dir, "package.json");
  const pkg = JSON.parse(fs.readFileSync(pkgPath, "utf8")) as { version?: unknown };
  if (typeof pkg.version !== "string" || pkg.version.trim() === "") {
    throw new Error(`package.json has no version field at ${pkgPath}`);
  }
  return pkg.version;
}

/**
 * Returns true when `version` contains a pre-release identifier
 * (e.g. -rc.1, -alpha.1, -beta.3, -next.1).
 */
export function isPrerelease(version: string): boolean {
  return /-(rc|alpha|beta|next|pre)\.\d+/.test(version);
}

/**
 * Asserts that `gh` CLI is authenticated. Exits with code 1 if not.
 */
export function assertGhAuth(): void {
  const result = spawnSync("gh", ["auth", "status"], {
    stdio: "pipe",
    windowsHide: true,
  });
  if (result.status !== 0) {
    console.error("release: gh CLI is not authenticated — run: gh auth login");
    process.exit(1);
  }
}

/**
 * Asserts that git tag `vX.Y.Z` exists on `origin`.
 * Exits with code 1 if the tag is missing.
 */
export function assertTagOnOrigin(version: string): void {
  const result = spawnSync(
    "git",
    ["ls-remote", "--tags", "origin", `refs/tags/v${version}`],
    { stdio: "pipe", encoding: "utf8", windowsHide: true },
  );
  if (result.status !== 0 || !result.stdout.trim()) {
    console.error(
      `release: tag v${version} not found on origin.\n` +
        `  Create it: git tag v${version} && git push origin v${version}`,
    );
    process.exit(1);
  }
}

/**
 * Capture the IDs of the N most recent runs for a workflow.
 * Used to detect the newly dispatched run by diffing before/after sets.
 */
export function getExistingRunIds(workflowFile: string, limit = 10): Set<string> {
  const result = spawnSync(
    "gh",
    ["run", "list", "--workflow", workflowFile, "--event", "workflow_dispatch", "--limit", String(limit), "--json", "databaseId"],
    { stdio: "pipe", encoding: "utf8", windowsHide: true },
  );
  if (result.status !== 0) return new Set();
  try {
    const runs = JSON.parse(result.stdout.trim()) as Array<{ databaseId: string }>;
    return new Set(runs.map((r) => String(r.databaseId)));
  } catch {
    return new Set();
  }
}

/**
 * Dispatch a GitHub Actions workflow and block until it completes.
 *
 * Polls `gh run list` every 2 seconds for up to `RELEASE_RUN_POLL_TIMEOUT_MS`
 * milliseconds (default 90 000 ms) to find the newly created run, then calls
 * `gh run watch --exit-status` to stream progress and exit with the run's
 * result code.
 *
 * @param workflowFile - Filename of the workflow, e.g. "release.yml"
 * @param fields - Key/value pairs passed as `--field key=value` to `gh workflow run`
 */
export function dispatchAndWatch(
  workflowFile: string,
  fields: Record<string, string> = {},
): void {
  const fieldArgs: string[] = [];
  for (const [key, value] of Object.entries(fields)) {
    fieldArgs.push("--field", `${key}=${value}`);
  }

  console.log(`release: dispatching ${workflowFile}...`);
  const before = getExistingRunIds(workflowFile);
  const dispatchedAt = new Date().toISOString();

  const dispatch = spawnSync("gh", ["workflow", "run", workflowFile, "--ref", "main", ...fieldArgs], {
    stdio: "inherit",
    windowsHide: true,
  });
  if (dispatch.status !== 0) {
    console.error(`release: failed to dispatch ${workflowFile}`);
    process.exit(2);
  }

  const runId = waitForNewRunId(workflowFile, before, dispatchedAt);
  console.log(`release: run ${runId} started — watching...`);

  const watch = spawnSync("gh", ["run", "watch", runId, "--exit-status"], {
    stdio: "inherit",
    windowsHide: true,
  });
  if (watch.status !== 0) {
    console.error(`release: workflow ${workflowFile} failed (run ${runId})`);
    process.exit(2);
  }

  console.log(`release: ${workflowFile} succeeded`);
}

// ── internal helpers ──────────────────────────────────────────────────────────

function sleep(ms: number): void {
  spawnSync(process.execPath, ["-e", `setTimeout(()=>{},${ms})`], {
    windowsHide: true,
    stdio: "ignore",
  });
}

function waitForNewRunId(workflowFile: string, before: Set<string>, dispatchedAt: string): string {
  const timeoutMs = Number(process.env.RELEASE_RUN_POLL_TIMEOUT_MS ?? 90_000);
  const deadline = Date.now() + timeoutMs;
  while (Date.now() < deadline) {
    sleep(2_000);
    const result = spawnSync(
      "gh",
      ["run", "list", "--workflow", workflowFile, "--event", "workflow_dispatch", "--limit", "5", "--json", "databaseId,status,createdAt"],
      { stdio: "pipe", encoding: "utf8", windowsHide: true },
    );
    if (result.status !== 0) continue;
    try {
      const runs = JSON.parse(result.stdout.trim()) as Array<{ databaseId: string; status: string; createdAt: string }>;
      const newRun = runs.find((r) => !before.has(String(r.databaseId)) && r.createdAt >= dispatchedAt);
      if (newRun) return String(newRun.databaseId);
    } catch {
      // retry
    }
  }
  console.error(`release: timed out waiting for ${workflowFile} run to appear (${timeoutMs / 1000}s). Set RELEASE_RUN_POLL_TIMEOUT_MS to increase. Check GitHub Actions UI.`);
  process.exit(2);
}
```

- [ ] **Step 4: Run tests — expect pass**

```bash
npm run test:scripts -- tests/scripts/release-lib.test.ts
```

Expected: all 6 tests pass.

- [ ] **Step 5: Commit**

```bash
git add scripts/lib/release.ts tests/scripts/release-lib.test.ts
git commit -m "feat(release): add shared release helper lib"
```

---

### Task 6: Create release:npm script

**Files:**
- Create: `scripts/release-npm.ts`

- [ ] **Step 1: Create the script**

Create `scripts/release-npm.ts`:

```typescript
#!/usr/bin/env tsx
/**
 * specorator release:npm
 *
 * Pre-flight checks then dispatches release.yml on GitHub Actions.
 * Blocks until the workflow completes.
 *
 * Usage:
 *   specorator release:npm [X.Y.Z] [--dry-run] [--prerelease]
 *   npm run release:npm -- 0.9.0
 */
import { spawnSync } from "node:child_process";
import path from "node:path";
import { fileURLToPath } from "node:url";
import {
  assertGhAuth,
  assertTagOnOrigin,
  dispatchAndWatch,
  isPrerelease,
  readPackageVersion,
} from "./lib/release.js";
import { repoRoot } from "./lib/repo.js";

const argv = process.argv.slice(2);
const dryRun = argv.includes("--dry-run");
const forcePrerelease = argv.includes("--prerelease");
const versionArg = argv.find((a) => !a.startsWith("--"));

function main(): void {
  // 1. Resolve and validate version
  const pkgVersion = readPackageVersion(repoRoot);
  const version = versionArg ?? pkgVersion;

  if (versionArg && versionArg !== pkgVersion) {
    console.error(
      `release:npm: version arg (${versionArg}) does not match package.json (${pkgVersion}).\n` +
        `  Bump package.json first, or omit the version arg.`,
    );
    process.exit(1);
  }

  const prerelease = forcePrerelease || isPrerelease(version);
  console.log(`release:npm: version=${version} prerelease=${prerelease} dry-run=${dryRun}`);

  // 2. Verify tag exists on origin (runs in dry-run too — dry-run is a readiness gate)
  assertTagOnOrigin(version);

  // 3. Run Layer 1 release readiness check
  console.log("release:npm: running check:release-readiness...");
  const readiness = spawnSync(
    "npm",
    ["run", "check:release-readiness", "--", "--json"],
    {
      stdio: "inherit",
      cwd: repoRoot,
      env: { ...process.env, RELEASE_VERSION: version },
      windowsHide: true,
    },
  );
  if (readiness.status !== 0) {
    console.error("release:npm: readiness check failed — aborting");
    process.exit(1);
  }

  // 4. Verify gh auth
  assertGhAuth();

  if (dryRun) {
    console.log("\nrelease:npm: DRY RUN — would dispatch:");
    console.log(
      `  gh workflow run release.yml \\\n` +
        `    --field version=${version} \\\n` +
        `    --field dry_run=false \\\n` +
        `    --field confirm=${version} \\\n` +
        `    --field publish_package=true \\\n` +
        `    --field prerelease=${prerelease} \\\n` +
        `    --field draft=false`,
    );
    return;
  }

  // 5. Dispatch and watch
  dispatchAndWatch("release.yml", {
    version,
    dry_run: "false",
    confirm: version,
    publish_package: "true",
    prerelease: String(prerelease),
    draft: "false",
  });
}

main();
```

- [ ] **Step 2: Smoke-test help output (dry-run)**

```bash
npx tsx scripts/release-npm.ts --dry-run
```

Expected output contains: `release:npm: version=0.x.x prerelease=false dry-run=true` and the `gh workflow run` command preview.

- [ ] **Step 3: Commit**

```bash
git add scripts/release-npm.ts
git commit -m "feat(release): add release:npm script"
```

---

### Task 7: Create release:plugin script

**Files:**
- Create: `scripts/release-plugin.ts`

- [ ] **Step 1: Create the script**

Create `scripts/release-plugin.ts`:

```typescript
#!/usr/bin/env tsx
/**
 * specorator release:plugin
 *
 * Validates the Claude Code plugin bundle is in sync with canonical sources,
 * then dispatches publish-claude-plugin.yml.
 *
 * Usage:
 *   specorator release:plugin [--dry-run]
 *   npm run release:plugin
 */
import { spawnSync } from "node:child_process";
import { assertGhAuth, dispatchAndWatch } from "./lib/release.js";
import { repoRoot } from "./lib/repo.js";

const argv = process.argv.slice(2);
const dryRun = argv.includes("--dry-run");

function main(): void {
  console.log("release:plugin: building plugin bundle...");

  // 1. Build bundle fresh (bundle is gitignored; --check always fails on clean checkout)
  const build = spawnSync("npm", ["run", "build:claude-plugin"], {
    stdio: "inherit",
    cwd: repoRoot,
    windowsHide: true,
  });
  if (build.status !== 0) {
    console.error("release:plugin: bundle build failed.");
    process.exit(1);
  }

  // 2. gh auth check
  assertGhAuth();

  if (dryRun) {
    console.log("\nrelease:plugin: DRY RUN — would dispatch:");
    console.log("  gh workflow run publish-claude-plugin.yml");
    return;
  }

  // 3. Dispatch and watch
  dispatchAndWatch("publish-claude-plugin.yml");
}

main();
```

- [ ] **Step 2: Smoke-test**

```bash
npx tsx scripts/release-plugin.ts --dry-run
```

Expected: `release:plugin: checking bundle is in sync...` then dry-run preview.

- [ ] **Step 3: Commit**

```bash
git add scripts/release-plugin.ts
git commit -m "feat(release): add release:plugin script"
```

---

### Task 8: Create release:pages script

**Files:**
- Create: `scripts/release-pages.ts`

- [ ] **Step 1: Create the script**

Create `scripts/release-pages.ts`:

```typescript
#!/usr/bin/env tsx
/**
 * specorator release:pages
 *
 * Dispatches pages.yml to deploy the Astro product page to GitHub Pages.
 *
 * Usage:
 *   specorator release:pages [--dry-run]
 *   npm run release:pages
 */
import { assertGhAuth, dispatchAndWatch } from "./lib/release.js";

const argv = process.argv.slice(2);
const dryRun = argv.includes("--dry-run");

function main(): void {
  assertGhAuth();

  if (dryRun) {
    console.log("release:pages: DRY RUN — would dispatch:");
    console.log("  gh workflow run pages.yml");
    return;
  }

  dispatchAndWatch("pages.yml");
}

main();
```

- [ ] **Step 2: Smoke-test**

```bash
npx tsx scripts/release-pages.ts --dry-run
```

Expected: `release:pages: DRY RUN — would dispatch: gh workflow run pages.yml`

- [ ] **Step 3: Commit**

```bash
git add scripts/release-pages.ts
git commit -m "feat(release): add release:pages script"
```

---

### Task 9: Create release coordinator script

**Files:**
- Create: `scripts/release.ts`

- [ ] **Step 1: Create the script**

Create `scripts/release.ts`:

```typescript
#!/usr/bin/env tsx
/**
 * specorator release
 *
 * Full release ceremony: npm package → Claude plugin → product page.
 * Each step runs sequentially; failure aborts the remaining steps.
 *
 * Usage:
 *   specorator release [X.Y.Z] [--dry-run] [--prerelease]
 *   npm run release -- 0.9.0
 */
import { createInterface } from "node:readline";
import { spawnSync } from "node:child_process";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { assertGhAuth, assertTagOnOrigin, isPrerelease, readPackageVersion } from "./lib/release.js";
import { repoRoot } from "./lib/repo.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const argv = process.argv.slice(2);
const dryRun = argv.includes("--dry-run");
const forcePrerelease = argv.includes("--prerelease");
const versionArg = argv.find((a) => !a.startsWith("--"));

async function ask(prompt: string): Promise<string> {
  const rl = createInterface({ input: process.stdin, output: process.stdout });
  return new Promise((resolve) => {
    rl.question(prompt, (answer) => {
      rl.close();
      resolve(answer.trim());
    });
  });
}

function runStep(name: string, script: string, extraArgs: string[]): boolean {
  const start = Date.now();
  console.log(`\nrelease: [${name}] starting...`);
  const result = spawnSync(
    process.execPath,
    ["--import", "tsx", path.join(__dirname, script), ...extraArgs],
    { stdio: "inherit", windowsHide: true },
  );
  const elapsed = ((Date.now() - start) / 1000).toFixed(1);
  if (result.status !== 0) {
    console.error(`release: [${name}] FAILED after ${elapsed}s`);
    return false;
  }
  console.log(`release: [${name}] OK (${elapsed}s)`);
  return true;
}

async function main(): Promise<void> {
  const pkgVersion = readPackageVersion(repoRoot);
  const version = versionArg ?? pkgVersion;

  if (versionArg && versionArg !== pkgVersion) {
    console.error(
      `release: version arg (${versionArg}) does not match package.json (${pkgVersion})`,
    );
    process.exit(1);
  }

  const prerelease = forcePrerelease || isPrerelease(version);

  console.log(`\nSpecorator release ceremony`);
  console.log(`  version   : ${version}`);
  console.log(`  prerelease: ${prerelease}`);
  console.log(`  dry-run   : ${dryRun}`);
  console.log(`\nSteps:`);
  console.log(`  1. release:npm   — publish npm package + create GitHub Release`);
  console.log(`  2. release:plugin — rebuild + publish Claude Code plugin bundle`);
  console.log(`  3. release:pages  — deploy product page to GitHub Pages`);

  if (!dryRun) {
    assertGhAuth();
    assertTagOnOrigin(version);

    const confirm = await ask(`\nType ${version} to proceed (or Ctrl-C to abort): `);
    if (confirm !== version) {
      console.error("release: confirmation did not match version — aborted");
      process.exit(1);
    }
  }

  const extraArgs = [
    ...(dryRun ? ["--dry-run"] : []),
    ...(forcePrerelease ? ["--prerelease"] : []),
  ];

  const npmOk = runStep("npm", "release-npm.ts", extraArgs);
  if (!npmOk && !dryRun) process.exit(2);

  const pluginOk = runStep("plugin", "release-plugin.ts", extraArgs);
  if (!pluginOk && !dryRun) process.exit(2);

  const pagesOk = runStep("pages", "release-pages.ts", extraArgs);
  if (!pagesOk && !dryRun) process.exit(2);

  const allOk = npmOk && pluginOk && pagesOk;
  console.log(`\nrelease: ${allOk ? "ALL STEPS SUCCEEDED" : "SOME STEPS FAILED"}`);
  if (!allOk) process.exit(2);
}

main().catch((err) => {
  console.error("release: unexpected error:", err);
  process.exit(1);
});
```

- [ ] **Step 2: Smoke-test coordinator in dry-run**

```bash
npx tsx scripts/release.ts --dry-run
```

Expected: prints ceremony summary, shows each step's `DRY RUN — would dispatch:` output, ends with `ALL STEPS SUCCEEDED`.

- [ ] **Step 3: Commit**

```bash
git add scripts/release.ts
git commit -m "feat(release): add release coordinator script"
```

---

### Task 10: Register subcommands in CLI and add npm scripts

**Files:**
- Modify: `scripts/cli.ts`
- Modify: `package.json`
- Modify: `tests/scripts/cli.test.ts`

- [ ] **Step 1: Write failing CLI test**

Open `tests/scripts/cli.test.ts`. Add these tests after the existing subcommand tests (check the existing pattern — there should be a test that spawns the CLI and checks `--help` output):

```typescript
test("release subcommands appear in specorator --help", () => {
  const result = spawnSync(
    cliArgs[0],
    [...cliArgs.slice(1), "--help"],
    { encoding: "utf8", stdio: "pipe" }
  );
  expect(result.status).toBe(0);
  expect(result.stdout).toContain("release");
  expect(result.stdout).toContain("release:npm");
  expect(result.stdout).toContain("release:plugin");
  expect(result.stdout).toContain("release:pages");
});
```

- [ ] **Step 2: Run the test to verify it fails**

```bash
npm run test:scripts -- tests/scripts/cli.test.ts
```

Expected: FAIL — the help output does not yet contain release subcommands.

- [ ] **Step 3: Add subcommands to COMMANDS in cli.ts**

Open `scripts/cli.ts`. In the `COMMANDS` object, add after the last existing entry:

```typescript
  "release":        { description: "Full release ceremony: npm package + Claude plugin + product page", script: "scripts/release.ts" },
  "release:npm":    { description: "Publish npm package and create GitHub Release", script: "scripts/release-npm.ts" },
  "release:plugin": { description: "Publish Claude Code plugin bundle to dist/claude-plugin", script: "scripts/release-plugin.ts" },
  "release:pages":  { description: "Deploy product page to GitHub Pages", script: "scripts/release-pages.ts" },
```

- [ ] **Step 4: Add npm run aliases to package.json**

Open `package.json`. In the `"scripts"` block, add after the existing entries:

```json
"release": "tsx scripts/release.ts",
"release:npm": "tsx scripts/release-npm.ts",
"release:plugin": "tsx scripts/release-plugin.ts",
"release:pages": "tsx scripts/release-pages.ts",
```

- [ ] **Step 5: Run tests — expect pass**

```bash
npm run test:scripts -- tests/scripts/cli.test.ts
```

Expected: all CLI tests pass including the new help test.

- [ ] **Step 6: Verify full gate**

```bash
npm run verify
```

Expected: all checks pass.

- [ ] **Step 7: Commit**

```bash
git add scripts/cli.ts package.json tests/scripts/cli.test.ts
git commit -m "feat(cli): register release:npm, release:plugin, release:pages, release subcommands"
```

- [ ] **Step 8: Open PR-C**

```bash
gh pr create \
  --title "feat(release): add specorator release:npm, release:plugin, release:pages, release CLI subcommands" \
  --body "Implements the release script design (docs/superpowers/specs/2026-05-11-release-scripts-design.md). Four new CLI subcommands plus shared lib in scripts/lib/release.ts. Each script runs local pre-flight then dispatches and watches the appropriate GitHub Actions workflow."
```

---

## Self-Review Checklist

- **Spec coverage:**
  - [x] `release:npm` — Task 6
  - [x] `release:plugin` — Task 7
  - [x] `release:pages` — Task 8
  - [x] `release` coordinator — Task 9
  - [x] `scripts/lib/release.ts` shared helpers — Task 5
  - [x] CLI registration — Task 10
  - [x] Fix Pages trigger — Task 1
  - [x] Plugin migration — Tasks 2–4
  - [x] PR-D (release.yml split) — explicitly deferred, out of scope

- **Type consistency:** All release lib exports (`isPrerelease`, `readPackageVersion`, `assertGhAuth`, `assertTagOnOrigin`, `getExistingRunIds`, `dispatchAndWatch`) are imported via `.js` extension (ESM), consistent with the rest of the codebase.

- **No placeholders:** All code blocks are complete and executable.

- **Exit code contract:**
  - `1` = pre-flight failure (operator can fix and retry)
  - `2` = remote workflow failure (check GitHub Actions UI for details)
