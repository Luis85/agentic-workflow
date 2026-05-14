---
number: 295
kind: issue
type: issue
type_locked: false
title: Adopt Vitest to strengthen quality and automation capabilities
aliases:
  - Adopt Vitest to strengthen quality and automation capabilities
state: closed
state_reason: COMPLETED
url: https://github.com/Luis85/agentic-workflow/issues/295
author: Luis85
labels:
  - enhancement
  - area:scripts
  - P2
  - roadmap:quality-debt-cleanup
milestone: null
assignees: []
created_at: 2026-05-03T22:51:23Z
updated_at: 2026-05-06T15:54:55Z
closed_at: 2026-05-06T15:54:55Z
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
  - P2
  - roadmap:quality-debt-cleanup
  - kind/issue
  - type/issue
  - status/cancelled
---

Source: https://github.com/Luis85/agentic-workflow/issues/295

## Goal
Adopt Vitest as the project test framework so the template has a fast, modern, automation-friendly foundation for JavaScript/TypeScript quality checks.

## Current Testing Review
The repository already has a meaningful TypeScript test implementation. This issue should migrate and improve it rather than introduce a parallel framework.

Current state observed on 2026-05-04:

- `package.json` exposes `npm run test`, `npm run test:scripts`, `npm run typecheck:scripts`, and `npm run verify`.
- `npm run test` delegates to `npm run test:scripts --`.
- `npm run test:scripts` runs `tsx scripts/test-scripts.ts`.
- `scripts/test-scripts.ts` discovers every `tests/scripts/*.test.ts` file via `walkFiles("tests/scripts", ...)` and invokes Node's built-in test runner with `node --test --import tsx ...testFiles`.
- The current test suite contains 28 `tests/scripts/*.test.ts` files.
- The tests consistently use `import test from "node:test"` and `import assert from "node:assert/strict"`.
- `tsconfig.scripts.json` includes both `scripts/**/*.ts` and `tests/scripts/**/*.test.ts`, with NodeNext module settings and `types: ["node"]`.
- `scripts/lib/tasks.ts` includes `test:scripts` in the full `checkTasks` list and in the fast local gate.
- `.github/workflows/verify.yml` installs dependencies with `npm ci` and runs `npm run verify`, so CI already executes the test suite through the verify gate.
- `tools/automation-registry.yml` registers both `npm run test` and `npm run test:scripts`, with `scripts/test-scripts.ts` as the current path.
- Documentation references the current runner in `docs/verify-gate.md`, `docs/pr-ci-gate.md`, `scripts/README.md`, `docs/scripts/README.md`, and generated `docs/scripts/test-scripts/README.md`.
- `scripts/check-workflow-docs.ts` expects the workflow automation contract to mention `test:scripts`.
- Baseline verification for this issue review: `npm run test:scripts` passed with 291 passing tests, 0 failures.

Current limitations worth addressing:

- The custom runner is mostly a thin framework wrapper now that Vitest can provide discovery, filtering, reporting, watch mode, and familiar assertions.
- Single-file or name-filtered local test runs are awkward because `scripts/test-scripts.ts` discovers and runs the full suite itself.
- The test output and framework ergonomics are tied to Node's built-in runner even though the repo is already TypeScript-heavy and automation-focused.
- There is no explicit test framework config file where future automation behavior, coverage, reporters, or include patterns can be centralized.

## Recommended Implementation Plan

1. Create a normal topic branch/worktree for this change.
   - Follow `AGENTS.md` and `.codex/instructions.md`.
   - Use a branch such as `issue-295-adopt-vitest`.
   - Keep this as one concern: test-framework migration plus related docs/automation updates.

2. Add Vitest as a dev dependency.
   - Update `package.json` and `package-lock.json` with `vitest`.
   - Keep existing Node engine compatibility in mind: the repo declares `node >=20`, while CI currently uses Node 24.
   - Do not remove `tsx` unless the final implementation proves it is unused outside the former test runner. It is currently used by many repository scripts.

3. Add a Vitest config.
   - Add `vitest.config.ts` at the repo root unless there is a strong reason to keep config inline.
   - Start with the existing scope: include `tests/scripts/**/*.test.ts`.
   - Use the Node environment.
   - Prefer explicit imports in tests instead of enabling globals, unless the project intentionally wants global `test`/`expect`.
   - Keep the config minimal until coverage or browser-like environments are actually needed.

4. Decide how to preserve the public npm script contract.
   - Keep `npm run test` as the standard alias.
   - Keep `npm run test:scripts` because it is referenced by `scripts/lib/tasks.ts`, `tools/automation-registry.yml`, docs, and workflow-contract checks.
   - Preferred path: update `scripts/test-scripts.ts` into a thin compatibility wrapper around Vitest that forwards CLI arguments, so existing registry paths and generated script docs remain meaningful.
   - Simpler alternative: change `test:scripts` directly to `vitest run tests/scripts`, then update the automation registry path and generated docs accordingly. This has a larger documentation ripple.

