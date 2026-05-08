---
title: Specorator Plugin Registry
folder: plugins
description: Structured capability surface exposing Specorator tracks as discoverable, versionable plugin groups with human-readable manifests and machine-readable schemas.
entry_point: true
---

# Specorator Plugin Registry

This directory is the **capability contract layer** for Specorator. Each subdirectory is a plugin group that declares a named set of capabilities — agents, skills, and slash commands — as a versionable, MCP-exportable unit.

See [ADR-0036](../docs/adr/0036-adopt-plugin-manifest-standard.md) for the rationale and format decisions.

## Plugin groups

| Group | Description |
|---|---|
| [`core-lifecycle/`](core-lifecycle/) | 11-stage spec-driven development lifecycle (Stages 1–11) |
| [`discovery/`](discovery/) | Discovery Track — 5-phase ideation before Stage 1 |
| [`sales-cycle/`](sales-cycle/) | Sales Cycle Track — qualify to signed order |
| [`quality-assurance/`](quality-assurance/) | Quality Assurance Track — ISO 9001-aligned readiness review |
| [`project-management/`](project-management/) | Project Manager, Project Review, Scaffolding, and Stock-taking |
| [`roadmap-management/`](roadmap-management/) | Roadmap Management Track — outcome roadmaps and stakeholder alignment |
| [`portfolio/`](portfolio/) | Portfolio Track — P5 Express X/Y/Z management cycles |
| [`design/`](design/) | Design Track — brand-aware surface creation |
| [`issue-workflows/`](issue-workflows/) | Issue Breakdown and Issue Draft tracks |
| [`template-improvement/`](template-improvement/) | Specorator self-improvement capabilities |
| [`knowledge-management/`](knowledge-management/) | ADRs, Glossary, Domain Context, and arc42 |
| [`developer-tools/`](developer-tools/) | Developer utilities and scheduled operational bots |

## Manifest format

Each plugin group contains two files:

- **`manifest.md`** — human-readable YAML frontmatter + prose. Keys: `name`, `version`, `description`, `capabilities`, `agents`, `skills`, `commands`, `inputs`, `outputs`, `quality_gates`, `mcp_tools`.
- **`schema.json`** — machine-readable JSON mirror. Used by the Specorator MCP Server (issue #316) to register capabilities as MCP tools at startup.

## What plugins are and are not

Plugins are a **grouping and contract layer** on top of the existing `.claude/` structure. They:

- **Do not** copy or replace files under `.claude/agents/`, `.claude/skills/`, or `.claude/commands/`.
- **Do** reference those files by relative path in `manifest.md`.
- **Do not** change how Specorator works internally.
- **Do** expose what Specorator already does as a structured, discoverable, versionable capability surface.

## MCP integration

Once the Specorator MCP Server (issue #316) is built, it reads `plugins/*/schema.json` at startup and registers each `mcp_tools` entry as an MCP tool. Any MCP-compatible agent (Claude, Cursor, Codex, custom) can then invoke Specorator capabilities via the standard MCP protocol.

```
plugins/*/schema.json
    → Specorator MCP Server
        → any MCP-compatible agent
```

## Versioning

Plugin groups are versioned independently. Increment the `version` field in `manifest.md` and `schema.json` when a group's capability surface changes (agent added/removed, MCP tool added/changed). The group taxonomy itself is frozen by ADR-0026 — new groups require an ADR.
