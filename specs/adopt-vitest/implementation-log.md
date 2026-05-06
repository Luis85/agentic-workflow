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
