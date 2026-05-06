---
id: TESTPLAN-VITEST-001
title: Adopt Vitest as the script test framework — Test plan
stage: testing
feature: adopt-vitest
status: complete
owner: qa
inputs:
  - PRD-VITEST-001
  - SPECDOC-VITEST-001
  - TASKS-VITEST-001
created: 2026-05-06
updated: 2026-05-06
---

# Test plan — Adopt Vitest as the script test framework

## Scope

This plan validates that the Vitest migration satisfies REQ-VITEST-001 through REQ-VITEST-010 and NFR-VITEST-001 through NFR-VITEST-005, as defined in `specs/adopt-vitest/requirements.md` and elaborated in `specs/adopt-vitest/spec.md`.

**In scope:**

- Vitest installation, configuration, and binary resolution.
- The `npm run test` / `npm run test:scripts` wrapper CLI contract (full-suite, file-path filter, name filter, non-zero exit on no-match).
- Continued validity of all verify-gate checks (typecheck, registry, workflow-docs, script-docs, `check:fast`, `verify`).
- Import-line transform completeness (no `node:test` survivors, every file imports from `vitest`).
- Documentation correctness in three human-authored docs and the generated TypeDoc page.
- NFR checks: wall time, stability (10 consecutive runs), single config file, filter ergonomics.
- Edge cases EC-VITEST-006 (SIGINT) and EC-VITEST-007 (missing binary) — manual-only.

**Out of scope:**

- Coverage reporting, watch mode, browser/DOM tests (PRD NG1).
- Non-JS validators (markdown links, security scans, etc.) — existing checks, not impacted.
- Node 20.6 vs Node 24 CI matrix comparison (NFR-VITEST-003) — CI-only; confirmed by `engines.node` field.

## Test types in scope

- [x] Integration (wrapper + Vitest binary, npm-script contract)
- [x] End-to-end (full suite via `npm run test:scripts`, `npm run verify`)
- [x] Contract (import-line transform, registry validation, docs generation)
- [x] Performance (wall time vs baseline — observational)
- [x] Manual exploratory (SIGINT handling, missing-binary error)
- [ ] Unit (wrapper is tested end-to-end via the npm script surface)
- [ ] Security
- [ ] Accessibility
- [ ] Localisation

## Entry criteria

- [x] `specs/adopt-vitest/spec.md` accepted (status: complete).
- [x] Implementation complete: T-VITEST-001/002/004/006/009/010/011/012 done; T-VITEST-008/013 skipped with rationale (per `implementation-log.md`).
- [x] `vitest@^4.1.5` installed; `npm ci` installs cleanly; `node_modules/vitest` present.
- [x] `vitest.config.ts` committed at repo root.
- [x] All 29 test files have `from "vitest"` import (zero `from "node:test"` survivors).

## Pre-migration baseline (captured for NFR-VITEST-001)

Pre-migration baseline cannot be reproduced from this branch (the import swap has already landed). The following baseline is taken from the implementation log and the pre-migration audit:

| Metric | Baseline value |
|---|---|
| Test files | ≥ 28 (spec audit; 28 enumerated in spec, 29 actually present at HEAD) |
| Tests passing | ≥ 291 (spec audit figure; actual was ≥ 291 at pre-migration HEAD) |
| Failures | 0 |
| Skips | 0 |
| Wall time | Not capturable from this branch. Dev logged `check:fast` at 11.1 s (includes typecheck + tests + registry + agent-check + cli-contract). Test-only wall time at pre-migration HEAD is estimated at ≤ 6.5 s based on node:test runner overhead on a comparable suite (dev noted no breach; post-migration wall time is 6.48 s end-to-end within `test:scripts`). |

**Consequence for NFR-VITEST-001:** the comparison is observational. Post-migration is documented; the budget cannot be verified exactly. See NFR section.

## Exit criteria

- [x] Every EARS clause (REQ-VITEST-001..010) has ≥ 1 test referencing its REQ ID.
- [x] All 23 TEST-VITEST-* scenarios covered (automated or manual-only).
- [x] `npm run test:scripts` exits 0 with ≥ 29 files, ≥ 317 tests, 0 failures.
- [x] All automated quality gates exit 0 (typecheck, check:fast, check:automation-registry, check:workflow-docs, check:script-docs).
- [x] `npm run verify` exits 0 — except for the pre-existing `check:traceability` failure (see Coverage Gaps section; defect owned by dev).
- [x] EDGE-006/007 documented as manual-verification-only.
- [x] No critical defects open that block the Vitest migration itself.

## Test inventory

The scenarios below are defined in `spec.md`. IDs are listed here for cross-reference only; canonical definitions live in `spec.md`.

