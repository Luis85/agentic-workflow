---
title: Goal Loop — Skills
folder: plugin-v2/skills
description: Reusable how-tos for each phase of the Goal Loop, plus shared contracts.
entry_point: true
---

# Skills

Reusable how-tos for the Goal Loop. Each skill auto-triggers from natural language via the trigger phrases in its frontmatter, or can be invoked explicitly with `/<skill-name>`. The slash-command surface under `/goal:*` ([`../commands/goal/`](../commands/goal/)) wraps the per-phase skills with thin, scriptable entry points.

## Conductor and phase skills

| Skill | When to use | Dispatches |
|---|---|---|
| [`goal-loop`](goal-loop/SKILL.md) | Drive a goal end-to-end — detect resume vs. new, iterate Observe → Orient → Decide → Act → Review. The conductor. | per-phase skills |
| [`set-goal`](set-goal/SKILL.md) | Define a new goal or amend an existing one. Structured intake with the falsifiability check. Optionally consults `goal-critic`. | — (writes `goal-state.md` directly; consults `goal-critic`) |
| [`observe`](observe/SKILL.md) | Run the Observe phase. Parallel-capable when sources are independent. | `observer` × N, optionally `signal-deduper` |
| [`orient`](orient/SKILL.md) | Run the Orient phase. Synthesise observations vs. goal + history. | `orienter` |
| [`decide`](decide/SKILL.md) | Run the Decide phase. Propose a ranked decision set and gate the act decision with the user. | `decider`, optionally `risk-scout` |
| [`act`](act/SKILL.md) | Run the Act phase against the human-approved decision set. Fan out one actor per independent action. | `actor` × M |
| [`review-loop`](review-loop/SKILL.md) | Close the iteration. Choose `continue` / `close-met` / `close-abandon` / `amend`. | `loop-reviewer` |

## Helper skills

| Skill | When to use | Surface |
|---|---|---|
| [`welcome`](welcome/SKILL.md) | First-time guided welcome. Detects prior use, then runs a 60-second tour, scaffolds + drives a hello-world iteration from [`../examples/hello-loop/goal-state.md`](../examples/hello-loop/goal-state.md), or hands off to [`../docs/getting-started.md`](../docs/getting-started.md). Invoked by [`/goal:welcome`](../commands/goal/welcome.md). | console + (hello path only) `goals/hello-loop/` scaffold. Sequences the per-phase skills; introduces no new agent. |
| [`list-goals`](list-goals/SKILL.md) | Portfolio view — scan `goals/`, summarise each `goal-state.md`, emit a recency-sorted table with phase, iteration, status, last activity, and next command. Read-only. Invoked by [`/goal:list`](../commands/goal/list.md); also called from `welcome` Welcome-back mode when more than three goals are resumable. | console only; flags stalled goals (status `active | paused | blocked`, `updated_at` older than 7 days). |
| [`acceptance-criteria-helper`](acceptance-criteria-helper/SKILL.md) | Walk a user through writing or sharpening a falsifiable acceptance criterion. Invoked when `set-goal`'s clarity gate flags a criterion, or when `loop-reviewer` surfaces an unmeasurable one. | console only; produces an amend-ready criterion block. |
| [`trace-loop`](trace-loop/SKILL.md) | Reconstruct the full reasoning trail for one iteration — criterion → review verdict → action evidence → decision → orientation → observations. Read-only; surfaces gaps. | console + optional `goals/<slug>/traces/iter-<n>-<iso-timestamp>.md`. |
| [`export-trace`](export-trace/SKILL.md) | Machine-facing sibling of `trace-loop`. Exports a Goal Loop iteration as OpenTelemetry GenAI trace JSON (formats: `otel-genai` / `langfuse` / `raw`) for ingestion into observability tooling (Langfuse, Datadog, Helicone, Arize, Phoenix). Read-only. Invoked by [`/goal:export-trace`](../commands/goal/export-trace.md). | stdout (default) or `goals/<slug>/traces/iter-<n>-<format>.json`. |
| [`create-goal`](create-goal/SKILL.md) | Interactive interview that produces a session-scoped goal at `session-goals/<slug>.md`. Distinct from [`set-goal`](set-goal/SKILL.md), which is the Goal Loop intake. Invoked by [`/create-goal`](../commands/create-goal.md). | one file: `session-goals/<slug>.md`. Hands off to [`activate-goal`](activate-goal/SKILL.md) when the user opts to save-and-activate. |
| [`activate-goal`](activate-goal/SKILL.md) | Activate a session-goal file in the current tool — native `/goal` in Claude Code, `SESSION-GOAL.md` in Codex, `.cursor/rules/session-goal.mdc` in Cursor. Also handles `--clear` tear-down. Dispatched by [`/set-goal`](../commands/set-goal.md). | adapter artifact per tool + stamp on `session-goals/<slug>.md`'s `## Activation notes`. |

## Shared contracts

Every skill (and every conductor that invokes a skill) reads these first:

- [`_shared/loop-pattern.md`](_shared/loop-pattern.md) — generic rules common to all Goal Loop conductors: how to gate with the user, the four loop-closure outcomes, scope discipline, error escalation, and resume / re-entry rules.
- [`_shared/goal-state.md`](_shared/goal-state.md) — the schema and ownership contract for `goals/<slug>/goal-state.md`.

## Authoring conventions

- Each skill lives in its own folder with a single `SKILL.md` entry point.
- Frontmatter must include `name`, `description` (with trigger phrases for natural-language auto-load), and `argument-hint` where applicable.
- Body order: `# Title` → `## Read first` → `## What you do, step by step` (numbered steps) → `## Outputs` → `## Boundaries` → `## References`.
- Skills reference templates by relative path: `../../templates/<name>-template.md`.
- Skills reference the method spec by relative path: `../../docs/method.md`.

See [`../docs/customizing.md`](../docs/customizing.md) for how to add domain-specific skills without forking the plugin.
