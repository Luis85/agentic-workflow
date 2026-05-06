---
id: ADR-0036
title: Adopt plugin architecture as the Specorator capability contract layer
status: Proposed
date: 2026-05-06
deciders:
  - Luis85
consulted:
  - Claude (architecture analysis)
informed:
  - MCP Server workstream (issue #316)
supersedes: []
superseded-by: []
tags: [architecture, plugins, mcp, extensibility]
---

# ADR-0036 — Adopt plugin architecture as the Specorator capability contract layer

## Status

Proposed

## Context

The AI tooling ecosystem is converging on a three-layer stack: **Agents** (reasoning/orchestration) → **MCP** (protocol) → **Plugins** (capability providers). Specorator already implements the agent layer (`.claude/agents/`) and the capability layer (`.claude/skills/`, `.claude/commands/`, `agents/operational/`), but has no formal plugin contract:

- No manifests — capabilities are not self-describing in a machine-readable way
- No versioning per capability unit — skills and agents change as a monolith
- No discoverability surface — external agents must be hand-wired to Specorator's file layout
- No MCP export path — issue #316 (Specorator MCP Server) is blocked on a schema standard
- No third-party extensibility — consuming teams can only fork, not extend

The current capability inventory is:

| Layer | Count | Format |
|---|---|---|
| `.claude/skills/` | 35 skills | `SKILL.md` + orchestration steps |
| `.claude/agents/` | 36 agents | `role.md` with YAML frontmatter |
| `.claude/commands/` | 40+ commands | `command.md` with slash routing |
| `agents/operational/` | 6 bots | `PROMPT.md` + `README.md` |

ADR-0026 froze the v1.0 workflow track taxonomy. Any plugin grouping must mirror those tracks exactly — it cannot introduce new track concepts.

## Decision

We adopt a `plugins/` directory at the repository root as an **additive capability contract layer** above the existing `.claude/` structure.

Each plugin group maps to one frozen track or concern from ADR-0026 and contains:

- `manifest.md` — YAML frontmatter declaring name, version, capabilities, inputs, outputs, and quality gates (human-readable)
- `schema.json` — machine-readable capability schema consumed by the MCP server tool registry

The 12 plugin groups are:

```
plugins/
├── core-lifecycle/       # Stages 1–11 (spec:idea → spec:retro)
├── discovery/            # Discovery Track
├── sales-cycle/          # Sales Cycle Track
├── quality-assurance/    # Quality Assurance Track
├── project-management/   # Project Manager Track
├── roadmap-management/   # Roadmap Management Track
├── portfolio/            # Portfolio Track
├── design/               # Design Track
├── issue-workflows/      # Issue breakdown + draft tracks
├── template-improvement/ # Specorator self-improvement
├── knowledge-management/ # Glossary, ADRs, domain context
└── developer-tools/      # verify, TDD, tracer-bullet, operational bots
```

Each plugin folder references (does not copy) the underlying `.claude/agents/`, `.claude/skills/`, and `.claude/commands/` entries it groups.

The `.claude/` directory structure remains **completely unchanged**.

## Considered options

### Option A — Status quo (no plugin contract)

Keep everything in `.claude/` as Markdown files with no additional grouping or schema layer.

- Pros: zero new files; fork-friendly simplicity preserved
- Cons: no MCP export path; no versioning; no external discoverability; blocks issue #316 indefinitely

### Option B — Replace `.claude/skills/` with a `plugins/` directory (breaking restructure)

Move agents, skills, and commands into a unified `plugins/` hierarchy, eliminating `.claude/agents/` and `.claude/skills/`.

- Pros: single canonical location; clean break from legacy layout
- Cons: breaks all existing slash commands, agent lookups, and settings references; violates ADR-0026's additive-only constraint; high migration risk; forks cannot merge cleanly

### Option C — Add `plugins/` as an additive grouping and contract layer (chosen)

Keep `.claude/` unchanged. Add `plugins/` as a new directory that declares capability contracts referencing (not replacing) the existing files.

- Pros: non-breaking; immediately unblocks issue #316; respects ADR-0026; each plugin group can be versioned independently; enables third-party plugins that sit alongside core groups
- Cons: two places now describe overlapping things (the `.claude/` files and the manifests must stay in sync); modest maintenance overhead

### Option D — npm package per plugin (fully distributed)

Package each plugin group as a separate npm package under `@luis85/specorator-<name>`.

- Pros: strict versioning; independent publish cadence; proper dependency graph
- Cons: severe bootstrapping overhead (12 packages, 12 CI pipelines); premature for a template in early adoption; violates "don't design for hypothetical future requirements" principle

## Consequences

### Positive

- Issue #316 (Specorator MCP Server) Phase 2 is unblocked: the server reads `plugins/*/schema.json` to register MCP tools dynamically
- Plugin groups can be versioned in their manifests independently of the monorepo version
- External agents (Cursor, Codex, VSCode) gain a structured discovery surface without hardcoded file paths
- Third-party teams can ship additional plugin groups alongside the 12 core groups without modifying `.claude/`
- The `schema.json` standard doubles as documentation for each capability group

### Negative

- `manifest.md` and `schema.json` must be kept in sync with the `.claude/` files they reference — a new maintenance surface
- The 12 manifest files must be written before any MCP work starts (one-time authoring cost)
- Future structural changes to `.claude/` require updating the corresponding plugin manifest

### Neutral

- The `plugins/` directory is tool-agnostic (not Claude-specific), positioning Specorator capabilities as first-class integrations for any MCP-compatible agent
- `caveman-*` utility skills are not grouped into a plugin — they are standalone communication utilities with no MCP export value
- The `_shared/` assets in `.claude/skills/_shared/` are referenced by individual plugin manifests as needed; no new shared plugin concept is introduced

## Compliance

- Every skill/agent/command group has a corresponding `plugins/<name>/manifest.md` and `plugins/<name>/schema.json` before MCP server Phase 2 begins
- PR reviews for new skills or agents must include an update to the relevant plugin manifest (review checklist item)
- A future CI check (`scripts/check-plugin-manifests.ts`) will verify that every `.claude/skills/` folder with a `SKILL.md` is referenced by at least one plugin manifest

## References

- [GitHub issue #317 — Plugin architecture exploration](https://github.com/Luis85/agentic-workflow/issues/317) — findings and open questions that prompted this ADR
- [GitHub issue #316 — Specorator MCP Server v1](https://github.com/Luis85/agentic-workflow/issues/316) — downstream consumer of `plugins/*/schema.json`
- [ADR-0026 — Freeze v1.0 workflow track taxonomy](0026-freeze-v1-workflow-track-taxonomy.md) — constrains plugin grouping to the 12 tracks defined here
- [ADR-0029 — Adapter pipeline additive-only](0029-adapter-pipeline-additive-only.md) — precedent for additive-only layering over canonical sources

---

> **ADR bodies are immutable.** To change a decision, supersede it with a new ADR; only the predecessor's `status` and `superseded-by` pointer fields may be updated.
