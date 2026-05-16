---
title: goal-loop
folder: plugin-v2
description: A goal-bounded OODA loop plugin for Claude Code, Codex, and Cursor — domain-agnostic, parallel-capable, human-gated.
entry_point: true
---

# goal-loop

> A goal-bounded OODA loop for any decision or delivery cycle. Domain-agnostic, parallel-capable, human-gated.

**Goal Loop** unifies two patterns that are stronger together:

- **Goal-oriented orchestration** — set an explicit goal with constraints and acceptance criteria, then drive a structured resolution cycle.
- **OODA loop** (Observe → Orient → Decide → Act, John Boyd) — a tempo-driven decision cycle for environments of uncertainty and incomplete information.

This is a baseline plugin. It ships the method, nine sub-agents (one orchestrator + five phase agents + three consult-only advisers), nine skills, twelve slash commands, eleven templates, the docs set (method, foundations, glossary, troubleshooting, recipes, examples), the constitution, and adapter shims for Codex and Cursor — enough to install, run, and extend. It deliberately stays out of the way of your domain. Use it for code, content, research, operations, strategy, or anything else.

## What you get

| Surface | What it does | Where to look |
|---|---|---|
| Method | The full Goal Loop method definition + vocabulary | [`docs/method.md`](docs/method.md) |
| Subagents | `goal-orchestrator` + 5 phase agents + 3 consult-only specialists | [`agents/`](agents/) |
| Skills | Conductor + per-phase how-tos + helper skills (`acceptance-criteria-helper`, `trace-loop`) | [`skills/`](skills/) |
| Slash commands | `/goal:*` namespace | [`commands/goal/`](commands/goal/) |
| Templates | State, per-phase artifacts, lessons, archive, constitution amendment | [`templates/`](templates/) |
| Docs | Foundations + glossary + troubleshooting + recipes + examples | [`docs/`](docs/) |
| Examples | Issue-resolution + daily-brief walkthroughs | [`examples/`](examples/) |

## Install

This folder is a self-contained plugin. To use it in your own project:

1. **Copy the folder.** Drop the contents of `plugin-v2/` into your repository root (or into `.claude/` for a single-tool install — see below).
2. **Adopt the entry points.** `CLAUDE.md`, `AGENTS.md`, and (optionally) `.codex/`, `.cursor/` import the plugin's rules into the tool's native context.
3. **Bootstrap a goal.** Run `/goal:start <your-goal-slug>` or say "set up a goal loop" in chat to invoke the `goal-loop` skill.

### Tool-by-tool

| Tool | Reads first | Notes |
|---|---|---|
| Claude Code | `CLAUDE.md` → `AGENTS.md` → `docs/method.md` | Native: agents, skills, commands all picked up from the plugin folder. |
| Codex | `AGENTS.md` → `.codex/instructions.md` → `docs/method.md` | Workflows under `.codex/workflows/`. |
| Cursor | `.cursor/rules/goal-loop.mdc` → `AGENTS.md` → `docs/method.md` | Rule is a pointer; substance lives in `AGENTS.md` and the method doc. |

See [`docs/tool-adapters.md`](docs/tool-adapters.md) for the adapter contract.

## Quick start (5 minutes)

```
# 1. Define a goal (intake, gates, acceptance criteria)
/goal:start rescue-stalled-migration

# 2. Run one full loop iteration end-to-end
/goal:run rescue-stalled-migration

# 3. Or run a single phase
/goal:observe rescue-stalled-migration
/goal:orient rescue-stalled-migration
/goal:decide rescue-stalled-migration
/goal:act rescue-stalled-migration
/goal:review rescue-stalled-migration

# 4. Inspect state
/goal:status rescue-stalled-migration
```

State lives at `goals/<slug>/`. The orchestrator never touches files outside that folder.

## How it works

```
GOAL (intent + constraints + acceptance + mode)
  │
  ▼
goal-orchestrator ──▶ observer ──▶ orienter ──▶ decider ──[human gate]──▶ actor ──▶ loop-reviewer
                       (×N parallel)              (ranked set)             (×M parallel)   │
                                                                                          ▼
                                                                          continue | close-met | close-abandon | amend
```

Full architecture in [`docs/method.md`](docs/method.md). Worked examples in [`docs/examples/`](docs/examples/).

## Use-case patterns

The same loop drives several common patterns by varying mode, cadence, sources, and gate policy:

- **Issue resolution** — one-shot, bounded by acceptance criteria.
- **Daily brief** — recurring, "stay oriented across project X".
- **Incident triage** — rapid, time-critical, pre-authorised runbook actions.
- **Release readiness** — checklist, ship-blocking gate.
- **Continuous awareness** — perpetual, monitor a landscape.

See [`docs/usage-patterns.md`](docs/usage-patterns.md).

## Extending

The plugin is a baseline, not a cage. Common extensions:

- Add a new observe source type (e.g., custom API feeds).
- Define a custom decision-ranking criterion.
- Narrow a phase agent's tool list for sensitive domains.
- Swap a template with a domain-specific version.
- Wrap `/goal:run` in a scheduled trigger for hands-off recurring loops.

See [`docs/customizing.md`](docs/customizing.md). Every extension lives in your project; the plugin folder stays clean for upgrades.

## Constitution

Ten short articles govern the method. Read them before deviating: [`memory/constitution.md`](memory/constitution.md).

## Status

`v2.0.0` baseline — ships the method, the surfaces, the templates, the adapters, and the worked examples. Not production-hardened; iterate in your own fork.

## License

MIT — see [`LICENSE`](LICENSE).
