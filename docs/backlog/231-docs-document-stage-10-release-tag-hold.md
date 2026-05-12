---
number: 231
kind: pull-request
type: pull-request
type_locked: false
title: "docs: document Stage 10 release-tag hold"
aliases:
  - "docs: document Stage 10 release-tag hold"
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/231
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-05-02T15:40:03Z
updated_at: 2026-05-02T15:43:59Z
closed_at: 2026-05-02T15:43:57Z
comments_count: 0
events_count: 4
locked: false
feature_slug: null
stage: null
roadmap_status: cancelled
draft: false
merged: true
merged_at: 2026-05-02T15:43:57Z
merge_commit_sha: a9bdc9382011e003b87b6ccd26b1836623297bb4
base_ref: main
head_ref: docs/release-tag-pending
review_count: 0
review_comments_count: 0
commit_count: 1
changed_files: 5
additions: 27
deletions: 3
tags:
  - kind/pull-request
  - type/pull-request
  - status/cancelled
---

Source: https://github.com/Luis85/agentic-workflow/pull/231

## Summary

- Document Stage 10 `release-tag hold` as the representation for release-readiness-complete / irreversible-action-pending states.
- Keep the workflow schema unchanged: `current_stage: release`, `status: active`, `release-notes.md: in-progress`, plus a required hand-off note.
- Update the release operator/readiness docs and mark the v0.4 retro action for [[216-chore-p2-investigate-release-tag-pending-stage-10-state]] as resolved by convention rather than ADR.

Closes [[216-chore-p2-investigate-release-tag-pending-stage-10-state]].

## Verification

- `npm run check:workflow`
- `npm run check:content`
- `npm run verify:changed`
- `npm run verify`
