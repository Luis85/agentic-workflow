---
feature: ooda-loop-plugin
area: OODA
current_stage: design
status: active
last_updated: 2026-05-13
last_agent: pm
research_pass: 2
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

# Workflow state — ooda-loop-plugin

## Stage progress

| Stage | Artifact | Status |
|---|---|---|
| 1. Idea | `idea.md` | complete |
| 2. Research | `research.md` | complete |
| 3. Requirements | `requirements.md` | complete |
| 4. Design | `design.md` | pending |
| 5. Specification | `spec.md` | pending |
| 6. Tasks | `tasks.md` | pending |
| 7. Implementation | `implementation-log.md` + code | pending |
| 8. Testing | `test-plan.md`, `test-report.md` | pending |
| 9. Review | `review.md`, `traceability.md` | pending |
| 10. Release | `release-notes.md` | pending |
| 11. Learning | `retrospective.md` | pending |

## Skips

*(none yet)*

## Blocks

*(none)*

## Hand-off notes

```
2026-05-13 (orchestrator): Feature initialised from GitHub issue #502.
                           Concept: OODA Loop Plugin — Observe→Orient→Decide→Act
                           orchestrator dispatching specialised subagents per quadrant.
                           Primary use-case: daily project brief.
                           Analyst spawned to produce idea.md.
2026-05-13 (analyst):      idea.md complete. IDEA-OODA-001, status: accepted.
                           10 open questions captured as research agenda (Q1–Q10).
                           Key constraints: Orient memory (context-window), Act trust
                           model (Constitution Art. IX), plugin packaging (ADR-0026/0036).
                           Recommend /spec:research next — Q3 (Orient memory) and
                           Q4 (Act gate) are the highest-risk unknowns to resolve.
2026-05-13 (analyst):      research.md complete. RESEARCH-OODA-001. All 10 Qs answered.
                           5 parallel research agents dispatched across: OODA theory,
                           competitive landscape, Orient memory, Act gate trust models,
                           plugin architecture. Key decisions resolved:
                           - v1 = read-only loop (Observe+Orient+Decide, no Act)
                           - Orient memory = two-file hybrid (state.md + events.jsonl)
                           - Observe sources = OTel-style YAML manifest
                           - Plugin packaging = standalone group under plugins/ooda/
                           - Subagents = 4 dedicated filesystem agent files
                           - Act gate = 4-tier model with PreToolUse hooks (v2+)
                           Polish pass added: Decide phase design, brief output format,
                           Learn phase / feedback loop, Orient→Observe feedback,
                           first-run bootstrapping flow, versioned roadmap (v0–v4),
                           success metrics, RISK-OODA-010 (v0 gate), user needs
                           mapped to features, prompt injection risk deepened.
                           4 open items before requirements close: v0 prototype gate,
                           anomaly emphasis UX, v1 scope boundary (Tier 1 in v1?),
                           feedback prompt UX.
                           Recommend /spec:requirements next.
2026-05-13 (pm):           requirements.md complete. PRD-OODA-001, status: proposed.
                           27 functional requirements across 8 areas (LOOP, OBS, ORI,
                           DEC, BRIEF, LEARN, SETUP, DEG), all EARS-compliant.
                           7 NFRs with numeric targets. Success metrics + counter-metric.
                           Full release criteria checklist.
                           Status is 'proposed' (not yet 'accepted') — 4 open questions
                           remain (OQ-OODA-001 through OQ-OODA-004). Recommend
                           /spec:clarify before advancing to /spec:design.
```

## Open clarifications

- [ ] OQ-OODA-001 — Anomaly emphasis UX: exact visual treatment for a signal contradicting orientation (warning symbol, section break, inline callout)? *Owner: ux-designer*
- [ ] OQ-OODA-002 — v1 scope boundary: is read-only loop acceptable for v1, or must Tier 1 actions (label, comment) ship? Impacts whether Act gate hooks enter v1 scope. *Owner: product owner*
- [ ] OQ-OODA-003 — Feedback prompt UX: structured options (thumbs up/down, "missed a signal") vs. free text? Impacts analytics granularity. *Owner: ux-designer*
- [ ] OQ-OODA-004 — v0 prototype gate owner: who validates the prototype on ≥5 real workspaces before v1 architecture investment? *Owner: TBD*
