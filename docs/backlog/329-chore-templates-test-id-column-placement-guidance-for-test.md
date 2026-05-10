---
number: 329
kind: pull-request
type: pull-request
type_locked: false
title: "chore(templates): TEST-ID column placement guidance for test-plan/test-report (closes #323)"
aliases:
  - "chore(templates): TEST-ID column placement guidance for test-plan/test-report (closes #323)"
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/329
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-05-06T18:56:03Z
updated_at: 2026-05-06T19:52:45Z
closed_at: 2026-05-06T19:52:43Z
comments_count: 0
events_count: 3
locked: false
feature_slug: null
stage: null
roadmap_status: cancelled
draft: false
merged: true
merged_at: 2026-05-06T19:52:43Z
merge_commit_sha: 9a98eb6fee60c23515a11b24352b7650505a989c
base_ref: develop
head_ref: chore/issue-323-test-templates
review_count: 0
review_comments_count: 0
commit_count: 1
changed_files: 2
additions: 26
deletions: 4
tags:
  - kind/pull-request
  - type/pull-request
  - status/cancelled
---

Source: https://github.com/Luis85/agentic-workflow/pull/329

## Summary

Closes [[323-chore-templates-add-test-id-column-placement-comment-to]]. Bakes the "TEST-* IDs go in a non-leading column" convention into `templates/test-plan-template.md` and `templates/test-report-template.md` so future feature lifecycles avoid the DEFECT-VITEST-003 trap.

- HTML callout above each per-test table explaining the rule + linking to `docs/traceability.md` and `spec.md` as canonical TEST source.
- Test-plan inventory column reordered: `REQ ID | Test ID | …` (was `Test ID | REQ ID | …`).
- Test-report per-requirement table already compliant; callout added for symmetry.

## Test plan

- [x] `npm run check:traceability` — exit 0
- [x] `npm run check:specs` — exit 0
- [x] `npm run check:frontmatter` — exit 0
- [x] `npm run verify` — exit 0 (18.8s, 317/317 tests)
- [x] `examples/cli-todo/full/` unchanged, still compliant

## Notes

- Validator unchanged (that's [[327-fix-traceability-named-error-for-unaccepted-satisfies]] / [[321-fix-traceability-warn-on-test-ids-in-satisfies-fields-with]]).
- `templates/spec-template.md` unchanged (that's [[324-chore-templates-remind-spec-template-that-test-plan-test]]).
- Templates use placeholder IDs that don't trigger the validator regex; the fix is structural guidance for when contributors substitute real area codes.

🤖 Generated with [Claude Code](https://claude.com/claude-code)
