---
number: 431
kind: pull-request
type: pull-request
type_locked: false
title: "docs: add plugin user manual"
aliases:
  - "docs: add plugin user manual"
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/431
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-05-09T18:53:11Z
updated_at: 2026-05-09T19:00:11Z
closed_at: 2026-05-09T19:00:09Z
comments_count: 0
events_count: 0
locked: false
feature_slug: null
stage: null
roadmap_status: planned
draft: false
merged: true
merged_at: 2026-05-09T19:00:09Z
merge_commit_sha: ff8da2e8880f3de835a888857fd33ceae9bb1f5d
base_ref: develop
head_ref: docs/user-manuals
review_count: null
review_comments_count: null
commit_count: null
changed_files: 12
additions: 532
deletions: 5
tags:
  - kind/pull-request
  - type/pull-request
  - status/planned
---

Source: https://github.com/Luis85/agentic-workflow/pull/431

## Summary

- Add `docs/user-manuals/` with an Obsidian-compatible Claude Code plugin user manual and folder metadata contract.
- Link the manual from the README, docs hub, and sink ownership map.
- Add a `userManuals` Astro content collection, product-page section, and regression test so the Astro page surfaces the manual from Markdown frontmatter.

## Verification

- `npm ci`
- `npm run sites:install`
- `npm run check:frontmatter`
- `npm run check:obsidian`
- `npm run check:links`
- `npm run sites:build`
- `npm run test:scripts -- tests/scripts/sites-user-manuals-section.test.ts`
- `npm run check:content`
- `npm run verify` (first run hit transient CLI/init test timeouts; reran failed files, then full verify passed)

## Notes

- Astro build still reports pre-existing soft-skip warnings for older workflow-state and ADR metadata; build exits 0.
- No release or destructive action performed.
