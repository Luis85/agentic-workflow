---
number: 386
kind: pull-request
type: pull-request
type_locked: false
title: "docs(project-review): add issue mirror evidence checks"
aliases:
  - "docs(project-review): add issue mirror evidence checks"
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/386
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-05-08T17:25:44Z
updated_at: 2026-05-08T17:31:17Z
closed_at: 2026-05-08T17:31:14Z
comments_count: 0
events_count: 0
locked: false
feature_slug: null
stage: null
roadmap_status: planned
draft: false
merged: true
merged_at: 2026-05-08T17:31:14Z
merge_commit_sha: eac193dbb32bc920a180d757ec4a87d6d0fefbf2
base_ref: develop
head_ref: docs/issue-344-issue-mirror-evidence
review_count: null
review_comments_count: null
commit_count: null
changed_files: 4
additions: 39
deletions: 2
tags:
  - kind/pull-request
  - type/pull-request
  - status/planned
---

Source: https://github.com/Luis85/agentic-workflow/pull/386

## Summary

- Adds project-review guidance for collecting local issue mirror evidence when `issues/` records are in scope.
- Updates the project-review skill and templates to name `npm run sync:issues -- --dry-run --json` and `npm run check:issues` as advisory evidence.
- Clarifies that issue sync/drift findings are review risks or limitations, not universal `npm run verify` gates.

Closes [[344-docs-project-review-add-issue-mirror-sync-evidence-checks]].

## Verification

- `npm run check:content`
- `npm run check:workflow`
- `npm run check:issues` (passes with 21 advisory warnings for existing specs without linked local issue files)
- `npm run sync:issues -- --dry-run --json` (dry-run only; reports pending roadmap_status changes for `issues/335-astro-product-page.md` and `issues/364-astro-product-site-vision.md`)
- `npm run verify`

## Known limitations

- This PR documents the evidence flow only; it does not sync or rewrite existing issue mirror records.
