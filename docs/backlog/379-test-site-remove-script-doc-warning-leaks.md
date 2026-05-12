---
number: 379
kind: pull-request
type: pull-request
type_locked: false
title: "test(site): remove script-doc warning leaks"
aliases:
  - "test(site): remove script-doc warning leaks"
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/379
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-05-08T15:02:34Z
updated_at: 2026-05-08T16:08:51Z
closed_at: 2026-05-08T16:08:49Z
comments_count: 0
events_count: 0
locked: false
feature_slug: null
stage: null
roadmap_status: planned
draft: false
merged: true
merged_at: 2026-05-08T16:08:49Z
merge_commit_sha: de159e484e991d94e6d990bee7dc6af2876a35c3
base_ref: develop
head_ref: fix/issue-358-script-doc-warnings
review_count: null
review_comments_count: null
commit_count: null
changed_files: 10
additions: 37
deletions: 81
tags:
  - kind/pull-request
  - type/pull-request
  - status/planned
---

Source: https://github.com/Luis85/agentic-workflow/pull/379

## Summary

- Replaces Windows `shell: true` Astro build invocations in site tests with a shared `npm exec --no -- astro build` helper, avoiding Node DEP0190 warning leaks during `npm run verify`.
- Keeps intentionally-triggered product-page diagnostics captured inside tests instead of echoing them to stderr.
- Confirms `check:script-docs` remains clean on a fresh installed worktree.

Closes [[358-remove-actionable-warnings-from-script-doc-verification]].
Links [[292-block-feature-work-until-quality-tooling-is-debt-free]].

## Verification

- `npm run typecheck:scripts`
- `npm run test:scripts -- tests/scripts/sites-build.test.ts tests/scripts/sites-info-hub-section.test.ts tests/scripts/sites-feature-tracker.test.ts tests/scripts/sites-landing-section.test.ts tests/scripts/sites-product-tour-section.test.ts tests/scripts/sites-tracker-section.test.ts tests/scripts/sites-filter-island.test.ts tests/scripts/sites-page-weight.test.ts tests/scripts/sites-axe.test.ts`
- `npm run verify`
- `npm run check:script-docs`
- `git diff --check`
- `git status --short` confirmed no tracked generated-output drift after verification

## Known Limitations

- TypeDoc still prints informational `[info]` lines during `check:script-docs`; no actionable warnings remain.
