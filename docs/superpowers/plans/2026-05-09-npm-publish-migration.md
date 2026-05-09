# npm Publish Migration Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Migrate Specorator's npm CLI from GitHub Packages (`@luis85/agentic-workflow`, auth-walled) to npmjs.com as `specorator` (unscoped, public, trusted-published with provenance). Ships as v0.7.0.

**Architecture:** Clean cut — GitHub Packages publish code deleted, not gated. `package.json#name` changes from `@luis85/agentic-workflow` to `specorator`. `release.yml` switches `setup-node` registry to `https://registry.npmjs.org`, drops the GH Packages publish step, adds an npmjs.com publish step using OIDC trusted publishing with `--provenance`. New ADR-0040 supersedes ADR-0024.

**Tech Stack:** Node 24, npm CLI, GitHub Actions, npmjs.com Trusted Publishing (OIDC), `npm publish --provenance`, `tsx`, vitest.

**Spec:** [`docs/superpowers/specs/2026-05-09-npm-publish-migration-design.md`](../specs/2026-05-09-npm-publish-migration-design.md)

**Branch:** `feat/npm-publish-migration` (off `develop`). Design doc already committed at `f0a4a06`.

---

## File structure

| File | Responsibility | Change |
|---|---|---|
| `docs/adr/0040-migrate-npm-publication-to-npmjs-com.md` | ADR superseding 0024; locks new package identity + registry | Create |
| `docs/adr/0024-lock-specorator-agentic-workflow-naming-contract.md` | Add `superseded-by: [ADR-0040]` to frontmatter | Modify (frontmatter only) |
| `package.json` | Package identity + publish config | Modify (name, version, publishConfig) |
| `scripts/lib/release-readiness.ts` | Layer 1 readiness expectations | Modify (constants) |
| `tests/scripts/release-readiness.test.ts` | Readiness check unit tests | Modify (fixtures) |
| `.github/workflows/release.yml` | Release workflow | Modify (registry, drop GH Packages step, add npmjs.com step, narrow permissions) |
| `docs/release-operator-guide.md` | Operator runbook | Modify (rewrite sections referencing GH Packages) |
| `docs/release-package-contents.md` | Package shape contract | Modify (registry references) |
| `docs/release-readiness-guide.md` | Readiness companion doc | Modify (registry references) |
| `README.md` | Status block | Modify (install posture) |
| `CHANGELOG.md` | Release notes | Modify (add v0.7.0 entry with **Breaking** section) |

---

### Task 1: Write ADR-0040

**Files:**
- Create: `docs/adr/0040-migrate-npm-publication-to-npmjs-com.md`
- Modify: `docs/adr/0024-lock-specorator-agentic-workflow-naming-contract.md` (frontmatter `superseded-by`)

- [ ] **Step 1: Read the ADR template**

  Read `templates/adr-template.md` to confirm frontmatter shape and section order. Run `cat templates/adr-template.md` if needed.

- [ ] **Step 2: Read ADR-0024 to identify the supersede touch points**

  Read `docs/adr/0024-lock-specorator-agentic-workflow-naming-contract.md`. Note the Decision section ("dual-name contract: `@luis85/agentic-workflow` is the GitHub Packages npm package identity"). The new ADR overrides the npm identity but preserves brand=Specorator, repo=`agentic-workflow`.

