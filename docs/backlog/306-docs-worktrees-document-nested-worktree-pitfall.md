---
number: 306
kind: pull-request
type: pull-request
type_locked: false
title: "docs(worktrees): document nested-worktree pitfall"
aliases:
  - "docs(worktrees): document nested-worktree pitfall"
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/306
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-05-04T00:20:04Z
updated_at: 2026-05-04T00:24:49Z
closed_at: 2026-05-04T00:24:47Z
comments_count: 0
events_count: 3
locked: false
feature_slug: null
stage: null
roadmap_status: cancelled
draft: false
merged: true
merged_at: 2026-05-04T00:24:47Z
merge_commit_sha: 5f2bfa7b7d6ca0fcbff4c7a1d1244c469f82b469
base_ref: develop
head_ref: docs/issue-299-nested-worktree-pitfall
review_count: 0
review_comments_count: 0
commit_count: 1
changed_files: 1
additions: 1
deletions: 0
tags:
  - kind/pull-request
  - type/pull-request
  - status/cancelled
---

Source: https://github.com/Luis85/agentic-workflow/pull/306

## Summary

- Adds a **Common pitfalls** entry to `docs/worktrees.md` warning that running `git worktree add` from inside `.worktrees/<slug>/` creates a nested path instead of the canonical location under the repo root.
- Advisory docs-only change — no ADR required.

Closes [[299-docs-worktrees-document-nested-worktree-pitfall]]

## Test plan

- [ ] `docs/worktrees.md` §Common pitfalls contains the nested-worktree entry with the canonical path rule.

🤖 Generated with [Claude Code](https://claude.com/claude-code)
