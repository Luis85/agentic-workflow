---
number: 408
kind: pull-request
type: pull-request
type_locked: false
title: "fix(feature-tracker): guard readFile against ENOENT race in test suite"
aliases:
  - "fix(feature-tracker): guard readFile against ENOENT race in test suite"
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/408
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-05-09T12:12:18Z
updated_at: 2026-05-09T12:25:56Z
closed_at: 2026-05-09T12:25:54Z
comments_count: 0
events_count: 0
locked: false
feature_slug: null
stage: null
roadmap_status: planned
draft: false
merged: true
merged_at: 2026-05-09T12:25:54Z
merge_commit_sha: c1032740f1755a588ee2636f8ec3917929dbf8d0
base_ref: develop
head_ref: worktree-chore+polishing-pass
review_count: null
review_comments_count: null
commit_count: null
changed_files: 2
additions: 12
deletions: 3
tags:
  - kind/pull-request
  - type/pull-request
  - status/planned
---

Source: https://github.com/Luis85/agentic-workflow/pull/408

## Summary

- `feature-tracker.ts` `readFile` had no ENOENT guard — parallel test (`check-issues.test.ts` creates/deletes `issues/0-blank-required-test.md`) could delete the file between the `readdir` scan and the `readFile` call, crashing the Astro build in `sites-page-weight.test.ts`
- Added try-catch with ENOENT soft-skip (consistent with the loader's existing malformed-frontmatter soft-skip pattern)
- Verify gate is now green

## Test plan

- [ ] `npm run verify` passes locally (confirmed)
- [ ] CI green on this PR

🤖 Generated with [Claude Code](https://claude.com/claude-code)
