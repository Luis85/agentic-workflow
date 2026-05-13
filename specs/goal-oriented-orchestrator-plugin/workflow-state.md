---
feature: goal-oriented-orchestrator-plugin
area: ORCH
current_stage: requirements
status: active
last_updated: 2026-05-13
last_agent: pm
artifacts:
  idea.md: complete
  research.md: complete
  requirements.md: complete
  design.md: pending
  spec.md: pending
  tasks.md: pending
  implementation-log.md: pending
  test-plan.md: pending
  test-report.md: pending
  review.md: pending
  traceability.md: pending
  release-notes.md: pending
  retrospective.md: pending
---

# Workflow state — goal-oriented-orchestrator-plugin

Tracks issue #501: **Goal-oriented orchestrator plugin — Research → Design → Plan → Implement → Review loop** and the associated **orchestrator-first architecture refactor** that makes this the core of the Specorator Claude plugin.

## Stage progress

| Stage | Artifact | Status |
|---|---|---|
| 1. Idea | `idea.md` | complete |
| 2. Research | `research.md` | complete |
| 3. Requirements | `requirements.md` | complete |
| 4. Design | `design.md` | pending |
| 5. Specification | `spec.md` | pending |
| 6. Tasks | `tasks.md` | pending |
| 7. Implementation | `implementation-log.md` + code | pending |
| 8. Testing | `test-plan.md`, `test-report.md` | pending |
| 9. Review | `review.md`, `traceability.md` | pending |
| 10. Release | `release-notes.md` | pending |
| 11. Learning | `retrospective.md` | pending |

## Active decisions

| ID | Decision | Resolution | Source |
|---|---|---|---|
| D1 | Scope intake format | EARS clauses via `grill` skill | idea.md |
| D2 | Researcher subagent count | Dynamic, 1–5 based on scope complexity | idea.md |
| D3 | Design presentation | Generated `design.md` artifact + inline summary | idea.md |
| D4 | Plan format | Existing `tasks.md` format with explicit DAG edges | idea.md |
| D5 | Parallel execution model | Isolated worktrees via `isolation: worktree` | idea.md |
| D6 | Review criteria source | Acceptance criteria from intake + auto-derived from EARS | idea.md |
| D7 | Plugin packaging | Proper `.claude-plugin/plugin.json` with `settings.json agent: orchestrator` | idea.md |

## Next step

Run `/spec:design` to produce `design.md` — UX flows, information architecture, component selection, and design tokens.

Human approval needed before proceeding: yes — requirements (PRD-ORCH-001) must be reviewed before design begins.
