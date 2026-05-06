---
id: TASKS-VITEST-001
title: Adopt Vitest as the script test framework — Tasks
stage: tasks
feature: adopt-vitest
status: accepted
owner: planner
inputs:
  - PRD-VITEST-001
  - SPECDOC-VITEST-001
  - DESIGN-VITEST-001
created: 2026-05-06
updated: 2026-05-06
---

# Tasks — Adopt Vitest as the script test framework

Each task is ≤ ~½ day, carries a stable ID, references ≥ 1 requirement and ≥ 1 spec item, and has a concrete Definition of Done.

> **TDD ordering:** test tasks (owned by `qa`) appear before the implementation task for the same requirement wherever meaningful. Because this feature is a mechanical migration — the test suite itself IS the artefact under migration — the TDD ordering maps as follows: QA authors the test plan and validates each implementation step; dev implements; QA validates and produces the test report.

> **Architect constraint (one commit):** The per-file import swap across all 28 `tests/scripts/*.test.ts` files (T-VITEST-006) MUST land as a single atomic commit. Partial migration breaks Vitest discovery. The task may be planned here as one task; the dev agent MUST NOT split it across multiple commits.

> **Conditional tasks:** T-VITEST-008 (`tsconfig.scripts.json` edit) and T-VITEST-009 (`docs/scripts/README.md` edit) are marked **"skip if absent"** — they produce zero output if the pre-conditions are already satisfied. The dev agent verifies before editing.

## Legend

- 🧪 = test task
- 🔨 = implementation task
- 📐 = design / scaffolding task
- 📚 = documentation task
- 🚀 = release / ops task

---

## Task list

### T-VITEST-001 📐 — Install vitest dev-dependency and regenerate lock

- **Description:** Add `vitest` at its latest stable minor compatible with Node ≥ 20.6 into `devDependencies` (alphabetically after `@types/node`, before `typedoc`) and run `npm install` to regenerate `npm-shrinkwrap.json`. No other `package.json` changes. Verify `npx vitest --version` succeeds and `npm run test` / `npm run test:scripts` npm-script lines remain byte-identical to HEAD.
- **Satisfies:** REQ-VITEST-001; SPEC-VITEST-007 (devDependencies insertion, shrinkwrap regeneration).
- **Owner:** dev
- **Depends on:** —
- **Estimate:** S
- **Definition of done:**
  - [x] `package.json` `devDependencies.vitest` is present, pinned to a semver that resolves against Node ≥ 20.6.
  - [x] Insertion is alphabetical (after `@types/node`, before `typedoc`).
  - [x] `npm-shrinkwrap.json` regenerated and committed.
  - [x] `package.json` `scripts.test` and `scripts.test:scripts` lines are byte-identical to pre-migration HEAD.
  - [x] `npx vitest --version` prints a semver and exits 0 from a clean `npm ci`.
  - [x] No other `devDependencies`, `dependencies`, `engines`, `bin`, or `scripts` entries changed.
  - [x] `npm run typecheck:scripts` still exits 0 (no spurious breakage from the new dep alone).

---

### T-VITEST-002 📐 — Add `vitest.config.ts` at repo root

- **Description:** Create `vitest.config.ts` at the repository root with the required schema: `test.include`, `test.environment`, `test.globals`, and `test.isolate` per SPEC-VITEST-005. Forbidden fields (`reporters`, `coverage`, `watch`, `setupFiles`, `testTimeout`, `poolOptions`, `concurrent`, `alias`) MUST NOT appear. Verify the file is discoverable from CWD without a `--config` flag.
- **Satisfies:** REQ-VITEST-002, REQ-VITEST-009; SPEC-VITEST-005; D3, D5, D6, D7; NFR-VITEST-004.
- **Owner:** dev
- **Depends on:** T-VITEST-001
- **Estimate:** S
- **Definition of done:**
  - [x] `vitest.config.ts` exists at repo root.
  - [x] `test.include` equals `["tests/scripts/**/*.test.ts"]` (string-equal).
  - [x] `test.environment` equals `"node"`.
  - [x] `test.globals` equals `false`.
  - [x] `test.isolate` equals `true` (may be explicit or rely on default; if omitted, comment documents the default value).
  - [x] No forbidden fields (`reporters`, `coverage`, `watch`, `setupFiles`, `testTimeout`, `poolOptions`, `concurrent`) appear anywhere in the file.
  - [x] `find . -name "vitest.config.*" -not -path "*/node_modules/*"` returns exactly one path: `./vitest.config.ts`.
  - [x] `npm run typecheck:scripts` exits 0 (or if `vitest.config.ts` is outside the include list, T-VITEST-008 is triggered as a consequence — see that task).

