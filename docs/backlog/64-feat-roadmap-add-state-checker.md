---
number: 64
kind: pull-request
type: pull-request
type_locked: false
title: "feat(roadmap): add state checker"
aliases:
  - "feat(roadmap): add state checker"
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/64
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-04-28T22:02:21Z
updated_at: 2026-04-28T22:12:53Z
closed_at: 2026-04-28T22:12:52Z
comments_count: 0
events_count: 4
locked: false
feature_slug: null
stage: null
roadmap_status: cancelled
draft: false
merged: true
merged_at: 2026-04-28T22:12:51Z
merge_commit_sha: a8e452718dcb79ac0800411ad518e5fcb6f434ab
base_ref: main
head_ref: feat/roadmap-polish
review_count: 2
review_comments_count: 2
commit_count: 3
changed_files: 21
additions: 481
deletions: 1
tags:
  - kind/pull-request
  - type/pull-request
  - status/cancelled
---

Source: https://github.com/Luis85/agentic-workflow/pull/64

## Summary
- Add `npm run check:roadmaps`, a read-only roadmap state validator for `roadmaps/<slug>/roadmap-state.md`.
- Validate roadmap identity, status, scope type, ISO review dates, document map keys/statuses, required state sections, and existence of documents marked `in-progress` or `complete`.
- Add unit tests, verify wiring, script inventory docs, generated TypeDoc reference, and mark the roadmap state check as implemented in the roadmap methodology.

## Verification
- `npm run check:roadmaps -- --json`
- `npm run test:scripts`
- `npm run typecheck:scripts`
- `npm run verify`

## Notes
- This is the first automation item from the Roadmap Management Track's automation opportunities list.
- The check passes when no `roadmaps/` directory exists so the track remains opt-in.
