---
number: 300
kind: issue
type: issue
type_locked: false
title: "chore(agents): add stage-completion workflow-state close-out step to dev agent"
aliases:
  - "chore(agents): add stage-completion workflow-state close-out step to dev agent"
state: closed
state_reason: completed
url: https://github.com/Luis85/agentic-workflow/issues/300
author: Luis85
labels:
  - P2
  - area:docs
milestone: null
assignees: []
created_at: 2026-05-03T23:15:51Z
updated_at: 2026-05-04T00:15:52Z
closed_at: 2026-05-04T00:15:52Z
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

Source: https://github.com/Luis85/agentic-workflow/issues/300

## Context

Retrospective action item A-BRANCH-003 from the shape-b-branching-adoption feature (retro: `specs/shape-b-branching-adoption/retrospective.md`).

## Problem (F-001 pattern)

At review time for the shape-b-branching-adoption feature, `workflow-state.md` still showed `implementation-log.md: pending` even though the dev agent had produced a complete, detailed log. The dev agent's procedure did not include a final step to update the artifact status on stage completion.

This is a recurring pattern: agents complete their primary artifact but do not close the loop on the workflow-state file. The F-001 status-drift finding has appeared in multiple features.

## Proposed change

Add an explicit close-out step to `.claude/agents/dev.md` (Stage 7 completion procedure) and/or `templates/implementation-log.md`:

> **Stage 7 close-out:** After the final verify run, update `workflow-state.md` artifact entry for `implementation-log.md` to `in-progress` (if human-owned tasks remain) or `complete` (if all tasks executed). Record the hand-off date and the next agent in `## Hand-off notes`. The stage is not done until this step is complete.

## Acceptance criteria

- `.claude/agents/dev.md` includes an explicit step to update `workflow-state.md` on stage completion.
- The step distinguishes between "all tasks complete" (→ `complete`) and "human-owned tasks pending" (→ `in-progress`).
- Template PR — no ADR required.