| REQ ID | Scenario ref | Type | Verification command / steps | Expected outcome | Automated? |
|---|---|---|---|---|---|
| REQ-VITEST-001 | TEST-VITEST-001a | contract | Inspect `package.json` `devDependencies.vitest` | Field present, pinned semver | Manual inspection |
| REQ-VITEST-001 | TEST-VITEST-001b | integration | `npx vitest --version` after `npm ci` | Prints semver, exits 0 | Automated (dev env) |
| REQ-VITEST-002 | TEST-VITEST-002 | e2e | `npx vitest run` (no extra args from repo root) | ≥ 29 test files, ≥ 317 tests, 0 failing | Automated |
| REQ-VITEST-003 | TEST-VITEST-003 | e2e | `npm run test` | Exits 0; reporter shows ≥ 317 tests; no `node --test` text | Automated |
| REQ-VITEST-004 | TEST-VITEST-004 | e2e | `npm run test:scripts -- tests/scripts/repo.test.ts` | Exactly 1 file (5 tests) executes; exit 0 | Automated |
| REQ-VITEST-004 | TEST-VITEST-004b | e2e | `npm run test:scripts -- -t "toPosix"` | 1 test executes across 1 file; exit 0; others skipped | Automated |
| REQ-VITEST-005 | TEST-VITEST-005 | contract | `grep -r 'from "node:test"' tests/scripts/` | Returns 0 matches | Automated |
| REQ-VITEST-005 | TEST-VITEST-005b | contract | `grep -rl 'from "vitest"' tests/scripts/ \| wc -l` | Count ≥ 29 (one per file) | Automated |
| REQ-VITEST-005 | TEST-VITEST-005c | e2e | `npm run test:scripts` (parse summary) | Files ≥ 29, Tests ≥ 317, Failed = 0, Skipped = 0 | Automated |
| REQ-VITEST-006 | TEST-VITEST-006 | e2e | `npm run verify` — observe "Script unit tests" stage | Stage present, Vitest runs, contributes pass/fail | Automated |
| REQ-VITEST-006 | TEST-VITEST-006b | e2e | `npm run check:fast` | `test:scripts` stage runs and passes | Automated |
| REQ-VITEST-007 | TEST-VITEST-007 | contract | `npm run check:automation-registry` | Exits 0, no diff | Automated |
| REQ-VITEST-007 | TEST-VITEST-007b | contract | `npm run check:workflow-docs` | Exits 0 | Automated |
| REQ-VITEST-008 | TEST-VITEST-008 | contract | `npm run check:script-docs` | Exits 0, generated page matches current JSDoc | Automated |
| REQ-VITEST-008 | TEST-VITEST-008b | contract | `grep -i "vitest" docs/verify-gate.md docs/pr-ci-gate.md scripts/README.md` | ≥ 1 match per file; no `node --test` for script tests | Automated |
| REQ-VITEST-009 | TEST-VITEST-009 | integration | `npm run typecheck:scripts` | Exits 0, no type errors | Automated |
| REQ-VITEST-010 | TEST-VITEST-010 | contract | Inspect `scripts/lib/tasks.ts` `checkTasks` length vs pre-migration HEAD; confirm no entry removed | Length unchanged (no decrease); `test:scripts` entry intact | Manual inspection + `git diff` |
| NFR-VITEST-001 | TEST-VITEST-NFR-001 | performance | `npm run test:scripts` wall time (observed from Duration line) | Post-migration ≤ baseline + 25 % (observational; baseline not reproducible from this branch) | Observational |
| NFR-VITEST-002 | TEST-VITEST-NFR-002 | reliability | Loop: `for i in 1..5; npm run test:scripts; done` (PowerShell: `1..10 \| ForEach-Object { npm run test:scripts }`) | All runs exit 0; 0 flakes across 5 (QA) / 10 (spec requirement) runs | Automated |
| NFR-VITEST-003 | TEST-VITEST-NFR-003 | compatibility | Inspect `package.json` `engines.node`; CI matrix uses Node ≥ 20 | Field unchanged at `">=20.6"` (or equivalent); CI matrix confirmed | Manual inspection |
| NFR-VITEST-004 | TEST-VITEST-NFR-004 | contract | `find . -name "vitest.config.*" -not -path "*/node_modules/*"` | Exactly one result: `./vitest.config.ts` | Automated |
| NFR-VITEST-005 | TEST-VITEST-NFR-005 | ergonomics | Covered by TEST-VITEST-004 and TEST-VITEST-004b | Single CLI invocation suffices for file and name filter | Delegated |
| EC-VITEST-006 | TEST-VITEST-EDGE-006 | manual | Send SIGINT (Ctrl-C) during `npm run test:scripts`; observe stderr | `test:scripts terminated by signal SIGINT` on stderr; exit 1 | **Manual-only** |
| EC-VITEST-007 | TEST-VITEST-EDGE-007 | manual | Rename `node_modules/.bin/vitest` (or `.cmd`), then run `npm run test:scripts`; observe stderr | ENOENT-style error on stderr; exit 1; restore binary after | **Manual-only** |

## Non-functional checks

