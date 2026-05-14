---
number: 384
kind: pull-request
type: pull-request
type_locked: false
title: "docs(github-archive): move records under docs"
aliases:
  - "docs(github-archive): move records under docs"
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/384
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-05-08T16:44:15Z
updated_at: 2026-05-08T17:04:49Z
closed_at: 2026-05-08T17:04:46Z
comments_count: 0
events_count: 0
locked: false
feature_slug: null
stage: null
roadmap_status: planned
draft: false
merged: true
merged_at: 2026-05-08T17:04:46Z
merge_commit_sha: 15769dd422db84f8f15e2b7970ff25f34c66ebad
base_ref: develop
head_ref: docs/github-records-in-docs
review_count: null
review_comments_count: null
commit_count: null
changed_files: 385
additions: 58
deletions: 31
tags:
  - kind/pull-request
  - type/pull-request
  - status/planned
---

Source: https://github.com/Luis85/agentic-workflow/pull/384

## Summary
- moves generated GitHub Issue records from `github-archive/issues/` to `docs/issues/`
- moves generated Pull Request records from `github-archive/pull-requests/` to `docs/pull-requests/`
- updates the scheduled sync workflow, exporter, docs, and generated-file ignore rules for the new layout

## Verification
- `npm ci`
- `npm run verify:changed`
- `npm run check:workflow`
- `npm run check:script-docs`
- `npm run verify`
- `npm run sync:github-archive -- --dry-run --json` (confirmed output paths under `docs/issues/`)

## Notes
Follow-up to PR [[372-chore-github-archive-sync-issues-and-pull-requests]] based on maintainer feedback that the archive should not live under a top-level `github-archive/` folder.
