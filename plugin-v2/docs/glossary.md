---
title: Goal Loop — Glossary
description: Quick definitions of the terms the goal-loop plugin uses, lifted from the canonical method and state contracts so newcomers do not have to chase cross-references.
folder: plugin-v2/docs
---

# Goal Loop — Glossary

> Quick definitions of the terms the plugin uses, lifted from the canonical [`method.md`](method.md) and [`skills/_shared/goal-state.md`](../skills/_shared/goal-state.md) so a domain-neutral newcomer does not have to chase cross-references. Each entry points back at its authoritative source; this file is a lookup, not a redefinition.

> **Authoritative sources** (where the contracts behind each term live):
> - Method definition: [`method.md`](method.md)
> - State schema and ownership: [`../skills/_shared/goal-state.md`](../skills/_shared/goal-state.md)
> - Constitution: [`../memory/constitution.md`](../memory/constitution.md)
> - Plugin manifest: [`../.claude-plugin/plugin.json`](../.claude-plugin/plugin.json)

## Goal

The contract for a loop. Declares **intent**, **constraints**, **acceptance criteria**, **mode**, **cadence** (if recurring), **observe sources**, and an **act-gate policy**. Lives at `goals/<slug>/goal-state.md`. A goal is mutable only through structured amendment — ad-hoc redefinition mid-iteration is forbidden by [Article I](../memory/constitution.md). See [`method.md` §Core concepts](method.md#goal).

## Goal slug

The kebab-case identifier for one goal. Matches the parent folder name under `goals/`. Same slug appears in every artifact for that goal — observations, decisions, actions, reviews, lessons. Owned by `set-goal` and immutable after creation. See [the schema](../skills/_shared/goal-state.md#yaml-frontmatter).

## Iteration

One pass of the four phases (Observe → Orient → Decide → Act), closed by a Review. Counted by `iteration:` in frontmatter, starts at `0`, incremented by `goal-orchestrator` at each new Observe. One iteration at a time — the next begins only when the current `review.md` records `continue` or `amend`. See [Article VI](../memory/constitution.md).

## Phase

One of the four execution phases (Observe, Orient, Decide, Act) or one of the two pseudo-phases (`scope`, `closed`) that bracket a goal's life. See [`method.md` §The four phases](method.md#the-four-phases).

## Phase agent

A specialist subagent that owns exactly one phase artifact: `observer`, `orienter`, `decider`, `actor`, or `loop-reviewer`. Each phase agent writes only its own artifacts; no agent edits another's output. See [Article II](../memory/constitution.md) and [`AGENTS.md` §Subagent roster](../AGENTS.md).

## Goal gate

The human sign-off that clears `goal_signed_off: true` before iteration 1 begins. One of two non-negotiable gates per [Article III](../memory/constitution.md). Without it, no phase agent runs.

## Act gate

The human approval of the decision set before any irreversible action executes. Reversible, low-risk actions may be auto-approved only when the goal explicitly declares `act_gate: low-risk-auto`. The second non-negotiable gate per [Article III](../memory/constitution.md). The `## Human Approval` block in `decisions.md` is owned solely by the `decide` skill — see [the schema](../skills/_shared/goal-state.md#related-ownership--decisionsmd--human-approval).

## Observe source

A concrete place the `observer` reads to gather raw signals: a feed, repo, inbox, API, document, sensor, person, or command. Declared as a row in `## Observe Sources` with `id`, `type`, and `target`. At least one source per goal. Vague categories are not sources; "the team chat" is not, "the `#release` channel in tool X" is. See [the schema](../skills/_shared/goal-state.md#observe-sources).

## Reversible action

An action whose effect on the world can be undone without coordination, time pressure, or coordination cost. Archiving an internal draft, saving a working copy you can roll back to, renaming a private folder (and, in software, committing locally on an unpushed branch) are reversible. When unsure, treat as irreversible per [Article V](../memory/constitution.md).

## Irreversible action

An action whose effect cannot be undone by the actor alone — sending a customer email, publishing an announcement, deleting records of record, moving money, anything that crosses a system boundary (and, in software, `git push --force`, deploys, deletes). Always carries a **rollback plan** in its action spec; no rollback plan, no execution. Always requires a human Act gate regardless of policy.

## Rollback plan

A short, concrete description of how to undo an irreversible action if it produces the wrong outcome. Lives inside the action spec, alongside the action itself. Required by [Article V](../memory/constitution.md) — "no rollback plan, no execution".

## Acceptance criterion

A falsifiable condition that decides whether the goal is met. **Falsifiable** means an outside observer, given the artifact under review, can mark it met or unmet without consulting the author. The canonical example: "Make it better" is not falsifiable; "engagement on landing page > 8% by end of month, measured by event X in tool Y" is. The clarity gate in `set-goal` loops on a criterion until it is falsifiable. See [`goal-orientation.md` §What "falsifiable" means here](goal-orientation.md#what-falsifiable-means-here).

### EARS patterns (the five falsifiable shapes)

EARS (Mavin et al., 2009) is the structured-sentence form the plugin uses for acceptance criteria. Five patterns cover every shape; each maps to one falsifiable sentence with named slots. Full entry below at [§EARS](#ears-easy-approach-to-requirements-syntax).

| Pattern | Shape | One-line example |
|---|---|---|
| Ubiquitous | `The <system> shall <response>.` | The redirect map shall return 301 for every legacy URL. |
| Event-driven | `When <trigger>, the <system> shall <response>.` | When a crawler hits `/old/*`, the wiki shall return a 301 to the renamed slug. |
| State-driven | `While <state>, the <system> shall <response>.` | While the goal is `status: active`, the orchestrator shall block direct edits to `goal-state.md` from phase agents. |
| Optional feature | `Where <feature>, the <system> shall <response>.` | Where `parallel_observe: true`, the orchestrator shall dispatch one observer per declared source concurrently. |
| Unwanted behaviour | `If <unwanted condition>, then the <system> shall <mitigation>.` | If any cap reaches 100%, then the orchestrator shall stop dispatching the next phase. |

A criterion that does not fit one of these five shapes is almost always under-specified — surface it through [`acceptance-criteria-helper`](../skills/acceptance-criteria-helper/SKILL.md) before sign-off.

## EARS (Easy Approach to Requirements Syntax)

Five-pattern structured syntax for writing unambiguous acceptance criteria (Mavin et al., 2009): Ubiquitous, Event-driven, State-driven, Optional feature, Unwanted behaviour. Each pattern is a single sentence with named slots. Used by [`../templates/acceptance-criteria-template.md`](../templates/acceptance-criteria-template.md) and surfaced as `AskUserQuestion` options by [`../skills/acceptance-criteria-helper/SKILL.md`](../skills/acceptance-criteria-helper/SKILL.md). For the five patterns inline with examples, see [§Acceptance criterion → EARS patterns](#ears-patterns-the-five-falsifiable-shapes).

## Frontmatter

The YAML block at the top of every plugin artifact (`---` delimited), parsed by Obsidian, Dataview, and the plugin's verify scripts. Carries the typed contract for each artifact — `goal_slug`, `iteration`, `status`, `current_phase`, timestamps, ownership keys. The narrative body sections that follow are for humans; the frontmatter is for tooling and for the orchestrator's state-machine transitions. Drift from canonical frontmatter keys is treated as a contract defect — see [`../scripts/check-frontmatter.sh`](../scripts/check-frontmatter.sh).

## Constraint

A hard limit the goal must respect: time, budget, scope, policy, tempo, blackout window, escalation rule. Mirrors the `constraints` frontmatter list. Constraint violations drop an action entirely; ranking dimensions only reorder. See [`method.md` §Goal](method.md#goal) and [the schema](../skills/_shared/goal-state.md#constraints).

## Mode

One of two shapes a goal can take: **one-shot** (close the loop after one Act+Review) or **recurring** (iterate until stopped). Recurring goals must declare a `cadence` and a `Stop condition` in `## Mode & Cadence`. See [`method.md` §Use-case patterns](method.md#use-case-patterns).

## Cadence

For recurring goals: how often a loop runs — `daily 09:00 local`, `weekly Monday`, `ad-hoc`, `event-driven`, etc. **Informational only.** The plugin schedules nothing; cadence is a contract the adopter wires to their own scheduler. See [`cadence-recipes.md`](cadence-recipes.md).

## Cap (hard-stop)

One of three pre-declared limits (`max_iterations`, `max_consecutive_rejects`, `max_failed_acts`) that force the loop to a controlled close. Caps are advisory at 80% (the `goal-orchestrator` surfaces `AskUserQuestion` with continue / amend / pause / close-abandon choices); mandatory at 100% (the loop stops unless `/goal:amend` raises the cap). Cap values live in optional frontmatter on `goal-state.md`; counters live in `## Health`. The 100% gate is constitutional — see [Article VI](../memory/constitution.md). See [`method.md` §Hard-stop gates](method.md#hard-stop-gates) and [the schema](../skills/_shared/goal-state.md#hard-stop-caps).

## Death spiral

A loop that keeps iterating without progressing on its acceptance criteria. The three hard-stop caps detect the three canonical shapes: **time spiral** (iteration count grows without convergence, bounded by `max_iterations`), **decision spiral** (consecutive decision sets keep being rejected at the act gate, bounded by `max_consecutive_rejects`), **act spiral** (actors keep returning `status: failed`, bounded by `max_failed_acts`). When any cap reaches 100% the loop must stop and either amend the goal or close-abandon — continuing past the cap is forbidden by [Article VI](../memory/constitution.md).

## Health (loop)

The cap-counter snapshot recorded in the `## Health` section of `goal-state.md`. Owned exclusively by `goal-orchestrator` and refreshed on every phase transition. Surfaces three counters (iteration count, consecutive rejects, lifetime failed acts) against their caps plus a `Hard-stop status` of `healthy` (< 80% of every cap) | `approaching-cap` (≥ 80% of any cap) | `at-cap` (= 100% of any cap) | `over-cap-amend-pending` (after `/goal:amend` raises the cap but before the next phase transition recomputes). See [the schema](../skills/_shared/goal-state.md#health) and [`method.md` §Hard-stop gates](method.md#hard-stop-gates).

## Goal health

Per-goal observability surface. The orchestrator refreshes `goals/<slug>/health.md` on every phase transition with counters (iterations, approval ratio, action statuses, review outcomes), cap progress, recent phase durations, and a plain-English trend line. `/goal:status` reads it; external observability tooling (Langfuse, Datadog) can tail or scrape it. Companion to the in-state `## Health` snapshot in `goal-state.md` — the section is the snapshot, the file is the rolling record. See [`templates/health-template.md`](../templates/health-template.md).

## Loop closure outcomes

After Review, `loop-reviewer` returns exactly one of four outcomes recorded in the review's frontmatter:

- `continue` — acceptance criteria not yet met; re-enter Observe.
- `close-met` — all acceptance criteria met; `status: done`.
- `close-abandon` — goal explicitly abandoned with rationale; `status: cancelled`.
- `amend` — goal definition needs revision (human-approved), then continue.

See [`skills/_shared/loop-pattern.md` §The four loop outcomes](../skills/_shared/loop-pattern.md).

## Per-criterion verdicts

Inside a review, each acceptance criterion gets one of: `met` | `partial` | `unmet` | `blocked`. A criterion without evidence is `unmet`, not `met`. Closure on `close-met` requires `met` on every criterion with evidence cited per [Article X](../memory/constitution.md). See [`agents/loop-reviewer.md`](../agents/loop-reviewer.md).

## Status state machine

The `status:` frontmatter field. States and transitions:

```
draft → active → (paused | blocked | active) → (done | cancelled)
```

- `draft` — created by `set-goal`, before the goal gate is cleared.
- `active` — goal gate cleared; loop iterates.
- `paused` — user-initiated halt; resumes back to `active` at the same `current_phase`.
- `blocked` — escalation triggered; resumes when blocker is cleared.
- `done` — `loop-reviewer` returned `close-met`. Terminal.
- `cancelled` — `loop-reviewer` returned `close-abandon`. Terminal.

See [the schema §Status state machine](../skills/_shared/goal-state.md#status-state-machine).

## Session goal

Session-scoped intent that keeps an agentic tool aligned on what the user wants the *current sitting* to produce. Lives one-file-per-goal under `session-goals/<slug>.md`. Distinct from a Goal Loop iteration goal (above) — no phases, no act gate, no `goals/<slug>/` state folder. Authored by [`create-goal`](../skills/create-goal/SKILL.md), activated by [`activate-goal`](../skills/activate-goal/SKILL.md). See [`../commands/create-goal.md`](../commands/create-goal.md) and `docs/session-goal-best-practices.md`.

## Stop condition

The concrete trigger that ends a session goal. In Claude Code, the native `/goal` command holds the assistant in the session until the stop condition is met (or `/set-goal --clear` is run). In Codex and Cursor, the stop condition is part of the activated `SESSION-GOAL.md` or `.cursor/rules/session-goal.mdc` directive — the tool honours it for the rest of the session. The condition is observer-checkable, like a Goal Loop acceptance criterion: "Until I'm done" is not a stop condition; "docs/prd.md exists, signed off, with section X populated" is.

## Goal card

One-page summary of what a Goal Loop goal is, who owns it, what it claims, and what it cannot do. Inspired by Mitchell et al. (Model Cards, 2019). Lives at `goals/<slug>/card.md`. Filled at goal creation by [`set-goal`](../skills/set-goal/SKILL.md) (extended mode); refreshed on amendment via [`/goal:amend`](../commands/goal/amend.md). The card is the auditor's first surface and the adopter's elevator pitch; the full contract lives in `goal-state.md`. See [`../templates/goal-card-template.md`](../templates/goal-card-template.md) and [Guarantee 13](non-negotiable-guarantees.md).

## Observe-source datasheet

Provenance + reliability sheet for one observe source. Inspired by Gebru et al. (Datasheets for Datasets, 2021). One sheet per declared `observe_source`. Lives at `goals/<slug>/sources/<source-id>.md`. Declares provenance, freshness, coverage, reliability, biases, access model, privacy stance, and failure mode. Read by the [`observer`](../agents/observer.md) on every dispatch so it knows the source's profile before it scans. See [`../templates/observe-source-datasheet-template.md`](../templates/observe-source-datasheet-template.md).

## `current_phase` enum

The `current_phase:` frontmatter field. Records where the loop is right now. Values:

- `scope` — pseudo-phase. Owned by `set-goal`; active after goal-gate sign-off, before the first Observe.
- `observe` — Observe phase running.
- `orient` — Orient phase running.
- `decide` — Decide phase running (or at the act gate).
- `act` — Act phase running.
- `review` — Review phase running.
- `closed` — pseudo-phase. Terminal state after `close-met` or `close-abandon`. Owned by `goal-orchestrator`.

The two pseudo-phases (`scope`, `closed`) sit alongside the four execution phases but have no specialist subagent — `set-goal` owns `scope` transitions and `goal-orchestrator` owns the transition to `closed`. See [`method.md` §The four phases](method.md#the-four-phases).

## Canonical enums

The constitution's [Article II §4 (canonical enum lock)](../memory/constitution.md) treats drift from the values below as a contract defect. Every plugin artifact uses these values verbatim — no synonyms, no localisations.

| Enum | Canonical values | Defined in | Used by |
|---|---|---|---|
| `status` | `draft` \| `active` \| `paused` \| `blocked` \| `done` \| `cancelled` | §"Status state machine" above | `goal-state.md` frontmatter |
| `current_phase` | `scope` \| `observe` \| `orient` \| `decide` \| `act` \| `review` \| `closed` | §"`current_phase` enum" above | `goal-state.md` frontmatter |
| Action-log `status` | `done` \| `partial` \| `stopped` \| `blocked` \| `failed` | [`../templates/action-log-template.md`](../templates/action-log-template.md) §"Status enum — canonical boundaries" | `actions/iter-<n>/<id>.md` frontmatter, `## History` rows |
| Per-criterion `verdict` | `met` \| `partial` \| `unmet` \| `blocked` | §"Per-criterion verdicts" above | Review files |
| Loop-closure `outcome` | `continue` \| `close-met` \| `close-abandon` \| `amend` | §"Loop closure outcomes" above | Review files, `## History` rows |
| `reversible` | `Y` \| `N` | [`../agents/decider.md`](../agents/decider.md) §"Procedure" | Decision proposals, `decisions.md` |

A reader who has not assembled this table from the constitution and the schema independently will see enum names without values in Article II §4. This consolidator is the canonical lookup; every other reference cites back here.
