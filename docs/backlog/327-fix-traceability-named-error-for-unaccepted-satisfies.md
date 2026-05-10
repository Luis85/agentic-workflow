---
number: 327
kind: pull-request
type: pull-request
type_locked: false
title: "fix(traceability): named error for unaccepted Satisfies prefix (closes #321)"
aliases:
  - "fix(traceability): named error for unaccepted Satisfies prefix (closes #321)"
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/327
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-05-06T18:49:05Z
updated_at: 2026-05-06T19:56:10Z
closed_at: 2026-05-06T19:56:08Z
comments_count: 0
events_count: 3
locked: false
feature_slug: null
stage: null
roadmap_status: cancelled
draft: false
merged: true
merged_at: 2026-05-06T19:56:08Z
merge_commit_sha: 308ee7151c6531fbca79dccc737718eb8fd1e4b9
base_ref: develop
head_ref: fix/issue-321-traceability-warn
review_count: 0
review_comments_count: 0
commit_count: 2
changed_files: 3
additions: 161
deletions: 16
tags:
  - kind/pull-request
  - type/pull-request
  - status/cancelled
---

Source: https://github.com/Luis85/agentic-workflow/pull/327

## Summary

Closes [[321-fix-traceability-warn-on-test-ids-in-satisfies-fields-with]]. Replaces the generic "unknown reference" failure with named errors when `Satisfies` / `Depends on` / `Requirement` fields contain a token whose prefix is not in the allow-list.

- New `allowedKindsByField` table in `scripts/lib/traceability.ts` enumerates accepted prefixes per `(section.kind, fieldName)` pair.
- `validateReference` checks token prefix BEFORE registry lookup. Wrong prefix → `BAD_SATISFIES_PREFIX` / `BAD_DEPENDS_ON_PREFIX` / `BAD_REQUIREMENT_PREFIX` with offending token, accepted prefixes, and a wrong-kind hint (TEST-, PRD-, SPECDOC-, TASKS-, etc.).
- 2 tests added (`tests/scripts/traceability.test.ts`); 4 pre-existing assertions updated to new message shape.
- `docs/traceability.md` gains "Accepted prefixes per field" subsection.

## Test plan

- [x] `npm run typecheck:scripts` — exit 0
- [x] `npm run test:scripts` — 319 / 319 passing
- [x] `npm run check:traceability` — exit 0 (all `specs/` and `examples/` validate)
- [x] `npm run verify` — exit 0

🤖 Generated with [Claude Code](https://claude.com/claude-code)
