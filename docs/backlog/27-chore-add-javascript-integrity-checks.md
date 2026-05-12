---
number: 27
kind: pull-request
type: pull-request
type_locked: false
title: "chore: add JavaScript integrity checks"
aliases:
  - "chore: add JavaScript integrity checks"
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/27
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-04-28T17:04:37Z
updated_at: 2026-04-28T17:32:32Z
closed_at: 2026-04-28T17:32:30Z
comments_count: 0
events_count: 3
locked: false
feature_slug: null
stage: null
roadmap_status: cancelled
draft: false
merged: true
merged_at: 2026-04-28T17:32:30Z
merge_commit_sha: 84b3af972bd6a8cf133e400880259a2e9b305b01
base_ref: main
head_ref: chore/js-integrity-scripts
review_count: 3
review_comments_count: 4
commit_count: 2
changed_files: 20
additions: 802
deletions: 63
tags:
  - kind/pull-request
  - type/pull-request
  - status/cancelled
---

Source: https://github.com/Luis85/agentic-workflow/pull/27

## Summary

- Add a Node/npm verify gate with focused read-only integrity checks for Markdown links, ADR index drift, command inventory drift, and frontmatter/state conventions.
- Add explicit local repair helpers for generated ADR and command inventory blocks.
- Add a GitHub Actions workflow that runs `npm ci` and `npm run verify` on PRs and pushes to `main`.
- Regenerate the ADR index and command inventories, update docs for the concrete npm workflow, and fix one broken local template link.

## Verification

- `npm run fix:adr-index` -> no changes after generated block update
- `npm run fix:commands` -> no changes after generated block update
- `git diff --check`
- `npm run verify`

## Notes

- CI is read-only and does not implement scheduled operational bots in this first pass.
- The fix helpers only rewrite marked generated blocks.
