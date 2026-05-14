---
number: 149
kind: pull-request
type: pull-request
type_locked: false
title: "feat(v04): close T-V04-004 CI readiness for verify.yml contract"
aliases:
  - "feat(v04): close T-V04-004 CI readiness for verify.yml contract"
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/149
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-05-01T16:10:08Z
updated_at: 2026-05-01T17:16:50Z
closed_at: 2026-05-01T17:16:48Z
comments_count: 0
events_count: 16
locked: false
feature_slug: null
stage: null
roadmap_status: cancelled
draft: false
merged: true
merged_at: 2026-05-01T17:16:48Z
merge_commit_sha: 948a95be5b96bd2d110ad00ac1a8689109506c59
base_ref: main
head_ref: feat/v04-impl-doctor-verify-yml
review_count: 3
review_comments_count: 4
commit_count: 4
changed_files: 4
additions: 423
deletions: 18
tags:
  - kind/pull-request
  - type/pull-request
  - status/cancelled
---

Source: https://github.com/Luis85/agentic-workflow/pull/149

## Summary

- Extend `scripts/lib/doctor.ts` `workflowReadinessChecks` so the `verify.yml` contract enforces the markers in `docs/pr-ci-gate.md` §Workflow file contract: `pull_request:` trigger, `- main` push branch, and SHA-pinned `actions/checkout` + `actions/setup-node` (40-hex regex).
- Add a `requiredPatterns` field to `WorkflowContract` so regex enforcement composes with the existing substring `requiredMarkers` — pages.yml's contract is unchanged.
- Add four focused tests under `tests/scripts/doctor.test.ts` covering each new fail mode. Total tests 150 → 154.

## Why

T-V04-002 published the §Workflow file contract; T-V04-003 confirmed the existing `verify.yml` satisfies it. T-V04-004 codifies the contract markers in `npm run doctor` so future drift (e.g. a contributor downgrades `actions/checkout@<sha>` back to `@v6`, or removes the `push: main` trigger) surfaces locally before CI.

## What's deliberately not checked

Per §Workflow file contract scope, the doctor check does not enforce Node version, concurrency-group shape, or the `permissions: contents: read` block. Those cadences differ (action bumps, zizmor security scan) and aren't the right responsibility for a structural readiness check.

## Trace

- Closes T-V04-004.
- Resolves SPEC-V04-002 (CI readiness contract).
- Satisfies REQ-V04-001 (PR CI gates), REQ-V04-002 (preserve local-first), NFR-V04-002 (deterministic + low-noise readiness signal).

## Test plan

- [x] `npm run typecheck:scripts` clean
- [x] `npm run test:scripts` — 154 pass, 0 fail (was 150)
- [x] `npm run doctor` passes against the real `.github/workflows/verify.yml`
- [x] `npm run verify` green locally (worktree)
- [ ] CI `verify` job green on this PR
- [ ] Codex review

🤖 Generated with [Claude Code](https://claude.com/claude-code)
