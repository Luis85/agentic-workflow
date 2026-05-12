---
number: 413
kind: pull-request
type: pull-request
type_locked: false
title: "chore: merge main into develop after v0.7.0 promotion"
aliases:
  - "chore: merge main into develop after v0.7.0 promotion"
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/413
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-05-09T16:09:34Z
updated_at: 2026-05-09T16:21:34Z
closed_at: 2026-05-09T16:21:32Z
comments_count: 0
events_count: 0
locked: false
feature_slug: null
stage: null
roadmap_status: planned
draft: false
merged: true
merged_at: 2026-05-09T16:21:32Z
merge_commit_sha: f772ec0c1bd89d689154f56bf77546cbd01e52ae
base_ref: develop
head_ref: chore/merge-main-into-develop-v07
review_count: null
review_comments_count: null
commit_count: null
changed_files: 8
additions: 196
deletions: 41
tags:
  - kind/pull-request
  - type/pull-request
  - status/planned
---

Source: https://github.com/Luis85/agentic-workflow/pull/413

## Summary

Backmerge `main` into `develop` after the v0.7.0 promotion (PR [[409-chore-release-promote-v0-7-0-to-main]]) and the NPM_TOKEN fallback (PR [[412-chore-release-fall-back-to-npm-token-defer-trusted]]). Mirrors the 41eb4fe pattern from the v0.6.2 cycle.

## Brings to develop

- `3345cf5` — fix: assert npm >= 9.5.0 before OIDC trusted publish step (kept on main from the v0.7.0 promote, then removed by [[412-chore-release-fall-back-to-npm-token-defer-trusted]] — net effect: not present after this merge).
- `cbb3df3` — Merge pull request [[409-chore-release-promote-v0-7-0-to-main]] from Luis85:release/v0.7.0 (the v0.7.0 promote).
- `7850186` — Merge pull request [[412-chore-release-fall-back-to-npm-token-defer-trusted]] (NPM_TOKEN fallback + ADR-0041 + release deployment environment + portable URL).

After merge, `develop` carries:

- `release.yml` step 10 publishing via `NPM_TOKEN` (no `--provenance`) under environment `release`.
- ADR-0041 documenting the deferral of ADR-0040 Trusted Publishing (tracked in [[411-tech-debt-re-enable-npmjs-com-trusted-publishing-once-setup]]).
- `package.json#publishConfig.provenance` removed.
- README status block + operator guide reflecting the deferral.

The OIDC `Assert npm supports OIDC trusted publishing` step from 3345cf5 is removed by PR [[412-chore-release-fall-back-to-npm-token-defer-trusted]]'s content (the `--provenance` flag is no longer invoked); the merge correctly resolves to "step absent" on `develop`.

## Pre-flight

- Merge resolved cleanly (no conflicts).
- `npm run verify` green locally.

## Test plan

- [x] Local `npm run verify` green.
- [ ] CI green on this PR.
- [ ] Post-merge: spot-check `develop`'s `release.yml` matches `main`.

🤖 Generated with [Claude Code](https://claude.com/claude-code)
