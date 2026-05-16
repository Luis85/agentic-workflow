---
title: "EXAMPLE — Goal State — atlas-daily-brief"
description: "EXAMPLE — do not consume. Worked goal-state.md for the daily-brief narrative in docs/examples/daily-brief.md."
example: true
slug: atlas-daily-brief
intent: "Keep me oriented across project Atlas every morning so I know the day's top three actions."
mode: recurring
cadence: daily
status: active
current_phase: review
iteration: 1
act_gate: always
created_at: 2026-01-14T16-00-00Z
updated_at: 2026-01-15T08-00-00Z
---

# Goal — atlas-daily-brief

> **EXAMPLE — do not consume.** This file is a worked example referenced from [`../../docs/examples/daily-brief.md`](../../docs/examples/daily-brief.md).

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

## History

| iteration | started_at | ended_at | outcome |
|---|---|---|---|
| 1 | 2026-01-15T07-30-00Z | 2026-01-15T07-55-00Z | continue |
