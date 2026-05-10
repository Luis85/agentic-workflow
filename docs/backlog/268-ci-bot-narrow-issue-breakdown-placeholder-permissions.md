---
number: 268
kind: pull-request
type: pull-request
type_locked: false
title: "ci(bot): narrow issue-breakdown placeholder permissions"
aliases:
  - "ci(bot): narrow issue-breakdown placeholder permissions"
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/268
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-05-03T17:09:48Z
updated_at: 2026-05-03T17:14:02Z
closed_at: 2026-05-03T17:12:07Z
comments_count: 0
events_count: 3
locked: false
feature_slug: null
stage: null
roadmap_status: cancelled
draft: false
merged: true
merged_at: 2026-05-03T17:12:07Z
merge_commit_sha: b4fbfcae42048080583df67074c3fdc1950753a8
base_ref: main
head_ref: ci/issue-breakdown-bot-narrow-perms
review_count: 3
review_comments_count: 4
commit_count: 1
changed_files: 3
additions: 64
deletions: 42
tags:
  - kind/pull-request
  - type/pull-request
  - status/cancelled
---

Source: https://github.com/Luis85/agentic-workflow/pull/268

## Summary

- Split the issue-breakdown bot workflow into a default issues-only placeholder job and a write-capable `decompose` job gated by `ISSUE_BREAKDOWN_BOT_ENABLED=true`.
- Added a guarded refusal step so the template runner path fails closed until a real model runner and secret are configured.
- Updated operator notes and the automation registry entry to document the permission gate.

Closes [[247-ci-bot-narrow-issue-breakdown-placeholder-permissions]].

## Verification

- `npm run verify:changed` passed.
- `npm ci` completed successfully in the worktree.
- `npm run verify` passed.
- `git diff --check` passed.

## Skipped

- Local `actionlint .github/workflows/issue-breakdown-bot.yml` was not run because `actionlint` is not installed in this worktree; CI should cover the pinned workflow lint check.
