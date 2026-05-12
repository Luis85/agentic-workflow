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

### 2026-05-12 - T-V06-005 - Design cross-tool adapter inventory

- **Files changed:** `docs/adapters.md` (new); `specs/version-0-6-plan/pr-plan-c-cross-tool-adapters.md` (broken ADR link fixed)
- **Spec reference:** SPEC-V06-003 (REQ-V06-003, REQ-V06-004, NFR-V06-002)
- **Owner:** architect
- **Outcome:** done
- **Deviation from spec:** none
- **Notes:** Inventory maps canonical sources (`AGENTS.md`, `.claude/`, `templates/`) to Copilot, Codex, Cursor, and Aider/generic surfaces. Claude Code adapter = plugin (Layer 2); no separate adapter file needed. Drift policy: hand-authored pointer files + documented manual sync triggers (no generation script yet — deferred per CLAR-V06-001). Broken ADR filename in plan file (`0028-claude-baseline-as-canonical-source.md` → `0028-claude-baseline-as-canonical-source-for-adapters.md`) fixed as the fix-first step.

### 2026-05-12 - T-V06-006 - Add first cross-tool adapters

- **Files changed:** `.github/copilot-instructions.md` (new); `.cursor/rules/agents.mdc` (new); `.codex/instructions.md` (extended with canonical-source note and adapter pointer)
- **Spec reference:** SPEC-V06-003 (REQ-V06-003, REQ-V06-004, NFR-V06-002)
- **Owner:** dev
- **Outcome:** done
- **Deviation from spec:** none
- **Notes:** Copilot and Cursor paths are new hand-authored thin pointers to `AGENTS.md`. Codex surface already existed in `.codex/`; `instructions.md` updated with explicit canonical-source note and link to `docs/adapters.md`. Each file includes a sync-trigger note per the drift policy. Aider/generic: no file needed — `AGENTS.md` is loaded directly.

### 2026-05-12 - T-V06-007 - Add adapter drift checks or maintenance docs

- **Files changed:** `docs/adapters.md` (drift-control section)
- **Spec reference:** SPEC-V06-003 (REQ-V06-004, NFR-V06-002)
- **Owner:** dev
- **Outcome:** done
- **Deviation from spec:** none
- **Notes:** Deterministic generation script deferred to a future release (ADR-0028 notes this). v0.6 drift control = pointer discipline (adapters point, not copy) + explicit sync triggers per surface in `docs/adapters.md` + PR checklist note. This satisfies NFR-V06-002 for v0.6: ownership is clear and drift is explicitly managed.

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