- [ ] **Step 3: Create `docs/adr/0040-migrate-npm-publication-to-npmjs-com.md`**

  Full content:

  ```markdown
  ---
  id: ADR-0040
  title: Migrate npm publication from GitHub Packages to npmjs.com
  status: accepted
  date: 2026-05-09
  deciders:
    - maintainer
  consulted:
    - docs/superpowers/specs/2026-05-09-npm-publish-migration-design.md
  informed:
    - template adopters
  supersedes: [ADR-0024]
  superseded-by: []
  tags: [identity, distribution, release]
  ---

  # ADR-0040 — Migrate npm publication from GitHub Packages to npmjs.com

  ## Status

  Accepted

  ## Context

  ADR-0024 locked the dual-name contract: brand = Specorator, repo and npm package identity = `agentic-workflow` (specifically `@luis85/agentic-workflow` published to GitHub Packages). The contract was correct at v0.5 / v0.6 where the package was a maintainer-facing artifact.

  Two facts changed the calculus during the v0.6.2 → v0.7.0 cycle:

  1. **GitHub Packages requires authentication for every install**, even of a public package. Adopters must configure `.npmrc` with `@luis85:registry=https://npm.pkg.github.com` plus a `_authToken` line and a GitHub PAT with `read:packages` scope. Documented in `docs/release-operator-guide.md` §5 step 4. This blocks adopter-facing install paths — the plugin-first install rollout (`docs/superpowers/specs/2026-05-09-plugin-first-install-design.md`) hit it directly when `/specorator:welcome` shells out to `specorator init --dry-run` and gets `command not found`.
  2. **No known adopters depend on the GitHub Packages line**. Versions v0.6.0–0.6.2 exist on the registry but no consumer has been observed. A clean cut is feasible without a deprecation runway.

  ## Decision

  Migrate npm publication to npmjs.com as `specorator` (unscoped, public). Use npmjs.com Trusted Publishing (OIDC) with `npm publish --provenance`. Remove the GitHub Packages publish path from `release.yml`. Deprecate the existing GitHub Packages versions (v0.6.0–0.6.2) with a one-shot pointer to the new package.

  Repository, brand, and v1.0 readiness boundaries are unchanged:

  - **Brand:** Specorator (unchanged).
  - **Repository:** `Luis85/agentic-workflow` (unchanged).
  - **GitHub Pages site URL:** `https://luis85.github.io/agentic-workflow/` (unchanged).
  - **npm package:** **`specorator`** on `https://registry.npmjs.org` (was `@luis85/agentic-workflow` on `https://npm.pkg.github.com`).

  Ship as v0.7.0 minor. Package identity change is breaking for any adopter pinning the old name; minor signals the shift.

  ## Considered options

  ### Option A — Migrate to npmjs.com only; remove GitHub Packages publish entirely

  - Pros: One canonical install path, no auth required, cleanest `release.yml`, supports `--provenance` via OIDC.
  - Cons: Requires ADR supersede, breaking package-name change, manual one-shot npmjs.com trusted publisher setup.

  ### Option B — Dual-publish to GitHub Packages and npmjs.com

  - Pros: Existing GH Packages adopters keep working; npmjs.com adopters get the new path.
  - Cons: Two manifests or build-time package.json swap, doubled `release.yml` complexity, two registries to monitor for drift, ongoing maintenance with no demonstrated benefit.

  ### Option C — Stay on GitHub Packages, document the auth steps

  - Pros: No breaking change, no new ADR.
  - Cons: Auth wall remains the canonical adopter friction; documenting it does not remove it.

  ## Consequences

  ### Positive

  - `npm install -g specorator` is a single, public, no-auth command.
  - `--provenance` adds a verifiable build attestation on npmjs.com.
  - Release workflow simpler: one publish step, no `NPM_TOKEN` env in the happy path.
  - Plugin-first install rollout unblocks: `/specorator:init` works for any adopter who has Node + npm.

  ### Negative

  - Package identity change is breaking. Anyone with `"@luis85/agentic-workflow"` pinned must switch to `"specorator"`.
  - One-shot manual setup of trusted publisher on npmjs.com required before the first OIDC-authenticated publish.
  - Existing GH Packages versions (v0.6.0–0.6.2) become orphaned; mitigated by `npm deprecate` with a pointer to the new package.

  ### Neutral

  - `NPM_TOKEN` repo secret stays as an emergency fallback for one cycle.
  - GH Packages publish *workflow code* is removed in v0.7.0; existing GH Packages versions remain installable indefinitely (they are just deprecated).
  - A future move to a `@specorator` org scope on npmjs.com remains possible through a superseding ADR.

  ## Compliance

  - `scripts/lib/release-readiness.ts` `EXPECTED_PACKAGE_NAME` is `specorator`; `EXPECTED_PACKAGE_REGISTRY` is `https://registry.npmjs.org`.
  - `package.json#name` is `specorator`; `publishConfig.registry` is `https://registry.npmjs.org`; `publishConfig.provenance` is `true`.
  - `.github/workflows/release.yml` has no GitHub Packages publish step; the npmjs.com publish step uses OIDC (no `NPM_TOKEN` env).
  - `docs/release-operator-guide.md` documents the npmjs.com publish path; GH Packages references are removed.

  ## References

  - Supersedes: [ADR-0024](0024-lock-specorator-agentic-workflow-naming-contract.md).
  - Design: [`docs/superpowers/specs/2026-05-09-npm-publish-migration-design.md`](../superpowers/specs/2026-05-09-npm-publish-migration-design.md).
  - npmjs.com Trusted Publishing: <https://docs.npmjs.com/trusted-publishers/>.
  - npm provenance: <https://docs.npmjs.com/generating-provenance-statements/>.
  - Plugin-first install design (paused, unblocked by this ADR): [`docs/superpowers/specs/2026-05-09-plugin-first-install-design.md`](../superpowers/specs/2026-05-09-plugin-first-install-design.md).
  ```

- [ ] **Step 4: Add `superseded-by` to ADR-0024 frontmatter**

  Edit `docs/adr/0024-lock-specorator-agentic-workflow-naming-contract.md`. Change line 13 from:

  ```yaml
  superseded-by: []
  ```

  to:

  ```yaml
  superseded-by: [ADR-0040]
  ```

- [ ] **Step 5: Run lint check**

  ```bash
  npx markdownlint-cli2 docs/adr/0040-migrate-npm-publication-to-npmjs-com.md docs/adr/0024-lock-specorator-agentic-workflow-naming-contract.md
  ```

  Expected: no output (clean).

- [ ] **Step 6: Commit**

  ```bash
  git add docs/adr/0040-migrate-npm-publication-to-npmjs-com.md docs/adr/0024-lock-specorator-agentic-workflow-naming-contract.md
  git commit -m "docs(adr): file ADR-0040 migrating npm publication to npmjs.com"
  ```

---

### Task 2: Update readiness check constants and tests (TDD)

**Files:**
- Modify: `scripts/lib/release-readiness.ts:40,45`
- Modify: `tests/scripts/release-readiness.test.ts`

The readiness check is the contract the workflow runs against. Update its expectations first; the test suite will fail before the fix and pass after, proving both the test and the change.

- [ ] **Step 1: Find the existing readiness tests for package name/registry**

  ```bash
  grep -n "EXPECTED_PACKAGE_NAME\|EXPECTED_PACKAGE_REGISTRY\|@luis85/agentic-workflow\|npm.pkg.github.com" tests/scripts/release-readiness.test.ts
  ```

  Note the line numbers — these are the assertions to flip.

- [ ] **Step 2: Update test expectations to the new constants (failing test)**

  In `tests/scripts/release-readiness.test.ts`, replace every occurrence of:
  - `"@luis85/agentic-workflow"` → `"specorator"` (in test fixtures)
  - `"https://npm.pkg.github.com"` → `"https://registry.npmjs.org"` (in test fixtures)

  Use `git grep` first to confirm scope:

  ```bash
  grep -c "@luis85/agentic-workflow\|npm.pkg.github.com" tests/scripts/release-readiness.test.ts
  ```

- [ ] **Step 3: Run the test to verify it fails**

  ```bash
  npx vitest run tests/scripts/release-readiness.test.ts
  ```

  Expected: failures naming `RELEASE_READINESS_PKG_NAME` and `RELEASE_READINESS_PKG_REGISTRY` because the source still has the old constants.

- [ ] **Step 4: Update the source constants**

  In `scripts/lib/release-readiness.ts`, replace lines 40 and 45:

  ```typescript
  /**
   * Expected `package.json#name` per ADR-0040 (migrated from `@luis85/agentic-workflow` on GitHub Packages).
   */
  export const EXPECTED_PACKAGE_NAME = "specorator";

  /**
   * Expected `package.json#publishConfig.registry` per ADR-0040 (migrated from `https://npm.pkg.github.com`).
   */
  export const EXPECTED_PACKAGE_REGISTRY = "https://registry.npmjs.org";
  ```

- [ ] **Step 5: Run the test to verify it passes**

  ```bash
  npx vitest run tests/scripts/release-readiness.test.ts
  ```

  Expected: PASS for the package name/registry assertions. If other assertions fail, they are expected — `EXPECTED_PACKAGE_FILES` may also need adjustment if `claude-plugin/` membership changed (verify by reading the existing list against the published surface; do not silently widen).

- [ ] **Step 6: Run the full unit suite**

  ```bash
  npm run verify -- --no-build
  ```

  Or, if the verify script does not accept that flag:

  ```bash
  npx vitest run
  ```

  Expected: green. If any test outside `release-readiness.test.ts` fails, it is referencing the old constants — fix in place.

- [ ] **Step 7: Commit**

  ```bash
  git add scripts/lib/release-readiness.ts tests/scripts/release-readiness.test.ts
  git commit -m "feat(readiness): switch expected package identity to specorator on npmjs.com (ADR-0040)"
  ```

---

### Task 3: Update `package.json` and bump to v0.7.0

**Files:**
- Modify: `package.json`

- [ ] **Step 1: Read current `package.json`**

  Confirm current shape before editing — the file evolves between releases. Pay attention to `name`, `version`, and the `publishConfig` block.

- [ ] **Step 2: Apply identity + version edits**

  Edit `package.json`. Change:

  - `"name": "@luis85/agentic-workflow"` → `"name": "specorator"`
  - `"version": "0.6.2"` → `"version": "0.7.0"`
  - `"publishConfig": { "registry": "https://npm.pkg.github.com", "access": "public" }` → `"publishConfig": { "registry": "https://registry.npmjs.org", "access": "public", "provenance": true }`

- [ ] **Step 3: Confirm `bin.specorator` is preserved**

  ```bash
  node -p "require('./package.json').bin"
  ```

  Expected: `{ specorator: './scripts/specorator-bin.mjs' }`. If absent, restore it — the CLI entrypoint is the whole point of npm publication.

- [ ] **Step 4: Confirm `files` array is preserved**

  ```bash
  node -p "require('./package.json').files"
  ```

  Expected: the existing whitelist (`.claude/`, `.claude-plugin/`, ..., `npm-shrinkwrap.json`). Do not modify the file list in this task; surface shape changes are out of scope.

- [ ] **Step 5: Regenerate the Claude plugin manifest**

  The plugin manifest version is auto-derived from `package.json#version`:

  ```bash
  npm run build:claude-plugin
  npm run check:claude-plugin
  ```

  Expected: `claude-plugin/specorator/.claude-plugin/plugin.json` updates to `"version": "0.7.0"`. Check passes.