---

### T-VITEST-003 🧪 — Test plan: enumerate all test scenarios for the migration

- **Description:** Author `specs/adopt-vitest/test-plan.md`. Enumerate every test scenario from spec.md (TEST-VITEST-001..010, TEST-VITEST-004b, 005b, 005c, 006b, 007b, 008b, TEST-VITEST-NFR-001..005, TEST-VITEST-EDGE-006..007) with: verification command, expected outcome, pass criteria, and whether the check is automated (CI-runnable) or manual-only. Mark TEST-VITEST-EDGE-006 and EDGE-007 explicitly as **manual-only** (not CI-gated); they land in `test-report.md` only. Capture the pre-migration baseline (`time npm run test:scripts` wall time, file count, test count, failure count, skip count) for NFR-VITEST-001 comparison.
- **Satisfies:** REQ-VITEST-001..010, NFR-VITEST-001..005; all TEST-VITEST-* scenarios; EC-VITEST-006, EC-VITEST-007.
- **Owner:** qa
- **Depends on:** T-VITEST-001, T-VITEST-002
- **Estimate:** M
- **Definition of done:**
  - [ ] `specs/adopt-vitest/test-plan.md` exists and lists every TEST-VITEST-* ID from spec.md (no orphans).
  - [ ] Each row has: test ID, REQ ID, scenario description, verification command (or "manual-only" with rationale), expected outcome.
  - [ ] TEST-VITEST-EDGE-006 and EDGE-007 are marked manual-only — no CI fixture invented for them.
  - [ ] Pre-migration baseline captured: wall time for `npm run test:scripts`, file count (≥ 28), test count (≥ 291), failure count (0), skip count (0).
  - [ ] Automated tests (all TEST-VITEST-* except EDGE-006/007) are runnable with `npm run test:scripts` or the verification command in the row.
  - [ ] NFR-VITEST-002 stability loop command documented (PowerShell form: `1..10 | ForEach-Object { npm run test:scripts }`).

---

### T-VITEST-004 🔨 — Rewrite `scripts/test-scripts.ts` wrapper

- **Description:** Replace the body of `scripts/test-scripts.ts` with the Vitest-forwarding logic per SPEC-VITEST-001..004: resolve the Vitest binary (POSIX/Windows), build `["run", ...process.argv.slice(2)]`, `spawnSync` with `{ stdio: "inherit", windowsHide: true }`, then map the result to process exit codes per the three-branch order in SPEC-VITEST-004. Drop `walkFiles` / `relativeToRoot` imports (D8). Update the JSDoc module summary per SPEC-VITEST-012 to describe the Vitest-forwarder behaviour (full suite, file-path filter, `-t <name>` filter, exit-code contract). Do NOT install signal handlers, mutate `process.env`, validate forwarded args, or write to stdio before spawn.
- **Satisfies:** REQ-VITEST-003, REQ-VITEST-004; SPEC-VITEST-001, SPEC-VITEST-002, SPEC-VITEST-003, SPEC-VITEST-004, SPEC-VITEST-012 (JSDoc portion); D1, D8, D9; mitigates RISK-VITEST-005.
- **Owner:** dev
- **Depends on:** T-VITEST-001, T-VITEST-002
- **Estimate:** M
- **Definition of done:**
  - [x] Wrapper resolves `node_modules/.bin/vitest` (POSIX) or `node_modules/.bin/vitest.cmd` (Windows) — not via `commandInvocation` from `runner.ts`; self-contained.
  - [x] Spawn args are always `["run", ...process.argv.slice(2)]`.
  - [x] `spawnSync` options include `stdio: "inherit"` and `windowsHide: true`; `shell`, `detached`, `encoding`, `signal`, `cwd`, `env` are NOT set.
  - [x] Exit-code mapping: branch 1 (result.error → exit 1), branch 2 (result.signal → exit 1), branch 3 (result.status ?? 1) — in this exact precedence.
  - [x] No `walkFiles`, `relativeToRoot`, or other file-discovery logic remains in the file.
  - [x] JSDoc summary describes Vitest-forwarder, accepted arg forms, and exit-code contract.
  - [x] `npm run typecheck:scripts` exits 0.
  - [x] `npm run test:scripts` (with no Vitest args) reaches the Vitest binary and runs (even if tests fail pre-migration-of-test-files, the wrapper must not error on spawn).
  - [x] No imports added beyond what is needed (`spawnSync` from `node:child_process`, `path` if used for binary resolution, optionally `import.meta.dirname` or `rootDir` from `./lib/repo.js`).

