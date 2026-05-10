---
number: 69
kind: pull-request
type: pull-request
type_locked: false
title: "test: add Obsidian Markdown quality check"
aliases:
  - "test: add Obsidian Markdown quality check"
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/69
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-04-28T22:38:02Z
updated_at: 2026-04-28T22:45:20Z
closed_at: 2026-04-28T22:45:18Z
comments_count: 0
events_count: 4
locked: false
feature_slug: null
stage: null
roadmap_status: cancelled
draft: false
merged: true
merged_at: 2026-04-28T22:45:18Z
merge_commit_sha: bcd97bee60531062b621af797c61c5f3aee3187d
base_ref: main
head_ref: codex/obsidian-quality-check
review_count: 0
review_comments_count: 0
commit_count: 1
changed_files: 14
additions: 366
deletions: 3
tags:
  - kind/pull-request
  - type/pull-request
  - status/cancelled
---

Source: https://github.com/Luis85/agentic-workflow/pull/69

## Summary
- Add `npm run check:obsidian` to validate Markdown frontmatter for Obsidian-compatible, human-readable metadata.
- Wire the check into `npm run verify` with JSON diagnostics and generated script docs.
- Document the new check in script and verify-gate references.

## Verification
- `npm run verify`

## Notes
- Rules are based on Obsidian Properties expectations for YAML frontmatter: top-of-file YAML, unique property names, colon-space property syntax, and quoted internal links in scalar property values.
