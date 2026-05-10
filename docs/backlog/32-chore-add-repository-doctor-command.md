---
number: 32
kind: pull-request
type: pull-request
type_locked: false
title: "chore: add repository doctor command"
aliases:
  - "chore: add repository doctor command"
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/32
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-04-28T18:17:32Z
updated_at: 2026-04-28T18:32:30Z
closed_at: 2026-04-28T18:32:28Z
comments_count: 0
events_count: 3
locked: false
feature_slug: null
stage: null
roadmap_status: cancelled
draft: false
merged: true
merged_at: 2026-04-28T18:32:28Z
merge_commit_sha: 480d2205375762b4c51f9b84cb2ef8b397b4cff8
base_ref: main
head_ref: chore/doctor-command
review_count: 0
review_comments_count: 0
commit_count: 1
changed_files: 4
additions: 205
deletions: 1
tags:
  - kind/pull-request
  - type/pull-request
  - status/cancelled
---

Source: https://github.com/Luis85/agentic-workflow/pull/32

## Summary

- Add `npm run doctor` as a read-only local diagnostic for contributor environments.
- Report Node/npm/git availability, current branch/upstream, working-tree cleanliness, registered worktrees, dependency install state, generated block health, and the verify gate.
- Document the command in the README and scripts guide.

## Verification

- `npm run doctor`
- `npm run verify`
- `git diff --check`

## Notes

- `doctor` treats working-tree dirt and missing dependencies as warnings where appropriate; required command or verify failures exit non-zero.
- This branch intentionally does not touch `feat/user-docs-diataxis` or its worktree.