- [ ] **Step 6: Run readiness check locally with v0.7.0 to validate end-to-end**

  ```bash
  RELEASE_VERSION=0.7.0 RELEASE_CI_STATUS=green RELEASE_VALIDATION_STATUS=green RELEASE_QUALITY_WAIVER="v0.7.0 npm publish migration: inherited template-development quality state, same as v0.6.x. ADR-0040 records the migration." npm run check:release-readiness -- --json
  ```

  Expected: `{"check": "check:release-readiness", "status": "pass", "errors": []}` modulo the workflow-permissions check (Task 4 fixes that).

  If the only error is `RELEASE_READINESS_WORKFLOW_PERMISSIONS`, that is expected at this stage — the workflow file is updated in Task 4.

- [ ] **Step 7: Commit**

  ```bash
  git add package.json claude-plugin/specorator/.claude-plugin/plugin.json
  git commit -m "feat(release): bump to v0.7.0 and switch package identity to specorator on npmjs.com"
  ```

---

### Task 4: Refactor `release.yml` for npmjs.com + OIDC trusted publishing

**Files:**
- Modify: `.github/workflows/release.yml`

This is the riskiest single edit. It removes the GH Packages publish step and replaces the registry. The workflow remains the same shape: readiness → pack → fresh-surface → confirm gate → attest → release create → publish → upload.

