---
number: 166
kind: pull-request
type: pull-request
type_locked: false
title: "feat(v04): close T-V04-006 focused tests for CI readiness + metrics"
aliases:
  - "feat(v04): close T-V04-006 focused tests for CI readiness + metrics"
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/166
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-05-01T19:29:34Z
updated_at: 2026-05-01T19:40:34Z
closed_at: 2026-05-01T19:40:33Z
comments_count: 0
events_count: 5
locked: false
feature_slug: null
stage: null
roadmap_status: cancelled
draft: false
merged: true
merged_at: 2026-05-01T19:40:32Z
merge_commit_sha: a924f803a146502047a49e9ddf6b5b3e4b7a0752
base_ref: main
head_ref: feat/v04-t006-tests
review_count: 0
review_comments_count: 0
commit_count: 1
changed_files: 4
additions: 148
deletions: 0
tags:
  - kind/pull-request
  - type/pull-request
  - status/cancelled
---

Source: https://github.com/Luis85/agentic-workflow/pull/166

## Summary

Adds focused tests covering the 5 workflow states named in T-V04-006 (active / blocked / done / skipped / open-clarification) for `scripts/lib/quality-metrics.ts`, plus 2 doctor-readiness gap-fill tests for `scripts/lib/doctor.ts`.

Test count: **158 → 165**.

## Tests by state

| State | Test | Fixture |
|---|---|---|
| active | (existing test refined to assert `status === "active"`) | `version-0-4-plan` |
| done | `collectQualityMetrics treats done workflows as fully expected` | `improve-specorator-tooling` |
| skipped | `collectQualityMetrics counts skipped canonical artifacts as expected-complete` | `project-consistency-hardening` (skips `idea.md`) |
| open-clarification | `collectQualityMetrics surfaces open clarifications in workflow counts and signals` | `project-consistency-hardening` (2 unresolved CLAR-CONS-*) |
| blocked | `expectedArtifactsForStage and traceabilityExpectation handle the blocked status` | pure helper (no real blocked spec exists in repo) |
| done (helper) | `expectedArtifactsForStage with status done returns every canonical artifact regardless of currentStage` | pure helper |

## Doctor coverage gaps filled

- `dependencyReadinessCheck` happy path (node_modules + lockfile both present) — existing tests covered failure paths only.
- `branchReadinessCheck` topic-branch-ahead warn path (line 147 in `doctor.ts`) — existing tests covered clean / behind / integration-ahead.

## Why no new test for the active state?

The existing `collectQualityMetrics scores active workflows by current stage` test already exercises the active code path; this PR refines it with an explicit `status === "active"` assertion rather than duplicating.

## Why no real-blocked-spec fixture?

No spec in the repo currently has `status: blocked`. The pure-helper test asserts the contract a blocked workflow would produce. A temp-fs fixture for `collectQualityMetrics` would duplicate the helper's behaviour without exercising new code paths.

## Trace

- Closes T-V04-006.
- Resolves SPEC-V04-002 (CI readiness contract — test side) and SPEC-V04-003 (metrics — test side).
- Satisfies REQ-V04-001, REQ-V04-003, REQ-V04-004, REQ-V04-008, REQ-V04-009, NFR-V04-001, NFR-V04-002, NFR-V04-005.
- Unblocks T-V04-011 (qa — release readiness).

## Test plan

- [x] `npm run typecheck:scripts` clean
- [x] `npm run test:scripts` — 165 pass, 0 fail (was 158)
- [x] `npm run verify` green locally (worktree)
- [ ] CI `verify` job green on this PR
- [ ] Codex review

🤖 Generated with [Claude Code](https://claude.com/claude-code)
