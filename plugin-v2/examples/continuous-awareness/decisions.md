---
title: "EXAMPLE — Decisions — jurisdiction-y-regulatory-monitor"
description: "EXAMPLE — do not consume. Worked decision log for the continuous-awareness narrative. Every proposed escalation is gated human-decide because the goal's act_gate is `never`."
example: true
goal_slug: jurisdiction-y-regulatory-monitor
---

# Decisions — jurisdiction-y-regulatory-monitor

> [!warning] Example only — do not consume
> Worked example referenced from [`../../docs/examples/continuous-awareness.md`](../../docs/examples/continuous-awareness.md). Do not point a live orchestrator at this file.

Appended log of decision sets. Each block represents one iteration's proposed escalations. The act gate is `never` — every entry is a recommendation for the human, not an action for the loop. Never edit prior blocks; supersede with a new block and cross-reference.

## Decision set — iter 1 — 2026-05-04T07:50:00Z

- **id:** ds-iter1-2026-05-04T07-50-00
- **iteration:** 1
- **proposed_at:** 2026-05-04T07:50:00Z

### Proposals

| id | proposed escalation | rationale | impact | confidence | cost | reversible | dependencies | gate |
|---|---|---|---|---|---|---|---|---|
| a-1 | Flag CP-2026-14 (operational-resilience) to head of compliance with a one-paragraph summary; request a Yes/No decision on whether the firm submits a consultation response (deadline 2026-06-09). | because [`orientation.md §What's-at-risk`](orientation.md#whats-at-risk) names this as the only directly-firm-affecting item this week; consultation deadline is 6 weeks; not deciding is itself a disposition | H | H | L | Y | none | human-decide; never auto |
| a-2 | Add the 2026-05-19 Treasury Select Committee session to head of compliance's calendar as an "observe-and-report" item (written submissions not accepted). | because committee-calendar signal 1 confirms the session and trade-press signal 5 confirms no written-submission route; calendar entry is a recurring-loop hygiene step | M | H | L | Y | none | human-decide; never auto |
| a-3 | Note EA-2026-37 (Peer Z £2.4m penalty) in the firm's internal awareness log for the quarterly compliance review. | because the signal is descriptive this week but tracking the enforcement-posture trend depends on logging it now; trade-press signal 2 reads it as a potential shift the orienter declines to adopt on a single data point | L | H | L | Y | none | human-decide; never auto |

### Recommendation

Surface all three to the head of compliance via the brief. The act gate is `never` — the loop does not act on any of them. The human's disposition (accept / defer / reject) is recorded back in `brief.md` `## Decisions taken` and rolled forward into next week's `watching` section if deferred.

### Alternatives Considered

- **Propose a posture-shift conclusion off trade-press signal 2 (Peer Z penalty as "start of a posture shift").** Rejected per [`orientation.md §Recommended-areas`](orientation.md#recommended-areas-for-decision) — a single interpretive signal does not support a conclusion; this stays on a "watching" footing across multiple weeks instead.
- **Recommend the firm draft and submit a CP-2026-14 response now.** Rejected — drafting is a downstream decision; the loop's role is to surface the disposition, not pre-empt it. The Yes/No question goes to the human; the drafting plan (if Yes) belongs to a separate workstream outside the awareness loop.
- **Propose a meeting with the named consumer advocate from committee-calendar signal 1's witness list.** Rejected — out of scope (the constraint "no automated outbound communications" reads conservatively; recommending an inbound meeting is the kind of judgment that belongs to the human, not the loop).

### Risks

- a-1 (flag CP-2026-14) carries the risk of the human deferring beyond the 6-week deadline. Mitigation: the brief's `watching` section will surface the deadline at every weekly iteration until either the human records a Yes/No or the deadline passes.
- a-3 (log EA-2026-37) carries no risk inside the loop; the risk it tracks (posture-shift speculation) lives outside the loop. The orienter declined to elevate it; the decider follows.

### Human Approval

This decision set is a recommendation. The act gate is `never`. The human records dispositions in `brief.md` `## Decisions taken`, not here. The fields below are recorded for audit only and reflect the human's brief-level dispositions captured at 2026-05-04T07:58:00Z.

- [ ] Approved as recommended (n/a — gate is `never`)
- [x] Recorded with mixed disposition — see brief.md `## Decisions taken`:
  - a-1: deferred to standing 1:1 with head of compliance this week (recorded by user)
  - a-2: accepted — calendar add to be done by the user personally (recorded by user)
  - a-3: accepted — awareness log entry to be made by the user personally (recorded by user)

Approver: compliance officer (user)
Recorded at: 2026-05-04T07:58:00Z
