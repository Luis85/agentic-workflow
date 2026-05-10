---
number: 292
kind: issue
type: issue
type_locked: false
title: Block feature work until quality tooling is debt-free
aliases:
  - Block feature work until quality tooling is debt-free
state: closed
state_reason: COMPLETED
url: https://github.com/Luis85/agentic-workflow/issues/292
author: Luis85
labels:
  - area:ci
  - area:scripts
  - P1
  - roadmap:quality-debt-cleanup
milestone: null
assignees: []
created_at: 2026-05-03T22:28:53Z
updated_at: 2026-05-08T17:17:01Z
closed_at: 2026-05-08T17:17:01Z
comments_count: 2
events_count: 4
locked: false
feature_slug: null
stage: null
roadmap_status: planned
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
  - area:ci
  - area:scripts
  - P1
  - roadmap:quality-debt-cleanup
  - kind/issue
  - type/issue
  - status/planned
---

Source: https://github.com/Luis85/agentic-workflow/issues/292

## Blocker

This issue blocks new feature work until the project has a clean local and CI quality baseline. The goal is to sweep all current issues, warnings, and errors from type checking, TypeDoc, linting, formatting, tests, and related verification tooling so future work starts from a debt-free environment.

## Current Status

Completed on 2026-05-08. Observed baseline failures were decomposed and fixed through merged PRs:

- [[359-fix-stabilize-npm-script-invocation]] — fixed the Windows `typecheck:sites-tests` bootstrap failure and started the [[292-block-feature-work-until-quality-tooling-is-debt-free]] cleanup.
- [[380-test-remove-script-doc-warning-noise]] — removed script-doc warning noise from verification output.
- [[381-fix-scripts-align-script-docs-generator]] — aligned `docs:scripts` / `fix:script-docs` generation and removed script-doc generated-output drift.

Final verification was run from a fresh detached worktree at `.worktrees/issue-292-final-verify`, created from `origin/develop@15769dd422db84f8f15e2b7970ff25f34c66ebad` (`15769dd Merge pull request #384 from Luis85:docs/github-records-in-docs`). The main checkout had unrelated local changes and was not used for the baseline.

Final local evidence:

- `npm ci`: passed, 0 vulnerabilities.
- `npm run verify`: passed in 100.1s. This included `typecheck:scripts`, `typecheck:sites-tests` with fresh `sites/` dependency auto-install, `test:scripts` with 50 files / 396 tests passing, and all configured repository checks.
- `npm run typecheck:scripts`: passed.
- `npm run docs:scripts`: passed; TypeDoc emitted informational lines only and regenerated 302 files without tracked drift.
- `npm run test:scripts`: passed, 50 files / 396 tests.
- `git status --short` after final verification: clean.

CI evidence after integration:

- Latest merged integration PR [[384-docs-github-archive-move-records-under-docs]] is merged and its check rollup is green: `Verify`, `actionlint`, `dependency review`, `scan for committed secrets`, `markdownlint (non-blocking, changed files)`, `Conventional Commits PR title`, `spell check`, `zizmor static analysis`, `zizmor`, and `GitGuardian Security Checks` all passed.

No deliberately deferred quality item remains from this blocker.

## Baseline To Achieve

Success is testable only when the following baseline is true from a fresh topic worktree created from the integration branch and installed with `npm ci`:

1. `npm run verify` exits `0`.
2. `npm run typecheck:scripts` exits `0` with no TypeScript errors.
3. `npm run docs:scripts` exits `0` with no TypeDoc errors or warnings.
4. `npm run test:scripts` exits `0`.
5. All checks included by `npm run verify` exit `0`:
   - `check:automation-registry`
   - `check:agents`
   - `check:links`
   - `check:adr-index`
   - `check:commands`
   - `check:script-docs`
   - `check:workflow-docs`
   - `check:product-page`
   - `check:public-surfaces`
   - `check:sites-tokens-mirror`
   - `check:frontmatter`
   - `check:obsidian`
   - `check:obsidian-assets`
   - `check:specs`
   - `check:roadmaps`
   - `check:traceability`
   - `check:token-budget`
6. Running the full gate does not leave generated-output drift. `git status --short` after verification must show no changed tracked files caused by verification.
7. The cleanup PR's GitHub Actions checks pass.
8. Any newly discovered quality command that is expected to be part of the project gate is either added to the baseline or recorded as a separate follow-up issue before this blocker closes.

## Tracked Child Issues

- [x] [[356-fix-windows-sites-test-typecheck-bootstrap-in-verify]] — Fix Windows sites-test typecheck bootstrap in verify. Fixed by [[359-fix-stabilize-npm-script-invocation]].
- [x] [[357-regenerate-script-api-docs-for-the-current-typedoc-output]] — Regenerate script API docs for the current TypeDoc output. Fixed by [[381-fix-scripts-align-script-docs-generator]].
- [x] [[358-remove-actionable-warnings-from-script-doc-verification]] — Remove actionable warnings from script-doc verification. Fixed by [[380-test-remove-script-doc-warning-noise]].

## Clean Means

For this blocker, a check is clean only if:

- the command exits successfully
- there are no tool-reported errors
- there are no tool-reported warnings that represent actionable project debt
- there are no hidden generated-file changes after running the command
- any intentional exception is documented in a separate issue with owner, rationale, reproduction command, and acceptance criteria

## Scope

Sweep and fix all currently reported issues from the project's verification commands, including but not limited to:

- TypeScript or static type errors
- TypeDoc warnings/errors and broken API documentation references
- ESLint or other linter findings if a lint command or linter configuration is present or added
- formatter drift if a formatter check is present or added
- test failures
- build warnings/errors if a build command is present or added
- markdown, link, spell, or docs checks included in `npm run verify` or repository-specific gates
- stale suppressions, TODO debt, or configuration drift discovered while restoring a clean baseline

## Acceptance Criteria

- [x] Create the cleanup branch/worktree from the integration branch and install with `npm ci`.
- [x] Run `npm run verify`, `npm run typecheck:scripts`, `npm run docs:scripts`, and `npm run test:scripts`; capture the initial failures and warnings in the PR body or linked notes.
- [x] Fix all reported type checking, TypeDoc, lint, format, test, build, and docs-check failures in scope.
- [x] Re-run `npm run verify` and confirm it passes with exit code `0` from the final integration baseline.
- [x] Re-run `npm run docs:scripts` and confirm TypeDoc passes with no errors or actionable warnings from the final integration baseline.
- [x] Confirm `git status --short` has no tracked generated-output drift after final verification.
- [x] Confirm CI passes after the cleanup work is integrated.
- [x] Update any relevant docs, workflow state, or quality notes if the verification process itself changes.
- [x] Document any deliberately deferred item as a separate issue before closing this blocker.

## Policy

No new feature implementation should proceed while this issue remains open, except work required to resolve this blocker or urgent production/security fixes explicitly approved by the human maintainer.
