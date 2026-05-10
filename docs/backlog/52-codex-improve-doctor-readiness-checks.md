---
number: 52
kind: pull-request
type: pull-request
type_locked: false
title: "[codex] Improve doctor readiness checks"
aliases:
  - "[codex] Improve doctor readiness checks"
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/52
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-04-28T20:50:04Z
updated_at: 2026-04-28T21:06:04Z
closed_at: 2026-04-28T21:06:02Z
comments_count: 0
events_count: 4
locked: false
feature_slug: null
stage: null
roadmap_status: cancelled
draft: false
merged: true
merged_at: 2026-04-28T21:06:01Z
merge_commit_sha: 119291405a17b5fb89ac6aa5edd11ae21f1e4d5f
base_ref: main
head_ref: codex/doctor-ci-readiness
review_count: 2
review_comments_count: 2
commit_count: 2
changed_files: 11
additions: 423
deletions: 28
tags:
  - kind/pull-request
  - type/pull-request
  - status/cancelled
---

Source: https://github.com/Luis85/agentic-workflow/pull/52

## Summary
- Add tested `doctor` helpers for dependency and GitHub workflow readiness checks.
- Make `doctor` report verify workflow and Pages workflow readiness directly.
- Improve dependency setup hints so lockfile-backed repos point users and agents at `npm ci`.
- Regenerate script API docs.

## Verification
- `npm run typecheck:scripts`
- `npm run test:scripts`
- `npm run doctor`
- `npm run verify`

## Notes
- No linked issue or spec task was provided; this is a focused scripts/tooling improvement for the template quality harness.
