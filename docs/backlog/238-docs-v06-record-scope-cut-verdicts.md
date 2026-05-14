---
number: 238
kind: pull-request
type: pull-request
type_locked: false
title: "docs(v06): record scope-cut verdicts"
aliases:
  - "docs(v06): record scope-cut verdicts"
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/238
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-05-02T19:52:34Z
updated_at: 2026-05-02T20:19:28Z
closed_at: 2026-05-02T20:19:27Z
comments_count: 0
events_count: 4
locked: false
feature_slug: null
stage: null
roadmap_status: cancelled
draft: false
merged: true
merged_at: 2026-05-02T20:19:27Z
merge_commit_sha: e8097d3db4dd7946bafa90f73a24d657e3afb67d
base_ref: main
head_ref: codex/issue-195-v06-scope-cut
review_count: 2
review_comments_count: 2
commit_count: 2
changed_files: 3
additions: 26
deletions: 1
tags:
  - kind/pull-request
  - type/pull-request
  - status/cancelled
---

Source: https://github.com/Luis85/agentic-workflow/pull/238

## Summary

- Records explicit v0.6 ship/slip verdicts for the remaining Wave 1 PRs from [[195-chore-p2-v0-6-scope-cut-decision-protect-v1-0-timeline]].
- Marks PR-D hook packs as slipped to v0.7 while keeping PR-B, PR-C, PR-E, PR-F, and PR-G in v0.6 with the existing CLAR constraints.
- Adds an implementation-log entry noting the only scope deviation: T-V06-008/T-V06-009 move out of v0.6.

## Verification

- `npm run check:workflow`
- `npm run verify`

## Linked Work

- Closes [[195-chore-p2-v0-6-scope-cut-decision-protect-v1-0-timeline]]
- Updates v0.6 tracker [[91-v0-6-productization-cross-tool-adapters-live-proof-hooks]] after PR creation

## Known Limitations

- This PR records the scope-cut decision in repo artifacts. The linked GitHub tracker body is updated separately because it is not stored in the repository.
