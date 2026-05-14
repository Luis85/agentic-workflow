---
number: 261
kind: issue
type: bug
type_locked: false
title: "bug: staged files bleed across branches when main worktree is used for feature work"
aliases:
  - "bug: staged files bleed across branches when main worktree is used for feature work"
state: closed
state_reason: completed
url: https://github.com/Luis85/agentic-workflow/issues/261
author: Luis85
labels:
  - bug
milestone: null
assignees: []
created_at: 2026-05-03T12:50:22Z
updated_at: 2026-05-03T19:04:48Z
closed_at: 2026-05-03T19:04:48Z
comments_count: 1
events_count: 3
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
  - kind/issue
  - type/bug
  - status/cancelled
---

Source: https://github.com/Luis85/agentic-workflow/issues/261

## Summary

Staged (but uncommitted) files from one feature branch were accidentally included in a commit on a different feature branch during a session where the main worktree was used for sequential feature work without isolated worktrees.

## Incident (2026-05-03)

**Branch A:** `feat/multi-framework-adapters` — had staged (index-only, not yet committed) files:
- `docs/adr/0028-*.md`, `docs/adr/0029-*.md`
- `docs/adr/README.md` (modified)
- `specs/multi-framework-adapters/` (directory)

**Branch B:** `feat/repo-adoption-track` — target of current work.

**Sequence that caused the bleed:**
1. Working on Branch B in the main worktree.
2. `git stash push --include-untracked` run to save Branch A staged work.
3. `git checkout feat/repo-adoption-track` run.
4. Branch A files reappeared in the index on Branch B — git carries new/untracked staged files across checkouts when files are not tracked on either branch.
5. `git add specs/repo-adoption-track/workflow-state.md && git commit` ran — git silently included all staged files, not just the intended one. Commit picked up all Branch A files onto Branch B.

**Recovery:** `git reset HEAD~1` (soft) immediately undone; only the intended file re-staged and committed. Branch A files copied to correct `.worktrees/multi-framework-adapters/` worktree; main cleaned.

## Root cause

Main working directory used for both feature branches instead of dedicated isolated worktrees. When git switches branches and carries staged new files (not tracked on either branch), a selective `git add <specific-file>` does not protect against other files already in the index — git includes all staged files in the commit.

## Impact

- One bad commit on `feat/repo-adoption-track` that included 10 files from `feat/multi-framework-adapters`. Immediately soft-reset; no push occurred.
- Branch A files temporarily displaced from index (stash consumed); recovered by copy to worktree.
- No data loss; no pushed artifact affected.

## Fix applied

- Created `.worktrees/repo-adoption-track` (isolated worktree for adoption track work).
- Created `.worktrees/multi-framework-adapters` (isolated worktree for adapter work).
- Main worktree returned to `main`.
- Branch A untracked files moved to their worktree.

## Proposed preventive measures

1. **Enforce worktree-first** — AGENTS.md and `docs/worktrees.md` should state that all feature work begins with `git worktree add .worktrees/<slug> <branch>`, not with `git checkout <branch>` from the main worktree.
2. **Pre-commit index guard** — hook or verify-gate step that warns when the index contains files that do not belong to the current branch's tracked tree.
3. **Caveat in docs/worktrees.md** — document the specific failure mode: staged new files bleed across branches on checkout because git does not track them to a branch.

Relates to [[258-bug-process-superpowers-brainstorming-bypassed-specorator]] (process compliance bug from same session).
