---
number: 380
kind: pull-request
type: pull-request
type_locked: false
title: "test: remove script-doc warning noise"
aliases:
  - "test: remove script-doc warning noise"
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/380
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-05-08T15:57:03Z
updated_at: 2026-05-08T16:15:14Z
closed_at: 2026-05-08T16:15:12Z
comments_count: 0
events_count: 0
locked: false
feature_slug: null
stage: null
roadmap_status: planned
draft: false
merged: true
merged_at: 2026-05-08T16:15:12Z
merge_commit_sha: 3c0f75f10843f7fdc8f8a91dcb372bc3665765dd
base_ref: develop
head_ref: fix/script-doc-warnings
review_count: null
review_comments_count: null
commit_count: null
changed_files: 1
additions: 1
deletions: 2
tags:
  - kind/pull-request
  - type/pull-request
  - status/planned
---

Source: https://github.com/Luis85/agentic-workflow/pull/380

## Summary
- Replace Windows `npx astro build` test spawns with a shared direct Astro CLI helper so Node does not emit DEP0190 warnings.
- Capture intentionally exercised Astro product-page stderr diagnostics inside tests instead of leaking them into `npm run verify` output.

Fixes [[358-remove-actionable-warnings-from-script-doc-verification]].
Links back to [[292-block-feature-work-until-quality-tooling-is-debt-free]].

## Verification
- `npm run check:script-docs`
- `npm run typecheck:scripts`
- `npm run test:scripts -- tests/scripts/sites-feature-tracker.test.ts tests/scripts/sites-info-hub-section.test.ts tests/scripts/sites-build.test.ts`
- `npm run verify`

## Known Limitations
- No intentionally tolerated warning remains for this issue, so no follow-up warning issue was opened.
