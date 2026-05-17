---
title: The Goal Loop — Method Definition
description: Canonical definition of the Goal Loop method that unifies goal-oriented orchestration with the OODA loop.
status: stable
version: 2.0.0
---

# The Goal Loop

> A goal-bounded OODA loop. A single, domain-agnostic pattern for driving any decision or delivery cycle under uncertainty, with structured human gates and parallel-capable execution.

## What this is

The Goal Loop is the unification of two complementary patterns:

- **Goal-oriented orchestration** — set an explicit goal with constraints and acceptance criteria, then drive a structured resolution cycle toward it.
- **OODA loop** (Observe → Orient → Decide → Act, John Boyd) — a tempo-driven decision cycle proven in environments of uncertainty and incomplete information.

The synthesis: a **goal** sets the *what* and *why*; the **OODA loop** is the *how*. The loop runs once for bounded problems (issue resolution) and continuously for ongoing situations (daily brief, incident triage, release readiness).

The method is **domain-agnostic**. It assumes no programming language, no software-development context, and no fixed toolchain. Use it for code, content, research, operations, strategy, or any other knowledge work.

## Core concepts

### Goal

A goal is the contract for a loop. It declares:

- **Intent** — what outcome is wanted, in plain language.
- **Constraints** — what must not change, what limits apply (time, budget, scope).
- **Acceptance criteria** — observable, falsifiable conditions that decide "done".
- **Mode** — one-shot (close the loop after one Act+Review) or recurring (iterate until stopped).
- **Cadence** — for recurring goals: how often a loop runs.

Goals live at `goals/<slug>/goal-state.md`. The goal is mutable through structured amendments; ad-hoc redefinition is forbidden.

### The four phases

Each loop iteration runs through the seven values of the `current_phase` enum. The four execution phases (Observe, Orient, Decide, Act) each have a specialist subagent; Review closes the iteration; `scope` and `closed` bracket the loop and are owned by the `set-goal` skill and `goal-orchestrator` respectively.

| `current_phase` | Owner | Writer of artifact | Artifact |
|---|---|---|---|
| `scope` | `set-goal` skill | `set-goal` skill | `goal-state.md` body sections (Intent, Constraints, Acceptance Criteria, Mode & Cadence, Observe Sources, Act Gate Policy) |
| `observe` | `observer` subagent (×N parallel) | `observer` | `observations/<iso-timestamp>--<src-id>.md` per declared source (the `--<src-id>` suffix may be omitted only when exactly one source is declared) |
| `orient` | `orienter` subagent | `orienter` | `orientation.md` (refreshed) |
| `decide` | `decider` subagent | `decider` | `decisions.md` (appended) |
| `act` | `actor` subagent (×M parallel) | `actor` | `actions/iter-<n>/<id>.md` |
| `review` | `loop-reviewer` subagent | `loop-reviewer` | `reviews/<iso-timestamp>.md` |
| `closed` | `goal-orchestrator` | `goal-orchestrator` | none — `## History` row records closure in `goal-state.md` |

The seven values match the canonical `current_phase` enum locked in [`glossary.md`](glossary.md) §"Canonical enums" and the constitution's Article II §4. `scope` is the pre-iteration state (active after the goal gate, before the first Observe). `closed` is terminal (after `close-met` or `close-abandon`). The four execution phases run in order on every iteration; `review` runs once per iteration to decide continue / close / amend.

The **`goal-orchestrator`** is the conductor across the whole table. It does no phase work itself — it gates, dispatches, persists `goal-state.md` transitions, and owns the move into `closed`.

The `loop-reviewer` subagent:

- Compares outcomes to acceptance criteria.
- Decides whether the goal is met, the loop should continue, or the goal should be amended.
- Writes `reviews/<iso-timestamp>.md`.

### The human gates

Two gates are non-negotiable; others are configurable per goal.

- **Goal gate** — the human signs off on the goal definition before the first loop runs.
- **Act gate** — the human approves the decision set before Act executes any irreversible action. Reversible, low-risk actions may be auto-approved when the goal declares so.

Other gates (between Orient↔Decide, between Decide↔Act for reversible actions, etc.) are opt-in per goal.

### Parallelism

