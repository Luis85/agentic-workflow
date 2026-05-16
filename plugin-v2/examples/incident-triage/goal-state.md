---
title: "EXAMPLE — Goal State — inc-2026-01-15-checkout"
description: "EXAMPLE — do not consume. Worked goal-state.md for the incident-triage narrative in docs/examples/incident-triage.md."
example: true
slug: inc-2026-01-15-checkout
aliases:
  - "Restore checkout error rate below 0.5 percent and confirm baseline for thirty consecutive minutes."
intent: "Restore checkout error rate below 0.5 percent and confirm baseline for thirty consecutive minutes."
constraints:
  - No schema changes during the incident.
  - No destructive deletes.
  - Escalate to a human commander if error rate exceeds 10% or duration passes 45 minutes.
  - Only runbook-codified actions may run under the auto gate; anything else needs human approval.
acceptance_criteria:
  - Checkout error rate < 0.5% for 30 consecutive minutes on the production dashboard.
  - Root cause identified and recorded — at least a working hypothesis supported by signals.
  - Follow-up issue filed describing the failure mode and at least one action to make recurrence less likely.
mode: recurring
cadence: continuous-until-close
observe_sources:
  - id: src-metrics
    type: dataset
    target: "dashboards/checkout-error-rate (production, 5-min window)"
  - id: src-deploys
    type: record
    target: "ops/deploy-history.log — last 24h"
  - id: src-logs
    type: dataset
    target: "logs/checkout-service/error-stream — last 30 min"
  - id: src-deps
    type: feed
    target: "status pages for payment-gateway, identity-provider, cdn"
act_gate: low-risk-auto
status: active
current_phase: review
iteration: 3
goal_signed_off: true
escalation_contact: incident commander on rota
parallel_observe: true
parallel_act: false
last_review: reviews/2026-01-15T08-37-00.md
created_at: 2026-01-15T08:00:00Z
updated_at: 2026-01-15T08:37:00Z
tags:
  - goal-loop/artifact/goal-state
  - goal-loop/status/active
  - goal-loop/phase/review
---

# Goal — inc-2026-01-15-checkout

> [!warning] Example only — do not consume
> This file is a worked example referenced from [`../../docs/examples/incident-triage.md`](../../docs/examples/incident-triage.md). Do not point a live orchestrator at this file.

Canonical state for this goal. Owned by `goal-orchestrator`. Other agents read; only the orchestrator writes here.

## Intent

The production checkout error rate has crossed 4% and is climbing. The team must restore the rate below 0.5% and hold it there for 30 consecutive minutes, identify a working root-cause hypothesis, and file a follow-up issue describing how to make the failure mode less likely. Iterations run at compressed tempo — each Review writes `continue` and the orchestrator re-enters Observe immediately until acceptance criteria are met.

## Constraints

- No schema changes during the incident.
- No destructive deletes.
- Escalate to a human commander if error rate exceeds 10% or duration passes 45 minutes.
- Only runbook-codified actions may run under the auto gate; anything else needs human approval.

## Acceptance Criteria

Each item must be falsifiable — an outside observer can verify met or unmet.

1. Checkout error rate < 0.5% for 30 consecutive minutes on the production dashboard.
2. Root cause identified and recorded — at least a working hypothesis supported by signals.
3. Follow-up issue filed describing the failure mode and at least one action to make recurrence less likely.

## Mode & Cadence

- **Mode:** recurring (until close)
- **Cadence:** continuous — next iteration begins immediately on `outcome: continue`.
- **Stop condition:** all three acceptance criteria met, escalation condition fires, or the goal is explicitly abandoned with rationale.

## Observe Sources

| id | type | target |
|---|---|---|
| src-metrics | dataset | `dashboards/checkout-error-rate` (production, 5-min window) |
| src-deploys | record | `ops/deploy-history.log` — last 24h |
| src-logs | dataset | `logs/checkout-service/error-stream` — last 30 min |
| src-deps | feed | status pages for payment-gateway, identity-provider, cdn |

## Act Gate Policy

