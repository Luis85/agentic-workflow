---
number: 100
kind: pull-request
type: pull-request
type_locked: false
title: "fix(scripts): gate unresolved done clarifications"
aliases:
  - "fix(scripts): gate unresolved done clarifications"
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/100
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-05-01T09:26:22Z
updated_at: 2026-05-01T09:44:30Z
closed_at: 2026-05-01T09:44:29Z
comments_count: 0
events_count: 5
locked: false
feature_slug: null
stage: null
roadmap_status: cancelled
draft: false
merged: true
merged_at: 2026-05-01T09:44:29Z
merge_commit_sha: f76aacc760f968a7a0ae349928b578b5f471be4e
base_ref: main
head_ref: fix/clarification-quality-gate
review_count: 0
review_comments_count: 0
commit_count: 1
changed_files: 6
additions: 77
deletions: 1
tags:
  - kind/pull-request
  - type/pull-request
  - status/cancelled
---

Source: https://github.com/Luis85/agentic-workflow/pull/100

## Summary
- count only unresolved `- [ ]` clarification checklist items in quality metrics
- fail workflow-state validation when `status: done` still has unresolved clarifications
- document that active workflows keep unresolved clarifications as advisory signals

## Verification
- `npm run test:scripts`
- `npm run check:specs`
- `npm run quality:metrics -- --json`
- `npm run check:script-docs`
- `npm run verify`

## Notes
- Active v0.3/v0.4/v0.5/v0.6 workflow clarifications remain advisory and do not fail verify.
- Resolved `[x]` clarification history remains in artifacts but no longer appears as an active quality signal.
