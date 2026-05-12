---
number: 468
kind: pull-request
type: pull-request
type_locked: false
title: "fix(ci): set git identity before merge in archive sync"
aliases:
  - "fix(ci): set git identity before merge in archive sync"
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/468
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-05-10T15:27:34Z
updated_at: 2026-05-10T15:29:26Z
closed_at: 2026-05-10T15:29:25Z
comments_count: 0
events_count: 0
locked: false
feature_slug: null
stage: null
roadmap_status: planned
draft: false
merged: true
merged_at: 2026-05-10T15:29:25Z
merge_commit_sha: da8678a4d1b77b6084da61fc4b2b03b62f18456f
base_ref: develop
head_ref: fix/archive-sync-git-identity
review_count: null
review_comments_count: null
commit_count: null
changed_files: 1
additions: 2
deletions: 2
tags:
  - kind/pull-request
  - type/pull-request
  - status/planned
---

Source: https://github.com/Luis85/agentic-workflow/pull/468

## Summary

Fix the failing nightly `Sync GitHub archive` workflow.

The **Prepare archive branch** step runs `git merge --no-edit "origin/develop"` against the existing `automation/github-archive-sync` branch, but `git config user.name` / `user.email` is only set later in the **Commit archive updates** step. The merge cannot write a merge commit without an identity, so the workflow fails:

```
Committer identity unknown
fatal: empty ident name (for <runner@...>) not allowed
##[error]Process completed with exit code 128.
```

Move identity config above the merge and drop the duplicate from the Commit step.

Closes [[466-bug-ci-sync-github-archive-workflow-fails-on-existing]].

## Why this kept working initially

The first run took the `else` branch (`git switch -c`) — no merge needed. After the archive branch existed, every subsequent run hit the merge path → fail. Two scheduled runs (2026-05-09, 2026-05-10) failed; archive drift hit ~33 issues + ~50 PRs.

## Verification

- `npm run check:content` — green
- `npm run check:workflow` — green
- `npm run test:scripts` failures are pre-existing Windows-only timeout flakes in `release-readiness.test.ts`, `sites-snapshot-script.test.ts`, `quality-metrics.test.ts` (single-test reruns pass in <2s). Develop CI on Linux is green ([latest run](https://github.com/Luis85/agentic-workflow/actions/runs/25627256682)). YAML-only diff cannot regress test code.
- After merge, the next nightly should produce a fresh archive PR catching [[375-docs-skills-add-improve-codebase-architecture-skill]] → [[466-bug-ci-sync-github-archive-workflow-fails-on-existing]] and the matching PRs.

## Out of scope (filed in [[466-bug-ci-sync-github-archive-workflow-fails-on-existing]] follow-ups)

- Bump `actions/setup-node@v4.4.0` for Node.js 20 deprecation.
- Archive-coverage drift check (compare max archived number vs `gh issue list`).

🤖 Generated with [Claude Code](https://claude.com/claude-code)
