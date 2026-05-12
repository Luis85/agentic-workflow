---
number: 317
kind: issue
type: issue
type_locked: false
title: "feat: define plugin architecture — slicing, grouping, and organization strategy"
aliases:
  - "feat: define plugin architecture — slicing, grouping, and organization strategy"
state: closed
state_reason: COMPLETED
url: https://github.com/Luis85/agentic-workflow/issues/317
author: Luis85
labels:
  - roadmap:v3
  - exploration
  - architecture
milestone: null
assignees: []
created_at: 2026-05-06T17:18:37Z
updated_at: 2026-05-08T09:26:32Z
closed_at: 2026-05-08T09:26:32Z
comments_count: 1
events_count: 5
locked: false
feature_slug: null
stage: null
roadmap_status: cancelled
draft: null
merged: null
merged_at: null
merge_commit_sha: null
base_ref: null
head_ref: null
review_count: null
review_comments_count: null
commit_count: null
changed_files: null
additions: null
deletions: null
tags:
  - roadmap:v3
  - exploration
  - architecture
  - kind/issue
  - type/issue
  - status/cancelled
---

Source: https://github.com/Luis85/agentic-workflow/issues/317

## Context

The AI tooling ecosystem is converging on a three-layer stack:

```
┌────────────────────────────┐
│ Agents                     │  Claude / Cursor / Codex
└────────────┬───────────────┘
             │ MCP
┌────────────▼───────────────┐
│ Capability Layer           │  tools / resources / prompts
└────────────┬───────────────┘
             │
┌────────────▼───────────────┐
│ Plugins / Integrations     │  git, workflows, domains, etc.
└────────────────────────────┘
```

- **Agents** — reason, plan, orchestrate
- **MCP** — standardizes the protocol between agents and capabilities
- **Plugins** — domain-specific capability providers

A separate issue already covers the MCP layer. This issue covers **plugins** — the capability providers that MCP exposes to agents.

---

## Problem

The current Specorator capability layer (skills, agents, commands, operational bots) is modular by design, but it lacks explicit plugin contracts:

- No manifests or structured schemas
- No versioning per capability unit
- No discoverability surface (no registry)
- No MCP exposure path
- No third-party extensibility model

As the ecosystem matures, this becomes a bottleneck. Without plugin contracts, Specorator can't be consumed as a capability provider by external agents, can't version capabilities independently, and can't build a plugin marketplace or registry.

---

## Current Capability Map

Exploration of the codebase reveals four existing "capability layers" that map directly to plugin categories:

| Current Layer | Count | Format | Plugin Category |
|---|---|---|---|
| `.claude/skills/` | 35 skills | `SKILL.md` + orchestration steps | **Semantic / Agent Plugins** |
| `.claude/agents/` | 36 agents | `role.md` with YAML frontmatter | **Role / Runtime Plugins** |
| `.claude/commands/` | 40+ commands | `command.md` with slash routing | **Command / Workflow Plugins** |
| `agents/operational/` | 6 bots | `PROMPT.md` + `README.md` | **Scheduled / Infrastructure Plugins** |

The structure is already loosely modular — skills, agents, and commands are coupled only via file-path contracts and YAML metadata. What's missing is the **explicit contract layer** that makes them discoverable, versionable, and MCP-exportable.

---

## Three Plugin Categories

### 1. Agent Plugins (Semantic Capabilities)
Domain-specific capabilities that agents invoke. These are the current **skills** and **agents**.

Examples from current codebase:
- `tdd-cycle` — red → green → refactor loop
- `discovery-sprint` — 5-phase ideation
- `grill` — requirement interrogation
- `architecture-reviewer` — critic agent
- `tracer-bullet` — vertical slice decomposition

### 2. Workflow Plugins (Track Conductors)
Command namespaces and track orchestrators. These are the current **commands** and **conductor skills**.

Examples from current codebase:
- `spec-lifecycle` — `/spec:idea` → `/spec:retro` (Stages 1–11)
- `discovery-track` — `/discovery:start` → `/discovery:handoff`
- `sales-cycle` — `/sales:qualify` → `/sales:order`
- `quality-assurance` — `/quality:start` → `/quality:improve`

