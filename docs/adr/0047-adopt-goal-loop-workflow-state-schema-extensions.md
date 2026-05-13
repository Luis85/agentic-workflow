---
id: ADR-0047
title: Extend workflow-state.md schema with goal-loop fields
status: accepted
date: 2026-05-13
deciders:
  - Luis Mendez
consulted:
  - Claude Sonnet 4.6 (architect agent)
informed:
  - Specorator contributors
supersedes: []
superseded-by: []
tags: [orchestrator, goal-loop, workflow-state, schema, zod, artifact]
---

# ADR-0047 — Extend workflow-state.md schema with goal-loop fields

## Status

Accepted

## Context

`workflow-state.md` is the durable checkpoint for all Specorator session state. ADR-0042 established a typed-artifact reader seam (Zod schema) for frontmatter parsing. The existing schema captures lifecycle stage and status fields sufficient for the 11-stage manual workflow.

The goal-loop (PRD-ORCH-001) introduces an orchestrator that drives multi-phase sessions autonomously. Session resume (REQ-ORCH-022), stall detection (REQ-ORCH-014), and pre-flight precondition checks (REQ-ORCH-003) all require the orchestrator to read structured state from `workflow-state.md` that is not present in the current schema. Specifically:

1. **Current phase within the goal-loop** — the orchestrator must know which of the six phases (scope, research, design, plan, implement, review) is active when resuming a session.
2. **HITL state** — which gate is pending; what the gate content was (so the gate can be replayed without re-running the phase).
3. **Researcher count** — how many analyst subagents were dispatched in the research wave (used in status messages and for wave-cost auditing in `session-summary.md`).
4. **Wave schedule** — the topological wave plan derived from `tasks.md` (wave index → list of task IDs). Persisted so that the orchestrator can resume mid-wave after a session interrupt without re-parsing `tasks.md`.
5. **Stall counters** — per-task retry count, keyed by task ID. Allows the orchestrator to detect stalls across session restarts, not just within a single session.

The release criteria in `requirements.md` explicitly state: "`workflow-state.md` Zod schema (ADR-0042 prerequisite) is in place before implementation of REQ-ORCH-002 and REQ-ORCH-022."

## Decision

We extend the `workflow-state.md` Zod schema (introduced by ADR-0042) with the following optional goal-loop fields in the YAML frontmatter:

```yaml
goal_loop:
  current_phase: scope | research | design | plan | implement | review | complete | aborted
  hitl_state:
    gate: 1 | 2 | 3 | stall
    pending: true | false
    gate_content_ref: "specs/<slug>/workflow-state.md#gate-content"  # embedded in body
  researcher_count: <integer 1–5>
  wave_schedule:
    - wave: 1
      task_ids: [T-ORCH-001, T-ORCH-002]
    - wave: 2
      task_ids: [T-ORCH-003]
  stall_counters:
    T-ORCH-003: 2
  artifacts_produced:
    - specs/<slug>/scope.md
    - specs/<slug>/research.md
```

All `goal_loop` fields are optional — their absence indicates the session is using the manual 11-stage command workflow, not the goal-loop. Existing `workflow-state.md` files without a `goal_loop` key are valid under the extended schema.

The `hitl_state.gate_content_ref` points to a section in the `workflow-state.md` body (not a separate file). Gate content is embedded in the body as a Markdown block so the entire checkpoint is a single file.

The Zod schema extension follows the additive-only convention established by ADR-0042: no existing required field is changed; only new optional fields are added.

## Considered options

### Option A — Extend workflow-state.md schema (chosen)

Add optional `goal_loop` fields to the existing Zod schema. Single file; single source of truth for session state.

- Pros: consistent with the existing state model; no new infrastructure; session resume reads the same file as phase tracking; the `build-claude-plugin.ts` pipeline requires no changes.
- Cons: `workflow-state.md` grows in size during a goal-loop session. For a 5-wave session with 20 tasks, stall_counters and wave_schedule add ~30 lines of YAML.

### Option B — Introduce a separate goal-loop-state.md file

Store goal-loop-specific state in `specs/<slug>/goal-loop-state.md` distinct from `workflow-state.md`.

- Pros: keeps the existing `workflow-state.md` schema unchanged; separates concerns.
- Cons: creates a second "source of truth" for session state; the orchestrator must write and read two files atomically to maintain consistency; session resume becomes a two-file operation with a risk of partial-write inconsistency.

### Option C — Store goal-loop state in memory only (no disk persistence)

Keep goal-loop state in the orchestrator's context window, not on disk.

- Pros: no schema changes; simple.
- Cons: session resume is impossible — REQ-ORCH-022 requires state to survive session interruption. Directly contradicts NFR-ORCH-008.

## Consequences

### Positive

- Session resume (REQ-ORCH-022) is reliable: all state needed to replay a HITL gate lives in `workflow-state.md`.
- Stall detection (REQ-ORCH-014) is persistent across session restarts: `stall_counters` survive a process restart.
- Pre-flight checks (REQ-ORCH-003) can use `artifacts_produced` to verify preconditions without filesystem stat calls on every field.
- The schema extension is additive — no existing Specorator workflow or test is affected.

### Negative

- The Zod schema for `workflow-state.md` (ADR-0042) must be updated before implementation of REQ-ORCH-002 and REQ-ORCH-022 can begin. This is a blocking prerequisite.
- Gate content embedded in the `workflow-state.md` body makes the file longer during a session. Mitigated by the fact that only one gate is pending at a time and old gate content can be cleared on gate resolution.

### Neutral

- The `workflow-state.md` Zod schema lives in the scripts layer (established by ADR-0042). The extension PR touches only the schema module and adds no new scripts.

## Compliance

- The Zod schema module (path established by ADR-0042) must be updated to include the `goal_loop` optional field group before the implementation phase of the goal-loop feature begins.
- The orchestrator's system prompt must document which `goal_loop` sub-fields it writes at each phase transition.
- `npm run verify` must include schema validation of any `workflow-state.md` file produced by the test suite.

## References

- PRD-ORCH-001 — REQ-ORCH-002, REQ-ORCH-003, REQ-ORCH-014, REQ-ORCH-022; NFR-ORCH-008
- ADR-0042 — Typed artifact reader seam for frontmatter parsing (prerequisite schema)
- DESIGN-ORCH-001 Part C — Data model section (workflow-state.md extended fields)
- `specs/goal-oriented-orchestrator-plugin/research.md` §State management model

---

> **ADR bodies are immutable.** To change a decision, supersede it with a new ADR; only the predecessor's `status` and `superseded-by` pointer fields may be updated.
