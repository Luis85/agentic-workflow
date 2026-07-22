---
id: TESTPLAN-V06-001
title: Version 0.6 productization and trust plan — Test plan
stage: testing
feature: version-0-6-plan
status: accepted
owner: qa
inputs:
  - PRD-V06-001
  - SPECDOC-V06-001
created: 2026-05-14
updated: 2026-05-14
---

# Test plan — Version 0.6 productization and trust plan

## Scope

This plan validates all twelve functional EARS requirements (REQ-V06-001 through REQ-V06-012) and the five non-functional requirements (NFR-V06-001 through NFR-V06-005) for the v0.6 productization and trust release.

The feature delivers: Specorator product steering split, golden-path demo evidence, cross-tool adapter surfaces, hook packs, agentic security review path, adoption profiles, ISO 9001:2026 watch item, and release readiness verification.

**Out of scope:** T-V06-012 (public positioning update, REQ-V06-010) is deferred and tracked in PR-H. This plan acknowledges the gap and does not mark REQ-V06-010 as fully satisfied.

## Test types in scope

- [ ] Unit
- [ ] Integration
- [ ] End-to-end
- [x] Manual exploratory — primary mode for this documentation-centric feature
- [x] Deterministic file-existence and content checks
- [x] Automated verify gate (`npm run verify`)

## Entry criteria

- [x] `requirements.md` accepted (PRD-V06-001).
- [x] `spec.md` accepted (SPECDOC-V06-001).
- [x] Implementation tasks T-V06-001 through T-V06-011 and T-V06-013 complete (per `implementation-log.md`).
- [x] T-V06-008 and T-V06-009 (hook packs) delivered in-scope though originally noted as v0.7 slip — both done per implementation log.
- [x] `npm run verify` runnable in `D:\Projects\agentic-workflow`.

## Exit criteria

- [ ] Every EARS clause (REQ-V06-001 through REQ-V06-012) has at least one test referencing its REQ ID that would fail if the requirement were violated.
- [ ] All artifact-existence checks pass.
- [ ] `npm run verify` exits 0 with no failures.
- [ ] No S1 or S2 defects open.
- [ ] Coverage gaps disclosed in the test report.
- [ ] REQ-V06-010 gap explicitly recorded as deferred.

## Test inventory

<!--
TEST-* IDs MUST go in a NON-LEADING column.

`spec.md` is the canonical source of TEST-* definitions (its `## Test scenarios` table
defines them with TEST IDs in the first column). This file only references those IDs.

If you put `TEST-<AREA>-NNN` in the first column of a table here, `specorator check:traceability`
treats the row as a NEW definition and reports a collision against `spec.md`. Keep the
first column as the REQ/NFR/Group ID and place the TEST ID in a later column.
-->

