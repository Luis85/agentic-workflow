---
name: portfolio
version: 1.0.0
description: Portfolio Track — P5 Express X/Y/Z management cycles for multi-feature and multi-program portfolios.
capabilities:
  - portfolio:start
  - portfolio:x
  - portfolio:y
  - portfolio:z
agents:
  - .claude/agents/portfolio-manager.md
skills:
  - .claude/skills/portfolio-track
commands:
  - .claude/commands/portfolio
inputs:
  - multi-feature or multi-program state across specs/ and projects/
outputs:
  - portfolio/<slug>/ (portfolio-definition.md, portfolio-roadmap.md, portfolio-progress.md, portfolio-improvements.md, portfolio-log.md)
quality_gates:
  - Portfolio manager is read-only on specs/ — never modifies spec artifacts
  - portfolio-log.md is append-only (no editing of previous entries)
mcp_tools:
  - name: run_portfolio_cycle
    description: Execute a named Portfolio Track cycle for a given portfolio slug.
    inputs:
      - cycle
      - portfolio_slug
---

# portfolio

The portfolio plugin provides P5 Express management cycles for teams running multiple parallel features or operating as service providers with multiple active engagements.

## Cycles

| Cycle | Command | Cadence | Output |
|---|---|---|---|
| X — Strategy | `/portfolio:x` | 6-monthly | `portfolio-roadmap.md` |
| Y — Tactical | `/portfolio:y` | Monthly | `portfolio-progress.md`, `portfolio-improvements.md` |
| Z — Operational | `/portfolio:z` | Daily | `portfolio-log.md` (append-only) |

Start with `/portfolio:start <slug>` to bootstrap `portfolio-definition.md`.

## Boundary rule

The portfolio-manager is **read-only on `specs/`**. It reads `specs/*/workflow-state.md` to compute portfolio health but never modifies spec artifacts.
