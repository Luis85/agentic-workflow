---
number: 72
kind: pull-request
type: pull-request
type_locked: false
title: "fix: add Obsidian metadata repair command"
aliases:
  - "fix: add Obsidian metadata repair command"
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/72
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-04-28T22:57:54Z
updated_at: 2026-04-28T23:07:35Z
closed_at: 2026-04-28T23:07:33Z
comments_count: 0
events_count: 3
locked: false
feature_slug: null
stage: null
roadmap_status: cancelled
draft: false
merged: true
merged_at: 2026-04-28T23:07:33Z
merge_commit_sha: c6cc2e099f8cfff8bb3a0ca8f175d42d9b58692b
base_ref: main
head_ref: codex/fix-obsidian
review_count: 2
review_comments_count: 2
commit_count: 2
changed_files: 15
additions: 256
deletions: 5
tags:
  - kind/pull-request
  - type/pull-request
  - status/cancelled
---

Source: https://github.com/Luis85/agentic-workflow/pull/72

## Summary
- Add `npm run fix:obsidian` for conservative Obsidian metadata repairs.
- Quote repairable scalar wikilinks in valid Markdown frontmatter while leaving duplicate keys and malformed syntax for manual review.
- Wire the fixer into `npm run fix`, add unit coverage, and regenerate script docs.

## Verification
- `npm run fix:obsidian`
- `npm run typecheck:scripts`
- `npm run test:scripts`
- `npm run check:obsidian`
- `npm run verify`

## Notes
- The fixer only rewrites valid frontmatter blocks and made no changes to the current repository content when run locally.
