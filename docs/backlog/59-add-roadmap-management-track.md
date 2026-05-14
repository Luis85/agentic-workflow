---
number: 59
kind: pull-request
type: pull-request
type_locked: false
title: Add roadmap management track
aliases:
  - Add roadmap management track
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/59
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-04-28T21:43:14Z
updated_at: 2026-04-28T21:56:17Z
closed_at: 2026-04-28T21:56:15Z
comments_count: 0
events_count: 3
locked: false
feature_slug: null
stage: null
roadmap_status: cancelled
draft: false
merged: true
merged_at: 2026-04-28T21:56:15Z
merge_commit_sha: 7841a64e9485cbcd41c4d85823cff808446d1ea8
base_ref: main
head_ref: feat/roadmap-management
review_count: 2
review_comments_count: 2
commit_count: 3
changed_files: 26
additions: 1017
deletions: 3
tags:
  - kind/pull-request
  - type/pull-request
  - status/cancelled
---

Source: https://github.com/Luis85/agentic-workflow/pull/59

## Summary
- Add ADR-0012 and `docs/roadmap-management-track.md` for an opt-in roadmap workflow serving product management, project management, stakeholder alignment, and team communication.
- Add the `roadmap-manager` agent, `roadmap-management` conductor skill, and `/roadmap:*` commands for start, shape, align, communicate, and review.
- Add roadmap templates for state, strategy, Now/Next/Later board, delivery plan, stakeholder map, communication log, and decision log; update generated command and ADR indexes plus sink/specorator/README references.

## Verification
- `npm run verify`

## Notes
- The methodology doc includes follow-up automation candidates: `check:roadmaps`, evidence collection, communication digests, staleness review, and roadmap export.
- This PR intentionally keeps automation as documented follow-up rather than mixing new scripts into the initial workflow-track addition.