- [ ] **Step 1: Update the workflow header comment**

  Edit `.github/workflows/release.yml` lines 3–11. Replace the description with:

  ```yaml
  # Manual GitHub Release workflow.
  #
  # Composes `npm run check:release-readiness` (Layer 1 — release metadata),
  # `npm pack` to materialise a candidate archive, `npm run
  # check:release-package-contents` (Layer 2 — fresh-surface contract per
  # ADR-0021 / SPEC-V05-010), `actions/attest-build-provenance` for the
  # workflow-built tarball, `gh release create` for the canonical `vX.Y.Z` tag
  # on `main` per ADR-0020, `npm publish --provenance` to npmjs.com via
  # trusted publishing (ADR-0040), and `gh release upload` to attach the
  # package tarball as a release asset.
  ```

- [ ] **Step 2: Narrow the workflow permissions block**

  `packages: write` was needed for GitHub Packages publish; npmjs.com trusted publishing uses `id-token: write` only.

  Edit lines 67–71. Replace with:

  ```yaml
  permissions: # zizmor: ignore[excessive-permissions,undocumented-permissions]
    contents: write # zizmor: ignore[excessive-permissions]
    attestations: write # zizmor: ignore[excessive-permissions]
    id-token: write # zizmor: ignore[excessive-permissions]
  ```

  This will fail the readiness check until Task 5 updates the `REQUIRED_WORKFLOW_PERMISSIONS` constant to drop `packages`.

- [ ] **Step 3: Update `setup-node` registry-url and remove scope**

  Edit lines 88–99. Replace the comment block + step with:

  ```yaml
        # `registry-url` writes `~/.npmrc` so `npm publish` resolves the
        # registry to npmjs.com. The `scope` field is unnecessary because the
        # package is unscoped (`specorator`), per ADR-0040.
        #
        # No `NODE_AUTH_TOKEN` is needed — the publish step below uses
        # npmjs.com Trusted Publishing via the OIDC token that GitHub Actions
        # mints from the workflow's `id-token: write` permission. Trusted
        # publishing must be configured once on npmjs.com pointing to this
        # repo + workflow path before the first OIDC-authenticated publish.
        - name: Setup Node
          uses: actions/setup-node@48b55a011bda9f5d6aeb4c2d9c7362e8dae4041e # v6.4.0
          with:
            node-version: 24
            cache: npm
            registry-url: 'https://registry.npmjs.org'
  ```

- [ ] **Step 4: Replace the GitHub Packages publish step with an npmjs.com publish step**

  Locate the `Publish to GitHub Packages` step (around lines 321–387 — read first to confirm exact position). Delete from `# Step 10 — publish the package to GitHub Packages.` through the end of that step (just before the standalone `Step 11` comment block at line 389).

  Replace with:

  ```yaml
        # Step 10 — publish the package to npmjs.com via Trusted Publishing
        # (ADR-0040). `actions/setup-node` wrote `~/.npmrc` pointing at
        # `https://registry.npmjs.org`. `id-token: write` (declared at the
        # workflow level) lets `npm publish --provenance` mint the OIDC
        # token; npmjs.com verifies it against the trusted publisher
        # configuration registered in the npmjs.com web UI.
        #
        # The pre-flight check short-circuits before `npm publish` if
        # `package.json` drifted from `INPUT_VERSION` between Layer 1
        # readiness and now (defence-in-depth against tag-race / late-merge).
        #
        # The step is gated on `! dry_run && publish_package` so candidate
        # runs (draft / pre-release / non-package release) do not publish a
        # stable package version. The operator opts in by setting
        # `publish_package: true` alongside `dry_run: false` and a matching
        # `confirm` input.
        #
        # Idempotency: when a previous run published successfully but failed
        # in step 11 (asset upload), rerunning the workflow with the same
        # inputs would otherwise die here with `EPUBLISHCONFLICT` — `npm
        # publish` is not repeatable for the same `name@version`. Query the
        # registry first and branch on the result:
        #   - exit 0 + version present → already published, skip npm publish
        #     so step 11 gets a chance to recover the asset upload.
        #   - npm E404 → version genuinely not published, proceed.
        #   - any other failure (transient registry / auth / DNS) → fail
        #     closed.
        - name: Publish to npmjs.com
          if: ${{ ! inputs.dry_run && inputs.publish_package }}
          env:
            INPUT_VERSION: ${{ inputs.version }}
            TARBALL: ${{ steps.pack.outputs.tarball }}
          run: |
            actual="$(node -p "require('./package.json').name + '@' + require('./package.json').version")"
            expected="specorator@${INPUT_VERSION}"
            if [ "$actual" != "$expected" ]; then
              echo "::error::package.json identity (${actual}) does not match expected (${expected}) — refusing to publish (ADR-0040)" >&2
              exit 1
            fi
            set +e
            view_output="$(npm view "specorator@${INPUT_VERSION}" version --json 2>&1)"
            view_exit=$?
            set -e
            if [ "$view_exit" -eq 0 ] && echo "$view_output" | grep -q "\"${INPUT_VERSION}\""; then
              echo "::notice::version ${INPUT_VERSION} already published to npmjs.com — skipping npm publish (idempotent rerun, NFR-V05-005)"
            elif echo "$view_output" | grep -qE "\"code\": *\"E404\"|E404|code E404|404 Not Found"; then
              # Publish the byte-identical tarball produced in step 5 so the
              # published archive equals the GitHub Release asset uploaded in
              # step 11 (T-V05-013). `--provenance` opts into npm provenance
              # via the OIDC token from `id-token: write`.
              npm publish --provenance "${TARBALL}"
            else
              echo "::error::npm view failed with a non-404 error — refusing to publish so EPUBLISHCONFLICT cannot mask a real failure" >&2
              echo "$view_output" >&2
              exit 1
            fi
  ```

- [ ] **Step 5: Lint the workflow file**

  ```bash
  npx zizmor .github/workflows/release.yml 2>&1 | tail -30
  ```

  Expected: no new `excessive-permissions` or `template-injection` findings. The `use-trusted-publishing` audit that was previously suppressed at the GH Packages step is no longer needed (we are now using trusted publishing). Confirm the suppression is gone.

  ```bash
  grep -n "use-trusted-publishing" .github/workflows/release.yml
  ```

  Expected: no matches. If a stale suppression remains, remove it.

- [ ] **Step 6: Commit**

  ```bash
  git add .github/workflows/release.yml
  git commit -m "feat(release): switch publish step to npmjs.com trusted publishing with provenance (ADR-0040)"
  ```

---

### Task 5: Update `REQUIRED_WORKFLOW_PERMISSIONS` to drop `packages: write`

**Files:**
- Modify: `scripts/lib/release-readiness.ts:65–70`
- Modify: `tests/scripts/release-readiness.test.ts` (any fixture asserting the old four-key set)

After Task 4, the workflow no longer declares `packages: write`. The readiness check must allow that.

- [ ] **Step 1: Find tests that assert the four-key permissions set**

  ```bash
  grep -n "packages.*write\|REQUIRED_WORKFLOW_PERMISSIONS" tests/scripts/release-readiness.test.ts
  ```

- [ ] **Step 2: Update the test fixtures**

  In `tests/scripts/release-readiness.test.ts`, remove `packages: 'write'` from any "valid permissions" fixture. Add or update a test asserting that a workflow declaring `packages: write` produces a `RELEASE_READINESS_WORKFLOW_PERMISSIONS` diagnostic (since `packages` will no longer be in the allowed key set).

  If an existing test asserts the diagnostic for an **extra** permission (e.g. `pull-requests: write`), use the same shape and substitute `packages: write` if no fixture currently covers the rejection path.

- [ ] **Step 3: Run the tests to verify they fail**

  ```bash
  npx vitest run tests/scripts/release-readiness.test.ts
  ```

  Expected: failures pointing at the permissions assertions.

- [ ] **Step 4: Update the source constant**

  Edit `scripts/lib/release-readiness.ts` lines 53–70. Replace the comment + constant with:

  ```typescript
  /**
   * Least-privilege workflow permissions allowed on the manual release workflow
   * per ADR-0020 / ADR-0040 / SPEC-V05-002 / NFR-V05-001.
   *
   * The set is exhaustive — any other key (for example `actions: write`,
   * `pull-requests: write`, or `packages: write`) is a violation, and any
   * value other than the one below for a permitted key is a violation. The
   * check applies to both the workflow-level `permissions:` block and any
   * `jobs.<job>.permissions` block so a compliant top-level cannot be widened
   * by a job override (Codex round-3 P1 on PR #158). `attestations: write` and
   * `id-token: write` are required so the release workflow can emit build
   * provenance for the packed release tarball (#387) and authenticate npmjs.com
   * trusted publishing via OIDC (ADR-0040). `packages: write` is no longer
   * required because GitHub Packages publication has been removed (ADR-0040).
   */
  export const REQUIRED_WORKFLOW_PERMISSIONS: Readonly<Record<string, string>> = {
    contents: "write",
    attestations: "write",
    "id-token": "write",
  };
  ```

- [ ] **Step 5: Run the tests to verify they pass**

  ```bash
  npx vitest run tests/scripts/release-readiness.test.ts
  ```

  Expected: green.

- [ ] **Step 6: Re-run the local readiness check end-to-end**

  ```bash
  RELEASE_VERSION=0.7.0 RELEASE_CI_STATUS=green RELEASE_VALIDATION_STATUS=green RELEASE_QUALITY_WAIVER="v0.7.0 npm publish migration per ADR-0040" npm run check:release-readiness -- --json
  ```

  Expected: `{"status": "pass", "errors": []}`. If `RELEASE_READINESS_WORKFLOW_PERMISSIONS` still fires, re-read `.github/workflows/release.yml` and confirm `packages: write` was actually removed in Task 4.

- [ ] **Step 7: Commit**

  ```bash
  git add scripts/lib/release-readiness.ts tests/scripts/release-readiness.test.ts
  git commit -m "feat(readiness): drop packages: write from required workflow permissions (ADR-0040)"
  ```

---

### Task 6: Update `docs/release-operator-guide.md`

**Files:**
- Modify: `docs/release-operator-guide.md`

The operator guide drives every dispatch. Sections to update: §1 (preconditions), §3 (pre-flight readiness), §5 (stable publish path), §5.1 (provenance posture), §6 (rollback), §7.1 (failed publish recovery), §10 (diagnostic codes), §11 (references). The fundamental flow is unchanged — only the publish target and the auth model.

- [ ] **Step 1: Read the current guide**

  ```bash
  wc -l docs/release-operator-guide.md
  ```

  ~485 lines. Read the table of contents from the heading list:

  ```bash
  grep -n "^## " docs/release-operator-guide.md
  ```

- [ ] **Step 2: Update §1 pre-condition 4 (token requirement)**

  Find the "GitHub Packages publish credential" line (around line 26). Replace pre-condition 4 with:

  ```markdown
  4. npmjs.com Trusted Publishing configured for this repo + `release.yml` workflow path (ADR-0040). The workflow declares `id-token: write` so `npm publish --provenance` can mint the OIDC token automatically; no `NPM_TOKEN` env is needed in the happy path.
  ```

  Also remove or update any reference to `GITHUB_TOKEN` with `packages: write` in §1.

- [ ] **Step 3: Rewrite §5 (Stable publish path)**

  Locate `## 5. Stable publish path`. The flow stays the same; only the publish line and verification commands change. Replace the verification block with:

  ```markdown
  3. Verify on `https://github.com/Luis85/agentic-workflow/releases/tag/vX.Y.Z`:
     - Release notes body matches the dry-run preview.
     - Tarball asset is attached.
     - Tarball provenance verifies with `gh attestation verify`:

       ```bash
       gh release download "vX.Y.Z" \
         --repo Luis85/agentic-workflow \
         --pattern "*.tgz" \
         --dir /tmp/specorator-release
       gh attestation verify /tmp/specorator-release/*.tgz \
         --repo Luis85/agentic-workflow
       ```

     - npmjs.com page shows `specorator@X.Y.Z` with a provenance badge linking to the GitHub Actions run (only if `publish_package: true`):

       ```bash
       npm view specorator@X.Y.Z --registry https://registry.npmjs.org
       ```

  4. Smoke-test the consumer install path against the published package:

       ```bash
       (
         cd "$(mktemp -d)"
         npm install -g specorator
         specorator --version
         specorator init --dry-run --target ./fake-target
       )
       ```

       No `.npmrc` configuration, no PAT — npmjs.com is public and unauthenticated for read.
  ```

- [ ] **Step 4: Rewrite §5.1 (Release provenance posture)**

  Replace the table and surrounding text with:

  ```markdown
  ## 5.1 Release provenance posture

  Release provenance has two surfaces, both produced by the release workflow:

  | Surface | Posture | Mechanism |
  |---|---|---|
  | GitHub Release tarball | Required for non-dry-run releases. | `actions/attest-build-provenance` runs against the packed `.tgz` after the fresh-surface check and confirm gate, before the GitHub Release is created. Verify with `gh attestation verify`. |
  | npmjs.com package | Required for non-dry-run releases when `publish_package: true`. | `npm publish --provenance` via npmjs.com Trusted Publishing (OIDC). The provenance statement appears on the npmjs.com package page and is verifiable with `npm view specorator@X.Y.Z --registry https://registry.npmjs.org --json`. |

  Both attestations bind the artifact to this repository's `.github/workflows/release.yml` workflow run. Consumers can verify either chain without trusting maintainer signatures.

  Trusted publishing on npmjs.com requires a one-time setup (Repo: `Luis85/agentic-workflow`, Workflow: `.github/workflows/release.yml`, Environment: none). Configure once via the npmjs.com web UI; subsequent dispatches authenticate via the OIDC token automatically.
  ```

- [ ] **Step 5: Update §5.2 (SBOM posture) only if the existing copy references `@luis85` or GitHub Packages**

  Read the section first; if it is registry-agnostic, skip. If it names GitHub Packages, replace with the npmjs.com equivalent (no behavioural change — SBOM posture is still deferred per existing decision).

- [ ] **Step 6: Update §6 (Rollback) for the new package name**

  In the rollback table, replace every `npm deprecate @luis85/agentic-workflow@X.Y.Z` with:

  ```bash
  npm deprecate specorator@X.Y.Z "<reason>"
  ```

  And every `npm unpublish @luis85/agentic-workflow@X.Y.Z` with:

  ```bash
  npm unpublish specorator@X.Y.Z
  ```

  (npmjs.com unpublish window is 72 hours.)

- [ ] **Step 7: Update §7.1 (Failed publish recovery)**

  This is the most invasive section to rewrite. The auth model changes from `NODE_AUTH_TOKEN` + `.npmrc` scoped to `@luis85` to OIDC + bare publish. Replace the full §7.1 block (from `### 7.1 npm publish failed after gh release create succeeded` through the closing paragraph before §7.2) with:

  ```markdown
  ### 7.1 `npm publish` failed after `gh release create` succeeded

  Symptom: the GitHub Release exists (the tarball may or may not be attached), but `npm view specorator@X.Y.Z --registry https://registry.npmjs.org` reports `404`. Cause: network blip, registry hiccup, OIDC token mint failure, or `EPUBLISHCONFLICT` from a prior partial run.

  Recovery — rerun the release workflow with the same inputs. As of ADR-0040 the workflow's publish step is idempotent (NFR-V05-005): it queries `npm view` first and skips publish when the version already exists. Trusted publishing handles auth automatically.

  If the rerun fails again, fall back to a manual publish from a local checkout of `vX.Y.Z`. This requires the `NPM_TOKEN` repo secret (kept as emergency fallback per ADR-0040):

  ```bash
  # Run the whole block as a paste-once unit. The trap removes the credential
  # file before the subshell returns control. NPM_TOKEN is exported only
  # inside the subshell.
  (
    set -e
    trap 'rm -f .npmrc' EXIT

    # 0. From a clean clone, check out the exact tagged commit.
    git fetch --tags origin
    git checkout vX.Y.Z

    # 1. Authenticate npm against npmjs.com using the emergency NPM_TOKEN.
    export NPM_TOKEN=<repo-secret-value>
    cat > .npmrc <<'EOF'
  //registry.npmjs.org/:_authToken=${NPM_TOKEN}
  EOF

    # 2. Build the publication-canonical archive.
    npm ci
    cp package-lock.json npm-shrinkwrap.json
    npm run build:release-archive -- --out .release-staging
    TARBALL="$(npm pack --silent ./.release-staging)"

    # 3. Idempotent publish (no provenance — manual recovery cannot mint OIDC).
    set +e
    view_output="$(npm view "specorator@X.Y.Z" version --json 2>&1)"
    view_exit=$?
    set -e
    if [ "$view_exit" -eq 0 ] && echo "$view_output" | grep -q '"X.Y.Z"'; then
      echo "Already published — skipping npm publish"
    elif echo "$view_output" | grep -qE '"code": *"E404"|E404|code E404|404 Not Found'; then
      npm publish "${TARBALL}"
    else
      echo "npm view failed with a non-404 error — refusing to publish" >&2
      echo "$view_output" >&2
      exit 1
    fi

    # 4. Replace any partial release asset.
    gh release upload "vX.Y.Z" "${TARBALL}" --clobber
  )
  ```

  Note: a manual recovery publish via NPM_TOKEN does not produce a provenance statement — only the OIDC trusted-publishing path emits provenance. If provenance must be present, prefer the workflow rerun path. If a recovery publish landed without provenance, document it in the implementation log.
  ```

- [ ] **Step 8: Update §10 (Diagnostic codes)**

  In the Layer 1 table, update the values for two existing codes (the codes themselves are stable):

  - `RELEASE_READINESS_PKG_NAME` description: change `≠ @luis85/agentic-workflow` to `≠ specorator`.
  - `RELEASE_READINESS_PKG_REGISTRY` description: change `≠ https://npm.pkg.github.com` to `≠ https://registry.npmjs.org`.
  - `RELEASE_READINESS_WORKFLOW_PERMISSIONS` description: update to reflect the new three-key set `{ contents: write, attestations: write, id-token: write }`.

