---
number: 269
kind: pull-request
type: pull-request
type_locked: false
title: "ci(bot): address issue-breakdown security review"
aliases:
  - "ci(bot): address issue-breakdown security review"
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/269
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-05-03T17:13:50Z
updated_at: 2026-05-03T17:15:57Z
closed_at: 2026-05-03T17:15:55Z
comments_count: 0
events_count: 3
locked: false
feature_slug: null
stage: null
roadmap_status: cancelled
draft: false
merged: true
merged_at: 2026-05-03T17:15:55Z
merge_commit_sha: e7f2ec4ce052a4460af41a8f76d9f9670ae347c5
base_ref: main
head_ref: ci/issue-breakdown-bot-narrow-perms
review_count: 0
review_comments_count: 0
commit_count: 1
changed_files: 2
additions: 5
deletions: 4
tags:
  - kind/pull-request
  - type/pull-request
  - status/cancelled
---

Source: https://github.com/Luis85/agentic-workflow/pull/269

## Summary

- Add an explanatory comment for the placeholder job's `issues: write` permission to satisfy the zizmor review finding from [[268-ci-bot-narrow-issue-breakdown-placeholder-permissions]].
- Attach the write-capable `decompose` job to an `issue-breakdown-bot` environment before reading the model secret.
- Update the operator notes to direct adopters to store the model secret in that environment.

Follow-up to [[268-ci-bot-narrow-issue-breakdown-placeholder-permissions]] review comments.

## Verification

- `npm run verify:changed` passed.
- `npm run verify` passed.
- `git diff --check` passed.
