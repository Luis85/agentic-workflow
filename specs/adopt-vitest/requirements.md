---
id: PRD-VITEST-001
title: Adopt Vitest as the script test framework
stage: requirements
feature: adopt-vitest
status: draft
owner: pm
inputs:
  - IDEA-VITEST-001
source_issue: 295
created: 2026-05-06
updated: 2026-05-06
---

# PRD — Adopt Vitest as the script test framework

## Summary

Replace the custom `tsx scripts/test-scripts.ts` runner (which wraps Node's built-in `node --test`) with Vitest as the test framework for `tests/scripts/**/*.test.ts`. Preserve the public `npm run test` / `npm run test:scripts` script contract, the verify-gate stage, automation-registry accuracy, and the existing 28-file / 291-test coverage surface. Outcome: contributors get modern test ergonomics (single-file runs, name filters, expressive assertions, a real config surface) without weakening any quality gate.

## Goals

- G1 — Adopt Vitest as the JS/TS test framework with a minimal, explicit config.
- G2 — Preserve the `npm run test` and `npm run test:scripts` script contract end-to-end (CLI, registry, generated docs, verify-gate).
- G3 — Migrate the existing suite under Vitest with no coverage regression (28 test files, 291 tests, all green).
- G4 — Enable contributor ergonomics: run the whole suite, a single file, or a name-filtered subset without bypassing project conventions.
- G5 — Land migration as a single PR (one concern: framework adoption + related docs/automation updates).

## Non-goals

- NG1 — Coverage reporting, watch-mode automation, browser/DOM testing.
- NG2 — Replacing non-JS validators (markdown/link/security/release-readiness).
- NG3 — Test-content rewrites beyond mechanical migration.
- NG4 — Removing `tsx` (still used by other scripts).
- NG5 — Weakening `npm run verify` or any existing check.

## Personas / stakeholders

| Persona | Need | Why it matters |
|---|---|---|
| Specorator contributor | Run targeted tests fast during local iteration | Current runner forces full-suite runs; slows debugging |
| Template adopter | Inherit a vetted, idiomatic test framework | Custom runner is a maintenance liability for downstream forks |
| Dev/QA agents (`/spec:test`, `/spec:implement`) | Stable test command contract | Agents call `npm run test:scripts`; contract change cascades |
| CI (`.github/workflows/verify.yml`) | `npm run verify` continues to exercise the suite | Sole CI test surface for scripts |

## Jobs to be done

- When **iterating on a single script**, I want to **run only its test file (or a filtered name)**, so I can **shorten the local feedback loop**.
- When **adding a new test**, I want to **rely on a familiar framework's discovery and assertions**, so I can **avoid reinventing infrastructure**.
- When **running the verify gate**, I want **`npm run test:scripts` to behave identically (same coverage, same pass/fail signal)**, so **CI and local gates stay in lockstep**.

## Functional requirements (EARS)

### REQ-VITEST-001 — Vitest installed as dev dependency

- **Pattern:** Ubiquitous
- **Statement:** The repository shall declare `vitest` as a `devDependencies` entry in `package.json` and lock it in `package-lock.json`.
- **Acceptance:**
  - Given a clean checkout
  - When a contributor runs `npm ci`
  - Then `node_modules/vitest` exists and `npx vitest --version` succeeds
- **Priority:** must
- **Satisfies:** IDEA-VITEST-001

### REQ-VITEST-002 — Vitest configuration committed

- **Pattern:** Ubiquitous
- **Statement:** The repository shall ship a Vitest configuration that includes `tests/scripts/**/*.test.ts`, uses the Node environment, and prefers explicit imports over globals.
- **Acceptance:**
  - Given the repo at HEAD
  - When `npx vitest run` is invoked with no extra arguments
  - Then it discovers and runs every file under `tests/scripts/**/*.test.ts`
  - And no test relies on Vitest globals being injected
- **Priority:** must
- **Satisfies:** IDEA-VITEST-001

### REQ-VITEST-003 — `npm run test` runs the Vitest-backed suite

- **Pattern:** Event-driven
- **Statement:** WHEN a contributor runs `npm run test`, the test pipeline shall execute the script test suite under Vitest and exit with the suite's pass/fail status.
- **Acceptance:**
  - Given a clean checkout with dependencies installed
  - When the contributor runs `npm run test`
  - Then Vitest reports ≥ 291 passing tests across ≥ 28 files
  - And the process exit code is 0 on success, non-zero on any test failure
- **Priority:** must
- **Satisfies:** IDEA-VITEST-001

### REQ-VITEST-004 — `npm run test:scripts` continues to be the canonical script-test command

- **Pattern:** Event-driven
- **Statement:** WHEN a contributor or agent runs `npm run test:scripts`, the test pipeline shall execute the same Vitest-backed suite as `npm run test` and accept forwarded CLI arguments (file path, `--run`, `-t <name>`).
- **Acceptance:**
  - Given a clean checkout with dependencies installed
  - When `npm run test:scripts -- tests/scripts/<file>.test.ts` is invoked
  - Then only that file's tests execute and the process exit reflects only those tests
  - And `npm run test:scripts -- -t "<test name>"` runs the matching subset
- **Priority:** must
- **Satisfies:** IDEA-VITEST-001

### REQ-VITEST-005 — Existing test suite passes under Vitest

- **Pattern:** Ubiquitous
- **Statement:** The migrated suite shall include every test currently under `tests/scripts/**/*.test.ts` and shall pass with no skipped, disabled, or removed test relative to the pre-migration baseline.
- **Acceptance:**
  - Given the pre-migration baseline (28 files, 291 passing tests, 0 failing, 0 skipped)
  - When the migrated suite runs via `npm run test:scripts`
  - Then the post-migration count is ≥ 28 files and ≥ 291 passing tests, with 0 failures and 0 net new skips
- **Priority:** must
- **Satisfies:** IDEA-VITEST-001

### REQ-VITEST-006 — Verify gate continues to exercise the test stage

- **Pattern:** Ubiquitous
- **Statement:** `scripts/lib/tasks.ts` shall continue to register `test:scripts` as the "Script unit tests" stage in both the full `checkTasks` list and the fast local gate, so `npm run verify` and `npm run check:fast` invoke the Vitest-backed suite.
- **Acceptance:**
  - Given the repo after migration
  - When `npm run verify` runs locally and in CI
  - Then the "Script unit tests" stage is present, executes Vitest, and contributes its pass/fail to the overall gate
- **Priority:** must
- **Satisfies:** IDEA-VITEST-001

### REQ-VITEST-007 — Automation registry stays accurate

- **Pattern:** Ubiquitous
- **Statement:** `tools/automation-registry.yml` shall list `npm run test` and `npm run test:scripts` with command paths, JSON behavior, and rerun commands that match the migrated implementation.
- **Acceptance:**
  - Given the migrated repo
  - When `npm run check:automation-registry` runs
  - Then it exits 0 with no diff
  - And `scripts/check-workflow-docs.ts` continues to validate the workflow-doc contract for `test:scripts`
- **Priority:** must
- **Satisfies:** IDEA-VITEST-001

### REQ-VITEST-008 — Documentation reflects the new framework

- **Pattern:** Ubiquitous
- **Statement:** `docs/verify-gate.md`, `docs/pr-ci-gate.md`, `scripts/README.md`, and the generated `docs/scripts/test-scripts/README.md` shall describe Vitest as the script-test framework and document how to run the suite, a single file, and a name-filtered test.
- **Acceptance:**
  - Given the migrated repo
  - When a contributor reads the listed docs
  - Then each doc references Vitest (not `node --test`) for script tests and shows the contributor commands for full / single-file / filtered runs
  - And `npm run check:fast` continues to verify generated script docs
- **Priority:** must
- **Satisfies:** IDEA-VITEST-001

### REQ-VITEST-009 — TypeScript config supports the chosen import style

- **Pattern:** Ubiquitous
- **Statement:** `tsconfig.scripts.json` shall typecheck cleanly under the migration, with Vitest types added only if the chosen test-import style requires them.
- **Acceptance:**
  - Given the migrated repo
  - When `npm run typecheck:scripts` runs
  - Then it exits 0 with no errors
- **Priority:** must
- **Satisfies:** IDEA-VITEST-001

### REQ-VITEST-010 — No quality gate weakened

- **Pattern:** Unwanted-behaviour
- **Statement:** IF the migration would require disabling, removing, or relaxing an existing check (lint, typecheck, registry, workflow-docs, security, link-check), THEN the contributor shall halt and escalate before merging.
- **Acceptance:**
  - Given a migration PR
  - When the reviewer compares pre- and post-migration check lists
  - Then no check is disabled, removed, or has its strictness reduced
- **Priority:** must
- **Satisfies:** IDEA-VITEST-001

## Non-functional requirements

| ID | Category | Requirement | Target |
|---|---|---|---|
| NFR-VITEST-001 | performance | `npm run test:scripts` wall time on a clean local run | ≤ pre-migration baseline + 25 % |
| NFR-VITEST-002 | reliability | Suite stability across 10 consecutive local runs | 0 flakes |
| NFR-VITEST-003 | compatibility | Node engine support | `node >= 20` (CI Node 24) |
| NFR-VITEST-004 | maintainability | Vitest config surface | single `vitest.config.ts` at repo root, no inline duplication |
| NFR-VITEST-005 | ergonomics | Filter a single test file or test name | one CLI invocation, no source edits |

## Success metrics

- **North star:** Migration PR merges with `npm run verify` green; suite count ≥ 291 passing.
- **Supporting:** Time to run a single test file drops from "full suite" to file-scoped wall time; contributor docs cite the Vitest single-file/name-filter command.
- **Counter-metric:** Net check count in `scripts/lib/tasks.ts` and `tools/automation-registry.yml` does not decrease.

## Release criteria

- [ ] All `must` requirements pass acceptance.
- [ ] All NFRs met (or explicitly waived with ADR).
- [ ] `npm run verify` green locally and in CI on the migration branch.
- [ ] Automation registry and generated script docs regenerated and committed.
- [ ] No quality gate disabled, removed, or relaxed.
- [ ] PR body links issue #295 and includes pre/post baselines + new contributor commands.

## Open questions / clarifications

- CLAR-VITEST-001 — Wrapper-vs-direct: keep `scripts/test-scripts.ts` as a thin Vitest forwarder, or replace `test:scripts` with `vitest run tests/scripts` directly? *(owner: architect, deferred to design)*
- CLAR-VITEST-002 — Migrate `node:assert/strict` → Vitest `expect`, or only swap `test` import? *(owner: architect, deferred to design)*
- CLAR-VITEST-003 — Vitest globals on/off? *(owner: architect, deferred to design)*

## Out of scope

- Coverage reporting, watch automation, browser/DOM tests.
- Replacing non-JS validators.
- Test-content rewrites beyond mechanical migration.
- Removing `tsx`.

---

## Quality gate

- [x] Goals and non-goals explicit.
- [x] Personas / stakeholders named.
- [x] Jobs to be done captured.
- [x] Every functional requirement uses EARS and has an ID.
- [x] Acceptance criteria testable.
- [x] NFRs listed with targets.
- [x] Success metrics defined (including a counter-metric).
- [x] Release criteria stated.
- [ ] `/spec:clarify` returned no open questions. *(3 open clarifications deferred to design)*