### 3. Infrastructure Plugins (Runtime Integrations)
Scheduled routines and system integrations. These are the current **operational bots** and **scripts**.

Examples from current codebase:
- `review-bot` — daily adversarial code review
- `docs-review-bot` — docs drift detection
- `dep-triage-bot` — dependency update triage
- `actions-bump-bot` — GitHub Actions version bumping

---

## Should We Refactor?

### Findings

**Current state strengths:**
- Markdown + YAML frontmatter is fork-friendly and editable without compilation
- Track taxonomy already frozen in [ADR-0026](../docs/adr/0026-freeze-v1-workflow-track-taxonomy.md) — stable grouping exists
- Skills, agents, and commands are already single-responsibility — easy to wrap

**Current state gaps:**
- No manifest standard → no external discoverability
- No schema per capability → no MCP tool export
- No versioning per unit → can't pin capability versions
- No install/registry mechanism → hard to extend or share

**Recommendation: Phased additive approach**

Do NOT replace the Markdown structure. Add plugin manifests and schemas **on top** of existing files. The existing `.claude/` structure stays unchanged — plugins are a grouping + contract layer above it.

> The key insight: we're not changing how Specorator works internally. We're exposing what it already does as a structured, discoverable, versionable capability surface.

---

## Proposed Plugin Grouping (12 Plugin Groups)

Group by track — mirroring the frozen track taxonomy in ADR-0026:

```
plugins/
├── core-lifecycle/        # spec:idea → spec:retro (Stages 1–11)
│                          # Agents: analyst, pm, ux/ui-designer, architect,
│                          #         planner, dev, qa, reviewer, release-manager,
│                          #         sre, retrospective
│                          # Skills: tdd-cycle, tracer-bullet, design-twice, grill
│
├── discovery/             # Discovery Track (5 phases)
│                          # Agents: facilitator, product-strategist, user-researcher,
│                          #         game-designer, divergent-thinker, critic, prototyper
│
├── sales-cycle/           # Sales Cycle (qualify → order)
│                          # Agents: sales-qualifier, scoping-facilitator,
│                          #         estimator, proposal-writer
│
├── quality-assurance/     # QA Track (plan → improve)
│                          # Skills: quality-assurance, quality-metrics
│
├── project-management/    # Project Manager Track (P3.Express)
│                          # Agents: project-manager, project-reviewer, project-scaffolder
│                          # Skills: project-run, project-review, project-scaffolding
│
├── roadmap-management/    # Roadmap Track
│                          # Agents: roadmap-manager
│                          # Skills: roadmap-management
│
├── portfolio/             # Portfolio Track (P5 Express)
│                          # Agents: portfolio-manager
│                          # Skills: portfolio-track
│
├── design/                # Design Track
│                          # Agents: design-lead, ux-designer, ui-designer,
│                          #         brand-reviewer, product-page-designer
│                          # Skills: design-twice, specorator-design, product-page
│
├── issue-workflows/       # Issue breakdown + draft
│                          # Agents: issue-breakdown, issue-draft
│                          # Skills: issue-breakdown, issue-draft, issue-pr-sync
│
├── template-improvement/  # Specorator self-improvement
│                          # Skills: specorator-improvement
│
├── knowledge-management/  # Glossary, ADRs, domain context
│                          # Skills: new-glossary-entry, new-adr, record-decision,
│                          #         domain-context, arc42-baseline
│
└── developer-tools/       # Operational utilities
                           # Skills: verify, tdd-cycle, tracer-bullet, grill,
                           #         review-fix, token-budget-review
                           # Bots: review-bot, docs-review-bot, plan-recon-bot,
                           #       dep-triage-bot, actions-bump-bot
```

---

## Plugin Manifest Standard

Each plugin folder follows this structure:

```
plugins/<name>/
├── manifest.md      # human-readable: name, version, capabilities, inputs, outputs, quality_gates
├── schema.json      # machine-readable: structured capability schema for MCP tool export
├── agents/          # relevant .claude/agents/ entries (reference, not copy)
├── skills/          # relevant .claude/skills/ entries (reference, not copy)
├── commands/        # relevant .claude/commands/ entries (reference, not copy)
├── templates/       # relevant templates/ entries
└── tests/           # plugin-level integration tests
```

