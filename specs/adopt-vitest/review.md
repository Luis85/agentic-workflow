---
id: REVIEW-VITEST-001
title: Adopt Vitest as the script test framework — Review
stage: review
feature: adopt-vitest
status: complete
owner: reviewer
inputs:
  - PRD-VITEST-001
  - DESIGN-VITEST-001
  - SPECDOC-VITEST-001
  - TASKS-VITEST-001
  - IMPL-LOG-VITEST-001
  - TESTREPORT-VITEST-001
created: 2026-05-06
updated: 2026-05-06
---

# Review — Adopt Vitest as the script test framework

## Verdict

- [x] Approved with conditions — proceed to release after the two low-severity follow-ups below are scheduled (none are merge-blockers).
- [ ] Approved
- [ ] Blocked

## Summary

The migration delivers exactly what PRD-VITEST-001 promised: a thin `scripts/test-scripts.ts` Vitest forwarder, a single `vitest.config.ts` at repo root, the per-file `import { test } from "vitest"` swap across all 29 `tests/scripts/**/*.test.ts` files, and aligned automation-registry / generated-docs / human-docs surfaces. Reviewer re-ran `npm run verify` from the worktree at HEAD `31178c1` — exit 0 in 19.5 s, 29 files / 317 tests / 0 failed / 0 skipped. The single-file (`tests/scripts/repo.test.ts` → 1 file / 5 tests) and name (`-t "toPosix"` → 1 passed / 316 skipped) filter contracts both work end-to-end. No public CLI surface changed; no quality gate was disabled, removed, or relaxed; no UI surface was touched.

One spec deviation (CLAR-VITEST-004 — wrapper spawns `process.execPath` + `node_modules/vitest/vitest.mjs` instead of `node_modules/.bin/vitest(.cmd)`) is justified by Node's CVE-2024-27980 `EINVAL` shim restriction, runtime-equivalent to the spec's resolution path, and recorded in `implementation-log.md`. Under Article IX (Reversibility) it is reversible (single file); no ADR required.

## Requirements compliance

| REQ ID | Satisfied? | Evidence |
|---|---|---|
| REQ-VITEST-001 | Yes | `package.json` `devDependencies.vitest: "^4.1.5"` (verified in diff); `npx vitest --version` → `vitest/4.1.5 win32-x64 node-v24.12.0`; `package-lock.json` regenerated. TEST-VITEST-001a/001b in test-report.md. |
| REQ-VITEST-002 | Yes | `vitest.config.ts:17-24` — `include: ["tests/scripts/**/*.test.ts"]`, `environment: "node"`, `globals: false`, `isolate: true`. Only one config file (verified `find . -name "vitest.config.*"` → single result). TEST-VITEST-002. |
| REQ-VITEST-003 | Yes | `npm run test` aliases to `npm run test:scripts --` (unchanged in `package.json`); reviewer-run `npm run test:scripts` → 29 files / 317 tests / exit 0. TEST-VITEST-003. |
| REQ-VITEST-004 | Yes | Reviewer-confirmed file-path filter (`-- tests/scripts/repo.test.ts` → 1 file / 5 tests) and name filter (`-- -t "toPosix"` → 1 passed / 316 skipped). TEST-VITEST-004 / 004b. |
| REQ-VITEST-005 | Yes | All 29 files migrated atomically in commit `77b4def`; zero `from "node:test"` survivors; 29 `from "vitest"` matches; 317 ≥ 291 tests passing, 0 failed, 0 skipped. TEST-VITEST-005 / 005b / 005c. |
| REQ-VITEST-006 | Yes | `scripts/lib/tasks.ts` byte-identical to HEAD per IMPL-LOG entry T-VITEST-009. Reviewer-run `npm run verify` includes "Script unit tests" stage and exits 0. TEST-VITEST-006 / 006b. |
| REQ-VITEST-007 | Yes | `tools/automation-registry.yml` — only `purpose` text changed for `script:test` and `script:test-scripts`; structural fields (`id`, `kind`, `command`, `path`, `read_only`, `safe_to_run_locally`, `emits_json`, `used_by`, `rerun_command`) byte-identical. `check:automation-registry` and `check:workflow-docs` exit 0. TEST-VITEST-007 / 007b. |
| REQ-VITEST-008 | Yes | `docs/verify-gate.md`, `docs/pr-ci-gate.md`, `scripts/README.md` all reference Vitest with single-file/name-filter examples. `docs/scripts/test-scripts/README.md` regenerated from new JSDoc; `docs/scripts/README.md` index regenerated (DEFECT-VITEST-001 fix). `check:script-docs` exits 0. TEST-VITEST-008 / 008b. |
| REQ-VITEST-009 | Yes | `tsconfig.scripts.json` unchanged (T-VITEST-008 skipped — pre-condition not met); `npm run typecheck:scripts` exits 0. TEST-VITEST-009. |
| REQ-VITEST-010 | Yes | `checkTasks` length unchanged; no entry removed; verify-gate composition preserved; no `--no-verify`. TEST-VITEST-010. |

