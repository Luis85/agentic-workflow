---
number: 50
kind: pull-request
type: pull-request
type_locked: false
title: "[codex] Align favicon and root README frontmatter rules"
aliases:
  - "[codex] Align favicon and root README frontmatter rules"
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/50
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-04-28T20:41:45Z
updated_at: 2026-04-28T20:43:50Z
closed_at: 2026-04-28T20:43:48Z
comments_count: 0
events_count: 4
locked: false
feature_slug: null
stage: null
roadmap_status: cancelled
draft: false
merged: true
merged_at: 2026-04-28T20:43:48Z
merge_commit_sha: 819fb28f42086353c4bac24edde0630e56519ea7
base_ref: main
head_ref: fix/site-favicon-readme
review_count: 0
review_comments_count: 0
commit_count: 2
changed_files: 5
additions: 5
deletions: 11
tags:
  - kind/pull-request
  - type/pull-request
  - status/cancelled
---

Source: https://github.com/Luis85/agentic-workflow/pull/50

## Summary
- Replace the product page favicon glyph with an S-shaped Specorator mark.
- Remove YAML frontmatter from the repository root `README.md`.
- Exempt root `README.md` from README frontmatter validation while preserving folder README checks.
- Update `AGENTS.md` and `docs/sink.md` to document the root README exemption.

## Verification
- `npm run check:frontmatter`
- `npm run verify`

## Notes
- Product page updated: favicon asset only.
- Merged latest `origin/main` into the topic branch before final verification.