- [ ] **Step 9: Update §11 (References)**

  Add to the reference list:

  ```markdown
  - npm trusted publishing setup: <https://docs.npmjs.com/trusted-publishers/>.
  - ADR-0040 — Migrate npm publication from GitHub Packages to npmjs.com: [`docs/adr/0040-migrate-npm-publication-to-npmjs-com.md`](adr/0040-migrate-npm-publication-to-npmjs-com.md).
  ```

  Remove or update any reference to `https://github.com/Luis85/agentic-workflow/packages` (GitHub Packages page) — link to the npmjs.com page once published, or leave as a TODO link to be filled when the package exists.

- [ ] **Step 10: Lint the doc**

  ```bash
  npx markdownlint-cli2 docs/release-operator-guide.md
  ```

  Expected: clean. Fix any line-length or list-style issues in place.

- [ ] **Step 11: Commit**

  ```bash
  git add docs/release-operator-guide.md
  git commit -m "docs(release): rewrite operator guide for npmjs.com publish path (ADR-0040)"
  ```

---

### Task 7: Update `docs/release-package-contents.md` and `docs/release-readiness-guide.md`

**Files:**
- Modify: `docs/release-package-contents.md`
- Modify: `docs/release-readiness-guide.md`

These two docs reference the package name and registry in passing. Sweep both for `@luis85/agentic-workflow` and `npm.pkg.github.com` and replace with the npmjs.com equivalent.

- [ ] **Step 1: Audit both files for stale references**

  ```bash
  grep -n "@luis85/agentic-workflow\|npm.pkg.github.com\|GitHub Packages" docs/release-package-contents.md docs/release-readiness-guide.md
  ```

- [ ] **Step 2: Replace each occurrence in context**

  For each match, read 2–3 lines of context and decide whether to substitute `specorator` / `https://registry.npmjs.org` / `npmjs.com`, or whether the line refers to historical context (e.g. "v0.5 used `@luis85/agentic-workflow` on GitHub Packages") and should stay as-is.

  Default substitutions:
  - `@luis85/agentic-workflow` → `specorator`
  - `https://npm.pkg.github.com` → `https://registry.npmjs.org`
  - `GitHub Packages` → `npmjs.com` (in current-state copy; preserve in historical references)

- [ ] **Step 3: Lint both files**

  ```bash
  npx markdownlint-cli2 docs/release-package-contents.md docs/release-readiness-guide.md
  ```