---

### T-VITEST-005 🧪 — Verify wrapper behaviour before test-file transform (pre-migration check)

- **Description:** With the wrapper rewritten (T-VITEST-004) but before the per-file import swap (T-VITEST-006), run a targeted verification to confirm the wrapper shells out to Vitest correctly. This check will show Vitest discovering test files but failing to execute `node:test`-style tests (expected — test files still import from `node:test`). The goal is to confirm spawn succeeds, Vitest binary resolves, args are forwarded, and the exit-code mapping branch fires correctly. Document findings in the implementation log rather than a test report.
- **Satisfies:** REQ-VITEST-003, REQ-VITEST-004; SPEC-VITEST-001..004.
- **Owner:** qa
- **Depends on:** T-VITEST-004
- **Estimate:** S
- **Definition of done:**
  - [ ] `npm run test:scripts -- --version` (or `npx vitest --version`) exits 0 and prints a semver — confirming binary resolution works.
  - [ ] `npm run test:scripts -- --help` exits with Vitest's own usage text — confirming arg forwarding works.
  - [ ] `npm run typecheck:scripts` exits 0 on the wrapper file.
  - [ ] Finding documented: "wrapper spawns Vitest; binary path resolves on both platforms (confirmed on current platform); arg forwarding confirmed via `--version` and `--help`; test-file failure expected until T-VITEST-006."

---

### T-VITEST-006 🔨 — Atomic per-file import swap across all 28 test files

- **Description:** Replace `import test from "node:test";` with `import { test } from "vitest";` in every file under `tests/scripts/**/*.test.ts`. This MUST be landed as a single atomic commit. No assertion changes, no test renames, no new `describe` blocks, no `.only` / `.skip` flips. The `import assert from "node:assert/strict"` line is left untouched. After the swap, verify with `rg` (or PowerShell `Select-String`) that zero `from "node:test"` occurrences remain and that the count of `from "vitest"` occurrences equals the file count.
- **Satisfies:** REQ-VITEST-005, REQ-VITEST-009; SPEC-VITEST-006; D2; mitigates RISK-VITEST-006.
- **Owner:** dev
- **Depends on:** T-VITEST-004, T-VITEST-005
- **Estimate:** M
- **Definition of done:**
  - [x] `rg 'from "node:test"' tests/scripts` returns zero matches.
  - [x] `rg "from 'node:test'" tests/scripts` returns zero matches.
  - [x] `rg -l 'from "vitest"' tests/scripts | Measure-Object -Line` (PowerShell) or `rg -l 'from "vitest"' tests/scripts | wc -l` (POSIX) returns a count ≥ 28.
  - [x] Every modified file uses exactly `import { test } from "vitest";` (named export, minimal form — no additional vitest symbols added).
  - [x] `import assert from "node:assert/strict";` lines are untouched in every file.
  - [x] No assertion bodies changed (`assert.equal`, `assert.throws`, etc. remain as-is).
  - [x] No test names changed, no `.only` / `.skip` added or removed.
  - [x] All changes land in a single commit (commit message references T-VITEST-006 and SPEC-VITEST-006).
  - [x] `npm run typecheck:scripts` exits 0.
  - [x] `npm run test:scripts` exits 0 with ≥ 28 files and ≥ 291 passing tests.

---

### T-VITEST-007 🧪 — Verify full suite passes under Vitest (post-migration gate)

- **Description:** Execute the full test suite via `npm run test:scripts` and `npm run test` after T-VITEST-006. Verify against the pre-migration baseline: ≥ 28 files, ≥ 291 passing tests, 0 failures, 0 net new skips. Run the stability loop (10 consecutive runs) per NFR-VITEST-002. Capture post-migration wall time and compare to pre-migration baseline for NFR-VITEST-001. Verify `npm run verify` and `npm run check:fast` both complete the `test:scripts` stage successfully.
- **Satisfies:** REQ-VITEST-003, REQ-VITEST-004, REQ-VITEST-005, REQ-VITEST-006; NFR-VITEST-001, NFR-VITEST-002; TEST-VITEST-002, TEST-VITEST-003, TEST-VITEST-004, TEST-VITEST-004b, TEST-VITEST-005, TEST-VITEST-005b, TEST-VITEST-005c, TEST-VITEST-006, TEST-VITEST-006b, TEST-VITEST-NFR-001, TEST-VITEST-NFR-002.
- **Owner:** qa
- **Depends on:** T-VITEST-006
- **Estimate:** M
- **Definition of done:**
  - [ ] `npm run test:scripts` exits 0; reporter shows ≥ 28 test files, ≥ 291 tests passing, 0 failed, 0 net new skipped.
  - [ ] `npm run test` exits 0 with the same counts.
  - [ ] `npm run test:scripts -- tests/scripts/runner.test.ts` runs only that file; exit 0.
  - [ ] `npm run test:scripts -- -t "annotations"` (or a known test-name substring) runs only matching tests; exit 0.
  - [ ] `npm run verify` shows "Script unit tests" stage, runs Vitest, contributes pass/fail.
  - [ ] `npm run check:fast` includes the `test:scripts` stage and passes.
  - [ ] Stability loop: 10 consecutive `npm run test:scripts` runs all exit 0 (0 flakes).
  - [ ] Post-migration wall time ≤ pre-migration baseline + 25 % (captured in test-report.md).
  - [ ] TEST-VITEST-NFR-004: `find . -name "vitest.config.*" -not -path "*/node_modules/*"` returns exactly one path.

