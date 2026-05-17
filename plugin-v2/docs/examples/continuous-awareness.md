---
title: "Example: Continuous Awareness Walkthrough"
description: End-to-end narrative of using the goal-loop plugin for the continuous-awareness pattern, applied to regulatory monitoring.
---

# Example — Continuous Awareness Walkthrough

> A narrative walkthrough of the continuous-awareness pattern (see [`../usage-patterns.md`](../usage-patterns.md#5-continuous-awareness-perpetual)). The example is deliberately non-software: tracking regulatory changes in a single jurisdiction over an open-ended horizon. The same shape works for a competitive landscape, a market-signal beat, dependency health for a downstream consumer, or any "keep me oriented; do not act on my behalf" goal.

A worked artifact set for this example lives under [`../../examples/continuous-awareness/`](../../examples/continuous-awareness/).

The defining traits: recurring on a slow cadence (weekly), persistent orientation memory, and `act_gate: never` — the loop surfaces decisions but never executes them automatically. This is the **pure awareness** pattern.

## Setup

A compliance officer at a mid-sized firm starts the conversation with:

> "I want to stay oriented on regulatory changes in jurisdiction Y. Each Monday morning, tell me what changed in the last week, what's on the calendar for the next four weeks, and what — if anything — I should escalate."

The orchestrator calls the `set-goal` skill. The interview produces:

- **Slug.** `jurisdiction-y-regulatory-monitor`
- **Intent.** "Keep me oriented on regulatory changes in jurisdiction Y so I know when a meaningful shift happens and what response — if any — to escalate internally."
- **Constraints.** No automated outbound communications. No filings, no subscriptions, no public commentary by the loop itself. The loop reads and reports; humans decide and act. Source scope is jurisdiction Y only — adjacent jurisdictions are not in scope.
- **Acceptance criteria.** This is a recurring goal with no terminal closure expected. Per-iteration criteria are recorded instead of a single goal-level acceptance set:
  1. Each working Monday, `brief.md` is fresh (timestamp within the last 7 days of generation) and at least one named "what's on the calendar" item is present.
  2. Every claim in the brief cites at least one underlying observation by file and signal index — no unsourced assertions.
  3. Items not yet decided on by the human roll forward into the next iteration's `watching` section so they are not silently dropped.
- **Mode.** `recurring`.
- **Cadence.** `weekly Monday` at 07:00 local, plus on-demand.
- **Stop condition.** The user marks the goal paused, cancelled, or amended; or the firm's regulated activity in jurisdiction Y ceases.
- **Observe sources.** Regulator's official rulemaking feed, the regulator's enforcement-actions feed, the jurisdiction's parliamentary committee calendar, two curated trade-press feeds tracking the sector, the prior week's brief.
- **Act gate.** `never` — the loop never executes a decision. Every proposed escalation is a human decision recorded in the brief; the loop only surfaces.
- **Escalation.** Head of compliance (the user's manager).

The user signs `goal-state.md`. The orchestrator records the goal gate and schedules the first iteration for the upcoming Monday.

## Iteration 1 (Week 1, Monday)

### Observe

The orchestrator dispatches three observers in parallel — one per active source family (the prior-brief observer is empty on iteration 1; one trade-press feed observer is folded into a single trade-press file for compactness):

- `observations/2026-05-04T07-00-00--regulator-feed.md` — official rulemaking and enforcement actions published by the regulator in the last 7 days. Quotes 4 distinct items: 2 new draft rules opened for consultation, 1 enforcement-action notice against an industry peer, 1 procedural circular.
- `observations/2026-05-04T07-00-00--committee-calendar.md` — parliamentary committee agenda items in the next 4 weeks that touch sector-relevant statute. 3 items quoted with dates and committee names.
- `observations/2026-05-04T07-00-00--trade-press.md` — relevant articles from the two curated trade-press feeds in the last 7 days. 5 items quoted with publication date, outlet, and one-sentence summary.

Each observation file lists signals only. No interpretation. The orchestrator notes the artifacts in `goal-state.md` and moves on.

### Orient

The `orienter` synthesises across the three observation files and writes `orientation.md`. The synthesis cites each signal by file and signal index. It highlights:

- **What's new.** Two new draft rules opened for consultation, both with named close-dates inside the next 6 weeks; one of them (the "operational-resilience" draft) touches the firm's regulated activity directly. The enforcement-action notice against an industry peer is descriptive — no firm-side implication, but useful situational awareness.
- **What's on the calendar.** Three committee sessions, one on 2026-05-19 directly relevant to the firm's sector.
- **Watching.** The procedural circular and the trade-press items are noise-floor — recorded but not material this week.

### Decide

The `decider` proposes three items, each gated `human` since the act gate is `never`:

| id | proposed escalation | rationale | impact | confidence | cost | reversible | gate |
|---|---|---|---|---|---|---|---|
| a-1 | Flag the "operational-resilience" draft rule to head of compliance with a one-paragraph summary; recommend a Yes/No decision on whether the firm submits a consultation response. | because the rule directly touches the firm's regulated activity (orientation §What's-new) and the consultation window is 6 weeks | H | H | L | Y | human-decide; never auto |
| a-2 | Add the 2026-05-19 committee session to the head of compliance's calendar as an "observe-and-report" item. | because the session covers sector-relevant statute (orientation §What's-on-the-calendar) | M | H | L | Y | human-decide; never auto |
| a-3 | Note the peer enforcement action in the firm's internal awareness log for the quarterly compliance review. | because the action is descriptive only but useful for the quarterly trend read (orientation §What's-new) | L | H | L | Y | human-decide; never auto |

