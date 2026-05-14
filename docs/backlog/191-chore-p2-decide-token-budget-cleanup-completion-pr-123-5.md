---
number: 191
kind: issue
type: issue
type_locked: false
title: "chore(P2): Decide token-budget cleanup completion (PR #123 + 5 chunks)"
aliases:
  - "chore(P2): Decide token-budget cleanup completion (PR #123 + 5 chunks)"
state: closed
state_reason: completed
url: https://github.com/Luis85/agentic-workflow/issues/191
author: Luis85
labels:
  - enhancement
  - P2
milestone: null
assignees: []
created_at: 2026-05-02T11:41:15Z
updated_at: 2026-05-02T14:23:55Z
closed_at: 2026-05-02T14:23:55Z
comments_count: 1
events_count: 3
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
  - P2
  - kind/issue
  - type/issue
  - status/cancelled
---

Source: https://github.com/Luis85/agentic-workflow/issues/191

**Severity:** P2 — stale work item; PR drifting in queue.

## Status

`docs/superpowers/plans/2026-05-01-token-budget-cleanup-CONTINUATION.md` lists 5 chunks still TODO (3, 4, 6, 7, 9). PR [[123-feat-skills-add-repeatable-token-budget-review-skill]] is open with Chunk 10 contents and has been stale through the v0.5 release sprint.

## Items

Per the continuation plan:

- [ ] Chunk 3 — examples trim
- [ ] Chunk 4 — README split
- [ ] Chunk 6 — ADR `## Summary` blocks
- [ ] Chunk 7 — templates sweep
- [ ] Chunk 9 — token-budget verify gate
- [ ] PR [[123-feat-skills-add-repeatable-token-budget-review-skill]] — land the merge or close with a clear reason

## Decision needed

1. Resume work and land all 5 chunks before v1.0 freeze, OR
2. Close PR [[123-feat-skills-add-repeatable-token-budget-review-skill]], mark chunks 3/4/6/7/9 as deferred to v1.x with rationale.

## Acceptance

- [ ] Either decision committed to the continuation plan.
- [ ] PR [[123-feat-skills-add-repeatable-token-budget-review-skill]] either merged or closed.
- [ ] If deferred: items added to a v1.x backlog issue.

## Pointers

- [`docs/superpowers/plans/2026-05-01-token-budget-cleanup-CONTINUATION.md`](https://github.com/Luis85/agentic-workflow/blob/main/docs/superpowers/plans/2026-05-01-token-budget-cleanup-CONTINUATION.md)
- PR [[123-feat-skills-add-repeatable-token-budget-review-skill]]
- `.claude/skills/token-budget-review/SKILL.md` — already shipped (Chunk 10)
