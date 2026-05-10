---
number: 43
kind: pull-request
type: pull-request
type_locked: false
title: "chore(scripts): structure markdown link diagnostics"
aliases:
  - "chore(scripts): structure markdown link diagnostics"
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/43
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-04-28T19:59:42Z
updated_at: 2026-04-28T20:10:28Z
closed_at: 2026-04-28T20:10:26Z
comments_count: 0
events_count: 4
locked: false
feature_slug: null
stage: null
roadmap_status: cancelled
draft: false
merged: true
merged_at: 2026-04-28T20:10:26Z
merge_commit_sha: 1c65a70c595c3c7a49b53c7804be35a5d41b1a0c
base_ref: main
head_ref: chore/structured-link-diagnostics
review_count: 0
review_comments_count: 0
commit_count: 1
changed_files: 8
additions: 106
deletions: 6
tags:
  - kind/pull-request
  - type/pull-request
  - status/cancelled
---

Source: https://github.com/Luis85/agentic-workflow/pull/43

## Summary
- Adds stable structured diagnostic codes for Markdown link failures: `LINK_URI`, `LINK_FILE`, and `LINK_ANCHOR`.
- Wires `check:links` to emit structured diagnostics through the existing `failIfErrors` JSON path while preserving human output.
- Adds unit coverage for Markdown link diagnostic construction and regenerates script API docs.

## Verification
- `npm run check:links -- --json`
- `npm run verify`
- `npm run doctor`

## Notes
- `npm run doctor` passed with the expected dirty-worktree warning before commit because branch changes were uncommitted at that moment.