5. Migrate the tests incrementally but consistently.
   - Replace `import test from "node:test"` with Vitest imports, for example `import { test, expect } from "vitest"`.
   - Either migrate assertions from `node:assert/strict` to `expect`, or keep `assert` temporarily if that produces a safer mechanical migration.
   - If keeping `assert`, still import `test` from Vitest so the suite is actually running under Vitest.
   - Watch for tests that monkey-patch globals such as `console.log`, `console.error`, or `process.exit`; verify cleanup still runs correctly under Vitest concurrency rules.
   - If any test becomes order-sensitive, fix the isolation issue rather than disabling parallelism globally without a reason.

6. Update type configuration only as needed.
   - If tests use explicit `import { test, expect } from "vitest"`, `tsconfig.scripts.json` may not need `vitest/globals`.
   - If globals are enabled, add the appropriate Vitest types to the TypeScript config used for tests.
   - Run `npm run typecheck:scripts` after the migration to catch import/type drift.

7. Preserve verify-gate behavior.
   - Confirm `scripts/lib/tasks.ts` still runs the same logical stage: `test:scripts` as "Script unit tests".
   - Confirm `npm run check:fast` still includes `test:scripts`.
   - Confirm `.github/workflows/verify.yml` does not need a separate Vitest command because it already runs `npm run verify`.
   - Do not weaken or remove any existing check to make the migration pass.

8. Update automation metadata.
   - Update `tools/automation-registry.yml` if command text, paths, purpose, JSON behavior, or rerun commands change.
   - Run `npm run check:automation-registry` after edits.
   - If new automation surfaces are added, run `npm run automation:registry:discover` and decide whether any discovered entries belong in the registry.

9. Update documentation.
   - Update `docs/verify-gate.md` to say the template repo uses Vitest for script unit tests.
   - Update `docs/pr-ci-gate.md` if the listed gate or local iteration guidance changes.
   - Update `scripts/README.md` / generated script docs if `scripts/test-scripts.ts` changes materially.
   - Search for stale direct runner guidance with `rg "node --test|test:scripts|scripts/test-scripts|Vitest|vitest"` and update only current, user-facing guidance. Historical plans under `docs/superpowers/` can usually remain historical unless they are treated as active instructions.

10. Verify locally.
   - Run `npm run test:scripts`.
   - Run `npm run test -- --run` or the chosen documented single-command equivalent if the wrapper forwards args.
   - Run `npm run typecheck:scripts`.
   - Run `npm run check:fast`.
   - Run `npm run verify` before pushing.
   - If the migration changes generated script docs, run the relevant fix command first, then rerun verify.

11. Open the PR with explicit migration notes.
   - Link this issue.
   - Include the old baseline: Node test runner, 28 test files, 291 passing tests.
   - Include the new command behavior, especially how to run the full suite, one file, and a name-filtered test.
   - Report verification exactly.

## Acceptance Criteria

- Vitest is installed and committed through `package.json` and `package-lock.json`.
- The repository has a clear Vitest configuration or an intentionally documented config-free setup.
- `npm run test` and `npm run test:scripts` still work.
- `npm run test:scripts` runs the existing `tests/scripts/**/*.test.ts` suite under Vitest.
- The migrated suite preserves the current coverage surface: the existing 28 test files still execute, and the suite remains green.
- A contributor can run either the whole test suite or a targeted test file/name without bypassing project conventions.
- `npm run verify` still includes the test stage through `scripts/lib/tasks.ts`.
- `.github/workflows/verify.yml` continues to exercise the Vitest-backed tests through `npm run verify`.
- `tools/automation-registry.yml` remains accurate for `npm run test` and `npm run test:scripts`.
- Docs that describe local verification and test execution are updated.
- No existing quality gate is weakened, skipped, or removed.

## Suggested Files To Inspect First

- `package.json`
- `package-lock.json`
- `scripts/test-scripts.ts`
- `scripts/lib/tasks.ts`
- `scripts/lib/runner.ts`
- `tests/scripts/*.test.ts`
- `tsconfig.scripts.json`
- `.github/workflows/verify.yml`
- `tools/automation-registry.yml`
- `docs/verify-gate.md`
- `docs/pr-ci-gate.md`
- `scripts/README.md`
- `docs/scripts/test-scripts/README.md`
- `scripts/check-workflow-docs.ts`

## Risks / Watchpoints

- Vitest may expose test isolation assumptions hidden by the current Node runner invocation.
- Tests that patch `process.exit`, `console`, or environment variables need careful cleanup to remain reliable under Vitest.
- Changing `test:scripts` without updating `tools/automation-registry.yml` will fail automation-registry checks.
- Enabling Vitest globals without TypeScript config updates can create typecheck failures.
- Replacing the wrapper entirely may require generated docs updates and workflow-doc contract updates.
- Adding coverage should be treated as a follow-up unless it is kept minimal; this issue is primarily framework adoption and automation ergonomics.

## Out Of Scope

- Replacing non-JS validation tools that remain useful for docs, shell scripts, repository policy checks, security scans, or release readiness.
- Weakening `npm run verify` to speed up migration.
- Large-scale test rewrites that change what behavior is covered beyond the framework migration.
- Introducing browser/DOM testing unless a concrete test requires it.
