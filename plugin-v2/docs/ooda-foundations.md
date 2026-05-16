---
title: OODA Foundations
description: One-page primer on John Boyd's OODA loop and how Goal Loop instantiates it.
---

# OODA Foundations

> Background reading for the Goal Loop. For the method itself, see [`method.md`](method.md).

## Where OODA came from

The **OODA loop** — Observe, Orient, Decide, Act — is John Boyd's model of decision-making under uncertainty. Boyd was a U.S. Air Force fighter pilot turned strategist; he developed the loop from the 1970s onward in a series of unpublished briefings (collectively known as *A Discourse on Winning and Losing*) and refined it until his death in 1997. The loop began as a description of why one fighter pilot survives an engagement and another does not; it generalised into a model for any contest where adversaries reason and act under incomplete information.

Boyd's central claim is that **speed of orientation**, not raw speed of action, is what wins. An agent who cycles through OODA faster — and whose orientation is closer to reality — disrupts the opponent's ability to make sense of the situation. Boyd called this "getting inside the adversary's loop".

Chet Richards's *Certain to Win* is the bridge between Boyd's military framing and the domain-neutral instantiation this plugin ships. Richards translates Boyd's air-combat and grand-strategy claims into knowledge-work language — competing under uncertainty, building shared mental models, holding tempo against rivals who are themselves orienting — and that translation is what licenses the Goal Loop to apply OODA to code, content, research, operations, and governance without retreating to the military case for every example.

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
| Act | `actor` subagent. Output: `actions/iter-<n>/<id>.md`. Bounded by the Act gate. |
| Review (added) | `loop-reviewer` subagent. Output: `reviews/<timestamp>.md`. Closes or continues the loop. |
| Goal (added) | `goal-state.md`. Sets intent, constraints, acceptance criteria, mode, cadence. |

The Review phase is not in Boyd's original four — it is added so the loop has an explicit, auditable close. Boyd assumed the loop never closes (combat does not end politely). Goal Loop is used for bounded problems too, so it needs an explicit "met / not met" check against the acceptance criteria.

The Goal contract is also additive. Boyd's loops orient against an adversary's behaviour; Goal Loop orients against a declared goal. Both are valid framings, but goals are what most knowledge work actually has.

See [`method.md`](method.md) for the full state model, phase contracts, and quality gates.

## What Boyd's actual diagram looks like

The four-arrow Observe → Orient → Decide → Act loop that circulates in popular treatments is a simplification. Boyd's late 1996 diagram (from *The Essence of Winning and Losing*, the five-page brief he was finalising at the end of his life) is denser. It has **seven feedback arrows**, not three; an **"Implicit Guidance & Control"** channel that runs from Orient back to Observe *and* directly to Act, bypassing Decide; and **"unfolding interaction with environment"** as a continuous input across the whole loop.

The arrows that matter most beyond the canonical forward chain:

- **Orient → Observe.** Orientation re-tasks the next observation focus; observation is not a passive scan, it is shaped by what the orienter currently believes matters. Boyd's strongest feedback claim.
- **Decide → Orient.** A rejected decision is information about the orientation. The loop revises its mental model in response to "this option set is unacceptable", not just in response to action results.
- **Act → Orient.** Action results feed back to orientation *during* the cycle, not only at the next iteration. For multi-action sets, results from `a-1` should re-orient before `a-2` runs.
- **Implicit Guidance & Control (Orient → Observe and Orient → Act).** Experienced practitioners act without enumerating options when the situation pattern is known. This is the load-bearing distinction between novice and expert OODA — Klein's *Recognition-Primed Decision* model (`Sources of Power`) is the empirical evidence for it. See §"Implicit guidance & control" below.

The Goal Loop diagrams in [`method.md`](method.md) — both the ASCII and the Mermaid — show a forward chain with one back-edge (Review → continue → Observe). That single back-edge collapses Boyd's seven feedback arrows into a once-per-iteration channel. The simplification is deliberate (audit trails are cheaper to draw than feedback topologies, and a domain-agnostic plugin without runtime instrumentation cannot meaningfully render Decide↔Orient as a mid-iteration loop) but it is a simplification, not a faithful reproduction.

For the canonical reproduction of the 1996 diagram, see Osinga, *Science, Strategy and War*, pp. 230-235. Reproductions vary in fidelity across the open web; the book is the durable source.

## Implicit guidance & control

The single concept Boyd-readers will miss most in the Goal Loop's diagrams is the **implicit guidance & control** channel — the arrow from Orient that bypasses Decide and reaches Observe and Act directly. Boyd's claim, refined across two decades of briefings: experienced practitioners do not enumerate options before acting in pattern-matched situations. They orient to the pattern, recognise it, and act — Decide degenerates to a one-line check ("is this still the right play?"). Klein's *Sources of Power* is the empirical evidence Boyd never had during his lifetime; Chet Richards's *Certain to Win* is the canonical business-domain translation.

The Goal Loop **routes every iteration through Decide** with a full ranked proposal set, a per-proposal rationale + confidence + reversibility block, and an explicit act-gate. This is a deliberate trade: auditability over expert-tempo. The cost is that an expert operator who already knows the right play still has to render the play as a ranked-set-of-one and clear the act-gate. The benefit is that every action carries a paper trail an outside auditor can reconstruct.