| REQ ID | Test ID | Type | Procedure | Pass criterion |
|---|---|---|---|---|
| REQ-V06-001 | TEST-V06-001 | deterministic | Verify `docs/specorator-product/README.md` exists and explains the Specorator/downstream steering split; verify `docs/steering/README.md` still directs adopters to blank starter templates. | Both files exist; `specorator-product/README.md` mentions the split explicitly; `steering/README.md` remains intact as the adopter-facing template home. |
| REQ-V06-002 | TEST-V06-002 | deterministic | Verify `docs/golden-path-contract.md` exists; verify `examples/glossary-term/EVIDENCE.md` exists and contains date, commit, commands, and caveats fields; verify tutorial no longer carries a "No live run" caveat. | Files exist; EVIDENCE.md has all four required fields; `docs/tutorials/first-feature.md` does not contain the phrase "No live run yet". |
| REQ-V06-003 | TEST-V06-003 | deterministic | Verify `.github/copilot-instructions.md`, `.cursor/rules/agents.mdc`, and `.codex/instructions.md` exist and each points to `AGENTS.md`. | All three files exist; each file contains a reference to `AGENTS.md` as the source of truth. |
| REQ-V06-004 | TEST-V06-004 | deterministic | Verify `docs/adapters.md` exists and references `AGENTS.md` as the single source of truth; verify Copilot and Cursor adapter files state they are thin pointers and do not duplicate workflow rules. | `docs/adapters.md` exists and contains "single source of truth"; adapter files contain explicit pointer disclaimers and `docs/adapters.md` links. |
| REQ-V06-005 | TEST-V06-005 | deterministic | Verify five hook scripts exist under `.claude/hooks/` (`worktree-guard.py`, `branch-guard.py`, `markdown-guard.py`, `secret-guard.py`, `handoff-context.sh`); verify `docs/hooks.md` documents worktree, branch, Markdown, and secrets guardrails. | All five scripts exist; `docs/hooks.md` covers all four required guardrail categories. |
| REQ-V06-006 | TEST-V06-006 | manual | Read `docs/hooks.md` for each pack: scope section present, disable instructions present, false-positive remediation present, advisory/dry-run default stated. | All five packs document scope, disable path, false-positive handling, and advisory-default behavior. |
| REQ-V06-007 | TEST-V06-007 | deterministic | Verify `docs/agentic-security-review.md` exists and covers goal hijacking, tool misuse, excessive agency, memory/context poisoning, secrets exposure, and human authorization. | File exists; all six risk categories are named explicitly in the document body. |
| REQ-V06-008 | TEST-V06-008 | manual | Read public-facing language in `docs/agentic-security-review.md` and the frontmatter description; verify no certification, compliance, or complete-protection claims appear. | No occurrence of "certif", "guarantee complete protection", or "OWASP compliant" as positive claims; "internal risk-reduction" is the stated framing. |
| REQ-V06-009 | TEST-V06-009 | deterministic | Verify `docs/adoption-profiles/README.md` exists plus exactly five persona files: `solo-builder.md`, `product-team.md`, `agency-delivery.md`, `enterprise-governance.md`, `brownfield-migration.md`. Spot-check one file for doc links rather than duplicated method content. | Index and all five persona files exist; spot-checked profile links to existing docs, does not inline the full method. |
| REQ-V06-010 | TEST-V06-010 | deferred | T-V06-012 (public positioning update) is in progress as PR-H. Verify that no blocking public-facing claim was made about hook packs until they ship. | Deferred — record as gap. No positioning language added about hook packs in the current README. |
| REQ-V06-011 | TEST-V06-011 | manual | Verify a watch item for ISO 9001:2026 exists: check for FDIS 9001 reference in `docs/quality-assurance-track.md`, and/or a separate ISO watch document; confirm a review trigger is present (date or event). | An ISO/FDIS 9001 watch reference is present in the repository; a review trigger is explicit. |
| REQ-V06-012 | TEST-V06-012 | deterministic | Verify `.claude/settings.json` does not wire any of the new v0.6 hook packs (only the existing inline branch guard is permitted); verify `npm run verify` passes without any new mandatory gate. | `settings.json` does not reference `worktree-guard`, `markdown-guard`, `secret-guard`, or `handoff-context`; `npm run verify` exits 0. |
| NFR-V06-001 | TEST-V06-001 | manual | Confirm adoption profile README and golden-path contract together form a reachable entry point without reading the full repository. | A new adopter following the profile README reaches meaningful docs in under three clicks. |
| NFR-V06-002 | TEST-V06-004 | manual | Confirm `docs/adapters.md` identifies canonical source files and sync triggers per surface. | Each adapter surface in the table has an explicit sync trigger. |
| NFR-V06-003 | TEST-V06-005, TEST-V06-006, TEST-V06-012 | deterministic | Advisory default is verified by TEST-V06-012; scripts all exit 0 confirmed via docs/hooks.md. | Advisory default documented and settings.json unchanged. |
| NFR-V06-004 | TEST-V06-003, TEST-V06-004 | manual | Adapter files are Markdown; canonical data lives in `AGENTS.md`, `docs/`, `specs/`. | No tool-specific data store introduced; all surfaces are `.md` or `.json` pointer files. |
| NFR-V06-005 | TEST-V06-002, TEST-V06-008 | manual | Claims in security and golden-path docs link to source artifacts or evidence. | EVIDENCE.md cited from contract; security doc cites OWASP reference and recording template. |

## Non-functional checks

| Check | Tool / Method | Threshold |
|---|---|---|
| Verify gate | `npm run verify` | All checks pass; exit 0 |
| Frontmatter convention | `check:frontmatter` (part of verify) | No violations |
| Spec state consistency | `check:specs` (part of verify) | No violations |
| Markdown link integrity | `check:markdown-links` (part of verify) | No broken internal links |
| Traceability IDs | `check:traceability` (part of verify) | No orphaned or colliding IDs |

## Test data

- Canonical sources: `AGENTS.md`, `docs/`, `specs/version-0-6-plan/`, `.claude/hooks/`, `.claude/settings.json`, `.claude/settings.example.json`, `.github/copilot-instructions.md`, `.cursor/rules/agents.mdc`, `.codex/instructions.md`.
- No external API calls or seeded databases required.
- All checks are deterministic file reads or `npm run verify` execution.

## Risks to test coverage

1. **REQ-V06-010 deferred (S3):** T-V06-012 (public positioning) is not yet complete. TEST-V06-010 is recorded as a gap. The test plan documents the deferred status rather than treating it as coverage.
2. **REQ-V06-011 partial (S3):** The ISO 9001:2026 watch item was delivered via commit `dbf41c2` (PR #181 plan file) but the PR remains draft/not formally merged. The `docs/quality-assurance-track.md` carries an FDIS reference on line 11 but lacks a dedicated watch-item section. Coverage is marginal — the review trigger is implicit rather than named.
3. **No automated mutation testing (S4):** These are documentation artifacts; mutation testing is not applicable. Manual review substitutes.
4. **No live interactive CI run (S4):** CLAR-V06-003 scope-cut defers fully automated CI demo. EVIDENCE.md documents this explicitly.

---

## Quality gate

- [x] Every EARS clause (REQ-V06-001 through REQ-V06-012) has at least one planned test referencing its REQ ID.
- [x] Edge cases from `spec.md` test scenarios are covered.
- [x] Non-functional checks listed with tools and thresholds.
- [x] Entry and exit criteria stated.
- [x] Deferred items (REQ-V06-010, partial REQ-V06-011) disclosed as risks.
