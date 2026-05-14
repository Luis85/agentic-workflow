---
number: 330
kind: pull-request
type: pull-request
type_locked: false
title: "chore(templates): spec-template TEST-ID canonical-definition reminder (closes #324)"
aliases:
  - "chore(templates): spec-template TEST-ID canonical-definition reminder (closes #324)"
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/330
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-05-06T18:59:19Z
updated_at: 2026-05-06T21:56:41Z
closed_at: 2026-05-06T21:56:39Z
comments_count: 0
events_count: 8
locked: false
feature_slug: null
stage: null
roadmap_status: cancelled
draft: false
merged: true
merged_at: 2026-05-06T21:56:39Z
merge_commit_sha: 4c487c4406bbf94ed246445a52a2899c15f543ed
base_ref: develop
head_ref: chore/issue-324-spec-template
review_count: 1
review_comments_count: 1
commit_count: 5
changed_files: 1
additions: 2
deletions: 0
tags:
  - kind/pull-request
  - type/pull-request
  - status/cancelled
---

Source: https://github.com/Luis85/agentic-workflow/pull/330

## Summary

Closes [[324-chore-templates-remind-spec-template-that-test-plan-test]]. Companion to [[329-chore-templates-test-id-column-placement-guidance-for-test]] ([[323-chore-templates-add-test-id-column-placement-comment-to]]). Adds a one-line reminder in `templates/spec-template.md` "Test scenarios" section that TEST-* IDs are defined here only — `test-plan.md` and `test-report.md` cross-reference, never re-define.

Inserted (+2 lines, no reorderings):

> **TEST-* IDs are defined ONLY here.** `test-plan.md` and `test-report.md` cross-reference these IDs — they never re-define them in a leading-cell column. See [`docs/traceability.md`](../docs/traceability.md).

## Test plan

- [x] `npm run check:specs` — exit 0
- [x] `npm run check:traceability` — exit 0
- [x] `npm run check:frontmatter` — exit 0
- [x] `npm run verify` — exit 0

## Notes

- Linked `docs/traceability.md` page root, not a deep anchor — the "Accepted prefixes per field" subsection lands via [[327-fix-traceability-named-error-for-unaccepted-satisfies]] ([[321-fix-traceability-warn-on-test-ids-in-satisfies-fields-with]]). After [[327-fix-traceability-named-error-for-unaccepted-satisfies]] merges, a follow-up can refine the anchor.

🤖 Generated with [Claude Code](https://claude.com/claude-code)
