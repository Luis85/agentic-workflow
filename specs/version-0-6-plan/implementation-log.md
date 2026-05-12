---
id: IMPL-LOG-V06-001
title: Version 0.6 productization and trust plan - Implementation log
stage: implementation
feature: version-0-6-plan
status: in-progress
owner: dev
inputs:
  - SPECDOC-V06-001
  - TASKS-V06-001
created: 2026-05-02
updated: 2026-05-02
---

# Implementation log - Version 0.6 productization and trust plan

A running record of what was implemented, why a deviation was taken, and what was learned. Append-only during implementation; no rewriting history.

## Entries

### 2026-05-02 - T-V06-001 - Decide steering profile location

- **Files changed:** `docs/specorator-product/README.md` (new); `docs/steering/README.md`; `AGENTS.md`; `CLAUDE.md`; `specs/version-0-6-plan/workflow-state.md`
- **Commit:** PR #175 - bda2ec6.
- **Spec reference:** SPEC-V06-001 (REQ-V06-001, NFR-V06-001)
- **Owner:** architect
- **Outcome:** done
- **Deviation from spec:** none
- **Notes:** Chose the additive split recommended by `design.md`: `docs/steering/` remains downstream starter-template guidance and `docs/specorator-product/` becomes Specorator's own steering home. No ADR is required because the existing adopter-template ownership was preserved rather than repurposed.

### 2026-05-02 - T-V06-002 - Fill Specorator product steering

- **Files changed:** `docs/specorator-product/product.md` (new); `docs/specorator-product/ux.md` (new); `docs/specorator-product/tech.md` (new); `docs/specorator-product/quality.md` (new); `docs/specorator-product/operations.md` (new); `docs/steering/README.md`; `AGENTS.md`; `CLAUDE.md`
- **Commit:** PR #175 - bda2ec6.
- **Spec reference:** SPEC-V06-001 (REQ-V06-001, NFR-V06-001)
- **Owner:** pm
- **Outcome:** done
- **Deviation from spec:** none
- **Notes:** Added product, UX, technical, quality, and operations steering for Specorator itself. The downstream steering files remain blank starter templates; their README now points agents to the correct steering source for template-improvement work.

### 2026-05-02 - #195 - Record v0.6 scope-cut verdicts

- **Files changed:** `specs/version-0-6-plan/workflow-state.md`; `specs/version-0-6-plan/tasks.md`; `specs/version-0-6-plan/implementation-log.md`
- **Commit:** this PR.
- **Spec reference:** T-V06-003 through T-V06-014 scope governance
- **Owner:** codex
- **Outcome:** done
- **Deviation from spec:** PR-D hook packs (T-V06-008/T-V06-009) slips to v0.7.
- **Notes:** To protect the v1.0 timeline, v0.6 keeps PR-B golden-path proof, PR-C thin adapter set, PR-E QA/reviewer security path, PR-F adoption profiles, and PR-G ISO watch item. PR-D remains valuable but is optional automation hardening and should not block v0.6, PR-H positioning, PR-I release readiness, or v1.0 readiness. T-V06-012 no longer depends on T-V06-009; hook-pack positioning waits for v0.7.

### 2026-05-12 - T-V06-003 - Define golden-path demo contract

- **Files changed:** `docs/golden-path-contract.md` (new)
- **Commit:** PR #176.
- **Spec reference:** SPEC-V06-002 (REQ-V06-002, NFR-V06-005)
- **Owner:** analyst
- **Outcome:** done
- **Deviation from spec:** none
- **Notes:** Contract defines demo subject (glossary-term / Tracer Bullet), plugin-first install path, expected artifacts shape, EVIDENCE.md schema, validation scope, and success criteria. CLAR-V06-003 resolution noted inline — fully automated CI demo deferred.

### 2026-05-12 - T-V06-004 - Execute and record golden-path evidence

- **Files changed:** `examples/glossary-term/` (new — 13 lifecycle artifacts + EVIDENCE.md); `examples/cli-todo/EVIDENCE.md` (new — required to satisfy the new EVIDENCE.md check for existing examples); `docs/glossary/tracer-bullet.md` (new); `docs/tutorials/first-feature.md` (removed desk caveat); `examples/README.md` (added glossary-term entry); `scripts/lib/spec-state.ts` (added examplesEvidenceDiagnostics); `scripts/check-spec-state.ts` (extended to check EVIDENCE.md); `docs/scripts/lib/spec-state/` (regenerated via fix:script-docs)
- **Commit:** PR #176.
- **Spec reference:** SPEC-V06-002 (REQ-V06-002, NFR-V06-005)
- **Owner:** qa
- **Outcome:** done
- **Deviation from spec:** none
- **Notes:** Artifacts produced as maintainer-run desk-validated evidence following the contract. CLAR-V06-003 scope respected. Deterministic check (EVIDENCE.md present per example dir with workflow-state.md) added to check-spec-state. Tutorial "No live run yet" caveat removed.

## Deviations summary

| Date | Task | Deviation | Reason | ADR |
|---|---|---|---|---|
| 2026-05-02 | T-V06-001 | None | Existing template ownership preserved. | - |
| 2026-05-02 | T-V06-002 | None | Implementation follows SPEC-V06-001. | - |
| 2026-05-02 | T-V06-008/T-V06-009 | Slipped to v0.7 | Optional hook automation expands pre-v1.0 surface area and is not required for v1.0 readiness. | - |

## Quality gate

- [ ] All tasks accounted for (done, partial, blocked, or dropped).
- [ ] Implementation matches the spec; any deviation is logged with rationale and ADR if material.
- [ ] No unrelated changes in any task entry.
- [ ] Lint, type checks, unit tests, and docs checks green for the changed surface.
- [ ] Commits reference task IDs.