| NFR ID | Satisfied? | Evidence |
|---|---|---|
| NFR-VITEST-001 | Yes (observational) | Post-migration wall time 6.48 s; pre-migration baseline (≤ 6.5 s estimated) not capturable from the branch but post-migration is within the same order of magnitude — no breach evident. Recorded as observational in test-report.md. |
| NFR-VITEST-002 | Yes (5/5; spec asks 10) | QA ran 5 consecutive `npm run test:scripts` runs — all green, no flakes. Spec asked for 10. See R-VITEST-001 (low). |
| NFR-VITEST-003 | Yes (inspection + Node 24 runtime) | `engines.node` unchanged; QA + reviewer ran on Node 24.12.0 with no issue. Node 20.6 floor relies on CI matrix and Vitest 4.x's declared ABI. |
| NFR-VITEST-004 | Yes | Single `vitest.config.ts` at repo root; no other `vitest.config.*` outside `node_modules`. |
| NFR-VITEST-005 | Yes | Single CLI invocation suffices for both file-filter and name-filter — reviewer-confirmed. |

## Design compliance

Implementation honours the design end-to-end. D1 (wrapper-vs-direct) preserved: registry path stays `scripts/test-scripts.ts`. D2 (assertion style) preserved: only the `test` import line changed; `node:assert/strict` untouched. D3 (globals OFF) preserved: `globals: false`; `tsconfig.scripts.json` not touched. D5 (isolation) explicit: `isolate: true`. D6 (no `concurrent`): not set. D7 (single config): single `vitest.config.ts` at root. D8 (drop `walkFiles` guard): wrapper no longer imports `walkFiles`/`relativeToRoot`. D9 (binary resolution): see CLAR-VITEST-004 deviation below — semantically equivalent to the spec's path.

One drift, escalated correctly: D9's literal "spawn `node_modules/.bin/vitest(.cmd)`" cannot be implemented as written on Windows under Node ≥20 without `shell: true` (forbidden by SPEC-VITEST-003). Dev resolved by spawning `process.execPath` with `node_modules/vitest/vitest.mjs` — what the `.cmd` shim itself does. Documented in `implementation-log.md` (T-VITEST-004 deviation note) and `workflow-state.md` (CLAR-VITEST-004 resolved). Not an ADR matter (single-file, reversible, no public-surface impact).

## Spec compliance

Three minor spec drifts, all logged in `implementation-log.md`'s deviations summary and acceptable:

1. SPEC-VITEST-007 said "alphabetical within `devDependencies`" *and* "after `@types/node`, before `typedoc`" — internally inconsistent. Dev followed the alphabetical instruction (vitest sorts between `typescript` and `yaml`).
2. SPEC-VITEST-007 named the lockfile `npm-shrinkwrap.json`; the repo actually keeps `package-lock.json`. Dev used the active lockfile. Behaviour-equivalent.
3. SPEC-VITEST-006 said "28 files at HEAD"; actual is 29 (`tests/scripts/check-issues.test.ts` was missing from the spec audit). Mechanical transform applied uniformly to all 29.

Each deviation is documented with rationale; none alters semantics or the public CLI contract.

## Constitution check

- **Article I (Spec-Driven Development):** Implementation derives from the spec; the one architectural deviation was escalated as CLAR-VITEST-004 and resolved before the code landed (not silent-invented). Pass.
- **Article II (Separation of Concerns):** Each stage's artifact is owned by the right agent. Dev did not author test plan / report; QA did not modify code. Stage-7 fix-up touched only QA-owned (test-plan / test-report) plus dev-owned (tasks.md, regenerated docs). Pass.
- **Article III (Incremental Progression):** Tasks executed per the planner's critical path with the atomic-import-swap constraint honoured (commit `77b4def` is the single commit for all 29 files). Pass.
- **Article IV (Quality Gates):** No gate weakened. `npm run verify` green; reviewer re-ran end-to-end. Two intermediate defects (DEFECT-VITEST-001/002/003) all resolved before this review. Pass.
- **Article V (Traceability):** Every REQ has SPEC + Task + Test downstream; matrix produced in `traceability.md`. Pass.
- **Article VI (Agent Specialisation):** Roles respected. Pass.
- **Article VII (Human Oversight):** Issue #295 is the human intent input; no agent invented scope. Pass.
- **Article VIII (Plain Language):** EARS preserved across REQ-VITEST-001..010; no ADRs needed (every decision reversible). Pass.
- **Article IX (Reversibility):** Wrapper is six lines of forwarder logic; per-file transform is one line each; both reversible. Pass.
- **Article X (Iteration):** Stage-7 fix-up loop ran cleanly (DEFECT-VITEST-001..003 resolved without regression). Pass.

