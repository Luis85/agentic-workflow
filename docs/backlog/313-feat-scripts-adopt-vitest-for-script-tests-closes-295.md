---
number: 313
kind: pull-request
type: pull-request
type_locked: false
title: "feat(scripts): adopt Vitest for script tests (closes #295)"
aliases:
  - "feat(scripts): adopt Vitest for script tests (closes #295)"
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/313
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-05-06T15:38:12Z
updated_at: 2026-05-10T13:38:34Z
closed_at: 2026-05-06T15:54:53Z
comments_count: 0
events_count: 2
locked: false
feature_slug: null
stage: null
roadmap_status: cancelled
draft: false
merged: true
merged_at: 2026-05-06T15:54:52Z
merge_commit_sha: 48f6e5f5058d7b9569443e4c455b121698ecb6ec
base_ref: develop
head_ref: feat/issue-295-adopt-vitest
review_count: 0
review_comments_count: 0
commit_count: 12
changed_files: 50
additions: 4504
deletions: 207
tags:
  - kind/pull-request
  - type/pull-request
  - status/cancelled
---

Source: https://github.com/Luis85/agentic-workflow/pull/313

## Summary

Migrates script tests from `node --test` (custom `tsx scripts/test-scripts.ts` runner) to **Vitest**. Closes [[295-adopt-vitest-to-strengthen-quality-and-automation]].

- `vitest@^4.1.5` added as dev-dep; `vitest.config.ts` at repo root (Node env, explicit imports, no globals).
- `scripts/test-scripts.ts` refactored to a thin Vitest forwarder — preserves `npm run test` / `npm run test:scripts` contract, automation-registry path, and generated TypeDoc page.
- Atomic per-file import swap across all 29 `tests/scripts/*.test.ts` files: `import test from "node:test"` → `import { test } from "vitest"`. `node:assert/strict` kept as-is.
- Docs updated: `docs/verify-gate.md`, `docs/pr-ci-gate.md`, `scripts/README.md`, `docs/scripts/README.md`, generated `docs/scripts/test-scripts/README.md`.

## Spec workflow

Full spec lifecycle artifacts under `specs/adopt-vitest/`: idea → requirements → design → spec → tasks → implementation-log → test-plan → test-report → review → traceability. Research stage skipped (issue body served as research artifact). Approved by reviewer at S=LOW (4 nits, zero S0/S1).

## Pre/post baseline

| | Pre-migration | Post-migration |
|---|---|---|
| Test files | 28 | **29** *(one new file added since spec audit)* |
| Passing tests | 291 | **317** |
| Failures | 0 | 0 |
| Skips | 0 | 0 |
| Wall time | n/a (baseline unrecoverable on branch — see R-VITEST-003) | ~6.6s |

## New contributor commands

```bash
# Full suite
npm run test:scripts

# Single file
npm run test:scripts -- tests/scripts/repo.test.ts

# Name filter
npm run test:scripts -- -t "toPosix"
```

## Test plan

- [x] `npm run typecheck:scripts` — exit 0
- [x] `npm run test:scripts` — 29 files / 317 tests / 0 failed
- [x] `npm run check:fast` — exit 0
- [x] `npm run check:automation-registry` — exit 0
- [x] `npm run check:workflow-docs` — exit 0
- [x] `npm run check:script-docs` — exit 0
- [x] `npm run check:specs` — exit 0
- [x] `npm run check:traceability` — exit 0
- [x] `npm run verify` — exit 0 (19.4s)
- [x] Wrapper smoke: full suite, single-file filter, name filter, missing-file (non-zero exit)

## Notes

- One in-flight clarification resolved by dev: **CLAR-VITEST-004** — Windows wrapper invokes `node node_modules/vitest/vitest.mjs` rather than `node_modules/.bin/vitest.cmd` directly (CVE-2024-27980 mitigation in Node ≥20). Runtime semantics identical; logged in `implementation-log.md`.
- Reviewer findings R-VITEST-002 / R-VITEST-004 carry forward as separate Specorator-improvement issues (out of scope here).
- Stage 10 (release notes) deferred until merge; Stage 11 (retro) follows.

🤖 Generated with [Claude Code](https://claude.com/claude-code)
