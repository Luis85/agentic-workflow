---
number: 76
kind: pull-request
type: pull-request
type_locked: false
title: "feat(quality): add agent-aware KPI status hooks"
aliases:
  - "feat(quality): add agent-aware KPI status hooks"
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/76
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-04-28T23:19:10Z
updated_at: 2026-04-28T23:26:08Z
closed_at: 2026-04-28T23:26:06Z
comments_count: 0
events_count: 3
locked: false
feature_slug: null
stage: null
roadmap_status: cancelled
draft: false
merged: true
merged_at: 2026-04-28T23:26:06Z
merge_commit_sha: ae686ffe3cc55cca78faa77b7949591dbb5814d5
base_ref: main
head_ref: feat/quality-agent-awareness
review_count: 2
review_comments_count: 2
commit_count: 3
changed_files: 19
additions: 142
deletions: 25
tags:
  - kind/pull-request
  - type/pull-request
  - status/cancelled
---

Source: https://github.com/Luis85/agentic-workflow/pull/76

## Summary
- Add `/quality:status` as the workflow-native command for deterministic quality KPI, maturity, and trend reporting.
- Wire quality metrics guidance into orchestrator, QA, reviewer, release-manager, retrospective, project-manager, roadmap-manager, and portfolio-manager agent prompts.
- Update command inventories, quality docs, the quality-metrics skill, and v0.4 implementation notes so agents know when to request/save/compare KPI evidence.

## Verification
- `npm run check:commands`
- `npm run check:workflow-docs`
- `npm run check:frontmatter`
- `npm ci`
- `npm run verify`

## Traceability
- `REQ-V04-003`, `REQ-V04-004`, `REQ-V04-009`
- `T-V04-005`

## Known limitations
- This makes agents aware of quality metrics through command and prompt guidance; it does not add automatic scheduled reporting or mandatory release thresholds.
- Agents without Bash still need the user or orchestrator to provide `/quality:status --json` output.
