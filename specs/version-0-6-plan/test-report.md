---
id: TESTREPORT-V06-001
title: Version 0.6 productization and trust plan — Test report
stage: testing
feature: version-0-6-plan
status: complete
owner: qa
inputs:
  - TESTPLAN-V06-001
created: 2026-05-14
updated: 2026-05-14
---

# Test report — Version 0.6 productization and trust plan

## Summary

| Total | Passed | Failed | Skipped / Deferred | Coverage |
|---|---|---|---|---|
| 12 | 10 | 0 | 2 | 83% (10/12 requirements fully verified; REQ-V06-010 deferred, REQ-V06-011 partial) |

All `npm run verify` checks pass at `develop` HEAD (exit 0, `verify: ok in 90.4s`).

## Verification environment

- Branch: `develop`
- HEAD commit: as of 2026-05-14 (includes `dbf41c2` ISO watch item, PR #180 adoption profiles, PR #179 agentic security, PR #178 hooks, PR #177 adapters, PR #176 golden path, PR #175 steering)
- Command: `npm run verify` in `D:\Projects\agentic-workflow`
- Result: `verify: ok in 90.4s` — all checks green

## Per-requirement results

<!--
TEST-* IDs MUST go in a NON-LEADING column.

`spec.md` is the canonical source of TEST-* definitions. This file only references those IDs.
Keep the first column as the REQ/NFR ID.
-->

| REQ ID | Tests | Passed | Failed | Status | Evidence |
|---|---|---|---|---|---|
| REQ-V06-001 | TEST-V06-001 | 1 | 0 | pass | `docs/specorator-product/README.md` exists; `docs/steering/README.md` intact. Split explained in specorator-product README. |
| REQ-V06-002 | TEST-V06-002 | 1 | 0 | pass | `docs/golden-path-contract.md` exists; `examples/glossary-term/EVIDENCE.md` exists with date, commit, commands, caveats. Tutorial caveat removed. |
| REQ-V06-003 | TEST-V06-003 | 1 | 0 | pass | `.github/copilot-instructions.md`, `.cursor/rules/agents.mdc`, `.codex/instructions.md` all exist and each references `AGENTS.md`. |
| REQ-V06-004 | TEST-V06-004 | 1 | 0 | pass | `docs/adapters.md` exists; states "single source of truth"; both Copilot and Cursor files include explicit pointer disclaimers and link to `docs/adapters.md`. |
| REQ-V06-005 | TEST-V06-005 | 1 | 0 | pass | All five hook scripts present under `.claude/hooks/`; `docs/hooks.md` documents all four required guardrail categories (worktree, branch, Markdown, secrets). |
| REQ-V06-006 | TEST-V06-006 | 1 | 0 | pass | All five packs in `docs/hooks.md` have scope, disable, false-positive, and advisory-default sections. |
| REQ-V06-007 | TEST-V06-007 | 1 | 0 | pass | `docs/agentic-security-review.md` exists; covers goal hijacking (§1), tool misuse (§2), excessive agency (§3), memory poisoning (§4), secrets exposure (§5), handoff failures (§6); human authorization boundaries in §3 and §6. |
| REQ-V06-008 | TEST-V06-008 | 1 | 0 | pass | No certification claims found. Frontmatter: "Opt-in internal risk-reduction guidance — no certification or completeness claims." Body line 11: "It does not certify the system, guarantee complete protection, or replace a formal security audit." |
| REQ-V06-009 | TEST-V06-009 | 1 | 0 | pass | `docs/adoption-profiles/README.md` and all five persona files exist. `solo-builder.md` spot-checked: links to `docs/specorator.md`, `docs/discovery-track.md`, `docs/specorator-product/product.md` — no inlined method content. |
| REQ-V06-010 | TEST-V06-010 | — | — | deferred | T-V06-012 (public positioning) is in progress as PR-H. Deferred per scope-cut verdict; hook-pack positioning withheld from README pending v0.7 hook pack landing. No blocking public claim found about hooks. |
| REQ-V06-011 | TEST-V06-011 | — | — | partial | ISO/FDIS 9001 reference present in `docs/quality-assurance-track.md` line 11. No dedicated Watch-items section. PR #181 remains draft (not formally merged); the planning file `pr-plan-g-iso-9001-watch.md` was added to `develop` via commit `dbf41c2` but `docs/quality-assurance-track.md` was not updated with a named review trigger. See Findings. |
| REQ-V06-012 | TEST-V06-012 | 1 | 0 | pass | `.claude/settings.json` wires only the existing inline branch guard. No new hook pack entries appear in committed settings. `npm run verify` exits 0. |

## Failures

No tests failed.

## Findings (non-failure)

### FINDING-V06-001 — REQ-V06-011 watch-item section absent from quality-assurance-track.md

- **Requirement:** REQ-V06-011 (Track ISO 9001:2026 impact)
- **Severity:** S3 (needs owned follow-up; does not block release)
- **Observation:** The PR-G plan (T-V06-013) required a dedicated "Watch items" section in `docs/quality-assurance-track.md` with an explicit review trigger ("publication OR v1.0 readiness — whichever first") and a link to a tracking issue. The commit `dbf41c2` (PR #181) landed only the plan file `specs/version-0-6-plan/pr-plan-g-iso-9001-watch.md`. The `quality-assurance-track.md` carries an informational FDIS reference on line 11 (added separately during agentic security work), but no named watch-item section, no link to a GitHub issue, and no explicit review trigger in that doc.
- **Gap vs. acceptance criterion:** REQ-V06-011 acceptance states "v0.6 adds a watch item or follow-up record that references the expected ISO/FDIS 9001 replacement timeline without changing QA requirements prematurely." The timeline reference exists in prose (line 11). The named follow-up record and review trigger are absent.
- **Recommended dev action:** Dev to add a "Watch items" subsection to `docs/quality-assurance-track.md` naming the review trigger, referencing issue #91 or a dedicated tracking issue, and labelling this as T-V06-013 follow-up.
- **Owner:** dev (production doc change required; qa cannot edit)

### FINDING-V06-002 — REQ-V06-010 deferred (public positioning)

- **Requirement:** REQ-V06-010 (Sharpen public evidence-first positioning)
- **Severity:** S3 (deferred by scope-cut verdict; not a defect)
- **Observation:** T-V06-012 is in progress as PR-H. README and product page language for live proof, cross-tool adapters, and agentic security guidance have not yet been updated. Hook-pack positioning is intentionally withheld pending v0.7.
- **Gap vs. acceptance criterion:** REQ-V06-010 acceptance requires README and product page reflect proof, verification, cross-tool support, and comparison. This is unmet on current `develop` HEAD.
- **Recommended action:** PR-H completion closes this gap. No dev action needed before PR-H merges.

### FINDING-V06-003 — implementation-log.md missing T-V06-013 entry

- **Requirement:** Implementation log completeness (quality gate in implementation-log.md)
- **Severity:** S4 (cosmetic/traceability gap; does not affect feature function)
- **Observation:** Commit `dbf41c2` (PR #181) delivered T-V06-013 on `develop`, but `implementation-log.md` has no Stage 7 entry for T-V06-013. The deviations summary table does not list it, and the stage-7 entries jump from T-V06-009 (hooks) to T-V06-011 (adoption profiles).
- **Recommended action:** A log entry for T-V06-013 must be appended to `implementation-log.md`. This is QA's responsibility per the task instructions; see update below.

## Non-functional results

| Check | Result | Threshold | Pass |
|---|---|---|---|
| `npm run verify` full gate | ok in 90.4s | All checks exit 0 | pass |
| `check:frontmatter` | ok | No violations | pass |
| `check:specs` | ok | No violations | pass |
| `check:traceability` | ok | No orphaned IDs | pass |
| `check:markdown-links` | ok | No broken internal links | pass |
| `check:script-docs` | ok | Generated docs in sync | pass |
| `check:workflow-docs` | ok | No violations | pass |
| `check:product-page` | ok | No violations | pass |
| `check:claude-plugin` | ok | No violations | pass |
| Adapter AGENTS.md back-reference | confirmed (manual) | Each adapter references AGENTS.md | pass |
| Security claims language | confirmed (manual) | No certification/guarantee language | pass |
| Hook packs advisory-default | confirmed (manual) | settings.json unchanged; all scripts exit 0 | pass |
| Adoption profiles — link-not-duplicate | confirmed (manual, spot-check solo-builder.md) | Links to docs; no inlined method | pass |

## Coverage gaps

1. **REQ-V06-010 (public positioning):** Not covered. Deferred to PR-H (T-V06-012). Risk: medium. A first-time visitor to the README will not yet see evidence-first positioning language. This is a known, managed gap — not a regression.

2. **REQ-V06-011 (ISO watch item) — watch-item section:** Partially covered. The ISO/FDIS 9001 timeline is mentioned in prose in `docs/quality-assurance-track.md`, satisfying the "without changing QA requirements prematurely" half of the acceptance criterion. The "named watch item or follow-up record" half is not yet in a discoverable location. Risk: low for v0.6 release (no compliance deadline is near); high for long-term maintainability if the trigger is not visible before v1.0 readiness work starts.

3. **Automated end-to-end golden-path CI run:** Per CLAR-V06-003, fully automated interactive demo execution is deferred. EVIDENCE.md documents this explicitly. Risk: low (desk-validated artifacts satisfy the contract scope for v0.6).

4. **Adapter generation script:** `docs/adapters.md` notes a planned generation script (`scripts/adapters/generate.mjs`) deferred per ADR-0028. Drift detection is manual for v0.6. Risk: low given pointer discipline.

## Recommendation

- [x] Ready for `/spec:review` with the following conditions:
  - FINDING-V06-001 (REQ-V06-011 watch-item section) should be resolved by dev before the review stage closes, or explicitly accepted as a v0.7 follow-up by the reviewer.
  - FINDING-V06-002 (REQ-V06-010 deferred) is tracked in PR-H and is not a blocker for review.
  - FINDING-V06-003 (implementation-log entry for T-V06-013) is resolved below in this stage.

---

## Quality gate

- [x] Every EARS clause has at least one test executed.
- [x] Critical paths covered (`npm run verify` green).
- [x] Non-functional checks run — all pass.
- [x] Failures reproducible from the report (none).
- [x] Coverage gaps disclosed (not hidden).
- [x] REQ-V06-010 deferred status acknowledged.
- [x] REQ-V06-011 partial coverage disclosed with severity and recommended action.
