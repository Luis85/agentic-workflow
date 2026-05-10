---
number: 75
kind: pull-request
type: pull-request
type_locked: false
title: "docs: define Obsidian metadata policy"
aliases:
  - "docs: define Obsidian metadata policy"
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/75
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-04-28T23:15:42Z
updated_at: 2026-04-28T23:25:10Z
closed_at: 2026-04-28T23:25:09Z
comments_count: 0
events_count: 3
locked: false
feature_slug: null
stage: null
roadmap_status: cancelled
draft: false
merged: true
merged_at: 2026-04-28T23:25:09Z
merge_commit_sha: 8dec167b057bae550a3c57ea579ae3ed8414ad0b
base_ref: main
head_ref: codex/obsidian-metadata-policy
review_count: 3
review_comments_count: 4
commit_count: 3
changed_files: 6
additions: 226
deletions: 7
tags:
  - kind/pull-request
  - type/pull-request
  - status/cancelled
---

Source: https://github.com/Luis85/agentic-workflow/pull/75

## Summary
- Add `docs/obsidian-metadata.md` to distinguish source-compatible YAML from Obsidian Properties-UI-safe metadata.
- Tighten `check:obsidian` to flag unquoted wikilinks in inline arrays and YAML list items.
- Extend `fix:obsidian` to quote repairable wikilinks in scalar values, inline lists, and block-list items.
- Update docs hub and script docs so contributors can find the policy before agents are taught to use the tools.

## Verification
- `npm run test:scripts`
- `npm run typecheck:scripts`
- `npm run check:obsidian -- --json`
- `npm run fix:obsidian`
- `npm run verify`

## Notes
- Existing repository metadata passes the stricter Obsidian check without repair.
- Policy source: Obsidian Properties documentation (<https://help.obsidian.md/properties>).
