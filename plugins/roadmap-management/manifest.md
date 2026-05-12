---
name: roadmap-management
version: 1.0.0
description: Roadmap Management Track — outcome roadmaps, stakeholder maps, delivery plans, and communication logs.
capabilities:
  - roadmap:start
  - roadmap:shape
  - roadmap:align
  - roadmap:communicate
  - roadmap:review
agents:
  - .claude/agents/roadmap-manager.md
skills:
  - .claude/skills/roadmap-management
commands:
  - .claude/commands/roadmap
inputs:
  - product strategy, delivery plan, and stakeholder context
outputs:
  - roadmaps/<slug>/ (roadmap-strategy.md, roadmap-board.md, delivery-plan.md, stakeholder-map.md, communication-log.md, decision-log.md)
quality_gates:
  - Roadmap items do not become accepted requirements until human gate and downstream workflow accepts them
  - Roadmap manager is read-only toward specs/, projects/, portfolio/, and discovery/
mcp_tools:
  - name: run_roadmap_command
    description: Execute a named Roadmap Management Track command for a given roadmap slug.
    inputs:
      - command
      - roadmap_slug
---

# roadmap-management

The roadmap-management plugin provides an outcome-based product roadmap capability. It connects product direction with delivery confidence, dependencies, risks, stakeholder alignment, and team communication.

## Commands

| Command | Output |
|---|---|
| `/roadmap:start` | `roadmap-state.md`, `roadmap-strategy.md` |
| `/roadmap:shape` | `roadmap-board.md`, `delivery-plan.md` |
| `/roadmap:align` | `stakeholder-map.md` |
| `/roadmap:communicate` | `communication-log.md`, `decision-log.md` |
| `/roadmap:review` | Updates all roadmap artifacts |

## Boundary rule

The roadmap manager is **read-only** toward `specs/`, `projects/`, `portfolio/`, and `discovery/`. Roadmap items do not become accepted requirements, project changes, or external commitments until the appropriate human gate and downstream workflow accepts them.
