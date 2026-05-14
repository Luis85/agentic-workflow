---
number: 179
kind: pull-request
type: pull-request
type_locked: false
title: "feat(v06): agentic security review path"
aliases:
  - "feat(v06): agentic security review path"
  - "feat: agentic security review path"
  - "feat(v06): PR-E agentic security review path (T-V06-010)"
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/179
author: Luis85
labels:
  - roadmap:agentic-security
milestone: null
assignees: []
created_at: 2026-05-02T09:39:06Z
updated_at: 2026-05-13T22:37:48Z
closed_at: 2026-05-13T22:37:21Z
comments_count: 0
events_count: 4
locked: false
feature_slug: null
stage: null
roadmap_status: planned
draft: false
merged: true
merged_at: 2026-05-13T22:37:21Z
merge_commit_sha: c9830d7a90690018850cbdbf20acdf680f08707e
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

## Status — READY FOR PICKUP

- **Slice:** PR-E agentic security review path (v0.6)
- **Tracking issue:** [[91-v0-6-productization-cross-tool-adapters-live-proof-hooks]] · **Milestone:** v0.6
- **Tasks:** T-V06-010 (reviewer)
- **Plan file:** [`specs/version-0-6-plan/pr-plan-e-agentic-security.md`](https://github.com/Luis85/agentic-workflow/blob/feat/v06-agentic-security/specs/version-0-6-plan/pr-plan-e-agentic-security.md)
- **Scope-cut verdict (workflow-state.md):** Ships in v0.6 — **QA / reviewer extension only**. **No new optional track or state-bearing workflow.**
- **CLARs:** CLAR-V06-002 **resolved** 2026-05-02 per [ADR-0026](https://github.com/Luis85/agentic-workflow/blob/develop/docs/adr/0026-freeze-v1-workflow-track-taxonomy.md) — agentic security = QA/reviewer extension, not a new track. (Plan file may still show the old BLOCKING note; supersede with this body.)

## Scope

Add OWASP-aligned review path for risks unique to autonomous tool-using agents. Lands as an **opt-in checklist / skill** usable from Quality Assurance, Review, or Release readiness. Internal risk-reduction guidance only — no certification or completeness claims.

## Tasks

| Task | Owner | Description |
|---|---|---|
| T-V06-010 | reviewer | Add agentic security review doc + finding-record template + opt-in skill / checklist, covering all 7 risk categories |

## Risk categories (per design.md)

- Goal and instruction hijacking
- Tool misuse, unsafe permissions, destructive operations
- Excessive agency, missing human authorization
- Memory / context / artifact poisoning
- Secrets, credentials, private data exposure
- Inter-agent handoff failures, unreviewed autonomous outputs
- Observability and audit trail for agent actions

## Implementation outline (pickup order)

1. **Review doc** — `docs/agentic-security-review.md`. Covers all 7 risk categories; states limits (internal risk reduction, no certification); links from Review and Quality Assurance docs.
2. **Finding-record template** — `templates/agentic-security-findings.md`. Fields: risk category, evidence, severity, mitigation, residual risk, follow-up.
3. **Opt-in skill** — `.claude/skills/agentic-security-review/SKILL.md`. Invocable from Stage 9 (review) and the QA track. **Not a new track** — no slash command namespace, no state file.
4. **Pointer entries** — `AGENTS.md`, `CLAUDE.md` (under reviewer / QA), one line each.
5. **QA framework cross-link** — extend `docs/quality-framework.md` or `docs/quality-assurance-track.md` with a section referencing the new path (no requirement changes).
6. **Stage 7 logging** — append to `specs/version-0-6-plan/implementation-log.md`.

## Files of interest

- New `docs/agentic-security-review.md`
- New `templates/agentic-security-findings.md`
- New `.claude/skills/agentic-security-review/SKILL.md`
- `docs/quality-framework.md` / `docs/quality-assurance-track.md` — pointer section
- `AGENTS.md`, `CLAUDE.md` — pointer entries
- `tools/automation-registry.yml` — if any new check registered

## Spec references

- [requirements.md](https://github.com/Luis85/agentic-workflow/blob/develop/specs/version-0-6-plan/requirements.md) — REQ-V06-007, REQ-V06-008
- [design.md](https://github.com/Luis85/agentic-workflow/blob/develop/specs/version-0-6-plan/design.md) — *Agentic security review model*
- [spec.md](https://github.com/Luis85/agentic-workflow/blob/develop/specs/version-0-6-plan/spec.md) — SPEC-V06-005
- [tasks.md](https://github.com/Luis85/agentic-workflow/blob/develop/specs/version-0-6-plan/tasks.md) — T-V06-010
- [ADR-0026](https://github.com/Luis85/agentic-workflow/blob/develop/docs/adr/0026-freeze-v1-workflow-track-taxonomy.md) — taxonomy freeze (resolves CLAR-V06-002)

## Test scenarios

| ID | Scenario | Expected |
|---|---|---|
| TEST-V06-007 | Reviewer runs agentic security review path | Findings cover OWASP-aligned risks + human authorization boundaries |
| TEST-V06-008 | Public docs describe security controls | Claims limited to internal risk reduction; no certification language |

## Definition of Done

- [ ] T-V06-010 review path doc landed with all 7 risk categories
- [ ] Finding-record template landed
- [ ] Opt-in skill landed (not a new track / namespace)
- [ ] Pointer entries in `AGENTS.md` + `CLAUDE.md`
- [ ] QA framework cross-link added
- [ ] Public-facing language states limits; no certification
- [ ] Default path unchanged (opt-in)
- [ ] Stage 7 entry in `implementation-log.md`
- [ ] `npm run verify` green
- [ ] PR title `feat(v06): ...`

## Coordination

- `AGENTS.md` / `CLAUDE.md` collision with PR-A ([[175-feat-v06-pr-a-steering-profile-t-v06-001-t-v06-002]], merged) and PR-C ([[177-feat-v06-pr-c-cross-tool-adapters-t-v06-005-t-v06-006-t-v06]]).
- `tools/automation-registry.yml` collision with PR-B ([[176-feat-v06-pr-b-golden-path-proof-t-v06-003-t-v06-004]]), PR-C ([[177-feat-v06-pr-c-cross-tool-adapters-t-v06-005-t-v06-006-t-v06]]).
- `docs/quality-framework.md` / `docs/quality-assurance-track.md` collision with PR-G ([[181-chore-v06-pr-g-iso-9001-2026-watch-item-t-v06-013]]).
- Memory rule: **merge not rebase** for parallel PRs.
- T-V06-012 (positioning) cites this after merge — coordinate language with PR-H.

## Workflow refs

- [AGENTS.md](https://github.com/Luis85/agentic-workflow/blob/develop/AGENTS.md)
- [docs/specorator.md](https://github.com/Luis85/agentic-workflow/blob/develop/docs/specorator.md)
- [docs/quality-framework.md](https://github.com/Luis85/agentic-workflow/blob/develop/docs/quality-framework.md)
- [docs/quality-assurance-track.md](https://github.com/Luis85/agentic-workflow/blob/develop/docs/quality-assurance-track.md)
- [docs/security-ci.md](https://github.com/Luis85/agentic-workflow/blob/develop/docs/security-ci.md)
- [memory/constitution.md](https://github.com/Luis85/agentic-workflow/blob/develop/memory/constitution.md) — Article IX Reversibility
