---
feature: version-0-6-plan
area: V06
current_stage: release
status: active
last_updated: 2026-05-14
last_agent: release-manager
artifacts:
  idea.md: complete
  research.md: complete
  requirements.md: complete
  design.md: complete
  spec.md: complete
  tasks.md: complete
  implementation-log.md: complete
  test-plan.md: complete
  test-report.md: complete
  review.md: complete
  traceability.md: complete
  release-notes.md: in-progress
  retrospective.md: pending
---

# Workflow state - version-0-6-plan

## Stage progress

| Stage | Artifact | Status |
|---|---|---|
| 1. Idea | `idea.md` | complete |
| 2. Research | `research.md` | complete |
| 3. Requirements | `requirements.md` | complete |
| 4. Design | `design.md` | complete |
| 5. Specification | `spec.md` | complete |
| 6. Tasks | `tasks.md` | complete |
| 7. Implementation | `implementation-log.md` + code/docs | complete |
| 8. Testing | `test-plan.md`, `test-report.md` | complete |
| 9. Review | `review.md`, `traceability.md` | complete |
| 10. Release | `release-notes.md` | in-progress |
| 11. Learning | `retrospective.md` | pending |

## Skips

- None.

## Blocks

- None.

## Hand-off notes

- 2026-05-01 (codex): Planned v0.6 through Stage 6 from the product research pass. Recommended implementation order is steering profile, live golden-path demo, cross-tool adapters, hook pack, agentic security workflow, proof-first public positioning, adoption profiles, ISO 9001:2026 watch item, then release readiness verification.
- 2026-05-02 (codex, T-V06-001/T-V06-002): PR-A selected the additive steering split: downstream starter templates stay in `docs/steering/`, while Specorator's own product steering lives in `docs/specorator-product/`. No ADR required because existing template ownership was preserved. Implementation evidence lives in `implementation-log.md`.
- 2026-05-02 (codex, CLAR-V06-002): ADR-0026 freezes the v1.0 track taxonomy and resolves agentic security as a QA/reviewer extension, not a new optional track. T-V06-010 should add an OWASP-aligned review path as an opt-in checklist/skill usable from Quality Assurance, Review, or Release readiness without creating a new state-bearing workflow.
- 2026-05-02 (Decider): CLAR-V06-001 and CLAR-V06-003 resolved in the cross-plan clarification slate. v0.6 ships a thin first-class adapter set: Claude Code baseline, Codex, Copilot, and one editor-agent path through Cursor/Aider-style guidance; fuller native adapters or generation are deferred. Golden-path proof starts as maintainer-run evidence plus CI validation of artifacts/scripts; full CI execution of the interactive demo is deferred until the path is stable.
- 2026-05-02 (codex, #195): Scope-cut verdicts recorded to protect the v1.0 timeline. PR-B, PR-C, PR-E, PR-F, and PR-G ship in v0.6 with the CLAR constraints below. PR-D hook packs slips to v0.7 because it is optional automation hardening and not required for v1.0 readiness. PR-H public positioning should cite shipped evidence from PR-B, PR-C, PR-E, and PR-F, with hook-pack claims omitted until v0.7. PR-I release readiness should verify the ISO watch item from PR-G and record PR-D as a planned v0.7 follow-up, not a v0.6 blocker.

- 2026-05-14 (qa, T-V06-014): Stage 8 complete. `npm run verify` exits 0. 10 of 12 functional requirements fully verified. Two gaps disclosed: (1) REQ-V06-010 deferred — PR-H (T-V06-012 public positioning) is in progress and not blocking; (2) REQ-V06-011 partial — ISO watch-item section absent from `docs/quality-assurance-track.md` (FINDING-V06-001, S3). Implementation log updated with T-V06-013 entry. Recommend reviewer accept FINDING-V06-001 as a v0.7 follow-up or request dev resolution before review closes.

- 2026-05-14 (reviewer, Stage 9): Review complete. Verdict: **Approved with conditions**. `npm run verify` re-run — exit 0 in 106.8 s. Quality metrics: 89.7%, maturity Level 3, 0 blockers. 10 of 12 REQs PASS; REQ-V06-010 DEFERRED (PR-H in flight); REQ-V06-011 PARTIAL (FINDING-V06-001 accepted as v0.7 follow-up — issue #91 must remain open). Findings: R-V06-001 (medium) ISO watch-item section absent — v0.7 follow-up accepted; R-V06-002 (low) REQ-V06-010 deferred to PR-H; R-V06-003 (low) impl-log quality gate checkboxes unchecked; R-V06-004 (low) PR-D scope-cut state inconsistency in workflow-state.md. No S1 or S2 findings. Hand-off to release-manager. Conditions to carry into release notes: (1) REQ-V06-010 deferred — confirm PR-H owner and tracking; (2) REQ-V06-011 partial — watch-item accepted as v0.7 with issue #91 as tracker; (3) PR-D scope-cut state correction needed in workflow-state.md PR-D row.

- 2026-05-14 (release-manager, Stage 10 prepare): Stage 10 prepare phase complete. Target version: v0.8.1. Release readiness guide not used (additive documentation release, single-stakeholder, conditions documented directly in release-notes.md). Three review conditions resolved: (1) issue #91 confirmed open — ISO watch-item tracker, owner: qa; (2) REQ-V06-010 deferral recorded with named owner (release-manager), tracker: PR-H branch; (3) PR-D scope-cut row corrected — T-V06-008/009 now recorded as delivered in v0.6 via PR #178. Quality metrics: 92.0% overall score, Level 3 maturity, 0 blockers, 0 clarifications (no saved trend baseline — this is the first snapshot). `release-notes.md` marked in-progress (release-tag hold — awaiting explicit human authorisation before any irreversible action: tag, npm publish, GitHub Release creation). CHANGELOG.md updated with v0.8.1 entry.

## Scope-cut verdicts

| PR | Tasks | Verdict | v0.6 scope |
|---|---|---|---|
| #175 PR-A steering profile | T-V06-001, T-V06-002 | Shipped in v0.6 | Merged. No further scope decision needed. |
| #176 PR-B golden-path proof | T-V06-003, T-V06-004 | Ships in v0.6 | Maintainer-run evidence plus CI validation of artifacts/scripts. Fully automated interactive CI demo is deferred until stable. |
| #177 PR-C cross-tool adapters | T-V06-005, T-V06-006, T-V06-007 | Ships in v0.6 | Thin first-class set only: Claude Code baseline, Codex, Copilot, and one Cursor/Aider-style editor-agent guidance path. Fuller native adapters or generation are deferred beyond v0.6. |
| #178 PR-D hook packs | T-V06-008, T-V06-009 | Delivered in v0.6 (scope-cut reversed) | T-V06-008 and T-V06-009 were initially slipped to v0.7 but completed within v0.6 via PR #178. All five hook packs shipped advisory. Scope-cut reversal logged in implementation-log.md deviations table. |
| #179 PR-E agentic security review path | T-V06-010 | Ships in v0.6 | QA/reviewer extension only. No new optional track or state-bearing workflow. |
| #180 PR-F adoption profiles | T-V06-011 | Ships in v0.6 | Lightweight persona routing to existing surfaces. No duplicate manuals. |
| #181 PR-G ISO 9001:2026 watch item | T-V06-013 | Ships in v0.6 | Watch item and follow-up trigger only. No premature ISO requirement or compliance change. |

## Open clarifications

- [x] CLAR-V06-001 - v0.6 does not implement the full cross-tool adapter set. Ship a thin first-class set: Claude Code baseline, Codex, Copilot, and one editor-agent path through Cursor/Aider-style guidance. Defer fuller native adapters or generation.
- [x] CLAR-V06-002 - Confirm whether the agentic security review is a new optional track, a QA checklist extension, or both. *(resolved 2026-05-02: QA/reviewer extension, not a new track; see ADR-0026.)*
- [x] CLAR-V06-003 - Start with maintainer-run golden-path evidence plus CI validation of artifacts/scripts. Defer fully automated CI execution of the interactive demo until the path is stable.
