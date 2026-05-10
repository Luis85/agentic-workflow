---
number: 317
kind: issue
type: issue
type_locked: false
title: "feat: define plugin architecture — slicing, grouping, and organization strategy"
aliases:
  - "feat: define plugin architecture — slicing, grouping, and organization strategy"
state: closed
state_reason: completed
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

# feat: define plugin architecture — slicing, grouping, and organization strategy

Source: https://github.com/Luis85/agentic-workflow/issues/317

## Body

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

## Comments

### Comment 4390456736

- Author: Luis85
- Created: 2026-05-06T17:26:48Z
- Updated: 2026-05-06T17:26:48Z
- URL: https://github.com/Luis85/agentic-workflow/issues/317#issuecomment-4390456736

**Blocks:** #316 (Specorator MCP Server v1 — capability broker)

The MCP server's Phase 2 (Skill registry) reads `plugins/*/schema.json` to register capabilities as MCP tools at startup. Plugin manifests defined here are the direct input to the MCP tool registry — without them, the server falls back to static hardcoded registrations.

**Unblock order:**
1. This issue → Define manifest standard + `schema.json` format (ADR + proof-of-concept manifests)
2. This issue → Populate `plugins/` directory with 12 plugin groups
3. #316 → MCP server reads `plugins/*/schema.json` and exposes capabilities dynamically

