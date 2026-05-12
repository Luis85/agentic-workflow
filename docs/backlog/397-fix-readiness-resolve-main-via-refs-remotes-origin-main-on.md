---
number: 397
kind: pull-request
type: pull-request
type_locked: false
title: "fix(readiness): resolve main via refs/remotes/origin/main on workflow runner"
aliases:
  - "fix(readiness): resolve main via refs/remotes/origin/main on workflow runner"
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/397
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-05-08T22:22:18Z
updated_at: 2026-05-08T22:29:08Z
closed_at: 2026-05-08T22:29:06Z
comments_count: 0
events_count: 0
locked: false
feature_slug: null
stage: null
roadmap_status: planned
draft: false
merged: true
merged_at: 2026-05-08T22:29:06Z
merge_commit_sha: 28034795a5c7b1a7ba42dd32de3032e2df7bbe10
base_ref: develop
head_ref: fix/readiness-main-ref
review_count: null
review_comments_count: null
commit_count: null
changed_files: 2
additions: 49
deletions: 3
tags:
  - kind/pull-request
  - type/pull-request
  - status/planned
---

Source: https://github.com/Luis85/agentic-workflow/pull/397

## Summary

Layer 1 release readiness fails on every \`release.yml\` dispatch with:

\`\`\`
RELEASE_READINESS_TAG_NOT_AT_MAIN: could not resolve \`refs/heads/main\`
\`\`\`

Surfaced by the v0.6.1 dry-run dispatch (run #25581843695).

The workflow checks out the dispatched ref (the \`v<version>\` tag), so the runner's local branches do not include \`refs/heads/main\` even with \`fetch-depth: 0\`. \`checkTagOnMainHistory\` only tried \`refs/heads/main\` and bare \`main\` — neither resolves under that checkout shape.

## Fix

Fall back to \`refs/remotes/origin/main\` (which \`fetch-depth: 0\` populates) before bare \`main\`. Same fallback ladder applied to \`firstParentChain\`. Both diagnostic message and code now name all three refs tried.

## Test plan

- [x] \`npm run test:scripts -- tests/scripts/release-readiness.test.ts\` — 35 tests pass.
- [x] \`npm run verify\` — script + readiness changes green (other failures are pre-existing parallel-runner flakes; pass alone).
- [x] New regression test covers the workflow-runner path: only \`refs/remotes/origin/main\` resolves, tag readiness must pass.
- [ ] Re-dispatch v0.6.1 dry-run after merge → \`RELEASE_READINESS_TAG_NOT_AT_MAIN\` no longer fires.

## Why patch onto v0.6.1

This is the gate the v0.6.1 release dispatch tripped on. Landing the fix on develop, promoting to main, then dispatching v0.6.1 release.yml again is the unblock path.

🤖 Generated with [Claude Code](https://claude.com/claude-code)
