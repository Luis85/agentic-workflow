# Release Scripts Design

**Date:** 2026-05-11  
**Status:** Approved — ready for implementation plan  
**Scope:** New `specorator release:*` CLI subcommands + repo structural fixes

---

## Problem

Three independent publish targets (npm package, Claude Code plugin, Astro product page) have no shared orchestration layer. A full release ceremony requires three separate manual actions with no coordination, no pre-flight validation, and no shared status. Any step can be silently skipped.

---

## Goals

1. `specorator release` — full ceremony, sequential, fail-fast
2. `specorator release:npm` — npm package + GitHub Release only
3. `specorator release:plugin` — Claude plugin bundle only
4. `specorator release:pages` — product page deploy only
5. Each independently triggerable; `release` composes the three
6. Local pre-flight catches problems before touching GitHub Actions
7. Scripts block until workflows complete (`gh run watch --exit-status`)

---

## Architecture

### Scripts (new files)

| File | CLI subcommand | Purpose |
|---|---|---|
| `scripts/release-npm.ts` | `release:npm` | Pre-flight → dispatch `release.yml` → watch |
| `scripts/release-plugin.ts` | `release:plugin` | Bundle check → dispatch plugin workflow → watch |
| `scripts/release-pages.ts` | `release:pages` | Auth check → dispatch `pages.yml` → watch |
| `scripts/release.ts` | `release` | Coordinator: confirm prompt → sequential calls → summary |

### Shared helpers (`scripts/lib/release.ts`)

```typescript
// gh workflow run + poll-for-run-id + watch
export function dispatchAndWatch(workflow: string, fields: Record<string, string>): void

// gh run list --workflow=X --limit=1 --json databaseId,status (retry loop)
export function getLatestRunId(workflow: string, afterMs: number): string

// gh auth status check
export function assertGhAuth(): void

// semver prerelease detection (has -rc / -alpha / -beta suffix)
export function isPrerelease(version: string): boolean
```

---

## `release:npm` Detail

**Inputs:** optional positional `version` arg; `--dry-run` flag; `--prerelease` flag (auto-detected if omitted)

**Pre-flight sequence:**
1. Read `package.json#version`; if positional arg provided, assert they match
2. `git ls-remote --tags origin vX.Y.Z` — tag must exist on `origin`
3. `npm run check:release-readiness -- --json` — Layer 1 readiness gate
4. `assertGhAuth()`

**Dispatch:**
```
gh workflow run release.yml \
  --field version=X.Y.Z \
  --field dry_run=false \
  --field confirm=X.Y.Z \
  --field publish_package=true \
  --field prerelease=<bool> \
  --field draft=false
```

**Watch:** `dispatchAndWatch` records timestamp, dispatches, polls `gh run list` for the new run ID (retry up to 10s), calls `gh run watch <id> --exit-status`.

**Exit codes:** 0 = success, 1 = pre-flight failure, 2 = workflow failure.

---

## `release:plugin` Detail

**Pre-flight:**
1. `npm run build:claude-plugin` — regenerate the plugin bundle locally (bundle is gitignored after PR-B; `--check` always fails on a clean checkout because there is no committed bundle to diff against)
2. `assertGhAuth()`

**Dispatch:** `gh workflow run publish-claude-plugin.yml --ref main`

**Watch:** same `dispatchAndWatch` pattern.

**Note:** The workflow auto-fires on every push to `main`. This command provides an explicit on-demand trigger when an out-of-band plugin update is needed without a code push.

---

## `release:pages` Detail

**Pre-flight:** `assertGhAuth()`

**Dispatch:** `gh workflow run pages.yml`

**Watch:** `dispatchAndWatch` pattern.

---

## `release` Coordinator Detail

**Inputs:** optional positional `version` arg; `--dry-run` flag

**Flow:**
```
1. Merge all three pre-flights (fail-fast)
2. Print summary of what will run
3. Interactive confirm: "Type X.Y.Z to proceed:"
4. run release:npm  → exit non-zero = abort
5. run release:plugin
6. run release:pages
7. Print ✓ / ✗ per step + elapsed time
```

