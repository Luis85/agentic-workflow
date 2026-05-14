---
number: 323
kind: issue
type: issue
type_locked: false
title: "chore(templates): add TEST-ID column placement comment to test-plan/test-report templates"
aliases:
  - "chore(templates): add TEST-ID column placement comment to test-plan/test-report templates"
state: closed
state_reason: completed
url: https://github.com/Luis85/agentic-workflow/issues/323
author: Luis85
labels:
  - enhancement
  - P3
  - track:specorator-improvement
milestone: null
assignees: []
created_at: 2026-05-06T18:35:31Z
updated_at: 2026-05-06T19:52:44Z
closed_at: 2026-05-06T19:52:44Z
comments_count: 0
events_count: 5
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

Source: https://github.com/Luis85/agentic-workflow/issues/323

## Context

Surfaced as DEFECT-VITEST-003 during `adopt-vitest` (PR [[313-feat-scripts-adopt-vitest-for-script-tests-closes-295]]). `scripts/check-traceability.ts` treats any table row whose **first** pipe-delimited cell is a `TEST-*` ID as a *new* TEST definition. `test-plan.md` and `test-report.md` are listed as definition-table sources, so leading-column TEST IDs there collide with the canonical definitions in `spec.md`. The fix is purely positional: TEST IDs must appear in a non-leading column.

## Goal

Bake the convention into the templates so future feature lifecycles avoid the same trap.

## Acceptance

- `templates/test-plan-template.md` and `templates/test-report-template.md` include a comment block right above any per-test table explaining: "TEST-* IDs go in a non-leading column — `spec.md` is the canonical definition source; `test-plan.md` and `test-report.md` reference, not redefine."
- Sample table in each template demonstrates the correct shape.
- Existing `examples/cli-todo/full/` artifacts remain compatible.

## Source

Specorator-improvement proposal A3 from `specs/adopt-vitest/retrospective.md`.

## References

- PR [[313-feat-scripts-adopt-vitest-for-script-tests-closes-295]] — DEFECT-VITEST-003 origin.
- PR [[315-chore-adopt-vitest-release-notes-retrospective-stages-10-11]] — retrospective filing.
- `templates/test-plan-template.md`, `templates/test-report-template.md`
- `scripts/lib/traceability.ts`, `scripts/lib/workflow-schema.ts`
