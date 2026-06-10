---
number: 518
kind: pull-request
type: pull-request
type_locked: false
title: "refactor: extract shared parseFrontmatter for Astro content loaders"
aliases:
  - "refactor: extract shared parseFrontmatter for Astro content loaders"
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/518
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-05-14T14:54:37Z
updated_at: 2026-05-14T15:31:57Z
closed_at: 2026-05-14T15:31:55Z
comments_count: 0
events_count: 0
locked: false
feature_slug: null
stage: null
roadmap_status: shipped
draft: false
merged: true
merged_at: 2026-05-14T15:31:55Z
merge_commit_sha: e861f6846fcab071c4028fdd6786017e8a6be97d
base_ref: develop
head_ref: refactor/issue-377-sites-loader
review_count: null
review_comments_count: null
commit_count: null
changed_files: null
additions: null
deletions: null
tags:
  - kind/pull-request
  - type/pull-request
  - status/shipped
---

Source: https://github.com/Luis85/agentic-workflow/pull/518

## Summary
- Creates `sites/src/content/loaders/parse-frontmatter.ts` — self-contained, no `scripts/lib` imports
- Consolidates inline `parseFrontmatter` from `adr-loader.ts`, `glossary-loader.ts`, `feature-tracker.ts`, `workflow-states-loader.ts`
- Superset signature: `parseFrontmatter(text, { stripInlineComments? }): { frontmatter, body } | null`
- Astro build green; 529 tests passed

## Known gaps (follow-up)
- `user-manuals-loader.ts` still has its own inline `parseFrontmatter` (tracked as follow-up F-03)
- Unit tests for `parse-frontmatter.ts` in isolation (follow-up F-02)

## Triage
- **Type:** refactor
- **Priority:** normal (Wave 3 of issue [[377-arch-deepening-opportunities-in-scripts-and-sites]])

Partial implementation of [[377-arch-deepening-opportunities-in-scripts-and-sites]] (Wave 3 — sites content-loader dedup)

🤖 Resolved via `/issue:tackle 377` Wave 3
