# How to control which model subagents use

**Goal:** Run the full Specorator lifecycle on any Claude subscription, including plans without Opus access.

**When to use:** When a stage-5, stage-7, or stage-9 subagent fails with a model-access error, or when you want to pin subagents to a specific model tier.

**Prerequisites:**

- Claude Code installed and authenticated.
- A Specorator repository initialised (`specorator init`).

## How model selection works

Subagents inherit the model of the parent Claude Code session unless their frontmatter overrides it. All Specorator lifecycle agents have no `model:` pin, so the session model propagates automatically.

| What you want | How to get it |
|---|---|
| All agents follow your subscription default | Run `claude` normally — no action needed |
| Force Opus for the whole session | `claude --model claude-opus-4-5` (or the current Opus ID) |
| Force Sonnet for the whole session | `claude --model claude-sonnet-4-5` |
| Override one Agent tool call | Pass `model: "sonnet"` or `model: "opus"` in the Agent tool call |

## Steps

1. Start Claude Code with the model that matches your subscription:

   ```bash
   # Sonnet (default on most plans)
   claude

   # Opus (requires an Opus-enabled plan)
   claude --model claude-opus-4-7
   ```

2. Run the lifecycle as normal. Subagents inherit the session model.

3. If you want to verify which model a subagent will use, check that the agent's frontmatter has **no** `model:` field:

   ```bash
   head -10 .claude/agents/architect.md
   head -10 .claude/agents/dev.md
   head -10 .claude/agents/reviewer.md
   ```

## Verify

Start a session with `claude --model claude-sonnet-4-6`, then invoke any stage. The agent runs without a model-access error and completes its task.

## Related

- Reference — [Agent classes in AGENTS.md](../../AGENTS.md#agent-classes)
- How-to — [How to run the verify gate](./run-verify-gate.md)
- How-to — [How to customize agent permissions](./customize-agent-permissions.md)
