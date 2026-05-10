---
number: 295
kind: issue
type: issue
type_locked: false
title: Adopt Vitest to strengthen quality and automation capabilities
aliases:
  - Adopt Vitest to strengthen quality and automation capabilities
state: closed
state_reason: completed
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

# Adopt Vitest to strengthen quality and automation capabilities

Source: https://github.com/Luis85/agentic-workflow/issues/295

## Body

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

## Comments
_No comments._

## Issue Events

```json
[
  {
    "id": 25226252439,
    "node_id": "REFE_lADOSNUxQM8AAAABBKnH_c8AAAAF35oQlw",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25226252439",
    "actor": {
      "login": "Luis85",
      "id": 3923861,
      "node_id": "MDQ6VXNlcjM5MjM4NjE=",
      "avatar_url": "https://avatars.githubusercontent.com/u/3923861?v=4",
      "gravatar_id": "",
      "url": "https://api.github.com/users/Luis85",
      "html_url": "https://github.com/Luis85",
      "followers_url": "https://api.github.com/users/Luis85/followers",
      "following_url": "https://api.github.com/users/Luis85/following{/other_user}",
      "gists_url": "https://api.github.com/users/Luis85/gists{/gist_id}",
      "starred_url": "https://api.github.com/users/Luis85/starred{/owner}{/repo}",
      "subscriptions_url": "https://api.github.com/users/Luis85/subscriptions",
      "organizations_url": "https://api.github.com/users/Luis85/orgs",
      "repos_url": "https://api.github.com/users/Luis85/repos",
      "events_url": "https://api.github.com/users/Luis85/events{/privacy}",
      "received_events_url": "https://api.github.com/users/Luis85/received_events",
      "type": "User",
      "user_view_type": "public",
      "site_admin": false
    },
    "event": "referenced",
    "commit_id": "48f6e5f5058d7b9569443e4c455b121698ecb6ec",
    "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/48f6e5f5058d7b9569443e4c455b121698ecb6ec",
    "created_at": "2026-05-06T15:54:55Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/295",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/295/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/295/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/295/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/issues/295",
      "id": 4373202941,
      "node_id": "I_kwDOSNUxQM8AAAABBKnH_Q",
      "number": 295,
      "title": "Adopt Vitest to strengthen quality and automation capabilities",
      "user": {
        "login": "Luis85",
        "id": 3923861,
        "node_id": "MDQ6VXNlcjM5MjM4NjE=",
        "avatar_url": "https://avatars.githubusercontent.com/u/3923861?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/Luis85",
        "html_url": "https://github.com/Luis85",
        "followers_url": "https://api.github.com/users/Luis85/followers",
        "following_url": "https://api.github.com/users/Luis85/following{/other_user}",
        "gists_url": "https://api.github.com/users/Luis85/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/Luis85/starred{/owner}{/repo}",
        "subscriptions_url": "https://api.github.com/users/Luis85/subscriptions",
        "organizations_url": "https://api.github.com/users/Luis85/orgs",
        "repos_url": "https://api.github.com/users/Luis85/repos",
        "events_url": "https://api.github.com/users/Luis85/events{/privacy}",
        "received_events_url": "https://api.github.com/users/Luis85/received_events",
        "type": "User",
        "user_view_type": "public",
        "site_admin": false
      },
      "labels": [
        {
          "id": 10796282344,
          "node_id": "LA_kwDOSNUxQM8AAAACg4Ix6A",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/enhancement",
          "name": "enhancement",
          "color": "a2eeef",
          "default": true,
          "description": "New feature or request"
        },
        {
          "id": 10815538356,
          "node_id": "LA_kwDOSNUxQM8AAAAChKgEtA",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/area:scripts",
          "name": "area:scripts",
          "color": "5319e7",
          "default": false,
          "description": "Script tooling and verification"
        },
        {
          "id": 10845759289,
          "node_id": "LA_kwDOSNUxQM8AAAAChnUnOQ",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/P2",
          "name": "P2",
          "color": "d93f0b",
          "default": false,
          "description": "High / next-up, important but not blocking"
        },
        {
          "id": 10872208125,
          "node_id": "LA_kwDOSNUxQM8AAAACiAi6_Q",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap:quality-debt-cleanup",
          "name": "roadmap:quality-debt-cleanup",
          "color": "22d3ee",
          "default": false,
          "description": "Burn down quality debt — verify gate green, Vitest, project-review carry-forwards"
        }
      ],
      "state": "closed",
      "locked": false,
      "assignees": [],
      "milestone": null,
      "comments": 0,
      "created_at": "2026-05-03T22:51:23Z",
      "updated_at": "2026-05-06T15:54:55Z",
      "closed_at": "2026-05-06T15:54:55Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "sub_issues_summary": {
        "total": 0,
        "completed": 0,
        "percent_completed": 0
      },
      "issue_dependencies_summary": {
        "blocked_by": 0,
        "total_blocked_by": 0,
        "blocking": 0,
        "total_blocking": 0
      },
      "body": "## Goal\nAdopt Vitest as the project test framework so the template has a fast, modern, automation-friendly foundation for JavaScript/TypeScript quality checks.\n\n## Current Testing Review\nThe repository already has a meaningful TypeScript test implementation. This issue should migrate and improve it rather than introduce a parallel framework.\n\nCurrent state observed on 2026-05-04:\n\n- `package.json` exposes `npm run test`, `npm run test:scripts`, `npm run typecheck:scripts`, and `npm run verify`.\n- `npm run test` delegates to `npm run test:scripts --`.\n- `npm run test:scripts` runs `tsx scripts/test-scripts.ts`.\n- `scripts/test-scripts.ts` discovers every `tests/scripts/*.test.ts` file via `walkFiles(\"tests/scripts\", ...)` and invokes Node's built-in test runner with `node --test --import tsx ...testFiles`.\n- The current test suite contains 28 `tests/scripts/*.test.ts` files.\n- The tests consistently use `import test from \"node:test\"` and `import assert from \"node:assert/strict\"`.\n- `tsconfig.scripts.json` includes both `scripts/**/*.ts` and `tests/scripts/**/*.test.ts`, with NodeNext module settings and `types: [\"node\"]`.\n- `scripts/lib/tasks.ts` includes `test:scripts` in the full `checkTasks` list and in the fast local gate.\n- `.github/workflows/verify.yml` installs dependencies with `npm ci` and runs `npm run verify`, so CI already executes the test suite through the verify gate.\n- `tools/automation-registry.yml` registers both `npm run test` and `npm run test:scripts`, with `scripts/test-scripts.ts` as the current path.\n- Documentation references the current runner in `docs/verify-gate.md`, `docs/pr-ci-gate.md`, `scripts/README.md`, `docs/scripts/README.md`, and generated `docs/scripts/test-scripts/README.md`.\n- `scripts/check-workflow-docs.ts` expects the workflow automation contract to mention `test:scripts`.\n- Baseline verification for this issue review: `npm run test:scripts` passed with 291 passing tests, 0 failures.\n\nCurrent limitations worth addressing:\n\n- The custom runner is mostly a thin framework wrapper now that Vitest can provide discovery, filtering, reporting, watch mode, and familiar assertions.\n- Single-file or name-filtered local test runs are awkward because `scripts/test-scripts.ts` discovers and runs the full suite itself.\n- The test output and framework ergonomics are tied to Node's built-in runner even though the repo is already TypeScript-heavy and automation-focused.\n- There is no explicit test framework config file where future automation behavior, coverage, reporters, or include patterns can be centralized.\n\n## Recommended Implementation Plan\n\n1. Create a normal topic branch/worktree for this change.\n   - Follow `AGENTS.md` and `.codex/instructions.md`.\n   - Use a branch such as `issue-295-adopt-vitest`.\n   - Keep this as one concern: test-framework migration plus related docs/automation updates.\n\n2. Add Vitest as a dev dependency.\n   - Update `package.json` and `package-lock.json` with `vitest`.\n   - Keep existing Node engine compatibility in mind: the repo declares `node >=20`, while CI currently uses Node 24.\n   - Do not remove `tsx` unless the final implementation proves it is unused outside the former test runner. It is currently used by many repository scripts.\n\n3. Add a Vitest config.\n   - Add `vitest.config.ts` at the repo root unless there is a strong reason to keep config inline.\n   - Start with the existing scope: include `tests/scripts/**/*.test.ts`.\n   - Use the Node environment.\n   - Prefer explicit imports in tests instead of enabling globals, unless the project intentionally wants global `test`/`expect`.\n   - Keep the config minimal until coverage or browser-like environments are actually needed.\n\n4. Decide how to preserve the public npm script contract.\n   - Keep `npm run test` as the standard alias.\n   - Keep `npm run test:scripts` because it is referenced by `scripts/lib/tasks.ts`, `tools/automation-registry.yml`, docs, and workflow-contract checks.\n   - Preferred path: update `scripts/test-scripts.ts` into a thin compatibility wrapper around Vitest that forwards CLI arguments, so existing registry paths and generated script docs remain meaningful.\n   - Simpler alternative: change `test:scripts` directly to `vitest run tests/scripts`, then update the automation registry path and generated docs accordingly. This has a larger documentation ripple.\n\n5. Migrate the tests incrementally but consistently.\n   - Replace `import test from \"node:test\"` with Vitest imports, for example `import { test, expect } from \"vitest\"`.\n   - Either migrate assertions from `node:assert/strict` to `expect`, or keep `assert` temporarily if that produces a safer mechanical migration.\n   - If keeping `assert`, still import `test` from Vitest so the suite is actually running under Vitest.\n   - Watch for tests that monkey-patch globals such as `console.log`, `console.error`, or `process.exit`; verify cleanup still runs correctly under Vitest concurrency rules.\n   - If any test becomes order-sensitive, fix the isolation issue rather than disabling parallelism globally without a reason.\n\n6. Update type configuration only as needed.\n   - If tests use explicit `import { test, expect } from \"vitest\"`, `tsconfig.scripts.json` may not need `vitest/globals`.\n   - If globals are enabled, add the appropriate Vitest types to the TypeScript config used for tests.\n   - Run `npm run typecheck:scripts` after the migration to catch import/type drift.\n\n7. Preserve verify-gate behavior.\n   - Confirm `scripts/lib/tasks.ts` still runs the same logical stage: `test:scripts` as \"Script unit tests\".\n   - Confirm `npm run check:fast` still includes `test:scripts`.\n   - Confirm `.github/workflows/verify.yml` does not need a separate Vitest command because it already runs `npm run verify`.\n   - Do not weaken or remove any existing check to make the migration pass.\n\n8. Update automation metadata.\n   - Update `tools/automation-registry.yml` if command text, paths, purpose, JSON behavior, or rerun commands change.\n   - Run `npm run check:automation-registry` after edits.\n   - If new automation surfaces are added, run `npm run automation:registry:discover` and decide whether any discovered entries belong in the registry.\n\n9. Update documentation.\n   - Update `docs/verify-gate.md` to say the template repo uses Vitest for script unit tests.\n   - Update `docs/pr-ci-gate.md` if the listed gate or local iteration guidance changes.\n   - Update `scripts/README.md` / generated script docs if `scripts/test-scripts.ts` changes materially.\n   - Search for stale direct runner guidance with `rg \"node --test|test:scripts|scripts/test-scripts|Vitest|vitest\"` and update only current, user-facing guidance. Historical plans under `docs/superpowers/` can usually remain historical unless they are treated as active instructions.\n\n10. Verify locally.\n   - Run `npm run test:scripts`.\n   - Run `npm run test -- --run` or the chosen documented single-command equivalent if the wrapper forwards args.\n   - Run `npm run typecheck:scripts`.\n   - Run `npm run check:fast`.\n   - Run `npm run verify` before pushing.\n   - If the migration changes generated script docs, run the relevant fix command first, then rerun verify.\n\n11. Open the PR with explicit migration notes.\n   - Link this issue.\n   - Include the old baseline: Node test runner, 28 test files, 291 passing tests.\n   - Include the new command behavior, especially how to run the full suite, one file, and a name-filtered test.\n   - Report verification exactly.\n\n## Acceptance Criteria\n\n- Vitest is installed and committed through `package.json` and `package-lock.json`.\n- The repository has a clear Vitest configuration or an intentionally documented config-free setup.\n- `npm run test` and `npm run test:scripts` still work.\n- `npm run test:scripts` runs the existing `tests/scripts/**/*.test.ts` suite under Vitest.\n- The migrated suite preserves the current coverage surface: the existing 28 test files still execute, and the suite remains green.\n- A contributor can run either the whole test suite or a targeted test file/name without bypassing project conventions.\n- `npm run verify` still includes the test stage through `scripts/lib/tasks.ts`.\n- `.github/workflows/verify.yml` continues to exercise the Vitest-backed tests through `npm run verify`.\n- `tools/automation-registry.yml` remains accurate for `npm run test` and `npm run test:scripts`.\n- Docs that describe local verification and test execution are updated.\n- No existing quality gate is weakened, skipped, or removed.\n\n## Suggested Files To Inspect First\n\n- `package.json`\n- `package-lock.json`\n- `scripts/test-scripts.ts`\n- `scripts/lib/tasks.ts`\n- `scripts/lib/runner.ts`\n- `tests/scripts/*.test.ts`\n- `tsconfig.scripts.json`\n- `.github/workflows/verify.yml`\n- `tools/automation-registry.yml`\n- `docs/verify-gate.md`\n- `docs/pr-ci-gate.md`\n- `scripts/README.md`\n- `docs/scripts/test-scripts/README.md`\n- `scripts/check-workflow-docs.ts`\n\n## Risks / Watchpoints\n\n- Vitest may expose test isolation assumptions hidden by the current Node runner invocation.\n- Tests that patch `process.exit`, `console`, or environment variables need careful cleanup to remain reliable under Vitest.\n- Changing `test:scripts` without updating `tools/automation-registry.yml` will fail automation-registry checks.\n- Enabling Vitest globals without TypeScript config updates can create typecheck failures.\n- Replacing the wrapper entirely may require generated docs updates and workflow-doc contract updates.\n- Adding coverage should be treated as a follow-up unless it is kept minimal; this issue is primarily framework adoption and automation ergonomics.\n\n## Out Of Scope\n\n- Replacing non-JS validation tools that remain useful for docs, shell scripts, repository policy checks, security scans, or release readiness.\n- Weakening `npm run verify` to speed up migration.\n- Large-scale test rewrites that change what behavior is covered beyond the framework migration.\n- Introducing browser/DOM testing unless a concrete test requires it.",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/295/reactions",
        "total_count": 0,
        "+1": 0,
        "-1": 0,
        "laugh": 0,
        "hooray": 0,
        "confused": 0,
        "heart": 0,
        "rocket": 0,
        "eyes": 0
      },
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/295/timeline",
      "performed_via_github_app": {
        "id": 1144995,
        "client_id": "Iv23liVemv8A9if9v0F2",
        "slug": "chatgpt-codex-connector",
        "node_id": "A_kwHOAOQ6Gs4AEXij",
        "owner": {
          "login": "openai",
          "id": 14957082,
          "node_id": "MDEyOk9yZ2FuaXphdGlvbjE0OTU3MDgy",
          "avatar_url": "https://avatars.githubusercontent.com/u/14957082?v=4",
          "gravatar_id": "",
          "url": "https://api.github.com/users/openai",
          "html_url": "https://github.com/openai",
          "followers_url": "https://api.github.com/users/openai/followers",
          "following_url": "https://api.github.com/users/openai/following{/other_user}",
          "gists_url": "https://api.github.com/users/openai/gists{/gist_id}",
          "starred_url": "https://api.github.com/users/openai/starred{/owner}{/repo}",
          "subscriptions_url": "https://api.github.com/users/openai/subscriptions",
          "organizations_url": "https://api.github.com/users/openai/orgs",
          "repos_url": "https://api.github.com/users/openai/repos",
          "events_url": "https://api.github.com/users/openai/events{/privacy}",
          "received_events_url": "https://api.github.com/users/openai/received_events",
          "type": "Organization",
          "user_view_type": "public",
          "site_admin": false
        },
        "name": "ChatGPT Codex Connector",
        "description": "Bring ChatGPT and Codex to your GitHub repositories.",
        "external_url": "https://www.chatgpt.com",
        "html_url": "https://github.com/apps/chatgpt-codex-connector",
        "created_at": "2025-02-14T01:37:05Z",
        "updated_at": "2026-04-20T16:37:15Z",
        "permissions": {
          "actions": "write",
          "checks": "read",
          "contents": "write",
          "emails": "read",
          "issues": "write",
          "metadata": "read",
          "pull_requests": "write",
          "statuses": "read",
          "workflows": "write"
        },
        "events": [
          "check_run",
          "check_suite",
          "commit_comment",
          "issues",
          "issue_comment",
          "pull_request",
          "pull_request_review",
          "pull_request_review_comment",
          "pull_request_review_thread",
          "repository",
          "status",
          "sub_issues"
        ]
      },
      "state_reason": "completed",
      "pinned_comment": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25226252339,
    "node_id": "CE_lADOSNUxQM8AAAABBKnH_c8AAAAF35oQMw",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25226252339",
    "actor": {
      "login": "Luis85",
      "id": 3923861,
      "node_id": "MDQ6VXNlcjM5MjM4NjE=",
      "avatar_url": "https://avatars.githubusercontent.com/u/3923861?v=4",
      "gravatar_id": "",
      "url": "https://api.github.com/users/Luis85",
      "html_url": "https://github.com/Luis85",
      "followers_url": "https://api.github.com/users/Luis85/followers",
      "following_url": "https://api.github.com/users/Luis85/following{/other_user}",
      "gists_url": "https://api.github.com/users/Luis85/gists{/gist_id}",
      "starred_url": "https://api.github.com/users/Luis85/starred{/owner}{/repo}",
      "subscriptions_url": "https://api.github.com/users/Luis85/subscriptions",
      "organizations_url": "https://api.github.com/users/Luis85/orgs",
      "repos_url": "https://api.github.com/users/Luis85/repos",
      "events_url": "https://api.github.com/users/Luis85/events{/privacy}",
      "received_events_url": "https://api.github.com/users/Luis85/received_events",
      "type": "User",
      "user_view_type": "public",
      "site_admin": false
    },
    "event": "closed",
    "commit_id": null,
    "commit_url": null,
    "created_at": "2026-05-06T15:54:55Z",
    "state_reason": null,
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/295",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/295/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/295/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/295/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/issues/295",
      "id": 4373202941,
      "node_id": "I_kwDOSNUxQM8AAAABBKnH_Q",
      "number": 295,
      "title": "Adopt Vitest to strengthen quality and automation capabilities",
      "user": {
        "login": "Luis85",
        "id": 3923861,
        "node_id": "MDQ6VXNlcjM5MjM4NjE=",
        "avatar_url": "https://avatars.githubusercontent.com/u/3923861?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/Luis85",
        "html_url": "https://github.com/Luis85",
        "followers_url": "https://api.github.com/users/Luis85/followers",
        "following_url": "https://api.github.com/users/Luis85/following{/other_user}",
        "gists_url": "https://api.github.com/users/Luis85/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/Luis85/starred{/owner}{/repo}",
        "subscriptions_url": "https://api.github.com/users/Luis85/subscriptions",
        "organizations_url": "https://api.github.com/users/Luis85/orgs",
        "repos_url": "https://api.github.com/users/Luis85/repos",
        "events_url": "https://api.github.com/users/Luis85/events{/privacy}",
        "received_events_url": "https://api.github.com/users/Luis85/received_events",
        "type": "User",
        "user_view_type": "public",
        "site_admin": false
      },
      "labels": [
        {
          "id": 10796282344,
          "node_id": "LA_kwDOSNUxQM8AAAACg4Ix6A",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/enhancement",
          "name": "enhancement",
          "color": "a2eeef",
          "default": true,
          "description": "New feature or request"
        },
        {
          "id": 10815538356,
          "node_id": "LA_kwDOSNUxQM8AAAAChKgEtA",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/area:scripts",
          "name": "area:scripts",
          "color": "5319e7",
          "default": false,
          "description": "Script tooling and verification"
        },
        {
          "id": 10845759289,
          "node_id": "LA_kwDOSNUxQM8AAAAChnUnOQ",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/P2",
          "name": "P2",
          "color": "d93f0b",
          "default": false,
          "description": "High / next-up, important but not blocking"
        },
        {
          "id": 10872208125,
          "node_id": "LA_kwDOSNUxQM8AAAACiAi6_Q",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap:quality-debt-cleanup",
          "name": "roadmap:quality-debt-cleanup",
          "color": "22d3ee",
          "default": false,
          "description": "Burn down quality debt — verify gate green, Vitest, project-review carry-forwards"
        }
      ],
      "state": "closed",
      "locked": false,
      "assignees": [],
      "milestone": null,
      "comments": 0,
      "created_at": "2026-05-03T22:51:23Z",
      "updated_at": "2026-05-06T15:54:55Z",
      "closed_at": "2026-05-06T15:54:55Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "sub_issues_summary": {
        "total": 0,
        "completed": 0,
        "percent_completed": 0
      },
      "issue_dependencies_summary": {
        "blocked_by": 0,
        "total_blocked_by": 0,
        "blocking": 0,
        "total_blocking": 0
      },
      "body": "## Goal\nAdopt Vitest as the project test framework so the template has a fast, modern, automation-friendly foundation for JavaScript/TypeScript quality checks.\n\n## Current Testing Review\nThe repository already has a meaningful TypeScript test implementation. This issue should migrate and improve it rather than introduce a parallel framework.\n\nCurrent state observed on 2026-05-04:\n\n- `package.json` exposes `npm run test`, `npm run test:scripts`, `npm run typecheck:scripts`, and `npm run verify`.\n- `npm run test` delegates to `npm run test:scripts --`.\n- `npm run test:scripts` runs `tsx scripts/test-scripts.ts`.\n- `scripts/test-scripts.ts` discovers every `tests/scripts/*.test.ts` file via `walkFiles(\"tests/scripts\", ...)` and invokes Node's built-in test runner with `node --test --import tsx ...testFiles`.\n- The current test suite contains 28 `tests/scripts/*.test.ts` files.\n- The tests consistently use `import test from \"node:test\"` and `import assert from \"node:assert/strict\"`.\n- `tsconfig.scripts.json` includes both `scripts/**/*.ts` and `tests/scripts/**/*.test.ts`, with NodeNext module settings and `types: [\"node\"]`.\n- `scripts/lib/tasks.ts` includes `test:scripts` in the full `checkTasks` list and in the fast local gate.\n- `.github/workflows/verify.yml` installs dependencies with `npm ci` and runs `npm run verify`, so CI already executes the test suite through the verify gate.\n- `tools/automation-registry.yml` registers both `npm run test` and `npm run test:scripts`, with `scripts/test-scripts.ts` as the current path.\n- Documentation references the current runner in `docs/verify-gate.md`, `docs/pr-ci-gate.md`, `scripts/README.md`, `docs/scripts/README.md`, and generated `docs/scripts/test-scripts/README.md`.\n- `scripts/check-workflow-docs.ts` expects the workflow automation contract to mention `test:scripts`.\n- Baseline verification for this issue review: `npm run test:scripts` passed with 291 passing tests, 0 failures.\n\nCurrent limitations worth addressing:\n\n- The custom runner is mostly a thin framework wrapper now that Vitest can provide discovery, filtering, reporting, watch mode, and familiar assertions.\n- Single-file or name-filtered local test runs are awkward because `scripts/test-scripts.ts` discovers and runs the full suite itself.\n- The test output and framework ergonomics are tied to Node's built-in runner even though the repo is already TypeScript-heavy and automation-focused.\n- There is no explicit test framework config file where future automation behavior, coverage, reporters, or include patterns can be centralized.\n\n## Recommended Implementation Plan\n\n1. Create a normal topic branch/worktree for this change.\n   - Follow `AGENTS.md` and `.codex/instructions.md`.\n   - Use a branch such as `issue-295-adopt-vitest`.\n   - Keep this as one concern: test-framework migration plus related docs/automation updates.\n\n2. Add Vitest as a dev dependency.\n   - Update `package.json` and `package-lock.json` with `vitest`.\n   - Keep existing Node engine compatibility in mind: the repo declares `node >=20`, while CI currently uses Node 24.\n   - Do not remove `tsx` unless the final implementation proves it is unused outside the former test runner. It is currently used by many repository scripts.\n\n3. Add a Vitest config.\n   - Add `vitest.config.ts` at the repo root unless there is a strong reason to keep config inline.\n   - Start with the existing scope: include `tests/scripts/**/*.test.ts`.\n   - Use the Node environment.\n   - Prefer explicit imports in tests instead of enabling globals, unless the project intentionally wants global `test`/`expect`.\n   - Keep the config minimal until coverage or browser-like environments are actually needed.\n\n4. Decide how to preserve the public npm script contract.\n   - Keep `npm run test` as the standard alias.\n   - Keep `npm run test:scripts` because it is referenced by `scripts/lib/tasks.ts`, `tools/automation-registry.yml`, docs, and workflow-contract checks.\n   - Preferred path: update `scripts/test-scripts.ts` into a thin compatibility wrapper around Vitest that forwards CLI arguments, so existing registry paths and generated script docs remain meaningful.\n   - Simpler alternative: change `test:scripts` directly to `vitest run tests/scripts`, then update the automation registry path and generated docs accordingly. This has a larger documentation ripple.\n\n5. Migrate the tests incrementally but consistently.\n   - Replace `import test from \"node:test\"` with Vitest imports, for example `import { test, expect } from \"vitest\"`.\n   - Either migrate assertions from `node:assert/strict` to `expect`, or keep `assert` temporarily if that produces a safer mechanical migration.\n   - If keeping `assert`, still import `test` from Vitest so the suite is actually running under Vitest.\n   - Watch for tests that monkey-patch globals such as `console.log`, `console.error`, or `process.exit`; verify cleanup still runs correctly under Vitest concurrency rules.\n   - If any test becomes order-sensitive, fix the isolation issue rather than disabling parallelism globally without a reason.\n\n6. Update type configuration only as needed.\n   - If tests use explicit `import { test, expect } from \"vitest\"`, `tsconfig.scripts.json` may not need `vitest/globals`.\n   - If globals are enabled, add the appropriate Vitest types to the TypeScript config used for tests.\n   - Run `npm run typecheck:scripts` after the migration to catch import/type drift.\n\n7. Preserve verify-gate behavior.\n   - Confirm `scripts/lib/tasks.ts` still runs the same logical stage: `test:scripts` as \"Script unit tests\".\n   - Confirm `npm run check:fast` still includes `test:scripts`.\n   - Confirm `.github/workflows/verify.yml` does not need a separate Vitest command because it already runs `npm run verify`.\n   - Do not weaken or remove any existing check to make the migration pass.\n\n8. Update automation metadata.\n   - Update `tools/automation-registry.yml` if command text, paths, purpose, JSON behavior, or rerun commands change.\n   - Run `npm run check:automation-registry` after edits.\n   - If new automation surfaces are added, run `npm run automation:registry:discover` and decide whether any discovered entries belong in the registry.\n\n9. Update documentation.\n   - Update `docs/verify-gate.md` to say the template repo uses Vitest for script unit tests.\n   - Update `docs/pr-ci-gate.md` if the listed gate or local iteration guidance changes.\n   - Update `scripts/README.md` / generated script docs if `scripts/test-scripts.ts` changes materially.\n   - Search for stale direct runner guidance with `rg \"node --test|test:scripts|scripts/test-scripts|Vitest|vitest\"` and update only current, user-facing guidance. Historical plans under `docs/superpowers/` can usually remain historical unless they are treated as active instructions.\n\n10. Verify locally.\n   - Run `npm run test:scripts`.\n   - Run `npm run test -- --run` or the chosen documented single-command equivalent if the wrapper forwards args.\n   - Run `npm run typecheck:scripts`.\n   - Run `npm run check:fast`.\n   - Run `npm run verify` before pushing.\n   - If the migration changes generated script docs, run the relevant fix command first, then rerun verify.\n\n11. Open the PR with explicit migration notes.\n   - Link this issue.\n   - Include the old baseline: Node test runner, 28 test files, 291 passing tests.\n   - Include the new command behavior, especially how to run the full suite, one file, and a name-filtered test.\n   - Report verification exactly.\n\n## Acceptance Criteria\n\n- Vitest is installed and committed through `package.json` and `package-lock.json`.\n- The repository has a clear Vitest configuration or an intentionally documented config-free setup.\n- `npm run test` and `npm run test:scripts` still work.\n- `npm run test:scripts` runs the existing `tests/scripts/**/*.test.ts` suite under Vitest.\n- The migrated suite preserves the current coverage surface: the existing 28 test files still execute, and the suite remains green.\n- A contributor can run either the whole test suite or a targeted test file/name without bypassing project conventions.\n- `npm run verify` still includes the test stage through `scripts/lib/tasks.ts`.\n- `.github/workflows/verify.yml` continues to exercise the Vitest-backed tests through `npm run verify`.\n- `tools/automation-registry.yml` remains accurate for `npm run test` and `npm run test:scripts`.\n- Docs that describe local verification and test execution are updated.\n- No existing quality gate is weakened, skipped, or removed.\n\n## Suggested Files To Inspect First\n\n- `package.json`\n- `package-lock.json`\n- `scripts/test-scripts.ts`\n- `scripts/lib/tasks.ts`\n- `scripts/lib/runner.ts`\n- `tests/scripts/*.test.ts`\n- `tsconfig.scripts.json`\n- `.github/workflows/verify.yml`\n- `tools/automation-registry.yml`\n- `docs/verify-gate.md`\n- `docs/pr-ci-gate.md`\n- `scripts/README.md`\n- `docs/scripts/test-scripts/README.md`\n- `scripts/check-workflow-docs.ts`\n\n## Risks / Watchpoints\n\n- Vitest may expose test isolation assumptions hidden by the current Node runner invocation.\n- Tests that patch `process.exit`, `console`, or environment variables need careful cleanup to remain reliable under Vitest.\n- Changing `test:scripts` without updating `tools/automation-registry.yml` will fail automation-registry checks.\n- Enabling Vitest globals without TypeScript config updates can create typecheck failures.\n- Replacing the wrapper entirely may require generated docs updates and workflow-doc contract updates.\n- Adding coverage should be treated as a follow-up unless it is kept minimal; this issue is primarily framework adoption and automation ergonomics.\n\n## Out Of Scope\n\n- Replacing non-JS validation tools that remain useful for docs, shell scripts, repository policy checks, security scans, or release readiness.\n- Weakening `npm run verify` to speed up migration.\n- Large-scale test rewrites that change what behavior is covered beyond the framework migration.\n- Introducing browser/DOM testing unless a concrete test requires it.",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/295/reactions",
        "total_count": 0,
        "+1": 0,
        "-1": 0,
        "laugh": 0,
        "hooray": 0,
        "confused": 0,
        "heart": 0,
        "rocket": 0,
        "eyes": 0
      },
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/295/timeline",
      "performed_via_github_app": {
        "id": 1144995,
        "client_id": "Iv23liVemv8A9if9v0F2",
        "slug": "chatgpt-codex-connector",
        "node_id": "A_kwHOAOQ6Gs4AEXij",
        "owner": {
          "login": "openai",
          "id": 14957082,
          "node_id": "MDEyOk9yZ2FuaXphdGlvbjE0OTU3MDgy",
          "avatar_url": "https://avatars.githubusercontent.com/u/14957082?v=4",
          "gravatar_id": "",
          "url": "https://api.github.com/users/openai",
          "html_url": "https://github.com/openai",
          "followers_url": "https://api.github.com/users/openai/followers",
          "following_url": "https://api.github.com/users/openai/following{/other_user}",
          "gists_url": "https://api.github.com/users/openai/gists{/gist_id}",
          "starred_url": "https://api.github.com/users/openai/starred{/owner}{/repo}",
          "subscriptions_url": "https://api.github.com/users/openai/subscriptions",
          "organizations_url": "https://api.github.com/users/openai/orgs",
          "repos_url": "https://api.github.com/users/openai/repos",
          "events_url": "https://api.github.com/users/openai/events{/privacy}",
          "received_events_url": "https://api.github.com/users/openai/received_events",
          "type": "Organization",
          "user_view_type": "public",
          "site_admin": false
        },
        "name": "ChatGPT Codex Connector",
        "description": "Bring ChatGPT and Codex to your GitHub repositories.",
        "external_url": "https://www.chatgpt.com",
        "html_url": "https://github.com/apps/chatgpt-codex-connector",
        "created_at": "2025-02-14T01:37:05Z",
        "updated_at": "2026-04-20T16:37:15Z",
        "permissions": {
          "actions": "write",
          "checks": "read",
          "contents": "write",
          "emails": "read",
          "issues": "write",
          "metadata": "read",
          "pull_requests": "write",
          "statuses": "read",
          "workflows": "write"
        },
        "events": [
          "check_run",
          "check_suite",
          "commit_comment",
          "issues",
          "issue_comment",
          "pull_request",
          "pull_request_review",
          "pull_request_review_comment",
          "pull_request_review_thread",
          "repository",
          "status",
          "sub_issues"
        ]
      },
      "state_reason": "completed",
      "pinned_comment": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25189829514,
    "node_id": "LE_lADOSNUxQM8AAAABBKnH_c8AAAAF3W5Lig",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25189829514",
    "actor": {
      "login": "Luis85",
      "id": 3923861,
      "node_id": "MDQ6VXNlcjM5MjM4NjE=",
      "avatar_url": "https://avatars.githubusercontent.com/u/3923861?v=4",
      "gravatar_id": "",
      "url": "https://api.github.com/users/Luis85",
      "html_url": "https://github.com/Luis85",
      "followers_url": "https://api.github.com/users/Luis85/followers",
      "following_url": "https://api.github.com/users/Luis85/following{/other_user}",
      "gists_url": "https://api.github.com/users/Luis85/gists{/gist_id}",
      "starred_url": "https://api.github.com/users/Luis85/starred{/owner}{/repo}",
      "subscriptions_url": "https://api.github.com/users/Luis85/subscriptions",
      "organizations_url": "https://api.github.com/users/Luis85/orgs",
      "repos_url": "https://api.github.com/users/Luis85/repos",
      "events_url": "https://api.github.com/users/Luis85/events{/privacy}",
      "received_events_url": "https://api.github.com/users/Luis85/received_events",
      "type": "User",
      "user_view_type": "public",
      "site_admin": false
    },
    "event": "labeled",
    "commit_id": null,
    "commit_url": null,
    "created_at": "2026-05-05T18:49:06Z",
    "label": {
      "name": "roadmap:quality-debt-cleanup",
      "color": "22d3ee"
    },
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/295",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/295/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/295/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/295/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/issues/295",
      "id": 4373202941,
      "node_id": "I_kwDOSNUxQM8AAAABBKnH_Q",
      "number": 295,
      "title": "Adopt Vitest to strengthen quality and automation capabilities",
      "user": {
        "login": "Luis85",
        "id": 3923861,
        "node_id": "MDQ6VXNlcjM5MjM4NjE=",
        "avatar_url": "https://avatars.githubusercontent.com/u/3923861?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/Luis85",
        "html_url": "https://github.com/Luis85",
        "followers_url": "https://api.github.com/users/Luis85/followers",
        "following_url": "https://api.github.com/users/Luis85/following{/other_user}",
        "gists_url": "https://api.github.com/users/Luis85/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/Luis85/starred{/owner}{/repo}",
        "subscriptions_url": "https://api.github.com/users/Luis85/subscriptions",
        "organizations_url": "https://api.github.com/users/Luis85/orgs",
        "repos_url": "https://api.github.com/users/Luis85/repos",
        "events_url": "https://api.github.com/users/Luis85/events{/privacy}",
        "received_events_url": "https://api.github.com/users/Luis85/received_events",
        "type": "User",
        "user_view_type": "public",
        "site_admin": false
      },
      "labels": [
        {
          "id": 10796282344,
          "node_id": "LA_kwDOSNUxQM8AAAACg4Ix6A",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/enhancement",
          "name": "enhancement",
          "color": "a2eeef",
          "default": true,
          "description": "New feature or request"
        },
        {
          "id": 10815538356,
          "node_id": "LA_kwDOSNUxQM8AAAAChKgEtA",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/area:scripts",
          "name": "area:scripts",
          "color": "5319e7",
          "default": false,
          "description": "Script tooling and verification"
        },
        {
          "id": 10845759289,
          "node_id": "LA_kwDOSNUxQM8AAAAChnUnOQ",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/P2",
          "name": "P2",
          "color": "d93f0b",
          "default": false,
          "description": "High / next-up, important but not blocking"
        },
        {
          "id": 10872208125,
          "node_id": "LA_kwDOSNUxQM8AAAACiAi6_Q",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap:quality-debt-cleanup",
          "name": "roadmap:quality-debt-cleanup",
          "color": "22d3ee",
          "default": false,
          "description": "Burn down quality debt — verify gate green, Vitest, project-review carry-forwards"
        }
      ],
      "state": "closed",
      "locked": false,
      "assignees": [],
      "milestone": null,
      "comments": 0,
      "created_at": "2026-05-03T22:51:23Z",
      "updated_at": "2026-05-06T15:54:55Z",
      "closed_at": "2026-05-06T15:54:55Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "sub_issues_summary": {
        "total": 0,
        "completed": 0,
        "percent_completed": 0
      },
      "issue_dependencies_summary": {
        "blocked_by": 0,
        "total_blocked_by": 0,
        "blocking": 0,
        "total_blocking": 0
      },
      "body": "## Goal\nAdopt Vitest as the project test framework so the template has a fast, modern, automation-friendly foundation for JavaScript/TypeScript quality checks.\n\n## Current Testing Review\nThe repository already has a meaningful TypeScript test implementation. This issue should migrate and improve it rather than introduce a parallel framework.\n\nCurrent state observed on 2026-05-04:\n\n- `package.json` exposes `npm run test`, `npm run test:scripts`, `npm run typecheck:scripts`, and `npm run verify`.\n- `npm run test` delegates to `npm run test:scripts --`.\n- `npm run test:scripts` runs `tsx scripts/test-scripts.ts`.\n- `scripts/test-scripts.ts` discovers every `tests/scripts/*.test.ts` file via `walkFiles(\"tests/scripts\", ...)` and invokes Node's built-in test runner with `node --test --import tsx ...testFiles`.\n- The current test suite contains 28 `tests/scripts/*.test.ts` files.\n- The tests consistently use `import test from \"node:test\"` and `import assert from \"node:assert/strict\"`.\n- `tsconfig.scripts.json` includes both `scripts/**/*.ts` and `tests/scripts/**/*.test.ts`, with NodeNext module settings and `types: [\"node\"]`.\n- `scripts/lib/tasks.ts` includes `test:scripts` in the full `checkTasks` list and in the fast local gate.\n- `.github/workflows/verify.yml` installs dependencies with `npm ci` and runs `npm run verify`, so CI already executes the test suite through the verify gate.\n- `tools/automation-registry.yml` registers both `npm run test` and `npm run test:scripts`, with `scripts/test-scripts.ts` as the current path.\n- Documentation references the current runner in `docs/verify-gate.md`, `docs/pr-ci-gate.md`, `scripts/README.md`, `docs/scripts/README.md`, and generated `docs/scripts/test-scripts/README.md`.\n- `scripts/check-workflow-docs.ts` expects the workflow automation contract to mention `test:scripts`.\n- Baseline verification for this issue review: `npm run test:scripts` passed with 291 passing tests, 0 failures.\n\nCurrent limitations worth addressing:\n\n- The custom runner is mostly a thin framework wrapper now that Vitest can provide discovery, filtering, reporting, watch mode, and familiar assertions.\n- Single-file or name-filtered local test runs are awkward because `scripts/test-scripts.ts` discovers and runs the full suite itself.\n- The test output and framework ergonomics are tied to Node's built-in runner even though the repo is already TypeScript-heavy and automation-focused.\n- There is no explicit test framework config file where future automation behavior, coverage, reporters, or include patterns can be centralized.\n\n## Recommended Implementation Plan\n\n1. Create a normal topic branch/worktree for this change.\n   - Follow `AGENTS.md` and `.codex/instructions.md`.\n   - Use a branch such as `issue-295-adopt-vitest`.\n   - Keep this as one concern: test-framework migration plus related docs/automation updates.\n\n2. Add Vitest as a dev dependency.\n   - Update `package.json` and `package-lock.json` with `vitest`.\n   - Keep existing Node engine compatibility in mind: the repo declares `node >=20`, while CI currently uses Node 24.\n   - Do not remove `tsx` unless the final implementation proves it is unused outside the former test runner. It is currently used by many repository scripts.\n\n3. Add a Vitest config.\n   - Add `vitest.config.ts` at the repo root unless there is a strong reason to keep config inline.\n   - Start with the existing scope: include `tests/scripts/**/*.test.ts`.\n   - Use the Node environment.\n   - Prefer explicit imports in tests instead of enabling globals, unless the project intentionally wants global `test`/`expect`.\n   - Keep the config minimal until coverage or browser-like environments are actually needed.\n\n4. Decide how to preserve the public npm script contract.\n   - Keep `npm run test` as the standard alias.\n   - Keep `npm run test:scripts` because it is referenced by `scripts/lib/tasks.ts`, `tools/automation-registry.yml`, docs, and workflow-contract checks.\n   - Preferred path: update `scripts/test-scripts.ts` into a thin compatibility wrapper around Vitest that forwards CLI arguments, so existing registry paths and generated script docs remain meaningful.\n   - Simpler alternative: change `test:scripts` directly to `vitest run tests/scripts`, then update the automation registry path and generated docs accordingly. This has a larger documentation ripple.\n\n5. Migrate the tests incrementally but consistently.\n   - Replace `import test from \"node:test\"` with Vitest imports, for example `import { test, expect } from \"vitest\"`.\n   - Either migrate assertions from `node:assert/strict` to `expect`, or keep `assert` temporarily if that produces a safer mechanical migration.\n   - If keeping `assert`, still import `test` from Vitest so the suite is actually running under Vitest.\n   - Watch for tests that monkey-patch globals such as `console.log`, `console.error`, or `process.exit`; verify cleanup still runs correctly under Vitest concurrency rules.\n   - If any test becomes order-sensitive, fix the isolation issue rather than disabling parallelism globally without a reason.\n\n6. Update type configuration only as needed.\n   - If tests use explicit `import { test, expect } from \"vitest\"`, `tsconfig.scripts.json` may not need `vitest/globals`.\n   - If globals are enabled, add the appropriate Vitest types to the TypeScript config used for tests.\n   - Run `npm run typecheck:scripts` after the migration to catch import/type drift.\n\n7. Preserve verify-gate behavior.\n   - Confirm `scripts/lib/tasks.ts` still runs the same logical stage: `test:scripts` as \"Script unit tests\".\n   - Confirm `npm run check:fast` still includes `test:scripts`.\n   - Confirm `.github/workflows/verify.yml` does not need a separate Vitest command because it already runs `npm run verify`.\n   - Do not weaken or remove any existing check to make the migration pass.\n\n8. Update automation metadata.\n   - Update `tools/automation-registry.yml` if command text, paths, purpose, JSON behavior, or rerun commands change.\n   - Run `npm run check:automation-registry` after edits.\n   - If new automation surfaces are added, run `npm run automation:registry:discover` and decide whether any discovered entries belong in the registry.\n\n9. Update documentation.\n   - Update `docs/verify-gate.md` to say the template repo uses Vitest for script unit tests.\n   - Update `docs/pr-ci-gate.md` if the listed gate or local iteration guidance changes.\n   - Update `scripts/README.md` / generated script docs if `scripts/test-scripts.ts` changes materially.\n   - Search for stale direct runner guidance with `rg \"node --test|test:scripts|scripts/test-scripts|Vitest|vitest\"` and update only current, user-facing guidance. Historical plans under `docs/superpowers/` can usually remain historical unless they are treated as active instructions.\n\n10. Verify locally.\n   - Run `npm run test:scripts`.\n   - Run `npm run test -- --run` or the chosen documented single-command equivalent if the wrapper forwards args.\n   - Run `npm run typecheck:scripts`.\n   - Run `npm run check:fast`.\n   - Run `npm run verify` before pushing.\n   - If the migration changes generated script docs, run the relevant fix command first, then rerun verify.\n\n11. Open the PR with explicit migration notes.\n   - Link this issue.\n   - Include the old baseline: Node test runner, 28 test files, 291 passing tests.\n   - Include the new command behavior, especially how to run the full suite, one file, and a name-filtered test.\n   - Report verification exactly.\n\n## Acceptance Criteria\n\n- Vitest is installed and committed through `package.json` and `package-lock.json`.\n- The repository has a clear Vitest configuration or an intentionally documented config-free setup.\n- `npm run test` and `npm run test:scripts` still work.\n- `npm run test:scripts` runs the existing `tests/scripts/**/*.test.ts` suite under Vitest.\n- The migrated suite preserves the current coverage surface: the existing 28 test files still execute, and the suite remains green.\n- A contributor can run either the whole test suite or a targeted test file/name without bypassing project conventions.\n- `npm run verify` still includes the test stage through `scripts/lib/tasks.ts`.\n- `.github/workflows/verify.yml` continues to exercise the Vitest-backed tests through `npm run verify`.\n- `tools/automation-registry.yml` remains accurate for `npm run test` and `npm run test:scripts`.\n- Docs that describe local verification and test execution are updated.\n- No existing quality gate is weakened, skipped, or removed.\n\n## Suggested Files To Inspect First\n\n- `package.json`\n- `package-lock.json`\n- `scripts/test-scripts.ts`\n- `scripts/lib/tasks.ts`\n- `scripts/lib/runner.ts`\n- `tests/scripts/*.test.ts`\n- `tsconfig.scripts.json`\n- `.github/workflows/verify.yml`\n- `tools/automation-registry.yml`\n- `docs/verify-gate.md`\n- `docs/pr-ci-gate.md`\n- `scripts/README.md`\n- `docs/scripts/test-scripts/README.md`\n- `scripts/check-workflow-docs.ts`\n\n## Risks / Watchpoints\n\n- Vitest may expose test isolation assumptions hidden by the current Node runner invocation.\n- Tests that patch `process.exit`, `console`, or environment variables need careful cleanup to remain reliable under Vitest.\n- Changing `test:scripts` without updating `tools/automation-registry.yml` will fail automation-registry checks.\n- Enabling Vitest globals without TypeScript config updates can create typecheck failures.\n- Replacing the wrapper entirely may require generated docs updates and workflow-doc contract updates.\n- Adding coverage should be treated as a follow-up unless it is kept minimal; this issue is primarily framework adoption and automation ergonomics.\n\n## Out Of Scope\n\n- Replacing non-JS validation tools that remain useful for docs, shell scripts, repository policy checks, security scans, or release readiness.\n- Weakening `npm run verify` to speed up migration.\n- Large-scale test rewrites that change what behavior is covered beyond the framework migration.\n- Introducing browser/DOM testing unless a concrete test requires it.",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/295/reactions",
        "total_count": 0,
        "+1": 0,
        "-1": 0,
        "laugh": 0,
        "hooray": 0,
        "confused": 0,
        "heart": 0,
        "rocket": 0,
        "eyes": 0
      },
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/295/timeline",
      "performed_via_github_app": {
        "id": 1144995,
        "client_id": "Iv23liVemv8A9if9v0F2",
        "slug": "chatgpt-codex-connector",
        "node_id": "A_kwHOAOQ6Gs4AEXij",
        "owner": {
          "login": "openai",
          "id": 14957082,
          "node_id": "MDEyOk9yZ2FuaXphdGlvbjE0OTU3MDgy",
          "avatar_url": "https://avatars.githubusercontent.com/u/14957082?v=4",
          "gravatar_id": "",
          "url": "https://api.github.com/users/openai",
          "html_url": "https://github.com/openai",
          "followers_url": "https://api.github.com/users/openai/followers",
          "following_url": "https://api.github.com/users/openai/following{/other_user}",
          "gists_url": "https://api.github.com/users/openai/gists{/gist_id}",
          "starred_url": "https://api.github.com/users/openai/starred{/owner}{/repo}",
          "subscriptions_url": "https://api.github.com/users/openai/subscriptions",
          "organizations_url": "https://api.github.com/users/openai/orgs",
          "repos_url": "https://api.github.com/users/openai/repos",
          "events_url": "https://api.github.com/users/openai/events{/privacy}",
          "received_events_url": "https://api.github.com/users/openai/received_events",
          "type": "Organization",
          "user_view_type": "public",
          "site_admin": false
        },
        "name": "ChatGPT Codex Connector",
        "description": "Bring ChatGPT and Codex to your GitHub repositories.",
        "external_url": "https://www.chatgpt.com",
        "html_url": "https://github.com/apps/chatgpt-codex-connector",
        "created_at": "2025-02-14T01:37:05Z",
        "updated_at": "2026-04-20T16:37:15Z",
        "permissions": {
          "actions": "write",
          "checks": "read",
          "contents": "write",
          "emails": "read",
          "issues": "write",
          "metadata": "read",
          "pull_requests": "write",
          "statuses": "read",
          "workflows": "write"
        },
        "events": [
          "check_run",
          "check_suite",
          "commit_comment",
          "issues",
          "issue_comment",
          "pull_request",
          "pull_request_review",
          "pull_request_review_comment",
          "pull_request_review_thread",
          "repository",
          "status",
          "sub_issues"
        ]
      },
      "state_reason": "completed",
      "pinned_comment": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25114283882,
    "node_id": "LE_lADOSNUxQM8AAAABBKnH_c8AAAAF2O2Pag",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25114283882",
    "actor": {
      "login": "Luis85",
      "id": 3923861,
      "node_id": "MDQ6VXNlcjM5MjM4NjE=",
      "avatar_url": "https://avatars.githubusercontent.com/u/3923861?v=4",
      "gravatar_id": "",
      "url": "https://api.github.com/users/Luis85",
      "html_url": "https://github.com/Luis85",
      "followers_url": "https://api.github.com/users/Luis85/followers",
      "following_url": "https://api.github.com/users/Luis85/following{/other_user}",
      "gists_url": "https://api.github.com/users/Luis85/gists{/gist_id}",
      "starred_url": "https://api.github.com/users/Luis85/starred{/owner}{/repo}",
      "subscriptions_url": "https://api.github.com/users/Luis85/subscriptions",
      "organizations_url": "https://api.github.com/users/Luis85/orgs",
      "repos_url": "https://api.github.com/users/Luis85/repos",
      "events_url": "https://api.github.com/users/Luis85/events{/privacy}",
      "received_events_url": "https://api.github.com/users/Luis85/received_events",
      "type": "User",
      "user_view_type": "public",
      "site_admin": false
    },
    "event": "labeled",
    "commit_id": null,
    "commit_url": null,
    "created_at": "2026-05-03T23:56:50Z",
    "label": {
      "name": "P2",
      "color": "d93f0b"
    },
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/295",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/295/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/295/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/295/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/issues/295",
      "id": 4373202941,
      "node_id": "I_kwDOSNUxQM8AAAABBKnH_Q",
      "number": 295,
      "title": "Adopt Vitest to strengthen quality and automation capabilities",
      "user": {
        "login": "Luis85",
        "id": 3923861,
        "node_id": "MDQ6VXNlcjM5MjM4NjE=",
        "avatar_url": "https://avatars.githubusercontent.com/u/3923861?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/Luis85",
        "html_url": "https://github.com/Luis85",
        "followers_url": "https://api.github.com/users/Luis85/followers",
        "following_url": "https://api.github.com/users/Luis85/following{/other_user}",
        "gists_url": "https://api.github.com/users/Luis85/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/Luis85/starred{/owner}{/repo}",
        "subscriptions_url": "https://api.github.com/users/Luis85/subscriptions",
        "organizations_url": "https://api.github.com/users/Luis85/orgs",
        "repos_url": "https://api.github.com/users/Luis85/repos",
        "events_url": "https://api.github.com/users/Luis85/events{/privacy}",
        "received_events_url": "https://api.github.com/users/Luis85/received_events",
        "type": "User",
        "user_view_type": "public",
        "site_admin": false
      },
      "labels": [
        {
          "id": 10796282344,
          "node_id": "LA_kwDOSNUxQM8AAAACg4Ix6A",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/enhancement",
          "name": "enhancement",
          "color": "a2eeef",
          "default": true,
          "description": "New feature or request"
        },
        {
          "id": 10815538356,
          "node_id": "LA_kwDOSNUxQM8AAAAChKgEtA",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/area:scripts",
          "name": "area:scripts",
          "color": "5319e7",
          "default": false,
          "description": "Script tooling and verification"
        },
        {
          "id": 10845759289,
          "node_id": "LA_kwDOSNUxQM8AAAAChnUnOQ",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/P2",
          "name": "P2",
          "color": "d93f0b",
          "default": false,
          "description": "High / next-up, important but not blocking"
        },
        {
          "id": 10872208125,
          "node_id": "LA_kwDOSNUxQM8AAAACiAi6_Q",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap:quality-debt-cleanup",
          "name": "roadmap:quality-debt-cleanup",
          "color": "22d3ee",
          "default": false,
          "description": "Burn down quality debt — verify gate green, Vitest, project-review carry-forwards"
        }
      ],
      "state": "closed",
      "locked": false,
      "assignees": [],
      "milestone": null,
      "comments": 0,
      "created_at": "2026-05-03T22:51:23Z",
      "updated_at": "2026-05-06T15:54:55Z",
      "closed_at": "2026-05-06T15:54:55Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "sub_issues_summary": {
        "total": 0,
        "completed": 0,
        "percent_completed": 0
      },
      "issue_dependencies_summary": {
        "blocked_by": 0,
        "total_blocked_by": 0,
        "blocking": 0,
        "total_blocking": 0
      },
      "body": "## Goal\nAdopt Vitest as the project test framework so the template has a fast, modern, automation-friendly foundation for JavaScript/TypeScript quality checks.\n\n## Current Testing Review\nThe repository already has a meaningful TypeScript test implementation. This issue should migrate and improve it rather than introduce a parallel framework.\n\nCurrent state observed on 2026-05-04:\n\n- `package.json` exposes `npm run test`, `npm run test:scripts`, `npm run typecheck:scripts`, and `npm run verify`.\n- `npm run test` delegates to `npm run test:scripts --`.\n- `npm run test:scripts` runs `tsx scripts/test-scripts.ts`.\n- `scripts/test-scripts.ts` discovers every `tests/scripts/*.test.ts` file via `walkFiles(\"tests/scripts\", ...)` and invokes Node's built-in test runner with `node --test --import tsx ...testFiles`.\n- The current test suite contains 28 `tests/scripts/*.test.ts` files.\n- The tests consistently use `import test from \"node:test\"` and `import assert from \"node:assert/strict\"`.\n- `tsconfig.scripts.json` includes both `scripts/**/*.ts` and `tests/scripts/**/*.test.ts`, with NodeNext module settings and `types: [\"node\"]`.\n- `scripts/lib/tasks.ts` includes `test:scripts` in the full `checkTasks` list and in the fast local gate.\n- `.github/workflows/verify.yml` installs dependencies with `npm ci` and runs `npm run verify`, so CI already executes the test suite through the verify gate.\n- `tools/automation-registry.yml` registers both `npm run test` and `npm run test:scripts`, with `scripts/test-scripts.ts` as the current path.\n- Documentation references the current runner in `docs/verify-gate.md`, `docs/pr-ci-gate.md`, `scripts/README.md`, `docs/scripts/README.md`, and generated `docs/scripts/test-scripts/README.md`.\n- `scripts/check-workflow-docs.ts` expects the workflow automation contract to mention `test:scripts`.\n- Baseline verification for this issue review: `npm run test:scripts` passed with 291 passing tests, 0 failures.\n\nCurrent limitations worth addressing:\n\n- The custom runner is mostly a thin framework wrapper now that Vitest can provide discovery, filtering, reporting, watch mode, and familiar assertions.\n- Single-file or name-filtered local test runs are awkward because `scripts/test-scripts.ts` discovers and runs the full suite itself.\n- The test output and framework ergonomics are tied to Node's built-in runner even though the repo is already TypeScript-heavy and automation-focused.\n- There is no explicit test framework config file where future automation behavior, coverage, reporters, or include patterns can be centralized.\n\n## Recommended Implementation Plan\n\n1. Create a normal topic branch/worktree for this change.\n   - Follow `AGENTS.md` and `.codex/instructions.md`.\n   - Use a branch such as `issue-295-adopt-vitest`.\n   - Keep this as one concern: test-framework migration plus related docs/automation updates.\n\n2. Add Vitest as a dev dependency.\n   - Update `package.json` and `package-lock.json` with `vitest`.\n   - Keep existing Node engine compatibility in mind: the repo declares `node >=20`, while CI currently uses Node 24.\n   - Do not remove `tsx` unless the final implementation proves it is unused outside the former test runner. It is currently used by many repository scripts.\n\n3. Add a Vitest config.\n   - Add `vitest.config.ts` at the repo root unless there is a strong reason to keep config inline.\n   - Start with the existing scope: include `tests/scripts/**/*.test.ts`.\n   - Use the Node environment.\n   - Prefer explicit imports in tests instead of enabling globals, unless the project intentionally wants global `test`/`expect`.\n   - Keep the config minimal until coverage or browser-like environments are actually needed.\n\n4. Decide how to preserve the public npm script contract.\n   - Keep `npm run test` as the standard alias.\n   - Keep `npm run test:scripts` because it is referenced by `scripts/lib/tasks.ts`, `tools/automation-registry.yml`, docs, and workflow-contract checks.\n   - Preferred path: update `scripts/test-scripts.ts` into a thin compatibility wrapper around Vitest that forwards CLI arguments, so existing registry paths and generated script docs remain meaningful.\n   - Simpler alternative: change `test:scripts` directly to `vitest run tests/scripts`, then update the automation registry path and generated docs accordingly. This has a larger documentation ripple.\n\n5. Migrate the tests incrementally but consistently.\n   - Replace `import test from \"node:test\"` with Vitest imports, for example `import { test, expect } from \"vitest\"`.\n   - Either migrate assertions from `node:assert/strict` to `expect`, or keep `assert` temporarily if that produces a safer mechanical migration.\n   - If keeping `assert`, still import `test` from Vitest so the suite is actually running under Vitest.\n   - Watch for tests that monkey-patch globals such as `console.log`, `console.error`, or `process.exit`; verify cleanup still runs correctly under Vitest concurrency rules.\n   - If any test becomes order-sensitive, fix the isolation issue rather than disabling parallelism globally without a reason.\n\n6. Update type configuration only as needed.\n   - If tests use explicit `import { test, expect } from \"vitest\"`, `tsconfig.scripts.json` may not need `vitest/globals`.\n   - If globals are enabled, add the appropriate Vitest types to the TypeScript config used for tests.\n   - Run `npm run typecheck:scripts` after the migration to catch import/type drift.\n\n7. Preserve verify-gate behavior.\n   - Confirm `scripts/lib/tasks.ts` still runs the same logical stage: `test:scripts` as \"Script unit tests\".\n   - Confirm `npm run check:fast` still includes `test:scripts`.\n   - Confirm `.github/workflows/verify.yml` does not need a separate Vitest command because it already runs `npm run verify`.\n   - Do not weaken or remove any existing check to make the migration pass.\n\n8. Update automation metadata.\n   - Update `tools/automation-registry.yml` if command text, paths, purpose, JSON behavior, or rerun commands change.\n   - Run `npm run check:automation-registry` after edits.\n   - If new automation surfaces are added, run `npm run automation:registry:discover` and decide whether any discovered entries belong in the registry.\n\n9. Update documentation.\n   - Update `docs/verify-gate.md` to say the template repo uses Vitest for script unit tests.\n   - Update `docs/pr-ci-gate.md` if the listed gate or local iteration guidance changes.\n   - Update `scripts/README.md` / generated script docs if `scripts/test-scripts.ts` changes materially.\n   - Search for stale direct runner guidance with `rg \"node --test|test:scripts|scripts/test-scripts|Vitest|vitest\"` and update only current, user-facing guidance. Historical plans under `docs/superpowers/` can usually remain historical unless they are treated as active instructions.\n\n10. Verify locally.\n   - Run `npm run test:scripts`.\n   - Run `npm run test -- --run` or the chosen documented single-command equivalent if the wrapper forwards args.\n   - Run `npm run typecheck:scripts`.\n   - Run `npm run check:fast`.\n   - Run `npm run verify` before pushing.\n   - If the migration changes generated script docs, run the relevant fix command first, then rerun verify.\n\n11. Open the PR with explicit migration notes.\n   - Link this issue.\n   - Include the old baseline: Node test runner, 28 test files, 291 passing tests.\n   - Include the new command behavior, especially how to run the full suite, one file, and a name-filtered test.\n   - Report verification exactly.\n\n## Acceptance Criteria\n\n- Vitest is installed and committed through `package.json` and `package-lock.json`.\n- The repository has a clear Vitest configuration or an intentionally documented config-free setup.\n- `npm run test` and `npm run test:scripts` still work.\n- `npm run test:scripts` runs the existing `tests/scripts/**/*.test.ts` suite under Vitest.\n- The migrated suite preserves the current coverage surface: the existing 28 test files still execute, and the suite remains green.\n- A contributor can run either the whole test suite or a targeted test file/name without bypassing project conventions.\n- `npm run verify` still includes the test stage through `scripts/lib/tasks.ts`.\n- `.github/workflows/verify.yml` continues to exercise the Vitest-backed tests through `npm run verify`.\n- `tools/automation-registry.yml` remains accurate for `npm run test` and `npm run test:scripts`.\n- Docs that describe local verification and test execution are updated.\n- No existing quality gate is weakened, skipped, or removed.\n\n## Suggested Files To Inspect First\n\n- `package.json`\n- `package-lock.json`\n- `scripts/test-scripts.ts`\n- `scripts/lib/tasks.ts`\n- `scripts/lib/runner.ts`\n- `tests/scripts/*.test.ts`\n- `tsconfig.scripts.json`\n- `.github/workflows/verify.yml`\n- `tools/automation-registry.yml`\n- `docs/verify-gate.md`\n- `docs/pr-ci-gate.md`\n- `scripts/README.md`\n- `docs/scripts/test-scripts/README.md`\n- `scripts/check-workflow-docs.ts`\n\n## Risks / Watchpoints\n\n- Vitest may expose test isolation assumptions hidden by the current Node runner invocation.\n- Tests that patch `process.exit`, `console`, or environment variables need careful cleanup to remain reliable under Vitest.\n- Changing `test:scripts` without updating `tools/automation-registry.yml` will fail automation-registry checks.\n- Enabling Vitest globals without TypeScript config updates can create typecheck failures.\n- Replacing the wrapper entirely may require generated docs updates and workflow-doc contract updates.\n- Adding coverage should be treated as a follow-up unless it is kept minimal; this issue is primarily framework adoption and automation ergonomics.\n\n## Out Of Scope\n\n- Replacing non-JS validation tools that remain useful for docs, shell scripts, repository policy checks, security scans, or release readiness.\n- Weakening `npm run verify` to speed up migration.\n- Large-scale test rewrites that change what behavior is covered beyond the framework migration.\n- Introducing browser/DOM testing unless a concrete test requires it.",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/295/reactions",
        "total_count": 0,
        "+1": 0,
        "-1": 0,
        "laugh": 0,
        "hooray": 0,
        "confused": 0,
        "heart": 0,
        "rocket": 0,
        "eyes": 0
      },
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/295/timeline",
      "performed_via_github_app": {
        "id": 1144995,
        "client_id": "Iv23liVemv8A9if9v0F2",
        "slug": "chatgpt-codex-connector",
        "node_id": "A_kwHOAOQ6Gs4AEXij",
        "owner": {
          "login": "openai",
          "id": 14957082,
          "node_id": "MDEyOk9yZ2FuaXphdGlvbjE0OTU3MDgy",
          "avatar_url": "https://avatars.githubusercontent.com/u/14957082?v=4",
          "gravatar_id": "",
          "url": "https://api.github.com/users/openai",
          "html_url": "https://github.com/openai",
          "followers_url": "https://api.github.com/users/openai/followers",
          "following_url": "https://api.github.com/users/openai/following{/other_user}",
          "gists_url": "https://api.github.com/users/openai/gists{/gist_id}",
          "starred_url": "https://api.github.com/users/openai/starred{/owner}{/repo}",
          "subscriptions_url": "https://api.github.com/users/openai/subscriptions",
          "organizations_url": "https://api.github.com/users/openai/orgs",
          "repos_url": "https://api.github.com/users/openai/repos",
          "events_url": "https://api.github.com/users/openai/events{/privacy}",
          "received_events_url": "https://api.github.com/users/openai/received_events",
          "type": "Organization",
          "user_view_type": "public",
          "site_admin": false
        },
        "name": "ChatGPT Codex Connector",
        "description": "Bring ChatGPT and Codex to your GitHub repositories.",
        "external_url": "https://www.chatgpt.com",
        "html_url": "https://github.com/apps/chatgpt-codex-connector",
        "created_at": "2025-02-14T01:37:05Z",
        "updated_at": "2026-04-20T16:37:15Z",
        "permissions": {
          "actions": "write",
          "checks": "read",
          "contents": "write",
          "emails": "read",
          "issues": "write",
          "metadata": "read",
          "pull_requests": "write",
          "statuses": "read",
          "workflows": "write"
        },
        "events": [
          "check_run",
          "check_suite",
          "commit_comment",
          "issues",
          "issue_comment",
          "pull_request",
          "pull_request_review",
          "pull_request_review_comment",
          "pull_request_review_thread",
          "repository",
          "status",
          "sub_issues"
        ]
      },
      "state_reason": "completed",
      "pinned_comment": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25114283875,
    "node_id": "LE_lADOSNUxQM8AAAABBKnH_c8AAAAF2O2PYw",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25114283875",
    "actor": {
      "login": "Luis85",
      "id": 3923861,
      "node_id": "MDQ6VXNlcjM5MjM4NjE=",
      "avatar_url": "https://avatars.githubusercontent.com/u/3923861?v=4",
      "gravatar_id": "",
      "url": "https://api.github.com/users/Luis85",
      "html_url": "https://github.com/Luis85",
      "followers_url": "https://api.github.com/users/Luis85/followers",
      "following_url": "https://api.github.com/users/Luis85/following{/other_user}",
      "gists_url": "https://api.github.com/users/Luis85/gists{/gist_id}",
      "starred_url": "https://api.github.com/users/Luis85/starred{/owner}{/repo}",
      "subscriptions_url": "https://api.github.com/users/Luis85/subscriptions",
      "organizations_url": "https://api.github.com/users/Luis85/orgs",
      "repos_url": "https://api.github.com/users/Luis85/repos",
      "events_url": "https://api.github.com/users/Luis85/events{/privacy}",
      "received_events_url": "https://api.github.com/users/Luis85/received_events",
      "type": "User",
      "user_view_type": "public",
      "site_admin": false
    },
    "event": "labeled",
    "commit_id": null,
    "commit_url": null,
    "created_at": "2026-05-03T23:56:49Z",
    "label": {
      "name": "area:scripts",
      "color": "5319e7"
    },
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/295",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/295/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/295/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/295/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/issues/295",
      "id": 4373202941,
      "node_id": "I_kwDOSNUxQM8AAAABBKnH_Q",
      "number": 295,
      "title": "Adopt Vitest to strengthen quality and automation capabilities",
      "user": {
        "login": "Luis85",
        "id": 3923861,
        "node_id": "MDQ6VXNlcjM5MjM4NjE=",
        "avatar_url": "https://avatars.githubusercontent.com/u/3923861?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/Luis85",
        "html_url": "https://github.com/Luis85",
        "followers_url": "https://api.github.com/users/Luis85/followers",
        "following_url": "https://api.github.com/users/Luis85/following{/other_user}",
        "gists_url": "https://api.github.com/users/Luis85/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/Luis85/starred{/owner}{/repo}",
        "subscriptions_url": "https://api.github.com/users/Luis85/subscriptions",
        "organizations_url": "https://api.github.com/users/Luis85/orgs",
        "repos_url": "https://api.github.com/users/Luis85/repos",
        "events_url": "https://api.github.com/users/Luis85/events{/privacy}",
        "received_events_url": "https://api.github.com/users/Luis85/received_events",
        "type": "User",
        "user_view_type": "public",
        "site_admin": false
      },
      "labels": [
        {
          "id": 10796282344,
          "node_id": "LA_kwDOSNUxQM8AAAACg4Ix6A",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/enhancement",
          "name": "enhancement",
          "color": "a2eeef",
          "default": true,
          "description": "New feature or request"
        },
        {
          "id": 10815538356,
          "node_id": "LA_kwDOSNUxQM8AAAAChKgEtA",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/area:scripts",
          "name": "area:scripts",
          "color": "5319e7",
          "default": false,
          "description": "Script tooling and verification"
        },
        {
          "id": 10845759289,
          "node_id": "LA_kwDOSNUxQM8AAAAChnUnOQ",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/P2",
          "name": "P2",
          "color": "d93f0b",
          "default": false,
          "description": "High / next-up, important but not blocking"
        },
        {
          "id": 10872208125,
          "node_id": "LA_kwDOSNUxQM8AAAACiAi6_Q",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap:quality-debt-cleanup",
          "name": "roadmap:quality-debt-cleanup",
          "color": "22d3ee",
          "default": false,
          "description": "Burn down quality debt — verify gate green, Vitest, project-review carry-forwards"
        }
      ],
      "state": "closed",
      "locked": false,
      "assignees": [],
      "milestone": null,
      "comments": 0,
      "created_at": "2026-05-03T22:51:23Z",
      "updated_at": "2026-05-06T15:54:55Z",
      "closed_at": "2026-05-06T15:54:55Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "sub_issues_summary": {
        "total": 0,
        "completed": 0,
        "percent_completed": 0
      },
      "issue_dependencies_summary": {
        "blocked_by": 0,
        "total_blocked_by": 0,
        "blocking": 0,
        "total_blocking": 0
      },
      "body": "## Goal\nAdopt Vitest as the project test framework so the template has a fast, modern, automation-friendly foundation for JavaScript/TypeScript quality checks.\n\n## Current Testing Review\nThe repository already has a meaningful TypeScript test implementation. This issue should migrate and improve it rather than introduce a parallel framework.\n\nCurrent state observed on 2026-05-04:\n\n- `package.json` exposes `npm run test`, `npm run test:scripts`, `npm run typecheck:scripts`, and `npm run verify`.\n- `npm run test` delegates to `npm run test:scripts --`.\n- `npm run test:scripts` runs `tsx scripts/test-scripts.ts`.\n- `scripts/test-scripts.ts` discovers every `tests/scripts/*.test.ts` file via `walkFiles(\"tests/scripts\", ...)` and invokes Node's built-in test runner with `node --test --import tsx ...testFiles`.\n- The current test suite contains 28 `tests/scripts/*.test.ts` files.\n- The tests consistently use `import test from \"node:test\"` and `import assert from \"node:assert/strict\"`.\n- `tsconfig.scripts.json` includes both `scripts/**/*.ts` and `tests/scripts/**/*.test.ts`, with NodeNext module settings and `types: [\"node\"]`.\n- `scripts/lib/tasks.ts` includes `test:scripts` in the full `checkTasks` list and in the fast local gate.\n- `.github/workflows/verify.yml` installs dependencies with `npm ci` and runs `npm run verify`, so CI already executes the test suite through the verify gate.\n- `tools/automation-registry.yml` registers both `npm run test` and `npm run test:scripts`, with `scripts/test-scripts.ts` as the current path.\n- Documentation references the current runner in `docs/verify-gate.md`, `docs/pr-ci-gate.md`, `scripts/README.md`, `docs/scripts/README.md`, and generated `docs/scripts/test-scripts/README.md`.\n- `scripts/check-workflow-docs.ts` expects the workflow automation contract to mention `test:scripts`.\n- Baseline verification for this issue review: `npm run test:scripts` passed with 291 passing tests, 0 failures.\n\nCurrent limitations worth addressing:\n\n- The custom runner is mostly a thin framework wrapper now that Vitest can provide discovery, filtering, reporting, watch mode, and familiar assertions.\n- Single-file or name-filtered local test runs are awkward because `scripts/test-scripts.ts` discovers and runs the full suite itself.\n- The test output and framework ergonomics are tied to Node's built-in runner even though the repo is already TypeScript-heavy and automation-focused.\n- There is no explicit test framework config file where future automation behavior, coverage, reporters, or include patterns can be centralized.\n\n## Recommended Implementation Plan\n\n1. Create a normal topic branch/worktree for this change.\n   - Follow `AGENTS.md` and `.codex/instructions.md`.\n   - Use a branch such as `issue-295-adopt-vitest`.\n   - Keep this as one concern: test-framework migration plus related docs/automation updates.\n\n2. Add Vitest as a dev dependency.\n   - Update `package.json` and `package-lock.json` with `vitest`.\n   - Keep existing Node engine compatibility in mind: the repo declares `node >=20`, while CI currently uses Node 24.\n   - Do not remove `tsx` unless the final implementation proves it is unused outside the former test runner. It is currently used by many repository scripts.\n\n3. Add a Vitest config.\n   - Add `vitest.config.ts` at the repo root unless there is a strong reason to keep config inline.\n   - Start with the existing scope: include `tests/scripts/**/*.test.ts`.\n   - Use the Node environment.\n   - Prefer explicit imports in tests instead of enabling globals, unless the project intentionally wants global `test`/`expect`.\n   - Keep the config minimal until coverage or browser-like environments are actually needed.\n\n4. Decide how to preserve the public npm script contract.\n   - Keep `npm run test` as the standard alias.\n   - Keep `npm run test:scripts` because it is referenced by `scripts/lib/tasks.ts`, `tools/automation-registry.yml`, docs, and workflow-contract checks.\n   - Preferred path: update `scripts/test-scripts.ts` into a thin compatibility wrapper around Vitest that forwards CLI arguments, so existing registry paths and generated script docs remain meaningful.\n   - Simpler alternative: change `test:scripts` directly to `vitest run tests/scripts`, then update the automation registry path and generated docs accordingly. This has a larger documentation ripple.\n\n5. Migrate the tests incrementally but consistently.\n   - Replace `import test from \"node:test\"` with Vitest imports, for example `import { test, expect } from \"vitest\"`.\n   - Either migrate assertions from `node:assert/strict` to `expect`, or keep `assert` temporarily if that produces a safer mechanical migration.\n   - If keeping `assert`, still import `test` from Vitest so the suite is actually running under Vitest.\n   - Watch for tests that monkey-patch globals such as `console.log`, `console.error`, or `process.exit`; verify cleanup still runs correctly under Vitest concurrency rules.\n   - If any test becomes order-sensitive, fix the isolation issue rather than disabling parallelism globally without a reason.\n\n6. Update type configuration only as needed.\n   - If tests use explicit `import { test, expect } from \"vitest\"`, `tsconfig.scripts.json` may not need `vitest/globals`.\n   - If globals are enabled, add the appropriate Vitest types to the TypeScript config used for tests.\n   - Run `npm run typecheck:scripts` after the migration to catch import/type drift.\n\n7. Preserve verify-gate behavior.\n   - Confirm `scripts/lib/tasks.ts` still runs the same logical stage: `test:scripts` as \"Script unit tests\".\n   - Confirm `npm run check:fast` still includes `test:scripts`.\n   - Confirm `.github/workflows/verify.yml` does not need a separate Vitest command because it already runs `npm run verify`.\n   - Do not weaken or remove any existing check to make the migration pass.\n\n8. Update automation metadata.\n   - Update `tools/automation-registry.yml` if command text, paths, purpose, JSON behavior, or rerun commands change.\n   - Run `npm run check:automation-registry` after edits.\n   - If new automation surfaces are added, run `npm run automation:registry:discover` and decide whether any discovered entries belong in the registry.\n\n9. Update documentation.\n   - Update `docs/verify-gate.md` to say the template repo uses Vitest for script unit tests.\n   - Update `docs/pr-ci-gate.md` if the listed gate or local iteration guidance changes.\n   - Update `scripts/README.md` / generated script docs if `scripts/test-scripts.ts` changes materially.\n   - Search for stale direct runner guidance with `rg \"node --test|test:scripts|scripts/test-scripts|Vitest|vitest\"` and update only current, user-facing guidance. Historical plans under `docs/superpowers/` can usually remain historical unless they are treated as active instructions.\n\n10. Verify locally.\n   - Run `npm run test:scripts`.\n   - Run `npm run test -- --run` or the chosen documented single-command equivalent if the wrapper forwards args.\n   - Run `npm run typecheck:scripts`.\n   - Run `npm run check:fast`.\n   - Run `npm run verify` before pushing.\n   - If the migration changes generated script docs, run the relevant fix command first, then rerun verify.\n\n11. Open the PR with explicit migration notes.\n   - Link this issue.\n   - Include the old baseline: Node test runner, 28 test files, 291 passing tests.\n   - Include the new command behavior, especially how to run the full suite, one file, and a name-filtered test.\n   - Report verification exactly.\n\n## Acceptance Criteria\n\n- Vitest is installed and committed through `package.json` and `package-lock.json`.\n- The repository has a clear Vitest configuration or an intentionally documented config-free setup.\n- `npm run test` and `npm run test:scripts` still work.\n- `npm run test:scripts` runs the existing `tests/scripts/**/*.test.ts` suite under Vitest.\n- The migrated suite preserves the current coverage surface: the existing 28 test files still execute, and the suite remains green.\n- A contributor can run either the whole test suite or a targeted test file/name without bypassing project conventions.\n- `npm run verify` still includes the test stage through `scripts/lib/tasks.ts`.\n- `.github/workflows/verify.yml` continues to exercise the Vitest-backed tests through `npm run verify`.\n- `tools/automation-registry.yml` remains accurate for `npm run test` and `npm run test:scripts`.\n- Docs that describe local verification and test execution are updated.\n- No existing quality gate is weakened, skipped, or removed.\n\n## Suggested Files To Inspect First\n\n- `package.json`\n- `package-lock.json`\n- `scripts/test-scripts.ts`\n- `scripts/lib/tasks.ts`\n- `scripts/lib/runner.ts`\n- `tests/scripts/*.test.ts`\n- `tsconfig.scripts.json`\n- `.github/workflows/verify.yml`\n- `tools/automation-registry.yml`\n- `docs/verify-gate.md`\n- `docs/pr-ci-gate.md`\n- `scripts/README.md`\n- `docs/scripts/test-scripts/README.md`\n- `scripts/check-workflow-docs.ts`\n\n## Risks / Watchpoints\n\n- Vitest may expose test isolation assumptions hidden by the current Node runner invocation.\n- Tests that patch `process.exit`, `console`, or environment variables need careful cleanup to remain reliable under Vitest.\n- Changing `test:scripts` without updating `tools/automation-registry.yml` will fail automation-registry checks.\n- Enabling Vitest globals without TypeScript config updates can create typecheck failures.\n- Replacing the wrapper entirely may require generated docs updates and workflow-doc contract updates.\n- Adding coverage should be treated as a follow-up unless it is kept minimal; this issue is primarily framework adoption and automation ergonomics.\n\n## Out Of Scope\n\n- Replacing non-JS validation tools that remain useful for docs, shell scripts, repository policy checks, security scans, or release readiness.\n- Weakening `npm run verify` to speed up migration.\n- Large-scale test rewrites that change what behavior is covered beyond the framework migration.\n- Introducing browser/DOM testing unless a concrete test requires it.",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/295/reactions",
        "total_count": 0,
        "+1": 0,
        "-1": 0,
        "laugh": 0,
        "hooray": 0,
        "confused": 0,
        "heart": 0,
        "rocket": 0,
        "eyes": 0
      },
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/295/timeline",
      "performed_via_github_app": {
        "id": 1144995,
        "client_id": "Iv23liVemv8A9if9v0F2",
        "slug": "chatgpt-codex-connector",
        "node_id": "A_kwHOAOQ6Gs4AEXij",
        "owner": {
          "login": "openai",
          "id": 14957082,
          "node_id": "MDEyOk9yZ2FuaXphdGlvbjE0OTU3MDgy",
          "avatar_url": "https://avatars.githubusercontent.com/u/14957082?v=4",
          "gravatar_id": "",
          "url": "https://api.github.com/users/openai",
          "html_url": "https://github.com/openai",
          "followers_url": "https://api.github.com/users/openai/followers",
          "following_url": "https://api.github.com/users/openai/following{/other_user}",
          "gists_url": "https://api.github.com/users/openai/gists{/gist_id}",
          "starred_url": "https://api.github.com/users/openai/starred{/owner}{/repo}",
          "subscriptions_url": "https://api.github.com/users/openai/subscriptions",
          "organizations_url": "https://api.github.com/users/openai/orgs",
          "repos_url": "https://api.github.com/users/openai/repos",
          "events_url": "https://api.github.com/users/openai/events{/privacy}",
          "received_events_url": "https://api.github.com/users/openai/received_events",
          "type": "Organization",
          "user_view_type": "public",
          "site_admin": false
        },
        "name": "ChatGPT Codex Connector",
        "description": "Bring ChatGPT and Codex to your GitHub repositories.",
        "external_url": "https://www.chatgpt.com",
        "html_url": "https://github.com/apps/chatgpt-codex-connector",
        "created_at": "2025-02-14T01:37:05Z",
        "updated_at": "2026-04-20T16:37:15Z",
        "permissions": {
          "actions": "write",
          "checks": "read",
          "contents": "write",
          "emails": "read",
          "issues": "write",
          "metadata": "read",
          "pull_requests": "write",
          "statuses": "read",
          "workflows": "write"
        },
        "events": [
          "check_run",
          "check_suite",
          "commit_comment",
          "issues",
          "issue_comment",
          "pull_request",
          "pull_request_review",
          "pull_request_review_comment",
          "pull_request_review_thread",
          "repository",
          "status",
          "sub_issues"
        ]
      },
      "state_reason": "completed",
      "pinned_comment": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25114283869,
    "node_id": "LE_lADOSNUxQM8AAAABBKnH_c8AAAAF2O2PXQ",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25114283869",
    "actor": {
      "login": "Luis85",
      "id": 3923861,
      "node_id": "MDQ6VXNlcjM5MjM4NjE=",
      "avatar_url": "https://avatars.githubusercontent.com/u/3923861?v=4",
      "gravatar_id": "",
      "url": "https://api.github.com/users/Luis85",
      "html_url": "https://github.com/Luis85",
      "followers_url": "https://api.github.com/users/Luis85/followers",
      "following_url": "https://api.github.com/users/Luis85/following{/other_user}",
      "gists_url": "https://api.github.com/users/Luis85/gists{/gist_id}",
      "starred_url": "https://api.github.com/users/Luis85/starred{/owner}{/repo}",
      "subscriptions_url": "https://api.github.com/users/Luis85/subscriptions",
      "organizations_url": "https://api.github.com/users/Luis85/orgs",
      "repos_url": "https://api.github.com/users/Luis85/repos",
      "events_url": "https://api.github.com/users/Luis85/events{/privacy}",
      "received_events_url": "https://api.github.com/users/Luis85/received_events",
      "type": "User",
      "user_view_type": "public",
      "site_admin": false
    },
    "event": "labeled",
    "commit_id": null,
    "commit_url": null,
    "created_at": "2026-05-03T23:56:49Z",
    "label": {
      "name": "enhancement",
      "color": "a2eeef"
    },
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/295",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/295/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/295/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/295/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/issues/295",
      "id": 4373202941,
      "node_id": "I_kwDOSNUxQM8AAAABBKnH_Q",
      "number": 295,
      "title": "Adopt Vitest to strengthen quality and automation capabilities",
      "user": {
        "login": "Luis85",
        "id": 3923861,
        "node_id": "MDQ6VXNlcjM5MjM4NjE=",
        "avatar_url": "https://avatars.githubusercontent.com/u/3923861?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/Luis85",
        "html_url": "https://github.com/Luis85",
        "followers_url": "https://api.github.com/users/Luis85/followers",
        "following_url": "https://api.github.com/users/Luis85/following{/other_user}",
        "gists_url": "https://api.github.com/users/Luis85/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/Luis85/starred{/owner}{/repo}",
        "subscriptions_url": "https://api.github.com/users/Luis85/subscriptions",
        "organizations_url": "https://api.github.com/users/Luis85/orgs",
        "repos_url": "https://api.github.com/users/Luis85/repos",
        "events_url": "https://api.github.com/users/Luis85/events{/privacy}",
        "received_events_url": "https://api.github.com/users/Luis85/received_events",
        "type": "User",
        "user_view_type": "public",
        "site_admin": false
      },
      "labels": [
        {
          "id": 10796282344,
          "node_id": "LA_kwDOSNUxQM8AAAACg4Ix6A",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/enhancement",
          "name": "enhancement",
          "color": "a2eeef",
          "default": true,
          "description": "New feature or request"
        },
        {
          "id": 10815538356,
          "node_id": "LA_kwDOSNUxQM8AAAAChKgEtA",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/area:scripts",
          "name": "area:scripts",
          "color": "5319e7",
          "default": false,
          "description": "Script tooling and verification"
        },
        {
          "id": 10845759289,
          "node_id": "LA_kwDOSNUxQM8AAAAChnUnOQ",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/P2",
          "name": "P2",
          "color": "d93f0b",
          "default": false,
          "description": "High / next-up, important but not blocking"
        },
        {
          "id": 10872208125,
          "node_id": "LA_kwDOSNUxQM8AAAACiAi6_Q",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap:quality-debt-cleanup",
          "name": "roadmap:quality-debt-cleanup",
          "color": "22d3ee",
          "default": false,
          "description": "Burn down quality debt — verify gate green, Vitest, project-review carry-forwards"
        }
      ],
      "state": "closed",
      "locked": false,
      "assignees": [],
      "milestone": null,
      "comments": 0,
      "created_at": "2026-05-03T22:51:23Z",
      "updated_at": "2026-05-06T15:54:55Z",
      "closed_at": "2026-05-06T15:54:55Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "sub_issues_summary": {
        "total": 0,
        "completed": 0,
        "percent_completed": 0
      },
      "issue_dependencies_summary": {
        "blocked_by": 0,
        "total_blocked_by": 0,
        "blocking": 0,
        "total_blocking": 0
      },
      "body": "## Goal\nAdopt Vitest as the project test framework so the template has a fast, modern, automation-friendly foundation for JavaScript/TypeScript quality checks.\n\n## Current Testing Review\nThe repository already has a meaningful TypeScript test implementation. This issue should migrate and improve it rather than introduce a parallel framework.\n\nCurrent state observed on 2026-05-04:\n\n- `package.json` exposes `npm run test`, `npm run test:scripts`, `npm run typecheck:scripts`, and `npm run verify`.\n- `npm run test` delegates to `npm run test:scripts --`.\n- `npm run test:scripts` runs `tsx scripts/test-scripts.ts`.\n- `scripts/test-scripts.ts` discovers every `tests/scripts/*.test.ts` file via `walkFiles(\"tests/scripts\", ...)` and invokes Node's built-in test runner with `node --test --import tsx ...testFiles`.\n- The current test suite contains 28 `tests/scripts/*.test.ts` files.\n- The tests consistently use `import test from \"node:test\"` and `import assert from \"node:assert/strict\"`.\n- `tsconfig.scripts.json` includes both `scripts/**/*.ts` and `tests/scripts/**/*.test.ts`, with NodeNext module settings and `types: [\"node\"]`.\n- `scripts/lib/tasks.ts` includes `test:scripts` in the full `checkTasks` list and in the fast local gate.\n- `.github/workflows/verify.yml` installs dependencies with `npm ci` and runs `npm run verify`, so CI already executes the test suite through the verify gate.\n- `tools/automation-registry.yml` registers both `npm run test` and `npm run test:scripts`, with `scripts/test-scripts.ts` as the current path.\n- Documentation references the current runner in `docs/verify-gate.md`, `docs/pr-ci-gate.md`, `scripts/README.md`, `docs/scripts/README.md`, and generated `docs/scripts/test-scripts/README.md`.\n- `scripts/check-workflow-docs.ts` expects the workflow automation contract to mention `test:scripts`.\n- Baseline verification for this issue review: `npm run test:scripts` passed with 291 passing tests, 0 failures.\n\nCurrent limitations worth addressing:\n\n- The custom runner is mostly a thin framework wrapper now that Vitest can provide discovery, filtering, reporting, watch mode, and familiar assertions.\n- Single-file or name-filtered local test runs are awkward because `scripts/test-scripts.ts` discovers and runs the full suite itself.\n- The test output and framework ergonomics are tied to Node's built-in runner even though the repo is already TypeScript-heavy and automation-focused.\n- There is no explicit test framework config file where future automation behavior, coverage, reporters, or include patterns can be centralized.\n\n## Recommended Implementation Plan\n\n1. Create a normal topic branch/worktree for this change.\n   - Follow `AGENTS.md` and `.codex/instructions.md`.\n   - Use a branch such as `issue-295-adopt-vitest`.\n   - Keep this as one concern: test-framework migration plus related docs/automation updates.\n\n2. Add Vitest as a dev dependency.\n   - Update `package.json` and `package-lock.json` with `vitest`.\n   - Keep existing Node engine compatibility in mind: the repo declares `node >=20`, while CI currently uses Node 24.\n   - Do not remove `tsx` unless the final implementation proves it is unused outside the former test runner. It is currently used by many repository scripts.\n\n3. Add a Vitest config.\n   - Add `vitest.config.ts` at the repo root unless there is a strong reason to keep config inline.\n   - Start with the existing scope: include `tests/scripts/**/*.test.ts`.\n   - Use the Node environment.\n   - Prefer explicit imports in tests instead of enabling globals, unless the project intentionally wants global `test`/`expect`.\n   - Keep the config minimal until coverage or browser-like environments are actually needed.\n\n4. Decide how to preserve the public npm script contract.\n   - Keep `npm run test` as the standard alias.\n   - Keep `npm run test:scripts` because it is referenced by `scripts/lib/tasks.ts`, `tools/automation-registry.yml`, docs, and workflow-contract checks.\n   - Preferred path: update `scripts/test-scripts.ts` into a thin compatibility wrapper around Vitest that forwards CLI arguments, so existing registry paths and generated script docs remain meaningful.\n   - Simpler alternative: change `test:scripts` directly to `vitest run tests/scripts`, then update the automation registry path and generated docs accordingly. This has a larger documentation ripple.\n\n5. Migrate the tests incrementally but consistently.\n   - Replace `import test from \"node:test\"` with Vitest imports, for example `import { test, expect } from \"vitest\"`.\n   - Either migrate assertions from `node:assert/strict` to `expect`, or keep `assert` temporarily if that produces a safer mechanical migration.\n   - If keeping `assert`, still import `test` from Vitest so the suite is actually running under Vitest.\n   - Watch for tests that monkey-patch globals such as `console.log`, `console.error`, or `process.exit`; verify cleanup still runs correctly under Vitest concurrency rules.\n   - If any test becomes order-sensitive, fix the isolation issue rather than disabling parallelism globally without a reason.\n\n6. Update type configuration only as needed.\n   - If tests use explicit `import { test, expect } from \"vitest\"`, `tsconfig.scripts.json` may not need `vitest/globals`.\n   - If globals are enabled, add the appropriate Vitest types to the TypeScript config used for tests.\n   - Run `npm run typecheck:scripts` after the migration to catch import/type drift.\n\n7. Preserve verify-gate behavior.\n   - Confirm `scripts/lib/tasks.ts` still runs the same logical stage: `test:scripts` as \"Script unit tests\".\n   - Confirm `npm run check:fast` still includes `test:scripts`.\n   - Confirm `.github/workflows/verify.yml` does not need a separate Vitest command because it already runs `npm run verify`.\n   - Do not weaken or remove any existing check to make the migration pass.\n\n8. Update automation metadata.\n   - Update `tools/automation-registry.yml` if command text, paths, purpose, JSON behavior, or rerun commands change.\n   - Run `npm run check:automation-registry` after edits.\n   - If new automation surfaces are added, run `npm run automation:registry:discover` and decide whether any discovered entries belong in the registry.\n\n9. Update documentation.\n   - Update `docs/verify-gate.md` to say the template repo uses Vitest for script unit tests.\n   - Update `docs/pr-ci-gate.md` if the listed gate or local iteration guidance changes.\n   - Update `scripts/README.md` / generated script docs if `scripts/test-scripts.ts` changes materially.\n   - Search for stale direct runner guidance with `rg \"node --test|test:scripts|scripts/test-scripts|Vitest|vitest\"` and update only current, user-facing guidance. Historical plans under `docs/superpowers/` can usually remain historical unless they are treated as active instructions.\n\n10. Verify locally.\n   - Run `npm run test:scripts`.\n   - Run `npm run test -- --run` or the chosen documented single-command equivalent if the wrapper forwards args.\n   - Run `npm run typecheck:scripts`.\n   - Run `npm run check:fast`.\n   - Run `npm run verify` before pushing.\n   - If the migration changes generated script docs, run the relevant fix command first, then rerun verify.\n\n11. Open the PR with explicit migration notes.\n   - Link this issue.\n   - Include the old baseline: Node test runner, 28 test files, 291 passing tests.\n   - Include the new command behavior, especially how to run the full suite, one file, and a name-filtered test.\n   - Report verification exactly.\n\n## Acceptance Criteria\n\n- Vitest is installed and committed through `package.json` and `package-lock.json`.\n- The repository has a clear Vitest configuration or an intentionally documented config-free setup.\n- `npm run test` and `npm run test:scripts` still work.\n- `npm run test:scripts` runs the existing `tests/scripts/**/*.test.ts` suite under Vitest.\n- The migrated suite preserves the current coverage surface: the existing 28 test files still execute, and the suite remains green.\n- A contributor can run either the whole test suite or a targeted test file/name without bypassing project conventions.\n- `npm run verify` still includes the test stage through `scripts/lib/tasks.ts`.\n- `.github/workflows/verify.yml` continues to exercise the Vitest-backed tests through `npm run verify`.\n- `tools/automation-registry.yml` remains accurate for `npm run test` and `npm run test:scripts`.\n- Docs that describe local verification and test execution are updated.\n- No existing quality gate is weakened, skipped, or removed.\n\n## Suggested Files To Inspect First\n\n- `package.json`\n- `package-lock.json`\n- `scripts/test-scripts.ts`\n- `scripts/lib/tasks.ts`\n- `scripts/lib/runner.ts`\n- `tests/scripts/*.test.ts`\n- `tsconfig.scripts.json`\n- `.github/workflows/verify.yml`\n- `tools/automation-registry.yml`\n- `docs/verify-gate.md`\n- `docs/pr-ci-gate.md`\n- `scripts/README.md`\n- `docs/scripts/test-scripts/README.md`\n- `scripts/check-workflow-docs.ts`\n\n## Risks / Watchpoints\n\n- Vitest may expose test isolation assumptions hidden by the current Node runner invocation.\n- Tests that patch `process.exit`, `console`, or environment variables need careful cleanup to remain reliable under Vitest.\n- Changing `test:scripts` without updating `tools/automation-registry.yml` will fail automation-registry checks.\n- Enabling Vitest globals without TypeScript config updates can create typecheck failures.\n- Replacing the wrapper entirely may require generated docs updates and workflow-doc contract updates.\n- Adding coverage should be treated as a follow-up unless it is kept minimal; this issue is primarily framework adoption and automation ergonomics.\n\n## Out Of Scope\n\n- Replacing non-JS validation tools that remain useful for docs, shell scripts, repository policy checks, security scans, or release readiness.\n- Weakening `npm run verify` to speed up migration.\n- Large-scale test rewrites that change what behavior is covered beyond the framework migration.\n- Introducing browser/DOM testing unless a concrete test requires it.",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/295/reactions",
        "total_count": 0,
        "+1": 0,
        "-1": 0,
        "laugh": 0,
        "hooray": 0,
        "confused": 0,
        "heart": 0,
        "rocket": 0,
        "eyes": 0
      },
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/295/timeline",
      "performed_via_github_app": {
        "id": 1144995,
        "client_id": "Iv23liVemv8A9if9v0F2",
        "slug": "chatgpt-codex-connector",
        "node_id": "A_kwHOAOQ6Gs4AEXij",
        "owner": {
          "login": "openai",
          "id": 14957082,
          "node_id": "MDEyOk9yZ2FuaXphdGlvbjE0OTU3MDgy",
          "avatar_url": "https://avatars.githubusercontent.com/u/14957082?v=4",
          "gravatar_id": "",
          "url": "https://api.github.com/users/openai",
          "html_url": "https://github.com/openai",
          "followers_url": "https://api.github.com/users/openai/followers",
          "following_url": "https://api.github.com/users/openai/following{/other_user}",
          "gists_url": "https://api.github.com/users/openai/gists{/gist_id}",
          "starred_url": "https://api.github.com/users/openai/starred{/owner}{/repo}",
          "subscriptions_url": "https://api.github.com/users/openai/subscriptions",
          "organizations_url": "https://api.github.com/users/openai/orgs",
          "repos_url": "https://api.github.com/users/openai/repos",
          "events_url": "https://api.github.com/users/openai/events{/privacy}",
          "received_events_url": "https://api.github.com/users/openai/received_events",
          "type": "Organization",
          "user_view_type": "public",
          "site_admin": false
        },
        "name": "ChatGPT Codex Connector",
        "description": "Bring ChatGPT and Codex to your GitHub repositories.",
        "external_url": "https://www.chatgpt.com",
        "html_url": "https://github.com/apps/chatgpt-codex-connector",
        "created_at": "2025-02-14T01:37:05Z",
        "updated_at": "2026-04-20T16:37:15Z",
        "permissions": {
          "actions": "write",
          "checks": "read",
          "contents": "write",
          "emails": "read",
          "issues": "write",
          "metadata": "read",
          "pull_requests": "write",
          "statuses": "read",
          "workflows": "write"
        },
        "events": [
          "check_run",
          "check_suite",
          "commit_comment",
          "issues",
          "issue_comment",
          "pull_request",
          "pull_request_review",
          "pull_request_review_comment",
          "pull_request_review_thread",
          "repository",
          "status",
          "sub_issues"
        ]
      },
      "state_reason": "completed",
      "pinned_comment": null
    },
    "performed_via_github_app": null
  }
]
```

## Raw API Payload

<details>
<summary>JSON snapshot</summary>

```json
{
  "type": "issue",
  "item": {
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/295",
    "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
    "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/295/labels{/name}",
    "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/295/comments",
    "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/295/events",
    "html_url": "https://github.com/Luis85/agentic-workflow/issues/295",
    "id": 4373202941,
    "node_id": "I_kwDOSNUxQM8AAAABBKnH_Q",
    "number": 295,
    "title": "Adopt Vitest to strengthen quality and automation capabilities",
    "user": {
      "login": "Luis85",
      "id": 3923861,
      "node_id": "MDQ6VXNlcjM5MjM4NjE=",
      "avatar_url": "https://avatars.githubusercontent.com/u/3923861?v=4",
      "gravatar_id": "",
      "url": "https://api.github.com/users/Luis85",
      "html_url": "https://github.com/Luis85",
      "followers_url": "https://api.github.com/users/Luis85/followers",
      "following_url": "https://api.github.com/users/Luis85/following{/other_user}",
      "gists_url": "https://api.github.com/users/Luis85/gists{/gist_id}",
      "starred_url": "https://api.github.com/users/Luis85/starred{/owner}{/repo}",
      "subscriptions_url": "https://api.github.com/users/Luis85/subscriptions",
      "organizations_url": "https://api.github.com/users/Luis85/orgs",
      "repos_url": "https://api.github.com/users/Luis85/repos",
      "events_url": "https://api.github.com/users/Luis85/events{/privacy}",
      "received_events_url": "https://api.github.com/users/Luis85/received_events",
      "type": "User",
      "user_view_type": "public",
      "site_admin": false
    },
    "labels": [
      {
        "id": 10796282344,
        "node_id": "LA_kwDOSNUxQM8AAAACg4Ix6A",
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/enhancement",
        "name": "enhancement",
        "color": "a2eeef",
        "default": true,
        "description": "New feature or request"
      },
      {
        "id": 10815538356,
        "node_id": "LA_kwDOSNUxQM8AAAAChKgEtA",
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/area:scripts",
        "name": "area:scripts",
        "color": "5319e7",
        "default": false,
        "description": "Script tooling and verification"
      },
      {
        "id": 10845759289,
        "node_id": "LA_kwDOSNUxQM8AAAAChnUnOQ",
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/P2",
        "name": "P2",
        "color": "d93f0b",
        "default": false,
        "description": "High / next-up, important but not blocking"
      },
      {
        "id": 10872208125,
        "node_id": "LA_kwDOSNUxQM8AAAACiAi6_Q",
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap:quality-debt-cleanup",
        "name": "roadmap:quality-debt-cleanup",
        "color": "22d3ee",
        "default": false,
        "description": "Burn down quality debt — verify gate green, Vitest, project-review carry-forwards"
      }
    ],
    "state": "closed",
    "locked": false,
    "assignees": [],
    "milestone": null,
    "comments": 0,
    "created_at": "2026-05-03T22:51:23Z",
    "updated_at": "2026-05-06T15:54:55Z",
    "closed_at": "2026-05-06T15:54:55Z",
    "assignee": null,
    "author_association": "OWNER",
    "active_lock_reason": null,
    "sub_issues_summary": {
      "total": 0,
      "completed": 0,
      "percent_completed": 0
    },
    "issue_dependencies_summary": {
      "blocked_by": 0,
      "total_blocked_by": 0,
      "blocking": 0,
      "total_blocking": 0
    },
    "body": "## Goal\nAdopt Vitest as the project test framework so the template has a fast, modern, automation-friendly foundation for JavaScript/TypeScript quality checks.\n\n## Current Testing Review\nThe repository already has a meaningful TypeScript test implementation. This issue should migrate and improve it rather than introduce a parallel framework.\n\nCurrent state observed on 2026-05-04:\n\n- `package.json` exposes `npm run test`, `npm run test:scripts`, `npm run typecheck:scripts`, and `npm run verify`.\n- `npm run test` delegates to `npm run test:scripts --`.\n- `npm run test:scripts` runs `tsx scripts/test-scripts.ts`.\n- `scripts/test-scripts.ts` discovers every `tests/scripts/*.test.ts` file via `walkFiles(\"tests/scripts\", ...)` and invokes Node's built-in test runner with `node --test --import tsx ...testFiles`.\n- The current test suite contains 28 `tests/scripts/*.test.ts` files.\n- The tests consistently use `import test from \"node:test\"` and `import assert from \"node:assert/strict\"`.\n- `tsconfig.scripts.json` includes both `scripts/**/*.ts` and `tests/scripts/**/*.test.ts`, with NodeNext module settings and `types: [\"node\"]`.\n- `scripts/lib/tasks.ts` includes `test:scripts` in the full `checkTasks` list and in the fast local gate.\n- `.github/workflows/verify.yml` installs dependencies with `npm ci` and runs `npm run verify`, so CI already executes the test suite through the verify gate.\n- `tools/automation-registry.yml` registers both `npm run test` and `npm run test:scripts`, with `scripts/test-scripts.ts` as the current path.\n- Documentation references the current runner in `docs/verify-gate.md`, `docs/pr-ci-gate.md`, `scripts/README.md`, `docs/scripts/README.md`, and generated `docs/scripts/test-scripts/README.md`.\n- `scripts/check-workflow-docs.ts` expects the workflow automation contract to mention `test:scripts`.\n- Baseline verification for this issue review: `npm run test:scripts` passed with 291 passing tests, 0 failures.\n\nCurrent limitations worth addressing:\n\n- The custom runner is mostly a thin framework wrapper now that Vitest can provide discovery, filtering, reporting, watch mode, and familiar assertions.\n- Single-file or name-filtered local test runs are awkward because `scripts/test-scripts.ts` discovers and runs the full suite itself.\n- The test output and framework ergonomics are tied to Node's built-in runner even though the repo is already TypeScript-heavy and automation-focused.\n- There is no explicit test framework config file where future automation behavior, coverage, reporters, or include patterns can be centralized.\n\n## Recommended Implementation Plan\n\n1. Create a normal topic branch/worktree for this change.\n   - Follow `AGENTS.md` and `.codex/instructions.md`.\n   - Use a branch such as `issue-295-adopt-vitest`.\n   - Keep this as one concern: test-framework migration plus related docs/automation updates.\n\n2. Add Vitest as a dev dependency.\n   - Update `package.json` and `package-lock.json` with `vitest`.\n   - Keep existing Node engine compatibility in mind: the repo declares `node >=20`, while CI currently uses Node 24.\n   - Do not remove `tsx` unless the final implementation proves it is unused outside the former test runner. It is currently used by many repository scripts.\n\n3. Add a Vitest config.\n   - Add `vitest.config.ts` at the repo root unless there is a strong reason to keep config inline.\n   - Start with the existing scope: include `tests/scripts/**/*.test.ts`.\n   - Use the Node environment.\n   - Prefer explicit imports in tests instead of enabling globals, unless the project intentionally wants global `test`/`expect`.\n   - Keep the config minimal until coverage or browser-like environments are actually needed.\n\n4. Decide how to preserve the public npm script contract.\n   - Keep `npm run test` as the standard alias.\n   - Keep `npm run test:scripts` because it is referenced by `scripts/lib/tasks.ts`, `tools/automation-registry.yml`, docs, and workflow-contract checks.\n   - Preferred path: update `scripts/test-scripts.ts` into a thin compatibility wrapper around Vitest that forwards CLI arguments, so existing registry paths and generated script docs remain meaningful.\n   - Simpler alternative: change `test:scripts` directly to `vitest run tests/scripts`, then update the automation registry path and generated docs accordingly. This has a larger documentation ripple.\n\n5. Migrate the tests incrementally but consistently.\n   - Replace `import test from \"node:test\"` with Vitest imports, for example `import { test, expect } from \"vitest\"`.\n   - Either migrate assertions from `node:assert/strict` to `expect`, or keep `assert` temporarily if that produces a safer mechanical migration.\n   - If keeping `assert`, still import `test` from Vitest so the suite is actually running under Vitest.\n   - Watch for tests that monkey-patch globals such as `console.log`, `console.error`, or `process.exit`; verify cleanup still runs correctly under Vitest concurrency rules.\n   - If any test becomes order-sensitive, fix the isolation issue rather than disabling parallelism globally without a reason.\n\n6. Update type configuration only as needed.\n   - If tests use explicit `import { test, expect } from \"vitest\"`, `tsconfig.scripts.json` may not need `vitest/globals`.\n   - If globals are enabled, add the appropriate Vitest types to the TypeScript config used for tests.\n   - Run `npm run typecheck:scripts` after the migration to catch import/type drift.\n\n7. Preserve verify-gate behavior.\n   - Confirm `scripts/lib/tasks.ts` still runs the same logical stage: `test:scripts` as \"Script unit tests\".\n   - Confirm `npm run check:fast` still includes `test:scripts`.\n   - Confirm `.github/workflows/verify.yml` does not need a separate Vitest command because it already runs `npm run verify`.\n   - Do not weaken or remove any existing check to make the migration pass.\n\n8. Update automation metadata.\n   - Update `tools/automation-registry.yml` if command text, paths, purpose, JSON behavior, or rerun commands change.\n   - Run `npm run check:automation-registry` after edits.\n   - If new automation surfaces are added, run `npm run automation:registry:discover` and decide whether any discovered entries belong in the registry.\n\n9. Update documentation.\n   - Update `docs/verify-gate.md` to say the template repo uses Vitest for script unit tests.\n   - Update `docs/pr-ci-gate.md` if the listed gate or local iteration guidance changes.\n   - Update `scripts/README.md` / generated script docs if `scripts/test-scripts.ts` changes materially.\n   - Search for stale direct runner guidance with `rg \"node --test|test:scripts|scripts/test-scripts|Vitest|vitest\"` and update only current, user-facing guidance. Historical plans under `docs/superpowers/` can usually remain historical unless they are treated as active instructions.\n\n10. Verify locally.\n   - Run `npm run test:scripts`.\n   - Run `npm run test -- --run` or the chosen documented single-command equivalent if the wrapper forwards args.\n   - Run `npm run typecheck:scripts`.\n   - Run `npm run check:fast`.\n   - Run `npm run verify` before pushing.\n   - If the migration changes generated script docs, run the relevant fix command first, then rerun verify.\n\n11. Open the PR with explicit migration notes.\n   - Link this issue.\n   - Include the old baseline: Node test runner, 28 test files, 291 passing tests.\n   - Include the new command behavior, especially how to run the full suite, one file, and a name-filtered test.\n   - Report verification exactly.\n\n## Acceptance Criteria\n\n- Vitest is installed and committed through `package.json` and `package-lock.json`.\n- The repository has a clear Vitest configuration or an intentionally documented config-free setup.\n- `npm run test` and `npm run test:scripts` still work.\n- `npm run test:scripts` runs the existing `tests/scripts/**/*.test.ts` suite under Vitest.\n- The migrated suite preserves the current coverage surface: the existing 28 test files still execute, and the suite remains green.\n- A contributor can run either the whole test suite or a targeted test file/name without bypassing project conventions.\n- `npm run verify` still includes the test stage through `scripts/lib/tasks.ts`.\n- `.github/workflows/verify.yml` continues to exercise the Vitest-backed tests through `npm run verify`.\n- `tools/automation-registry.yml` remains accurate for `npm run test` and `npm run test:scripts`.\n- Docs that describe local verification and test execution are updated.\n- No existing quality gate is weakened, skipped, or removed.\n\n## Suggested Files To Inspect First\n\n- `package.json`\n- `package-lock.json`\n- `scripts/test-scripts.ts`\n- `scripts/lib/tasks.ts`\n- `scripts/lib/runner.ts`\n- `tests/scripts/*.test.ts`\n- `tsconfig.scripts.json`\n- `.github/workflows/verify.yml`\n- `tools/automation-registry.yml`\n- `docs/verify-gate.md`\n- `docs/pr-ci-gate.md`\n- `scripts/README.md`\n- `docs/scripts/test-scripts/README.md`\n- `scripts/check-workflow-docs.ts`\n\n## Risks / Watchpoints\n\n- Vitest may expose test isolation assumptions hidden by the current Node runner invocation.\n- Tests that patch `process.exit`, `console`, or environment variables need careful cleanup to remain reliable under Vitest.\n- Changing `test:scripts` without updating `tools/automation-registry.yml` will fail automation-registry checks.\n- Enabling Vitest globals without TypeScript config updates can create typecheck failures.\n- Replacing the wrapper entirely may require generated docs updates and workflow-doc contract updates.\n- Adding coverage should be treated as a follow-up unless it is kept minimal; this issue is primarily framework adoption and automation ergonomics.\n\n## Out Of Scope\n\n- Replacing non-JS validation tools that remain useful for docs, shell scripts, repository policy checks, security scans, or release readiness.\n- Weakening `npm run verify` to speed up migration.\n- Large-scale test rewrites that change what behavior is covered beyond the framework migration.\n- Introducing browser/DOM testing unless a concrete test requires it.",
    "closed_by": {
      "login": "Luis85",
      "id": 3923861,
      "node_id": "MDQ6VXNlcjM5MjM4NjE=",
      "avatar_url": "https://avatars.githubusercontent.com/u/3923861?v=4",
      "gravatar_id": "",
      "url": "https://api.github.com/users/Luis85",
      "html_url": "https://github.com/Luis85",
      "followers_url": "https://api.github.com/users/Luis85/followers",
      "following_url": "https://api.github.com/users/Luis85/following{/other_user}",
      "gists_url": "https://api.github.com/users/Luis85/gists{/gist_id}",
      "starred_url": "https://api.github.com/users/Luis85/starred{/owner}{/repo}",
      "subscriptions_url": "https://api.github.com/users/Luis85/subscriptions",
      "organizations_url": "https://api.github.com/users/Luis85/orgs",
      "repos_url": "https://api.github.com/users/Luis85/repos",
      "events_url": "https://api.github.com/users/Luis85/events{/privacy}",
      "received_events_url": "https://api.github.com/users/Luis85/received_events",
      "type": "User",
      "user_view_type": "public",
      "site_admin": false
    },
    "reactions": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/295/reactions",
      "total_count": 0,
      "+1": 0,
      "-1": 0,
      "laugh": 0,
      "hooray": 0,
      "confused": 0,
      "heart": 0,
      "rocket": 0,
      "eyes": 0
    },
    "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/295/timeline",
    "performed_via_github_app": {
      "id": 1144995,
      "client_id": "Iv23liVemv8A9if9v0F2",
      "slug": "chatgpt-codex-connector",
      "node_id": "A_kwHOAOQ6Gs4AEXij",
      "owner": {
        "login": "openai",
        "id": 14957082,
        "node_id": "MDEyOk9yZ2FuaXphdGlvbjE0OTU3MDgy",
        "avatar_url": "https://avatars.githubusercontent.com/u/14957082?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/openai",
        "html_url": "https://github.com/openai",
        "followers_url": "https://api.github.com/users/openai/followers",
        "following_url": "https://api.github.com/users/openai/following{/other_user}",
        "gists_url": "https://api.github.com/users/openai/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/openai/starred{/owner}{/repo}",
        "subscriptions_url": "https://api.github.com/users/openai/subscriptions",
        "organizations_url": "https://api.github.com/users/openai/orgs",
        "repos_url": "https://api.github.com/users/openai/repos",
        "events_url": "https://api.github.com/users/openai/events{/privacy}",
        "received_events_url": "https://api.github.com/users/openai/received_events",
        "type": "Organization",
        "user_view_type": "public",
        "site_admin": false
      },
      "name": "ChatGPT Codex Connector",
      "description": "Bring ChatGPT and Codex to your GitHub repositories.",
      "external_url": "https://www.chatgpt.com",
      "html_url": "https://github.com/apps/chatgpt-codex-connector",
      "created_at": "2025-02-14T01:37:05Z",
      "updated_at": "2026-04-20T16:37:15Z",
      "permissions": {
        "actions": "write",
        "checks": "read",
        "contents": "write",
        "emails": "read",
        "issues": "write",
        "metadata": "read",
        "pull_requests": "write",
        "statuses": "read",
        "workflows": "write"
      },
      "events": [
        "check_run",
        "check_suite",
        "commit_comment",
        "issues",
        "issue_comment",
        "pull_request",
        "pull_request_review",
        "pull_request_review_comment",
        "pull_request_review_thread",
        "repository",
        "status",
        "sub_issues"
      ]
    },
    "state_reason": "completed",
    "pinned_comment": null
  },
  "comments": [],
  "events": [
    {
      "id": 25226252439,
      "node_id": "REFE_lADOSNUxQM8AAAABBKnH_c8AAAAF35oQlw",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25226252439",
      "actor": {
        "login": "Luis85",
        "id": 3923861,
        "node_id": "MDQ6VXNlcjM5MjM4NjE=",
        "avatar_url": "https://avatars.githubusercontent.com/u/3923861?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/Luis85",
        "html_url": "https://github.com/Luis85",
        "followers_url": "https://api.github.com/users/Luis85/followers",
        "following_url": "https://api.github.com/users/Luis85/following{/other_user}",
        "gists_url": "https://api.github.com/users/Luis85/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/Luis85/starred{/owner}{/repo}",
        "subscriptions_url": "https://api.github.com/users/Luis85/subscriptions",
        "organizations_url": "https://api.github.com/users/Luis85/orgs",
        "repos_url": "https://api.github.com/users/Luis85/repos",
        "events_url": "https://api.github.com/users/Luis85/events{/privacy}",
        "received_events_url": "https://api.github.com/users/Luis85/received_events",
        "type": "User",
        "user_view_type": "public",
        "site_admin": false
      },
      "event": "referenced",
      "commit_id": "48f6e5f5058d7b9569443e4c455b121698ecb6ec",
      "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/48f6e5f5058d7b9569443e4c455b121698ecb6ec",
      "created_at": "2026-05-06T15:54:55Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/295",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/295/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/295/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/295/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/issues/295",
        "id": 4373202941,
        "node_id": "I_kwDOSNUxQM8AAAABBKnH_Q",
        "number": 295,
        "title": "Adopt Vitest to strengthen quality and automation capabilities",
        "user": {
          "login": "Luis85",
          "id": 3923861,
          "node_id": "MDQ6VXNlcjM5MjM4NjE=",
          "avatar_url": "https://avatars.githubusercontent.com/u/3923861?v=4",
          "gravatar_id": "",
          "url": "https://api.github.com/users/Luis85",
          "html_url": "https://github.com/Luis85",
          "followers_url": "https://api.github.com/users/Luis85/followers",
          "following_url": "https://api.github.com/users/Luis85/following{/other_user}",
          "gists_url": "https://api.github.com/users/Luis85/gists{/gist_id}",
          "starred_url": "https://api.github.com/users/Luis85/starred{/owner}{/repo}",
          "subscriptions_url": "https://api.github.com/users/Luis85/subscriptions",
          "organizations_url": "https://api.github.com/users/Luis85/orgs",
          "repos_url": "https://api.github.com/users/Luis85/repos",
          "events_url": "https://api.github.com/users/Luis85/events{/privacy}",
          "received_events_url": "https://api.github.com/users/Luis85/received_events",
          "type": "User",
          "user_view_type": "public",
          "site_admin": false
        },
        "labels": [
          {
            "id": 10796282344,
            "node_id": "LA_kwDOSNUxQM8AAAACg4Ix6A",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/enhancement",
            "name": "enhancement",
            "color": "a2eeef",
            "default": true,
            "description": "New feature or request"
          },
          {
            "id": 10815538356,
            "node_id": "LA_kwDOSNUxQM8AAAAChKgEtA",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/area:scripts",
            "name": "area:scripts",
            "color": "5319e7",
            "default": false,
            "description": "Script tooling and verification"
          },
          {
            "id": 10845759289,
            "node_id": "LA_kwDOSNUxQM8AAAAChnUnOQ",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/P2",
            "name": "P2",
            "color": "d93f0b",
            "default": false,
            "description": "High / next-up, important but not blocking"
          },
          {
            "id": 10872208125,
            "node_id": "LA_kwDOSNUxQM8AAAACiAi6_Q",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap:quality-debt-cleanup",
            "name": "roadmap:quality-debt-cleanup",
            "color": "22d3ee",
            "default": false,
            "description": "Burn down quality debt — verify gate green, Vitest, project-review carry-forwards"
          }
        ],
        "state": "closed",
        "locked": false,
        "assignees": [],
        "milestone": null,
        "comments": 0,
        "created_at": "2026-05-03T22:51:23Z",
        "updated_at": "2026-05-06T15:54:55Z",
        "closed_at": "2026-05-06T15:54:55Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "sub_issues_summary": {
          "total": 0,
          "completed": 0,
          "percent_completed": 0
        },
        "issue_dependencies_summary": {
          "blocked_by": 0,
          "total_blocked_by": 0,
          "blocking": 0,
          "total_blocking": 0
        },
        "body": "## Goal\nAdopt Vitest as the project test framework so the template has a fast, modern, automation-friendly foundation for JavaScript/TypeScript quality checks.\n\n## Current Testing Review\nThe repository already has a meaningful TypeScript test implementation. This issue should migrate and improve it rather than introduce a parallel framework.\n\nCurrent state observed on 2026-05-04:\n\n- `package.json` exposes `npm run test`, `npm run test:scripts`, `npm run typecheck:scripts`, and `npm run verify`.\n- `npm run test` delegates to `npm run test:scripts --`.\n- `npm run test:scripts` runs `tsx scripts/test-scripts.ts`.\n- `scripts/test-scripts.ts` discovers every `tests/scripts/*.test.ts` file via `walkFiles(\"tests/scripts\", ...)` and invokes Node's built-in test runner with `node --test --import tsx ...testFiles`.\n- The current test suite contains 28 `tests/scripts/*.test.ts` files.\n- The tests consistently use `import test from \"node:test\"` and `import assert from \"node:assert/strict\"`.\n- `tsconfig.scripts.json` includes both `scripts/**/*.ts` and `tests/scripts/**/*.test.ts`, with NodeNext module settings and `types: [\"node\"]`.\n- `scripts/lib/tasks.ts` includes `test:scripts` in the full `checkTasks` list and in the fast local gate.\n- `.github/workflows/verify.yml` installs dependencies with `npm ci` and runs `npm run verify`, so CI already executes the test suite through the verify gate.\n- `tools/automation-registry.yml` registers both `npm run test` and `npm run test:scripts`, with `scripts/test-scripts.ts` as the current path.\n- Documentation references the current runner in `docs/verify-gate.md`, `docs/pr-ci-gate.md`, `scripts/README.md`, `docs/scripts/README.md`, and generated `docs/scripts/test-scripts/README.md`.\n- `scripts/check-workflow-docs.ts` expects the workflow automation contract to mention `test:scripts`.\n- Baseline verification for this issue review: `npm run test:scripts` passed with 291 passing tests, 0 failures.\n\nCurrent limitations worth addressing:\n\n- The custom runner is mostly a thin framework wrapper now that Vitest can provide discovery, filtering, reporting, watch mode, and familiar assertions.\n- Single-file or name-filtered local test runs are awkward because `scripts/test-scripts.ts` discovers and runs the full suite itself.\n- The test output and framework ergonomics are tied to Node's built-in runner even though the repo is already TypeScript-heavy and automation-focused.\n- There is no explicit test framework config file where future automation behavior, coverage, reporters, or include patterns can be centralized.\n\n## Recommended Implementation Plan\n\n1. Create a normal topic branch/worktree for this change.\n   - Follow `AGENTS.md` and `.codex/instructions.md`.\n   - Use a branch such as `issue-295-adopt-vitest`.\n   - Keep this as one concern: test-framework migration plus related docs/automation updates.\n\n2. Add Vitest as a dev dependency.\n   - Update `package.json` and `package-lock.json` with `vitest`.\n   - Keep existing Node engine compatibility in mind: the repo declares `node >=20`, while CI currently uses Node 24.\n   - Do not remove `tsx` unless the final implementation proves it is unused outside the former test runner. It is currently used by many repository scripts.\n\n3. Add a Vitest config.\n   - Add `vitest.config.ts` at the repo root unless there is a strong reason to keep config inline.\n   - Start with the existing scope: include `tests/scripts/**/*.test.ts`.\n   - Use the Node environment.\n   - Prefer explicit imports in tests instead of enabling globals, unless the project intentionally wants global `test`/`expect`.\n   - Keep the config minimal until coverage or browser-like environments are actually needed.\n\n4. Decide how to preserve the public npm script contract.\n   - Keep `npm run test` as the standard alias.\n   - Keep `npm run test:scripts` because it is referenced by `scripts/lib/tasks.ts`, `tools/automation-registry.yml`, docs, and workflow-contract checks.\n   - Preferred path: update `scripts/test-scripts.ts` into a thin compatibility wrapper around Vitest that forwards CLI arguments, so existing registry paths and generated script docs remain meaningful.\n   - Simpler alternative: change `test:scripts` directly to `vitest run tests/scripts`, then update the automation registry path and generated docs accordingly. This has a larger documentation ripple.\n\n5. Migrate the tests incrementally but consistently.\n   - Replace `import test from \"node:test\"` with Vitest imports, for example `import { test, expect } from \"vitest\"`.\n   - Either migrate assertions from `node:assert/strict` to `expect`, or keep `assert` temporarily if that produces a safer mechanical migration.\n   - If keeping `assert`, still import `test` from Vitest so the suite is actually running under Vitest.\n   - Watch for tests that monkey-patch globals such as `console.log`, `console.error`, or `process.exit`; verify cleanup still runs correctly under Vitest concurrency rules.\n   - If any test becomes order-sensitive, fix the isolation issue rather than disabling parallelism globally without a reason.\n\n6. Update type configuration only as needed.\n   - If tests use explicit `import { test, expect } from \"vitest\"`, `tsconfig.scripts.json` may not need `vitest/globals`.\n   - If globals are enabled, add the appropriate Vitest types to the TypeScript config used for tests.\n   - Run `npm run typecheck:scripts` after the migration to catch import/type drift.\n\n7. Preserve verify-gate behavior.\n   - Confirm `scripts/lib/tasks.ts` still runs the same logical stage: `test:scripts` as \"Script unit tests\".\n   - Confirm `npm run check:fast` still includes `test:scripts`.\n   - Confirm `.github/workflows/verify.yml` does not need a separate Vitest command because it already runs `npm run verify`.\n   - Do not weaken or remove any existing check to make the migration pass.\n\n8. Update automation metadata.\n   - Update `tools/automation-registry.yml` if command text, paths, purpose, JSON behavior, or rerun commands change.\n   - Run `npm run check:automation-registry` after edits.\n   - If new automation surfaces are added, run `npm run automation:registry:discover` and decide whether any discovered entries belong in the registry.\n\n9. Update documentation.\n   - Update `docs/verify-gate.md` to say the template repo uses Vitest for script unit tests.\n   - Update `docs/pr-ci-gate.md` if the listed gate or local iteration guidance changes.\n   - Update `scripts/README.md` / generated script docs if `scripts/test-scripts.ts` changes materially.\n   - Search for stale direct runner guidance with `rg \"node --test|test:scripts|scripts/test-scripts|Vitest|vitest\"` and update only current, user-facing guidance. Historical plans under `docs/superpowers/` can usually remain historical unless they are treated as active instructions.\n\n10. Verify locally.\n   - Run `npm run test:scripts`.\n   - Run `npm run test -- --run` or the chosen documented single-command equivalent if the wrapper forwards args.\n   - Run `npm run typecheck:scripts`.\n   - Run `npm run check:fast`.\n   - Run `npm run verify` before pushing.\n   - If the migration changes generated script docs, run the relevant fix command first, then rerun verify.\n\n11. Open the PR with explicit migration notes.\n   - Link this issue.\n   - Include the old baseline: Node test runner, 28 test files, 291 passing tests.\n   - Include the new command behavior, especially how to run the full suite, one file, and a name-filtered test.\n   - Report verification exactly.\n\n## Acceptance Criteria\n\n- Vitest is installed and committed through `package.json` and `package-lock.json`.\n- The repository has a clear Vitest configuration or an intentionally documented config-free setup.\n- `npm run test` and `npm run test:scripts` still work.\n- `npm run test:scripts` runs the existing `tests/scripts/**/*.test.ts` suite under Vitest.\n- The migrated suite preserves the current coverage surface: the existing 28 test files still execute, and the suite remains green.\n- A contributor can run either the whole test suite or a targeted test file/name without bypassing project conventions.\n- `npm run verify` still includes the test stage through `scripts/lib/tasks.ts`.\n- `.github/workflows/verify.yml` continues to exercise the Vitest-backed tests through `npm run verify`.\n- `tools/automation-registry.yml` remains accurate for `npm run test` and `npm run test:scripts`.\n- Docs that describe local verification and test execution are updated.\n- No existing quality gate is weakened, skipped, or removed.\n\n## Suggested Files To Inspect First\n\n- `package.json`\n- `package-lock.json`\n- `scripts/test-scripts.ts`\n- `scripts/lib/tasks.ts`\n- `scripts/lib/runner.ts`\n- `tests/scripts/*.test.ts`\n- `tsconfig.scripts.json`\n- `.github/workflows/verify.yml`\n- `tools/automation-registry.yml`\n- `docs/verify-gate.md`\n- `docs/pr-ci-gate.md`\n- `scripts/README.md`\n- `docs/scripts/test-scripts/README.md`\n- `scripts/check-workflow-docs.ts`\n\n## Risks / Watchpoints\n\n- Vitest may expose test isolation assumptions hidden by the current Node runner invocation.\n- Tests that patch `process.exit`, `console`, or environment variables need careful cleanup to remain reliable under Vitest.\n- Changing `test:scripts` without updating `tools/automation-registry.yml` will fail automation-registry checks.\n- Enabling Vitest globals without TypeScript config updates can create typecheck failures.\n- Replacing the wrapper entirely may require generated docs updates and workflow-doc contract updates.\n- Adding coverage should be treated as a follow-up unless it is kept minimal; this issue is primarily framework adoption and automation ergonomics.\n\n## Out Of Scope\n\n- Replacing non-JS validation tools that remain useful for docs, shell scripts, repository policy checks, security scans, or release readiness.\n- Weakening `npm run verify` to speed up migration.\n- Large-scale test rewrites that change what behavior is covered beyond the framework migration.\n- Introducing browser/DOM testing unless a concrete test requires it.",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/295/reactions",
          "total_count": 0,
          "+1": 0,
          "-1": 0,
          "laugh": 0,
          "hooray": 0,
          "confused": 0,
          "heart": 0,
          "rocket": 0,
          "eyes": 0
        },
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/295/timeline",
        "performed_via_github_app": {
          "id": 1144995,
          "client_id": "Iv23liVemv8A9if9v0F2",
          "slug": "chatgpt-codex-connector",
          "node_id": "A_kwHOAOQ6Gs4AEXij",
          "owner": {
            "login": "openai",
            "id": 14957082,
            "node_id": "MDEyOk9yZ2FuaXphdGlvbjE0OTU3MDgy",
            "avatar_url": "https://avatars.githubusercontent.com/u/14957082?v=4",
            "gravatar_id": "",
            "url": "https://api.github.com/users/openai",
            "html_url": "https://github.com/openai",
            "followers_url": "https://api.github.com/users/openai/followers",
            "following_url": "https://api.github.com/users/openai/following{/other_user}",
            "gists_url": "https://api.github.com/users/openai/gists{/gist_id}",
            "starred_url": "https://api.github.com/users/openai/starred{/owner}{/repo}",
            "subscriptions_url": "https://api.github.com/users/openai/subscriptions",
            "organizations_url": "https://api.github.com/users/openai/orgs",
            "repos_url": "https://api.github.com/users/openai/repos",
            "events_url": "https://api.github.com/users/openai/events{/privacy}",
            "received_events_url": "https://api.github.com/users/openai/received_events",
            "type": "Organization",
            "user_view_type": "public",
            "site_admin": false
          },
          "name": "ChatGPT Codex Connector",
          "description": "Bring ChatGPT and Codex to your GitHub repositories.",
          "external_url": "https://www.chatgpt.com",
          "html_url": "https://github.com/apps/chatgpt-codex-connector",
          "created_at": "2025-02-14T01:37:05Z",
          "updated_at": "2026-04-20T16:37:15Z",
          "permissions": {
            "actions": "write",
            "checks": "read",
            "contents": "write",
            "emails": "read",
            "issues": "write",
            "metadata": "read",
            "pull_requests": "write",
            "statuses": "read",
            "workflows": "write"
          },
          "events": [
            "check_run",
            "check_suite",
            "commit_comment",
            "issues",
            "issue_comment",
            "pull_request",
            "pull_request_review",
            "pull_request_review_comment",
            "pull_request_review_thread",
            "repository",
            "status",
            "sub_issues"
          ]
        },
        "state_reason": "completed",
        "pinned_comment": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25226252339,
      "node_id": "CE_lADOSNUxQM8AAAABBKnH_c8AAAAF35oQMw",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25226252339",
      "actor": {
        "login": "Luis85",
        "id": 3923861,
        "node_id": "MDQ6VXNlcjM5MjM4NjE=",
        "avatar_url": "https://avatars.githubusercontent.com/u/3923861?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/Luis85",
        "html_url": "https://github.com/Luis85",
        "followers_url": "https://api.github.com/users/Luis85/followers",
        "following_url": "https://api.github.com/users/Luis85/following{/other_user}",
        "gists_url": "https://api.github.com/users/Luis85/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/Luis85/starred{/owner}{/repo}",
        "subscriptions_url": "https://api.github.com/users/Luis85/subscriptions",
        "organizations_url": "https://api.github.com/users/Luis85/orgs",
        "repos_url": "https://api.github.com/users/Luis85/repos",
        "events_url": "https://api.github.com/users/Luis85/events{/privacy}",
        "received_events_url": "https://api.github.com/users/Luis85/received_events",
        "type": "User",
        "user_view_type": "public",
        "site_admin": false
      },
      "event": "closed",
      "commit_id": null,
      "commit_url": null,
      "created_at": "2026-05-06T15:54:55Z",
      "state_reason": null,
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/295",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/295/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/295/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/295/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/issues/295",
        "id": 4373202941,
        "node_id": "I_kwDOSNUxQM8AAAABBKnH_Q",
        "number": 295,
        "title": "Adopt Vitest to strengthen quality and automation capabilities",
        "user": {
          "login": "Luis85",
          "id": 3923861,
          "node_id": "MDQ6VXNlcjM5MjM4NjE=",
          "avatar_url": "https://avatars.githubusercontent.com/u/3923861?v=4",
          "gravatar_id": "",
          "url": "https://api.github.com/users/Luis85",
          "html_url": "https://github.com/Luis85",
          "followers_url": "https://api.github.com/users/Luis85/followers",
          "following_url": "https://api.github.com/users/Luis85/following{/other_user}",
          "gists_url": "https://api.github.com/users/Luis85/gists{/gist_id}",
          "starred_url": "https://api.github.com/users/Luis85/starred{/owner}{/repo}",
          "subscriptions_url": "https://api.github.com/users/Luis85/subscriptions",
          "organizations_url": "https://api.github.com/users/Luis85/orgs",
          "repos_url": "https://api.github.com/users/Luis85/repos",
          "events_url": "https://api.github.com/users/Luis85/events{/privacy}",
          "received_events_url": "https://api.github.com/users/Luis85/received_events",
          "type": "User",
          "user_view_type": "public",
          "site_admin": false
        },
        "labels": [
          {
            "id": 10796282344,
            "node_id": "LA_kwDOSNUxQM8AAAACg4Ix6A",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/enhancement",
            "name": "enhancement",
            "color": "a2eeef",
            "default": true,
            "description": "New feature or request"
          },
          {
            "id": 10815538356,
            "node_id": "LA_kwDOSNUxQM8AAAAChKgEtA",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/area:scripts",
            "name": "area:scripts",
            "color": "5319e7",
            "default": false,
            "description": "Script tooling and verification"
          },
          {
            "id": 10845759289,
            "node_id": "LA_kwDOSNUxQM8AAAAChnUnOQ",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/P2",
            "name": "P2",
            "color": "d93f0b",
            "default": false,
            "description": "High / next-up, important but not blocking"
          },
          {
            "id": 10872208125,
            "node_id": "LA_kwDOSNUxQM8AAAACiAi6_Q",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap:quality-debt-cleanup",
            "name": "roadmap:quality-debt-cleanup",
            "color": "22d3ee",
            "default": false,
            "description": "Burn down quality debt — verify gate green, Vitest, project-review carry-forwards"
          }
        ],
        "state": "closed",
        "locked": false,
        "assignees": [],
        "milestone": null,
        "comments": 0,
        "created_at": "2026-05-03T22:51:23Z",
        "updated_at": "2026-05-06T15:54:55Z",
        "closed_at": "2026-05-06T15:54:55Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "sub_issues_summary": {
          "total": 0,
          "completed": 0,
          "percent_completed": 0
        },
        "issue_dependencies_summary": {
          "blocked_by": 0,
          "total_blocked_by": 0,
          "blocking": 0,
          "total_blocking": 0
        },
        "body": "## Goal\nAdopt Vitest as the project test framework so the template has a fast, modern, automation-friendly foundation for JavaScript/TypeScript quality checks.\n\n## Current Testing Review\nThe repository already has a meaningful TypeScript test implementation. This issue should migrate and improve it rather than introduce a parallel framework.\n\nCurrent state observed on 2026-05-04:\n\n- `package.json` exposes `npm run test`, `npm run test:scripts`, `npm run typecheck:scripts`, and `npm run verify`.\n- `npm run test` delegates to `npm run test:scripts --`.\n- `npm run test:scripts` runs `tsx scripts/test-scripts.ts`.\n- `scripts/test-scripts.ts` discovers every `tests/scripts/*.test.ts` file via `walkFiles(\"tests/scripts\", ...)` and invokes Node's built-in test runner with `node --test --import tsx ...testFiles`.\n- The current test suite contains 28 `tests/scripts/*.test.ts` files.\n- The tests consistently use `import test from \"node:test\"` and `import assert from \"node:assert/strict\"`.\n- `tsconfig.scripts.json` includes both `scripts/**/*.ts` and `tests/scripts/**/*.test.ts`, with NodeNext module settings and `types: [\"node\"]`.\n- `scripts/lib/tasks.ts` includes `test:scripts` in the full `checkTasks` list and in the fast local gate.\n- `.github/workflows/verify.yml` installs dependencies with `npm ci` and runs `npm run verify`, so CI already executes the test suite through the verify gate.\n- `tools/automation-registry.yml` registers both `npm run test` and `npm run test:scripts`, with `scripts/test-scripts.ts` as the current path.\n- Documentation references the current runner in `docs/verify-gate.md`, `docs/pr-ci-gate.md`, `scripts/README.md`, `docs/scripts/README.md`, and generated `docs/scripts/test-scripts/README.md`.\n- `scripts/check-workflow-docs.ts` expects the workflow automation contract to mention `test:scripts`.\n- Baseline verification for this issue review: `npm run test:scripts` passed with 291 passing tests, 0 failures.\n\nCurrent limitations worth addressing:\n\n- The custom runner is mostly a thin framework wrapper now that Vitest can provide discovery, filtering, reporting, watch mode, and familiar assertions.\n- Single-file or name-filtered local test runs are awkward because `scripts/test-scripts.ts` discovers and runs the full suite itself.\n- The test output and framework ergonomics are tied to Node's built-in runner even though the repo is already TypeScript-heavy and automation-focused.\n- There is no explicit test framework config file where future automation behavior, coverage, reporters, or include patterns can be centralized.\n\n## Recommended Implementation Plan\n\n1. Create a normal topic branch/worktree for this change.\n   - Follow `AGENTS.md` and `.codex/instructions.md`.\n   - Use a branch such as `issue-295-adopt-vitest`.\n   - Keep this as one concern: test-framework migration plus related docs/automation updates.\n\n2. Add Vitest as a dev dependency.\n   - Update `package.json` and `package-lock.json` with `vitest`.\n   - Keep existing Node engine compatibility in mind: the repo declares `node >=20`, while CI currently uses Node 24.\n   - Do not remove `tsx` unless the final implementation proves it is unused outside the former test runner. It is currently used by many repository scripts.\n\n3. Add a Vitest config.\n   - Add `vitest.config.ts` at the repo root unless there is a strong reason to keep config inline.\n   - Start with the existing scope: include `tests/scripts/**/*.test.ts`.\n   - Use the Node environment.\n   - Prefer explicit imports in tests instead of enabling globals, unless the project intentionally wants global `test`/`expect`.\n   - Keep the config minimal until coverage or browser-like environments are actually needed.\n\n4. Decide how to preserve the public npm script contract.\n   - Keep `npm run test` as the standard alias.\n   - Keep `npm run test:scripts` because it is referenced by `scripts/lib/tasks.ts`, `tools/automation-registry.yml`, docs, and workflow-contract checks.\n   - Preferred path: update `scripts/test-scripts.ts` into a thin compatibility wrapper around Vitest that forwards CLI arguments, so existing registry paths and generated script docs remain meaningful.\n   - Simpler alternative: change `test:scripts` directly to `vitest run tests/scripts`, then update the automation registry path and generated docs accordingly. This has a larger documentation ripple.\n\n5. Migrate the tests incrementally but consistently.\n   - Replace `import test from \"node:test\"` with Vitest imports, for example `import { test, expect } from \"vitest\"`.\n   - Either migrate assertions from `node:assert/strict` to `expect`, or keep `assert` temporarily if that produces a safer mechanical migration.\n   - If keeping `assert`, still import `test` from Vitest so the suite is actually running under Vitest.\n   - Watch for tests that monkey-patch globals such as `console.log`, `console.error`, or `process.exit`; verify cleanup still runs correctly under Vitest concurrency rules.\n   - If any test becomes order-sensitive, fix the isolation issue rather than disabling parallelism globally without a reason.\n\n6. Update type configuration only as needed.\n   - If tests use explicit `import { test, expect } from \"vitest\"`, `tsconfig.scripts.json` may not need `vitest/globals`.\n   - If globals are enabled, add the appropriate Vitest types to the TypeScript config used for tests.\n   - Run `npm run typecheck:scripts` after the migration to catch import/type drift.\n\n7. Preserve verify-gate behavior.\n   - Confirm `scripts/lib/tasks.ts` still runs the same logical stage: `test:scripts` as \"Script unit tests\".\n   - Confirm `npm run check:fast` still includes `test:scripts`.\n   - Confirm `.github/workflows/verify.yml` does not need a separate Vitest command because it already runs `npm run verify`.\n   - Do not weaken or remove any existing check to make the migration pass.\n\n8. Update automation metadata.\n   - Update `tools/automation-registry.yml` if command text, paths, purpose, JSON behavior, or rerun commands change.\n   - Run `npm run check:automation-registry` after edits.\n   - If new automation surfaces are added, run `npm run automation:registry:discover` and decide whether any discovered entries belong in the registry.\n\n9. Update documentation.\n   - Update `docs/verify-gate.md` to say the template repo uses Vitest for script unit tests.\n   - Update `docs/pr-ci-gate.md` if the listed gate or local iteration guidance changes.\n   - Update `scripts/README.md` / generated script docs if `scripts/test-scripts.ts` changes materially.\n   - Search for stale direct runner guidance with `rg \"node --test|test:scripts|scripts/test-scripts|Vitest|vitest\"` and update only current, user-facing guidance. Historical plans under `docs/superpowers/` can usually remain historical unless they are treated as active instructions.\n\n10. Verify locally.\n   - Run `npm run test:scripts`.\n   - Run `npm run test -- --run` or the chosen documented single-command equivalent if the wrapper forwards args.\n   - Run `npm run typecheck:scripts`.\n   - Run `npm run check:fast`.\n   - Run `npm run verify` before pushing.\n   - If the migration changes generated script docs, run the relevant fix command first, then rerun verify.\n\n11. Open the PR with explicit migration notes.\n   - Link this issue.\n   - Include the old baseline: Node test runner, 28 test files, 291 passing tests.\n   - Include the new command behavior, especially how to run the full suite, one file, and a name-filtered test.\n   - Report verification exactly.\n\n## Acceptance Criteria\n\n- Vitest is installed and committed through `package.json` and `package-lock.json`.\n- The repository has a clear Vitest configuration or an intentionally documented config-free setup.\n- `npm run test` and `npm run test:scripts` still work.\n- `npm run test:scripts` runs the existing `tests/scripts/**/*.test.ts` suite under Vitest.\n- The migrated suite preserves the current coverage surface: the existing 28 test files still execute, and the suite remains green.\n- A contributor can run either the whole test suite or a targeted test file/name without bypassing project conventions.\n- `npm run verify` still includes the test stage through `scripts/lib/tasks.ts`.\n- `.github/workflows/verify.yml` continues to exercise the Vitest-backed tests through `npm run verify`.\n- `tools/automation-registry.yml` remains accurate for `npm run test` and `npm run test:scripts`.\n- Docs that describe local verification and test execution are updated.\n- No existing quality gate is weakened, skipped, or removed.\n\n## Suggested Files To Inspect First\n\n- `package.json`\n- `package-lock.json`\n- `scripts/test-scripts.ts`\n- `scripts/lib/tasks.ts`\n- `scripts/lib/runner.ts`\n- `tests/scripts/*.test.ts`\n- `tsconfig.scripts.json`\n- `.github/workflows/verify.yml`\n- `tools/automation-registry.yml`\n- `docs/verify-gate.md`\n- `docs/pr-ci-gate.md`\n- `scripts/README.md`\n- `docs/scripts/test-scripts/README.md`\n- `scripts/check-workflow-docs.ts`\n\n## Risks / Watchpoints\n\n- Vitest may expose test isolation assumptions hidden by the current Node runner invocation.\n- Tests that patch `process.exit`, `console`, or environment variables need careful cleanup to remain reliable under Vitest.\n- Changing `test:scripts` without updating `tools/automation-registry.yml` will fail automation-registry checks.\n- Enabling Vitest globals without TypeScript config updates can create typecheck failures.\n- Replacing the wrapper entirely may require generated docs updates and workflow-doc contract updates.\n- Adding coverage should be treated as a follow-up unless it is kept minimal; this issue is primarily framework adoption and automation ergonomics.\n\n## Out Of Scope\n\n- Replacing non-JS validation tools that remain useful for docs, shell scripts, repository policy checks, security scans, or release readiness.\n- Weakening `npm run verify` to speed up migration.\n- Large-scale test rewrites that change what behavior is covered beyond the framework migration.\n- Introducing browser/DOM testing unless a concrete test requires it.",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/295/reactions",
          "total_count": 0,
          "+1": 0,
          "-1": 0,
          "laugh": 0,
          "hooray": 0,
          "confused": 0,
          "heart": 0,
          "rocket": 0,
          "eyes": 0
        },
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/295/timeline",
        "performed_via_github_app": {
          "id": 1144995,
          "client_id": "Iv23liVemv8A9if9v0F2",
          "slug": "chatgpt-codex-connector",
          "node_id": "A_kwHOAOQ6Gs4AEXij",
          "owner": {
            "login": "openai",
            "id": 14957082,
            "node_id": "MDEyOk9yZ2FuaXphdGlvbjE0OTU3MDgy",
            "avatar_url": "https://avatars.githubusercontent.com/u/14957082?v=4",
            "gravatar_id": "",
            "url": "https://api.github.com/users/openai",
            "html_url": "https://github.com/openai",
            "followers_url": "https://api.github.com/users/openai/followers",
            "following_url": "https://api.github.com/users/openai/following{/other_user}",
            "gists_url": "https://api.github.com/users/openai/gists{/gist_id}",
            "starred_url": "https://api.github.com/users/openai/starred{/owner}{/repo}",
            "subscriptions_url": "https://api.github.com/users/openai/subscriptions",
            "organizations_url": "https://api.github.com/users/openai/orgs",
            "repos_url": "https://api.github.com/users/openai/repos",
            "events_url": "https://api.github.com/users/openai/events{/privacy}",
            "received_events_url": "https://api.github.com/users/openai/received_events",
            "type": "Organization",
            "user_view_type": "public",
            "site_admin": false
          },
          "name": "ChatGPT Codex Connector",
          "description": "Bring ChatGPT and Codex to your GitHub repositories.",
          "external_url": "https://www.chatgpt.com",
          "html_url": "https://github.com/apps/chatgpt-codex-connector",
          "created_at": "2025-02-14T01:37:05Z",
          "updated_at": "2026-04-20T16:37:15Z",
          "permissions": {
            "actions": "write",
            "checks": "read",
            "contents": "write",
            "emails": "read",
            "issues": "write",
            "metadata": "read",
            "pull_requests": "write",
            "statuses": "read",
            "workflows": "write"
          },
          "events": [
            "check_run",
            "check_suite",
            "commit_comment",
            "issues",
            "issue_comment",
            "pull_request",
            "pull_request_review",
            "pull_request_review_comment",
            "pull_request_review_thread",
            "repository",
            "status",
            "sub_issues"
          ]
        },
        "state_reason": "completed",
        "pinned_comment": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25189829514,
      "node_id": "LE_lADOSNUxQM8AAAABBKnH_c8AAAAF3W5Lig",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25189829514",
      "actor": {
        "login": "Luis85",
        "id": 3923861,
        "node_id": "MDQ6VXNlcjM5MjM4NjE=",
        "avatar_url": "https://avatars.githubusercontent.com/u/3923861?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/Luis85",
        "html_url": "https://github.com/Luis85",
        "followers_url": "https://api.github.com/users/Luis85/followers",
        "following_url": "https://api.github.com/users/Luis85/following{/other_user}",
        "gists_url": "https://api.github.com/users/Luis85/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/Luis85/starred{/owner}{/repo}",
        "subscriptions_url": "https://api.github.com/users/Luis85/subscriptions",
        "organizations_url": "https://api.github.com/users/Luis85/orgs",
        "repos_url": "https://api.github.com/users/Luis85/repos",
        "events_url": "https://api.github.com/users/Luis85/events{/privacy}",
        "received_events_url": "https://api.github.com/users/Luis85/received_events",
        "type": "User",
        "user_view_type": "public",
        "site_admin": false
      },
      "event": "labeled",
      "commit_id": null,
      "commit_url": null,
      "created_at": "2026-05-05T18:49:06Z",
      "label": {
        "name": "roadmap:quality-debt-cleanup",
        "color": "22d3ee"
      },
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/295",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/295/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/295/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/295/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/issues/295",
        "id": 4373202941,
        "node_id": "I_kwDOSNUxQM8AAAABBKnH_Q",
        "number": 295,
        "title": "Adopt Vitest to strengthen quality and automation capabilities",
        "user": {
          "login": "Luis85",
          "id": 3923861,
          "node_id": "MDQ6VXNlcjM5MjM4NjE=",
          "avatar_url": "https://avatars.githubusercontent.com/u/3923861?v=4",
          "gravatar_id": "",
          "url": "https://api.github.com/users/Luis85",
          "html_url": "https://github.com/Luis85",
          "followers_url": "https://api.github.com/users/Luis85/followers",
          "following_url": "https://api.github.com/users/Luis85/following{/other_user}",
          "gists_url": "https://api.github.com/users/Luis85/gists{/gist_id}",
          "starred_url": "https://api.github.com/users/Luis85/starred{/owner}{/repo}",
          "subscriptions_url": "https://api.github.com/users/Luis85/subscriptions",
          "organizations_url": "https://api.github.com/users/Luis85/orgs",
          "repos_url": "https://api.github.com/users/Luis85/repos",
          "events_url": "https://api.github.com/users/Luis85/events{/privacy}",
          "received_events_url": "https://api.github.com/users/Luis85/received_events",
          "type": "User",
          "user_view_type": "public",
          "site_admin": false
        },
        "labels": [
          {
            "id": 10796282344,
            "node_id": "LA_kwDOSNUxQM8AAAACg4Ix6A",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/enhancement",
            "name": "enhancement",
            "color": "a2eeef",
            "default": true,
            "description": "New feature or request"
          },
          {
            "id": 10815538356,
            "node_id": "LA_kwDOSNUxQM8AAAAChKgEtA",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/area:scripts",
            "name": "area:scripts",
            "color": "5319e7",
            "default": false,
            "description": "Script tooling and verification"
          },
          {
            "id": 10845759289,
            "node_id": "LA_kwDOSNUxQM8AAAAChnUnOQ",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/P2",
            "name": "P2",
            "color": "d93f0b",
            "default": false,
            "description": "High / next-up, important but not blocking"
          },
          {
            "id": 10872208125,
            "node_id": "LA_kwDOSNUxQM8AAAACiAi6_Q",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap:quality-debt-cleanup",
            "name": "roadmap:quality-debt-cleanup",
            "color": "22d3ee",
            "default": false,
            "description": "Burn down quality debt — verify gate green, Vitest, project-review carry-forwards"
          }
        ],
        "state": "closed",
        "locked": false,
        "assignees": [],
        "milestone": null,
        "comments": 0,
        "created_at": "2026-05-03T22:51:23Z",
        "updated_at": "2026-05-06T15:54:55Z",
        "closed_at": "2026-05-06T15:54:55Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "sub_issues_summary": {
          "total": 0,
          "completed": 0,
          "percent_completed": 0
        },
        "issue_dependencies_summary": {
          "blocked_by": 0,
          "total_blocked_by": 0,
          "blocking": 0,
          "total_blocking": 0
        },
        "body": "## Goal\nAdopt Vitest as the project test framework so the template has a fast, modern, automation-friendly foundation for JavaScript/TypeScript quality checks.\n\n## Current Testing Review\nThe repository already has a meaningful TypeScript test implementation. This issue should migrate and improve it rather than introduce a parallel framework.\n\nCurrent state observed on 2026-05-04:\n\n- `package.json` exposes `npm run test`, `npm run test:scripts`, `npm run typecheck:scripts`, and `npm run verify`.\n- `npm run test` delegates to `npm run test:scripts --`.\n- `npm run test:scripts` runs `tsx scripts/test-scripts.ts`.\n- `scripts/test-scripts.ts` discovers every `tests/scripts/*.test.ts` file via `walkFiles(\"tests/scripts\", ...)` and invokes Node's built-in test runner with `node --test --import tsx ...testFiles`.\n- The current test suite contains 28 `tests/scripts/*.test.ts` files.\n- The tests consistently use `import test from \"node:test\"` and `import assert from \"node:assert/strict\"`.\n- `tsconfig.scripts.json` includes both `scripts/**/*.ts` and `tests/scripts/**/*.test.ts`, with NodeNext module settings and `types: [\"node\"]`.\n- `scripts/lib/tasks.ts` includes `test:scripts` in the full `checkTasks` list and in the fast local gate.\n- `.github/workflows/verify.yml` installs dependencies with `npm ci` and runs `npm run verify`, so CI already executes the test suite through the verify gate.\n- `tools/automation-registry.yml` registers both `npm run test` and `npm run test:scripts`, with `scripts/test-scripts.ts` as the current path.\n- Documentation references the current runner in `docs/verify-gate.md`, `docs/pr-ci-gate.md`, `scripts/README.md`, `docs/scripts/README.md`, and generated `docs/scripts/test-scripts/README.md`.\n- `scripts/check-workflow-docs.ts` expects the workflow automation contract to mention `test:scripts`.\n- Baseline verification for this issue review: `npm run test:scripts` passed with 291 passing tests, 0 failures.\n\nCurrent limitations worth addressing:\n\n- The custom runner is mostly a thin framework wrapper now that Vitest can provide discovery, filtering, reporting, watch mode, and familiar assertions.\n- Single-file or name-filtered local test runs are awkward because `scripts/test-scripts.ts` discovers and runs the full suite itself.\n- The test output and framework ergonomics are tied to Node's built-in runner even though the repo is already TypeScript-heavy and automation-focused.\n- There is no explicit test framework config file where future automation behavior, coverage, reporters, or include patterns can be centralized.\n\n## Recommended Implementation Plan\n\n1. Create a normal topic branch/worktree for this change.\n   - Follow `AGENTS.md` and `.codex/instructions.md`.\n   - Use a branch such as `issue-295-adopt-vitest`.\n   - Keep this as one concern: test-framework migration plus related docs/automation updates.\n\n2. Add Vitest as a dev dependency.\n   - Update `package.json` and `package-lock.json` with `vitest`.\n   - Keep existing Node engine compatibility in mind: the repo declares `node >=20`, while CI currently uses Node 24.\n   - Do not remove `tsx` unless the final implementation proves it is unused outside the former test runner. It is currently used by many repository scripts.\n\n3. Add a Vitest config.\n   - Add `vitest.config.ts` at the repo root unless there is a strong reason to keep config inline.\n   - Start with the existing scope: include `tests/scripts/**/*.test.ts`.\n   - Use the Node environment.\n   - Prefer explicit imports in tests instead of enabling globals, unless the project intentionally wants global `test`/`expect`.\n   - Keep the config minimal until coverage or browser-like environments are actually needed.\n\n4. Decide how to preserve the public npm script contract.\n   - Keep `npm run test` as the standard alias.\n   - Keep `npm run test:scripts` because it is referenced by `scripts/lib/tasks.ts`, `tools/automation-registry.yml`, docs, and workflow-contract checks.\n   - Preferred path: update `scripts/test-scripts.ts` into a thin compatibility wrapper around Vitest that forwards CLI arguments, so existing registry paths and generated script docs remain meaningful.\n   - Simpler alternative: change `test:scripts` directly to `vitest run tests/scripts`, then update the automation registry path and generated docs accordingly. This has a larger documentation ripple.\n\n5. Migrate the tests incrementally but consistently.\n   - Replace `import test from \"node:test\"` with Vitest imports, for example `import { test, expect } from \"vitest\"`.\n   - Either migrate assertions from `node:assert/strict` to `expect`, or keep `assert` temporarily if that produces a safer mechanical migration.\n   - If keeping `assert`, still import `test` from Vitest so the suite is actually running under Vitest.\n   - Watch for tests that monkey-patch globals such as `console.log`, `console.error`, or `process.exit`; verify cleanup still runs correctly under Vitest concurrency rules.\n   - If any test becomes order-sensitive, fix the isolation issue rather than disabling parallelism globally without a reason.\n\n6. Update type configuration only as needed.\n   - If tests use explicit `import { test, expect } from \"vitest\"`, `tsconfig.scripts.json` may not need `vitest/globals`.\n   - If globals are enabled, add the appropriate Vitest types to the TypeScript config used for tests.\n   - Run `npm run typecheck:scripts` after the migration to catch import/type drift.\n\n7. Preserve verify-gate behavior.\n   - Confirm `scripts/lib/tasks.ts` still runs the same logical stage: `test:scripts` as \"Script unit tests\".\n   - Confirm `npm run check:fast` still includes `test:scripts`.\n   - Confirm `.github/workflows/verify.yml` does not need a separate Vitest command because it already runs `npm run verify`.\n   - Do not weaken or remove any existing check to make the migration pass.\n\n8. Update automation metadata.\n   - Update `tools/automation-registry.yml` if command text, paths, purpose, JSON behavior, or rerun commands change.\n   - Run `npm run check:automation-registry` after edits.\n   - If new automation surfaces are added, run `npm run automation:registry:discover` and decide whether any discovered entries belong in the registry.\n\n9. Update documentation.\n   - Update `docs/verify-gate.md` to say the template repo uses Vitest for script unit tests.\n   - Update `docs/pr-ci-gate.md` if the listed gate or local iteration guidance changes.\n   - Update `scripts/README.md` / generated script docs if `scripts/test-scripts.ts` changes materially.\n   - Search for stale direct runner guidance with `rg \"node --test|test:scripts|scripts/test-scripts|Vitest|vitest\"` and update only current, user-facing guidance. Historical plans under `docs/superpowers/` can usually remain historical unless they are treated as active instructions.\n\n10. Verify locally.\n   - Run `npm run test:scripts`.\n   - Run `npm run test -- --run` or the chosen documented single-command equivalent if the wrapper forwards args.\n   - Run `npm run typecheck:scripts`.\n   - Run `npm run check:fast`.\n   - Run `npm run verify` before pushing.\n   - If the migration changes generated script docs, run the relevant fix command first, then rerun verify.\n\n11. Open the PR with explicit migration notes.\n   - Link this issue.\n   - Include the old baseline: Node test runner, 28 test files, 291 passing tests.\n   - Include the new command behavior, especially how to run the full suite, one file, and a name-filtered test.\n   - Report verification exactly.\n\n## Acceptance Criteria\n\n- Vitest is installed and committed through `package.json` and `package-lock.json`.\n- The repository has a clear Vitest configuration or an intentionally documented config-free setup.\n- `npm run test` and `npm run test:scripts` still work.\n- `npm run test:scripts` runs the existing `tests/scripts/**/*.test.ts` suite under Vitest.\n- The migrated suite preserves the current coverage surface: the existing 28 test files still execute, and the suite remains green.\n- A contributor can run either the whole test suite or a targeted test file/name without bypassing project conventions.\n- `npm run verify` still includes the test stage through `scripts/lib/tasks.ts`.\n- `.github/workflows/verify.yml` continues to exercise the Vitest-backed tests through `npm run verify`.\n- `tools/automation-registry.yml` remains accurate for `npm run test` and `npm run test:scripts`.\n- Docs that describe local verification and test execution are updated.\n- No existing quality gate is weakened, skipped, or removed.\n\n## Suggested Files To Inspect First\n\n- `package.json`\n- `package-lock.json`\n- `scripts/test-scripts.ts`\n- `scripts/lib/tasks.ts`\n- `scripts/lib/runner.ts`\n- `tests/scripts/*.test.ts`\n- `tsconfig.scripts.json`\n- `.github/workflows/verify.yml`\n- `tools/automation-registry.yml`\n- `docs/verify-gate.md`\n- `docs/pr-ci-gate.md`\n- `scripts/README.md`\n- `docs/scripts/test-scripts/README.md`\n- `scripts/check-workflow-docs.ts`\n\n## Risks / Watchpoints\n\n- Vitest may expose test isolation assumptions hidden by the current Node runner invocation.\n- Tests that patch `process.exit`, `console`, or environment variables need careful cleanup to remain reliable under Vitest.\n- Changing `test:scripts` without updating `tools/automation-registry.yml` will fail automation-registry checks.\n- Enabling Vitest globals without TypeScript config updates can create typecheck failures.\n- Replacing the wrapper entirely may require generated docs updates and workflow-doc contract updates.\n- Adding coverage should be treated as a follow-up unless it is kept minimal; this issue is primarily framework adoption and automation ergonomics.\n\n## Out Of Scope\n\n- Replacing non-JS validation tools that remain useful for docs, shell scripts, repository policy checks, security scans, or release readiness.\n- Weakening `npm run verify` to speed up migration.\n- Large-scale test rewrites that change what behavior is covered beyond the framework migration.\n- Introducing browser/DOM testing unless a concrete test requires it.",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/295/reactions",
          "total_count": 0,
          "+1": 0,
          "-1": 0,
          "laugh": 0,
          "hooray": 0,
          "confused": 0,
          "heart": 0,
          "rocket": 0,
          "eyes": 0
        },
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/295/timeline",
        "performed_via_github_app": {
          "id": 1144995,
          "client_id": "Iv23liVemv8A9if9v0F2",
          "slug": "chatgpt-codex-connector",
          "node_id": "A_kwHOAOQ6Gs4AEXij",
          "owner": {
            "login": "openai",
            "id": 14957082,
            "node_id": "MDEyOk9yZ2FuaXphdGlvbjE0OTU3MDgy",
            "avatar_url": "https://avatars.githubusercontent.com/u/14957082?v=4",
            "gravatar_id": "",
            "url": "https://api.github.com/users/openai",
            "html_url": "https://github.com/openai",
            "followers_url": "https://api.github.com/users/openai/followers",
            "following_url": "https://api.github.com/users/openai/following{/other_user}",
            "gists_url": "https://api.github.com/users/openai/gists{/gist_id}",
            "starred_url": "https://api.github.com/users/openai/starred{/owner}{/repo}",
            "subscriptions_url": "https://api.github.com/users/openai/subscriptions",
            "organizations_url": "https://api.github.com/users/openai/orgs",
            "repos_url": "https://api.github.com/users/openai/repos",
            "events_url": "https://api.github.com/users/openai/events{/privacy}",
            "received_events_url": "https://api.github.com/users/openai/received_events",
            "type": "Organization",
            "user_view_type": "public",
            "site_admin": false
          },
          "name": "ChatGPT Codex Connector",
          "description": "Bring ChatGPT and Codex to your GitHub repositories.",
          "external_url": "https://www.chatgpt.com",
          "html_url": "https://github.com/apps/chatgpt-codex-connector",
          "created_at": "2025-02-14T01:37:05Z",
          "updated_at": "2026-04-20T16:37:15Z",
          "permissions": {
            "actions": "write",
            "checks": "read",
            "contents": "write",
            "emails": "read",
            "issues": "write",
            "metadata": "read",
            "pull_requests": "write",
            "statuses": "read",
            "workflows": "write"
          },
          "events": [
            "check_run",
            "check_suite",
            "commit_comment",
            "issues",
            "issue_comment",
            "pull_request",
            "pull_request_review",
            "pull_request_review_comment",
            "pull_request_review_thread",
            "repository",
            "status",
            "sub_issues"
          ]
        },
        "state_reason": "completed",
        "pinned_comment": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25114283882,
      "node_id": "LE_lADOSNUxQM8AAAABBKnH_c8AAAAF2O2Pag",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25114283882",
      "actor": {
        "login": "Luis85",
        "id": 3923861,
        "node_id": "MDQ6VXNlcjM5MjM4NjE=",
        "avatar_url": "https://avatars.githubusercontent.com/u/3923861?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/Luis85",
        "html_url": "https://github.com/Luis85",
        "followers_url": "https://api.github.com/users/Luis85/followers",
        "following_url": "https://api.github.com/users/Luis85/following{/other_user}",
        "gists_url": "https://api.github.com/users/Luis85/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/Luis85/starred{/owner}{/repo}",
        "subscriptions_url": "https://api.github.com/users/Luis85/subscriptions",
        "organizations_url": "https://api.github.com/users/Luis85/orgs",
        "repos_url": "https://api.github.com/users/Luis85/repos",
        "events_url": "https://api.github.com/users/Luis85/events{/privacy}",
        "received_events_url": "https://api.github.com/users/Luis85/received_events",
        "type": "User",
        "user_view_type": "public",
        "site_admin": false
      },
      "event": "labeled",
      "commit_id": null,
      "commit_url": null,
      "created_at": "2026-05-03T23:56:50Z",
      "label": {
        "name": "P2",
        "color": "d93f0b"
      },
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/295",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/295/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/295/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/295/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/issues/295",
        "id": 4373202941,
        "node_id": "I_kwDOSNUxQM8AAAABBKnH_Q",
        "number": 295,
        "title": "Adopt Vitest to strengthen quality and automation capabilities",
        "user": {
          "login": "Luis85",
          "id": 3923861,
          "node_id": "MDQ6VXNlcjM5MjM4NjE=",
          "avatar_url": "https://avatars.githubusercontent.com/u/3923861?v=4",
          "gravatar_id": "",
          "url": "https://api.github.com/users/Luis85",
          "html_url": "https://github.com/Luis85",
          "followers_url": "https://api.github.com/users/Luis85/followers",
          "following_url": "https://api.github.com/users/Luis85/following{/other_user}",
          "gists_url": "https://api.github.com/users/Luis85/gists{/gist_id}",
          "starred_url": "https://api.github.com/users/Luis85/starred{/owner}{/repo}",
          "subscriptions_url": "https://api.github.com/users/Luis85/subscriptions",
          "organizations_url": "https://api.github.com/users/Luis85/orgs",
          "repos_url": "https://api.github.com/users/Luis85/repos",
          "events_url": "https://api.github.com/users/Luis85/events{/privacy}",
          "received_events_url": "https://api.github.com/users/Luis85/received_events",
          "type": "User",
          "user_view_type": "public",
          "site_admin": false
        },
        "labels": [
          {
            "id": 10796282344,
            "node_id": "LA_kwDOSNUxQM8AAAACg4Ix6A",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/enhancement",
            "name": "enhancement",
            "color": "a2eeef",
            "default": true,
            "description": "New feature or request"
          },
          {
            "id": 10815538356,
            "node_id": "LA_kwDOSNUxQM8AAAAChKgEtA",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/area:scripts",
            "name": "area:scripts",
            "color": "5319e7",
            "default": false,
            "description": "Script tooling and verification"
          },
          {
            "id": 10845759289,
            "node_id": "LA_kwDOSNUxQM8AAAAChnUnOQ",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/P2",
            "name": "P2",
            "color": "d93f0b",
            "default": false,
            "description": "High / next-up, important but not blocking"
          },
          {
            "id": 10872208125,
            "node_id": "LA_kwDOSNUxQM8AAAACiAi6_Q",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap:quality-debt-cleanup",
            "name": "roadmap:quality-debt-cleanup",
            "color": "22d3ee",
            "default": false,
            "description": "Burn down quality debt — verify gate green, Vitest, project-review carry-forwards"
          }
        ],
        "state": "closed",
        "locked": false,
        "assignees": [],
        "milestone": null,
        "comments": 0,
        "created_at": "2026-05-03T22:51:23Z",
        "updated_at": "2026-05-06T15:54:55Z",
        "closed_at": "2026-05-06T15:54:55Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "sub_issues_summary": {
          "total": 0,
          "completed": 0,
          "percent_completed": 0
        },
        "issue_dependencies_summary": {
          "blocked_by": 0,
          "total_blocked_by": 0,
          "blocking": 0,
          "total_blocking": 0
        },
        "body": "## Goal\nAdopt Vitest as the project test framework so the template has a fast, modern, automation-friendly foundation for JavaScript/TypeScript quality checks.\n\n## Current Testing Review\nThe repository already has a meaningful TypeScript test implementation. This issue should migrate and improve it rather than introduce a parallel framework.\n\nCurrent state observed on 2026-05-04:\n\n- `package.json` exposes `npm run test`, `npm run test:scripts`, `npm run typecheck:scripts`, and `npm run verify`.\n- `npm run test` delegates to `npm run test:scripts --`.\n- `npm run test:scripts` runs `tsx scripts/test-scripts.ts`.\n- `scripts/test-scripts.ts` discovers every `tests/scripts/*.test.ts` file via `walkFiles(\"tests/scripts\", ...)` and invokes Node's built-in test runner with `node --test --import tsx ...testFiles`.\n- The current test suite contains 28 `tests/scripts/*.test.ts` files.\n- The tests consistently use `import test from \"node:test\"` and `import assert from \"node:assert/strict\"`.\n- `tsconfig.scripts.json` includes both `scripts/**/*.ts` and `tests/scripts/**/*.test.ts`, with NodeNext module settings and `types: [\"node\"]`.\n- `scripts/lib/tasks.ts` includes `test:scripts` in the full `checkTasks` list and in the fast local gate.\n- `.github/workflows/verify.yml` installs dependencies with `npm ci` and runs `npm run verify`, so CI already executes the test suite through the verify gate.\n- `tools/automation-registry.yml` registers both `npm run test` and `npm run test:scripts`, with `scripts/test-scripts.ts` as the current path.\n- Documentation references the current runner in `docs/verify-gate.md`, `docs/pr-ci-gate.md`, `scripts/README.md`, `docs/scripts/README.md`, and generated `docs/scripts/test-scripts/README.md`.\n- `scripts/check-workflow-docs.ts` expects the workflow automation contract to mention `test:scripts`.\n- Baseline verification for this issue review: `npm run test:scripts` passed with 291 passing tests, 0 failures.\n\nCurrent limitations worth addressing:\n\n- The custom runner is mostly a thin framework wrapper now that Vitest can provide discovery, filtering, reporting, watch mode, and familiar assertions.\n- Single-file or name-filtered local test runs are awkward because `scripts/test-scripts.ts` discovers and runs the full suite itself.\n- The test output and framework ergonomics are tied to Node's built-in runner even though the repo is already TypeScript-heavy and automation-focused.\n- There is no explicit test framework config file where future automation behavior, coverage, reporters, or include patterns can be centralized.\n\n## Recommended Implementation Plan\n\n1. Create a normal topic branch/worktree for this change.\n   - Follow `AGENTS.md` and `.codex/instructions.md`.\n   - Use a branch such as `issue-295-adopt-vitest`.\n   - Keep this as one concern: test-framework migration plus related docs/automation updates.\n\n2. Add Vitest as a dev dependency.\n   - Update `package.json` and `package-lock.json` with `vitest`.\n   - Keep existing Node engine compatibility in mind: the repo declares `node >=20`, while CI currently uses Node 24.\n   - Do not remove `tsx` unless the final implementation proves it is unused outside the former test runner. It is currently used by many repository scripts.\n\n3. Add a Vitest config.\n   - Add `vitest.config.ts` at the repo root unless there is a strong reason to keep config inline.\n   - Start with the existing scope: include `tests/scripts/**/*.test.ts`.\n   - Use the Node environment.\n   - Prefer explicit imports in tests instead of enabling globals, unless the project intentionally wants global `test`/`expect`.\n   - Keep the config minimal until coverage or browser-like environments are actually needed.\n\n4. Decide how to preserve the public npm script contract.\n   - Keep `npm run test` as the standard alias.\n   - Keep `npm run test:scripts` because it is referenced by `scripts/lib/tasks.ts`, `tools/automation-registry.yml`, docs, and workflow-contract checks.\n   - Preferred path: update `scripts/test-scripts.ts` into a thin compatibility wrapper around Vitest that forwards CLI arguments, so existing registry paths and generated script docs remain meaningful.\n   - Simpler alternative: change `test:scripts` directly to `vitest run tests/scripts`, then update the automation registry path and generated docs accordingly. This has a larger documentation ripple.\n\n5. Migrate the tests incrementally but consistently.\n   - Replace `import test from \"node:test\"` with Vitest imports, for example `import { test, expect } from \"vitest\"`.\n   - Either migrate assertions from `node:assert/strict` to `expect`, or keep `assert` temporarily if that produces a safer mechanical migration.\n   - If keeping `assert`, still import `test` from Vitest so the suite is actually running under Vitest.\n   - Watch for tests that monkey-patch globals such as `console.log`, `console.error`, or `process.exit`; verify cleanup still runs correctly under Vitest concurrency rules.\n   - If any test becomes order-sensitive, fix the isolation issue rather than disabling parallelism globally without a reason.\n\n6. Update type configuration only as needed.\n   - If tests use explicit `import { test, expect } from \"vitest\"`, `tsconfig.scripts.json` may not need `vitest/globals`.\n   - If globals are enabled, add the appropriate Vitest types to the TypeScript config used for tests.\n   - Run `npm run typecheck:scripts` after the migration to catch import/type drift.\n\n7. Preserve verify-gate behavior.\n   - Confirm `scripts/lib/tasks.ts` still runs the same logical stage: `test:scripts` as \"Script unit tests\".\n   - Confirm `npm run check:fast` still includes `test:scripts`.\n   - Confirm `.github/workflows/verify.yml` does not need a separate Vitest command because it already runs `npm run verify`.\n   - Do not weaken or remove any existing check to make the migration pass.\n\n8. Update automation metadata.\n   - Update `tools/automation-registry.yml` if command text, paths, purpose, JSON behavior, or rerun commands change.\n   - Run `npm run check:automation-registry` after edits.\n   - If new automation surfaces are added, run `npm run automation:registry:discover` and decide whether any discovered entries belong in the registry.\n\n9. Update documentation.\n   - Update `docs/verify-gate.md` to say the template repo uses Vitest for script unit tests.\n   - Update `docs/pr-ci-gate.md` if the listed gate or local iteration guidance changes.\n   - Update `scripts/README.md` / generated script docs if `scripts/test-scripts.ts` changes materially.\n   - Search for stale direct runner guidance with `rg \"node --test|test:scripts|scripts/test-scripts|Vitest|vitest\"` and update only current, user-facing guidance. Historical plans under `docs/superpowers/` can usually remain historical unless they are treated as active instructions.\n\n10. Verify locally.\n   - Run `npm run test:scripts`.\n   - Run `npm run test -- --run` or the chosen documented single-command equivalent if the wrapper forwards args.\n   - Run `npm run typecheck:scripts`.\n   - Run `npm run check:fast`.\n   - Run `npm run verify` before pushing.\n   - If the migration changes generated script docs, run the relevant fix command first, then rerun verify.\n\n11. Open the PR with explicit migration notes.\n   - Link this issue.\n   - Include the old baseline: Node test runner, 28 test files, 291 passing tests.\n   - Include the new command behavior, especially how to run the full suite, one file, and a name-filtered test.\n   - Report verification exactly.\n\n## Acceptance Criteria\n\n- Vitest is installed and committed through `package.json` and `package-lock.json`.\n- The repository has a clear Vitest configuration or an intentionally documented config-free setup.\n- `npm run test` and `npm run test:scripts` still work.\n- `npm run test:scripts` runs the existing `tests/scripts/**/*.test.ts` suite under Vitest.\n- The migrated suite preserves the current coverage surface: the existing 28 test files still execute, and the suite remains green.\n- A contributor can run either the whole test suite or a targeted test file/name without bypassing project conventions.\n- `npm run verify` still includes the test stage through `scripts/lib/tasks.ts`.\n- `.github/workflows/verify.yml` continues to exercise the Vitest-backed tests through `npm run verify`.\n- `tools/automation-registry.yml` remains accurate for `npm run test` and `npm run test:scripts`.\n- Docs that describe local verification and test execution are updated.\n- No existing quality gate is weakened, skipped, or removed.\n\n## Suggested Files To Inspect First\n\n- `package.json`\n- `package-lock.json`\n- `scripts/test-scripts.ts`\n- `scripts/lib/tasks.ts`\n- `scripts/lib/runner.ts`\n- `tests/scripts/*.test.ts`\n- `tsconfig.scripts.json`\n- `.github/workflows/verify.yml`\n- `tools/automation-registry.yml`\n- `docs/verify-gate.md`\n- `docs/pr-ci-gate.md`\n- `scripts/README.md`\n- `docs/scripts/test-scripts/README.md`\n- `scripts/check-workflow-docs.ts`\n\n## Risks / Watchpoints\n\n- Vitest may expose test isolation assumptions hidden by the current Node runner invocation.\n- Tests that patch `process.exit`, `console`, or environment variables need careful cleanup to remain reliable under Vitest.\n- Changing `test:scripts` without updating `tools/automation-registry.yml` will fail automation-registry checks.\n- Enabling Vitest globals without TypeScript config updates can create typecheck failures.\n- Replacing the wrapper entirely may require generated docs updates and workflow-doc contract updates.\n- Adding coverage should be treated as a follow-up unless it is kept minimal; this issue is primarily framework adoption and automation ergonomics.\n\n## Out Of Scope\n\n- Replacing non-JS validation tools that remain useful for docs, shell scripts, repository policy checks, security scans, or release readiness.\n- Weakening `npm run verify` to speed up migration.\n- Large-scale test rewrites that change what behavior is covered beyond the framework migration.\n- Introducing browser/DOM testing unless a concrete test requires it.",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/295/reactions",
          "total_count": 0,
          "+1": 0,
          "-1": 0,
          "laugh": 0,
          "hooray": 0,
          "confused": 0,
          "heart": 0,
          "rocket": 0,
          "eyes": 0
        },
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/295/timeline",
        "performed_via_github_app": {
          "id": 1144995,
          "client_id": "Iv23liVemv8A9if9v0F2",
          "slug": "chatgpt-codex-connector",
          "node_id": "A_kwHOAOQ6Gs4AEXij",
          "owner": {
            "login": "openai",
            "id": 14957082,
            "node_id": "MDEyOk9yZ2FuaXphdGlvbjE0OTU3MDgy",
            "avatar_url": "https://avatars.githubusercontent.com/u/14957082?v=4",
            "gravatar_id": "",
            "url": "https://api.github.com/users/openai",
            "html_url": "https://github.com/openai",
            "followers_url": "https://api.github.com/users/openai/followers",
            "following_url": "https://api.github.com/users/openai/following{/other_user}",
            "gists_url": "https://api.github.com/users/openai/gists{/gist_id}",
            "starred_url": "https://api.github.com/users/openai/starred{/owner}{/repo}",
            "subscriptions_url": "https://api.github.com/users/openai/subscriptions",
            "organizations_url": "https://api.github.com/users/openai/orgs",
            "repos_url": "https://api.github.com/users/openai/repos",
            "events_url": "https://api.github.com/users/openai/events{/privacy}",
            "received_events_url": "https://api.github.com/users/openai/received_events",
            "type": "Organization",
            "user_view_type": "public",
            "site_admin": false
          },
          "name": "ChatGPT Codex Connector",
          "description": "Bring ChatGPT and Codex to your GitHub repositories.",
          "external_url": "https://www.chatgpt.com",
          "html_url": "https://github.com/apps/chatgpt-codex-connector",
          "created_at": "2025-02-14T01:37:05Z",
          "updated_at": "2026-04-20T16:37:15Z",
          "permissions": {
            "actions": "write",
            "checks": "read",
            "contents": "write",
            "emails": "read",
            "issues": "write",
            "metadata": "read",
            "pull_requests": "write",
            "statuses": "read",
            "workflows": "write"
          },
          "events": [
            "check_run",
            "check_suite",
            "commit_comment",
            "issues",
            "issue_comment",
            "pull_request",
            "pull_request_review",
            "pull_request_review_comment",
            "pull_request_review_thread",
            "repository",
            "status",
            "sub_issues"
          ]
        },
        "state_reason": "completed",
        "pinned_comment": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25114283875,
      "node_id": "LE_lADOSNUxQM8AAAABBKnH_c8AAAAF2O2PYw",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25114283875",
      "actor": {
        "login": "Luis85",
        "id": 3923861,
        "node_id": "MDQ6VXNlcjM5MjM4NjE=",
        "avatar_url": "https://avatars.githubusercontent.com/u/3923861?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/Luis85",
        "html_url": "https://github.com/Luis85",
        "followers_url": "https://api.github.com/users/Luis85/followers",
        "following_url": "https://api.github.com/users/Luis85/following{/other_user}",
        "gists_url": "https://api.github.com/users/Luis85/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/Luis85/starred{/owner}{/repo}",
        "subscriptions_url": "https://api.github.com/users/Luis85/subscriptions",
        "organizations_url": "https://api.github.com/users/Luis85/orgs",
        "repos_url": "https://api.github.com/users/Luis85/repos",
        "events_url": "https://api.github.com/users/Luis85/events{/privacy}",
        "received_events_url": "https://api.github.com/users/Luis85/received_events",
        "type": "User",
        "user_view_type": "public",
        "site_admin": false
      },
      "event": "labeled",
      "commit_id": null,
      "commit_url": null,
      "created_at": "2026-05-03T23:56:49Z",
      "label": {
        "name": "area:scripts",
        "color": "5319e7"
      },
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/295",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/295/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/295/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/295/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/issues/295",
        "id": 4373202941,
        "node_id": "I_kwDOSNUxQM8AAAABBKnH_Q",
        "number": 295,
        "title": "Adopt Vitest to strengthen quality and automation capabilities",
        "user": {
          "login": "Luis85",
          "id": 3923861,
          "node_id": "MDQ6VXNlcjM5MjM4NjE=",
          "avatar_url": "https://avatars.githubusercontent.com/u/3923861?v=4",
          "gravatar_id": "",
          "url": "https://api.github.com/users/Luis85",
          "html_url": "https://github.com/Luis85",
          "followers_url": "https://api.github.com/users/Luis85/followers",
          "following_url": "https://api.github.com/users/Luis85/following{/other_user}",
          "gists_url": "https://api.github.com/users/Luis85/gists{/gist_id}",
          "starred_url": "https://api.github.com/users/Luis85/starred{/owner}{/repo}",
          "subscriptions_url": "https://api.github.com/users/Luis85/subscriptions",
          "organizations_url": "https://api.github.com/users/Luis85/orgs",
          "repos_url": "https://api.github.com/users/Luis85/repos",
          "events_url": "https://api.github.com/users/Luis85/events{/privacy}",
          "received_events_url": "https://api.github.com/users/Luis85/received_events",
          "type": "User",
          "user_view_type": "public",
          "site_admin": false
        },
        "labels": [
          {
            "id": 10796282344,
            "node_id": "LA_kwDOSNUxQM8AAAACg4Ix6A",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/enhancement",
            "name": "enhancement",
            "color": "a2eeef",
            "default": true,
            "description": "New feature or request"
          },
          {
            "id": 10815538356,
            "node_id": "LA_kwDOSNUxQM8AAAAChKgEtA",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/area:scripts",
            "name": "area:scripts",
            "color": "5319e7",
            "default": false,
            "description": "Script tooling and verification"
          },
          {
            "id": 10845759289,
            "node_id": "LA_kwDOSNUxQM8AAAAChnUnOQ",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/P2",
            "name": "P2",
            "color": "d93f0b",
            "default": false,
            "description": "High / next-up, important but not blocking"
          },
          {
            "id": 10872208125,
            "node_id": "LA_kwDOSNUxQM8AAAACiAi6_Q",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap:quality-debt-cleanup",
            "name": "roadmap:quality-debt-cleanup",
            "color": "22d3ee",
            "default": false,
            "description": "Burn down quality debt — verify gate green, Vitest, project-review carry-forwards"
          }
        ],
        "state": "closed",
        "locked": false,
        "assignees": [],
        "milestone": null,
        "comments": 0,
        "created_at": "2026-05-03T22:51:23Z",
        "updated_at": "2026-05-06T15:54:55Z",
        "closed_at": "2026-05-06T15:54:55Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "sub_issues_summary": {
          "total": 0,
          "completed": 0,
          "percent_completed": 0
        },
        "issue_dependencies_summary": {
          "blocked_by": 0,
          "total_blocked_by": 0,
          "blocking": 0,
          "total_blocking": 0
        },
        "body": "## Goal\nAdopt Vitest as the project test framework so the template has a fast, modern, automation-friendly foundation for JavaScript/TypeScript quality checks.\n\n## Current Testing Review\nThe repository already has a meaningful TypeScript test implementation. This issue should migrate and improve it rather than introduce a parallel framework.\n\nCurrent state observed on 2026-05-04:\n\n- `package.json` exposes `npm run test`, `npm run test:scripts`, `npm run typecheck:scripts`, and `npm run verify`.\n- `npm run test` delegates to `npm run test:scripts --`.\n- `npm run test:scripts` runs `tsx scripts/test-scripts.ts`.\n- `scripts/test-scripts.ts` discovers every `tests/scripts/*.test.ts` file via `walkFiles(\"tests/scripts\", ...)` and invokes Node's built-in test runner with `node --test --import tsx ...testFiles`.\n- The current test suite contains 28 `tests/scripts/*.test.ts` files.\n- The tests consistently use `import test from \"node:test\"` and `import assert from \"node:assert/strict\"`.\n- `tsconfig.scripts.json` includes both `scripts/**/*.ts` and `tests/scripts/**/*.test.ts`, with NodeNext module settings and `types: [\"node\"]`.\n- `scripts/lib/tasks.ts` includes `test:scripts` in the full `checkTasks` list and in the fast local gate.\n- `.github/workflows/verify.yml` installs dependencies with `npm ci` and runs `npm run verify`, so CI already executes the test suite through the verify gate.\n- `tools/automation-registry.yml` registers both `npm run test` and `npm run test:scripts`, with `scripts/test-scripts.ts` as the current path.\n- Documentation references the current runner in `docs/verify-gate.md`, `docs/pr-ci-gate.md`, `scripts/README.md`, `docs/scripts/README.md`, and generated `docs/scripts/test-scripts/README.md`.\n- `scripts/check-workflow-docs.ts` expects the workflow automation contract to mention `test:scripts`.\n- Baseline verification for this issue review: `npm run test:scripts` passed with 291 passing tests, 0 failures.\n\nCurrent limitations worth addressing:\n\n- The custom runner is mostly a thin framework wrapper now that Vitest can provide discovery, filtering, reporting, watch mode, and familiar assertions.\n- Single-file or name-filtered local test runs are awkward because `scripts/test-scripts.ts` discovers and runs the full suite itself.\n- The test output and framework ergonomics are tied to Node's built-in runner even though the repo is already TypeScript-heavy and automation-focused.\n- There is no explicit test framework config file where future automation behavior, coverage, reporters, or include patterns can be centralized.\n\n## Recommended Implementation Plan\n\n1. Create a normal topic branch/worktree for this change.\n   - Follow `AGENTS.md` and `.codex/instructions.md`.\n   - Use a branch such as `issue-295-adopt-vitest`.\n   - Keep this as one concern: test-framework migration plus related docs/automation updates.\n\n2. Add Vitest as a dev dependency.\n   - Update `package.json` and `package-lock.json` with `vitest`.\n   - Keep existing Node engine compatibility in mind: the repo declares `node >=20`, while CI currently uses Node 24.\n   - Do not remove `tsx` unless the final implementation proves it is unused outside the former test runner. It is currently used by many repository scripts.\n\n3. Add a Vitest config.\n   - Add `vitest.config.ts` at the repo root unless there is a strong reason to keep config inline.\n   - Start with the existing scope: include `tests/scripts/**/*.test.ts`.\n   - Use the Node environment.\n   - Prefer explicit imports in tests instead of enabling globals, unless the project intentionally wants global `test`/`expect`.\n   - Keep the config minimal until coverage or browser-like environments are actually needed.\n\n4. Decide how to preserve the public npm script contract.\n   - Keep `npm run test` as the standard alias.\n   - Keep `npm run test:scripts` because it is referenced by `scripts/lib/tasks.ts`, `tools/automation-registry.yml`, docs, and workflow-contract checks.\n   - Preferred path: update `scripts/test-scripts.ts` into a thin compatibility wrapper around Vitest that forwards CLI arguments, so existing registry paths and generated script docs remain meaningful.\n   - Simpler alternative: change `test:scripts` directly to `vitest run tests/scripts`, then update the automation registry path and generated docs accordingly. This has a larger documentation ripple.\n\n5. Migrate the tests incrementally but consistently.\n   - Replace `import test from \"node:test\"` with Vitest imports, for example `import { test, expect } from \"vitest\"`.\n   - Either migrate assertions from `node:assert/strict` to `expect`, or keep `assert` temporarily if that produces a safer mechanical migration.\n   - If keeping `assert`, still import `test` from Vitest so the suite is actually running under Vitest.\n   - Watch for tests that monkey-patch globals such as `console.log`, `console.error`, or `process.exit`; verify cleanup still runs correctly under Vitest concurrency rules.\n   - If any test becomes order-sensitive, fix the isolation issue rather than disabling parallelism globally without a reason.\n\n6. Update type configuration only as needed.\n   - If tests use explicit `import { test, expect } from \"vitest\"`, `tsconfig.scripts.json` may not need `vitest/globals`.\n   - If globals are enabled, add the appropriate Vitest types to the TypeScript config used for tests.\n   - Run `npm run typecheck:scripts` after the migration to catch import/type drift.\n\n7. Preserve verify-gate behavior.\n   - Confirm `scripts/lib/tasks.ts` still runs the same logical stage: `test:scripts` as \"Script unit tests\".\n   - Confirm `npm run check:fast` still includes `test:scripts`.\n   - Confirm `.github/workflows/verify.yml` does not need a separate Vitest command because it already runs `npm run verify`.\n   - Do not weaken or remove any existing check to make the migration pass.\n\n8. Update automation metadata.\n   - Update `tools/automation-registry.yml` if command text, paths, purpose, JSON behavior, or rerun commands change.\n   - Run `npm run check:automation-registry` after edits.\n   - If new automation surfaces are added, run `npm run automation:registry:discover` and decide whether any discovered entries belong in the registry.\n\n9. Update documentation.\n   - Update `docs/verify-gate.md` to say the template repo uses Vitest for script unit tests.\n   - Update `docs/pr-ci-gate.md` if the listed gate or local iteration guidance changes.\n   - Update `scripts/README.md` / generated script docs if `scripts/test-scripts.ts` changes materially.\n   - Search for stale direct runner guidance with `rg \"node --test|test:scripts|scripts/test-scripts|Vitest|vitest\"` and update only current, user-facing guidance. Historical plans under `docs/superpowers/` can usually remain historical unless they are treated as active instructions.\n\n10. Verify locally.\n   - Run `npm run test:scripts`.\n   - Run `npm run test -- --run` or the chosen documented single-command equivalent if the wrapper forwards args.\n   - Run `npm run typecheck:scripts`.\n   - Run `npm run check:fast`.\n   - Run `npm run verify` before pushing.\n   - If the migration changes generated script docs, run the relevant fix command first, then rerun verify.\n\n11. Open the PR with explicit migration notes.\n   - Link this issue.\n   - Include the old baseline: Node test runner, 28 test files, 291 passing tests.\n   - Include the new command behavior, especially how to run the full suite, one file, and a name-filtered test.\n   - Report verification exactly.\n\n## Acceptance Criteria\n\n- Vitest is installed and committed through `package.json` and `package-lock.json`.\n- The repository has a clear Vitest configuration or an intentionally documented config-free setup.\n- `npm run test` and `npm run test:scripts` still work.\n- `npm run test:scripts` runs the existing `tests/scripts/**/*.test.ts` suite under Vitest.\n- The migrated suite preserves the current coverage surface: the existing 28 test files still execute, and the suite remains green.\n- A contributor can run either the whole test suite or a targeted test file/name without bypassing project conventions.\n- `npm run verify` still includes the test stage through `scripts/lib/tasks.ts`.\n- `.github/workflows/verify.yml` continues to exercise the Vitest-backed tests through `npm run verify`.\n- `tools/automation-registry.yml` remains accurate for `npm run test` and `npm run test:scripts`.\n- Docs that describe local verification and test execution are updated.\n- No existing quality gate is weakened, skipped, or removed.\n\n## Suggested Files To Inspect First\n\n- `package.json`\n- `package-lock.json`\n- `scripts/test-scripts.ts`\n- `scripts/lib/tasks.ts`\n- `scripts/lib/runner.ts`\n- `tests/scripts/*.test.ts`\n- `tsconfig.scripts.json`\n- `.github/workflows/verify.yml`\n- `tools/automation-registry.yml`\n- `docs/verify-gate.md`\n- `docs/pr-ci-gate.md`\n- `scripts/README.md`\n- `docs/scripts/test-scripts/README.md`\n- `scripts/check-workflow-docs.ts`\n\n## Risks / Watchpoints\n\n- Vitest may expose test isolation assumptions hidden by the current Node runner invocation.\n- Tests that patch `process.exit`, `console`, or environment variables need careful cleanup to remain reliable under Vitest.\n- Changing `test:scripts` without updating `tools/automation-registry.yml` will fail automation-registry checks.\n- Enabling Vitest globals without TypeScript config updates can create typecheck failures.\n- Replacing the wrapper entirely may require generated docs updates and workflow-doc contract updates.\n- Adding coverage should be treated as a follow-up unless it is kept minimal; this issue is primarily framework adoption and automation ergonomics.\n\n## Out Of Scope\n\n- Replacing non-JS validation tools that remain useful for docs, shell scripts, repository policy checks, security scans, or release readiness.\n- Weakening `npm run verify` to speed up migration.\n- Large-scale test rewrites that change what behavior is covered beyond the framework migration.\n- Introducing browser/DOM testing unless a concrete test requires it.",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/295/reactions",
          "total_count": 0,
          "+1": 0,
          "-1": 0,
          "laugh": 0,
          "hooray": 0,
          "confused": 0,
          "heart": 0,
          "rocket": 0,
          "eyes": 0
        },
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/295/timeline",
        "performed_via_github_app": {
          "id": 1144995,
          "client_id": "Iv23liVemv8A9if9v0F2",
          "slug": "chatgpt-codex-connector",
          "node_id": "A_kwHOAOQ6Gs4AEXij",
          "owner": {
            "login": "openai",
            "id": 14957082,
            "node_id": "MDEyOk9yZ2FuaXphdGlvbjE0OTU3MDgy",
            "avatar_url": "https://avatars.githubusercontent.com/u/14957082?v=4",
            "gravatar_id": "",
            "url": "https://api.github.com/users/openai",
            "html_url": "https://github.com/openai",
            "followers_url": "https://api.github.com/users/openai/followers",
            "following_url": "https://api.github.com/users/openai/following{/other_user}",
            "gists_url": "https://api.github.com/users/openai/gists{/gist_id}",
            "starred_url": "https://api.github.com/users/openai/starred{/owner}{/repo}",
            "subscriptions_url": "https://api.github.com/users/openai/subscriptions",
            "organizations_url": "https://api.github.com/users/openai/orgs",
            "repos_url": "https://api.github.com/users/openai/repos",
            "events_url": "https://api.github.com/users/openai/events{/privacy}",
            "received_events_url": "https://api.github.com/users/openai/received_events",
            "type": "Organization",
            "user_view_type": "public",
            "site_admin": false
          },
          "name": "ChatGPT Codex Connector",
          "description": "Bring ChatGPT and Codex to your GitHub repositories.",
          "external_url": "https://www.chatgpt.com",
          "html_url": "https://github.com/apps/chatgpt-codex-connector",
          "created_at": "2025-02-14T01:37:05Z",
          "updated_at": "2026-04-20T16:37:15Z",
          "permissions": {
            "actions": "write",
            "checks": "read",
            "contents": "write",
            "emails": "read",
            "issues": "write",
            "metadata": "read",
            "pull_requests": "write",
            "statuses": "read",
            "workflows": "write"
          },
          "events": [
            "check_run",
            "check_suite",
            "commit_comment",
            "issues",
            "issue_comment",
            "pull_request",
            "pull_request_review",
            "pull_request_review_comment",
            "pull_request_review_thread",
            "repository",
            "status",
            "sub_issues"
          ]
        },
        "state_reason": "completed",
        "pinned_comment": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25114283869,
      "node_id": "LE_lADOSNUxQM8AAAABBKnH_c8AAAAF2O2PXQ",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25114283869",
      "actor": {
        "login": "Luis85",
        "id": 3923861,
        "node_id": "MDQ6VXNlcjM5MjM4NjE=",
        "avatar_url": "https://avatars.githubusercontent.com/u/3923861?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/Luis85",
        "html_url": "https://github.com/Luis85",
        "followers_url": "https://api.github.com/users/Luis85/followers",
        "following_url": "https://api.github.com/users/Luis85/following{/other_user}",
        "gists_url": "https://api.github.com/users/Luis85/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/Luis85/starred{/owner}{/repo}",
        "subscriptions_url": "https://api.github.com/users/Luis85/subscriptions",
        "organizations_url": "https://api.github.com/users/Luis85/orgs",
        "repos_url": "https://api.github.com/users/Luis85/repos",
        "events_url": "https://api.github.com/users/Luis85/events{/privacy}",
        "received_events_url": "https://api.github.com/users/Luis85/received_events",
        "type": "User",
        "user_view_type": "public",
        "site_admin": false
      },
      "event": "labeled",
      "commit_id": null,
      "commit_url": null,
      "created_at": "2026-05-03T23:56:49Z",
      "label": {
        "name": "enhancement",
        "color": "a2eeef"
      },
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/295",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/295/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/295/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/295/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/issues/295",
        "id": 4373202941,
        "node_id": "I_kwDOSNUxQM8AAAABBKnH_Q",
        "number": 295,
        "title": "Adopt Vitest to strengthen quality and automation capabilities",
        "user": {
          "login": "Luis85",
          "id": 3923861,
          "node_id": "MDQ6VXNlcjM5MjM4NjE=",
          "avatar_url": "https://avatars.githubusercontent.com/u/3923861?v=4",
          "gravatar_id": "",
          "url": "https://api.github.com/users/Luis85",
          "html_url": "https://github.com/Luis85",
          "followers_url": "https://api.github.com/users/Luis85/followers",
          "following_url": "https://api.github.com/users/Luis85/following{/other_user}",
          "gists_url": "https://api.github.com/users/Luis85/gists{/gist_id}",
          "starred_url": "https://api.github.com/users/Luis85/starred{/owner}{/repo}",
          "subscriptions_url": "https://api.github.com/users/Luis85/subscriptions",
          "organizations_url": "https://api.github.com/users/Luis85/orgs",
          "repos_url": "https://api.github.com/users/Luis85/repos",
          "events_url": "https://api.github.com/users/Luis85/events{/privacy}",
          "received_events_url": "https://api.github.com/users/Luis85/received_events",
          "type": "User",
          "user_view_type": "public",
          "site_admin": false
        },
        "labels": [
          {
            "id": 10796282344,
            "node_id": "LA_kwDOSNUxQM8AAAACg4Ix6A",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/enhancement",
            "name": "enhancement",
            "color": "a2eeef",
            "default": true,
            "description": "New feature or request"
          },
          {
            "id": 10815538356,
            "node_id": "LA_kwDOSNUxQM8AAAAChKgEtA",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/area:scripts",
            "name": "area:scripts",
            "color": "5319e7",
            "default": false,
            "description": "Script tooling and verification"
          },
          {
            "id": 10845759289,
            "node_id": "LA_kwDOSNUxQM8AAAAChnUnOQ",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/P2",
            "name": "P2",
            "color": "d93f0b",
            "default": false,
            "description": "High / next-up, important but not blocking"
          },
          {
            "id": 10872208125,
            "node_id": "LA_kwDOSNUxQM8AAAACiAi6_Q",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap:quality-debt-cleanup",
            "name": "roadmap:quality-debt-cleanup",
            "color": "22d3ee",
            "default": false,
            "description": "Burn down quality debt — verify gate green, Vitest, project-review carry-forwards"
          }
        ],
        "state": "closed",
        "locked": false,
        "assignees": [],
        "milestone": null,
        "comments": 0,
        "created_at": "2026-05-03T22:51:23Z",
        "updated_at": "2026-05-06T15:54:55Z",
        "closed_at": "2026-05-06T15:54:55Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "sub_issues_summary": {
          "total": 0,
          "completed": 0,
          "percent_completed": 0
        },
        "issue_dependencies_summary": {
          "blocked_by": 0,
          "total_blocked_by": 0,
          "blocking": 0,
          "total_blocking": 0
        },
        "body": "## Goal\nAdopt Vitest as the project test framework so the template has a fast, modern, automation-friendly foundation for JavaScript/TypeScript quality checks.\n\n## Current Testing Review\nThe repository already has a meaningful TypeScript test implementation. This issue should migrate and improve it rather than introduce a parallel framework.\n\nCurrent state observed on 2026-05-04:\n\n- `package.json` exposes `npm run test`, `npm run test:scripts`, `npm run typecheck:scripts`, and `npm run verify`.\n- `npm run test` delegates to `npm run test:scripts --`.\n- `npm run test:scripts` runs `tsx scripts/test-scripts.ts`.\n- `scripts/test-scripts.ts` discovers every `tests/scripts/*.test.ts` file via `walkFiles(\"tests/scripts\", ...)` and invokes Node's built-in test runner with `node --test --import tsx ...testFiles`.\n- The current test suite contains 28 `tests/scripts/*.test.ts` files.\n- The tests consistently use `import test from \"node:test\"` and `import assert from \"node:assert/strict\"`.\n- `tsconfig.scripts.json` includes both `scripts/**/*.ts` and `tests/scripts/**/*.test.ts`, with NodeNext module settings and `types: [\"node\"]`.\n- `scripts/lib/tasks.ts` includes `test:scripts` in the full `checkTasks` list and in the fast local gate.\n- `.github/workflows/verify.yml` installs dependencies with `npm ci` and runs `npm run verify`, so CI already executes the test suite through the verify gate.\n- `tools/automation-registry.yml` registers both `npm run test` and `npm run test:scripts`, with `scripts/test-scripts.ts` as the current path.\n- Documentation references the current runner in `docs/verify-gate.md`, `docs/pr-ci-gate.md`, `scripts/README.md`, `docs/scripts/README.md`, and generated `docs/scripts/test-scripts/README.md`.\n- `scripts/check-workflow-docs.ts` expects the workflow automation contract to mention `test:scripts`.\n- Baseline verification for this issue review: `npm run test:scripts` passed with 291 passing tests, 0 failures.\n\nCurrent limitations worth addressing:\n\n- The custom runner is mostly a thin framework wrapper now that Vitest can provide discovery, filtering, reporting, watch mode, and familiar assertions.\n- Single-file or name-filtered local test runs are awkward because `scripts/test-scripts.ts` discovers and runs the full suite itself.\n- The test output and framework ergonomics are tied to Node's built-in runner even though the repo is already TypeScript-heavy and automation-focused.\n- There is no explicit test framework config file where future automation behavior, coverage, reporters, or include patterns can be centralized.\n\n## Recommended Implementation Plan\n\n1. Create a normal topic branch/worktree for this change.\n   - Follow `AGENTS.md` and `.codex/instructions.md`.\n   - Use a branch such as `issue-295-adopt-vitest`.\n   - Keep this as one concern: test-framework migration plus related docs/automation updates.\n\n2. Add Vitest as a dev dependency.\n   - Update `package.json` and `package-lock.json` with `vitest`.\n   - Keep existing Node engine compatibility in mind: the repo declares `node >=20`, while CI currently uses Node 24.\n   - Do not remove `tsx` unless the final implementation proves it is unused outside the former test runner. It is currently used by many repository scripts.\n\n3. Add a Vitest config.\n   - Add `vitest.config.ts` at the repo root unless there is a strong reason to keep config inline.\n   - Start with the existing scope: include `tests/scripts/**/*.test.ts`.\n   - Use the Node environment.\n   - Prefer explicit imports in tests instead of enabling globals, unless the project intentionally wants global `test`/`expect`.\n   - Keep the config minimal until coverage or browser-like environments are actually needed.\n\n4. Decide how to preserve the public npm script contract.\n   - Keep `npm run test` as the standard alias.\n   - Keep `npm run test:scripts` because it is referenced by `scripts/lib/tasks.ts`, `tools/automation-registry.yml`, docs, and workflow-contract checks.\n   - Preferred path: update `scripts/test-scripts.ts` into a thin compatibility wrapper around Vitest that forwards CLI arguments, so existing registry paths and generated script docs remain meaningful.\n   - Simpler alternative: change `test:scripts` directly to `vitest run tests/scripts`, then update the automation registry path and generated docs accordingly. This has a larger documentation ripple.\n\n5. Migrate the tests incrementally but consistently.\n   - Replace `import test from \"node:test\"` with Vitest imports, for example `import { test, expect } from \"vitest\"`.\n   - Either migrate assertions from `node:assert/strict` to `expect`, or keep `assert` temporarily if that produces a safer mechanical migration.\n   - If keeping `assert`, still import `test` from Vitest so the suite is actually running under Vitest.\n   - Watch for tests that monkey-patch globals such as `console.log`, `console.error`, or `process.exit`; verify cleanup still runs correctly under Vitest concurrency rules.\n   - If any test becomes order-sensitive, fix the isolation issue rather than disabling parallelism globally without a reason.\n\n6. Update type configuration only as needed.\n   - If tests use explicit `import { test, expect } from \"vitest\"`, `tsconfig.scripts.json` may not need `vitest/globals`.\n   - If globals are enabled, add the appropriate Vitest types to the TypeScript config used for tests.\n   - Run `npm run typecheck:scripts` after the migration to catch import/type drift.\n\n7. Preserve verify-gate behavior.\n   - Confirm `scripts/lib/tasks.ts` still runs the same logical stage: `test:scripts` as \"Script unit tests\".\n   - Confirm `npm run check:fast` still includes `test:scripts`.\n   - Confirm `.github/workflows/verify.yml` does not need a separate Vitest command because it already runs `npm run verify`.\n   - Do not weaken or remove any existing check to make the migration pass.\n\n8. Update automation metadata.\n   - Update `tools/automation-registry.yml` if command text, paths, purpose, JSON behavior, or rerun commands change.\n   - Run `npm run check:automation-registry` after edits.\n   - If new automation surfaces are added, run `npm run automation:registry:discover` and decide whether any discovered entries belong in the registry.\n\n9. Update documentation.\n   - Update `docs/verify-gate.md` to say the template repo uses Vitest for script unit tests.\n   - Update `docs/pr-ci-gate.md` if the listed gate or local iteration guidance changes.\n   - Update `scripts/README.md` / generated script docs if `scripts/test-scripts.ts` changes materially.\n   - Search for stale direct runner guidance with `rg \"node --test|test:scripts|scripts/test-scripts|Vitest|vitest\"` and update only current, user-facing guidance. Historical plans under `docs/superpowers/` can usually remain historical unless they are treated as active instructions.\n\n10. Verify locally.\n   - Run `npm run test:scripts`.\n   - Run `npm run test -- --run` or the chosen documented single-command equivalent if the wrapper forwards args.\n   - Run `npm run typecheck:scripts`.\n   - Run `npm run check:fast`.\n   - Run `npm run verify` before pushing.\n   - If the migration changes generated script docs, run the relevant fix command first, then rerun verify.\n\n11. Open the PR with explicit migration notes.\n   - Link this issue.\n   - Include the old baseline: Node test runner, 28 test files, 291 passing tests.\n   - Include the new command behavior, especially how to run the full suite, one file, and a name-filtered test.\n   - Report verification exactly.\n\n## Acceptance Criteria\n\n- Vitest is installed and committed through `package.json` and `package-lock.json`.\n- The repository has a clear Vitest configuration or an intentionally documented config-free setup.\n- `npm run test` and `npm run test:scripts` still work.\n- `npm run test:scripts` runs the existing `tests/scripts/**/*.test.ts` suite under Vitest.\n- The migrated suite preserves the current coverage surface: the existing 28 test files still execute, and the suite remains green.\n- A contributor can run either the whole test suite or a targeted test file/name without bypassing project conventions.\n- `npm run verify` still includes the test stage through `scripts/lib/tasks.ts`.\n- `.github/workflows/verify.yml` continues to exercise the Vitest-backed tests through `npm run verify`.\n- `tools/automation-registry.yml` remains accurate for `npm run test` and `npm run test:scripts`.\n- Docs that describe local verification and test execution are updated.\n- No existing quality gate is weakened, skipped, or removed.\n\n## Suggested Files To Inspect First\n\n- `package.json`\n- `package-lock.json`\n- `scripts/test-scripts.ts`\n- `scripts/lib/tasks.ts`\n- `scripts/lib/runner.ts`\n- `tests/scripts/*.test.ts`\n- `tsconfig.scripts.json`\n- `.github/workflows/verify.yml`\n- `tools/automation-registry.yml`\n- `docs/verify-gate.md`\n- `docs/pr-ci-gate.md`\n- `scripts/README.md`\n- `docs/scripts/test-scripts/README.md`\n- `scripts/check-workflow-docs.ts`\n\n## Risks / Watchpoints\n\n- Vitest may expose test isolation assumptions hidden by the current Node runner invocation.\n- Tests that patch `process.exit`, `console`, or environment variables need careful cleanup to remain reliable under Vitest.\n- Changing `test:scripts` without updating `tools/automation-registry.yml` will fail automation-registry checks.\n- Enabling Vitest globals without TypeScript config updates can create typecheck failures.\n- Replacing the wrapper entirely may require generated docs updates and workflow-doc contract updates.\n- Adding coverage should be treated as a follow-up unless it is kept minimal; this issue is primarily framework adoption and automation ergonomics.\n\n## Out Of Scope\n\n- Replacing non-JS validation tools that remain useful for docs, shell scripts, repository policy checks, security scans, or release readiness.\n- Weakening `npm run verify` to speed up migration.\n- Large-scale test rewrites that change what behavior is covered beyond the framework migration.\n- Introducing browser/DOM testing unless a concrete test requires it.",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/295/reactions",
          "total_count": 0,
          "+1": 0,
          "-1": 0,
          "laugh": 0,
          "hooray": 0,
          "confused": 0,
          "heart": 0,
          "rocket": 0,
          "eyes": 0
        },
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/295/timeline",
        "performed_via_github_app": {
          "id": 1144995,
          "client_id": "Iv23liVemv8A9if9v0F2",
          "slug": "chatgpt-codex-connector",
          "node_id": "A_kwHOAOQ6Gs4AEXij",
          "owner": {
            "login": "openai",
            "id": 14957082,
            "node_id": "MDEyOk9yZ2FuaXphdGlvbjE0OTU3MDgy",
            "avatar_url": "https://avatars.githubusercontent.com/u/14957082?v=4",
            "gravatar_id": "",
            "url": "https://api.github.com/users/openai",
            "html_url": "https://github.com/openai",
            "followers_url": "https://api.github.com/users/openai/followers",
            "following_url": "https://api.github.com/users/openai/following{/other_user}",
            "gists_url": "https://api.github.com/users/openai/gists{/gist_id}",
            "starred_url": "https://api.github.com/users/openai/starred{/owner}{/repo}",
            "subscriptions_url": "https://api.github.com/users/openai/subscriptions",
            "organizations_url": "https://api.github.com/users/openai/orgs",
            "repos_url": "https://api.github.com/users/openai/repos",
            "events_url": "https://api.github.com/users/openai/events{/privacy}",
            "received_events_url": "https://api.github.com/users/openai/received_events",
            "type": "Organization",
            "user_view_type": "public",
            "site_admin": false
          },
          "name": "ChatGPT Codex Connector",
          "description": "Bring ChatGPT and Codex to your GitHub repositories.",
          "external_url": "https://www.chatgpt.com",
          "html_url": "https://github.com/apps/chatgpt-codex-connector",
          "created_at": "2025-02-14T01:37:05Z",
          "updated_at": "2026-04-20T16:37:15Z",
          "permissions": {
            "actions": "write",
            "checks": "read",
            "contents": "write",
            "emails": "read",
            "issues": "write",
            "metadata": "read",
            "pull_requests": "write",
            "statuses": "read",
            "workflows": "write"
          },
          "events": [
            "check_run",
            "check_suite",
            "commit_comment",
            "issues",
            "issue_comment",
            "pull_request",
            "pull_request_review",
            "pull_request_review_comment",
            "pull_request_review_thread",
            "repository",
            "status",
            "sub_issues"
          ]
        },
        "state_reason": "completed",
        "pinned_comment": null
      },
      "performed_via_github_app": null
    }
  ]
}
```

</details>
