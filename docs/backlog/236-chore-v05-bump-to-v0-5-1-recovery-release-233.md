---
number: 236
kind: pull-request
type: pull-request
type_locked: false
title: "chore(v05): bump to v0.5.1 recovery release (#233)"
aliases:
  - "chore(v05): bump to v0.5.1 recovery release (#233)"
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/236
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-05-02T19:30:18Z
updated_at: 2026-05-02T19:40:48Z
closed_at: 2026-05-02T19:40:46Z
comments_count: 0
events_count: 7
locked: false
feature_slug: null
stage: null
roadmap_status: cancelled
draft: false
merged: true
merged_at: 2026-05-02T19:40:46Z
merge_commit_sha: 8e7bcef5baa9cf5105477cdad0c8d16d3ac8db05
base_ref: main
head_ref: release/v0.5.1
review_count: 1
review_comments_count: 1
commit_count: 2
changed_files: 7
additions: 21
deletions: 11
tags:
  - kind/pull-request
  - type/pull-request
  - status/cancelled
---

Source: https://github.com/Luis85/agentic-workflow/pull/236

## Summary

- Recovery release for v0.5: republishes the GitHub Release page after the v0.5.0 publish dispatch tripped GitHub's Immutable Releases setting and permanently burned the `v0.5.0` tag for new Releases ([[233-fix-v05-1-ship-proper-github-release-for-v0-5-immutable]]).
- No behavioural / runtime changes versus v0.5.0. The tarball differs in version metadata and in the documentation surfaces that mirror the version.
- Re-tasks the issue-breakdown patch to `v0.5.2` so the v0.5.1 row carries the recovery release.

## Changes

- `package.json` + `package-lock.json`: 0.5.0 → 0.5.1
- `CHANGELOG.md`: new `[v0.5.1]` entry; cross-link from `[v0.5.0]` notes to the recovery release
- `README.md`: badge, status line, roadmap row (v0.5.1 = Done, v0.5.2 = Planned for issue-breakdown patch)
- `docs/specorator.md`: version line + recovery framing paragraph
- `sites/index.html`: status pill
- `specs/version-0-5-plan/release-notes.md`: known-limitations entry now points at v0.5.1 as the stable Release page

## Test plan

- [x] `npm run verify` green locally
- [ ] After merge: cut tag `v0.5.1` at merge sha, dispatch `release.yml` (dry-run → draft+prerelease → stable+publish)
- [ ] Verify `https://github.com/Luis85/agentic-workflow/releases/tag/v0.5.1` is stable with tarball + notes
- [ ] `npm view @luis85/agentic-workflow@0.5.1` resolves
- [ ] Smoke-install per `package-contract.md` §7
- [ ] Delete orphan draft `316716256` after dispatch completes

Refs [[233-fix-v05-1-ship-proper-github-release-for-v0-5-immutable]]. Companion incident notes already merged ([[234-docs-v05-record-immutable-releases-incident-on-v0-5-0]]).

🤖 Generated with [Claude Code](https://claude.com/claude-code)
