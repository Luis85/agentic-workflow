---
name: discovery
version: 1.0.0
description: Discovery Track — 5-phase ideation and validation sprint before Stage 1.
capabilities:
  - discovery:start
  - discovery:frame
  - discovery:diverge
  - discovery:converge
  - discovery:prototype
  - discovery:validate
  - discovery:handoff
agents:
  - .claude/agents/critic.md
  - .claude/agents/divergent-thinker.md
  - .claude/agents/facilitator.md
  - .claude/agents/game-designer.md
  - .claude/agents/product-strategist.md
  - .claude/agents/prototyper.md
  - .claude/agents/user-researcher.md
skills:
  - .claude/skills/discovery-sprint
commands:
  - .claude/commands/discovery
inputs:
  - blank-page opportunity or problem framing from humans
outputs:
  - discovery/<sprint>/frame.md
  - discovery/<sprint>/divergence.md
  - discovery/<sprint>/convergence.md
  - discovery/<sprint>/prototype.md
  - discovery/<sprint>/validation.md
  - discovery/<sprint>/chosen-brief.md
quality_gates:
  - Frame phase output accepted by human Decider before Diverge
  - At least one concept survives Validate before handoff
  - chosen-brief.md is the only permitted handoff to /spec:idea
mcp_tools:
  - name: run_discovery_phase
    description: Execute a named Discovery Track phase for a given sprint slug.
    inputSchema:
      type: object
      properties:
        phase:
          type: string
          enum:
            - start
            - frame
            - diverge
            - converge
            - prototype
            - validate
            - handoff
          description: The discovery phase to execute.
        sprint_slug:
          type: string
          description: "The kebab-case slug of the discovery sprint (used as discovery/<sprint_slug>/)."
      required:
        - phase
        - sprint_slug
---

# discovery

The discovery plugin provides the pre-Stage 1 Discovery Track — a 5-phase structured ideation sprint that produces `chosen-brief.md` as the mandatory input to `/spec:idea`. Use it when starting with a blank page (no brief, no RFP).

## Phases

| Phase | Command | Lead agent | Consulted | Output |
|---|---|---|---|---|
| 1 — Frame | `/discovery:frame` | facilitator | product-strategist, user-researcher | `frame.md` |
| 2 — Diverge | `/discovery:diverge` | facilitator | divergent-thinker, game-designer | `divergence.md` |
| 3 — Converge | `/discovery:converge` | facilitator | critic, product-strategist | `convergence.md` |
| 4 — Prototype | `/discovery:prototype` | facilitator | prototyper, game-designer | `prototype.md` |
| 5 — Validate | `/discovery:validate` | facilitator | user-researcher, critic | `validation.md` |
| Handoff | `/discovery:handoff` | facilitator | — | `chosen-brief.md` |

Start with `/discovery:start <sprint-slug>` to bootstrap state.

## Zero is a valid outcome

A sprint may produce zero chosen briefs. The sprint folder is preserved as historical context regardless of outcome.
