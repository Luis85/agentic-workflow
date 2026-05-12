---
number: 365
kind: pull-request
type: pull-request
type_locked: false
title: "docs: mirror Astro site vision issue"
aliases:
  - "docs: mirror Astro site vision issue"
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/365
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-05-08T10:30:23Z
updated_at: 2026-05-08T12:17:54Z
closed_at: 2026-05-08T12:17:51Z
comments_count: 0
events_count: 3
locked: false
feature_slug: null
stage: null
roadmap_status: cancelled
draft: false
merged: true
merged_at: 2026-05-08T12:17:51Z
merge_commit_sha: 336bf9bd02f130fc5ff3ca41869d982d2ecfbf7f
base_ref: develop
head_ref: docs/mirror-astro-site-vision
review_count: 0
review_comments_count: 0
commit_count: 2
changed_files: 1
additions: 80
deletions: 0
tags:
  - kind/pull-request
  - type/pull-request
  - status/cancelled
---

Source: https://github.com/Luis85/agentic-workflow/pull/365

## Summary

- Add `issues/364-astro-product-site-vision.md` as the local mirror for GitHub issue [[364-define-astro-product-site-vision-for-a-repo-driven]].
- Capture the Astro product-site vision, candidate information architecture, acceptance criteria, links, and changelog for tracker consumption.

## Verification

- `npm ci`
- `npm run check:issues` (passes with existing unrelated warnings for specs without linked issues)
- `npm run verify`

## Links

- Closes/links: [[364-define-astro-product-site-vision-for-a-repo-driven]]
- Builds on: [[335-migrate-product-page-to-astro-automated-repo-driven-content]]

## Known limitations

- This PR only mirrors the issue record. It does not start the future spec or implement Astro site changes.
