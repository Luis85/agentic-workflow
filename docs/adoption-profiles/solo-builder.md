---
title: "Solo Builder"
profile: solo-builder
layer: "L1+2 (Claude Code) or L0 (other tools)"
---

# Solo Builder

**You:** One person with an idea, no team, shipping fast.

**Goal:** Go from vague idea to shipped feature in a single day without managing agents manually.

## Recommended layer

- **Layer 2 (Claude Code plugin)** — if you use Claude Code. Gives you the full `/orchestrate` conductor, slash commands, and resumable workflow state.
- **Layer 0 (Markdown only)** — if you use Codex, Cursor, Aider, Copilot, or Gemini. Drive the same 11-stage lifecycle by reading `AGENTS.md` and issuing stage commands manually.

## Minimal path — Layer 2

1. Install the Claude Code plugin (see [Get Started In 5 Minutes](../../README.md#get-started-in-5-minutes)).
2. Run `specorator init` in your project root.
3. Open Claude Code and say: `let's start a feature: <your idea>`.
4. The [`orchestrate`](../../.claude/skills/orchestrate/SKILL.md) skill gates each stage and asks before advancing.

## Minimal path — Layer 0

1. `git clone https://github.com/Luis85/agentic-workflow.git my-project && cd my-project && npm install`
2. Read `AGENTS.md` — it is the cross-tool root context for all agents.
3. Follow the 11-stage order in [`docs/specorator.md`](../specorator.md), issuing stage prompts manually to your AI tool.

## Relevant tracks

- Core lifecycle (Stages 1–11): [`docs/specorator.md`](../specorator.md)
- One-shot discovery of what to build: [`docs/discovery-track.md`](../discovery-track.md)

## Further reading

Product layer details: [`docs/specorator-product/product.md`](../specorator-product/product.md)
