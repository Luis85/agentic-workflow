---
number: 40
kind: pull-request
type: pull-request
type_locked: false
title: Add project scaffolding track
aliases:
  - Add project scaffolding track
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/40
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-04-28T19:44:52Z
updated_at: 2026-04-28T19:51:03Z
closed_at: 2026-04-28T19:51:01Z
comments_count: 0
events_count: 3
locked: false
feature_slug: null
stage: null
roadmap_status: cancelled
draft: false
merged: true
merged_at: 2026-04-28T19:51:01Z
merge_commit_sha: b05bb292153f6b0941b884eb192dd6636ff332df
base_ref: main
head_ref: feat/project-scaffolding
review_count: 0
review_comments_count: 0
commit_count: 1
changed_files: 27
additions: 1000
deletions: 8
tags:
  - kind/pull-request
  - type/pull-request
  - status/cancelled
---

Source: https://github.com/Luis85/agentic-workflow/pull/40

## Summary
- Add the Project Scaffolding Track for source-led template adoption from existing folders or Markdown documentation.
- Add `project-scaffolder`, `/scaffold:*` commands, the `project-scaffolding` conductor skill, and scaffolding artifact templates.
- Document the new track in the workflow docs, sink, README, command inventories, and ADR-0011.

## Verification
- `npm run verify`

## Linked artifacts
- ADR-0011: `docs/adr/0011-add-project-scaffolding-track.md`

## Known limitations
- The track produces reviewable drafts and promotion checklists; applying those drafts to canonical steering/spec/project files remains a human-reviewed follow-up step.
