---
name: design
version: 1.0.1
description: Design Track — brand-aware surface creation producing UX flows, UI components, design tokens, and a handoff artifact for /spec:design.
capabilities:
  - design:start
  - design:frame
  - design:sketch
  - design:mock
  - design:handoff
  - product:page
agents:
  - .claude/agents/brand-reviewer.md
  - .claude/agents/design-lead.md
  - .claude/agents/product-page-designer.md
  - .claude/agents/ui-designer.md
  - .claude/agents/ux-designer.md
skills:
  - .claude/skills/design-twice
  - .claude/skills/product-page
  - .claude/skills/specorator-design
commands:
  - .claude/commands/design
  - .claude/commands/product
inputs:
  - feature brief, surface definition, or brand brief
outputs:
  - designs/<slug>/design-brief.md
  - designs/<slug>/sketch.md
  - designs/<slug>/mock.html
  - designs/<slug>/design-handoff.md
  - sites/index.html
quality_gates:
  - design-handoff.md is the only permitted handoff from Design Track to /spec:design Part B
  - brand-reviewer validates any new HTML/CSS/JSX file producing user-visible UI
  - product page updated in the same PR as user-visible changes
mcp_tools:
  - name: run_design_phase
    description: Execute a named Design Track phase or product page capability for a given design slug.
    inputSchema:
      type: object
      properties:
        phase:
          type: string
          enum:
            - start
            - frame
            - sketch
            - mock
            - handoff
            - "product:page"
          description: The design phase or product page capability to execute.
        design_slug:
          type: string
          description: "The kebab-case slug of the design surface (used as designs/<design_slug>/)."
      required:
        - phase
        - design_slug
---

# design

The design plugin provides brand-aware surface creation capabilities. It orchestrates ux-designer and ui-designer to produce a design brief, sketch, optional mock, and handoff artifact. Use it before Stage 4 (`/spec:design`) for new user-visible surfaces.

## Phases

| Phase | Command | Lead agent | Output |
|---|---|---|---|
| 1 — Frame | `/design:frame` | design-lead | `design-brief.md` |
| 2 — Sketch | `/design:sketch` | design-lead + ux-designer | `sketch.md` |
| 3 — Mock | `/design:mock` | design-lead + ui-designer (optional) | `mock.html` |
| 4 — Handoff | `/design:handoff` | design-lead | `design-handoff.md` |

The `product:page` command creates or updates `sites/index.html` independently of the design track.

## Brand review

`brand-reviewer` is triggered automatically at Stage 9 for any feature whose diff touches `sites/`, `.claude/skills/specorator-design/`, or any new HTML/CSS/JSX file producing user-visible UI.

## companion skills

- `design-twice` — generates 2–3 radically different design alternatives at the Sketch phase.
- `specorator-design` — provides canonical brand tokens, voice rules, and UI kit components.
- `product-page` — creates or maintains `sites/index.html` independently.
