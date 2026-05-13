---
feature: goal-oriented-orchestrator-plugin
area: ORCH
current_stage: specification
status: active
last_updated: 2026-05-13
last_agent: architect
artifacts:
  idea.md: complete
  research.md: complete
  requirements.md: complete
  design.md: complete
  spec.md: complete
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
| 4. Design | `design.md` | complete |
| 5. Specification | `spec.md` | complete |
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

## Active decisions (updated)

| ID | Decision | Resolution | Source |
|---|---|---|---|
| D1 | Scope intake format | EARS clauses via `grill` skill | idea.md |
| D2 | Researcher subagent count | Dynamic, 1–5 based on scope complexity | idea.md |
| D3 | Design presentation | Generated `design.md` artifact + inline summary | idea.md |
| D4 | Plan format | Existing `tasks.md` format with explicit DAG edges | idea.md |
| D5 | Parallel execution model | Isolated worktrees via `isolation: worktree` | idea.md |
| D6 | Review criteria source | Acceptance criteria from intake + auto-derived from EARS | idea.md |
| D7 | Plugin packaging | Proper `.claude-plugin/plugin.json` with `settings.json agent: orchestrator` | idea.md |
| D8 | Orchestrator tool list | Agent, Read, Write, Edit, AskUserQuestion | ADR-0046 |
| D9 | goal-loop state in workflow-state.md | Extended schema with optional goal_loop block | ADR-0047 |
| D10 | New artifact types | scope.md and session-summary.md introduced | ADR-0048 |

## Next step

Run `/spec:tasks` to produce `tasks.md` — TDD-ordered task list with T-ORCH-NNN IDs, dependencies, owners, and definitions of done.

Optional first: run `/spec:analyze` to cross-check spec ↔ requirements ↔ design consistency.

Hand-off note for planner: design.md (Part C) is complete. Three ADRs were filed: ADR-0046 (orchestrator tool list expansion), ADR-0047 (workflow-state.md schema extension), ADR-0048 (scope.md and session-summary.md as new artifact types). The Zod schema extension (ADR-0047) is a blocking prerequisite for implementation of REQ-ORCH-002 and REQ-ORCH-022. The spec.md author must specify: (1) the exact Zod schema fields for the goal_loop block, (2) the full state machine for workflow-state.md transitions, (3) the check-agents.ts validation rules, and (4) the build-claude-plugin.ts settings.json generation mechanism.
