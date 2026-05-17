---
title: "Example: Incident Triage Walkthrough"
description: Narrative of running the goal-loop plugin at compressed tempo to restore a degraded service.
---

# Example — Incident Triage Walkthrough

> A narrative walkthrough of the incident-triage pattern (see [`../usage-patterns.md`](../usage-patterns.md#3-incident-triage-rapid-time-critical)). The example uses a generic checkout-error-rate degradation; the same flow works for an editorial pipeline outage, a billing-job stall, or any time-critical restoration.

The defining traits: compressed tempo, multiple short iterations, and pre-authorised runbook actions. Pre-authorisation is set in the goal definition itself — it is not invented mid-incident.

## Setup (T+0:00)

An alert fires. The on-call engineer types:

> "Checkout error rate is at 4% and rising. Open an incident-triage loop."

The orchestrator runs `set-goal` with the user. The interview is fast — the user has done this before and uses the team's standing template:

- **Slug.** `inc-2026-01-15-checkout`
- **Intent.** "Restore checkout error rate below 0.5 percent and confirm baseline for thirty consecutive minutes."
- **Constraints.** No schema changes, no destructive deletes, escalate to a human commander if error rate exceeds 10% or duration passes 45 minutes.
- **Acceptance criteria.**
  1. Checkout error rate < 0.5% for 30 consecutive minutes.
  2. Root cause identified and recorded (at least a working hypothesis).
  3. Follow-up issue filed with the actions to make the failure mode less likely.
- **Mode.** `recurring` until acceptance is met; cadence continuous (one iteration immediately follows the last).
- **Observe sources.** Metrics dashboard, alert stream, last 24h deploy history, checkout-service error logs, dependency status pages, war-room chat.
- **Act gate.** `low-risk-auto` for the team's pre-authorised runbook items (cache flush, restart pool member, increase rate-limit budget by ≤ 20%, force-refresh dependency token); `always` for anything else.
- **Escalation.** Human commander if criteria fire.

The user signs `goal-state.md`. Goal gate cleared.

## Iteration 1 (T+0:02 → T+0:08)

### Observe (parallel, 4 observers)

- `observations/2026-01-15T08-02-00--metrics.md` — error rate 4.1%, climbing 0.3%/min over the last 6 minutes; latency p95 unchanged.
- `observations/2026-01-15T08-02-00--deploys.md` — checkout service deployed 22 minutes before the alert; payment-gateway client deployed 5 hours earlier.
- `observations/2026-01-15T08-02-00--logs.md` — concentrated cluster of "401 from payment gateway" errors; token expiration timestamp in the dependency client matches the start of the climb.
- `observations/2026-01-15T08-02-00--deps.md` — payment gateway status page reports normal; their incident feed is quiet.

### Orient (1 minute)

The `orienter` synthesises:

- **Summary.** Error pattern is concentrated on payment-gateway token expiry. The checkout deploy is recent but its diff did not touch auth code. The payment-gateway service itself reports healthy.
- **Signal map.** Criterion #2 — root cause hypothesis: stale token refresh after the checkout deploy invalidated the cached client. Confidence: medium.
- **Contradictions.** None.
- **Recommended areas for decision.** Force a token refresh (runbook item), and observe whether error rate falls.

### Decide

The `decider` proposes:

| id | action | rationale | impact | confidence | cost | reversible | gate |
|---|---|---|---|---|---|---|---|
| a-1 | Force-refresh the payment gateway token across the checkout pool (runbook item R-014). | logs §signal 3 cluster matches token-expiry pattern | H | M | L | Y | auto (runbook) |
| a-2 | Open a watch on the metrics dashboard for the next 5 minutes; iterate. | confirms or refutes the hypothesis | H | H | L | Y | auto |

a-1 is in the goal's pre-authorised runbook set, so its gate is `auto`. a-2 is observation, not action; trivially `auto`. No human approval needed for this iteration.

### Act (T+0:06)

The `actor` runs the runbook command. Action log captures the command, the exit code, the affected pool members, and the timestamp.

### Review (T+0:08)

The `loop-reviewer` reads observations + action log:

- **Acceptance check.**
  1. < 0.5% for 30 min — **unmet** — too soon to tell.
  2. Root cause — **partial** — strong hypothesis, not confirmed.
  3. Follow-up issue — **unmet** — premature.
- **Outcome.** `continue` — re-enter Observe immediately.

## Iteration 2 (T+0:08 → T+0:13)

### Observe (lighter scan)

Only metrics + logs this time — the orienter's prior synthesis already covered deploys and dependency status, and they have not changed. Two observers, narrower scope.

- Metrics: error rate dropped to 0.3% within 90 seconds of the token refresh; holding steady for 5 minutes.
- Logs: no new "401 from payment gateway" entries since the refresh.

### Orient + Decide

Orientation upgrades the root-cause hypothesis to confirmed (criterion #2 → met). Decision set: "no action this iteration; continue observing for the 30-minute baseline."

### Review

Outcome `continue` — criterion #1 is on a clock.

## Iteration 3 (T+0:37)

Thirty minutes after the refresh. Observe scans metrics one more time; error rate has held below 0.5% for the full window.

The decider proposes a final action set:

| id | action | rationale | impact | confidence | cost | reversible | gate |
|---|---|---|---|---|---|---|---|
| a-1 | File follow-up issue describing the token-refresh failure mode and recommending a pre-deploy token check in checkout's deploy pipeline. | criterion #3 requires it; cause is now clear | H | H | L | Y | human |

The user approves the follow-up filing. Actor writes the action log with the new issue URL.

### Review

- **Acceptance check.**
  1. < 0.5% for 30 min — **met**.
  2. Root cause — **met** — recorded in orientation and follow-up issue.
  3. Follow-up issue — **met** — see action log.
- **Outcome.** `close-met`.

The orchestrator sets `goal-state.md` to `status: done` and archives the working files. Total elapsed time: 37 minutes.

## Why the loop fits incident work

- **Tempo is configurable.** Cadence "continuous until close" means iteration 2 starts the moment iteration 1's review writes `continue`. There is no idle gap.
- **Pre-authorisation is explicit, not invented.** The team's runbook items are codified in the goal's `act_gate` policy before the incident. No one is making "is this OK to do?" judgments mid-incident.
- **Audit survives.** Every observation, every decision, every executed runbook command, and every review is in the working folder. The post-incident report writes itself from the artifacts.
- **Escalation is a constraint, not a wish.** The 10% error-rate ceiling and the 45-minute clock are constraints in `goal-state.md`. If the loop crosses either, the orchestrator blocks and pages the human commander.

## Files referenced

- [`../method.md`](../method.md) — the canonical loop definition.
- [`../usage-patterns.md`](../usage-patterns.md#3-incident-triage-rapid-time-critical) — pattern details.
- [`../customizing.md`](../customizing.md#custom-act-gate-policies) — encoding runbook items in the act-gate policy.
