---
number: 116
kind: pull-request
type: pull-request
type_locked: false
title: "docs(plan): token-budget cleanup plan"
aliases:
  - "docs(plan): token-budget cleanup plan"
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/116
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-05-01T11:02:16Z
updated_at: 2026-05-01T11:11:10Z
closed_at: 2026-05-01T11:11:08Z
comments_count: 0
events_count: 3
locked: false
feature_slug: null
stage: null
roadmap_status: cancelled
draft: false
merged: true
merged_at: 2026-05-01T11:11:08Z
merge_commit_sha: 407fca8eec0f2079dd240f44580a2b40661024e9
base_ref: main
head_ref: chore/token-budget-cleanup
review_count: 0
review_comments_count: 0
commit_count: 1
changed_files: 2
additions: 802
deletions: 0
tags:
  - kind/pull-request
  - type/pull-request
  - status/cancelled
---

Source: https://github.com/Luis85/agentic-workflow/pull/116

## Summary

Adds the implementation plan for a token-usage cleanup pass across the repo. Eleven chunks total — Chunk 0 mechanical compression, Chunks 1-9 area-by-area structural fixes, Chunk 10 a repeatable token-budget-review skill.

Also ignores `*.original.md` (caveman:compress backups kept locally for diff/sanity checks only — not shipped).

## Plan

See [`docs/superpowers/plans/2026-05-01-token-budget-cleanup.md`](docs/superpowers/plans/2026-05-01-token-budget-cleanup.md). Follow-up PRs will reference this plan by chunk number. Chunk 9 (verify gate) merges last.

## Test plan

- [x] `npm run verify` green
- [x] Plan markdown links resolve (`npm run check:links`)
- [ ] Reviewer approves plan structure before chunk PRs land

🤖 Generated with [Claude Code](https://claude.com/claude-code)
