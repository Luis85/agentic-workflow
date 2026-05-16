---
title: Goal Loop — Domain model (CONTEXT)
folder: plugin-v2/docs
description: The single-read mental model of the Goal Loop plugin. Every domain type documented in one place — fields, relationships, lifecycle, file location, ownership, transformations. Read this once before deep work on the plugin; then use the targeted docs.
entry_point: false
---

# Goal Loop — Domain model (CONTEXT)

> **How to read this doc.** Read sections 1–8 (the core iteration types you touch on day one: Goal, GoalState, Iteration, Phase, Observation, MergedObservations, Orientation, DecisionSet). Sections 9–24 are reference — return when you need them (Decision, HumanApproval, ActionSpec, ActionLog, Review, Verdict, Outcome, History, Health, Brief, Lessons, Trace, GoalCard + ObserveSourceDatasheet, SessionGoal, AmendmentRecord, Index). The section numbers are stable — adopters who jump here from a search expect them not to move.

The `goal-loop` plugin is a goal-bounded OODA loop expressed as a file-system state machine. There is no runtime, no database, no daemon — every concept is a Markdown file with a frontmatter header and a small set of body sections, written by exactly one agent and read by many. This document enumerates every domain type, its file location, its sole writer, its shape, its lifecycle, and the relationships that hold between types. Read it once to assemble the mental model in one pass; then drop into the canonical sources ([`method.md`](method.md), [`skills/_shared/goal-state.md`](../skills/_shared/goal-state.md), [`glossary.md`](glossary.md), the per-template files) for detail.

## Mental model in one diagram

```mermaid
flowchart TD
    classDef root fill:#fef3c7,stroke:#92400e,stroke-width:2px
    classDef artifact fill:#e0f2fe,stroke:#075985
    classDef rolling fill:#dcfce7,stroke:#166534
    classDef terminal fill:#fee2e2,stroke:#991b1b
    classDef audit fill:#f3e8ff,stroke:#6b21a8

    G[Goal / GoalState<br/>goals slash slug slash goal-state.md]:::root

    G -->|references| Card[GoalCard<br/>card.md]:::audit
    G -->|references| Sheet[ObserveSourceDatasheet<br/>sources slash src-id.md]:::audit

    G -->|written by observer x N| Obs[Observation<br/>observations slash iso--src.md]:::artifact
    Obs -->|merged when N greater-equal 2| Merged[MergedObservations<br/>observations slash iso--_merged.md]:::artifact
    Merged --> Or[Orientation<br/>orientation.md]:::artifact
    Obs --> Or
    Or --> DS[DecisionSet<br/>block in decisions.md]:::artifact
    DS -->|contains| D[Decision rows]:::artifact
    DS -->|contains| HA[HumanApproval<br/>act-gate record]:::artifact
    HA --> AS[ActionSpec optional<br/>actions slash a-id-spec.md]:::artifact
    HA --> AL[ActionLog<br/>actions slash a-id.md]:::artifact
    AL --> Rev[Review<br/>reviews slash iso.md]:::artifact

    Rev -->|outcome continue| G
    Rev -->|outcome close-met or close-abandon| Closed[GoalState closed<br/>status done or cancelled]:::terminal
    Rev -->|outcome amend| Amend[set-goal amend mode]
    Amend --> G

    G -.->|orchestrator refreshes each transition| Hsec[Health section in goal-state.md]:::rolling
    G -.->|orchestrator refreshes each transition| Hfile[health.md rolling record]:::rolling
    G -.->|recurring goals only| Brief[Brief<br/>brief.md and archive slash brief slash YYYY-MM-DD.md]:::artifact
    Closed -.->|filled at closure| Lessons[Lessons<br/>lessons.md]:::artifact
    G -.->|appended on closure| Index[Index<br/>goals slash INDEX.md]:::audit

    subgraph Conductor
        Orch[goal-orchestrator<br/>sole writer of goal-state.md and health.md]
    end
    Orch --> G

    subgraph PhaseAgents
        OBA[observer] --> Obs
        DDA[signal-deduper consult] --> Merged
        ORA[orienter] --> Or
        DEA[decider] --> DS
        DEA --> D
        DSK[decide skill] --> HA
        ACA[actor] --> AL
        LRA[loop-reviewer] --> Rev
    end
```

ASCII fallback (same flow, smaller surface):

```
   set-goal ──► Goal (goal-state.md) ◄── goal-orchestrator (sole writer)
                       │
                       ├─► observer × N ─► Observation(s) ─► [MergedObservations]
                       │                                            │
                       │                                            ▼
                       │                                       orienter ─► Orientation
                       │                                                       │
                       │                                                       ▼
                       │                                       decider ─► DecisionSet (+ Decisions)
                       │                                                       │
                       │                                                  decide skill
                       │                                                       │
                       │                                                       ▼
                       │                                              HumanApproval (act gate)
                       │                                                       │
                       │                                                       ▼
                       │                                              actor × M ─► ActionLog(s)
                       │                                                       │
                       │                                                       ▼
                       │                                          loop-reviewer ─► Review
                       │                                                       │
                       │            ┌──────────────────────────────────────────┤
                       │            ▼                                          ▼
                       │      continue / amend                          close-met / close-abandon
                       │            │                                          │
                       └────────────┘                                          ▼
                                                                     GoalState (closed)
                       ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─
                       Rolling, orchestrator-owned: Health section + health.md
                       Recurring goals: Brief; Closure: Lessons; Portfolio: Index
```

## The core types