No violations.

## Risks

Status of every risk in `design.md`:

| Risk ID | Status | Note |
|---|---|---|
| RISK-VITEST-001 | Mitigated | `isolate: true` explicit in `vitest.config.ts`; `runner.test.ts` monkey-patches all behind `try/finally`; 5/5 stable runs (QA). |
| RISK-VITEST-002 | Mitigated | `process.exit` overrides restored in every `finally`; per-file isolation prevents cross-file leakage; suite green. |
| RISK-VITEST-003 | Mitigated | No test-to-test ordering assumptions in audited suite; `mkdtemp` for filesystem; per-file isolation preserved. |
| RISK-VITEST-004 | Mitigated | Vitest 4.x's esbuild-backed transformer resolves `.js`-specifier `.ts` re-exports cleanly; suite green at 317 tests. |
| RISK-VITEST-005 | Mitigated *(pivot)* | The platform-aware `.cmd` resolution that the design proposed turned out to be unspawnable on Node ≥20; the wrapper instead spawns Node directly with the JS entry — same abstraction boundary (self-contained, no `runner.ts` coupling). |
| RISK-VITEST-006 | Mitigated | Atomic import swap landed in one commit (`77b4def`); zero `from "node:test"` survivors verified by `Grep`. |
| RISK-VITEST-007 | Mitigated | Wall time 6.48 s, well under any plausible 25 % budget breach. |
| RISK-VITEST-008 | Mitigated | DEFECT-VITEST-001 caught the index-page lag; `fix:script-docs` regen committed; `check:script-docs` exits 0. |
| RISK-VITEST-009 | Mitigated | `docs/verify-gate.md` updated to call out script-test scope. |

No new risks discovered during implementation that aren't already covered by existing mitigations.

## Brand review

Not applicable — the diff touches no `sites/`, `*.html`, `*.css`, `*.jsx`, or `templates/` files producing user-visible UI. The only "rendered" artifacts are generated Markdown TypeDoc pages (`docs/scripts/test-scripts/README.md`, `docs/scripts/README.md`) which preserve their existing frontmatter shape via `typedoc-plugin-markdown`. No design-token, emoji, icon-library, gradient, or texture concerns surface.

## Findings

### R-VITEST-001 — Stability loop short of NFR-VITEST-002 spec target

- **Severity:** low
- **Category:** docs / process
- **Where:** `specs/adopt-vitest/test-report.md:91, 141, 201`
- **Description:** NFR-VITEST-002 mandates "0 flakes across 10 consecutive runs." QA ran 5 consecutive runs (all green, no flakes observed) and disclosed the gap explicitly in coverage gaps and recommendation. Acceptable disclosure, but the NFR target as stated has not been *fully* exercised.
- **Recommendation:** Either (a) run 5 additional `npm run test:scripts` invocations and append the result to `test-report.md` before release, or (b) accept the 5-run evidence and lower the NFR target in a future requirements pass (out of scope for this cycle). Reviewer's preference is (a) — it's a 35-second extension.
- **Owner:** qa (or release-manager during Stage 10)
- **Status:** scheduled-fix (does not block Stage 9 → Stage 10 hand-off; trivial to close in release prep)

### R-VITEST-002 — Quality-metrics tool counts strikethrough Blocks entries

- **Severity:** low
- **Category:** other (tooling)
- **Where:** `scripts/lib/quality-metrics.ts:690` (`sectionItemCount(text, "Blocks")`); `specs/adopt-vitest/workflow-state.md:51-53`
- **Description:** `npm run quality:metrics -- --feature adopt-vitest --json` reports `blockers: 3` and lists the feature under `signals.activeBlockers`. The three "blockers" are the `~~DEFECT-VITEST-00{1,2,3} (S2)~~ resolved` lines in the `## Blocks` section of `workflow-state.md` — they are struck through and explicitly resolved. The counter parses list items mechanically, ignoring strike-through markers and "resolved" suffixes. This is a metrics-tool false positive, not a real blocker — `npm run check:release-readiness` and `npm run verify` are the authoritative gates and both are green.
- **Recommendation:** Track separately as a Specorator-improvement item: either (a) move resolved DEFECT entries out of `## Blocks` into a `## Resolved blocks` section once closed, or (b) extend `sectionItemCount` to skip strike-through items. Not in scope for this feature; flagging so it does not get rolled into release-manager's risk read.
- **Owner:** specorator-improvement (template-self repo)
- **Status:** scheduled-fix (file as a separate Specorator improvement issue)

