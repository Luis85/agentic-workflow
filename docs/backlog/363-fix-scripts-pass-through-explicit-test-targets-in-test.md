---
number: 363
kind: pull-request
type: pull-request
type_locked: false
title: "fix(scripts): pass through explicit test targets in test:scripts"
aliases:
  - "fix(scripts): pass through explicit test targets in test:scripts"
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/363
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-05-08T10:17:11Z
updated_at: 2026-05-08T10:24:01Z
closed_at: 2026-05-08T10:23:58Z
comments_count: 0
events_count: 3
locked: false
feature_slug: null
stage: null
roadmap_status: cancelled
draft: false
merged: true
merged_at: 2026-05-08T10:23:58Z
merge_commit_sha: 57b51953496ff7a8ee0fccd55587d99e21a38443
base_ref: develop
head_ref: fix/test-scripts-explicit-targets
review_count: 0
review_comments_count: 0
commit_count: 1
changed_files: 2
additions: 21
deletions: 3
tags:
  - kind/pull-request
  - type/pull-request
  - status/cancelled
---

Source: https://github.com/Luis85/agentic-workflow/pull/363

## Summary

Resolves second Codex P2 finding on [[361-chore-release-promote-develop-main-for-v0-6-0]] (`scripts/test-scripts.ts:84`).

When `sites/node_modules` is missing (fresh clone / CI shard before sites deps install), the unconditional `sitesExcludeArgs` filtered out callers' explicit `tests/scripts/<file>.test.ts` targets. Vitest then exited non-zero with `No test files found`, breaking the documented single-file invocation path.

Skip the exclude list when any forwarded arg matches `/\.test\.[tj]sx?$/i`. Test-name patterns via `-t "<pattern>"` are unaffected (patterns do not end in test extensions). Implicit full-suite runs still auto-exclude.

## Test plan

- [x] `npm run test:scripts -- tests/scripts/check-product-page.test.ts` runs the file (1 file, 7 tests passed) instead of being filtered out
- [x] `npm run verify` green
- [ ] CI green on this PR

🤖 Generated with [Claude Code](https://claude.com/claude-code)
