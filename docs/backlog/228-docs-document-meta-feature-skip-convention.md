---
number: 228
kind: pull-request
type: pull-request
type_locked: false
title: "docs: document meta-feature skip convention"
aliases:
  - "docs: document meta-feature skip convention"
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/228
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-05-02T14:50:17Z
updated_at: 2026-05-02T14:59:44Z
closed_at: 2026-05-02T14:59:42Z
comments_count: 0
events_count: 4
locked: false
feature_slug: null
stage: null
roadmap_status: cancelled
draft: false
merged: true
merged_at: 2026-05-02T14:59:42Z
merge_commit_sha: 16fc024ece8be10636c757ebb198625023ecfb1f
base_ref: main
head_ref: docs/meta-feature-skips
review_count: 0
review_comments_count: 0
commit_count: 1
changed_files: 2
additions: 7
deletions: 1
tags:
  - kind/pull-request
  - type/pull-request
  - status/cancelled
---

Source: https://github.com/Luis85/agentic-workflow/pull/228

## Summary

- Adds an explicit `## Notes on meta-features` section to `templates/workflow-state-template.md`.
- Updates `docs/specorator.md` to document when Stage 7-9 canonical artifacts may be skipped for plan-level meta-features.
- Points readers at the existing shared state-file rule and the v0.3 workflow-state precedent.

## Verification

- `npm run check:content`
- `npm run verify`

## Links

- Addresses [[212-docs-p3-document-meta-feature-skip-convention]]
