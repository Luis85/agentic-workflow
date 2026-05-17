---
title: /goal commands
folder: plugin-v2/commands/goal
description: Slash-command surface for the goal-loop plugin. Each command wraps a skill, which in turn dispatches a specialist subagent.
entry_point: true
---

# `/goal:*` command index

Slash commands for the `goal-loop` plugin. Each command is a thin wrapper that resolves a goal slug, gates with the user where required, and invokes the backing skill. The skill dispatches the specialist subagent that does the phase work.

State for every goal lives under `goals/<slug>/`. The canonical method definition is in [`../../docs/method.md`](../../docs/method.md).

## Commands

| Command | One-liner | Skill | Dispatches |
|---|---|---|---|
| [`/goal:welcome`](welcome.md) | First-time guided tour or one-command hello-world loop. **Start here.** | [`welcome`](../../skills/welcome/SKILL.md) | (sequences other phase skills) |
| [`/goal:demo`](demo.md) | Zero-input first-touch — scaffolds + runs one iteration of the hello-loop demo. The fastest way to see the plugin in action. | (sequences phase skills via goal-loop) | (via goal-loop) |
| [`/goal:start`](start.md) | Bootstrap a new goal: scaffold `goals/<slug>/` and define the goal contract. | [`set-goal`](../../skills/set-goal/SKILL.md) | — (skill-only) |
| [`/goal:observe`](observe.md) | Run the Observe phase: scan configured sources for signals bearing on the goal. | [`observe`](../../skills/observe/SKILL.md) | `observer` |
| [`/goal:orient`](orient.md) | Run the Orient phase: synthesise signals against goal, history, and context. | [`orient`](../../skills/orient/SKILL.md) | `orienter` |
| [`/goal:decide`](decide.md) | Run the Decide phase: propose a ranked action set and gate with the user. | [`decide`](../../skills/decide/SKILL.md) | `decider` |
| [`/goal:act`](act.md) | Run the Act phase: execute the human-approved decision set and audit what happened. | [`act`](../../skills/act/SKILL.md) | `actor` |
| [`/goal:review`](review.md) | Close the loop iteration: compare outcomes to acceptance criteria and choose continue / close / amend. | [`review-loop`](../../skills/review-loop/SKILL.md) | `loop-reviewer` |
| [`/goal:run`](run.md) | Drive a full iteration end-to-end (Observe → Orient → Decide → human gate → Act → Review). | [`goal-loop`](../../skills/goal-loop/SKILL.md) | `goal-orchestrator` |
| [`/goal:status`](status.md) | Print the current state of a goal: phase, iteration, last actions, last review, open acceptance criteria. Read-only. | — (reads artifacts) | — |
| [`/goal:list`](list.md) | List every goal under `goals/` with phase, iteration, status, and last activity. Read-only portfolio view. Filter `--all` / `--active` / `--stalled` / `--done` / `--cancelled`. | [`list-goals`](../../skills/list-goals/SKILL.md) | — (read-only) |
| [`/goal:close`](close.md) | Manually close (or amend) a goal out-of-band with outcome `close-met`, `close-abandon`, or `amend`. | — (dispatches `loop-reviewer` directly) | `loop-reviewer` + `goal-orchestrator` |
| [`/goal:brief`](brief.md) | Pure render of `brief.md` for recurring goals from the current orientation and decision set; reads only, writes only `brief.md`. | — (render path of the command itself) | — (render-only) |
| [`/goal:amend`](amend.md) | Dedicated amend entry: open `set-goal` in amend mode, re-run the goal gate after the change. | [`set-goal`](../../skills/set-goal/SKILL.md) (amend mode) | — (skill-only) |
| [`/goal:trace`](trace.md) | Read-only walk of the full reasoning trail for one iteration — criterion → verdict → action → decision → orientation → observations. Surfaces gaps. | [`trace-loop`](../../skills/trace-loop/SKILL.md) | — (read-only) |
| [`/goal:export-trace`](export-trace.md) | Export a Goal Loop iteration as OpenTelemetry GenAI trace JSON (formats: `otel-genai`, `langfuse`, `raw`). Machine-facing sibling of `/goal:trace`; ingests into Langfuse / Datadog / Helicone / Arize / Phoenix. Read-only. | [`export-trace`](../../skills/export-trace/SKILL.md) | — (read-only) |

## Conventions

- All commands accept an optional `<slug>`. When omitted, the command detects the single active goal under `goals/`. If zero or more than one is active, it asks the user to pick.
- The **Goal gate** (sign-off on the goal contract) and the **Act gate** (sign-off on the decision set before execution) are non-negotiable. Other gates are configurable per goal.
- Read-only commands (`/goal:status`, `/goal:brief`, `/goal:trace`, `/goal:export-trace`) use the `haiku` model. Phase commands inherit the session default.
- Commands never edit artifacts owned by other phases. The orchestrator owns `goal-state.md`; each phase agent owns its own outputs.

## See also: cross-tool session goals

The plugin also ships two top-level commands for **session goals** — session-scoped intents that keep the assistant aligned for one sitting without the full Goal Loop ceremony. They live alongside the `/goal:*` namespace at the plugin root:

- [`/create-goal`](../create-goal.md) — interactive interview that writes `session-goals/<slug>.md`.
- [`/set-goal`](../set-goal.md) — activates a session goal in the current tool (native `/goal` stop-hook in Claude Code, `SESSION-GOAL.md` in Codex, `.cursor/rules/session-goal.mdc` in Cursor). Clear with `/set-goal --clear`.

Use a session goal when the work fits in one sitting and you mostly need the assistant to stay on rails. Use the Goal Loop above when the work spans multiple iterations and needs evidence-based phase artifacts.
