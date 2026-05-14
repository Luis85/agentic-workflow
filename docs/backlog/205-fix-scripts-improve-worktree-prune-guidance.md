---
number: 205
kind: pull-request
type: pull-request
type_locked: false
title: "fix(scripts): improve worktree prune guidance"
aliases:
  - "fix(scripts): improve worktree prune guidance"
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/205
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-05-02T13:13:06Z
updated_at: 2026-05-02T13:34:33Z
closed_at: 2026-05-02T13:34:32Z
comments_count: 0
events_count: 3
locked: false
feature_slug: null
stage: null
roadmap_status: cancelled
draft: false
merged: true
merged_at: 2026-05-02T13:34:32Z
merge_commit_sha: 5abe01776b61dc71998b4cca317d8baf87bb6779
base_ref: main
head_ref: fix/doctor-worktree-prune
review_count: 0
review_comments_count: 0
commit_count: 1
changed_files: 5
additions: 63
deletions: 13
tags:
  - kind/pull-request
  - type/pull-request
  - status/cancelled
---

Source: https://github.com/Luis85/agentic-workflow/pull/205

## Summary

- Parse `git worktree list --porcelain` branch metadata so `doctor` can report registered stale worktrees with their branch and merged state.
- Keep unregistered `.worktrees/*` directories visible with explicit unknown branch/merge state wording.
- Add a `git worktree prune` suggested action to the worktree hygiene hint.
- Add the worktree-prune cleanup reminder to the release notes quality gate.

Closes [[199-chore-p3-doctor-stale-worktrees-worktree-prune-suggested]].

## Verification

- `npm run test:scripts -- tests/scripts/doctor.test.ts`
- `npm run check:script-docs`
- `npm run verify`

## Known limitations

- Unregistered physical directories cannot expose a branch name through `git worktree list`; doctor reports their branch and merge state as unknown until they are inspected or removed manually.
