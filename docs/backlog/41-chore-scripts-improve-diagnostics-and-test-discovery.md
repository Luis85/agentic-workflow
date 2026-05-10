---
number: 41
kind: pull-request
type: pull-request
type_locked: false
title: "chore(scripts): improve diagnostics and test discovery"
aliases:
  - "chore(scripts): improve diagnostics and test discovery"
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/41
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-04-28T19:47:11Z
updated_at: 2026-04-28T19:56:55Z
closed_at: 2026-04-28T19:56:52Z
comments_count: 0
events_count: 4
locked: false
feature_slug: null
stage: null
roadmap_status: cancelled
draft: false
merged: true
merged_at: 2026-04-28T19:56:52Z
merge_commit_sha: cd78e7f2cfd3b133f617b02cfbd01dd23330cbd0
base_ref: main
head_ref: chore/improve-script-diagnostics
review_count: 0
review_comments_count: 0
commit_count: 1
changed_files: 18
additions: 397
deletions: 9
tags:
  - kind/pull-request
  - type/pull-request
  - status/cancelled
---

Source: https://github.com/Luis85/agentic-workflow/pull/41

## Summary
- Adds a self-discovering `scripts/test-scripts.ts` runner so new `tests/scripts/**/*.test.ts` files do not require package script edits.
- Adds shared diagnostics helpers and extends `failIfErrors` with optional `--json` output while preserving existing human output.
- Documents machine-readable check diagnostics and regenerates script API docs.

## Verification
- `npm run check:workflow-docs -- --json`
- `npm run verify`
- `npm run doctor`

## Notes
- `npm run doctor` passed with the expected dirty-worktree warning before commit because branch changes were uncommitted at that moment.
