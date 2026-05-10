---
number: 57
kind: pull-request
type: pull-request
type_locked: false
title: "[quality-metrics-reporting] Add quality KPI reporting"
aliases:
  - "[quality-metrics-reporting] Add quality KPI reporting"
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/57
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-04-28T21:37:42Z
updated_at: 2026-04-28T21:50:51Z
closed_at: 2026-04-28T21:50:49Z
comments_count: 0
events_count: 3
locked: false
feature_slug: null
stage: null
roadmap_status: cancelled
draft: false
merged: true
merged_at: 2026-04-28T21:50:49Z
merge_commit_sha: fbd10c791ee8730dfc3018c4d5f8860a83746070
base_ref: main
head_ref: feat/quality-metrics
review_count: 3
review_comments_count: 4
commit_count: 3
changed_files: 36
additions: 1603
deletions: 0
tags:
  - kind/pull-request
  - type/pull-request
  - status/cancelled
---

Source: https://github.com/Luis85/agentic-workflow/pull/57

## Summary
- Add `npm run quality:metrics` for deterministic quality KPI reporting across workflow deliverables, traceability, required Markdown metadata, blockers, clarifications, and QA checklists.
- Add the `.claude/skills/quality-metrics` skill so Claude agents can respond to current quality status/KPI requests.
- Add the owning `specs/quality-metrics-reporting` trace plus tests and generated script reference docs.

## Verification
- `npm run quality:metrics -- --feature=quality-metrics-reporting`
- `npm run verify`

## Traceability
- `REQ-QMR-001` through `REQ-QMR-004`
- `T-QMR-001` through `T-QMR-004`

## Known limitations
- The KPI snapshot is advisory evidence only; it does not replace stage gates, critic review, ISO 9001 certification, or a future maturity model.
