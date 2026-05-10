---
id: ADR-0044
title: Restore npmjs.com Trusted Publishing — re-enable OIDC + provenance
status: accepted
date: 2026-05-10
deciders:
  - Luis Mendez
consulted:
  - docs/adr/0040-migrate-npm-publication-to-npmjs-com.md
  - docs/adr/0041-defer-npmjs-trusted-publishing.md
informed:
  - template adopters
supersedes: [ADR-0041]
superseded-by: []
tags: [release, distribution, security, supply-chain]
---

# ADR-0044 — Restore npmjs.com Trusted Publishing — re-enable OIDC + provenance

## Status

Accepted

## Context

[ADR-0040](0040-migrate-npm-publication-to-npmjs-com.md) committed Specorator to publishing the `specorator` npm package to npmjs.com via OIDC Trusted Publishing, with `npm publish --provenance` minting a sigstore provenance attestation. The v0.7.0 release dispatch failed at the publish step with `404 PUT` because npmjs.com Trusted Publishing requires the publisher to be pre-registered against an existing package, and `specorator` did not exist on npmjs.com when the dispatch ran. [ADR-0041](0041-defer-npmjs-trusted-publishing.md) recorded the fallback to a classic `NPM_TOKEN` Automation token and tracked the diagnose-and-fix work in [issue #411](https://github.com/Luis85/agentic-workflow/issues/411).

The fallback shipped v0.7.0, v0.7.1, and the package now exists on npmjs.com with three published versions. The operator subsequently activated the npmjs.com Trusted Publisher configuration on the `specorator` package against this repository's `release.yml` workflow on 2026-05-10, closing #411. The OIDC path is now functional end-to-end.

This ADR restores ADR-0040's published auth shape (OIDC-only, `--provenance` on every publish) and supersedes ADR-0041's interim fallback. The ADR-0041 NPM_TOKEN secret is decommissioned: removed from the publish step's environment, no longer required by `release.yml`, and revoked from the maintainer's npmjs.com account. The `id-token: write` workflow permission stays — it was kept across the ADR-0041 fallback for the `actions/attest-build-provenance` step that signs the GitHub Release tarball asset, and it is now also required for OIDC token minting on the npm publish step.

## Decision

Re-enable npmjs.com Trusted Publishing for the `specorator` package, beginning with the v0.8.0 release dispatch.

`release.yml` step 10 (`Publish to npmjs.com`) is updated to:

- Drop the `NODE_AUTH_TOKEN: ${{ secrets.NPM_TOKEN }}` environment variable. The OIDC token minted via `id-token: write` authenticates the publish; no long-lived secret is read.
- Drop the leading `if [ -z "${NODE_AUTH_TOKEN}" ]` guard. The token-not-set failure mode no longer applies because the auth path is OIDC.
- Add `--provenance` to `npm publish` so every published version ships with a sigstore provenance attestation visible on the npmjs.com package page (`Provenance` badge under `Provenance` tab).
- Remove the inline `# zizmor: ignore[use-trusted-publishing]` suppression on the publish step. The step is now compliant with zizmor's `use-trusted-publishing` audit by construction.

`package.json#publishConfig.provenance` stays implicit — the `--provenance` flag on the `npm publish` invocation is sufficient and matches the ADR-0040 §Compliance shape ("`npm publish --provenance` is invoked from the workflow"). The publishConfig override is not added back to keep `npm publish` from a contributor's local checkout (without `--provenance`) from accidentally minting a useless provenance statement.

The pre-flight `package.json` identity check, `npm view` idempotency probe, and tarball-publish flow from ADR-0041 are preserved unchanged — this ADR changes only the auth mechanism.

The `NPM_TOKEN` repo secret is removed from `Luis85/agentic-workflow` after the first successful OIDC publish on the `release` environment. Tracking issue #411 is closed.

## Considered options

### Option A — Re-enable OIDC + `--provenance` on this PR — chosen

- Pros: Restores ADR-0040's published shape immediately. Every v0.8.x and onward release ships with npm-side provenance attestations, closing the gap from v0.7.x. Removes the long-lived `NPM_TOKEN` credential and shrinks the auth surface area.
- Cons: First Trusted-Publishing dispatch is the v0.8.0 release. If the npmjs.com Trusted Publisher configuration is misaligned (wrong workflow file name, wrong environment, wrong workflow ref), the publish step fails closed and the operator either fixes the configuration on npmjs.com or re-dispatches from the `NPM_TOKEN` fallback shape. Mitigation: validate first against a `0.8.0-rc.1` pre-release dispatch; only proceed to `0.8.0` if RC publish succeeds.

### Option B — Stay on NPM_TOKEN through v0.8.x; restore in v0.9.0

- Pros: Decouples the workflow change from the v0.8.0 promotion; lets the operator dry-run other auth paths first.
- Cons: Indefinitely defers ADR-0040's compliance footprint. Long-lived `NPM_TOKEN` keeps living in repo secrets. Every additional release without provenance widens the attestation gap on npmjs.com.

### Option C — Re-enable OIDC, keep `NPM_TOKEN` as a parallel fallback

- Pros: Belt-and-braces — if OIDC fails, the workflow falls through to NPM_TOKEN.
- Cons: Doubled auth surface. Workflow logic becomes branchy and hard to reason about. zizmor's `use-trusted-publishing` audit still fires on the fallback path. Defeats the simplification ADR-0044 buys.

## Consequences

### Positive

- Every v0.8.x and onward release ships with sigstore provenance attestations on npmjs.com (visible under the package page's `Provenance` tab and via `npm view specorator --json | jq '.dist.attestations'`).
- The `NPM_TOKEN` long-lived credential is removed from the repo secrets surface.
- zizmor's `use-trusted-publishing` audit passes on `release.yml` without an inline suppression on the publish step.
- ADR-0040's §Consequences/Neutral line "NPM_TOKEN repo secret stays as an emergency fallback for one cycle" is honored — the fallback was used for one cycle (v0.7.0 + v0.7.1) and is now removed.

### Negative

- First Trusted Publishing dispatch is a real production publish; misconfiguration on npmjs.com would block the publish step.
  - Mitigation 1: Validate via a `0.8.0-rc.1` pre-release dispatch before the `0.8.0` final dispatch (`gh workflow run release.yml -f version=0.8.0-rc.1 -f dry_run=false -f prerelease=true -f publish_package=true -f confirm=0.8.0-rc.1`).
  - Mitigation 2: If the publish step fails, the operator can revert ADR-0044 with a one-line PR re-adding `NODE_AUTH_TOKEN` + `--provenance=false` and re-dispatch.
- A future Trusted Publisher misalignment on npmjs.com (wrong workflow ref, account change, GitHub repo rename) would block all publishes until the configuration is repaired on the npmjs.com side. Operator-guide §5 documents the configuration shape.

### Neutral

- ADR-0041 transitions from `accepted` to `superseded`, with `superseded-by: [ADR-0044]`. ADR-0040 is unaffected — its core decision (npmjs.com as the registry, `specorator` as the package name) was preserved across the deferral.
- `actions/attest-build-provenance` continues to sign the GitHub Release tarball asset. The `id-token: write` workflow permission is now load-bearing for both attestation paths (npm publish + Release asset).
- The bootstrap `specorator-bootstrap` Automation token used to publish v0.7.0 was already revoked in ADR-0041's compliance step. The `NPM_TOKEN` repo secret is decommissioned by ADR-0044.

## Compliance

- `.github/workflows/release.yml` step 10 reads no `NODE_AUTH_TOKEN`, runs `npm publish --provenance`, and removes the `# zizmor: ignore[use-trusted-publishing]` suppression.
- `scripts/lib/release-readiness.ts` `REQUIRED_WORKFLOW_PERMISSIONS` continues to enforce `id-token: write` (now load-bearing for both the npm publish OIDC and the Release tarball attestation).
- The first v0.8.0 release dispatch is preceded by a `0.8.0-rc.1` pre-release dispatch as a Trusted Publishing smoke test.
- The `NPM_TOKEN` repo secret on `Luis85/agentic-workflow` is removed after the first successful OIDC publish.
- Tracking issue [#411](https://github.com/Luis85/agentic-workflow/issues/411) is closed.

## References

- Supersedes: [ADR-0041](0041-defer-npmjs-trusted-publishing.md) (interim fallback to NPM_TOKEN).
- Restores: [ADR-0040](0040-migrate-npm-publication-to-npmjs-com.md) (npmjs.com Trusted Publishing + `specorator` package name).
- Tracking issue: [#411](https://github.com/Luis85/agentic-workflow/issues/411) — npmjs.com Trusted Publisher configuration unblocked.
- npmjs.com Trusted Publishing docs: <https://docs.npmjs.com/trusted-publishers/>.
- sigstore provenance attestations: <https://docs.npmjs.com/generating-provenance-statements/>.

---

> **ADR bodies are immutable.** To change a decision, supersede it with a new ADR; only the predecessor's `status` and `superseded-by` pointer fields may be updated.
