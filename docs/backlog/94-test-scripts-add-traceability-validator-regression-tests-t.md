---
number: 94
kind: pull-request
type: pull-request
type_locked: false
title: "test(scripts): add traceability validator regression tests (T-V03-005b)"
aliases:
  - "test(scripts): add traceability validator regression tests (T-V03-005b)"
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/94
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-04-30T20:33:35Z
updated_at: 2026-05-01T08:56:47Z
closed_at: 2026-05-01T08:56:44Z
comments_count: 0
events_count: 6
locked: false
feature_slug: null
stage: null
roadmap_status: cancelled
draft: false
merged: true
merged_at: 2026-05-01T08:56:44Z
merge_commit_sha: 7b595ebe7854cc857958b8013bc2356fee083109
base_ref: main
head_ref: feat/v03-traceability-tests
review_count: 1
review_comments_count: 1
commit_count: 2
changed_files: 13
additions: 836
deletions: 300
tags:
  - kind/pull-request
  - type/pull-request
  - status/cancelled
---

Source: https://github.com/Luis85/agentic-workflow/pull/94

## Summary

- Extract pure validation logic from `scripts/check-traceability.ts` into a new `scripts/lib/traceability.ts` so it can be unit-tested without spawning the script. The script becomes a thin wrapper that walks `specs/` + `examples/` and feeds `ArtifactRecord` lists into the lib.
- Add `tests/scripts/traceability.test.ts` with 17 characterization tests covering every failure mode of the traceability validator.
- Behaviour-preserving: same diagnostic strings, same exit code paths, verify gate stays green.

## Why

Second slice of v0.3 issue **T-V03-005 — Validator regression tests**. Together with [[93-test-scripts-add-spec-state-validator-regression-tests-t]] (T-V03-005a, spec-state) this completes the safety net before the actual hardening passes (T-V03-003, T-V03-004) can be done under TDD instead of by hope. Mirrors the `scripts/lib/obsidian-assets.ts` + `scripts/lib/spec-state.ts` pattern.

## Coverage

The new tests assert one diagnostic per scenario:
- clean fixture (state + requirements.md with PRD frontmatter + REQ heading + Satisfies) passes
- workflow-state without frontmatter / without `area`
- artifact frontmatter `feature` mismatch / `id` area mismatch
- heading defining wrong-area ID
- body referencing wrong-area ID
- duplicate definition across files
- REQ/NFR/SPEC/T section without `Satisfies` field
- non-`Links` field with no traceability IDs
- unknown reference
- SPEC `Satisfies` non-REQ/NFR
- T `Satisfies` non-REQ/NFR/SPEC
- T `Depends on` non-T
- TEST `Requirement` non-REQ/NFR
- `splitItemSections` and `idsIn` unit tests

## Linked artifacts

- Plan: [`specs/version-0-3-plan/tasks.md`](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-3-plan/tasks.md) — T-V03-005b
- Sibling PR: [[93-test-scripts-add-spec-state-validator-regression-tests-t]] — T-V03-005a (spec-state)
- Existing pattern: [`scripts/lib/spec-state.ts`](https://github.com/Luis85/agentic-workflow/blob/main/scripts/lib/spec-state.ts), [`tests/scripts/spec-state.test.ts`](https://github.com/Luis85/agentic-workflow/blob/main/tests/scripts/spec-state.test.ts)

## Test plan

- [x] `npm run test:scripts` → 97 pass (80 from [[93-test-scripts-add-spec-state-validator-regression-tests-t]] + 17 new)
- [x] `npm run verify` → all 13 gates green
- [x] `scripts/check-traceability.ts` still emits identical diagnostics on existing repo content
- [x] No production behaviour change — wrapper script delegates to lib

## Follow-ups

- T-V03-003 — harden artifact-state validation (TDD on top of [[93-test-scripts-add-spec-state-validator-regression-tests-t]]'s safety net)
- T-V03-004 — harden traceability validation (TDD on top of this safety net)
- CLAR-V03-002 — decide which strengthened checks fail vs. emit advisory

🤖 Generated with [Claude Code](https://claude.com/claude-code)