**`--dry-run` mode:** runs all pre-flights and prints the `gh workflow run` commands it would execute, but does not dispatch anything.

---

## CLI Registration (`scripts/cli.ts`)

Add to `COMMANDS`:

```typescript
"release":        { description: "Full release ceremony: npm + plugin + pages", script: "scripts/release.ts" },
"release:npm":    { description: "Publish npm package and create GitHub Release", script: "scripts/release-npm.ts" },
"release:plugin": { description: "Publish Claude Code plugin bundle", script: "scripts/release-plugin.ts" },
"release:pages":  { description: "Deploy product page to GitHub Pages", script: "scripts/release-pages.ts" },
```

---

## Repo Structural Fixes (same milestone)

These unblock cleaner release operations and belong in the same delivery:

### Fix 1 — Complete plugin migration

**What:** Update `marketplace.json` to `git-subdir` source pointing at `dist/claude-plugin`; gitignore `claude-plugin/specorator/` in `main`.

**Why:** The orphan-branch workflow already builds `dist/claude-plugin` on every main push. The marketplace.json still points to the old relative path, so ~225 generated files remain tracked in main unnecessarily.

**How:**
```json
// .claude-plugin/marketplace.json — exact git-subdir syntax TBC against Claude Code plugin docs
{
  "plugins": [{
    "name": "specorator",
    "source": {
      "type": "git-subdir",
      "repo": "Luis85/agentic-workflow",
      "ref": "dist/claude-plugin",
      "path": "claude-plugin/specorator"
    }
  }]
}
```

**Implementation note:** The orphan branch workflow currently nests content under `claude-plugin/specorator/`. If `git-subdir` supports a `path` field, this layout is fine. If not, simplify the workflow to copy plugin content to the branch root and omit `path`. Validate during implementation against `code.claude.com/docs/en/plugin-marketplaces`.
Add to `.gitignore`:
```
claude-plugin/specorator/
```
File ADR-0043 recording the decision.

### Fix 2 — Fix Pages trigger

**What:** Replace `push: branches: product-page` with `push: branches: main, paths: [...]` + add `workflow_call:` trigger. Delete `product-page` branch.

**Why:** ADR-0037 requires "page reflects repository reality on every CI build." Current `product-page` branch trigger violates this — merging content to `main` does not deploy.

**New trigger block:**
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

### Fix 3 — Extract `release.yml` into reusable child workflows

**What:** Split `release.yml` (currently ~400 lines, mixes readiness + packing + attestation + GitHub Release + npm publish) into:
- `publish-npm.yml` — reusable (`workflow_call` + `workflow_dispatch`)
- `release.yml` — thin coordinator calling `publish-npm.yml`

**Why:** Enables `specorator release:npm` to target `publish-npm.yml` directly without triggering the full readiness suite when the local scripts have already validated readiness. Also reduces the blast radius of changes to the npm publish step.

**Note:** Low priority relative to Fixes 1 and 2; can be deferred to a follow-up PR if it adds delivery risk.

---

## Delivery Sequencing

| PR | Content | Blocks |
|---|---|---|
| PR-A | Fix Pages trigger (pages.yml + delete product-page branch) | Nothing |
| PR-B | Complete plugin migration (marketplace.json + gitignore + ADR-0043) | Nothing |
| PR-C | `scripts/lib/release.ts` + four release scripts + cli.ts registration | Nothing |
| PR-D | Extract `release.yml` → `publish-npm.yml` | PR-C (`release:npm` targets new workflow name) |

PR-A and PR-B can land in either order. PR-C can land independently. PR-D after PR-C.

---

## Out of Scope

- Release-please or Changesets integration (separate initiative, covered in #491)
- npm Trusted Publishing migration from v0.8.x (already working per ADR-0044)
- MCP server distribution (#316)
- Obsidian plugin (#96)