Documented in dependency order. Each entry follows the same shape: purpose, lives at, owned by, shape, transitions, relationships.

### 1. Goal

- **Purpose** — The contract for one loop. Declares intent, constraints, falsifiable acceptance criteria, mode, cadence, observe sources, and act-gate policy. Source of truth for every downstream artifact.
- **Lives at** — `goals/<slug>/goal-state.md` (one file per goal; the same `<slug>` keys every artifact in the folder).
- **Owned by** — Body sections by [`set-goal`](../skills/set-goal/SKILL.md); frontmatter transitions, `## History`, and `## Health` by [`goal-orchestrator`](../agents/goal-orchestrator.md). Phase agents are read-only.
- **Shape** — See [the schema](../skills/_shared/goal-state.md) for the full contract; the template lives at [`templates/goal-state-template.md`](../templates/goal-state-template.md). Frontmatter holds the typed contract; body sections hold the human-facing narrative.
- **Transitions** — `draft` (created by `set-goal`) → `active` (goal gate cleared) → optionally `paused` / `blocked` ↔ `active` → terminal `done` (via `close-met`) or `cancelled` (via `close-abandon`).
- **Relationships** — Pointed at by every other type via `goal_slug`. Points at no other type by reference; it sits at the centre of the graph.

### 2. GoalState

