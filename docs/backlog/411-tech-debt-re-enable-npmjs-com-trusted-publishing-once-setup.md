---
number: 411
kind: issue
type: issue
type_locked: false
title: "tech debt: re-enable npmjs.com Trusted Publishing once setup unblocked"
aliases:
  - "tech debt: re-enable npmjs.com Trusted Publishing once setup unblocked"
state: closed
state_reason: completed
url: https://github.com/Luis85/agentic-workflow/issues/411
author: Luis85
labels:
  - area:ci
  - release
  - P2
  - track:specorator-improvement
milestone: null
assignees: []
created_at: 2026-05-09T15:17:55Z
updated_at: 2026-05-10T20:48:17Z
closed_at: 2026-05-10T20:48:17Z
comments_count: 1
events_count: 0
locked: false
feature_slug: null
stage: null
roadmap_status: planned
draft: null
merged: null
merged_at: null
merge_commit_sha: null
base_ref: null
head_ref: null
review_count: null
review_comments_count: null
commit_count: null
changed_files: null
additions: null
deletions: null
tags:
  - area:ci
  - release
  - P2
  - track:specorator-improvement
  - kind/issue
  - type/issue
  - status/planned
---

Source: https://github.com/Luis85/agentic-workflow/issues/411

## Problem

ADR-0040 (npm publication migration) committed to npmjs.com Trusted Publishing via OIDC, with `release.yml` minting an OIDC token and `npm publish --provenance` signing a sigstore provenance statement. The v0.7.0 release dispatch (run [25602866498](https://github.com/Luis85/agentic-workflow/actions/runs/25602866498)) reached the publish step and failed:

```
npm notice publish Signed provenance statement [...] sigstore logIndex=1485522895
npm error 404 Not Found - PUT https://registry.npmjs.org/specorator
npm error 404 The requested resource 'specorator@0.7.0' could not be found or you do not have permission to access it.
```

OIDC token minted; sigstore accepted it; npmjs.com responded 404. Cause: the `specorator` package did not exist on npmjs.com when the dispatch ran, and npmjs.com Trusted Publishing requires the publisher to be pre-registered against an existing package — the chicken-and-egg of new-package + trusted-publishing-only setup.

Workaround applied for v0.7.0: manual bootstrap publish from local machine via classic Automation token, `--provenance=false`. The package now exists on npmjs.com (`specorator@0.7.0`), but the v0.7.0 tarball ships **without a provenance attestation**.

Subsequent attempt to configure Trusted Publisher on the now-existing package on npmjs.com is currently blocked (UI state / org-level setting / npmjs feature availability — to be diagnosed).

## Decision (interim)

Fall back to classic-token publishing (NPM_TOKEN repo secret) per ADR-0040 §Consequences/Neutral line 79: "NPM_TOKEN repo secret stays as an emergency fallback for one cycle." A follow-up ADR (ADR-0041) records the deferral. v0.7.1+ publish via NPM_TOKEN, no provenance, until Trusted Publishing can be configured.

## What this issue tracks

- [ ] Diagnose why Trusted Publisher cannot be configured on npmjs.com for `specorator` post-bootstrap (UI state, account state, support ticket if needed).
- [ ] Once unblocked: configure Trusted Publisher (GitHub repo `Luis85/agentic-workflow`, workflow `release.yml`, environment blank).
- [ ] Revert `release.yml` step 10 from NPM_TOKEN auth back to OIDC `--provenance` publish.
- [ ] Re-enable `publishConfig.provenance: true` in `package.json` (or equivalent).
- [ ] Cut a release that produces a provenance attestation. Verify `npm view specorator --json` reports the provenance signature.
- [ ] Mark ADR-0041 superseded by a new ADR that re-locks Trusted Publishing.

## Constraints / blockers to watch

- npmjs.com Trusted Publishing is currently per-package; account-level publisher templates were not visible in the operator's UI on 2026-05-09.
- `set -e` shells will fail on `npm publish` if `NPM_TOKEN` secret is missing — release.yml must surface this as a clear pre-flight error.
- Bootstrap automation token `specorator-bootstrap` (created 2026-05-09 to publish v0.7.0) should be revoked once the long-lived NPM_TOKEN secret is in place.

## References

- ADR-0040: [docs/adr/0040-migrate-npm-publication-to-npmjs-com.md](docs/adr/0040-migrate-npm-publication-to-npmjs-com.md)
- ADR-0041 (interim fallback, filed alongside the workflow PR): `docs/adr/0041-defer-npmjs-trusted-publishing.md`
- Failed run: [Run 25602866498](https://github.com/Luis85/agentic-workflow/actions/runs/25602866498)
- v0.7.0 release: [v0.7.0](https://github.com/Luis85/agentic-workflow/releases/tag/v0.7.0)
