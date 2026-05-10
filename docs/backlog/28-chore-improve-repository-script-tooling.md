---
number: 28
kind: pull-request
type: pull-request
type_locked: false
title: "chore: improve repository script tooling"
aliases:
  - "chore: improve repository script tooling"
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/28
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-04-28T17:40:07Z
updated_at: 2026-04-28T17:43:31Z
closed_at: 2026-04-28T17:43:28Z
comments_count: 0
events_count: 3
locked: false
feature_slug: null
stage: null
roadmap_status: cancelled
draft: false
merged: true
merged_at: 2026-04-28T17:43:28Z
merge_commit_sha: 11f5f12e5a52eef84c04c9da0ca70d9aad092e10
base_ref: main
head_ref: chore/script-tooling
review_count: 0
review_comments_count: 0
commit_count: 1
changed_files: 9
additions: 119
deletions: 3
tags:
  - kind/pull-request
  - type/pull-request
  - status/cancelled
---

Source: https://github.com/Luis85/agentic-workflow/pull/28

## Summary

- Add a shared script task manifest and Node runner for repository checks.
- Route `npm run verify` through the runner so failures report the focused `npm run check:*` command to reproduce.
- Add `npm run fix` to run all deterministic generated-block repair helpers together.
- Document the script inventory and update verify/contributing guidance.

## Verification

- `npm run fix`
- `npm run verify`
- `git diff --check`

## Notes

- This branch intentionally does not touch `feat/user-docs-diataxis` or its worktree.
