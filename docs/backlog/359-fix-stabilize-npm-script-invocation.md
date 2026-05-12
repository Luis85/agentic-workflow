---
number: 359
kind: pull-request
type: pull-request
type_locked: false
title: "fix: stabilize npm script invocation"
aliases:
  - "fix: stabilize npm script invocation"
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/359
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-05-08T09:35:03Z
updated_at: 2026-05-08T09:47:35Z
closed_at: 2026-05-08T09:47:33Z
comments_count: 0
events_count: 3
locked: false
feature_slug: null
stage: null
roadmap_status: cancelled
draft: false
merged: true
merged_at: 2026-05-08T09:47:33Z
merge_commit_sha: 03c39b0f466757b7220836b2d2c417ef9af92406
base_ref: develop
head_ref: chore/issue-292-quality-baseline
review_count: 0
review_comments_count: 0
commit_count: 2
changed_files: 9
additions: 125
deletions: 21
tags:
  - kind/pull-request
  - type/pull-request
  - status/cancelled
---

Source: https://github.com/Luis85/agentic-workflow/pull/359

## Summary

- Adds a shared npm invocation helper that uses the active npm CLI path when scripts run under `npm run`, avoiding the Windows `spawnSync npm.cmd EINVAL` failure seen in [[356-fix-windows-sites-test-typecheck-bootstrap-in-verify]].
- Updates `typecheck:sites-tests`, the shared task runner, and script-doc helpers to use the same npm spawning behavior.
- Adds a focused regression test and generated API docs for the new helper.

## Verification

- `npm ci`
- `npm run typecheck:sites-tests` from a state where `sites/node_modules/` was absent: passed and auto-installed `sites/` deps.
- `npm run typecheck:scripts`: passed.
- `npm run test:scripts -- npm-invocation runner`: passed, 2 files / 6 tests.
- `npm run check:script-docs`: passed.
- `npm run verify`: passed, 50 files / 393 tests.
- `git status --short` after verification: clean.

## Links

- Starts [[292-block-feature-work-until-quality-tooling-is-debt-free]]
- Fixes [[356-fix-windows-sites-test-typecheck-bootstrap-in-verify]]
- Follow-ups from decomposition: [[357-regenerate-script-api-docs-for-the-current-typedoc-output]], [[358-remove-actionable-warnings-from-script-doc-verification]]

## Known Limitations

- `npm run verify` still emits asynchronous warnings after success from the script-doc/product-page path; tracked separately in [[358-remove-actionable-warnings-from-script-doc-verification]].
- Standalone `npm run docs:scripts` behavior remains tracked in [[357-regenerate-script-api-docs-for-the-current-typedoc-output]]; this PR only includes generated docs needed for the new helper surface.
