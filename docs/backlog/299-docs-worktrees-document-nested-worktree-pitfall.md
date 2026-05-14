---
number: 299
kind: issue
type: issue
type_locked: false
title: "docs(worktrees): document nested-worktree pitfall"
aliases:
  - "docs(worktrees): document nested-worktree pitfall"
state: closed
state_reason: completed
url: https://github.com/Luis85/agentic-workflow/issues/299
author: Luis85
labels:
  - P2
  - area:docs
milestone: null
assignees: []
created_at: 2026-05-03T23:15:38Z
updated_at: 2026-05-04T00:24:48Z
closed_at: 2026-05-04T00:24:48Z
comments_count: 0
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
  - P2
  - area:docs
  - kind/issue
  - type/issue
  - status/cancelled
---

Source: https://github.com/Luis85/agentic-workflow/issues/299

## Context

Retrospective action item A-BRANCH-002 from the shape-b-branching-adoption feature (retro: `specs/shape-b-branching-adoption/retrospective.md`).

## Problem

Running `git worktree add` while the current working directory is `.worktrees/<slug>/` creates the new worktree under `.worktrees/<slug>/.worktrees/<new-slug>/` instead of the canonical `.worktrees/<new-slug>/` under the repo root. This is standard `git worktree` behaviour — the path argument is resolved relative to `cwd`, not the main tree root.

This is an undocumented pitfall that can cause confusion when agents or humans create worktrees from inside an existing worktree.

## Proposed change

Add a "Known pitfall: creating a worktree from inside another worktree" entry to `docs/worktrees.md` §Common pitfalls (or create such a section if it doesn't exist).

Suggested text:

> **Creating a worktree from inside another worktree.** Running `git worktree add` while your cwd is `.worktrees/<slug>/` creates the new worktree as `.worktrees/<slug>/.worktrees/<new-slug>/`, not `.worktrees/<new-slug>/` under the repo root. The canonical path for all worktrees is `.worktrees/<slug>/` directly under the repo root. Always run worktree commands from the main repo root.

## Acceptance criteria

- `docs/worktrees.md` documents the nested-worktree pitfall with the canonical path rule.
- No ADR required — advisory documentation only.
