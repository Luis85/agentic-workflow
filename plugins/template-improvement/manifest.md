---
name: template-improvement
version: 1.0.0
description: Specorator self-improvement capabilities — modify the template's scripts, tooling, workflows, docs, agents, skills, and templates.
capabilities:
  - specorator:update
  - specorator:add-script
  - specorator:add-workflow
  - specorator:add-tooling
agents: []
skills:
  - .claude/skills/specorator-improvement
commands:
  - .claude/commands/specorator
inputs:
  - improvement proposal, new capability requirement, or template self-change request
outputs:
  - Modified template surfaces (scripts/, .github/workflows/, .claude/commands/, .claude/skills/, .claude/agents/, templates/, docs/)
  - New ADR (when architectural decision is required)
quality_gates:
  - Template-self changes use /specorator:update first (keyword gate)
  - New tracks, skills, or workflows require an ADR before any files are created
  - Merge to main only via topic branch + merged PR
mcp_tools:
  - name: improve_template
    description: Execute a named Specorator template improvement command.
    inputSchema:
      type: object
      properties:
        command:
          type: string
          enum:
            - update
            - add-script
            - add-workflow
            - add-tooling
          description: The template improvement command to execute.
        scope:
          type: string
          description: "A brief description of the improvement scope (e.g., 'add plugin manifest validator script')."
      required:
        - command
        - scope
---

# template-improvement

The template-improvement plugin provides the Specorator self-improvement workflow. Use it when changing the template itself — not when building a downstream product with the template.

## Trigger keywords

Auto-triggers on: new track, new skill, new workflow, update template, modifying docs/, .claude/, scripts/, templates/, AGENTS.md, or CLAUDE.md.

## Commands

| Command | Purpose |
|---|---|
| `/specorator:update` | General template improvement conductor |
| `/specorator:add-script` | Add a new npm script with docs and tests |
| `/specorator:add-workflow` | Add a new GitHub Actions workflow |
| `/specorator:add-tooling` | Add new developer tooling or CI checks |

## Boundary rule

Template-self changes must not merge feature work directly into workflow template files (`docs/`, `templates/`, `.claude/`) unless improving the template itself. Use the downstream lifecycle (`/spec:*`) for feature work.
