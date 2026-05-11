---
id: ADR-0041
title: Defer npmjs.com Trusted Publishing — fall back to NPM_TOKEN
status: superseded
date: 2026-05-09
deciders:
  - maintainer
consulted:
  - docs/adr/0040-migrate-npm-publication-to-npmjs-com.md
informed:
  - template adopters
supersedes: []
superseded-by: [ADR-0044]
tags: [release, distribution, security]
---

# ADR-0041 — Defer npmjs.com Trusted Publishing — fall back to NPM_TOKEN

## Status

Superseded by [ADR-0044](0044-restore-npmjs-trusted-publishing.md) on 2026-05-10. npmjs.com Trusted Publisher was activated against `release.yml`; the OIDC + `--provenance` path is restored beginning with the v0.8.0 release dispatch. Tracking issue #411 closed.

## Context

ADR-0040 committed Specorator to npmjs.com Trusted Publishing via OIDC, with `release.yml` minting an OIDC token and `npm publish --provenance` signing a sigstore provenance statement. The v0.7.0 release dispatch (workflow [run 25602866498](https://github.com/Luis85/agentic-workflow/actions/runs/25602866498)) reached the publish step and failed:

```
npm notice publish Signed provenance statement [...] sigstore logIndex=1485522895
npm error 404 Not Found - PUT https://registry.npmjs.org/specorator
npm error 404 The requested resource 'specorator@0.7.0' could not be found or you do not have permission to access it.
```

The OIDC token minted, sigstore accepted it, but npmjs.com responded 404. Cause: npmjs.com Trusted Publishing is configured per-package and requires the package to exist before the publisher can be registered. `specorator` did not exist on npmjs.com when the dispatch ran — chicken-and-egg for new-package + Trusted-Publishing-only setup.

Workaround applied for v0.7.0: manual bootstrap publish from a local machine via classic Automation token, `--provenance=false`. The package now exists on npmjs.com (`specorator@0.7.0`) but ships **without a provenance attestation**.

Subsequent attempts to configure Trusted Publisher on the now-existing package on npmjs.com are currently blocked — the operator's npmjs.com account does not surface the per-package or account-level trusted-publisher configuration UI as documented. To be diagnosed (UI state, account state, or npmjs.com feature availability — possibly a support-ticket question).

The repository cannot ship subsequent releases (v0.7.1+) on the OIDC path until Trusted Publisher is configured. Two paths forward: (a) revert the publish auth to a classic Automation token via `NPM_TOKEN` repo secret as a documented interim, accepting the loss of npm provenance attestations; (b) block all npm publishes and use only the GitHub Release tarball asset as the distribution artefact. Option (a) preserves `npm install -g specorator` for adopters; option (b) regresses adopter UX.

ADR-0040 §Consequences/Neutral line 79 already anticipates this path: *"NPM_TOKEN repo secret stays as an emergency fallback for one cycle."*

## Decision

Defer npmjs.com Trusted Publishing. Fall back to classic-token publishing via an `NPM_TOKEN` repo secret (a classic Automation token, which bypasses npmjs.com 2FA-on-publish enforcement) until Trusted Publisher can be configured.

`release.yml` step 10 (`Publish to npmjs.com`) is updated to:

- Read `NODE_AUTH_TOKEN` from `secrets.NPM_TOKEN`.
- Run `npm publish` without the `--provenance` flag.
- Fail closed with a clear operator-facing error if `NPM_TOKEN` is unset.

`package.json#publishConfig.provenance` is removed (default `false`) so `npm publish` does not attempt to mint a provenance statement when no OIDC token is available.

The `id-token: write` workflow permission is **kept** because step 8b (`actions/attest-build-provenance`) still signs the GitHub Release tarball asset — the GitHub Release artefact retains its provenance attestation even while npm provenance is paused.

ADR-0040's core decision (npmjs.com as the package registry, `specorator` as the package name) is unchanged. Only the auth mechanism for the npm publish reverts; ADR-0040's compliance footprint otherwise stands.

This is an **interim** decision tracked in [issue #411](https://github.com/Luis85/agentic-workflow/issues/411). When Trusted Publisher is configured and verified, a successor ADR will supersede this one and re-lock OIDC + `--provenance`.

## Considered options

### Option A — Fall back to NPM_TOKEN, document as interim

- Pros: Adopter-facing install path (`npm install -g specorator`) keeps working through v0.7.1+. Minimal workflow change. ADR-0040 already documents this fallback as expected. GitHub Release tarball asset retains provenance.
- Cons: Lose npm-side provenance attestations until Trusted Publisher is unblocked. Long-lived `NPM_TOKEN` secret is a higher-blast-radius credential than an OIDC token (mitigated by classic Automation token type, scoped permissions, and revocation hygiene tracked in #411).

### Option B — Block npm publishes; use GitHub Release tarball only

- Pros: No `NPM_TOKEN` secret, no auth surface area. Zero release-channel ambiguity until Trusted Publishing is unblocked.
- Cons: Adopters must `npm install` from a tarball URL or git-tag, regressing the v0.7.0 ADR-0040 UX. `/specorator:welcome` shells out to `specorator init`, which assumes the CLI is on PATH — would break the plugin-first install rollout (PR #410). Defeats the purpose of the npmjs.com migration.

### Option C — Stay on OIDC and dispatch only when Trusted Publisher works

- Pros: No interim ADR, no temporary secret.
- Cons: Indefinite block on releases. v0.7.1+ cannot ship until npmjs.com side is unblocked. Unacceptable while the diagnose-and-fix path on npmjs.com is open-ended.

## Consequences

### Positive

- Adopter install path (`npm install -g specorator`) works on v0.7.1+ release dispatches.
- `release.yml` short-circuits with a clear error if `NPM_TOKEN` is missing — no silent partial publish.
- ADR-0040's higher-level decision (npmjs.com, unscoped `specorator`) is preserved.

### Negative

- v0.7.0 and subsequent releases ship without npm provenance attestations until Trusted Publisher is unblocked.
- An `NPM_TOKEN` repo secret (classic Automation token) is a long-lived credential that must be rotated and revoked through manual operator hygiene, not via OIDC's per-run minting.
- zizmor's `use-trusted-publishing` audit fires on the publish step; suppressed inline with a pointer to ADR-0041 + #411 until the OIDC path returns.

### Neutral

- The bootstrap Automation token used to publish v0.7.0 (`specorator-bootstrap`) is revoked once `NPM_TOKEN` lands as a long-lived repo secret.
- The GitHub Release tarball asset still gets a sigstore provenance attestation via `actions/attest-build-provenance`. The `id-token: write` workflow permission stays.
- `release.yml` still asserts npm CLI version on publish runs; the OIDC-specific `npm >= 9.5.0` assert step is removed because `--provenance` is no longer invoked.

## Compliance

- `.github/workflows/release.yml` step 10 reads `NODE_AUTH_TOKEN` from `secrets.NPM_TOKEN`, runs `npm publish` without `--provenance`, and fails closed if the token is unset.
- `package.json#publishConfig` does **not** include `provenance: true`.
- `scripts/lib/release-readiness.ts` `REQUIRED_WORKFLOW_PERMISSIONS` continues to enforce `id-token: write` for the GitHub Release tarball attestation step.
- An `NPM_TOKEN` repo secret (classic Automation token, `Read and write` on packages) is set on `Luis85/agentic-workflow` before the next release dispatch.
- Tracking issue [#411](https://github.com/Luis85/agentic-workflow/issues/411) lists the steps to revert this fallback.

## References

- Relates to: [ADR-0040](0040-migrate-npm-publication-to-npmjs-com.md) (the underlying npmjs.com migration, unchanged at the registry / package-name level).
- Failed run: [Run 25602866498](https://github.com/Luis85/agentic-workflow/actions/runs/25602866498).
- v0.7.0 release: [v0.7.0](https://github.com/Luis85/agentic-workflow/releases/tag/v0.7.0).
- Tracking issue: [#411](https://github.com/Luis85/agentic-workflow/issues/411).
- npmjs.com Trusted Publishing: <https://docs.npmjs.com/trusted-publishers/>.

---

> **ADR bodies are immutable.** To change a decision, supersede it with a new ADR; only the predecessor's `status` and `superseded-by` pointer fields may be updated.
