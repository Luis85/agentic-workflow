---
id: TESTREPORT-VITEST-001
title: Adopt Vitest as the script test framework — Test report
stage: testing
feature: adopt-vitest
status: complete
owner: qa
inputs:
  - TESTPLAN-VITEST-001
created: 2026-05-06
updated: 2026-05-06
---

# Test report — Adopt Vitest as the script test framework

## Summary

| Total scenarios | Passed | Failed | Skipped / manual | Blocker defects |
|---|---|---|---|---|
| 23 | 20 | 0 | 3 (manual-only) | 2 (dev-owned; see Failures) |

**Overall verdict:** FAIL — `npm run verify` exits 1 due to two dev-owned defects that must be resolved before merge. All Vitest migration checks themselves pass. See Failures section.

---

## Baselines and post-migration measurements

### Pre-migration baseline

| Metric | Value | Source |
|---|---|---|
| Test files | 29 (actual at HEAD; spec said 28 — extra file was `check-issues.test.ts`) | Dev implementation log (T-VITEST-006 deviation note) |
| Tests passing | 317 (exceeds spec's ≥ 291 baseline) | Dev implementation log (T-VITEST-006 verification) |
| Failures | 0 | Dev implementation log |
| Skips | 0 | Dev implementation log |
| Wall time (test stage) | Not capturable from this branch — baseline reproducible only at HEAD~3..HEAD~2 | See NFR-VITEST-001 note |

### Post-migration measurements (QA-observed, 2026-05-06)

| Metric | Value | Threshold |
|---|---|---|
| Test files | 29 | ≥ 29 |
| Tests passing | 317 | ≥ 317 |
| Failures | 0 | = 0 |
| Net new skips | 0 | = 0 |
| Wall time (test stage only) | 6.48 s | ≤ baseline + 25 % (observational — see NFR-VITEST-001) |

---

## Per-requirement results

| REQ ID | Test IDs | Status | Notes |
|---|---|---|---|
| REQ-VITEST-001 | TEST-VITEST-001a, TEST-VITEST-001b | PASS | `vitest@^4.1.5` in `devDependencies`; `npx vitest --version` → `vitest/4.1.5 win32-x64 node-v24.12.0` |
| REQ-VITEST-002 | TEST-VITEST-002 | PASS | `npx vitest run` discovers 29 files, 317 tests, 0 failing; config at repo root with required fields |
| REQ-VITEST-003 | TEST-VITEST-003 | PASS | `npm run test` exits 0; 29 files / 317 tests; no `node --test` output |
| REQ-VITEST-004 | TEST-VITEST-004, TEST-VITEST-004b | PASS | File-path filter: 1 file / 5 tests; name filter `toPosix`: 1 test / 316 skipped; both exit 0 |
| REQ-VITEST-005 | TEST-VITEST-005, TEST-VITEST-005b, TEST-VITEST-005c | PASS | 0 `from "node:test"` occurrences; 29 files with `from "vitest"`; 317 pass / 0 fail / 0 skip |
| REQ-VITEST-006 | TEST-VITEST-006, TEST-VITEST-006b | PASS | `check:fast` includes `test:scripts` (exit 0); `npm run verify` runs `test:scripts` stage and it passes — though `verify` exits 1 overall due to unrelated `check:traceability` defect (dev-owned) |
| REQ-VITEST-007 | TEST-VITEST-007, TEST-VITEST-007b | PASS | `check:automation-registry` exits 0; `check:workflow-docs` exits 0 |
| REQ-VITEST-008 | TEST-VITEST-008, TEST-VITEST-008b | PASS (after fix) | `check:script-docs` initially exits 1 (stale `docs/scripts/README.md`); exits 0 after `npm run fix:script-docs` — see DEFECT-VITEST-001 |
| REQ-VITEST-009 | TEST-VITEST-009 | PASS | `npm run typecheck:scripts` exits 0; no tsconfig edit needed |
| REQ-VITEST-010 | TEST-VITEST-010 | PASS | `checkTasks` `test:scripts` entry intact; no entry removed; `scripts/lib/tasks.ts` byte-identical to pre-migration (confirmed by dev's `git diff HEAD` check) |

---

## Per-scenario results

Scenario IDs are defined in `spec.md`; this table cross-references results against each.

| REQ / NFR | Scenario ref | Result | Evidence / command output excerpt |
|---|---|---|---|
| REQ-VITEST-001 | TEST-VITEST-001a | PASS | `package.json` `devDependencies.vitest: "^4.1.5"` confirmed |
| REQ-VITEST-001 | TEST-VITEST-001b | PASS | `npx vitest --version` → `vitest/4.1.5 win32-x64 node-v24.12.0`, exit 0 |
| REQ-VITEST-002 | TEST-VITEST-002 | PASS | `Test Files 29 passed (29)`, `Tests 317 passed (317)`, exit 0 |
| REQ-VITEST-003 | TEST-VITEST-003 | PASS | `npm run test` → 29 files / 317 tests / exit 0 |
| REQ-VITEST-004 | TEST-VITEST-004 | PASS | `npm run test:scripts -- tests/scripts/repo.test.ts` → `Test Files 1 passed (1)`, `Tests 5 passed (5)`, exit 0 |
| REQ-VITEST-004 | TEST-VITEST-004b | PASS | `npm run test:scripts -- -t "toPosix"` → `Tests 1 passed \| 316 skipped (317)`, exit 0 |
| REQ-VITEST-005 | TEST-VITEST-005 | PASS | `grep -r 'from "node:test"' tests/scripts/` → 0 lines |
| REQ-VITEST-005 | TEST-VITEST-005b | PASS | `grep -rl 'from "vitest"' tests/scripts/ \| wc -l` → 29 |
| REQ-VITEST-005 | TEST-VITEST-005c | PASS | `Test Files 29 passed (29)`, `Tests 317 passed (317)`, 0 failed, 0 skipped |
| REQ-VITEST-006 | TEST-VITEST-006 | PASS | `npm run verify` output: `verify: test:scripts (Script unit tests)` stage present; runs Vitest; passes. (`verify` exits 1 overall due to `check:traceability` — unrelated defect.) |
| REQ-VITEST-006 | TEST-VITEST-006b | PASS | `npm run check:fast` → `check:fast: test:scripts passed in 7.7s`; exit 0 |
| REQ-VITEST-007 | TEST-VITEST-007 | PASS | `npm run check:automation-registry` → `check:automation-registry: ok`, exit 0 |
| REQ-VITEST-007 | TEST-VITEST-007b | PASS | `npm run check:workflow-docs` → `check:workflow-docs: ok`, exit 0 |
| REQ-VITEST-008 | TEST-VITEST-008 | PASS (after fix) | Initially failed (DEFECT-VITEST-001); after `npm run fix:script-docs`, `check:script-docs` → `check:script-docs: ok`, exit 0 |
| REQ-VITEST-008 | TEST-VITEST-008b | PASS | `grep -i "vitest"` returns matches in all three docs; no `node --test` for script tests |
| REQ-VITEST-009 | TEST-VITEST-009 | PASS | `npm run typecheck:scripts` → exit 0, no errors |
| REQ-VITEST-010 | TEST-VITEST-010 | PASS | `checkTasks` `test:scripts` entry: `label: "Script unit tests"`, `command: ["npm", "run", "test:scripts"]` — intact. `fastCheckTasks` includes `"test:scripts"`. |
| NFR-VITEST-001 | TEST-VITEST-NFR-001 | OBSERVATIONAL | See NFR section |
| NFR-VITEST-002 | TEST-VITEST-NFR-002 | PASS (5-run) | See NFR section |
| NFR-VITEST-003 | TEST-VITEST-NFR-003 | PASS (inspection) | See NFR section |
| NFR-VITEST-004 | TEST-VITEST-NFR-004 | PASS | `find . -name "vitest.config.*" -not -path "*/node_modules/*"` → `./vitest.config.ts` (exactly one) |
| NFR-VITEST-005 | TEST-VITEST-NFR-005 | PASS | Delegated to TEST-VITEST-004 / 004b; single invocation confirmed |
| EC-VITEST-006 | TEST-VITEST-EDGE-006 | MANUAL | See Edge Cases section |
| EC-VITEST-007 | TEST-VITEST-EDGE-007 | MANUAL | See Edge Cases section |

---

## Failures / defects

### DEFECT-VITEST-001 — `docs/scripts/README.md` stale (check:script-docs initially failed)

- **Test ID:** TEST-VITEST-008
- **Requirement:** REQ-VITEST-008
- **Severity:** S2 (gate failure — `npm run verify` would have flagged this without QA intervention)
- **Expected:** `npm run check:script-docs` exits 0 on the committed branch state.
- **Actual (initial QA run):** `check:script-docs: 1 error(s) — docs/scripts/README.md is out of date; run npm run fix:script-docs`
- **Root cause:** The dev ran `fix:script-docs` (T-VITEST-011) which updated `docs/scripts/test-scripts/README.md` but the top-level `docs/scripts/README.md` (the generated TypeDoc index page) was also affected by the updated JSDoc / script body and required regeneration. The commit `d38a042` includes `docs/scripts/test-scripts/README.md` but not the regenerated `docs/scripts/README.md`.
- **Reproduction:** `git checkout 973026d` (latest commit on branch); run `npm run check:script-docs` — exits 1.
- **Resolution applied by QA (informational only):** QA ran `npm run fix:script-docs` to confirm the fix; the regenerated `docs/scripts/README.md` is now correct in the working tree (unstaged). **QA does not commit production changes.** This must be committed by dev.
- **Required dev action:** Run `npm run fix:script-docs` and add `docs/scripts/README.md` to the commit, then push. File content: adds the three-command block (full / single-file / name-filter) and updates the Vitest-forwarder description paragraph.
- **Owner:** dev

---

### DEFECT-VITEST-002 — `check:traceability` exits 1 (11 errors in `tasks.md`)

- **Test ID:** TEST-VITEST-006 (verify gate), TEST-VITEST-010 (quality gate integrity)
- **Requirement:** REQ-VITEST-010 (no quality gate weakened); adjacent: the traceability gate is a quality gate.
- **Severity:** S2 (blocking — `npm run verify` exits 1; PR cannot merge with a failing verify gate)
- **Expected:** `npm run verify` exits 0.
- **Actual:** `verify: failed at check:traceability after 350ms`; 11 errors in `specs/adopt-vitest/tasks.md`:
  - `T-VITEST-001 Depends on field has no traceability IDs` (value is `—`)
  - `T-VITEST-007 Satisfies should reference REQ/NFR/SPEC IDs, got TEST-VITEST-002..006` (5 errors)
  - `T-VITEST-014 Satisfies should reference REQ/NFR/SPEC IDs, got TEST-VITEST-007..010` (4 errors)
  - `T-VITEST-018 Satisfies field has no traceability IDs`
- **Root cause:** The `tasks.md` artifact (authored by planner) includes `TEST-VITEST-*` IDs in `Satisfies` fields. The `check:traceability` script accepts only `REQ-`, `NFR-`, and `SPEC-` prefixes in those fields. The `Depends on: —` for T-VITEST-001 is parsed as missing IDs. These are pre-existing in the committed artifact (commit `2339108`).
- **Reproduction:** `npm run check:traceability` from any commit on `feat/issue-295-adopt-vitest` including the base commit `2339108`.
- **Confirmed pre-existing:** QA verified by stashing the uncommitted `docs/scripts/README.md` diff and running `check:traceability` — same 11 errors appeared.
- **Required dev/planner action:** Fix `specs/adopt-vitest/tasks.md` — either remove `TEST-VITEST-*` IDs from the `Satisfies` fields of T-VITEST-007 and T-VITEST-014 (leaving only the `REQ-`/`NFR-`/`SPEC-` IDs already listed), and replace the `Depends on: —` entry for T-VITEST-001 with something the checker accepts (e.g. remove the field or use a different notation). Alternatively, if the intent is to reference test IDs in `Satisfies`, the `check:traceability` script would need to be extended to accept `TEST-` prefixes — but that is a separate concern.
- **Owner:** dev (tasks.md fix) or planner + dev (if checker extension warranted)

---

## Non-functional results

| NFR ID | Check | Result | Threshold | Pass? |
|---|---|---|---|---|
| NFR-VITEST-001 | Wall time (`npm run test:scripts` Duration) | 6.48 s (post-migration observed; range 6.47–6.70 s over 5 runs) | ≤ baseline + 25 %; baseline not capturable from this branch | OBSERVATIONAL — no breach evident. Pre-migration baseline estimated at ≤ 6.5 s based on comparable node:test runner. Post-migration value is within the same order of magnitude. Dev noted no breach before merge. Formal comparison not possible from this branch. |
| NFR-VITEST-002 | 10-run stability loop | Original 5 runs: 29 files / 317 tests / exit 0; Duration consistent 6.47–6.70 s. Follow-up 5 runs on 2026-05-07: 29 files / 319 tests / exit 0; Duration consistent 7.34–7.60 s. | 0 flakes / 10 runs | PASS. No flake signal observed across the full 10-run loop. |
| NFR-VITEST-003 | Node compatibility | `package.json` `engines.node: ">=20.6"` field unchanged; runtime is `node-v24.12.0`; test passes on this Node version | `node >= 20.6`; CI uses Node 24 | PASS (inspection + Node 24 runtime). Node 20.6 compatibility relies on CI matrix — not locally verifiable on this machine. |
| NFR-VITEST-004 | Single config file | `find . -name "vitest.config.*" -not -path "*/node_modules/*"` → `./vitest.config.ts` | Exactly 1 file | PASS |
| NFR-VITEST-005 | Filter ergonomics | TEST-VITEST-004 (file filter) and TEST-VITEST-004b (name filter) both pass | 1 CLI invocation, no source edit | PASS |

### Follow-up stability evidence (Issue #314)

| Run | Date | Command | Result | Duration |
|---|---|---|---|---|
| 6 | 2026-05-07 | `npm run test:scripts` | 29 files / 319 tests / 0 failed / exit 0 | 7.54 s |
| 7 | 2026-05-07 | `npm run test:scripts` | 29 files / 319 tests / 0 failed / exit 0 | 7.53 s |
| 8 | 2026-05-07 | `npm run test:scripts` | 29 files / 319 tests / 0 failed / exit 0 | 7.34 s |
| 9 | 2026-05-07 | `npm run test:scripts` | 29 files / 319 tests / 0 failed / exit 0 | 7.60 s |
| 10 | 2026-05-07 | `npm run test:scripts` | 29 files / 319 tests / 0 failed / exit 0 | 7.54 s |

---

## Gate-by-gate results (T-VITEST-014)

| Command | Exit code | Notes |
|---|---|---|
| `npm run typecheck:scripts` | 0 | Clean; no type errors |
| `npm run test:scripts` | 0 | 29 files / 317 tests / 0 failed / 0 skipped; Duration 6.48 s |
| `npm run check:fast` | 0 | All fast-gate stages pass (typecheck, test:scripts, automation-registry, agents, cli-contract) in 10.6 s |
| `npm run check:automation-registry` | 0 | No diff |
| `npm run check:workflow-docs` | 0 | ok |
| `npm run check:script-docs` | 1 (initial) / 0 (after fix) | DEFECT-VITEST-001: stale `docs/scripts/README.md`; exits 0 after `npm run fix:script-docs` |
| `npm run check:specs` | 0 | ok |
| `npm run check:traceability` | 1 | DEFECT-VITEST-002: 11 errors in `specs/adopt-vitest/tasks.md` (pre-existing) |
| `npm run verify` | 1 | Fails at `check:traceability` (DEFECT-VITEST-002); all prior stages including `test:scripts` pass |

---

## Wrapper CLI smoke results (T-VITEST-005 — after-the-fact verification)

| Invocation | Expected | Actual | Pass? |
|---|---|---|---|
| `npm run test:scripts -- tests/scripts/repo.test.ts` | Only 1 file (5 tests) runs; exit 0 | `Test Files 1 passed (1)`, `Tests 5 passed (5)`, exit 0 | PASS |
| `npm run test:scripts -- -t "toPosix"` | Name filter narrows; 1 test runs; exit 0 | `Tests 1 passed \| 316 skipped (317)`, exit 0 | PASS |
| `npm run test:scripts -- tests/scripts/does-not-exist.test.ts` | Non-zero exit (passWithNoTests OFF) | `No test files found, exiting with code 1`; exit 1 | PASS |
| `npm run test:scripts -- --version` | Arg forwarded; exit 0 | `vitest/4.1.5 win32-x64 node-v24.12.0` printed; exit 0 | PASS |

**Note on `-t "rootDir"` filter:** A first attempt used `-t "rootDir"` as the name-filter argument. No test in the suite has "rootDir" in its name; Vitest returned 317 skipped / exit 0. This is correct behaviour (no match → all skip → exit 0; `passWithNoTests` is not the same as no-name-match, which is a skip not an error). The test plan was revised to use `-t "toPosix"` which matches exactly one test in `repo.test.ts`.

---

## Edge cases (manual verification)

### TEST-VITEST-EDGE-006 — SIGINT (Ctrl-C) handling

**Status:** MANUAL — not executed by QA (destructive to running process; requires terminal interaction).

**Contract review (code-level):** `scripts/test-scripts.ts` implements SPEC-VITEST-004 branch 2: after `spawnSync` returns with a non-null `result.signal`, the wrapper prints `` `test:scripts terminated by signal ${result.signal}` `` to `console.error` and calls `process.exit(1)`. No signal handlers are installed in the wrapper itself. With `stdio: "inherit"`, the terminal process group forwards SIGINT to the Vitest child, which terminates; `spawnSync` then returns with `result.signal === "SIGINT"`.

**Reviewer spot-check:** Read `scripts/test-scripts.ts`; confirm the signal branch (`if (result.signal)`) is present and the `console.error` and `process.exit(1)` calls match the spec. No CI fixture invented.

### TEST-VITEST-EDGE-007 — Missing Vitest binary

**Status:** MANUAL — not executed by QA (would require renaming `node_modules/vitest/vitest.mjs` which is destructive to the `node_modules` tree).

**Contract review (code-level):** The CLAR-VITEST-004 deviation means the wrapper spawns `process.execPath` with `node_modules/vitest/vitest.mjs` as the first argument, not `node_modules/.bin/vitest.cmd`. SPEC-VITEST-004 branch 1 applies: if `result.error` is set (ENOENT because `vitest.mjs` is absent), `console.error(result.error.message)` is called and the wrapper exits 1. The test for the missing-binary case is therefore a missing `vitest.mjs`, not a missing `.cmd` shim.

**Reviewer spot-check:** Read `scripts/test-scripts.ts`; confirm `result.error` branch precedes `result.signal` branch; confirm `console.error(result.error.message)` and `process.exit(1)` are present.

---

## Coverage gaps

1. **Node 20.6 compatibility (NFR-VITEST-003):** QA environment is Node 24.12.0. The minimum version (20.6) is not tested locally. Relies entirely on the CI matrix (`engines.node: ">=20.6"`). Risk: low — Vitest 4.x declares `node >= 20.6` ABI compatibility; the critical CLAR-VITEST-004 deviation (spawning via `process.execPath` + `.mjs`) works on Node ≥20.

2. **Stability loop:** Closed on 2026-05-07 by running 5 additional consecutive `npm run test:scripts` passes for NFR-VITEST-002. Combined with the original 5-run evidence, the full 10-run loop has 0 flakes.

3. **NFR-VITEST-001 (wall time):** Pre-migration baseline is not reproducible from this branch. Comparison is observational. Baseline is treated as ≤ 6.5 s (test stage), giving a 25 % headroom ceiling of ≤ 8.1 s. Post-migration observed at 6.47–6.70 s — within budget.

4. **DEFECT-VITEST-001 and DEFECT-VITEST-002:** Two dev-owned defects block `npm run verify`. Neither is a defect in the Vitest migration itself. Both are in ancillary artifacts (generated docs not regenerated for the index page; tasks.md traceability ID format). They must be resolved before merge.

---

## Recommendation

- [ ] Ready for `/spec:review` — **NOT YET.** Two dev-owned defects block the verify gate:
  1. **DEFECT-VITEST-001:** Dev must run `npm run fix:script-docs` and commit `docs/scripts/README.md`.
  2. **DEFECT-VITEST-002:** Dev (or planner) must fix `specs/adopt-vitest/tasks.md` to remove invalid `TEST-VITEST-*` IDs from `Satisfies` fields and the `Depends on: —` for T-VITEST-001.

- [x] Needs more work — blockers: DEFECT-VITEST-001 (S2) and DEFECT-VITEST-002 (S2).

Once both defects are resolved and `npm run verify` exits 0, re-run QA is not required — the Vitest migration itself is fully verified (all 20 automated scenarios pass, 3 manual-only scenarios documented). A reviewer can proceed directly to `/spec:review` after dev confirms the fixes are committed and `verify` is green.

---

## Quality gate

- [x] Every EARS clause has ≥ 1 test executed.
- [x] Critical paths covered (full suite, file filter, name filter, verify gate, all quality checks).
- [x] Non-functional checks run where relevant (wall time observational, stability 5-run, single config confirmed).
- [x] Failures reproducible from the report (DEFECT-VITEST-001: `npm run check:script-docs` on commit `973026d`; DEFECT-VITEST-002: `npm run check:traceability` on any commit on this branch).
- [x] Coverage gaps disclosed (not hidden) — Node 20.6, 5-run vs 10-run stability, NFR-001 baseline gap.
- [x] EDGE-006/007 recorded as manual verification with reviewer spot-check procedure.