**Example `manifest.md` (YAML frontmatter):**

```yaml
---
name: core-lifecycle
version: 1.0.0
description: Full 11-stage spec-driven development workflow (Specorator lifecycle)
capabilities:
  - spec:idea
  - spec:research
  - spec:requirements
  - spec:design
  - spec:specify
  - spec:tasks
  - spec:implement
  - spec:test
  - spec:review
  - spec:release
  - spec:retro
inputs:
  - feature-brief or chosen-brief.md
outputs:
  - specs/<slug>/ (all stage artifacts)
quality_gates:
  - EARS notation for requirements
  - traceability matrix complete before review
  - retrospective mandatory
mcp_tools:
  - name: run_spec_stage
    description: Execute a named Specorator spec stage
    inputs: [stage, feature_slug]
---
```

---

## MCP Integration Path

Once plugins have `schema.json`, a Specorator MCP Server can:

1. Read all `plugins/*/schema.json` at startup
2. Register each capability as an MCP tool or resource
3. Route MCP tool calls to the correct plugin handler

```
Plugin schema.json
    → Specorator MCP Server
        → any MCP-compatible agent (Claude, Cursor, Codex, custom)
```

This gives Specorator a **universal integration surface** without changing how it works internally.

---

## Implications

| Dimension | Assessment |
|---|---|
| **Risk** | Low — additive only, existing `.claude/` structure unchanged |
| **Effort** | Medium — writing 12 manifests + grouping 40+ capabilities |
| **Value** | High — unlocks MCP exposure, versioning, third-party extensibility |
| **Constraint** | ADR-0026 freezes track taxonomy — plugin grouping must mirror existing tracks |
| **Dependency** | MCP issue (separate) provides the transport layer |

---

## Proposed Solution: 3 Phases

### Phase 1 — Manifest Standard (ADR + Spec)
- Write an ADR proposing the plugin manifest format
- Define `manifest.md` and `schema.json` schemas
- Write manifests for 2–3 existing skills as proof of concept
- **Output:** ADR + 2–3 manifest files + `plugins/README.md`

### Phase 2 — Plugin Grouping
- Create `plugins/` directory at repo root
- Group all 35 skills, 36 agents, 40+ commands, 6 bots into 12 plugin folders
- Write `manifest.md` + `schema.json` per plugin group
- Update `docs/sink.md` and `AGENTS.md` to reference plugin layer
- **Output:** `plugins/` directory fully populated

### Phase 3 — MCP Server
- Build `src/mcp-server.ts` that reads `plugins/*/schema.json`
- Register capabilities as MCP tools/resources
- Add MCP server config to `package.json` scripts
- **Output:** `@luis85/specorator-mcp` package or bundled MCP server

---

## Open Questions

- [ ] Should `plugins/` be a top-level directory or live inside `.claude/`? (Top-level suggests external facing; `.claude/` suggests Claude-only)
- [ ] Should manifests use YAML frontmatter in `manifest.md` or a separate `manifest.json`? (Markdown is more readable; JSON is more machine-friendly — both?)
- [ ] Should the MCP server be a separate npm package (`@luis85/specorator-mcp`) or bundled in the main package?
- [ ] Does Phase 1 require an ADR before any files are created? (Probably yes — plugin contract is an architectural decision)
- [ ] Should `caveman-*` utilities be a plugin or stay as standalone skills? (Low-value plugin; maybe just skip grouping)
- [ ] How do we handle the `_shared/` skill assets that span multiple plugins?

---

## References

- [ADR-0026: Freeze v1 workflow track taxonomy](../docs/adr/0026-freeze-v1-workflow-track-taxonomy.md) — plugin groups must mirror these tracks
- [docs/specorator.md](../docs/specorator.md) — full workflow definition
- [.claude/skills/README.md](../.claude/skills/README.md) — current skills catalog
- [AGENTS.md](../AGENTS.md) — agent class table
- MCP issue (separate) — transport layer for capability exposure
