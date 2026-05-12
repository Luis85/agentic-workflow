---
title: "Migrate npm publication from GitHub Packages to npmjs.com — design"
folder: "docs/superpowers/specs"
description: "Move Specorator's npm CLI from GitHub Packages (`@luis85/agentic-workflow`, auth-walled) to npmjs.com as `specorator` (unscoped, public, OIDC-trusted-publish with provenance). Ships as v0.7.0. Clean cut: GitHub Packages publish code removed entirely."
status: design
owner: dev
created: 2026-05-09
---

# Migrate npm publication from GitHub Packages to npmjs.com — design

## Context

Specorator's npm CLI (`specorator` binary, exposed via `package.json#bin`) is published to **GitHub Packages** as `@luis85/agentic-workflow`. GitHub Packages requires authentication even for public package reads — adopters need a `.npmrc` with `@luis85:registry=https://npm.pkg.github.com`, a `_authToken` line, and a GitHub PAT with `read:packages` scope just to install. Documented in [`docs/release-operator-guide.md`](../../release-operator-guide.md) §5 step 4.

This blocks adopter-facing install paths. The plugin-first install rollout ([`2026-05-09-plugin-first-install-design.md`](./2026-05-09-plugin-first-install-design.md)) hit it directly: `/specorator:welcome` shells out to `specorator init --dry-run`, which fails for any adopter without the GitHub Packages CLI installed.

The repository has no known adopters relying on the GitHub Packages versions (v0.6.0–0.6.2). A clean cut to npmjs.com is feasible without a deprecation runway.

## Goal

Republish Specorator's CLI on **npmjs.com** as **`specorator`** (unscoped, public). Use **npmjs.com Trusted Publishing (OIDC)** with `npm publish --provenance`. Ship as **v0.7.0**. Remove all GitHub Packages publish code and documentation; deprecate the existing GitHub Packages versions as a one-shot hygiene step.

After this ships, an adopter on Claude Code can run:

```text
/plugin marketplace add Luis85/agentic-workflow
/plugin install specorator@specorator-marketplace
/reload-plugins
```

and then in any shell:

```bash
npm install -g specorator
specorator init --dry-run
```

with no `.npmrc` configuration and no PAT.

## Non-goals

