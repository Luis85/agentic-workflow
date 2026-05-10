---
number: 128
kind: pull-request
type: pull-request
type_locked: false
title: "chore: ignore scheduled task lock"
aliases:
  - "chore: ignore scheduled task lock"
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/128
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-05-01T11:56:25Z
updated_at: 2026-05-01T12:01:48Z
closed_at: 2026-05-01T12:01:46Z
comments_count: 0
events_count: 3
locked: false
feature_slug: null
stage: null
roadmap_status: cancelled
draft: false
merged: true
merged_at: 2026-05-01T12:01:46Z
merge_commit_sha: 0624685cc5dfdf3580446227afa0f49a2f812b1b
base_ref: main
head_ref: chore/ignore-scheduled-tasks-lock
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

Source: https://github.com/Luis85/agentic-workflow/pull/128

## Summary

- Ignore `.claude/scheduled_tasks.lock` as Claude Code local state.

## Verification

- `git check-ignore -v .claude/scheduled_tasks.lock --no-index`
- `npm ci`
- `npm run verify`

'typedoc' was missing before `npm ci` in the fresh worktree; verification passed after dependency installation.