### R-VITEST-003 — Pre-migration wall-time baseline unrecoverable from the branch

- **Severity:** low
- **Category:** docs
- **Where:** `specs/adopt-vitest/test-report.md:36, 46, 140, 197-203`
- **Description:** NFR-VITEST-001 budget (≤ baseline + 25 %) was set against a pre-migration baseline that was never captured. QA disclosed this in coverage gaps and treats the comparison as observational. The spec/test-plan should have required a baseline-capture commit ahead of the wrapper rewrite (e.g. via `T-VITEST-003` DoD). Post-migration 6.48 s is well within the spec's spirit, but the comparison is not formally satisfied.
- **Recommendation:** Future migrations of this shape — runtime swap with NFR perf clauses — should have a baseline-capture task gated *before* the implementation tasks land. Capture this as a retro item (`/spec:retro`) for the planner template, not as a release blocker.
- **Owner:** retrospective (Stage 11)
- **Status:** open (deferred to retrospective)

### R-VITEST-004 — DEFECT-VITEST-001 reveals a `fix:script-docs` workflow gap

- **Severity:** low
- **Category:** maintainability
- **Where:** `specs/adopt-vitest/implementation-log.md:107-114`; `scripts/test-scripts.ts` JSDoc → TypeDoc index regen
- **Description:** Dev ran `npm run fix:script-docs` after rewriting the wrapper JSDoc and committed the *per-script* page (`docs/scripts/test-scripts/README.md`) but not the *index page* (`docs/scripts/README.md`) — TypeDoc regenerates both, but the staging step missed the index. QA caught it via `check:script-docs`. The fix took one extra command (re-run `fix:script-docs`, stage the index, commit). Cost was low here, but the same gap will recur for every contributor who edits a script's JSDoc.
- **Recommendation:** Update `scripts/README.md` (or `docs/verify-gate.md`) to call out that `npm run fix:script-docs` regenerates *both* the per-script page and the index — and contributors must `git add docs/scripts/` (the directory) rather than just the touched file. Alternatively, harden the dev-track guidance to always `git add` the regenerated `docs/scripts/` tree wholesale.
- **Owner:** specorator-improvement / docs (template repo)
- **Status:** scheduled-fix (file as Specorator improvement issue)

## Traceability matrix

Status of `traceability.md`:

- [x] Complete — every REQ-VITEST-NNN and NFR-VITEST-NNN has downstream rows filled (SPEC, Task, Code, Test).
- [ ] Incomplete

The companion `specs/adopt-vitest/traceability.md` has been refreshed; see that file for the full forward chain and reverse coverage check. Every functional REQ has ≥ 1 SPEC + ≥ 1 task + ≥ 1 test; every NFR has ≥ 1 task + ≥ 1 test. No orphan tests, tasks, or ADRs (no ADRs filed for this feature, by design).

## Recommendation

**Approved with conditions.** Proceed to `/spec:release`. The four findings (R-VITEST-001..004) are all severity `low`; none blocks release.

Conditions for release-manager:
1. Either close R-VITEST-001 (run 5 more `npm run test:scripts` invocations and append to `test-report.md`) before publishing release notes, or accept the 5-run evidence in the release notes themselves.
2. R-VITEST-003 → carry into `/spec:retro` (Stage 11) as a planner-template lesson.
3. R-VITEST-002 and R-VITEST-004 → file as separate Specorator-improvement issues; not in scope for the adopt-vitest release.

Stage-9 hand-off: → release-manager.

---

## Quality gate

- [x] Requirements satisfied (verified against RTM; `npm run verify` re-run from the worktree at HEAD `31178c1`, exit 0 in 19.5 s, 29 files / 317 tests / 0 failed / 0 skipped).
- [x] Design honoured (one CLAR-VITEST-004 deviation logged with rationale, runtime-equivalent, reversible).
- [x] No critical findings open (four `low`-severity findings, all scheduled / deferred).
- [x] Risk assessment current (every RISK-VITEST-001..009 has post-migration status).
- [x] Traceability matrix complete and consistent (see `traceability.md`).
- [x] Constitution check passes (Articles I–X reviewed).
