---
number: 30
kind: pull-request
type: pull-request
type_locked: false
title: "chore: validate spec workflow state"
aliases:
  - "chore: validate spec workflow state"
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/30
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-04-28T17:48:16Z
updated_at: 2026-04-28T18:03:54Z
closed_at: 2026-04-28T18:03:52Z
comments_count: 0
events_count: 3
locked: false
feature_slug: null
stage: null
roadmap_status: cancelled
draft: false
merged: true
merged_at: 2026-04-28T18:03:51Z
merge_commit_sha: 7298e2b49e02b8b514f7a1df3efc836159658d7a
base_ref: main
head_ref: chore/spec-state-check
review_count: 3
review_comments_count: 4
commit_count: 2
changed_files: 5
additions: 212
deletions: 1
tags:
  - kind/pull-request
  - type/pull-request
  - status/cancelled
---

Source: https://github.com/Luis85/agentic-workflow/pull/30

## Summary

- Add `npm run check:specs` for lifecycle `workflow-state.md` files under `specs/` and `examples/`.
- Validate workflow-state identity, required fields, canonical artifact maps, stage progress table drift, required sections, active/blocked stage alignment, and missing completed/in-progress artifact files.
- Wire the new check into `npm run verify` and document it in the scripts and verify-gate docs.

## Verification

- `npm run check:specs`
- `npm run verify`
- `git diff --check`

## Notes

- The check is intentionally mechanical: it does not judge quality gates or stage acceptance, which remain human/reviewer responsibilities.
- This branch intentionally does not touch `feat/user-docs-diataxis` or its worktree.
