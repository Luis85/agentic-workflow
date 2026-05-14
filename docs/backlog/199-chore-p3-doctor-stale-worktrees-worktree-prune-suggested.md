---
number: 199
kind: issue
type: issue
type_locked: false
title: "chore(P3): Doctor stale worktrees + worktree-prune suggested-action"
aliases:
  - "chore(P3): Doctor stale worktrees + worktree-prune suggested-action"
state: closed
state_reason: completed
url: https://github.com/Luis85/agentic-workflow/issues/199
author: Luis85
labels:
  - enhancement
  - area:scripts
milestone: null
assignees: []
created_at: 2026-05-02T11:42:09Z
updated_at: 2026-05-02T13:34:33Z
closed_at: 2026-05-02T13:34:33Z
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
  - enhancement
  - area:scripts
  - kind/issue
  - type/issue
  - status/cancelled
---

Source: https://github.com/Luis85/agentic-workflow/issues/199

**Severity:** P3 — hygiene / pre-release checklist drift.

## Symptom

`npm run doctor` warns on **12 stale worktrees** under `.worktrees/`. Each one represents a topic branch whose work has merged or been abandoned but whose worktree never got pruned.

## Proposed action

- Wire a one-liner suggested action into `npm run doctor` output: "Run `git worktree prune` to remove `<N>` orphaned worktrees".
- Add `worktree-prune` to the pre-release checklist in `templates/release-notes-template.md` (carries forward from v0.4 retro).
- Optional: an interactive `npm run doctor:fix` that prunes only branches with `merged` upstream.

## Acceptance

- [ ] Doctor output names each stale worktree with its branch name + merge state.
- [ ] Suggested-action one-liner present.
- [ ] Pre-release checklist updated.
- [ ] Repository cleared of the current 12 stale worktrees (manual pass before the check tightens).

## Pointers

- [`scripts/doctor.ts`](https://github.com/Luis85/agentic-workflow/blob/main/scripts/doctor.ts) (or wherever `doctor` lives)
- [`templates/release-notes-template.md`](https://github.com/Luis85/agentic-workflow/blob/main/templates/release-notes-template.md)
- [`docs/worktrees.md`](https://github.com/Luis85/agentic-workflow/blob/main/docs/worktrees.md)
- [`specs/version-0-4-plan/retrospective.md`](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-4-plan/retrospective.md) — v0.4 retro action
