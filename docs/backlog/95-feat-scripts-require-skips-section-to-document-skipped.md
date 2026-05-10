---
number: 95
kind: pull-request
type: pull-request
type_locked: false
title: "feat(scripts): require Skips section to document skipped artifacts (T-V03-003)"
aliases:
  - "feat(scripts): require Skips section to document skipped artifacts (T-V03-003)"
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/95
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-05-01T09:03:17Z
updated_at: 2026-05-01T09:22:00Z
closed_at: 2026-05-01T09:21:58Z
comments_count: 0
events_count: 3
locked: false
feature_slug: null
stage: null
roadmap_status: cancelled
draft: false
merged: true
merged_at: 2026-05-01T09:21:58Z
merge_commit_sha: 1b260be68d9bb40a5ae837fc92974388cdedbb6b
base_ref: main
head_ref: feat/v03-skipped-stage-check
review_count: 0
review_comments_count: 0
commit_count: 1
changed_files: 3
additions: 70
deletions: 1
tags:
  - kind/pull-request
  - type/pull-request
  - status/cancelled
---

Source: https://github.com/Luis85/agentic-workflow/pull/95

## Summary

- New deterministic check: when workflow-state frontmatter marks an artifact as `skipped`, the `## Skips` section body must mention the artifact filename. Catches silently-dropped stages.
- Resolves CLAR-V03-002 with the fail-vs-advisory split for v0.3 hardening.

## Why

First slice of **T-V03-003 — Harden artifact state validation**. Lands the smallest deterministic check now that the regression-test safety net ([[93-test-scripts-add-spec-state-validator-regression-tests-t]], [[94-test-scripts-add-traceability-validator-regression-tests-t]]) is in place. The skip-doc rule has near-zero false-positive risk in this repo (no existing skipped artifacts) so it ships as hard-fail.

## CLAR-V03-002 resolution

Default = hard-fail; advisory only when format variability creates real false-positive risk. Concrete split for the new T-V03-003 / T-V03-004 checks:

- **Hard-fail (v0.3 verify gate):**
  - skipped artifact must appear under `## Skips` section *(this PR)*
  - examples folders must have a `workflow-state.md` *(follow-up PR)*
  - every `TEST-*` references back to a `REQ-*` or `NFR-*` *(follow-up PR)*
- **Advisory (deferred to v0.4):**
  - every `REQ-*` / `NFR-*` has at least one covering `TEST-*` — test-plan formats are not yet locked, so a deterministic coverage check would block legitimate PRs. T-V03-009 will record this as a v0.4 promotion candidate.

All previously-shipped checks remain hard-fail and are now covered by the [[93-test-scripts-add-spec-state-validator-regression-tests-t]]/[[94-test-scripts-add-traceability-validator-regression-tests-t]] regression tests.

## Linked artifacts

- Plan: [`specs/version-0-3-plan/tasks.md`](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-3-plan/tasks.md) — T-V03-003 (first slice)
- State: [`specs/version-0-3-plan/workflow-state.md`](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-3-plan/workflow-state.md) — CLAR-V03-002 (resolved)
- Safety net: PR [[93-test-scripts-add-spec-state-validator-regression-tests-t]] (spec-state regression tests), PR [[94-test-scripts-add-traceability-validator-regression-tests-t]] (traceability regression tests)

## Test plan

- [x] TDD: red bar (skip-doc test fails) → implement → green bar (100 tests pass, 2 new)
- [x] `npm run verify` → all 13 gates green; existing repo content has zero `skipped` artifacts so the new rule never fires today
- [x] Behaviour preservation: every other diagnostic unchanged

## Follow-ups

- T-V03-003 slice 2 — examples folders must have `workflow-state.md`
- T-V03-004 — every `TEST-*` references back to a `REQ-*` or `NFR-*`
- T-V03-009 — record advisory `REQ → TEST` coverage check as v0.4 promotion candidate

🤖 Generated with [Claude Code](https://claude.com/claude-code)
