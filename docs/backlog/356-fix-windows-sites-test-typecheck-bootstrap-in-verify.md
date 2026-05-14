---
number: 356
kind: issue
type: issue
type_locked: false
title: Fix Windows sites-test typecheck bootstrap in verify
aliases:
  - Fix Windows sites-test typecheck bootstrap in verify
state: closed
state_reason: completed
url: https://github.com/Luis85/agentic-workflow/issues/356
author: Luis85
labels:
  - area:ci
  - area:scripts
  - roadmap:quality-debt-cleanup
milestone: null
assignees: []
created_at: 2026-05-08T09:28:50Z
updated_at: 2026-05-08T09:47:34Z
closed_at: 2026-05-08T09:47:34Z
comments_count: 1
events_count: 4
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
  - area:ci
  - area:scripts
  - roadmap:quality-debt-cleanup
  - kind/issue
  - type/issue
  - status/cancelled
---

Source: https://github.com/Luis85/agentic-workflow/issues/356

Parent: [[292-block-feature-work-until-quality-tooling-is-debt-free]]

## Problem

From a fresh `origin/develop` worktree on Windows after root `npm ci`, `npm run verify` fails at `typecheck:sites-tests` before reaching the rest of the gate:

```text
[typecheck:sites-tests] sites/node_modules/ missing — running `npm ci` in sites/
[typecheck:sites-tests] sites install failed: spawnSync npm.cmd EINVAL
verify: failed at typecheck:sites-tests
```

Manual `npm --prefix sites ci` succeeds, so the failure is in the script bootstrap path rather than dependency installation itself.

## Acceptance Criteria

- [ ] `npm run typecheck:sites-tests` auto-installs `sites/` dependencies from a fresh root-only install on Windows.
- [ ] The command keeps passing when `sites/node_modules/` already exists.
- [ ] The fix is covered by a focused script test or an equivalent regression check.
- [ ] The parent baseline issue [[292-block-feature-work-until-quality-tooling-is-debt-free]] is updated or linked from the cleanup PR.

## Reproduction

1. Create a fresh worktree from `origin/develop`.
2. Run `npm ci` at the repo root.
3. Ensure `sites/node_modules/` is absent.
4. Run `npm run typecheck:sites-tests` or `npm run verify`.
