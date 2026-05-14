---
number: 314
kind: issue
type: issue
type_locked: false
title: "chore(scripts): test-migration follow-ups (assert→expect, coverage, stability loop)"
aliases:
  - "chore(scripts): test-migration follow-ups (assert→expect, coverage, stability loop)"
state: closed
state_reason: completed
url: https://github.com/Luis85/agentic-workflow/issues/314
author: Luis85
labels:
  - enhancement
  - area:scripts
  - P3
milestone: null
assignees: []
created_at: 2026-05-06T15:56:14Z
updated_at: 2026-05-07T21:03:43Z
closed_at: 2026-05-07T21:03:43Z
comments_count: 0
events_count: 6
locked: false
feature_slug: null
stage: null
roadmap_status: cancelled
draft: null
merged: null
merged_at: null
merge_commit_sha: null
base_ref: null
head_ref: null
review_count: null
review_comments_count: null
commit_count: null
changed_files: null
additions: null
deletions: null
tags:
  - enhancement
  - area:scripts
  - P3
  - kind/issue
  - type/issue
  - status/cancelled
---

Source: https://github.com/Luis85/agentic-workflow/issues/314

## Context

Follow-ups from [[295-adopt-vitest-to-strengthen-quality-and-automation]] / [[313-feat-scripts-adopt-vitest-for-script-tests-closes-295]] (Adopt Vitest). The framework migration shipped with mechanical scope only — these items were explicitly deferred from that PR's scope (idea.md NG1 / NG3, CLAR-VITEST-002 resolution, reviewer R-VITEST-001) so the migration itself stayed atomic and reversible.

## Scope

### 1. Migrate `node:assert/strict` → Vitest `expect`

- **Origin:** CLAR-VITEST-002 — resolved by *keeping* `assert` during the migration to minimize per-file diff and risk.
- **Why follow up:** `expect` is Vitest's canonical assertion API; richer matchers, better failure output, idiomatic for contributors and template adopters.
- **Files:** all 29 `tests/scripts/*.test.ts`.
- **Acceptance:**
  - No `from \"node:assert/strict\"` imports remain in `tests/scripts/`.
  - `npm run test:scripts` still reports ≥ 29 files / ≥ 317 passing.
  - No coverage regression.

### 2. Add Vitest coverage reporting

- **Origin:** idea.md NG1 — coverage explicitly deferred from [[295-adopt-vitest-to-strengthen-quality-and-automation]].
- **Scope:** add `@vitest/coverage-v8` (or equivalent), wire `npm run test:scripts:coverage`, decide whether coverage is a verify-gate stage or an opt-in (recommend opt-in initially; promote later if useful).
- **Acceptance:**
  - Coverage command produces a text + lcov report.
  - Documented in `scripts/README.md` and `docs/verify-gate.md` if promoted to a gate.
  - `tools/automation-registry.yml` updated.
  - No quality gate weakened.

### 3. Close R-VITEST-001 — complete the NFR-VITEST-002 stability loop

- **Origin:** reviewer finding on [[313-feat-scripts-adopt-vitest-for-script-tests-closes-295]]. Stability target: 10 consecutive `npm run test:scripts` runs with 0 flakes; only 5 were captured before review.
- **Action:** run 5 more, append evidence to `specs/adopt-vitest/test-report.md` (or attach in this issue as evidence) before stage 10 release notes.

### 4. (Optional) Document watch-mode contributor flow

- `vitest --watch` works out of the box via the wrapper. If the team wants it surfaced to contributors, add a one-liner to `scripts/README.md` and `docs/verify-gate.md`. Skip if no demand.

## Out of scope

- Browser/DOM testing.
- Replacing non-JS validators.
- Re-opening the wrapper-vs-direct decision (D1 stays).

## Risks / watchpoints

- `expect` migration may surface assertion-semantic drift (e.g., `assert.deepStrictEqual` vs `toEqual` Symbol/prototype handling). Sample 2-3 risk files first (`tests/scripts/runner.test.ts` is the highest-risk file from the original migration).
- Coverage instrumentation may slow `npm run verify`; benchmark before promoting to a gate.

## References

- Issue [[295-adopt-vitest-to-strengthen-quality-and-automation]] — Adopt Vitest (parent).
- PR [[313-feat-scripts-adopt-vitest-for-script-tests-closes-295]] — Vitest adoption (merged).
- `specs/adopt-vitest/` — full spec lifecycle for the parent migration.
- `specs/adopt-vitest/review.md` — R-VITEST-001 finding.