The Observe phase is the natural parallel point. A goal can declare **N parallel observers** by source (one per repo, one per data feed, one per channel). The orchestrator dispatches them concurrently and merges their outputs before Orient runs.

Act can also fan out when the decided action set has independent items; the orchestrator dispatches one `actor` per action and reduces.

### Loop closure

After Review, one of four outcomes:

- **Closed — met** → goal acceptance criteria satisfied; mark `status: done`.
- **Closed — abandoned** → goal no longer worth pursuing; mark `status: cancelled` with rationale.
- **Continue** → start next iteration (re-enter Observe).
- **Amend** → revise goal definition (human-approved), then continue.

### Hard-stop gates

Three pre-declared caps bound the loop's lifetime against the three canonical death-spiral shapes (see [`research-goal-oriented-ai.md` §H-3](research-goal-oriented-ai.md)). Each cap is optional frontmatter on `goal-state.md`; defaults apply when omitted.

| Cap | Default | Shape it prevents |
|---|---|---|
| `max_iterations` | `25` | **Time spiral** — the loop runs without converging. Recurring goals can raise this; one-shot goals rarely need >5. |
| `max_consecutive_rejects` | `3` | **Decision spiral** — the decider keeps proposing acts the human keeps rejecting. Signals a mis-scoped goal, not a tactical fix. Resets when any decision is approved. |
| `max_failed_acts` | `5` | **Act spiral** — actors keep `status: failed`. An upstream problem (decision, observation, or goal) is more likely than another retry. Counted across the goal's lifetime. |

The orchestrator recomputes counters at every phase transition and refreshes `## Health` in `goal-state.md`. Two thresholds apply:

- **80% of any cap** (`approaching-cap`) — the orchestrator surfaces `AskUserQuestion` with four choices: continue with acknowledged risk, raise the cap via `/goal:amend`, pause the goal, or close-abandon with rationale.
- **100% of any cap** (`at-cap`) — the loop **must stop**. The orchestrator does not dispatch the next phase regardless of human preference. The only escape is `/goal:amend <slug>` to raise the cap (leaves an audit trail) or `/goal:close <slug> close-abandon` (records rationale; positional outcome syntax per `commands/goal/close.md` — no `--abandon` flag).

The 100% gate is constitutional — [Article VI Loop Discipline](../memory/constitution.md) forbids the orchestrator from iterating past a declared cap without a recorded amendment. See [`agents/goal-orchestrator.md`](../agents/goal-orchestrator.md) §"Hard-stop gate evaluation".

## The full loop

```
                           ┌────────────────────────────┐
                           │   scope (set-goal owns)    │
                           │   pre-iteration state      │
                           └──────────────┬─────────────┘
                                          ▼
                           ┌────────────────────────────┐
                           │           GOAL             │
                           │  intent + constraints +    │
                           │  acceptance + mode         │
                           └──────────────┬─────────────┘
                                          │ (human-signed)
                                          ▼
                              ┌──────────────────────┐
                              │  goal-orchestrator   │
                              │  conductor / gating  │
                              └──────────┬───────────┘
                                         │
                ┌────────────────────────┼─────────────────────────┐
                ▼                        ▼                         ▼
       ┌────────────────┐       ┌────────────────┐        ┌────────────────┐
       │   OBSERVE      │ ───▶  │   ORIENT       │ ───▶   │   DECIDE       │
       │  observer × N  │       │   orienter     │        │   decider      │
       │  parallel scan │       │  synthesise vs │        │ rank options,  │
       │  raw signals   │       │  goal+history  │        │ propose set    │
       └────────────────┘       └────────────────┘        └────────┬───────┘
                                       ▲   ▲                       │
                                       ┊   ┊  (D2: rejection ┄┄┄┄┄┄┘
                                       ┊   ┊   re-orients before next Decide)
                                       ┊   ┊
                                       ┊   ┊                       ▼
                                       ┊   ┊            human gate (Act)
                                       ┊   ┊                       │
                                       ┊   ┊                       ▼
                                       ┊   ┊            ┌────────────────┐
                                       ┊   └┄┄┄┄┄┄┄┄┄┄┄┄│     ACT        │
                                       ┊                │  actor × M     │
                                       ┊  (D2: mid-iter │  execute       │
                                       ┊   action       │  approved set  │
                                       ┊   results      └────────┬───────┘
                                       ┊   re-orient)            │
                                       ┊                         ▼
                                       ┊               ┌────────────────┐
                                       ┊               │   REVIEW       │
                                       ┊               │ loop-reviewer  │
                                       ┊               │ vs acceptance  │
                                       ┊               └────────┬───────┘
                                       ┊                        │
                              ┌────────┊────────────────────────┼───────────────────────────┐
                              ▼        ┊                        ▼                           ▼
                          Continue ┄┄┄┄┘                     Close                        Amend
                       (re-enter Observe;          (status: done|cancel,           (human-approved →
                        loop-reviewer back-edge)    current_phase: closed)          scope re-entry)
```

