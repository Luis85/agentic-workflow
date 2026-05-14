---
name: quality-assurance
version: 1.0.0
description: Quality Assurance Track — ISO 9001-aligned readiness review producing a QA plan, evidence-backed checklist, readiness verdict, and improvement plan.
capabilities:
  - quality:start
  - quality:plan
  - quality:check
  - quality:review
  - quality:improve
  - quality:status
agents: []
skills:
  - .claude/skills/quality-assurance
  - .claude/skills/quality-metrics
commands:
  - .claude/commands/quality
inputs:
  - feature, project, release, or portfolio under review
outputs:
  - quality/<review>/quality-plan.md
  - quality/<review>/checklists/project-execution.md
  - quality/<review>/quality-review.md
  - quality/<review>/improvement-plan.md
quality_gates:
  - All checklist items evidenced or explicitly marked as gap before Review
  - Improvement plan corrective actions remain open until effectiveness verified
  - Track does not grant ISO 9001 certification — supports internal readiness only
mcp_tools:
  - name: run_quality_phase
    description: Execute a named Quality Assurance Track phase for a given review slug.
    inputSchema:
      type: object
      properties:
        phase:
          type: string
          enum:
            - start
            - plan
            - check
            - review
            - improve
            - status
          description: The quality assurance phase to execute.
        review_slug:
          type: string
          description: "The kebab-case slug of the quality review (used as quality/<review_slug>/)."
      required:
        - phase
        - review_slug
---

# quality-assurance

The quality-assurance plugin provides an ISO 9001-aligned readiness check for any Specorator feature, project, release, or portfolio. It creates a `quality/<review-slug>/` folder with plan, checklist, verdict, and improvement artifacts.

## Phases

| Phase | Command | Output |
|---|---|---|
| Start | `/quality:start` | `quality-state.md` |
| Plan | `/quality:plan` | `quality-plan.md` |
| Check | `/quality:check` | `checklists/project-execution.md` |
| Review | `/quality:review` | `quality-review.md` |
| Improve | `/quality:improve` | `improvement-plan.md` |
| Status | `/quality:status` | (reads current state, no write) |

## quality-metrics companion

The `quality-metrics` skill produces `quality/metrics/<scope>/<timestamp>.json` when invoked with `--save`. It provides deterministic KPI measurements that feed the Plan and Check phases.

## Certification note

This track supports internal readiness and audit preparation. It does not grant ISO 9001 certification and does not replace an accredited auditor.
