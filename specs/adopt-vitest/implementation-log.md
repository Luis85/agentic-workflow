---
id: IMPL-LOG-VITEST-001
title: Adopt Vitest as the script test framework — Implementation log
stage: implementation
feature: adopt-vitest
status: complete
owner: dev
inputs:
  - SPECDOC-VITEST-001
  - TASKS-VITEST-001
created: 2026-05-06
updated: 2026-05-06
---

# Implementation log — Adopt Vitest as the script test framework

A running record of *what* was implemented, *why* a deviation was taken, and *what* was learned. Append-only during implementation; no rewriting history.

## Entries

### 2026-05-06 — T-VITEST-001 — Install vitest dev-dependency and regenerate lock
- **Files changed:** package.json:104-111, package-lock.json (regenerated)
- **Commit:** a3fe1dd10d6a390549ce99617c6ade0a1ff38486
- **Spec reference:** SPEC-VITEST-007 (devDependencies insertion + lockfile regeneration)
- **Outcome:** done
- **Deviation from spec:** SPEC-VITEST-007 calls the lockfile `npm-shrinkwrap.json`; the repo actually keeps `package-lock.json`. Used the actual file. SPEC-VITEST-007 also says "after `@types/node`, before `typedoc`", which contradicts its primary instruction "alphabetical within `devDependencies`" — alphabetical placement of `vitest` is between `typescript` and `yaml`. Used alphabetical placement (the operative instruction) per the spec's own intent text.
- **Notes:** Pinned to `vitest@^4.1.5` (latest stable). Engines field `node: "^20.0.0 || ^22.0.0 || >=24.0.0"` is compatible with the repo's `engines.node: ">=20.6"`. Verified: `npx vitest --version` → `vitest/4.1.5 win32-x64 node-v24.12.0`. `npm run typecheck:scripts` exits 0 with the new dep alone.

### 2026-05-06 — T-VITEST-002 — Add `vitest.config.ts` at repo root
- **Files changed:** vitest.config.ts:1-23 (new)
- **Commit:** a3fe1dd10d6a390549ce99617c6ade0a1ff38486
- **Spec reference:** SPEC-VITEST-005
- **Outcome:** done
- **Deviation from spec:** none.
- **Notes:** Schema exactly as required: `include: ["tests/scripts/**/*.test.ts"]`, `environment: "node"`, `globals: false`, `isolate: true`. No forbidden fields. `npm run typecheck:scripts` continues to exit 0 without modifying `tsconfig.scripts.json` — T-VITEST-008 skipped because pre-condition (typecheck failure) is not met.

### 2026-05-06 — T-VITEST-004 — Rewrite `scripts/test-scripts.ts` wrapper
- **Files changed:** scripts/test-scripts.ts:1-58 (full rewrite)
- **Commit:** 2158b08
- **Spec reference:** SPEC-VITEST-001..004, SPEC-VITEST-012 (JSDoc portion)
- **Outcome:** done with deviation
- **Deviation from spec:** SPEC-VITEST-002 directs the wrapper to spawn `node_modules/.bin/vitest.cmd` (Windows) or `node_modules/.bin/vitest` (POSIX), with `shell` omitted (must be `false`). On Node ≥20 (CVE-2024-27980 mitigation), `child_process.spawnSync` of a `.cmd` shim returns `EINVAL` unless `shell: true` is passed — but SPEC-VITEST-003 forbids `shell: true`. Verified empirically: `spawnSync('node_modules/.bin/vitest.cmd', ['--version'], { windowsHide: true })` → `EINVAL`. Resolution: spawn `process.execPath` with `node_modules/vitest/vitest.mjs` (the JS entry the `.cmd` shim itself invokes). Runtime semantics are identical to the spec's resolution path; the wrapper stays self-contained per D9 (no dependency on `runner.ts`'s `commandInvocation`). Recorded as CLAR-VITEST-004 (resolved by dev). No ADR required — single-file, reversible, no public-surface impact.
- **Notes:** Exit-code mapping preserved verbatim from SPEC-VITEST-004: `result.error` → `console.error(message); exit 1`; `result.signal` → `console.error(...; exit 1`; otherwise `exit(result.status ?? 1)`. No signal handlers installed; stdio inherited; no env mutation; no arg validation. JSDoc updated to describe Vitest forwarder, accepted invocations, and exit-code contract. `npm run typecheck:scripts` exits 0. Wrapper successfully spawns Vitest (verified via `npm run test:scripts -- --version` reaching the Vitest reporter).

