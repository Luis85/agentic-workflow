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

Production checkout error rate crossed 4% and is climbing. Restore < 0.5% for 30 consecutive minutes, identify a working root-cause hypothesis, file a follow-up issue. Iterations run at compressed tempo until acceptance.

## Constraints

- No schema changes during the incident.
- No destructive deletes.
- Escalate if error rate > 10% or duration > 45 min.
- Only runbook-codified actions may run under the auto gate.

## Acceptance Criteria

1. Checkout error rate < 0.5% for 30 consecutive minutes on the production dashboard.
2. Root cause recorded — at least a working hypothesis supported by signals.
3. Follow-up issue filed naming the failure mode and ≥ 1 mitigation action.

## Mode & Cadence

- **Mode:** recurring (until close)
- **Cadence:** continuous — next iteration begins immediately on `outcome: continue`.
- **Stop condition:** all 3 criteria met, escalation fires, or explicit abandonment.

## Observe Sources

| id | type | target |
|---|---|---|
| src-metrics | dataset | `dashboards/checkout-error-rate` (production, 5-min window) |
| src-deploys | record | `ops/deploy-history.log` — last 24h |
| src-logs | dataset | `logs/checkout-service/error-stream` — last 30 min |
| src-deps | feed | status pages for payment-gateway, identity-provider, cdn |

## Act Gate Policy

- **Default gate:** low-risk-auto
- **Pre-authorised runbook items (auto):** R-014 token refresh, R-021 cache flush, R-033 pool-member restart, R-047 rate-limit bump (≤ 20%) — all reversible inside one minute.
- **Reversible non-runbook + irreversible:** human-approve.
- **Escalation contact:** incident commander on rota.

## Health

- **Iteration count:** 3 of 25; **Consecutive rejects:** 0 of 3; **Failed acts:** 0 of 5
- **Hard-stop status:** healthy

## History

| iter | phase | ended_at | outcome | artifact |
|---|---|---|---|---|
| 1 | observe | 2026-01-15T08:05Z | 4 sources captured | [observations/2026-01-15T08-02-00--_index.md](observations/2026-01-15T08-02-00--_index.md) |
| 1 | orient | 2026-01-15T08:06Z | orientation refreshed | orientation.md |
| 1 | decide | 2026-01-15T08:06:30Z | a-1 auto-approved (R-014) | decisions.md#ds-iter1-08-06-00 |
| 1 | act | 2026-01-15T08:07:30Z | R-014 executed; watch armed | [actions/iter-1/a-1.md](actions/iter-1/a-1.md) |
| 1 | review | 2026-01-15T08:08Z | continue | reviews/2026-01-15T08-08-00.md |
| 2 | observe..review | 2026-01-15T08:13:30Z | hypothesis confirmed; observe for baseline | _(scoped follow-on)_ |
| 3 | observe | 2026-01-15T08:36Z | 30-min baseline confirmed | _(scoped follow-on)_ |
| 3 | decide | 2026-01-15T08:36:30Z | file follow-up issue | decisions.md#ds-iter3-08-36-30 |
| 3 | act | 2026-01-15T08:37Z | follow-up issue filed | [actions/iter-1/a-2.md](actions/iter-1/a-2.md) |
| 3 | review | 2026-01-15T08:37:30Z | close-met | reviews/2026-01-15T08-37-00.md |

Iter-1 a-1 auto-approved via `low-risk-auto`. Iter-3 decision set human-approved by the on-call engineer. Iter-2 artifacts are scoped follow-ons (not shipped); narrative covers iter-1 (open) and iter-3 (close).
