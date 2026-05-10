---
number: 45
kind: pull-request
type: pull-request
type_locked: false
title: "[codex] Add structured frontmatter diagnostics"
aliases:
  - "[codex] Add structured frontmatter diagnostics"
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/45
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-04-28T20:17:28Z
updated_at: 2026-04-28T20:25:46Z
closed_at: 2026-04-28T20:25:45Z
comments_count: 0
events_count: 4
locked: false
feature_slug: null
stage: null
roadmap_status: cancelled
draft: false
merged: true
merged_at: 2026-04-28T20:25:45Z
merge_commit_sha: 4afeb8f6794f39a58ca6e0013ba89583c13d3775
base_ref: main
head_ref: codex/structured-frontmatter-diagnostics
review_count: 0
review_comments_count: 0
commit_count: 1
changed_files: 12
additions: 246
deletions: 39
tags:
  - kind/pull-request
  - type/pull-request
  - status/cancelled
---

Source: https://github.com/Luis85/agentic-workflow/pull/45

## Summary
- Add stable `FM_*` diagnostic codes for `check:frontmatter` failures.
- Add a small frontmatter diagnostics helper with unit coverage.
- Keep human output readable for diagnostics that include a path but no line number, and regenerate script API docs.

## Verification
- `npm run verify`
- `npm run check:frontmatter -- --json`

## Notes
- No linked issue or spec task was provided; this is a focused scripts/tooling improvement following the recent structured diagnostics work.
