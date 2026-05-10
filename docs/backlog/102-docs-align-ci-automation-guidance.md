---
number: 102
kind: pull-request
type: pull-request
type_locked: false
title: "docs: align CI automation guidance"
aliases:
  - "docs: align CI automation guidance"
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/102
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-05-01T09:27:50Z
updated_at: 2026-05-01T09:44:46Z
closed_at: 2026-05-01T09:44:44Z
comments_count: 0
events_count: 4
locked: false
feature_slug: null
stage: null
roadmap_status: cancelled
draft: false
merged: true
merged_at: 2026-05-01T09:44:44Z
merge_commit_sha: f14a8c1f3477b185178f0e9163743bace8ed8677
base_ref: main
head_ref: docs/ci-alignment
review_count: 0
review_comments_count: 0
commit_count: 1
changed_files: 2
additions: 5
deletions: 5
tags:
  - kind/pull-request
  - type/pull-request
  - status/cancelled
---

Source: https://github.com/Luis85/agentic-workflow/pull/102

## Summary
- correct the PR-title workflow trigger documentation from `pull_request_target` to `pull_request`
- remove stale claims that Markdown style lint is part of the current CI automation bundle
- update AGENTS.md process-light guidance to reflect the current verify and CI signals

## Verification
- `npm run check:links`
- `npm run check:frontmatter`
- `npm run check:workflow-docs`
- `npm run verify`

## Notes
- This is documentation-only and does not change workflow behavior.
