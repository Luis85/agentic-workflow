---
number: 254
kind: issue
type: issue
type_locked: false
title: "chore(quality): clear self-check warnings (test evidence + zod blocker)"
aliases:
  - "chore(quality): clear self-check warnings (test evidence + zod blocker)"
state: closed
state_reason: completed
url: https://github.com/Luis85/agentic-workflow/issues/254
author: Luis85
labels:
  - enhancement
  - area:scripts
  - P3
milestone: null
assignees: []
created_at: 2026-05-03T10:07:00Z
updated_at: 2026-05-03T21:51:01Z
closed_at: 2026-05-03T21:51:01Z
comments_count: 0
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
  - enhancement
  - area:scripts
  - P3
  - kind/issue
  - type/issue
  - status/cancelled
---

Source: https://github.com/Luis85/agentic-workflow/issues/254

Part of [[243-review-automation-workflow-hardening-and-quality-follow-ups]].

## Problem

`npm run self-check -- --json` returns `status: warn`:

- 0 quality review artifacts in repo.
- No completed workflow has complete downstream test evidence yet.
- Active blocker in `specs/zod-script-validation/workflow-state.md`.

## Scope

- Create or update a quality review artifact for the [[243-review-automation-workflow-hardening-and-quality-follow-ups]] automation review.
- Add backlog issues for completed workflows with 0% test evidence where that is not intentionally historical.
- Resolve or explicitly defer the `zod-script-validation` blocker (close blocker + document, or finish remaining work).

## Acceptance criteria

- `npm run self-check -- --json` no longer reports repository-wide quality warnings, OR remaining warnings link to accepted backlog items.

## Suggested branch + commit

- Branch: `chore/self-check-warnings`
- Commit prefix: `chore(quality):`
