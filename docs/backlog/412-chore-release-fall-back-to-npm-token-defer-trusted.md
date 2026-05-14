---
number: 412
kind: pull-request
type: pull-request
type_locked: false
title: "chore(release): fall back to NPM_TOKEN, defer Trusted Publishing"
aliases:
  - "chore(release): fall back to NPM_TOKEN, defer Trusted Publishing"
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/412
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-05-09T15:31:44Z
updated_at: 2026-05-09T16:04:57Z
closed_at: 2026-05-09T16:04:55Z
comments_count: 0
events_count: 0
locked: false
feature_slug: null
stage: null
roadmap_status: planned
draft: false
merged: true
merged_at: 2026-05-09T16:04:55Z
merge_commit_sha: 78501860a0e89cc48beafad578f632f1542c68b5
base_ref: main
head_ref: chore/release-npm-token-fallback
review_count: null
review_comments_count: null
commit_count: null
changed_files: 8
additions: 196
deletions: 60
tags:
  - kind/pull-request
  - type/pull-request
  - status/planned
---

Source: https://github.com/Luis85/agentic-workflow/pull/412

## Summary

Hotfix to `release.yml` so the next release dispatch (v0.7.1+) succeeds without npmjs.com Trusted Publisher being configured. Documents the deferral in **ADR-0041** and tracks the eventual revert in **[[411-tech-debt-re-enable-npmjs-com-trusted-publishing-once-setup]]**.

## Why target `main` directly

`release.yml` runs against `main`. The OIDC publish path on `main` is currently broken (v0.7.0 dispatch failed at `npm publish --provenance` with `404 PUT` — npmjs.com Trusted Publishing requires the package to exist before the publisher can be registered, and post-bootstrap configuration is currently blocked). v0.7.1+ cannot be cut until this lands on `main`. After merge, `develop` picks up the fix on the next `main` → `develop` backmerge.

## Changes

- **ADR-0041** (`docs/adr/0041-defer-npmjs-trusted-publishing.md`): records the interim fallback. Does not supersede ADR-0040 — only the auth mechanism reverts; npmjs.com + `specorator` package identity stays.
- **`release.yml`** step 10 (`Publish to npmjs.com`):
  - Reads `NODE_AUTH_TOKEN` from `secrets.NPM_TOKEN` (classic Automation token).
  - Runs `npm publish` without `--provenance`.
  - Fails closed with a clear operator error if `NPM_TOKEN` is unset.
- **`release.yml`** step 10a (`Assert npm supports OIDC trusted publishing`): removed — `--provenance` is no longer invoked.
- **`release.yml`** header banner + `permissions:` comment + `Setup Node` comment: updated to reflect ADR-0041 reality. `id-token: write` stays so step 8b (`actions/attest-build-provenance`) keeps signing the GitHub Release tarball asset.
- **`package.json#publishConfig.provenance`**: removed (default `false`) so `npm publish` doesn't try to mint provenance under classic-token auth.
- **`README.md`** status block: replaces the OIDC + provenance sentence with a deferred-state note pointing at ADR-0041 + [[411-tech-debt-re-enable-npmjs-com-trusted-publishing-once-setup]].
- **`docs/release-operator-guide.md`** §1 prereqs (NPM_TOKEN required), §4 publish step (no `--provenance`), §5.1 provenance posture table (npm row paused).
- **`scripts/lib/release-readiness.ts`** `REQUIRED_WORKFLOW_PERMISSIONS` doc-comment: clarifies `id-token: write` stays for the GitHub Release tarball attestation while npm-side provenance is paused.
- **Generated docs** (`docs/scripts/lib/release-readiness/variables/REQUIRED_WORKFLOW_PERMISSIONS.md`, `docs/adr/README.md`): regenerated.

## Pre-flight

- `npm run verify` green locally (after `fix:script-docs` regen).
- `NPM_TOKEN` repo secret already set (2026-05-09).

## Operator action when this merges

The next release dispatch (v0.7.1+) will use the new path automatically. No npmjs.com config change needed for the ADR-0041 fallback to work — the secret is in place.

## Tracking issue

[[411-tech-debt-re-enable-npmjs-com-trusted-publishing-once-setup]] lists the steps to revert this fallback once Trusted Publisher can be configured.

## Test plan
- [x] `npm run verify` green locally.
- [ ] CI green on this PR.
- [ ] Codex review pass.
- [ ] Post-merge: dry-run `release.yml` dispatch with `version: 0.7.1` (to be cut), confirm the workflow no longer asserts npm OIDC and reads `NPM_TOKEN` cleanly.

🤖 Generated with [Claude Code](https://claude.com/claude-code)
