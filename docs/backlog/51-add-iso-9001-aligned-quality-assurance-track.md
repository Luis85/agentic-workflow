---
number: 51
kind: pull-request
type: pull-request
type_locked: false
title: Add ISO 9001-aligned quality assurance track
aliases:
  - Add ISO 9001-aligned quality assurance track
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/51
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-04-28T20:46:33Z
updated_at: 2026-04-28T20:53:05Z
closed_at: 2026-04-28T20:53:03Z
comments_count: 0
events_count: 3
locked: false
feature_slug: null
stage: null
roadmap_status: cancelled
draft: false
merged: true
merged_at: 2026-04-28T20:53:03Z
merge_commit_sha: 51307a034bd63e8d217442b7fa89570c9005d155
base_ref: main
head_ref: feat/quality-assurance-workflow
review_count: 0
review_comments_count: 0
commit_count: 1
changed_files: 35
additions: 1201
deletions: 3
tags:
  - kind/pull-request
  - type/pull-request
  - status/cancelled
---

Source: https://github.com/Luis85/agentic-workflow/pull/51

## Summary
- Add an opt-in Quality Assurance Track with `/quality:start`, `/quality:plan`, `/quality:check`, `/quality:review`, and `/quality:improve`.
- Add the `quality-assurance` skill for ISO 9001-aligned readiness review, checklist execution, readiness verdicts, and corrective actions.
- Add QA templates for state, plan, evidence checklist, review report, and improvement plan.
- Update Specorator docs, workflow overview, README, docs hub, sink, AGENTS, skill catalog, and generated command inventories.
- Add traceable lifecycle artifacts under `specs/quality-assurance-workflow/`.

## Verification
- `npm run check:commands`
- `npm run check:specs`
- `npm run check:traceability`
- `npm run check:links`
- `npm run verify`

## Traceability
- Owns `T-QAW-001` through `T-QAW-005` in `specs/quality-assurance-workflow/tasks.md`.
- Requirements and RTM live under `specs/quality-assurance-workflow/`.

## Notes
- The track is ISO 9001-aligned for readiness and evidence gathering. It explicitly does not claim certification or replace an accredited auditor.
- ISO baseline was checked against official ISO pages on 2026-04-28: ISO 9001:2015 remains the current published requirements edition, with ISO/FDIS 9001 under development.
