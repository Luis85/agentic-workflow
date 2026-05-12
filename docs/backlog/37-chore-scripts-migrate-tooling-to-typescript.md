---
number: 37
kind: pull-request
type: pull-request
type_locked: false
title: "chore(scripts): migrate tooling to TypeScript"
aliases:
  - "chore(scripts): migrate tooling to TypeScript"
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/37
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-04-28T19:19:59Z
updated_at: 2026-04-28T19:34:17Z
closed_at: 2026-04-28T19:34:14Z
comments_count: 0
events_count: 4
locked: false
feature_slug: null
stage: null
roadmap_status: cancelled
draft: false
merged: true
merged_at: 2026-04-28T19:34:14Z
merge_commit_sha: 35a36a339c829b1c44da36d3d2c15db28a8c34f1
base_ref: main
head_ref: chore/refactor-scripts-typescript
review_count: 0
review_comments_count: 0
commit_count: 3
changed_files: 79
additions: 1710
deletions: 336
tags:
  - kind/pull-request
  - type/pull-request
  - status/cancelled
---

Source: https://github.com/Luis85/agentic-workflow/pull/37

## Summary
- Migrates repository scripts from JavaScript to TypeScript and runs them through `tsx`.
- Adds `typecheck:scripts` and `test:scripts` to the verify gate with focused `node:test` coverage for shared script helpers.
- Centralizes lifecycle workflow constants, extracts reusable Markdown-link helpers, and adds a workflow-doc contract check.
- Regenerates checked-in TypeDoc script API docs and updates script/verify documentation.

## Verification
- `npm run verify`
- `npm run doctor`

## Notes
- `npm run doctor` passed with the expected dirty-worktree warning before commit because the branch changes were uncommitted at that moment.
