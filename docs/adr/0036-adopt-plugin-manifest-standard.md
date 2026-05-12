---
id: ADR-0036
title: Adopt plugin manifests as the Specorator capability contract
status: accepted
date: 2026-05-06
deciders:
  - Luis Mendez
consulted:
  - Claude Sonnet 4.6
informed:
  - Repo maintainers
supersedes: []
superseded-by: []
tags: [plugins, architecture, mcp, extensibility]
---

# ADR-0036 — Adopt plugin manifests as the Specorator capability contract

## Status

Accepted

## Context

Specorator's capability layer (skills, agents, commands, operational bots) is modular by design but lacks an explicit contract surface. There are no manifests, no per-capability versioning, no discoverability surface, and no MCP exposure path. As the AI tooling ecosystem converges on the three-layer stack (Agents → MCP → Plugins), Specorator needs a structured capability surface to:

1. Enable external agents and MCP clients to discover its capabilities without reading Markdown source.
2. Allow independent versioning per capability group without touching `.claude/` internals.
3. Provide the schema input that the future Specorator MCP Server (issue #316) reads at startup to register capabilities as MCP tools.
4. Enable third-party plugin authors to contribute new track groups alongside the 12 shipped groups.

The existing `.claude/` structure is stable and covered by the frozen track taxonomy in ADR-0026. What is missing is a grouping and contract layer **above** the current implementation files.

## Decision

We add a top-level `plugins/` directory containing 12 plugin groups that mirror the ADR-0026 track taxonomy. Each group provides two artifacts:

- **`manifest.md`** — human-readable YAML frontmatter declaring `name`, `version`, `description`, `capabilities`, `agents`, `skills`, `commands`, `inputs`, `outputs`, `quality_gates`, and `mcp_tools`. Followed by prose that describes the plugin group's purpose, boundary, and usage notes.
- **`schema.json`** — machine-readable JSON that mirrors the frontmatter, using a JSON Schema–compatible `inputSchema` for each MCP tool. This file is the direct input to the Specorator MCP Server's tool registry (issue #316).

The implementation is **additive only**: no file under `.claude/agents/`, `.claude/skills/`, or `.claude/commands/` is moved, renamed, or altered. Plugin manifests reference those files by relative path; they do not copy or replace them.

### Directory placement

`plugins/` lives at the repository root (not inside `.claude/`). Top-level placement signals that the plugin surface is external-facing — available to any agent or MCP client — rather than Claude Code–specific.

### Manifest format

YAML frontmatter in `manifest.md` is chosen for human readability and consistency with the Specorator Markdown convention. `schema.json` is chosen as the machine-readable counterpart because the MCP Server reads JSON at startup. Both are required; neither is generated from the other automatically (no build step in Phase 1–2).

### Plugin groups (12)

Groups mirror the 12 tracks frozen in ADR-0026:

| Group | Track |
|---|---|
| `core-lifecycle` | Stages 1–11 spec-driven lifecycle |
| `discovery` | Discovery Track (5 phases) |
| `sales-cycle` | Sales Cycle Track |
| `quality-assurance` | Quality Assurance Track |
| `project-management` | Project Manager + Project Review + Scaffolding + Stock-taking |
| `roadmap-management` | Roadmap Management Track |
| `portfolio` | Portfolio Track (P5 Express) |
| `design` | Design Track |
| `issue-workflows` | Issue Breakdown + Issue Draft |
| `template-improvement` | Specorator self-improvement |
| `knowledge-management` | ADRs, Glossary, Domain Context |
| `developer-tools` | Operational utilities and scheduled bots |

### Versioning

All groups ship at `version: 1.0.0` on initial creation. Versions are incremented in the `manifest.md` and `schema.json` when a group's capability surface changes (agent added/removed, MCP tool added/changed). The ADR-0026 track taxonomy freeze applies to group identity, not to individual capability additions within a group.

### Reference subdirectories (LAZY)

Plugin groups may optionally contain `agents/`, `skills/`, `commands/`, `templates/`, and `tests/` reference subdirectories. These are lazy — created only when an integration test or reference tooling needs them. Phase 1–2 creates only `manifest.md` and `schema.json`.

## Considered options

### Option A — Add manifests inside `.claude/` (e.g., `.claude/plugins/`)
- Pros: co-located with the existing capability implementation files; no new top-level directory.
- Cons: `.claude/` is Claude Code–specific by convention; external agents and MCP clients expect plugin registries at conventional top-level paths; confuses the internal/external boundary.

### Option B — Top-level `plugins/` (chosen)
- Pros: external-facing signal; MCP Server reads from a stable root path; mirrors plugin conventions in other ecosystems (VS Code extensions, Obsidian plugins, etc.).
- Cons: adds a new top-level directory to the repository.

### Option C — Embed manifests inside existing skill/agent files as additional YAML blocks
- Pros: no new files.
- Cons: breaks the single-responsibility principle of `.claude/` files; frontmatter validation would need to be extended for every agent and skill; MCP server would have to scan all of `.claude/` rather than one stable directory.

## Consequences

### Positive

- Specorator gains a structured, versionable, machine-readable capability surface.
- The Specorator MCP Server (issue #316) has a stable, well-defined input: `plugins/*/schema.json`.
- Third-party plugin authors have a clear template to follow: two files per group, no `.claude/` changes required.
- External agents and MCP clients can enumerate Specorator capabilities without parsing Markdown.

### Negative

- Adds 12 new subdirectories and 24 new files to the repository root.
- `manifest.md` and `schema.json` are manually kept in sync (no build step in Phase 1–2). Drift is possible if a capability is added to `.claude/` without updating the plugin manifest.
- No automated validation that manifests accurately reflect `.claude/` contents (planned for Phase 3).

### Neutral

- `plugins/` is a permanent capability surface — it ships fully populated in the release package, unlike the intake folders (`specs/`, `discovery/`, etc.) that ship empty.
- `plugins/` is added to `docs/sink.md` as a new top-level layout entry owned by the template maintainer.

## Compliance

- `plugins/README.md` frontmatter validated by `npm run check:frontmatter`.
- Each `plugins/<group>/manifest.md` frontmatter has required keys: `name`, `version`, `description`, `capabilities`, `mcp_tools`.
- Each `plugins/<group>/schema.json` is valid JSON (validated by `npm run verify:json`).
- `docs/sink.md` updated to include `plugins/` in the layout table.
- `AGENTS.md` updated to reference the plugin layer.

## References

- Issue #317 — feat: define plugin architecture — slicing, grouping, and organization strategy.
- Issue #316 — Specorator MCP Server v1 — capability broker (downstream consumer of `schema.json`).
- ADR-0026 — Freeze v1 workflow track taxonomy (plugin group identity mirrors this taxonomy).
- `docs/sink.md` — updated to include `plugins/` layout.
- `plugins/README.md` — entry point for the plugin surface.

---

> **ADR bodies are immutable.** To change a decision, supersede it with a new ADR; only the predecessor's `status` and `superseded-by` pointer fields may be updated.
