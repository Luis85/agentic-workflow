---
number: 101
kind: pull-request
type: pull-request
type_locked: false
title: "feat(scripts): require examples subdirs to ship workflow-state.md (T-V03-003 slice 2)"
aliases:
  - "feat(scripts): require examples subdirs to ship workflow-state.md (T-V03-003 slice 2)"
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/101
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-05-01T09:26:55Z
updated_at: 2026-05-01T09:31:22Z
closed_at: 2026-05-01T09:31:19Z
comments_count: 0
events_count: 3
locked: false
feature_slug: null
stage: null
roadmap_status: cancelled
draft: false
merged: true
merged_at: 2026-05-01T09:31:19Z
merge_commit_sha: 38a6f4644e60ef659e37a14bfdd2a7882bf66d70
base_ref: main
head_ref: feat/v03-examples-coverage
review_count: 0
review_comments_count: 0
commit_count: 1
changed_files: 5
additions: 81
deletions: 3
tags:
  - kind/pull-request
  - type/pull-request
  - status/cancelled
---

Source: https://github.com/Luis85/agentic-workflow/pull/101

## Summary

- Adds a deterministic check that every direct child folder of `examples/` contains a `workflow-state.md`. Subdirectories without one fail `check:specs` with a diagnostic naming the missing path.
- New pure helper `examplesCoverageDiagnostics` in `scripts/lib/spec-state.ts` emits one diagnostic per missing subdir; the script walker stays a thin wrapper.
- Second slice of T-V03-003 (skipped-stage docs shipped in [[95-feat-scripts-require-skips-section-to-document-skipped]]). Third slice — every `TEST-*` references a `REQ-*`/`NFR-*` — follows in a separate PR per branch-per-concern.

## Trace

- Refs: `specs/version-0-3-plan/tasks.md` (T-V03-003), `specs/version-0-3-plan/workflow-state.md` (CLAR-V03-002)

## Test plan

- [x] `npx tsx --test tests/scripts/spec-state.test.ts` (24 pass; 2 new examples-coverage tests)
- [x] `npm run verify` green locally
- [x] Manual sanity check: induced `examples/__sanity/` (no workflow-state.md), check fails with `examples/__sanity missing workflow-state.md`; removed.

🤖 Generated with [Claude Code](https://claude.com/claude-code)
