---
title: "EXAMPLE — Goal State — jurisdiction-y-regulatory-monitor"
description: "EXAMPLE — do not consume. Worked goal-state.md for the continuous-awareness narrative in docs/examples/continuous-awareness.md."
example: true
slug: jurisdiction-y-regulatory-monitor
aliases:
  - "Keep me oriented on regulatory changes in jurisdiction Y so I know when a meaningful shift happens."
intent: "Keep me oriented on regulatory changes in jurisdiction Y so I know when a meaningful shift happens and what response — if any — to escalate internally."
constraints:
  - No automated outbound communications — no filings, no subscriptions, no public commentary by the loop itself.
  - Source scope is jurisdiction Y only — adjacent jurisdictions are out of scope.
  - The loop reads and reports; humans decide and act.
  - Brief must be readable in under 5 minutes.
acceptance_criteria:
  - Each working Monday, `brief.md` is fresh — timestamp within the last 7 days of generation — and at least one named "what's on the calendar" item is present.
  - Every claim in the brief cites at least one underlying observation by file and signal index; no unsourced assertions.
  - Items not yet decided on by the human roll forward into the next iteration's `watching` section so they are not silently dropped.
mode: recurring
cadence: "weekly Monday 07:00 local, plus on-demand"
observe_sources:
  - id: src-regulator-feed
    type: feed
    target: "regulator-y.gov/rulemaking-feed + regulator-y.gov/enforcement-actions"
  - id: src-committee-calendar
    type: feed
    target: "parliament-y.gov/committee-calendar (sector-tagged items)"
  - id: src-trade-press
    type: feed
    target: "curated RSS for outlets A and B (sector beat)"
  - id: src-prior-brief
    type: document
    target: "the prior week's brief.md (empty on iteration 1)"
act_gate: never
status: active
current_phase: review
iteration: 1
goal_signed_off: true
escalation_contact: head of compliance
parallel_observe: true
parallel_act: false
last_review: reviews/2026-05-04T08-00-00.md
created_at: 2026-05-01T15:00:00Z
updated_at: 2026-05-04T08:00:00Z
tags:
  - goal-loop/artifact/goal-state
  - goal-loop/status/active
  - goal-loop/phase/review
---

# Goal — jurisdiction-y-regulatory-monitor

> [!warning] Example only — do not consume
> This file is a worked example referenced from [`../../docs/examples/continuous-awareness.md`](../../docs/examples/continuous-awareness.md). Do not point a live orchestrator at this file.

Canonical state for this goal. Owned by `goal-orchestrator`. Other agents read; only the orchestrator writes here.

## Intent

Continuous orientation on regulatory changes in jurisdiction Y so the firm responds to material shifts without surveillance fatigue. Weekly brief; no external action by the loop.

## Constraints

- No automated outbound communications — no filings, no subscriptions, no public commentary by the loop.
- Source scope is jurisdiction Y only.
- Brief must be readable in under 5 minutes.

## Acceptance Criteria

Recurring; per-iteration criteria re-apply each Monday.

1. Each working Monday `brief.md` is fresh (timestamp within 7 days) with ≥ 1 named "what's on the calendar" item.
2. Every claim cites ≥ 1 observation by file + signal index.
3. Undecided items roll forward into the next iteration's `watching` section.

## Mode & Cadence

- **Mode:** recurring
- **Cadence:** weekly Monday 07:00 local, plus on-demand
- **Stop condition:** goal paused / cancelled / amended, or regulated activity in jurisdiction Y ceases.

## Observe Sources

| id | type | target |
|---|---|---|
| src-regulator-feed | feed | `regulator-y.gov/rulemaking-feed` + `/enforcement-actions` |
| src-committee-calendar | feed | `parliament-y.gov/committee-calendar` (sector-tagged) |
| src-trade-press | feed | curated RSS for outlets A and B (sector beat) |
| src-prior-brief | document | prior week's `brief.md` (empty on iteration 1) |

## Act Gate Policy

- **Default gate:** never. The loop reads and reports; humans decide.
- **Irreversible actions:** out of scope.
- **Escalation contact:** head of compliance.

## Health

- **Iteration count:** 1 of 25; **Consecutive rejects:** 0 of 3; **Failed acts:** 0 of 5
- **Hard-stop status:** healthy

## History

| iteration | phase | started_at | ended_at | outcome | artifact |
|---|---|---|---|---|---|
| 1 | observe | 2026-05-04T07:00:00Z | 2026-05-04T07:25:00Z | 3 sources captured | [observations/2026-05-04T07-00-00--_index.md](observations/2026-05-04T07-00-00--_index.md) |
| 1 | orient | 2026-05-04T07:25:00Z | 2026-05-04T07:40:00Z | first synthesis baseline | orientation.md |
| 1 | decide | 2026-05-04T07:40:00Z | 2026-05-04T07:50:00Z | 3 escalations proposed, all `human-decide` | decisions.md#ds-iter1-2026-05-04T07-50-00 |
| 1 | brief | 2026-05-04T07:50:00Z | 2026-05-04T07:55:00Z | rendered + archived | `brief.md` |
| 1 | act | 2026-05-04T07:55:00Z | 2026-05-04T08:00:00Z | no loop action; human dispositions in `brief.md` | [actions/iter-1/a-2.md](actions/iter-1/a-2.md) |
| 1 | review | 2026-05-04T08:00:00Z | 2026-05-04T08:00:30Z | continue | reviews/2026-05-04T08-00-00.md |
| 2 | observe | _(scheduled 2026-05-11T07:00:00Z)_ | _pending_ | _pending — prior-brief observer now reads iteration-1 brief_ | _pending_ |

`act_gate: never` — the `act` row records the human's brief-disposition step. Deferred items roll into the next iteration's `watching` section.
