---
number: 378
kind: pull-request
type: pull-request
type_locked: false
title: "docs: define Astro product site vision"
aliases:
  - "docs: define Astro product site vision"
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/378
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-05-08T14:57:52Z
updated_at: 2026-05-08T15:45:28Z
closed_at: 2026-05-08T15:45:26Z
comments_count: 0
events_count: 0
locked: false
feature_slug: null
stage: null
roadmap_status: planned
draft: false
merged: true
merged_at: 2026-05-08T15:45:26Z
merge_commit_sha: 688d86f6a17a0db179978aeaf417d664e56988f3
base_ref: develop
head_ref: docs/issue-364-product-site-vision
review_count: null
review_comments_count: null
commit_count: null
changed_files: 4
additions: 208
deletions: 9
tags:
  - kind/pull-request
  - type/pull-request
  - status/planned
---

Source: https://github.com/Luis85/agentic-workflow/pull/378

## Summary

- Add `docs/specorator-product/site-vision.md` as the canonical product-site vision artifact for the repo-driven Astro website.
- Define audiences, conversion goals, route-level IA, source-of-truth mappings, offline/fork behavior, quality constraints, success metrics, and follow-up slices.
- Update product/docs indexes and mark local issue [[364-define-astro-product-site-vision-for-a-repo-driven]] acceptance criteria with evidence links.

Closes [[364-define-astro-product-site-vision-for-a-repo-driven]].

## Verification

- `npm --prefix sites ci`
- `npm run check:fast`
- `npm run verify:changed`
- `npm run verify`

## Notes

- This PR intentionally does not implement new Astro routes or UI. It records the product direction and follow-up breakdown before code changes begin.