**Legend.** Solid `───▶` = canonical forward chain (Observe → Orient → Decide → Act → Review). Dashed `┄┄▶` / `┄┄┄┄` = back-edges that feed orientation: **Decide → Orient** (a rejected decision is information about orientation — see [`ooda-foundations.md`](ooda-foundations.md) §"What Boyd's actual diagram looks like"), **Act → Orient** (mid-iteration action results re-shape the picture before remaining actions run), and the **Review → Observe** continue-loop. The Mermaid version below is the simplified forward-chain view.

> **Modern renderer / mobile?** The same flow as a Mermaid diagram:

```mermaid
flowchart TD
    scope[scope<br/>set-goal owns] --> goal["GOAL<br/>intent + constraints +<br/>acceptance + mode"]
    goal -->|human-signed| orch[goal-orchestrator<br/>conductor / gating]
    orch --> obs[OBSERVE<br/>observer × N<br/>parallel scan]
    obs --> ori[ORIENT<br/>orienter<br/>synthesise vs<br/>goal + history]
    ori --> dec[DECIDE<br/>decider<br/>rank options]
    dec -->|human gate Act| act[ACT<br/>actor × M<br/>execute approved set]
    act --> rev[REVIEW<br/>loop-reviewer<br/>vs acceptance]
    rev -->|continue| obs
    rev -->|close-met / close-abandon| closed[closed<br/>status: done / cancelled]
    rev -->|amend| goal
```

The ASCII version above remains canonical; the Mermaid version renders on GitHub, Obsidian, and mobile readers that support it.

## Use-case patterns

The loop is the same; the goal shape and cadence differ.

### Issue resolution (one-shot, bounded)

A user submits a problem. The orchestrator runs the intake skill to define the goal with acceptance criteria, then drives one iteration of Observe → Orient → Decide → Act → Review. Loop closes when acceptance criteria are met. Maps to the original "Goal-Oriented Orchestrator" pattern.

### Daily brief (recurring, awareness)

A user wants to know what to do today. The goal is "stay oriented across project X". The loop runs on cadence (manual or scheduled). Observe scans configured sources; Orient compares to prior brief; Decide proposes today's actions; Act is opt-in. Each run writes `brief.md` and an archived dated copy. Maps to the original "OODA Loop" pattern.

### Incident triage (rapid, time-critical)

Goal: "restore service X to baseline". The loop runs at compressed tempo with reduced gates (Act gate may be pre-authorised for runbook actions). Each iteration is short; the loop continues until acceptance is met or escalation triggers.

### Release readiness (checklist, gated)

Goal: "ship release v1.2.3". Acceptance is a checklist (tests green, CHANGELOG updated, sign-offs collected). The loop runs once when invoked, surfaces gaps, and proposes actions to close them. Closes when all checklist items are green.

### Continuous awareness (perpetual)

Goal: "keep me oriented on the competitive landscape" / "monitor regulatory changes". Recurring loop with persistent orientation memory. Act is usually opt-in or human-only.

The plugin ships these as worked examples; users define their own goal shapes by combining mode, cadence, observe sources, and act gates.

## State model

All state for a goal lives under `goals/<slug>/`:

