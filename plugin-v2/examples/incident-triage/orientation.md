---
title: "EXAMPLE — Orientation — inc-2026-01-15-checkout / iter 1"
description: "EXAMPLE — do not consume. Worked orientation.md for the incident-triage narrative."
example: true
goal_slug: inc-2026-01-15-checkout
iteration: 1
synthesised_at: 2026-01-15T08:06:00Z
tags:
  - goal-loop/artifact/orientation
  - goal-loop/iteration/1
---

# Orientation — inc-2026-01-15-checkout / iter 1

> [!warning] Example only — do not consume
> Worked example referenced from [`../../docs/examples/incident-triage.md`](../../docs/examples/incident-triage.md). Do not point a live orchestrator at this file.

Synthesis across all observations in this iteration. Every claim cites an observation; no speculation. Compressed orientation for time-critical work — the orienter writes only what the decider needs to choose the next runbook step.

## Summary

The checkout service is failing on token-expiry errors against the payment-gateway client. 84% of errors in the last 30 minutes are template `payment_gateway.token_expired` (signal 1 in [`observations/2026-01-15T08-02-00--logs.md`](observations/2026-01-15T08-02-00--logs.md)). The error cluster starts 1 minute after the checkout-service rolling restart completed (deploys signals 4–5 in [`observations/2026-01-15T08-02-00--deploys.md`](observations/2026-01-15T08-02-00--deploys.md), logs signal 4). The only effective change in the recent deploy was bumping the `payment-gateway-client` dependency to v3.8.0, which introduced a "stale-token refresh check" (deploys signal 1). The client-side check reports tokens as `"fresh"` while the server returns 401 on the same token IDs (logs signal 2) — a clock or validation disagreement, not a stale-cache problem.

## What's New

First iteration — full baseline. No prior orientation. The incident itself is 6 minutes old at synthesis time.

## What's Blocked

- Nothing blocked. The runbook (R-014 token refresh) is available; the act-gate policy pre-authorises it.

## What's At Risk

- The error rate is climbing at ~0.3pp/min (metrics signal 12 in [`observations/2026-01-15T08-02-00--metrics.md`](observations/2026-01-15T08-02-00--metrics.md)). At the current slope, the 10% escalation threshold (goal `constraints`) is roughly 19 minutes away. Affects all three acceptance criteria if not arrested.
- Latency p95 and throughput are flat (metrics signals 10–11), so the failure mode is not user-visible as slowness — only as cart-abandonment from the 401 responses. Customers experience completed-but-failed checkouts; reputational risk if duration extends.

## Signal Map

| # | Criterion | Status | Evidence |
|---|---|---|---|
| 1 | Error rate < 0.5% for 30 consecutive minutes | unmet | metrics signals 7–9: 3.6% → 4.4% over 2 minutes |
| 2 | Root cause identified and recorded (working hypothesis) | partial | logs signal 2 + deploys signals 1, 4 — strong hypothesis: v3.8.0 client's refresh check disagrees with server; the rolling restart's cold caches re-loaded tokens through the new logic path |
| 3 | Follow-up issue filed | unmet | premature — needs a confirmed root cause and a recommended fix |

## Contradictions

- Logs signal 2 reports the client check says `"fresh"` while the server says 401. The signal is the contradiction itself, captured verbatim from the log line; the orienter does not pick a winner.

## Recommended Areas For Decision

- Force-refresh the payment-gateway client's token cache pool-wide (runbook R-014). The hypothesis predicts that a clean token issued under the new client logic should succeed; if errors fall after refresh, the hypothesis is confirmed. If errors persist, the orienter is wrong and the next iteration must broaden scope (consider a rollback to the v3.7.1 dependency).
- Observe metrics for the next 5 minutes after the refresh. This is the cheapest disconfirmation test of the hypothesis and the cheapest closure path for criterion #1.
- Do not propose a follow-up issue yet — criterion #3 should fire only when the cause is confirmed.
