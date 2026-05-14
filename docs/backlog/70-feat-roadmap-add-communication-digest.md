---
number: 70
kind: pull-request
type: pull-request
type_locked: false
title: "feat(roadmap): add communication digest"
aliases:
  - "feat(roadmap): add communication digest"
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/70
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-04-28T22:49:21Z
updated_at: 2026-04-28T23:01:29Z
closed_at: 2026-04-28T23:01:28Z
comments_count: 0
events_count: 3
locked: false
feature_slug: null
stage: null
roadmap_status: cancelled
draft: false
merged: true
merged_at: 2026-04-28T23:01:28Z
merge_commit_sha: 2f42403710c0f3cec0aab41c781c465cc8ce533c
base_ref: main
head_ref: feat/roadmap-digest
review_count: 3
review_comments_count: 4
commit_count: 3
changed_files: 14
additions: 583
deletions: 1
tags:
  - kind/pull-request
  - type/pull-request
  - status/cancelled
---

Source: https://github.com/Luis85/agentic-workflow/pull/70

## Summary
- Add `npm run roadmap:digest -- <slug> <audience> [--json]` for read-only audience-specific roadmap update drafts.
- Summarize strategy, board, delivery-plan, and stakeholder-map sections with audience emphasis for leadership, delivery team, customers/clients, and sales/support contexts.
- Add unit coverage, user docs, generated script docs, and mark the communication digest implemented in the roadmap methodology.

## Verification
- `npm run test:scripts`
- `npm run typecheck:scripts`
- `npm run roadmap:digest -- no-such-roadmap leadership --json` (expected nonzero missing-roadmap warning path)
- `npm run verify`

## Notes
- The tool is read-only and does not append to `communication-log.md`.
- The branch merges current `origin/main` so it includes the recently merged Obsidian check changes.