---

### T-VITEST-008 🔨 — (Conditional) Add `vitest.config.ts` to `tsconfig.scripts.json` include

- **Skip if absent:** Only apply this task if `npm run typecheck:scripts` fails after T-VITEST-002 because `vitest.config.ts` is outside the `include` globs. If `typecheck:scripts` exits 0 without this edit, mark the task as "skipped — pre-condition not met" in the implementation log and move on.

- **Description:** If `npm run typecheck:scripts` fails on the migrated branch because `vitest.config.ts` is not covered by `tsconfig.scripts.json`'s `include` array (which currently covers `scripts/**/*.ts` and `tests/scripts/**/*.test.ts`), append `"vitest.config.ts"` to the `include` array. This is the only sanctioned tsconfig edit per SPEC-VITEST-008. Do NOT add `"vitest/globals"` to `compilerOptions.types`.
- **Satisfies:** REQ-VITEST-009; SPEC-VITEST-008 (conditional edit path).
- **Owner:** dev
- **Depends on:** T-VITEST-002, T-VITEST-006
- **Estimate:** S
- **Definition of done:**
  - [ ] Pre-condition verified: if `npm run typecheck:scripts` passes without this change, task is skipped and skipped status recorded.
  - [ ] If applied: `tsconfig.scripts.json` `include` array contains `"vitest.config.ts"` as the sole new entry.
  - [ ] If applied: `compilerOptions` is untouched — no `types`, `typeRoots`, or `skipLibCheck` change.
  - [ ] `npm run typecheck:scripts` exits 0 after the edit (or after confirming skip).
  - [ ] `"vitest/globals"` is NOT present anywhere in `tsconfig.scripts.json`.

---

### T-VITEST-009 🔨 — Verify `scripts/lib/tasks.ts` and `scripts/lib/runner.ts` are unchanged

- **Description:** Confirm both files are byte-identical to HEAD (no edits from this PR). Specifically verify: `checkTasks` contains the `test:scripts` entry with `label: "Script unit tests"` and `command: ["npm", "run", "test:scripts"]` in unchanged position; `fastCheckTasks` still contains `"test:scripts"`; no entry added, removed, or reordered. `runner.ts` `commandInvocation` handles `npm`/`npm.cmd` on Windows unchanged. If any dev agent touched either file, revert and document in implementation log.
- **Satisfies:** REQ-VITEST-006, REQ-VITEST-010; SPEC-VITEST-009, SPEC-VITEST-010; D1.
- **Owner:** dev
- **Depends on:** T-VITEST-006
- **Estimate:** S
- **Definition of done:**
  - [x] `git diff HEAD -- scripts/lib/tasks.ts` produces no output (byte-identical to pre-migration HEAD).
  - [x] `git diff HEAD -- scripts/lib/runner.ts` produces no output.
  - [x] The `checkTasks` array entry for `test:scripts` has `label: "Script unit tests"` and `command: ["npm", "run", "test:scripts"]` in unchanged position.
  - [x] `fastCheckTasks` still includes `"test:scripts"`.
  - [x] `npm run verify` completes the `test:scripts` stage successfully (using `tasks.ts` dispatch).

---

### T-VITEST-010 🔨 — Update `tools/automation-registry.yml` purpose text