- Claiming the `@specorator` org on npmjs.com. Unscoped `specorator` works; org claim is future-proofing for sub-packages and is filed as a follow-up only.
- Renaming the GitHub repository. `Luis85/agentic-workflow` stays. Brand stays Specorator.
- Removing the `NPM_TOKEN` repo secret. It stays as an emergency fallback; the happy path uses OIDC.
- Adding npmjs.com README / keywords tuning. The package's existing `description` and bundled README are good enough.
- v1.0 readiness work. This is a v0.7.0 minor; v1.0 (issue #92) remains separate.

## Decisions (captured up-front)

| Decision | Choice | Rationale |
|---|---|---|
| Registry strategy | Migrate to npmjs.com only; remove GH Packages publish entirely | Zero adopters known on GH Packages line; clean cut keeps `release.yml` simple. |
| Package name on npmjs.com | `specorator` (unscoped) | `npm install -g specorator` — shortest install command. Brand-matched. Available. |
| Auth | npmjs.com Trusted Publishing (OIDC) + `npm publish --provenance` | No long-lived secret; provenance badge on npmjs.com page; matches Specorator's existing GitHub artifact attestation posture for the GitHub Release tarball. |
| Version bump | v0.7.0 minor | Package identity change is breaking for any adopter pinning the old name. Minor signals the shift; ADR supersede covers the irreversibility. |
| GH Packages versions | Deprecate v0.6.0–0.6.2 with pointer to new package | Hygiene; redirects anyone who finds the old artifacts. One-shot manual step, not in CI. |
| ADR | Supersede ADR-0024 | ADR-0024 locks the old dual-name contract (`@luis85/agentic-workflow` as canonical package). New ADR locks the new triple: brand=Specorator, repo=`agentic-workflow`, npm=`specorator`. |

## Architecture

### Package identity change

`package.json`:

| Field | Before | After |
|---|---|---|
| `name` | `@luis85/agentic-workflow` | `specorator` |
| `publishConfig.registry` | `https://npm.pkg.github.com` | `https://registry.npmjs.org` |
| `publishConfig.access` | `public` | `public` (unchanged) |
| `publishConfig.provenance` | (absent) | `true` |
| `bin.specorator` | `./scripts/specorator-bin.mjs` | `./scripts/specorator-bin.mjs` (unchanged) |

The build-time release archive transform (T-V05-013) and fresh-surface contract (ADR-0021) are unaffected — they operate on the published tarball shape, not the package name.

### Workflow

`.github/workflows/release.yml`:

- `actions/setup-node` `registry-url` flips from `https://npm.pkg.github.com` to `https://registry.npmjs.org`.
- The "Publish to GitHub Packages" step is **deleted**, not gated.
- A new "Publish to npmjs.com" step runs `npm publish --provenance` (or relies on `publishConfig.provenance: true` and runs bare `npm publish`).
- Workflow `permissions` already declare `id-token: write` (per existing release-readiness check) — no change.
- `NPM_TOKEN` env reference deleted from the publish step. Trusted publishing uses the OIDC token automatically.

### Readiness check

`scripts/lib/release-readiness.ts`:

- `RELEASE_READINESS_PKG_NAME` expects `specorator` instead of `@luis85/agentic-workflow`.
- `RELEASE_READINESS_PKG_REGISTRY` expects `https://registry.npmjs.org` instead of `https://npm.pkg.github.com`.
- Existing diagnostic codes keep their names (the contract is the code, not the asserted value).
- `MIN_QUALITY_MATURITY_LEVEL` and other unrelated checks unchanged.

Test fixtures in `tests/scripts/release-readiness.test.ts` follow.

### Trusted publishing setup (manual one-shot)

On npmjs.com web UI, logged in as `pago85`:

1. Publish a **first version manually** under the trusted publishing path so the package exists. (Trusted publishers can only be configured on existing packages; npmjs.com requires one prior publish.)
2. Configure trusted publisher pointing to:
   - Repo: `Luis85/agentic-workflow`
   - Workflow: `.github/workflows/release.yml`
   - Environment: (none — workflow does not use a deployment environment)
3. After configuration, subsequent CI publishes use OIDC and emit provenance.

This sequencing matters because the trusted publisher cannot be set up on a name that does not exist yet — first publish has to be local and token-based, then CI takes over for v0.7.0+.

Alternative: the **first publish** can run via CI using `NPM_TOKEN` (the secret already in the repo), establishing the package, then the trusted publisher is configured for subsequent runs. Either path produces the same end state. Choose at execution time based on which is faster.

### GH Packages deprecation (one-shot)

Manual command after v0.7.0 publishes successfully:

```bash
npm deprecate @luis85/agentic-workflow@'<=0.6.2' \
  "Migrated to 'specorator' on npmjs.com — install via 'npm install -g specorator'. See https://github.com/Luis85/agentic-workflow/releases/tag/v0.7.0" \
  --registry https://npm.pkg.github.com
```

Requires a GitHub PAT with `write:packages`. Documented in the new operator guide section but not run by CI — it is a one-shot.

## Pre-flight gates (hard, in order)

1. **`npm publish --dry-run`** locally against the v0.7.0 candidate. Confirms name claim (no conflict on npmjs.com), file list shape, provenance metadata.
2. **First publish** to npmjs.com — either local (with NPM_TOKEN) or CI (with NPM_TOKEN secret). Establishes the package on npmjs.com.
3. **Trusted publisher registered** on npmjs.com web UI (manual). Without this, subsequent CI publishes with `--provenance` fail.
4. **CI publish dispatch** of v0.7.0 via `release.yml`. Verify provenance attestation appears on the npmjs.com package page.
5. **Local install smoke** in a clean folder: `npm install -g specorator && specorator --version && specorator init --dry-run`. Confirms package installs and CLI works.
6. **Plugin-first install end-to-end** smoke (the gate that originally surfaced this work): `/plugin marketplace add Luis85/agentic-workflow` + `/plugin install` + `/reload-plugins` + `/specorator:welcome` + `/specorator:init`. Now `/specorator:init` succeeds because the CLI is on PATH.

If any gate fails, abort the dispatch and fix the root cause. Do not paper over with manual workarounds.

## Sequencing

1. **`docs/plugin-first-install` branch — paused.** Tasks 2–6 from that plan stay deferred until the migration ships.
2. **`feat/npm-publish-migration` branch — this work.**
   - Write ADR-0040 superseding ADR-0024.
   - Update `package.json` (name, publishConfig).
   - Update `.github/workflows/release.yml` (registry-url, drop GH Packages step, add npmjs.com publish, drop NPM_TOKEN env).
   - Update `scripts/lib/release-readiness.ts` + tests.
   - Update `docs/release-operator-guide.md`, `docs/release-package-contents.md`, `docs/release-readiness-guide.md`.
   - Update `README.md` status block.
   - Bump `package.json#version` to `0.7.0`. Add CHANGELOG entry with **Breaking** section.
   - PR to `develop`. Verify gate passes.
3. **Promote `develop` → `main`** via `release/v0.7.0` branch (per ADR-0020 release-branch strategy).
4. **Manual first-publish** on npmjs.com if name doesn't exist yet (NPM_TOKEN path).
5. **Configure trusted publisher** on npmjs.com.
6. **Dispatch v0.7.0 release** via `release.yml`. Provenance via OIDC.
7. **Run GH Packages deprecation one-shot** locally.
8. **Resume `docs/plugin-first-install` branch.** Rebase on develop. Update Task 2's README rewrite to include `npm install -g specorator` as the prereq line. Land in v0.7.1 patch or v0.8 minor.

## Risk register

| Risk | Mitigation |
|---|---|
| Trusted publisher setup fails or isn't configured before CI publish | First publish via NPM_TOKEN to establish the package, then configure trusted publisher, then enable `--provenance` on next dispatch. NPM_TOKEN secret stays in repo as emergency fallback. |
| `specorator` name claimed by someone else between design and publish | Available as of 2026-05-09. Mitigation: dry-run publish + grab the name early during the migration PR (manual `npm publish` of a 0.7.0-rc.0 to claim) if there is delay. |
| Existing CI consumers of `@luis85/agentic-workflow` break silently | None known. Audit `gh search code "luis85/agentic-workflow"` before deprecation; if hits exist, add a grace period instead of clean cut. |
| Provenance generation fails in CI | Workflow already has `id-token: write`. Fall back to bare `npm publish` (no provenance) if the OIDC token mint fails; provenance can be added in a patch. |
| ADR-0024 supersede confuses adopters | New ADR clearly states the rename and links back. README status block + CHANGELOG **Breaking** section call it out. |
| Plugin install path on Claude Code itself breaks during the migration | Plugin install is independent of npm publish — `/plugin marketplace add Luis85/agentic-workflow` reads from the GitHub repo, not npm. Already verified working (smoke test 2026-05-09). |

## Out of scope (filed as follow-ups, not in this PR)

- Claim `@specorator` org on npmjs.com — future-proofing for sub-packages.
- Update Astro product page (`sites/`) install copy — handled by the plugin-first install PR 2 sweep, not this migration.
- npmjs.com keywords / README tuning.
- Removing `NPM_TOKEN` secret — keep as emergency fallback through v0.8 cycle.
- Cross-tool guides (`docs/cross-tool/*`) — they assume cloned template; no change here.

## Verification

- `npm run verify` green for the migration PR.
- `npm publish --dry-run` succeeds locally with the new name.
- After publish, `npm view specorator version --registry https://registry.npmjs.org` returns `0.7.0`.
- `gh attestation verify` against the GitHub Release tarball still works (unchanged from v0.6.2).
- npmjs.com package page shows the provenance badge linking to the GitHub Actions run.
- `npm install -g specorator` from a clean folder installs the CLI; `specorator --version` prints `0.7.0`.

## References

- [`docs/release-operator-guide.md`](../../release-operator-guide.md) — current GH Packages publish path.
- [`scripts/lib/release-readiness.ts`](../../../scripts/lib/release-readiness.ts) — diagnostics to update.
- [`.github/workflows/release.yml`](../../../.github/workflows/release.yml) — workflow to refactor.
- [`docs/adr/0024-lock-specorator-agentic-workflow-naming-contract.md`](../../adr/0024-lock-specorator-agentic-workflow-naming-contract.md) — ADR to supersede.
- [`docs/superpowers/specs/2026-05-09-plugin-first-install-design.md`](./2026-05-09-plugin-first-install-design.md) — paused work this migration unblocks.
- npmjs.com Trusted Publishing: <https://docs.npmjs.com/trusted-publishers/>
- npm provenance: <https://docs.npmjs.com/generating-provenance-statements/>