The trade is acknowledged, not denied. [`docs/research-goal-oriented-ai.md`](research-goal-oriented-ai.md) §H §"M-1 (decision_mode)" names the recommendation: add a `decision_mode: ranked | rpd` field to `goal-state.md` so an expert operator can opt into Klein's *Recognition-Primed Decision* shortcut on goals where the audit cost outweighs the tempo gain. The recommendation is on the roadmap; the deliberate-and-audited default is shipped.

**The plugin's implicit-guidance surface, even today, lives in its conventions** — the locked vocabulary in [`method.md`](method.md) §"Naming reference", the kebab-case slug discipline, the template shapes, the orchestrator's gating procedure, the per-agent tool lists. These are shared mental models that let the loop run without explicit per-transition coordination. They are not framed as "implicit guidance" anywhere in the docs, but functionally that is what they are. A faithful Boyd reading of this plugin would recognise the conventions as the implicit-guidance layer; the explicit-discipline layer is everything that lands in `goals/<slug>/`.

## Reading references

- John Boyd — *A Discourse on Winning and Losing* (the original briefings, 1976–1996). Unpublished during Boyd's lifetime; circulated as slide decks. Best entry point is the *Patterns of Conflict* briefing.
- Robert Coram — *Boyd: The Fighter Pilot Who Changed the Art of War*. A biography that situates OODA in Boyd's career and explains the loop's evolution from air-combat to general strategy.
- Frans Osinga — *Science, Strategy and War: The Strategic Theory of John Boyd*. The fullest academic treatment of Boyd's thinking and the source for many "OODA is more than a loop diagram" arguments.

No URLs are given for the original briefings because Boyd never formally published them; multiple reconstructions exist online and on archive.org but their fidelity varies. Treat the books above as the canonical secondary sources.

## Further reading

Primary sources and supporting works, listed by author + title. No URLs are given where the canonical edition is offline or where multiple reconstructions exist with varying fidelity.

- John Boyd — *Patterns of Conflict* (briefing).
- John Boyd — *The Essence of Winning and Losing* (1996).
- Chet Richards — *Certain to Win: The Strategy of John Boyd, Applied to Business*.
- Frans Osinga — *Science, Strategy and War: The Strategic Theory of John Boyd* (book + companion primer article).
- Grant T. Hammond — *The Mind of War: John Boyd and American Security*.
- Herbert Simon — *Administrative Behavior* (for "bounded rationality").
- Karl Weick — *Sensemaking in Organizations*.
- Gary Klein — *Sources of Power* (for the Recognition-Primed Decision model).
- Donald Schön — *The Reflective Practitioner*.

## Adjacent patterns

OODA is not the only decision-cycle pattern worth knowing. The Goal Loop borrows from OODA because it handles uncertainty and tempo well; other patterns optimise for other regimes.

- **PDCA (Shewhart / Deming)** — Plan-Do-Check-Act. A quality-control loop developed in industrial process control. PDCA presupposes a stable system whose variance you are trying to reduce; the *Plan* step writes an experiment, *Do* runs it, *Check* compares to baseline, *Act* standardises the improvement. The contrast with OODA is the role of learning by experiment: PDCA is explicit about hypothesis-then-test; OODA's "orient" carries the same load implicitly. Goal Loop's `loop-reviewer` formalises the Check step that OODA leaves implicit.
- **MAPE-K (IBM autonomic computing)** — Monitor, Analyze, Plan, Execute, with a shared *Knowledge* layer. Designed for self-managing systems. The explicit Knowledge layer is what most decision loops lack: a place where prior orientation, model state, and policies persist between cycles. Goal Loop folds Knowledge into two artifacts — long-lived `orientation.md` (current synthesis) and `goal-state.md` (contract + history). The split keeps short-term sensing separate from durable understanding.
- **Cynefin (Snowden)** — A sense-making framework that classifies a situation as *clear*, *complicated*, *complex*, *chaotic*, or *confused* and prescribes a different response per domain. OODA is the right loop in *complex* domains where cause and effect are only knowable in retrospect. PDCA and analysis-first methods are right in *complicated* domains where expertise can map cause to effect. Goal Loop should not be applied uniformly — match the loop to the domain. A clear domain just needs a checklist.
- **Control theory** — Goal Loop reads cleanly as a discrete-time controller. Acceptance criteria are setpoints; observations are sensor reads; decisions select actuator commands; actions move the system; review computes the error and feeds it back into the next orientation. The control-theory framing makes one thing obvious: a loop with no measurable setpoint (a non-falsifiable criterion) is open-loop, and open-loop systems do not converge.
- **Lean Startup Build-Measure-Learn (Ries)** — The entrepreneurial cousin of PDCA. *Build* a minimum viable product, *Measure* validated learning, *Learn* whether to pivot or persevere. Parallel to Goal Loop's "continuous awareness" and "discovery-by-loop" patterns — when the goal is to find product-market fit, each iteration is an explicit experiment whose validated learning becomes the orientation for the next. The same gating discipline applies: do not collapse Build and Measure into a vibe.
- **Wardley Mapping** — A strategic-positioning technique that maps a value chain against a horizontal axis of evolution (genesis → custom → product → commodity). Complementary to Goal Loop as an *orientation* technique: when the goal is strategic (where to invest, what to commoditise, what to differentiate), a Wardley map populates `orientation.md` with structure that signals alone cannot. The map is durable across iterations; the signals are not.

For where each pattern fits relative to Goal Loop, see [`goal-orientation.md`](goal-orientation.md) and [`usage-patterns.md`](usage-patterns.md).
