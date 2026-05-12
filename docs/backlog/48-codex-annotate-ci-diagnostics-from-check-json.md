---
number: 48
kind: pull-request
type: pull-request
type_locked: false
title: "[codex] Annotate CI diagnostics from check JSON"
aliases:
  - "[codex] Annotate CI diagnostics from check JSON"
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/48
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-04-28T20:31:08Z
updated_at: 2026-04-28T20:45:04Z
closed_at: 2026-04-28T20:45:01Z
comments_count: 0
events_count: 4
locked: false
feature_slug: null
stage: null
roadmap_status: cancelled
draft: false
merged: true
merged_at: 2026-04-28T20:45:01Z
merge_commit_sha: 6003e08a90b16b05fedfddf965817b6b6e99bcf1
base_ref: main
head_ref: codex/ci-diagnostic-annotations
review_count: 2
review_comments_count: 2
commit_count: 2
changed_files: 11
additions: 185
deletions: 3
tags:
  - kind/pull-request
  - type/pull-request
  - status/cancelled
---

Source: https://github.com/Luis85/agentic-workflow/pull/48

## Summary
- Teach the shared verify runner to request JSON diagnostics from opt-in check scripts when running in GitHub Actions.
- Emit GitHub Actions `::error` annotations for structured diagnostics while preserving local line-oriented verify output.
- Opt in Markdown links and frontmatter checks, and add unit coverage for annotation escaping plus the runner failure path.
- Regenerate script API docs.

## Verification
- `npm run verify`
- `$env:GITHUB_ACTIONS='true'; npm run verify`

## Notes
- No linked issue or spec task was provided; this is a focused scripts/tooling follow-up to the structured diagnostics work.
