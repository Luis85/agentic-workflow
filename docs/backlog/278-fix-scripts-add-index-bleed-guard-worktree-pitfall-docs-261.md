---
number: 278
kind: pull-request
type: pull-request
type_locked: false
title: "fix(scripts): add index-bleed guard + worktree pitfall docs (#261)"
aliases:
  - "fix(scripts): add index-bleed guard + worktree pitfall docs (#261)"
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/278
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-05-03T18:56:04Z
updated_at: 2026-05-03T19:04:49Z
closed_at: 2026-05-03T19:04:47Z
comments_count: 0
events_count: 4
locked: false
feature_slug: null
stage: null
roadmap_status: cancelled
draft: false
merged: true
merged_at: 2026-05-03T19:04:47Z
merge_commit_sha: 48252d9eb29770c082657450f4da8b38a3391800
base_ref: main
head_ref: fix/index-bleed-guard
review_count: 1
review_comments_count: 1
commit_count: 2
changed_files: 9
additions: 81
deletions: 0
tags:
  - kind/pull-request
  - type/pull-request
  - status/cancelled
---

Source: https://github.com/Luis85/agentic-workflow/pull/278

## Summary

Addresses the staged-file bleed incident documented in [[261-bug-staged-files-bleed-across-branches-when-main-worktree]], where staged-for-addition files carried across a `git checkout` and ended up in a commit on the wrong branch.

- **`scripts/check-index-bleed.ts`** — new `npm run check:index-bleed` command. Warns when the git index contains files staged for addition while on a feature branch. Not wired into `verify` (advisory); run before committing or switching branches if working in the main worktree.
- **`docs/worktrees.md`** — adds the failure mode as a documented pitfall: why staged new files bleed on checkout, and how worktrees prevent it.
- **`.claude/memory/feedback_worktrees_required.md`** — adds an explicit hard stop: do not use the main checkout for sequential feature-branch work; use one worktree per branch.
- **`tools/automation-registry.yml`** + **`scripts/README.md`** — registry and docs updated consistently.

## Test plan

- [x] `npm run check:index-bleed` exits 0 with clean index on `fix/index-bleed-guard`
- [x] `npm run check:index-bleed -- --json` emits `{"errors":[],"warnings":[]}`
- [x] `npm run check:automation-registry` passes with new registry entry
- [x] `npm run fix:script-docs` regenerated `docs/scripts/check-index-bleed/README.md`
- [x] `npm run verify` green

Closes [[261-bug-staged-files-bleed-across-branches-when-main-worktree]]

🤖 Generated with [Claude Code](https://claude.com/claude-code)