- [ ] **Step 4: Commit**

  ```bash
  git add docs/release-package-contents.md docs/release-readiness-guide.md
  git commit -m "docs(release): sync release-package-contents and readiness-guide for npmjs.com (ADR-0040)"
  ```

---

### Task 8: Update README status block + CHANGELOG

**Files:**
- Modify: `README.md` (status block on line 9)
- Modify: `CHANGELOG.md`

- [ ] **Step 1: Update the README status block**

  Edit `README.md` line 3 (version badge) — change `v0.6.2` to `v0.7.0`.

  Edit line 9 (status note). Replace with:

  ```markdown
  > **Status:** v0.7.0 — npm publication migrated from GitHub Packages (`@luis85/agentic-workflow`) to npmjs.com as `specorator` (unscoped, public). Adopters now run `npm install -g specorator` with no `.npmrc` configuration or PAT. Trusted publishing via OIDC emits a provenance statement on every release. v0.6.2 patched the Layer 1 readiness `refs/heads/main` lookup. v0.6.1 shipped Specorator as a Claude Code plugin. v0.6.0 introduced the Astro 6 product page. Claude Code is first-class; Codex, Cursor, Aider, Copilot, and Gemini have Markdown-based walkthroughs. **Breaking:** the GitHub Packages package `@luis85/agentic-workflow` is deprecated; existing versions still install but new releases land only on npmjs.com.
  ```

  Do **not** change the "Get Started In 5 Minutes" block in this PR — that is the plugin-first install rollout's scope.

- [ ] **Step 2: Add a v0.7.0 entry to `CHANGELOG.md`**

  Edit `CHANGELOG.md`. Insert a new section above the existing `## [v0.6.2]` heading:

  ```markdown
  ## [v0.7.0] — 2026-05-09

  ### Breaking

  - npm package renamed from `@luis85/agentic-workflow` (on GitHub Packages) to `specorator` (on npmjs.com). Adopters who pinned the old name must switch:
    ```diff
    - "@luis85/agentic-workflow": "^0.6.2"
    + "specorator": "^0.7.0"
    ```
    Existing GitHub Packages versions (v0.6.0–0.6.2) are deprecated with a pointer to the new package. ADR-0040 supersedes ADR-0024.

  ### Changed

  - `release.yml` publishes to npmjs.com via npmjs.com Trusted Publishing (OIDC) with `npm publish --provenance`. GitHub Packages publish step removed.
  - Workflow permissions narrowed: `packages: write` removed (no longer needed); the required set is now `{ contents: write, attestations: write, id-token: write }`.
  - `scripts/lib/release-readiness.ts` `EXPECTED_PACKAGE_NAME` and `EXPECTED_PACKAGE_REGISTRY` updated to `specorator` and `https://registry.npmjs.org`.
  - `docs/release-operator-guide.md` rewrites §5 (publish path), §5.1 (provenance posture), §6 (rollback), §7.1 (failed publish recovery), and §10 (diagnostic codes) for the npmjs.com path.

  ### Added

  - ADR-0040 — Migrate npm publication from GitHub Packages to npmjs.com.
  - npm provenance attestation on every released version (visible on the npmjs.com package page).

  ---
  ```

  Also fold any items from the existing `## [Unreleased]` section into v0.7.0 if applicable; otherwise leave `[Unreleased]` empty above v0.7.0.

- [ ] **Step 3: Lint the changed files**

  ```bash
  npx markdownlint-cli2 README.md CHANGELOG.md
  ```

- [ ] **Step 4: Run `npm run verify`**

  ```bash
  npm run verify
  ```

  Expected: green. The `check:public-surfaces` script verifies the README badge / version / changelog entry are aligned with `package.json#version`.

- [ ] **Step 5: Commit**

  ```bash
  git add README.md CHANGELOG.md
  git commit -m "docs(release): announce v0.7.0 npm publish migration in README and CHANGELOG"
  ```

---

### Task 9: Push branch, open PR, watch CI

**Files:** none.

- [ ] **Step 1: Push the topic branch**

  ```bash
  git push -u origin feat/npm-publish-migration
  ```

- [ ] **Step 2: Open the PR**

  ```bash
  gh pr create --base develop --head feat/npm-publish-migration \
    --title "feat(release): migrate npm publication to npmjs.com as specorator (v0.7.0)" \
    --body "$(cat <<'EOF'
  ## Summary

  Migrate Specorator's npm CLI from GitHub Packages (`@luis85/agentic-workflow`, auth-walled) to npmjs.com as `specorator` (unscoped, public, OIDC-trusted-publish with provenance). Ships as v0.7.0.

  Implements [`docs/superpowers/specs/2026-05-09-npm-publish-migration-design.md`](../blob/develop/docs/superpowers/specs/2026-05-09-npm-publish-migration-design.md). Unblocks the paused [`docs/superpowers/specs/2026-05-09-plugin-first-install-design.md`](../blob/develop/docs/superpowers/specs/2026-05-09-plugin-first-install-design.md) by making `npm install -g specorator` a one-line, no-auth install.

  ### Breaking

  - npm package name: `@luis85/agentic-workflow` → `specorator`.
  - Registry: `https://npm.pkg.github.com` → `https://registry.npmjs.org`.
  - Existing GH Packages versions (v0.6.0–0.6.2) deprecated as a one-shot post-merge step; existing installs keep working.

  ### Changes

  - ADR-0040 supersedes ADR-0024.
  - `package.json`: `name` = `specorator`, `version` = `0.7.0`, `publishConfig.registry` = npmjs.com, `publishConfig.provenance` = true.
  - `.github/workflows/release.yml`: switch `setup-node` registry, drop `Publish to GitHub Packages` step, add `Publish to npmjs.com` step using OIDC trusted publishing with `--provenance`. Workflow permissions narrowed (drop `packages: write`).
  - `scripts/lib/release-readiness.ts`: update `EXPECTED_PACKAGE_NAME`, `EXPECTED_PACKAGE_REGISTRY`, `REQUIRED_WORKFLOW_PERMISSIONS`. Tests follow.
  - `docs/release-operator-guide.md`: rewrite §1, §5, §5.1, §6, §7.1, §10 for npmjs.com.
  - `docs/release-package-contents.md`, `docs/release-readiness-guide.md`: sync.
  - `README.md` status block + `CHANGELOG.md` v0.7.0 entry with **Breaking** section.

  ### Operator post-merge checklist (NOT automated)

  Documented in the operator guide; requires human authorisation per Article IX:

  1. Manually publish v0.7.0-rc.0 (or accept first dispatch as the bootstrap) via `NPM_TOKEN` to claim the `specorator` name on npmjs.com.
  2. Configure trusted publisher on npmjs.com web UI: Repo `Luis85/agentic-workflow`, Workflow `.github/workflows/release.yml`, Environment none.
  3. Dispatch v0.7.0 stable publish via `release.yml`. Confirm provenance badge appears on npmjs.com.
  4. Run one-shot deprecation: `npm deprecate @luis85/agentic-workflow@'<=0.6.2' "..." --registry https://npm.pkg.github.com` (requires GH Packages PAT).
  5. Resume `docs/plugin-first-install` branch and rebase on develop.

  ## Test plan

  - [x] `npm run verify` green locally with `RELEASE_QUALITY_WAIVER` for inherited template-development quality state.
  - [x] `npm run check:release-readiness` green for v0.7.0 with the new package identity.
  - [x] `npx vitest run tests/scripts/release-readiness.test.ts` green.
  - [ ] CI green on this PR.
  - [ ] After merge + dispatch: `npm install -g specorator` from a clean folder; `specorator --version` prints `0.7.0`.
  - [ ] After merge + dispatch: `gh attestation verify` against the GitHub Release tarball + npm provenance badge visible on npmjs.com.

  🤖 Generated with [Claude Code](https://claude.com/claude-code)
  EOF
  )"
  ```

- [ ] **Step 3: Watch CI**

  ```bash
  gh pr checks <PR-NUMBER> --watch --interval 15
  ```

  Expected: all checks green. Likely failures:
  - `Verify` may flag `RELEASE_READINESS_QUALITY` if the `RELEASE_QUALITY_WAIVER` repo variable is not set; that is unrelated to this PR's substance and matches the v0.6.2 ship pattern.
  - `Conventional Commits PR title` requires the `feat:` prefix used in the title above.

- [ ] **Step 4: Address review comments**

  Per `.claude/memory/feedback_pr_review_loop.md`, re-request review after every push. Loop until approval.

- [ ] **Step 5: Merge to develop**

  Squash-merge via `gh pr merge <PR-NUMBER> --squash --delete-branch` after CI green + review approval.

---

### Task 10: Promote develop → main via release branch

**Files:** none. Branch + PR work only.

- [ ] **Step 1: Cut release branch from develop**

  ```bash
  git fetch origin
  git checkout -b release/v0.7.0 origin/develop
  ```

- [ ] **Step 2: Merge main into release branch (sync)**

  ```bash
  git merge origin/main --no-ff -m "chore(release): merge main into release/v0.7.0 ahead of promotion"
  ```

  Expected: clean merge or a small conflict from any post-v0.6.2 hotfixes on main. Resolve in favour of develop.

- [ ] **Step 3: Push release branch**

  ```bash
  git push -u origin release/v0.7.0:release/v0.7.0
  ```

- [ ] **Step 4: Open release/v0.7.0 → main PR**

  Same shape as v0.6.2's PR #400. Title `chore(release): promote v0.7.0 to main`. Body lists the included PRs (this migration PR + any other develop work since v0.6.2).

- [ ] **Step 5: Merge after CI green**

  ```bash
  gh pr merge <PR-NUMBER> --merge --delete-branch
  ```

  Use `--merge` (not squash) to preserve the develop history on main for the release branch.

---

### Task 11: Cut v0.7.0 tag on main merge SHA

**Files:** none.

- [ ] **Step 1: Resolve the merge SHA**

  ```bash
  RELEASE_SHA="$(gh pr view <PR-NUMBER> --json mergeCommit --jq .mergeCommit.oid)"
  git fetch origin --tags
  git fetch origin main:main
  git log -1 --pretty="%H %s" "$RELEASE_SHA"
  ```

  Expected: subject reads `Merge pull request #<N> from Luis85:release/v0.7.0`.

