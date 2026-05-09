# How to control which model subagents use

**Goal:** Run heavy lifecycle agents (architect, dev, reviewer) on a stronger model
while keeping lighter agents on the session model — or run everything on the same
model with no configuration.

**When to use:** When you want stage-5, stage-7, or stage-9 subagents to use Opus
while the rest of the session runs on Sonnet, or when a model-access error occurs
during one of those stages.

**Prerequisites:**

- Claude Code installed and authenticated.
- A Specorator repository initialised (`specorator init`).

## How model selection works

All agents now inherit the session model by default — no agent pins a specific
model in its frontmatter. The `SPECORATOR_HEAVY_MODEL` env var lets you
selectively upgrade the three most compute-intensive agents.

### Agent tiers

| Tier | Agents | When `SPECORATOR_HEAVY_MODEL` is set |
|------|--------|--------------------------------------|
| **heavy** | `architect`, `dev`, `reviewer` | Dispatched with the value of `SPECORATOR_HEAVY_MODEL` |
| **standard** | `analyst`, `pm`, `ux-designer`, `ui-designer`, `planner`, `qa`, `release-manager`, `retrospective`, `sre`, and all other lifecycle agents | Always inherits session model |
| **light** | `facilitator`, `orchestrator`, `issue-draft`, `issue-breakdown`, and other routing agents | Always inherits session model |

Full tier table and dispatch pattern: `.claude/skills/_shared/agent-model-tiers.md`.

## Option A — Single model for all agents (simplest)

Start Claude Code normally. Every agent, including `architect`, `dev`, and
`reviewer`, runs on whatever model the session uses.

```bash
# All agents on Sonnet
claude --model claude-sonnet-4-6

# All agents on Opus
claude --model claude-opus-4-7
```

## Option B — Heavy agents on Opus, everything else on Sonnet

Set `SPECORATOR_HEAVY_MODEL` before starting Claude Code. Conductors for
stages 4, 5, 7, and 9 will pass this model to `architect` (stages 4 and 5),
`dev` (stage 7), and `reviewer` (stage 9) respectively; all other agents
continue to inherit the session model (Sonnet).

```bash
export SPECORATOR_HEAVY_MODEL=claude-opus-4-7
claude --model claude-sonnet-4-6
```

To make this persistent across terminal sessions, add the export to your shell
profile (`.bashrc`, `.zshrc`, etc.) or to a `.env` file that your shell sources
on project entry.

## Steps

1. Choose Option A or B above and start Claude Code accordingly.
2. Run the lifecycle as normal via `/orchestrate` or individual `/spec:*` commands.
3. For stages 5, 7, and 9 the conductor reads `SPECORATOR_HEAVY_MODEL`:
   - If set → passes its value as the `model` parameter when spawning the heavy agent.
   - If unset → omits the parameter; agent inherits the session model.

## Verify

```bash
# No model: field → inherits session model (all agents after this change)
grep "^model:" .claude/agents/architect.md || echo "inherits session model"
grep "^model:" .claude/agents/analyst.md   || echo "inherits session model"

# Check env var
echo ${SPECORATOR_HEAVY_MODEL:-"(not set — all agents inherit session model)"}
```

## Related

- Reference — [Agent model tiers](../../.claude/skills/_shared/agent-model-tiers.md)
- Reference — [Agent classes in AGENTS.md](../../AGENTS.md#agent-classes)
- How-to — [How to run the verify gate](./run-verify-gate.md)
- How-to — [How to customize agent permissions](./customize-agent-permissions.md)
