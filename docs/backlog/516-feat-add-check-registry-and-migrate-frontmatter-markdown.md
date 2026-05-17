---
number: 516
kind: pull-request
type: pull-request
type_locked: false
title: "feat: add Check registry and migrate frontmatter/markdown-link checks"
aliases:
  - "feat: add Check registry and migrate frontmatter/markdown-link checks"
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/516
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-05-14T14:54:25Z
updated_at: 2026-05-14T16:37:35Z
closed_at: 2026-05-14T16:37:33Z
comments_count: 0
events_count: 0
locked: false
feature_slug: null
stage: null
roadmap_status: shipped
draft: false
merged: true
merged_at: 2026-05-14T16:37:33Z
merge_commit_sha: 04259ca36da39edc5c5e8be9fefc722e3d0ec78d
base_ref: develop
head_ref: feat/issue-377-check-runner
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

Source: https://github.com/Luis85/agentic-workflow/pull/516

## Summary
- Introduces `Check` interface (`id`, `match(file): boolean`, `run(ctx): Promise<Diagnostic[]>`) in `scripts/lib/check-contract.ts`
- Adds `registry: Check[]` + `registerCheck()` to `scripts/lib/tasks.ts` — all 5 existing exports preserved
- Rewrites `scripts/lib/changed-checks.ts` to derive run-set from registry (no hardcoded paths)
- Migrates `check-frontmatter.ts` and `check-markdown-links.ts` as first 2 live adapters
- CLI entry-point guard prevents side-effects when imported by registry consumers

## Triage
- **Type:** enhancement / refactor
- **Priority:** normal (Wave 3 of issue [[377-arch-deepening-opportunities-in-scripts-and-sites]])

Partial implementation of [[377-arch-deepening-opportunities-in-scripts-and-sites]] (Wave 3 — check-runner seam)

🤖 Resolved via `/issue:tackle 377` Wave 3
