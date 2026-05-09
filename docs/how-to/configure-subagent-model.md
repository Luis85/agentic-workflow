# How to control which model subagents use

**Goal:** Run the full Specorator lifecycle on any Claude subscription, including plans without Opus access.

**When to use:** When a stage-5, stage-7, or stage-9 subagent fails with a model-access error, or when you want to pin subagents to a specific model tier.

**Prerequisites:**

- Claude Code installed and authenticated.
- A Specorator repository initialised (`specorator init`).

## How model selection works

A subagent uses whichever model its frontmatter `model:` field declares. If that field is absent, it inherits the parent session model.

| Agent group | `model:` field | Session `--model` respected? |
|---|---|---|
| `architect`, `dev`, `reviewer` | *(none — inherits)* | Yes |
| All other lifecycle agents | `sonnet` (pinned) | No — always Sonnet |

`architect`, `dev`, and `reviewer` are the only agents that follow the session model. Other agents remain pinned to Sonnet regardless of the `--model` flag.

## Steps

1. Start Claude Code with the model that matches your subscription:

   ```bash
   # Sonnet (default on most plans) — architect/dev/reviewer use Sonnet
   claude

   # Opus (requires an Opus-enabled plan) — architect/dev/reviewer use Opus
   claude --model claude-opus-4-7
   ```

2. Run the lifecycle as normal. `architect`, `dev`, and `reviewer` inherit the session model; all other agents run on Sonnet.

3. To verify which model an agent will use, check its frontmatter:

   ```bash
   # No model: field → inherits session model
   grep "^model:" .claude/agents/architect.md || echo "inherits session model"

   # model: sonnet → always Sonnet
   grep "^model:" .claude/agents/analyst.md
   ```

## Verify

Start a session with `claude --model claude-sonnet-4-6`, then run `/spec:specify`. The architect agent completes without a model-access error.

## Related

- Reference — [Agent classes in AGENTS.md](../../AGENTS.md#agent-classes)
- How-to — [How to run the verify gate](./run-verify-gate.md)
- How-to — [How to customize agent permissions](./customize-agent-permissions.md)
