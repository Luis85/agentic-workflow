---
number: 326
kind: issue
type: issue
type_locked: false
title: "chore(templates/specorator): require explicit run-count in stability-loop task DoD"
aliases:
  - "chore(templates/specorator): require explicit run-count in stability-loop task DoD"
state: closed
state_reason: completed
url: https://github.com/Luis85/agentic-workflow/issues/326
author: Luis85
labels:
  - enhancement
  - P3
  - track:specorator-improvement
milestone: null
assignees: []
created_at: 2026-05-06T18:36:09Z
updated_at: 2026-05-06T23:11:08Z
closed_at: 2026-05-06T23:11:08Z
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

Source: https://github.com/Luis85/agentic-workflow/issues/326

## Context

Surfaced as R-VITEST-001 during `adopt-vitest` (PR [[313-feat-scripts-adopt-vitest-for-script-tests-closes-295]]). NFR-VITEST-002 specified "0 flakes across 10 consecutive runs"; QA captured 5 runs before stage handoff, leaving the loop incomplete. Reviewer accepted at 5-run evidence as a known limitation, but the gap is structural: the planner did not size the stability loop as a discrete task with an explicit run-count DoD.

## Goal

When an NFR specifies a stability-loop target ("N consecutive runs without flakes"), the corresponding task must encode N in its Definition of Done.

## Acceptance

- `templates/tasks-template.md` includes a worked example: "Stability loop — Definition of Done: `for i in $(seq 1 N); do <command>; done` exits 0 each iteration; evidence (timestamps + counts) appended to test-report.md."
- `docs/specorator.md` Stage 6 (Tasks) guidance reflects this: any stability-loop NFR generates a 1:1 task with an explicit, countable DoD.
- Existing planner agent prompt (`.claude/agents/planner.md`) optionally updated to mention this rule.

## Source

Specorator-improvement proposal A6 from `specs/adopt-vitest/retrospective.md`.

## References

- PR [[313-feat-scripts-adopt-vitest-for-script-tests-closes-295]], PR [[315-chore-adopt-vitest-release-notes-retrospective-stages-10-11]].
- `templates/tasks-template.md`
- `docs/specorator.md` (Stage 6)
- `.claude/agents/planner.md`
