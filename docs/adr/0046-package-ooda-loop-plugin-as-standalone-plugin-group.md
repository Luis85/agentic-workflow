---
id: ADR-0046
title: Package the OODA Loop plugin as a standalone plugin group under plugins/ooda/
status: accepted
date: 2026-05-13
deciders:
  - architect
consulted:
  - pm
  - ux-designer
informed:
  - repo maintainers
supersedes: []
superseded-by: []
tags: [plugins, ooda, architecture, packaging]
---

# ADR-0046 — Package the OODA Loop plugin as a standalone plugin group under plugins/ooda/

## Status

Accepted

## Context

The OODA Loop plugin (PRD-OODA-001) introduces a continuous situation-awareness capability — a manually invoked daily brief powered by Observe, Orient, Decide, and Act (Tier 1) phases — for use between Specorator feature cycles. The plugin needs a packaging home within the repository that satisfies four constraints simultaneously:

1. **ADR-0026 constraint:** the v1.0 workflow track taxonomy is frozen. Adding a new first-party lifecycle track (Stages 1–11 equivalent) before v1.0 supersedes ADR-0026, which requires a separate ADR and human approval. The OODA loop is explicitly not a lifecycle track — it operates between feature cycles.

2. **ADR-0036 contract:** the plugin manifest standard establishes `plugins/<group>/` as the canonical location for capability groups. Each group ships `manifest.md` and `schema.json`. The OODA plugin must conform to this standard.

3. **Distinct capability surface:** the OODA loop has its own agent files (four dedicated agents), its own tool requirements (Haiku for Observe/Act, Sonnet for Orient/Decide), its own permissions model (`settings.json` with Tier 1 allow rules and Tier 3 deny rules), and its own release cadence. It does not map cleanly to any of the 12 existing plugin groups.

4. **No `.claude/` modification:** ADR-0036 requires that new plugin groups do not move, rename, or alter files under `.claude/agents/`, `.claude/skills/`, or `.claude/commands/`. The OODA plugin files live inside `plugins/ooda/` and are referenced by relative path from the manifest — they are not added to `.claude/`.

Three placement options were evaluated:

- **A** — Place OODA agent files inside `.claude/agents/` (same pattern as lifecycle agents). This would implicitly make OODA a lifecycle participant, blurring the distinction between the continuous loop and the feature lifecycle. It also violates ADR-0036's additive-only rule for the plugin surface.
- **B** — Merge OODA into an existing plugin group (e.g., `developer-tools`). The `developer-tools` group covers operational bots and utilities; the OODA loop is a distinct user-invoked workflow with its own memory, agents, and permission model. Merging would make the group's scope incoherent.
- **C** — Create a new `plugins/ooda/` group as a standalone addition to the `plugins/` surface. This is additive under ADR-0036, does not require superseding ADR-0026, and gives the plugin its own versioning, manifest, and schema.

## Decision

We package the OODA Loop plugin as a new standalone group at `plugins/ooda/`, conforming to the ADR-0036 manifest standard.

The directory layout is:

```
plugins/ooda/
├── .claude-plugin/
│   └── plugin.json              ← plugin manifest (id, version, entry_skill)
├── manifest.md                  ← ADR-0036 required: human-readable capability declaration
├── schema.json                  ← ADR-0036 required: machine-readable MCP tool registry input
├── skills/
│   └── ooda/
│       └── SKILL.md             ← entry point: /ooda:brief
├── agents/
│   ├── observe.md               ← Haiku; tools: Read, Bash, MCP
│   ├── orient.md                ← Sonnet; tools: Read only
│   ├── decide.md                ← Sonnet; tools: Read only
│   └── act.md                   ← Haiku; tools: Read, Edit, Bash, MCP
├── monitors/
│   └── monitors.json            ← v2+: background signal watchers (stub in v1)
├── hooks/
│   └── hooks.json               ← PreToolUse hook for Act gate (v2+; stub in v1)
└── settings.json                ← Tier 1 allow rules + Tier 3 deny rules
```