- **Purpose** — The live state slice of a Goal: which phase the loop is in, which iteration, what has happened so far. Conceptually distinct from the Goal contract above (intent / constraints / acceptance) but co-located in the same file for atomicity.
- **Lives at** — Same file as Goal: `goals/<slug>/goal-state.md`. The frontmatter fields `status`, `current_phase`, `iteration`, `updated_at`, `goal_signed_off`, `last_review`, plus the body `## History` and `## Health`, are the state slice.
- **Owned by** — [`goal-orchestrator`](../agents/goal-orchestrator.md) exclusively (the orchestrator writes; `set-goal` writes the *contract* slice and the creation-time `status: draft → active` transitions only).
- **Shape** — Tracked by `current_phase`, `iteration`, `status`, the append-only `## History` table, and the cap-counter snapshot in `## Health`. See [the schema §Ownership matrix](../skills/_shared/goal-state.md#ownership-matrix).
- **Transitions** — Driven by `goal-orchestrator` at every phase boundary. Phase transitions advance `current_phase` and refresh `## Health`. On a `continue` review verdict, the orchestrator sets `current_phase: observe` (and the **next Observe dispatch** owns the `iteration` bump per the canonical single-owner rule in [the schema](../skills/_shared/goal-state.md), not the closure step). Closure transitions set `status: done | cancelled` and `current_phase: closed`.
- **Relationships** — Points at the latest artifact per phase through `## History` rows. Points at the latest `reviews/*.md` through `last_review`. Pointed at by every other type as the anchor.

### 3. Iteration

- **Purpose** — One full pass through Observe → Orient → Decide → Act → Review for one Goal. The unit of work; the basis for every iteration-scoped artifact's namespacing.
- **Lives at** — Not a file. A value type: the integer in `iteration:` frontmatter on `goal-state.md`. Every iteration-scoped artifact's `iteration:` frontmatter mirrors it.
- **Owned by** — `goal-orchestrator` increments at every new Observe; `set-goal` writes the initial `iteration: 0`.
- **Shape** — Integer ≥ 0. `iteration: 0` is the scope-only state (post-goal-gate, pre-first-Observe). `iteration: 1` is the first executing iteration.
- **Transitions** — Increments on the `goal-orchestrator`'s transition from `review` (outcome `continue` or `amend`) back to `observe`. Bounded by `max_iterations` (default 25) — the time-spiral cap.
- **Relationships** — Every iteration-scoped artifact (Observation, Orientation, DecisionSet, ActionLog, Review) carries the iteration counter in its frontmatter. Iterations are not retained as a file — the audit trail is reconstructed by walking artifacts whose `iteration:` matches.

### 4. Phase

- **Purpose** — Which step of the loop is currently executing. Seven values total: four execution phases plus three boundary states.
- **Lives at** — Frontmatter field `current_phase:` on `goal-state.md`. The same value drives the orchestrator's `## History` row when a phase ends.
- **Owned by** — `goal-orchestrator` for all transitions except `scope`, which `set-goal` owns at creation time.
- **Shape** — Enum: `scope` | `observe` | `orient` | `decide` | `act` | `review` | `closed`.
- **Transitions** — `scope` (post-goal-gate) → `observe` (iteration 1 begins) → `orient` → `decide` → `act` → `review` → [back to `observe` on `continue` / `amend`; or to `closed` on `close-met` / `close-abandon`]. Skipping a phase requires explicit authorisation in the goal's policy (Article VI).
- **Relationships** — Drives subagent dispatch. Each execution-phase value maps 1:1 to a phase agent: `observe → observer`, `orient → orienter`, `decide → decider`, `act → actor`, `review → loop-reviewer`. The pseudo-phases (`scope`, `closed`) have no specialist subagent — `set-goal` owns `scope`, `goal-orchestrator` owns the transition to `closed`.

### 5. Observation

- **Purpose** — Raw signals captured from one declared observe source in one iteration. No interpretation, no recommendations — pure capture.
- **Lives at** — `goals/<slug>/observations/<iso-timestamp>--<source-slug>.md` (or `goals/<slug>/observations/<iso-timestamp>.md` when only one source ran).
- **Owned by** — [`observer`](../agents/observer.md). Parallel-capable: one observer instance per declared source when fan-out is on.
- **Shape** — Frontmatter (`goal_slug`, `iteration`, `observer_id`, `source_id`, `started_at`, `ended_at`) + body sections `## Source`, `## Signals` (one per line, quoted not paraphrased), `## Noise Excluded`, `## Anomalies`, `## Open Questions`. Template: [`templates/observation-template.md`](../templates/observation-template.md).
- **Transitions** — Written once per iteration per source. Never edited. Subsequent iterations produce new files; prior files remain as audit history.
- **Relationships** — Cites no other type. Cited by the iteration's Orientation (`## Signal Map`, `## What's New`), by Decisions (rationale chain), and by the Review (per-criterion evidence). One per row of `## Observe Sources` per iteration, when fan-out is on.

### 6. MergedObservations

- **Purpose** — A single deduped, source-attributed view across N parallel observers' outputs, so the orienter focuses on synthesis instead of bookkeeping.
- **Lives at** — `goals/<slug>/observations/<iso-timestamp>--_merged.md` (double-dash prefix; `_merged` literally).
- **Owned by** — [`signal-deduper`](../agents/signal-deduper.md) (consult-only agent, dispatched by the [`observe`](../skills/observe/SKILL.md) skill at fan-in when N ≥ 2 observers ran).
- **Shape** — Frontmatter (`goal_slug`, `iteration`, `sources_merged`, `dedup_at`) + body sections `## Merged Signals`, `## Unique Signals`, `## Cross-source conflicts`. The deduper preserves source attribution on every merged entry and never resolves conflicts.
- **Transitions** — Written once at fan-in. Per-source Observations remain unchanged as the audit record.
- **Relationships** — Reads every iteration-scoped Observation. Read by the Orientation in place of (or alongside) the per-source files. Not produced when only one source ran.

### 7. Orientation

- **Purpose** — Synthesis of all observations in one iteration against goal, history, and prior orientation. Every claim must cite an observation; speculation belongs in `## Open Questions` / `## Contradictions`.
- **Lives at** — `goals/<slug>/orientation.md` (current); prior versions archived to `goals/<slug>/archive/orientation-<iso-timestamp>.md` before overwrite.
- **Owned by** — [`orienter`](../agents/orienter.md). Single writer.
- **Shape** — Frontmatter (`goal_slug`, `iteration`, `synthesised_at`) + body sections `## Summary`, `## What's New`, `## What's Blocked`, `## What's At Risk`, `## Signal Map` (per-criterion status table), `## Contradictions`, `## Recommended Areas For Decision`. Template: [`templates/orientation-template.md`](../templates/orientation-template.md).
- **Transitions** — Overwritten each iteration; history preserved in `archive/`.
- **Relationships** — Reads Observations (and MergedObservations when present) plus prior Orientation and latest Review. Cited by the DecisionSet (every decision's rationale anchors here). The `## Signal Map` mirrors the acceptance criteria of the parent Goal.

### 8. DecisionSet

- **Purpose** — One iteration's proposed actions, ranked with rationale, confidence, and reversibility. Appended to the running `decisions.md` log (append-only across iterations).
- **Lives at** — One block per iteration inside `goals/<slug>/decisions.md`.
- **Owned by** — [`decider`](../agents/decider.md) writes everything except the `## Human Approval` sub-block; that section is owned by the [`decide`](../skills/decide/SKILL.md) skill (sole writer).
- **Shape** — Frontmatter (`goal_slug`, `iteration`, `proposed_at`) + body sections `## Decision Set` (summary table + per-action definition lists — the definition list is canonical), `## Recommendation`, `## Alternatives Considered`, `## Risks`, optional `## Risks surfaced (risk-scout)`, `## Verification`, `## Human Approval`. Template: [`templates/decision-template.md`](../templates/decision-template.md).
- **Transitions** — Appended once per iteration. Never rewritten. `## Human Approval` is filled by the `decide` skill when the act gate clears.
- **Relationships** — Reads Orientation (every decision's rationale cites it) plus prior DecisionSets, latest ActionLogs, latest Review. May incorporate a `risk-scout` consult. Contains one or more Decisions and exactly one HumanApproval.

### 9. Decision

- **Purpose** — One proposed action inside a DecisionSet. The unit of approval at the act gate.
- **Lives at** — A definition-list block inside the parent DecisionSet's `## Decision Set` section. Identified by its `<a-id>` (e.g., `a-1`, `a-2`).
- **Owned by** — [`decider`](../agents/decider.md) (writes the definition-list block).
- **Shape** — Fields: `Action` (one line), `Rationale` (required), `Impact` (H/M/L), `Confidence` (H/M/L, required), `Cost` (H/M/L), `Reversible` (Y/N, required), `Dependencies`, `Gate` (auto/human). The summary table is for scanning; if it disagrees with the definition list, the definition list wins.
- **Transitions** — Written once. Approved, excluded, edited, or deferred at the act gate — the outcome is recorded in HumanApproval. Never mutated in place.
- **Relationships** — May have an ActionSpec and an ActionLog. Its `Reversible: N` value carries through to the ActionSpec's mandatory `## Rollback Plan` (Article V).

### 10. HumanApproval

- **Purpose** — The act-gate record: which Decisions in a DecisionSet the human approved, excluded, edited, or deferred. The actor reads this section to decide what to execute; the orchestrator reads it to record an act-gate `## History` row.
- **Lives at** — `## Human Approval` sub-block inside each DecisionSet in `goals/<slug>/decisions.md`.
- **Owned by** — [`decide`](../skills/decide/SKILL.md) skill exclusively. Not the `decider` agent; not the `actor`; not the `goal-orchestrator`. (See [the schema §Related ownership](../skills/_shared/goal-state.md#related-ownership--decisionsmd--human-approval).)
- **Shape** — One of: "Approved as recommended" | "Approved with exclusions" | "Approved with edits" | "Rejected — rationale: …" | "Defer to next iteration". Plus `Approved action ids:` (canonical machine-readable list), `Excluded action ids:`, per-id edits, `Approver:`, `Approved at:` (ISO-8601).
- **Transitions** — Written once when the act gate clears. The actor parses the approved-id list; without it, Act refuses to dispatch.
- **Relationships** — Sub-block of one DecisionSet. Cited by every ActionLog (`Approval reference:`). Cited by the orchestrator's `## History` row recording the act-gate outcome.

### 11. ActionSpec

- **Purpose** — Pre-execution specification for one approved action. The actor follows it verbatim and records deviations in the corresponding ActionLog. Optional but recommended for any non-trivial or irreversible action.
- **Lives at** — `goals/<slug>/actions/iter-<n>/<a-id>-spec.md` (or co-located with the ActionLog at adopter discretion). Namespaced under `iter-<n>/` so recurring goals with repeating action ids do not overwrite prior-iteration specs.
- **Owned by** — Written verbatim from the approved Decision by the actor at dispatch (or by the `decide` skill when it scaffolds specs ahead of Act).
- **Shape** — Frontmatter (`goal_slug`, `iteration`, `action_id`, `reversible`) + body sections `## Goal Of Action`, `## Steps` (ordered, verb + object), `## Expected Outcome`, `## Rollback Plan` (required when `reversible: N`), `## Verification`. Template: [`templates/action-spec-template.md`](../templates/action-spec-template.md).
- **Transitions** — Written once per action. Never edited after Act starts — deviations land in the ActionLog instead.
- **Relationships** — One per approved Decision. Inputs to one ActionLog. Carries the `Rollback Plan` that Article V mandates for irreversible actions.

### 12. ActionLog

- **Purpose** — Execution record for one action: what was approved, what was done, what was skipped, what was verified, what evidence exists. One file per executed action.
- **Lives at** — `goals/<slug>/actions/iter-<n>/<action-id>.md`. Namespaced under `iter-<n>/` so recurring goals reusing `a-1`, `a-2`, … each cycle do not overwrite prior-iteration evidence (which would break `## History` row links and the trace/export immutability contract).
- **Owned by** — [`actor`](../agents/actor.md). Single writer per action. Parallel-capable: one actor per Decision when `parallel_act` is on.
- **Shape** — Frontmatter (`goal_slug`, `iteration`, `action_id`, `started_at`, `ended_at`, `status`) + body sections `## What Was Approved`, `## What Was Done`, `## What Was Skipped`, `## Verification Results`, `## Diff / Evidence`, `## Follow-ups`. Template: [`templates/action-log-template.md`](../templates/action-log-template.md).
- **Transitions** — Written once per action. `status:` is terminal at write time — one of `done` | `partial` | `stopped` | `blocked` | `failed`.
- **Relationships** — Cites the HumanApproval block as `Approval reference:`. Cites the ActionSpec when present. Cited by the iteration's Review as evidence per acceptance criterion. Counted into the lifetime `failed_acts` cap when `status: failed`.

### 13. Review

- **Purpose** — Closes one iteration. Compares outcomes to acceptance criteria criterion-by-criterion, picks exactly one of the four loop outcomes, and surfaces next-iteration handles (for `continue` / `amend`).
- **Lives at** — `goals/<slug>/reviews/<iso-timestamp>.md` (UTC, colon-free).
- **Owned by** — [`loop-reviewer`](../agents/loop-reviewer.md). Single writer.
- **Shape** — Frontmatter (`goal_slug`, `iteration`, `reviewed_at`, `outcome`) + body sections `## Acceptance Check` (per-criterion table: criterion / evidence / verdict), `## Outcome`, `## Rationale`, `## Next Steps`, `## Loop Hygiene` (one-line honest assessment of Observe coverage, Orient quality, Decide soundness, Act fidelity). Template: [`templates/review-template.md`](../templates/review-template.md).
- **Transitions** — Written once per iteration. Never revised; subsequent iterations produce new files.
- **Relationships** — Reads Goal (acceptance criteria), Orientation, latest DecisionSet (with HumanApproval), every ActionLog this iteration, prior Reviews (for follow-up tracking). Drives the orchestrator's next move via `outcome:`. The closing Review (`close-met` / `close-abandon`) is the basis for Lessons.

### 14. Verdict

- **Purpose** — The per-criterion judgement inside a Review.
- **Lives at** — Not a file. A cell value in the Review's `## Acceptance Check` table.
- **Owned by** — `loop-reviewer`.
- **Shape** — Enum: `met` | `partial` | `unmet` | `blocked`. A criterion without evidence is `unmet`, not `met` (Article X).
- **Transitions** — Per-iteration. A criterion can move `unmet` → `partial` → `met` across iterations; `blocked` indicates a dependency outside the loop's control.
- **Relationships** — One Verdict per acceptance criterion per Review. `close-met` requires every Verdict to be `met` (Article X §2).

### 15. Outcome

- **Purpose** — The loop-closure verdict, picked by `loop-reviewer` once per iteration. Drives the orchestrator's next move.
- **Lives at** — Frontmatter `outcome:` on the Review, plus the `## History` row for the closing-iteration transition.
- **Owned by** — `loop-reviewer` writes; `goal-orchestrator` consumes.
- **Shape** — Enum: `continue` | `close-met` | `close-abandon` | `amend`. Exhaustive and mutually exclusive — see [`skills/_shared/loop-pattern.md` §The four loop outcomes](../skills/_shared/loop-pattern.md).
- **Transitions** — Final once written. Drives one of four orchestrator actions: set `current_phase: observe` and re-enter Observe (`continue` — the next Observe dispatch owns the `iteration` bump per the schema, not this closure step); set `status: done` + `current_phase: closed` (`close-met`); set `status: cancelled` + `current_phase: closed` (`close-abandon`); route through `set-goal` in amend mode, then resume Observe with `current_phase: scope` (`amend` — iteration again bumped by Observe, not at amend time).
- **Relationships** — One per Review. Drives all GoalState terminal transitions.

### 16. History

- **Purpose** — Append-only audit log of every phase transition and loop-closure outcome for one Goal. The trace-loop reconstruction is anchored on it.
- **Lives at** — `## History` section in `goals/<slug>/goal-state.md`.
- **Owned by** — [`goal-orchestrator`](../agents/goal-orchestrator.md) exclusively. Append-only — never rewritten.
- **Shape** — Markdown table with columns `iteration | phase | started_at | ended_at | outcome | artifact`. `outcome` is free text for in-iteration phases (e.g., `observations captured`); a fixed enum at closure (`continue` | `close-met` | `close-abandon` | `amend`); or a typed hard-stop value (`hard-stop-iterations` | `hard-stop-rejects` | `hard-stop-failed-acts`).
- **Transitions** — One row appended per phase transition. Never mutated — auditability depends on this.
- **Relationships** — Each row points at one artifact (Observation, Orientation, DecisionSet, ActionLog, Review). Walked by [`trace-loop`](../skills/trace-loop/SKILL.md) and [`export-trace`](../skills/export-trace/SKILL.md) to reconstruct an iteration's reasoning chain.

### 17. Health

- **Purpose** — Rolling observability for one Goal. Surfaces the three hard-stop counters and lifecycle trend so the orchestrator, the human, and external observability tooling all see the same picture.
- **Lives at** — Two surfaces, one type. `## Health` section in `goals/<slug>/goal-state.md` is the **snapshot** (four lines: iteration count, consecutive rejects, lifetime failed acts, `Hard-stop status`). `goals/<slug>/health.md` is the **rolling record** (snapshot + running counters + cap progress + last five phase durations + plain-English trend paragraph). Prior `health.md` rolls into `archive/health-<iso-timestamp>.md` on overwrite.
- **Owned by** — `goal-orchestrator` exclusively, for both surfaces. Refreshed on every phase transition.
- **Shape** — Snapshot template: see `goal-state.md` §`## Health`. Rolling record template: [`templates/health-template.md`](../templates/health-template.md).
- **Transitions** — Overwritten on every phase transition. `Hard-stop status` enum: `healthy` (< 80%) | `approaching-cap` (≥ 80%) | `at-cap` (= 100%) | `over-cap-amend-pending` (after a `/goal:amend` raises a cap but before the next transition recomputes).
- **Relationships** — Computed from frontmatter caps + `## History` rows + walking the artifact tree. Read by `/goal:status` and external SRE / observability tooling (tail-able, scrape-able). Phase agents never read or write `health.md`.

### 18. Brief

- **Purpose** — Scannable summary of one iteration for recurring goals (e.g., daily brief). Designed to be read in under 60 seconds.
- **Lives at** — `goals/<slug>/brief.md` (current); date-only archive form at `goals/<slug>/archive/brief/<YYYY-MM-DD>.md` (Periodic Notes plugin convention).
- **Owned by** — `/goal:brief` command (rendered from the iteration's Orientation, DecisionSet, and ActionLogs).
- **Shape** — Frontmatter (`goal_slug`, `brief_date`, `iteration`) + body sections `## TL;DR` (three bullets max), `## What's New`, `## Recommended Today` (approved DecisionSet), `## Watching`, `## Optional Actions`. Template: [`templates/brief-template.md`](../templates/brief-template.md).
- **Transitions** — Overwritten each iteration; dated copy archived. Recurring goals only.
- **Relationships** — Reads Orientation, DecisionSet (approved-id list), ActionLogs. Consumed by humans, not the loop.

### 19. Lessons

- **Purpose** — Cross-iteration learning, captured at goal closure (or at a checkpoint on long-running goals). Read by future goal authors so the next loop of this kind starts smarter.
- **Lives at** — `goals/<slug>/lessons.md`.
- **Owned by** — User (or `loop-reviewer` in extended mode; the human owns the final wording).
- **Shape** — Frontmatter (`title`, `goal_slug`, `iteration_count`, `closed_at`, `outcome`) + body sections `## What worked`, `## What did not work`, `## What we would change about the goal definition`, `## What we would change about the loop hygiene`, `## Carry-overs for next goal`. Template: [`templates/lessons-template.md`](../templates/lessons-template.md).
- **Transitions** — Filled at closure. May be revised post-closure by the human; not the loop.
- **Relationships** — Cites Reviews, Orientations, Decisions, ActionLogs. Pure feedforward — the loop does not consume it.

### 20. Trace

- **Purpose** — End-to-end reconstruction of the reasoning chain for one iteration: acceptance criterion → Review verdict → ActionLog evidence → approved Decision → Orientation claim → Observation signals. Transient by default.
- **Lives at** — Console output of [`trace-loop`](../skills/trace-loop/SKILL.md) (always). Optional file at `goals/<slug>/traces/iter-<n>-<iso-timestamp>.md` when the user opts in. JSON export at adopter-chosen path via [`export-trace`](../skills/export-trace/SKILL.md) (OpenTelemetry GenAI / Langfuse / raw formats).
- **Owned by** — `trace-loop` and `export-trace` skills. Read-only on every other artifact; never mutates state.
- **Shape** — Markdown chain per acceptance criterion, with `[gap]` markers where a chain link is missing. JSON export carries the OTel GenAI span structure for ingestion by Langfuse / Datadog / Helicone / Arize / Phoenix.
- **Transitions** — Generated on demand. Not part of the loop's state.
- **Relationships** — Reads `## History`, Goal acceptance criteria, every iteration-scoped artifact. Writes nothing unless explicitly persisted.

### 21. GoalCard + ObserveSourceDatasheet

- **Purpose** — One-page audit surfaces. The GoalCard is the elevator pitch: name, owner, approver, purpose, in-scope, out-of-scope, acceptance summary, known limitations, risks and mitigations, dependencies, reversibility profile, audit trail. The ObserveSourceDatasheet is the per-source provenance and reliability sheet read by the observer on every dispatch.
- **Lives at** — `goals/<slug>/card.md` (one per goal); `goals/<slug>/sources/<source-id>.md` (one per declared `observe_source`).
- **Owned by** — `set-goal` in extended mode (creation); `/goal:amend` (refresh on amendment).
- **Shape** — GoalCard: [`templates/goal-card-template.md`](../templates/goal-card-template.md), inspired by Mitchell et al. (Model Cards, 2019). ObserveSourceDatasheet: [`templates/observe-source-datasheet-template.md`](../templates/observe-source-datasheet-template.md), inspired by Gebru et al. (Datasheets for Datasets, 2021).
- **Transitions** — Refreshed on amendment. Not mutated by the loop.
- **Relationships** — GoalCard summarises Goal; never duplicates it (contract wins on disagreement). Datasheet read by `observer` before every scan; declared row in Goal's `## Observe Sources` is the join key.

### 22. SessionGoal

- **Purpose** — Session-scoped intent keeping an agentic tool aligned on one sitting's outcome. Distinct from a Goal Loop iteration goal — no phases, no act gate, no `goals/<slug>/` state folder.
- **Lives at** — `session-goals/<slug>.md` (one file per session goal).
- **Owned by** — [`create-goal`](../skills/create-goal/SKILL.md) skill (creation); [`activate-goal`](../skills/activate-goal/SKILL.md) skill (activation timestamps and `## Activation notes`).
- **Shape** — Frontmatter (`slug`, `intent`, `success_criterion`, `stop_condition`, `anti_goals`, `time_budget`, `reversibility`, `status`, `tool`) + body sections `## Intent`, `## Success criterion`, `## Stop condition`, `## Anti-goals`, `## Time budget`, `## Reversibility note`, `## Activation notes`. Template: [`templates/session-goal-template.md`](../templates/session-goal-template.md).
- **Transitions** — `draft` → `active` (on `/set-goal`) → `done` | `cancelled` (on `/set-goal --clear` or stop-condition met). Per-tool activation: native `/goal` stop-hook in Claude Code, `SESSION-GOAL.md` in Codex, `.cursor/rules/session-goal.mdc` in Cursor.
- **Relationships** — None to Goal. Lives in a separate root (`session-goals/` vs. `goals/`). See [`docs/session-goal-best-practices.md`](session-goal-best-practices.md).

### 23. AmendmentRecord

- **Purpose** — One proposal, one file, for any change to the constitution. Required by [`memory/constitution.md`](../memory/constitution.md) §Amendment process — the constitution may not be edited silently.
- **Lives at** — `goals/<slug>/amendments/<YYYY-MM-DD>-amend-<n>.md`.
- **Owned by** — Human proposer.
- **Shape** — Frontmatter (`title`, `article_touched`, `proposed_at`, `proposed_by`, `status`) + body sections `## Current text`, `## Proposed text`, `## Rationale`, `## Affected templates / agents / skills`, `## Version bump`, `## Human approval`. Template: [`templates/constitution-amendment-template.md`](../templates/constitution-amendment-template.md).
- **Transitions** — `proposed` → `accepted` | `rejected`. Acceptance requires the `## Human approval` block filled in.
- **Relationships** — Targets one constitution article. Lists affected templates / agents / skills so downstream drift can be checked.

### 24. Index

- **Purpose** — Project-level roster of every goal under `goals/`. Active and paused goals refresh in place; closed goals append immutable rows.
- **Lives at** — `goals/INDEX.md`.
- **Owned by** — `goal-orchestrator`. Refreshed on every state transition for non-terminal goals; appended on closure.
- **Shape** — Markdown table: `slug | status | intent (one-line) | mode | iteration | last_updated_at | outcome | folder`. Sorted by `last_updated_at` descending. Template: [`templates/goal-archive-template.md`](../templates/goal-archive-template.md).
- **Transitions** — Closed rows are immutable; active rows overwrite in place. Removing a goal folder requires removing its row in the same commit.
- **Relationships** — Surfaces every Goal in the project. Read by `/goal:list` and the conductor's resume-detection step ([`skills/_shared/loop-pattern.md` §Detect resume vs. fresh start](../skills/_shared/loop-pattern.md)).

## The agents that operate on types

Lifted from [`tool-matrix.md`](tool-matrix.md) and [the ownership matrix](../skills/_shared/goal-state.md#ownership-matrix). Nine agents total: one orchestrator, five phase, three consult.

| Agent | Class | Writes | Reads | Tools |
|---|---|---|---|---|
| [`goal-orchestrator`](../agents/goal-orchestrator.md) | orchestrator | GoalState (`goal-state.md`), Health (`health.md`), History | Goal, latest artifact per phase, every iteration's artifacts at closure | Read, Grep, Edit, Write, AskUserQuestion |
| [`observer`](../agents/observer.md) | phase | Observation | Goal, prior Observations for same source, ObserveSourceDatasheet | Read, Grep, Write, Bash, WebFetch, WebSearch |
| [`orienter`](../agents/orienter.md) | phase | Orientation (archives prior) | Goal, all iteration Observations (or MergedObservations), prior Orientation, latest Review | Read, Edit, Write |
| [`decider`](../agents/decider.md) | phase | DecisionSet (append), Decisions within it | Goal, Orientation, prior DecisionSets, latest ActionLogs, latest Review | Read, Edit, Write |
| [`actor`](../agents/actor.md) | phase | ActionLog | Goal, DecisionSet (incl. HumanApproval), prior ActionLogs, Orientation | Read, Edit, Write, Bash |
| [`loop-reviewer`](../agents/loop-reviewer.md) | phase | Review | Goal, Orientation, latest DecisionSet, all iteration ActionLogs, prior Reviews | Read, Edit, Write, Grep |
| [`goal-critic`](../agents/goal-critic.md) | consult | — (console only) | drafted Goal, constitution, goal-orientation doc, method | Read, Grep |
| [`signal-deduper`](../agents/signal-deduper.md) | consult | MergedObservations | all per-source Observations this iteration, Goal | Read, Edit, Write, Grep |
| [`risk-scout`](../agents/risk-scout.md) | consult | — (console / transient) | Goal, Orientation, DecisionSet, Reviews, constitution, method | Read, Grep |

## The skills that compose operations

Thirteen skills. The conductors gate, dispatch, and persist; the phase skills wrap a single phase agent dispatch; the audit skills are read-only.

| Skill | Inputs | Outputs | Side effects |
|---|---|---|---|
| [`goal-loop`](../skills/goal-loop/SKILL.md) | Goal slug (or fresh) | Iteration progression | Dispatches every phase skill in sequence; gates with user |
| [`set-goal`](../skills/set-goal/SKILL.md) | User intake (or amend mode) | Goal body sections + GoalCard + ObserveSourceDatasheets | Holds goal gate; clarity gate on each acceptance criterion |
| [`observe`](../skills/observe/SKILL.md) | Goal | Observation(s) + optional MergedObservations | Dispatches N observers in parallel; consults signal-deduper at fan-in |
| [`orient`](../skills/orient/SKILL.md) | Observations | Orientation | Archives prior Orientation |
| [`decide`](../skills/decide/SKILL.md) | Orientation | DecisionSet + HumanApproval | Sole writer of HumanApproval; optionally consults risk-scout |
| [`act`](../skills/act/SKILL.md) | DecisionSet + HumanApproval | ActionLog(s) | Dispatches M actors when `parallel_act` on; refuses without approval |
| [`review-loop`](../skills/review-loop/SKILL.md) | Goal, Orientation, DecisionSet, ActionLogs | Review (with Outcome) | Routes amend through set-goal; routes close to orchestrator |
| [`acceptance-criteria-helper`](../skills/acceptance-criteria-helper/SKILL.md) | One vague criterion | One EARS-shaped falsifiable criterion | Used by set-goal on clarity-gate failure |
| [`trace-loop`](../skills/trace-loop/SKILL.md) | Goal slug + iteration | Trace (console; optional file) | Read-only |
| [`export-trace`](../skills/export-trace/SKILL.md) | Goal slug + iteration (or `--all`) + format | JSON trace (OTel GenAI / Langfuse / raw) | Read-only |
| [`list-goals`](../skills/list-goals/SKILL.md) | (optional filter) | Index view | Read-only; portfolio scan |
| [`welcome`](../skills/welcome/SKILL.md) | Mode (tour / hello / docs) | Console walkthrough | First-time guided welcome |
| [`create-goal`](../skills/create-goal/SKILL.md) | User intent | SessionGoal | Writes `session-goals/<slug>.md` |
| [`activate-goal`](../skills/activate-goal/SKILL.md) | SessionGoal slug | Activation directive per tool | Native `/goal` (Claude Code), `SESSION-GOAL.md` (Codex), `.cursor/rules/session-goal.mdc` (Cursor) |

## State transitions (the iteration as a function)

One iteration is a deterministic transform on the Goal's file-system state:

```
iterate(Goal, OldGoalState, ObserveSources) -> NewGoalState x Observation* x [MergedObservations] x Orientation x DecisionSet x HumanApproval x ActionLog* x Review

where:
  Observation*       = { Observation_i  for i in 1..N(ObserveSources)   when parallel_observe }
                       | { Observation_1 }                              when single-source
  MergedObservations = signal_deduper(Observation*)                     when N >= 2; absent otherwise
  Orientation        = orienter(Goal, Observation* or MergedObservations, prior_Orientation, latest_Review)
  DecisionSet        = decider(Goal, Orientation, prior_DecisionSets, latest_ActionLogs, latest_Review)
  HumanApproval      = decide_skill_gate(DecisionSet)         -- main-thread AskUserQuestion
  ActionLog*         = { actor(d, ActionSpec_d)  for d in HumanApproval.approved_ids }
  Review             = loop_reviewer(Goal, Orientation, DecisionSet, HumanApproval, ActionLog*)
  Outcome            = Review.outcome  in { continue, close-met, close-abandon, amend }

  NewGoalState       = orchestrator_apply(OldGoalState, Outcome):
    continue       -> current_phase <- observe                        ; (iteration is bumped by the *next* Observe dispatch, not here — single-owner rule per schema)
    close-met      -> status <- done,      current_phase <- closed
    close-abandon  -> status <- cancelled, current_phase <- closed
    amend          -> route through set-goal amend mode; then current_phase <- scope ; (iteration again bumped by Observe on resume, not at amend time)

invariants refreshed each transition:
  History.append(row)
  Health.snapshot()              -- inside goal-state.md
  health.md.overwrite(prior -> archive/)
```

The conductor never does phase work itself. Each line of the transform is one specialist subagent dispatch, gated by the orchestrator and (where required) by the human.

## Constraints

The type-system invariants below are derived from the constitution. Every one of them is enforced at the file-system level by a single writer plus a verify check.

- An **Observation cannot exist without a declared ObserveSource** — `source_id` must match a row in Goal's `## Observe Sources`. (Article I.)
- An **Orientation claim cannot exist without an Observation citation** — every bullet in `## Summary`, `## What's New`, `## What's Blocked`, `## What's At Risk` cites an `observations/<file>.md` signal index. Unsourced claims belong in `## Open Questions` or `## Contradictions`. (Article IV.)
- A **Decision's `Reversible: N` requires an ActionSpec with a `## Rollback Plan`** — and the ActionLog cannot record `status: done` without referencing that rollback plan. (Article V.)
- **HumanApproval is the sole gate for irreversible actions** — `act_gate: low-risk-auto` covers reversible actions only; irreversible actions always require explicit approval regardless of policy. (Article III §2.)
- A **Review's `outcome: close-met` requires every per-criterion Verdict to be `met`** (or `not_applicable` where the criterion is conditional). Partial / unknown verdicts block closure. (Article X §2.)
- **GoalState transitions to `current_phase: closed` only via `close-met` or `close-abandon`** — recorded in `## History` and reflected in `status: done | cancelled`. No silent shutdowns. (Article X §1.)
- **History is append-only** — never rewrite a row. Auditability depends on it. (Article VIII.)
- **No agent edits another agent's artifacts** — phase isolation is enforced by the ownership matrix in [the schema](../skills/_shared/goal-state.md). Disagreements surface through the next phase, not by rewriting upstream output. (Article II.)
- **Goals change only through structured amendment** — ad-hoc redefinition mid-iteration is forbidden. The amend path re-runs the goal gate via `set-goal`. (Article I §4.)
- **GoalState cannot iterate past a 100% hard-stop cap** — `max_iterations` / `max_consecutive_rejects` / `max_failed_acts`. The orchestrator stops dispatching regardless of human preference; the only escape is `/goal:amend` (raise the cap, recorded) or `/goal:close <slug> close-abandon` (recorded rationale). (Article VI.)

## Hard-stop caps (the three failure modes as types)

Three pre-declared counters on the GoalState bound the loop's lifetime against the three canonical death-spiral shapes. Each cap is optional frontmatter on `goal-state.md`; defaults apply when omitted. The orchestrator recomputes counters at every phase transition and refreshes `## Health`. At 80% of any cap the orchestrator surfaces `AskUserQuestion` (continue with risk / amend / pause / close-abandon); at 100% the loop **must stop** until `/goal:amend` raises the cap or `/goal:close` records abandonment.

| Cap | Default | Death-spiral shape | Counter source |
|---|---|---|---|
| `max_iterations` | 25 | **Time spiral** — the loop runs without converging | `iteration:` frontmatter |
| `max_consecutive_rejects` | 3 | **Decision spiral** — the decider keeps proposing acts the human keeps rejecting | Consecutive History rows with rejection outcome |
| `max_failed_acts` | 5 | **Act spiral** — actors keep `status: failed` | Lifetime count of ActionLogs with `status: failed` |

The 100% gate is constitutional ([Article VI](../memory/constitution.md)). See [`docs/death-spirals.md`](death-spirals.md) for diagnostic shapes and [`method.md` §Hard-stop gates](method.md#hard-stop-gates) for the contract.

## What this document is NOT

- **Not a tutorial.** Use [`getting-started.md`](getting-started.md) or run `/goal:welcome`.
- **Not a reference.** Use [`method.md`](method.md) for the canonical method definition and [`skills/_shared/goal-state.md`](../skills/_shared/goal-state.md) for the schema.
- **Not a glossary.** Use [`glossary.md`](glossary.md) for term-by-term definitions.
- **Not an API spec.** There is no API — the loop runs against file-system state.

## See also

- [`method.md`](method.md) — canonical method definition (phases, agents, gates, state model).
- [`skills/_shared/goal-state.md`](../skills/_shared/goal-state.md) — schema and ownership matrix.
- [`skills/_shared/loop-pattern.md`](../skills/_shared/loop-pattern.md) — conductor rules and the four loop outcomes.
- [`glossary.md`](glossary.md) — quick definitions per term.
- [`tool-matrix.md`](tool-matrix.md) — per-agent tool list audit.
- [`non-negotiable-guarantees.md`](non-negotiable-guarantees.md) — the thirteen hard promises with article and file citations.
- [`death-spirals.md`](death-spirals.md) — diagnostic catalogue for the three hard-stop shapes.
- [`../memory/constitution.md`](../memory/constitution.md) — the ten articles every invariant derives from.
