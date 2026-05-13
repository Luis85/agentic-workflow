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
2026-05-13 (pm):           /spec:clarify complete. All 4 OQs resolved.
                           PRD-OODA-001 status: accepted.
                           Key scope changes from clarification:
                           - Tier 1 Act ships in v1 (REQ-OODA-028–032 added; ACT area).
                           - Brief expanded to 5 sections (⚠ Anomalies, REQ-OODA-016).
                           - v0 prototype gate waived; proceed directly to v1 design.
                           32 functional requirements across 9 areas (added ACT).
                           Recommend /spec:design next.
```

## Open clarifications

All resolved 2026-05-13.

- [x] OQ-OODA-001 — **RESOLVED**: Dedicated ⚠ Anomalies section between "Blocked or At Risk" and "Recommended Actions"; omitted when empty. Applied in REQ-OODA-016.
- [x] OQ-OODA-002 — **RESOLVED**: Tier 1 Act ships in v1 (add/remove label, post comment, add reviewer, create draft issue) with user selection, auto-execute + 60s undo, settings.json allow/deny rules, and workflow-trigger detection (Tier 2 in v1 = blocked). Applied in NG1 + REQ-OODA-028–032.
- [x] OQ-OODA-003 — **RESOLVED**: Free text with Enter-to-skip confirmed. No change to REQ-OODA-020.
- [x] OQ-OODA-004 — **RESOLVED**: v0 prototype gate waived; research confidence accepted. Proceed directly to v1 design. RISK-OODA-010 accepted.
