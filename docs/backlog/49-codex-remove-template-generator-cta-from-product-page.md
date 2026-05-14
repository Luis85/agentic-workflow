---
number: 49
kind: pull-request
type: pull-request
type_locked: false
title: "[codex] Remove template generator CTA from product page"
aliases:
  - "[codex] Remove template generator CTA from product page"
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/49
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-04-28T20:34:04Z
updated_at: 2026-04-28T20:35:17Z
closed_at: 2026-04-28T20:35:15Z
comments_count: 0
events_count: 4
locked: false
feature_slug: null
stage: null
roadmap_status: cancelled
draft: false
merged: true
merged_at: 2026-04-28T20:35:15Z
merge_commit_sha: ef04e64ab04c4bf0185740f0a49b94d5e1ef3168
base_ref: main
head_ref: fix/remove-template-link
review_count: 0
review_comments_count: 0
commit_count: 1
changed_files: 2
additions: 10
deletions: 7
tags:
  - kind/pull-request
  - type/pull-request
  - status/cancelled
---

Source: https://github.com/Luis85/agentic-workflow/pull/49

## Summary
- Replace the product page primary CTA that opened GitHub's template generator with a workflow-docs CTA.
- Update getting-started copy to recommend cloning or forking instead of creating a repository from a GitHub template.
- Update the product-page verification rule so generator links are forbidden and workflow documentation remains required.

## Verification
- `npm run check:product-page`
- `npm run verify`

## Notes
- Product page updated.
- This aligns the public page with the repo not being configured as a GitHub template.
