---
number: 107
kind: pull-request
type: pull-request
type_locked: false
title: "feat(scripts): require every TEST-* to reference a REQ or NFR (T-V03-003 slice 3)"
aliases:
  - "feat(scripts): require every TEST-* to reference a REQ or NFR (T-V03-003 slice 3)"
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/107
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-05-01T09:39:13Z
updated_at: 2026-05-01T09:50:18Z
closed_at: 2026-05-01T09:50:16Z
comments_count: 0
events_count: 4
locked: false
feature_slug: null
stage: null
roadmap_status: cancelled
draft: false
merged: true
merged_at: 2026-05-01T09:50:16Z
merge_commit_sha: fc386689988c505e50168684df3717412431e303
base_ref: main
head_ref: feat/v03-test-trace-coverage
review_count: 2
review_comments_count: 2
commit_count: 2
changed_files: 3
additions: 251
deletions: 14
tags:
  - kind/pull-request
  - type/pull-request
  - status/cancelled
---

Source: https://github.com/Luis85/agentic-workflow/pull/107

## Summary

- Adds the third v0.3 hard-fail check from CLAR-V03-002: every `TEST-*` defined in the registry — heading section or table row — must reference at least one `REQ-*`/`NFR-*` in its definition source.
- New `validateTestCoverage` helper in `scripts/lib/traceability.ts`. Heading sections contribute their body; table rows in spec.md / test-plan.md / test-report.md contribute the row line. A TEST is covered when either source contains a REQ/NFR ID.
- Fixes 14 pre-existing trace gaps in `examples/cli-todo/spec.md` where TEST rows referenced only SPEC/EC/ADR anchors. Each row now names the REQ/NFR it exercises so the worked example matches the discipline the new check enforces.
- Third and final hard-fail slice of T-V03-003 (slice 1 = [[95-feat-scripts-require-skips-section-to-document-skipped]] Skips section, slice 2 = [[101-feat-scripts-require-examples-subdirs-to-ship-workflow]] examples coverage).

## Trace

- Refs: `specs/version-0-3-plan/tasks.md` (T-V03-003), `specs/version-0-3-plan/workflow-state.md` (CLAR-V03-002)

## Test plan

- [x] `npx tsx --test tests/scripts/traceability.test.ts` (22 pass; 4 new TEST-coverage tests)
- [x] `npm run verify` green locally (initially flagged the 14 cli-todo gaps; now resolved)
- [x] Manual: temporarily removed REQ-CLI-001 from TEST-CLI-001's row → traceability check fails with `examples/cli-todo/spec.md TEST-CLI-001 has no covering REQ or NFR reference`; restored.

🤖 Generated with [Claude Code](https://claude.com/claude-code)
