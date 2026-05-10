---
number: 227
kind: pull-request
type: pull-request
type_locked: false
title: "docs: codify cross-version handoff convention"
aliases:
  - "docs: codify cross-version handoff convention"
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/227
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-05-02T14:48:29Z
updated_at: 2026-05-02T14:59:18Z
closed_at: 2026-05-02T14:59:16Z
comments_count: 0
events_count: 4
locked: false
feature_slug: null
stage: null
roadmap_status: cancelled
draft: false
merged: true
merged_at: 2026-05-02T14:59:16Z
merge_commit_sha: ab08cc6299787e315d014eac4e3ee4d9744b3d5d
base_ref: main
head_ref: docs/cross-version-handoff
review_count: 0
review_comments_count: 0
commit_count: 1
changed_files: 4
additions: 75
deletions: 0
tags:
  - kind/pull-request
  - type/pull-request
  - status/cancelled
---

Source: https://github.com/Luis85/agentic-workflow/pull/227

## Summary

- Adds `docs/cross-version-handoff.md` with the location, naming, backlink, and content rules for release evidence consumed by a later cycle.
- Wires the convention into `docs/specorator.md`, `docs/README.md`, and `docs/repo-map.md`.
- Uses the v0.4 to v0.5 release-quality handoff as the worked precedent.

## Verification

- `npm run check:content`
- `npm run verify`

## Links

- Addresses [[215-docs-p3-codify-cross-version-handoff-convention]]
