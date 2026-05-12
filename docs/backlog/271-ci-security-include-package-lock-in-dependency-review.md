---
number: 271
kind: pull-request
type: pull-request
type_locked: false
title: "ci(security): include package-lock in dependency review"
aliases:
  - "ci(security): include package-lock in dependency review"
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/271
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-05-03T17:29:38Z
updated_at: 2026-05-03T17:31:01Z
closed_at: 2026-05-03T17:30:59Z
comments_count: 0
events_count: 3
locked: false
feature_slug: null
stage: null
roadmap_status: cancelled
draft: false
merged: true
merged_at: 2026-05-03T17:30:59Z
merge_commit_sha: f45616a2bf2daa870605d3b0747bfd4bc48e33a3
base_ref: main
head_ref: ci/dependency-review
review_count: 0
review_comments_count: 0
commit_count: 1
changed_files: 2
additions: 2
deletions: 1
tags:
  - kind/pull-request
  - type/pull-request
  - status/cancelled
---

Source: https://github.com/Luis85/agentic-workflow/pull/271

## Summary

- Add `package-lock.json` to the dependency-review workflow path filter.
- Update `docs/security-ci.md` so the documented trigger list matches the workflow.

Follow-up to [[270-ci-security-add-dependency-review-workflow]] review feedback.

## Verification

- `npm run verify:changed` passed.
- `npm run verify` passed.
- `git diff --check` passed.