- **Description:** Edit the `purpose` field of entries `script:test` and `script:test-scripts` in `tools/automation-registry.yml` per SPEC-VITEST-011 (add the Vitest qualifier and filter-forwarding note). All structural fields (`id`, `kind`, `command`, `path`, `read_only`, `safe_to_run_locally`, `emits_json`, `used_by`, `rerun_command`) MUST remain byte-identical to HEAD. Run `npm run check:automation-registry` and `npm run check:workflow-docs` to confirm they exit 0.
- **Satisfies:** REQ-VITEST-007; SPEC-VITEST-011; D1.
- **Owner:** dev
- **Depends on:** T-VITEST-004
- **Estimate:** S
- **Definition of done:**
  - [x] `script:test` `purpose` updated to include `(Vitest-backed)` qualifier.
  - [x] `script:test-scripts` `purpose` updated to include `via Vitest (file-path or -t name filter forwarded)`.
  - [x] All other fields for both entries are byte-identical to HEAD.
  - [x] No new registry entries added.
  - [x] `npm run check:automation-registry` exits 0 with no diff.
  - [x] `npm run check:workflow-docs` exits 0.

---

### T-VITEST-011 🔨 — Update JSDoc and regenerate `docs/scripts/test-scripts/README.md`

- **Description:** The JSDoc on `scripts/test-scripts.ts` was updated as part of T-VITEST-004. Run `npm run fix:script-docs` to regenerate `docs/scripts/test-scripts/README.md` from the new JSDoc. Verify `npm run check:script-docs` exits 0 and the generated page no longer describes `node --test`. Commit the regenerated file.
- **Satisfies:** REQ-VITEST-008; SPEC-VITEST-012; mitigates RISK-VITEST-008.
- **Owner:** dev
- **Depends on:** T-VITEST-004
- **Estimate:** S
- **Definition of done:**
  - [x] `npm run fix:script-docs` runs without error.
  - [x] `docs/scripts/test-scripts/README.md` is regenerated and committed.
  - [x] Regenerated page does NOT contain references to `node --test` for the `test-scripts` entry.
  - [x] Page contains description of the Vitest-forwarder behaviour (at minimum the JSDoc summary).
  - [x] `npm run check:script-docs` exits 0.
  - [x] Frontmatter (`title`, `folder`, `description`, `entry_point: true`) preserved by the typedoc-plugin-markdown output.

---

### T-VITEST-012 📚 — Update human-authored docs: `docs/verify-gate.md`, `docs/pr-ci-gate.md`, `scripts/README.md`

- **Description:** Apply the textual edits from SPEC-VITEST-013 to the three always-required human docs: (1) `docs/verify-gate.md` — append Vitest qualifier and single-file / name-filter example commands to the paragraph describing `npm run verify`. (2) `docs/pr-ci-gate.md` — add one-line Vitest note where `test:scripts` is mentioned + filter-syntax example. (3) `scripts/README.md` — replace "wraps `node --test`" wording with "thin forwarder to Vitest's CLI"; list three contributor commands. Forbidden: documenting watch mode, coverage, or browser env; removing references to `npm run verify` or `npm run check:fast`.
- **Satisfies:** REQ-VITEST-008; SPEC-VITEST-013.
- **Owner:** dev
- **Depends on:** T-VITEST-004
- **Estimate:** S
- **Definition of done:**
  - [x] `docs/verify-gate.md` mentions Vitest and includes the single-file and name-filter command forms.
  - [x] `docs/pr-ci-gate.md` notes "Backed by Vitest" and shows a filter-syntax example where `test:scripts` appears.
  - [x] `scripts/README.md` describes `test-scripts.ts` as a "thin forwarder to Vitest's CLI" and lists all three contributor commands (full / single-file / name-filter).
  - [x] None of the updated docs mention `node --test` in the context of script tests.
  - [x] References to `npm run verify` and `npm run check:fast` are preserved in each file.
  - [x] `rg -i "vitest" docs/verify-gate.md docs/pr-ci-gate.md scripts/README.md` returns at least one match per file.
  - [x] `npm run check:fast` exits 0 (generated-doc check not broken by human-doc changes).

---

### T-VITEST-013 📚 — (Conditional) Update `docs/scripts/README.md` and `tests/scripts/README.md` if they mention `node --test`

- **Skip if absent:** Check both files at HEAD. If neither references `node --test` for script tests (or if the file does not exist), mark as "skipped — pre-condition not met" in the implementation log. Apply only the relevant sub-tasks where the condition is met.

