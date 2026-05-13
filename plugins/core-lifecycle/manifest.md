---
name: core-lifecycle
version: 1.0.0
description: Full 11-stage spec-driven development lifecycle — from idea through retrospective.
capabilities:
  - spec:start
  - spec:idea
  - spec:research
  - spec:requirements
  - spec:design
  - spec:specify
  - spec:tasks
  - spec:implement
  - spec:test
  - spec:review
  - spec:release
  - spec:retro
  - spec:analyze
  - spec:clarify
agents:
  - .claude/agents/analyst.md
  - .claude/agents/architect.md
  - .claude/agents/dev.md
  - .claude/agents/orchestrator.md
  - .claude/agents/planner.md
  - .claude/agents/pm.md
  - .claude/agents/qa.md
  - .claude/agents/release-manager.md
  - .claude/agents/retrospective.md
  - .claude/agents/reviewer.md
  - .claude/agents/sre.md
  - .claude/agents/ui-designer.md
  - .claude/agents/ux-designer.md
skills:
  - .claude/skills/design-twice
  - .claude/skills/grill
  - .claude/skills/orchestrate
  - .claude/skills/tdd-cycle
  - .claude/skills/tracer-bullet
  - .claude/skills/verify
commands:
  - .claude/commands/spec
inputs:
  - feature brief or discovery/*/chosen-brief.md
  - "optional: sales/<deal>/order.md for service-provider mandates"
outputs:
  - specs/<slug>/idea.md
  - specs/<slug>/research.md
  - specs/<slug>/requirements.md
  - specs/<slug>/design.md
  - specs/<slug>/spec.md
  - specs/<slug>/tasks.md
  - specs/<slug>/implementation-log.md
  - specs/<slug>/test-plan.md
  - specs/<slug>/test-report.md
  - specs/<slug>/review.md
  - specs/<slug>/traceability.md
  - specs/<slug>/release-notes.md
  - specs/<slug>/retrospective.md
quality_gates:
  - EARS notation for all functional requirements
  - Traceability matrix complete before /spec:review
  - Retrospective mandatory after every feature
mcp_tools:
  - name: run_spec_stage
    description: Execute a named Specorator spec stage for a given feature slug.
    inputSchema:
      type: object
      properties:
        stage:
          type: string
          enum:
            - start
            - idea
            - research
            - requirements
            - design
            - specify
            - tasks
            - implement
            - test
            - review
            - release
            - retro
            - analyze
            - clarify
          description: The spec stage to execute.
        feature_slug:
          type: string
          description: "The kebab-case slug of the feature (used as specs/<feature_slug>/)."
      required:
        - stage
        - feature_slug
---

# core-lifecycle

The core-lifecycle plugin provides the full Specorator 11-stage spec-driven development workflow. It is the primary entry point for building any feature on the template.

## Stages

| Stage | Command | Agent | Output |
|---|---|---|---|
| 0 | `/spec:start` | orchestrator | `workflow-state.md` |
| 1 | `/spec:idea` | analyst | `idea.md` |
| 2 | `/spec:research` | analyst | `research.md` |
| 3 | `/spec:requirements` | pm | `requirements.md` |
| 4 | `/spec:design` | ux-designer, ui-designer, architect | `design.md` |
| 5 | `/spec:specify` | architect | `spec.md` |
| 6 | `/spec:tasks` | planner | `tasks.md` |
| 7 | `/spec:implement` | dev | `implementation-log.md` |
| 8 | `/spec:test` | qa | `test-plan.md`, `test-report.md` |
| 9 | `/spec:review` | reviewer | `review.md`, `traceability.md` |
| 10 | `/spec:release` | release-manager | `release-notes.md` |
| 11 | `/spec:retro` | retrospective | `retrospective.md` |

Optional gates: `/spec:analyze` (pre-idea context mapping), `/spec:clarify` (requirement interrogation).

## Companion skills

- `orchestrate` — conversational entry point that gates between stages via `AskUserQuestion`.
- `design-twice` — generates 2–3 design alternatives at Stage 4.
- `tracer-bullet` — decomposes spec into vertical slices at Stage 6.
- `tdd-cycle` — enforces red → green → refactor at Stage 7.
- `grill` — interrogates requirements or design until all branches resolve.
- `verify` — runs the quality gate before handoff.
