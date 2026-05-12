---
number: 146
kind: pull-request
type: pull-request
type_locked: false
title: "docs(product-box): bump ADR slot 0017 -> 0019"
aliases:
  - "docs(product-box): bump ADR slot 0017 -> 0019"
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/146
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-05-01T15:28:31Z
updated_at: 2026-05-01T15:29:51Z
closed_at: 2026-05-01T15:29:50Z
comments_count: 0
events_count: 3
locked: false
feature_slug: null
stage: null
roadmap_status: cancelled
draft: false
merged: true
merged_at: 2026-05-01T15:29:50Z
merge_commit_sha: 0d78a1334a0d2e14142cea7323afeb2b71617431
base_ref: main
head_ref: docs/product-box-adr-bump
review_count: 0
review_comments_count: 0
commit_count: 1
changed_files: 2
additions: 19
deletions: 19
tags:
  - kind/pull-request
  - type/pull-request
  - status/cancelled
---

Source: https://github.com/Luis85/agentic-workflow/pull/146

## Summary

Bump all `ADR-0017` references in the merged product-box spec and plan to **`ADR-0019`** because slots 0017 and 0018 were claimed by other PRs that merged in parallel.

- ADR-0017 → `adopt-inputs-folder-as-canonical-ingestion-zone`
- ADR-0018 → `sites-consumes-tokens`
- ADR-0019 → free slot for product-box

Without this fix, an implementer following the merged plan's Chunk 1 Task 1.2 would try to create `docs/adr/0017-add-product-box-feature.md` — a path that already exists with unrelated content — and stall.

## What changed

- `docs/superpowers/specs/2026-05-01-product-box-design.md` — 4 references rewritten.
- `docs/superpowers/plans/2026-05-01-product-box.md` — 15 references rewritten (numbers, filenames, table row, ADR body draft, etc.).

No semantic changes; just renumbering. The ADR file itself does not exist yet — it will be created in Chunk 1 of the implementation, now under the new number.

## Verify gate

`npm run verify` is green locally on this branch.

## Tracking issue

Refs [[145-v0-8-1-product-box-feature]] — pickup point for the product-box implementation. The issue body still references ADR-0017; that will be updated separately so adopters reading the issue don't get confused.

## Test plan

- [ ] Spot-check that `0017-add-product-box-feature.md` no longer appears in spec or plan.
- [ ] Confirm `0019-add-product-box-feature.md` appears consistently in both files.
- [ ] After merge: tracking issue [[145-v0-8-1-product-box-feature]] body updated to reference ADR-0019.

🤖 Generated with [Claude Code](https://claude.com/claude-code)
