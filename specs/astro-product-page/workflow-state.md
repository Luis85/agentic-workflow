---
feature: astro-product-page
area: SITE
current_stage: design
status: active
last_updated: 2026-05-07
last_agent: arc42-baseline
artifacts:
  idea.md: complete
  research.md: complete
  requirements.md: complete
  design.md: pending
  spec.md: pending
  tasks.md: pending
  implementation-log.md: pending
  test-plan.md: pending
  test-report.md: pending
  review.md: pending
  traceability.md: pending
  release-notes.md: pending
  retrospective.md: pending
---

# Workflow state — astro-product-page

## Stage progress

| Stage | Artifact | Status |
|---|---|---|
| 1. Idea | `idea.md` | complete |
| 2. Research | `research.md` | pending |
| 3. Requirements | `requirements.md` | complete |
| 4. Design | `design.md` | pending |
| 5. Specification | `spec.md` | pending |
| 6. Tasks | `tasks.md` | pending |
| 7. Implementation | `implementation-log.md` + code | pending |
| 8. Testing | `test-plan.md`, `test-report.md` | pending |
| 9. Review | `review.md`, `traceability.md` | pending |
| 10. Release | `release-notes.md` | pending |
| 11. Learning | `retrospective.md` | pending |

> **Statuses:** `pending` | `in-progress` | `complete` | `skipped` | `blocked`. Section semantics + status enums: see [`_shared/state-file-sections.md`](./_shared/state-file-sections.md).

## Skips

_(none)_

## Blocks

_(none)_

## Hand-off notes

```
2026-05-07 (orchestrator): Spec scaffolded for issue #335. Topic branch
                           feat/astro-product-page cut from origin/develop.
                           Worktree at .worktrees/astro-product-page.
                           Standard depth, autonomous run. GitHub issue #335
                           is the canonical PRD source — analyst reads it for idea.md.

2026-05-07 (analyst): idea.md complete. Problem, target users, desired outcome,
                      constraints, and 7 open questions captured. All quality-gate
                      boxes checked; status set to accepted. Open questions become
                      the research agenda for stage 2. Key items for researcher:
                      Astro content-collection strategy for out-of-src markdown,
                      GitHub API / snapshot CI strategy, Tailwind v3 vs v4 + Astro
                      compatibility, feature-tracker unified data schema, #333
                      dependency fallback, base-path URL verification, and brand
                      token format. Handing off to research stage.

2026-05-07 (analyst): research.md complete. 4 alternatives evaluated (glob loader,
                      hybrid snapshot+local, live API only, file copy). Recommended
                      Alt-A + Alt-B (glob loader for static markdown, hybrid
                      snapshot/local-fallback for issue tracker). 8 risks logged.
                      17 sources cited. Tailwind v4 + Astro 6 confirmed; brand token
                      bridge via @theme inline requires no transform. check:product-
                      page and check:sites-tokens-mirror scripts must be updated in-
                      scope — flagged as OQ-1 for PM. Q4 (unified schema) deferred
                      to PM/architect. Handing off to requirements stage (PM).

2026-05-07 (pm): requirements.md complete. 23 functional requirements (REQ-SITE-001
                 through REQ-SITE-023) in EARS notation; 21 must-priority, 2
                 should-priority. 10 NFRs in structured table (LCP ≤ 2.5 s, page
                 weight ≤ 200 KB, WCAG 2.1 AA, build ≤ 60 s local / ≤ 3 min CI,
                 fork-PR safety, TypeScript strict, browser support). 5 open
                 clarifications (CLAR-SITE-001 through CLAR-SITE-005) with
                 recommended answers — all 5 OQ items from research resolved or
                 escalated. RISK-SITE-003 (check:product-page) addressed in scope
                 as REQ-SITE-014 and REQ-SITE-015 (must). Handing off to design
                 stage (ux-designer, ui-designer, architect).

                 DESIGN STAGE NOTE: The research recommendation is to run an
                 arc42-baseline (stock-taking) pass before /spec:design to document
                 the existing sites/ layout, pages.yml workflow shape, and check
                 script contracts. This is strongly recommended given the brownfield
                 nature of the migration (existing CI scripts, deploy workflow, and
                 brand token mechanism must all be updated in-scope). The ux-designer
                 should address the four-section IA; the architect should pick up
                 CLAR-SITE-002 (Zod schema ownership) and CLAR-SITE-003 (old files
                 deletion) as early design decisions. CLAR-SITE-001 through
                 CLAR-SITE-005 are the first items for maintainer review before
                 /spec:design proceeds.

2026-05-07 (pm): CLAR-SITE-001..005 resolved by accepting recommended answers
                 (autonomous run). Requirements now unblocked for design.

2026-05-07 (arc42-baseline): questionnaire answered (specs/astro-product-page/
                 arc42-questionnaire.md, status: answered). All sections
                 pre-filled from idea/research/requirements + steering;
                 autonomous-run accepted recommended answers. ADRs filed:
                 ADR-0037 (Astro 6 + glob-loader + snapshot hybrid),
                 ADR-0038 (Tailwind v4 + @theme inline token bridge),
                 ADR-0039 (hybrid feature-tracker data source).
                 12-Factor tally: Ready=6 / Partial=2 / Gap=0 / N/A=4.
                 6 §9.2 open decisions logged for architect (5) and qa (1)
                 hand-off — no new CLARs (no maintainer-blocking
                 clarifications surfaced). ADR-0018's byte-mirror clause is
                 partially superseded by ADR-0038's import-reference
                 mechanism; left at status accepted per §11.2 row 3 rationale.
                 Next: /spec:design — architect inherits §5–§8 from this
                 questionnaire; Part C of design.md captures only feature-
                 specific deltas.
```

## Open clarifications

| ID | Question | Recommended answer | Status |
|---|---|---|---|
| CLAR-SITE-001 | Are check script rewrites in scope? | Yes — in scope (RISK-SITE-003 is high/certain) | resolved 2026-05-07 — recommended answer accepted (autonomous run, orchestrator) |
| CLAR-SITE-002 | Zod schema owned by PM or architect? | PM defines output fields; architect owns Zod shape | resolved 2026-05-07 — recommended answer accepted (autonomous run, orchestrator) |
| CLAR-SITE-003 | Delete old flat files in same PR or preserve? | Delete in same PR | resolved 2026-05-07 — recommended answer accepted (autonomous run, orchestrator) |
| CLAR-SITE-004 | Snapshot age warning threshold? | 7 days | resolved 2026-05-07 — recommended answer accepted (autonomous run, orchestrator) |
| CLAR-SITE-005 | `sites:dev` at repo root or from `sites/` directly? | Expose at repo root as `sites:dev` | resolved 2026-05-07 — recommended answer accepted (autonomous run, orchestrator) |
