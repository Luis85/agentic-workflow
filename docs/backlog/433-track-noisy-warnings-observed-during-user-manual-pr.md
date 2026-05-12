---
number: 433
kind: issue
type: bug
type_locked: false
title: Track noisy warnings observed during user manual PR verification
aliases:
  - Track noisy warnings observed during user manual PR verification
state: closed
state_reason: COMPLETED
url: https://github.com/Luis85/agentic-workflow/issues/433
author: Luis85
labels:
  - bug
  - quality
milestone: null
assignees: []
created_at: 2026-05-09T18:59:52Z
updated_at: 2026-05-09T21:00:03Z
closed_at: 2026-05-09T21:00:03Z
comments_count: 0
events_count: 0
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
  - bug
  - quality
  - kind/issue
  - type/bug
  - status/cancelled
---

Source: https://github.com/Luis85/agentic-workflow/issues/433

## Context

While working on PR [[431-docs-add-plugin-user-manual]] (`docs: add plugin user manual`), local verification passed, but two categories of warnings/noise were observed that should be tracked separately from the user manual work.

## Observed warnings / issues

### 1. Astro product page soft-skip warnings for existing metadata

`npm run sites:build` exits 0, but emits repeated warnings while syncing content:

- `workflowStates: skipping ... status: Invalid enum value ... received 'done'`
- `workflowStates: skipping ... status: Invalid enum value ... received 'paused'`
- `features: skipping workflow-state ... status: Invalid enum value ... received 'done'`
- `adrs: skipping ... status: Invalid enum value ... received 'Accepted'`
- `adrs: skipping ... status: Invalid enum value ... received 'Superseded'`

Examples seen from the PR worktree included older files such as:

- `specs/adopt-vitest/workflow-state.md`
- `specs/astro-product-page/workflow-state.md`
- `specs/graphify-integration/workflow-state.md`
- `specs/zod-script-validation/workflow-state.md`
- `docs/adr/0020-v05-release-branch-strategy.md`
- `docs/adr/0027-adopt-shape-b-branching-model.md`

The build is intentionally tolerant, but the warnings make it harder to spot new content-loader problems.

### 2. Transient local script-test timeouts

The first `npm run verify` attempt during PR [[431-docs-add-plugin-user-manual]] failed at `test:scripts` with timeouts, then the failed test files passed on rerun and a full second `npm run verify` passed.

Initial timeout failures:

- `tests/scripts/cli.test.ts` — `cli script subcommands run from package root while targeting the requested project root`
- `tests/scripts/project-init.test.ts` — `cli doctor resolves ancestor .git when run from a subfolder (Codex P2 regression)`
- `tests/scripts/project-init.test.ts` — `cli init warns about missing git repo when no .git exists`

Follow-up:

- `npm run test:scripts -- tests/scripts/cli.test.ts` passed.
- `npm run test:scripts -- tests/scripts/project-init.test.ts` failed once on the ancestor `.git` timeout, then passed on the next run.
- Full `npm run verify` passed afterward.

## Suggested follow-up

- Normalize historical workflow-state and ADR status values, or extend loaders/checks so accepted historical values are handled intentionally.
- Investigate whether the CLI/project-init timeout tests need longer per-test timeouts, reduced process startup work, or fixture cleanup improvements on Windows.
- Consider a targeted regression check that fails only when new loader warnings are introduced, instead of allowing the warning set to grow silently.

## Verification from PR [[431-docs-add-plugin-user-manual]]

Final passing checks from the task:

- `npm run check:frontmatter`
- `npm run check:obsidian`
- `npm run check:links`
- `npm run sites:build`
- `npm run test:scripts -- tests/scripts/sites-user-manuals-section.test.ts`
- `npm run check:content`
- `npm run verify`
- `npm run verify:changed`
