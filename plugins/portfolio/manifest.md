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
  - portfolio/<slug>/portfolio-definition.md
  - portfolio/<slug>/portfolio-roadmap.md
  - portfolio/<slug>/portfolio-progress.md
  - portfolio/<slug>/portfolio-improvements.md
  - portfolio/<slug>/portfolio-log.md
quality_gates:
  - Portfolio manager is read-only on specs/ — never modifies spec artifacts
  - portfolio-log.md is append-only (no editing of previous entries)
mcp_tools:
  - name: run_portfolio_cycle
    description: Execute a named Portfolio Track cycle for a given portfolio slug.
    inputSchema:
      type: object
      properties:
        cycle:
          type: string
          enum:
            - start
            - x
            - y
            - z
          description: "The portfolio cycle to execute (start bootstraps; x/y/z are cadence cycles)."
        portfolio_slug:
          type: string
          description: "The kebab-case slug of the portfolio (used as portfolio/<portfolio_slug>/)."
      required:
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
