---
id: TRACE-V06-001
title: Version 0.6 productization and trust plan — Traceability matrix
stage: review
feature: version-0-6-plan
status: complete
owner: reviewer
inputs:
  - PRD-V06-001
  - SPECDOC-V06-001
  - TASKS-V06-001
  - IMPL-LOG-V06-001
  - TESTPLAN-V06-001
  - TESTREPORT-V06-001
created: 2026-05-14
updated: 2026-05-14
reviewed: 2026-05-14
---

# Traceability matrix — Version 0.6 productization and trust plan

Generated mechanically from structured artifact content (frontmatter IDs, `### REQ-*` headings, `Satisfies:` lines, `Files changed:` / `Spec reference:` lines, test-report REQ references). Reviewed and accepted at Stage 9.

## Chain: Requirement → Spec → Task → Code → Test

| Requirement | Spec(s) | Task(s) | Code (representative files) | Test ID | Test result |
|---|---|---|---|---|---|
| REQ-V06-001 | SPEC-V06-001 | T-V06-001, T-V06-002 | `docs/specorator-product/README.md`, `docs/steering/README.md`, `AGENTS.md`, `CLAUDE.md` | TEST-V06-001 | pass |
| REQ-V06-002 | SPEC-V06-002 | T-V06-003, T-V06-004 | `docs/golden-path-contract.md`, `examples/glossary-term/EVIDENCE.md`, `examples/cli-todo/EVIDENCE.md`, `docs/tutorials/first-feature.md`, `scripts/lib/spec-state.ts` | TEST-V06-002 | pass |
| REQ-V06-003 | SPEC-V06-003 | T-V06-005, T-V06-006, T-V06-007 | `.github/copilot-instructions.md`, `.cursor/rules/agents.mdc`, `.codex/instructions.md`, `docs/adapters.md` | TEST-V06-003 | pass |
| REQ-V06-004 | SPEC-V06-003 | T-V06-005, T-V06-006, T-V06-007 | `docs/adapters.md` (drift section), `.github/copilot-instructions.md`, `.cursor/rules/agents.mdc` | TEST-V06-004 | pass |
| REQ-V06-005 | SPEC-V06-004 | T-V06-008, T-V06-009 | `.claude/hooks/worktree-guard.py`, `.claude/hooks/branch-guard.py`, `.claude/hooks/markdown-guard.py`, `.claude/hooks/secret-guard.py`, `.claude/hooks/handoff-context.sh`, `docs/hooks.md` | TEST-V06-005 | pass |
| REQ-V06-006 | SPEC-V06-004 | T-V06-008, T-V06-009 | `docs/hooks.md` (scope/disable/false-positive sections), `.claude/settings.example.json` | TEST-V06-006 | pass |
| REQ-V06-007 | SPEC-V06-005 | T-V06-010 | `docs/agentic-security-review.md`, `templates/agentic-security-findings.md`, `.claude/skills/agentic-security-review/SKILL.md` | TEST-V06-007 | pass |
| REQ-V06-008 | SPEC-V06-005 | T-V06-010 | `docs/agentic-security-review.md` (frontmatter description, body line 11) | TEST-V06-008 | pass |
| REQ-V06-009 | SPEC-V06-006 | T-V06-011 | `docs/adoption-profiles/README.md`, `docs/adoption-profiles/solo-builder.md`, `docs/adoption-profiles/product-team.md`, `docs/adoption-profiles/agency-delivery.md`, `docs/adoption-profiles/enterprise-governance.md`, `docs/adoption-profiles/brownfield-migration.md`, `README.md` | TEST-V06-009 | pass |
| REQ-V06-010 | SPEC-V06-007 | T-V06-012 *(deferred — PR-H)* | *(not yet implemented)* | TEST-V06-010 | deferred |
| REQ-V06-011 | SPEC-V06-008 | T-V06-013 | `specs/version-0-6-plan/pr-plan-g-iso-9001-watch.md` (commit `dbf41c2`), `docs/quality-assurance-track.md:11` | TEST-V06-011 | partial |
| REQ-V06-012 | SPEC-V06-004 | T-V06-008, T-V06-009 | `.claude/settings.json` (unchanged), `.claude/settings.example.json` (opt-in wiring only) | TEST-V06-012 | pass |

## NFR coverage

| NFR | Spec(s) | Task(s) | Test(s) | Result |
|---|---|---|---|---|
| NFR-V06-001 (usability) | SPEC-V06-001, SPEC-V06-006 | T-V06-001 through T-V06-004, T-V06-011 | TEST-V06-001, TEST-V06-009 | pass |
| NFR-V06-002 (maintainability) | SPEC-V06-003 | T-V06-005, T-V06-007 | TEST-V06-004 | pass |
| NFR-V06-003 (safety) | SPEC-V06-004 | T-V06-008, T-V06-009 | TEST-V06-005, TEST-V06-006, TEST-V06-012 | pass |
| NFR-V06-004 (portability) | SPEC-V06-003 | T-V06-005, T-V06-006 | TEST-V06-003, TEST-V06-004 | pass |
| NFR-V06-005 (credibility) | SPEC-V06-002, SPEC-V06-005 | T-V06-003, T-V06-004, T-V06-010 | TEST-V06-002, TEST-V06-008 | pass |

## Orphan check

- **Orphan requirements (no downstream chain):** REQ-V06-010 — deferred (T-V06-012 in PR-H); REQ-V06-011 — partially chained (T-V06-013 landed via commit `dbf41c2` but watch-item section missing from `docs/quality-assurance-track.md`).
- **Orphan tests:** none — all TEST-V06-NNN IDs map to at least one REQ.
- **Orphan tasks:** T-V06-014 (release readiness verification) — owner: qa, satisfies all REQ-V06-* via Stage 8 completion. Not orphaned; this traceability file is the downstream artifact.

## Deviations

| Requirement | Deviation | Rationale | ADR |
|---|---|---|---|
| REQ-V06-010 | T-V06-012 deferred to PR-H | Scope-cut verdict (2026-05-02); public positioning waits until all shipped evidence can be cited; hook-pack claims withheld until v0.7 | — |
| REQ-V06-011 | Watch-item section not added to `docs/quality-assurance-track.md` | T-V06-013 delivered the plan file but the doc update was omitted (FINDING-V06-001); S3 — does not block release | — |
| T-V06-008/009 | Slipped to v0.7 in original scope-cut, but then delivered in v0.6 | Hook pack work completed in PR #178 after scope-cut was recorded; implementation log corrected | — |