- **Default gate:** low-risk-auto
- **Pre-authorised runbook items (auto):** R-014 token refresh; R-021 cache flush; R-033 pool-member restart; R-047 rate-limit bump (≤ 20%). All four are reversible inside one minute.
- **Reversible non-runbook actions:** human-approve.
- **Irreversible actions:** human-approve (non-negotiable).
- **Escalation contact:** incident commander on rota.

## Health

- **Iteration count:** 0 of 25 (default `max_iterations`)
- **Consecutive rejects:** 0 of 3 (default `max_consecutive_rejects`)
- **Failed acts (lifetime):** 0 of 5 (default `max_failed_acts`)
- **Hard-stop status:** healthy

## History

| iteration | phase | started_at | ended_at | outcome | artifact |
|---|---|---|---|---|---|
| 1 | observe | 2026-01-15T08:02:00Z | 2026-01-15T08:05:00Z | observations captured across 4 sources | [observations/2026-01-15T08-02-00--metrics.md](observations/2026-01-15T08-02-00--metrics.md), [observations/2026-01-15T08-02-00--deploys.md](observations/2026-01-15T08-02-00--deploys.md), [observations/2026-01-15T08-02-00--logs.md](observations/2026-01-15T08-02-00--logs.md) |
| 1 | orient | 2026-01-15T08:05:00Z | 2026-01-15T08:06:00Z | orientation refreshed | orientation.md |
| 1 | decide | 2026-01-15T08:06:00Z | 2026-01-15T08:06:30Z | 2-item decision set proposed; a-1 auto-approved (runbook R-014) | decisions.md#ds-iter1-2026-01-15T08-06-00 |
| 1 | act | 2026-01-15T08:06:30Z | 2026-01-15T08:07:30Z | runbook R-014 executed; metrics watch armed | [actions/iter-1/a-1.md](actions/iter-1/a-1.md) |
| 1 | review | 2026-01-15T08:07:30Z | 2026-01-15T08:08:00Z | continue | reviews/2026-01-15T08-08-00.md |
| 2 | observe | 2026-01-15T08:08:00Z | 2026-01-15T08:10:00Z | metrics + logs only; deploys + deps unchanged | _(scoped follow-on; not shipped as artifact)_ |
| 2 | orient | 2026-01-15T08:10:00Z | 2026-01-15T08:11:00Z | root-cause hypothesis upgraded to confirmed | _(scoped follow-on)_ |
| 2 | decide | 2026-01-15T08:11:00Z | 2026-01-15T08:11:30Z | "no action — continue observing for baseline window" | _(scoped follow-on)_ |
| 2 | review | 2026-01-15T08:13:00Z | 2026-01-15T08:13:30Z | continue | _(scoped follow-on)_ |
| 3 | observe | 2026-01-15T08:35:00Z | 2026-01-15T08:36:00Z | 30-minute baseline confirmed | _(scoped follow-on)_ |
| 3 | decide | 2026-01-15T08:36:00Z | 2026-01-15T08:36:30Z | 1-item decision set: file follow-up issue | decisions.md#ds-iter3-2026-01-15T08-36-30 |
| 3 | act | 2026-01-15T08:36:30Z | 2026-01-15T08:37:00Z | follow-up issue filed | [actions/iter-1/a-2.md](actions/iter-1/a-2.md) |
| 3 | review | 2026-01-15T08:37:00Z | 2026-01-15T08:37:30Z | close-met | reviews/2026-01-15T08-37-00.md |

Iteration-1 decision set `ds-iter1-2026-01-15T08-06-00` auto-approved a-1 (runbook R-014) per the goal's `low-risk-auto` policy; a-2 (the metrics watch) is observation, not action. Iteration-3 decision set `ds-iter3-2026-01-15T08-36-30` was human-approved at `2026-01-15T08:36:30Z` by the on-call engineer who owned the incident.

Iteration 2 artifacts are not shipped as separate files in this example folder — the narrative covers the per-iteration shape; the artifacts here illustrate iteration 1 (open + first runbook action) and iteration 3 (close + follow-up). The `## History` table records all three iterations end-to-end.
