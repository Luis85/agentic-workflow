---
title: Tool Adapters
description: How the goal-loop plugin serves Claude Code, Codex, and Cursor from a single source of truth.
---

# Tool Adapters

> The plugin is authored once and read by three assistants: Claude Code, Codex, and Cursor. Each tool has an adapter — a small entry-point file or folder — that points the tool at the substantive rules in `AGENTS.md` and [`method.md`](method.md). The adapters never duplicate the rules.

## Why adapters, not duplicates

Three tools, one method. Duplicating the rules across `CLAUDE.md`, `.codex/`, and `.cursor/rules/` invites drift — one copy gets updated, another goes stale, the assistants start disagreeing about what the loop is. The adapter layout treats each tool's expected file as a *pointer* into a single source of truth.

The source of truth has two layers:

1. **`AGENTS.md`** at the plugin root — cross-tool operating conventions for any AI coding agent.
2. **[`method.md`](method.md)** in this folder — the canonical Goal Loop definition.

Adapters reference both and add only the per-tool delivery mechanics (worktree habits, slash command syntax, rule frontmatter) that the underlying tool genuinely needs.

## Adapter layout

```
plugin-v2/
├── AGENTS.md                       # cross-tool source of truth
├── CLAUDE.md                       # Claude Code entry — imports AGENTS.md + constitution + method
├── .claude-plugin/plugin.json      # Claude Code native plugin manifest
├── agents/                         # Claude Code: phase + orchestrator subagents
├── skills/                         # Claude Code: phase skills
├── commands/                       # Claude Code: slash commands
├── docs/method.md                  # the method
├── .codex/
│   ├── README.md                   # Codex entry — pointer to AGENTS.md
│   ├── instructions.md             # Codex defaults — short, references AGENTS.md
│   └── workflows/                  # per-task Codex playbooks
└── .cursor/rules/
    └── goal-loop.mdc               # Cursor rule — pointer to AGENTS.md
```

## What each tool reads first

| Tool | First file it loads | What that file does |
|---|---|---|
| Claude Code | [`CLAUDE.md`](../CLAUDE.md) | Imports `AGENTS.md`, the constitution, and `docs/method.md`. Lists agents, skills, commands, templates. |
| Claude Code (plugin install) | [`.claude-plugin/plugin.json`](../.claude-plugin/plugin.json) | Names the agents, skills, and commands the plugin exposes. |
| Codex | [`.codex/README.md`](../.codex/README.md) | Points at `AGENTS.md` and `docs/method.md`. Lists the Codex workflows under `.codex/workflows/`. |
| Codex (mid-task) | [`.codex/instructions.md`](../.codex/instructions.md) | Codex's default posture and load order. Substance delegated to `AGENTS.md`. |
| Cursor | [`.cursor/rules/goal-loop.mdc`](../.cursor/rules/goal-loop.mdc) | A `alwaysApply: true` rule that points Cursor at `AGENTS.md` and `docs/method.md`. |

## How each adapter delegates

- **Claude Code.** Has the deepest native surface — `agents/`, `skills/`, `commands/`, `templates/` are first-class. `CLAUDE.md` is the entry point but its body is short; it imports the long-form rules. The plugin manifest at `.claude-plugin/plugin.json` is the binding contract for the installable plugin form.
- **Codex.** Has no native skill or subagent system. It reads `.codex/instructions.md` for default posture and `.codex/workflows/*.md` for task playbooks (one workflow per common task, e.g. one iteration of the loop, producing the daily brief). All substantive rules — phase isolation, gates, evidence — sit in `AGENTS.md` and `docs/method.md`. The workflows reference them; they do not redefine them.
- **Cursor.** Has a flat rules layer: `.cursor/rules/*.mdc` with frontmatter. The rule is a thin pointer that fires on every prompt (`alwaysApply: true`) and tells Cursor where the real rules live.

## Enacting phases without `/goal:*` commands

Codex and Cursor have no slash-command surface. Their adapters give them the same contract via different mechanics:

| Tool | How a phase is invoked |
|---|---|
| Claude Code | The user types `/goal:<phase> <slug>`. The plugin auto-registers from the folder layout. |
| Codex | The user references the matching workflow in [`.codex/workflows/`](../.codex/workflows/) and asks Codex to follow it. Each workflow file is the slash command's substitute — it scopes context, names the agent to consult, and tells Codex which artifacts to read and write. |
| Cursor | The user opens the relevant skill at `skills/<phase>/SKILL.md` in the editor and instructs Cursor to follow it for the named goal slug. The `.cursor/rules/goal-loop.mdc` rule keeps the conventions loaded automatically. |

### Concrete recipes

**Codex — drive a full iteration:** open [`.codex/workflows/goal-iteration.md`](../.codex/workflows/goal-iteration.md), confirm the goal slug, and follow the workflow step by step. The workflow names the subagents the operator must roleplay or delegate to.

**Codex — render a daily brief:** open [`.codex/workflows/daily-brief.md`](../.codex/workflows/daily-brief.md). It is the `/goal:brief` equivalent.

**Cursor — create a goal:** open [`templates/goal-state-template.md`](../templates/goal-state-template.md), fill the frontmatter, save as `goals/<your-slug>/goal-state.md`. The `set-goal` skill at [`skills/set-goal/SKILL.md`](../skills/set-goal/SKILL.md) explains the gates; the `goal-critic` agent at [`agents/goal-critic.md`](../agents/goal-critic.md) gives you an adversarial-review checklist to apply before signing the goal gate yourself.

**Cursor — run a phase:** open the matching skill file (for example [`skills/observe/SKILL.md`](../skills/observe/SKILL.md)) and follow its `## What you do, step by step` block as if you were the conductor. Write artifacts into `goals/<slug>/` directly; the skill's contract tells you which file goes where.

## Drift policy

When [`method.md`](method.md) or `AGENTS.md` changes, the adapters do not need updating. They reference the source of truth by path; the next read picks up the new content.

When an adapter needs a *new* per-tool mechanic — for example, a new Codex workflow for a new pattern — add it to the adapter folder. Do not move method substance into the adapter, even if the adapter is the only one that needs it.

If an adapter and the source of truth disagree, the source of truth wins and the adapter is broken. Fix the adapter; do not fork the rule.