---
_Generated by [Claude Code](https://claude.ai/code)_

## Issue Events

```json
[
  {
    "id": 25299443055,
    "node_id": "CE_lADOSNUxQM8AAAABBdqfyc8AAAAF4_bdbw",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25299443055",
    "actor": {
      "login": "Luis85",
      "id": 3923861,
      "node_id": "MDQ6VXNlcjM5MjM4NjE=",
      "avatar_url": "https://avatars.githubusercontent.com/u/3923861?v=4",
      "gravatar_id": "",
      "url": "https://api.github.com/users/Luis85",
      "html_url": "https://github.com/Luis85",
      "followers_url": "https://api.github.com/users/Luis85/followers",
      "following_url": "https://api.github.com/users/Luis85/following{/other_user}",
      "gists_url": "https://api.github.com/users/Luis85/gists{/gist_id}",
      "starred_url": "https://api.github.com/users/Luis85/starred{/owner}{/repo}",
      "subscriptions_url": "https://api.github.com/users/Luis85/subscriptions",
      "organizations_url": "https://api.github.com/users/Luis85/orgs",
      "repos_url": "https://api.github.com/users/Luis85/repos",
      "events_url": "https://api.github.com/users/Luis85/events{/privacy}",
      "received_events_url": "https://api.github.com/users/Luis85/received_events",
      "type": "User",
      "user_view_type": "public",
      "site_admin": false
    },
    "event": "closed",
    "commit_id": null,
    "commit_url": null,
    "created_at": "2026-05-08T09:26:32Z",
    "state_reason": null,
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/317",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/317/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/317/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/317/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/issues/317",
      "id": 4393181129,
      "node_id": "I_kwDOSNUxQM8AAAABBdqfyQ",
      "number": 317,
      "title": "feat: define plugin architecture — slicing, grouping, and organization strategy",
      "user": {
        "login": "Luis85",
        "id": 3923861,
        "node_id": "MDQ6VXNlcjM5MjM4NjE=",
        "avatar_url": "https://avatars.githubusercontent.com/u/3923861?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/Luis85",
        "html_url": "https://github.com/Luis85",
        "followers_url": "https://api.github.com/users/Luis85/followers",
        "following_url": "https://api.github.com/users/Luis85/following{/other_user}",
        "gists_url": "https://api.github.com/users/Luis85/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/Luis85/starred{/owner}{/repo}",
        "subscriptions_url": "https://api.github.com/users/Luis85/subscriptions",
        "organizations_url": "https://api.github.com/users/Luis85/orgs",
        "repos_url": "https://api.github.com/users/Luis85/repos",
        "events_url": "https://api.github.com/users/Luis85/events{/privacy}",
        "received_events_url": "https://api.github.com/users/Luis85/received_events",
        "type": "User",
        "user_view_type": "public",
        "site_admin": false
      },
      "labels": [
        {
          "id": 10872090151,
          "node_id": "LA_kwDOSNUxQM8AAAACiAbuJw",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap:v3",
          "name": "roadmap:v3",
          "color": "22d3ee",
          "default": false,
          "description": "V3 runtime observability milestone — structured logs, transitions, quality-gate hooks"
        },
        {
          "id": 10881203496,
          "node_id": "LA_kwDOSNUxQM8AAAACiJH9KA",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/exploration",
          "name": "exploration",
          "color": "ededed",
          "default": false,
          "description": null
        },
        {
          "id": 10881203499,
          "node_id": "LA_kwDOSNUxQM8AAAACiJH9Kw",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/architecture",
          "name": "architecture",
          "color": "ededed",
          "default": false,
          "description": null
        }
      ],
      "state": "closed",
      "locked": false,
      "assignees": [],
      "milestone": null,
      "comments": 1,
      "created_at": "2026-05-06T17:18:37Z",
      "updated_at": "2026-05-08T09:26:32Z",
      "closed_at": "2026-05-08T09:26:32Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "sub_issues_summary": {
        "total": 0,
        "completed": 0,
        "percent_completed": 0
      },
      "issue_dependencies_summary": {
        "blocked_by": 0,
        "total_blocked_by": 0,
        "blocking": 0,
        "total_blocking": 0
      },
      "body": "## Context\n\nThe AI tooling ecosystem is converging on a three-layer stack:\n\n```\n┌────────────────────────────┐\n│ Agents                     │  Claude / Cursor / Codex\n└────────────┬───────────────┘\n             │ MCP\n┌────────────▼───────────────┐\n│ Capability Layer           │  tools / resources / prompts\n└────────────┬───────────────┘\n             │\n┌────────────▼───────────────┐\n│ Plugins / Integrations     │  git, workflows, domains, etc.\n└────────────────────────────┘\n```\n\n- **Agents** — reason, plan, orchestrate\n- **MCP** — standardizes the protocol between agents and capabilities\n- **Plugins** — domain-specific capability providers\n\nA separate issue already covers the MCP layer. This issue covers **plugins** — the capability providers that MCP exposes to agents.\n\n---\n\n## Problem\n\nThe current Specorator capability layer (skills, agents, commands, operational bots) is modular by design, but it lacks explicit plugin contracts:\n\n- No manifests or structured schemas\n- No versioning per capability unit\n- No discoverability surface (no registry)\n- No MCP exposure path\n- No third-party extensibility model\n\nAs the ecosystem matures, this becomes a bottleneck. Without plugin contracts, Specorator can't be consumed as a capability provider by external agents, can't version capabilities independently, and can't build a plugin marketplace or registry.\n\n---\n\n## Current Capability Map\n\nExploration of the codebase reveals four existing \"capability layers\" that map directly to plugin categories:\n\n| Current Layer | Count | Format | Plugin Category |\n|---|---|---|---|\n| `.claude/skills/` | 35 skills | `SKILL.md` + orchestration steps | **Semantic / Agent Plugins** |\n| `.claude/agents/` | 36 agents | `role.md` with YAML frontmatter | **Role / Runtime Plugins** |\n| `.claude/commands/` | 40+ commands | `command.md` with slash routing | **Command / Workflow Plugins** |\n| `agents/operational/` | 6 bots | `PROMPT.md` + `README.md` | **Scheduled / Infrastructure Plugins** |\n\nThe structure is already loosely modular — skills, agents, and commands are coupled only via file-path contracts and YAML metadata. What's missing is the **explicit contract layer** that makes them discoverable, versionable, and MCP-exportable.\n\n---\n\n## Three Plugin Categories\n\n### 1. Agent Plugins (Semantic Capabilities)\nDomain-specific capabilities that agents invoke. These are the current **skills** and **agents**.\n\nExamples from current codebase:\n- `tdd-cycle` — red → green → refactor loop\n- `discovery-sprint` — 5-phase ideation\n- `grill` — requirement interrogation\n- `architecture-reviewer` — critic agent\n- `tracer-bullet` — vertical slice decomposition\n\n### 2. Workflow Plugins (Track Conductors)\nCommand namespaces and track orchestrators. These are the current **commands** and **conductor skills**.\n\nExamples from current codebase:\n- `spec-lifecycle` — `/spec:idea` → `/spec:retro` (Stages 1–11)\n- `discovery-track` — `/discovery:start` → `/discovery:handoff`\n- `sales-cycle` — `/sales:qualify` → `/sales:order`\n- `quality-assurance` — `/quality:start` → `/quality:improve`\n\n### 3. Infrastructure Plugins (Runtime Integrations)\nScheduled routines and system integrations. These are the current **operational bots** and **scripts**.\n\nExamples from current codebase:\n- `review-bot` — daily adversarial code review\n- `docs-review-bot` — docs drift detection\n- `dep-triage-bot` — dependency update triage\n- `actions-bump-bot` — GitHub Actions version bumping\n\n---\n\n## Should We Refactor?\n\n### Findings\n\n**Current state strengths:**\n- Markdown + YAML frontmatter is fork-friendly and editable without compilation\n- Track taxonomy already frozen in [ADR-0026](../docs/adr/0026-freeze-v1-workflow-track-taxonomy.md) — stable grouping exists\n- Skills, agents, and commands are already single-responsibility — easy to wrap\n\n**Current state gaps:**\n- No manifest standard → no external discoverability\n- No schema per capability → no MCP tool export\n- No versioning per unit → can't pin capability versions\n- No install/registry mechanism → hard to extend or share\n\n**Recommendation: Phased additive approach**\n\nDo NOT replace the Markdown structure. Add plugin manifests and schemas **on top** of existing files. The existing `.claude/` structure stays unchanged — plugins are a grouping + contract layer above it.\n\n> The key insight: we're not changing how Specorator works internally. We're exposing what it already does as a structured, discoverable, versionable capability surface.\n\n---\n\n## Proposed Plugin Grouping (12 Plugin Groups)\n\nGroup by track — mirroring the frozen track taxonomy in ADR-0026:\n\n```\nplugins/\n├── core-lifecycle/        # spec:idea → spec:retro (Stages 1–11)\n│                          # Agents: analyst, pm, ux/ui-designer, architect,\n│                          #         planner, dev, qa, reviewer, release-manager,\n│                          #         sre, retrospective\n│                          # Skills: tdd-cycle, tracer-bullet, design-twice, grill\n│\n├── discovery/             # Discovery Track (5 phases)\n│                          # Agents: facilitator, product-strategist, user-researcher,\n│                          #         game-designer, divergent-thinker, critic, prototyper\n│\n├── sales-cycle/           # Sales Cycle (qualify → order)\n│                          # Agents: sales-qualifier, scoping-facilitator,\n│                          #         estimator, proposal-writer\n│\n├── quality-assurance/     # QA Track (plan → improve)\n│                          # Skills: quality-assurance, quality-metrics\n│\n├── project-management/    # Project Manager Track (P3.Express)\n│                          # Agents: project-manager, project-reviewer, project-scaffolder\n│                          # Skills: project-run, project-review, project-scaffolding\n│\n├── roadmap-management/    # Roadmap Track\n│                          # Agents: roadmap-manager\n│                          # Skills: roadmap-management\n│\n├── portfolio/             # Portfolio Track (P5 Express)\n│                          # Agents: portfolio-manager\n│                          # Skills: portfolio-track\n│\n├── design/                # Design Track\n│                          # Agents: design-lead, ux-designer, ui-designer,\n│                          #         brand-reviewer, product-page-designer\n│                          # Skills: design-twice, specorator-design, product-page\n│\n├── issue-workflows/       # Issue breakdown + draft\n│                          # Agents: issue-breakdown, issue-draft\n│                          # Skills: issue-breakdown, issue-draft, issue-pr-sync\n│\n├── template-improvement/  # Specorator self-improvement\n│                          # Skills: specorator-improvement\n│\n├── knowledge-management/  # Glossary, ADRs, domain context\n│                          # Skills: new-glossary-entry, new-adr, record-decision,\n│                          #         domain-context, arc42-baseline\n│\n└── developer-tools/       # Operational utilities\n                           # Skills: verify, tdd-cycle, tracer-bullet, grill,\n                           #         review-fix, token-budget-review\n                           # Bots: review-bot, docs-review-bot, plan-recon-bot,\n                           #       dep-triage-bot, actions-bump-bot\n```\n\n---\n\n## Plugin Manifest Standard\n\nEach plugin folder follows this structure:\n\n```\nplugins/<name>/\n├── manifest.md      # human-readable: name, version, capabilities, inputs, outputs, quality_gates\n├── schema.json      # machine-readable: structured capability schema for MCP tool export\n├── agents/          # relevant .claude/agents/ entries (reference, not copy)\n├── skills/          # relevant .claude/skills/ entries (reference, not copy)\n├── commands/        # relevant .claude/commands/ entries (reference, not copy)\n├── templates/       # relevant templates/ entries\n└── tests/           # plugin-level integration tests\n```\n\n**Example `manifest.md` (YAML frontmatter):**\n\n```yaml\n---\nname: core-lifecycle\nversion: 1.0.0\ndescription: Full 11-stage spec-driven development workflow (Specorator lifecycle)\ncapabilities:\n  - spec:idea\n  - spec:research\n  - spec:requirements\n  - spec:design\n  - spec:specify\n  - spec:tasks\n  - spec:implement\n  - spec:test\n  - spec:review\n  - spec:release\n  - spec:retro\ninputs:\n  - feature-brief or chosen-brief.md\noutputs:\n  - specs/<slug>/ (all stage artifacts)\nquality_gates:\n  - EARS notation for requirements\n  - traceability matrix complete before review\n  - retrospective mandatory\nmcp_tools:\n  - name: run_spec_stage\n    description: Execute a named Specorator spec stage\n    inputs: [stage, feature_slug]\n---\n```\n\n---\n\n## MCP Integration Path\n\nOnce plugins have `schema.json`, a Specorator MCP Server can:\n\n1. Read all `plugins/*/schema.json` at startup\n2. Register each capability as an MCP tool or resource\n3. Route MCP tool calls to the correct plugin handler\n\n```\nPlugin schema.json\n    → Specorator MCP Server\n        → any MCP-compatible agent (Claude, Cursor, Codex, custom)\n```\n\nThis gives Specorator a **universal integration surface** without changing how it works internally.\n\n---\n\n## Implications\n\n| Dimension | Assessment |\n|---|---|\n| **Risk** | Low — additive only, existing `.claude/` structure unchanged |\n| **Effort** | Medium — writing 12 manifests + grouping 40+ capabilities |\n| **Value** | High — unlocks MCP exposure, versioning, third-party extensibility |\n| **Constraint** | ADR-0026 freezes track taxonomy — plugin grouping must mirror existing tracks |\n| **Dependency** | MCP issue (separate) provides the transport layer |\n\n---\n\n## Proposed Solution: 3 Phases\n\n### Phase 1 — Manifest Standard (ADR + Spec)\n- Write an ADR proposing the plugin manifest format\n- Define `manifest.md` and `schema.json` schemas\n- Write manifests for 2–3 existing skills as proof of concept\n- **Output:** ADR + 2–3 manifest files + `plugins/README.md`\n\n### Phase 2 — Plugin Grouping\n- Create `plugins/` directory at repo root\n- Group all 35 skills, 36 agents, 40+ commands, 6 bots into 12 plugin folders\n- Write `manifest.md` + `schema.json` per plugin group\n- Update `docs/sink.md` and `AGENTS.md` to reference plugin layer\n- **Output:** `plugins/` directory fully populated\n\n### Phase 3 — MCP Server\n- Build `src/mcp-server.ts` that reads `plugins/*/schema.json`\n- Register capabilities as MCP tools/resources\n- Add MCP server config to `package.json` scripts\n- **Output:** `@luis85/specorator-mcp` package or bundled MCP server\n\n---\n\n## Open Questions\n\n- [ ] Should `plugins/` be a top-level directory or live inside `.claude/`? (Top-level suggests external facing; `.claude/` suggests Claude-only)\n- [ ] Should manifests use YAML frontmatter in `manifest.md` or a separate `manifest.json`? (Markdown is more readable; JSON is more machine-friendly — both?)\n- [ ] Should the MCP server be a separate npm package (`@luis85/specorator-mcp`) or bundled in the main package?\n- [ ] Does Phase 1 require an ADR before any files are created? (Probably yes — plugin contract is an architectural decision)\n- [ ] Should `caveman-*` utilities be a plugin or stay as standalone skills? (Low-value plugin; maybe just skip grouping)\n- [ ] How do we handle the `_shared/` skill assets that span multiple plugins?\n\n---\n\n## References\n\n- [ADR-0026: Freeze v1 workflow track taxonomy](../docs/adr/0026-freeze-v1-workflow-track-taxonomy.md) — plugin groups must mirror these tracks\n- [docs/specorator.md](../docs/specorator.md) — full workflow definition\n- [.claude/skills/README.md](../.claude/skills/README.md) — current skills catalog\n- [AGENTS.md](../AGENTS.md) — agent class table\n- MCP issue (separate) — transport layer for capability exposure",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/317/reactions",
        "total_count": 0,
        "+1": 0,
        "-1": 0,
        "laugh": 0,
        "hooray": 0,
        "confused": 0,
        "heart": 0,
        "rocket": 0,
        "eyes": 0
      },
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/317/timeline",
      "performed_via_github_app": {
        "id": 1236702,
        "client_id": "Iv23liqTIFEtdIu6Vn1r",
        "slug": "claude",
        "node_id": "A_kwHOBIuudM4AEt7e",
        "owner": {
          "login": "anthropics",
          "id": 76263028,
          "node_id": "MDEyOk9yZ2FuaXphdGlvbjc2MjYzMDI4",
          "avatar_url": "https://avatars.githubusercontent.com/u/76263028?v=4",
          "gravatar_id": "",
          "url": "https://api.github.com/users/anthropics",
          "html_url": "https://github.com/anthropics",
          "followers_url": "https://api.github.com/users/anthropics/followers",
          "following_url": "https://api.github.com/users/anthropics/following{/other_user}",
          "gists_url": "https://api.github.com/users/anthropics/gists{/gist_id}",
          "starred_url": "https://api.github.com/users/anthropics/starred{/owner}{/repo}",
          "subscriptions_url": "https://api.github.com/users/anthropics/subscriptions",
          "organizations_url": "https://api.github.com/users/anthropics/orgs",
          "repos_url": "https://api.github.com/users/anthropics/repos",
          "events_url": "https://api.github.com/users/anthropics/events{/privacy}",
          "received_events_url": "https://api.github.com/users/anthropics/received_events",
          "type": "Organization",
          "user_view_type": "public",
          "site_admin": false
        },
        "name": "Claude",
        "description": "Run Claude Code from your GitHub Pull Requests and Issues to respond to reviewer feedback, fix CI errors, or modify code, turning it into a virtual teammate that works alongside your development pipelines.\r\n\r\nThis is built on the publicly available Claude Code SDK.",
        "external_url": "https://anthropic.com/claude-code",
        "html_url": "https://github.com/apps/claude",
        "created_at": "2025-04-30T17:54:24Z",
        "updated_at": "2026-04-20T23:41:22Z",
        "permissions": {
          "actions": "read",
          "checks": "write",
          "contents": "write",
          "discussions": "write",
          "issues": "write",
          "metadata": "read",
          "pull_requests": "write",
          "repository_hooks": "write",
          "workflows": "write"
        },
        "events": [
          "check_run",
          "check_suite",
          "commit_comment",
          "discussion",
          "discussion_comment",
          "issues",
          "issue_comment",
          "merge_queue_entry",
          "pull_request",
          "pull_request_review",
          "pull_request_review_comment",
          "push",
          "release",
          "repository_dispatch",
          "sub_issues",
          "workflow_dispatch",
          "workflow_job",
          "workflow_run"
        ]
      },
      "state_reason": "completed",
      "pinned_comment": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25230996409,
    "node_id": "REFE_lADOSNUxQM8AAAABBdqfyc8AAAAF3-JzuQ",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25230996409",
    "actor": {
      "login": "Luis85",
      "id": 3923861,
      "node_id": "MDQ6VXNlcjM5MjM4NjE=",
      "avatar_url": "https://avatars.githubusercontent.com/u/3923861?v=4",
      "gravatar_id": "",
      "url": "https://api.github.com/users/Luis85",
      "html_url": "https://github.com/Luis85",
      "followers_url": "https://api.github.com/users/Luis85/followers",
      "following_url": "https://api.github.com/users/Luis85/following{/other_user}",
      "gists_url": "https://api.github.com/users/Luis85/gists{/gist_id}",
      "starred_url": "https://api.github.com/users/Luis85/starred{/owner}{/repo}",
      "subscriptions_url": "https://api.github.com/users/Luis85/subscriptions",
      "organizations_url": "https://api.github.com/users/Luis85/orgs",
      "repos_url": "https://api.github.com/users/Luis85/repos",
      "events_url": "https://api.github.com/users/Luis85/events{/privacy}",
      "received_events_url": "https://api.github.com/users/Luis85/received_events",
      "type": "User",
      "user_view_type": "public",
      "site_admin": false
    },
    "event": "referenced",
    "commit_id": "9a3f08717b9772e927eb914dab0907832eced289",
    "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/9a3f08717b9772e927eb914dab0907832eced289",
    "created_at": "2026-05-06T18:21:24Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/317",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/317/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/317/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/317/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/issues/317",
      "id": 4393181129,
      "node_id": "I_kwDOSNUxQM8AAAABBdqfyQ",
      "number": 317,
      "title": "feat: define plugin architecture — slicing, grouping, and organization strategy",
      "user": {
        "login": "Luis85",
        "id": 3923861,
        "node_id": "MDQ6VXNlcjM5MjM4NjE=",
        "avatar_url": "https://avatars.githubusercontent.com/u/3923861?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/Luis85",
        "html_url": "https://github.com/Luis85",
        "followers_url": "https://api.github.com/users/Luis85/followers",
        "following_url": "https://api.github.com/users/Luis85/following{/other_user}",
        "gists_url": "https://api.github.com/users/Luis85/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/Luis85/starred{/owner}{/repo}",
        "subscriptions_url": "https://api.github.com/users/Luis85/subscriptions",
        "organizations_url": "https://api.github.com/users/Luis85/orgs",
        "repos_url": "https://api.github.com/users/Luis85/repos",
        "events_url": "https://api.github.com/users/Luis85/events{/privacy}",
        "received_events_url": "https://api.github.com/users/Luis85/received_events",
        "type": "User",
        "user_view_type": "public",
        "site_admin": false
      },
      "labels": [
        {
          "id": 10872090151,
          "node_id": "LA_kwDOSNUxQM8AAAACiAbuJw",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap:v3",
          "name": "roadmap:v3",
          "color": "22d3ee",
          "default": false,
          "description": "V3 runtime observability milestone — structured logs, transitions, quality-gate hooks"
        },
        {
          "id": 10881203496,
          "node_id": "LA_kwDOSNUxQM8AAAACiJH9KA",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/exploration",
          "name": "exploration",
          "color": "ededed",
          "default": false,
          "description": null
        },
        {
          "id": 10881203499,
          "node_id": "LA_kwDOSNUxQM8AAAACiJH9Kw",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/architecture",
          "name": "architecture",
          "color": "ededed",
          "default": false,
          "description": null
        }
      ],
      "state": "closed",
      "locked": false,
      "assignees": [],
      "milestone": null,
      "comments": 1,
      "created_at": "2026-05-06T17:18:37Z",
      "updated_at": "2026-05-08T09:26:32Z",
      "closed_at": "2026-05-08T09:26:32Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "sub_issues_summary": {
        "total": 0,
        "completed": 0,
        "percent_completed": 0
      },
      "issue_dependencies_summary": {
        "blocked_by": 0,
        "total_blocked_by": 0,
        "blocking": 0,
        "total_blocking": 0
      },
      "body": "## Context\n\nThe AI tooling ecosystem is converging on a three-layer stack:\n\n```\n┌────────────────────────────┐\n│ Agents                     │  Claude / Cursor / Codex\n└────────────┬───────────────┘\n             │ MCP\n┌────────────▼───────────────┐\n│ Capability Layer           │  tools / resources / prompts\n└────────────┬───────────────┘\n             │\n┌────────────▼───────────────┐\n│ Plugins / Integrations     │  git, workflows, domains, etc.\n└────────────────────────────┘\n```\n\n- **Agents** — reason, plan, orchestrate\n- **MCP** — standardizes the protocol between agents and capabilities\n- **Plugins** — domain-specific capability providers\n\nA separate issue already covers the MCP layer. This issue covers **plugins** — the capability providers that MCP exposes to agents.\n\n---\n\n## Problem\n\nThe current Specorator capability layer (skills, agents, commands, operational bots) is modular by design, but it lacks explicit plugin contracts:\n\n- No manifests or structured schemas\n- No versioning per capability unit\n- No discoverability surface (no registry)\n- No MCP exposure path\n- No third-party extensibility model\n\nAs the ecosystem matures, this becomes a bottleneck. Without plugin contracts, Specorator can't be consumed as a capability provider by external agents, can't version capabilities independently, and can't build a plugin marketplace or registry.\n\n---\n\n## Current Capability Map\n\nExploration of the codebase reveals four existing \"capability layers\" that map directly to plugin categories:\n\n| Current Layer | Count | Format | Plugin Category |\n|---|---|---|---|\n| `.claude/skills/` | 35 skills | `SKILL.md` + orchestration steps | **Semantic / Agent Plugins** |\n| `.claude/agents/` | 36 agents | `role.md` with YAML frontmatter | **Role / Runtime Plugins** |\n| `.claude/commands/` | 40+ commands | `command.md` with slash routing | **Command / Workflow Plugins** |\n| `agents/operational/` | 6 bots | `PROMPT.md` + `README.md` | **Scheduled / Infrastructure Plugins** |\n\nThe structure is already loosely modular — skills, agents, and commands are coupled only via file-path contracts and YAML metadata. What's missing is the **explicit contract layer** that makes them discoverable, versionable, and MCP-exportable.\n\n---\n\n## Three Plugin Categories\n\n### 1. Agent Plugins (Semantic Capabilities)\nDomain-specific capabilities that agents invoke. These are the current **skills** and **agents**.\n\nExamples from current codebase:\n- `tdd-cycle` — red → green → refactor loop\n- `discovery-sprint` — 5-phase ideation\n- `grill` — requirement interrogation\n- `architecture-reviewer` — critic agent\n- `tracer-bullet` — vertical slice decomposition\n\n### 2. Workflow Plugins (Track Conductors)\nCommand namespaces and track orchestrators. These are the current **commands** and **conductor skills**.\n\nExamples from current codebase:\n- `spec-lifecycle` — `/spec:idea` → `/spec:retro` (Stages 1–11)\n- `discovery-track` — `/discovery:start` → `/discovery:handoff`\n- `sales-cycle` — `/sales:qualify` → `/sales:order`\n- `quality-assurance` — `/quality:start` → `/quality:improve`\n\n### 3. Infrastructure Plugins (Runtime Integrations)\nScheduled routines and system integrations. These are the current **operational bots** and **scripts**.\n\nExamples from current codebase:\n- `review-bot` — daily adversarial code review\n- `docs-review-bot` — docs drift detection\n- `dep-triage-bot` — dependency update triage\n- `actions-bump-bot` — GitHub Actions version bumping\n\n---\n\n## Should We Refactor?\n\n### Findings\n\n**Current state strengths:**\n- Markdown + YAML frontmatter is fork-friendly and editable without compilation\n- Track taxonomy already frozen in [ADR-0026](../docs/adr/0026-freeze-v1-workflow-track-taxonomy.md) — stable grouping exists\n- Skills, agents, and commands are already single-responsibility — easy to wrap\n\n**Current state gaps:**\n- No manifest standard → no external discoverability\n- No schema per capability → no MCP tool export\n- No versioning per unit → can't pin capability versions\n- No install/registry mechanism → hard to extend or share\n\n**Recommendation: Phased additive approach**\n\nDo NOT replace the Markdown structure. Add plugin manifests and schemas **on top** of existing files. The existing `.claude/` structure stays unchanged — plugins are a grouping + contract layer above it.\n\n> The key insight: we're not changing how Specorator works internally. We're exposing what it already does as a structured, discoverable, versionable capability surface.\n\n---\n\n## Proposed Plugin Grouping (12 Plugin Groups)\n\nGroup by track — mirroring the frozen track taxonomy in ADR-0026:\n\n```\nplugins/\n├── core-lifecycle/        # spec:idea → spec:retro (Stages 1–11)\n│                          # Agents: analyst, pm, ux/ui-designer, architect,\n│                          #         planner, dev, qa, reviewer, release-manager,\n│                          #         sre, retrospective\n│                          # Skills: tdd-cycle, tracer-bullet, design-twice, grill\n│\n├── discovery/             # Discovery Track (5 phases)\n│                          # Agents: facilitator, product-strategist, user-researcher,\n│                          #         game-designer, divergent-thinker, critic, prototyper\n│\n├── sales-cycle/           # Sales Cycle (qualify → order)\n│                          # Agents: sales-qualifier, scoping-facilitator,\n│                          #         estimator, proposal-writer\n│\n├── quality-assurance/     # QA Track (plan → improve)\n│                          # Skills: quality-assurance, quality-metrics\n│\n├── project-management/    # Project Manager Track (P3.Express)\n│                          # Agents: project-manager, project-reviewer, project-scaffolder\n│                          # Skills: project-run, project-review, project-scaffolding\n│\n├── roadmap-management/    # Roadmap Track\n│                          # Agents: roadmap-manager\n│                          # Skills: roadmap-management\n│\n├── portfolio/             # Portfolio Track (P5 Express)\n│                          # Agents: portfolio-manager\n│                          # Skills: portfolio-track\n│\n├── design/                # Design Track\n│                          # Agents: design-lead, ux-designer, ui-designer,\n│                          #         brand-reviewer, product-page-designer\n│                          # Skills: design-twice, specorator-design, product-page\n│\n├── issue-workflows/       # Issue breakdown + draft\n│                          # Agents: issue-breakdown, issue-draft\n│                          # Skills: issue-breakdown, issue-draft, issue-pr-sync\n│\n├── template-improvement/  # Specorator self-improvement\n│                          # Skills: specorator-improvement\n│\n├── knowledge-management/  # Glossary, ADRs, domain context\n│                          # Skills: new-glossary-entry, new-adr, record-decision,\n│                          #         domain-context, arc42-baseline\n│\n└── developer-tools/       # Operational utilities\n                           # Skills: verify, tdd-cycle, tracer-bullet, grill,\n                           #         review-fix, token-budget-review\n                           # Bots: review-bot, docs-review-bot, plan-recon-bot,\n                           #       dep-triage-bot, actions-bump-bot\n```\n\n---\n\n## Plugin Manifest Standard\n\nEach plugin folder follows this structure:\n\n```\nplugins/<name>/\n├── manifest.md      # human-readable: name, version, capabilities, inputs, outputs, quality_gates\n├── schema.json      # machine-readable: structured capability schema for MCP tool export\n├── agents/          # relevant .claude/agents/ entries (reference, not copy)\n├── skills/          # relevant .claude/skills/ entries (reference, not copy)\n├── commands/        # relevant .claude/commands/ entries (reference, not copy)\n├── templates/       # relevant templates/ entries\n└── tests/           # plugin-level integration tests\n```\n\n**Example `manifest.md` (YAML frontmatter):**\n\n```yaml\n---\nname: core-lifecycle\nversion: 1.0.0\ndescription: Full 11-stage spec-driven development workflow (Specorator lifecycle)\ncapabilities:\n  - spec:idea\n  - spec:research\n  - spec:requirements\n  - spec:design\n  - spec:specify\n  - spec:tasks\n  - spec:implement\n  - spec:test\n  - spec:review\n  - spec:release\n  - spec:retro\ninputs:\n  - feature-brief or chosen-brief.md\noutputs:\n  - specs/<slug>/ (all stage artifacts)\nquality_gates:\n  - EARS notation for requirements\n  - traceability matrix complete before review\n  - retrospective mandatory\nmcp_tools:\n  - name: run_spec_stage\n    description: Execute a named Specorator spec stage\n    inputs: [stage, feature_slug]\n---\n```\n\n---\n\n## MCP Integration Path\n\nOnce plugins have `schema.json`, a Specorator MCP Server can:\n\n1. Read all `plugins/*/schema.json` at startup\n2. Register each capability as an MCP tool or resource\n3. Route MCP tool calls to the correct plugin handler\n\n```\nPlugin schema.json\n    → Specorator MCP Server\n        → any MCP-compatible agent (Claude, Cursor, Codex, custom)\n```\n\nThis gives Specorator a **universal integration surface** without changing how it works internally.\n\n---\n\n## Implications\n\n| Dimension | Assessment |\n|---|---|\n| **Risk** | Low — additive only, existing `.claude/` structure unchanged |\n| **Effort** | Medium — writing 12 manifests + grouping 40+ capabilities |\n| **Value** | High — unlocks MCP exposure, versioning, third-party extensibility |\n| **Constraint** | ADR-0026 freezes track taxonomy — plugin grouping must mirror existing tracks |\n| **Dependency** | MCP issue (separate) provides the transport layer |\n\n---\n\n## Proposed Solution: 3 Phases\n\n### Phase 1 — Manifest Standard (ADR + Spec)\n- Write an ADR proposing the plugin manifest format\n- Define `manifest.md` and `schema.json` schemas\n- Write manifests for 2–3 existing skills as proof of concept\n- **Output:** ADR + 2–3 manifest files + `plugins/README.md`\n\n### Phase 2 — Plugin Grouping\n- Create `plugins/` directory at repo root\n- Group all 35 skills, 36 agents, 40+ commands, 6 bots into 12 plugin folders\n- Write `manifest.md` + `schema.json` per plugin group\n- Update `docs/sink.md` and `AGENTS.md` to reference plugin layer\n- **Output:** `plugins/` directory fully populated\n\n### Phase 3 — MCP Server\n- Build `src/mcp-server.ts` that reads `plugins/*/schema.json`\n- Register capabilities as MCP tools/resources\n- Add MCP server config to `package.json` scripts\n- **Output:** `@luis85/specorator-mcp` package or bundled MCP server\n\n---\n\n## Open Questions\n\n- [ ] Should `plugins/` be a top-level directory or live inside `.claude/`? (Top-level suggests external facing; `.claude/` suggests Claude-only)\n- [ ] Should manifests use YAML frontmatter in `manifest.md` or a separate `manifest.json`? (Markdown is more readable; JSON is more machine-friendly — both?)\n- [ ] Should the MCP server be a separate npm package (`@luis85/specorator-mcp`) or bundled in the main package?\n- [ ] Does Phase 1 require an ADR before any files are created? (Probably yes — plugin contract is an architectural decision)\n- [ ] Should `caveman-*` utilities be a plugin or stay as standalone skills? (Low-value plugin; maybe just skip grouping)\n- [ ] How do we handle the `_shared/` skill assets that span multiple plugins?\n\n---\n\n## References\n\n- [ADR-0026: Freeze v1 workflow track taxonomy](../docs/adr/0026-freeze-v1-workflow-track-taxonomy.md) — plugin groups must mirror these tracks\n- [docs/specorator.md](../docs/specorator.md) — full workflow definition\n- [.claude/skills/README.md](../.claude/skills/README.md) — current skills catalog\n- [AGENTS.md](../AGENTS.md) — agent class table\n- MCP issue (separate) — transport layer for capability exposure",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/317/reactions",
        "total_count": 0,
        "+1": 0,
        "-1": 0,
        "laugh": 0,
        "hooray": 0,
        "confused": 0,
        "heart": 0,
        "rocket": 0,
        "eyes": 0
      },
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/317/timeline",
      "performed_via_github_app": {
        "id": 1236702,
        "client_id": "Iv23liqTIFEtdIu6Vn1r",
        "slug": "claude",
        "node_id": "A_kwHOBIuudM4AEt7e",
        "owner": {
          "login": "anthropics",
          "id": 76263028,
          "node_id": "MDEyOk9yZ2FuaXphdGlvbjc2MjYzMDI4",
          "avatar_url": "https://avatars.githubusercontent.com/u/76263028?v=4",
          "gravatar_id": "",
          "url": "https://api.github.com/users/anthropics",
          "html_url": "https://github.com/anthropics",
          "followers_url": "https://api.github.com/users/anthropics/followers",
          "following_url": "https://api.github.com/users/anthropics/following{/other_user}",
          "gists_url": "https://api.github.com/users/anthropics/gists{/gist_id}",
          "starred_url": "https://api.github.com/users/anthropics/starred{/owner}{/repo}",
          "subscriptions_url": "https://api.github.com/users/anthropics/subscriptions",
          "organizations_url": "https://api.github.com/users/anthropics/orgs",
          "repos_url": "https://api.github.com/users/anthropics/repos",
          "events_url": "https://api.github.com/users/anthropics/events{/privacy}",
          "received_events_url": "https://api.github.com/users/anthropics/received_events",
          "type": "Organization",
          "user_view_type": "public",
          "site_admin": false
        },
        "name": "Claude",
        "description": "Run Claude Code from your GitHub Pull Requests and Issues to respond to reviewer feedback, fix CI errors, or modify code, turning it into a virtual teammate that works alongside your development pipelines.\r\n\r\nThis is built on the publicly available Claude Code SDK.",
        "external_url": "https://anthropic.com/claude-code",
        "html_url": "https://github.com/apps/claude",
        "created_at": "2025-04-30T17:54:24Z",
        "updated_at": "2026-04-20T23:41:22Z",
        "permissions": {
          "actions": "read",
          "checks": "write",
          "contents": "write",
          "discussions": "write",
          "issues": "write",
          "metadata": "read",
          "pull_requests": "write",
          "repository_hooks": "write",
          "workflows": "write"
        },
        "events": [
          "check_run",
          "check_suite",
          "commit_comment",
          "discussion",
          "discussion_comment",
          "issues",
          "issue_comment",
          "merge_queue_entry",
          "pull_request",
          "pull_request_review",
          "pull_request_review_comment",
          "push",
          "release",
          "repository_dispatch",
          "sub_issues",
          "workflow_dispatch",
          "workflow_job",
          "workflow_run"
        ]
      },
      "state_reason": "completed",
      "pinned_comment": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25229304615,
    "node_id": "LE_lADOSNUxQM8AAAABBdqfyc8AAAAF38ijJw",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25229304615",
    "actor": {
      "login": "Luis85",
      "id": 3923861,
      "node_id": "MDQ6VXNlcjM5MjM4NjE=",
      "avatar_url": "https://avatars.githubusercontent.com/u/3923861?v=4",
      "gravatar_id": "",
      "url": "https://api.github.com/users/Luis85",
      "html_url": "https://github.com/Luis85",
      "followers_url": "https://api.github.com/users/Luis85/followers",
      "following_url": "https://api.github.com/users/Luis85/following{/other_user}",
      "gists_url": "https://api.github.com/users/Luis85/gists{/gist_id}",
      "starred_url": "https://api.github.com/users/Luis85/starred{/owner}{/repo}",
      "subscriptions_url": "https://api.github.com/users/Luis85/subscriptions",
      "organizations_url": "https://api.github.com/users/Luis85/orgs",
      "repos_url": "https://api.github.com/users/Luis85/repos",
      "events_url": "https://api.github.com/users/Luis85/events{/privacy}",
      "received_events_url": "https://api.github.com/users/Luis85/received_events",
      "type": "User",
      "user_view_type": "public",
      "site_admin": false
    },
    "event": "labeled",
    "commit_id": null,
    "commit_url": null,
    "created_at": "2026-05-06T17:26:42Z",
    "label": {
      "name": "roadmap:v3",
      "color": "22d3ee"
    },
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/317",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/317/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/317/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/317/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/issues/317",
      "id": 4393181129,
      "node_id": "I_kwDOSNUxQM8AAAABBdqfyQ",
      "number": 317,
      "title": "feat: define plugin architecture — slicing, grouping, and organization strategy",
      "user": {
        "login": "Luis85",
        "id": 3923861,
        "node_id": "MDQ6VXNlcjM5MjM4NjE=",
        "avatar_url": "https://avatars.githubusercontent.com/u/3923861?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/Luis85",
        "html_url": "https://github.com/Luis85",
        "followers_url": "https://api.github.com/users/Luis85/followers",
        "following_url": "https://api.github.com/users/Luis85/following{/other_user}",
        "gists_url": "https://api.github.com/users/Luis85/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/Luis85/starred{/owner}{/repo}",
        "subscriptions_url": "https://api.github.com/users/Luis85/subscriptions",
        "organizations_url": "https://api.github.com/users/Luis85/orgs",
        "repos_url": "https://api.github.com/users/Luis85/repos",
        "events_url": "https://api.github.com/users/Luis85/events{/privacy}",
        "received_events_url": "https://api.github.com/users/Luis85/received_events",
        "type": "User",
        "user_view_type": "public",
        "site_admin": false
      },
      "labels": [
        {
          "id": 10872090151,
          "node_id": "LA_kwDOSNUxQM8AAAACiAbuJw",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap:v3",
          "name": "roadmap:v3",
          "color": "22d3ee",
          "default": false,
          "description": "V3 runtime observability milestone — structured logs, transitions, quality-gate hooks"
        },
        {
          "id": 10881203496,
          "node_id": "LA_kwDOSNUxQM8AAAACiJH9KA",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/exploration",
          "name": "exploration",
          "color": "ededed",
          "default": false,
          "description": null
        },
        {
          "id": 10881203499,
          "node_id": "LA_kwDOSNUxQM8AAAACiJH9Kw",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/architecture",
          "name": "architecture",
          "color": "ededed",
          "default": false,
          "description": null
        }
      ],
      "state": "closed",
      "locked": false,
      "assignees": [],
      "milestone": null,
      "comments": 1,
      "created_at": "2026-05-06T17:18:37Z",
      "updated_at": "2026-05-08T09:26:32Z",
      "closed_at": "2026-05-08T09:26:32Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "sub_issues_summary": {
        "total": 0,
        "completed": 0,
        "percent_completed": 0
      },
      "issue_dependencies_summary": {
        "blocked_by": 0,
        "total_blocked_by": 0,
        "blocking": 0,
        "total_blocking": 0
      },
      "body": "## Context\n\nThe AI tooling ecosystem is converging on a three-layer stack:\n\n```\n┌────────────────────────────┐\n│ Agents                     │  Claude / Cursor / Codex\n└────────────┬───────────────┘\n             │ MCP\n┌────────────▼───────────────┐\n│ Capability Layer           │  tools / resources / prompts\n└────────────┬───────────────┘\n             │\n┌────────────▼───────────────┐\n│ Plugins / Integrations     │  git, workflows, domains, etc.\n└────────────────────────────┘\n```\n\n- **Agents** — reason, plan, orchestrate\n- **MCP** — standardizes the protocol between agents and capabilities\n- **Plugins** — domain-specific capability providers\n\nA separate issue already covers the MCP layer. This issue covers **plugins** — the capability providers that MCP exposes to agents.\n\n---\n\n## Problem\n\nThe current Specorator capability layer (skills, agents, commands, operational bots) is modular by design, but it lacks explicit plugin contracts:\n\n- No manifests or structured schemas\n- No versioning per capability unit\n- No discoverability surface (no registry)\n- No MCP exposure path\n- No third-party extensibility model\n\nAs the ecosystem matures, this becomes a bottleneck. Without plugin contracts, Specorator can't be consumed as a capability provider by external agents, can't version capabilities independently, and can't build a plugin marketplace or registry.\n\n---\n\n## Current Capability Map\n\nExploration of the codebase reveals four existing \"capability layers\" that map directly to plugin categories:\n\n| Current Layer | Count | Format | Plugin Category |\n|---|---|---|---|\n| `.claude/skills/` | 35 skills | `SKILL.md` + orchestration steps | **Semantic / Agent Plugins** |\n| `.claude/agents/` | 36 agents | `role.md` with YAML frontmatter | **Role / Runtime Plugins** |\n| `.claude/commands/` | 40+ commands | `command.md` with slash routing | **Command / Workflow Plugins** |\n| `agents/operational/` | 6 bots | `PROMPT.md` + `README.md` | **Scheduled / Infrastructure Plugins** |\n\nThe structure is already loosely modular — skills, agents, and commands are coupled only via file-path contracts and YAML metadata. What's missing is the **explicit contract layer** that makes them discoverable, versionable, and MCP-exportable.\n\n---\n\n## Three Plugin Categories\n\n### 1. Agent Plugins (Semantic Capabilities)\nDomain-specific capabilities that agents invoke. These are the current **skills** and **agents**.\n\nExamples from current codebase:\n- `tdd-cycle` — red → green → refactor loop\n- `discovery-sprint` — 5-phase ideation\n- `grill` — requirement interrogation\n- `architecture-reviewer` — critic agent\n- `tracer-bullet` — vertical slice decomposition\n\n### 2. Workflow Plugins (Track Conductors)\nCommand namespaces and track orchestrators. These are the current **commands** and **conductor skills**.\n\nExamples from current codebase:\n- `spec-lifecycle` — `/spec:idea` → `/spec:retro` (Stages 1–11)\n- `discovery-track` — `/discovery:start` → `/discovery:handoff`\n- `sales-cycle` — `/sales:qualify` → `/sales:order`\n- `quality-assurance` — `/quality:start` → `/quality:improve`\n\n### 3. Infrastructure Plugins (Runtime Integrations)\nScheduled routines and system integrations. These are the current **operational bots** and **scripts**.\n\nExamples from current codebase:\n- `review-bot` — daily adversarial code review\n- `docs-review-bot` — docs drift detection\n- `dep-triage-bot` — dependency update triage\n- `actions-bump-bot` — GitHub Actions version bumping\n\n---\n\n## Should We Refactor?\n\n### Findings\n\n**Current state strengths:**\n- Markdown + YAML frontmatter is fork-friendly and editable without compilation\n- Track taxonomy already frozen in [ADR-0026](../docs/adr/0026-freeze-v1-workflow-track-taxonomy.md) — stable grouping exists\n- Skills, agents, and commands are already single-responsibility — easy to wrap\n\n**Current state gaps:**\n- No manifest standard → no external discoverability\n- No schema per capability → no MCP tool export\n- No versioning per unit → can't pin capability versions\n- No install/registry mechanism → hard to extend or share\n\n**Recommendation: Phased additive approach**\n\nDo NOT replace the Markdown structure. Add plugin manifests and schemas **on top** of existing files. The existing `.claude/` structure stays unchanged — plugins are a grouping + contract layer above it.\n\n> The key insight: we're not changing how Specorator works internally. We're exposing what it already does as a structured, discoverable, versionable capability surface.\n\n---\n\n## Proposed Plugin Grouping (12 Plugin Groups)\n\nGroup by track — mirroring the frozen track taxonomy in ADR-0026:\n\n```\nplugins/\n├── core-lifecycle/        # spec:idea → spec:retro (Stages 1–11)\n│                          # Agents: analyst, pm, ux/ui-designer, architect,\n│                          #         planner, dev, qa, reviewer, release-manager,\n│                          #         sre, retrospective\n│                          # Skills: tdd-cycle, tracer-bullet, design-twice, grill\n│\n├── discovery/             # Discovery Track (5 phases)\n│                          # Agents: facilitator, product-strategist, user-researcher,\n│                          #         game-designer, divergent-thinker, critic, prototyper\n│\n├── sales-cycle/           # Sales Cycle (qualify → order)\n│                          # Agents: sales-qualifier, scoping-facilitator,\n│                          #         estimator, proposal-writer\n│\n├── quality-assurance/     # QA Track (plan → improve)\n│                          # Skills: quality-assurance, quality-metrics\n│\n├── project-management/    # Project Manager Track (P3.Express)\n│                          # Agents: project-manager, project-reviewer, project-scaffolder\n│                          # Skills: project-run, project-review, project-scaffolding\n│\n├── roadmap-management/    # Roadmap Track\n│                          # Agents: roadmap-manager\n│                          # Skills: roadmap-management\n│\n├── portfolio/             # Portfolio Track (P5 Express)\n│                          # Agents: portfolio-manager\n│                          # Skills: portfolio-track\n│\n├── design/                # Design Track\n│                          # Agents: design-lead, ux-designer, ui-designer,\n│                          #         brand-reviewer, product-page-designer\n│                          # Skills: design-twice, specorator-design, product-page\n│\n├── issue-workflows/       # Issue breakdown + draft\n│                          # Agents: issue-breakdown, issue-draft\n│                          # Skills: issue-breakdown, issue-draft, issue-pr-sync\n│\n├── template-improvement/  # Specorator self-improvement\n│                          # Skills: specorator-improvement\n│\n├── knowledge-management/  # Glossary, ADRs, domain context\n│                          # Skills: new-glossary-entry, new-adr, record-decision,\n│                          #         domain-context, arc42-baseline\n│\n└── developer-tools/       # Operational utilities\n                           # Skills: verify, tdd-cycle, tracer-bullet, grill,\n                           #         review-fix, token-budget-review\n                           # Bots: review-bot, docs-review-bot, plan-recon-bot,\n                           #       dep-triage-bot, actions-bump-bot\n```\n\n---\n\n## Plugin Manifest Standard\n\nEach plugin folder follows this structure:\n\n```\nplugins/<name>/\n├── manifest.md      # human-readable: name, version, capabilities, inputs, outputs, quality_gates\n├── schema.json      # machine-readable: structured capability schema for MCP tool export\n├── agents/          # relevant .claude/agents/ entries (reference, not copy)\n├── skills/          # relevant .claude/skills/ entries (reference, not copy)\n├── commands/        # relevant .claude/commands/ entries (reference, not copy)\n├── templates/       # relevant templates/ entries\n└── tests/           # plugin-level integration tests\n```\n\n**Example `manifest.md` (YAML frontmatter):**\n\n```yaml\n---\nname: core-lifecycle\nversion: 1.0.0\ndescription: Full 11-stage spec-driven development workflow (Specorator lifecycle)\ncapabilities:\n  - spec:idea\n  - spec:research\n  - spec:requirements\n  - spec:design\n  - spec:specify\n  - spec:tasks\n  - spec:implement\n  - spec:test\n  - spec:review\n  - spec:release\n  - spec:retro\ninputs:\n  - feature-brief or chosen-brief.md\noutputs:\n  - specs/<slug>/ (all stage artifacts)\nquality_gates:\n  - EARS notation for requirements\n  - traceability matrix complete before review\n  - retrospective mandatory\nmcp_tools:\n  - name: run_spec_stage\n    description: Execute a named Specorator spec stage\n    inputs: [stage, feature_slug]\n---\n```\n\n---\n\n## MCP Integration Path\n\nOnce plugins have `schema.json`, a Specorator MCP Server can:\n\n1. Read all `plugins/*/schema.json` at startup\n2. Register each capability as an MCP tool or resource\n3. Route MCP tool calls to the correct plugin handler\n\n```\nPlugin schema.json\n    → Specorator MCP Server\n        → any MCP-compatible agent (Claude, Cursor, Codex, custom)\n```\n\nThis gives Specorator a **universal integration surface** without changing how it works internally.\n\n---\n\n## Implications\n\n| Dimension | Assessment |\n|---|---|\n| **Risk** | Low — additive only, existing `.claude/` structure unchanged |\n| **Effort** | Medium — writing 12 manifests + grouping 40+ capabilities |\n| **Value** | High — unlocks MCP exposure, versioning, third-party extensibility |\n| **Constraint** | ADR-0026 freezes track taxonomy — plugin grouping must mirror existing tracks |\n| **Dependency** | MCP issue (separate) provides the transport layer |\n\n---\n\n## Proposed Solution: 3 Phases\n\n### Phase 1 — Manifest Standard (ADR + Spec)\n- Write an ADR proposing the plugin manifest format\n- Define `manifest.md` and `schema.json` schemas\n- Write manifests for 2–3 existing skills as proof of concept\n- **Output:** ADR + 2–3 manifest files + `plugins/README.md`\n\n### Phase 2 — Plugin Grouping\n- Create `plugins/` directory at repo root\n- Group all 35 skills, 36 agents, 40+ commands, 6 bots into 12 plugin folders\n- Write `manifest.md` + `schema.json` per plugin group\n- Update `docs/sink.md` and `AGENTS.md` to reference plugin layer\n- **Output:** `plugins/` directory fully populated\n\n### Phase 3 — MCP Server\n- Build `src/mcp-server.ts` that reads `plugins/*/schema.json`\n- Register capabilities as MCP tools/resources\n- Add MCP server config to `package.json` scripts\n- **Output:** `@luis85/specorator-mcp` package or bundled MCP server\n\n---\n\n## Open Questions\n\n- [ ] Should `plugins/` be a top-level directory or live inside `.claude/`? (Top-level suggests external facing; `.claude/` suggests Claude-only)\n- [ ] Should manifests use YAML frontmatter in `manifest.md` or a separate `manifest.json`? (Markdown is more readable; JSON is more machine-friendly — both?)\n- [ ] Should the MCP server be a separate npm package (`@luis85/specorator-mcp`) or bundled in the main package?\n- [ ] Does Phase 1 require an ADR before any files are created? (Probably yes — plugin contract is an architectural decision)\n- [ ] Should `caveman-*` utilities be a plugin or stay as standalone skills? (Low-value plugin; maybe just skip grouping)\n- [ ] How do we handle the `_shared/` skill assets that span multiple plugins?\n\n---\n\n## References\n\n- [ADR-0026: Freeze v1 workflow track taxonomy](../docs/adr/0026-freeze-v1-workflow-track-taxonomy.md) — plugin groups must mirror these tracks\n- [docs/specorator.md](../docs/specorator.md) — full workflow definition\n- [.claude/skills/README.md](../.claude/skills/README.md) — current skills catalog\n- [AGENTS.md](../AGENTS.md) — agent class table\n- MCP issue (separate) — transport layer for capability exposure",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/317/reactions",
        "total_count": 0,
        "+1": 0,
        "-1": 0,
        "laugh": 0,
        "hooray": 0,
        "confused": 0,
        "heart": 0,
        "rocket": 0,
        "eyes": 0
      },
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/317/timeline",
      "performed_via_github_app": {
        "id": 1236702,
        "client_id": "Iv23liqTIFEtdIu6Vn1r",
        "slug": "claude",
        "node_id": "A_kwHOBIuudM4AEt7e",
        "owner": {
          "login": "anthropics",
          "id": 76263028,
          "node_id": "MDEyOk9yZ2FuaXphdGlvbjc2MjYzMDI4",
          "avatar_url": "https://avatars.githubusercontent.com/u/76263028?v=4",
          "gravatar_id": "",
          "url": "https://api.github.com/users/anthropics",
          "html_url": "https://github.com/anthropics",
          "followers_url": "https://api.github.com/users/anthropics/followers",
          "following_url": "https://api.github.com/users/anthropics/following{/other_user}",
          "gists_url": "https://api.github.com/users/anthropics/gists{/gist_id}",
          "starred_url": "https://api.github.com/users/anthropics/starred{/owner}{/repo}",
          "subscriptions_url": "https://api.github.com/users/anthropics/subscriptions",
          "organizations_url": "https://api.github.com/users/anthropics/orgs",
          "repos_url": "https://api.github.com/users/anthropics/repos",
          "events_url": "https://api.github.com/users/anthropics/events{/privacy}",
          "received_events_url": "https://api.github.com/users/anthropics/received_events",
          "type": "Organization",
          "user_view_type": "public",
          "site_admin": false
        },
        "name": "Claude",
        "description": "Run Claude Code from your GitHub Pull Requests and Issues to respond to reviewer feedback, fix CI errors, or modify code, turning it into a virtual teammate that works alongside your development pipelines.\r\n\r\nThis is built on the publicly available Claude Code SDK.",
        "external_url": "https://anthropic.com/claude-code",
        "html_url": "https://github.com/apps/claude",
        "created_at": "2025-04-30T17:54:24Z",
        "updated_at": "2026-04-20T23:41:22Z",
        "permissions": {
          "actions": "read",
          "checks": "write",
          "contents": "write",
          "discussions": "write",
          "issues": "write",
          "metadata": "read",
          "pull_requests": "write",
          "repository_hooks": "write",
          "workflows": "write"
        },
        "events": [
          "check_run",
          "check_suite",
          "commit_comment",
          "discussion",
          "discussion_comment",
          "issues",
          "issue_comment",
          "merge_queue_entry",
          "pull_request",
          "pull_request_review",
          "pull_request_review_comment",
          "push",
          "release",
          "repository_dispatch",
          "sub_issues",
          "workflow_dispatch",
          "workflow_job",
          "workflow_run"
        ]
      },
      "state_reason": "completed",
      "pinned_comment": null
    },
    "performed_via_github_app": {
      "id": 1236702,
      "client_id": "Iv23liqTIFEtdIu6Vn1r",
      "slug": "claude",
      "node_id": "A_kwHOBIuudM4AEt7e",
      "owner": {
        "login": "anthropics",
        "id": 76263028,
        "node_id": "MDEyOk9yZ2FuaXphdGlvbjc2MjYzMDI4",
        "avatar_url": "https://avatars.githubusercontent.com/u/76263028?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/anthropics",
        "html_url": "https://github.com/anthropics",
        "followers_url": "https://api.github.com/users/anthropics/followers",
        "following_url": "https://api.github.com/users/anthropics/following{/other_user}",
        "gists_url": "https://api.github.com/users/anthropics/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/anthropics/starred{/owner}{/repo}",
        "subscriptions_url": "https://api.github.com/users/anthropics/subscriptions",
        "organizations_url": "https://api.github.com/users/anthropics/orgs",
        "repos_url": "https://api.github.com/users/anthropics/repos",
        "events_url": "https://api.github.com/users/anthropics/events{/privacy}",
        "received_events_url": "https://api.github.com/users/anthropics/received_events",
        "type": "Organization",
        "user_view_type": "public",
        "site_admin": false
      },
      "name": "Claude",
      "description": "Run Claude Code from your GitHub Pull Requests and Issues to respond to reviewer feedback, fix CI errors, or modify code, turning it into a virtual teammate that works alongside your development pipelines.\r\n\r\nThis is built on the publicly available Claude Code SDK.",
      "external_url": "https://anthropic.com/claude-code",
      "html_url": "https://github.com/apps/claude",
      "created_at": "2025-04-30T17:54:24Z",
      "updated_at": "2026-04-20T23:41:22Z",
      "permissions": {
        "actions": "read",
        "checks": "write",
        "contents": "write",
        "discussions": "write",
        "issues": "write",
        "metadata": "read",
        "pull_requests": "write",
        "repository_hooks": "write",
        "workflows": "write"
      },
      "events": [
        "check_run",
        "check_suite",
        "commit_comment",
        "discussion",
        "discussion_comment",
        "issues",
        "issue_comment",
        "merge_queue_entry",
        "pull_request",
        "pull_request_review",
        "pull_request_review_comment",
        "push",
        "release",
        "repository_dispatch",
        "sub_issues",
        "workflow_dispatch",
        "workflow_job",
        "workflow_run"
      ]
    }
  },
  {
    "id": 25229059004,
    "node_id": "LE_lADOSNUxQM8AAAABBdqfyc8AAAAF38TjvA",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25229059004",
    "actor": {
      "login": "Luis85",
      "id": 3923861,
      "node_id": "MDQ6VXNlcjM5MjM4NjE=",
      "avatar_url": "https://avatars.githubusercontent.com/u/3923861?v=4",
      "gravatar_id": "",
      "url": "https://api.github.com/users/Luis85",
      "html_url": "https://github.com/Luis85",
      "followers_url": "https://api.github.com/users/Luis85/followers",
      "following_url": "https://api.github.com/users/Luis85/following{/other_user}",
      "gists_url": "https://api.github.com/users/Luis85/gists{/gist_id}",
      "starred_url": "https://api.github.com/users/Luis85/starred{/owner}{/repo}",
      "subscriptions_url": "https://api.github.com/users/Luis85/subscriptions",
      "organizations_url": "https://api.github.com/users/Luis85/orgs",
      "repos_url": "https://api.github.com/users/Luis85/repos",
      "events_url": "https://api.github.com/users/Luis85/events{/privacy}",
      "received_events_url": "https://api.github.com/users/Luis85/received_events",
      "type": "User",
      "user_view_type": "public",
      "site_admin": false
    },
    "event": "labeled",
    "commit_id": null,
    "commit_url": null,
    "created_at": "2026-05-06T17:18:39Z",
    "label": {
      "name": "architecture",
      "color": "ededed"
    },
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/317",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/317/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/317/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/317/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/issues/317",
      "id": 4393181129,
      "node_id": "I_kwDOSNUxQM8AAAABBdqfyQ",
      "number": 317,
      "title": "feat: define plugin architecture — slicing, grouping, and organization strategy",
      "user": {
        "login": "Luis85",
        "id": 3923861,
        "node_id": "MDQ6VXNlcjM5MjM4NjE=",
        "avatar_url": "https://avatars.githubusercontent.com/u/3923861?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/Luis85",
        "html_url": "https://github.com/Luis85",
        "followers_url": "https://api.github.com/users/Luis85/followers",
        "following_url": "https://api.github.com/users/Luis85/following{/other_user}",
        "gists_url": "https://api.github.com/users/Luis85/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/Luis85/starred{/owner}{/repo}",
        "subscriptions_url": "https://api.github.com/users/Luis85/subscriptions",
        "organizations_url": "https://api.github.com/users/Luis85/orgs",
        "repos_url": "https://api.github.com/users/Luis85/repos",
        "events_url": "https://api.github.com/users/Luis85/events{/privacy}",
        "received_events_url": "https://api.github.com/users/Luis85/received_events",
        "type": "User",
        "user_view_type": "public",
        "site_admin": false
      },
      "labels": [
        {
          "id": 10872090151,
          "node_id": "LA_kwDOSNUxQM8AAAACiAbuJw",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap:v3",
          "name": "roadmap:v3",
          "color": "22d3ee",
          "default": false,
          "description": "V3 runtime observability milestone — structured logs, transitions, quality-gate hooks"
        },
        {
          "id": 10881203496,
          "node_id": "LA_kwDOSNUxQM8AAAACiJH9KA",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/exploration",
          "name": "exploration",
          "color": "ededed",
          "default": false,
          "description": null
        },
        {
          "id": 10881203499,
          "node_id": "LA_kwDOSNUxQM8AAAACiJH9Kw",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/architecture",
          "name": "architecture",
          "color": "ededed",
          "default": false,
          "description": null
        }
      ],
      "state": "closed",
      "locked": false,
      "assignees": [],
      "milestone": null,
      "comments": 1,
      "created_at": "2026-05-06T17:18:37Z",
      "updated_at": "2026-05-08T09:26:32Z",
      "closed_at": "2026-05-08T09:26:32Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "sub_issues_summary": {
        "total": 0,
        "completed": 0,
        "percent_completed": 0
      },
      "issue_dependencies_summary": {
        "blocked_by": 0,
        "total_blocked_by": 0,
        "blocking": 0,
        "total_blocking": 0
      },
      "body": "## Context\n\nThe AI tooling ecosystem is converging on a three-layer stack:\n\n```\n┌────────────────────────────┐\n│ Agents                     │  Claude / Cursor / Codex\n└────────────┬───────────────┘\n             │ MCP\n┌────────────▼───────────────┐\n│ Capability Layer           │  tools / resources / prompts\n└────────────┬───────────────┘\n             │\n┌────────────▼───────────────┐\n│ Plugins / Integrations     │  git, workflows, domains, etc.\n└────────────────────────────┘\n```\n\n- **Agents** — reason, plan, orchestrate\n- **MCP** — standardizes the protocol between agents and capabilities\n- **Plugins** — domain-specific capability providers\n\nA separate issue already covers the MCP layer. This issue covers **plugins** — the capability providers that MCP exposes to agents.\n\n---\n\n## Problem\n\nThe current Specorator capability layer (skills, agents, commands, operational bots) is modular by design, but it lacks explicit plugin contracts:\n\n- No manifests or structured schemas\n- No versioning per capability unit\n- No discoverability surface (no registry)\n- No MCP exposure path\n- No third-party extensibility model\n\nAs the ecosystem matures, this becomes a bottleneck. Without plugin contracts, Specorator can't be consumed as a capability provider by external agents, can't version capabilities independently, and can't build a plugin marketplace or registry.\n\n---\n\n## Current Capability Map\n\nExploration of the codebase reveals four existing \"capability layers\" that map directly to plugin categories:\n\n| Current Layer | Count | Format | Plugin Category |\n|---|---|---|---|\n| `.claude/skills/` | 35 skills | `SKILL.md` + orchestration steps | **Semantic / Agent Plugins** |\n| `.claude/agents/` | 36 agents | `role.md` with YAML frontmatter | **Role / Runtime Plugins** |\n| `.claude/commands/` | 40+ commands | `command.md` with slash routing | **Command / Workflow Plugins** |\n| `agents/operational/` | 6 bots | `PROMPT.md` + `README.md` | **Scheduled / Infrastructure Plugins** |\n\nThe structure is already loosely modular — skills, agents, and commands are coupled only via file-path contracts and YAML metadata. What's missing is the **explicit contract layer** that makes them discoverable, versionable, and MCP-exportable.\n\n---\n\n## Three Plugin Categories\n\n### 1. Agent Plugins (Semantic Capabilities)\nDomain-specific capabilities that agents invoke. These are the current **skills** and **agents**.\n\nExamples from current codebase:\n- `tdd-cycle` — red → green → refactor loop\n- `discovery-sprint` — 5-phase ideation\n- `grill` — requirement interrogation\n- `architecture-reviewer` — critic agent\n- `tracer-bullet` — vertical slice decomposition\n\n### 2. Workflow Plugins (Track Conductors)\nCommand namespaces and track orchestrators. These are the current **commands** and **conductor skills**.\n\nExamples from current codebase:\n- `spec-lifecycle` — `/spec:idea` → `/spec:retro` (Stages 1–11)\n- `discovery-track` — `/discovery:start` → `/discovery:handoff`\n- `sales-cycle` — `/sales:qualify` → `/sales:order`\n- `quality-assurance` — `/quality:start` → `/quality:improve`\n\n### 3. Infrastructure Plugins (Runtime Integrations)\nScheduled routines and system integrations. These are the current **operational bots** and **scripts**.\n\nExamples from current codebase:\n- `review-bot` — daily adversarial code review\n- `docs-review-bot` — docs drift detection\n- `dep-triage-bot` — dependency update triage\n- `actions-bump-bot` — GitHub Actions version bumping\n\n---\n\n## Should We Refactor?\n\n### Findings\n\n**Current state strengths:**\n- Markdown + YAML frontmatter is fork-friendly and editable without compilation\n- Track taxonomy already frozen in [ADR-0026](../docs/adr/0026-freeze-v1-workflow-track-taxonomy.md) — stable grouping exists\n- Skills, agents, and commands are already single-responsibility — easy to wrap\n\n**Current state gaps:**\n- No manifest standard → no external discoverability\n- No schema per capability → no MCP tool export\n- No versioning per unit → can't pin capability versions\n- No install/registry mechanism → hard to extend or share\n\n**Recommendation: Phased additive approach**\n\nDo NOT replace the Markdown structure. Add plugin manifests and schemas **on top** of existing files. The existing `.claude/` structure stays unchanged — plugins are a grouping + contract layer above it.\n\n> The key insight: we're not changing how Specorator works internally. We're exposing what it already does as a structured, discoverable, versionable capability surface.\n\n---\n\n## Proposed Plugin Grouping (12 Plugin Groups)\n\nGroup by track — mirroring the frozen track taxonomy in ADR-0026:\n\n```\nplugins/\n├── core-lifecycle/        # spec:idea → spec:retro (Stages 1–11)\n│                          # Agents: analyst, pm, ux/ui-designer, architect,\n│                          #         planner, dev, qa, reviewer, release-manager,\n│                          #         sre, retrospective\n│                          # Skills: tdd-cycle, tracer-bullet, design-twice, grill\n│\n├── discovery/             # Discovery Track (5 phases)\n│                          # Agents: facilitator, product-strategist, user-researcher,\n│                          #         game-designer, divergent-thinker, critic, prototyper\n│\n├── sales-cycle/           # Sales Cycle (qualify → order)\n│                          # Agents: sales-qualifier, scoping-facilitator,\n│                          #         estimator, proposal-writer\n│\n├── quality-assurance/     # QA Track (plan → improve)\n│                          # Skills: quality-assurance, quality-metrics\n│\n├── project-management/    # Project Manager Track (P3.Express)\n│                          # Agents: project-manager, project-reviewer, project-scaffolder\n│                          # Skills: project-run, project-review, project-scaffolding\n│\n├── roadmap-management/    # Roadmap Track\n│                          # Agents: roadmap-manager\n│                          # Skills: roadmap-management\n│\n├── portfolio/             # Portfolio Track (P5 Express)\n│                          # Agents: portfolio-manager\n│                          # Skills: portfolio-track\n│\n├── design/                # Design Track\n│                          # Agents: design-lead, ux-designer, ui-designer,\n│                          #         brand-reviewer, product-page-designer\n│                          # Skills: design-twice, specorator-design, product-page\n│\n├── issue-workflows/       # Issue breakdown + draft\n│                          # Agents: issue-breakdown, issue-draft\n│                          # Skills: issue-breakdown, issue-draft, issue-pr-sync\n│\n├── template-improvement/  # Specorator self-improvement\n│                          # Skills: specorator-improvement\n│\n├── knowledge-management/  # Glossary, ADRs, domain context\n│                          # Skills: new-glossary-entry, new-adr, record-decision,\n│                          #         domain-context, arc42-baseline\n│\n└── developer-tools/       # Operational utilities\n                           # Skills: verify, tdd-cycle, tracer-bullet, grill,\n                           #         review-fix, token-budget-review\n                           # Bots: review-bot, docs-review-bot, plan-recon-bot,\n                           #       dep-triage-bot, actions-bump-bot\n```\n\n---\n\n## Plugin Manifest Standard\n\nEach plugin folder follows this structure:\n\n```\nplugins/<name>/\n├── manifest.md      # human-readable: name, version, capabilities, inputs, outputs, quality_gates\n├── schema.json      # machine-readable: structured capability schema for MCP tool export\n├── agents/          # relevant .claude/agents/ entries (reference, not copy)\n├── skills/          # relevant .claude/skills/ entries (reference, not copy)\n├── commands/        # relevant .claude/commands/ entries (reference, not copy)\n├── templates/       # relevant templates/ entries\n└── tests/           # plugin-level integration tests\n```\n\n**Example `manifest.md` (YAML frontmatter):**\n\n```yaml\n---\nname: core-lifecycle\nversion: 1.0.0\ndescription: Full 11-stage spec-driven development workflow (Specorator lifecycle)\ncapabilities:\n  - spec:idea\n  - spec:research\n  - spec:requirements\n  - spec:design\n  - spec:specify\n  - spec:tasks\n  - spec:implement\n  - spec:test\n  - spec:review\n  - spec:release\n  - spec:retro\ninputs:\n  - feature-brief or chosen-brief.md\noutputs:\n  - specs/<slug>/ (all stage artifacts)\nquality_gates:\n  - EARS notation for requirements\n  - traceability matrix complete before review\n  - retrospective mandatory\nmcp_tools:\n  - name: run_spec_stage\n    description: Execute a named Specorator spec stage\n    inputs: [stage, feature_slug]\n---\n```\n\n---\n\n## MCP Integration Path\n\nOnce plugins have `schema.json`, a Specorator MCP Server can:\n\n1. Read all `plugins/*/schema.json` at startup\n2. Register each capability as an MCP tool or resource\n3. Route MCP tool calls to the correct plugin handler\n\n```\nPlugin schema.json\n    → Specorator MCP Server\n        → any MCP-compatible agent (Claude, Cursor, Codex, custom)\n```\n\nThis gives Specorator a **universal integration surface** without changing how it works internally.\n\n---\n\n## Implications\n\n| Dimension | Assessment |\n|---|---|\n| **Risk** | Low — additive only, existing `.claude/` structure unchanged |\n| **Effort** | Medium — writing 12 manifests + grouping 40+ capabilities |\n| **Value** | High — unlocks MCP exposure, versioning, third-party extensibility |\n| **Constraint** | ADR-0026 freezes track taxonomy — plugin grouping must mirror existing tracks |\n| **Dependency** | MCP issue (separate) provides the transport layer |\n\n---\n\n## Proposed Solution: 3 Phases\n\n### Phase 1 — Manifest Standard (ADR + Spec)\n- Write an ADR proposing the plugin manifest format\n- Define `manifest.md` and `schema.json` schemas\n- Write manifests for 2–3 existing skills as proof of concept\n- **Output:** ADR + 2–3 manifest files + `plugins/README.md`\n\n### Phase 2 — Plugin Grouping\n- Create `plugins/` directory at repo root\n- Group all 35 skills, 36 agents, 40+ commands, 6 bots into 12 plugin folders\n- Write `manifest.md` + `schema.json` per plugin group\n- Update `docs/sink.md` and `AGENTS.md` to reference plugin layer\n- **Output:** `plugins/` directory fully populated\n\n### Phase 3 — MCP Server\n- Build `src/mcp-server.ts` that reads `plugins/*/schema.json`\n- Register capabilities as MCP tools/resources\n- Add MCP server config to `package.json` scripts\n- **Output:** `@luis85/specorator-mcp` package or bundled MCP server\n\n---\n\n## Open Questions\n\n- [ ] Should `plugins/` be a top-level directory or live inside `.claude/`? (Top-level suggests external facing; `.claude/` suggests Claude-only)\n- [ ] Should manifests use YAML frontmatter in `manifest.md` or a separate `manifest.json`? (Markdown is more readable; JSON is more machine-friendly — both?)\n- [ ] Should the MCP server be a separate npm package (`@luis85/specorator-mcp`) or bundled in the main package?\n- [ ] Does Phase 1 require an ADR before any files are created? (Probably yes — plugin contract is an architectural decision)\n- [ ] Should `caveman-*` utilities be a plugin or stay as standalone skills? (Low-value plugin; maybe just skip grouping)\n- [ ] How do we handle the `_shared/` skill assets that span multiple plugins?\n\n---\n\n## References\n\n- [ADR-0026: Freeze v1 workflow track taxonomy](../docs/adr/0026-freeze-v1-workflow-track-taxonomy.md) — plugin groups must mirror these tracks\n- [docs/specorator.md](../docs/specorator.md) — full workflow definition\n- [.claude/skills/README.md](../.claude/skills/README.md) — current skills catalog\n- [AGENTS.md](../AGENTS.md) — agent class table\n- MCP issue (separate) — transport layer for capability exposure",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/317/reactions",
        "total_count": 0,
        "+1": 0,
        "-1": 0,
        "laugh": 0,
        "hooray": 0,
        "confused": 0,
        "heart": 0,
        "rocket": 0,
        "eyes": 0
      },
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/317/timeline",
      "performed_via_github_app": {
        "id": 1236702,
        "client_id": "Iv23liqTIFEtdIu6Vn1r",
        "slug": "claude",
        "node_id": "A_kwHOBIuudM4AEt7e",
        "owner": {
          "login": "anthropics",
          "id": 76263028,
          "node_id": "MDEyOk9yZ2FuaXphdGlvbjc2MjYzMDI4",
          "avatar_url": "https://avatars.githubusercontent.com/u/76263028?v=4",
          "gravatar_id": "",
          "url": "https://api.github.com/users/anthropics",
          "html_url": "https://github.com/anthropics",
          "followers_url": "https://api.github.com/users/anthropics/followers",
          "following_url": "https://api.github.com/users/anthropics/following{/other_user}",
          "gists_url": "https://api.github.com/users/anthropics/gists{/gist_id}",
          "starred_url": "https://api.github.com/users/anthropics/starred{/owner}{/repo}",
          "subscriptions_url": "https://api.github.com/users/anthropics/subscriptions",
          "organizations_url": "https://api.github.com/users/anthropics/orgs",
          "repos_url": "https://api.github.com/users/anthropics/repos",
          "events_url": "https://api.github.com/users/anthropics/events{/privacy}",
          "received_events_url": "https://api.github.com/users/anthropics/received_events",
          "type": "Organization",
          "user_view_type": "public",
          "site_admin": false
        },
        "name": "Claude",
        "description": "Run Claude Code from your GitHub Pull Requests and Issues to respond to reviewer feedback, fix CI errors, or modify code, turning it into a virtual teammate that works alongside your development pipelines.\r\n\r\nThis is built on the publicly available Claude Code SDK.",
        "external_url": "https://anthropic.com/claude-code",
        "html_url": "https://github.com/apps/claude",
        "created_at": "2025-04-30T17:54:24Z",
        "updated_at": "2026-04-20T23:41:22Z",
        "permissions": {
          "actions": "read",
          "checks": "write",
          "contents": "write",
          "discussions": "write",
          "issues": "write",
          "metadata": "read",
          "pull_requests": "write",
          "repository_hooks": "write",
          "workflows": "write"
        },
        "events": [
          "check_run",
          "check_suite",
          "commit_comment",
          "discussion",
          "discussion_comment",
          "issues",
          "issue_comment",
          "merge_queue_entry",
          "pull_request",
          "pull_request_review",
          "pull_request_review_comment",
          "push",
          "release",
          "repository_dispatch",
          "sub_issues",
          "workflow_dispatch",
          "workflow_job",
          "workflow_run"
        ]
      },
      "state_reason": "completed",
      "pinned_comment": null
    },
    "performed_via_github_app": {
      "id": 1236702,
      "client_id": "Iv23liqTIFEtdIu6Vn1r",
      "slug": "claude",
      "node_id": "A_kwHOBIuudM4AEt7e",
      "owner": {
        "login": "anthropics",
        "id": 76263028,
        "node_id": "MDEyOk9yZ2FuaXphdGlvbjc2MjYzMDI4",
        "avatar_url": "https://avatars.githubusercontent.com/u/76263028?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/anthropics",
        "html_url": "https://github.com/anthropics",
        "followers_url": "https://api.github.com/users/anthropics/followers",
        "following_url": "https://api.github.com/users/anthropics/following{/other_user}",
        "gists_url": "https://api.github.com/users/anthropics/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/anthropics/starred{/owner}{/repo}",
        "subscriptions_url": "https://api.github.com/users/anthropics/subscriptions",
        "organizations_url": "https://api.github.com/users/anthropics/orgs",
        "repos_url": "https://api.github.com/users/anthropics/repos",
        "events_url": "https://api.github.com/users/anthropics/events{/privacy}",
        "received_events_url": "https://api.github.com/users/anthropics/received_events",
        "type": "Organization",
        "user_view_type": "public",
        "site_admin": false
      },
      "name": "Claude",
      "description": "Run Claude Code from your GitHub Pull Requests and Issues to respond to reviewer feedback, fix CI errors, or modify code, turning it into a virtual teammate that works alongside your development pipelines.\r\n\r\nThis is built on the publicly available Claude Code SDK.",
      "external_url": "https://anthropic.com/claude-code",
      "html_url": "https://github.com/apps/claude",
      "created_at": "2025-04-30T17:54:24Z",
      "updated_at": "2026-04-20T23:41:22Z",
      "permissions": {
        "actions": "read",
        "checks": "write",
        "contents": "write",
        "discussions": "write",
        "issues": "write",
        "metadata": "read",
        "pull_requests": "write",
        "repository_hooks": "write",
        "workflows": "write"
      },
      "events": [
        "check_run",
        "check_suite",
        "commit_comment",
        "discussion",
        "discussion_comment",
        "issues",
        "issue_comment",
        "merge_queue_entry",
        "pull_request",
        "pull_request_review",
        "pull_request_review_comment",
        "push",
        "release",
        "repository_dispatch",
        "sub_issues",
        "workflow_dispatch",
        "workflow_job",
        "workflow_run"
      ]
    }
  },
  {
    "id": 25229058916,
    "node_id": "LE_lADOSNUxQM8AAAABBdqfyc8AAAAF38TjZA",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25229058916",
    "actor": {
      "login": "Luis85",
      "id": 3923861,
      "node_id": "MDQ6VXNlcjM5MjM4NjE=",
      "avatar_url": "https://avatars.githubusercontent.com/u/3923861?v=4",
      "gravatar_id": "",
      "url": "https://api.github.com/users/Luis85",
      "html_url": "https://github.com/Luis85",
      "followers_url": "https://api.github.com/users/Luis85/followers",
      "following_url": "https://api.github.com/users/Luis85/following{/other_user}",
      "gists_url": "https://api.github.com/users/Luis85/gists{/gist_id}",
      "starred_url": "https://api.github.com/users/Luis85/starred{/owner}{/repo}",
      "subscriptions_url": "https://api.github.com/users/Luis85/subscriptions",
      "organizations_url": "https://api.github.com/users/Luis85/orgs",
      "repos_url": "https://api.github.com/users/Luis85/repos",
      "events_url": "https://api.github.com/users/Luis85/events{/privacy}",
      "received_events_url": "https://api.github.com/users/Luis85/received_events",
      "type": "User",
      "user_view_type": "public",
      "site_admin": false
    },
    "event": "labeled",
    "commit_id": null,
    "commit_url": null,
    "created_at": "2026-05-06T17:18:39Z",
    "label": {
      "name": "exploration",
      "color": "ededed"
    },
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/317",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/317/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/317/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/317/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/issues/317",
      "id": 4393181129,
      "node_id": "I_kwDOSNUxQM8AAAABBdqfyQ",
      "number": 317,
      "title": "feat: define plugin architecture — slicing, grouping, and organization strategy",
      "user": {
        "login": "Luis85",
        "id": 3923861,
        "node_id": "MDQ6VXNlcjM5MjM4NjE=",
        "avatar_url": "https://avatars.githubusercontent.com/u/3923861?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/Luis85",
        "html_url": "https://github.com/Luis85",
        "followers_url": "https://api.github.com/users/Luis85/followers",
        "following_url": "https://api.github.com/users/Luis85/following{/other_user}",
        "gists_url": "https://api.github.com/users/Luis85/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/Luis85/starred{/owner}{/repo}",
        "subscriptions_url": "https://api.github.com/users/Luis85/subscriptions",
        "organizations_url": "https://api.github.com/users/Luis85/orgs",
        "repos_url": "https://api.github.com/users/Luis85/repos",
        "events_url": "https://api.github.com/users/Luis85/events{/privacy}",
        "received_events_url": "https://api.github.com/users/Luis85/received_events",
        "type": "User",
        "user_view_type": "public",
        "site_admin": false
      },
      "labels": [
        {
          "id": 10872090151,
          "node_id": "LA_kwDOSNUxQM8AAAACiAbuJw",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap:v3",
          "name": "roadmap:v3",
          "color": "22d3ee",
          "default": false,
          "description": "V3 runtime observability milestone — structured logs, transitions, quality-gate hooks"
        },
        {
          "id": 10881203496,
          "node_id": "LA_kwDOSNUxQM8AAAACiJH9KA",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/exploration",
          "name": "exploration",
          "color": "ededed",
          "default": false,
          "description": null
        },
        {
          "id": 10881203499,
          "node_id": "LA_kwDOSNUxQM8AAAACiJH9Kw",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/architecture",
          "name": "architecture",
          "color": "ededed",
          "default": false,
          "description": null
        }
      ],
      "state": "closed",
      "locked": false,
      "assignees": [],
      "milestone": null,
      "comments": 1,
      "created_at": "2026-05-06T17:18:37Z",
      "updated_at": "2026-05-08T09:26:32Z",
      "closed_at": "2026-05-08T09:26:32Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "sub_issues_summary": {
        "total": 0,
        "completed": 0,
        "percent_completed": 0
      },
      "issue_dependencies_summary": {
        "blocked_by": 0,
        "total_blocked_by": 0,
        "blocking": 0,
        "total_blocking": 0
      },
      "body": "## Context\n\nThe AI tooling ecosystem is converging on a three-layer stack:\n\n```\n┌────────────────────────────┐\n│ Agents                     │  Claude / Cursor / Codex\n└────────────┬───────────────┘\n             │ MCP\n┌────────────▼───────────────┐\n│ Capability Layer           │  tools / resources / prompts\n└────────────┬───────────────┘\n             │\n┌────────────▼───────────────┐\n│ Plugins / Integrations     │  git, workflows, domains, etc.\n└────────────────────────────┘\n```\n\n- **Agents** — reason, plan, orchestrate\n- **MCP** — standardizes the protocol between agents and capabilities\n- **Plugins** — domain-specific capability providers\n\nA separate issue already covers the MCP layer. This issue covers **plugins** — the capability providers that MCP exposes to agents.\n\n---\n\n## Problem\n\nThe current Specorator capability layer (skills, agents, commands, operational bots) is modular by design, but it lacks explicit plugin contracts:\n\n- No manifests or structured schemas\n- No versioning per capability unit\n- No discoverability surface (no registry)\n- No MCP exposure path\n- No third-party extensibility model\n\nAs the ecosystem matures, this becomes a bottleneck. Without plugin contracts, Specorator can't be consumed as a capability provider by external agents, can't version capabilities independently, and can't build a plugin marketplace or registry.\n\n---\n\n## Current Capability Map\n\nExploration of the codebase reveals four existing \"capability layers\" that map directly to plugin categories:\n\n| Current Layer | Count | Format | Plugin Category |\n|---|---|---|---|\n| `.claude/skills/` | 35 skills | `SKILL.md` + orchestration steps | **Semantic / Agent Plugins** |\n| `.claude/agents/` | 36 agents | `role.md` with YAML frontmatter | **Role / Runtime Plugins** |\n| `.claude/commands/` | 40+ commands | `command.md` with slash routing | **Command / Workflow Plugins** |\n| `agents/operational/` | 6 bots | `PROMPT.md` + `README.md` | **Scheduled / Infrastructure Plugins** |\n\nThe structure is already loosely modular — skills, agents, and commands are coupled only via file-path contracts and YAML metadata. What's missing is the **explicit contract layer** that makes them discoverable, versionable, and MCP-exportable.\n\n---\n\n## Three Plugin Categories\n\n### 1. Agent Plugins (Semantic Capabilities)\nDomain-specific capabilities that agents invoke. These are the current **skills** and **agents**.\n\nExamples from current codebase:\n- `tdd-cycle` — red → green → refactor loop\n- `discovery-sprint` — 5-phase ideation\n- `grill` — requirement interrogation\n- `architecture-reviewer` — critic agent\n- `tracer-bullet` — vertical slice decomposition\n\n### 2. Workflow Plugins (Track Conductors)\nCommand namespaces and track orchestrators. These are the current **commands** and **conductor skills**.\n\nExamples from current codebase:\n- `spec-lifecycle` — `/spec:idea` → `/spec:retro` (Stages 1–11)\n- `discovery-track` — `/discovery:start` → `/discovery:handoff`\n- `sales-cycle` — `/sales:qualify` → `/sales:order`\n- `quality-assurance` — `/quality:start` → `/quality:improve`\n\n### 3. Infrastructure Plugins (Runtime Integrations)\nScheduled routines and system integrations. These are the current **operational bots** and **scripts**.\n\nExamples from current codebase:\n- `review-bot` — daily adversarial code review\n- `docs-review-bot` — docs drift detection\n- `dep-triage-bot` — dependency update triage\n- `actions-bump-bot` — GitHub Actions version bumping\n\n---\n\n## Should We Refactor?\n\n### Findings\n\n**Current state strengths:**\n- Markdown + YAML frontmatter is fork-friendly and editable without compilation\n- Track taxonomy already frozen in [ADR-0026](../docs/adr/0026-freeze-v1-workflow-track-taxonomy.md) — stable grouping exists\n- Skills, agents, and commands are already single-responsibility — easy to wrap\n\n**Current state gaps:**\n- No manifest standard → no external discoverability\n- No schema per capability → no MCP tool export\n- No versioning per unit → can't pin capability versions\n- No install/registry mechanism → hard to extend or share\n\n**Recommendation: Phased additive approach**\n\nDo NOT replace the Markdown structure. Add plugin manifests and schemas **on top** of existing files. The existing `.claude/` structure stays unchanged — plugins are a grouping + contract layer above it.\n\n> The key insight: we're not changing how Specorator works internally. We're exposing what it already does as a structured, discoverable, versionable capability surface.\n\n---\n\n## Proposed Plugin Grouping (12 Plugin Groups)\n\nGroup by track — mirroring the frozen track taxonomy in ADR-0026:\n\n```\nplugins/\n├── core-lifecycle/        # spec:idea → spec:retro (Stages 1–11)\n│                          # Agents: analyst, pm, ux/ui-designer, architect,\n│                          #         planner, dev, qa, reviewer, release-manager,\n│                          #         sre, retrospective\n│                          # Skills: tdd-cycle, tracer-bullet, design-twice, grill\n│\n├── discovery/             # Discovery Track (5 phases)\n│                          # Agents: facilitator, product-strategist, user-researcher,\n│                          #         game-designer, divergent-thinker, critic, prototyper\n│\n├── sales-cycle/           # Sales Cycle (qualify → order)\n│                          # Agents: sales-qualifier, scoping-facilitator,\n│                          #         estimator, proposal-writer\n│\n├── quality-assurance/     # QA Track (plan → improve)\n│                          # Skills: quality-assurance, quality-metrics\n│\n├── project-management/    # Project Manager Track (P3.Express)\n│                          # Agents: project-manager, project-reviewer, project-scaffolder\n│                          # Skills: project-run, project-review, project-scaffolding\n│\n├── roadmap-management/    # Roadmap Track\n│                          # Agents: roadmap-manager\n│                          # Skills: roadmap-management\n│\n├── portfolio/             # Portfolio Track (P5 Express)\n│                          # Agents: portfolio-manager\n│                          # Skills: portfolio-track\n│\n├── design/                # Design Track\n│                          # Agents: design-lead, ux-designer, ui-designer,\n│                          #         brand-reviewer, product-page-designer\n│                          # Skills: design-twice, specorator-design, product-page\n│\n├── issue-workflows/       # Issue breakdown + draft\n│                          # Agents: issue-breakdown, issue-draft\n│                          # Skills: issue-breakdown, issue-draft, issue-pr-sync\n│\n├── template-improvement/  # Specorator self-improvement\n│                          # Skills: specorator-improvement\n│\n├── knowledge-management/  # Glossary, ADRs, domain context\n│                          # Skills: new-glossary-entry, new-adr, record-decision,\n│                          #         domain-context, arc42-baseline\n│\n└── developer-tools/       # Operational utilities\n                           # Skills: verify, tdd-cycle, tracer-bullet, grill,\n                           #         review-fix, token-budget-review\n                           # Bots: review-bot, docs-review-bot, plan-recon-bot,\n                           #       dep-triage-bot, actions-bump-bot\n```\n\n---\n\n## Plugin Manifest Standard\n\nEach plugin folder follows this structure:\n\n```\nplugins/<name>/\n├── manifest.md      # human-readable: name, version, capabilities, inputs, outputs, quality_gates\n├── schema.json      # machine-readable: structured capability schema for MCP tool export\n├── agents/          # relevant .claude/agents/ entries (reference, not copy)\n├── skills/          # relevant .claude/skills/ entries (reference, not copy)\n├── commands/        # relevant .claude/commands/ entries (reference, not copy)\n├── templates/       # relevant templates/ entries\n└── tests/           # plugin-level integration tests\n```\n\n**Example `manifest.md` (YAML frontmatter):**\n\n```yaml\n---\nname: core-lifecycle\nversion: 1.0.0\ndescription: Full 11-stage spec-driven development workflow (Specorator lifecycle)\ncapabilities:\n  - spec:idea\n  - spec:research\n  - spec:requirements\n  - spec:design\n  - spec:specify\n  - spec:tasks\n  - spec:implement\n  - spec:test\n  - spec:review\n  - spec:release\n  - spec:retro\ninputs:\n  - feature-brief or chosen-brief.md\noutputs:\n  - specs/<slug>/ (all stage artifacts)\nquality_gates:\n  - EARS notation for requirements\n  - traceability matrix complete before review\n  - retrospective mandatory\nmcp_tools:\n  - name: run_spec_stage\n    description: Execute a named Specorator spec stage\n    inputs: [stage, feature_slug]\n---\n```\n\n---\n\n## MCP Integration Path\n\nOnce plugins have `schema.json`, a Specorator MCP Server can:\n\n1. Read all `plugins/*/schema.json` at startup\n2. Register each capability as an MCP tool or resource\n3. Route MCP tool calls to the correct plugin handler\n\n```\nPlugin schema.json\n    → Specorator MCP Server\n        → any MCP-compatible agent (Claude, Cursor, Codex, custom)\n```\n\nThis gives Specorator a **universal integration surface** without changing how it works internally.\n\n---\n\n## Implications\n\n| Dimension | Assessment |\n|---|---|\n| **Risk** | Low — additive only, existing `.claude/` structure unchanged |\n| **Effort** | Medium — writing 12 manifests + grouping 40+ capabilities |\n| **Value** | High — unlocks MCP exposure, versioning, third-party extensibility |\n| **Constraint** | ADR-0026 freezes track taxonomy — plugin grouping must mirror existing tracks |\n| **Dependency** | MCP issue (separate) provides the transport layer |\n\n---\n\n## Proposed Solution: 3 Phases\n\n### Phase 1 — Manifest Standard (ADR + Spec)\n- Write an ADR proposing the plugin manifest format\n- Define `manifest.md` and `schema.json` schemas\n- Write manifests for 2–3 existing skills as proof of concept\n- **Output:** ADR + 2–3 manifest files + `plugins/README.md`\n\n### Phase 2 — Plugin Grouping\n- Create `plugins/` directory at repo root\n- Group all 35 skills, 36 agents, 40+ commands, 6 bots into 12 plugin folders\n- Write `manifest.md` + `schema.json` per plugin group\n- Update `docs/sink.md` and `AGENTS.md` to reference plugin layer\n- **Output:** `plugins/` directory fully populated\n\n### Phase 3 — MCP Server\n- Build `src/mcp-server.ts` that reads `plugins/*/schema.json`\n- Register capabilities as MCP tools/resources\n- Add MCP server config to `package.json` scripts\n- **Output:** `@luis85/specorator-mcp` package or bundled MCP server\n\n---\n\n## Open Questions\n\n- [ ] Should `plugins/` be a top-level directory or live inside `.claude/`? (Top-level suggests external facing; `.claude/` suggests Claude-only)\n- [ ] Should manifests use YAML frontmatter in `manifest.md` or a separate `manifest.json`? (Markdown is more readable; JSON is more machine-friendly — both?)\n- [ ] Should the MCP server be a separate npm package (`@luis85/specorator-mcp`) or bundled in the main package?\n- [ ] Does Phase 1 require an ADR before any files are created? (Probably yes — plugin contract is an architectural decision)\n- [ ] Should `caveman-*` utilities be a plugin or stay as standalone skills? (Low-value plugin; maybe just skip grouping)\n- [ ] How do we handle the `_shared/` skill assets that span multiple plugins?\n\n---\n\n## References\n\n- [ADR-0026: Freeze v1 workflow track taxonomy](../docs/adr/0026-freeze-v1-workflow-track-taxonomy.md) — plugin groups must mirror these tracks\n- [docs/specorator.md](../docs/specorator.md) — full workflow definition\n- [.claude/skills/README.md](../.claude/skills/README.md) — current skills catalog\n- [AGENTS.md](../AGENTS.md) — agent class table\n- MCP issue (separate) — transport layer for capability exposure",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/317/reactions",
        "total_count": 0,
        "+1": 0,
        "-1": 0,
        "laugh": 0,
        "hooray": 0,
        "confused": 0,
        "heart": 0,
        "rocket": 0,
        "eyes": 0
      },
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/317/timeline",
      "performed_via_github_app": {
        "id": 1236702,
        "client_id": "Iv23liqTIFEtdIu6Vn1r",
        "slug": "claude",
        "node_id": "A_kwHOBIuudM4AEt7e",
        "owner": {
          "login": "anthropics",
          "id": 76263028,
          "node_id": "MDEyOk9yZ2FuaXphdGlvbjc2MjYzMDI4",
          "avatar_url": "https://avatars.githubusercontent.com/u/76263028?v=4",
          "gravatar_id": "",
          "url": "https://api.github.com/users/anthropics",
          "html_url": "https://github.com/anthropics",
          "followers_url": "https://api.github.com/users/anthropics/followers",
          "following_url": "https://api.github.com/users/anthropics/following{/other_user}",
          "gists_url": "https://api.github.com/users/anthropics/gists{/gist_id}",
          "starred_url": "https://api.github.com/users/anthropics/starred{/owner}{/repo}",
          "subscriptions_url": "https://api.github.com/users/anthropics/subscriptions",
          "organizations_url": "https://api.github.com/users/anthropics/orgs",
          "repos_url": "https://api.github.com/users/anthropics/repos",
          "events_url": "https://api.github.com/users/anthropics/events{/privacy}",
          "received_events_url": "https://api.github.com/users/anthropics/received_events",
          "type": "Organization",
          "user_view_type": "public",
          "site_admin": false
        },
        "name": "Claude",
        "description": "Run Claude Code from your GitHub Pull Requests and Issues to respond to reviewer feedback, fix CI errors, or modify code, turning it into a virtual teammate that works alongside your development pipelines.\r\n\r\nThis is built on the publicly available Claude Code SDK.",
        "external_url": "https://anthropic.com/claude-code",
        "html_url": "https://github.com/apps/claude",
        "created_at": "2025-04-30T17:54:24Z",
        "updated_at": "2026-04-20T23:41:22Z",
        "permissions": {
          "actions": "read",
          "checks": "write",
          "contents": "write",
          "discussions": "write",
          "issues": "write",
          "metadata": "read",
          "pull_requests": "write",
          "repository_hooks": "write",
          "workflows": "write"
        },
        "events": [
          "check_run",
          "check_suite",
          "commit_comment",
          "discussion",
          "discussion_comment",
          "issues",
          "issue_comment",
          "merge_queue_entry",
          "pull_request",
          "pull_request_review",
          "pull_request_review_comment",
          "push",
          "release",
          "repository_dispatch",
          "sub_issues",
          "workflow_dispatch",
          "workflow_job",
          "workflow_run"
        ]
      },
      "state_reason": "completed",
      "pinned_comment": null
    },
    "performed_via_github_app": {
      "id": 1236702,
      "client_id": "Iv23liqTIFEtdIu6Vn1r",
      "slug": "claude",
      "node_id": "A_kwHOBIuudM4AEt7e",
      "owner": {
        "login": "anthropics",
        "id": 76263028,
        "node_id": "MDEyOk9yZ2FuaXphdGlvbjc2MjYzMDI4",
        "avatar_url": "https://avatars.githubusercontent.com/u/76263028?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/anthropics",
        "html_url": "https://github.com/anthropics",
        "followers_url": "https://api.github.com/users/anthropics/followers",
        "following_url": "https://api.github.com/users/anthropics/following{/other_user}",
        "gists_url": "https://api.github.com/users/anthropics/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/anthropics/starred{/owner}{/repo}",
        "subscriptions_url": "https://api.github.com/users/anthropics/subscriptions",
        "organizations_url": "https://api.github.com/users/anthropics/orgs",
        "repos_url": "https://api.github.com/users/anthropics/repos",
        "events_url": "https://api.github.com/users/anthropics/events{/privacy}",
        "received_events_url": "https://api.github.com/users/anthropics/received_events",
        "type": "Organization",
        "user_view_type": "public",
        "site_admin": false
      },
      "name": "Claude",
      "description": "Run Claude Code from your GitHub Pull Requests and Issues to respond to reviewer feedback, fix CI errors, or modify code, turning it into a virtual teammate that works alongside your development pipelines.\r\n\r\nThis is built on the publicly available Claude Code SDK.",
      "external_url": "https://anthropic.com/claude-code",
      "html_url": "https://github.com/apps/claude",
      "created_at": "2025-04-30T17:54:24Z",
      "updated_at": "2026-04-20T23:41:22Z",
      "permissions": {
        "actions": "read",
        "checks": "write",
        "contents": "write",
        "discussions": "write",
        "issues": "write",
        "metadata": "read",
        "pull_requests": "write",
        "repository_hooks": "write",
        "workflows": "write"
      },
      "events": [
        "check_run",
        "check_suite",
        "commit_comment",
        "discussion",
        "discussion_comment",
        "issues",
        "issue_comment",
        "merge_queue_entry",
        "pull_request",
        "pull_request_review",
        "pull_request_review_comment",
        "push",
        "release",
        "repository_dispatch",
        "sub_issues",
        "workflow_dispatch",
        "workflow_job",
        "workflow_run"
      ]
    }
  }
]
```

## Raw API Payload

<details>
<summary>JSON snapshot</summary>

```json
{
  "type": "issue",
  "item": {
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/317",
    "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
    "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/317/labels{/name}",
    "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/317/comments",
    "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/317/events",
    "html_url": "https://github.com/Luis85/agentic-workflow/issues/317",
    "id": 4393181129,
    "node_id": "I_kwDOSNUxQM8AAAABBdqfyQ",
    "number": 317,
    "title": "feat: define plugin architecture — slicing, grouping, and organization strategy",
    "user": {
      "login": "Luis85",
      "id": 3923861,
      "node_id": "MDQ6VXNlcjM5MjM4NjE=",
      "avatar_url": "https://avatars.githubusercontent.com/u/3923861?v=4",
      "gravatar_id": "",
      "url": "https://api.github.com/users/Luis85",
      "html_url": "https://github.com/Luis85",
      "followers_url": "https://api.github.com/users/Luis85/followers",
      "following_url": "https://api.github.com/users/Luis85/following{/other_user}",
      "gists_url": "https://api.github.com/users/Luis85/gists{/gist_id}",
      "starred_url": "https://api.github.com/users/Luis85/starred{/owner}{/repo}",
      "subscriptions_url": "https://api.github.com/users/Luis85/subscriptions",
      "organizations_url": "https://api.github.com/users/Luis85/orgs",
      "repos_url": "https://api.github.com/users/Luis85/repos",
      "events_url": "https://api.github.com/users/Luis85/events{/privacy}",
      "received_events_url": "https://api.github.com/users/Luis85/received_events",
      "type": "User",
      "user_view_type": "public",
      "site_admin": false
    },
    "labels": [
      {
        "id": 10872090151,
        "node_id": "LA_kwDOSNUxQM8AAAACiAbuJw",
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap:v3",
        "name": "roadmap:v3",
        "color": "22d3ee",
        "default": false,
        "description": "V3 runtime observability milestone — structured logs, transitions, quality-gate hooks"
      },
      {
        "id": 10881203496,
        "node_id": "LA_kwDOSNUxQM8AAAACiJH9KA",
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/exploration",
        "name": "exploration",
        "color": "ededed",
        "default": false,
        "description": null
      },
      {
        "id": 10881203499,
        "node_id": "LA_kwDOSNUxQM8AAAACiJH9Kw",
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/architecture",
        "name": "architecture",
        "color": "ededed",
        "default": false,
        "description": null
      }
    ],
    "state": "closed",
    "locked": false,
    "assignees": [],
    "milestone": null,
    "comments": 1,
    "created_at": "2026-05-06T17:18:37Z",
    "updated_at": "2026-05-08T09:26:32Z",
    "closed_at": "2026-05-08T09:26:32Z",
    "assignee": null,
    "author_association": "OWNER",
    "active_lock_reason": null,
    "sub_issues_summary": {
      "total": 0,
      "completed": 0,
      "percent_completed": 0
    },
    "issue_dependencies_summary": {
      "blocked_by": 0,
      "total_blocked_by": 0,
      "blocking": 0,
      "total_blocking": 0
    },
    "body": "## Context\n\nThe AI tooling ecosystem is converging on a three-layer stack:\n\n```\n┌────────────────────────────┐\n│ Agents                     │  Claude / Cursor / Codex\n└────────────┬───────────────┘\n             │ MCP\n┌────────────▼───────────────┐\n│ Capability Layer           │  tools / resources / prompts\n└────────────┬───────────────┘\n             │\n┌────────────▼───────────────┐\n│ Plugins / Integrations     │  git, workflows, domains, etc.\n└────────────────────────────┘\n```\n\n- **Agents** — reason, plan, orchestrate\n- **MCP** — standardizes the protocol between agents and capabilities\n- **Plugins** — domain-specific capability providers\n\nA separate issue already covers the MCP layer. This issue covers **plugins** — the capability providers that MCP exposes to agents.\n\n---\n\n## Problem\n\nThe current Specorator capability layer (skills, agents, commands, operational bots) is modular by design, but it lacks explicit plugin contracts:\n\n- No manifests or structured schemas\n- No versioning per capability unit\n- No discoverability surface (no registry)\n- No MCP exposure path\n- No third-party extensibility model\n\nAs the ecosystem matures, this becomes a bottleneck. Without plugin contracts, Specorator can't be consumed as a capability provider by external agents, can't version capabilities independently, and can't build a plugin marketplace or registry.\n\n---\n\n## Current Capability Map\n\nExploration of the codebase reveals four existing \"capability layers\" that map directly to plugin categories:\n\n| Current Layer | Count | Format | Plugin Category |\n|---|---|---|---|\n| `.claude/skills/` | 35 skills | `SKILL.md` + orchestration steps | **Semantic / Agent Plugins** |\n| `.claude/agents/` | 36 agents | `role.md` with YAML frontmatter | **Role / Runtime Plugins** |\n| `.claude/commands/` | 40+ commands | `command.md` with slash routing | **Command / Workflow Plugins** |\n| `agents/operational/` | 6 bots | `PROMPT.md` + `README.md` | **Scheduled / Infrastructure Plugins** |\n\nThe structure is already loosely modular — skills, agents, and commands are coupled only via file-path contracts and YAML metadata. What's missing is the **explicit contract layer** that makes them discoverable, versionable, and MCP-exportable.\n\n---\n\n## Three Plugin Categories\n\n### 1. Agent Plugins (Semantic Capabilities)\nDomain-specific capabilities that agents invoke. These are the current **skills** and **agents**.\n\nExamples from current codebase:\n- `tdd-cycle` — red → green → refactor loop\n- `discovery-sprint` — 5-phase ideation\n- `grill` — requirement interrogation\n- `architecture-reviewer` — critic agent\n- `tracer-bullet` — vertical slice decomposition\n\n### 2. Workflow Plugins (Track Conductors)\nCommand namespaces and track orchestrators. These are the current **commands** and **conductor skills**.\n\nExamples from current codebase:\n- `spec-lifecycle` — `/spec:idea` → `/spec:retro` (Stages 1–11)\n- `discovery-track` — `/discovery:start` → `/discovery:handoff`\n- `sales-cycle` — `/sales:qualify` → `/sales:order`\n- `quality-assurance` — `/quality:start` → `/quality:improve`\n\n### 3. Infrastructure Plugins (Runtime Integrations)\nScheduled routines and system integrations. These are the current **operational bots** and **scripts**.\n\nExamples from current codebase:\n- `review-bot` — daily adversarial code review\n- `docs-review-bot` — docs drift detection\n- `dep-triage-bot` — dependency update triage\n- `actions-bump-bot` — GitHub Actions version bumping\n\n---\n\n## Should We Refactor?\n\n### Findings\n\n**Current state strengths:**\n- Markdown + YAML frontmatter is fork-friendly and editable without compilation\n- Track taxonomy already frozen in [ADR-0026](../docs/adr/0026-freeze-v1-workflow-track-taxonomy.md) — stable grouping exists\n- Skills, agents, and commands are already single-responsibility — easy to wrap\n\n**Current state gaps:**\n- No manifest standard → no external discoverability\n- No schema per capability → no MCP tool export\n- No versioning per unit → can't pin capability versions\n- No install/registry mechanism → hard to extend or share\n\n**Recommendation: Phased additive approach**\n\nDo NOT replace the Markdown structure. Add plugin manifests and schemas **on top** of existing files. The existing `.claude/` structure stays unchanged — plugins are a grouping + contract layer above it.\n\n> The key insight: we're not changing how Specorator works internally. We're exposing what it already does as a structured, discoverable, versionable capability surface.\n\n---\n\n## Proposed Plugin Grouping (12 Plugin Groups)\n\nGroup by track — mirroring the frozen track taxonomy in ADR-0026:\n\n```\nplugins/\n├── core-lifecycle/        # spec:idea → spec:retro (Stages 1–11)\n│                          # Agents: analyst, pm, ux/ui-designer, architect,\n│                          #         planner, dev, qa, reviewer, release-manager,\n│                          #         sre, retrospective\n│                          # Skills: tdd-cycle, tracer-bullet, design-twice, grill\n│\n├── discovery/             # Discovery Track (5 phases)\n│                          # Agents: facilitator, product-strategist, user-researcher,\n│                          #         game-designer, divergent-thinker, critic, prototyper\n│\n├── sales-cycle/           # Sales Cycle (qualify → order)\n│                          # Agents: sales-qualifier, scoping-facilitator,\n│                          #         estimator, proposal-writer\n│\n├── quality-assurance/     # QA Track (plan → improve)\n│                          # Skills: quality-assurance, quality-metrics\n│\n├── project-management/    # Project Manager Track (P3.Express)\n│                          # Agents: project-manager, project-reviewer, project-scaffolder\n│                          # Skills: project-run, project-review, project-scaffolding\n│\n├── roadmap-management/    # Roadmap Track\n│                          # Agents: roadmap-manager\n│                          # Skills: roadmap-management\n│\n├── portfolio/             # Portfolio Track (P5 Express)\n│                          # Agents: portfolio-manager\n│                          # Skills: portfolio-track\n│\n├── design/                # Design Track\n│                          # Agents: design-lead, ux-designer, ui-designer,\n│                          #         brand-reviewer, product-page-designer\n│                          # Skills: design-twice, specorator-design, product-page\n│\n├── issue-workflows/       # Issue breakdown + draft\n│                          # Agents: issue-breakdown, issue-draft\n│                          # Skills: issue-breakdown, issue-draft, issue-pr-sync\n│\n├── template-improvement/  # Specorator self-improvement\n│                          # Skills: specorator-improvement\n│\n├── knowledge-management/  # Glossary, ADRs, domain context\n│                          # Skills: new-glossary-entry, new-adr, record-decision,\n│                          #         domain-context, arc42-baseline\n│\n└── developer-tools/       # Operational utilities\n                           # Skills: verify, tdd-cycle, tracer-bullet, grill,\n                           #         review-fix, token-budget-review\n                           # Bots: review-bot, docs-review-bot, plan-recon-bot,\n                           #       dep-triage-bot, actions-bump-bot\n```\n\n---\n\n## Plugin Manifest Standard\n\nEach plugin folder follows this structure:\n\n```\nplugins/<name>/\n├── manifest.md      # human-readable: name, version, capabilities, inputs, outputs, quality_gates\n├── schema.json      # machine-readable: structured capability schema for MCP tool export\n├── agents/          # relevant .claude/agents/ entries (reference, not copy)\n├── skills/          # relevant .claude/skills/ entries (reference, not copy)\n├── commands/        # relevant .claude/commands/ entries (reference, not copy)\n├── templates/       # relevant templates/ entries\n└── tests/           # plugin-level integration tests\n```\n\n**Example `manifest.md` (YAML frontmatter):**\n\n```yaml\n---\nname: core-lifecycle\nversion: 1.0.0\ndescription: Full 11-stage spec-driven development workflow (Specorator lifecycle)\ncapabilities:\n  - spec:idea\n  - spec:research\n  - spec:requirements\n  - spec:design\n  - spec:specify\n  - spec:tasks\n  - spec:implement\n  - spec:test\n  - spec:review\n  - spec:release\n  - spec:retro\ninputs:\n  - feature-brief or chosen-brief.md\noutputs:\n  - specs/<slug>/ (all stage artifacts)\nquality_gates:\n  - EARS notation for requirements\n  - traceability matrix complete before review\n  - retrospective mandatory\nmcp_tools:\n  - name: run_spec_stage\n    description: Execute a named Specorator spec stage\n    inputs: [stage, feature_slug]\n---\n```\n\n---\n\n## MCP Integration Path\n\nOnce plugins have `schema.json`, a Specorator MCP Server can:\n\n1. Read all `plugins/*/schema.json` at startup\n2. Register each capability as an MCP tool or resource\n3. Route MCP tool calls to the correct plugin handler\n\n```\nPlugin schema.json\n    → Specorator MCP Server\n        → any MCP-compatible agent (Claude, Cursor, Codex, custom)\n```\n\nThis gives Specorator a **universal integration surface** without changing how it works internally.\n\n---\n\n## Implications\n\n| Dimension | Assessment |\n|---|---|\n| **Risk** | Low — additive only, existing `.claude/` structure unchanged |\n| **Effort** | Medium — writing 12 manifests + grouping 40+ capabilities |\n| **Value** | High — unlocks MCP exposure, versioning, third-party extensibility |\n| **Constraint** | ADR-0026 freezes track taxonomy — plugin grouping must mirror existing tracks |\n| **Dependency** | MCP issue (separate) provides the transport layer |\n\n---\n\n## Proposed Solution: 3 Phases\n\n### Phase 1 — Manifest Standard (ADR + Spec)\n- Write an ADR proposing the plugin manifest format\n- Define `manifest.md` and `schema.json` schemas\n- Write manifests for 2–3 existing skills as proof of concept\n- **Output:** ADR + 2–3 manifest files + `plugins/README.md`\n\n### Phase 2 — Plugin Grouping\n- Create `plugins/` directory at repo root\n- Group all 35 skills, 36 agents, 40+ commands, 6 bots into 12 plugin folders\n- Write `manifest.md` + `schema.json` per plugin group\n- Update `docs/sink.md` and `AGENTS.md` to reference plugin layer\n- **Output:** `plugins/` directory fully populated\n\n### Phase 3 — MCP Server\n- Build `src/mcp-server.ts` that reads `plugins/*/schema.json`\n- Register capabilities as MCP tools/resources\n- Add MCP server config to `package.json` scripts\n- **Output:** `@luis85/specorator-mcp` package or bundled MCP server\n\n---\n\n## Open Questions\n\n- [ ] Should `plugins/` be a top-level directory or live inside `.claude/`? (Top-level suggests external facing; `.claude/` suggests Claude-only)\n- [ ] Should manifests use YAML frontmatter in `manifest.md` or a separate `manifest.json`? (Markdown is more readable; JSON is more machine-friendly — both?)\n- [ ] Should the MCP server be a separate npm package (`@luis85/specorator-mcp`) or bundled in the main package?\n- [ ] Does Phase 1 require an ADR before any files are created? (Probably yes — plugin contract is an architectural decision)\n- [ ] Should `caveman-*` utilities be a plugin or stay as standalone skills? (Low-value plugin; maybe just skip grouping)\n- [ ] How do we handle the `_shared/` skill assets that span multiple plugins?\n\n---\n\n## References\n\n- [ADR-0026: Freeze v1 workflow track taxonomy](../docs/adr/0026-freeze-v1-workflow-track-taxonomy.md) — plugin groups must mirror these tracks\n- [docs/specorator.md](../docs/specorator.md) — full workflow definition\n- [.claude/skills/README.md](../.claude/skills/README.md) — current skills catalog\n- [AGENTS.md](../AGENTS.md) — agent class table\n- MCP issue (separate) — transport layer for capability exposure",
    "closed_by": {
      "login": "Luis85",
      "id": 3923861,
      "node_id": "MDQ6VXNlcjM5MjM4NjE=",
      "avatar_url": "https://avatars.githubusercontent.com/u/3923861?v=4",
      "gravatar_id": "",
      "url": "https://api.github.com/users/Luis85",
      "html_url": "https://github.com/Luis85",
      "followers_url": "https://api.github.com/users/Luis85/followers",
      "following_url": "https://api.github.com/users/Luis85/following{/other_user}",
      "gists_url": "https://api.github.com/users/Luis85/gists{/gist_id}",
      "starred_url": "https://api.github.com/users/Luis85/starred{/owner}{/repo}",
      "subscriptions_url": "https://api.github.com/users/Luis85/subscriptions",
      "organizations_url": "https://api.github.com/users/Luis85/orgs",
      "repos_url": "https://api.github.com/users/Luis85/repos",
      "events_url": "https://api.github.com/users/Luis85/events{/privacy}",
      "received_events_url": "https://api.github.com/users/Luis85/received_events",
      "type": "User",
      "user_view_type": "public",
      "site_admin": false
    },
    "reactions": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/317/reactions",
      "total_count": 0,
      "+1": 0,
      "-1": 0,
      "laugh": 0,
      "hooray": 0,
      "confused": 0,
      "heart": 0,
      "rocket": 0,
      "eyes": 0
    },
    "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/317/timeline",
    "performed_via_github_app": {
      "id": 1236702,
      "client_id": "Iv23liqTIFEtdIu6Vn1r",
      "slug": "claude",
      "node_id": "A_kwHOBIuudM4AEt7e",
      "owner": {
        "login": "anthropics",
        "id": 76263028,
        "node_id": "MDEyOk9yZ2FuaXphdGlvbjc2MjYzMDI4",
        "avatar_url": "https://avatars.githubusercontent.com/u/76263028?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/anthropics",
        "html_url": "https://github.com/anthropics",
        "followers_url": "https://api.github.com/users/anthropics/followers",
        "following_url": "https://api.github.com/users/anthropics/following{/other_user}",
        "gists_url": "https://api.github.com/users/anthropics/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/anthropics/starred{/owner}{/repo}",
        "subscriptions_url": "https://api.github.com/users/anthropics/subscriptions",
        "organizations_url": "https://api.github.com/users/anthropics/orgs",
        "repos_url": "https://api.github.com/users/anthropics/repos",
        "events_url": "https://api.github.com/users/anthropics/events{/privacy}",
        "received_events_url": "https://api.github.com/users/anthropics/received_events",
        "type": "Organization",
        "user_view_type": "public",
        "site_admin": false
      },
      "name": "Claude",
      "description": "Run Claude Code from your GitHub Pull Requests and Issues to respond to reviewer feedback, fix CI errors, or modify code, turning it into a virtual teammate that works alongside your development pipelines.\r\n\r\nThis is built on the publicly available Claude Code SDK.",
      "external_url": "https://anthropic.com/claude-code",
      "html_url": "https://github.com/apps/claude",
      "created_at": "2025-04-30T17:54:24Z",
      "updated_at": "2026-04-20T23:41:22Z",
      "permissions": {
        "actions": "read",
        "checks": "write",
        "contents": "write",
        "discussions": "write",
        "issues": "write",
        "metadata": "read",
        "pull_requests": "write",
        "repository_hooks": "write",
        "workflows": "write"
      },
      "events": [
        "check_run",
        "check_suite",
        "commit_comment",
        "discussion",
        "discussion_comment",
        "issues",
        "issue_comment",
        "merge_queue_entry",
        "pull_request",
        "pull_request_review",
        "pull_request_review_comment",
        "push",
        "release",
        "repository_dispatch",
        "sub_issues",
        "workflow_dispatch",
        "workflow_job",
        "workflow_run"
      ]
    },
    "state_reason": "completed",
    "pinned_comment": null
  },
  "comments": [
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/comments/4390456736",
      "html_url": "https://github.com/Luis85/agentic-workflow/issues/317#issuecomment-4390456736",
      "issue_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/317",
      "id": 4390456736,
      "node_id": "IC_kwDOSNUxQM8AAAABBbENoA",
      "user": {
        "login": "Luis85",
        "id": 3923861,
        "node_id": "MDQ6VXNlcjM5MjM4NjE=",
        "avatar_url": "https://avatars.githubusercontent.com/u/3923861?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/Luis85",
        "html_url": "https://github.com/Luis85",
        "followers_url": "https://api.github.com/users/Luis85/followers",
        "following_url": "https://api.github.com/users/Luis85/following{/other_user}",
        "gists_url": "https://api.github.com/users/Luis85/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/Luis85/starred{/owner}{/repo}",
        "subscriptions_url": "https://api.github.com/users/Luis85/subscriptions",
        "organizations_url": "https://api.github.com/users/Luis85/orgs",
        "repos_url": "https://api.github.com/users/Luis85/repos",
        "events_url": "https://api.github.com/users/Luis85/events{/privacy}",
        "received_events_url": "https://api.github.com/users/Luis85/received_events",
        "type": "User",
        "user_view_type": "public",
        "site_admin": false
      },
      "created_at": "2026-05-06T17:26:48Z",
      "updated_at": "2026-05-06T17:26:48Z",
      "body": "**Blocks:** #316 (Specorator MCP Server v1 — capability broker)\n\nThe MCP server's Phase 2 (Skill registry) reads `plugins/*/schema.json` to register capabilities as MCP tools at startup. Plugin manifests defined here are the direct input to the MCP tool registry — without them, the server falls back to static hardcoded registrations.\n\n**Unblock order:**\n1. This issue → Define manifest standard + `schema.json` format (ADR + proof-of-concept manifests)\n2. This issue → Populate `plugins/` directory with 12 plugin groups\n3. #316 → MCP server reads `plugins/*/schema.json` and exposes capabilities dynamically\n\n---\n_Generated by [Claude Code](https://claude.ai/code)_",
      "author_association": "OWNER",
      "pin": null,
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/comments/4390456736/reactions",
        "total_count": 0,
        "+1": 0,
        "-1": 0,
        "laugh": 0,
        "hooray": 0,
        "confused": 0,
        "heart": 0,
        "rocket": 0,
        "eyes": 0
      },
      "performed_via_github_app": {
        "id": 1236702,
        "client_id": "Iv23liqTIFEtdIu6Vn1r",
        "slug": "claude",
        "node_id": "A_kwHOBIuudM4AEt7e",
        "owner": {
          "login": "anthropics",
          "id": 76263028,
          "node_id": "MDEyOk9yZ2FuaXphdGlvbjc2MjYzMDI4",
          "avatar_url": "https://avatars.githubusercontent.com/u/76263028?v=4",
          "gravatar_id": "",
          "url": "https://api.github.com/users/anthropics",
          "html_url": "https://github.com/anthropics",
          "followers_url": "https://api.github.com/users/anthropics/followers",
          "following_url": "https://api.github.com/users/anthropics/following{/other_user}",
          "gists_url": "https://api.github.com/users/anthropics/gists{/gist_id}",
          "starred_url": "https://api.github.com/users/anthropics/starred{/owner}{/repo}",
          "subscriptions_url": "https://api.github.com/users/anthropics/subscriptions",
          "organizations_url": "https://api.github.com/users/anthropics/orgs",
          "repos_url": "https://api.github.com/users/anthropics/repos",
          "events_url": "https://api.github.com/users/anthropics/events{/privacy}",
          "received_events_url": "https://api.github.com/users/anthropics/received_events",
          "type": "Organization",
          "user_view_type": "public",
          "site_admin": false
        },
        "name": "Claude",
        "description": "Run Claude Code from your GitHub Pull Requests and Issues to respond to reviewer feedback, fix CI errors, or modify code, turning it into a virtual teammate that works alongside your development pipelines.\r\n\r\nThis is built on the publicly available Claude Code SDK.",
        "external_url": "https://anthropic.com/claude-code",
        "html_url": "https://github.com/apps/claude",
        "created_at": "2025-04-30T17:54:24Z",
        "updated_at": "2026-04-20T23:41:22Z",
        "permissions": {
          "actions": "read",
          "checks": "write",
          "contents": "write",
          "discussions": "write",
          "issues": "write",
          "metadata": "read",
          "pull_requests": "write",
          "repository_hooks": "write",
          "workflows": "write"
        },
        "events": [
          "check_run",
          "check_suite",
          "commit_comment",
          "discussion",
          "discussion_comment",
          "issues",
          "issue_comment",
          "merge_queue_entry",
          "pull_request",
          "pull_request_review",
          "pull_request_review_comment",
          "push",
          "release",
          "repository_dispatch",
          "sub_issues",
          "workflow_dispatch",
          "workflow_job",
          "workflow_run"
        ]
      }
    }
  ],
  "events": [
    {
      "id": 25299443055,
      "node_id": "CE_lADOSNUxQM8AAAABBdqfyc8AAAAF4_bdbw",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25299443055",
      "actor": {
        "login": "Luis85",
        "id": 3923861,
        "node_id": "MDQ6VXNlcjM5MjM4NjE=",
        "avatar_url": "https://avatars.githubusercontent.com/u/3923861?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/Luis85",
        "html_url": "https://github.com/Luis85",
        "followers_url": "https://api.github.com/users/Luis85/followers",
        "following_url": "https://api.github.com/users/Luis85/following{/other_user}",
        "gists_url": "https://api.github.com/users/Luis85/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/Luis85/starred{/owner}{/repo}",
        "subscriptions_url": "https://api.github.com/users/Luis85/subscriptions",
        "organizations_url": "https://api.github.com/users/Luis85/orgs",
        "repos_url": "https://api.github.com/users/Luis85/repos",
        "events_url": "https://api.github.com/users/Luis85/events{/privacy}",
        "received_events_url": "https://api.github.com/users/Luis85/received_events",
        "type": "User",
        "user_view_type": "public",
        "site_admin": false
      },
      "event": "closed",
      "commit_id": null,
      "commit_url": null,
      "created_at": "2026-05-08T09:26:32Z",
      "state_reason": null,
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/317",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/317/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/317/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/317/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/issues/317",
        "id": 4393181129,
        "node_id": "I_kwDOSNUxQM8AAAABBdqfyQ",
        "number": 317,
        "title": "feat: define plugin architecture — slicing, grouping, and organization strategy",
        "user": {
          "login": "Luis85",
          "id": 3923861,
          "node_id": "MDQ6VXNlcjM5MjM4NjE=",
          "avatar_url": "https://avatars.githubusercontent.com/u/3923861?v=4",
          "gravatar_id": "",
          "url": "https://api.github.com/users/Luis85",
          "html_url": "https://github.com/Luis85",
          "followers_url": "https://api.github.com/users/Luis85/followers",
          "following_url": "https://api.github.com/users/Luis85/following{/other_user}",
          "gists_url": "https://api.github.com/users/Luis85/gists{/gist_id}",
          "starred_url": "https://api.github.com/users/Luis85/starred{/owner}{/repo}",
          "subscriptions_url": "https://api.github.com/users/Luis85/subscriptions",
          "organizations_url": "https://api.github.com/users/Luis85/orgs",
          "repos_url": "https://api.github.com/users/Luis85/repos",
          "events_url": "https://api.github.com/users/Luis85/events{/privacy}",
          "received_events_url": "https://api.github.com/users/Luis85/received_events",
          "type": "User",
          "user_view_type": "public",
          "site_admin": false
        },
        "labels": [
          {
            "id": 10872090151,
            "node_id": "LA_kwDOSNUxQM8AAAACiAbuJw",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap:v3",
            "name": "roadmap:v3",
            "color": "22d3ee",
            "default": false,
            "description": "V3 runtime observability milestone — structured logs, transitions, quality-gate hooks"
          },
          {
            "id": 10881203496,
            "node_id": "LA_kwDOSNUxQM8AAAACiJH9KA",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/exploration",
            "name": "exploration",
            "color": "ededed",
            "default": false,
            "description": null
          },
          {
            "id": 10881203499,
            "node_id": "LA_kwDOSNUxQM8AAAACiJH9Kw",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/architecture",
            "name": "architecture",
            "color": "ededed",
            "default": false,
            "description": null
          }
        ],
        "state": "closed",
        "locked": false,
        "assignees": [],
        "milestone": null,
        "comments": 1,
        "created_at": "2026-05-06T17:18:37Z",
        "updated_at": "2026-05-08T09:26:32Z",
        "closed_at": "2026-05-08T09:26:32Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "sub_issues_summary": {
          "total": 0,
          "completed": 0,
          "percent_completed": 0
        },
        "issue_dependencies_summary": {
          "blocked_by": 0,
          "total_blocked_by": 0,
          "blocking": 0,
          "total_blocking": 0
        },
        "body": "## Context\n\nThe AI tooling ecosystem is converging on a three-layer stack:\n\n```\n┌────────────────────────────┐\n│ Agents                     │  Claude / Cursor / Codex\n└────────────┬───────────────┘\n             │ MCP\n┌────────────▼───────────────┐\n│ Capability Layer           │  tools / resources / prompts\n└────────────┬───────────────┘\n             │\n┌────────────▼───────────────┐\n│ Plugins / Integrations     │  git, workflows, domains, etc.\n└────────────────────────────┘\n```\n\n- **Agents** — reason, plan, orchestrate\n- **MCP** — standardizes the protocol between agents and capabilities\n- **Plugins** — domain-specific capability providers\n\nA separate issue already covers the MCP layer. This issue covers **plugins** — the capability providers that MCP exposes to agents.\n\n---\n\n## Problem\n\nThe current Specorator capability layer (skills, agents, commands, operational bots) is modular by design, but it lacks explicit plugin contracts:\n\n- No manifests or structured schemas\n- No versioning per capability unit\n- No discoverability surface (no registry)\n- No MCP exposure path\n- No third-party extensibility model\n\nAs the ecosystem matures, this becomes a bottleneck. Without plugin contracts, Specorator can't be consumed as a capability provider by external agents, can't version capabilities independently, and can't build a plugin marketplace or registry.\n\n---\n\n## Current Capability Map\n\nExploration of the codebase reveals four existing \"capability layers\" that map directly to plugin categories:\n\n| Current Layer | Count | Format | Plugin Category |\n|---|---|---|---|\n| `.claude/skills/` | 35 skills | `SKILL.md` + orchestration steps | **Semantic / Agent Plugins** |\n| `.claude/agents/` | 36 agents | `role.md` with YAML frontmatter | **Role / Runtime Plugins** |\n| `.claude/commands/` | 40+ commands | `command.md` with slash routing | **Command / Workflow Plugins** |\n| `agents/operational/` | 6 bots | `PROMPT.md` + `README.md` | **Scheduled / Infrastructure Plugins** |\n\nThe structure is already loosely modular — skills, agents, and commands are coupled only via file-path contracts and YAML metadata. What's missing is the **explicit contract layer** that makes them discoverable, versionable, and MCP-exportable.\n\n---\n\n## Three Plugin Categories\n\n### 1. Agent Plugins (Semantic Capabilities)\nDomain-specific capabilities that agents invoke. These are the current **skills** and **agents**.\n\nExamples from current codebase:\n- `tdd-cycle` — red → green → refactor loop\n- `discovery-sprint` — 5-phase ideation\n- `grill` — requirement interrogation\n- `architecture-reviewer` — critic agent\n- `tracer-bullet` — vertical slice decomposition\n\n### 2. Workflow Plugins (Track Conductors)\nCommand namespaces and track orchestrators. These are the current **commands** and **conductor skills**.\n\nExamples from current codebase:\n- `spec-lifecycle` — `/spec:idea` → `/spec:retro` (Stages 1–11)\n- `discovery-track` — `/discovery:start` → `/discovery:handoff`\n- `sales-cycle` — `/sales:qualify` → `/sales:order`\n- `quality-assurance` — `/quality:start` → `/quality:improve`\n\n### 3. Infrastructure Plugins (Runtime Integrations)\nScheduled routines and system integrations. These are the current **operational bots** and **scripts**.\n\nExamples from current codebase:\n- `review-bot` — daily adversarial code review\n- `docs-review-bot` — docs drift detection\n- `dep-triage-bot` — dependency update triage\n- `actions-bump-bot` — GitHub Actions version bumping\n\n---\n\n## Should We Refactor?\n\n### Findings\n\n**Current state strengths:**\n- Markdown + YAML frontmatter is fork-friendly and editable without compilation\n- Track taxonomy already frozen in [ADR-0026](../docs/adr/0026-freeze-v1-workflow-track-taxonomy.md) — stable grouping exists\n- Skills, agents, and commands are already single-responsibility — easy to wrap\n\n**Current state gaps:**\n- No manifest standard → no external discoverability\n- No schema per capability → no MCP tool export\n- No versioning per unit → can't pin capability versions\n- No install/registry mechanism → hard to extend or share\n\n**Recommendation: Phased additive approach**\n\nDo NOT replace the Markdown structure. Add plugin manifests and schemas **on top** of existing files. The existing `.claude/` structure stays unchanged — plugins are a grouping + contract layer above it.\n\n> The key insight: we're not changing how Specorator works internally. We're exposing what it already does as a structured, discoverable, versionable capability surface.\n\n---\n\n## Proposed Plugin Grouping (12 Plugin Groups)\n\nGroup by track — mirroring the frozen track taxonomy in ADR-0026:\n\n```\nplugins/\n├── core-lifecycle/        # spec:idea → spec:retro (Stages 1–11)\n│                          # Agents: analyst, pm, ux/ui-designer, architect,\n│                          #         planner, dev, qa, reviewer, release-manager,\n│                          #         sre, retrospective\n│                          # Skills: tdd-cycle, tracer-bullet, design-twice, grill\n│\n├── discovery/             # Discovery Track (5 phases)\n│                          # Agents: facilitator, product-strategist, user-researcher,\n│                          #         game-designer, divergent-thinker, critic, prototyper\n│\n├── sales-cycle/           # Sales Cycle (qualify → order)\n│                          # Agents: sales-qualifier, scoping-facilitator,\n│                          #         estimator, proposal-writer\n│\n├── quality-assurance/     # QA Track (plan → improve)\n│                          # Skills: quality-assurance, quality-metrics\n│\n├── project-management/    # Project Manager Track (P3.Express)\n│                          # Agents: project-manager, project-reviewer, project-scaffolder\n│                          # Skills: project-run, project-review, project-scaffolding\n│\n├── roadmap-management/    # Roadmap Track\n│                          # Agents: roadmap-manager\n│                          # Skills: roadmap-management\n│\n├── portfolio/             # Portfolio Track (P5 Express)\n│                          # Agents: portfolio-manager\n│                          # Skills: portfolio-track\n│\n├── design/                # Design Track\n│                          # Agents: design-lead, ux-designer, ui-designer,\n│                          #         brand-reviewer, product-page-designer\n│                          # Skills: design-twice, specorator-design, product-page\n│\n├── issue-workflows/       # Issue breakdown + draft\n│                          # Agents: issue-breakdown, issue-draft\n│                          # Skills: issue-breakdown, issue-draft, issue-pr-sync\n│\n├── template-improvement/  # Specorator self-improvement\n│                          # Skills: specorator-improvement\n│\n├── knowledge-management/  # Glossary, ADRs, domain context\n│                          # Skills: new-glossary-entry, new-adr, record-decision,\n│                          #         domain-context, arc42-baseline\n│\n└── developer-tools/       # Operational utilities\n                           # Skills: verify, tdd-cycle, tracer-bullet, grill,\n                           #         review-fix, token-budget-review\n                           # Bots: review-bot, docs-review-bot, plan-recon-bot,\n                           #       dep-triage-bot, actions-bump-bot\n```\n\n---\n\n## Plugin Manifest Standard\n\nEach plugin folder follows this structure:\n\n```\nplugins/<name>/\n├── manifest.md      # human-readable: name, version, capabilities, inputs, outputs, quality_gates\n├── schema.json      # machine-readable: structured capability schema for MCP tool export\n├── agents/          # relevant .claude/agents/ entries (reference, not copy)\n├── skills/          # relevant .claude/skills/ entries (reference, not copy)\n├── commands/        # relevant .claude/commands/ entries (reference, not copy)\n├── templates/       # relevant templates/ entries\n└── tests/           # plugin-level integration tests\n```\n\n**Example `manifest.md` (YAML frontmatter):**\n\n```yaml\n---\nname: core-lifecycle\nversion: 1.0.0\ndescription: Full 11-stage spec-driven development workflow (Specorator lifecycle)\ncapabilities:\n  - spec:idea\n  - spec:research\n  - spec:requirements\n  - spec:design\n  - spec:specify\n  - spec:tasks\n  - spec:implement\n  - spec:test\n  - spec:review\n  - spec:release\n  - spec:retro\ninputs:\n  - feature-brief or chosen-brief.md\noutputs:\n  - specs/<slug>/ (all stage artifacts)\nquality_gates:\n  - EARS notation for requirements\n  - traceability matrix complete before review\n  - retrospective mandatory\nmcp_tools:\n  - name: run_spec_stage\n    description: Execute a named Specorator spec stage\n    inputs: [stage, feature_slug]\n---\n```\n\n---\n\n## MCP Integration Path\n\nOnce plugins have `schema.json`, a Specorator MCP Server can:\n\n1. Read all `plugins/*/schema.json` at startup\n2. Register each capability as an MCP tool or resource\n3. Route MCP tool calls to the correct plugin handler\n\n```\nPlugin schema.json\n    → Specorator MCP Server\n        → any MCP-compatible agent (Claude, Cursor, Codex, custom)\n```\n\nThis gives Specorator a **universal integration surface** without changing how it works internally.\n\n---\n\n## Implications\n\n| Dimension | Assessment |\n|---|---|\n| **Risk** | Low — additive only, existing `.claude/` structure unchanged |\n| **Effort** | Medium — writing 12 manifests + grouping 40+ capabilities |\n| **Value** | High — unlocks MCP exposure, versioning, third-party extensibility |\n| **Constraint** | ADR-0026 freezes track taxonomy — plugin grouping must mirror existing tracks |\n| **Dependency** | MCP issue (separate) provides the transport layer |\n\n---\n\n## Proposed Solution: 3 Phases\n\n### Phase 1 — Manifest Standard (ADR + Spec)\n- Write an ADR proposing the plugin manifest format\n- Define `manifest.md` and `schema.json` schemas\n- Write manifests for 2–3 existing skills as proof of concept\n- **Output:** ADR + 2–3 manifest files + `plugins/README.md`\n\n### Phase 2 — Plugin Grouping\n- Create `plugins/` directory at repo root\n- Group all 35 skills, 36 agents, 40+ commands, 6 bots into 12 plugin folders\n- Write `manifest.md` + `schema.json` per plugin group\n- Update `docs/sink.md` and `AGENTS.md` to reference plugin layer\n- **Output:** `plugins/` directory fully populated\n\n### Phase 3 — MCP Server\n- Build `src/mcp-server.ts` that reads `plugins/*/schema.json`\n- Register capabilities as MCP tools/resources\n- Add MCP server config to `package.json` scripts\n- **Output:** `@luis85/specorator-mcp` package or bundled MCP server\n\n---\n\n## Open Questions\n\n- [ ] Should `plugins/` be a top-level directory or live inside `.claude/`? (Top-level suggests external facing; `.claude/` suggests Claude-only)\n- [ ] Should manifests use YAML frontmatter in `manifest.md` or a separate `manifest.json`? (Markdown is more readable; JSON is more machine-friendly — both?)\n- [ ] Should the MCP server be a separate npm package (`@luis85/specorator-mcp`) or bundled in the main package?\n- [ ] Does Phase 1 require an ADR before any files are created? (Probably yes — plugin contract is an architectural decision)\n- [ ] Should `caveman-*` utilities be a plugin or stay as standalone skills? (Low-value plugin; maybe just skip grouping)\n- [ ] How do we handle the `_shared/` skill assets that span multiple plugins?\n\n---\n\n## References\n\n- [ADR-0026: Freeze v1 workflow track taxonomy](../docs/adr/0026-freeze-v1-workflow-track-taxonomy.md) — plugin groups must mirror these tracks\n- [docs/specorator.md](../docs/specorator.md) — full workflow definition\n- [.claude/skills/README.md](../.claude/skills/README.md) — current skills catalog\n- [AGENTS.md](../AGENTS.md) — agent class table\n- MCP issue (separate) — transport layer for capability exposure",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/317/reactions",
          "total_count": 0,
          "+1": 0,
          "-1": 0,
          "laugh": 0,
          "hooray": 0,
          "confused": 0,
          "heart": 0,
          "rocket": 0,
          "eyes": 0
        },
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/317/timeline",
        "performed_via_github_app": {
          "id": 1236702,
          "client_id": "Iv23liqTIFEtdIu6Vn1r",
          "slug": "claude",
          "node_id": "A_kwHOBIuudM4AEt7e",
          "owner": {
            "login": "anthropics",
            "id": 76263028,
            "node_id": "MDEyOk9yZ2FuaXphdGlvbjc2MjYzMDI4",
            "avatar_url": "https://avatars.githubusercontent.com/u/76263028?v=4",
            "gravatar_id": "",
            "url": "https://api.github.com/users/anthropics",
            "html_url": "https://github.com/anthropics",
            "followers_url": "https://api.github.com/users/anthropics/followers",
            "following_url": "https://api.github.com/users/anthropics/following{/other_user}",
            "gists_url": "https://api.github.com/users/anthropics/gists{/gist_id}",
            "starred_url": "https://api.github.com/users/anthropics/starred{/owner}{/repo}",
            "subscriptions_url": "https://api.github.com/users/anthropics/subscriptions",
            "organizations_url": "https://api.github.com/users/anthropics/orgs",
            "repos_url": "https://api.github.com/users/anthropics/repos",
            "events_url": "https://api.github.com/users/anthropics/events{/privacy}",
            "received_events_url": "https://api.github.com/users/anthropics/received_events",
            "type": "Organization",
            "user_view_type": "public",
            "site_admin": false
          },
          "name": "Claude",
          "description": "Run Claude Code from your GitHub Pull Requests and Issues to respond to reviewer feedback, fix CI errors, or modify code, turning it into a virtual teammate that works alongside your development pipelines.\r\n\r\nThis is built on the publicly available Claude Code SDK.",
          "external_url": "https://anthropic.com/claude-code",
          "html_url": "https://github.com/apps/claude",
          "created_at": "2025-04-30T17:54:24Z",
          "updated_at": "2026-04-20T23:41:22Z",
          "permissions": {
            "actions": "read",
            "checks": "write",
            "contents": "write",
            "discussions": "write",
            "issues": "write",
            "metadata": "read",
            "pull_requests": "write",
            "repository_hooks": "write",
            "workflows": "write"
          },
          "events": [
            "check_run",
            "check_suite",
            "commit_comment",
            "discussion",
            "discussion_comment",
            "issues",
            "issue_comment",
            "merge_queue_entry",
            "pull_request",
            "pull_request_review",
            "pull_request_review_comment",
            "push",
            "release",
            "repository_dispatch",
            "sub_issues",
            "workflow_dispatch",
            "workflow_job",
            "workflow_run"
          ]
        },
        "state_reason": "completed",
        "pinned_comment": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25230996409,
      "node_id": "REFE_lADOSNUxQM8AAAABBdqfyc8AAAAF3-JzuQ",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25230996409",
      "actor": {
        "login": "Luis85",
        "id": 3923861,
        "node_id": "MDQ6VXNlcjM5MjM4NjE=",
        "avatar_url": "https://avatars.githubusercontent.com/u/3923861?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/Luis85",
        "html_url": "https://github.com/Luis85",
        "followers_url": "https://api.github.com/users/Luis85/followers",
        "following_url": "https://api.github.com/users/Luis85/following{/other_user}",
        "gists_url": "https://api.github.com/users/Luis85/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/Luis85/starred{/owner}{/repo}",
        "subscriptions_url": "https://api.github.com/users/Luis85/subscriptions",
        "organizations_url": "https://api.github.com/users/Luis85/orgs",
        "repos_url": "https://api.github.com/users/Luis85/repos",
        "events_url": "https://api.github.com/users/Luis85/events{/privacy}",
        "received_events_url": "https://api.github.com/users/Luis85/received_events",
        "type": "User",
        "user_view_type": "public",
        "site_admin": false
      },
      "event": "referenced",
      "commit_id": "9a3f08717b9772e927eb914dab0907832eced289",
      "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/9a3f08717b9772e927eb914dab0907832eced289",
      "created_at": "2026-05-06T18:21:24Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/317",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/317/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/317/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/317/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/issues/317",
        "id": 4393181129,
        "node_id": "I_kwDOSNUxQM8AAAABBdqfyQ",
        "number": 317,
        "title": "feat: define plugin architecture — slicing, grouping, and organization strategy",
        "user": {
          "login": "Luis85",
          "id": 3923861,
          "node_id": "MDQ6VXNlcjM5MjM4NjE=",
          "avatar_url": "https://avatars.githubusercontent.com/u/3923861?v=4",
          "gravatar_id": "",
          "url": "https://api.github.com/users/Luis85",
          "html_url": "https://github.com/Luis85",
          "followers_url": "https://api.github.com/users/Luis85/followers",
          "following_url": "https://api.github.com/users/Luis85/following{/other_user}",
          "gists_url": "https://api.github.com/users/Luis85/gists{/gist_id}",
          "starred_url": "https://api.github.com/users/Luis85/starred{/owner}{/repo}",
          "subscriptions_url": "https://api.github.com/users/Luis85/subscriptions",
          "organizations_url": "https://api.github.com/users/Luis85/orgs",
          "repos_url": "https://api.github.com/users/Luis85/repos",
          "events_url": "https://api.github.com/users/Luis85/events{/privacy}",
          "received_events_url": "https://api.github.com/users/Luis85/received_events",
          "type": "User",
          "user_view_type": "public",
          "site_admin": false
        },
        "labels": [
          {
            "id": 10872090151,
            "node_id": "LA_kwDOSNUxQM8AAAACiAbuJw",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap:v3",
            "name": "roadmap:v3",
            "color": "22d3ee",
            "default": false,
            "description": "V3 runtime observability milestone — structured logs, transitions, quality-gate hooks"
          },
          {
            "id": 10881203496,
            "node_id": "LA_kwDOSNUxQM8AAAACiJH9KA",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/exploration",
            "name": "exploration",
            "color": "ededed",
            "default": false,
            "description": null
          },
          {
            "id": 10881203499,
            "node_id": "LA_kwDOSNUxQM8AAAACiJH9Kw",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/architecture",
            "name": "architecture",
            "color": "ededed",
            "default": false,
            "description": null
          }
        ],
        "state": "closed",
        "locked": false,
        "assignees": [],
        "milestone": null,
        "comments": 1,
        "created_at": "2026-05-06T17:18:37Z",
        "updated_at": "2026-05-08T09:26:32Z",
        "closed_at": "2026-05-08T09:26:32Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "sub_issues_summary": {
          "total": 0,
          "completed": 0,
          "percent_completed": 0
        },
        "issue_dependencies_summary": {
          "blocked_by": 0,
          "total_blocked_by": 0,
          "blocking": 0,
          "total_blocking": 0
        },
        "body": "## Context\n\nThe AI tooling ecosystem is converging on a three-layer stack:\n\n```\n┌────────────────────────────┐\n│ Agents                     │  Claude / Cursor / Codex\n└────────────┬───────────────┘\n             │ MCP\n┌────────────▼───────────────┐\n│ Capability Layer           │  tools / resources / prompts\n└────────────┬───────────────┘\n             │\n┌────────────▼───────────────┐\n│ Plugins / Integrations     │  git, workflows, domains, etc.\n└────────────────────────────┘\n```\n\n- **Agents** — reason, plan, orchestrate\n- **MCP** — standardizes the protocol between agents and capabilities\n- **Plugins** — domain-specific capability providers\n\nA separate issue already covers the MCP layer. This issue covers **plugins** — the capability providers that MCP exposes to agents.\n\n---\n\n## Problem\n\nThe current Specorator capability layer (skills, agents, commands, operational bots) is modular by design, but it lacks explicit plugin contracts:\n\n- No manifests or structured schemas\n- No versioning per capability unit\n- No discoverability surface (no registry)\n- No MCP exposure path\n- No third-party extensibility model\n\nAs the ecosystem matures, this becomes a bottleneck. Without plugin contracts, Specorator can't be consumed as a capability provider by external agents, can't version capabilities independently, and can't build a plugin marketplace or registry.\n\n---\n\n## Current Capability Map\n\nExploration of the codebase reveals four existing \"capability layers\" that map directly to plugin categories:\n\n| Current Layer | Count | Format | Plugin Category |\n|---|---|---|---|\n| `.claude/skills/` | 35 skills | `SKILL.md` + orchestration steps | **Semantic / Agent Plugins** |\n| `.claude/agents/` | 36 agents | `role.md` with YAML frontmatter | **Role / Runtime Plugins** |\n| `.claude/commands/` | 40+ commands | `command.md` with slash routing | **Command / Workflow Plugins** |\n| `agents/operational/` | 6 bots | `PROMPT.md` + `README.md` | **Scheduled / Infrastructure Plugins** |\n\nThe structure is already loosely modular — skills, agents, and commands are coupled only via file-path contracts and YAML metadata. What's missing is the **explicit contract layer** that makes them discoverable, versionable, and MCP-exportable.\n\n---\n\n## Three Plugin Categories\n\n### 1. Agent Plugins (Semantic Capabilities)\nDomain-specific capabilities that agents invoke. These are the current **skills** and **agents**.\n\nExamples from current codebase:\n- `tdd-cycle` — red → green → refactor loop\n- `discovery-sprint` — 5-phase ideation\n- `grill` — requirement interrogation\n- `architecture-reviewer` — critic agent\n- `tracer-bullet` — vertical slice decomposition\n\n### 2. Workflow Plugins (Track Conductors)\nCommand namespaces and track orchestrators. These are the current **commands** and **conductor skills**.\n\nExamples from current codebase:\n- `spec-lifecycle` — `/spec:idea` → `/spec:retro` (Stages 1–11)\n- `discovery-track` — `/discovery:start` → `/discovery:handoff`\n- `sales-cycle` — `/sales:qualify` → `/sales:order`\n- `quality-assurance` — `/quality:start` → `/quality:improve`\n\n### 3. Infrastructure Plugins (Runtime Integrations)\nScheduled routines and system integrations. These are the current **operational bots** and **scripts**.\n\nExamples from current codebase:\n- `review-bot` — daily adversarial code review\n- `docs-review-bot` — docs drift detection\n- `dep-triage-bot` — dependency update triage\n- `actions-bump-bot` — GitHub Actions version bumping\n\n---\n\n## Should We Refactor?\n\n### Findings\n\n**Current state strengths:**\n- Markdown + YAML frontmatter is fork-friendly and editable without compilation\n- Track taxonomy already frozen in [ADR-0026](../docs/adr/0026-freeze-v1-workflow-track-taxonomy.md) — stable grouping exists\n- Skills, agents, and commands are already single-responsibility — easy to wrap\n\n**Current state gaps:**\n- No manifest standard → no external discoverability\n- No schema per capability → no MCP tool export\n- No versioning per unit → can't pin capability versions\n- No install/registry mechanism → hard to extend or share\n\n**Recommendation: Phased additive approach**\n\nDo NOT replace the Markdown structure. Add plugin manifests and schemas **on top** of existing files. The existing `.claude/` structure stays unchanged — plugins are a grouping + contract layer above it.\n\n> The key insight: we're not changing how Specorator works internally. We're exposing what it already does as a structured, discoverable, versionable capability surface.\n\n---\n\n## Proposed Plugin Grouping (12 Plugin Groups)\n\nGroup by track — mirroring the frozen track taxonomy in ADR-0026:\n\n```\nplugins/\n├── core-lifecycle/        # spec:idea → spec:retro (Stages 1–11)\n│                          # Agents: analyst, pm, ux/ui-designer, architect,\n│                          #         planner, dev, qa, reviewer, release-manager,\n│                          #         sre, retrospective\n│                          # Skills: tdd-cycle, tracer-bullet, design-twice, grill\n│\n├── discovery/             # Discovery Track (5 phases)\n│                          # Agents: facilitator, product-strategist, user-researcher,\n│                          #         game-designer, divergent-thinker, critic, prototyper\n│\n├── sales-cycle/           # Sales Cycle (qualify → order)\n│                          # Agents: sales-qualifier, scoping-facilitator,\n│                          #         estimator, proposal-writer\n│\n├── quality-assurance/     # QA Track (plan → improve)\n│                          # Skills: quality-assurance, quality-metrics\n│\n├── project-management/    # Project Manager Track (P3.Express)\n│                          # Agents: project-manager, project-reviewer, project-scaffolder\n│                          # Skills: project-run, project-review, project-scaffolding\n│\n├── roadmap-management/    # Roadmap Track\n│                          # Agents: roadmap-manager\n│                          # Skills: roadmap-management\n│\n├── portfolio/             # Portfolio Track (P5 Express)\n│                          # Agents: portfolio-manager\n│                          # Skills: portfolio-track\n│\n├── design/                # Design Track\n│                          # Agents: design-lead, ux-designer, ui-designer,\n│                          #         brand-reviewer, product-page-designer\n│                          # Skills: design-twice, specorator-design, product-page\n│\n├── issue-workflows/       # Issue breakdown + draft\n│                          # Agents: issue-breakdown, issue-draft\n│                          # Skills: issue-breakdown, issue-draft, issue-pr-sync\n│\n├── template-improvement/  # Specorator self-improvement\n│                          # Skills: specorator-improvement\n│\n├── knowledge-management/  # Glossary, ADRs, domain context\n│                          # Skills: new-glossary-entry, new-adr, record-decision,\n│                          #         domain-context, arc42-baseline\n│\n└── developer-tools/       # Operational utilities\n                           # Skills: verify, tdd-cycle, tracer-bullet, grill,\n                           #         review-fix, token-budget-review\n                           # Bots: review-bot, docs-review-bot, plan-recon-bot,\n                           #       dep-triage-bot, actions-bump-bot\n```\n\n---\n\n## Plugin Manifest Standard\n\nEach plugin folder follows this structure:\n\n```\nplugins/<name>/\n├── manifest.md      # human-readable: name, version, capabilities, inputs, outputs, quality_gates\n├── schema.json      # machine-readable: structured capability schema for MCP tool export\n├── agents/          # relevant .claude/agents/ entries (reference, not copy)\n├── skills/          # relevant .claude/skills/ entries (reference, not copy)\n├── commands/        # relevant .claude/commands/ entries (reference, not copy)\n├── templates/       # relevant templates/ entries\n└── tests/           # plugin-level integration tests\n```\n\n**Example `manifest.md` (YAML frontmatter):**\n\n```yaml\n---\nname: core-lifecycle\nversion: 1.0.0\ndescription: Full 11-stage spec-driven development workflow (Specorator lifecycle)\ncapabilities:\n  - spec:idea\n  - spec:research\n  - spec:requirements\n  - spec:design\n  - spec:specify\n  - spec:tasks\n  - spec:implement\n  - spec:test\n  - spec:review\n  - spec:release\n  - spec:retro\ninputs:\n  - feature-brief or chosen-brief.md\noutputs:\n  - specs/<slug>/ (all stage artifacts)\nquality_gates:\n  - EARS notation for requirements\n  - traceability matrix complete before review\n  - retrospective mandatory\nmcp_tools:\n  - name: run_spec_stage\n    description: Execute a named Specorator spec stage\n    inputs: [stage, feature_slug]\n---\n```\n\n---\n\n## MCP Integration Path\n\nOnce plugins have `schema.json`, a Specorator MCP Server can:\n\n1. Read all `plugins/*/schema.json` at startup\n2. Register each capability as an MCP tool or resource\n3. Route MCP tool calls to the correct plugin handler\n\n```\nPlugin schema.json\n    → Specorator MCP Server\n        → any MCP-compatible agent (Claude, Cursor, Codex, custom)\n```\n\nThis gives Specorator a **universal integration surface** without changing how it works internally.\n\n---\n\n## Implications\n\n| Dimension | Assessment |\n|---|---|\n| **Risk** | Low — additive only, existing `.claude/` structure unchanged |\n| **Effort** | Medium — writing 12 manifests + grouping 40+ capabilities |\n| **Value** | High — unlocks MCP exposure, versioning, third-party extensibility |\n| **Constraint** | ADR-0026 freezes track taxonomy — plugin grouping must mirror existing tracks |\n| **Dependency** | MCP issue (separate) provides the transport layer |\n\n---\n\n## Proposed Solution: 3 Phases\n\n### Phase 1 — Manifest Standard (ADR + Spec)\n- Write an ADR proposing the plugin manifest format\n- Define `manifest.md` and `schema.json` schemas\n- Write manifests for 2–3 existing skills as proof of concept\n- **Output:** ADR + 2–3 manifest files + `plugins/README.md`\n\n### Phase 2 — Plugin Grouping\n- Create `plugins/` directory at repo root\n- Group all 35 skills, 36 agents, 40+ commands, 6 bots into 12 plugin folders\n- Write `manifest.md` + `schema.json` per plugin group\n- Update `docs/sink.md` and `AGENTS.md` to reference plugin layer\n- **Output:** `plugins/` directory fully populated\n\n### Phase 3 — MCP Server\n- Build `src/mcp-server.ts` that reads `plugins/*/schema.json`\n- Register capabilities as MCP tools/resources\n- Add MCP server config to `package.json` scripts\n- **Output:** `@luis85/specorator-mcp` package or bundled MCP server\n\n---\n\n## Open Questions\n\n- [ ] Should `plugins/` be a top-level directory or live inside `.claude/`? (Top-level suggests external facing; `.claude/` suggests Claude-only)\n- [ ] Should manifests use YAML frontmatter in `manifest.md` or a separate `manifest.json`? (Markdown is more readable; JSON is more machine-friendly — both?)\n- [ ] Should the MCP server be a separate npm package (`@luis85/specorator-mcp`) or bundled in the main package?\n- [ ] Does Phase 1 require an ADR before any files are created? (Probably yes — plugin contract is an architectural decision)\n- [ ] Should `caveman-*` utilities be a plugin or stay as standalone skills? (Low-value plugin; maybe just skip grouping)\n- [ ] How do we handle the `_shared/` skill assets that span multiple plugins?\n\n---\n\n## References\n\n- [ADR-0026: Freeze v1 workflow track taxonomy](../docs/adr/0026-freeze-v1-workflow-track-taxonomy.md) — plugin groups must mirror these tracks\n- [docs/specorator.md](../docs/specorator.md) — full workflow definition\n- [.claude/skills/README.md](../.claude/skills/README.md) — current skills catalog\n- [AGENTS.md](../AGENTS.md) — agent class table\n- MCP issue (separate) — transport layer for capability exposure",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/317/reactions",
          "total_count": 0,
          "+1": 0,
          "-1": 0,
          "laugh": 0,
          "hooray": 0,
          "confused": 0,
          "heart": 0,
          "rocket": 0,
          "eyes": 0
        },
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/317/timeline",
        "performed_via_github_app": {
          "id": 1236702,
          "client_id": "Iv23liqTIFEtdIu6Vn1r",
          "slug": "claude",
          "node_id": "A_kwHOBIuudM4AEt7e",
          "owner": {
            "login": "anthropics",
            "id": 76263028,
            "node_id": "MDEyOk9yZ2FuaXphdGlvbjc2MjYzMDI4",
            "avatar_url": "https://avatars.githubusercontent.com/u/76263028?v=4",
            "gravatar_id": "",
            "url": "https://api.github.com/users/anthropics",
            "html_url": "https://github.com/anthropics",
            "followers_url": "https://api.github.com/users/anthropics/followers",
            "following_url": "https://api.github.com/users/anthropics/following{/other_user}",
            "gists_url": "https://api.github.com/users/anthropics/gists{/gist_id}",
            "starred_url": "https://api.github.com/users/anthropics/starred{/owner}{/repo}",
            "subscriptions_url": "https://api.github.com/users/anthropics/subscriptions",
            "organizations_url": "https://api.github.com/users/anthropics/orgs",
            "repos_url": "https://api.github.com/users/anthropics/repos",
            "events_url": "https://api.github.com/users/anthropics/events{/privacy}",
            "received_events_url": "https://api.github.com/users/anthropics/received_events",
            "type": "Organization",
            "user_view_type": "public",
            "site_admin": false
          },
          "name": "Claude",
          "description": "Run Claude Code from your GitHub Pull Requests and Issues to respond to reviewer feedback, fix CI errors, or modify code, turning it into a virtual teammate that works alongside your development pipelines.\r\n\r\nThis is built on the publicly available Claude Code SDK.",
          "external_url": "https://anthropic.com/claude-code",
          "html_url": "https://github.com/apps/claude",
          "created_at": "2025-04-30T17:54:24Z",
          "updated_at": "2026-04-20T23:41:22Z",
          "permissions": {
            "actions": "read",
            "checks": "write",
            "contents": "write",
            "discussions": "write",
            "issues": "write",
            "metadata": "read",
            "pull_requests": "write",
            "repository_hooks": "write",
            "workflows": "write"
          },
          "events": [
            "check_run",
            "check_suite",
            "commit_comment",
            "discussion",
            "discussion_comment",
            "issues",
            "issue_comment",
            "merge_queue_entry",
            "pull_request",
            "pull_request_review",
            "pull_request_review_comment",
            "push",
            "release",
            "repository_dispatch",
            "sub_issues",
            "workflow_dispatch",
            "workflow_job",
            "workflow_run"
          ]
        },
        "state_reason": "completed",
        "pinned_comment": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25229304615,
      "node_id": "LE_lADOSNUxQM8AAAABBdqfyc8AAAAF38ijJw",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25229304615",
      "actor": {
        "login": "Luis85",
        "id": 3923861,
        "node_id": "MDQ6VXNlcjM5MjM4NjE=",
        "avatar_url": "https://avatars.githubusercontent.com/u/3923861?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/Luis85",
        "html_url": "https://github.com/Luis85",
        "followers_url": "https://api.github.com/users/Luis85/followers",
        "following_url": "https://api.github.com/users/Luis85/following{/other_user}",
        "gists_url": "https://api.github.com/users/Luis85/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/Luis85/starred{/owner}{/repo}",
        "subscriptions_url": "https://api.github.com/users/Luis85/subscriptions",
        "organizations_url": "https://api.github.com/users/Luis85/orgs",
        "repos_url": "https://api.github.com/users/Luis85/repos",
        "events_url": "https://api.github.com/users/Luis85/events{/privacy}",
        "received_events_url": "https://api.github.com/users/Luis85/received_events",
        "type": "User",
        "user_view_type": "public",
        "site_admin": false
      },
      "event": "labeled",
      "commit_id": null,
      "commit_url": null,
      "created_at": "2026-05-06T17:26:42Z",
      "label": {
        "name": "roadmap:v3",
        "color": "22d3ee"
      },
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/317",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/317/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/317/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/317/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/issues/317",
        "id": 4393181129,
        "node_id": "I_kwDOSNUxQM8AAAABBdqfyQ",
        "number": 317,
        "title": "feat: define plugin architecture — slicing, grouping, and organization strategy",
        "user": {
          "login": "Luis85",
          "id": 3923861,
          "node_id": "MDQ6VXNlcjM5MjM4NjE=",
          "avatar_url": "https://avatars.githubusercontent.com/u/3923861?v=4",
          "gravatar_id": "",
          "url": "https://api.github.com/users/Luis85",
          "html_url": "https://github.com/Luis85",
          "followers_url": "https://api.github.com/users/Luis85/followers",
          "following_url": "https://api.github.com/users/Luis85/following{/other_user}",
          "gists_url": "https://api.github.com/users/Luis85/gists{/gist_id}",
          "starred_url": "https://api.github.com/users/Luis85/starred{/owner}{/repo}",
          "subscriptions_url": "https://api.github.com/users/Luis85/subscriptions",
          "organizations_url": "https://api.github.com/users/Luis85/orgs",
          "repos_url": "https://api.github.com/users/Luis85/repos",
          "events_url": "https://api.github.com/users/Luis85/events{/privacy}",
          "received_events_url": "https://api.github.com/users/Luis85/received_events",
          "type": "User",
          "user_view_type": "public",
          "site_admin": false
        },
        "labels": [
          {
            "id": 10872090151,
            "node_id": "LA_kwDOSNUxQM8AAAACiAbuJw",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap:v3",
            "name": "roadmap:v3",
            "color": "22d3ee",
            "default": false,
            "description": "V3 runtime observability milestone — structured logs, transitions, quality-gate hooks"
          },
          {
            "id": 10881203496,
            "node_id": "LA_kwDOSNUxQM8AAAACiJH9KA",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/exploration",
            "name": "exploration",
            "color": "ededed",
            "default": false,
            "description": null
          },
          {
            "id": 10881203499,
            "node_id": "LA_kwDOSNUxQM8AAAACiJH9Kw",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/architecture",
            "name": "architecture",
            "color": "ededed",
            "default": false,
            "description": null
          }
        ],
        "state": "closed",
        "locked": false,
        "assignees": [],
        "milestone": null,
        "comments": 1,
        "created_at": "2026-05-06T17:18:37Z",
        "updated_at": "2026-05-08T09:26:32Z",
        "closed_at": "2026-05-08T09:26:32Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "sub_issues_summary": {
          "total": 0,
          "completed": 0,
          "percent_completed": 0
        },
        "issue_dependencies_summary": {
          "blocked_by": 0,
          "total_blocked_by": 0,
          "blocking": 0,
          "total_blocking": 0
        },
        "body": "## Context\n\nThe AI tooling ecosystem is converging on a three-layer stack:\n\n```\n┌────────────────────────────┐\n│ Agents                     │  Claude / Cursor / Codex\n└────────────┬───────────────┘\n             │ MCP\n┌────────────▼───────────────┐\n│ Capability Layer           │  tools / resources / prompts\n└────────────┬───────────────┘\n             │\n┌────────────▼───────────────┐\n│ Plugins / Integrations     │  git, workflows, domains, etc.\n└────────────────────────────┘\n```\n\n- **Agents** — reason, plan, orchestrate\n- **MCP** — standardizes the protocol between agents and capabilities\n- **Plugins** — domain-specific capability providers\n\nA separate issue already covers the MCP layer. This issue covers **plugins** — the capability providers that MCP exposes to agents.\n\n---\n\n## Problem\n\nThe current Specorator capability layer (skills, agents, commands, operational bots) is modular by design, but it lacks explicit plugin contracts:\n\n- No manifests or structured schemas\n- No versioning per capability unit\n- No discoverability surface (no registry)\n- No MCP exposure path\n- No third-party extensibility model\n\nAs the ecosystem matures, this becomes a bottleneck. Without plugin contracts, Specorator can't be consumed as a capability provider by external agents, can't version capabilities independently, and can't build a plugin marketplace or registry.\n\n---\n\n## Current Capability Map\n\nExploration of the codebase reveals four existing \"capability layers\" that map directly to plugin categories:\n\n| Current Layer | Count | Format | Plugin Category |\n|---|---|---|---|\n| `.claude/skills/` | 35 skills | `SKILL.md` + orchestration steps | **Semantic / Agent Plugins** |\n| `.claude/agents/` | 36 agents | `role.md` with YAML frontmatter | **Role / Runtime Plugins** |\n| `.claude/commands/` | 40+ commands | `command.md` with slash routing | **Command / Workflow Plugins** |\n| `agents/operational/` | 6 bots | `PROMPT.md` + `README.md` | **Scheduled / Infrastructure Plugins** |\n\nThe structure is already loosely modular — skills, agents, and commands are coupled only via file-path contracts and YAML metadata. What's missing is the **explicit contract layer** that makes them discoverable, versionable, and MCP-exportable.\n\n---\n\n## Three Plugin Categories\n\n### 1. Agent Plugins (Semantic Capabilities)\nDomain-specific capabilities that agents invoke. These are the current **skills** and **agents**.\n\nExamples from current codebase:\n- `tdd-cycle` — red → green → refactor loop\n- `discovery-sprint` — 5-phase ideation\n- `grill` — requirement interrogation\n- `architecture-reviewer` — critic agent\n- `tracer-bullet` — vertical slice decomposition\n\n### 2. Workflow Plugins (Track Conductors)\nCommand namespaces and track orchestrators. These are the current **commands** and **conductor skills**.\n\nExamples from current codebase:\n- `spec-lifecycle` — `/spec:idea` → `/spec:retro` (Stages 1–11)\n- `discovery-track` — `/discovery:start` → `/discovery:handoff`\n- `sales-cycle` — `/sales:qualify` → `/sales:order`\n- `quality-assurance` — `/quality:start` → `/quality:improve`\n\n### 3. Infrastructure Plugins (Runtime Integrations)\nScheduled routines and system integrations. These are the current **operational bots** and **scripts**.\n\nExamples from current codebase:\n- `review-bot` — daily adversarial code review\n- `docs-review-bot` — docs drift detection\n- `dep-triage-bot` — dependency update triage\n- `actions-bump-bot` — GitHub Actions version bumping\n\n---\n\n## Should We Refactor?\n\n### Findings\n\n**Current state strengths:**\n- Markdown + YAML frontmatter is fork-friendly and editable without compilation\n- Track taxonomy already frozen in [ADR-0026](../docs/adr/0026-freeze-v1-workflow-track-taxonomy.md) — stable grouping exists\n- Skills, agents, and commands are already single-responsibility — easy to wrap\n\n**Current state gaps:**\n- No manifest standard → no external discoverability\n- No schema per capability → no MCP tool export\n- No versioning per unit → can't pin capability versions\n- No install/registry mechanism → hard to extend or share\n\n**Recommendation: Phased additive approach**\n\nDo NOT replace the Markdown structure. Add plugin manifests and schemas **on top** of existing files. The existing `.claude/` structure stays unchanged — plugins are a grouping + contract layer above it.\n\n> The key insight: we're not changing how Specorator works internally. We're exposing what it already does as a structured, discoverable, versionable capability surface.\n\n---\n\n## Proposed Plugin Grouping (12 Plugin Groups)\n\nGroup by track — mirroring the frozen track taxonomy in ADR-0026:\n\n```\nplugins/\n├── core-lifecycle/        # spec:idea → spec:retro (Stages 1–11)\n│                          # Agents: analyst, pm, ux/ui-designer, architect,\n│                          #         planner, dev, qa, reviewer, release-manager,\n│                          #         sre, retrospective\n│                          # Skills: tdd-cycle, tracer-bullet, design-twice, grill\n│\n├── discovery/             # Discovery Track (5 phases)\n│                          # Agents: facilitator, product-strategist, user-researcher,\n│                          #         game-designer, divergent-thinker, critic, prototyper\n│\n├── sales-cycle/           # Sales Cycle (qualify → order)\n│                          # Agents: sales-qualifier, scoping-facilitator,\n│                          #         estimator, proposal-writer\n│\n├── quality-assurance/     # QA Track (plan → improve)\n│                          # Skills: quality-assurance, quality-metrics\n│\n├── project-management/    # Project Manager Track (P3.Express)\n│                          # Agents: project-manager, project-reviewer, project-scaffolder\n│                          # Skills: project-run, project-review, project-scaffolding\n│\n├── roadmap-management/    # Roadmap Track\n│                          # Agents: roadmap-manager\n│                          # Skills: roadmap-management\n│\n├── portfolio/             # Portfolio Track (P5 Express)\n│                          # Agents: portfolio-manager\n│                          # Skills: portfolio-track\n│\n├── design/                # Design Track\n│                          # Agents: design-lead, ux-designer, ui-designer,\n│                          #         brand-reviewer, product-page-designer\n│                          # Skills: design-twice, specorator-design, product-page\n│\n├── issue-workflows/       # Issue breakdown + draft\n│                          # Agents: issue-breakdown, issue-draft\n│                          # Skills: issue-breakdown, issue-draft, issue-pr-sync\n│\n├── template-improvement/  # Specorator self-improvement\n│                          # Skills: specorator-improvement\n│\n├── knowledge-management/  # Glossary, ADRs, domain context\n│                          # Skills: new-glossary-entry, new-adr, record-decision,\n│                          #         domain-context, arc42-baseline\n│\n└── developer-tools/       # Operational utilities\n                           # Skills: verify, tdd-cycle, tracer-bullet, grill,\n                           #         review-fix, token-budget-review\n                           # Bots: review-bot, docs-review-bot, plan-recon-bot,\n                           #       dep-triage-bot, actions-bump-bot\n```\n\n---\n\n## Plugin Manifest Standard\n\nEach plugin folder follows this structure:\n\n```\nplugins/<name>/\n├── manifest.md      # human-readable: name, version, capabilities, inputs, outputs, quality_gates\n├── schema.json      # machine-readable: structured capability schema for MCP tool export\n├── agents/          # relevant .claude/agents/ entries (reference, not copy)\n├── skills/          # relevant .claude/skills/ entries (reference, not copy)\n├── commands/        # relevant .claude/commands/ entries (reference, not copy)\n├── templates/       # relevant templates/ entries\n└── tests/           # plugin-level integration tests\n```\n\n**Example `manifest.md` (YAML frontmatter):**\n\n```yaml\n---\nname: core-lifecycle\nversion: 1.0.0\ndescription: Full 11-stage spec-driven development workflow (Specorator lifecycle)\ncapabilities:\n  - spec:idea\n  - spec:research\n  - spec:requirements\n  - spec:design\n  - spec:specify\n  - spec:tasks\n  - spec:implement\n  - spec:test\n  - spec:review\n  - spec:release\n  - spec:retro\ninputs:\n  - feature-brief or chosen-brief.md\noutputs:\n  - specs/<slug>/ (all stage artifacts)\nquality_gates:\n  - EARS notation for requirements\n  - traceability matrix complete before review\n  - retrospective mandatory\nmcp_tools:\n  - name: run_spec_stage\n    description: Execute a named Specorator spec stage\n    inputs: [stage, feature_slug]\n---\n```\n\n---\n\n## MCP Integration Path\n\nOnce plugins have `schema.json`, a Specorator MCP Server can:\n\n1. Read all `plugins/*/schema.json` at startup\n2. Register each capability as an MCP tool or resource\n3. Route MCP tool calls to the correct plugin handler\n\n```\nPlugin schema.json\n    → Specorator MCP Server\n        → any MCP-compatible agent (Claude, Cursor, Codex, custom)\n```\n\nThis gives Specorator a **universal integration surface** without changing how it works internally.\n\n---\n\n## Implications\n\n| Dimension | Assessment |\n|---|---|\n| **Risk** | Low — additive only, existing `.claude/` structure unchanged |\n| **Effort** | Medium — writing 12 manifests + grouping 40+ capabilities |\n| **Value** | High — unlocks MCP exposure, versioning, third-party extensibility |\n| **Constraint** | ADR-0026 freezes track taxonomy — plugin grouping must mirror existing tracks |\n| **Dependency** | MCP issue (separate) provides the transport layer |\n\n---\n\n## Proposed Solution: 3 Phases\n\n### Phase 1 — Manifest Standard (ADR + Spec)\n- Write an ADR proposing the plugin manifest format\n- Define `manifest.md` and `schema.json` schemas\n- Write manifests for 2–3 existing skills as proof of concept\n- **Output:** ADR + 2–3 manifest files + `plugins/README.md`\n\n### Phase 2 — Plugin Grouping\n- Create `plugins/` directory at repo root\n- Group all 35 skills, 36 agents, 40+ commands, 6 bots into 12 plugin folders\n- Write `manifest.md` + `schema.json` per plugin group\n- Update `docs/sink.md` and `AGENTS.md` to reference plugin layer\n- **Output:** `plugins/` directory fully populated\n\n### Phase 3 — MCP Server\n- Build `src/mcp-server.ts` that reads `plugins/*/schema.json`\n- Register capabilities as MCP tools/resources\n- Add MCP server config to `package.json` scripts\n- **Output:** `@luis85/specorator-mcp` package or bundled MCP server\n\n---\n\n## Open Questions\n\n- [ ] Should `plugins/` be a top-level directory or live inside `.claude/`? (Top-level suggests external facing; `.claude/` suggests Claude-only)\n- [ ] Should manifests use YAML frontmatter in `manifest.md` or a separate `manifest.json`? (Markdown is more readable; JSON is more machine-friendly — both?)\n- [ ] Should the MCP server be a separate npm package (`@luis85/specorator-mcp`) or bundled in the main package?\n- [ ] Does Phase 1 require an ADR before any files are created? (Probably yes — plugin contract is an architectural decision)\n- [ ] Should `caveman-*` utilities be a plugin or stay as standalone skills? (Low-value plugin; maybe just skip grouping)\n- [ ] How do we handle the `_shared/` skill assets that span multiple plugins?\n\n---\n\n## References\n\n- [ADR-0026: Freeze v1 workflow track taxonomy](../docs/adr/0026-freeze-v1-workflow-track-taxonomy.md) — plugin groups must mirror these tracks\n- [docs/specorator.md](../docs/specorator.md) — full workflow definition\n- [.claude/skills/README.md](../.claude/skills/README.md) — current skills catalog\n- [AGENTS.md](../AGENTS.md) — agent class table\n- MCP issue (separate) — transport layer for capability exposure",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/317/reactions",
          "total_count": 0,
          "+1": 0,
          "-1": 0,
          "laugh": 0,
          "hooray": 0,
          "confused": 0,
          "heart": 0,
          "rocket": 0,
          "eyes": 0
        },
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/317/timeline",
        "performed_via_github_app": {
          "id": 1236702,
          "client_id": "Iv23liqTIFEtdIu6Vn1r",
          "slug": "claude",
          "node_id": "A_kwHOBIuudM4AEt7e",
          "owner": {
            "login": "anthropics",
            "id": 76263028,
            "node_id": "MDEyOk9yZ2FuaXphdGlvbjc2MjYzMDI4",
            "avatar_url": "https://avatars.githubusercontent.com/u/76263028?v=4",
            "gravatar_id": "",
            "url": "https://api.github.com/users/anthropics",
            "html_url": "https://github.com/anthropics",
            "followers_url": "https://api.github.com/users/anthropics/followers",
            "following_url": "https://api.github.com/users/anthropics/following{/other_user}",
            "gists_url": "https://api.github.com/users/anthropics/gists{/gist_id}",
            "starred_url": "https://api.github.com/users/anthropics/starred{/owner}{/repo}",
            "subscriptions_url": "https://api.github.com/users/anthropics/subscriptions",
            "organizations_url": "https://api.github.com/users/anthropics/orgs",
            "repos_url": "https://api.github.com/users/anthropics/repos",
            "events_url": "https://api.github.com/users/anthropics/events{/privacy}",
            "received_events_url": "https://api.github.com/users/anthropics/received_events",
            "type": "Organization",
            "user_view_type": "public",
            "site_admin": false
          },
          "name": "Claude",
          "description": "Run Claude Code from your GitHub Pull Requests and Issues to respond to reviewer feedback, fix CI errors, or modify code, turning it into a virtual teammate that works alongside your development pipelines.\r\n\r\nThis is built on the publicly available Claude Code SDK.",
          "external_url": "https://anthropic.com/claude-code",
          "html_url": "https://github.com/apps/claude",
          "created_at": "2025-04-30T17:54:24Z",
          "updated_at": "2026-04-20T23:41:22Z",
          "permissions": {
            "actions": "read",
            "checks": "write",
            "contents": "write",
            "discussions": "write",
            "issues": "write",
            "metadata": "read",
            "pull_requests": "write",
            "repository_hooks": "write",
            "workflows": "write"
          },
          "events": [
            "check_run",
            "check_suite",
            "commit_comment",
            "discussion",
            "discussion_comment",
            "issues",
            "issue_comment",
            "merge_queue_entry",
            "pull_request",
            "pull_request_review",
            "pull_request_review_comment",
            "push",
            "release",
            "repository_dispatch",
            "sub_issues",
            "workflow_dispatch",
            "workflow_job",
            "workflow_run"
          ]
        },
        "state_reason": "completed",
        "pinned_comment": null
      },
      "performed_via_github_app": {
        "id": 1236702,
        "client_id": "Iv23liqTIFEtdIu6Vn1r",
        "slug": "claude",
        "node_id": "A_kwHOBIuudM4AEt7e",
        "owner": {
          "login": "anthropics",
          "id": 76263028,
          "node_id": "MDEyOk9yZ2FuaXphdGlvbjc2MjYzMDI4",
          "avatar_url": "https://avatars.githubusercontent.com/u/76263028?v=4",
          "gravatar_id": "",
          "url": "https://api.github.com/users/anthropics",
          "html_url": "https://github.com/anthropics",
          "followers_url": "https://api.github.com/users/anthropics/followers",
          "following_url": "https://api.github.com/users/anthropics/following{/other_user}",
          "gists_url": "https://api.github.com/users/anthropics/gists{/gist_id}",
          "starred_url": "https://api.github.com/users/anthropics/starred{/owner}{/repo}",
          "subscriptions_url": "https://api.github.com/users/anthropics/subscriptions",
          "organizations_url": "https://api.github.com/users/anthropics/orgs",
          "repos_url": "https://api.github.com/users/anthropics/repos",
          "events_url": "https://api.github.com/users/anthropics/events{/privacy}",
          "received_events_url": "https://api.github.com/users/anthropics/received_events",
          "type": "Organization",
          "user_view_type": "public",
          "site_admin": false
        },
        "name": "Claude",
        "description": "Run Claude Code from your GitHub Pull Requests and Issues to respond to reviewer feedback, fix CI errors, or modify code, turning it into a virtual teammate that works alongside your development pipelines.\r\n\r\nThis is built on the publicly available Claude Code SDK.",
        "external_url": "https://anthropic.com/claude-code",
        "html_url": "https://github.com/apps/claude",
        "created_at": "2025-04-30T17:54:24Z",
        "updated_at": "2026-04-20T23:41:22Z",
        "permissions": {
          "actions": "read",
          "checks": "write",
          "contents": "write",
          "discussions": "write",
          "issues": "write",
          "metadata": "read",
          "pull_requests": "write",
          "repository_hooks": "write",
          "workflows": "write"
        },
        "events": [
          "check_run",
          "check_suite",
          "commit_comment",
          "discussion",
          "discussion_comment",
          "issues",
          "issue_comment",
          "merge_queue_entry",
          "pull_request",
          "pull_request_review",
          "pull_request_review_comment",
          "push",
          "release",
          "repository_dispatch",
          "sub_issues",
          "workflow_dispatch",
          "workflow_job",
          "workflow_run"
        ]
      }
    },
    {
      "id": 25229059004,
      "node_id": "LE_lADOSNUxQM8AAAABBdqfyc8AAAAF38TjvA",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25229059004",
      "actor": {
        "login": "Luis85",
        "id": 3923861,
        "node_id": "MDQ6VXNlcjM5MjM4NjE=",
        "avatar_url": "https://avatars.githubusercontent.com/u/3923861?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/Luis85",
        "html_url": "https://github.com/Luis85",
        "followers_url": "https://api.github.com/users/Luis85/followers",
        "following_url": "https://api.github.com/users/Luis85/following{/other_user}",
        "gists_url": "https://api.github.com/users/Luis85/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/Luis85/starred{/owner}{/repo}",
        "subscriptions_url": "https://api.github.com/users/Luis85/subscriptions",
        "organizations_url": "https://api.github.com/users/Luis85/orgs",
        "repos_url": "https://api.github.com/users/Luis85/repos",
        "events_url": "https://api.github.com/users/Luis85/events{/privacy}",
        "received_events_url": "https://api.github.com/users/Luis85/received_events",
        "type": "User",
        "user_view_type": "public",
        "site_admin": false
      },
      "event": "labeled",
      "commit_id": null,
      "commit_url": null,
      "created_at": "2026-05-06T17:18:39Z",
      "label": {
        "name": "architecture",
        "color": "ededed"
      },
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/317",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/317/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/317/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/317/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/issues/317",
        "id": 4393181129,
        "node_id": "I_kwDOSNUxQM8AAAABBdqfyQ",
        "number": 317,
        "title": "feat: define plugin architecture — slicing, grouping, and organization strategy",
        "user": {
          "login": "Luis85",
          "id": 3923861,
          "node_id": "MDQ6VXNlcjM5MjM4NjE=",
          "avatar_url": "https://avatars.githubusercontent.com/u/3923861?v=4",
          "gravatar_id": "",
          "url": "https://api.github.com/users/Luis85",
          "html_url": "https://github.com/Luis85",
          "followers_url": "https://api.github.com/users/Luis85/followers",
          "following_url": "https://api.github.com/users/Luis85/following{/other_user}",
          "gists_url": "https://api.github.com/users/Luis85/gists{/gist_id}",
          "starred_url": "https://api.github.com/users/Luis85/starred{/owner}{/repo}",
          "subscriptions_url": "https://api.github.com/users/Luis85/subscriptions",
          "organizations_url": "https://api.github.com/users/Luis85/orgs",
          "repos_url": "https://api.github.com/users/Luis85/repos",
          "events_url": "https://api.github.com/users/Luis85/events{/privacy}",
          "received_events_url": "https://api.github.com/users/Luis85/received_events",
          "type": "User",
          "user_view_type": "public",
          "site_admin": false
        },
        "labels": [
          {
            "id": 10872090151,
            "node_id": "LA_kwDOSNUxQM8AAAACiAbuJw",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap:v3",
            "name": "roadmap:v3",
            "color": "22d3ee",
            "default": false,
            "description": "V3 runtime observability milestone — structured logs, transitions, quality-gate hooks"
          },
          {
            "id": 10881203496,
            "node_id": "LA_kwDOSNUxQM8AAAACiJH9KA",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/exploration",
            "name": "exploration",
            "color": "ededed",
            "default": false,
            "description": null
          },
          {
            "id": 10881203499,
            "node_id": "LA_kwDOSNUxQM8AAAACiJH9Kw",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/architecture",
            "name": "architecture",
            "color": "ededed",
            "default": false,
            "description": null
          }
        ],
        "state": "closed",
        "locked": false,
        "assignees": [],
        "milestone": null,
        "comments": 1,
        "created_at": "2026-05-06T17:18:37Z",
        "updated_at": "2026-05-08T09:26:32Z",
        "closed_at": "2026-05-08T09:26:32Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "sub_issues_summary": {
          "total": 0,
          "completed": 0,
          "percent_completed": 0
        },
        "issue_dependencies_summary": {
          "blocked_by": 0,
          "total_blocked_by": 0,
          "blocking": 0,
          "total_blocking": 0
        },
        "body": "## Context\n\nThe AI tooling ecosystem is converging on a three-layer stack:\n\n```\n┌────────────────────────────┐\n│ Agents                     │  Claude / Cursor / Codex\n└────────────┬───────────────┘\n             │ MCP\n┌────────────▼───────────────┐\n│ Capability Layer           │  tools / resources / prompts\n└────────────┬───────────────┘\n             │\n┌────────────▼───────────────┐\n│ Plugins / Integrations     │  git, workflows, domains, etc.\n└────────────────────────────┘\n```\n\n- **Agents** — reason, plan, orchestrate\n- **MCP** — standardizes the protocol between agents and capabilities\n- **Plugins** — domain-specific capability providers\n\nA separate issue already covers the MCP layer. This issue covers **plugins** — the capability providers that MCP exposes to agents.\n\n---\n\n## Problem\n\nThe current Specorator capability layer (skills, agents, commands, operational bots) is modular by design, but it lacks explicit plugin contracts:\n\n- No manifests or structured schemas\n- No versioning per capability unit\n- No discoverability surface (no registry)\n- No MCP exposure path\n- No third-party extensibility model\n\nAs the ecosystem matures, this becomes a bottleneck. Without plugin contracts, Specorator can't be consumed as a capability provider by external agents, can't version capabilities independently, and can't build a plugin marketplace or registry.\n\n---\n\n## Current Capability Map\n\nExploration of the codebase reveals four existing \"capability layers\" that map directly to plugin categories:\n\n| Current Layer | Count | Format | Plugin Category |\n|---|---|---|---|\n| `.claude/skills/` | 35 skills | `SKILL.md` + orchestration steps | **Semantic / Agent Plugins** |\n| `.claude/agents/` | 36 agents | `role.md` with YAML frontmatter | **Role / Runtime Plugins** |\n| `.claude/commands/` | 40+ commands | `command.md` with slash routing | **Command / Workflow Plugins** |\n| `agents/operational/` | 6 bots | `PROMPT.md` + `README.md` | **Scheduled / Infrastructure Plugins** |\n\nThe structure is already loosely modular — skills, agents, and commands are coupled only via file-path contracts and YAML metadata. What's missing is the **explicit contract layer** that makes them discoverable, versionable, and MCP-exportable.\n\n---\n\n## Three Plugin Categories\n\n### 1. Agent Plugins (Semantic Capabilities)\nDomain-specific capabilities that agents invoke. These are the current **skills** and **agents**.\n\nExamples from current codebase:\n- `tdd-cycle` — red → green → refactor loop\n- `discovery-sprint` — 5-phase ideation\n- `grill` — requirement interrogation\n- `architecture-reviewer` — critic agent\n- `tracer-bullet` — vertical slice decomposition\n\n### 2. Workflow Plugins (Track Conductors)\nCommand namespaces and track orchestrators. These are the current **commands** and **conductor skills**.\n\nExamples from current codebase:\n- `spec-lifecycle` — `/spec:idea` → `/spec:retro` (Stages 1–11)\n- `discovery-track` — `/discovery:start` → `/discovery:handoff`\n- `sales-cycle` — `/sales:qualify` → `/sales:order`\n- `quality-assurance` — `/quality:start` → `/quality:improve`\n\n### 3. Infrastructure Plugins (Runtime Integrations)\nScheduled routines and system integrations. These are the current **operational bots** and **scripts**.\n\nExamples from current codebase:\n- `review-bot` — daily adversarial code review\n- `docs-review-bot` — docs drift detection\n- `dep-triage-bot` — dependency update triage\n- `actions-bump-bot` — GitHub Actions version bumping\n\n---\n\n## Should We Refactor?\n\n### Findings\n\n**Current state strengths:**\n- Markdown + YAML frontmatter is fork-friendly and editable without compilation\n- Track taxonomy already frozen in [ADR-0026](../docs/adr/0026-freeze-v1-workflow-track-taxonomy.md) — stable grouping exists\n- Skills, agents, and commands are already single-responsibility — easy to wrap\n\n**Current state gaps:**\n- No manifest standard → no external discoverability\n- No schema per capability → no MCP tool export\n- No versioning per unit → can't pin capability versions\n- No install/registry mechanism → hard to extend or share\n\n**Recommendation: Phased additive approach**\n\nDo NOT replace the Markdown structure. Add plugin manifests and schemas **on top** of existing files. The existing `.claude/` structure stays unchanged — plugins are a grouping + contract layer above it.\n\n> The key insight: we're not changing how Specorator works internally. We're exposing what it already does as a structured, discoverable, versionable capability surface.\n\n---\n\n## Proposed Plugin Grouping (12 Plugin Groups)\n\nGroup by track — mirroring the frozen track taxonomy in ADR-0026:\n\n```\nplugins/\n├── core-lifecycle/        # spec:idea → spec:retro (Stages 1–11)\n│                          # Agents: analyst, pm, ux/ui-designer, architect,\n│                          #         planner, dev, qa, reviewer, release-manager,\n│                          #         sre, retrospective\n│                          # Skills: tdd-cycle, tracer-bullet, design-twice, grill\n│\n├── discovery/             # Discovery Track (5 phases)\n│                          # Agents: facilitator, product-strategist, user-researcher,\n│                          #         game-designer, divergent-thinker, critic, prototyper\n│\n├── sales-cycle/           # Sales Cycle (qualify → order)\n│                          # Agents: sales-qualifier, scoping-facilitator,\n│                          #         estimator, proposal-writer\n│\n├── quality-assurance/     # QA Track (plan → improve)\n│                          # Skills: quality-assurance, quality-metrics\n│\n├── project-management/    # Project Manager Track (P3.Express)\n│                          # Agents: project-manager, project-reviewer, project-scaffolder\n│                          # Skills: project-run, project-review, project-scaffolding\n│\n├── roadmap-management/    # Roadmap Track\n│                          # Agents: roadmap-manager\n│                          # Skills: roadmap-management\n│\n├── portfolio/             # Portfolio Track (P5 Express)\n│                          # Agents: portfolio-manager\n│                          # Skills: portfolio-track\n│\n├── design/                # Design Track\n│                          # Agents: design-lead, ux-designer, ui-designer,\n│                          #         brand-reviewer, product-page-designer\n│                          # Skills: design-twice, specorator-design, product-page\n│\n├── issue-workflows/       # Issue breakdown + draft\n│                          # Agents: issue-breakdown, issue-draft\n│                          # Skills: issue-breakdown, issue-draft, issue-pr-sync\n│\n├── template-improvement/  # Specorator self-improvement\n│                          # Skills: specorator-improvement\n│\n├── knowledge-management/  # Glossary, ADRs, domain context\n│                          # Skills: new-glossary-entry, new-adr, record-decision,\n│                          #         domain-context, arc42-baseline\n│\n└── developer-tools/       # Operational utilities\n                           # Skills: verify, tdd-cycle, tracer-bullet, grill,\n                           #         review-fix, token-budget-review\n                           # Bots: review-bot, docs-review-bot, plan-recon-bot,\n                           #       dep-triage-bot, actions-bump-bot\n```\n\n---\n\n## Plugin Manifest Standard\n\nEach plugin folder follows this structure:\n\n```\nplugins/<name>/\n├── manifest.md      # human-readable: name, version, capabilities, inputs, outputs, quality_gates\n├── schema.json      # machine-readable: structured capability schema for MCP tool export\n├── agents/          # relevant .claude/agents/ entries (reference, not copy)\n├── skills/          # relevant .claude/skills/ entries (reference, not copy)\n├── commands/        # relevant .claude/commands/ entries (reference, not copy)\n├── templates/       # relevant templates/ entries\n└── tests/           # plugin-level integration tests\n```\n\n**Example `manifest.md` (YAML frontmatter):**\n\n```yaml\n---\nname: core-lifecycle\nversion: 1.0.0\ndescription: Full 11-stage spec-driven development workflow (Specorator lifecycle)\ncapabilities:\n  - spec:idea\n  - spec:research\n  - spec:requirements\n  - spec:design\n  - spec:specify\n  - spec:tasks\n  - spec:implement\n  - spec:test\n  - spec:review\n  - spec:release\n  - spec:retro\ninputs:\n  - feature-brief or chosen-brief.md\noutputs:\n  - specs/<slug>/ (all stage artifacts)\nquality_gates:\n  - EARS notation for requirements\n  - traceability matrix complete before review\n  - retrospective mandatory\nmcp_tools:\n  - name: run_spec_stage\n    description: Execute a named Specorator spec stage\n    inputs: [stage, feature_slug]\n---\n```\n\n---\n\n## MCP Integration Path\n\nOnce plugins have `schema.json`, a Specorator MCP Server can:\n\n1. Read all `plugins/*/schema.json` at startup\n2. Register each capability as an MCP tool or resource\n3. Route MCP tool calls to the correct plugin handler\n\n```\nPlugin schema.json\n    → Specorator MCP Server\n        → any MCP-compatible agent (Claude, Cursor, Codex, custom)\n```\n\nThis gives Specorator a **universal integration surface** without changing how it works internally.\n\n---\n\n## Implications\n\n| Dimension | Assessment |\n|---|---|\n| **Risk** | Low — additive only, existing `.claude/` structure unchanged |\n| **Effort** | Medium — writing 12 manifests + grouping 40+ capabilities |\n| **Value** | High — unlocks MCP exposure, versioning, third-party extensibility |\n| **Constraint** | ADR-0026 freezes track taxonomy — plugin grouping must mirror existing tracks |\n| **Dependency** | MCP issue (separate) provides the transport layer |\n\n---\n\n## Proposed Solution: 3 Phases\n\n### Phase 1 — Manifest Standard (ADR + Spec)\n- Write an ADR proposing the plugin manifest format\n- Define `manifest.md` and `schema.json` schemas\n- Write manifests for 2–3 existing skills as proof of concept\n- **Output:** ADR + 2–3 manifest files + `plugins/README.md`\n\n### Phase 2 — Plugin Grouping\n- Create `plugins/` directory at repo root\n- Group all 35 skills, 36 agents, 40+ commands, 6 bots into 12 plugin folders\n- Write `manifest.md` + `schema.json` per plugin group\n- Update `docs/sink.md` and `AGENTS.md` to reference plugin layer\n- **Output:** `plugins/` directory fully populated\n\n### Phase 3 — MCP Server\n- Build `src/mcp-server.ts` that reads `plugins/*/schema.json`\n- Register capabilities as MCP tools/resources\n- Add MCP server config to `package.json` scripts\n- **Output:** `@luis85/specorator-mcp` package or bundled MCP server\n\n---\n\n## Open Questions\n\n- [ ] Should `plugins/` be a top-level directory or live inside `.claude/`? (Top-level suggests external facing; `.claude/` suggests Claude-only)\n- [ ] Should manifests use YAML frontmatter in `manifest.md` or a separate `manifest.json`? (Markdown is more readable; JSON is more machine-friendly — both?)\n- [ ] Should the MCP server be a separate npm package (`@luis85/specorator-mcp`) or bundled in the main package?\n- [ ] Does Phase 1 require an ADR before any files are created? (Probably yes — plugin contract is an architectural decision)\n- [ ] Should `caveman-*` utilities be a plugin or stay as standalone skills? (Low-value plugin; maybe just skip grouping)\n- [ ] How do we handle the `_shared/` skill assets that span multiple plugins?\n\n---\n\n## References\n\n- [ADR-0026: Freeze v1 workflow track taxonomy](../docs/adr/0026-freeze-v1-workflow-track-taxonomy.md) — plugin groups must mirror these tracks\n- [docs/specorator.md](../docs/specorator.md) — full workflow definition\n- [.claude/skills/README.md](../.claude/skills/README.md) — current skills catalog\n- [AGENTS.md](../AGENTS.md) — agent class table\n- MCP issue (separate) — transport layer for capability exposure",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/317/reactions",
          "total_count": 0,
          "+1": 0,
          "-1": 0,
          "laugh": 0,
          "hooray": 0,
          "confused": 0,
          "heart": 0,
          "rocket": 0,
          "eyes": 0
        },
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/317/timeline",
        "performed_via_github_app": {
          "id": 1236702,
          "client_id": "Iv23liqTIFEtdIu6Vn1r",
          "slug": "claude",
          "node_id": "A_kwHOBIuudM4AEt7e",
          "owner": {
            "login": "anthropics",
            "id": 76263028,
            "node_id": "MDEyOk9yZ2FuaXphdGlvbjc2MjYzMDI4",
            "avatar_url": "https://avatars.githubusercontent.com/u/76263028?v=4",
            "gravatar_id": "",
            "url": "https://api.github.com/users/anthropics",
            "html_url": "https://github.com/anthropics",
            "followers_url": "https://api.github.com/users/anthropics/followers",
            "following_url": "https://api.github.com/users/anthropics/following{/other_user}",
            "gists_url": "https://api.github.com/users/anthropics/gists{/gist_id}",
            "starred_url": "https://api.github.com/users/anthropics/starred{/owner}{/repo}",
            "subscriptions_url": "https://api.github.com/users/anthropics/subscriptions",
            "organizations_url": "https://api.github.com/users/anthropics/orgs",
            "repos_url": "https://api.github.com/users/anthropics/repos",
            "events_url": "https://api.github.com/users/anthropics/events{/privacy}",
            "received_events_url": "https://api.github.com/users/anthropics/received_events",
            "type": "Organization",
            "user_view_type": "public",
            "site_admin": false
          },
          "name": "Claude",
          "description": "Run Claude Code from your GitHub Pull Requests and Issues to respond to reviewer feedback, fix CI errors, or modify code, turning it into a virtual teammate that works alongside your development pipelines.\r\n\r\nThis is built on the publicly available Claude Code SDK.",
          "external_url": "https://anthropic.com/claude-code",
          "html_url": "https://github.com/apps/claude",
          "created_at": "2025-04-30T17:54:24Z",
          "updated_at": "2026-04-20T23:41:22Z",
          "permissions": {
            "actions": "read",
            "checks": "write",
            "contents": "write",
            "discussions": "write",
            "issues": "write",
            "metadata": "read",
            "pull_requests": "write",
            "repository_hooks": "write",
            "workflows": "write"
          },
          "events": [
            "check_run",
            "check_suite",
            "commit_comment",
            "discussion",
            "discussion_comment",
            "issues",
            "issue_comment",
            "merge_queue_entry",
            "pull_request",
            "pull_request_review",
            "pull_request_review_comment",
            "push",
            "release",
            "repository_dispatch",
            "sub_issues",
            "workflow_dispatch",
            "workflow_job",
            "workflow_run"
          ]
        },
        "state_reason": "completed",
        "pinned_comment": null
      },
      "performed_via_github_app": {
        "id": 1236702,
        "client_id": "Iv23liqTIFEtdIu6Vn1r",
        "slug": "claude",
        "node_id": "A_kwHOBIuudM4AEt7e",
        "owner": {
          "login": "anthropics",
          "id": 76263028,
          "node_id": "MDEyOk9yZ2FuaXphdGlvbjc2MjYzMDI4",
          "avatar_url": "https://avatars.githubusercontent.com/u/76263028?v=4",
          "gravatar_id": "",
          "url": "https://api.github.com/users/anthropics",
          "html_url": "https://github.com/anthropics",
          "followers_url": "https://api.github.com/users/anthropics/followers",
          "following_url": "https://api.github.com/users/anthropics/following{/other_user}",
          "gists_url": "https://api.github.com/users/anthropics/gists{/gist_id}",
          "starred_url": "https://api.github.com/users/anthropics/starred{/owner}{/repo}",
          "subscriptions_url": "https://api.github.com/users/anthropics/subscriptions",
          "organizations_url": "https://api.github.com/users/anthropics/orgs",
          "repos_url": "https://api.github.com/users/anthropics/repos",
          "events_url": "https://api.github.com/users/anthropics/events{/privacy}",
          "received_events_url": "https://api.github.com/users/anthropics/received_events",
          "type": "Organization",
          "user_view_type": "public",
          "site_admin": false
        },
        "name": "Claude",
        "description": "Run Claude Code from your GitHub Pull Requests and Issues to respond to reviewer feedback, fix CI errors, or modify code, turning it into a virtual teammate that works alongside your development pipelines.\r\n\r\nThis is built on the publicly available Claude Code SDK.",
        "external_url": "https://anthropic.com/claude-code",
        "html_url": "https://github.com/apps/claude",
        "created_at": "2025-04-30T17:54:24Z",
        "updated_at": "2026-04-20T23:41:22Z",
        "permissions": {
          "actions": "read",
          "checks": "write",
          "contents": "write",
          "discussions": "write",
          "issues": "write",
          "metadata": "read",
          "pull_requests": "write",
          "repository_hooks": "write",
          "workflows": "write"
        },
        "events": [
          "check_run",
          "check_suite",
          "commit_comment",
          "discussion",
          "discussion_comment",
          "issues",
          "issue_comment",
          "merge_queue_entry",
          "pull_request",
          "pull_request_review",
          "pull_request_review_comment",
          "push",
          "release",
          "repository_dispatch",
          "sub_issues",
          "workflow_dispatch",
          "workflow_job",
          "workflow_run"
        ]
      }
    },
    {
      "id": 25229058916,
      "node_id": "LE_lADOSNUxQM8AAAABBdqfyc8AAAAF38TjZA",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25229058916",
      "actor": {
        "login": "Luis85",
        "id": 3923861,
        "node_id": "MDQ6VXNlcjM5MjM4NjE=",
        "avatar_url": "https://avatars.githubusercontent.com/u/3923861?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/Luis85",
        "html_url": "https://github.com/Luis85",
        "followers_url": "https://api.github.com/users/Luis85/followers",
        "following_url": "https://api.github.com/users/Luis85/following{/other_user}",
        "gists_url": "https://api.github.com/users/Luis85/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/Luis85/starred{/owner}{/repo}",
        "subscriptions_url": "https://api.github.com/users/Luis85/subscriptions",
        "organizations_url": "https://api.github.com/users/Luis85/orgs",
        "repos_url": "https://api.github.com/users/Luis85/repos",
        "events_url": "https://api.github.com/users/Luis85/events{/privacy}",
        "received_events_url": "https://api.github.com/users/Luis85/received_events",
        "type": "User",
        "user_view_type": "public",
        "site_admin": false
      },
      "event": "labeled",
      "commit_id": null,
      "commit_url": null,
      "created_at": "2026-05-06T17:18:39Z",
      "label": {
        "name": "exploration",
        "color": "ededed"
      },
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/317",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/317/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/317/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/317/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/issues/317",
        "id": 4393181129,
        "node_id": "I_kwDOSNUxQM8AAAABBdqfyQ",
        "number": 317,
        "title": "feat: define plugin architecture — slicing, grouping, and organization strategy",
        "user": {
          "login": "Luis85",
          "id": 3923861,
          "node_id": "MDQ6VXNlcjM5MjM4NjE=",
          "avatar_url": "https://avatars.githubusercontent.com/u/3923861?v=4",
          "gravatar_id": "",
          "url": "https://api.github.com/users/Luis85",
          "html_url": "https://github.com/Luis85",
          "followers_url": "https://api.github.com/users/Luis85/followers",
          "following_url": "https://api.github.com/users/Luis85/following{/other_user}",
          "gists_url": "https://api.github.com/users/Luis85/gists{/gist_id}",
          "starred_url": "https://api.github.com/users/Luis85/starred{/owner}{/repo}",
          "subscriptions_url": "https://api.github.com/users/Luis85/subscriptions",
          "organizations_url": "https://api.github.com/users/Luis85/orgs",
          "repos_url": "https://api.github.com/users/Luis85/repos",
          "events_url": "https://api.github.com/users/Luis85/events{/privacy}",
          "received_events_url": "https://api.github.com/users/Luis85/received_events",
          "type": "User",
          "user_view_type": "public",
          "site_admin": false
        },
        "labels": [
          {
            "id": 10872090151,
            "node_id": "LA_kwDOSNUxQM8AAAACiAbuJw",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap:v3",
            "name": "roadmap:v3",
            "color": "22d3ee",
            "default": false,
            "description": "V3 runtime observability milestone — structured logs, transitions, quality-gate hooks"
          },
          {
            "id": 10881203496,
            "node_id": "LA_kwDOSNUxQM8AAAACiJH9KA",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/exploration",
            "name": "exploration",
            "color": "ededed",
            "default": false,
            "description": null
          },
          {
            "id": 10881203499,
            "node_id": "LA_kwDOSNUxQM8AAAACiJH9Kw",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/architecture",
            "name": "architecture",
            "color": "ededed",
            "default": false,
            "description": null
          }
        ],
        "state": "closed",
        "locked": false,
        "assignees": [],
        "milestone": null,
        "comments": 1,
        "created_at": "2026-05-06T17:18:37Z",
        "updated_at": "2026-05-08T09:26:32Z",
        "closed_at": "2026-05-08T09:26:32Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "sub_issues_summary": {
          "total": 0,
          "completed": 0,
          "percent_completed": 0
        },
        "issue_dependencies_summary": {
          "blocked_by": 0,
          "total_blocked_by": 0,
          "blocking": 0,
          "total_blocking": 0
        },
        "body": "## Context\n\nThe AI tooling ecosystem is converging on a three-layer stack:\n\n```\n┌────────────────────────────┐\n│ Agents                     │  Claude / Cursor / Codex\n└────────────┬───────────────┘\n             │ MCP\n┌────────────▼───────────────┐\n│ Capability Layer           │  tools / resources / prompts\n└────────────┬───────────────┘\n             │\n┌────────────▼───────────────┐\n│ Plugins / Integrations     │  git, workflows, domains, etc.\n└────────────────────────────┘\n```\n\n- **Agents** — reason, plan, orchestrate\n- **MCP** — standardizes the protocol between agents and capabilities\n- **Plugins** — domain-specific capability providers\n\nA separate issue already covers the MCP layer. This issue covers **plugins** — the capability providers that MCP exposes to agents.\n\n---\n\n## Problem\n\nThe current Specorator capability layer (skills, agents, commands, operational bots) is modular by design, but it lacks explicit plugin contracts:\n\n- No manifests or structured schemas\n- No versioning per capability unit\n- No discoverability surface (no registry)\n- No MCP exposure path\n- No third-party extensibility model\n\nAs the ecosystem matures, this becomes a bottleneck. Without plugin contracts, Specorator can't be consumed as a capability provider by external agents, can't version capabilities independently, and can't build a plugin marketplace or registry.\n\n---\n\n## Current Capability Map\n\nExploration of the codebase reveals four existing \"capability layers\" that map directly to plugin categories:\n\n| Current Layer | Count | Format | Plugin Category |\n|---|---|---|---|\n| `.claude/skills/` | 35 skills | `SKILL.md` + orchestration steps | **Semantic / Agent Plugins** |\n| `.claude/agents/` | 36 agents | `role.md` with YAML frontmatter | **Role / Runtime Plugins** |\n| `.claude/commands/` | 40+ commands | `command.md` with slash routing | **Command / Workflow Plugins** |\n| `agents/operational/` | 6 bots | `PROMPT.md` + `README.md` | **Scheduled / Infrastructure Plugins** |\n\nThe structure is already loosely modular — skills, agents, and commands are coupled only via file-path contracts and YAML metadata. What's missing is the **explicit contract layer** that makes them discoverable, versionable, and MCP-exportable.\n\n---\n\n## Three Plugin Categories\n\n### 1. Agent Plugins (Semantic Capabilities)\nDomain-specific capabilities that agents invoke. These are the current **skills** and **agents**.\n\nExamples from current codebase:\n- `tdd-cycle` — red → green → refactor loop\n- `discovery-sprint` — 5-phase ideation\n- `grill` — requirement interrogation\n- `architecture-reviewer` — critic agent\n- `tracer-bullet` — vertical slice decomposition\n\n### 2. Workflow Plugins (Track Conductors)\nCommand namespaces and track orchestrators. These are the current **commands** and **conductor skills**.\n\nExamples from current codebase:\n- `spec-lifecycle` — `/spec:idea` → `/spec:retro` (Stages 1–11)\n- `discovery-track` — `/discovery:start` → `/discovery:handoff`\n- `sales-cycle` — `/sales:qualify` → `/sales:order`\n- `quality-assurance` — `/quality:start` → `/quality:improve`\n\n### 3. Infrastructure Plugins (Runtime Integrations)\nScheduled routines and system integrations. These are the current **operational bots** and **scripts**.\n\nExamples from current codebase:\n- `review-bot` — daily adversarial code review\n- `docs-review-bot` — docs drift detection\n- `dep-triage-bot` — dependency update triage\n- `actions-bump-bot` — GitHub Actions version bumping\n\n---\n\n## Should We Refactor?\n\n### Findings\n\n**Current state strengths:**\n- Markdown + YAML frontmatter is fork-friendly and editable without compilation\n- Track taxonomy already frozen in [ADR-0026](../docs/adr/0026-freeze-v1-workflow-track-taxonomy.md) — stable grouping exists\n- Skills, agents, and commands are already single-responsibility — easy to wrap\n\n**Current state gaps:**\n- No manifest standard → no external discoverability\n- No schema per capability → no MCP tool export\n- No versioning per unit → can't pin capability versions\n- No install/registry mechanism → hard to extend or share\n\n**Recommendation: Phased additive approach**\n\nDo NOT replace the Markdown structure. Add plugin manifests and schemas **on top** of existing files. The existing `.claude/` structure stays unchanged — plugins are a grouping + contract layer above it.\n\n> The key insight: we're not changing how Specorator works internally. We're exposing what it already does as a structured, discoverable, versionable capability surface.\n\n---\n\n## Proposed Plugin Grouping (12 Plugin Groups)\n\nGroup by track — mirroring the frozen track taxonomy in ADR-0026:\n\n```\nplugins/\n├── core-lifecycle/        # spec:idea → spec:retro (Stages 1–11)\n│                          # Agents: analyst, pm, ux/ui-designer, architect,\n│                          #         planner, dev, qa, reviewer, release-manager,\n│                          #         sre, retrospective\n│                          # Skills: tdd-cycle, tracer-bullet, design-twice, grill\n│\n├── discovery/             # Discovery Track (5 phases)\n│                          # Agents: facilitator, product-strategist, user-researcher,\n│                          #         game-designer, divergent-thinker, critic, prototyper\n│\n├── sales-cycle/           # Sales Cycle (qualify → order)\n│                          # Agents: sales-qualifier, scoping-facilitator,\n│                          #         estimator, proposal-writer\n│\n├── quality-assurance/     # QA Track (plan → improve)\n│                          # Skills: quality-assurance, quality-metrics\n│\n├── project-management/    # Project Manager Track (P3.Express)\n│                          # Agents: project-manager, project-reviewer, project-scaffolder\n│                          # Skills: project-run, project-review, project-scaffolding\n│\n├── roadmap-management/    # Roadmap Track\n│                          # Agents: roadmap-manager\n│                          # Skills: roadmap-management\n│\n├── portfolio/             # Portfolio Track (P5 Express)\n│                          # Agents: portfolio-manager\n│                          # Skills: portfolio-track\n│\n├── design/                # Design Track\n│                          # Agents: design-lead, ux-designer, ui-designer,\n│                          #         brand-reviewer, product-page-designer\n│                          # Skills: design-twice, specorator-design, product-page\n│\n├── issue-workflows/       # Issue breakdown + draft\n│                          # Agents: issue-breakdown, issue-draft\n│                          # Skills: issue-breakdown, issue-draft, issue-pr-sync\n│\n├── template-improvement/  # Specorator self-improvement\n│                          # Skills: specorator-improvement\n│\n├── knowledge-management/  # Glossary, ADRs, domain context\n│                          # Skills: new-glossary-entry, new-adr, record-decision,\n│                          #         domain-context, arc42-baseline\n│\n└── developer-tools/       # Operational utilities\n                           # Skills: verify, tdd-cycle, tracer-bullet, grill,\n                           #         review-fix, token-budget-review\n                           # Bots: review-bot, docs-review-bot, plan-recon-bot,\n                           #       dep-triage-bot, actions-bump-bot\n```\n\n---\n\n## Plugin Manifest Standard\n\nEach plugin folder follows this structure:\n\n```\nplugins/<name>/\n├── manifest.md      # human-readable: name, version, capabilities, inputs, outputs, quality_gates\n├── schema.json      # machine-readable: structured capability schema for MCP tool export\n├── agents/          # relevant .claude/agents/ entries (reference, not copy)\n├── skills/          # relevant .claude/skills/ entries (reference, not copy)\n├── commands/        # relevant .claude/commands/ entries (reference, not copy)\n├── templates/       # relevant templates/ entries\n└── tests/           # plugin-level integration tests\n```\n\n**Example `manifest.md` (YAML frontmatter):**\n\n```yaml\n---\nname: core-lifecycle\nversion: 1.0.0\ndescription: Full 11-stage spec-driven development workflow (Specorator lifecycle)\ncapabilities:\n  - spec:idea\n  - spec:research\n  - spec:requirements\n  - spec:design\n  - spec:specify\n  - spec:tasks\n  - spec:implement\n  - spec:test\n  - spec:review\n  - spec:release\n  - spec:retro\ninputs:\n  - feature-brief or chosen-brief.md\noutputs:\n  - specs/<slug>/ (all stage artifacts)\nquality_gates:\n  - EARS notation for requirements\n  - traceability matrix complete before review\n  - retrospective mandatory\nmcp_tools:\n  - name: run_spec_stage\n    description: Execute a named Specorator spec stage\n    inputs: [stage, feature_slug]\n---\n```\n\n---\n\n## MCP Integration Path\n\nOnce plugins have `schema.json`, a Specorator MCP Server can:\n\n1. Read all `plugins/*/schema.json` at startup\n2. Register each capability as an MCP tool or resource\n3. Route MCP tool calls to the correct plugin handler\n\n```\nPlugin schema.json\n    → Specorator MCP Server\n        → any MCP-compatible agent (Claude, Cursor, Codex, custom)\n```\n\nThis gives Specorator a **universal integration surface** without changing how it works internally.\n\n---\n\n## Implications\n\n| Dimension | Assessment |\n|---|---|\n| **Risk** | Low — additive only, existing `.claude/` structure unchanged |\n| **Effort** | Medium — writing 12 manifests + grouping 40+ capabilities |\n| **Value** | High — unlocks MCP exposure, versioning, third-party extensibility |\n| **Constraint** | ADR-0026 freezes track taxonomy — plugin grouping must mirror existing tracks |\n| **Dependency** | MCP issue (separate) provides the transport layer |\n\n---\n\n## Proposed Solution: 3 Phases\n\n### Phase 1 — Manifest Standard (ADR + Spec)\n- Write an ADR proposing the plugin manifest format\n- Define `manifest.md` and `schema.json` schemas\n- Write manifests for 2–3 existing skills as proof of concept\n- **Output:** ADR + 2–3 manifest files + `plugins/README.md`\n\n### Phase 2 — Plugin Grouping\n- Create `plugins/` directory at repo root\n- Group all 35 skills, 36 agents, 40+ commands, 6 bots into 12 plugin folders\n- Write `manifest.md` + `schema.json` per plugin group\n- Update `docs/sink.md` and `AGENTS.md` to reference plugin layer\n- **Output:** `plugins/` directory fully populated\n\n### Phase 3 — MCP Server\n- Build `src/mcp-server.ts` that reads `plugins/*/schema.json`\n- Register capabilities as MCP tools/resources\n- Add MCP server config to `package.json` scripts\n- **Output:** `@luis85/specorator-mcp` package or bundled MCP server\n\n---\n\n## Open Questions\n\n- [ ] Should `plugins/` be a top-level directory or live inside `.claude/`? (Top-level suggests external facing; `.claude/` suggests Claude-only)\n- [ ] Should manifests use YAML frontmatter in `manifest.md` or a separate `manifest.json`? (Markdown is more readable; JSON is more machine-friendly — both?)\n- [ ] Should the MCP server be a separate npm package (`@luis85/specorator-mcp`) or bundled in the main package?\n- [ ] Does Phase 1 require an ADR before any files are created? (Probably yes — plugin contract is an architectural decision)\n- [ ] Should `caveman-*` utilities be a plugin or stay as standalone skills? (Low-value plugin; maybe just skip grouping)\n- [ ] How do we handle the `_shared/` skill assets that span multiple plugins?\n\n---\n\n## References\n\n- [ADR-0026: Freeze v1 workflow track taxonomy](../docs/adr/0026-freeze-v1-workflow-track-taxonomy.md) — plugin groups must mirror these tracks\n- [docs/specorator.md](../docs/specorator.md) — full workflow definition\n- [.claude/skills/README.md](../.claude/skills/README.md) — current skills catalog\n- [AGENTS.md](../AGENTS.md) — agent class table\n- MCP issue (separate) — transport layer for capability exposure",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/317/reactions",
          "total_count": 0,
          "+1": 0,
          "-1": 0,
          "laugh": 0,
          "hooray": 0,
          "confused": 0,
          "heart": 0,
          "rocket": 0,
          "eyes": 0
        },
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/317/timeline",
        "performed_via_github_app": {
          "id": 1236702,
          "client_id": "Iv23liqTIFEtdIu6Vn1r",
          "slug": "claude",
          "node_id": "A_kwHOBIuudM4AEt7e",
          "owner": {
            "login": "anthropics",
            "id": 76263028,
            "node_id": "MDEyOk9yZ2FuaXphdGlvbjc2MjYzMDI4",
            "avatar_url": "https://avatars.githubusercontent.com/u/76263028?v=4",
            "gravatar_id": "",
            "url": "https://api.github.com/users/anthropics",
            "html_url": "https://github.com/anthropics",
            "followers_url": "https://api.github.com/users/anthropics/followers",
            "following_url": "https://api.github.com/users/anthropics/following{/other_user}",
            "gists_url": "https://api.github.com/users/anthropics/gists{/gist_id}",
            "starred_url": "https://api.github.com/users/anthropics/starred{/owner}{/repo}",
            "subscriptions_url": "https://api.github.com/users/anthropics/subscriptions",
            "organizations_url": "https://api.github.com/users/anthropics/orgs",
            "repos_url": "https://api.github.com/users/anthropics/repos",
            "events_url": "https://api.github.com/users/anthropics/events{/privacy}",
            "received_events_url": "https://api.github.com/users/anthropics/received_events",
            "type": "Organization",
            "user_view_type": "public",
            "site_admin": false
          },
          "name": "Claude",
          "description": "Run Claude Code from your GitHub Pull Requests and Issues to respond to reviewer feedback, fix CI errors, or modify code, turning it into a virtual teammate that works alongside your development pipelines.\r\n\r\nThis is built on the publicly available Claude Code SDK.",
          "external_url": "https://anthropic.com/claude-code",
          "html_url": "https://github.com/apps/claude",
          "created_at": "2025-04-30T17:54:24Z",
          "updated_at": "2026-04-20T23:41:22Z",
          "permissions": {
            "actions": "read",
            "checks": "write",
            "contents": "write",
            "discussions": "write",
            "issues": "write",
            "metadata": "read",
            "pull_requests": "write",
            "repository_hooks": "write",
            "workflows": "write"
          },
          "events": [
            "check_run",
            "check_suite",
            "commit_comment",
            "discussion",
            "discussion_comment",
            "issues",
            "issue_comment",
            "merge_queue_entry",
            "pull_request",
            "pull_request_review",
            "pull_request_review_comment",
            "push",
            "release",
            "repository_dispatch",
            "sub_issues",
            "workflow_dispatch",
            "workflow_job",
            "workflow_run"
          ]
        },
        "state_reason": "completed",
        "pinned_comment": null
      },
      "performed_via_github_app": {
        "id": 1236702,
        "client_id": "Iv23liqTIFEtdIu6Vn1r",
        "slug": "claude",
        "node_id": "A_kwHOBIuudM4AEt7e",
        "owner": {
          "login": "anthropics",
          "id": 76263028,
          "node_id": "MDEyOk9yZ2FuaXphdGlvbjc2MjYzMDI4",
          "avatar_url": "https://avatars.githubusercontent.com/u/76263028?v=4",
          "gravatar_id": "",
          "url": "https://api.github.com/users/anthropics",
          "html_url": "https://github.com/anthropics",
          "followers_url": "https://api.github.com/users/anthropics/followers",
          "following_url": "https://api.github.com/users/anthropics/following{/other_user}",
          "gists_url": "https://api.github.com/users/anthropics/gists{/gist_id}",
          "starred_url": "https://api.github.com/users/anthropics/starred{/owner}{/repo}",
          "subscriptions_url": "https://api.github.com/users/anthropics/subscriptions",
          "organizations_url": "https://api.github.com/users/anthropics/orgs",
          "repos_url": "https://api.github.com/users/anthropics/repos",
          "events_url": "https://api.github.com/users/anthropics/events{/privacy}",
          "received_events_url": "https://api.github.com/users/anthropics/received_events",
          "type": "Organization",
          "user_view_type": "public",
          "site_admin": false
        },
        "name": "Claude",
        "description": "Run Claude Code from your GitHub Pull Requests and Issues to respond to reviewer feedback, fix CI errors, or modify code, turning it into a virtual teammate that works alongside your development pipelines.\r\n\r\nThis is built on the publicly available Claude Code SDK.",
        "external_url": "https://anthropic.com/claude-code",
        "html_url": "https://github.com/apps/claude",
        "created_at": "2025-04-30T17:54:24Z",
        "updated_at": "2026-04-20T23:41:22Z",
        "permissions": {
          "actions": "read",
          "checks": "write",
          "contents": "write",
          "discussions": "write",
          "issues": "write",
          "metadata": "read",
          "pull_requests": "write",
          "repository_hooks": "write",
          "workflows": "write"
        },
        "events": [
          "check_run",
          "check_suite",
          "commit_comment",
          "discussion",
          "discussion_comment",
          "issues",
          "issue_comment",
          "merge_queue_entry",
          "pull_request",
          "pull_request_review",
          "pull_request_review_comment",
          "push",
          "release",
          "repository_dispatch",
          "sub_issues",
          "workflow_dispatch",
          "workflow_job",
          "workflow_run"
        ]
      }
    }
  ]
}
```

</details>
