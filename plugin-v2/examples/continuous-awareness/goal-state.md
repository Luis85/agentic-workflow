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

The compliance officer needs continuous orientation on regulatory changes in jurisdiction Y so the firm can respond to material shifts without surveillance fatigue. The loop runs weekly, surfaces what changed in the last week and what's on the next four weeks' calendar, and proposes internal escalations for the human to accept, defer, or reject. No external action is ever taken by the loop itself.

## Constraints

- No automated outbound communications — no filings, no subscriptions, no public commentary by the loop itself.
- Source scope is jurisdiction Y only — adjacent jurisdictions are out of scope.
- The loop reads and reports; humans decide and act.
- Brief must be readable in under 5 minutes.

## Acceptance Criteria

This is a recurring goal with no terminal closure expected. Per-iteration criteria are recorded here and re-applied each Monday.

1. Each working Monday, `brief.md` is fresh — timestamp within the last 7 days of generation — and at least one named "what's on the calendar" item is present.
2. Every claim in the brief cites at least one underlying observation by file and signal index; no unsourced assertions.
3. Items not yet decided on by the human roll forward into the next iteration's `watching` section so they are not silently dropped.

## Mode & Cadence

- **Mode:** recurring
- **Cadence:** weekly Monday 07:00 local, plus on-demand
- **Stop condition:** the user marks the goal paused, cancelled, or amended; or the firm's regulated activity in jurisdiction Y ceases.

## Observe Sources

| id | type | target |
|---|---|---|
| src-regulator-feed | feed | `regulator-y.gov/rulemaking-feed` + `regulator-y.gov/enforcement-actions` |
| src-committee-calendar | feed | `parliament-y.gov/committee-calendar` (sector-tagged items) |
| src-trade-press | feed | curated RSS for outlets A and B (sector beat) |
| src-prior-brief | document | the prior week's `brief.md` (empty on iteration 1) |

## Act Gate Policy

- **Default gate:** never
- **Reversible actions:** human-decide; the loop never executes a decision automatically. Every proposed escalation is recorded in the brief; the human's disposition is what closes it.
- **Irreversible actions:** never reached — there are no actions in scope.
- **Escalation contact:** head of compliance.

## Health

- **Iteration count:** 0 of 25 (default `max_iterations`)
- **Consecutive rejects:** 0 of 3 (default `max_consecutive_rejects`)
- **Failed acts (lifetime):** 0 of 5 (default `max_failed_acts`)
- **Hard-stop status:** healthy

## History

| iteration | phase | started_at | ended_at | outcome | artifact |
|---|---|---|---|---|---|
| 1 | observe | 2026-05-04T07:00:00Z | 2026-05-04T07:25:00Z | observations captured across 3 sources (prior-brief empty) | [observations/2026-05-04T07-00-00--regulator-feed.md](observations/2026-05-04T07-00-00--regulator-feed.md), `observations/2026-05-04T07-00-00--committee-calendar.md`, `observations/2026-05-04T07-00-00--trade-press.md` |
| 1 | orient | 2026-05-04T07:25:00Z | 2026-05-04T07:40:00Z | orientation refreshed (first running synthesis baseline) | orientation.md |
| 1 | decide | 2026-05-04T07:40:00Z | 2026-05-04T07:50:00Z | 3-item proposed-escalation set; all gated `human-decide` | decisions.md#ds-iter1-2026-05-04T07-50-00 |
| 1 | brief | 2026-05-04T07:50:00Z | 2026-05-04T07:55:00Z | brief.md rendered from orientation + decision set; archived to archive/brief/2026-05-04.md | `brief.md` |
| 1 | act | 2026-05-04T07:55:00Z | 2026-05-04T08:00:00Z | no loop action — human dispositions recorded in brief.md `## Decisions taken` | `actions/iter-1/a-2.md` |
| 1 | review | 2026-05-04T08:00:00Z | 2026-05-04T08:00:30Z | continue | reviews/2026-05-04T08-00-00.md |
| 2 | observe | _(scheduled 2026-05-11T07:00:00Z)_ | _(scheduled)_ | _pending — prior-brief observer now has iteration-1 brief to read_ | _pending_ |

This goal has `act_gate: never`. No actor is dispatched against any decision; the `act` row above records the human's brief-disposition step as the loop's "no-op act phase". The orchestrator records each iteration's human dispositions back into the brief and rolls deferred items into the next iteration's `watching` section.
