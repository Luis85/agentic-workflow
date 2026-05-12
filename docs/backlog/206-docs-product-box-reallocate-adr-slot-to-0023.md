---
number: 206
kind: pull-request
type: pull-request
type_locked: false
title: "docs(product-box): reallocate ADR slot to 0023"
aliases:
  - "docs(product-box): reallocate ADR slot to 0023"
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/206
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-05-02T13:14:58Z
updated_at: 2026-05-02T13:35:09Z
closed_at: 2026-05-02T13:35:07Z
comments_count: 0
events_count: 3
locked: false
feature_slug: null
stage: null
roadmap_status: cancelled
draft: false
merged: true
merged_at: 2026-05-02T13:35:07Z
merge_commit_sha: d454943826838e05b5e292606776c2fbb7c301bb
base_ref: main
head_ref: docs/product-box-adr-slot
review_count: 0
review_comments_count: 0
commit_count: 1
changed_files: 3
additions: 20
deletions: 19
tags:
  - kind/pull-request
  - type/pull-request
  - status/cancelled
---

Source: https://github.com/Luis85/agentic-workflow/pull/206

## Summary

- Reallocate the product-box plan and design spec from the occupied ADR-0019 slot to ADR-0023.
- Update all product-box ADR path references to `docs/adr/0023-add-product-box-feature.md`.
- Add an ADR index convention note to avoid reserving stale numeric slots in long-lived plans.

Closes [[187-bug-p1-adr-0019-slot-collision-blocks-v0-8-1-product-box]].

## Verification

- `npm run check:links`
- `npm run check:adr-index`
- `npm run check:frontmatter`
- `npm run verify`

## Known limitations

- This PR corrects the tracked plan/spec references. The actual ADR file is still intentionally filed later by product-box Chunk 1.
