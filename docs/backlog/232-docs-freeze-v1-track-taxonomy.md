---
number: 232
kind: pull-request
type: pull-request
type_locked: false
title: "docs: freeze v1 track taxonomy"
aliases:
  - "docs: freeze v1 track taxonomy"
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/232
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-05-02T15:52:33Z
updated_at: 2026-05-02T19:14:28Z
closed_at: 2026-05-02T19:14:27Z
comments_count: 0
events_count: 4
locked: false
feature_slug: null
stage: null
roadmap_status: cancelled
draft: false
merged: true
merged_at: 2026-05-02T19:14:27Z
merge_commit_sha: 9e174843bc64bd46bcae0eb34208434ed62737b9
base_ref: main
head_ref: docs/track-freeze-v1
review_count: 0
review_comments_count: 0
commit_count: 1
changed_files: 12
additions: 208
deletions: 28
tags:
  - kind/pull-request
  - type/pull-request
  - status/cancelled
---

Source: https://github.com/Luis85/agentic-workflow/pull/232

## Summary

- Add ADR-0026 as the canonical v1.0 workflow track taxonomy: lifecycle plus 11 opt-in/companion tracks.
- Reconcile track-count language across `AGENTS.md`, `CLAUDE.md`, README, `docs/specorator.md`, `.claude/skills/README.md`, the docs hub/repo map, product steering, and the public page.
- Resolve `CLAR-V06-002` in `specs/version-0-6-plan/workflow-state.md`: agentic security is a QA/reviewer extension, not a new state-bearing track.

Closes [[192-chore-p2-track-count-freeze-adr-before-v1-0-12-tracks-docs]].
Refs [[195-chore-p2-v0-6-scope-cut-decision-protect-v1-0-timeline]].
Refs [[196-chore-p2-triage-12-unresolved-clar-items-cons-v05-v06-v08]].

## Verification

- `npm run check:content`
- `npm run check:workflow`
- `npm run verify:changed`
- `npm run check:token-budget`
- `npm run verify`

## Notes

`CLAR-V06-001` and `CLAR-V06-003` remain open human/product decisions. This PR only resolves the track-count freeze and `CLAR-V06-002`.
