---
title: Goal Loop — Agents
folder: plugin-v2/agents
description: Index of the nine subagents that implement the Goal Loop method (one conductor + five phase agents + three consult-only specialists).
entry_point: true
---

# Goal Loop — Agents

The Goal Loop plugin ships nine subagents. The `goal-orchestrator` conducts; five **phase agents** (`observer`, `orienter`, `decider`, `actor`, `loop-reviewer`) own one phase each; three **consult-only agents** (`goal-critic`, `signal-deduper`, `risk-scout`) advise the human or a phase agent at specific gates without owning phase artifacts. Phase isolation is non-negotiable — each agent writes only its own artifact under `goals/<slug>/`.

Read [`../docs/method.md`](../docs/method.md) first for the method, the locked vocabulary, and the artifact layout.

## Agent index

| Agent | Phase | One-line scope | Tools | Skill | Slash command |
|---|---|---|---|---|---|
| [`goal-orchestrator`](goal-orchestrator.md) | conductor | Route work, gate with the human, persist `goal-state.md`; never produces phase artifacts. | Read, Grep, Edit, Write | `goal-loop` | `/goal:run` |
| [`observer`](observer.md) | Observe | Scan one declared `observe_source`, capture raw signals, write a timestamped observations file. May run N in parallel. | Read, Grep, Bash, WebFetch, WebSearch | `observe` | `/goal:observe` |
| [`orienter`](orienter.md) | Orient | Synthesise this iteration's observations against goal, prior orientation, and last review; refresh `orientation.md`. | Read, Edit, Write | `orient` | `/goal:orient` |
| [`decider`](decider.md) | Decide | Propose a ranked, gated decision set with rationale, confidence, and reversibility; append to `decisions.md`. | Read, Edit, Write | `decide` | `/goal:decide` |
| [`actor`](actor.md) | Act | Execute one human-approved action exactly as approved; record the execution log. May run M in parallel. | Read, Edit, Write, Bash | `act` | `/goal:act` |
| [`loop-reviewer`](loop-reviewer.md) | Review | Check each acceptance criterion with evidence; emit one of `continue | close-met | close-abandon | amend`. | Read, Edit, Write, Grep | `review-loop` | `/goal:review` |

### Consult-only agents

These three agents are advisers — they read context, return findings, and never own phase artifacts.

| Agent | Consulted by | One-line scope | Tools |
|---|---|---|---|
| [`goal-critic`](goal-critic.md) | `set-goal` skill (pre-sign-off) | Adversarially review a drafted `goal-state.md` — falsifiability rubric, hidden ANDs, observe-source coverage, act-gate fit. Returns a numbered findings list. | Read, Grep |
| [`signal-deduper`](signal-deduper.md) | `observe` skill (fan-in when N ≥ 2 sources) | Merge cross-source duplicate signals into a single attributed view; surface conflicts without resolving them. | Read, Edit, Write, Grep |
| [`risk-scout`](risk-scout.md) | `decide` skill (pre-dispatch) | Surface unstated risks the orientation may have missed — blast radius, hidden irreversibility, dependency fragility, second-order effects. | Read, Grep |

The goal-definition step itself (producing `goal-state.md` before the first iteration) is handled by the `set-goal` skill, reachable via `/goal:start` (bootstrap) or `/goal:amend` (revising an existing goal). It is a skill, not an agent — no phase agent owns goal authorship.

## How the agents fit together

```
goal-orchestrator
   ├── (Observe) observer × N   → goals/<slug>/observations/<iso-timestamp>[--<source-slug>].md
   ├── (Orient)  orienter        → goals/<slug>/orientation.md  (prior archived)
   ├── (Decide)  decider         → goals/<slug>/decisions.md    (appended)
   ├── (Gate)    human approves the decision set
   ├── (Act)     actor × M       → goals/<slug>/actions/iter-<n>/<action-id>.md
   └── (Review)  loop-reviewer   → goals/<slug>/reviews/<iso-timestamp>.md
                                    outcome ∈ { continue | close-met | close-abandon | amend }
```

Templates consumed by these agents live in [`../templates/`](../templates/). Each agent file references its template by relative path; do not duplicate template content into the agents.

## Conventions

- **Phase isolation.** Each phase agent writes only its own artifact. Cross-writes are bugs.
- **No silent skips.** Observe and Review are mandatory every iteration. Decide may be skipped only when Review's prior outcome was `close-met` or `close-abandon`. Act may be skipped only when the orienter explicitly recommended "no action this iteration".
- **Human gates.** The goal gate (before the first iteration) and the act gate (before any irreversible action) are non-negotiable. Other gates are opt-in per goal.
- **Domain-agnostic vocabulary.** The locked names in `../docs/method.md` §"Naming reference" are the only canonical terms. Do not introduce synonyms.
