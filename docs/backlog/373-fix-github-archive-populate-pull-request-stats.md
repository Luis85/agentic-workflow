---
number: 373
kind: pull-request
type: pull-request
type_locked: false
title: "fix(github-archive): populate pull request stats"
aliases:
  - "fix(github-archive): populate pull request stats"
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/373
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-05-08T12:29:13Z
updated_at: 2026-05-08T12:38:08Z
closed_at: 2026-05-08T12:38:06Z
comments_count: 0
events_count: 3
locked: false
feature_slug: null
stage: null
roadmap_status: cancelled
draft: false
merged: true
merged_at: 2026-05-08T12:38:06Z
merge_commit_sha: 6002f76f8a164b69323967f2a386a08a1088d683
base_ref: develop
head_ref: fix/github-archive-pr-stats
review_count: 0
review_comments_count: 0
commit_count: 1
changed_files: 1
additions: 62
deletions: 1
tags:
  - kind/pull-request
  - type/pull-request
  - status/cancelled
---

Source: https://github.com/Luis85/agentic-workflow/pull/373

## Summary
- fetch pull request stats through batched GraphQL pagination
- populate `commit_count`, `changed_files`, `additions`, and `deletions` frontmatter fields instead of writing nulls

## Verification
- `npm ci`
- `npm run verify:changed`
- `npm run sync:github-archive -- --dry-run`
