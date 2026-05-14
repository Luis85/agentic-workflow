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
  - roadmaps/<slug>/roadmap-strategy.md
  - roadmaps/<slug>/roadmap-board.md
  - roadmaps/<slug>/delivery-plan.md
  - roadmaps/<slug>/stakeholder-map.md
  - roadmaps/<slug>/communication-log.md
  - roadmaps/<slug>/decision-log.md
quality_gates:
  - Roadmap items do not become accepted requirements until human gate and downstream workflow accepts them
  - Roadmap manager is read-only toward specs/, projects/, portfolio/, and discovery/
mcp_tools:
  - name: run_roadmap_command
    description: Execute a named Roadmap Management Track command for a given roadmap slug.
    inputSchema:
      type: object
      properties:
        command:
          type: string
          enum:
            - start
            - shape
            - align
            - communicate
            - review
          description: The roadmap management command to execute.
        roadmap_slug:
          type: string
          description: "The kebab-case slug of the roadmap (used as roadmaps/<roadmap_slug>/)."
      required:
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
