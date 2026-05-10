---
number: 44
kind: pull-request
type: pull-request
type_locked: false
title: Add README entry point frontmatter convention
aliases:
  - Add README entry point frontmatter convention
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/44
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-04-28T20:01:55Z
updated_at: 2026-04-28T20:09:32Z
closed_at: 2026-04-28T20:09:30Z
comments_count: 0
events_count: 3
locked: false
feature_slug: null
stage: null
roadmap_status: cancelled
draft: false
merged: true
merged_at: 2026-04-28T20:09:30Z
merge_commit_sha: 81ef60a67e8ffca8e7637f15606150409d17c618
base_ref: main
head_ref: docs/readme-frontmatter-convention
review_count: 0
review_comments_count: 0
commit_count: 3
changed_files: 57
additions: 485
deletions: 2
tags:
  - kind/pull-request
  - type/pull-request
  - status/cancelled
---

Source: https://github.com/Luis85/agentic-workflow/pull/44

## Summary
- Adds YAML frontmatter to every tracked `README.md` so folder entry points expose `title`, `folder`, `description`, and `entry_point: true` metadata.
- Documents the README entry-point convention in `AGENTS.md`, `docs/README.md`, and `docs/sink.md`.
- Extends `check:frontmatter` to enforce README metadata, folder-path consistency, canonical `README.md` naming, and one README per folder.
- Updates TypeDoc script-doc generation/checking so generated README files keep the new metadata.

## Verification
- `npm run check:frontmatter`
- `npm run verify`

## Known limitations
- No dedicated unit test was added for the README validator; coverage is through the repository-level `check:frontmatter` and full verify gate.
