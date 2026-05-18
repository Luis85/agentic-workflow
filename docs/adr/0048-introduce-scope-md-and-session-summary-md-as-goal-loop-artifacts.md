---
id: ADR-0048
title: Introduce scope.md and session-summary.md as canonical goal-loop artifacts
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
tags: [orchestrator, goal-loop, artifacts, scope, session-summary, templates]
---

# ADR-0048 — Introduce scope.md and session-summary.md as canonical goal-loop artifacts

## Status

Accepted

## Context

The goal-loop (PRD-ORCH-001) produces two new artifacts that have no equivalent in the existing 11-stage lifecycle:

1. **`specs/<slug>/scope.md`** — produced by the scope phase. Contains the EARS acceptance criteria extracted by the grill skill from the user's problem statement or GitHub issue body. This file is the basis for the Gate 1 HITL presentation (REQ-ORCH-008), the reviewer subagent's validation targets (REQ-ORCH-015), and the session summary's criteria-status table (REQ-ORCH-016). It is the user-editable source of truth for "what we agreed to build."

2. **`specs/<slug>/session-summary.md`** — produced at goal-loop completion (Gate 3 accepted). Contains: the decisions made during the session, the EARS acceptance criteria status (pass/fail per criterion), the list of artifacts produced with their paths, the traceability section mapping REQ/T/TEST IDs to artifacts, and the open follow-ups (deferred tasks). This is the primary handoff artifact for solo developers and the audit record for enterprise evaluators.

Neither artifact is created by any existing `/spec:*` command. They are introduced exclusively by the goal-loop conductor skill.

The requirement in `docs/sink.md` is that every artifact type's location is documented. A new artifact type that lands in `specs/<slug>/` must be registered. Similarly, per `AGENTS.md` conventions, artifact templates belong in `templates/` to guide both the orchestrator's writer and future human authors.

## Decision

We introduce `scope.md` and `session-summary.md` as canonical goal-loop artifact types with the following properties:

**scope.md:**
- Location: `specs/<slug>/scope.md`
- Owner (writer): orchestrator (written in the scope phase, before Gate 1)
- User-editable: yes — the Gate 1 "Edit" path directs the user to edit this file
- Re-read: orchestrator re-reads after user edits; criteria list is re-presented at Gate 1
- Contains: YAML frontmatter (feature slug, created timestamp, EARS criteria count) + body with numbered EARS criteria, each with: criterion text, EARS pattern type, source (free-text or issue reference)
- Template: `templates/scope.md` is created as a reference template

**session-summary.md:**
- Location: `specs/<slug>/session-summary.md`
- Owner (writer): orchestrator (written when Gate 3 is accepted or session is aborted with partial results)
- User-editable: no during session; read-only after completion
- Contains: YAML frontmatter (feature slug, session start/end timestamps, goal-loop phase at completion, artifact list) + body sections: Decisions, Acceptance Criteria Status, Artifacts Produced, Traceability, Open Follow-ups
- Template: `templates/session-summary.md` is created as a reference template

Both templates follow the `templates/` convention (Markdown with frontmatter, kebab-case filename, single artifact type per template) established by existing templates in the repository.

Both artifacts are added to `docs/sink.md` under the `specs/<slug>/` section.

## Considered options

### Option A — Reuse existing artifacts (no new types)

Embed scope criteria in `requirements.md` and session summary content in `review.md` / `retrospective.md`.

- Pros: no new artifact types; existing templates cover the surface.
- Cons: `requirements.md` is produced by Stage 3 (`/spec:requirements`) and has a fixed structure (PRD format with EARS sections); embedding goal-loop scope criteria in it would require the PM agent to be involved in scope extraction, violating the goal-loop's autonomous scope phase. `review.md` is a reviewer agent artifact; `session-summary.md` serves a different audience (user-facing handoff, not agent-facing quality check). Reuse would require both documents to serve two incompatible purposes.

### Option B — Introduce scope.md and session-summary.md as new artifact types (chosen)

- Pros: single-responsibility per artifact; clear ownership (orchestrator writes, user reads/edits scope.md; orchestrator writes session-summary.md as a terminal artifact); no schema conflicts with existing stage artifacts; templates enable future human authoring outside the goal-loop.
- Cons: two new artifact types added to the `specs/<slug>/` space; `docs/sink.md` must be updated.

### Option C — Store scope criteria only in workflow-state.md (no scope.md)

- Pros: one fewer artifact file.
- Cons: scope criteria are user-editable (Gate 1 "Edit" path); embedding editable content in `workflow-state.md` — which the user is told not to edit manually — creates a contradiction. A dedicated `scope.md` is cleaner and consistent with the file-based artifact model.

## Consequences

### Positive

- The Gate 1 "Edit" path is clean: the user opens a well-structured file, edits criteria, and returns. The orchestrator re-reads a stable, typed file.
- `session-summary.md` serves as the primary audit record for enterprise evaluators without requiring them to parse multiple agent artifacts.
- Templates enable future human authoring and manual goal-loop entry without the orchestrator.
- `docs/sink.md` is kept accurate.

### Negative

- Two new template files must be created and maintained.
- `docs/sink.md` requires an update to register both artifact types.
- The `core-lifecycle/manifest.md` and `core-lifecycle/schema.json` (ADR-0036) should be updated to list the new output artifact types; this is a non-blocking follow-up.

### Neutral

- The existing `specs/<slug>/` artifact space is not restructured. `scope.md` and `session-summary.md` land alongside the existing artifacts (idea.md, research.md, etc.) without displacing them.
- Neither artifact is produced by any existing `/spec:*` command. Existing users who do not use the goal-loop will never encounter these files.

## Compliance

- `templates/scope.md` is created with a valid frontmatter schema and body structure before the implementation phase.
- `templates/session-summary.md` is created with a valid frontmatter schema and body structure before the implementation phase.
- `docs/sink.md` is updated to register `specs/<slug>/scope.md` and `specs/<slug>/session-summary.md` under the `specs/<slug>/` section.
- The `core-lifecycle/manifest.md` `outputs:` list is updated to include both artifact paths (follow-up, not blocking).

## References

- PRD-ORCH-001 — REQ-ORCH-008 (scope.md produced at Gate 1), REQ-ORCH-015 (scope.md used as review target), REQ-ORCH-016 (session-summary.md content requirements)
- DESIGN-ORCH-001 Part C — Data model section
- ADR-0036 — Plugin manifest standard (core-lifecycle outputs list)
- `docs/sink.md` — artifact location registry
- `templates/` — existing template conventions

---

> **ADR bodies are immutable.** To change a decision, supersede it with a new ADR; only the predecessor's `status` and `superseded-by` pointer fields may be updated.
