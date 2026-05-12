# PR-E — Agentic security review path

> Implementer brief for the v0.6 agentic-security slice. Branch: `feat/v06-agentic-security`. Tracking issue: [#91](https://github.com/Luis85/agentic-workflow/issues/91). Milestone: v0.6.

## Tasks

| ID | Title | Owner role | Estimate |
|---|---|---|---|
| T-V06-010 | Add agentic security review path | reviewer | L |

## Goal

Add an OWASP-aligned review path for risks unique to autonomous tool-using agents. Frame as internal risk-reduction guidance — no certification or completeness claims.

## Spec references

- [requirements.md](./requirements.md) — REQ-V06-007, REQ-V06-008
- [design.md](./design.md) — *Agentic security review model*
- [spec.md](./spec.md) — SPEC-V06-005
- [tasks.md](./tasks.md) — T-V06-010

## Requirements satisfied

- REQ-V06-007 — Add agentic security review path (must)
- REQ-V06-008 — Avoid overstated security claims (unwanted-behavior, must)
- NFR-V06-003 — Hooks/security automation start opt-in and reversible
- NFR-V06-005 — Public claims backed by evidence
- SPEC-V06-005 — Agentic security review

## Test scenarios

| ID | Scenario | Expected |
|---|---|---|
| TEST-V06-007 | Reviewer runs the agentic security review path | Findings cover OWASP-aligned agent risks + human authorization boundaries |
| TEST-V06-008 | Public docs describe security controls | Claims limited to internal risk reduction; no certification language |

## CLAR resolution

**CLAR-V06-002** — resolved 2026-05-02 per [ADR-0026](../../docs/adr/0026-freeze-v1-workflow-track-taxonomy.md): agentic security = QA/reviewer extension, not a new track. T-V06-010 proceeds as QA-extension path.

## Review categories (per design.md)

- Goal and instruction hijacking
- Tool misuse, unsafe permissions, destructive operations
- Excessive agency and missing human authorization
- Memory, context, or artifact poisoning
- Secrets, credentials, private data exposure
- Inter-agent handoff failures, unreviewed autonomous outputs
- Observability and audit trail for agent actions

## Implementation outline

1. Land `docs/agentic-security-review.md` with all 7 risk categories, OWASP-aligned checklists, and opt-in invocation guidance.
2. Land `templates/agentic-security-findings.md` — finding-record template with fields: risk category, evidence, severity, mitigation, residual risk, follow-up.
3. Land `.claude/skills/agentic-security-review/SKILL.md` — opt-in skill invocable from Stage 9 (review) and the QA track.
4. Add cross-link section to `docs/quality-assurance-track.md` referencing the new path.
5. Add pointer entries to `AGENTS.md` and `CLAUDE.md` (one line each).
6. Append Stage 7 entry to `specs/version-0-6-plan/implementation-log.md`.

## Files of interest

- New `docs/agentic-security-review.md`
- New `templates/agentic-security-findings.md`
- New `.claude/skills/agentic-security-review/SKILL.md` (if track or skill chosen)
- Possibly extend `docs/quality-framework.md` / `docs/quality-assurance-track.md`
- `AGENTS.md`, `CLAUDE.md` — pointer entries
- `tools/automation-registry.yml` — register new skill or check

## Definition of Done

- [x] CLAR-V06-002 resolved — QA/reviewer extension (ADR-0026)
- [ ] T-V06-010 review path doc landed with all 7 risk categories
- [ ] Finding-record template landed
- [ ] Public-facing language states limits + avoids certification claims
- [ ] Path wired as opt-in (no default-path change)
- [ ] Append entry to `specs/version-0-6-plan/implementation-log.md` per Stage 7
- [ ] `npm run verify` green
- [ ] PR title matches `feat(v06): ...`

## Workflow refs

- [`AGENTS.md`](../../AGENTS.md)
- [`docs/specorator.md`](../../docs/specorator.md) — full lifecycle (Stage 7 = Implementation, current stage)
- [`docs/quality-framework.md`](../../docs/quality-framework.md)
- [`docs/quality-assurance-track.md`](../../docs/quality-assurance-track.md)
- [`docs/security-ci.md`](../../docs/security-ci.md)
- [`memory/constitution.md`](../../memory/constitution.md) — Article IX Reversibility

## Coordination

- **`AGENTS.md` + `CLAUDE.md` collision** — also touched by PR-A (#175 *Read these first*) and PR-C (#177 *Tool-specific notes*). Per [`feedback_parallel_pr_conflicts.md`](../../.claude/memory/feedback_parallel_pr_conflicts.md): merge not rebase. Land PR-A first if practical.
- **`tools/automation-registry.yml` collision** — also touched by PR-B (#176), PR-C (#177), PR-D (#178).
- **`docs/quality-framework.md` + `docs/quality-assurance-track.md` collision** — also touched by PR-G (#181 ISO 9001 watch). Coordinate watch-item placement vs new section additions.
- T-V06-012 (positioning) cites this path after merge — coordinate language.
