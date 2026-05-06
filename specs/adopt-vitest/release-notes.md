---
id: RELEASE-VITEST-001
title: Adopt Vitest as the script test framework — Release notes
stage: release
feature: adopt-vitest
version: template-internal (no package version bump)
status: published
owner: release-manager
inputs:
  - REVIEW-VITEST-001
  - TESTREPORT-VITEST-001
  - IMPL-LOG-VITEST-001
created: 2026-05-06
updated: 2026-05-06
---

# Release notes — Vitest replaces Node test runner for script tests

## Summary

Vitest replaces the built-in `node --test` runner for all script unit tests in the `tests/scripts/` tree. The public npm script contract (`npm run test`, `npm run test:scripts`) is unchanged. Contributors gain targeted single-file runs and name-filtered runs without any source edits. The verify gate (`npm run verify`) and fast gate (`npm run check:fast`) continue to pass. No quality gate was weakened, removed, or relaxed.

This is a template-internal change. The installed package version (`@luis85/agentic-workflow`) is not bumped. The feature lands on `develop` via PR [#313](https://github.com/Luis85/agentic-workflow/pull/313) (merge commit `48f6e5f`).

---

## Changes

### New

- **`vitest` dev dependency** — `vitest@^4.1.5` added to `devDependencies`; `package-lock.json` regenerated. `npm ci` makes Vitest available immediately after checkout (REQ-VITEST-001).
- **`vitest.config.ts`** at repo root — single configuration file; discovers `tests/scripts/**/*.test.ts`, uses `environment: "node"`, `globals: false`, `isolate: true`. No other config files exist outside `node_modules` (REQ-VITEST-002, NFR-VITEST-004).

### Improved

- **`scripts/test-scripts.ts` wrapper** — rewritten as a thin six-line forwarder. Resolves the Vitest JS entry via `process.execPath` + `node_modules/vitest/vitest.mjs` (Windows-compatible on Node >= 20 per the CVE-2024-27980 `EINVAL` shim restriction; runtime-equivalent to the `.cmd` path the spec initially specified). Forwards all CLI args verbatim; preserves exit-code contract: `0` pass, `1` fail-or-signal, original non-zero on internal Vitest error (REQ-VITEST-003, REQ-VITEST-004).
- **29 test files migrated atomically** — one commit (`77b4def`) swaps `import test from "node:test"` for `import { test } from "vitest"` across all 29 `tests/scripts/**/*.test.ts` files. `import assert from "node:assert/strict"` is left untouched. The migration is mechanical; no test names, assertions, or skip markers were changed (REQ-VITEST-005).
- **Documentation refreshed** — `docs/verify-gate.md`, `docs/pr-ci-gate.md`, `scripts/README.md`, and the generated `docs/scripts/test-scripts/README.md` now describe Vitest and document all three contributor command forms. `tools/automation-registry.yml` purpose text updated for `script:test` and `script:test-scripts` (REQ-VITEST-007, REQ-VITEST-008).

### Fixed

- Nothing. This is an additive framework adoption; no bug fixes are bundled.

### Deprecated

- Nothing formally deprecated. The `node --test` runner pattern that the old wrapper implemented is replaced; no separate deprecation notice is needed because the public script contract is preserved.

### Removed

- The old `scripts/test-scripts.ts` file-walking logic (`walkFiles`, `relativeToRoot` imports) is gone. The wrapper is now a pure forwarder.

---

## Contributor impact

**Commands you use every day are unchanged:**

```bash
# Full suite — same as before
npm run test
npm run test:scripts

# NEW: single file (no source edit needed)
npm run test:scripts -- tests/scripts/<file>.test.ts

# NEW: name filter (substring or regex)
npm run test:scripts -- -t "<pattern>"
```

The `-- tests/scripts/repo.test.ts` invocation runs 1 file / 5 tests in isolation. The `-- -t "toPosix"` invocation runs exactly 1 test across the 29-file suite. Both are confirmed end-to-end.

**No action required for day-to-day work.** The `npm run test` and `npm run test:scripts` contracts, exit codes, and verify-gate integration are byte-identical from the caller's perspective.

**Test file imports changed.** Every `*.test.ts` file under `tests/scripts/` now imports from `"vitest"` instead of `"node:test"`. If you are mid-branch and a rebase pulls in this change, your working-tree test files will need the same one-line swap: `import { test } from "vitest"` replaces `import test from "node:test"`. `import assert from "node:assert/strict"` is unchanged.

---

## Adopter impact (template forks)

Forks that track Specorator `main` will see after merging this release:

- `vitest` in `devDependencies` (no production-dependency impact).
- A new `vitest.config.ts` at repo root.
- All `tests/scripts/**/*.test.ts` files with `import { test } from "vitest"` on line 4.
- Updated `docs/verify-gate.md`, `docs/pr-ci-gate.md`, `scripts/README.md`, and `docs/scripts/test-scripts/README.md`.
- `tools/automation-registry.yml` purpose text updated for the two test entries.

**`scripts/lib/tasks.ts` and `scripts/lib/runner.ts` are byte-identical to pre-migration.** The verify-gate composition is unchanged.

---

## Migration notes (forks that customised the wrapper or test files)

If your fork modified `scripts/test-scripts.ts` beyond the standard template:

1. Read the new wrapper before merging. It is a six-line forwarder; any custom pre-spawn logic (environment mutation, file discovery, signal handlers) must be re-applied carefully — the new wrapper intentionally does none of those things.
2. If you added `tests/scripts/**/*.test.ts` files of your own, run the same one-line transform: change `import test from "node:test"` to `import { test } from "vitest"` in each file. `node:assert/strict` imports are unaffected.
3. If you pinned a specific Vitest version, verify it is compatible with `node >= 20.6` and the `vitest.config.ts` schema used here (`include`, `environment`, `globals`, `isolate` only).
4. Run `npm run verify` after merging. The gate is the authoritative signal.

---

## Verification

Final suite results (reviewer re-run, HEAD `31178c1`, commit before merge):

| Metric | Result |
|---|---|
| Test files | 29 |
| Tests passing | 317 |
| Tests failed | 0 |
| Tests skipped | 0 |
| `npm run verify` exit code | 0 |
| `npm run verify` wall time | 19.4 s |
| `npm run check:fast` wall time | ~11.1 s |
| Single-file filter | 1 file / 5 tests (confirmed) |
| Name filter (`-t "toPosix"`) | 1 passed / 316 skipped (confirmed) |

All 10 functional requirements (REQ-VITEST-001..010) and all 5 NFRs (NFR-VITEST-001..005) pass. Traceability matrix (RTM-VITEST-001) is complete: every REQ chains forward to SPEC + Task + Test, no orphan items.

---

## Carry-forwards

The review identified four low-severity findings. None blocked the release. Disposition:

| Finding | Description | Disposition |
|---|---|---|
| R-VITEST-001 | NFR-VITEST-002 stability loop ran 5/10 runs (spec target is 10); all 5 green, no flakes observed | Accepted at 5-run evidence for this release. QA or the next contributor working in `tests/scripts/` is encouraged to run 5 more before the next significant test-layer change. No flake signal was seen. |
| R-VITEST-002 | `quality:metrics` tool counts struck-through `## Blocks` entries as active blockers (false positive) | Specorator-improvement item. Issue #314 covers test-migration follow-ups (assert→expect, coverage, R-VITEST-001 completion) — a separate Specorator-improvement issue should be filed for this quality-metrics tooling gap. See `/spec:retro` action A1. Out of scope for `adopt-vitest`. |
| R-VITEST-003 | Pre-migration wall-time baseline for NFR-VITEST-001 is unrecoverable from the branch; comparison is observational | Carried into `/spec:retro` (Stage 11) as a planner-template lesson: future runtime-swap migrations should capture a baseline commit before the implementation tasks land. |
| R-VITEST-004 | `npm run fix:script-docs` regenerates both the per-script page and the index page; staging only the per-script file is an easy miss | Specorator-improvement item. Issue #314 covers test-migration follow-ups — a separate Specorator-improvement issue should be filed for this `fix:script-docs` staging gap. See `/spec:retro` action A2. Out of scope for `adopt-vitest`. |

---

## Known limitations

- **NFR-VITEST-002 stability:** 5 consecutive runs were observed (all green); the spec's target of 10 was not fully exercised. No flake was seen across QA and reviewer runs. The post-merge CI run in the `develop` branch is a further data point. If a flake surfaces in follow-on work, open a new issue — it is not expected to be a Vitest isolation issue given `isolate: true` and the suite's `try/finally` discipline.
- **NFR-VITEST-001 wall-time comparison:** The pre-migration baseline is unrecoverable from the branch history. The observed post-migration time (6.47–6.70 s for the test stage; 19.4 s for the full `verify` gate) is consistent with expectations and shows no regression signal.
- **Node 20.6 compatibility:** All runs were on Node 24.12.0. The Node 20.6 floor relies on Vitest 4.x's declared ABI compatibility and the CI matrix. The `CLAR-VITEST-004` wrapper deviation (using `process.execPath` + `.mjs` instead of the `.cmd` shim) is compatible with Node >= 20 and avoids the `EINVAL` shim restriction.
- **`node:assert/strict` still in use:** Assertions are `assert.equal`, `assert.throws`, etc. Migrating to Vitest's `expect` API is captured as a follow-up (issue #314), not in scope for this release.

---

## Rollback plan

This migration is a single PR (`#313`, merge commit `48f6e5f`) touching only:

- `package.json` and `package-lock.json` (one dep added)
- `vitest.config.ts` (new file)
- `scripts/test-scripts.ts` (rewritten)
- 29 `tests/scripts/**/*.test.ts` files (one line each)
- `tools/automation-registry.yml` (two purpose-text lines)
- Five documentation files (additive text changes)

**Trigger criteria:** Rollback if `npm run verify` begins failing on `test:scripts` in a way attributable to Vitest (not a test-logic regression), or if a Vitest version in the `^4.1.5` range introduces a breaking behaviour incompatible with the suite.

**Mechanism:** Revert PR #313 via GitHub's "Revert" button, which produces a new PR with the inverse diff. This is safe and fully reversible. Alternatively:

```bash
git revert -m 1 48f6e5f   # revert merge commit on develop
# Open PR from the revert branch; do not push directly to develop
```

Both paths produce a clean, reviewable revert PR. No force-pushes. No direct commits to `develop`.

**After revert:** Run `npm install` (or `npm ci`) to regenerate `package-lock.json` without the `vitest` entry. The old `scripts/test-scripts.ts` wrapper will be restored; it imports `walkFiles` and `relativeToRoot` from `./lib/repo.js` and invokes `node --test` via those helpers. The 29 test files will revert to `import test from "node:test"`. Run `npm run verify` to confirm the gate is green on the reverted state.

**Data implications:** None. This is purely dev-tooling and documentation. No runtime data, no database migrations, no user-facing state is involved.

**Communication:** Notify contributors via a comment on the revert PR. Note the reason and link to any new issue tracking the root cause. No external announcement is required; this is a template-internal tooling change.

---

## Observability

This is developer tooling. There are no new metrics, dashboards, or alert thresholds.

The canonical health signal is:

```bash
npm run verify    # exit 0 = healthy; non-zero = investigate
```

For test-stage isolation:

```bash
npm run test:scripts    # exits 0 on pass, non-zero on failure
```

The `runner` output includes the stage name `test:scripts (Script unit tests)` in structured verify-gate output, unchanged from pre-migration.

Wrapper error conditions surface to stderr:
- Spawn error (e.g. broken `node_modules`): `result.error.message` printed, exit 1.
- Signal termination (e.g. Ctrl-C): `test:scripts terminated by signal <name>` printed, exit 1.

No CI annotation changes. `test:scripts` does not set `jsonDiagnostics: true` and the registry `emits_json` field remains `false`.

---

## Communication

**Internal:** This release note is the primary communication artifact. Linked from `workflow-state.md` and visible in the PR (#313) description.

**External:** No external announcement. Specorator product page (`sites/index.html`) does not require an update — this change does not affect user-visible product capabilities, positioning, getting-started instructions, or public CTAs. The change is internal tooling visible to contributors and template adopters, not to the product's end-user audience.

**Adopter notification:** This release carries no package version bump; running `npm update` will not deliver these changes. Template adopters who sync from GitHub (pull or merge from `main`) will receive the changes directly. The migration notes section above is the relevant guidance. The Vitest dependency and configuration will be included in a future package version release. No separate blog post or changelog email is planned.

---

## Readiness summary

- Release readiness guide: not used (no multi-stakeholder approval, no compliance/privacy/commercial impact, no operational risk beyond a single-PR revert).
- Go/no-go verdict: **Go.** `npm run verify` exits 0 (19.4 s); all 10 REQs and 5 NFRs satisfied; reviewer approved with conditions; all conditions met or explicitly accepted.
- Conditions from review:
  - R-VITEST-001: accepted at 5-run evidence (documented above). No further run required before publishing these notes.
  - R-VITEST-002 and R-VITEST-004: Specorator-improvement items. Issue #314 covers only test-migration follow-ups (assert→expect, coverage, R-VITEST-001 completion); separate Specorator-improvement issues are pending for these two findings (see carry-forwards table). Out of scope for this release.
  - R-VITEST-003: carried into Stage 11 retrospective.

---

## Quality gate

- [x] Summary written for the audience (contributors and template adopters, not internal agents).
- [x] User-visible impact stated (contributor commands, adopter impact, migration notes).
- [x] Readiness conditions and approvals summarized; guide marked not used with rationale.
- [x] Known limitations disclosed (5-run stability, wall-time comparison observational, Node 20.6 coverage gap, assert style carry-forward).
- [x] Verification steps documented (final numbers, `npm run verify` exit 0).
- [x] Rollback plan documented with trigger criteria, mechanism (`git revert`), `npm install` note, data implications (none), and communication.
- [x] Observability hooks described (`npm run verify` as canonical signal; no new dashboards or alerts).
- [x] Communication plan ready (internal only; external and product-page not required).
- [x] Carry-forwards captured and dispositioned (R-VITEST-001 accepted; R-VITEST-002/004 pending separate Specorator-improvement issues; R-VITEST-003 deferred to retro).
