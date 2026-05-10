# Agent model tiers

Defines which agents receive an upgraded model when the `SPECORATOR_HEAVY_MODEL`
environment variable is set. All agents now inherit the session model by default
(no `model:` pin in frontmatter). Conductors use this table to decide whether
to pass an explicit `model` override to the Agent tool for a dispatched subagent.

## Tier table

| Tier | Agents | Rationale |
|------|--------|-----------|
| **heavy** | `architect`, `dev`, `reviewer` | Long-context, multi-file reasoning; highest value from a stronger model |
| **standard** | `analyst`, `pm`, `ux-designer`, `ui-designer`, `planner`, `qa`, `release-manager`, `retrospective`, `sre`, `brand-reviewer`, `design-lead`, `estimator`, `legacy-auditor`, `product-page-designer`, `product-strategist`, `project-manager`, `project-reviewer`, `project-scaffolder`, `proposal-writer`, `sales-qualifier`, `scoping-facilitator`, `user-researcher` | Moderate complexity; session model sufficient |
| **light** | `facilitator`, `orchestrator`, `issue-draft`, `issue-breakdown`, `critic`, `divergent-thinker`, `game-designer`, `portfolio-manager`, `roadmap-manager`, `prototyper` | Routing, scaffolding, or creative divergence; session model appropriate |

## How conductors use this table

When `SPECORATOR_HEAVY_MODEL` is set in the environment, conductors pass
`model: "<value>"` to the Agent tool **only for heavy-tier agents**. Standard
and light agents always inherit the session model (no override passed).

```
# Example: route heavy agents to Opus while running Sonnet as the session model
export SPECORATOR_HEAVY_MODEL=claude-opus-4-7
claude --model claude-sonnet-4-6
```

When `SPECORATOR_HEAVY_MODEL` is unset, all agents inherit the session model
and behaviour is unchanged from a plain `claude` or `claude --model <x>` session.

## Conductor dispatch pattern (heavy agents only)

In any conductor that spawns a heavy agent, add this check before the Agent call:

1. Read `SPECORATOR_HEAVY_MODEL` from the environment (e.g. via `process.env` in
   scripts, or by reading the shell env in the conductor's turn).
2. If set, pass `model: process.env.SPECORATOR_HEAVY_MODEL` to the Agent tool.
3. If unset, omit the `model` parameter entirely — the agent inherits.

This table is the single source of truth. When an agent's tier changes, update
this file and the conductor dispatch notes in `spec:specify`, `spec:implement`,
`spec:review`, and `orchestrate/PHASES.md`.
