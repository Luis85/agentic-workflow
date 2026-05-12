---
name: project-management
version: 1.0.0
description: Project Manager, Project Review, Project Scaffolding, and Stock-taking tracks — P3.Express-based client engagement governance with legacy system inventory.
capabilities:
  - project:start
  - project:initiate
  - project:weekly
  - project:report
  - project:change
  - project:post
  - project:close
  - project-review:start
  - project-review:plan
  - project-review:inspect
  - project-review:synthesize
  - project-review:propose
  - project-review:handoff
  - scaffold:start
  - scaffold:intake
  - scaffold:extract
  - scaffold:assemble
  - scaffold:handoff
  - stock-taking:start
  - stock-taking:scope
  - stock-taking:audit
  - stock-taking:synthesize
  - stock-taking:handoff
agents:
  - .claude/agents/legacy-auditor.md
  - .claude/agents/project-manager.md
  - .claude/agents/project-reviewer.md
  - .claude/agents/project-scaffolder.md
skills:
  - .claude/skills/project-review
  - .claude/skills/project-run
  - .claude/skills/project-scaffolding
  - .claude/skills/stock-taking
commands:
  - .claude/commands/project
  - .claude/commands/project-review
  - .claude/commands/scaffold
  - .claude/commands/stock-taking
inputs:
  - client brief or project engagement context
  - existing system documentation (for stock-taking)
  - collected docs, briefs, or notes (for scaffolding)
outputs:
  - projects/<slug>/ (project-description.md, deliverables-map.md, followup-register.md, health-register.md, weekly-log.md, status-report.md, project-closure.md)
  - quality/<slug>/ (project-review artifacts)
  - scaffolding/<slug>/ (intake.md, source-inventory.md, extraction.md, starter-pack.md, handoff.md)
  - stock-taking/<slug>/ (scope.md, audit.md, synthesis.md, stock-taking-inventory.md)
quality_gates:
  - Project Manager never writes to specs/ or discovery/ artifacts
  - Stock-taking inventory is the only permitted handoff to Discovery or Stage 1
  - Scaffolding starter-pack requires human review before promotion to canonical artifacts
mcp_tools:
  - name: run_project_command
    description: Execute a named Project Manager Track command for a given project slug.
    inputs:
      - command
      - project_slug
  - name: run_project_review
    description: Execute a named Project Review phase for a given review slug.
    inputs:
      - phase
      - review_slug
  - name: run_scaffold_phase
    description: Execute a named Project Scaffolding phase for a given scaffolding slug.
    inputs:
      - phase
      - scaffold_slug
  - name: run_stock_taking_phase
    description: Execute a named Stock-taking phase for a given engagement slug.
    inputs:
      - phase
      - engagement_slug
---

# project-management

The project-management plugin bundles four related tracks that govern project delivery, learning, onboarding, and legacy inventory.

## Sub-tracks

### Project Manager Track (P3.Express)
Client-engagement governance based on P3.Express. Wraps feature deliveries with four core documents plus weekly log, status report, and closure. Start with `/project:start <project-slug>`.

### Project Review
Evidence-backed project history review that captures learnings and proposes improvements. Reuses `quality/<review-slug>/`. Opens a tracking issue and first draft PR from a dedicated worktree. Start with `/project-review:start <review-slug>`.

### Project Scaffolding
Source-led onboarding for teams adopting the template with existing material. Produces a starter pack that human reviewers promote to canonical artifacts. Start with `/scaffold:start <slug>`.

### Stock-taking
Legacy system inventory for brownfield projects. Produces `stock-taking-inventory.md` as the mandatory input to the Discovery Track or Stage 1. Start with `/stock-taking:start <slug>`.

## Boundary rule

The project-manager agent **links to** but **never writes to** `specs/` or `discovery/` artifacts. All four tracks are read-only toward the delivery workflow.
