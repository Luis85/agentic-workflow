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

> [!warning] Example only — do not consume. Referenced from [`../../docs/examples/incident-triage.md`](../../docs/examples/incident-triage.md).

Canonical state for this goal. Owned by `goal-orchestrator`.

## Intent

Checkout error rate at 4% and climbing. Restore < 0.5% for 30 min, identify a working hypothesis, file a follow-up issue. Compressed-tempo iterations.

## Constraints

- No schema changes during the incident.
- No destructive deletes.
- Escalate if error rate > 10% or duration > 45 min.
- Only runbook-codified actions may run under the auto gate.

## Acceptance Criteria

1. Error rate < 0.5% for 30 consecutive minutes on the production dashboard.
2. Root cause recorded — working hypothesis supported by signals.
3. Follow-up issue filed with failure mode + ≥ 1 mitigation action.

## Mode & Cadence

- **Mode:** recurring (until close); **Cadence:** continuous (next iter starts on `continue`)
- **Stop condition:** all 3 criteria met, escalation fires, or explicit abandonment.

## Observe Sources

| id | type | target |
|---|---|---|
| src-metrics | dataset | `dashboards/checkout-error-rate` (prod, 5-min window) |
| src-deploys | record | `ops/deploy-history.log` — last 24h |
| src-logs | dataset | `logs/checkout-service/error-stream` — last 30 min |
| src-deps | feed | status pages for payment-gateway, identity-provider, cdn |

## Act Gate Policy

- **Default gate:** low-risk-auto
- **Auto runbook items:** R-014 token refresh, R-021 cache flush, R-033 pool-member restart, R-047 rate-limit bump (≤ 20%) — all reversible inside one minute.
- **Anything else:** human-approve.
- **Escalation contact:** incident commander on rota.

## Health

**Iter:** 3 of 25; **Rejects:** 0 of 3; **Failed acts:** 0 of 5; **Hard-stop:** healthy

## History

| iteration | phase | started_at | ended_at | outcome | artifact |
|---|---|---|---|---|---|
| 1 | observe | 2026-01-15T08:02:00Z | 2026-01-15T08:05:00Z | 4 sources captured | observations/2026-01-15T08-02-00--_index.md |
| 1 | orient | 2026-01-15T08:05:00Z | 2026-01-15T08:06:00Z | orientation refreshed | orientation.md |
| 1 | decide | 2026-01-15T08:06:00Z | 2026-01-15T08:06:30Z | a-1 auto-approved (R-014) | decisions.md#ds-iter1-08-06-00 |
| 1 | act | 2026-01-15T08:06:30Z | 2026-01-15T08:07:30Z | R-014 executed; watch armed | actions/iter-1/a-1.md |
| 1 | review | 2026-01-15T08:07:30Z | 2026-01-15T08:08:00Z | continue | reviews/2026-01-15T08-08-00.md |
| 2 | observe | 2026-01-15T08:08:00Z | 2026-01-15T08:10:00Z | metrics + logs only; scoped follow-on | null |
| 2 | orient | 2026-01-15T08:10:00Z | 2026-01-15T08:11:00Z | hypothesis confirmed; scoped follow-on | null |
| 2 | decide | 2026-01-15T08:11:00Z | 2026-01-15T08:11:30Z | no action — observe for baseline | null |
| 2 | review | 2026-01-15T08:13:00Z | 2026-01-15T08:13:30Z | continue | null |
| 3 | observe | 2026-01-15T08:35:00Z | 2026-01-15T08:36:00Z | 30-min baseline confirmed | null |
| 3 | decide | 2026-01-15T08:36:00Z | 2026-01-15T08:36:30Z | file follow-up issue | decisions.md#ds-iter3-08-36-30 |
| 3 | act | 2026-01-15T08:36:30Z | 2026-01-15T08:37:00Z | follow-up issue filed | actions/iter-3/a-2.md |
| 3 | review | 2026-01-15T08:37:00Z | 2026-01-15T08:37:30Z | close-met | reviews/2026-01-15T08-37-00.md |

Iter-1 a-1 auto-approved (`low-risk-auto`). Iter-3 set human-approved by on-call. Iter-2 artifacts scoped follow-ons; rows keep canonical schema with `null` artifacts.
