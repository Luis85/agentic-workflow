---
number: 435
kind: pull-request
type: pull-request
type_locked: false
title: "docs(product): define Specorator product ladder"
aliases:
  - "docs(product): define Specorator product ladder"
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/435
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-05-09T19:35:19Z
updated_at: 2026-05-09T19:52:13Z
closed_at: 2026-05-09T19:52:11Z
comments_count: 2
events_count: 0
locked: false
feature_slug: null
stage: null
roadmap_status: planned
draft: false
merged: true
merged_at: 2026-05-09T19:52:11Z
merge_commit_sha: 959aa88ad1cdcd1f1e995e165d52c716b979b6bd
base_ref: develop
head_ref: docs/issue-347-product-ladder
review_count: null
review_comments_count: null
commit_count: null
changed_files: 3
additions: 28
deletions: 1
tags:
  - kind/pull-request
  - type/pull-request
  - status/planned
---

Source: https://github.com/Luis85/agentic-workflow/pull/435

## Summary

- Adds a **Product Ladder** section to `docs/specorator-product/product.md` — four layers (Markdown core → CLI runtime → Claude Code plugin → runtime extensions) with entry requirements and stability notes.
- Maps each persona in `docs/onboarding/personas.md` to its ladder layer so CTAs reflect the appropriate entry point.
- Adds a no-runtime-required callout block to the README `## Get Started In 5 Minutes` section so the adoption model is visible before the install steps.

Closes [[347-docs-product-define-specorator-product-ladder]].

## Test plan

- [x] `npm run check:frontmatter` passes
- [x] `npm run check:links` passes
- [x] `npm run check:specs` passes
- [x] All three changed files reviewed for consistency with `docs/specorator-product/tech.md#runtime-and-plugin-boundaries` (same four-layer model, consistent language)

🤖 Generated with [Claude Code](https://claude.com/claude-code)
