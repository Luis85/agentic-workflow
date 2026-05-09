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
