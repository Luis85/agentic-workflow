---
title: goal-loop
folder: plugin-v2
description: A goal-bounded OODA loop plugin for Claude Code, Codex, and Cursor — domain-agnostic, parallel-capable, human-gated.
entry_point: true
---

# goal-loop

> A goal-bounded OODA loop for any decision or delivery cycle. Domain-agnostic, parallel-capable, human-gated.

**Goal Loop** unifies two patterns that are stronger together:

- **Goal-oriented orchestration** — set an explicit goal with constraints and acceptance criteria (falsifiable, observer-checkable conditions that decide "done"; see [glossary](docs/glossary.md)), then drive a structured resolution cycle.
- **OODA loop** (Observe → Orient → Decide → Act, John Boyd) — a tempo-driven decision cycle for environments of uncertainty and incomplete information; one full pass is one **iteration** (Observe → Orient → Decide → Act → Review).

This is a baseline plugin. It ships everything you need to install, run, and extend — the method, the agents and skills, the slash-command surface, templates, docs, adapters for Codex and Cursor, and worked examples. The full inventory is in the **What you get** table below. The plugin deliberately stays out of the way of your domain — use it for code, content, research, operations, strategy, or anything else.

## What you get

| Surface | What it does | Where to look |
|---|---|---|
| Method | The full Goal Loop method definition + vocabulary | [`docs/method.md`](docs/method.md) |
| Subagents (focused agent roles the plugin dispatches for a specific phase; see [glossary](docs/glossary.md)) | `goal-orchestrator` + 5 phase agents + 3 consult-only specialists | [`agents/`](agents/) |
| Skills | Conductor + per-phase how-tos + helper skills (`acceptance-criteria-helper`, `trace-loop`) | [`skills/`](skills/) |
| Slash commands | `/goal:*` namespace plus top-level `/create-goal` and `/set-goal` for cross-tool session goals | [`commands/goal/`](commands/goal/), [`commands/create-goal.md`](commands/create-goal.md), [`commands/set-goal.md`](commands/set-goal.md) |
| Templates | State, per-phase artifacts, lessons, archive, constitution amendment | [`templates/`](templates/) |
| Docs | Foundations + glossary + troubleshooting + recipes + examples | [`docs/`](docs/) |
| Examples | Issue-resolution + daily-brief walkthroughs | [`examples/`](examples/) |

## Install

This folder is a self-contained plugin. To use it in your own project:

1. **Copy the folder.** Pick one of the four install paths below. The mechanics differ; the result is the same: `plugin-v2/` lives at the top of your project. As an alternative to a top-level copy, you may merge `agents/`, `skills/`, `commands/`, `templates/`, and `docs/` into your existing `.claude/`. **Don't blindly merge `CLAUDE.md` or `AGENTS.md`** — if your project already has them, add an `@plugin-v2/AGENTS.md` import line instead of replacing yours.
2. **Adopt the entry points.** `CLAUDE.md`, `AGENTS.md`, and (optionally) `.codex/`, `.cursor/` import the plugin's rules into the tool's native context.
3. **Bootstrap a goal.** In Claude Code, the plugin's agents, skills, and slash commands auto-register from the folder layout. Verify with `/help | grep goal:` — you should see at least `/goal:start`. Then run `/goal:start demo-goal` (or your own slug — a kebab-case short name like `my-goal-slug` that identifies the goal folder under `goals/`). Codex and Cursor adopters: see [`docs/tool-adapters.md`](docs/tool-adapters.md) for how to drive the loop without slash commands.

### Install paths

Four concrete recipes for step 1. Pick one — see the decision rule below.

#### 1. Claude Code marketplace (canonical, once published)

When the plugin is available on the Claude Code marketplace, install it natively from the marketplace UI. This is the canonical path once published — smallest footprint, native upgrades, no folder copy required. The recipes below are for the interim.

#### 2. `git subtree` (recommended for tracking upstream)

```
git subtree add --prefix=plugin-v2 https://github.com/Luis85/agentic-workflow.git claude/unified-plugin-v2-Lmn8x --squash
# update later:
git subtree pull --prefix=plugin-v2 https://github.com/Luis85/agentic-workflow.git claude/unified-plugin-v2-Lmn8x --squash
```

#### 3. `git submodule` (pinned vendored reference)

```
git submodule add https://github.com/Luis85/agentic-workflow.git vendor/agentic-workflow
ln -s ../vendor/agentic-workflow/plugin-v2 plugin-v2
# update later:
cd vendor/agentic-workflow && git pull && cd ../..
```

#### 4. One-shot `cp -r` (fork-and-own; no upstream relationship)

```
git clone --depth 1 https://github.com/Luis85/agentic-workflow.git /tmp/agentic-workflow
cp -r /tmp/agentic-workflow/plugin-v2 ./plugin-v2
rm -rf /tmp/agentic-workflow
```

### Which path should I pick?

- **Marketplace** — when available, always (smallest footprint, native upgrades).
- **subtree** — if you want to track upstream and merge your local changes back.
- **submodule** — if you want a pinned vendored reference.
- **`cp -r`** — if you want to fork-and-own with no upstream relationship.

### Tool-by-tool

