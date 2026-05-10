---
number: 71
kind: pull-request
type: pull-request
type_locked: false
title: "feat(quality): add KPI trend snapshots"
aliases:
  - "feat(quality): add KPI trend snapshots"
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/71
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-04-28T22:52:27Z
updated_at: 2026-04-28T23:01:51Z
closed_at: 2026-04-28T23:01:49Z
comments_count: 0
events_count: 3
locked: false
feature_slug: null
stage: null
roadmap_status: cancelled
draft: false
merged: true
merged_at: 2026-04-28T23:01:49Z
merge_commit_sha: 64ba38d727c07ffb2c0b2559a51dae71848b54c7
base_ref: main
head_ref: feat/quality-kpi-trends
review_count: 6
review_comments_count: 8
commit_count: 3
changed_files: 21
additions: 649
deletions: 7
tags:
  - kind/pull-request
  - type/pull-request
  - status/cancelled
---

Source: https://github.com/Luis85/agentic-workflow/pull/71

## Summary
- Add `--save` and `--compare` modes to `npm run quality:metrics` for persisted quality KPI snapshots and trend deltas.
- Compare score, maturity, workflow count, blockers, clarifications, frontmatter gaps, and QA checklist gaps against the latest saved baseline for the same scope.
- Document the trend workflow in the quality metrics guide, script docs, quality framework, skill guidance, and sink map.

## Verification
- `npm ci`
- `npm run typecheck:scripts`
- `npm run test:scripts`
- `npm run quality:metrics -- --compare`
- `npm run quality:metrics -- --json --compare`
- `npm run quality:metrics -- --feature quality-metrics-reporting --save` followed by removal of the temporary generated snapshot
- `npm run verify`

## Traceability
- `REQ-V04-003`, `REQ-V04-004`, `REQ-V04-009`
- `T-V04-005`

## Known limitations
- `--compare` uses the latest saved local snapshot for the same scope; it does not compute trends across arbitrary date ranges yet.
- Saved snapshots are project evidence under `quality/metrics/`, not certification records or productivity measures.