The decider recommends surfacing all three to the human; **the loop never decides on behalf of the human in this pattern**. The decision block is the act gate — the orchestrator stops and asks the user.

### Render the brief

For recurring goals, the orchestrator runs a brief-rendering step. `/goal:brief` reads `orientation.md`, the latest proposed decision set, and the most recent review, then renders `brief.md` directly using [`../../templates/brief-template.md`](../../templates/brief-template.md) — no phase agent is dispatched. The brief is the human's interface; the dated copy is archived to `archive/brief/2026-05-04.md`.

### Act gate

The user reads the brief at the start of the working week. They accept a-2 and a-3 (calendar add, awareness-log note); they defer a-1 to a conversation with the head of compliance during the week's standing 1:1. Because `act_gate: never`, the loop performs none of these — the human's "accept" is a decision to act personally, not authorisation for the loop. The user records their dispositions back in the brief's `## Decisions taken` block.

### Review

The `loop-reviewer` writes `reviews/2026-05-04T08-00-00.md`:

- **Acceptance check.**
  1. Brief fresh within 7 days — **met**.
  2. Every claim cites an observation — **met** — orienter's signal-map column references signal indices.
  3. Unactioned items roll forward — **met** — a-1 is deferred; recorded in next week's `watching:` section.
- **Outcome.** `continue` — recurring goal, no close condition triggered.

## Iteration 2 (Week 2, Monday)

The orchestrator re-enters Observe the following Monday. The `prior-brief` observer now reads the previous week's `brief.md`; it reports which items were acted on (a-2 added to calendar, a-3 noted in log) and which rolled forward (a-1 still deferred). The orienter rolls a-1 into the current `watching:` section automatically.

The cycle repeats every Monday. Each week's brief is short. Each is archived. The audit trail — orientation, decisions, reviews — survives in the working folders. The orientation is persistent across iterations; the orienter does not start from scratch each week but updates the running synthesis.

## Why the loop fits awareness

- **The act gate is `never`, and the constitution honours it.** The loop never sends a filing, never auto-subscribes, never posts external commentary. Article III's act-gate principle reads `never` literally; the orchestrator refuses to dispatch an actor for any decision.
- **The brief is the artefact.** Unlike incident triage (artefact = restored service) or release readiness (artefact = release record), continuous-awareness's deliverable is the brief itself. Closure is per-iteration freshness, not goal-level done-ness.
- **Memory is structural.** The `prior-brief` observer is the mechanism by which the loop avoids re-discovering the same items every week. Orientation is a *running synthesis*, not a per-iteration rebuild.
- **Domain neutrality is real.** The narrative is regulatory; the same shape works for a competitive landscape (swap regulator-feed for press releases), a dependency health monitor (swap for security advisory feeds), or a research-trend beat (swap for arXiv categories and conference programmes). Article VII ("Domain Neutrality") is load-bearing here.

## What the user typed, in total, per week

One or two prompts:

1. The initial goal definition (week 1 only).
2. The weekly disposition recorded back into the brief — accept, defer, or escalate each surfaced item. Or zero if the loop runs on cron and the human just reads the brief.

That is the point of the continuous-awareness pattern: the loop runs unattended; the human's job is to read the brief and decide what (if anything) to do.

## Files referenced

- [`../method.md`](../method.md) — the canonical loop definition.
- [`../usage-patterns.md`](../usage-patterns.md#5-continuous-awareness-perpetual) — pattern details.
- [`../../templates/brief-template.md`](../../templates/brief-template.md) — the brief template.
- [`../../examples/continuous-awareness/`](../../examples/continuous-awareness/) — the worked artifact set for this example.
