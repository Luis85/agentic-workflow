# CLAUDE.md

Entry point for Claude Code in the `goal-loop` plugin.

## Primary context

@AGENTS.md
@memory/constitution.md
@docs/method.md

## What this is

The **Goal Loop** plugin — a goal-bounded OODA loop for any decision or delivery cycle. Drops six specialist subagents, seven skills, and a `/goal:*` slash-command namespace into your project. Domain-agnostic.

The method's authoritative definition is [`docs/method.md`](docs/method.md). Read it before deviating from the loop.

## How to work here

Two equivalent entry points:

- **Conversational (recommended):** Say *"set up a goal loop"*, *"run an OODA loop on X"*, or *"kick off a daily brief"* — the [`goal-loop`](skills/goal-loop/SKILL.md) skill gates with `AskUserQuestion` and dispatches the right `/goal:*` command per phase.
- **Manual:** Drive the slash commands in order — `/goal:start`, `/goal:observe`, `/goal:orient`, `/goal:decide`, `/goal:act`, `/goal:review`. Or `/goal:run` for the full iteration end-to-end. Inspect with `/goal:status`. Close with `/goal:close`.

State lives at `goals/<slug>/goal-state.md`. The orchestrator updates it on phase completion — don't edit it by hand mid-iteration.

## Conventions specific to Claude Code

- Subagents live in [`agents/`](agents/) with intentionally narrow tool lists. Missing tool = feature, not bug.
- Skills live in [`skills/`](skills/) — see the [skills README](skills/README.md). Auto-trigger from natural language; explicit invoke via `/<skill-name>`.
- Slash commands live in [`commands/goal/`](commands/goal/) — see [commands/goal/README.md](commands/goal/README.md).
- Templates live in [`templates/`](templates/) — one per artifact type.
- Each phase agent writes only its own artifacts. Phase isolation is governed by Article II of the constitution.
- Human gates: the **goal gate** (before the first iteration) and the **act gate** (before irreversible actions) are non-negotiable. Other gates are opt-in per goal.

## What not to do

- Don't bypass the act gate for irreversible actions, even on the user's behalf, unless the goal's `act_gate` policy explicitly authorises it.
- Don't invent acceptance criteria. If the user didn't supply one, the `set-goal` skill must elicit it.
- Don't introduce software-specific terms into the prompts or templates. The method is domain-agnostic.
- Don't expand the plugin with new phase agents or new state-file fields without amending [`docs/method.md`](docs/method.md) and the constitution.
