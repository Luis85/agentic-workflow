---
title: "EXAMPLE — Goal State — atlas-daily-brief"
description: "EXAMPLE — do not consume. Worked goal-state.md for the daily-brief narrative in docs/examples/daily-brief.md."
example: true
slug: atlas-daily-brief
aliases:
  - "Keep me oriented across project Atlas every morning so I know the day's top three actions."
intent: "Keep me oriented across project Atlas every morning so I know the day's top three actions."
constraints:
  - No actions taken without the human approving each one.
  - Brief must be readable in under 60 seconds — bias to brevity over completeness.
  - No surveillance of private messages or 1:1 channels; project-public surfaces only.
  - Each "recommended today" item must trace to an observed change.
acceptance_criteria:
  - Each working morning, `brief.md` is fresh (timestamp within the last 24 hours).
  - The brief lists at most three "recommended today" items, each tied to an observed change.
  - Items not yet acted on roll forward in a "watching" section so they are not silently dropped.
mode: recurring
cadence: daily 07:30 local
observe_sources:
  - id: src-repo
    type: repo
    target: "the Atlas repository — recent commits, PR list, open issues"
  - id: src-tracker
    type: api
    target: "the issue tracker filtered to project Atlas"
  - id: src-changelog
    type: document
    target: "atlas/CHANGELOG.md (unreleased section)"
  - id: src-prior-brief
    type: document
    target: "goals/atlas-daily-brief/brief.md from the prior run"
act_gate: always
status: active
current_phase: review
iteration: 1
goal_signed_off: true
escalation_contact: human owner of project Atlas
parallel_observe: true
last_review: reviews/2026-01-15T07-55-00.md
created_at: 2026-01-14T16:00:00Z
updated_at: 2026-01-15T08:00:00Z
tags:
  - goal-loop/artifact/goal-state
  - goal-loop/status/active
  - goal-loop/phase/review
---

# Goal — atlas-daily-brief

> [!warning] Example only — do not consume
> This file is a worked example referenced from [`../../docs/examples/daily-brief.md`](../../docs/examples/daily-brief.md). Do not point a live orchestrator at this file.

Canonical state for this goal. Owned by `goal-orchestrator`. Other agents read; only the orchestrator writes here.

## Intent

Produce a scannable daily brief for project Atlas. Each working morning, summarise what changed since yesterday, surface the most important risks and openings, and recommend at most three actions for the day. The brief is advisory — the human acts. The goal closes only when the human pauses or cancels it, or when project Atlas itself closes.

## Constraints

- No actions taken without the human approving each one.
- Brief must be readable in under 60 seconds — bias to brevity over completeness.
- No surveillance of private messages or 1:1 channels; project-public surfaces only.
- Each "recommended today" item must trace to an observed change.

## Acceptance Criteria

Each item must be falsifiable — an outside observer can verify met or unmet.

1. Each working morning, `brief.md` is fresh (timestamp within the last 24 hours).
2. The brief lists at most three "recommended today" items, each tied to an observed change.
3. Items not yet acted on roll forward in a "watching" section so they are not silently dropped.

## Mode & Cadence

- **Mode:** recurring
- **Cadence:** daily at 07:30 local; on-demand re-run allowed
- **Stop condition:** human pauses the goal (`status: paused`) or cancels it (`status: cancelled`), or project Atlas itself wraps up.

## Observe Sources

| id | type | target |
|---|---|---|
| src-repo | repo | the Atlas repository — recent commits, PR list, open issues |
| src-tracker | api | the issue tracker filtered to project Atlas |
| src-changelog | document | `atlas/CHANGELOG.md` (unreleased section) |
| src-prior-brief | document | `goals/atlas-daily-brief/brief.md` from the prior run |

## Act Gate Policy

- **Default gate:** always
- **Reversible actions:** human-approve (the brief is advisory; auto-approval is rarely appropriate when the loop runs unattended).
- **Irreversible actions:** human-approve (non-negotiable).
- **Escalation contact:** human owner of project Atlas.

## Health

- **Iteration count:** 0 of 25 (default `max_iterations`)
- **Consecutive rejects:** 0 of 3 (default `max_consecutive_rejects`)
- **Failed acts (lifetime):** 0 of 5 (default `max_failed_acts`)
- **Hard-stop status:** healthy

## History

| iteration | phase | started_at | ended_at | outcome | artifact |
|---|---|---|---|---|---|
| 1 | observe | 2026-01-15T07:30:00Z | 2026-01-15T07:35:00Z | 4 parallel observers captured signals | observations/2026-01-15T07-30-00--repo.md, observations/2026-01-15T07-30-00--tracker.md, observations/2026-01-15T07-30-00--changelog.md, observations/2026-01-15T07-30-00--prior-brief.md |
| 1 | orient | 2026-01-15T07:35:00Z | 2026-01-15T07:40:00Z | orientation refreshed | orientation.md |
| 1 | decide | 2026-01-15T07:40:00Z | 2026-01-15T07:45:00Z | 3-item decision set proposed | decisions.md#ds-iter1-2026-01-15T07-45-00 |
| 1 | act | 2026-01-15T07:45:00Z | 2026-01-15T07:50:00Z | brief rendered; advisory mode | brief.md, brief-2026-01-15.md |
| 1 | review | 2026-01-15T07:50:00Z | 2026-01-15T07:55:00Z | continue | reviews/2026-01-15T07-55-00.md |
