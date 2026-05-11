---
title: Release dispatch — four gotchas surfaced during v0.8.0 cycle
audience: future release operator (human or agent)
---

# Release dispatch — four gotchas

Four things failed at least one dispatch during the v0.8.0 cycle. Each fails closed, but the failure mode is non-obvious if you have not seen it before. Verify each before dispatching.

## 1. `gh workflow run` defaults `--ref` to the default branch, not `main`

The repo default branch is `develop`. A bare `gh workflow run release.yml -f version=X.Y.Z ...` dispatches against develop, not main. The workflow's `actions/checkout` then sees develop's `package.json#version` (typically the previous release), and Layer 1 readiness fails with `RELEASE_READINESS_VERSION_MISMATCH`.

**Fix:** always dispatch with `--ref v<X.Y.Z>` (the tag you cut on main) or `--ref main`.

```bash
gh workflow run release.yml --ref v0.8.0 \
  -f version=0.8.0 -f dry_run=false -f publish_package=true -f confirm=0.8.0
```

## 2. `npm publish` refuses to default a pre-release to `latest`

`npm publish` on a semver pre-release (`0.8.0-rc.1`, `1.0.0-beta.3`, etc.) fails with `You must specify a tag using --tag when publishing a prerelease version.` before auth is attempted.

**Fix in workflow:** parametrize the publish step on `inputs.prerelease`:

```bash
publish_args=("--provenance")
if [ "${INPUT_PRERELEASE}" = "true" ]; then
  publish_args+=("--tag" "next")
fi
npm publish "${publish_args[@]}" "${TARBALL}"
```

Stable releases use the default `latest` tag (no flag).

## 3. `scripts/lib/release-readiness.ts` enforces strict equality on job-level permissions

The header comments on `release.yml` and `release-readiness.ts` say job-level permission blocks "may only narrow, never widen". The implementation (`diagnosticsForPermissions`, ~line 852) requires `actual === expected` for every permission key — narrowing is **not** allowed. A job-level `contents: read` against a top-level `contents: write` fails Layer 1 with `RELEASE_READINESS_WORKFLOW_PERMISSIONS`.

**Fix until the check is relaxed:** omit job-level `permissions:` blocks entirely so the job inherits the top-level block. Yes, this overpermissions read-only jobs (smoke test); the workflow is operator-only and the runtime cost is acceptable. The check is the bug, not the workflow shape.

## 4. npmjs.com Trusted Publishing rejects with 404 when *any* TP field mismatches the OIDC subject claim

When the publish reaches npmjs.com with a valid OIDC token + sigstore provenance and the response is `404 Not Found - PUT https://registry.npmjs.org/<pkg>`, the package exists but the Trusted Publisher record does not match the OIDC subject. The four matching fields are:

| TP field on npmjs.com | Source in `release.yml` |
|---|---|
| Repository owner | `Luis85` |
| Repository name | `agentic-workflow` |
| Workflow filename | `release.yml` (bare — entering `.github/workflows/release.yml` breaks auth) |
| Environment | `release` (must match `environment: name: release` on the publish job) |

The Environment field is **optional** in the npmjs.com UI but **mandatory** when the workflow scopes to a deployment environment (which ours does, for `secrets-without-environment` reasons). If the workflow declares `environment: name: release` and the TP record leaves Environment empty, the OIDC subject mismatches and npmjs.com returns 404.

**Verify before first dispatch on a new package** (or after any rename / repo move):

```
https://www.npmjs.com/package/<pkg>/access → Trusted Publishers
```

## Dispatch checklist

Before `gh workflow run release.yml`:

- [ ] Tag cut on **main**, not on the release branch (per ADR-0020).
- [ ] `--ref v<X.Y.Z>` set explicitly on the dispatch.
- [ ] `prerelease=true` only when version has a `-rc.N` / `-beta.N` / etc. suffix.
- [ ] `release.yml` smoke job has no narrowing `permissions:` block.
- [ ] npmjs.com TP record has all four fields populated and matching.
- [ ] First-dispatch validation runs against a pre-release tag (`vX.Y.Z-rc.1`) before the final `vX.Y.Z` to avoid burning the stable slot on a misconfiguration.

## Source

v0.8.0 release cycle, 2026-05-10:

- Run 25639883562 — dispatched against develop (gotcha #1) + smoke perm violation (gotcha #3).
- Run 25640431367 — `--ref` fixed, smoke perm fixed; failed at gotcha #2 (pre-release `--tag`).
- Run 25640700845 — gotcha #2 fixed; failed at gotcha #4 (npmjs.com TP Environment empty).
- Run 25640962728 — npmjs.com TP Environment set to `release`; v0.8.0-rc.1 published end-to-end with sigstore provenance.
- Run 25641268853 — v0.8.0 final dispatched; `latest` dist-tag moved to 0.8.0.

Underlying ADRs: [ADR-0020](../../docs/adr/0020-v05-release-branch-strategy.md), [ADR-0040](../../docs/adr/0040-migrate-npm-publication-to-npmjs-com.md), [ADR-0041](../../docs/adr/0041-defer-npmjs-trusted-publishing.md) (deferred; v0.8.0 restored TP end-to-end).