The OODA plugin is explicitly classified as a **companion plugin** — not a lifecycle track — in both `manifest.md` and in the `docs/adr/README.md` index. The plugin is invoked between feature cycles via `/ooda:brief`; it never replaces or wraps a lifecycle stage (Stages 1–11).

Workspace-level artifacts written by the plugin (`ooda-sources.yaml`, `memory/`, `briefs/`, `ooda-runs/`) live at the workspace root, outside `plugins/ooda/`, to preserve separation between plugin distribution files and per-workspace runtime state.

## Considered options

### Option A — Place OODA agents inside `.claude/agents/`

- Pros: consistent with existing lifecycle agent placement; no new top-level directory inside `plugins/`.
- Cons: violates ADR-0036 additive-only rule; conflates the OODA companion loop with the lifecycle; makes it impossible to version OODA independently; `.claude/agents/` is Claude Code–specific, limiting discoverability by external MCP clients.

### Option B — Merge into existing `plugins/developer-tools` group

- Pros: no new plugin group; reuses existing manifest/schema.
- Cons: `developer-tools` covers operational bots and scheduled utilities, not user-invoked interactive loops; mixing the OODA memory model, agent files, and settings fragment into `developer-tools` makes the group's contract incoherent; independent versioning of OODA is impossible.

### Option C — New `plugins/ooda/` standalone group (chosen)

- Pros: clean ADR-0036 compliance; independent versioning; clear capability boundary; does not require superseding ADR-0026; manifest surfaces the OODA tool set to external MCP clients without ambiguity.
- Cons: adds one more group to `plugins/` (13 groups total vs. 12). The ADR-0036 group list is declared extensible by third-party authors; a first-party addition does not contradict that.

## Consequences

### Positive

- OODA ships as a versioned, standalone, manifest-compliant plugin group, fully discoverable by the Specorator MCP Server (issue #316) via `plugins/ooda/schema.json`.
- ADR-0026 track taxonomy freeze is respected: no new lifecycle track is created.
- The four agent files, `settings.json`, and skill entry point are independently versioned and updatable without modifying any lifecycle artifact.
- Clear boundary: `plugins/ooda/` = distribution files; workspace root = runtime state (`memory/`, `briefs/`, `ooda-runs/`).

### Negative

- `plugins/` now has 13 groups, one more than the 12 established by ADR-0036. The `plugins/README.md` and `docs/sink.md` must be updated to reflect the addition.
- `manifest.md` and `schema.json` are manually kept in sync with agent file changes, per the ADR-0036 Phase 1–2 policy (no build-step validation yet).

### Neutral

- `monitors/monitors.json` and `hooks/hooks.json` ship as stubs in v1. Their presence signals the v2+ extension points without activating them.
- Plugin `settings.json` composes with the project-level `.claude/settings.json` via the Claude Code permission model. OODA deny rules are evaluated before project-level rules, ensuring Tier 3 operations remain blocked regardless of project permission mode.

## Compliance

- `plugins/ooda/manifest.md` frontmatter must include required keys: `name`, `version`, `description`, `capabilities`, `mcp_tools`.
- `plugins/ooda/schema.json` must be valid JSON (checked by `npm run verify:json`).
- `docs/sink.md` must list `plugins/ooda/` as a layout entry owned by the template maintainer.
- `docs/adr/README.md` index row added for this ADR.
- Design document `specs/ooda-loop-plugin/design.md` references this ADR in the C6 Key Decisions table and in frontmatter `adrs:`.

## References

- PRD-OODA-001 — OODA Loop Plugin requirements
- DESIGN-OODA-001 — OODA Loop Plugin design (Part C, C6 Key Decisions)
- RESEARCH-OODA-001 Q7 — Plugin packaging research question
- ADR-0026 — Freeze the v1.0 workflow track taxonomy (constraint)
- ADR-0036 — Adopt plugin manifests as the Specorator capability contract (standard to follow)
- `plugins/README.md` — plugin surface entry point

---

> **ADR bodies are immutable.** To change a decision, supersede it with a new ADR; only the predecessor's `status` and `superseded-by` pointer fields may be updated.
