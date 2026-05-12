---
number: 55
kind: pull-request
type: pull-request
type_locked: false
title: Plan v0.4 release
aliases:
  - Plan v0.4 release
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/55
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-04-28T21:24:18Z
updated_at: 2026-04-28T21:28:40Z
closed_at: 2026-04-28T21:28:38Z
comments_count: 0
events_count: 3
locked: false
feature_slug: null
stage: null
roadmap_status: cancelled
draft: false
merged: true
merged_at: 2026-04-28T21:28:37Z
merge_commit_sha: afa7b1fd4b4fc70b5dc934def224401cf982af61
base_ref: main
head_ref: plan/v0-4
review_count: 0
review_comments_count: 0
commit_count: 1
changed_files: 8
additions: 539
deletions: 1
tags:
  - kind/pull-request
  - type/pull-request
  - status/cancelled
---

Source: https://github.com/Luis85/agentic-workflow/pull/55

## Summary
- Add a canonical v0.4 planning spec under `specs/version-0-4-plan/` through Stage 6 tasks.
- Scope v0.4 around CI quality gates, workflow health metrics, and an evidence-backed maturity model.
- Link the README roadmap v0.4 row to the new task plan.

## Verification
- `npm run check:specs`
- `npm run check:traceability`
- `npm run check:links`
- `npm run verify`

## Notes
- This is a planning PR only. Implementation remains pending in `workflow-state.md`.
- Open clarifications remain on which v0.3 validation checks become required PR CI gates and whether scheduled read-only health reporting belongs in v0.4.