```
goals/<slug>/
├── goal-state.md            # canonical goal + current phase + iteration counter
├── observations/
│   └── 2026-05-16T10-00-00.md
├── orientation.md           # current synthesis (overwritten each iteration; history in archive/)
├── decisions.md             # appended log of decision sets
├── actions/
│   └── iter-<n>/
│       └── <action-id>.md   # one file per executed action; namespaced by iteration to prevent overwrite of prior cycles when action ids repeat (a-1, a-2, …)
├── reviews/
│   └── 2026-05-16T10-30-00.md
├── brief.md                 # current brief (recurring goals only)
├── health.md                # rolling per-goal observability record (orchestrator-only)
└── archive/                 # rolled history for long-running goals
```

**Two-writer ownership of `goal-state.md`** (clarified by the 2026-05-16 amendment — see [`memory/amendments/2026-05-16-goal-state-two-writer-ownership.md`](../memory/amendments/2026-05-16-goal-state-two-writer-ownership.md) and [Article II §2](../memory/constitution.md)): the **`set-goal`** skill writes the body sections at creation and during amend mode (Intent, Constraints, Acceptance Criteria, Mode & Cadence, Observe Sources, Act Gate Policy). The **`goal-orchestrator`** subagent writes the frontmatter transitions (`status`, `current_phase`, `iteration`, `updated_at`, `goal_signed_off`, `last_review`, `lock`, hard-stop-cap counters) and the `## History` table. Phase agents (`observer`, `orienter`, `decider`, `actor`, `loop-reviewer`) **read** `goal-state.md` but never write it. The full mapping lives in [`../skills/_shared/goal-state.md`](../skills/_shared/goal-state.md) §"Ownership matrix". Each phase agent writes only its own phase artifacts under `goals/<slug>/` and never edits others.

Per-goal observability: `goals/<slug>/health.md` (rolling snapshot of counters and trend; refreshed by orchestrator on every phase transition).

## Quality gates

Non-negotiable:

- **Goal completeness** — `goal-state.md` declares intent, constraints, acceptance, mode, cadence (if recurring), and observe sources before the first iteration runs.
- **Goal length cap** — the body of `goal-state.md` and of `session-goals/<slug>.md` is capped at 3500 characters (frontmatter excluded). A goal that needs more is usually doing too much. Enforced by `scripts/check-goal-length.sh`; surfaced by `set-goal` and `create-goal` at write time.
- **Phase isolation** — each phase agent writes only its own artifacts.
- **Act audit** — every executed action records what was done, what changed, and what was skipped.
- **Acceptance trace** — Review references each acceptance criterion explicitly.

Opt-in:

- **Parallel-observer dedup** — when N observers run, the orienter must surface and resolve duplicates.
- **Decision rationale** — each proposed action carries a one-line rationale and confidence rating.

## Relationship to other patterns

- **Spec-driven development** — orthogonal. A spec-driven feature can be the goal of a loop, with the loop driving its phases.
- **Discovery sprints** — Discovery (Frame → Diverge → Converge → Prototype → Validate) is a heavier upstream pattern for unbounded problem-space exploration. Goal Loop assumes the problem space is at least partially scoped.
- **Project management** — a project can be a long-running goal with iterations as its rhythm; Goal Loop does not replace PM ceremony, it complements it.

The plugin does not bundle these patterns; users compose.

## Naming reference (locked vocabulary)

These names are used verbatim across all plugin artifacts. Sub-agents authoring plugin content must not invent synonyms.

| Concept | Canonical name |
|---|---|
| The method | Goal Loop |
| The plugin | `goal-loop` |
| Conductor agent | `goal-orchestrator` |
| Phase agents | `observer`, `orienter`, `decider`, `actor`, `loop-reviewer` |
| State root | `goals/<slug>/` |
| State file | `goal-state.md` |
| Brief file (recurring) | `brief.md` |
| Slash-command namespace | `/goal:` |
| Skill namespace (top-level) | `goal-loop` |
| Phase skills | `observe`, `orient`, `decide`, `act`, `review-loop`, `set-goal` |

## Non-goals

- The plugin **does not** prescribe a deployment model. Loops can run interactively, on cron, or via external orchestration.
- The plugin **does not** ship MCP servers or external tool integrations. Adapters reference standard tool surfaces (Read, Edit, Write, Bash, Grep, WebSearch, WebFetch) only.
- The plugin **does not** assume software-engineering context. Examples include software cases because that is the maintainer's home turf, but the method applies broadly.
