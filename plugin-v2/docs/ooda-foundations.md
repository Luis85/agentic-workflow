---
title: OODA Foundations
description: One-page primer on John Boyd's OODA loop and how Goal Loop instantiates it.
---

# OODA Foundations

> Background reading for the Goal Loop. For the method itself, see [`method.md`](method.md).

## Where OODA came from

The **OODA loop** — Observe, Orient, Decide, Act — is John Boyd's model of decision-making under uncertainty. Boyd was a U.S. Air Force fighter pilot turned strategist; he developed the loop from the 1970s onward in a series of unpublished briefings (collectively known as *A Discourse on Winning and Losing*) and refined it until his death in 1997. The loop began as a description of why one fighter pilot survives an engagement and another does not; it generalised into a model for any contest where adversaries reason and act under incomplete information.

Boyd's central claim is that **speed of orientation**, not raw speed of action, is what wins. An agent who cycles through OODA faster — and whose orientation is closer to reality — disrupts the opponent's ability to make sense of the situation. Boyd called this "getting inside the adversary's loop".

## The four phases

| Phase | Question | Failure mode if skipped |
|---|---|---|
| **Observe** | What signals exist right now? | Acting on stale or imagined data. |
| **Orient** | What do those signals mean in context, history, and goal? | Reacting to noise; pattern-matching to the wrong template. |
| **Decide** | Given orientation, which option is best? | Drifting; doing whatever is nearest to hand. |
| **Act** | Execute and watch for the result. | Planning forever; never producing feedback. |

Orient is the loop's centre of gravity. Boyd described it as the implicit synthesis of culture, prior experience, new information, and analysis — the place where the loop most often goes wrong, because flawed orientation produces confident-but-wrong decisions.

## Why it works under uncertainty

- **It treats decisions as a stream, not an event.** The loop never finishes; it iterates. A bad decision is a hypothesis to be revised, not a permanent fact.
- **It separates sensing from interpreting.** Many failure modes come from collapsing the two — jumping from raw signal to action without orientation.
- **It privileges tempo.** Faster iterations beat better one-shot plans when the environment changes.
- **It tolerates incomplete information.** The loop assumes you will never have all the data; the discipline is to act on what you have and re-observe.

## How Goal Loop instantiates OODA

Goal Loop is OODA with two additions: an **explicit goal contract** at the top of the loop and **structured human gates** between phases.

| OODA element | Goal Loop instantiation |
|---|---|
| Observe | `observer` subagent(s), one per source, parallel-capable. Output: `observations/<timestamp>.md`. |
| Orient | `orienter` subagent. Output: `orientation.md`. Maps signals back to acceptance criteria. |
| Decide | `decider` subagent. Output: appended `decisions.md` entry with a ranked action set. |
| Act | `actor` subagent. Output: `actions/<id>.md`. Bounded by the Act gate. |
| Review (added) | `loop-reviewer` subagent. Output: `reviews/<timestamp>.md`. Closes or continues the loop. |
| Goal (added) | `goal-state.md`. Sets intent, constraints, acceptance criteria, mode, cadence. |

The Review phase is not in Boyd's original four — it is added so the loop has an explicit, auditable close. Boyd assumed the loop never closes (combat does not end politely). Goal Loop is used for bounded problems too, so it needs an explicit "met / not met" check against the acceptance criteria.

The Goal contract is also additive. Boyd's loops orient against an adversary's behaviour; Goal Loop orients against a declared goal. Both are valid framings, but goals are what most knowledge work actually has.

See [`method.md`](method.md) for the full state model, phase contracts, and quality gates.

## Reading references

- John Boyd — *A Discourse on Winning and Losing* (the original briefings, 1976–1996). Unpublished during Boyd's lifetime; circulated as slide decks. Best entry point is the *Patterns of Conflict* briefing.
- Robert Coram — *Boyd: The Fighter Pilot Who Changed the Art of War*. A biography that situates OODA in Boyd's career and explains the loop's evolution from air-combat to general strategy.
- Frans Osinga — *Science, Strategy and War: The Strategic Theory of John Boyd*. The fullest academic treatment of Boyd's thinking and the source for many "OODA is more than a loop diagram" arguments.

No URLs are given for the original briefings because Boyd never formally published them; multiple reconstructions exist online and on archive.org but their fidelity varies. Treat the books above as the canonical secondary sources.