| Tool | Reads first | Notes |
|---|---|---|
| Claude Code | `CLAUDE.md` → `AGENTS.md` → `docs/method.md` | Native: agents, skills, commands all picked up from the plugin folder. |
| Codex | `AGENTS.md` → `.codex/instructions.md` → `docs/method.md` | Workflows under `.codex/workflows/`. |
| Cursor | `.cursor/rules/goal-loop.mdc` → `AGENTS.md` → `docs/method.md` | Rule is a pointer; substance lives in `AGENTS.md` and the method doc. |

See [`docs/tool-adapters.md`](docs/tool-adapters.md) for the adapter contract.

## Verify install

Three checks confirm the plugin is in place:

- `ls plugin-v2/agents/ | wc -l` → at least 9.
- In Claude Code: `/help | grep goal:` → at least `/goal:start`.
- `cat plugin-v2/.claude-plugin/plugin.json | grep '"version"'` → the version string is present.

If any check fails, see [`docs/troubleshooting.md`](docs/troubleshooting.md).

## Need a quick session-scoped goal?

Run [`/create-goal`](commands/create-goal.md) to interview yourself into a well-formed **session goal** at `session-goals/<slug>.md`, then [`/set-goal <slug>`](commands/set-goal.md) to activate it for the current sitting. In Claude Code, activation invokes the native `/goal` stop-hook; in Codex it writes `SESSION-GOAL.md`; in Cursor it writes `.cursor/rules/session-goal.mdc`. Clear with `/set-goal --clear`.

Session goals are session-scoped guard rails. They are **distinct from a Goal Loop iteration goal** — for the structured, gated, phase-driven loop with `Observe → Orient → Decide → Act → Review`, use [`/goal:start`](commands/goal/start.md). Rule of thumb: if the work fits in one sitting and you mostly need the assistant to stay on rails, use a session goal; if the work spans multiple iterations and needs evidence-based phase artifacts, use the Goal Loop.

## Quick start (5 minutes)

### Want to see it run in 30 seconds?

```
/goal:demo
```

[`/goal:demo`](commands/goal/demo.md) scaffolds `goals/hello-loop/` from the canonical seed and runs one complete Observe → Orient → Decide → Act → Review iteration end-to-end with zero input. Use it as the fastest first-touch — *does the plugin even work in my project?*. For the guided walkthrough with explanations between phases, use `/goal:welcome` below.

### First time? Start with the welcome flow

```
/goal:welcome
```

`/goal:welcome` walks you through the concept in plain language (~5 minutes) and, if you opt in, runs a hello-world iteration end-to-end with you watching every artifact land (~10 minutes more). Pass `tour` / `hello` / `docs` to skip the choice gate. The reading-along version of the same loop lives at [`docs/getting-started.md`](docs/getting-started.md).

Coming back to the project? Run [`/goal:list`](commands/goal/list.md) for a portfolio view of every goal under `goals/` — phase, iteration, status, last activity — sorted by recency.

### Skip the tour — first goal in 60 seconds

```
# 1. Bootstrap
/goal:start demo

# When prompted, paste:
#   Intent — Confirm the goal-loop plugin runs in this project.
#   Constraint — Must not edit anything outside goals/demo/.
#   Acceptance — goals/demo/goal-state.md exists with goal_signed_off: true.
#   Mode — one-shot. Cadence — none.
#   Observe source — id: demo-folder, type: document, target: goals/demo/.
#     (An observe source is a declared input the observer scans — a feed, repo, inbox, document, person, command, etc.; see docs/glossary.md.)
#   Act gate — always.
#     (The act gate is the human approval before Act executes any decision; see docs/glossary.md.)
```

After sign-off you should see:

```
goals/demo/
├── goal-state.md          # status: active, current_phase: scope
├── observations/
├── actions/
├── reviews/
└── archive/
```

### Drive the loop

```
# Single-shot end-to-end
/goal:run demo

# Or run one phase at a time
/goal:observe demo
/goal:orient demo
/goal:decide demo
/goal:act demo
/goal:review demo

# Read-only inspection
/goal:status demo
/goal:trace demo
```

State lives at `goals/<slug>/`. The orchestrator never touches files outside that folder.

## How it works

`×N` = N observers in parallel (one per declared source). `×M` = M actors in parallel (one per approved action).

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
- **Policy or content review** — non-software example showing how the same loop drives a stakeholder consultation. See [`docs/examples/policy-consultation.md`](docs/examples/policy-consultation.md).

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

`v2.1.0` baseline — ships the method, 9 subagents (1 orchestrator + 5 phase + 3 consult-only), 14 skills, 18 slash commands, 18 templates, the docs set, the constitution, and adapters for Codex and Cursor. Not production-hardened; iterate in your own fork. Manifest version is the source of truth: see [`.claude-plugin/plugin.json`](.claude-plugin/plugin.json).

## License

MIT — see [`LICENSE`](LICENSE).

## Contributing

See [`CONTRIBUTING.md`](CONTRIBUTING.md) — the short version — and [`docs/contributing.md`](docs/contributing.md) — the deep dive (fork-vs-overlay decision, per-surface rubric, verification checklist).

## Project files

- [`CHANGELOG.md`](CHANGELOG.md) — versioned release history.
- [`SECURITY.md`](SECURITY.md) — security policy and vulnerability disclosure.
- [`CONTRIBUTING.md`](CONTRIBUTING.md) — contributor entry point.
- [`LICENSE`](LICENSE) — MIT.