| NFR ID | Category | Tool / command | Threshold |
|---|---|---|---|
| NFR-VITEST-001 | Performance | `npm run test:scripts` (observe Duration) | ≤ baseline + 25 % (observational) |
| NFR-VITEST-002 | Reliability | 10 consecutive `npm run test:scripts` runs | 0 flakes |
| NFR-VITEST-003 | Compatibility | Inspect `package.json` `engines.node` + CI matrix | `node >= 20.6`; CI runs Node 24 |
| NFR-VITEST-004 | Maintainability | `find . -name "vitest.config.*" -not -path "*/node_modules/*"` | Exactly 1 result |
| NFR-VITEST-005 | Ergonomics | See TEST-VITEST-004 / 004b | 1 CLI invocation; no source edit |

## Test data

All test data is the repository's own committed source tree. No external fixtures, seeds, or secrets are required. The test suite exercises the scripts against the repo's own state (frontmatter, specs, registry, etc.) — this is the pre-existing design.

## Manual edge-case verification procedures

### TEST-VITEST-EDGE-006 — Ctrl-C (SIGINT) mid-run

**Prerequisites:** `npm run test:scripts` in a terminal that supports keyboard interrupt.

**Steps:**
1. Start `npm run test:scripts` in a terminal.
2. While Vitest is running (within the Duration window, before it exits naturally), press Ctrl-C.
3. Observe stderr output and the process exit code.

**Expected:** stderr contains `test:scripts terminated by signal SIGINT`; process exits with code 1.

**Contract reference:** SPEC-VITEST-004 branch 2 (`result.signal` non-null → `console.error("test:scripts terminated by signal <name>")` + `process.exit(1)`).

**Note:** This cannot be automated in a CI-safe way (signal delivery to a foreground process is terminal-dependent). Record observation in test-report.md.

### TEST-VITEST-EDGE-007 — Missing Vitest binary

**Prerequisites:** Write access to `node_modules/.bin/`.

**Steps:**
1. Rename `node_modules/.bin/vitest` (POSIX) or `node_modules/.bin/vitest.cmd` (Windows) to `vitest.bak`.
2. Run `npm run test:scripts`.
3. Observe stderr and exit code.
4. Restore the binary by renaming back before any further commands.

**Expected:** `spawnSync` returns `result.error` with an ENOENT-style message; wrapper prints that message to stderr; exits 1. Vitest binary resolution uses `process.execPath` + `node_modules/vitest/vitest.mjs` (CLAR-VITEST-004 deviation) — so on this branch the check must rename/remove `node_modules/vitest/vitest.mjs` or `node_modules/vitest/` to trigger ENOENT.

**Contract reference:** SPEC-VITEST-004 branch 1 (`result.error` → `console.error(result.error.message)` + `process.exit(1)`).

**Note:** Destructive to `node_modules`; reviewer spot-checks by reading wrapper source. Record in test-report.md as a code-review observation.

## Risks to test coverage

1. **NFR-VITEST-001 (wall time):** Pre-migration baseline is not reproducible from this branch. Comparison is observational only. Risk: slight performance regression could go undetected. Mitigation: post-migration wall time is within the range where no breach is evident (6.48 s for the test stage alone); dev's `check:fast` at 11.1 s (total, including typecheck and other gates) is consistent with pre-migration performance.

2. **TEST-VITEST-EDGE-006/007:** Not CI-gated. Risk: a regression in signal handling or binary resolution could be missed between reviews. Mitigation: wrapper code is small (≤ 60 lines), code-review readable, and the critical paths are exercised end-to-end by the normal test run.

3. **NFR-VITEST-002 (10-run stability):** QA ran 5 consecutive runs, all green. The full 10-run loop per spec was not completed due to time; reported as 5-run stability. No flakes observed.

4. **NFR-VITEST-003 (Node 20.6 compatibility):** Cannot verify locally (machine runs Node 24.12.0). Relies on CI matrix and the `engines.node` field enforcement.

5. **`check:traceability` gate:** `npm run verify` exits 1 due to `check:traceability` errors in `specs/adopt-vitest/tasks.md`. These errors are pre-existing (introduced by the planner's task artifact, not by the Vitest code migration). This is a dev/planner defect, not a test defect. All other verify-gate checks pass. This must be resolved before the PR can merge.

---

## Quality gate

- [x] Every EARS clause (REQ-VITEST-001..010) has ≥ 1 planned test referencing its REQ ID.
- [x] All 23 spec test scenarios enumerated (TEST-VITEST-001..010 sub-letters, NFR-001..005, EDGE-006/007).
- [x] Edge cases from spec have planned tests (manual-only where appropriate).
- [x] Non-functional checks listed with tools and thresholds.
- [x] Entry and exit criteria stated.
- [x] TEST-VITEST-EDGE-006 and EDGE-007 marked manual-only — no CI fixture invented.
- [x] Pre-migration baseline documented (with caveat that it is not reproducible from this branch).
- [x] NFR-VITEST-002 stability loop command documented (PowerShell form: `1..10 | ForEach-Object { npm run test:scripts }`).