- **Description:** (a) `docs/scripts/README.md` — if it mentions `node --test` for the `test-scripts` entry, update to "Vitest". (b) `tests/scripts/README.md` — if it exists and contains the old import pattern (`import test from "node:test"`), update the import example to `import { test } from "vitest"` and add the three contributor commands per SPEC-VITEST-013.
- **Satisfies:** REQ-VITEST-008; SPEC-VITEST-013 (`docs/scripts/README.md` and `tests/scripts/README.md` clauses).
- **Owner:** dev
- **Depends on:** T-VITEST-012
- **Estimate:** S
- **Definition of done:**
  - [ ] Pre-condition checked: if neither file has `node --test` references and `tests/scripts/README.md` does not exist, task is skipped and status recorded.
  - [ ] If `docs/scripts/README.md` is edited: `node --test` reference removed; Vitest reference present.
  - [ ] If `tests/scripts/README.md` is edited: import-pattern example updated to `import { test } from "vitest"`; three contributor commands added.
  - [ ] `npm run check:fast` exits 0 after any edits.

---

### T-VITEST-014 🧪 — Verify all quality gates: automation-registry, workflow-docs, typecheck, script-docs, verify

- **Description:** Execute the full battery of deterministic checks on the migrated branch to confirm no quality gate has been weakened. Checks: `npm run check:automation-registry`, `npm run check:workflow-docs`, `npm run typecheck:scripts`, `npm run check:script-docs`, `npm run check:fast`, and finally `npm run verify`. Diff `scripts/lib/tasks.ts` `checkTasks` length pre vs post to confirm no entry was removed. Verify the net check count is unchanged.
- **Satisfies:** REQ-VITEST-006, REQ-VITEST-007, REQ-VITEST-009, REQ-VITEST-010; TEST-VITEST-007, TEST-VITEST-007b, TEST-VITEST-008, TEST-VITEST-009, TEST-VITEST-010.
- **Owner:** qa
- **Depends on:** T-VITEST-007, T-VITEST-008, T-VITEST-009, T-VITEST-010, T-VITEST-011, T-VITEST-012, T-VITEST-013
- **Estimate:** M
- **Definition of done:**
  - [ ] `npm run check:automation-registry` exits 0 (no diff).
  - [ ] `npm run check:workflow-docs` exits 0.
  - [ ] `npm run typecheck:scripts` exits 0.
  - [ ] `npm run check:script-docs` exits 0.
  - [ ] `npm run check:fast` exits 0 (all fast-gate checks pass).
  - [ ] `npm run verify` exits 0 (full gate — includes test:scripts via Vitest, all checks).
  - [ ] `checkTasks` length in `scripts/lib/tasks.ts` is identical to pre-migration HEAD (net count unchanged; REQ-VITEST-010).
  - [ ] `rg -i "vitest" docs/verify-gate.md docs/pr-ci-gate.md scripts/README.md` returns ≥ 1 match per file (TEST-VITEST-008b).
  - [ ] TEST-VITEST-NFR-003 noted: CI matrix enforces Node ≥ 20 (no task action required; engines field unchanged; documented in test-report.md).

---

### T-VITEST-015 🧪 — Produce `specs/adopt-vitest/test-report.md`

- **Description:** Compile the complete test report: pre-migration baseline vs post-migration results for all TEST-VITEST-* IDs (automated and manual), NFR measurements (wall time, stability loop, Node compat, single config file, filter ergonomics), and manual edge-case observations for TEST-VITEST-EDGE-006 and EDGE-007 (recorded as manual verification results, NOT invented CI fixtures). Reference the test plan (T-VITEST-003) for each ID. Mark each test as PASS, FAIL, or SKIP with evidence.
- **Satisfies:** REQ-VITEST-001..010, NFR-VITEST-001..005; all TEST-VITEST-* IDs; EC-VITEST-006, EC-VITEST-007.
- **Owner:** qa
- **Depends on:** T-VITEST-014
- **Estimate:** M
- **Definition of done:**
  - [ ] `specs/adopt-vitest/test-report.md` exists and is committed.
  - [ ] Every TEST-VITEST-* ID from the test plan appears with a PASS / FAIL / SKIP verdict and evidence (command output excerpt or manual observation note).
  - [ ] Pre-migration baseline recorded: file count, test count, failure count, skip count, wall time.
  - [ ] Post-migration results recorded: same metrics post-migration.
  - [ ] NFR-VITEST-001: post-migration wall time ≤ baseline + 25 % (or escalation noted if breached).
  - [ ] NFR-VITEST-002: 10-run stability confirmed (all green) or flake noted and escalated.
  - [ ] TEST-VITEST-EDGE-006 and EDGE-007 appear as manual verification results (not automated).
  - [ ] No TEST-VITEST-* ID is absent from the report.

---

### T-VITEST-016 🚀 — Reviewer placeholder (Stage 9)

