---
number: 179
kind: pull-request
type: pull-request
type_locked: false
title: "feat: agentic security review path"
aliases:
  - "feat: agentic security review path"
  - "feat(v06): PR-E agentic security review path (T-V06-010)"
state: open
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/179
author: Luis85
labels:
  - roadmap:agentic-security
milestone: null
assignees: []
created_at: 2026-05-02T09:39:06Z
updated_at: 2026-05-09T12:00:44Z
closed_at: null
comments_count: 0
events_count: 4
locked: false
feature_slug: null
stage: null
roadmap_status: planned
draft: true
merged: false
merged_at: null
merge_commit_sha: null
base_ref: develop
head_ref: feat/v06-agentic-security
review_count: 0
review_comments_count: 0
commit_count: 6
changed_files: 1
additions: 95
deletions: 0
tags:
  - roadmap:agentic-security
  - kind/pull-request
  - type/pull-request
  - status/planned
---

Source: https://github.com/Luis85/agentic-workflow/pull/179

## Current branch context

- Base retargeted to `develop` on 2026-05-04 after Shape B became the repository default.
- Merged `origin/develop` into head branch `feat/v06-agentic-security` and pushed `cdff2c4` during this refresh.
- PR remains draft until its scope-specific CLAR and Definition of Done items are complete.

## Refs

- Tracking issue: [[91-v0-6-productization-cross-tool-adapters-live-proof-hooks]]
- Milestone: v0.6
- Tasks: **T-V06-010**
- Plan: [`specs/version-0-6-plan/pr-plan-e-agentic-security.md`](https://github.com/Luis85/agentic-workflow/blob/feat/v06-agentic-security/specs/version-0-6-plan/pr-plan-e-agentic-security.md)

## Scope

Add OWASP-aligned review path for risks unique to autonomous tool-using agents. Internal risk-reduction guidance only — no certification or completeness claims.

| Task | Owner role | Description |
|---|---|---|
| T-V06-010 | reviewer | Add agentic security review doc/skill/checklist with all 7 risk categories |

## ⚠ CLAR resolution required (BLOCKING)

**CLAR-V06-002** — Confirm whether the agentic security review is a new optional track, a QA checklist extension, or both. **Resolve in [[91-v0-6-productization-cross-tool-adapters-live-proof-hooks]] before T-V06-010 begins.** Drives doc location + skill structure.

## Spec references

- [requirements.md](https://github.com/Luis85/agentic-workflow/blob/develop/specs/version-0-6-plan/requirements.md) — REQ-V06-007, REQ-V06-008
- [design.md](https://github.com/Luis85/agentic-workflow/blob/develop/specs/version-0-6-plan/design.md) — *Agentic security review model*
- [spec.md](https://github.com/Luis85/agentic-workflow/blob/develop/specs/version-0-6-plan/spec.md) — SPEC-V06-005
- [tasks.md](https://github.com/Luis85/agentic-workflow/blob/develop/specs/version-0-6-plan/tasks.md) — T-V06-010

## Requirements satisfied

- **REQ-V06-007** — Add agentic security review path (must)
- **REQ-V06-008** — Avoid overstated security claims (must)
- **NFR-V06-003** — Hooks/security automation start opt-in and reversible
- **NFR-V06-005** — Public claims backed by evidence
- **SPEC-V06-005** — Agentic security review

## Test scenarios

| ID | Scenario | Expected |
|---|---|---|
| TEST-V06-007 | Reviewer runs agentic security review path | Findings cover OWASP-aligned risks + human authorization boundaries |
| TEST-V06-008 | Public docs describe security controls | Claims limited to internal risk reduction; no certification language |

## Risk categories (per design.md)

- Goal and instruction hijacking
- Tool misuse, unsafe permissions, destructive operations
- Excessive agency, missing human authorization
- Memory, context, artifact poisoning
- Secrets, credentials, private data exposure
- Inter-agent handoff failures, unreviewed autonomous outputs
- Observability and audit trail for agent actions

## Files of interest

- New `docs/agentic-security-review.md`
- New `templates/agentic-security-findings.md`
- New `.claude/skills/agentic-security-review/SKILL.md` (if track/skill chosen)
- Possibly extend `docs/quality-framework.md` / `docs/quality-assurance-track.md`
- `AGENTS.md`, `CLAUDE.md` — pointer entries
- `tools/automation-registry.yml`

## Definition of Done

- [ ] CLAR-V06-002 resolved on [[91-v0-6-productization-cross-tool-adapters-live-proof-hooks]]
- [ ] T-V06-010 review path doc landed with all 7 risk categories
- [ ] Finding-record template landed
- [ ] Public-facing language states limits + avoids certification
- [ ] Path wired opt-in (no default-path change)
- [ ] `npm run verify` green
- [ ] PR title matches `feat(v06): ...`

## Coordination

- No file overlap with other Wave 1 PRs.
- T-V06-012 (positioning) cites this after merge — coordinate language.

## Workflow refs

- [AGENTS.md](https://github.com/Luis85/agentic-workflow/blob/develop/AGENTS.md)
- [docs/specorator.md](https://github.com/Luis85/agentic-workflow/blob/develop/docs/specorator.md)
- [docs/quality-framework.md](https://github.com/Luis85/agentic-workflow/blob/develop/docs/quality-framework.md)
- [docs/quality-assurance-track.md](https://github.com/Luis85/agentic-workflow/blob/develop/docs/quality-assurance-track.md)
- [docs/security-ci.md](https://github.com/Luis85/agentic-workflow/blob/develop/docs/security-ci.md)
- [memory/constitution.md](https://github.com/Luis85/agentic-workflow/blob/develop/memory/constitution.md) — Article IX Reversibility
