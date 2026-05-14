---
number: 459
kind: issue
type: bug
type_locked: false
title: "bug: agents working on issues don't create dedicated worktrees"
aliases:
  - "bug: agents working on issues don't create dedicated worktrees"
state: open
state_reason: null
url: https://github.com/Luis85/agentic-workflow/issues/459
author: Luis85
labels:
  - bug
  - P2
  - track:specorator-improvement
milestone: null
assignees: []
created_at: 2026-05-10T11:21:00Z
updated_at: 2026-05-10T11:21:00Z
closed_at: null
comments_count: 0
events_count: 0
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
  - bug
  - P2
  - track:specorator-improvement
  - kind/issue
  - type/bug
  - status/planned
---

Source: https://github.com/Luis85/agentic-workflow/issues/459

## Summary

When agents start working on a GitHub issue (e.g. via the tackle-issue flow), they branch out from the current branch directly instead of creating a dedicated git worktree. This blocks multi-agent parallelism because two agents editing the same working tree will collide.

## Current behaviour

Agent picks up an issue → creates a branch from the current branch in the **main working tree** → works there until PR is merged.

## Expected behaviour

1. **On issue start** — agent creates a dedicated worktree under `.worktrees/<issue-slug>/` (or equivalent), checks out a fresh branch there, and performs all work in that worktree.
2. **PRs are opened from the worktree branch** — the worktree branch is pushed and the PR is linked to it.
3. **On PR merge** — the worktree is automatically cleaned up (branch deleted, `.worktrees/<slug>/` removed).

## Why it matters

- Multiple agents can't safely work on the same codebase simultaneously from the same working tree.
- The worktrees convention already exists (`docs/worktrees.md`, `feedback_worktrees_required.md`, `superpowers:using-git-worktrees` skill) but is not wired into the issue-tackling entry point.

## Acceptance criteria

- [ ] The issue-tackling flow reads `superpowers:using-git-worktrees` (or equivalent) before any file edits.
- [ ] A worktree at `.worktrees/<issue-slug>/` is created for every issue session.
- [ ] The PR is opened from the worktree branch, not from whatever branch the main tree was on.
- [ ] After the PR is merged, the worktree folder and its branch are removed (can be a follow-up step or hook).
- [ ] Existing `docs/worktrees.md` guidance is referenced or updated to cover the issue-tackling entry point.

## References

- [`docs/worktrees.md`](docs/worktrees.md) — worktree convention
- [`.claude/memory/feedback_worktrees_required.md`](.claude/memory/feedback_worktrees_required.md) — feedback rule
- `superpowers:using-git-worktrees` skill