- **Description:** Stage 9 review of the migrate-to-vitest PR. Review artifacts against the traceability matrix, verify design adherence, check no quality gate weakened, confirm REQ-VITEST-010 (zero checks disabled). Produce `specs/adopt-vitest/review.md` and `specs/adopt-vitest/traceability.md`.
- **Satisfies:** REQ-VITEST-001..010, NFR-VITEST-001..005 (end-to-end review).
- **Owner:** reviewer
- **Depends on:** T-VITEST-015
- **Estimate:** M
- **Definition of done:**
  - [ ] `specs/adopt-vitest/review.md` produced: verdict (PASS / PASS-WITH-NOTES / FAIL) + findings if any.
  - [ ] `specs/adopt-vitest/traceability.md` produced: every REQ-VITEST-* chains to ≥ 1 SPEC-VITEST-* and ≥ 1 TEST-VITEST-*.
  - [ ] No critical (S1/S2) findings left open.
  - [ ] Constitution check passes (spec-driven, no silent deviations, no quality-gate weakening).
  - [ ] Brand review not triggered (no changes to `sites/`, HTML/CSS).

---

### T-VITEST-017 🚀 — Release-manager placeholder (Stage 10)

- **Description:** Stage 10 release preparation. Author `specs/adopt-vitest/release-notes.md` covering the Vitest adoption, contributor commands, downstream-fork migration instruction (per-file import swap from SPEC-VITEST-006), semver bump rationale (minor), and rollback plan. Update `sites/index.html` if/where applicable (per AGENTS.md "keep a product page alive"). Confirm `npm run verify` green on the merge candidate. Open the PR or confirm merge readiness.
- **Satisfies:** REQ-VITEST-001..010 (release readiness check); SPEC-VITEST-006 (downstream migration note).
- **Owner:** release-manager
- **Depends on:** T-VITEST-016
- **Estimate:** M
- **Definition of done:**
  - [ ] `specs/adopt-vitest/release-notes.md` produced.
  - [ ] Release notes include: summary of changes, contributor commands for the new ergonomics, downstream-fork migration step (SPEC-VITEST-006 import swap), semver bump (minor), known limitations, rollback plan (revert the PR).
  - [ ] `sites/index.html` reviewed: updated if Vitest adoption is a user-visible capability change; otherwise explicitly marked unaffected.
  - [ ] `npm run verify` green on the merge candidate branch.
  - [ ] PR body links issue #295, includes pre/post baseline comparison and contributor command examples.

---

### T-VITEST-018 🚀 — Retrospective placeholder (Stage 11)

- **Description:** Stage 11 retrospective on the adopt-vitest feature. Produce `specs/adopt-vitest/retrospective.md` per the quality framework: what worked / what didn't / what to change, each with an owner; spec-adherence assessed; lessons fed back as proposed amendments.
- **Satisfies:** — (process learning stage; no functional REQ).
- **Owner:** retrospective
- **Depends on:** T-VITEST-017
- **Estimate:** S
- **Definition of done:**
  - [ ] `specs/adopt-vitest/retrospective.md` produced.
  - [ ] "What worked" section present with ≥ 1 item.
  - [ ] "What didn't" section present (may be empty — must be explicitly noted as empty).
  - [ ] "What to change" section proposes ≥ 1 amendment to templates, agents, or constitution, or explicitly states none warranted.
  - [ ] Spec-adherence assessed (did implementation drift from spec? if so, how was it resolved?).

---

## Dependency graph

```mermaid
graph TD
  T001["T-VITEST-001<br/>Install vitest dep"]
  T002["T-VITEST-002<br/>Add vitest.config.ts"]
  T003["T-VITEST-003<br/>QA: test plan"]
  T004["T-VITEST-004<br/>Rewrite wrapper"]
  T005["T-VITEST-005<br/>QA: pre-migration wrapper check"]
  T006["T-VITEST-006<br/>Atomic import swap (28 files)"]
  T007["T-VITEST-007<br/>QA: full suite passes"]
  T008["T-VITEST-008<br/>Conditional tsconfig edit"]
  T009["T-VITEST-009<br/>Verify tasks.ts + runner.ts unchanged"]
  T010["T-VITEST-010<br/>Update automation-registry.yml"]
  T011["T-VITEST-011<br/>JSDoc regen + fix:script-docs"]
  T012["T-VITEST-012<br/>Human docs update"]
  T013["T-VITEST-013<br/>Conditional README edits"]
  T014["T-VITEST-014<br/>QA: full gate check"]
  T015["T-VITEST-015<br/>QA: test-report.md"]
  T016["T-VITEST-016<br/>Reviewer (Stage 9)"]
  T017["T-VITEST-017<br/>Release-manager (Stage 10)"]
  T018["T-VITEST-018<br/>Retrospective (Stage 11)"]

  T001 --> T002
  T001 --> T004
  T002 --> T003
  T002 --> T004
  T002 --> T008
  T004 --> T005
  T004 --> T010
  T004 --> T011
  T004 --> T012
  T005 --> T006
  T006 --> T007
  T006 --> T008
  T006 --> T009
  T007 --> T014
  T008 --> T014
  T009 --> T014
  T010 --> T014
  T011 --> T014
  T012 --> T013
  T013 --> T014
  T014 --> T015
  T015 --> T016
  T016 --> T017
  T017 --> T018
```

