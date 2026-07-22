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

### 2026-05-09 - Release published - v0.6.2

- **Tag:** `v0.6.2` at `b006bbbf703cf14b1b51bdb4ca49850ddaf882f6` (PR #400 merge commit on `main`).
- **GitHub Release:** https://github.com/Luis85/agentic-workflow/releases/tag/v0.6.2 (asset `luis85-agentic-workflow-0.6.2.tgz`, sha256 `f57ede4f2403a21ae66db59e7f0b2b6f0361ba897010af3f28bc550038ac9d46`, 936947 bytes).
- **GitHub Package:** `@luis85/agentic-workflow@0.6.2` published to `https://npm.pkg.github.com` by the workflow's `Publish to GitHub Packages` step.
- **Provenance:** `actions/attest-build-provenance` ran against the packed tarball before Release creation; `gh attestation verify` against the downloaded `.tgz` returned exit 0.
- **Promotion path:** PR #399 (`develop` → `main`) closed in favor of PR #400 (`release/v0.6.2` → `main`) per ADR-0020 release-branch strategy. PR #399's Conventional Commits PR-title check failed on type `release:`; PR #400 used `chore(release):` and stayed green throughout.
- **Workflow runs:** dry-run https://github.com/Luis85/agentic-workflow/actions/runs/25583679389 (green Layer 1 + Layer 2); stable publish https://github.com/Luis85/agentic-workflow/actions/runs/25583701449 (green confirm gate, attestation, Release create, package publish).
- **Waiver:** `RELEASE_QUALITY_WAIVER` applied for the local Layer 1 pre-flight only — three `RELEASE_READINESS_QUALITY` findings (4 open blockers, 2 open clarifications, maturity level 1 < minimum 3) are inherited template-development state, unchanged from v0.6.1, and reflect ongoing v0.6 plan in-progress work rather than v0.6.2 regressions. The workflow runner's gate accepted the same signals via the repo `RELEASE_*` variables (no operator waiver needed in CI).
- **Operator:** mendezluis0815@gmail.com via `gh workflow run release.yml`.
- **Annotations:** `RELEASE_READINESS_IMMUTABLE_PROBE_DENIED` (informational) — workflow `GITHUB_TOKEN` lacked scope to query `repos/{owner}/{repo}/immutable-releases`. Verified manually before dispatch via local `gh api`: `{"enabled":false,"enforced_by_owner":false}` — Immutable Releases setting disabled, tag-burn risk avoided.
- **Rollback:** none required.
- **Follow-up:** v0.6 plan stays Stage 7 (Implementation) — v0.6.2 is a patch ship from the in-progress v0.6 plan, not a Stage 10 close. v0.6 plan retrospective triggers when the plan completes, not per patch release.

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

### 2026-05-12 - T-V06-010 - Add agentic security review path

- **Files changed:** `docs/agentic-security-review.md` (new); `templates/agentic-security-findings.md` (new); `.claude/skills/agentic-security-review/SKILL.md` (new); `docs/quality-assurance-track.md`; `AGENTS.md`; `CLAUDE.md`; `specs/version-0-6-plan/pr-plan-e-agentic-security.md`
- **Commit:** PR #179 - feat/v06-agentic-security
- **Spec reference:** SPEC-V06-005 (REQ-V06-007, REQ-V06-008, NFR-V06-003, NFR-V06-005)
- **Owner:** reviewer
- **Outcome:** done
- **Deviation from spec:** none
- **Notes:** CLAR-V06-002 resolved as QA/reviewer extension (ADR-0026). Delivered as opt-in skill invocable from Stage 9 and QA track; no new track or state-bearing workflow. Risk categories match design.md: goal hijacking, tool misuse, excessive agency, memory poisoning, secrets exposure, handoff failures, observability. Public-facing language states limits — internal risk reduction only, no certification claims.

### 2026-05-14 - T-V06-011 - Add adoption profiles

- **Files changed:** `docs/adoption-profiles/README.md` (new); `docs/adoption-profiles/solo-builder.md` (new); `docs/adoption-profiles/product-team.md` (new); `docs/adoption-profiles/agency-delivery.md` (new); `docs/adoption-profiles/enterprise-governance.md` (new); `docs/adoption-profiles/brownfield-migration.md` (new); `README.md`; `docs/specorator-product/product.md`; `specs/version-0-6-plan/pr-plan-f-adoption-profiles.md`
- **Commit:** PR #180.
- **Spec reference:** SPEC-V06-006 (REQ-V06-009, NFR-V06-001)
- **Owner:** pm
- **Outcome:** done
- **Deviation from spec:** none
- **Notes:** Five persona profiles (solo builder, product team, agency delivery, enterprise governance, brownfield migration). Each links to existing tracks without duplicating method content. Folder README carries `entry_point: true` frontmatter. Root README and `docs/specorator-product/product.md` cross-link the index. Codex P2 finding (plan file referenced `sites/index.html` instead of `sites/src/pages/index.astro`) resolved in the same commit.

### 2026-05-14 - T-V06-013 - Add ISO 9001:2026 follow-up

- **Files changed:** `specs/version-0-6-plan/pr-plan-g-iso-9001-watch.md` (new); `docs/quality-assurance-track.md` (FDIS reference in line 11, added as part of agentic-security PR)
- **Commit:** dbf41c2 (PR #181 — merged to develop)
- **Spec reference:** SPEC-V06-008 (REQ-V06-011)
- **Owner:** qa
- **Outcome:** partial — plan file and FDIS prose reference landed; dedicated Watch-items section with named review trigger not yet added to `docs/quality-assurance-track.md`
- **Deviation from spec:** PR #181 delivered the PR plan file and verified the ISO/FDIS reference exists in `docs/quality-assurance-track.md` line 11. A dedicated "Watch items" section with an explicit review trigger was not added. REQ-V06-011 acceptance criterion is partially met. FINDING-V06-001 in the test report captures this gap for dev resolution.
- **Notes:** The ISO/FDIS 9001 publication timeline reference is present in `docs/quality-assurance-track.md`. The named follow-up record and review trigger are absent. Dev should add a "Watch items" subsection before the review stage closes or the reviewer should accept this as a v0.7 follow-up.

## Deviations summary

| Date | Task | Deviation | Reason | ADR |
|---|---|---|---|---|
| 2026-05-02 | T-V06-001 | None | Existing template ownership preserved. | - |
| 2026-05-02 | T-V06-002 | None | Implementation follows SPEC-V06-001. | - |
| 2026-05-02 | T-V06-008/T-V06-009 | Slipped to v0.7 | Optional hook automation expands pre-v1.0 surface area and is not required for v1.0 readiness. | - |
| 2026-05-14 | T-V06-013 | Watch-item section not added to quality-assurance-track.md | Plan file and FDIS reference landed; dedicated Watch-items section with review trigger deferred. FINDING-V06-001 in test-report.md. | - |

## Quality gate

- [ ] All tasks accounted for (done, partial, blocked, or dropped).
- [ ] Implementation matches the spec; any deviation is logged with rationale and ADR if material.
- [ ] No unrelated changes in any task entry.
- [ ] Lint, type checks, unit tests, and docs checks green for the changed surface.
- [ ] Commits reference task IDs.

### 2026-05-12 - T-V06-008 - Design opt-in hook packs

- **Files changed:** `docs/hooks.md` (new)
- **Spec reference:** SPEC-V06-004 (REQ-V06-005, REQ-V06-006, REQ-V06-012, NFR-V06-003)
- **Owner:** architect
- **Outcome:** done
- **Deviation from spec:** none
- **Notes:** Created `docs/hooks.md` defining contracts for all 5 hook packs (worktree guard, branch guard, Markdown guard, secret/risky guard, handoff context). Each pack documents scope, enable snippet, disable path, and false-positive remediation. Added promotion-to-blocking section requiring ADR. Referenced existing inline branch guard in settings.json to avoid duplication.

### 2026-05-12 - T-V06-009 - Implement advisory hook examples

- **Files changed:** `.claude/hooks/worktree-guard.py` (new); `.claude/hooks/branch-guard.py` (new); `.claude/hooks/markdown-guard.py` (new); `.claude/hooks/secret-guard.py` (new); `.claude/hooks/handoff-context.sh` (new); `.claude/settings.example.json` (new); `tools/automation-registry.yml` (5 hook entries added)
- **Spec reference:** SPEC-V06-004 (REQ-V06-005, REQ-V06-006, REQ-V06-012, NFR-V06-003)
- **Owner:** dev
- **Outcome:** done
- **Deviation from spec:** Implemented 5 packs (above the minimum of 3) — all 5 designed in T-V06-008 have advisory examples. `.claude/settings.json` is unchanged; wiring is opt-in via `settings.example.json`.
- **Notes:** All scripts are advisory (exit 0). Branch guard script duplicates the inline version for extractability and testing. Handoff context uses shell; the rest use Python (consistent with existing inline hook). `settings.example.json` shows how to wire all packs via global `~/.claude/settings.json` or project-local `settings.local.json`.
