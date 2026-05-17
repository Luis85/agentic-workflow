---
title: "EXAMPLE — Decisions — inc-2026-01-15-checkout"
description: "EXAMPLE — do not consume. Worked decision log for the incident-triage narrative."
example: true
goal_slug: inc-2026-01-15-checkout
---

# Decisions — inc-2026-01-15-checkout

> [!warning] Example only — do not consume
> Worked example referenced from [`../../docs/examples/incident-triage.md`](../../docs/examples/incident-triage.md). Do not point a live orchestrator at this file.

Appended log of decision sets. Each block represents one iteration's proposed actions. Never edit prior blocks; supersede with a new block and cross-reference.

## Decision set — iter 1 — 2026-01-15T08:06:00Z

- **id:** ds-iter1-2026-01-15T08-06-00
- **iteration:** 1
- **proposed_at:** 2026-01-15T08:06:00Z

### Proposals

| id | action | rationale | impact | confidence | cost | reversible | dependencies | gate |
|---|---|---|---|---|---|---|---|---|
| a-1 | Run runbook R-014 (force-refresh payment-gateway token cache pool-wide). | because [`orientation.md §Recommended-areas`](orientation.md#recommended-areas-for-decision) names this as the cheapest disconfirmation test; runbook R-014 is in the goal's `low-risk-auto` pre-authorisation set | H | M | L | Y | none | auto (runbook R-014) |
| a-2 | Arm a 5-minute metrics watch on the checkout error-rate dashboard. | because the disconfirmation window for a-1 is observable on metrics within 90 seconds; sets up iteration 2's Observe scope (metrics + logs only) | M | H | L | Y | a-1 | auto (observation, not action) |

### Recommendation

Approve both as a set. a-1 is the only action in scope this iteration — a-2 is observation. The act-gate policy auto-approves a-1 because runbook R-014 is reversible inside one minute (the refresh evicts cached tokens; a stale-token re-fetch is the failure path, not data loss). No human in the loop this iteration.

### Alternatives Considered

- **Roll back the checkout-service deploy v4.21.4 → v4.21.3.** Rejected — slower and broader-blast than R-014; the deploy is correlated to but not yet confirmed-as-cause; rollback would also revert the dependency bump, which is a separate operational decision. Reconsider in iteration 2 if R-014 does not arrest the climb.
- **Roll back the payment-gateway-client v3.8.0 → v3.7.1 across all consumers.** Rejected — coordinated multi-service rollback would take longer than the 19-minute escalation budget; R-014 tests the hypothesis without the blast radius.
- **Page the payment-gateway team to investigate from their side.** Rejected for this iteration — the contradiction in logs signal 2 is on the consumer side (client check disagreeing with server). Escalate in iteration 2 if R-014 fails.

### Risks

- a-1 evicts every cached token; cold-cache traffic for 30–60 seconds while tokens re-issue. Mitigation: traffic is in the dashboard's noise band (~1.1k req/s); the re-issue path is the normal flow.
- The hypothesis may be wrong. Mitigation: a-2's 5-minute watch is the disconfirmation; iteration 2 will reset scope if the error rate does not fall.

## Decision set — iter 3 — 2026-01-15T08:36:30Z

- **id:** ds-iter3-2026-01-15T08-36-30
- **iteration:** 3
- **proposed_at:** 2026-01-15T08:36:30Z

### Proposals

| id | action | rationale | impact | confidence | cost | reversible | dependencies | gate |
|---|---|---|---|---|---|---|---|---|
| a-2 | File a follow-up issue in the `payment-gateway-client` repo describing the v3.8.0 stale-token refresh-check disagreement with the server, the runbook recovery, and a recommended pre-deploy token-check step in checkout's deploy pipeline. | because acceptance criterion #3 requires the follow-up filed; root cause is confirmed in iteration 2's orientation; recommendation is to make recurrence less likely without forbidding the v3.8.0 client outright | H | H | L | Y (until merged into project tracker) | none | human |

### Recommendation

Approve a-2. The post-incident issue closes the third acceptance criterion. No competing actions.

### Alternatives Considered

- **File the issue inside the checkout-service repo instead.** Rejected — the failure mode is in the dependency client, not the consumer; filing it where the fix will land is more useful for the next deploy.
- **Defer the follow-up to after a post-incident review meeting.** Rejected — acceptance criterion #3 explicitly closes the loop on the issue being filed; meeting is non-blocking and can comment on the issue later.

### Risks

- The recommended pre-deploy token-check step adds a deploy-time call to the payment-gateway. Mitigation: scope the recommendation to a 60-second smoke check, not a continuous probe; the follow-up issue can land that scoping discussion.

### Human Approval

- [x] Approved as recommended
- [ ] Approved with exclusions: _(n/a)_
- [ ] Approved with edits (note below)
- [ ] Rejected — rationale: _(n/a)_
- [ ] Defer to next iteration

Approver: on-call engineer who owned the incident
Approved at: 2026-01-15T08:36:30Z