- [ ] **Step 2: Cut and push the tag**

  ```bash
  git tag v0.7.0 "$RELEASE_SHA"
  git push origin v0.7.0
  ```

  Expected: `[new tag] v0.7.0 -> v0.7.0`.

---

### Task 12: One-shot pre-publish — claim `specorator` on npmjs.com

**Files:** none. Runs once, locally.

The trusted publisher cannot be configured on npmjs.com for a name that does not exist. First publish has to be either:
- A manual `npm publish` via `NPM_TOKEN` from a local checkout, OR
- An initial CI dispatch where `Publish to npmjs.com` falls back to `NPM_TOKEN` because trusted publishing is not yet active.

The local path is faster and more controlled. Recommended.

- [ ] **Step 1: Generate an npm access token (manual UI step)**

  On npmjs.com web UI, logged in as `pago85`, generate an **automation token** (legacy or granular publish token). Store as the `NPM_TOKEN` repo secret (already exists per user constraint) and as a local environment variable for this one-shot.

- [ ] **Step 2: From a clean clone of `v0.7.0`, publish manually**

  ```bash
  (
    set -e
    trap 'rm -f .npmrc' EXIT
    git clone --depth 1 --branch v0.7.0 https://github.com/Luis85/agentic-workflow.git /tmp/specorator-bootstrap
    cd /tmp/specorator-bootstrap
    export NPM_TOKEN=<token-from-step-1>
    cat > .npmrc <<'EOF'
  //registry.npmjs.org/:_authToken=${NPM_TOKEN}
  EOF
    npm ci
    cp package-lock.json npm-shrinkwrap.json
    npm run build:release-archive -- --out .release-staging
    TARBALL="$(npm pack --silent ./.release-staging)"
    npm publish "${TARBALL}"
  )
  ```

  Expected: `+ specorator@0.7.0` printed by npm publish. The package now exists on npmjs.com.

- [ ] **Step 3: Verify the publication**

  ```bash
  npm view specorator version --registry https://registry.npmjs.org
  ```

  Expected: `0.7.0`.

---

### Task 13: Configure trusted publisher on npmjs.com (manual web UI)

**Files:** none. Web UI work.

- [ ] **Step 1: Open the package settings on npmjs.com**

  Navigate to `https://www.npmjs.com/package/specorator/access`, logged in as `pago85`.

- [ ] **Step 2: Add a trusted publisher**

  Click "Add trusted publisher". Set:
  - Publisher: GitHub Actions
  - Repository owner: `Luis85`
  - Repository: `agentic-workflow`
  - Workflow filename: `release.yml`
  - Environment name: (leave blank)

  Save.

- [ ] **Step 3: Confirm**

  The package access page should now list the trusted publisher. From this point forward, `npm publish --provenance` from the configured workflow authenticates via OIDC.

---

### Task 14: Dispatch v0.7.0 release via release.yml (smoke + stable)

**Files:** none.

- [ ] **Step 1: Pre-flight Layer 1 readiness locally**

  ```bash
  RELEASE_VERSION=0.7.0 RELEASE_CI_STATUS=green RELEASE_VALIDATION_STATUS=green RELEASE_QUALITY_WAIVER="v0.7.0 npm publish migration per ADR-0040" npm run check:release-readiness -- --json
  ```

  Expected: `{"status": "pass", "errors": []}`.

- [ ] **Step 2: Verify Immutable Releases setting is disabled**

  ```bash
  gh api repos/Luis85/agentic-workflow/immutable-releases
  ```

  Expected: `{"enabled":false,...}` (or HTTP 404).

- [ ] **Step 3: Dispatch dry-run**

  ```bash
  gh workflow run release.yml -f version=0.7.0 -f dry_run=true -f prerelease=false -f draft=false -f publish_package=false -f confirm=""
  ```

  Watch:

  ```bash
  sleep 8
  RUN_ID="$(gh run list --workflow release.yml --limit 1 --json databaseId --jq '.[0].databaseId')"
  gh run watch "$RUN_ID" --exit-status
  ```

  Expected: green Layer 1, green Layer 2 fresh-surface, dry-run candidate logged.

