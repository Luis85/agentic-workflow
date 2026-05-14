---
number: 324
kind: issue
type: issue
type_locked: false
title: "chore(templates): remind spec-template that test-plan/test-report cross-reference, not redefine, TEST IDs"
aliases:
  - "chore(templates): remind spec-template that test-plan/test-report cross-reference, not redefine, TEST IDs"
state: closed
state_reason: completed
url: https://github.com/Luis85/agentic-workflow/issues/324
author: Luis85
labels:
  - enhancement
  - P3
  - track:specorator-improvement
milestone: null
assignees: []
created_at: 2026-05-06T18:35:42Z
updated_at: 2026-05-06T21:56:40Z
closed_at: 2026-05-06T21:56:40Z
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

Source: https://github.com/Luis85/agentic-workflow/issues/324

## Context

Companion to [[323-chore-templates-add-test-id-column-placement-comment-to]]. While [[323-chore-templates-add-test-id-column-placement-comment-to]] fixes the symptom in `test-plan-template.md` / `test-report-template.md`, the root convention belongs in `templates/spec-template.md` — the canonical source for TEST-* IDs. Authors who start in spec.md should learn there that downstream test artifacts only reference these IDs.

## Goal

Document the canonical-definition rule once, in the right place.

## Acceptance

- `templates/spec-template.md` "Test scenarios" (or equivalent) section includes a one-line note: "TEST-* IDs are defined here only. `test-plan.md` and `test-report.md` reference them — never re-define them in a leading-cell table column."
- Cross-link to `docs/traceability.md` and to [[323-chore-templates-add-test-id-column-placement-comment-to]]'s column-placement convention.
- No content removed; only a clarifying note added.

## Source

Specorator-improvement proposal A4 from `specs/adopt-vitest/retrospective.md`.

## References

- [[313-feat-scripts-adopt-vitest-for-script-tests-closes-295]], [[315-chore-adopt-vitest-release-notes-retrospective-stages-10-11]], [[323-chore-templates-add-test-id-column-placement-comment-to]].
- `templates/spec-template.md`
- `docs/traceability.md`
