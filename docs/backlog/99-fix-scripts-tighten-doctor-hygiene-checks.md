---
number: 99
kind: pull-request
type: pull-request
type_locked: false
title: "fix(scripts): tighten doctor hygiene checks"
aliases:
  - "fix(scripts): tighten doctor hygiene checks"
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/99
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-05-01T09:23:22Z
updated_at: 2026-05-01T09:44:16Z
closed_at: 2026-05-01T09:44:13Z
comments_count: 0
events_count: 4
locked: false
feature_slug: null
stage: null
roadmap_status: cancelled
draft: false
merged: true
merged_at: 2026-05-01T09:44:13Z
merge_commit_sha: ab88cbbf3d9ce5b9d96b4a2e654b1c7065af75e7
base_ref: main
head_ref: fix/doctor-worktree-hygiene
review_count: 0
review_comments_count: 0
commit_count: 2
changed_files: 10
additions: 355
deletions: 9
tags:
  - kind/pull-request
  - type/pull-request
  - status/cancelled
---

Source: https://github.com/Luis85/agentic-workflow/pull/99

## Summary
- warn when branches are stale or topic branches are ahead of upstream, and fail when integration branches contain local-only commits
- warn about unregistered `.worktrees/` directories and local branches already merged into `origin/main`
- document the stronger doctor/worktree hygiene expectations and regenerate script API docs

## Verification
- `npm run test:scripts`
- `npm run doctor`
- `npm run verify`

## Notes
- Doctor warnings are advisory except for local-only commits on `main`/`develop`.
- Existing local cleanup is intentionally left for a post-merge maintenance step.
