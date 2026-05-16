---
title: Goal Orientation
description: Why explicit goals beat implicit ones, what makes an acceptance criterion falsifiable, and how Goal Loop relates to OKRs and JTBD.
---

# Goal Orientation

> Companion to [`method.md`](method.md). This note is about *why* the Goal Loop puts a goal contract at the top, and what a good one looks like.

## Implicit goals fail quietly

Most loops in the wild have implicit goals: "look at the dashboard", "triage the inbox", "ship the release". Implicit goals fail in three predictable ways:

1. **No close condition.** The loop keeps spinning because nobody can say "we're done". Energy decays into busywork.
2. **Drift.** Each iteration reinterprets the intent slightly; after enough iterations, the work is solving a different problem from where it started.
3. **No conflict surface.** When two stakeholders disagree about what success means, an implicit goal hides the disagreement. The loop produces output that satisfies neither.

An **explicit goal** — intent + constraints + acceptance criteria + mode + cadence — eliminates all three. The goal contract is the most important artifact in the loop; the orchestrator refuses to start without it.

## What "falsifiable" means here

A criterion is **falsifiable** if an outside observer, given the artifact under review, can mark it met or unmet without consulting the author.

- "The site loads quickly" — not falsifiable. Loads on what device? How quickly?
- "The home page renders below 1.5 s p95 on a cold 3G simulation from the staging URL" — falsifiable.
- "Users feel confident about the new dashboard" — not falsifiable.
- "Five of seven users in moderated tests complete the primary task without help in under two minutes" — falsifiable.

Falsifiability is harder than precision. A criterion can be precise and still unmeasurable. The test is: *can someone disprove this without re-running the loop?*

## EARS — a structured pattern for falsifiable criteria

When falsifiability is the goal but the user is stuck on phrasing, EARS (Easy Approach to Requirements Syntax — Mavin, Wilkinson, Harwood and Novak, 2009) gives five canonical sentence shapes that, slot-filled correctly, are falsifiable by construction. The plugin's `acceptance-criteria-helper` skill surfaces these as multi-choice options when sharpening a vague criterion.

| Pattern | Shape | Use when |
|---|---|---|
| Ubiquitous | `The <system> shall <response>.` | Invariant — holds at all times. |
| Event-driven | `When <trigger>, the <system> shall <response>.` | A discrete event must cause a defined response. |
| State-driven | `While <state>, the <system> shall <response>.` | A sustained state must hold a defined response in place. |
| Optional feature | `Where <feature> is enabled, the <system> shall <response>.` | A configurable feature or flag must produce the response when on. |
| Unwanted behaviour | `If <trigger>, then the <system> shall <response>.` | A safety-net response on error, failure, or ambiguity. |

The full template lives at [`../templates/acceptance-criteria-template.md`](../templates/acceptance-criteria-template.md), including anti-patterns, worked rewrite examples, and the legitimate cases when EARS does not fit (emergent acceptance, counterfactual reasoning, multi-criterion compound goals, aesthetic-only judgement). EARS is the default, not a mandate — record a deviation reason when it is set aside so the goal gate sees it.

## How Goal Loop relates to OKRs

[Objectives and Key Results](https://en.wikipedia.org/wiki/Objectives_and_key_results) (Andy Grove, John Doerr) sit one level above Goal Loop:

- An **Objective** is a multi-quarter outcome statement. Goal Loop does not produce these; it consumes them.
- A **Key Result** is the quarter-scale measurable target. A Goal Loop goal often instantiates one key result, or a slice of one. The acceptance criteria correspond to the KR's measurable definition.

Goal Loop is not a replacement for OKR planning. It is a way to drive one unit of work *under* an OKR with explicit phases and gates.

## How Goal Loop relates to Jobs-To-Be-Done

[Jobs-To-Be-Done](https://strategyn.com/jobs-to-be-done/) (Christensen, Ulwick) frames work as "the job a user hires this system to do". Goal Loop is downstream:

- JTBD names the job and the desired outcomes for the job-doer. That is product-discovery framing.
- A Goal Loop goal can be: "deliver a feature that helps user-segment X get job Y done with desired outcomes Z" — but the goal also has constraints and acceptance criteria that JTBD does not by itself supply.

Use JTBD to discover *which* goals are worth setting. Use Goal Loop to drive *each* goal once chosen.

## Goal Quality Checklist

Before signing off a goal at the goal gate, the human should be able to answer yes to every line:

1. **Intent is one sentence** that a stranger can read and understand without context.
2. **Each acceptance criterion is falsifiable** by an outside observer.
3. **Constraints are listed**, including what must not change (scope, budget, time, dependency).
4. **Mode is declared** as one-shot or recurring, and recurring goals have an explicit stop condition.
5. **Observe sources are concrete** — paths, URLs, channels, or named contacts — not vague categories.
6. **Act gate is declared** — always-human, low-risk-auto, or never — with explicit handling for irreversible actions.
7. **The goal is one goal.** If it has "and" between two outcomes, split it.
8. **Each acceptance criterion has named its EARS pattern** (Ubiquitous / Event-driven / State-driven / Optional feature / Unwanted behaviour), or carries an explicit free-form deviation reason per [`../templates/acceptance-criteria-template.md`](../templates/acceptance-criteria-template.md) §"When EARS does not fit".

A goal that fails any line is sent back to the intake skill (`set-goal`) before the first iteration runs.

## Related reading

- [`ooda-foundations.md`](ooda-foundations.md) — the OODA half of the synthesis.
- [`method.md`](method.md) — the full method, including the goal state schema.
- [`usage-patterns.md`](usage-patterns.md) — five canonical shapes a goal can take.

## Further reading

Goal-setting practice has a long literature outside the OODA tradition. The works below are the ones that most directly shape the Goal Loop's framing of intent, falsifiability, and outcome measurement.

- Eliyahu Goldratt — *The Goal*.
- George T. Doran — "There's a S.M.A.R.T. way to write management's goals and objectives" (1981).
- John Doerr — *Measure What Matters* (for OKRs).
- Anthony Ulwick — *What Customers Want* (for Jobs-To-Be-Done).
