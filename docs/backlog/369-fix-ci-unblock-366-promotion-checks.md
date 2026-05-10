---
number: 369
kind: pull-request
type: pull-request
type_locked: false
title: "fix(ci): unblock #366 promotion checks"
aliases:
  - "fix(ci): unblock #366 promotion checks"
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/369
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-05-08T10:56:59Z
updated_at: 2026-05-08T11:53:09Z
closed_at: 2026-05-08T11:53:07Z
comments_count: 0
events_count: 3
locked: false
feature_slug: null
stage: null
roadmap_status: cancelled
draft: false
merged: true
merged_at: 2026-05-08T11:53:07Z
merge_commit_sha: 56d4a6712a86609359cc1d9eecaac6f3b77471ef
base_ref: main
head_ref: fix/scorecard-default-branch
review_count: 0
review_comments_count: 0
commit_count: 1
changed_files: 5
additions: 34
deletions: 8
tags:
  - kind/pull-request
  - type/pull-request
  - status/cancelled
---

Source: https://github.com/Luis85/agentic-workflow/pull/369

## Summary

Addresses the remaining [[366-chore-release-promote-main-demo-for-v0-6-0]] promotion blockers now that [[367-fix-security-avoid-regex-comment-stripping-for-366]] has landed.

- changes the Scorecard push trigger from `main` to the repository default branch, `develop`, because OSSF Scorecard rejects push events on non-default branches
- updates `docs/security-ci.md` so the documented Scorecard trigger matches the workflow
- fixes `findRepoRoot()` to prefer a VCS root over nested package roots, so CLI commands invoked under `sites/` still resolve the repository root
- adds regression coverage for VCS-root preference while preserving package-only fallback behavior
- regenerates the affected script API doc for `findRepoRoot()`

After this merges into `main`, PR [[366-chore-release-promote-main-demo-for-v0-6-0]] (`main -> demo`) should advance to a new head SHA without the doomed Scorecard run and with the root-resolution feedback addressed.

## Verification

- `npm run test:scripts -- tests/scripts/cli.test.ts`
- `npm run typecheck:scripts`
- `npm run verify`

## Related

- Follow-up for PR [[366-chore-release-promote-main-demo-for-v0-6-0]] review feedback and Scorecard failure
