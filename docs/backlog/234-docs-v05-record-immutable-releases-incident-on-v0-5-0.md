---
number: 234
kind: pull-request
type: pull-request
type_locked: false
title: "docs(v05): record Immutable Releases incident on v0.5.0 publish"
aliases:
  - "docs(v05): record Immutable Releases incident on v0.5.0 publish"
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/234
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-05-02T16:07:48Z
updated_at: 2026-05-02T19:13:30Z
closed_at: 2026-05-02T19:13:28Z
comments_count: 0
events_count: 7
locked: false
feature_slug: null
stage: null
roadmap_status: cancelled
draft: false
merged: true
merged_at: 2026-05-02T19:13:28Z
merge_commit_sha: e9fb4d38d9168f886032199c0a7b981e6c5a35f9
base_ref: main
head_ref: docs/v05-immutable-incident
review_count: 0
review_comments_count: 0
commit_count: 1
changed_files: 3
additions: 42
deletions: 1
tags:
  - kind/pull-request
  - type/pull-request
  - status/cancelled
---

Source: https://github.com/Luis85/agentic-workflow/pull/234

## Summary

Documents the Immutable Releases tag-burn incident on the 2026-05-02 v0.5.0 publish dispatch. npm package shipped successfully; the public GitHub Release page exists only as a draft because the dispatch hit GitHub's Immutable Releases repo setting and the tag is now permanently flagged.

## Files

- `specs/version-0-5-plan/retrospective.md`:
  - §Outcome corrected (tag at `96ff77a` after closeout merge advance, originally cut at `03f4a4c`).
  - New §Incident section: timeline, final state, lessons, four carry-forward actions (R-V05-006).
  - Quality gate adds an "incident addendum" checkbox.
- `specs/version-0-5-plan/release-notes.md`: §Known limitations adds the draft-Release state with link to [[233-fix-v05-1-ship-proper-github-release-for-v0-5-immutable]].
- `CHANGELOG.md`: `[v0.5.0]` gains a Notes section.

## Tracked in

- [#233]([[233-fix-v05-1-ship-proper-github-release-for-v0-5-immutable]]) — fix(v05.1): ship proper GitHub Release for v0.5

## Why this is doc-only

REQ-V05-002 (manual auth), REQ-V05-005 (publish to GitHub Packages), NFR-V05-001 (least-privilege), NFR-V05-002 (traceability) all hold. The package is on GitHub Packages with the documented identity. Only the public GitHub Release page is degraded; consumers install via `npm install @luis85/agentic-workflow@0.5.0` per `package-contract.md` §7.

## Test plan

- [x] `npm run verify` green (18 gates, 18.9s)
- [ ] CI green on this PR

🤖 Generated with [Claude Code](https://claude.com/claude-code)
