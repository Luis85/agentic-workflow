---
number: 325
kind: issue
type: issue
type_locked: false
title: "chore(templates/specorator): require baseline-capture task before impl tasks for perf-NFR migrations"
aliases:
  - "chore(templates/specorator): require baseline-capture task before impl tasks for perf-NFR migrations"
state: closed
state_reason: completed
url: https://github.com/Luis85/agentic-workflow/issues/325
author: Luis85
labels:
  - enhancement
  - P3
  - track:specorator-improvement
milestone: null
assignees: []
created_at: 2026-05-06T18:35:56Z
updated_at: 2026-05-06T23:14:54Z
closed_at: 2026-05-06T23:14:54Z
comments_count: 0
events_count: 4
locked: false
feature_slug: null
stage: null
roadmap_status: cancelled
draft: null
merged: null
merged_at: null
merge_commit_sha: null
base_ref: null
head_ref: null
review_count: null
review_comments_count: null
commit_count: null
changed_files: null
additions: null
deletions: null
tags:
  - enhancement
  - P3
  - track:specorator-improvement
  - kind/issue
  - type/issue
  - status/cancelled
---

Source: https://github.com/Luis85/agentic-workflow/issues/325

## Context

Surfaced as R-VITEST-003 during `adopt-vitest` (PR [[313-feat-scripts-adopt-vitest-for-script-tests-closes-295]], [[315-chore-adopt-vitest-release-notes-retrospective-stages-10-11]] retrospective). NFR-VITEST-001 set "wall time ≤ pre-migration baseline + 25%" but the pre-migration baseline could not be reproduced from the migration branch — the migration commits had already landed. The number was treated as observational only.

For any feature whose NFRs reference a "current performance" baseline (wall time, memory, throughput, latency), the planner should size an explicit **baseline-capture** task that runs BEFORE implementation tasks and records the number in `test-plan.md` (or a dedicated baseline.md).

## Goal

Make perf-baseline capture a templated, hard-to-skip step.

## Acceptance

- `templates/tasks-template.md` includes a comment about NFR-baseline capture.
- `docs/specorator.md` Stage 6 (Tasks) and Stage 8 (Testing) guidance reflect: "If any NFR references a 'current performance' baseline, sequence a baseline-capture task on the integration branch (NOT the topic branch) before implementation tasks."
- `templates/prd-template.md` NFR table guidance reminds authors: "If the target is relative (≤ baseline + X%), specify *when* and *where* the baseline is captured."

## Source

Specorator-improvement proposal A5 from `specs/adopt-vitest/retrospective.md`.

## References

- PR [[313-feat-scripts-adopt-vitest-for-script-tests-closes-295]], PR [[315-chore-adopt-vitest-release-notes-retrospective-stages-10-11]].
- `templates/tasks-template.md`, `templates/prd-template.md`
- `docs/specorator.md` (Stages 6 and 8)