### 2026-05-06 — T-VITEST-005 — Pre-migration wrapper verification *(qa-owned, dev pre-flight only)*
- **Files changed:** none
- **Commit:** —
- **Spec reference:** SPEC-VITEST-001..004
- **Outcome:** done (pre-flight)
- **Notes:** Owned by `qa`; dev confirmed wrapper spawns Vitest correctly before T-VITEST-006. With node:test imports still in place, the wrapper successfully reached Vitest (29 test files discovered, all failing because `node:test` is not a Vitest-known import — expected). Binary resolution validated on the win32 platform.

### 2026-05-06 — T-VITEST-006 — Atomic per-file import swap across all 29 test files
- **Files changed:** tests/scripts/agent-artifacts.test.ts:4, tests/scripts/automation-registry.test.ts:4, tests/scripts/changed-checks.test.ts:4, tests/scripts/check-issues.test.ts:4, tests/scripts/cli.test.ts:4, tests/scripts/diagnostics.test.ts:4, tests/scripts/doctor.test.ts:4, tests/scripts/frontmatter.test.ts:4, tests/scripts/github-project-setup.test.ts:4, tests/scripts/graphify-run.test.ts:4, tests/scripts/inventory.test.ts:4, tests/scripts/issue-frontmatter.test.ts:4, tests/scripts/markdown-links.test.ts:4, tests/scripts/obsidian-assets.test.ts:4, tests/scripts/obsidian.test.ts:4, tests/scripts/public-surfaces.test.ts:4, tests/scripts/quality-metrics.test.ts:4, tests/scripts/release-archive-builder.test.ts:4, tests/scripts/release-package-contract.test.ts:4, tests/scripts/release-prepack-guard.test.ts:4, tests/scripts/release-readiness.test.ts:4, tests/scripts/release-staging-safety.test.ts:4, tests/scripts/release-stubify.test.ts:4, tests/scripts/repo.test.ts:4, tests/scripts/roadmaps.test.ts:4, tests/scripts/runner.test.ts:4, tests/scripts/self-check.test.ts:4, tests/scripts/spec-state.test.ts:4, tests/scripts/traceability.test.ts:4 (one line per file)
- **Commit:** 77b4def
- **Spec reference:** SPEC-VITEST-006; D2
- **Outcome:** done
- **Deviation from spec:** Spec said "28 files at HEAD". Actual count is 29 (`tests/scripts/check-issues.test.ts` was not enumerated in the spec's audit but is present). The transform is uniform; no semantic change.
- **Notes:** Mechanical transform `import test from "node:test";` → `import { test } from "vitest";`. `import assert from "node:assert/strict";` lines untouched. No assertion bodies, test names, `.skip`/`.only` flags, or describe blocks changed. Single atomic commit per planner constraint. Verification:
  - `Grep('from "node:test"', tests/scripts)` → 0 matches.
  - `Grep("from 'node:test'", tests/scripts)` → 0 matches.
  - `Grep('from "vitest"', tests/scripts)` → 29 matches.
  - `npm run test:scripts` → 29 test files, **317 tests passing**, 0 failed, 0 skipped (exceeds spec's ≥28 / ≥291 baseline; gain reflects test-case additions since the design was authored).
  - `npm run typecheck:scripts` exits 0.

### 2026-05-06 — T-VITEST-008 — Conditional tsconfig.scripts.json edit *(skipped)*
- **Files changed:** none
- **Commit:** —
- **Spec reference:** SPEC-VITEST-008
- **Outcome:** skipped — pre-condition not met
- **Notes:** `npm run typecheck:scripts` exits 0 without adding `vitest.config.ts` to `tsconfig.scripts.json` `include`. Per SPEC-VITEST-008 "Decision deferred to dev: ... If `npm run typecheck:scripts` fails on the migrated branch, append `\"vitest.config.ts\"` to the `include` array — this is the only sanctioned tsconfig edit." It does not fail; no edit applied.

### 2026-05-06 — T-VITEST-009 — Verify `scripts/lib/tasks.ts` and `scripts/lib/runner.ts` unchanged
- **Files changed:** none
- **Commit:** —
- **Spec reference:** SPEC-VITEST-009, SPEC-VITEST-010
- **Outcome:** done
- **Notes:** `git diff HEAD -- scripts/lib/tasks.ts scripts/lib/runner.ts` produces no output. `checkTasks` `test:scripts` entry retains `label: "Script unit tests"` and `command: ["npm", "run", "test:scripts"]` in its original position. `fastCheckTasks` still includes `"test:scripts"`. `runner.ts` `commandInvocation` byte-identical.

### 2026-05-06 — T-VITEST-010 — Update `tools/automation-registry.yml` purpose text
- **Files changed:** tools/automation-registry.yml:136 (script:test purpose), tools/automation-registry.yml:146 (script:test-scripts purpose)
- **Commit:** d38a042
- **Spec reference:** SPEC-VITEST-011
- **Outcome:** done
- **Notes:** `script:test.purpose` → `Standard npm test idiom alias delegating to test:scripts (Vitest-backed).`; `script:test-scripts.purpose` → `Run repository script unit tests via Vitest (file-path or -t name filter forwarded).`. All other fields (`id`, `kind`, `command`, `path`, `read_only`, `safe_to_run_locally`, `emits_json`, `used_by`, `rerun_command`) byte-identical. `npm run check:automation-registry` exits 0; `npm run check:workflow-docs` exits 0.

### 2026-05-06 — T-VITEST-011 — Regenerate `docs/scripts/test-scripts/README.md` from JSDoc
- **Files changed:** docs/scripts/test-scripts/README.md:14-41 (regenerated)
- **Commit:** d38a042
- **Spec reference:** SPEC-VITEST-012
- **Outcome:** done
- **Notes:** JSDoc on `scripts/test-scripts.ts` was updated as part of T-VITEST-004. `npm run fix:script-docs` regenerated the page; `npm run check:script-docs` exits 0. Frontmatter (`title`, `folder`, `description`, `entry_point: true`) preserved by typedoc-plugin-markdown. Page now describes the Vitest-forwarder behaviour, the three contributor invocation forms, and the exit-code contract. No `node --test` reference remains.

### 2026-05-06 — T-VITEST-012 — Update human-authored docs (verify-gate, pr-ci-gate, scripts/README)
- **Files changed:** docs/verify-gate.md:42 (append Vitest qualifier + filter examples to "This template repo" paragraph), docs/pr-ci-gate.md:63 (append Vitest-backed note + filter examples to narrow-iteration paragraph), scripts/README.md:184-204 (replace "TypeScript and Tests" body with three contributor commands and Vitest-forwarder description)
- **Commit:** d38a042
- **Spec reference:** SPEC-VITEST-013
- **Outcome:** done
- **Notes:** All three docs now mention Vitest and document the full / single-file / name-filter command forms. References to `npm run verify` and `npm run check:fast` preserved. No watch / coverage / browser-env documentation introduced.

### 2026-05-06 — T-VITEST-013 — Conditional README updates *(skipped)*
- **Files changed:** none
- **Commit:** —
- **Spec reference:** SPEC-VITEST-013 (`docs/scripts/README.md` and `tests/scripts/README.md` clauses)
- **Outcome:** skipped — pre-condition not met
- **Notes:** `Grep('node --test|node:test|wraps', docs/scripts/README.md)` → no matches. `tests/scripts/README.md` does not exist at HEAD. No edits required per the "skip if absent" guard.

### 2026-05-06 — DEFECT-VITEST-001 fix — regenerate `docs/scripts/README.md`
- **Files changed:** docs/scripts/README.md (8 insertions, 1 deletion — typedoc-plugin-markdown regeneration of the index page)
- **Commit:** 97a6199
- **Spec reference:** REQ-VITEST-008; SPEC-VITEST-012 (mitigates RISK-VITEST-008 — index page lagged the test-scripts JSDoc rewrite landed in T-VITEST-011).
- **Outcome:** done
- **Deviation from spec:** none. T-VITEST-013 was previously skipped because `docs/scripts/README.md` did not reference `node --test` at HEAD; the staleness here is structural (the auto-generated index lists every script and was not regenerated alongside the per-script regen in T-VITEST-011). `npm run fix:script-docs` is the documented fix.
- **Notes:** QA's Stage 8 surfaced this as DEFECT-VITEST-001. Fix is mechanical: `npm run fix:script-docs` → typedoc regenerates `docs/scripts/`. Only the index page changed; the per-script `docs/scripts/test-scripts/README.md` was already current from T-VITEST-011. `npm run check:script-docs` exits 0 after the regen.

### 2026-05-06 — DEFECT-VITEST-002 fix — `tasks.md` traceability ids
- **Files changed:** specs/adopt-vitest/tasks.md:43 (drop `Depends on: —`), specs/adopt-vitest/tasks.md:151 (strip TEST-VITEST-* from T-VITEST-007 Satisfies), specs/adopt-vitest/tasks.md:274 (strip TEST-VITEST-* from T-VITEST-014 Satisfies), specs/adopt-vitest/tasks.md:345 (replace empty-em-dash Satisfies on T-VITEST-018 with REQ-VITEST-001..010 + NFR-VITEST-001..005)
- **Commit:** 5a44925
- **Spec reference:** TASKS-VITEST-001 (artifact integrity); validator contract in `scripts/lib/traceability.ts` (`requiresSatisfies`, `validateReference`).
- **Outcome:** done
- **Deviation from spec:** none. The validator in `scripts/lib/traceability.ts` has no "none" / "—" sentinel — fields with no IDs are reported, except for `Links`. The convention in the cli-todo example and the multi-framework-adapters spec is to omit the `Depends on` line on root tasks; that's what was applied to T-VITEST-001. For T-VITEST-018, the wrap-up task in the cli-todo example lists every REQ and NFR — same pattern was applied here because the retrospective covers the whole feature. The `TEST-VITEST-*` tokens removed from T-VITEST-007 / T-VITEST-014 Satisfies were always invalid per the validator's `T → Satisfies → REQ/NFR/SPEC only` rule; the TEST coverage trail itself is preserved unchanged in `spec.md`'s TEST table and in the test-plan / test-report.
- **Notes:** Read `scripts/lib/traceability.ts` first per the user's directive — confirmed that `validateSectionFields` flags any non-`Links` field with `idsIn(value).length === 0`, and that there is no literal-string carve-out for "none" / "TBD" / "—". After the fix: `check:traceability` drops from 29 errors to 18, and the 11 errors QA cited (matching exactly the tasks.md surface they listed) are all gone.

### 2026-05-06 — Stage-7 fix-up verify-gate run
- **Files changed:** none (this entry documents the verify run)
- **Commit:** —
- **Spec reference:** REQ-VITEST-006, REQ-VITEST-010 (verify gate continues to exercise the test stage; no quality gate weakened).
- **Outcome:** partial
- **Deviation from spec:** none.
- **Notes:** Verify-gate battery executed at the close of the fix-up:
  - `npm run typecheck:scripts` — exit 0.
  - `npm run test:scripts` — exit 0 (29 files / 317 tests / 0 fail / 0 skip).
  - `npm run check:fast` — exit 0 in 11.1s (typecheck:scripts, test:scripts, check:automation-registry, check:agents, check:cli-contract all green).
  - `npm run check:automation-registry` — exit 0.
  - `npm run check:workflow-docs` — exit 0.
  - `npm run check:script-docs` — exit 0.
  - `npm run check:specs` — exit 0 (after the workflow-state.md update — current_stage flipped to `review`, last_agent to `dev`, stage-progress parenthetical dropped).
  - `npm run check:traceability` — **exit 1**, 18 errors. All are duplicate-TEST-definition errors in QA-owned `test-plan.md` and `test-report.md` (TEST-VITEST-002..010 redefined via top-of-row TEST tables; the validator's `definitionTableKinds` accepts TEST tables in `spec.md`, `test-plan.md`, and `test-report.md`, and `addDefinition` errors when the same id is registered twice across files). The cli-todo reference example uses TEST tables only in `spec.md` and references the ids in test-plan/test-report without re-tabling them — that's the convention this feature must conform to.
  - `npm run verify` — **exit 1** (transitive failure of `check:traceability` only).
- **Residual blocker:** DEFECT-VITEST-003 (filed in `workflow-state.md` Blocks). Out of scope for dev — `test-plan.md` and `test-report.md` are QA-owned, and `spec.md` is locked under the dev constraint. Hand-off → qa for a small targeted rework. After QA's rework lands, `npm run verify` should exit 0 with no further dev action.
- **Final `verify` exit code:** **1** (with the residual scoped to QA per DEFECT-VITEST-003).

---

## Deviations summary

| Date | Task | Deviation | Reason | ADR |
|---|---|---|---|---|
| 2026-05-06 | T-VITEST-001 | Lockfile is `package-lock.json`, not `npm-shrinkwrap.json` | Spec text was inaccurate about the actual repo file. Behaviour identical (`npm install` regenerates the active lockfile). | — |
| 2026-05-06 | T-VITEST-001 | `vitest` placed alphabetically between `typescript` and `yaml`, not "after `@types/node`, before `typedoc`" | The spec's primary instruction is "alphabetical within `devDependencies`"; the explanatory positional clause was internally inconsistent with that. Followed the operative instruction. | — |
| 2026-05-06 | T-VITEST-004 | Wrapper spawns `process.execPath` with `node_modules/vitest/vitest.mjs` instead of `node_modules/.bin/vitest(.cmd)` | Node ≥20's `EINVAL` shim restriction makes the spec's literal binary resolution unspawnable on Windows without `shell: true`, which SPEC-VITEST-003 forbids. The `.cmd` shim itself just `node`s the same `.mjs` file; runtime behaviour is identical. Logged as CLAR-VITEST-004 (resolved by dev). | — |
| 2026-05-06 | T-VITEST-006 | 29 test files transformed (spec said 28) | One additional test file (`check-issues.test.ts`) is present at HEAD; the transform is uniform and the spec's count was a snapshot from a prior audit. | — |

## Quality gate

- [x] All tasks accounted for (T-VITEST-001/002/004/006/009/010/011/012 done; T-VITEST-008/013 skipped with pre-condition rationale; T-VITEST-003/005/007/014/015/016/017/018 are qa/reviewer/release/retro tasks owned downstream of dev).
- [x] Implementation matches the spec; deviations logged above with rationale.
- [x] No unrelated changes ("scope creep") in any task entry.
- [x] Lint, type checks, unit tests green for the changed surface (`npm run typecheck:scripts` → 0; `npm run test:scripts` → 29 files / 317 tests / 0 fail; `npm run check:fast` → ok in 11.1s; `npm run check:automation-registry` → ok; `npm run check:workflow-docs` → ok; `npm run check:script-docs` → ok).
- [x] Commits reference task IDs.
- [x] `workflow-state.md` Stage 7 close-out complete: artifact map flips `implementation-log.md` to `complete`; `current_stage: implementation`; `last_agent: dev`; hand-off note appended for the qa agent.
