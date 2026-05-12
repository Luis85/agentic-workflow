---
number: 374
kind: pull-request
type: pull-request
type_locked: false
title: "fix(site): resolve product page asset paths"
aliases:
  - "fix(site): resolve product page asset paths"
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/374
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-05-08T12:37:03Z
updated_at: 2026-05-08T13:59:43Z
closed_at: 2026-05-08T13:59:40Z
comments_count: 0
events_count: 0
locked: false
feature_slug: null
stage: null
roadmap_status: planned
draft: false
merged: true
merged_at: 2026-05-08T13:59:40Z
merge_commit_sha: e8debfb18c1a330651c007ce5462b969481f3c65
base_ref: develop
head_ref: fix/product-page-assets
review_count: 4
review_comments_count: 4
commit_count: 3
changed_files: 8
additions: 122
deletions: 8
tags:
  - kind/pull-request
  - type/pull-request
  - status/planned
---

Source: https://github.com/Luis85/agentic-workflow/pull/374

## Summary
- Fix product-page static asset URLs by deriving component asset paths from the configured Astro/GitHub Pages base instead of the current route path.
- Add explicit SVG and legacy favicon declarations plus a committed `favicon.ico` fallback.
- Polish the landing hero with the existing workflow visual, stronger Specorator positioning copy, and a secondary README CTA.
- Add regression assertions for favicon, mark, workflow-image paths, and route-independent site-base usage.

## Verification
- `npm run test:scripts -- sites-landing-section sites-build sites-axe`
- `npm run verify`
- Astro preview HTTP check returned 200 for `/agentic-workflow/`, `/agentic-workflow/assets/specorator-mark.svg`, `/agentic-workflow/assets/specorator-workflow.svg`, `/agentic-workflow/assets/favicon.svg`, and `/agentic-workflow/favicon.ico`.

## Review response
- Addressed Codex review feedback in `7c64804`: assets and the header brand link now use the configured site base, not `Astro.url.pathname`.

## Notes
- The verify run still emits existing content-loader warnings about older workflow-state/ADR status values; the gate completed successfully.
- No deployment was performed from this branch.
