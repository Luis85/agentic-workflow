---
name: sales-cycle
version: 1.0.0
description: Sales Cycle Track — 5-phase commercial workflow from inbound lead to signed order.
capabilities:
  - sales:start
  - sales:qualify
  - sales:scope
  - sales:estimate
  - sales:propose
  - sales:order
agents:
  - .claude/agents/estimator.md
  - .claude/agents/proposal-writer.md
  - .claude/agents/sales-qualifier.md
  - .claude/agents/scoping-facilitator.md
skills:
  - .claude/skills/sales-cycle
commands:
  - .claude/commands/sales
inputs:
  - inbound lead, RFP, or client brief
outputs:
  - sales/<deal>/qualification.md
  - sales/<deal>/scope.md
  - sales/<deal>/estimation.md
  - sales/<deal>/proposal.md
  - sales/<deal>/order.md
quality_gates:
  - BANT/MEDDIC scoring complete before go/no-go in Phase 1
  - Human sign-off required before order.md is marked accepted
  - order.md is the only permitted handoff to /discovery:start or /spec:start
mcp_tools:
  - name: run_sales_phase
    description: Execute a named Sales Cycle phase for a given deal slug.
    inputSchema:
      type: object
      properties:
        phase:
          type: string
          enum:
            - start
            - qualify
            - scope
            - estimate
            - propose
            - order
          description: The sales cycle phase to execute.
        deal_slug:
          type: string
          description: "The kebab-case slug of the deal (used as sales/<deal_slug>/)."
      required:
        - phase
        - deal_slug
---

# sales-cycle

The sales-cycle plugin provides the pre-project commercial workflow for service providers. It runs before the delivery workflow and produces `order.md` — a Project Kickoff Brief that is the canonical handoff to `/discovery:start` or `/spec:start`.

## Phases

| Phase | Command | Agent | Output |
|---|---|---|---|
| 1 — Qualify | `/sales:qualify` | sales-qualifier | `qualification.md` |
| 2 — Scope | `/sales:scope` | scoping-facilitator | `scope.md` |
| 3 — Estimate | `/sales:estimate` | estimator | `estimation.md` |
| 4 — Propose | `/sales:propose` | proposal-writer | `proposal.md` |
| 5 — Order | `/sales:order` | proposal-writer (human sign-off required) | `order.md` |

Start with `/sales:start <deal-slug>` to bootstrap state.

## No-go deals are preserved

Deals that close as no-go are kept as historical context under `sales/<deal-slug>/`. They inform future qualification and scoping decisions.

## Confidentiality note

The `sales/` directory may contain commercially sensitive data (client names, pricing, contract terms). Teams must apply appropriate access controls — the plugin does not manage access control.