- [ ] **Step 4: Dispatch stable publish**

  ```bash
  gh workflow run release.yml -f version=0.7.0 -f dry_run=false -f prerelease=false -f draft=false -f publish_package=true -f confirm=0.7.0
  ```

  Watch the run. Expected: green confirm gate, attestation generated, GitHub Release created with tarball, **`Publish to npmjs.com` step succeeds via OIDC**, asset upload (folded into release create per #233 prevention C).

  Critical step: confirm the OIDC publish actually ran (not the idempotency `notice::version 0.7.0 already published` branch — Task 12 already published manually). If the workflow detects the existing publication and skips, that is correct idempotency behaviour, but provenance for v0.7.0 will be missing because the manual Task 12 publish did not use `--provenance`.

  Mitigation if provenance is missing: bump to v0.7.1 patch and republish via the workflow (which will use OIDC + `--provenance` from the start). The v0.7.0 release exists but lacks the npm provenance badge; document in the implementation log.

- [ ] **Step 5: Verify post-publish**

  ```bash
  npm view specorator@0.7.0 --registry https://registry.npmjs.org --json | jq '.dist'
  ```

  Look for the `attestations` field on the dist object — that confirms provenance.

  ```bash
  cd "$(mktemp -d)"
  npm install -g specorator
  specorator --version
  ```

  Expected: `0.7.0`.

  Verify the GitHub Release tarball attestation:

  ```bash
  gh release download v0.7.0 --repo Luis85/agentic-workflow --pattern "*.tgz" --dir /tmp/specorator-v070
  gh attestation verify /tmp/specorator-v070/*.tgz --repo Luis85/agentic-workflow
  ```

  Expected: exit 0.

---

### Task 15: Deprecate v0.6.x on GitHub Packages (one-shot)

**Files:** none. Manual command.

- [ ] **Step 1: Configure npm against GitHub Packages with a write-scoped token**

  Generate (or reuse) a GitHub PAT with `write:packages` scope.

  ```bash
  (
    set -e
    trap 'rm -f .npmrc' EXIT
    cd "$(mktemp -d)"
    export NODE_AUTH_TOKEN=<PAT-with-write:packages>
    cat > .npmrc <<'EOF'
  @luis85:registry=https://npm.pkg.github.com
  //npm.pkg.github.com/:_authToken=${NODE_AUTH_TOKEN}
  always-auth=true
  EOF

    # Step 2: Run the deprecate command per version.
    for v in 0.6.0 0.6.1 0.6.2; do
      npm deprecate "@luis85/agentic-workflow@${v}" \
        "Migrated to 'specorator' on npmjs.com — install via 'npm install -g specorator'. See https://github.com/Luis85/agentic-workflow/releases/tag/v0.7.0 and ADR-0040." \
        --registry https://npm.pkg.github.com
    done
  )
  ```

  Expected: each command prints success or no output (npm deprecate is silent on success).

- [ ] **Step 2: Verify the deprecation took**

  ```bash
  npm view @luis85/agentic-workflow@0.6.2 deprecated --registry https://npm.pkg.github.com
  ```

  This requires read auth — use the same `.npmrc` from step 1.

  Expected: the deprecation message string is printed.

---

### Task 16: Log v0.7.0 publish in implementation log + retro

**Files:**
- Modify: `specs/version-0-6-plan/implementation-log.md` (or a new `specs/version-0-7-plan/...` if v0.7 plan exists)

- [ ] **Step 1: Determine the right implementation log**

  ```bash
  ls specs/ | grep -E "version-0-7|version-0-6"
  ```

  If `specs/version-0-7-plan/` exists, append the publish entry to its `implementation-log.md`. Otherwise append to `specs/version-0-6-plan/implementation-log.md` (v0.7.0 ships from v0.6 plan work).

- [ ] **Step 2: Append the entry**

  Use the entry shape from the v0.6.2 publish log (`specs/version-0-6-plan/implementation-log.md`, search for `### 2026-05-09 - Release published - v0.6.2`). Adapt for v0.7.0:

  - Tag SHA + GitHub Release URL.
  - npmjs.com package URL: `https://www.npmjs.com/package/specorator/v/0.7.0`.
  - Provenance status (present or missing — see Task 14 step 4 caveat).
  - GH Packages deprecation completed (Task 15).
  - Operator + waiver justification + rollback status.
  - ADR-0040 reference.

  Land the log entry on a topic branch and PR back to develop per the v0.6.2 pattern (`chore/log-v070-publish`).

- [ ] **Step 3: Skip `/spec:retro` for now**

  v0.7.0 is a patch / minor ship from in-progress plan work. The retrospective fires when the v0.6 plan completes (or v0.7 plan if scoped separately). Match the v0.6.2 pattern.

---

### Task 17: Resume plugin-first install branch

**Files:** none in this plan. Hand off to the paused `docs/plugin-first-install` plan.

- [ ] **Step 1: Switch to the paused branch and rebase**

  ```bash
  git checkout docs/plugin-first-install
  git fetch origin
  git rebase origin/develop
  ```

  Expected: clean rebase, since this plan only touched files outside the plugin-first install scope (release infrastructure + docs only the operator guide overlaps).

- [ ] **Step 2: Update the plan's Task 2 (README rewrite)**

  Open `docs/superpowers/plans/2026-05-09-plugin-first-install.md`. In Task 2 Step 2, update the README "Get Started In 5 Minutes" code block — `/specorator:init` now works because `specorator` is on npmjs.com:

  ```text
  npm install -g specorator
  /plugin marketplace add Luis85/agentic-workflow
  /plugin install specorator@specorator-marketplace
  /reload-plugins
  /specorator:welcome
  /specorator:init
  ```

  No `.npmrc` configuration needed.

- [ ] **Step 3: Re-run the plugin-first install plan from Task 2**

  Use the same Subagent-Driven Development skill. Task 1 (smoke test) is now valid because `specorator` exists on npmjs.com.

---

## Self-review checklist (run before handoff)

**1. Spec coverage**

- ADR supersede → Task 1 ✓
- `package.json` rename + version bump + provenance config → Task 3 ✓
- Workflow refactor (registry, publish step, permissions) → Tasks 4 + 5 ✓
- Readiness check constants + tests → Tasks 2 + 5 ✓
- Operator guide rewrite → Task 6 ✓
- Adjacent docs sync → Task 7 ✓
- README + CHANGELOG → Task 8 ✓
- PR + CI → Task 9 ✓
- Promote to main + tag → Tasks 10 + 11 ✓
- Pre-flight name claim on npmjs.com → Task 12 ✓
- Trusted publisher setup → Task 13 ✓
- Dispatch + post-publish verification → Task 14 ✓
- GH Packages deprecation → Task 15 ✓
- Implementation log + retro deferral → Task 16 ✓
- Hand-off to plugin-first install → Task 17 ✓

**2. Placeholder scan**

- `<PR-NUMBER>` placeholders in Task 9, 10, 11 — engineer resolves from `gh pr create` output. Not a content gap.
- `<token-from-step-1>` and `<repo-secret-value>` in Tasks 12 + 7.1 recovery — credential placeholders; engineer substitutes from the secret store. Not a content gap.
- `<PAT-with-write:packages>` in Task 15 — same pattern, credential placeholder.
- No `TBD`, `TODO`, "implement later", or "fill in details".

**3. Type / command consistency**

- Package name spelled `specorator` everywhere (no `Specorator`, no `@luis85/specorator`).
- Registry URL spelled `https://registry.npmjs.org` everywhere (no trailing slash, no `www.`).
- `EXPECTED_PACKAGE_NAME` / `EXPECTED_PACKAGE_REGISTRY` / `REQUIRED_WORKFLOW_PERMISSIONS` constant names match the existing source.
- Workflow permissions set is `{ contents: write, attestations: write, id-token: write }` in both Task 4 (yaml) and Task 5 (typescript constant) — three keys, identical values.