---

## Parallelisable batches

After the initial two sequential tasks (T-VITEST-001 → T-VITEST-002), the following work can proceed in parallel once their dependencies are met:

**Batch A — after T-VITEST-001 and T-VITEST-002:**
- T-VITEST-003 (QA: test plan) — depends only on T-VITEST-001 and T-VITEST-002.
- T-VITEST-004 (wrapper rewrite) — depends on T-VITEST-001 and T-VITEST-002.

**Batch B — after T-VITEST-004:**
The following four tasks are independent of each other and can run in parallel after T-VITEST-004 is complete:
- T-VITEST-010 (registry update) — no dependency on T-VITEST-005/006.
- T-VITEST-011 (JSDoc regen) — no dependency on T-VITEST-005/006.
- T-VITEST-012 (human docs) — no dependency on T-VITEST-005/006.
- T-VITEST-005 (QA: pre-migration wrapper check) — prerequisite for T-VITEST-006.

**Batch C — after T-VITEST-006 (atomic import swap):**
- T-VITEST-007 (QA: full suite) — unblocks T-VITEST-014.
- T-VITEST-008 (conditional tsconfig edit) — unblocks T-VITEST-014.
- T-VITEST-009 (verify tasks.ts/runner.ts) — unblocks T-VITEST-014.
- T-VITEST-013 (conditional README edits) depends on T-VITEST-012 (from Batch B).

**Batch D — T-VITEST-014 is the convergence point:** all Batch B and Batch C tasks must complete before T-VITEST-014 runs. T-VITEST-014 → T-VITEST-015 → T-VITEST-016 → T-VITEST-017 → T-VITEST-018 are sequential thereafter.

---

## Critical path

```
T-VITEST-001 → T-VITEST-002 → T-VITEST-004 → T-VITEST-005 → T-VITEST-006
→ T-VITEST-007 → T-VITEST-014 → T-VITEST-015 → T-VITEST-016 → T-VITEST-017 → T-VITEST-018
```

The atomic import swap (T-VITEST-006) is the longest single dev task and the migration's hardest gate — if any of the 28 files is missed, Vitest discovery silently drops tests. The convergence gate (T-VITEST-014) is the second critical point: all parallel tracks must merge here before proceeding to the test report.

---

## Open clarifications

None new surfaced during task decomposition. The three previously resolved CLARs (CLAR-VITEST-001/002/003) are closed. The dev agent MUST escalate via a new `CLAR-VITEST-NNN` in `workflow-state.md` before changing test semantics if any of the following is discovered during implementation:

- Any test file uses `node:test` features beyond `test()` — e.g. `t.test()` nesting, `t.diagnostic()`, `before`/`after` hooks from the test argument.
- Vitest's `.js`→`.ts` resolution fails for any import in `tests/scripts/`.
- NFR-VITEST-001 (wall time ≤ baseline + 25 %) is breached after T-VITEST-006.

---

## Quality gate

- [x] Each task ≤ ~½ day (S or M estimate; no L).
- [x] Each task has a stable ID (`T-VITEST-NNN`).
- [x] Each task references ≥ 1 requirement ID and ≥ 1 spec item (or is a process placeholder).
- [x] Dependencies explicit (see dependency graph).
- [x] Each task has a Definition of Done with testable checklist items.
- [x] TDD ordering: QA test-plan task (T-VITEST-003) precedes implementation tasks; QA verification tasks (T-VITEST-005, T-VITEST-007, T-VITEST-014, T-VITEST-015) gate each implementation milestone.
- [x] Owner assigned per task.
- [x] Conditional tasks marked with "skip if absent" and pre-condition verification step in their DoD.
- [x] Atomic commit constraint for T-VITEST-006 documented.
- [x] Manual-only edge cases (TEST-VITEST-EDGE-006/007) not assigned CI fixture tasks.
- [x] EC-VITEST-003 (`passWithNoTests` stays OFF) — no task added to flip it.
- [x] CI matrix: no Node-20.6 lane task added; engines field already enforces ≥ 20.6.
