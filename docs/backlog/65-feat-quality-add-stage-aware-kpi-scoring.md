---
number: 65
kind: pull-request
type: pull-request
type_locked: false
title: "feat(quality): add stage-aware KPI scoring"
aliases:
  - "feat(quality): add stage-aware KPI scoring"
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/65
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-04-28T22:04:05Z
updated_at: 2026-04-28T22:08:43Z
closed_at: 2026-04-28T22:08:42Z
comments_count: 0
events_count: 4
locked: false
feature_slug: null
stage: null
roadmap_status: cancelled
draft: false
merged: true
merged_at: 2026-04-28T22:08:42Z
merge_commit_sha: 7e7c42365564626e1774489517defcbb4886181c
base_ref: main
head_ref: feat/quality-kpi-stage-aware
review_count: 0
review_comments_count: 0
commit_count: 2
changed_files: 18
additions: 527
deletions: 29
tags:
  - kind/pull-request
  - type/pull-request
  - status/cancelled
---

Source: https://github.com/Luis85/agentic-workflow/pull/65

## Summary
- Make `npm run quality:metrics` report a stage-aware `Stage score` so future lifecycle evidence is not treated as a defect while workflows are still in progress.
- Keep lifecycle artifact progress visible separately from expected current-stage evidence.
- Add `docs/quality-metrics.md` with metric meaning, decision use, misuse warnings, and typical actions.
- Record the v0.4 implementation progress for `T-V04-005` and `T-V04-007`.

## Verification
- `npm run typecheck:scripts`
- `npm run test:scripts`
- `npm run quality:metrics`
- `npm run quality:metrics -- --feature=version-0-4-plan`
- `npm run verify`

## Traceability
- `REQ-V04-003`, `REQ-V04-004`
- `T-V04-005`, `T-V04-007`

## Known limitations
- This does not add maturity levels yet (`T-V04-008`).
- This does not add trend snapshots or QA corrective-action metrics yet.
