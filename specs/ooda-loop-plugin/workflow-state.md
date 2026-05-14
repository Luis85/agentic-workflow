---
feature: ooda-loop-plugin
area: OODA
current_stage: specification
status: active
last_updated: 2026-05-13
last_agent: architect
research_pass: 2
artifacts:
  idea.md: complete
  research.md: complete
  requirements.md: complete
  design.md: complete
  spec.md: in-progress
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
| 4. Design | `design.md` | complete |
| 5. Specification | `spec.md` | in-progress |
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
2026-05-13 (architect):    design.md Part C complete. DESIGN-OODA-001 status: accepted.
                           ADR-0046 (plugin packaging) and ADR-0047 (Orient memory) were
                           already filed; both referenced in design frontmatter.
                           Architecture decisions captured:
                           - Plugin: standalone plugins/ooda/ group (ADR-0046)
                           - Orient memory: two-file hybrid state.md + events.jsonl (ADR-0047)
                           - Source manifest: OTel-style YAML (ooda-sources.yaml)
                           - Subagents: 4 dedicated agent files; Haiku/Sonnet split
                           - Act gate: 4-tier model; workflow_triggers in manifest
                           - Scratch dir: per-run ooda-runs/<ts>/, deleted after JSONL append
                           - Observe: parallel AgentDefinition sub-workers per source
                           All 32 REQ-OODA requirements addressed in requirements
                           coverage table. All 7 quality gate items checked.
                           2 new architecture-specific risks added (RISK-OODA-011,
                           RISK-OODA-012, RISK-OODA-013).
                           No open clarifications. Ready for /spec:specify (spec.md).
                           Planner note: spec.md needs full contracts for:
                           - ooda-sources.yaml validation rules (all fields)
                           - state.md frontmatter schema and section validation
                           - events.jsonl entry schema with field-level constraints
                           - GitHub MCP tool pre/post-conditions per Tier
                           - settings.json allow/deny rule format and merge semantics
                           - State machines: run lifecycle, summariser trigger, Act undo
                           - Edge cases: concurrent invocations, malformed JSONL,
                             ooda-sources.yaml with no enabled sources, token_estimate
                             zero/missing, first run with no git remote
2026-05-13 (architect):    spec.md complete. SPEC-OODA-001, status: accepted.
                           All 32 REQ-OODA requirements (plus 7 NFRs) covered by
                           11 SPECDOC-OODA interface items (001–011).
                           Spec delivers:
                           - Full run lifecycle with exact startup sequence, exit
                             conditions, and error codes (E-OODA-001 through 005)
                           - First-run wizard: git remote URL parsing rules (HTTPS+SSH),
                             placeholder fallback, confirmation prompt behaviour
                           - Observe: parallel AgentDefinition dispatch, per-source
                             verbatim block formats, 30s timeout, on_failure semantics,
                             majority-failure threshold and auto-abort at 100%
                           - Orient: forbidden inputs, belief decay rule (confidence -0.2
                             after 7 days, stale: true), Pinned Constraints preservation,
                             first-run state.md initialisation, frontmatter recovery
                           - Decide: decision.md output format with tier1_operation/
                             tier1_target/tier1_params fields; ranking priority order;
                             post-read validation by orchestrator
                           - Brief: exact section order, first-run notice, MCP-missing
                             notice, footer format, filename collision algorithm
                           - Tier 1 Act: workflow_triggers reclassification, serial
                             execution, undo window state machine, reversal tools per
                             operation, failed-undo recording
                           - Feedback + JSONL: atomic write via .tmp rename, append
                             failure non-blocking, scratch dir deletion
                           - Summariser: last-14-entries logic, orient_priority adjustment
                             from user_feedback patterns, Summariser log section
                           - settings.json: exact allow/deny rule list including
                             delete_issue_comment for comment undo
                           - Full data schemas: ooda-sources.yaml, state.md, events.jsonl,
                             all ephemeral files
                           - 4 state machines (run lifecycle, summariser, undo window,
                             Tier1 check)
                           - 21 edge cases (EC-OODA-001 through 021)
                           - 57 test scenarios (TEST-OODA-001 through 057)
                           - Observability: file-based; per-phase log levels; user trend
                             signals derivable from events.jsonl
                           - Performance budgets per phase; cost model
                           - Compatibility: schema_version strategy; forward-compatible
                             JSONL; no migration needed (greenfield)
                           No open clarifications. Recommend /spec:tasks next.
                           Optional: /spec:analyze before tasks to identify highest-risk
                           implementation tasks (first-run wizard integration, parallel
                           AgentDefinition dispatch, Act agent undo reversal, atomic
                           JSONL write, token_estimate computation).
```

## Open clarifications

All resolved 2026-05-13.

- [x] OQ-OODA-001 — **RESOLVED**: Dedicated ⚠ Anomalies section between "Blocked or At Risk" and "Recommended Actions"; omitted when empty. Applied in REQ-OODA-016.
- [x] OQ-OODA-002 — **RESOLVED**: Tier 1 Act ships in v1 (add/remove label, post comment, add reviewer, create draft issue) with user selection, auto-execute + 60s undo, settings.json allow/deny rules, and workflow-trigger detection (Tier 2 in v1 = blocked). Applied in NG1 + REQ-OODA-028–032.
- [x] OQ-OODA-003 — **RESOLVED**: Free text with Enter-to-skip confirmed. No change to REQ-OODA-020.
- [x] OQ-OODA-004 — **RESOLVED**: v0 prototype gate waived; research confidence accepted. Proceed directly to v1 design. RISK-OODA-010 accepted.
