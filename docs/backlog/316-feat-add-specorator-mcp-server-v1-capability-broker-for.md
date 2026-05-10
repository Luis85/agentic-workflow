---
number: 316
kind: issue
type: issue
type_locked: false
title: "feat: Add Specorator MCP Server v1 — capability broker for workflow discovery and safe local execution"
aliases:
  - "feat: Add Specorator MCP Server v1 — capability broker for workflow discovery and safe local execution"
state: open
state_reason: null
url: https://github.com/Luis85/agentic-workflow/issues/316
author: Luis85
labels:
  - enhancement
  - roadmap:v3
  - research
  - architecture
milestone: null
assignees: []
created_at: 2026-05-06T16:42:28Z
updated_at: 2026-05-06T17:26:45Z
closed_at: null
comments_count: 1
events_count: 6
locked: false
feature_slug: null
stage: null
roadmap_status: planned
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
  - enhancement
  - roadmap:v3
  - research
  - architecture
  - kind/issue
  - type/issue
  - status/planned
---

# feat: Add Specorator MCP Server v1 — capability broker for workflow discovery and safe local execution

Source: https://github.com/Luis85/agentic-workflow/issues/316

## Body

> **Context:** Follows competitive research in [specorator-ecosystem#31](https://github.com/Luis85/specorator-ecosystem/issues/31), which identifies an MCP server as the highest-priority strategic action. Two rounds of architectural analysis have shaped this issue: a vision layer (what the server becomes) and a v1 scoping layer (what ships first and why). Both are captured here.

---

## North Star: The Semantic OS Vision

Specorator already contains all the ingredients of an agentic operating system:

| Ingredient | Current role | Ideal role |
|---|---|---|
| Markdown files | Documentation | Persistent semantic state — entities, artifacts, memory |
| YAML frontmatter | Metadata | Lightweight DB schema + dynamic tool registration |
| TypeScript scripts | Automation | Deterministic execution layer |
| Skills & commands | Reusable how-tos | Discoverable AI-operable capabilities |
| Local agents (Claude, Codex, VSCode) | Separate consumers | Interchangeable operators on shared capabilities |
| Obsidian/vault | Note surface | Executable, queryable knowledge graph |
| Event-driven thinking | Workflow pattern | Typed event bus + orchestration runtime |

Right now those pieces are loosely connected, duplicated across agents, manually discoverable, inconsistently executed, and hard to govern. An MCP server is the binding layer that makes them composable.

Without MCP:
```
Agent → prompt engineering → manual scripts → hardcoded paths → duplicated logic
```

With the Specorator MCP Server:
```
Agent → MCP Server → skills / templates / memory / scripts / workflows / commands / execution runtime
```

---

## Core Design Principle: Capability Broker First

> **Do not make the MCP server the workflow brain. Make it the capability broker.**

The agents still reason. The MCP server provides trusted context, allowed actions, workflow state, templates, validation, and deterministic checks. Orchestration comes later.

This principle governs every v1 decision:
- Read broadly, write narrowly, execute only allowlisted scripts
- No autonomous background loops in v1
- No remote server in v1
- No GitHub write automation in v1
- No full workflow engine in v1
- No uncontrolled shell execution — ever

---

## v1 Scope

**Location:** `mcp/` directory in the existing `@luis85/agentic-workflow` repo — no separate package, no workspace split. The MCP server ships as part of the same npm package with a new `specorator-mcp` bin entry alongside the existing `specorator` bin.

**v1 Goal:** Make Specorator discoverable, queryable, and safely executable by multiple local agents — Claude Code, Codex CLI, VSCode agents, terminal runtimes — through one standardized interface.

**Not in v1:** no event bus, no memory index, no workflow engine, no remote transport, no GitHub API wrapping.

---

## Package Integration

### `package.json` additions

```jsonc
{
  "bin": {
    "specorator":     "./scripts/specorator-bin.mjs",   // existing
    "specorator-mcp": "./scripts/specorator-mcp-bin.mjs" // new
  },
  "files": [
    // existing entries...
    "mcp/"   // new
  ],
  "scripts": {
    // existing scripts...
    "mcp:server": "tsx mcp/src/index.ts"   // dev convenience
  },
  "dependencies": {
    "tsx": "^4.20.6",                          // existing
    "@modelcontextprotocol/sdk": "^1.x",       // new
    "zod": "^3.x",                             // new
    "gray-matter": "^4.x",                     // new (or reuse existing yaml dep)
    "fast-glob": "^3.x",                       // new
    "execa": "^9.x"                            // new
  }
}
```

`vitest` and `typescript` are already in `devDependencies` — no additions needed for testing.

### `.mcp.json` at project root (checked in, auto-loaded by Claude Code)

```json
{
  "mcpServers": {
    "specorator": {
      "type": "stdio",
      "command": "specorator-mcp",
      "env": {
        "SPECORATOR_ROOT": "."
      }
    }
  }
}
```

When running directly from the repo without installing globally:
```json
{
  "mcpServers": {
    "specorator": {
      "type": "stdio",
      "command": "node",
      "args": ["--import=tsx/esm", "mcp/src/index.ts"],
      "env": { "SPECORATOR_ROOT": "." }
    }
  }
}
```

---

## Architectural Overview

### High-Level Runtime

```
┌─────────────────────────────────┐
│ AI Clients                      │
│ Claude Code · VSCode · Codex    │
│ Terminal agents · Obsidian      │
└───────────────┬─────────────────┘
                │ MCP (stdio)
┌───────────────▼─────────────────┐
│   Specorator MCP Server v1      │
│   (inside @luis85/agentic-wf)   │
├─────────────────────────────────┤
│ Tool Registry   Skill Registry  │
│ Spec Registry   Template Engine │
│ Command Registry                │
└───────────────┬─────────────────┘
                │
┌───────────────▼─────────────────┐
│ Same repo filesystem            │
│ .claude/ · specs/ · templates/  │
│ scripts/ · memory/ · docs/      │
└─────────────────────────────────┘
```

### Four-Layer Clean Architecture

```
MCP Protocol Layer       exposes tools / resources / prompts
Application Layer        Specorator use cases: list skills, read state, run checks
Domain Layer             Workflow, Stage, Skill, Command, Template, Spec, Gate
Infrastructure Layer     Markdown filesystem, frontmatter parser, npm script runner
```

### Future subsystems (post-v1)

| Subsystem | Phase |
|---|---|
| Memory Index | 4 — semantic search over `.claude/memory/` and `memory/` markdown |
| Workflow Engine | 5 — multi-step orchestration, stage transitions |
| Template Engine (full) | 3 — render + validate, not just list |
| Event Bus | 6 — typed lifecycle events, workflow subscriptions |

---

## The Key Benefit: Structured Capability Discovery

The biggest benefit is not tool calling. It is structured capability discovery.

Without MCP, agents need to remember where files are, how scripts work, naming conventions, workflow sequences, and markdown schemas.

**With MCP, agents ask dynamically:**

> *What skills exist for requirements generation?*

The MCP server responds from the registry — no hardcoded paths, no manual instructions, no bespoke per-agent prompts.

```json
[
  {
    "name": "pm",
    "description": "Stage 3 — Produces requirements.md with EARS-formatted functional requirements",
    "domain": "requirements",
    "capabilities": ["ears-notation", "functional-requirements", "nfrs"],
    "inputs": ["research.md", "idea.md"]
  }
]
```

---

## How Specorator's Primitives Map to MCP

### Markdown → Persistent Semantic State
The MCP server indexes, validates, and exposes these as Resources:
```
specs/<slug>/workflow-state.md   → Workflow state resource
specs/<slug>/spec.md             → Specification resource
.claude/memory/*.md              → Memory resources
docs/adr/*.md                    → Decision resources
```

### Frontmatter → Dynamic Tool Registration
Structured SKILL.md frontmatter drives **automatic skill discovery at server startup** — no hardcoded registration:

```yaml
---
type: Skill
domain: Requirements
capabilities:
  - ears-notation
  - requirements-generation
entrypoint: scripts/generate-requirements.ts
inputs:
  - hypothesis: string
outputs:
  - requirements.md
---
```

The server reads this, builds the inputSchema, and registers the skill as a discoverable MCP tool.

### Skills → Discoverable AI-Operable Capabilities
`.claude/skills/*/SKILL.md` files already carry prompt strategy, execution strategy, constraints, and outputs. They need a standardized frontmatter schema and a skill-discovery endpoint to become fully MCP-operable.

### Commands → Deterministic MCP Tools
Every `/spec:*`, `/discovery:*`, and `/quality:*` command maps to a deterministic MCP tool backed by the existing TypeScript scripts.

### Templates → Output Contracts
Files in `templates/` exposed as discoverable and renderable contracts — not static files to locate manually.

### Memory → Contextual Grounding (Phase 4)
`.claude/memory/` and `memory/` markdown is already structured. Phase 4 makes it searchable and injectable without any file reorganisation.

---

## v1 MCP Surface

### Tools

| Tool | Description |
|---|---|
| `specorator.list_capabilities` | Return all registered tools, resources, and prompts with descriptions |
| `specorator.list_commands` | List all workflow commands from `.claude/commands/` |
| `specorator.list_skills` | List all skills from `.claude/skills/` with domain and capability tags |
| `specorator.list_templates` | List available templates from `templates/` |
| `specorator.list_specs` | List all feature slugs with current stage and status |
| `specorator.read_resource` | Read any named resource by URI |
| `specorator.get_workflow_state` | Return full workflow-state.md for a feature slug |
| `specorator.get_next_stage` | Return the recommended next stage and its prerequisites for a feature |
| `specorator.create_feature_workspace` | Create `specs/<slug>/` folder and `workflow-state.md` skeleton |
| `specorator.render_template` | Render a named template with provided variables |
| `specorator.run_check` | Run an allowlisted npm script check by name |
| `specorator.run_verify` | Run the full `npm run verify` gate |

**Security contract:** `run_check` accepts only names from the server-side allowlist. No free-form command execution.

### Resources

| URI | Description |
|---|---|
| `specorator://commands` | Index of all workflow commands |
| `specorator://skills` | Index of all skills with metadata |
| `specorator://templates` | Index of available templates |
| `specorator://workflow` | 11-stage lifecycle definition with gate criteria |
| `specorator://memory/constitution` | `memory/constitution.md` — governing principles |
| `specorator://specs` | Index of all feature slugs with stage and status |
| `specorator://specs/{slug}/state` | `workflow-state.md` for a feature |
| `specorator://specs/{slug}/artifacts/{name}` | Any named artifact for a feature |
| `specorator://quality/checks` | Available quality check scripts and their descriptions |

### Prompts

| Prompt | Description |
|---|---|
| `specorator/start-feature` | Guided prompt for starting a new feature |
| `specorator/advance-stage` | Stage-advancement prompt with gate pre-check |
| `specorator/gate-review` | Quality gate review for the current stage |
| `specorator/discover-skills` | Discover available skills for a given domain |

---

## Folder Structure

```
mcp/
└── src/
    ├── index.ts               # entry: connects server to StdioServerTransport
    ├── server.ts              # McpServer instantiation + tool/resource/prompt registration
    ├── config.ts              # SPECORATOR_ROOT resolution, env config
    ├── registry/
    │   ├── command-registry.ts    # scans .claude/commands/, parses frontmatter
    │   ├── skill-registry.ts      # scans .claude/skills/, parses frontmatter
    │   ├── template-registry.ts   # scans templates/, parses frontmatter
    │   └── spec-registry.ts       # scans specs/*/workflow-state.md
    ├── resources/
    │   └── resource-provider.ts   # resolves specorator:// URIs to markdown content
    ├── tools/
    │   ├── list-capabilities.ts
    │   ├── workflow-state.ts      # get_workflow_state, get_next_stage
    │   ├── render-template.ts
    │   └── run-check.ts           # run_check, run_verify with allowlist
    ├── execution/
    │   ├── script-runner.ts       # wraps execa, captures stdout/stderr
    │   └── allowlist.ts           # ALLOWED_SCRIPTS constant
    └── markdown/
        ├── frontmatter.ts         # gray-matter wrapper with Zod validation
        └── markdown-reader.ts     # fast-glob file discovery

scripts/
└── specorator-mcp-bin.mjs     # bin wrapper (same pattern as specorator-bin.mjs)

tests/
└── mcp/                       # Vitest tests (vitest already in devDependencies)
    ├── registry.test.ts
    ├── workflow-state.test.ts
    └── run-check.test.ts
```

---

## Implementation Path

### Step 1 — Add dependencies and wire entry point

```bash
npm install @modelcontextprotocol/sdk zod gray-matter fast-glob execa
```

Add `specorator-mcp` bin to `package.json`. Create `scripts/specorator-mcp-bin.mjs` following the same pattern as `scripts/specorator-bin.mjs`. Wire `mcp/src/index.ts` → `mcp/src/server.ts` → `StdioServerTransport`. Confirm the server starts and responds to `initialize`.

### Step 2 — Build read-only discovery (lowest risk, highest value)

Implement using the existing repo structure:
- `specorator.list_commands` — `fast-glob(".claude/commands/**/*.md")` + frontmatter parse
- `specorator.list_skills` — `fast-glob(".claude/skills/**/*.md")` + frontmatter parse
- `specorator.list_templates` — `fast-glob("templates/*.md")` + frontmatter parse
- `specorator.list_specs` — `fast-glob("specs/*/workflow-state.md")` + parse YAML header
- `specorator.read_resource` — resolve `specorator://` URIs to file content

Zero side-effects. Gives immediate value on day one.

### Step 3 — Add workflow awareness

Parse `specs/<slug>/workflow-state.md` (YAML frontmatter already machine-readable), `docs/specorator.md`, and `memory/constitution.md`:
- `specorator.get_workflow_state`
- `specorator.get_next_stage`
- `specorator.create_feature_workspace` — writes only `workflow-state.md` skeleton

### Step 4 — Add allowlisted script execution

```typescript
// mcp/src/execution/allowlist.ts
export const ALLOWED_SCRIPTS = [
  "doctor",
  "verify",
  "check:fast",
  "check:content",
  "check:workflow",
  "check:frontmatter",
  "check:traceability",
  "quality:metrics",
] as const;
```

`run_check` validates the name against this list before invoking `execa("npm", ["run", name])`. Hard rejection on any name not in the list — no fallthrough.

### Step 5 — Add template rendering

`specorator.render_template` reads from `templates/`, substitutes provided variables, returns rendered markdown. Agents use this to produce starter artifacts instead of improvising file structures.

---

## Minimal Server Stub

```typescript
// mcp/src/index.ts
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { z } from "zod";
import { execa } from "execa";
import { ALLOWED_SCRIPTS } from "./execution/allowlist.js";

const server = new McpServer({ name: "specorator-mcp", version: "0.1.0" });

server.registerTool(
  "specorator.run_verify",
  {
    title: "Run Specorator verification",
    description: "Runs npm run verify in the Specorator repository.",
    inputSchema: z.object({}),
  },
  async () => {
    const result = await execa("npm", ["run", "verify"], {
      cwd: process.env.SPECORATOR_ROOT ?? process.cwd(),
      reject: false,
    });
    return {
      content: [{ type: "text", text: result.stdout + "\n" + result.stderr }],
    };
  }
);

const transport = new StdioServerTransport();
await server.connect(transport);
```

> Never use `console.log` in a stdio server — it corrupts JSON-RPC. Use `console.error` for all server-side logging.

---

## Security Rule

> Read broadly. Write narrowly. Execute only allowlisted scripts. Require human approval for destructive actions. Never expose arbitrary bash.

- All tool inputs validated against Zod schemas before any filesystem touch
- `run_check` rejects at the TypeScript level any name not in `ALLOWED_SCRIPTS`
- Read-only tools need no confirmation gate
- `create_feature_workspace` surfaces approval intent in its description
- All tool invocations logged to `console.error` with timestamp, tool name, and inputs

---

## v1 Acceptance Criteria

```
[ ] specorator-mcp bin entry added to package.json
[ ] mcp/ directory added to package.json files
[ ] .mcp.json checked in at project root
[ ] Claude/Codex/VSCode agent can list Specorator capabilities
[ ] Agent can read workflow docs and memory via specorator:// resources
[ ] Agent can inspect specs/<feature>/workflow-state.md
[ ] Agent can identify the recommended next stage
[ ] Agent can render a template into a proposed artifact
[ ] Agent can run npm run verify through specorator.run_verify
[ ] run_check rejects any script name not in ALLOWED_SCRIPTS
[ ] All tools have Vitest unit tests under tests/mcp/
[ ] No arbitrary filesystem writes outside specs/<slug>/
[ ] No arbitrary shell execution
[ ] Server starts cleanly via npx @luis85/agentic-workflow (specorator-mcp bin)
```

---

## Future Phases (Post-v1)

| Phase | Scope | Value |
|---|---|---|
| **2 — Skill registry** | Standardize SKILL.md frontmatter schema + `specorator.skill_describe`, `specorator.skill_execute` | Dynamic skill invocation; agents stop needing bespoke instructions |
| **3 — Mutation tools** | `specorator.workflow_advance`, `specorator.artifact_validate`, gate criteria in JSON | Full lifecycle progression via MCP |
| **4 — Memory Index** | `specorator.memory_load`, `specorator.memory_search`, `specorator.context_load` + minisearch | Persistent contextual grounding across sessions and agents |
| **5 — Template engine (full)** | `specorator.template_validate`, output contract enforcement | Consistent artifact structure enforced at creation time |
| **6 — Event bus** | Typed events (`stage.advanced`, `quality.failed`), `specorator.event_emit`, subscriptions | Event-driven multi-agent coordination without polling |
| **7 — Remote transport** | Streamable HTTP + OAuth 2.1 | Multi-user / hosted; CI integration; webhook-triggered gate checks |

---

## Eight North Star Scenarios

These describe the system at full maturity, not v1 deliverables.

1. **Unified agent runtime** — Claude, Codex, VSCode all share skills, memory, workflows, templates. Zero duplication.
2. **Skill discovery** — Agent asks "What can I do for analytics?" — server responds from registry.
3. **Context injection** — Agent requests full project context for a slug; server assembles state + architecture + decisions.
4. **Workflow orchestration** — Agent triggers `start-prd-workflow`; MCP chains research → PRD → validation → backlog → commit.
5. **Governance enforcement** — MCP validates frontmatter schemas, naming conventions, and state-transition rules consistently across all agents.
6. **Agent specialization** — Research, PRD, Architecture, QA agents consume the same runtime with role-specific capability subsets.
7. **Event-driven runtime** — `prd.created`, `stage.advanced`, `quality.failed` trigger subscribed workflows automatically.
8. **Obsidian integration** — The vault becomes executable; skills in Obsidian delegate to the same MCP backend as Claude Code.

---

## Technical Stack

| Layer | Technology | Status |
|---|---|---|
| **Storage** | Markdown + YAML frontmatter + JSON schemas | Existing |
| **Runtime** | Node.js + TypeScript strict mode | Existing |
| **Testing** | `vitest` | Already in devDependencies |
| **Type-checking** | `typescript` | Already in devDependencies |
| **MCP SDK** | `@modelcontextprotocol/sdk` | New dependency |
| **Input validation** | `zod` | New dependency |
| **Frontmatter parsing** | `gray-matter` (or existing `yaml` dep) | New dependency |
| **File discovery** | `fast-glob` | New dependency |
| **Script execution** | `execa` | New dependency |
| **Markdown processing** | `unified` / `remark` | Phase 4+ |
| **Search** | `minisearch` (v1) → `sqlite-vss` (later) | Phase 4 |
| **Workflow state** | `eventemitter3` / `xstate` | Phase 6 |

---

## Reference Implementations

| Project | Tools | Notable patterns |
|---|---|---|
| [spec-workflow-mcp (Pimzino)](https://github.com/Pimzino/spec-workflow-mcp) | Spec create/list, task execute, approve, bug report | Web dashboard, Docker, i18n, rate limiting, audit logs |
| [specflow (lbruton)](https://github.com/lbruton/specflow) | Similar 3-stage pipeline | Real-time dashboard |
| [mcp-server-spec-driven-development (formulahendry)](https://github.com/formulahendry/mcp-server-spec-driven-development) | `generate-requirements`, `generate-design`, `generate-code` | EARS format, published to npm |

Specorator's differentiator: all three wrap simple 3-stage pipelines. This server wraps a live 11-stage methodology with quality gates, EARS requirements, ADR traceability, and (post-v1) skill discovery, memory indexing, and event-driven orchestration. The server is the access layer; the methodology is the product.

---

## Open Questions

1. **Frontmatter schema for skills:** Standardize `SKILL.md` frontmatter as a v1 prerequisite, or discover skills heuristically from existing structure first?
2. **`get_next_stage` logic:** Parse `docs/specorator.md` for stage ordering, or maintain a `stages.json` manifest?
3. **`gray-matter` vs `yaml`:** The `yaml` package is already in devDependencies — sufficient for frontmatter parsing, or is `gray-matter`'s markdown+YAML split worth the extra dependency?
4. **`create_feature_workspace` guard:** Reject if slug already exists, or return existing state (idempotent upsert)?
5. **Obsidian parity:** Should the MCP server also back the Specorator Obsidian plugin as a single runtime for both surfaces?

---

## The Convergence

> You are not building "an AI integration." You are building a **semantic operating system for knowledge work.**
>
> MCP is the protocol layer. Markdown is the persistence layer. TypeScript is the execution layer. Agents are interchangeable operators.

The MCP server is the binding layer. v1 is the foundation.

---

## Sources

- [specorator-ecosystem#31 — Competitive research](https://github.com/Luis85/specorator-ecosystem/issues/31)
- [Model Context Protocol — Build a server](https://modelcontextprotocol.io/docs/develop/build-server)
- [MCP TypeScript SDK](https://github.com/modelcontextprotocol/typescript-sdk)
- [Claude Code MCP integration docs](https://code.claude.com/docs/en/mcp)
- [MCP Developer Guide 2026 (Lushbinary)](https://lushbinary.com/blog/mcp-model-context-protocol-developer-guide-2026/)
- [MCP Primitives — Tools, Resources, Prompts (DEV)](https://dev.to/aws-heroes/mcp-prompts-and-resources-the-primitives-youre-not-using-3oo1)
- [spec-workflow-mcp reference implementation](https://github.com/Pimzino/spec-workflow-mcp)
- [mcp-server-spec-driven-development reference implementation](https://github.com/formulahendry/mcp-server-spec-driven-development)
- [Build MCP Server with TypeScript: Complete Tutorial 2026](https://mcpize.com/blog/mcp-server-typescript)

## Comments

### Comment 4390456484

- Author: Luis85
- Created: 2026-05-06T17:26:45Z
- Updated: 2026-05-06T17:26:45Z
- URL: https://github.com/Luis85/agentic-workflow/issues/316#issuecomment-4390456484

**Depends on:** #317 (Plugin architecture — slicing, grouping, and organization strategy)

Phase 2 of this issue (Skill registry — dynamic capability registration) reads `plugins/*/schema.json` to register MCP tools at server startup. That schema standard must be defined and the plugin groups populated before the MCP server can implement dynamic discovery.

**Unblock order:**
1. #317 → Define manifest standard + `schema.json` format (ADR + proof-of-concept manifests)
2. #317 → Populate `plugins/` directory with 12 plugin groups
3. This issue → MCP server reads `plugins/*/schema.json` and registers as MCP tools

---
_Generated by [Claude Code](https://claude.ai/code)_

## Issue Events

```json
[
  {
    "id": 25229303944,
    "node_id": "LE_lADOSNUxQM8AAAABBdfNEc8AAAAF38igiA",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25229303944",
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
    "created_at": "2026-05-06T17:26:41Z",
    "label": {
      "name": "architecture",
      "color": "ededed"
    },
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/316",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/316/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/316/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/316/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/issues/316",
      "id": 4392996113,
      "node_id": "I_kwDOSNUxQM8AAAABBdfNEQ",
      "number": 316,
      "title": "feat: Add Specorator MCP Server v1 — capability broker for workflow discovery and safe local execution",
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
          "id": 10796282344,
          "node_id": "LA_kwDOSNUxQM8AAAACg4Ix6A",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/enhancement",
          "name": "enhancement",
          "color": "a2eeef",
          "default": true,
          "description": "New feature or request"
        },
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
          "id": 10880931660,
          "node_id": "LA_kwDOSNUxQM8AAAACiI3XTA",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/research",
          "name": "research",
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
      "state": "open",
      "locked": false,
      "assignees": [],
      "milestone": null,
      "comments": 1,
      "created_at": "2026-05-06T16:42:28Z",
      "updated_at": "2026-05-06T17:26:45Z",
      "closed_at": null,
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
      "body": "> **Context:** Follows competitive research in [specorator-ecosystem#31](https://github.com/Luis85/specorator-ecosystem/issues/31), which identifies an MCP server as the highest-priority strategic action. Two rounds of architectural analysis have shaped this issue: a vision layer (what the server becomes) and a v1 scoping layer (what ships first and why). Both are captured here.\n\n---\n\n## North Star: The Semantic OS Vision\n\nSpecorator already contains all the ingredients of an agentic operating system:\n\n| Ingredient | Current role | Ideal role |\n|---|---|---|\n| Markdown files | Documentation | Persistent semantic state — entities, artifacts, memory |\n| YAML frontmatter | Metadata | Lightweight DB schema + dynamic tool registration |\n| TypeScript scripts | Automation | Deterministic execution layer |\n| Skills & commands | Reusable how-tos | Discoverable AI-operable capabilities |\n| Local agents (Claude, Codex, VSCode) | Separate consumers | Interchangeable operators on shared capabilities |\n| Obsidian/vault | Note surface | Executable, queryable knowledge graph |\n| Event-driven thinking | Workflow pattern | Typed event bus + orchestration runtime |\n\nRight now those pieces are loosely connected, duplicated across agents, manually discoverable, inconsistently executed, and hard to govern. An MCP server is the binding layer that makes them composable.\n\nWithout MCP:\n```\nAgent → prompt engineering → manual scripts → hardcoded paths → duplicated logic\n```\n\nWith the Specorator MCP Server:\n```\nAgent → MCP Server → skills / templates / memory / scripts / workflows / commands / execution runtime\n```\n\n---\n\n## Core Design Principle: Capability Broker First\n\n> **Do not make the MCP server the workflow brain. Make it the capability broker.**\n\nThe agents still reason. The MCP server provides trusted context, allowed actions, workflow state, templates, validation, and deterministic checks. Orchestration comes later.\n\nThis principle governs every v1 decision:\n- Read broadly, write narrowly, execute only allowlisted scripts\n- No autonomous background loops in v1\n- No remote server in v1\n- No GitHub write automation in v1\n- No full workflow engine in v1\n- No uncontrolled shell execution — ever\n\n---\n\n## v1 Scope\n\n**Location:** `mcp/` directory in the existing `@luis85/agentic-workflow` repo — no separate package, no workspace split. The MCP server ships as part of the same npm package with a new `specorator-mcp` bin entry alongside the existing `specorator` bin.\n\n**v1 Goal:** Make Specorator discoverable, queryable, and safely executable by multiple local agents — Claude Code, Codex CLI, VSCode agents, terminal runtimes — through one standardized interface.\n\n**Not in v1:** no event bus, no memory index, no workflow engine, no remote transport, no GitHub API wrapping.\n\n---\n\n## Package Integration\n\n### `package.json` additions\n\n```jsonc\n{\n  \"bin\": {\n    \"specorator\":     \"./scripts/specorator-bin.mjs\",   // existing\n    \"specorator-mcp\": \"./scripts/specorator-mcp-bin.mjs\" // new\n  },\n  \"files\": [\n    // existing entries...\n    \"mcp/\"   // new\n  ],\n  \"scripts\": {\n    // existing scripts...\n    \"mcp:server\": \"tsx mcp/src/index.ts\"   // dev convenience\n  },\n  \"dependencies\": {\n    \"tsx\": \"^4.20.6\",                          // existing\n    \"@modelcontextprotocol/sdk\": \"^1.x\",       // new\n    \"zod\": \"^3.x\",                             // new\n    \"gray-matter\": \"^4.x\",                     // new (or reuse existing yaml dep)\n    \"fast-glob\": \"^3.x\",                       // new\n    \"execa\": \"^9.x\"                            // new\n  }\n}\n```\n\n`vitest` and `typescript` are already in `devDependencies` — no additions needed for testing.\n\n### `.mcp.json` at project root (checked in, auto-loaded by Claude Code)\n\n```json\n{\n  \"mcpServers\": {\n    \"specorator\": {\n      \"type\": \"stdio\",\n      \"command\": \"specorator-mcp\",\n      \"env\": {\n        \"SPECORATOR_ROOT\": \".\"\n      }\n    }\n  }\n}\n```\n\nWhen running directly from the repo without installing globally:\n```json\n{\n  \"mcpServers\": {\n    \"specorator\": {\n      \"type\": \"stdio\",\n      \"command\": \"node\",\n      \"args\": [\"--import=tsx/esm\", \"mcp/src/index.ts\"],\n      \"env\": { \"SPECORATOR_ROOT\": \".\" }\n    }\n  }\n}\n```\n\n---\n\n## Architectural Overview\n\n### High-Level Runtime\n\n```\n┌─────────────────────────────────┐\n│ AI Clients                      │\n│ Claude Code · VSCode · Codex    │\n│ Terminal agents · Obsidian      │\n└───────────────┬─────────────────┘\n                │ MCP (stdio)\n┌───────────────▼─────────────────┐\n│   Specorator MCP Server v1      │\n│   (inside @luis85/agentic-wf)   │\n├─────────────────────────────────┤\n│ Tool Registry   Skill Registry  │\n│ Spec Registry   Template Engine │\n│ Command Registry                │\n└───────────────┬─────────────────┘\n                │\n┌───────────────▼─────────────────┐\n│ Same repo filesystem            │\n│ .claude/ · specs/ · templates/  │\n│ scripts/ · memory/ · docs/      │\n└─────────────────────────────────┘\n```\n\n### Four-Layer Clean Architecture\n\n```\nMCP Protocol Layer       exposes tools / resources / prompts\nApplication Layer        Specorator use cases: list skills, read state, run checks\nDomain Layer             Workflow, Stage, Skill, Command, Template, Spec, Gate\nInfrastructure Layer     Markdown filesystem, frontmatter parser, npm script runner\n```\n\n### Future subsystems (post-v1)\n\n| Subsystem | Phase |\n|---|---|\n| Memory Index | 4 — semantic search over `.claude/memory/` and `memory/` markdown |\n| Workflow Engine | 5 — multi-step orchestration, stage transitions |\n| Template Engine (full) | 3 — render + validate, not just list |\n| Event Bus | 6 — typed lifecycle events, workflow subscriptions |\n\n---\n\n## The Key Benefit: Structured Capability Discovery\n\nThe biggest benefit is not tool calling. It is structured capability discovery.\n\nWithout MCP, agents need to remember where files are, how scripts work, naming conventions, workflow sequences, and markdown schemas.\n\n**With MCP, agents ask dynamically:**\n\n> *What skills exist for requirements generation?*\n\nThe MCP server responds from the registry — no hardcoded paths, no manual instructions, no bespoke per-agent prompts.\n\n```json\n[\n  {\n    \"name\": \"pm\",\n    \"description\": \"Stage 3 — Produces requirements.md with EARS-formatted functional requirements\",\n    \"domain\": \"requirements\",\n    \"capabilities\": [\"ears-notation\", \"functional-requirements\", \"nfrs\"],\n    \"inputs\": [\"research.md\", \"idea.md\"]\n  }\n]\n```\n\n---\n\n## How Specorator's Primitives Map to MCP\n\n### Markdown → Persistent Semantic State\nThe MCP server indexes, validates, and exposes these as Resources:\n```\nspecs/<slug>/workflow-state.md   → Workflow state resource\nspecs/<slug>/spec.md             → Specification resource\n.claude/memory/*.md              → Memory resources\ndocs/adr/*.md                    → Decision resources\n```\n\n### Frontmatter → Dynamic Tool Registration\nStructured SKILL.md frontmatter drives **automatic skill discovery at server startup** — no hardcoded registration:\n\n```yaml\n---\ntype: Skill\ndomain: Requirements\ncapabilities:\n  - ears-notation\n  - requirements-generation\nentrypoint: scripts/generate-requirements.ts\ninputs:\n  - hypothesis: string\noutputs:\n  - requirements.md\n---\n```\n\nThe server reads this, builds the inputSchema, and registers the skill as a discoverable MCP tool.\n\n### Skills → Discoverable AI-Operable Capabilities\n`.claude/skills/*/SKILL.md` files already carry prompt strategy, execution strategy, constraints, and outputs. They need a standardized frontmatter schema and a skill-discovery endpoint to become fully MCP-operable.\n\n### Commands → Deterministic MCP Tools\nEvery `/spec:*`, `/discovery:*`, and `/quality:*` command maps to a deterministic MCP tool backed by the existing TypeScript scripts.\n\n### Templates → Output Contracts\nFiles in `templates/` exposed as discoverable and renderable contracts — not static files to locate manually.\n\n### Memory → Contextual Grounding (Phase 4)\n`.claude/memory/` and `memory/` markdown is already structured. Phase 4 makes it searchable and injectable without any file reorganisation.\n\n---\n\n## v1 MCP Surface\n\n### Tools\n\n| Tool | Description |\n|---|---|\n| `specorator.list_capabilities` | Return all registered tools, resources, and prompts with descriptions |\n| `specorator.list_commands` | List all workflow commands from `.claude/commands/` |\n| `specorator.list_skills` | List all skills from `.claude/skills/` with domain and capability tags |\n| `specorator.list_templates` | List available templates from `templates/` |\n| `specorator.list_specs` | List all feature slugs with current stage and status |\n| `specorator.read_resource` | Read any named resource by URI |\n| `specorator.get_workflow_state` | Return full workflow-state.md for a feature slug |\n| `specorator.get_next_stage` | Return the recommended next stage and its prerequisites for a feature |\n| `specorator.create_feature_workspace` | Create `specs/<slug>/` folder and `workflow-state.md` skeleton |\n| `specorator.render_template` | Render a named template with provided variables |\n| `specorator.run_check` | Run an allowlisted npm script check by name |\n| `specorator.run_verify` | Run the full `npm run verify` gate |\n\n**Security contract:** `run_check` accepts only names from the server-side allowlist. No free-form command execution.\n\n### Resources\n\n| URI | Description |\n|---|---|\n| `specorator://commands` | Index of all workflow commands |\n| `specorator://skills` | Index of all skills with metadata |\n| `specorator://templates` | Index of available templates |\n| `specorator://workflow` | 11-stage lifecycle definition with gate criteria |\n| `specorator://memory/constitution` | `memory/constitution.md` — governing principles |\n| `specorator://specs` | Index of all feature slugs with stage and status |\n| `specorator://specs/{slug}/state` | `workflow-state.md` for a feature |\n| `specorator://specs/{slug}/artifacts/{name}` | Any named artifact for a feature |\n| `specorator://quality/checks` | Available quality check scripts and their descriptions |\n\n### Prompts\n\n| Prompt | Description |\n|---|---|\n| `specorator/start-feature` | Guided prompt for starting a new feature |\n| `specorator/advance-stage` | Stage-advancement prompt with gate pre-check |\n| `specorator/gate-review` | Quality gate review for the current stage |\n| `specorator/discover-skills` | Discover available skills for a given domain |\n\n---\n\n## Folder Structure\n\n```\nmcp/\n└── src/\n    ├── index.ts               # entry: connects server to StdioServerTransport\n    ├── server.ts              # McpServer instantiation + tool/resource/prompt registration\n    ├── config.ts              # SPECORATOR_ROOT resolution, env config\n    ├── registry/\n    │   ├── command-registry.ts    # scans .claude/commands/, parses frontmatter\n    │   ├── skill-registry.ts      # scans .claude/skills/, parses frontmatter\n    │   ├── template-registry.ts   # scans templates/, parses frontmatter\n    │   └── spec-registry.ts       # scans specs/*/workflow-state.md\n    ├── resources/\n    │   └── resource-provider.ts   # resolves specorator:// URIs to markdown content\n    ├── tools/\n    │   ├── list-capabilities.ts\n    │   ├── workflow-state.ts      # get_workflow_state, get_next_stage\n    │   ├── render-template.ts\n    │   └── run-check.ts           # run_check, run_verify with allowlist\n    ├── execution/\n    │   ├── script-runner.ts       # wraps execa, captures stdout/stderr\n    │   └── allowlist.ts           # ALLOWED_SCRIPTS constant\n    └── markdown/\n        ├── frontmatter.ts         # gray-matter wrapper with Zod validation\n        └── markdown-reader.ts     # fast-glob file discovery\n\nscripts/\n└── specorator-mcp-bin.mjs     # bin wrapper (same pattern as specorator-bin.mjs)\n\ntests/\n└── mcp/                       # Vitest tests (vitest already in devDependencies)\n    ├── registry.test.ts\n    ├── workflow-state.test.ts\n    └── run-check.test.ts\n```\n\n---\n\n## Implementation Path\n\n### Step 1 — Add dependencies and wire entry point\n\n```bash\nnpm install @modelcontextprotocol/sdk zod gray-matter fast-glob execa\n```\n\nAdd `specorator-mcp` bin to `package.json`. Create `scripts/specorator-mcp-bin.mjs` following the same pattern as `scripts/specorator-bin.mjs`. Wire `mcp/src/index.ts` → `mcp/src/server.ts` → `StdioServerTransport`. Confirm the server starts and responds to `initialize`.\n\n### Step 2 — Build read-only discovery (lowest risk, highest value)\n\nImplement using the existing repo structure:\n- `specorator.list_commands` — `fast-glob(\".claude/commands/**/*.md\")` + frontmatter parse\n- `specorator.list_skills` — `fast-glob(\".claude/skills/**/*.md\")` + frontmatter parse\n- `specorator.list_templates` — `fast-glob(\"templates/*.md\")` + frontmatter parse\n- `specorator.list_specs` — `fast-glob(\"specs/*/workflow-state.md\")` + parse YAML header\n- `specorator.read_resource` — resolve `specorator://` URIs to file content\n\nZero side-effects. Gives immediate value on day one.\n\n### Step 3 — Add workflow awareness\n\nParse `specs/<slug>/workflow-state.md` (YAML frontmatter already machine-readable), `docs/specorator.md`, and `memory/constitution.md`:\n- `specorator.get_workflow_state`\n- `specorator.get_next_stage`\n- `specorator.create_feature_workspace` — writes only `workflow-state.md` skeleton\n\n### Step 4 — Add allowlisted script execution\n\n```typescript\n// mcp/src/execution/allowlist.ts\nexport const ALLOWED_SCRIPTS = [\n  \"doctor\",\n  \"verify\",\n  \"check:fast\",\n  \"check:content\",\n  \"check:workflow\",\n  \"check:frontmatter\",\n  \"check:traceability\",\n  \"quality:metrics\",\n] as const;\n```\n\n`run_check` validates the name against this list before invoking `execa(\"npm\", [\"run\", name])`. Hard rejection on any name not in the list — no fallthrough.\n\n### Step 5 — Add template rendering\n\n`specorator.render_template` reads from `templates/`, substitutes provided variables, returns rendered markdown. Agents use this to produce starter artifacts instead of improvising file structures.\n\n---\n\n## Minimal Server Stub\n\n```typescript\n// mcp/src/index.ts\nimport { McpServer } from \"@modelcontextprotocol/sdk/server/mcp.js\";\nimport { StdioServerTransport } from \"@modelcontextprotocol/sdk/server/stdio.js\";\nimport { z } from \"zod\";\nimport { execa } from \"execa\";\nimport { ALLOWED_SCRIPTS } from \"./execution/allowlist.js\";\n\nconst server = new McpServer({ name: \"specorator-mcp\", version: \"0.1.0\" });\n\nserver.registerTool(\n  \"specorator.run_verify\",\n  {\n    title: \"Run Specorator verification\",\n    description: \"Runs npm run verify in the Specorator repository.\",\n    inputSchema: z.object({}),\n  },\n  async () => {\n    const result = await execa(\"npm\", [\"run\", \"verify\"], {\n      cwd: process.env.SPECORATOR_ROOT ?? process.cwd(),\n      reject: false,\n    });\n    return {\n      content: [{ type: \"text\", text: result.stdout + \"\\n\" + result.stderr }],\n    };\n  }\n);\n\nconst transport = new StdioServerTransport();\nawait server.connect(transport);\n```\n\n> Never use `console.log` in a stdio server — it corrupts JSON-RPC. Use `console.error` for all server-side logging.\n\n---\n\n## Security Rule\n\n> Read broadly. Write narrowly. Execute only allowlisted scripts. Require human approval for destructive actions. Never expose arbitrary bash.\n\n- All tool inputs validated against Zod schemas before any filesystem touch\n- `run_check` rejects at the TypeScript level any name not in `ALLOWED_SCRIPTS`\n- Read-only tools need no confirmation gate\n- `create_feature_workspace` surfaces approval intent in its description\n- All tool invocations logged to `console.error` with timestamp, tool name, and inputs\n\n---\n\n## v1 Acceptance Criteria\n\n```\n[ ] specorator-mcp bin entry added to package.json\n[ ] mcp/ directory added to package.json files\n[ ] .mcp.json checked in at project root\n[ ] Claude/Codex/VSCode agent can list Specorator capabilities\n[ ] Agent can read workflow docs and memory via specorator:// resources\n[ ] Agent can inspect specs/<feature>/workflow-state.md\n[ ] Agent can identify the recommended next stage\n[ ] Agent can render a template into a proposed artifact\n[ ] Agent can run npm run verify through specorator.run_verify\n[ ] run_check rejects any script name not in ALLOWED_SCRIPTS\n[ ] All tools have Vitest unit tests under tests/mcp/\n[ ] No arbitrary filesystem writes outside specs/<slug>/\n[ ] No arbitrary shell execution\n[ ] Server starts cleanly via npx @luis85/agentic-workflow (specorator-mcp bin)\n```\n\n---\n\n## Future Phases (Post-v1)\n\n| Phase | Scope | Value |\n|---|---|---|\n| **2 — Skill registry** | Standardize SKILL.md frontmatter schema + `specorator.skill_describe`, `specorator.skill_execute` | Dynamic skill invocation; agents stop needing bespoke instructions |\n| **3 — Mutation tools** | `specorator.workflow_advance`, `specorator.artifact_validate`, gate criteria in JSON | Full lifecycle progression via MCP |\n| **4 — Memory Index** | `specorator.memory_load`, `specorator.memory_search`, `specorator.context_load` + minisearch | Persistent contextual grounding across sessions and agents |\n| **5 — Template engine (full)** | `specorator.template_validate`, output contract enforcement | Consistent artifact structure enforced at creation time |\n| **6 — Event bus** | Typed events (`stage.advanced`, `quality.failed`), `specorator.event_emit`, subscriptions | Event-driven multi-agent coordination without polling |\n| **7 — Remote transport** | Streamable HTTP + OAuth 2.1 | Multi-user / hosted; CI integration; webhook-triggered gate checks |\n\n---\n\n## Eight North Star Scenarios\n\nThese describe the system at full maturity, not v1 deliverables.\n\n1. **Unified agent runtime** — Claude, Codex, VSCode all share skills, memory, workflows, templates. Zero duplication.\n2. **Skill discovery** — Agent asks \"What can I do for analytics?\" — server responds from registry.\n3. **Context injection** — Agent requests full project context for a slug; server assembles state + architecture + decisions.\n4. **Workflow orchestration** — Agent triggers `start-prd-workflow`; MCP chains research → PRD → validation → backlog → commit.\n5. **Governance enforcement** — MCP validates frontmatter schemas, naming conventions, and state-transition rules consistently across all agents.\n6. **Agent specialization** — Research, PRD, Architecture, QA agents consume the same runtime with role-specific capability subsets.\n7. **Event-driven runtime** — `prd.created`, `stage.advanced`, `quality.failed` trigger subscribed workflows automatically.\n8. **Obsidian integration** — The vault becomes executable; skills in Obsidian delegate to the same MCP backend as Claude Code.\n\n---\n\n## Technical Stack\n\n| Layer | Technology | Status |\n|---|---|---|\n| **Storage** | Markdown + YAML frontmatter + JSON schemas | Existing |\n| **Runtime** | Node.js + TypeScript strict mode | Existing |\n| **Testing** | `vitest` | Already in devDependencies |\n| **Type-checking** | `typescript` | Already in devDependencies |\n| **MCP SDK** | `@modelcontextprotocol/sdk` | New dependency |\n| **Input validation** | `zod` | New dependency |\n| **Frontmatter parsing** | `gray-matter` (or existing `yaml` dep) | New dependency |\n| **File discovery** | `fast-glob` | New dependency |\n| **Script execution** | `execa` | New dependency |\n| **Markdown processing** | `unified` / `remark` | Phase 4+ |\n| **Search** | `minisearch` (v1) → `sqlite-vss` (later) | Phase 4 |\n| **Workflow state** | `eventemitter3` / `xstate` | Phase 6 |\n\n---\n\n## Reference Implementations\n\n| Project | Tools | Notable patterns |\n|---|---|---|\n| [spec-workflow-mcp (Pimzino)](https://github.com/Pimzino/spec-workflow-mcp) | Spec create/list, task execute, approve, bug report | Web dashboard, Docker, i18n, rate limiting, audit logs |\n| [specflow (lbruton)](https://github.com/lbruton/specflow) | Similar 3-stage pipeline | Real-time dashboard |\n| [mcp-server-spec-driven-development (formulahendry)](https://github.com/formulahendry/mcp-server-spec-driven-development) | `generate-requirements`, `generate-design`, `generate-code` | EARS format, published to npm |\n\nSpecorator's differentiator: all three wrap simple 3-stage pipelines. This server wraps a live 11-stage methodology with quality gates, EARS requirements, ADR traceability, and (post-v1) skill discovery, memory indexing, and event-driven orchestration. The server is the access layer; the methodology is the product.\n\n---\n\n## Open Questions\n\n1. **Frontmatter schema for skills:** Standardize `SKILL.md` frontmatter as a v1 prerequisite, or discover skills heuristically from existing structure first?\n2. **`get_next_stage` logic:** Parse `docs/specorator.md` for stage ordering, or maintain a `stages.json` manifest?\n3. **`gray-matter` vs `yaml`:** The `yaml` package is already in devDependencies — sufficient for frontmatter parsing, or is `gray-matter`'s markdown+YAML split worth the extra dependency?\n4. **`create_feature_workspace` guard:** Reject if slug already exists, or return existing state (idempotent upsert)?\n5. **Obsidian parity:** Should the MCP server also back the Specorator Obsidian plugin as a single runtime for both surfaces?\n\n---\n\n## The Convergence\n\n> You are not building \"an AI integration.\" You are building a **semantic operating system for knowledge work.**\n>\n> MCP is the protocol layer. Markdown is the persistence layer. TypeScript is the execution layer. Agents are interchangeable operators.\n\nThe MCP server is the binding layer. v1 is the foundation.\n\n---\n\n## Sources\n\n- [specorator-ecosystem#31 — Competitive research](https://github.com/Luis85/specorator-ecosystem/issues/31)\n- [Model Context Protocol — Build a server](https://modelcontextprotocol.io/docs/develop/build-server)\n- [MCP TypeScript SDK](https://github.com/modelcontextprotocol/typescript-sdk)\n- [Claude Code MCP integration docs](https://code.claude.com/docs/en/mcp)\n- [MCP Developer Guide 2026 (Lushbinary)](https://lushbinary.com/blog/mcp-model-context-protocol-developer-guide-2026/)\n- [MCP Primitives — Tools, Resources, Prompts (DEV)](https://dev.to/aws-heroes/mcp-prompts-and-resources-the-primitives-youre-not-using-3oo1)\n- [spec-workflow-mcp reference implementation](https://github.com/Pimzino/spec-workflow-mcp)\n- [mcp-server-spec-driven-development reference implementation](https://github.com/formulahendry/mcp-server-spec-driven-development)\n- [Build MCP Server with TypeScript: Complete Tutorial 2026](https://mcpize.com/blog/mcp-server-typescript)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/316/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/316/timeline",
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
      "state_reason": null,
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
    "id": 25229303930,
    "node_id": "LE_lADOSNUxQM8AAAABBdfNEc8AAAAF38igeg",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25229303930",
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
    "created_at": "2026-05-06T17:26:41Z",
    "label": {
      "name": "roadmap:v3",
      "color": "22d3ee"
    },
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/316",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/316/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/316/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/316/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/issues/316",
      "id": 4392996113,
      "node_id": "I_kwDOSNUxQM8AAAABBdfNEQ",
      "number": 316,
      "title": "feat: Add Specorator MCP Server v1 — capability broker for workflow discovery and safe local execution",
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
          "id": 10796282344,
          "node_id": "LA_kwDOSNUxQM8AAAACg4Ix6A",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/enhancement",
          "name": "enhancement",
          "color": "a2eeef",
          "default": true,
          "description": "New feature or request"
        },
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
          "id": 10880931660,
          "node_id": "LA_kwDOSNUxQM8AAAACiI3XTA",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/research",
          "name": "research",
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
      "state": "open",
      "locked": false,
      "assignees": [],
      "milestone": null,
      "comments": 1,
      "created_at": "2026-05-06T16:42:28Z",
      "updated_at": "2026-05-06T17:26:45Z",
      "closed_at": null,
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
      "body": "> **Context:** Follows competitive research in [specorator-ecosystem#31](https://github.com/Luis85/specorator-ecosystem/issues/31), which identifies an MCP server as the highest-priority strategic action. Two rounds of architectural analysis have shaped this issue: a vision layer (what the server becomes) and a v1 scoping layer (what ships first and why). Both are captured here.\n\n---\n\n## North Star: The Semantic OS Vision\n\nSpecorator already contains all the ingredients of an agentic operating system:\n\n| Ingredient | Current role | Ideal role |\n|---|---|---|\n| Markdown files | Documentation | Persistent semantic state — entities, artifacts, memory |\n| YAML frontmatter | Metadata | Lightweight DB schema + dynamic tool registration |\n| TypeScript scripts | Automation | Deterministic execution layer |\n| Skills & commands | Reusable how-tos | Discoverable AI-operable capabilities |\n| Local agents (Claude, Codex, VSCode) | Separate consumers | Interchangeable operators on shared capabilities |\n| Obsidian/vault | Note surface | Executable, queryable knowledge graph |\n| Event-driven thinking | Workflow pattern | Typed event bus + orchestration runtime |\n\nRight now those pieces are loosely connected, duplicated across agents, manually discoverable, inconsistently executed, and hard to govern. An MCP server is the binding layer that makes them composable.\n\nWithout MCP:\n```\nAgent → prompt engineering → manual scripts → hardcoded paths → duplicated logic\n```\n\nWith the Specorator MCP Server:\n```\nAgent → MCP Server → skills / templates / memory / scripts / workflows / commands / execution runtime\n```\n\n---\n\n## Core Design Principle: Capability Broker First\n\n> **Do not make the MCP server the workflow brain. Make it the capability broker.**\n\nThe agents still reason. The MCP server provides trusted context, allowed actions, workflow state, templates, validation, and deterministic checks. Orchestration comes later.\n\nThis principle governs every v1 decision:\n- Read broadly, write narrowly, execute only allowlisted scripts\n- No autonomous background loops in v1\n- No remote server in v1\n- No GitHub write automation in v1\n- No full workflow engine in v1\n- No uncontrolled shell execution — ever\n\n---\n\n## v1 Scope\n\n**Location:** `mcp/` directory in the existing `@luis85/agentic-workflow` repo — no separate package, no workspace split. The MCP server ships as part of the same npm package with a new `specorator-mcp` bin entry alongside the existing `specorator` bin.\n\n**v1 Goal:** Make Specorator discoverable, queryable, and safely executable by multiple local agents — Claude Code, Codex CLI, VSCode agents, terminal runtimes — through one standardized interface.\n\n**Not in v1:** no event bus, no memory index, no workflow engine, no remote transport, no GitHub API wrapping.\n\n---\n\n## Package Integration\n\n### `package.json` additions\n\n```jsonc\n{\n  \"bin\": {\n    \"specorator\":     \"./scripts/specorator-bin.mjs\",   // existing\n    \"specorator-mcp\": \"./scripts/specorator-mcp-bin.mjs\" // new\n  },\n  \"files\": [\n    // existing entries...\n    \"mcp/\"   // new\n  ],\n  \"scripts\": {\n    // existing scripts...\n    \"mcp:server\": \"tsx mcp/src/index.ts\"   // dev convenience\n  },\n  \"dependencies\": {\n    \"tsx\": \"^4.20.6\",                          // existing\n    \"@modelcontextprotocol/sdk\": \"^1.x\",       // new\n    \"zod\": \"^3.x\",                             // new\n    \"gray-matter\": \"^4.x\",                     // new (or reuse existing yaml dep)\n    \"fast-glob\": \"^3.x\",                       // new\n    \"execa\": \"^9.x\"                            // new\n  }\n}\n```\n\n`vitest` and `typescript` are already in `devDependencies` — no additions needed for testing.\n\n### `.mcp.json` at project root (checked in, auto-loaded by Claude Code)\n\n```json\n{\n  \"mcpServers\": {\n    \"specorator\": {\n      \"type\": \"stdio\",\n      \"command\": \"specorator-mcp\",\n      \"env\": {\n        \"SPECORATOR_ROOT\": \".\"\n      }\n    }\n  }\n}\n```\n\nWhen running directly from the repo without installing globally:\n```json\n{\n  \"mcpServers\": {\n    \"specorator\": {\n      \"type\": \"stdio\",\n      \"command\": \"node\",\n      \"args\": [\"--import=tsx/esm\", \"mcp/src/index.ts\"],\n      \"env\": { \"SPECORATOR_ROOT\": \".\" }\n    }\n  }\n}\n```\n\n---\n\n## Architectural Overview\n\n### High-Level Runtime\n\n```\n┌─────────────────────────────────┐\n│ AI Clients                      │\n│ Claude Code · VSCode · Codex    │\n│ Terminal agents · Obsidian      │\n└───────────────┬─────────────────┘\n                │ MCP (stdio)\n┌───────────────▼─────────────────┐\n│   Specorator MCP Server v1      │\n│   (inside @luis85/agentic-wf)   │\n├─────────────────────────────────┤\n│ Tool Registry   Skill Registry  │\n│ Spec Registry   Template Engine │\n│ Command Registry                │\n└───────────────┬─────────────────┘\n                │\n┌───────────────▼─────────────────┐\n│ Same repo filesystem            │\n│ .claude/ · specs/ · templates/  │\n│ scripts/ · memory/ · docs/      │\n└─────────────────────────────────┘\n```\n\n### Four-Layer Clean Architecture\n\n```\nMCP Protocol Layer       exposes tools / resources / prompts\nApplication Layer        Specorator use cases: list skills, read state, run checks\nDomain Layer             Workflow, Stage, Skill, Command, Template, Spec, Gate\nInfrastructure Layer     Markdown filesystem, frontmatter parser, npm script runner\n```\n\n### Future subsystems (post-v1)\n\n| Subsystem | Phase |\n|---|---|\n| Memory Index | 4 — semantic search over `.claude/memory/` and `memory/` markdown |\n| Workflow Engine | 5 — multi-step orchestration, stage transitions |\n| Template Engine (full) | 3 — render + validate, not just list |\n| Event Bus | 6 — typed lifecycle events, workflow subscriptions |\n\n---\n\n## The Key Benefit: Structured Capability Discovery\n\nThe biggest benefit is not tool calling. It is structured capability discovery.\n\nWithout MCP, agents need to remember where files are, how scripts work, naming conventions, workflow sequences, and markdown schemas.\n\n**With MCP, agents ask dynamically:**\n\n> *What skills exist for requirements generation?*\n\nThe MCP server responds from the registry — no hardcoded paths, no manual instructions, no bespoke per-agent prompts.\n\n```json\n[\n  {\n    \"name\": \"pm\",\n    \"description\": \"Stage 3 — Produces requirements.md with EARS-formatted functional requirements\",\n    \"domain\": \"requirements\",\n    \"capabilities\": [\"ears-notation\", \"functional-requirements\", \"nfrs\"],\n    \"inputs\": [\"research.md\", \"idea.md\"]\n  }\n]\n```\n\n---\n\n## How Specorator's Primitives Map to MCP\n\n### Markdown → Persistent Semantic State\nThe MCP server indexes, validates, and exposes these as Resources:\n```\nspecs/<slug>/workflow-state.md   → Workflow state resource\nspecs/<slug>/spec.md             → Specification resource\n.claude/memory/*.md              → Memory resources\ndocs/adr/*.md                    → Decision resources\n```\n\n### Frontmatter → Dynamic Tool Registration\nStructured SKILL.md frontmatter drives **automatic skill discovery at server startup** — no hardcoded registration:\n\n```yaml\n---\ntype: Skill\ndomain: Requirements\ncapabilities:\n  - ears-notation\n  - requirements-generation\nentrypoint: scripts/generate-requirements.ts\ninputs:\n  - hypothesis: string\noutputs:\n  - requirements.md\n---\n```\n\nThe server reads this, builds the inputSchema, and registers the skill as a discoverable MCP tool.\n\n### Skills → Discoverable AI-Operable Capabilities\n`.claude/skills/*/SKILL.md` files already carry prompt strategy, execution strategy, constraints, and outputs. They need a standardized frontmatter schema and a skill-discovery endpoint to become fully MCP-operable.\n\n### Commands → Deterministic MCP Tools\nEvery `/spec:*`, `/discovery:*`, and `/quality:*` command maps to a deterministic MCP tool backed by the existing TypeScript scripts.\n\n### Templates → Output Contracts\nFiles in `templates/` exposed as discoverable and renderable contracts — not static files to locate manually.\n\n### Memory → Contextual Grounding (Phase 4)\n`.claude/memory/` and `memory/` markdown is already structured. Phase 4 makes it searchable and injectable without any file reorganisation.\n\n---\n\n## v1 MCP Surface\n\n### Tools\n\n| Tool | Description |\n|---|---|\n| `specorator.list_capabilities` | Return all registered tools, resources, and prompts with descriptions |\n| `specorator.list_commands` | List all workflow commands from `.claude/commands/` |\n| `specorator.list_skills` | List all skills from `.claude/skills/` with domain and capability tags |\n| `specorator.list_templates` | List available templates from `templates/` |\n| `specorator.list_specs` | List all feature slugs with current stage and status |\n| `specorator.read_resource` | Read any named resource by URI |\n| `specorator.get_workflow_state` | Return full workflow-state.md for a feature slug |\n| `specorator.get_next_stage` | Return the recommended next stage and its prerequisites for a feature |\n| `specorator.create_feature_workspace` | Create `specs/<slug>/` folder and `workflow-state.md` skeleton |\n| `specorator.render_template` | Render a named template with provided variables |\n| `specorator.run_check` | Run an allowlisted npm script check by name |\n| `specorator.run_verify` | Run the full `npm run verify` gate |\n\n**Security contract:** `run_check` accepts only names from the server-side allowlist. No free-form command execution.\n\n### Resources\n\n| URI | Description |\n|---|---|\n| `specorator://commands` | Index of all workflow commands |\n| `specorator://skills` | Index of all skills with metadata |\n| `specorator://templates` | Index of available templates |\n| `specorator://workflow` | 11-stage lifecycle definition with gate criteria |\n| `specorator://memory/constitution` | `memory/constitution.md` — governing principles |\n| `specorator://specs` | Index of all feature slugs with stage and status |\n| `specorator://specs/{slug}/state` | `workflow-state.md` for a feature |\n| `specorator://specs/{slug}/artifacts/{name}` | Any named artifact for a feature |\n| `specorator://quality/checks` | Available quality check scripts and their descriptions |\n\n### Prompts\n\n| Prompt | Description |\n|---|---|\n| `specorator/start-feature` | Guided prompt for starting a new feature |\n| `specorator/advance-stage` | Stage-advancement prompt with gate pre-check |\n| `specorator/gate-review` | Quality gate review for the current stage |\n| `specorator/discover-skills` | Discover available skills for a given domain |\n\n---\n\n## Folder Structure\n\n```\nmcp/\n└── src/\n    ├── index.ts               # entry: connects server to StdioServerTransport\n    ├── server.ts              # McpServer instantiation + tool/resource/prompt registration\n    ├── config.ts              # SPECORATOR_ROOT resolution, env config\n    ├── registry/\n    │   ├── command-registry.ts    # scans .claude/commands/, parses frontmatter\n    │   ├── skill-registry.ts      # scans .claude/skills/, parses frontmatter\n    │   ├── template-registry.ts   # scans templates/, parses frontmatter\n    │   └── spec-registry.ts       # scans specs/*/workflow-state.md\n    ├── resources/\n    │   └── resource-provider.ts   # resolves specorator:// URIs to markdown content\n    ├── tools/\n    │   ├── list-capabilities.ts\n    │   ├── workflow-state.ts      # get_workflow_state, get_next_stage\n    │   ├── render-template.ts\n    │   └── run-check.ts           # run_check, run_verify with allowlist\n    ├── execution/\n    │   ├── script-runner.ts       # wraps execa, captures stdout/stderr\n    │   └── allowlist.ts           # ALLOWED_SCRIPTS constant\n    └── markdown/\n        ├── frontmatter.ts         # gray-matter wrapper with Zod validation\n        └── markdown-reader.ts     # fast-glob file discovery\n\nscripts/\n└── specorator-mcp-bin.mjs     # bin wrapper (same pattern as specorator-bin.mjs)\n\ntests/\n└── mcp/                       # Vitest tests (vitest already in devDependencies)\n    ├── registry.test.ts\n    ├── workflow-state.test.ts\n    └── run-check.test.ts\n```\n\n---\n\n## Implementation Path\n\n### Step 1 — Add dependencies and wire entry point\n\n```bash\nnpm install @modelcontextprotocol/sdk zod gray-matter fast-glob execa\n```\n\nAdd `specorator-mcp` bin to `package.json`. Create `scripts/specorator-mcp-bin.mjs` following the same pattern as `scripts/specorator-bin.mjs`. Wire `mcp/src/index.ts` → `mcp/src/server.ts` → `StdioServerTransport`. Confirm the server starts and responds to `initialize`.\n\n### Step 2 — Build read-only discovery (lowest risk, highest value)\n\nImplement using the existing repo structure:\n- `specorator.list_commands` — `fast-glob(\".claude/commands/**/*.md\")` + frontmatter parse\n- `specorator.list_skills` — `fast-glob(\".claude/skills/**/*.md\")` + frontmatter parse\n- `specorator.list_templates` — `fast-glob(\"templates/*.md\")` + frontmatter parse\n- `specorator.list_specs` — `fast-glob(\"specs/*/workflow-state.md\")` + parse YAML header\n- `specorator.read_resource` — resolve `specorator://` URIs to file content\n\nZero side-effects. Gives immediate value on day one.\n\n### Step 3 — Add workflow awareness\n\nParse `specs/<slug>/workflow-state.md` (YAML frontmatter already machine-readable), `docs/specorator.md`, and `memory/constitution.md`:\n- `specorator.get_workflow_state`\n- `specorator.get_next_stage`\n- `specorator.create_feature_workspace` — writes only `workflow-state.md` skeleton\n\n### Step 4 — Add allowlisted script execution\n\n```typescript\n// mcp/src/execution/allowlist.ts\nexport const ALLOWED_SCRIPTS = [\n  \"doctor\",\n  \"verify\",\n  \"check:fast\",\n  \"check:content\",\n  \"check:workflow\",\n  \"check:frontmatter\",\n  \"check:traceability\",\n  \"quality:metrics\",\n] as const;\n```\n\n`run_check` validates the name against this list before invoking `execa(\"npm\", [\"run\", name])`. Hard rejection on any name not in the list — no fallthrough.\n\n### Step 5 — Add template rendering\n\n`specorator.render_template` reads from `templates/`, substitutes provided variables, returns rendered markdown. Agents use this to produce starter artifacts instead of improvising file structures.\n\n---\n\n## Minimal Server Stub\n\n```typescript\n// mcp/src/index.ts\nimport { McpServer } from \"@modelcontextprotocol/sdk/server/mcp.js\";\nimport { StdioServerTransport } from \"@modelcontextprotocol/sdk/server/stdio.js\";\nimport { z } from \"zod\";\nimport { execa } from \"execa\";\nimport { ALLOWED_SCRIPTS } from \"./execution/allowlist.js\";\n\nconst server = new McpServer({ name: \"specorator-mcp\", version: \"0.1.0\" });\n\nserver.registerTool(\n  \"specorator.run_verify\",\n  {\n    title: \"Run Specorator verification\",\n    description: \"Runs npm run verify in the Specorator repository.\",\n    inputSchema: z.object({}),\n  },\n  async () => {\n    const result = await execa(\"npm\", [\"run\", \"verify\"], {\n      cwd: process.env.SPECORATOR_ROOT ?? process.cwd(),\n      reject: false,\n    });\n    return {\n      content: [{ type: \"text\", text: result.stdout + \"\\n\" + result.stderr }],\n    };\n  }\n);\n\nconst transport = new StdioServerTransport();\nawait server.connect(transport);\n```\n\n> Never use `console.log` in a stdio server — it corrupts JSON-RPC. Use `console.error` for all server-side logging.\n\n---\n\n## Security Rule\n\n> Read broadly. Write narrowly. Execute only allowlisted scripts. Require human approval for destructive actions. Never expose arbitrary bash.\n\n- All tool inputs validated against Zod schemas before any filesystem touch\n- `run_check` rejects at the TypeScript level any name not in `ALLOWED_SCRIPTS`\n- Read-only tools need no confirmation gate\n- `create_feature_workspace` surfaces approval intent in its description\n- All tool invocations logged to `console.error` with timestamp, tool name, and inputs\n\n---\n\n## v1 Acceptance Criteria\n\n```\n[ ] specorator-mcp bin entry added to package.json\n[ ] mcp/ directory added to package.json files\n[ ] .mcp.json checked in at project root\n[ ] Claude/Codex/VSCode agent can list Specorator capabilities\n[ ] Agent can read workflow docs and memory via specorator:// resources\n[ ] Agent can inspect specs/<feature>/workflow-state.md\n[ ] Agent can identify the recommended next stage\n[ ] Agent can render a template into a proposed artifact\n[ ] Agent can run npm run verify through specorator.run_verify\n[ ] run_check rejects any script name not in ALLOWED_SCRIPTS\n[ ] All tools have Vitest unit tests under tests/mcp/\n[ ] No arbitrary filesystem writes outside specs/<slug>/\n[ ] No arbitrary shell execution\n[ ] Server starts cleanly via npx @luis85/agentic-workflow (specorator-mcp bin)\n```\n\n---\n\n## Future Phases (Post-v1)\n\n| Phase | Scope | Value |\n|---|---|---|\n| **2 — Skill registry** | Standardize SKILL.md frontmatter schema + `specorator.skill_describe`, `specorator.skill_execute` | Dynamic skill invocation; agents stop needing bespoke instructions |\n| **3 — Mutation tools** | `specorator.workflow_advance`, `specorator.artifact_validate`, gate criteria in JSON | Full lifecycle progression via MCP |\n| **4 — Memory Index** | `specorator.memory_load`, `specorator.memory_search`, `specorator.context_load` + minisearch | Persistent contextual grounding across sessions and agents |\n| **5 — Template engine (full)** | `specorator.template_validate`, output contract enforcement | Consistent artifact structure enforced at creation time |\n| **6 — Event bus** | Typed events (`stage.advanced`, `quality.failed`), `specorator.event_emit`, subscriptions | Event-driven multi-agent coordination without polling |\n| **7 — Remote transport** | Streamable HTTP + OAuth 2.1 | Multi-user / hosted; CI integration; webhook-triggered gate checks |\n\n---\n\n## Eight North Star Scenarios\n\nThese describe the system at full maturity, not v1 deliverables.\n\n1. **Unified agent runtime** — Claude, Codex, VSCode all share skills, memory, workflows, templates. Zero duplication.\n2. **Skill discovery** — Agent asks \"What can I do for analytics?\" — server responds from registry.\n3. **Context injection** — Agent requests full project context for a slug; server assembles state + architecture + decisions.\n4. **Workflow orchestration** — Agent triggers `start-prd-workflow`; MCP chains research → PRD → validation → backlog → commit.\n5. **Governance enforcement** — MCP validates frontmatter schemas, naming conventions, and state-transition rules consistently across all agents.\n6. **Agent specialization** — Research, PRD, Architecture, QA agents consume the same runtime with role-specific capability subsets.\n7. **Event-driven runtime** — `prd.created`, `stage.advanced`, `quality.failed` trigger subscribed workflows automatically.\n8. **Obsidian integration** — The vault becomes executable; skills in Obsidian delegate to the same MCP backend as Claude Code.\n\n---\n\n## Technical Stack\n\n| Layer | Technology | Status |\n|---|---|---|\n| **Storage** | Markdown + YAML frontmatter + JSON schemas | Existing |\n| **Runtime** | Node.js + TypeScript strict mode | Existing |\n| **Testing** | `vitest` | Already in devDependencies |\n| **Type-checking** | `typescript` | Already in devDependencies |\n| **MCP SDK** | `@modelcontextprotocol/sdk` | New dependency |\n| **Input validation** | `zod` | New dependency |\n| **Frontmatter parsing** | `gray-matter` (or existing `yaml` dep) | New dependency |\n| **File discovery** | `fast-glob` | New dependency |\n| **Script execution** | `execa` | New dependency |\n| **Markdown processing** | `unified` / `remark` | Phase 4+ |\n| **Search** | `minisearch` (v1) → `sqlite-vss` (later) | Phase 4 |\n| **Workflow state** | `eventemitter3` / `xstate` | Phase 6 |\n\n---\n\n## Reference Implementations\n\n| Project | Tools | Notable patterns |\n|---|---|---|\n| [spec-workflow-mcp (Pimzino)](https://github.com/Pimzino/spec-workflow-mcp) | Spec create/list, task execute, approve, bug report | Web dashboard, Docker, i18n, rate limiting, audit logs |\n| [specflow (lbruton)](https://github.com/lbruton/specflow) | Similar 3-stage pipeline | Real-time dashboard |\n| [mcp-server-spec-driven-development (formulahendry)](https://github.com/formulahendry/mcp-server-spec-driven-development) | `generate-requirements`, `generate-design`, `generate-code` | EARS format, published to npm |\n\nSpecorator's differentiator: all three wrap simple 3-stage pipelines. This server wraps a live 11-stage methodology with quality gates, EARS requirements, ADR traceability, and (post-v1) skill discovery, memory indexing, and event-driven orchestration. The server is the access layer; the methodology is the product.\n\n---\n\n## Open Questions\n\n1. **Frontmatter schema for skills:** Standardize `SKILL.md` frontmatter as a v1 prerequisite, or discover skills heuristically from existing structure first?\n2. **`get_next_stage` logic:** Parse `docs/specorator.md` for stage ordering, or maintain a `stages.json` manifest?\n3. **`gray-matter` vs `yaml`:** The `yaml` package is already in devDependencies — sufficient for frontmatter parsing, or is `gray-matter`'s markdown+YAML split worth the extra dependency?\n4. **`create_feature_workspace` guard:** Reject if slug already exists, or return existing state (idempotent upsert)?\n5. **Obsidian parity:** Should the MCP server also back the Specorator Obsidian plugin as a single runtime for both surfaces?\n\n---\n\n## The Convergence\n\n> You are not building \"an AI integration.\" You are building a **semantic operating system for knowledge work.**\n>\n> MCP is the protocol layer. Markdown is the persistence layer. TypeScript is the execution layer. Agents are interchangeable operators.\n\nThe MCP server is the binding layer. v1 is the foundation.\n\n---\n\n## Sources\n\n- [specorator-ecosystem#31 — Competitive research](https://github.com/Luis85/specorator-ecosystem/issues/31)\n- [Model Context Protocol — Build a server](https://modelcontextprotocol.io/docs/develop/build-server)\n- [MCP TypeScript SDK](https://github.com/modelcontextprotocol/typescript-sdk)\n- [Claude Code MCP integration docs](https://code.claude.com/docs/en/mcp)\n- [MCP Developer Guide 2026 (Lushbinary)](https://lushbinary.com/blog/mcp-model-context-protocol-developer-guide-2026/)\n- [MCP Primitives — Tools, Resources, Prompts (DEV)](https://dev.to/aws-heroes/mcp-prompts-and-resources-the-primitives-youre-not-using-3oo1)\n- [spec-workflow-mcp reference implementation](https://github.com/Pimzino/spec-workflow-mcp)\n- [mcp-server-spec-driven-development reference implementation](https://github.com/formulahendry/mcp-server-spec-driven-development)\n- [Build MCP Server with TypeScript: Complete Tutorial 2026](https://mcpize.com/blog/mcp-server-typescript)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/316/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/316/timeline",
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
      "state_reason": null,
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
    "id": 25228787416,
    "node_id": "RTE_lADOSNUxQM8AAAABBdfNEc8AAAAF38C-2A",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25228787416",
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
    "event": "renamed",
    "commit_id": null,
    "commit_url": null,
    "created_at": "2026-05-06T17:09:54Z",
    "rename": {
      "from": "feat: Specorator MCP Server — semantic runtime layer for the knowledge-work OS",
      "to": "feat: Add Specorator MCP Server v1 — capability broker for workflow discovery and safe local execution"
    },
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/316",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/316/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/316/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/316/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/issues/316",
      "id": 4392996113,
      "node_id": "I_kwDOSNUxQM8AAAABBdfNEQ",
      "number": 316,
      "title": "feat: Add Specorator MCP Server v1 — capability broker for workflow discovery and safe local execution",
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
          "id": 10796282344,
          "node_id": "LA_kwDOSNUxQM8AAAACg4Ix6A",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/enhancement",
          "name": "enhancement",
          "color": "a2eeef",
          "default": true,
          "description": "New feature or request"
        },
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
          "id": 10880931660,
          "node_id": "LA_kwDOSNUxQM8AAAACiI3XTA",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/research",
          "name": "research",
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
      "state": "open",
      "locked": false,
      "assignees": [],
      "milestone": null,
      "comments": 1,
      "created_at": "2026-05-06T16:42:28Z",
      "updated_at": "2026-05-06T17:26:45Z",
      "closed_at": null,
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
      "body": "> **Context:** Follows competitive research in [specorator-ecosystem#31](https://github.com/Luis85/specorator-ecosystem/issues/31), which identifies an MCP server as the highest-priority strategic action. Two rounds of architectural analysis have shaped this issue: a vision layer (what the server becomes) and a v1 scoping layer (what ships first and why). Both are captured here.\n\n---\n\n## North Star: The Semantic OS Vision\n\nSpecorator already contains all the ingredients of an agentic operating system:\n\n| Ingredient | Current role | Ideal role |\n|---|---|---|\n| Markdown files | Documentation | Persistent semantic state — entities, artifacts, memory |\n| YAML frontmatter | Metadata | Lightweight DB schema + dynamic tool registration |\n| TypeScript scripts | Automation | Deterministic execution layer |\n| Skills & commands | Reusable how-tos | Discoverable AI-operable capabilities |\n| Local agents (Claude, Codex, VSCode) | Separate consumers | Interchangeable operators on shared capabilities |\n| Obsidian/vault | Note surface | Executable, queryable knowledge graph |\n| Event-driven thinking | Workflow pattern | Typed event bus + orchestration runtime |\n\nRight now those pieces are loosely connected, duplicated across agents, manually discoverable, inconsistently executed, and hard to govern. An MCP server is the binding layer that makes them composable.\n\nWithout MCP:\n```\nAgent → prompt engineering → manual scripts → hardcoded paths → duplicated logic\n```\n\nWith the Specorator MCP Server:\n```\nAgent → MCP Server → skills / templates / memory / scripts / workflows / commands / execution runtime\n```\n\n---\n\n## Core Design Principle: Capability Broker First\n\n> **Do not make the MCP server the workflow brain. Make it the capability broker.**\n\nThe agents still reason. The MCP server provides trusted context, allowed actions, workflow state, templates, validation, and deterministic checks. Orchestration comes later.\n\nThis principle governs every v1 decision:\n- Read broadly, write narrowly, execute only allowlisted scripts\n- No autonomous background loops in v1\n- No remote server in v1\n- No GitHub write automation in v1\n- No full workflow engine in v1\n- No uncontrolled shell execution — ever\n\n---\n\n## v1 Scope\n\n**Location:** `mcp/` directory in the existing `@luis85/agentic-workflow` repo — no separate package, no workspace split. The MCP server ships as part of the same npm package with a new `specorator-mcp` bin entry alongside the existing `specorator` bin.\n\n**v1 Goal:** Make Specorator discoverable, queryable, and safely executable by multiple local agents — Claude Code, Codex CLI, VSCode agents, terminal runtimes — through one standardized interface.\n\n**Not in v1:** no event bus, no memory index, no workflow engine, no remote transport, no GitHub API wrapping.\n\n---\n\n## Package Integration\n\n### `package.json` additions\n\n```jsonc\n{\n  \"bin\": {\n    \"specorator\":     \"./scripts/specorator-bin.mjs\",   // existing\n    \"specorator-mcp\": \"./scripts/specorator-mcp-bin.mjs\" // new\n  },\n  \"files\": [\n    // existing entries...\n    \"mcp/\"   // new\n  ],\n  \"scripts\": {\n    // existing scripts...\n    \"mcp:server\": \"tsx mcp/src/index.ts\"   // dev convenience\n  },\n  \"dependencies\": {\n    \"tsx\": \"^4.20.6\",                          // existing\n    \"@modelcontextprotocol/sdk\": \"^1.x\",       // new\n    \"zod\": \"^3.x\",                             // new\n    \"gray-matter\": \"^4.x\",                     // new (or reuse existing yaml dep)\n    \"fast-glob\": \"^3.x\",                       // new\n    \"execa\": \"^9.x\"                            // new\n  }\n}\n```\n\n`vitest` and `typescript` are already in `devDependencies` — no additions needed for testing.\n\n### `.mcp.json` at project root (checked in, auto-loaded by Claude Code)\n\n```json\n{\n  \"mcpServers\": {\n    \"specorator\": {\n      \"type\": \"stdio\",\n      \"command\": \"specorator-mcp\",\n      \"env\": {\n        \"SPECORATOR_ROOT\": \".\"\n      }\n    }\n  }\n}\n```\n\nWhen running directly from the repo without installing globally:\n```json\n{\n  \"mcpServers\": {\n    \"specorator\": {\n      \"type\": \"stdio\",\n      \"command\": \"node\",\n      \"args\": [\"--import=tsx/esm\", \"mcp/src/index.ts\"],\n      \"env\": { \"SPECORATOR_ROOT\": \".\" }\n    }\n  }\n}\n```\n\n---\n\n## Architectural Overview\n\n### High-Level Runtime\n\n```\n┌─────────────────────────────────┐\n│ AI Clients                      │\n│ Claude Code · VSCode · Codex    │\n│ Terminal agents · Obsidian      │\n└───────────────┬─────────────────┘\n                │ MCP (stdio)\n┌───────────────▼─────────────────┐\n│   Specorator MCP Server v1      │\n│   (inside @luis85/agentic-wf)   │\n├─────────────────────────────────┤\n│ Tool Registry   Skill Registry  │\n│ Spec Registry   Template Engine │\n│ Command Registry                │\n└───────────────┬─────────────────┘\n                │\n┌───────────────▼─────────────────┐\n│ Same repo filesystem            │\n│ .claude/ · specs/ · templates/  │\n│ scripts/ · memory/ · docs/      │\n└─────────────────────────────────┘\n```\n\n### Four-Layer Clean Architecture\n\n```\nMCP Protocol Layer       exposes tools / resources / prompts\nApplication Layer        Specorator use cases: list skills, read state, run checks\nDomain Layer             Workflow, Stage, Skill, Command, Template, Spec, Gate\nInfrastructure Layer     Markdown filesystem, frontmatter parser, npm script runner\n```\n\n### Future subsystems (post-v1)\n\n| Subsystem | Phase |\n|---|---|\n| Memory Index | 4 — semantic search over `.claude/memory/` and `memory/` markdown |\n| Workflow Engine | 5 — multi-step orchestration, stage transitions |\n| Template Engine (full) | 3 — render + validate, not just list |\n| Event Bus | 6 — typed lifecycle events, workflow subscriptions |\n\n---\n\n## The Key Benefit: Structured Capability Discovery\n\nThe biggest benefit is not tool calling. It is structured capability discovery.\n\nWithout MCP, agents need to remember where files are, how scripts work, naming conventions, workflow sequences, and markdown schemas.\n\n**With MCP, agents ask dynamically:**\n\n> *What skills exist for requirements generation?*\n\nThe MCP server responds from the registry — no hardcoded paths, no manual instructions, no bespoke per-agent prompts.\n\n```json\n[\n  {\n    \"name\": \"pm\",\n    \"description\": \"Stage 3 — Produces requirements.md with EARS-formatted functional requirements\",\n    \"domain\": \"requirements\",\n    \"capabilities\": [\"ears-notation\", \"functional-requirements\", \"nfrs\"],\n    \"inputs\": [\"research.md\", \"idea.md\"]\n  }\n]\n```\n\n---\n\n## How Specorator's Primitives Map to MCP\n\n### Markdown → Persistent Semantic State\nThe MCP server indexes, validates, and exposes these as Resources:\n```\nspecs/<slug>/workflow-state.md   → Workflow state resource\nspecs/<slug>/spec.md             → Specification resource\n.claude/memory/*.md              → Memory resources\ndocs/adr/*.md                    → Decision resources\n```\n\n### Frontmatter → Dynamic Tool Registration\nStructured SKILL.md frontmatter drives **automatic skill discovery at server startup** — no hardcoded registration:\n\n```yaml\n---\ntype: Skill\ndomain: Requirements\ncapabilities:\n  - ears-notation\n  - requirements-generation\nentrypoint: scripts/generate-requirements.ts\ninputs:\n  - hypothesis: string\noutputs:\n  - requirements.md\n---\n```\n\nThe server reads this, builds the inputSchema, and registers the skill as a discoverable MCP tool.\n\n### Skills → Discoverable AI-Operable Capabilities\n`.claude/skills/*/SKILL.md` files already carry prompt strategy, execution strategy, constraints, and outputs. They need a standardized frontmatter schema and a skill-discovery endpoint to become fully MCP-operable.\n\n### Commands → Deterministic MCP Tools\nEvery `/spec:*`, `/discovery:*`, and `/quality:*` command maps to a deterministic MCP tool backed by the existing TypeScript scripts.\n\n### Templates → Output Contracts\nFiles in `templates/` exposed as discoverable and renderable contracts — not static files to locate manually.\n\n### Memory → Contextual Grounding (Phase 4)\n`.claude/memory/` and `memory/` markdown is already structured. Phase 4 makes it searchable and injectable without any file reorganisation.\n\n---\n\n## v1 MCP Surface\n\n### Tools\n\n| Tool | Description |\n|---|---|\n| `specorator.list_capabilities` | Return all registered tools, resources, and prompts with descriptions |\n| `specorator.list_commands` | List all workflow commands from `.claude/commands/` |\n| `specorator.list_skills` | List all skills from `.claude/skills/` with domain and capability tags |\n| `specorator.list_templates` | List available templates from `templates/` |\n| `specorator.list_specs` | List all feature slugs with current stage and status |\n| `specorator.read_resource` | Read any named resource by URI |\n| `specorator.get_workflow_state` | Return full workflow-state.md for a feature slug |\n| `specorator.get_next_stage` | Return the recommended next stage and its prerequisites for a feature |\n| `specorator.create_feature_workspace` | Create `specs/<slug>/` folder and `workflow-state.md` skeleton |\n| `specorator.render_template` | Render a named template with provided variables |\n| `specorator.run_check` | Run an allowlisted npm script check by name |\n| `specorator.run_verify` | Run the full `npm run verify` gate |\n\n**Security contract:** `run_check` accepts only names from the server-side allowlist. No free-form command execution.\n\n### Resources\n\n| URI | Description |\n|---|---|\n| `specorator://commands` | Index of all workflow commands |\n| `specorator://skills` | Index of all skills with metadata |\n| `specorator://templates` | Index of available templates |\n| `specorator://workflow` | 11-stage lifecycle definition with gate criteria |\n| `specorator://memory/constitution` | `memory/constitution.md` — governing principles |\n| `specorator://specs` | Index of all feature slugs with stage and status |\n| `specorator://specs/{slug}/state` | `workflow-state.md` for a feature |\n| `specorator://specs/{slug}/artifacts/{name}` | Any named artifact for a feature |\n| `specorator://quality/checks` | Available quality check scripts and their descriptions |\n\n### Prompts\n\n| Prompt | Description |\n|---|---|\n| `specorator/start-feature` | Guided prompt for starting a new feature |\n| `specorator/advance-stage` | Stage-advancement prompt with gate pre-check |\n| `specorator/gate-review` | Quality gate review for the current stage |\n| `specorator/discover-skills` | Discover available skills for a given domain |\n\n---\n\n## Folder Structure\n\n```\nmcp/\n└── src/\n    ├── index.ts               # entry: connects server to StdioServerTransport\n    ├── server.ts              # McpServer instantiation + tool/resource/prompt registration\n    ├── config.ts              # SPECORATOR_ROOT resolution, env config\n    ├── registry/\n    │   ├── command-registry.ts    # scans .claude/commands/, parses frontmatter\n    │   ├── skill-registry.ts      # scans .claude/skills/, parses frontmatter\n    │   ├── template-registry.ts   # scans templates/, parses frontmatter\n    │   └── spec-registry.ts       # scans specs/*/workflow-state.md\n    ├── resources/\n    │   └── resource-provider.ts   # resolves specorator:// URIs to markdown content\n    ├── tools/\n    │   ├── list-capabilities.ts\n    │   ├── workflow-state.ts      # get_workflow_state, get_next_stage\n    │   ├── render-template.ts\n    │   └── run-check.ts           # run_check, run_verify with allowlist\n    ├── execution/\n    │   ├── script-runner.ts       # wraps execa, captures stdout/stderr\n    │   └── allowlist.ts           # ALLOWED_SCRIPTS constant\n    └── markdown/\n        ├── frontmatter.ts         # gray-matter wrapper with Zod validation\n        └── markdown-reader.ts     # fast-glob file discovery\n\nscripts/\n└── specorator-mcp-bin.mjs     # bin wrapper (same pattern as specorator-bin.mjs)\n\ntests/\n└── mcp/                       # Vitest tests (vitest already in devDependencies)\n    ├── registry.test.ts\n    ├── workflow-state.test.ts\n    └── run-check.test.ts\n```\n\n---\n\n## Implementation Path\n\n### Step 1 — Add dependencies and wire entry point\n\n```bash\nnpm install @modelcontextprotocol/sdk zod gray-matter fast-glob execa\n```\n\nAdd `specorator-mcp` bin to `package.json`. Create `scripts/specorator-mcp-bin.mjs` following the same pattern as `scripts/specorator-bin.mjs`. Wire `mcp/src/index.ts` → `mcp/src/server.ts` → `StdioServerTransport`. Confirm the server starts and responds to `initialize`.\n\n### Step 2 — Build read-only discovery (lowest risk, highest value)\n\nImplement using the existing repo structure:\n- `specorator.list_commands` — `fast-glob(\".claude/commands/**/*.md\")` + frontmatter parse\n- `specorator.list_skills` — `fast-glob(\".claude/skills/**/*.md\")` + frontmatter parse\n- `specorator.list_templates` — `fast-glob(\"templates/*.md\")` + frontmatter parse\n- `specorator.list_specs` — `fast-glob(\"specs/*/workflow-state.md\")` + parse YAML header\n- `specorator.read_resource` — resolve `specorator://` URIs to file content\n\nZero side-effects. Gives immediate value on day one.\n\n### Step 3 — Add workflow awareness\n\nParse `specs/<slug>/workflow-state.md` (YAML frontmatter already machine-readable), `docs/specorator.md`, and `memory/constitution.md`:\n- `specorator.get_workflow_state`\n- `specorator.get_next_stage`\n- `specorator.create_feature_workspace` — writes only `workflow-state.md` skeleton\n\n### Step 4 — Add allowlisted script execution\n\n```typescript\n// mcp/src/execution/allowlist.ts\nexport const ALLOWED_SCRIPTS = [\n  \"doctor\",\n  \"verify\",\n  \"check:fast\",\n  \"check:content\",\n  \"check:workflow\",\n  \"check:frontmatter\",\n  \"check:traceability\",\n  \"quality:metrics\",\n] as const;\n```\n\n`run_check` validates the name against this list before invoking `execa(\"npm\", [\"run\", name])`. Hard rejection on any name not in the list — no fallthrough.\n\n### Step 5 — Add template rendering\n\n`specorator.render_template` reads from `templates/`, substitutes provided variables, returns rendered markdown. Agents use this to produce starter artifacts instead of improvising file structures.\n\n---\n\n## Minimal Server Stub\n\n```typescript\n// mcp/src/index.ts\nimport { McpServer } from \"@modelcontextprotocol/sdk/server/mcp.js\";\nimport { StdioServerTransport } from \"@modelcontextprotocol/sdk/server/stdio.js\";\nimport { z } from \"zod\";\nimport { execa } from \"execa\";\nimport { ALLOWED_SCRIPTS } from \"./execution/allowlist.js\";\n\nconst server = new McpServer({ name: \"specorator-mcp\", version: \"0.1.0\" });\n\nserver.registerTool(\n  \"specorator.run_verify\",\n  {\n    title: \"Run Specorator verification\",\n    description: \"Runs npm run verify in the Specorator repository.\",\n    inputSchema: z.object({}),\n  },\n  async () => {\n    const result = await execa(\"npm\", [\"run\", \"verify\"], {\n      cwd: process.env.SPECORATOR_ROOT ?? process.cwd(),\n      reject: false,\n    });\n    return {\n      content: [{ type: \"text\", text: result.stdout + \"\\n\" + result.stderr }],\n    };\n  }\n);\n\nconst transport = new StdioServerTransport();\nawait server.connect(transport);\n```\n\n> Never use `console.log` in a stdio server — it corrupts JSON-RPC. Use `console.error` for all server-side logging.\n\n---\n\n## Security Rule\n\n> Read broadly. Write narrowly. Execute only allowlisted scripts. Require human approval for destructive actions. Never expose arbitrary bash.\n\n- All tool inputs validated against Zod schemas before any filesystem touch\n- `run_check` rejects at the TypeScript level any name not in `ALLOWED_SCRIPTS`\n- Read-only tools need no confirmation gate\n- `create_feature_workspace` surfaces approval intent in its description\n- All tool invocations logged to `console.error` with timestamp, tool name, and inputs\n\n---\n\n## v1 Acceptance Criteria\n\n```\n[ ] specorator-mcp bin entry added to package.json\n[ ] mcp/ directory added to package.json files\n[ ] .mcp.json checked in at project root\n[ ] Claude/Codex/VSCode agent can list Specorator capabilities\n[ ] Agent can read workflow docs and memory via specorator:// resources\n[ ] Agent can inspect specs/<feature>/workflow-state.md\n[ ] Agent can identify the recommended next stage\n[ ] Agent can render a template into a proposed artifact\n[ ] Agent can run npm run verify through specorator.run_verify\n[ ] run_check rejects any script name not in ALLOWED_SCRIPTS\n[ ] All tools have Vitest unit tests under tests/mcp/\n[ ] No arbitrary filesystem writes outside specs/<slug>/\n[ ] No arbitrary shell execution\n[ ] Server starts cleanly via npx @luis85/agentic-workflow (specorator-mcp bin)\n```\n\n---\n\n## Future Phases (Post-v1)\n\n| Phase | Scope | Value |\n|---|---|---|\n| **2 — Skill registry** | Standardize SKILL.md frontmatter schema + `specorator.skill_describe`, `specorator.skill_execute` | Dynamic skill invocation; agents stop needing bespoke instructions |\n| **3 — Mutation tools** | `specorator.workflow_advance`, `specorator.artifact_validate`, gate criteria in JSON | Full lifecycle progression via MCP |\n| **4 — Memory Index** | `specorator.memory_load`, `specorator.memory_search`, `specorator.context_load` + minisearch | Persistent contextual grounding across sessions and agents |\n| **5 — Template engine (full)** | `specorator.template_validate`, output contract enforcement | Consistent artifact structure enforced at creation time |\n| **6 — Event bus** | Typed events (`stage.advanced`, `quality.failed`), `specorator.event_emit`, subscriptions | Event-driven multi-agent coordination without polling |\n| **7 — Remote transport** | Streamable HTTP + OAuth 2.1 | Multi-user / hosted; CI integration; webhook-triggered gate checks |\n\n---\n\n## Eight North Star Scenarios\n\nThese describe the system at full maturity, not v1 deliverables.\n\n1. **Unified agent runtime** — Claude, Codex, VSCode all share skills, memory, workflows, templates. Zero duplication.\n2. **Skill discovery** — Agent asks \"What can I do for analytics?\" — server responds from registry.\n3. **Context injection** — Agent requests full project context for a slug; server assembles state + architecture + decisions.\n4. **Workflow orchestration** — Agent triggers `start-prd-workflow`; MCP chains research → PRD → validation → backlog → commit.\n5. **Governance enforcement** — MCP validates frontmatter schemas, naming conventions, and state-transition rules consistently across all agents.\n6. **Agent specialization** — Research, PRD, Architecture, QA agents consume the same runtime with role-specific capability subsets.\n7. **Event-driven runtime** — `prd.created`, `stage.advanced`, `quality.failed` trigger subscribed workflows automatically.\n8. **Obsidian integration** — The vault becomes executable; skills in Obsidian delegate to the same MCP backend as Claude Code.\n\n---\n\n## Technical Stack\n\n| Layer | Technology | Status |\n|---|---|---|\n| **Storage** | Markdown + YAML frontmatter + JSON schemas | Existing |\n| **Runtime** | Node.js + TypeScript strict mode | Existing |\n| **Testing** | `vitest` | Already in devDependencies |\n| **Type-checking** | `typescript` | Already in devDependencies |\n| **MCP SDK** | `@modelcontextprotocol/sdk` | New dependency |\n| **Input validation** | `zod` | New dependency |\n| **Frontmatter parsing** | `gray-matter` (or existing `yaml` dep) | New dependency |\n| **File discovery** | `fast-glob` | New dependency |\n| **Script execution** | `execa` | New dependency |\n| **Markdown processing** | `unified` / `remark` | Phase 4+ |\n| **Search** | `minisearch` (v1) → `sqlite-vss` (later) | Phase 4 |\n| **Workflow state** | `eventemitter3` / `xstate` | Phase 6 |\n\n---\n\n## Reference Implementations\n\n| Project | Tools | Notable patterns |\n|---|---|---|\n| [spec-workflow-mcp (Pimzino)](https://github.com/Pimzino/spec-workflow-mcp) | Spec create/list, task execute, approve, bug report | Web dashboard, Docker, i18n, rate limiting, audit logs |\n| [specflow (lbruton)](https://github.com/lbruton/specflow) | Similar 3-stage pipeline | Real-time dashboard |\n| [mcp-server-spec-driven-development (formulahendry)](https://github.com/formulahendry/mcp-server-spec-driven-development) | `generate-requirements`, `generate-design`, `generate-code` | EARS format, published to npm |\n\nSpecorator's differentiator: all three wrap simple 3-stage pipelines. This server wraps a live 11-stage methodology with quality gates, EARS requirements, ADR traceability, and (post-v1) skill discovery, memory indexing, and event-driven orchestration. The server is the access layer; the methodology is the product.\n\n---\n\n## Open Questions\n\n1. **Frontmatter schema for skills:** Standardize `SKILL.md` frontmatter as a v1 prerequisite, or discover skills heuristically from existing structure first?\n2. **`get_next_stage` logic:** Parse `docs/specorator.md` for stage ordering, or maintain a `stages.json` manifest?\n3. **`gray-matter` vs `yaml`:** The `yaml` package is already in devDependencies — sufficient for frontmatter parsing, or is `gray-matter`'s markdown+YAML split worth the extra dependency?\n4. **`create_feature_workspace` guard:** Reject if slug already exists, or return existing state (idempotent upsert)?\n5. **Obsidian parity:** Should the MCP server also back the Specorator Obsidian plugin as a single runtime for both surfaces?\n\n---\n\n## The Convergence\n\n> You are not building \"an AI integration.\" You are building a **semantic operating system for knowledge work.**\n>\n> MCP is the protocol layer. Markdown is the persistence layer. TypeScript is the execution layer. Agents are interchangeable operators.\n\nThe MCP server is the binding layer. v1 is the foundation.\n\n---\n\n## Sources\n\n- [specorator-ecosystem#31 — Competitive research](https://github.com/Luis85/specorator-ecosystem/issues/31)\n- [Model Context Protocol — Build a server](https://modelcontextprotocol.io/docs/develop/build-server)\n- [MCP TypeScript SDK](https://github.com/modelcontextprotocol/typescript-sdk)\n- [Claude Code MCP integration docs](https://code.claude.com/docs/en/mcp)\n- [MCP Developer Guide 2026 (Lushbinary)](https://lushbinary.com/blog/mcp-model-context-protocol-developer-guide-2026/)\n- [MCP Primitives — Tools, Resources, Prompts (DEV)](https://dev.to/aws-heroes/mcp-prompts-and-resources-the-primitives-youre-not-using-3oo1)\n- [spec-workflow-mcp reference implementation](https://github.com/Pimzino/spec-workflow-mcp)\n- [mcp-server-spec-driven-development reference implementation](https://github.com/formulahendry/mcp-server-spec-driven-development)\n- [Build MCP Server with TypeScript: Complete Tutorial 2026](https://mcpize.com/blog/mcp-server-typescript)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/316/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/316/timeline",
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
      "state_reason": null,
      "pinned_comment": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25228365686,
    "node_id": "RTE_lADOSNUxQM8AAAABBdfNEc8AAAAF37pPdg",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25228365686",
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
    "event": "renamed",
    "commit_id": null,
    "commit_url": null,
    "created_at": "2026-05-06T16:56:50Z",
    "rename": {
      "from": "feat: add Specorator MCP server — workflow tools, resources, and prompts for Claude Code integration",
      "to": "feat: Specorator MCP Server — semantic runtime layer for the knowledge-work OS"
    },
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/316",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/316/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/316/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/316/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/issues/316",
      "id": 4392996113,
      "node_id": "I_kwDOSNUxQM8AAAABBdfNEQ",
      "number": 316,
      "title": "feat: Add Specorator MCP Server v1 — capability broker for workflow discovery and safe local execution",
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
          "id": 10796282344,
          "node_id": "LA_kwDOSNUxQM8AAAACg4Ix6A",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/enhancement",
          "name": "enhancement",
          "color": "a2eeef",
          "default": true,
          "description": "New feature or request"
        },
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
          "id": 10880931660,
          "node_id": "LA_kwDOSNUxQM8AAAACiI3XTA",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/research",
          "name": "research",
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
      "state": "open",
      "locked": false,
      "assignees": [],
      "milestone": null,
      "comments": 1,
      "created_at": "2026-05-06T16:42:28Z",
      "updated_at": "2026-05-06T17:26:45Z",
      "closed_at": null,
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
      "body": "> **Context:** Follows competitive research in [specorator-ecosystem#31](https://github.com/Luis85/specorator-ecosystem/issues/31), which identifies an MCP server as the highest-priority strategic action. Two rounds of architectural analysis have shaped this issue: a vision layer (what the server becomes) and a v1 scoping layer (what ships first and why). Both are captured here.\n\n---\n\n## North Star: The Semantic OS Vision\n\nSpecorator already contains all the ingredients of an agentic operating system:\n\n| Ingredient | Current role | Ideal role |\n|---|---|---|\n| Markdown files | Documentation | Persistent semantic state — entities, artifacts, memory |\n| YAML frontmatter | Metadata | Lightweight DB schema + dynamic tool registration |\n| TypeScript scripts | Automation | Deterministic execution layer |\n| Skills & commands | Reusable how-tos | Discoverable AI-operable capabilities |\n| Local agents (Claude, Codex, VSCode) | Separate consumers | Interchangeable operators on shared capabilities |\n| Obsidian/vault | Note surface | Executable, queryable knowledge graph |\n| Event-driven thinking | Workflow pattern | Typed event bus + orchestration runtime |\n\nRight now those pieces are loosely connected, duplicated across agents, manually discoverable, inconsistently executed, and hard to govern. An MCP server is the binding layer that makes them composable.\n\nWithout MCP:\n```\nAgent → prompt engineering → manual scripts → hardcoded paths → duplicated logic\n```\n\nWith the Specorator MCP Server:\n```\nAgent → MCP Server → skills / templates / memory / scripts / workflows / commands / execution runtime\n```\n\n---\n\n## Core Design Principle: Capability Broker First\n\n> **Do not make the MCP server the workflow brain. Make it the capability broker.**\n\nThe agents still reason. The MCP server provides trusted context, allowed actions, workflow state, templates, validation, and deterministic checks. Orchestration comes later.\n\nThis principle governs every v1 decision:\n- Read broadly, write narrowly, execute only allowlisted scripts\n- No autonomous background loops in v1\n- No remote server in v1\n- No GitHub write automation in v1\n- No full workflow engine in v1\n- No uncontrolled shell execution — ever\n\n---\n\n## v1 Scope\n\n**Location:** `mcp/` directory in the existing `@luis85/agentic-workflow` repo — no separate package, no workspace split. The MCP server ships as part of the same npm package with a new `specorator-mcp` bin entry alongside the existing `specorator` bin.\n\n**v1 Goal:** Make Specorator discoverable, queryable, and safely executable by multiple local agents — Claude Code, Codex CLI, VSCode agents, terminal runtimes — through one standardized interface.\n\n**Not in v1:** no event bus, no memory index, no workflow engine, no remote transport, no GitHub API wrapping.\n\n---\n\n## Package Integration\n\n### `package.json` additions\n\n```jsonc\n{\n  \"bin\": {\n    \"specorator\":     \"./scripts/specorator-bin.mjs\",   // existing\n    \"specorator-mcp\": \"./scripts/specorator-mcp-bin.mjs\" // new\n  },\n  \"files\": [\n    // existing entries...\n    \"mcp/\"   // new\n  ],\n  \"scripts\": {\n    // existing scripts...\n    \"mcp:server\": \"tsx mcp/src/index.ts\"   // dev convenience\n  },\n  \"dependencies\": {\n    \"tsx\": \"^4.20.6\",                          // existing\n    \"@modelcontextprotocol/sdk\": \"^1.x\",       // new\n    \"zod\": \"^3.x\",                             // new\n    \"gray-matter\": \"^4.x\",                     // new (or reuse existing yaml dep)\n    \"fast-glob\": \"^3.x\",                       // new\n    \"execa\": \"^9.x\"                            // new\n  }\n}\n```\n\n`vitest` and `typescript` are already in `devDependencies` — no additions needed for testing.\n\n### `.mcp.json` at project root (checked in, auto-loaded by Claude Code)\n\n```json\n{\n  \"mcpServers\": {\n    \"specorator\": {\n      \"type\": \"stdio\",\n      \"command\": \"specorator-mcp\",\n      \"env\": {\n        \"SPECORATOR_ROOT\": \".\"\n      }\n    }\n  }\n}\n```\n\nWhen running directly from the repo without installing globally:\n```json\n{\n  \"mcpServers\": {\n    \"specorator\": {\n      \"type\": \"stdio\",\n      \"command\": \"node\",\n      \"args\": [\"--import=tsx/esm\", \"mcp/src/index.ts\"],\n      \"env\": { \"SPECORATOR_ROOT\": \".\" }\n    }\n  }\n}\n```\n\n---\n\n## Architectural Overview\n\n### High-Level Runtime\n\n```\n┌─────────────────────────────────┐\n│ AI Clients                      │\n│ Claude Code · VSCode · Codex    │\n│ Terminal agents · Obsidian      │\n└───────────────┬─────────────────┘\n                │ MCP (stdio)\n┌───────────────▼─────────────────┐\n│   Specorator MCP Server v1      │\n│   (inside @luis85/agentic-wf)   │\n├─────────────────────────────────┤\n│ Tool Registry   Skill Registry  │\n│ Spec Registry   Template Engine │\n│ Command Registry                │\n└───────────────┬─────────────────┘\n                │\n┌───────────────▼─────────────────┐\n│ Same repo filesystem            │\n│ .claude/ · specs/ · templates/  │\n│ scripts/ · memory/ · docs/      │\n└─────────────────────────────────┘\n```\n\n### Four-Layer Clean Architecture\n\n```\nMCP Protocol Layer       exposes tools / resources / prompts\nApplication Layer        Specorator use cases: list skills, read state, run checks\nDomain Layer             Workflow, Stage, Skill, Command, Template, Spec, Gate\nInfrastructure Layer     Markdown filesystem, frontmatter parser, npm script runner\n```\n\n### Future subsystems (post-v1)\n\n| Subsystem | Phase |\n|---|---|\n| Memory Index | 4 — semantic search over `.claude/memory/` and `memory/` markdown |\n| Workflow Engine | 5 — multi-step orchestration, stage transitions |\n| Template Engine (full) | 3 — render + validate, not just list |\n| Event Bus | 6 — typed lifecycle events, workflow subscriptions |\n\n---\n\n## The Key Benefit: Structured Capability Discovery\n\nThe biggest benefit is not tool calling. It is structured capability discovery.\n\nWithout MCP, agents need to remember where files are, how scripts work, naming conventions, workflow sequences, and markdown schemas.\n\n**With MCP, agents ask dynamically:**\n\n> *What skills exist for requirements generation?*\n\nThe MCP server responds from the registry — no hardcoded paths, no manual instructions, no bespoke per-agent prompts.\n\n```json\n[\n  {\n    \"name\": \"pm\",\n    \"description\": \"Stage 3 — Produces requirements.md with EARS-formatted functional requirements\",\n    \"domain\": \"requirements\",\n    \"capabilities\": [\"ears-notation\", \"functional-requirements\", \"nfrs\"],\n    \"inputs\": [\"research.md\", \"idea.md\"]\n  }\n]\n```\n\n---\n\n## How Specorator's Primitives Map to MCP\n\n### Markdown → Persistent Semantic State\nThe MCP server indexes, validates, and exposes these as Resources:\n```\nspecs/<slug>/workflow-state.md   → Workflow state resource\nspecs/<slug>/spec.md             → Specification resource\n.claude/memory/*.md              → Memory resources\ndocs/adr/*.md                    → Decision resources\n```\n\n### Frontmatter → Dynamic Tool Registration\nStructured SKILL.md frontmatter drives **automatic skill discovery at server startup** — no hardcoded registration:\n\n```yaml\n---\ntype: Skill\ndomain: Requirements\ncapabilities:\n  - ears-notation\n  - requirements-generation\nentrypoint: scripts/generate-requirements.ts\ninputs:\n  - hypothesis: string\noutputs:\n  - requirements.md\n---\n```\n\nThe server reads this, builds the inputSchema, and registers the skill as a discoverable MCP tool.\n\n### Skills → Discoverable AI-Operable Capabilities\n`.claude/skills/*/SKILL.md` files already carry prompt strategy, execution strategy, constraints, and outputs. They need a standardized frontmatter schema and a skill-discovery endpoint to become fully MCP-operable.\n\n### Commands → Deterministic MCP Tools\nEvery `/spec:*`, `/discovery:*`, and `/quality:*` command maps to a deterministic MCP tool backed by the existing TypeScript scripts.\n\n### Templates → Output Contracts\nFiles in `templates/` exposed as discoverable and renderable contracts — not static files to locate manually.\n\n### Memory → Contextual Grounding (Phase 4)\n`.claude/memory/` and `memory/` markdown is already structured. Phase 4 makes it searchable and injectable without any file reorganisation.\n\n---\n\n## v1 MCP Surface\n\n### Tools\n\n| Tool | Description |\n|---|---|\n| `specorator.list_capabilities` | Return all registered tools, resources, and prompts with descriptions |\n| `specorator.list_commands` | List all workflow commands from `.claude/commands/` |\n| `specorator.list_skills` | List all skills from `.claude/skills/` with domain and capability tags |\n| `specorator.list_templates` | List available templates from `templates/` |\n| `specorator.list_specs` | List all feature slugs with current stage and status |\n| `specorator.read_resource` | Read any named resource by URI |\n| `specorator.get_workflow_state` | Return full workflow-state.md for a feature slug |\n| `specorator.get_next_stage` | Return the recommended next stage and its prerequisites for a feature |\n| `specorator.create_feature_workspace` | Create `specs/<slug>/` folder and `workflow-state.md` skeleton |\n| `specorator.render_template` | Render a named template with provided variables |\n| `specorator.run_check` | Run an allowlisted npm script check by name |\n| `specorator.run_verify` | Run the full `npm run verify` gate |\n\n**Security contract:** `run_check` accepts only names from the server-side allowlist. No free-form command execution.\n\n### Resources\n\n| URI | Description |\n|---|---|\n| `specorator://commands` | Index of all workflow commands |\n| `specorator://skills` | Index of all skills with metadata |\n| `specorator://templates` | Index of available templates |\n| `specorator://workflow` | 11-stage lifecycle definition with gate criteria |\n| `specorator://memory/constitution` | `memory/constitution.md` — governing principles |\n| `specorator://specs` | Index of all feature slugs with stage and status |\n| `specorator://specs/{slug}/state` | `workflow-state.md` for a feature |\n| `specorator://specs/{slug}/artifacts/{name}` | Any named artifact for a feature |\n| `specorator://quality/checks` | Available quality check scripts and their descriptions |\n\n### Prompts\n\n| Prompt | Description |\n|---|---|\n| `specorator/start-feature` | Guided prompt for starting a new feature |\n| `specorator/advance-stage` | Stage-advancement prompt with gate pre-check |\n| `specorator/gate-review` | Quality gate review for the current stage |\n| `specorator/discover-skills` | Discover available skills for a given domain |\n\n---\n\n## Folder Structure\n\n```\nmcp/\n└── src/\n    ├── index.ts               # entry: connects server to StdioServerTransport\n    ├── server.ts              # McpServer instantiation + tool/resource/prompt registration\n    ├── config.ts              # SPECORATOR_ROOT resolution, env config\n    ├── registry/\n    │   ├── command-registry.ts    # scans .claude/commands/, parses frontmatter\n    │   ├── skill-registry.ts      # scans .claude/skills/, parses frontmatter\n    │   ├── template-registry.ts   # scans templates/, parses frontmatter\n    │   └── spec-registry.ts       # scans specs/*/workflow-state.md\n    ├── resources/\n    │   └── resource-provider.ts   # resolves specorator:// URIs to markdown content\n    ├── tools/\n    │   ├── list-capabilities.ts\n    │   ├── workflow-state.ts      # get_workflow_state, get_next_stage\n    │   ├── render-template.ts\n    │   └── run-check.ts           # run_check, run_verify with allowlist\n    ├── execution/\n    │   ├── script-runner.ts       # wraps execa, captures stdout/stderr\n    │   └── allowlist.ts           # ALLOWED_SCRIPTS constant\n    └── markdown/\n        ├── frontmatter.ts         # gray-matter wrapper with Zod validation\n        └── markdown-reader.ts     # fast-glob file discovery\n\nscripts/\n└── specorator-mcp-bin.mjs     # bin wrapper (same pattern as specorator-bin.mjs)\n\ntests/\n└── mcp/                       # Vitest tests (vitest already in devDependencies)\n    ├── registry.test.ts\n    ├── workflow-state.test.ts\n    └── run-check.test.ts\n```\n\n---\n\n## Implementation Path\n\n### Step 1 — Add dependencies and wire entry point\n\n```bash\nnpm install @modelcontextprotocol/sdk zod gray-matter fast-glob execa\n```\n\nAdd `specorator-mcp` bin to `package.json`. Create `scripts/specorator-mcp-bin.mjs` following the same pattern as `scripts/specorator-bin.mjs`. Wire `mcp/src/index.ts` → `mcp/src/server.ts` → `StdioServerTransport`. Confirm the server starts and responds to `initialize`.\n\n### Step 2 — Build read-only discovery (lowest risk, highest value)\n\nImplement using the existing repo structure:\n- `specorator.list_commands` — `fast-glob(\".claude/commands/**/*.md\")` + frontmatter parse\n- `specorator.list_skills` — `fast-glob(\".claude/skills/**/*.md\")` + frontmatter parse\n- `specorator.list_templates` — `fast-glob(\"templates/*.md\")` + frontmatter parse\n- `specorator.list_specs` — `fast-glob(\"specs/*/workflow-state.md\")` + parse YAML header\n- `specorator.read_resource` — resolve `specorator://` URIs to file content\n\nZero side-effects. Gives immediate value on day one.\n\n### Step 3 — Add workflow awareness\n\nParse `specs/<slug>/workflow-state.md` (YAML frontmatter already machine-readable), `docs/specorator.md`, and `memory/constitution.md`:\n- `specorator.get_workflow_state`\n- `specorator.get_next_stage`\n- `specorator.create_feature_workspace` — writes only `workflow-state.md` skeleton\n\n### Step 4 — Add allowlisted script execution\n\n```typescript\n// mcp/src/execution/allowlist.ts\nexport const ALLOWED_SCRIPTS = [\n  \"doctor\",\n  \"verify\",\n  \"check:fast\",\n  \"check:content\",\n  \"check:workflow\",\n  \"check:frontmatter\",\n  \"check:traceability\",\n  \"quality:metrics\",\n] as const;\n```\n\n`run_check` validates the name against this list before invoking `execa(\"npm\", [\"run\", name])`. Hard rejection on any name not in the list — no fallthrough.\n\n### Step 5 — Add template rendering\n\n`specorator.render_template` reads from `templates/`, substitutes provided variables, returns rendered markdown. Agents use this to produce starter artifacts instead of improvising file structures.\n\n---\n\n## Minimal Server Stub\n\n```typescript\n// mcp/src/index.ts\nimport { McpServer } from \"@modelcontextprotocol/sdk/server/mcp.js\";\nimport { StdioServerTransport } from \"@modelcontextprotocol/sdk/server/stdio.js\";\nimport { z } from \"zod\";\nimport { execa } from \"execa\";\nimport { ALLOWED_SCRIPTS } from \"./execution/allowlist.js\";\n\nconst server = new McpServer({ name: \"specorator-mcp\", version: \"0.1.0\" });\n\nserver.registerTool(\n  \"specorator.run_verify\",\n  {\n    title: \"Run Specorator verification\",\n    description: \"Runs npm run verify in the Specorator repository.\",\n    inputSchema: z.object({}),\n  },\n  async () => {\n    const result = await execa(\"npm\", [\"run\", \"verify\"], {\n      cwd: process.env.SPECORATOR_ROOT ?? process.cwd(),\n      reject: false,\n    });\n    return {\n      content: [{ type: \"text\", text: result.stdout + \"\\n\" + result.stderr }],\n    };\n  }\n);\n\nconst transport = new StdioServerTransport();\nawait server.connect(transport);\n```\n\n> Never use `console.log` in a stdio server — it corrupts JSON-RPC. Use `console.error` for all server-side logging.\n\n---\n\n## Security Rule\n\n> Read broadly. Write narrowly. Execute only allowlisted scripts. Require human approval for destructive actions. Never expose arbitrary bash.\n\n- All tool inputs validated against Zod schemas before any filesystem touch\n- `run_check` rejects at the TypeScript level any name not in `ALLOWED_SCRIPTS`\n- Read-only tools need no confirmation gate\n- `create_feature_workspace` surfaces approval intent in its description\n- All tool invocations logged to `console.error` with timestamp, tool name, and inputs\n\n---\n\n## v1 Acceptance Criteria\n\n```\n[ ] specorator-mcp bin entry added to package.json\n[ ] mcp/ directory added to package.json files\n[ ] .mcp.json checked in at project root\n[ ] Claude/Codex/VSCode agent can list Specorator capabilities\n[ ] Agent can read workflow docs and memory via specorator:// resources\n[ ] Agent can inspect specs/<feature>/workflow-state.md\n[ ] Agent can identify the recommended next stage\n[ ] Agent can render a template into a proposed artifact\n[ ] Agent can run npm run verify through specorator.run_verify\n[ ] run_check rejects any script name not in ALLOWED_SCRIPTS\n[ ] All tools have Vitest unit tests under tests/mcp/\n[ ] No arbitrary filesystem writes outside specs/<slug>/\n[ ] No arbitrary shell execution\n[ ] Server starts cleanly via npx @luis85/agentic-workflow (specorator-mcp bin)\n```\n\n---\n\n## Future Phases (Post-v1)\n\n| Phase | Scope | Value |\n|---|---|---|\n| **2 — Skill registry** | Standardize SKILL.md frontmatter schema + `specorator.skill_describe`, `specorator.skill_execute` | Dynamic skill invocation; agents stop needing bespoke instructions |\n| **3 — Mutation tools** | `specorator.workflow_advance`, `specorator.artifact_validate`, gate criteria in JSON | Full lifecycle progression via MCP |\n| **4 — Memory Index** | `specorator.memory_load`, `specorator.memory_search`, `specorator.context_load` + minisearch | Persistent contextual grounding across sessions and agents |\n| **5 — Template engine (full)** | `specorator.template_validate`, output contract enforcement | Consistent artifact structure enforced at creation time |\n| **6 — Event bus** | Typed events (`stage.advanced`, `quality.failed`), `specorator.event_emit`, subscriptions | Event-driven multi-agent coordination without polling |\n| **7 — Remote transport** | Streamable HTTP + OAuth 2.1 | Multi-user / hosted; CI integration; webhook-triggered gate checks |\n\n---\n\n## Eight North Star Scenarios\n\nThese describe the system at full maturity, not v1 deliverables.\n\n1. **Unified agent runtime** — Claude, Codex, VSCode all share skills, memory, workflows, templates. Zero duplication.\n2. **Skill discovery** — Agent asks \"What can I do for analytics?\" — server responds from registry.\n3. **Context injection** — Agent requests full project context for a slug; server assembles state + architecture + decisions.\n4. **Workflow orchestration** — Agent triggers `start-prd-workflow`; MCP chains research → PRD → validation → backlog → commit.\n5. **Governance enforcement** — MCP validates frontmatter schemas, naming conventions, and state-transition rules consistently across all agents.\n6. **Agent specialization** — Research, PRD, Architecture, QA agents consume the same runtime with role-specific capability subsets.\n7. **Event-driven runtime** — `prd.created`, `stage.advanced`, `quality.failed` trigger subscribed workflows automatically.\n8. **Obsidian integration** — The vault becomes executable; skills in Obsidian delegate to the same MCP backend as Claude Code.\n\n---\n\n## Technical Stack\n\n| Layer | Technology | Status |\n|---|---|---|\n| **Storage** | Markdown + YAML frontmatter + JSON schemas | Existing |\n| **Runtime** | Node.js + TypeScript strict mode | Existing |\n| **Testing** | `vitest` | Already in devDependencies |\n| **Type-checking** | `typescript` | Already in devDependencies |\n| **MCP SDK** | `@modelcontextprotocol/sdk` | New dependency |\n| **Input validation** | `zod` | New dependency |\n| **Frontmatter parsing** | `gray-matter` (or existing `yaml` dep) | New dependency |\n| **File discovery** | `fast-glob` | New dependency |\n| **Script execution** | `execa` | New dependency |\n| **Markdown processing** | `unified` / `remark` | Phase 4+ |\n| **Search** | `minisearch` (v1) → `sqlite-vss` (later) | Phase 4 |\n| **Workflow state** | `eventemitter3` / `xstate` | Phase 6 |\n\n---\n\n## Reference Implementations\n\n| Project | Tools | Notable patterns |\n|---|---|---|\n| [spec-workflow-mcp (Pimzino)](https://github.com/Pimzino/spec-workflow-mcp) | Spec create/list, task execute, approve, bug report | Web dashboard, Docker, i18n, rate limiting, audit logs |\n| [specflow (lbruton)](https://github.com/lbruton/specflow) | Similar 3-stage pipeline | Real-time dashboard |\n| [mcp-server-spec-driven-development (formulahendry)](https://github.com/formulahendry/mcp-server-spec-driven-development) | `generate-requirements`, `generate-design`, `generate-code` | EARS format, published to npm |\n\nSpecorator's differentiator: all three wrap simple 3-stage pipelines. This server wraps a live 11-stage methodology with quality gates, EARS requirements, ADR traceability, and (post-v1) skill discovery, memory indexing, and event-driven orchestration. The server is the access layer; the methodology is the product.\n\n---\n\n## Open Questions\n\n1. **Frontmatter schema for skills:** Standardize `SKILL.md` frontmatter as a v1 prerequisite, or discover skills heuristically from existing structure first?\n2. **`get_next_stage` logic:** Parse `docs/specorator.md` for stage ordering, or maintain a `stages.json` manifest?\n3. **`gray-matter` vs `yaml`:** The `yaml` package is already in devDependencies — sufficient for frontmatter parsing, or is `gray-matter`'s markdown+YAML split worth the extra dependency?\n4. **`create_feature_workspace` guard:** Reject if slug already exists, or return existing state (idempotent upsert)?\n5. **Obsidian parity:** Should the MCP server also back the Specorator Obsidian plugin as a single runtime for both surfaces?\n\n---\n\n## The Convergence\n\n> You are not building \"an AI integration.\" You are building a **semantic operating system for knowledge work.**\n>\n> MCP is the protocol layer. Markdown is the persistence layer. TypeScript is the execution layer. Agents are interchangeable operators.\n\nThe MCP server is the binding layer. v1 is the foundation.\n\n---\n\n## Sources\n\n- [specorator-ecosystem#31 — Competitive research](https://github.com/Luis85/specorator-ecosystem/issues/31)\n- [Model Context Protocol — Build a server](https://modelcontextprotocol.io/docs/develop/build-server)\n- [MCP TypeScript SDK](https://github.com/modelcontextprotocol/typescript-sdk)\n- [Claude Code MCP integration docs](https://code.claude.com/docs/en/mcp)\n- [MCP Developer Guide 2026 (Lushbinary)](https://lushbinary.com/blog/mcp-model-context-protocol-developer-guide-2026/)\n- [MCP Primitives — Tools, Resources, Prompts (DEV)](https://dev.to/aws-heroes/mcp-prompts-and-resources-the-primitives-youre-not-using-3oo1)\n- [spec-workflow-mcp reference implementation](https://github.com/Pimzino/spec-workflow-mcp)\n- [mcp-server-spec-driven-development reference implementation](https://github.com/formulahendry/mcp-server-spec-driven-development)\n- [Build MCP Server with TypeScript: Complete Tutorial 2026](https://mcpize.com/blog/mcp-server-typescript)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/316/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/316/timeline",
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
      "state_reason": null,
      "pinned_comment": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25227912567,
    "node_id": "LE_lADOSNUxQM8AAAABBdfNEc8AAAAF37Nldw",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25227912567",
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
    "created_at": "2026-05-06T16:42:30Z",
    "label": {
      "name": "research",
      "color": "ededed"
    },
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/316",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/316/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/316/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/316/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/issues/316",
      "id": 4392996113,
      "node_id": "I_kwDOSNUxQM8AAAABBdfNEQ",
      "number": 316,
      "title": "feat: Add Specorator MCP Server v1 — capability broker for workflow discovery and safe local execution",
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
          "id": 10796282344,
          "node_id": "LA_kwDOSNUxQM8AAAACg4Ix6A",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/enhancement",
          "name": "enhancement",
          "color": "a2eeef",
          "default": true,
          "description": "New feature or request"
        },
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
          "id": 10880931660,
          "node_id": "LA_kwDOSNUxQM8AAAACiI3XTA",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/research",
          "name": "research",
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
      "state": "open",
      "locked": false,
      "assignees": [],
      "milestone": null,
      "comments": 1,
      "created_at": "2026-05-06T16:42:28Z",
      "updated_at": "2026-05-06T17:26:45Z",
      "closed_at": null,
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
      "body": "> **Context:** Follows competitive research in [specorator-ecosystem#31](https://github.com/Luis85/specorator-ecosystem/issues/31), which identifies an MCP server as the highest-priority strategic action. Two rounds of architectural analysis have shaped this issue: a vision layer (what the server becomes) and a v1 scoping layer (what ships first and why). Both are captured here.\n\n---\n\n## North Star: The Semantic OS Vision\n\nSpecorator already contains all the ingredients of an agentic operating system:\n\n| Ingredient | Current role | Ideal role |\n|---|---|---|\n| Markdown files | Documentation | Persistent semantic state — entities, artifacts, memory |\n| YAML frontmatter | Metadata | Lightweight DB schema + dynamic tool registration |\n| TypeScript scripts | Automation | Deterministic execution layer |\n| Skills & commands | Reusable how-tos | Discoverable AI-operable capabilities |\n| Local agents (Claude, Codex, VSCode) | Separate consumers | Interchangeable operators on shared capabilities |\n| Obsidian/vault | Note surface | Executable, queryable knowledge graph |\n| Event-driven thinking | Workflow pattern | Typed event bus + orchestration runtime |\n\nRight now those pieces are loosely connected, duplicated across agents, manually discoverable, inconsistently executed, and hard to govern. An MCP server is the binding layer that makes them composable.\n\nWithout MCP:\n```\nAgent → prompt engineering → manual scripts → hardcoded paths → duplicated logic\n```\n\nWith the Specorator MCP Server:\n```\nAgent → MCP Server → skills / templates / memory / scripts / workflows / commands / execution runtime\n```\n\n---\n\n## Core Design Principle: Capability Broker First\n\n> **Do not make the MCP server the workflow brain. Make it the capability broker.**\n\nThe agents still reason. The MCP server provides trusted context, allowed actions, workflow state, templates, validation, and deterministic checks. Orchestration comes later.\n\nThis principle governs every v1 decision:\n- Read broadly, write narrowly, execute only allowlisted scripts\n- No autonomous background loops in v1\n- No remote server in v1\n- No GitHub write automation in v1\n- No full workflow engine in v1\n- No uncontrolled shell execution — ever\n\n---\n\n## v1 Scope\n\n**Location:** `mcp/` directory in the existing `@luis85/agentic-workflow` repo — no separate package, no workspace split. The MCP server ships as part of the same npm package with a new `specorator-mcp` bin entry alongside the existing `specorator` bin.\n\n**v1 Goal:** Make Specorator discoverable, queryable, and safely executable by multiple local agents — Claude Code, Codex CLI, VSCode agents, terminal runtimes — through one standardized interface.\n\n**Not in v1:** no event bus, no memory index, no workflow engine, no remote transport, no GitHub API wrapping.\n\n---\n\n## Package Integration\n\n### `package.json` additions\n\n```jsonc\n{\n  \"bin\": {\n    \"specorator\":     \"./scripts/specorator-bin.mjs\",   // existing\n    \"specorator-mcp\": \"./scripts/specorator-mcp-bin.mjs\" // new\n  },\n  \"files\": [\n    // existing entries...\n    \"mcp/\"   // new\n  ],\n  \"scripts\": {\n    // existing scripts...\n    \"mcp:server\": \"tsx mcp/src/index.ts\"   // dev convenience\n  },\n  \"dependencies\": {\n    \"tsx\": \"^4.20.6\",                          // existing\n    \"@modelcontextprotocol/sdk\": \"^1.x\",       // new\n    \"zod\": \"^3.x\",                             // new\n    \"gray-matter\": \"^4.x\",                     // new (or reuse existing yaml dep)\n    \"fast-glob\": \"^3.x\",                       // new\n    \"execa\": \"^9.x\"                            // new\n  }\n}\n```\n\n`vitest` and `typescript` are already in `devDependencies` — no additions needed for testing.\n\n### `.mcp.json` at project root (checked in, auto-loaded by Claude Code)\n\n```json\n{\n  \"mcpServers\": {\n    \"specorator\": {\n      \"type\": \"stdio\",\n      \"command\": \"specorator-mcp\",\n      \"env\": {\n        \"SPECORATOR_ROOT\": \".\"\n      }\n    }\n  }\n}\n```\n\nWhen running directly from the repo without installing globally:\n```json\n{\n  \"mcpServers\": {\n    \"specorator\": {\n      \"type\": \"stdio\",\n      \"command\": \"node\",\n      \"args\": [\"--import=tsx/esm\", \"mcp/src/index.ts\"],\n      \"env\": { \"SPECORATOR_ROOT\": \".\" }\n    }\n  }\n}\n```\n\n---\n\n## Architectural Overview\n\n### High-Level Runtime\n\n```\n┌─────────────────────────────────┐\n│ AI Clients                      │\n│ Claude Code · VSCode · Codex    │\n│ Terminal agents · Obsidian      │\n└───────────────┬─────────────────┘\n                │ MCP (stdio)\n┌───────────────▼─────────────────┐\n│   Specorator MCP Server v1      │\n│   (inside @luis85/agentic-wf)   │\n├─────────────────────────────────┤\n│ Tool Registry   Skill Registry  │\n│ Spec Registry   Template Engine │\n│ Command Registry                │\n└───────────────┬─────────────────┘\n                │\n┌───────────────▼─────────────────┐\n│ Same repo filesystem            │\n│ .claude/ · specs/ · templates/  │\n│ scripts/ · memory/ · docs/      │\n└─────────────────────────────────┘\n```\n\n### Four-Layer Clean Architecture\n\n```\nMCP Protocol Layer       exposes tools / resources / prompts\nApplication Layer        Specorator use cases: list skills, read state, run checks\nDomain Layer             Workflow, Stage, Skill, Command, Template, Spec, Gate\nInfrastructure Layer     Markdown filesystem, frontmatter parser, npm script runner\n```\n\n### Future subsystems (post-v1)\n\n| Subsystem | Phase |\n|---|---|\n| Memory Index | 4 — semantic search over `.claude/memory/` and `memory/` markdown |\n| Workflow Engine | 5 — multi-step orchestration, stage transitions |\n| Template Engine (full) | 3 — render + validate, not just list |\n| Event Bus | 6 — typed lifecycle events, workflow subscriptions |\n\n---\n\n## The Key Benefit: Structured Capability Discovery\n\nThe biggest benefit is not tool calling. It is structured capability discovery.\n\nWithout MCP, agents need to remember where files are, how scripts work, naming conventions, workflow sequences, and markdown schemas.\n\n**With MCP, agents ask dynamically:**\n\n> *What skills exist for requirements generation?*\n\nThe MCP server responds from the registry — no hardcoded paths, no manual instructions, no bespoke per-agent prompts.\n\n```json\n[\n  {\n    \"name\": \"pm\",\n    \"description\": \"Stage 3 — Produces requirements.md with EARS-formatted functional requirements\",\n    \"domain\": \"requirements\",\n    \"capabilities\": [\"ears-notation\", \"functional-requirements\", \"nfrs\"],\n    \"inputs\": [\"research.md\", \"idea.md\"]\n  }\n]\n```\n\n---\n\n## How Specorator's Primitives Map to MCP\n\n### Markdown → Persistent Semantic State\nThe MCP server indexes, validates, and exposes these as Resources:\n```\nspecs/<slug>/workflow-state.md   → Workflow state resource\nspecs/<slug>/spec.md             → Specification resource\n.claude/memory/*.md              → Memory resources\ndocs/adr/*.md                    → Decision resources\n```\n\n### Frontmatter → Dynamic Tool Registration\nStructured SKILL.md frontmatter drives **automatic skill discovery at server startup** — no hardcoded registration:\n\n```yaml\n---\ntype: Skill\ndomain: Requirements\ncapabilities:\n  - ears-notation\n  - requirements-generation\nentrypoint: scripts/generate-requirements.ts\ninputs:\n  - hypothesis: string\noutputs:\n  - requirements.md\n---\n```\n\nThe server reads this, builds the inputSchema, and registers the skill as a discoverable MCP tool.\n\n### Skills → Discoverable AI-Operable Capabilities\n`.claude/skills/*/SKILL.md` files already carry prompt strategy, execution strategy, constraints, and outputs. They need a standardized frontmatter schema and a skill-discovery endpoint to become fully MCP-operable.\n\n### Commands → Deterministic MCP Tools\nEvery `/spec:*`, `/discovery:*`, and `/quality:*` command maps to a deterministic MCP tool backed by the existing TypeScript scripts.\n\n### Templates → Output Contracts\nFiles in `templates/` exposed as discoverable and renderable contracts — not static files to locate manually.\n\n### Memory → Contextual Grounding (Phase 4)\n`.claude/memory/` and `memory/` markdown is already structured. Phase 4 makes it searchable and injectable without any file reorganisation.\n\n---\n\n## v1 MCP Surface\n\n### Tools\n\n| Tool | Description |\n|---|---|\n| `specorator.list_capabilities` | Return all registered tools, resources, and prompts with descriptions |\n| `specorator.list_commands` | List all workflow commands from `.claude/commands/` |\n| `specorator.list_skills` | List all skills from `.claude/skills/` with domain and capability tags |\n| `specorator.list_templates` | List available templates from `templates/` |\n| `specorator.list_specs` | List all feature slugs with current stage and status |\n| `specorator.read_resource` | Read any named resource by URI |\n| `specorator.get_workflow_state` | Return full workflow-state.md for a feature slug |\n| `specorator.get_next_stage` | Return the recommended next stage and its prerequisites for a feature |\n| `specorator.create_feature_workspace` | Create `specs/<slug>/` folder and `workflow-state.md` skeleton |\n| `specorator.render_template` | Render a named template with provided variables |\n| `specorator.run_check` | Run an allowlisted npm script check by name |\n| `specorator.run_verify` | Run the full `npm run verify` gate |\n\n**Security contract:** `run_check` accepts only names from the server-side allowlist. No free-form command execution.\n\n### Resources\n\n| URI | Description |\n|---|---|\n| `specorator://commands` | Index of all workflow commands |\n| `specorator://skills` | Index of all skills with metadata |\n| `specorator://templates` | Index of available templates |\n| `specorator://workflow` | 11-stage lifecycle definition with gate criteria |\n| `specorator://memory/constitution` | `memory/constitution.md` — governing principles |\n| `specorator://specs` | Index of all feature slugs with stage and status |\n| `specorator://specs/{slug}/state` | `workflow-state.md` for a feature |\n| `specorator://specs/{slug}/artifacts/{name}` | Any named artifact for a feature |\n| `specorator://quality/checks` | Available quality check scripts and their descriptions |\n\n### Prompts\n\n| Prompt | Description |\n|---|---|\n| `specorator/start-feature` | Guided prompt for starting a new feature |\n| `specorator/advance-stage` | Stage-advancement prompt with gate pre-check |\n| `specorator/gate-review` | Quality gate review for the current stage |\n| `specorator/discover-skills` | Discover available skills for a given domain |\n\n---\n\n## Folder Structure\n\n```\nmcp/\n└── src/\n    ├── index.ts               # entry: connects server to StdioServerTransport\n    ├── server.ts              # McpServer instantiation + tool/resource/prompt registration\n    ├── config.ts              # SPECORATOR_ROOT resolution, env config\n    ├── registry/\n    │   ├── command-registry.ts    # scans .claude/commands/, parses frontmatter\n    │   ├── skill-registry.ts      # scans .claude/skills/, parses frontmatter\n    │   ├── template-registry.ts   # scans templates/, parses frontmatter\n    │   └── spec-registry.ts       # scans specs/*/workflow-state.md\n    ├── resources/\n    │   └── resource-provider.ts   # resolves specorator:// URIs to markdown content\n    ├── tools/\n    │   ├── list-capabilities.ts\n    │   ├── workflow-state.ts      # get_workflow_state, get_next_stage\n    │   ├── render-template.ts\n    │   └── run-check.ts           # run_check, run_verify with allowlist\n    ├── execution/\n    │   ├── script-runner.ts       # wraps execa, captures stdout/stderr\n    │   └── allowlist.ts           # ALLOWED_SCRIPTS constant\n    └── markdown/\n        ├── frontmatter.ts         # gray-matter wrapper with Zod validation\n        └── markdown-reader.ts     # fast-glob file discovery\n\nscripts/\n└── specorator-mcp-bin.mjs     # bin wrapper (same pattern as specorator-bin.mjs)\n\ntests/\n└── mcp/                       # Vitest tests (vitest already in devDependencies)\n    ├── registry.test.ts\n    ├── workflow-state.test.ts\n    └── run-check.test.ts\n```\n\n---\n\n## Implementation Path\n\n### Step 1 — Add dependencies and wire entry point\n\n```bash\nnpm install @modelcontextprotocol/sdk zod gray-matter fast-glob execa\n```\n\nAdd `specorator-mcp` bin to `package.json`. Create `scripts/specorator-mcp-bin.mjs` following the same pattern as `scripts/specorator-bin.mjs`. Wire `mcp/src/index.ts` → `mcp/src/server.ts` → `StdioServerTransport`. Confirm the server starts and responds to `initialize`.\n\n### Step 2 — Build read-only discovery (lowest risk, highest value)\n\nImplement using the existing repo structure:\n- `specorator.list_commands` — `fast-glob(\".claude/commands/**/*.md\")` + frontmatter parse\n- `specorator.list_skills` — `fast-glob(\".claude/skills/**/*.md\")` + frontmatter parse\n- `specorator.list_templates` — `fast-glob(\"templates/*.md\")` + frontmatter parse\n- `specorator.list_specs` — `fast-glob(\"specs/*/workflow-state.md\")` + parse YAML header\n- `specorator.read_resource` — resolve `specorator://` URIs to file content\n\nZero side-effects. Gives immediate value on day one.\n\n### Step 3 — Add workflow awareness\n\nParse `specs/<slug>/workflow-state.md` (YAML frontmatter already machine-readable), `docs/specorator.md`, and `memory/constitution.md`:\n- `specorator.get_workflow_state`\n- `specorator.get_next_stage`\n- `specorator.create_feature_workspace` — writes only `workflow-state.md` skeleton\n\n### Step 4 — Add allowlisted script execution\n\n```typescript\n// mcp/src/execution/allowlist.ts\nexport const ALLOWED_SCRIPTS = [\n  \"doctor\",\n  \"verify\",\n  \"check:fast\",\n  \"check:content\",\n  \"check:workflow\",\n  \"check:frontmatter\",\n  \"check:traceability\",\n  \"quality:metrics\",\n] as const;\n```\n\n`run_check` validates the name against this list before invoking `execa(\"npm\", [\"run\", name])`. Hard rejection on any name not in the list — no fallthrough.\n\n### Step 5 — Add template rendering\n\n`specorator.render_template` reads from `templates/`, substitutes provided variables, returns rendered markdown. Agents use this to produce starter artifacts instead of improvising file structures.\n\n---\n\n## Minimal Server Stub\n\n```typescript\n// mcp/src/index.ts\nimport { McpServer } from \"@modelcontextprotocol/sdk/server/mcp.js\";\nimport { StdioServerTransport } from \"@modelcontextprotocol/sdk/server/stdio.js\";\nimport { z } from \"zod\";\nimport { execa } from \"execa\";\nimport { ALLOWED_SCRIPTS } from \"./execution/allowlist.js\";\n\nconst server = new McpServer({ name: \"specorator-mcp\", version: \"0.1.0\" });\n\nserver.registerTool(\n  \"specorator.run_verify\",\n  {\n    title: \"Run Specorator verification\",\n    description: \"Runs npm run verify in the Specorator repository.\",\n    inputSchema: z.object({}),\n  },\n  async () => {\n    const result = await execa(\"npm\", [\"run\", \"verify\"], {\n      cwd: process.env.SPECORATOR_ROOT ?? process.cwd(),\n      reject: false,\n    });\n    return {\n      content: [{ type: \"text\", text: result.stdout + \"\\n\" + result.stderr }],\n    };\n  }\n);\n\nconst transport = new StdioServerTransport();\nawait server.connect(transport);\n```\n\n> Never use `console.log` in a stdio server — it corrupts JSON-RPC. Use `console.error` for all server-side logging.\n\n---\n\n## Security Rule\n\n> Read broadly. Write narrowly. Execute only allowlisted scripts. Require human approval for destructive actions. Never expose arbitrary bash.\n\n- All tool inputs validated against Zod schemas before any filesystem touch\n- `run_check` rejects at the TypeScript level any name not in `ALLOWED_SCRIPTS`\n- Read-only tools need no confirmation gate\n- `create_feature_workspace` surfaces approval intent in its description\n- All tool invocations logged to `console.error` with timestamp, tool name, and inputs\n\n---\n\n## v1 Acceptance Criteria\n\n```\n[ ] specorator-mcp bin entry added to package.json\n[ ] mcp/ directory added to package.json files\n[ ] .mcp.json checked in at project root\n[ ] Claude/Codex/VSCode agent can list Specorator capabilities\n[ ] Agent can read workflow docs and memory via specorator:// resources\n[ ] Agent can inspect specs/<feature>/workflow-state.md\n[ ] Agent can identify the recommended next stage\n[ ] Agent can render a template into a proposed artifact\n[ ] Agent can run npm run verify through specorator.run_verify\n[ ] run_check rejects any script name not in ALLOWED_SCRIPTS\n[ ] All tools have Vitest unit tests under tests/mcp/\n[ ] No arbitrary filesystem writes outside specs/<slug>/\n[ ] No arbitrary shell execution\n[ ] Server starts cleanly via npx @luis85/agentic-workflow (specorator-mcp bin)\n```\n\n---\n\n## Future Phases (Post-v1)\n\n| Phase | Scope | Value |\n|---|---|---|\n| **2 — Skill registry** | Standardize SKILL.md frontmatter schema + `specorator.skill_describe`, `specorator.skill_execute` | Dynamic skill invocation; agents stop needing bespoke instructions |\n| **3 — Mutation tools** | `specorator.workflow_advance`, `specorator.artifact_validate`, gate criteria in JSON | Full lifecycle progression via MCP |\n| **4 — Memory Index** | `specorator.memory_load`, `specorator.memory_search`, `specorator.context_load` + minisearch | Persistent contextual grounding across sessions and agents |\n| **5 — Template engine (full)** | `specorator.template_validate`, output contract enforcement | Consistent artifact structure enforced at creation time |\n| **6 — Event bus** | Typed events (`stage.advanced`, `quality.failed`), `specorator.event_emit`, subscriptions | Event-driven multi-agent coordination without polling |\n| **7 — Remote transport** | Streamable HTTP + OAuth 2.1 | Multi-user / hosted; CI integration; webhook-triggered gate checks |\n\n---\n\n## Eight North Star Scenarios\n\nThese describe the system at full maturity, not v1 deliverables.\n\n1. **Unified agent runtime** — Claude, Codex, VSCode all share skills, memory, workflows, templates. Zero duplication.\n2. **Skill discovery** — Agent asks \"What can I do for analytics?\" — server responds from registry.\n3. **Context injection** — Agent requests full project context for a slug; server assembles state + architecture + decisions.\n4. **Workflow orchestration** — Agent triggers `start-prd-workflow`; MCP chains research → PRD → validation → backlog → commit.\n5. **Governance enforcement** — MCP validates frontmatter schemas, naming conventions, and state-transition rules consistently across all agents.\n6. **Agent specialization** — Research, PRD, Architecture, QA agents consume the same runtime with role-specific capability subsets.\n7. **Event-driven runtime** — `prd.created`, `stage.advanced`, `quality.failed` trigger subscribed workflows automatically.\n8. **Obsidian integration** — The vault becomes executable; skills in Obsidian delegate to the same MCP backend as Claude Code.\n\n---\n\n## Technical Stack\n\n| Layer | Technology | Status |\n|---|---|---|\n| **Storage** | Markdown + YAML frontmatter + JSON schemas | Existing |\n| **Runtime** | Node.js + TypeScript strict mode | Existing |\n| **Testing** | `vitest` | Already in devDependencies |\n| **Type-checking** | `typescript` | Already in devDependencies |\n| **MCP SDK** | `@modelcontextprotocol/sdk` | New dependency |\n| **Input validation** | `zod` | New dependency |\n| **Frontmatter parsing** | `gray-matter` (or existing `yaml` dep) | New dependency |\n| **File discovery** | `fast-glob` | New dependency |\n| **Script execution** | `execa` | New dependency |\n| **Markdown processing** | `unified` / `remark` | Phase 4+ |\n| **Search** | `minisearch` (v1) → `sqlite-vss` (later) | Phase 4 |\n| **Workflow state** | `eventemitter3` / `xstate` | Phase 6 |\n\n---\n\n## Reference Implementations\n\n| Project | Tools | Notable patterns |\n|---|---|---|\n| [spec-workflow-mcp (Pimzino)](https://github.com/Pimzino/spec-workflow-mcp) | Spec create/list, task execute, approve, bug report | Web dashboard, Docker, i18n, rate limiting, audit logs |\n| [specflow (lbruton)](https://github.com/lbruton/specflow) | Similar 3-stage pipeline | Real-time dashboard |\n| [mcp-server-spec-driven-development (formulahendry)](https://github.com/formulahendry/mcp-server-spec-driven-development) | `generate-requirements`, `generate-design`, `generate-code` | EARS format, published to npm |\n\nSpecorator's differentiator: all three wrap simple 3-stage pipelines. This server wraps a live 11-stage methodology with quality gates, EARS requirements, ADR traceability, and (post-v1) skill discovery, memory indexing, and event-driven orchestration. The server is the access layer; the methodology is the product.\n\n---\n\n## Open Questions\n\n1. **Frontmatter schema for skills:** Standardize `SKILL.md` frontmatter as a v1 prerequisite, or discover skills heuristically from existing structure first?\n2. **`get_next_stage` logic:** Parse `docs/specorator.md` for stage ordering, or maintain a `stages.json` manifest?\n3. **`gray-matter` vs `yaml`:** The `yaml` package is already in devDependencies — sufficient for frontmatter parsing, or is `gray-matter`'s markdown+YAML split worth the extra dependency?\n4. **`create_feature_workspace` guard:** Reject if slug already exists, or return existing state (idempotent upsert)?\n5. **Obsidian parity:** Should the MCP server also back the Specorator Obsidian plugin as a single runtime for both surfaces?\n\n---\n\n## The Convergence\n\n> You are not building \"an AI integration.\" You are building a **semantic operating system for knowledge work.**\n>\n> MCP is the protocol layer. Markdown is the persistence layer. TypeScript is the execution layer. Agents are interchangeable operators.\n\nThe MCP server is the binding layer. v1 is the foundation.\n\n---\n\n## Sources\n\n- [specorator-ecosystem#31 — Competitive research](https://github.com/Luis85/specorator-ecosystem/issues/31)\n- [Model Context Protocol — Build a server](https://modelcontextprotocol.io/docs/develop/build-server)\n- [MCP TypeScript SDK](https://github.com/modelcontextprotocol/typescript-sdk)\n- [Claude Code MCP integration docs](https://code.claude.com/docs/en/mcp)\n- [MCP Developer Guide 2026 (Lushbinary)](https://lushbinary.com/blog/mcp-model-context-protocol-developer-guide-2026/)\n- [MCP Primitives — Tools, Resources, Prompts (DEV)](https://dev.to/aws-heroes/mcp-prompts-and-resources-the-primitives-youre-not-using-3oo1)\n- [spec-workflow-mcp reference implementation](https://github.com/Pimzino/spec-workflow-mcp)\n- [mcp-server-spec-driven-development reference implementation](https://github.com/formulahendry/mcp-server-spec-driven-development)\n- [Build MCP Server with TypeScript: Complete Tutorial 2026](https://mcpize.com/blog/mcp-server-typescript)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/316/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/316/timeline",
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
      "state_reason": null,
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
    "id": 25227912484,
    "node_id": "LE_lADOSNUxQM8AAAABBdfNEc8AAAAF37NlJA",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25227912484",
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
    "created_at": "2026-05-06T16:42:30Z",
    "label": {
      "name": "enhancement",
      "color": "a2eeef"
    },
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/316",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/316/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/316/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/316/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/issues/316",
      "id": 4392996113,
      "node_id": "I_kwDOSNUxQM8AAAABBdfNEQ",
      "number": 316,
      "title": "feat: Add Specorator MCP Server v1 — capability broker for workflow discovery and safe local execution",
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
          "id": 10796282344,
          "node_id": "LA_kwDOSNUxQM8AAAACg4Ix6A",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/enhancement",
          "name": "enhancement",
          "color": "a2eeef",
          "default": true,
          "description": "New feature or request"
        },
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
          "id": 10880931660,
          "node_id": "LA_kwDOSNUxQM8AAAACiI3XTA",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/research",
          "name": "research",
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
      "state": "open",
      "locked": false,
      "assignees": [],
      "milestone": null,
      "comments": 1,
      "created_at": "2026-05-06T16:42:28Z",
      "updated_at": "2026-05-06T17:26:45Z",
      "closed_at": null,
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
      "body": "> **Context:** Follows competitive research in [specorator-ecosystem#31](https://github.com/Luis85/specorator-ecosystem/issues/31), which identifies an MCP server as the highest-priority strategic action. Two rounds of architectural analysis have shaped this issue: a vision layer (what the server becomes) and a v1 scoping layer (what ships first and why). Both are captured here.\n\n---\n\n## North Star: The Semantic OS Vision\n\nSpecorator already contains all the ingredients of an agentic operating system:\n\n| Ingredient | Current role | Ideal role |\n|---|---|---|\n| Markdown files | Documentation | Persistent semantic state — entities, artifacts, memory |\n| YAML frontmatter | Metadata | Lightweight DB schema + dynamic tool registration |\n| TypeScript scripts | Automation | Deterministic execution layer |\n| Skills & commands | Reusable how-tos | Discoverable AI-operable capabilities |\n| Local agents (Claude, Codex, VSCode) | Separate consumers | Interchangeable operators on shared capabilities |\n| Obsidian/vault | Note surface | Executable, queryable knowledge graph |\n| Event-driven thinking | Workflow pattern | Typed event bus + orchestration runtime |\n\nRight now those pieces are loosely connected, duplicated across agents, manually discoverable, inconsistently executed, and hard to govern. An MCP server is the binding layer that makes them composable.\n\nWithout MCP:\n```\nAgent → prompt engineering → manual scripts → hardcoded paths → duplicated logic\n```\n\nWith the Specorator MCP Server:\n```\nAgent → MCP Server → skills / templates / memory / scripts / workflows / commands / execution runtime\n```\n\n---\n\n## Core Design Principle: Capability Broker First\n\n> **Do not make the MCP server the workflow brain. Make it the capability broker.**\n\nThe agents still reason. The MCP server provides trusted context, allowed actions, workflow state, templates, validation, and deterministic checks. Orchestration comes later.\n\nThis principle governs every v1 decision:\n- Read broadly, write narrowly, execute only allowlisted scripts\n- No autonomous background loops in v1\n- No remote server in v1\n- No GitHub write automation in v1\n- No full workflow engine in v1\n- No uncontrolled shell execution — ever\n\n---\n\n## v1 Scope\n\n**Location:** `mcp/` directory in the existing `@luis85/agentic-workflow` repo — no separate package, no workspace split. The MCP server ships as part of the same npm package with a new `specorator-mcp` bin entry alongside the existing `specorator` bin.\n\n**v1 Goal:** Make Specorator discoverable, queryable, and safely executable by multiple local agents — Claude Code, Codex CLI, VSCode agents, terminal runtimes — through one standardized interface.\n\n**Not in v1:** no event bus, no memory index, no workflow engine, no remote transport, no GitHub API wrapping.\n\n---\n\n## Package Integration\n\n### `package.json` additions\n\n```jsonc\n{\n  \"bin\": {\n    \"specorator\":     \"./scripts/specorator-bin.mjs\",   // existing\n    \"specorator-mcp\": \"./scripts/specorator-mcp-bin.mjs\" // new\n  },\n  \"files\": [\n    // existing entries...\n    \"mcp/\"   // new\n  ],\n  \"scripts\": {\n    // existing scripts...\n    \"mcp:server\": \"tsx mcp/src/index.ts\"   // dev convenience\n  },\n  \"dependencies\": {\n    \"tsx\": \"^4.20.6\",                          // existing\n    \"@modelcontextprotocol/sdk\": \"^1.x\",       // new\n    \"zod\": \"^3.x\",                             // new\n    \"gray-matter\": \"^4.x\",                     // new (or reuse existing yaml dep)\n    \"fast-glob\": \"^3.x\",                       // new\n    \"execa\": \"^9.x\"                            // new\n  }\n}\n```\n\n`vitest` and `typescript` are already in `devDependencies` — no additions needed for testing.\n\n### `.mcp.json` at project root (checked in, auto-loaded by Claude Code)\n\n```json\n{\n  \"mcpServers\": {\n    \"specorator\": {\n      \"type\": \"stdio\",\n      \"command\": \"specorator-mcp\",\n      \"env\": {\n        \"SPECORATOR_ROOT\": \".\"\n      }\n    }\n  }\n}\n```\n\nWhen running directly from the repo without installing globally:\n```json\n{\n  \"mcpServers\": {\n    \"specorator\": {\n      \"type\": \"stdio\",\n      \"command\": \"node\",\n      \"args\": [\"--import=tsx/esm\", \"mcp/src/index.ts\"],\n      \"env\": { \"SPECORATOR_ROOT\": \".\" }\n    }\n  }\n}\n```\n\n---\n\n## Architectural Overview\n\n### High-Level Runtime\n\n```\n┌─────────────────────────────────┐\n│ AI Clients                      │\n│ Claude Code · VSCode · Codex    │\n│ Terminal agents · Obsidian      │\n└───────────────┬─────────────────┘\n                │ MCP (stdio)\n┌───────────────▼─────────────────┐\n│   Specorator MCP Server v1      │\n│   (inside @luis85/agentic-wf)   │\n├─────────────────────────────────┤\n│ Tool Registry   Skill Registry  │\n│ Spec Registry   Template Engine │\n│ Command Registry                │\n└───────────────┬─────────────────┘\n                │\n┌───────────────▼─────────────────┐\n│ Same repo filesystem            │\n│ .claude/ · specs/ · templates/  │\n│ scripts/ · memory/ · docs/      │\n└─────────────────────────────────┘\n```\n\n### Four-Layer Clean Architecture\n\n```\nMCP Protocol Layer       exposes tools / resources / prompts\nApplication Layer        Specorator use cases: list skills, read state, run checks\nDomain Layer             Workflow, Stage, Skill, Command, Template, Spec, Gate\nInfrastructure Layer     Markdown filesystem, frontmatter parser, npm script runner\n```\n\n### Future subsystems (post-v1)\n\n| Subsystem | Phase |\n|---|---|\n| Memory Index | 4 — semantic search over `.claude/memory/` and `memory/` markdown |\n| Workflow Engine | 5 — multi-step orchestration, stage transitions |\n| Template Engine (full) | 3 — render + validate, not just list |\n| Event Bus | 6 — typed lifecycle events, workflow subscriptions |\n\n---\n\n## The Key Benefit: Structured Capability Discovery\n\nThe biggest benefit is not tool calling. It is structured capability discovery.\n\nWithout MCP, agents need to remember where files are, how scripts work, naming conventions, workflow sequences, and markdown schemas.\n\n**With MCP, agents ask dynamically:**\n\n> *What skills exist for requirements generation?*\n\nThe MCP server responds from the registry — no hardcoded paths, no manual instructions, no bespoke per-agent prompts.\n\n```json\n[\n  {\n    \"name\": \"pm\",\n    \"description\": \"Stage 3 — Produces requirements.md with EARS-formatted functional requirements\",\n    \"domain\": \"requirements\",\n    \"capabilities\": [\"ears-notation\", \"functional-requirements\", \"nfrs\"],\n    \"inputs\": [\"research.md\", \"idea.md\"]\n  }\n]\n```\n\n---\n\n## How Specorator's Primitives Map to MCP\n\n### Markdown → Persistent Semantic State\nThe MCP server indexes, validates, and exposes these as Resources:\n```\nspecs/<slug>/workflow-state.md   → Workflow state resource\nspecs/<slug>/spec.md             → Specification resource\n.claude/memory/*.md              → Memory resources\ndocs/adr/*.md                    → Decision resources\n```\n\n### Frontmatter → Dynamic Tool Registration\nStructured SKILL.md frontmatter drives **automatic skill discovery at server startup** — no hardcoded registration:\n\n```yaml\n---\ntype: Skill\ndomain: Requirements\ncapabilities:\n  - ears-notation\n  - requirements-generation\nentrypoint: scripts/generate-requirements.ts\ninputs:\n  - hypothesis: string\noutputs:\n  - requirements.md\n---\n```\n\nThe server reads this, builds the inputSchema, and registers the skill as a discoverable MCP tool.\n\n### Skills → Discoverable AI-Operable Capabilities\n`.claude/skills/*/SKILL.md` files already carry prompt strategy, execution strategy, constraints, and outputs. They need a standardized frontmatter schema and a skill-discovery endpoint to become fully MCP-operable.\n\n### Commands → Deterministic MCP Tools\nEvery `/spec:*`, `/discovery:*`, and `/quality:*` command maps to a deterministic MCP tool backed by the existing TypeScript scripts.\n\n### Templates → Output Contracts\nFiles in `templates/` exposed as discoverable and renderable contracts — not static files to locate manually.\n\n### Memory → Contextual Grounding (Phase 4)\n`.claude/memory/` and `memory/` markdown is already structured. Phase 4 makes it searchable and injectable without any file reorganisation.\n\n---\n\n## v1 MCP Surface\n\n### Tools\n\n| Tool | Description |\n|---|---|\n| `specorator.list_capabilities` | Return all registered tools, resources, and prompts with descriptions |\n| `specorator.list_commands` | List all workflow commands from `.claude/commands/` |\n| `specorator.list_skills` | List all skills from `.claude/skills/` with domain and capability tags |\n| `specorator.list_templates` | List available templates from `templates/` |\n| `specorator.list_specs` | List all feature slugs with current stage and status |\n| `specorator.read_resource` | Read any named resource by URI |\n| `specorator.get_workflow_state` | Return full workflow-state.md for a feature slug |\n| `specorator.get_next_stage` | Return the recommended next stage and its prerequisites for a feature |\n| `specorator.create_feature_workspace` | Create `specs/<slug>/` folder and `workflow-state.md` skeleton |\n| `specorator.render_template` | Render a named template with provided variables |\n| `specorator.run_check` | Run an allowlisted npm script check by name |\n| `specorator.run_verify` | Run the full `npm run verify` gate |\n\n**Security contract:** `run_check` accepts only names from the server-side allowlist. No free-form command execution.\n\n### Resources\n\n| URI | Description |\n|---|---|\n| `specorator://commands` | Index of all workflow commands |\n| `specorator://skills` | Index of all skills with metadata |\n| `specorator://templates` | Index of available templates |\n| `specorator://workflow` | 11-stage lifecycle definition with gate criteria |\n| `specorator://memory/constitution` | `memory/constitution.md` — governing principles |\n| `specorator://specs` | Index of all feature slugs with stage and status |\n| `specorator://specs/{slug}/state` | `workflow-state.md` for a feature |\n| `specorator://specs/{slug}/artifacts/{name}` | Any named artifact for a feature |\n| `specorator://quality/checks` | Available quality check scripts and their descriptions |\n\n### Prompts\n\n| Prompt | Description |\n|---|---|\n| `specorator/start-feature` | Guided prompt for starting a new feature |\n| `specorator/advance-stage` | Stage-advancement prompt with gate pre-check |\n| `specorator/gate-review` | Quality gate review for the current stage |\n| `specorator/discover-skills` | Discover available skills for a given domain |\n\n---\n\n## Folder Structure\n\n```\nmcp/\n└── src/\n    ├── index.ts               # entry: connects server to StdioServerTransport\n    ├── server.ts              # McpServer instantiation + tool/resource/prompt registration\n    ├── config.ts              # SPECORATOR_ROOT resolution, env config\n    ├── registry/\n    │   ├── command-registry.ts    # scans .claude/commands/, parses frontmatter\n    │   ├── skill-registry.ts      # scans .claude/skills/, parses frontmatter\n    │   ├── template-registry.ts   # scans templates/, parses frontmatter\n    │   └── spec-registry.ts       # scans specs/*/workflow-state.md\n    ├── resources/\n    │   └── resource-provider.ts   # resolves specorator:// URIs to markdown content\n    ├── tools/\n    │   ├── list-capabilities.ts\n    │   ├── workflow-state.ts      # get_workflow_state, get_next_stage\n    │   ├── render-template.ts\n    │   └── run-check.ts           # run_check, run_verify with allowlist\n    ├── execution/\n    │   ├── script-runner.ts       # wraps execa, captures stdout/stderr\n    │   └── allowlist.ts           # ALLOWED_SCRIPTS constant\n    └── markdown/\n        ├── frontmatter.ts         # gray-matter wrapper with Zod validation\n        └── markdown-reader.ts     # fast-glob file discovery\n\nscripts/\n└── specorator-mcp-bin.mjs     # bin wrapper (same pattern as specorator-bin.mjs)\n\ntests/\n└── mcp/                       # Vitest tests (vitest already in devDependencies)\n    ├── registry.test.ts\n    ├── workflow-state.test.ts\n    └── run-check.test.ts\n```\n\n---\n\n## Implementation Path\n\n### Step 1 — Add dependencies and wire entry point\n\n```bash\nnpm install @modelcontextprotocol/sdk zod gray-matter fast-glob execa\n```\n\nAdd `specorator-mcp` bin to `package.json`. Create `scripts/specorator-mcp-bin.mjs` following the same pattern as `scripts/specorator-bin.mjs`. Wire `mcp/src/index.ts` → `mcp/src/server.ts` → `StdioServerTransport`. Confirm the server starts and responds to `initialize`.\n\n### Step 2 — Build read-only discovery (lowest risk, highest value)\n\nImplement using the existing repo structure:\n- `specorator.list_commands` — `fast-glob(\".claude/commands/**/*.md\")` + frontmatter parse\n- `specorator.list_skills` — `fast-glob(\".claude/skills/**/*.md\")` + frontmatter parse\n- `specorator.list_templates` — `fast-glob(\"templates/*.md\")` + frontmatter parse\n- `specorator.list_specs` — `fast-glob(\"specs/*/workflow-state.md\")` + parse YAML header\n- `specorator.read_resource` — resolve `specorator://` URIs to file content\n\nZero side-effects. Gives immediate value on day one.\n\n### Step 3 — Add workflow awareness\n\nParse `specs/<slug>/workflow-state.md` (YAML frontmatter already machine-readable), `docs/specorator.md`, and `memory/constitution.md`:\n- `specorator.get_workflow_state`\n- `specorator.get_next_stage`\n- `specorator.create_feature_workspace` — writes only `workflow-state.md` skeleton\n\n### Step 4 — Add allowlisted script execution\n\n```typescript\n// mcp/src/execution/allowlist.ts\nexport const ALLOWED_SCRIPTS = [\n  \"doctor\",\n  \"verify\",\n  \"check:fast\",\n  \"check:content\",\n  \"check:workflow\",\n  \"check:frontmatter\",\n  \"check:traceability\",\n  \"quality:metrics\",\n] as const;\n```\n\n`run_check` validates the name against this list before invoking `execa(\"npm\", [\"run\", name])`. Hard rejection on any name not in the list — no fallthrough.\n\n### Step 5 — Add template rendering\n\n`specorator.render_template` reads from `templates/`, substitutes provided variables, returns rendered markdown. Agents use this to produce starter artifacts instead of improvising file structures.\n\n---\n\n## Minimal Server Stub\n\n```typescript\n// mcp/src/index.ts\nimport { McpServer } from \"@modelcontextprotocol/sdk/server/mcp.js\";\nimport { StdioServerTransport } from \"@modelcontextprotocol/sdk/server/stdio.js\";\nimport { z } from \"zod\";\nimport { execa } from \"execa\";\nimport { ALLOWED_SCRIPTS } from \"./execution/allowlist.js\";\n\nconst server = new McpServer({ name: \"specorator-mcp\", version: \"0.1.0\" });\n\nserver.registerTool(\n  \"specorator.run_verify\",\n  {\n    title: \"Run Specorator verification\",\n    description: \"Runs npm run verify in the Specorator repository.\",\n    inputSchema: z.object({}),\n  },\n  async () => {\n    const result = await execa(\"npm\", [\"run\", \"verify\"], {\n      cwd: process.env.SPECORATOR_ROOT ?? process.cwd(),\n      reject: false,\n    });\n    return {\n      content: [{ type: \"text\", text: result.stdout + \"\\n\" + result.stderr }],\n    };\n  }\n);\n\nconst transport = new StdioServerTransport();\nawait server.connect(transport);\n```\n\n> Never use `console.log` in a stdio server — it corrupts JSON-RPC. Use `console.error` for all server-side logging.\n\n---\n\n## Security Rule\n\n> Read broadly. Write narrowly. Execute only allowlisted scripts. Require human approval for destructive actions. Never expose arbitrary bash.\n\n- All tool inputs validated against Zod schemas before any filesystem touch\n- `run_check` rejects at the TypeScript level any name not in `ALLOWED_SCRIPTS`\n- Read-only tools need no confirmation gate\n- `create_feature_workspace` surfaces approval intent in its description\n- All tool invocations logged to `console.error` with timestamp, tool name, and inputs\n\n---\n\n## v1 Acceptance Criteria\n\n```\n[ ] specorator-mcp bin entry added to package.json\n[ ] mcp/ directory added to package.json files\n[ ] .mcp.json checked in at project root\n[ ] Claude/Codex/VSCode agent can list Specorator capabilities\n[ ] Agent can read workflow docs and memory via specorator:// resources\n[ ] Agent can inspect specs/<feature>/workflow-state.md\n[ ] Agent can identify the recommended next stage\n[ ] Agent can render a template into a proposed artifact\n[ ] Agent can run npm run verify through specorator.run_verify\n[ ] run_check rejects any script name not in ALLOWED_SCRIPTS\n[ ] All tools have Vitest unit tests under tests/mcp/\n[ ] No arbitrary filesystem writes outside specs/<slug>/\n[ ] No arbitrary shell execution\n[ ] Server starts cleanly via npx @luis85/agentic-workflow (specorator-mcp bin)\n```\n\n---\n\n## Future Phases (Post-v1)\n\n| Phase | Scope | Value |\n|---|---|---|\n| **2 — Skill registry** | Standardize SKILL.md frontmatter schema + `specorator.skill_describe`, `specorator.skill_execute` | Dynamic skill invocation; agents stop needing bespoke instructions |\n| **3 — Mutation tools** | `specorator.workflow_advance`, `specorator.artifact_validate`, gate criteria in JSON | Full lifecycle progression via MCP |\n| **4 — Memory Index** | `specorator.memory_load`, `specorator.memory_search`, `specorator.context_load` + minisearch | Persistent contextual grounding across sessions and agents |\n| **5 — Template engine (full)** | `specorator.template_validate`, output contract enforcement | Consistent artifact structure enforced at creation time |\n| **6 — Event bus** | Typed events (`stage.advanced`, `quality.failed`), `specorator.event_emit`, subscriptions | Event-driven multi-agent coordination without polling |\n| **7 — Remote transport** | Streamable HTTP + OAuth 2.1 | Multi-user / hosted; CI integration; webhook-triggered gate checks |\n\n---\n\n## Eight North Star Scenarios\n\nThese describe the system at full maturity, not v1 deliverables.\n\n1. **Unified agent runtime** — Claude, Codex, VSCode all share skills, memory, workflows, templates. Zero duplication.\n2. **Skill discovery** — Agent asks \"What can I do for analytics?\" — server responds from registry.\n3. **Context injection** — Agent requests full project context for a slug; server assembles state + architecture + decisions.\n4. **Workflow orchestration** — Agent triggers `start-prd-workflow`; MCP chains research → PRD → validation → backlog → commit.\n5. **Governance enforcement** — MCP validates frontmatter schemas, naming conventions, and state-transition rules consistently across all agents.\n6. **Agent specialization** — Research, PRD, Architecture, QA agents consume the same runtime with role-specific capability subsets.\n7. **Event-driven runtime** — `prd.created`, `stage.advanced`, `quality.failed` trigger subscribed workflows automatically.\n8. **Obsidian integration** — The vault becomes executable; skills in Obsidian delegate to the same MCP backend as Claude Code.\n\n---\n\n## Technical Stack\n\n| Layer | Technology | Status |\n|---|---|---|\n| **Storage** | Markdown + YAML frontmatter + JSON schemas | Existing |\n| **Runtime** | Node.js + TypeScript strict mode | Existing |\n| **Testing** | `vitest` | Already in devDependencies |\n| **Type-checking** | `typescript` | Already in devDependencies |\n| **MCP SDK** | `@modelcontextprotocol/sdk` | New dependency |\n| **Input validation** | `zod` | New dependency |\n| **Frontmatter parsing** | `gray-matter` (or existing `yaml` dep) | New dependency |\n| **File discovery** | `fast-glob` | New dependency |\n| **Script execution** | `execa` | New dependency |\n| **Markdown processing** | `unified` / `remark` | Phase 4+ |\n| **Search** | `minisearch` (v1) → `sqlite-vss` (later) | Phase 4 |\n| **Workflow state** | `eventemitter3` / `xstate` | Phase 6 |\n\n---\n\n## Reference Implementations\n\n| Project | Tools | Notable patterns |\n|---|---|---|\n| [spec-workflow-mcp (Pimzino)](https://github.com/Pimzino/spec-workflow-mcp) | Spec create/list, task execute, approve, bug report | Web dashboard, Docker, i18n, rate limiting, audit logs |\n| [specflow (lbruton)](https://github.com/lbruton/specflow) | Similar 3-stage pipeline | Real-time dashboard |\n| [mcp-server-spec-driven-development (formulahendry)](https://github.com/formulahendry/mcp-server-spec-driven-development) | `generate-requirements`, `generate-design`, `generate-code` | EARS format, published to npm |\n\nSpecorator's differentiator: all three wrap simple 3-stage pipelines. This server wraps a live 11-stage methodology with quality gates, EARS requirements, ADR traceability, and (post-v1) skill discovery, memory indexing, and event-driven orchestration. The server is the access layer; the methodology is the product.\n\n---\n\n## Open Questions\n\n1. **Frontmatter schema for skills:** Standardize `SKILL.md` frontmatter as a v1 prerequisite, or discover skills heuristically from existing structure first?\n2. **`get_next_stage` logic:** Parse `docs/specorator.md` for stage ordering, or maintain a `stages.json` manifest?\n3. **`gray-matter` vs `yaml`:** The `yaml` package is already in devDependencies — sufficient for frontmatter parsing, or is `gray-matter`'s markdown+YAML split worth the extra dependency?\n4. **`create_feature_workspace` guard:** Reject if slug already exists, or return existing state (idempotent upsert)?\n5. **Obsidian parity:** Should the MCP server also back the Specorator Obsidian plugin as a single runtime for both surfaces?\n\n---\n\n## The Convergence\n\n> You are not building \"an AI integration.\" You are building a **semantic operating system for knowledge work.**\n>\n> MCP is the protocol layer. Markdown is the persistence layer. TypeScript is the execution layer. Agents are interchangeable operators.\n\nThe MCP server is the binding layer. v1 is the foundation.\n\n---\n\n## Sources\n\n- [specorator-ecosystem#31 — Competitive research](https://github.com/Luis85/specorator-ecosystem/issues/31)\n- [Model Context Protocol — Build a server](https://modelcontextprotocol.io/docs/develop/build-server)\n- [MCP TypeScript SDK](https://github.com/modelcontextprotocol/typescript-sdk)\n- [Claude Code MCP integration docs](https://code.claude.com/docs/en/mcp)\n- [MCP Developer Guide 2026 (Lushbinary)](https://lushbinary.com/blog/mcp-model-context-protocol-developer-guide-2026/)\n- [MCP Primitives — Tools, Resources, Prompts (DEV)](https://dev.to/aws-heroes/mcp-prompts-and-resources-the-primitives-youre-not-using-3oo1)\n- [spec-workflow-mcp reference implementation](https://github.com/Pimzino/spec-workflow-mcp)\n- [mcp-server-spec-driven-development reference implementation](https://github.com/formulahendry/mcp-server-spec-driven-development)\n- [Build MCP Server with TypeScript: Complete Tutorial 2026](https://mcpize.com/blog/mcp-server-typescript)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/316/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/316/timeline",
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
      "state_reason": null,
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
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/316",
    "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
    "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/316/labels{/name}",
    "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/316/comments",
    "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/316/events",
    "html_url": "https://github.com/Luis85/agentic-workflow/issues/316",
    "id": 4392996113,
    "node_id": "I_kwDOSNUxQM8AAAABBdfNEQ",
    "number": 316,
    "title": "feat: Add Specorator MCP Server v1 — capability broker for workflow discovery and safe local execution",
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
        "id": 10796282344,
        "node_id": "LA_kwDOSNUxQM8AAAACg4Ix6A",
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/enhancement",
        "name": "enhancement",
        "color": "a2eeef",
        "default": true,
        "description": "New feature or request"
      },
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
        "id": 10880931660,
        "node_id": "LA_kwDOSNUxQM8AAAACiI3XTA",
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/research",
        "name": "research",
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
    "state": "open",
    "locked": false,
    "assignees": [],
    "milestone": null,
    "comments": 1,
    "created_at": "2026-05-06T16:42:28Z",
    "updated_at": "2026-05-06T17:26:45Z",
    "closed_at": null,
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
    "body": "> **Context:** Follows competitive research in [specorator-ecosystem#31](https://github.com/Luis85/specorator-ecosystem/issues/31), which identifies an MCP server as the highest-priority strategic action. Two rounds of architectural analysis have shaped this issue: a vision layer (what the server becomes) and a v1 scoping layer (what ships first and why). Both are captured here.\n\n---\n\n## North Star: The Semantic OS Vision\n\nSpecorator already contains all the ingredients of an agentic operating system:\n\n| Ingredient | Current role | Ideal role |\n|---|---|---|\n| Markdown files | Documentation | Persistent semantic state — entities, artifacts, memory |\n| YAML frontmatter | Metadata | Lightweight DB schema + dynamic tool registration |\n| TypeScript scripts | Automation | Deterministic execution layer |\n| Skills & commands | Reusable how-tos | Discoverable AI-operable capabilities |\n| Local agents (Claude, Codex, VSCode) | Separate consumers | Interchangeable operators on shared capabilities |\n| Obsidian/vault | Note surface | Executable, queryable knowledge graph |\n| Event-driven thinking | Workflow pattern | Typed event bus + orchestration runtime |\n\nRight now those pieces are loosely connected, duplicated across agents, manually discoverable, inconsistently executed, and hard to govern. An MCP server is the binding layer that makes them composable.\n\nWithout MCP:\n```\nAgent → prompt engineering → manual scripts → hardcoded paths → duplicated logic\n```\n\nWith the Specorator MCP Server:\n```\nAgent → MCP Server → skills / templates / memory / scripts / workflows / commands / execution runtime\n```\n\n---\n\n## Core Design Principle: Capability Broker First\n\n> **Do not make the MCP server the workflow brain. Make it the capability broker.**\n\nThe agents still reason. The MCP server provides trusted context, allowed actions, workflow state, templates, validation, and deterministic checks. Orchestration comes later.\n\nThis principle governs every v1 decision:\n- Read broadly, write narrowly, execute only allowlisted scripts\n- No autonomous background loops in v1\n- No remote server in v1\n- No GitHub write automation in v1\n- No full workflow engine in v1\n- No uncontrolled shell execution — ever\n\n---\n\n## v1 Scope\n\n**Location:** `mcp/` directory in the existing `@luis85/agentic-workflow` repo — no separate package, no workspace split. The MCP server ships as part of the same npm package with a new `specorator-mcp` bin entry alongside the existing `specorator` bin.\n\n**v1 Goal:** Make Specorator discoverable, queryable, and safely executable by multiple local agents — Claude Code, Codex CLI, VSCode agents, terminal runtimes — through one standardized interface.\n\n**Not in v1:** no event bus, no memory index, no workflow engine, no remote transport, no GitHub API wrapping.\n\n---\n\n## Package Integration\n\n### `package.json` additions\n\n```jsonc\n{\n  \"bin\": {\n    \"specorator\":     \"./scripts/specorator-bin.mjs\",   // existing\n    \"specorator-mcp\": \"./scripts/specorator-mcp-bin.mjs\" // new\n  },\n  \"files\": [\n    // existing entries...\n    \"mcp/\"   // new\n  ],\n  \"scripts\": {\n    // existing scripts...\n    \"mcp:server\": \"tsx mcp/src/index.ts\"   // dev convenience\n  },\n  \"dependencies\": {\n    \"tsx\": \"^4.20.6\",                          // existing\n    \"@modelcontextprotocol/sdk\": \"^1.x\",       // new\n    \"zod\": \"^3.x\",                             // new\n    \"gray-matter\": \"^4.x\",                     // new (or reuse existing yaml dep)\n    \"fast-glob\": \"^3.x\",                       // new\n    \"execa\": \"^9.x\"                            // new\n  }\n}\n```\n\n`vitest` and `typescript` are already in `devDependencies` — no additions needed for testing.\n\n### `.mcp.json` at project root (checked in, auto-loaded by Claude Code)\n\n```json\n{\n  \"mcpServers\": {\n    \"specorator\": {\n      \"type\": \"stdio\",\n      \"command\": \"specorator-mcp\",\n      \"env\": {\n        \"SPECORATOR_ROOT\": \".\"\n      }\n    }\n  }\n}\n```\n\nWhen running directly from the repo without installing globally:\n```json\n{\n  \"mcpServers\": {\n    \"specorator\": {\n      \"type\": \"stdio\",\n      \"command\": \"node\",\n      \"args\": [\"--import=tsx/esm\", \"mcp/src/index.ts\"],\n      \"env\": { \"SPECORATOR_ROOT\": \".\" }\n    }\n  }\n}\n```\n\n---\n\n## Architectural Overview\n\n### High-Level Runtime\n\n```\n┌─────────────────────────────────┐\n│ AI Clients                      │\n│ Claude Code · VSCode · Codex    │\n│ Terminal agents · Obsidian      │\n└───────────────┬─────────────────┘\n                │ MCP (stdio)\n┌───────────────▼─────────────────┐\n│   Specorator MCP Server v1      │\n│   (inside @luis85/agentic-wf)   │\n├─────────────────────────────────┤\n│ Tool Registry   Skill Registry  │\n│ Spec Registry   Template Engine │\n│ Command Registry                │\n└───────────────┬─────────────────┘\n                │\n┌───────────────▼─────────────────┐\n│ Same repo filesystem            │\n│ .claude/ · specs/ · templates/  │\n│ scripts/ · memory/ · docs/      │\n└─────────────────────────────────┘\n```\n\n### Four-Layer Clean Architecture\n\n```\nMCP Protocol Layer       exposes tools / resources / prompts\nApplication Layer        Specorator use cases: list skills, read state, run checks\nDomain Layer             Workflow, Stage, Skill, Command, Template, Spec, Gate\nInfrastructure Layer     Markdown filesystem, frontmatter parser, npm script runner\n```\n\n### Future subsystems (post-v1)\n\n| Subsystem | Phase |\n|---|---|\n| Memory Index | 4 — semantic search over `.claude/memory/` and `memory/` markdown |\n| Workflow Engine | 5 — multi-step orchestration, stage transitions |\n| Template Engine (full) | 3 — render + validate, not just list |\n| Event Bus | 6 — typed lifecycle events, workflow subscriptions |\n\n---\n\n## The Key Benefit: Structured Capability Discovery\n\nThe biggest benefit is not tool calling. It is structured capability discovery.\n\nWithout MCP, agents need to remember where files are, how scripts work, naming conventions, workflow sequences, and markdown schemas.\n\n**With MCP, agents ask dynamically:**\n\n> *What skills exist for requirements generation?*\n\nThe MCP server responds from the registry — no hardcoded paths, no manual instructions, no bespoke per-agent prompts.\n\n```json\n[\n  {\n    \"name\": \"pm\",\n    \"description\": \"Stage 3 — Produces requirements.md with EARS-formatted functional requirements\",\n    \"domain\": \"requirements\",\n    \"capabilities\": [\"ears-notation\", \"functional-requirements\", \"nfrs\"],\n    \"inputs\": [\"research.md\", \"idea.md\"]\n  }\n]\n```\n\n---\n\n## How Specorator's Primitives Map to MCP\n\n### Markdown → Persistent Semantic State\nThe MCP server indexes, validates, and exposes these as Resources:\n```\nspecs/<slug>/workflow-state.md   → Workflow state resource\nspecs/<slug>/spec.md             → Specification resource\n.claude/memory/*.md              → Memory resources\ndocs/adr/*.md                    → Decision resources\n```\n\n### Frontmatter → Dynamic Tool Registration\nStructured SKILL.md frontmatter drives **automatic skill discovery at server startup** — no hardcoded registration:\n\n```yaml\n---\ntype: Skill\ndomain: Requirements\ncapabilities:\n  - ears-notation\n  - requirements-generation\nentrypoint: scripts/generate-requirements.ts\ninputs:\n  - hypothesis: string\noutputs:\n  - requirements.md\n---\n```\n\nThe server reads this, builds the inputSchema, and registers the skill as a discoverable MCP tool.\n\n### Skills → Discoverable AI-Operable Capabilities\n`.claude/skills/*/SKILL.md` files already carry prompt strategy, execution strategy, constraints, and outputs. They need a standardized frontmatter schema and a skill-discovery endpoint to become fully MCP-operable.\n\n### Commands → Deterministic MCP Tools\nEvery `/spec:*`, `/discovery:*`, and `/quality:*` command maps to a deterministic MCP tool backed by the existing TypeScript scripts.\n\n### Templates → Output Contracts\nFiles in `templates/` exposed as discoverable and renderable contracts — not static files to locate manually.\n\n### Memory → Contextual Grounding (Phase 4)\n`.claude/memory/` and `memory/` markdown is already structured. Phase 4 makes it searchable and injectable without any file reorganisation.\n\n---\n\n## v1 MCP Surface\n\n### Tools\n\n| Tool | Description |\n|---|---|\n| `specorator.list_capabilities` | Return all registered tools, resources, and prompts with descriptions |\n| `specorator.list_commands` | List all workflow commands from `.claude/commands/` |\n| `specorator.list_skills` | List all skills from `.claude/skills/` with domain and capability tags |\n| `specorator.list_templates` | List available templates from `templates/` |\n| `specorator.list_specs` | List all feature slugs with current stage and status |\n| `specorator.read_resource` | Read any named resource by URI |\n| `specorator.get_workflow_state` | Return full workflow-state.md for a feature slug |\n| `specorator.get_next_stage` | Return the recommended next stage and its prerequisites for a feature |\n| `specorator.create_feature_workspace` | Create `specs/<slug>/` folder and `workflow-state.md` skeleton |\n| `specorator.render_template` | Render a named template with provided variables |\n| `specorator.run_check` | Run an allowlisted npm script check by name |\n| `specorator.run_verify` | Run the full `npm run verify` gate |\n\n**Security contract:** `run_check` accepts only names from the server-side allowlist. No free-form command execution.\n\n### Resources\n\n| URI | Description |\n|---|---|\n| `specorator://commands` | Index of all workflow commands |\n| `specorator://skills` | Index of all skills with metadata |\n| `specorator://templates` | Index of available templates |\n| `specorator://workflow` | 11-stage lifecycle definition with gate criteria |\n| `specorator://memory/constitution` | `memory/constitution.md` — governing principles |\n| `specorator://specs` | Index of all feature slugs with stage and status |\n| `specorator://specs/{slug}/state` | `workflow-state.md` for a feature |\n| `specorator://specs/{slug}/artifacts/{name}` | Any named artifact for a feature |\n| `specorator://quality/checks` | Available quality check scripts and their descriptions |\n\n### Prompts\n\n| Prompt | Description |\n|---|---|\n| `specorator/start-feature` | Guided prompt for starting a new feature |\n| `specorator/advance-stage` | Stage-advancement prompt with gate pre-check |\n| `specorator/gate-review` | Quality gate review for the current stage |\n| `specorator/discover-skills` | Discover available skills for a given domain |\n\n---\n\n## Folder Structure\n\n```\nmcp/\n└── src/\n    ├── index.ts               # entry: connects server to StdioServerTransport\n    ├── server.ts              # McpServer instantiation + tool/resource/prompt registration\n    ├── config.ts              # SPECORATOR_ROOT resolution, env config\n    ├── registry/\n    │   ├── command-registry.ts    # scans .claude/commands/, parses frontmatter\n    │   ├── skill-registry.ts      # scans .claude/skills/, parses frontmatter\n    │   ├── template-registry.ts   # scans templates/, parses frontmatter\n    │   └── spec-registry.ts       # scans specs/*/workflow-state.md\n    ├── resources/\n    │   └── resource-provider.ts   # resolves specorator:// URIs to markdown content\n    ├── tools/\n    │   ├── list-capabilities.ts\n    │   ├── workflow-state.ts      # get_workflow_state, get_next_stage\n    │   ├── render-template.ts\n    │   └── run-check.ts           # run_check, run_verify with allowlist\n    ├── execution/\n    │   ├── script-runner.ts       # wraps execa, captures stdout/stderr\n    │   └── allowlist.ts           # ALLOWED_SCRIPTS constant\n    └── markdown/\n        ├── frontmatter.ts         # gray-matter wrapper with Zod validation\n        └── markdown-reader.ts     # fast-glob file discovery\n\nscripts/\n└── specorator-mcp-bin.mjs     # bin wrapper (same pattern as specorator-bin.mjs)\n\ntests/\n└── mcp/                       # Vitest tests (vitest already in devDependencies)\n    ├── registry.test.ts\n    ├── workflow-state.test.ts\n    └── run-check.test.ts\n```\n\n---\n\n## Implementation Path\n\n### Step 1 — Add dependencies and wire entry point\n\n```bash\nnpm install @modelcontextprotocol/sdk zod gray-matter fast-glob execa\n```\n\nAdd `specorator-mcp` bin to `package.json`. Create `scripts/specorator-mcp-bin.mjs` following the same pattern as `scripts/specorator-bin.mjs`. Wire `mcp/src/index.ts` → `mcp/src/server.ts` → `StdioServerTransport`. Confirm the server starts and responds to `initialize`.\n\n### Step 2 — Build read-only discovery (lowest risk, highest value)\n\nImplement using the existing repo structure:\n- `specorator.list_commands` — `fast-glob(\".claude/commands/**/*.md\")` + frontmatter parse\n- `specorator.list_skills` — `fast-glob(\".claude/skills/**/*.md\")` + frontmatter parse\n- `specorator.list_templates` — `fast-glob(\"templates/*.md\")` + frontmatter parse\n- `specorator.list_specs` — `fast-glob(\"specs/*/workflow-state.md\")` + parse YAML header\n- `specorator.read_resource` — resolve `specorator://` URIs to file content\n\nZero side-effects. Gives immediate value on day one.\n\n### Step 3 — Add workflow awareness\n\nParse `specs/<slug>/workflow-state.md` (YAML frontmatter already machine-readable), `docs/specorator.md`, and `memory/constitution.md`:\n- `specorator.get_workflow_state`\n- `specorator.get_next_stage`\n- `specorator.create_feature_workspace` — writes only `workflow-state.md` skeleton\n\n### Step 4 — Add allowlisted script execution\n\n```typescript\n// mcp/src/execution/allowlist.ts\nexport const ALLOWED_SCRIPTS = [\n  \"doctor\",\n  \"verify\",\n  \"check:fast\",\n  \"check:content\",\n  \"check:workflow\",\n  \"check:frontmatter\",\n  \"check:traceability\",\n  \"quality:metrics\",\n] as const;\n```\n\n`run_check` validates the name against this list before invoking `execa(\"npm\", [\"run\", name])`. Hard rejection on any name not in the list — no fallthrough.\n\n### Step 5 — Add template rendering\n\n`specorator.render_template` reads from `templates/`, substitutes provided variables, returns rendered markdown. Agents use this to produce starter artifacts instead of improvising file structures.\n\n---\n\n## Minimal Server Stub\n\n```typescript\n// mcp/src/index.ts\nimport { McpServer } from \"@modelcontextprotocol/sdk/server/mcp.js\";\nimport { StdioServerTransport } from \"@modelcontextprotocol/sdk/server/stdio.js\";\nimport { z } from \"zod\";\nimport { execa } from \"execa\";\nimport { ALLOWED_SCRIPTS } from \"./execution/allowlist.js\";\n\nconst server = new McpServer({ name: \"specorator-mcp\", version: \"0.1.0\" });\n\nserver.registerTool(\n  \"specorator.run_verify\",\n  {\n    title: \"Run Specorator verification\",\n    description: \"Runs npm run verify in the Specorator repository.\",\n    inputSchema: z.object({}),\n  },\n  async () => {\n    const result = await execa(\"npm\", [\"run\", \"verify\"], {\n      cwd: process.env.SPECORATOR_ROOT ?? process.cwd(),\n      reject: false,\n    });\n    return {\n      content: [{ type: \"text\", text: result.stdout + \"\\n\" + result.stderr }],\n    };\n  }\n);\n\nconst transport = new StdioServerTransport();\nawait server.connect(transport);\n```\n\n> Never use `console.log` in a stdio server — it corrupts JSON-RPC. Use `console.error` for all server-side logging.\n\n---\n\n## Security Rule\n\n> Read broadly. Write narrowly. Execute only allowlisted scripts. Require human approval for destructive actions. Never expose arbitrary bash.\n\n- All tool inputs validated against Zod schemas before any filesystem touch\n- `run_check` rejects at the TypeScript level any name not in `ALLOWED_SCRIPTS`\n- Read-only tools need no confirmation gate\n- `create_feature_workspace` surfaces approval intent in its description\n- All tool invocations logged to `console.error` with timestamp, tool name, and inputs\n\n---\n\n## v1 Acceptance Criteria\n\n```\n[ ] specorator-mcp bin entry added to package.json\n[ ] mcp/ directory added to package.json files\n[ ] .mcp.json checked in at project root\n[ ] Claude/Codex/VSCode agent can list Specorator capabilities\n[ ] Agent can read workflow docs and memory via specorator:// resources\n[ ] Agent can inspect specs/<feature>/workflow-state.md\n[ ] Agent can identify the recommended next stage\n[ ] Agent can render a template into a proposed artifact\n[ ] Agent can run npm run verify through specorator.run_verify\n[ ] run_check rejects any script name not in ALLOWED_SCRIPTS\n[ ] All tools have Vitest unit tests under tests/mcp/\n[ ] No arbitrary filesystem writes outside specs/<slug>/\n[ ] No arbitrary shell execution\n[ ] Server starts cleanly via npx @luis85/agentic-workflow (specorator-mcp bin)\n```\n\n---\n\n## Future Phases (Post-v1)\n\n| Phase | Scope | Value |\n|---|---|---|\n| **2 — Skill registry** | Standardize SKILL.md frontmatter schema + `specorator.skill_describe`, `specorator.skill_execute` | Dynamic skill invocation; agents stop needing bespoke instructions |\n| **3 — Mutation tools** | `specorator.workflow_advance`, `specorator.artifact_validate`, gate criteria in JSON | Full lifecycle progression via MCP |\n| **4 — Memory Index** | `specorator.memory_load`, `specorator.memory_search`, `specorator.context_load` + minisearch | Persistent contextual grounding across sessions and agents |\n| **5 — Template engine (full)** | `specorator.template_validate`, output contract enforcement | Consistent artifact structure enforced at creation time |\n| **6 — Event bus** | Typed events (`stage.advanced`, `quality.failed`), `specorator.event_emit`, subscriptions | Event-driven multi-agent coordination without polling |\n| **7 — Remote transport** | Streamable HTTP + OAuth 2.1 | Multi-user / hosted; CI integration; webhook-triggered gate checks |\n\n---\n\n## Eight North Star Scenarios\n\nThese describe the system at full maturity, not v1 deliverables.\n\n1. **Unified agent runtime** — Claude, Codex, VSCode all share skills, memory, workflows, templates. Zero duplication.\n2. **Skill discovery** — Agent asks \"What can I do for analytics?\" — server responds from registry.\n3. **Context injection** — Agent requests full project context for a slug; server assembles state + architecture + decisions.\n4. **Workflow orchestration** — Agent triggers `start-prd-workflow`; MCP chains research → PRD → validation → backlog → commit.\n5. **Governance enforcement** — MCP validates frontmatter schemas, naming conventions, and state-transition rules consistently across all agents.\n6. **Agent specialization** — Research, PRD, Architecture, QA agents consume the same runtime with role-specific capability subsets.\n7. **Event-driven runtime** — `prd.created`, `stage.advanced`, `quality.failed` trigger subscribed workflows automatically.\n8. **Obsidian integration** — The vault becomes executable; skills in Obsidian delegate to the same MCP backend as Claude Code.\n\n---\n\n## Technical Stack\n\n| Layer | Technology | Status |\n|---|---|---|\n| **Storage** | Markdown + YAML frontmatter + JSON schemas | Existing |\n| **Runtime** | Node.js + TypeScript strict mode | Existing |\n| **Testing** | `vitest` | Already in devDependencies |\n| **Type-checking** | `typescript` | Already in devDependencies |\n| **MCP SDK** | `@modelcontextprotocol/sdk` | New dependency |\n| **Input validation** | `zod` | New dependency |\n| **Frontmatter parsing** | `gray-matter` (or existing `yaml` dep) | New dependency |\n| **File discovery** | `fast-glob` | New dependency |\n| **Script execution** | `execa` | New dependency |\n| **Markdown processing** | `unified` / `remark` | Phase 4+ |\n| **Search** | `minisearch` (v1) → `sqlite-vss` (later) | Phase 4 |\n| **Workflow state** | `eventemitter3` / `xstate` | Phase 6 |\n\n---\n\n## Reference Implementations\n\n| Project | Tools | Notable patterns |\n|---|---|---|\n| [spec-workflow-mcp (Pimzino)](https://github.com/Pimzino/spec-workflow-mcp) | Spec create/list, task execute, approve, bug report | Web dashboard, Docker, i18n, rate limiting, audit logs |\n| [specflow (lbruton)](https://github.com/lbruton/specflow) | Similar 3-stage pipeline | Real-time dashboard |\n| [mcp-server-spec-driven-development (formulahendry)](https://github.com/formulahendry/mcp-server-spec-driven-development) | `generate-requirements`, `generate-design`, `generate-code` | EARS format, published to npm |\n\nSpecorator's differentiator: all three wrap simple 3-stage pipelines. This server wraps a live 11-stage methodology with quality gates, EARS requirements, ADR traceability, and (post-v1) skill discovery, memory indexing, and event-driven orchestration. The server is the access layer; the methodology is the product.\n\n---\n\n## Open Questions\n\n1. **Frontmatter schema for skills:** Standardize `SKILL.md` frontmatter as a v1 prerequisite, or discover skills heuristically from existing structure first?\n2. **`get_next_stage` logic:** Parse `docs/specorator.md` for stage ordering, or maintain a `stages.json` manifest?\n3. **`gray-matter` vs `yaml`:** The `yaml` package is already in devDependencies — sufficient for frontmatter parsing, or is `gray-matter`'s markdown+YAML split worth the extra dependency?\n4. **`create_feature_workspace` guard:** Reject if slug already exists, or return existing state (idempotent upsert)?\n5. **Obsidian parity:** Should the MCP server also back the Specorator Obsidian plugin as a single runtime for both surfaces?\n\n---\n\n## The Convergence\n\n> You are not building \"an AI integration.\" You are building a **semantic operating system for knowledge work.**\n>\n> MCP is the protocol layer. Markdown is the persistence layer. TypeScript is the execution layer. Agents are interchangeable operators.\n\nThe MCP server is the binding layer. v1 is the foundation.\n\n---\n\n## Sources\n\n- [specorator-ecosystem#31 — Competitive research](https://github.com/Luis85/specorator-ecosystem/issues/31)\n- [Model Context Protocol — Build a server](https://modelcontextprotocol.io/docs/develop/build-server)\n- [MCP TypeScript SDK](https://github.com/modelcontextprotocol/typescript-sdk)\n- [Claude Code MCP integration docs](https://code.claude.com/docs/en/mcp)\n- [MCP Developer Guide 2026 (Lushbinary)](https://lushbinary.com/blog/mcp-model-context-protocol-developer-guide-2026/)\n- [MCP Primitives — Tools, Resources, Prompts (DEV)](https://dev.to/aws-heroes/mcp-prompts-and-resources-the-primitives-youre-not-using-3oo1)\n- [spec-workflow-mcp reference implementation](https://github.com/Pimzino/spec-workflow-mcp)\n- [mcp-server-spec-driven-development reference implementation](https://github.com/formulahendry/mcp-server-spec-driven-development)\n- [Build MCP Server with TypeScript: Complete Tutorial 2026](https://mcpize.com/blog/mcp-server-typescript)",
    "closed_by": null,
    "reactions": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/316/reactions",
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
    "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/316/timeline",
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
    "state_reason": null,
    "pinned_comment": null
  },
  "comments": [
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/comments/4390456484",
      "html_url": "https://github.com/Luis85/agentic-workflow/issues/316#issuecomment-4390456484",
      "issue_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/316",
      "id": 4390456484,
      "node_id": "IC_kwDOSNUxQM8AAAABBbEMpA",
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
      "created_at": "2026-05-06T17:26:45Z",
      "updated_at": "2026-05-06T17:26:45Z",
      "body": "**Depends on:** #317 (Plugin architecture — slicing, grouping, and organization strategy)\n\nPhase 2 of this issue (Skill registry — dynamic capability registration) reads `plugins/*/schema.json` to register MCP tools at server startup. That schema standard must be defined and the plugin groups populated before the MCP server can implement dynamic discovery.\n\n**Unblock order:**\n1. #317 → Define manifest standard + `schema.json` format (ADR + proof-of-concept manifests)\n2. #317 → Populate `plugins/` directory with 12 plugin groups\n3. This issue → MCP server reads `plugins/*/schema.json` and registers as MCP tools\n\n---\n_Generated by [Claude Code](https://claude.ai/code)_",
      "author_association": "OWNER",
      "pin": null,
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/comments/4390456484/reactions",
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
      "id": 25229303944,
      "node_id": "LE_lADOSNUxQM8AAAABBdfNEc8AAAAF38igiA",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25229303944",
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
      "created_at": "2026-05-06T17:26:41Z",
      "label": {
        "name": "architecture",
        "color": "ededed"
      },
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/316",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/316/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/316/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/316/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/issues/316",
        "id": 4392996113,
        "node_id": "I_kwDOSNUxQM8AAAABBdfNEQ",
        "number": 316,
        "title": "feat: Add Specorator MCP Server v1 — capability broker for workflow discovery and safe local execution",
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
            "id": 10796282344,
            "node_id": "LA_kwDOSNUxQM8AAAACg4Ix6A",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/enhancement",
            "name": "enhancement",
            "color": "a2eeef",
            "default": true,
            "description": "New feature or request"
          },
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
            "id": 10880931660,
            "node_id": "LA_kwDOSNUxQM8AAAACiI3XTA",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/research",
            "name": "research",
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
        "state": "open",
        "locked": false,
        "assignees": [],
        "milestone": null,
        "comments": 1,
        "created_at": "2026-05-06T16:42:28Z",
        "updated_at": "2026-05-06T17:26:45Z",
        "closed_at": null,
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
        "body": "> **Context:** Follows competitive research in [specorator-ecosystem#31](https://github.com/Luis85/specorator-ecosystem/issues/31), which identifies an MCP server as the highest-priority strategic action. Two rounds of architectural analysis have shaped this issue: a vision layer (what the server becomes) and a v1 scoping layer (what ships first and why). Both are captured here.\n\n---\n\n## North Star: The Semantic OS Vision\n\nSpecorator already contains all the ingredients of an agentic operating system:\n\n| Ingredient | Current role | Ideal role |\n|---|---|---|\n| Markdown files | Documentation | Persistent semantic state — entities, artifacts, memory |\n| YAML frontmatter | Metadata | Lightweight DB schema + dynamic tool registration |\n| TypeScript scripts | Automation | Deterministic execution layer |\n| Skills & commands | Reusable how-tos | Discoverable AI-operable capabilities |\n| Local agents (Claude, Codex, VSCode) | Separate consumers | Interchangeable operators on shared capabilities |\n| Obsidian/vault | Note surface | Executable, queryable knowledge graph |\n| Event-driven thinking | Workflow pattern | Typed event bus + orchestration runtime |\n\nRight now those pieces are loosely connected, duplicated across agents, manually discoverable, inconsistently executed, and hard to govern. An MCP server is the binding layer that makes them composable.\n\nWithout MCP:\n```\nAgent → prompt engineering → manual scripts → hardcoded paths → duplicated logic\n```\n\nWith the Specorator MCP Server:\n```\nAgent → MCP Server → skills / templates / memory / scripts / workflows / commands / execution runtime\n```\n\n---\n\n## Core Design Principle: Capability Broker First\n\n> **Do not make the MCP server the workflow brain. Make it the capability broker.**\n\nThe agents still reason. The MCP server provides trusted context, allowed actions, workflow state, templates, validation, and deterministic checks. Orchestration comes later.\n\nThis principle governs every v1 decision:\n- Read broadly, write narrowly, execute only allowlisted scripts\n- No autonomous background loops in v1\n- No remote server in v1\n- No GitHub write automation in v1\n- No full workflow engine in v1\n- No uncontrolled shell execution — ever\n\n---\n\n## v1 Scope\n\n**Location:** `mcp/` directory in the existing `@luis85/agentic-workflow` repo — no separate package, no workspace split. The MCP server ships as part of the same npm package with a new `specorator-mcp` bin entry alongside the existing `specorator` bin.\n\n**v1 Goal:** Make Specorator discoverable, queryable, and safely executable by multiple local agents — Claude Code, Codex CLI, VSCode agents, terminal runtimes — through one standardized interface.\n\n**Not in v1:** no event bus, no memory index, no workflow engine, no remote transport, no GitHub API wrapping.\n\n---\n\n## Package Integration\n\n### `package.json` additions\n\n```jsonc\n{\n  \"bin\": {\n    \"specorator\":     \"./scripts/specorator-bin.mjs\",   // existing\n    \"specorator-mcp\": \"./scripts/specorator-mcp-bin.mjs\" // new\n  },\n  \"files\": [\n    // existing entries...\n    \"mcp/\"   // new\n  ],\n  \"scripts\": {\n    // existing scripts...\n    \"mcp:server\": \"tsx mcp/src/index.ts\"   // dev convenience\n  },\n  \"dependencies\": {\n    \"tsx\": \"^4.20.6\",                          // existing\n    \"@modelcontextprotocol/sdk\": \"^1.x\",       // new\n    \"zod\": \"^3.x\",                             // new\n    \"gray-matter\": \"^4.x\",                     // new (or reuse existing yaml dep)\n    \"fast-glob\": \"^3.x\",                       // new\n    \"execa\": \"^9.x\"                            // new\n  }\n}\n```\n\n`vitest` and `typescript` are already in `devDependencies` — no additions needed for testing.\n\n### `.mcp.json` at project root (checked in, auto-loaded by Claude Code)\n\n```json\n{\n  \"mcpServers\": {\n    \"specorator\": {\n      \"type\": \"stdio\",\n      \"command\": \"specorator-mcp\",\n      \"env\": {\n        \"SPECORATOR_ROOT\": \".\"\n      }\n    }\n  }\n}\n```\n\nWhen running directly from the repo without installing globally:\n```json\n{\n  \"mcpServers\": {\n    \"specorator\": {\n      \"type\": \"stdio\",\n      \"command\": \"node\",\n      \"args\": [\"--import=tsx/esm\", \"mcp/src/index.ts\"],\n      \"env\": { \"SPECORATOR_ROOT\": \".\" }\n    }\n  }\n}\n```\n\n---\n\n## Architectural Overview\n\n### High-Level Runtime\n\n```\n┌─────────────────────────────────┐\n│ AI Clients                      │\n│ Claude Code · VSCode · Codex    │\n│ Terminal agents · Obsidian      │\n└───────────────┬─────────────────┘\n                │ MCP (stdio)\n┌───────────────▼─────────────────┐\n│   Specorator MCP Server v1      │\n│   (inside @luis85/agentic-wf)   │\n├─────────────────────────────────┤\n│ Tool Registry   Skill Registry  │\n│ Spec Registry   Template Engine │\n│ Command Registry                │\n└───────────────┬─────────────────┘\n                │\n┌───────────────▼─────────────────┐\n│ Same repo filesystem            │\n│ .claude/ · specs/ · templates/  │\n│ scripts/ · memory/ · docs/      │\n└─────────────────────────────────┘\n```\n\n### Four-Layer Clean Architecture\n\n```\nMCP Protocol Layer       exposes tools / resources / prompts\nApplication Layer        Specorator use cases: list skills, read state, run checks\nDomain Layer             Workflow, Stage, Skill, Command, Template, Spec, Gate\nInfrastructure Layer     Markdown filesystem, frontmatter parser, npm script runner\n```\n\n### Future subsystems (post-v1)\n\n| Subsystem | Phase |\n|---|---|\n| Memory Index | 4 — semantic search over `.claude/memory/` and `memory/` markdown |\n| Workflow Engine | 5 — multi-step orchestration, stage transitions |\n| Template Engine (full) | 3 — render + validate, not just list |\n| Event Bus | 6 — typed lifecycle events, workflow subscriptions |\n\n---\n\n## The Key Benefit: Structured Capability Discovery\n\nThe biggest benefit is not tool calling. It is structured capability discovery.\n\nWithout MCP, agents need to remember where files are, how scripts work, naming conventions, workflow sequences, and markdown schemas.\n\n**With MCP, agents ask dynamically:**\n\n> *What skills exist for requirements generation?*\n\nThe MCP server responds from the registry — no hardcoded paths, no manual instructions, no bespoke per-agent prompts.\n\n```json\n[\n  {\n    \"name\": \"pm\",\n    \"description\": \"Stage 3 — Produces requirements.md with EARS-formatted functional requirements\",\n    \"domain\": \"requirements\",\n    \"capabilities\": [\"ears-notation\", \"functional-requirements\", \"nfrs\"],\n    \"inputs\": [\"research.md\", \"idea.md\"]\n  }\n]\n```\n\n---\n\n## How Specorator's Primitives Map to MCP\n\n### Markdown → Persistent Semantic State\nThe MCP server indexes, validates, and exposes these as Resources:\n```\nspecs/<slug>/workflow-state.md   → Workflow state resource\nspecs/<slug>/spec.md             → Specification resource\n.claude/memory/*.md              → Memory resources\ndocs/adr/*.md                    → Decision resources\n```\n\n### Frontmatter → Dynamic Tool Registration\nStructured SKILL.md frontmatter drives **automatic skill discovery at server startup** — no hardcoded registration:\n\n```yaml\n---\ntype: Skill\ndomain: Requirements\ncapabilities:\n  - ears-notation\n  - requirements-generation\nentrypoint: scripts/generate-requirements.ts\ninputs:\n  - hypothesis: string\noutputs:\n  - requirements.md\n---\n```\n\nThe server reads this, builds the inputSchema, and registers the skill as a discoverable MCP tool.\n\n### Skills → Discoverable AI-Operable Capabilities\n`.claude/skills/*/SKILL.md` files already carry prompt strategy, execution strategy, constraints, and outputs. They need a standardized frontmatter schema and a skill-discovery endpoint to become fully MCP-operable.\n\n### Commands → Deterministic MCP Tools\nEvery `/spec:*`, `/discovery:*`, and `/quality:*` command maps to a deterministic MCP tool backed by the existing TypeScript scripts.\n\n### Templates → Output Contracts\nFiles in `templates/` exposed as discoverable and renderable contracts — not static files to locate manually.\n\n### Memory → Contextual Grounding (Phase 4)\n`.claude/memory/` and `memory/` markdown is already structured. Phase 4 makes it searchable and injectable without any file reorganisation.\n\n---\n\n## v1 MCP Surface\n\n### Tools\n\n| Tool | Description |\n|---|---|\n| `specorator.list_capabilities` | Return all registered tools, resources, and prompts with descriptions |\n| `specorator.list_commands` | List all workflow commands from `.claude/commands/` |\n| `specorator.list_skills` | List all skills from `.claude/skills/` with domain and capability tags |\n| `specorator.list_templates` | List available templates from `templates/` |\n| `specorator.list_specs` | List all feature slugs with current stage and status |\n| `specorator.read_resource` | Read any named resource by URI |\n| `specorator.get_workflow_state` | Return full workflow-state.md for a feature slug |\n| `specorator.get_next_stage` | Return the recommended next stage and its prerequisites for a feature |\n| `specorator.create_feature_workspace` | Create `specs/<slug>/` folder and `workflow-state.md` skeleton |\n| `specorator.render_template` | Render a named template with provided variables |\n| `specorator.run_check` | Run an allowlisted npm script check by name |\n| `specorator.run_verify` | Run the full `npm run verify` gate |\n\n**Security contract:** `run_check` accepts only names from the server-side allowlist. No free-form command execution.\n\n### Resources\n\n| URI | Description |\n|---|---|\n| `specorator://commands` | Index of all workflow commands |\n| `specorator://skills` | Index of all skills with metadata |\n| `specorator://templates` | Index of available templates |\n| `specorator://workflow` | 11-stage lifecycle definition with gate criteria |\n| `specorator://memory/constitution` | `memory/constitution.md` — governing principles |\n| `specorator://specs` | Index of all feature slugs with stage and status |\n| `specorator://specs/{slug}/state` | `workflow-state.md` for a feature |\n| `specorator://specs/{slug}/artifacts/{name}` | Any named artifact for a feature |\n| `specorator://quality/checks` | Available quality check scripts and their descriptions |\n\n### Prompts\n\n| Prompt | Description |\n|---|---|\n| `specorator/start-feature` | Guided prompt for starting a new feature |\n| `specorator/advance-stage` | Stage-advancement prompt with gate pre-check |\n| `specorator/gate-review` | Quality gate review for the current stage |\n| `specorator/discover-skills` | Discover available skills for a given domain |\n\n---\n\n## Folder Structure\n\n```\nmcp/\n└── src/\n    ├── index.ts               # entry: connects server to StdioServerTransport\n    ├── server.ts              # McpServer instantiation + tool/resource/prompt registration\n    ├── config.ts              # SPECORATOR_ROOT resolution, env config\n    ├── registry/\n    │   ├── command-registry.ts    # scans .claude/commands/, parses frontmatter\n    │   ├── skill-registry.ts      # scans .claude/skills/, parses frontmatter\n    │   ├── template-registry.ts   # scans templates/, parses frontmatter\n    │   └── spec-registry.ts       # scans specs/*/workflow-state.md\n    ├── resources/\n    │   └── resource-provider.ts   # resolves specorator:// URIs to markdown content\n    ├── tools/\n    │   ├── list-capabilities.ts\n    │   ├── workflow-state.ts      # get_workflow_state, get_next_stage\n    │   ├── render-template.ts\n    │   └── run-check.ts           # run_check, run_verify with allowlist\n    ├── execution/\n    │   ├── script-runner.ts       # wraps execa, captures stdout/stderr\n    │   └── allowlist.ts           # ALLOWED_SCRIPTS constant\n    └── markdown/\n        ├── frontmatter.ts         # gray-matter wrapper with Zod validation\n        └── markdown-reader.ts     # fast-glob file discovery\n\nscripts/\n└── specorator-mcp-bin.mjs     # bin wrapper (same pattern as specorator-bin.mjs)\n\ntests/\n└── mcp/                       # Vitest tests (vitest already in devDependencies)\n    ├── registry.test.ts\n    ├── workflow-state.test.ts\n    └── run-check.test.ts\n```\n\n---\n\n## Implementation Path\n\n### Step 1 — Add dependencies and wire entry point\n\n```bash\nnpm install @modelcontextprotocol/sdk zod gray-matter fast-glob execa\n```\n\nAdd `specorator-mcp` bin to `package.json`. Create `scripts/specorator-mcp-bin.mjs` following the same pattern as `scripts/specorator-bin.mjs`. Wire `mcp/src/index.ts` → `mcp/src/server.ts` → `StdioServerTransport`. Confirm the server starts and responds to `initialize`.\n\n### Step 2 — Build read-only discovery (lowest risk, highest value)\n\nImplement using the existing repo structure:\n- `specorator.list_commands` — `fast-glob(\".claude/commands/**/*.md\")` + frontmatter parse\n- `specorator.list_skills` — `fast-glob(\".claude/skills/**/*.md\")` + frontmatter parse\n- `specorator.list_templates` — `fast-glob(\"templates/*.md\")` + frontmatter parse\n- `specorator.list_specs` — `fast-glob(\"specs/*/workflow-state.md\")` + parse YAML header\n- `specorator.read_resource` — resolve `specorator://` URIs to file content\n\nZero side-effects. Gives immediate value on day one.\n\n### Step 3 — Add workflow awareness\n\nParse `specs/<slug>/workflow-state.md` (YAML frontmatter already machine-readable), `docs/specorator.md`, and `memory/constitution.md`:\n- `specorator.get_workflow_state`\n- `specorator.get_next_stage`\n- `specorator.create_feature_workspace` — writes only `workflow-state.md` skeleton\n\n### Step 4 — Add allowlisted script execution\n\n```typescript\n// mcp/src/execution/allowlist.ts\nexport const ALLOWED_SCRIPTS = [\n  \"doctor\",\n  \"verify\",\n  \"check:fast\",\n  \"check:content\",\n  \"check:workflow\",\n  \"check:frontmatter\",\n  \"check:traceability\",\n  \"quality:metrics\",\n] as const;\n```\n\n`run_check` validates the name against this list before invoking `execa(\"npm\", [\"run\", name])`. Hard rejection on any name not in the list — no fallthrough.\n\n### Step 5 — Add template rendering\n\n`specorator.render_template` reads from `templates/`, substitutes provided variables, returns rendered markdown. Agents use this to produce starter artifacts instead of improvising file structures.\n\n---\n\n## Minimal Server Stub\n\n```typescript\n// mcp/src/index.ts\nimport { McpServer } from \"@modelcontextprotocol/sdk/server/mcp.js\";\nimport { StdioServerTransport } from \"@modelcontextprotocol/sdk/server/stdio.js\";\nimport { z } from \"zod\";\nimport { execa } from \"execa\";\nimport { ALLOWED_SCRIPTS } from \"./execution/allowlist.js\";\n\nconst server = new McpServer({ name: \"specorator-mcp\", version: \"0.1.0\" });\n\nserver.registerTool(\n  \"specorator.run_verify\",\n  {\n    title: \"Run Specorator verification\",\n    description: \"Runs npm run verify in the Specorator repository.\",\n    inputSchema: z.object({}),\n  },\n  async () => {\n    const result = await execa(\"npm\", [\"run\", \"verify\"], {\n      cwd: process.env.SPECORATOR_ROOT ?? process.cwd(),\n      reject: false,\n    });\n    return {\n      content: [{ type: \"text\", text: result.stdout + \"\\n\" + result.stderr }],\n    };\n  }\n);\n\nconst transport = new StdioServerTransport();\nawait server.connect(transport);\n```\n\n> Never use `console.log` in a stdio server — it corrupts JSON-RPC. Use `console.error` for all server-side logging.\n\n---\n\n## Security Rule\n\n> Read broadly. Write narrowly. Execute only allowlisted scripts. Require human approval for destructive actions. Never expose arbitrary bash.\n\n- All tool inputs validated against Zod schemas before any filesystem touch\n- `run_check` rejects at the TypeScript level any name not in `ALLOWED_SCRIPTS`\n- Read-only tools need no confirmation gate\n- `create_feature_workspace` surfaces approval intent in its description\n- All tool invocations logged to `console.error` with timestamp, tool name, and inputs\n\n---\n\n## v1 Acceptance Criteria\n\n```\n[ ] specorator-mcp bin entry added to package.json\n[ ] mcp/ directory added to package.json files\n[ ] .mcp.json checked in at project root\n[ ] Claude/Codex/VSCode agent can list Specorator capabilities\n[ ] Agent can read workflow docs and memory via specorator:// resources\n[ ] Agent can inspect specs/<feature>/workflow-state.md\n[ ] Agent can identify the recommended next stage\n[ ] Agent can render a template into a proposed artifact\n[ ] Agent can run npm run verify through specorator.run_verify\n[ ] run_check rejects any script name not in ALLOWED_SCRIPTS\n[ ] All tools have Vitest unit tests under tests/mcp/\n[ ] No arbitrary filesystem writes outside specs/<slug>/\n[ ] No arbitrary shell execution\n[ ] Server starts cleanly via npx @luis85/agentic-workflow (specorator-mcp bin)\n```\n\n---\n\n## Future Phases (Post-v1)\n\n| Phase | Scope | Value |\n|---|---|---|\n| **2 — Skill registry** | Standardize SKILL.md frontmatter schema + `specorator.skill_describe`, `specorator.skill_execute` | Dynamic skill invocation; agents stop needing bespoke instructions |\n| **3 — Mutation tools** | `specorator.workflow_advance`, `specorator.artifact_validate`, gate criteria in JSON | Full lifecycle progression via MCP |\n| **4 — Memory Index** | `specorator.memory_load`, `specorator.memory_search`, `specorator.context_load` + minisearch | Persistent contextual grounding across sessions and agents |\n| **5 — Template engine (full)** | `specorator.template_validate`, output contract enforcement | Consistent artifact structure enforced at creation time |\n| **6 — Event bus** | Typed events (`stage.advanced`, `quality.failed`), `specorator.event_emit`, subscriptions | Event-driven multi-agent coordination without polling |\n| **7 — Remote transport** | Streamable HTTP + OAuth 2.1 | Multi-user / hosted; CI integration; webhook-triggered gate checks |\n\n---\n\n## Eight North Star Scenarios\n\nThese describe the system at full maturity, not v1 deliverables.\n\n1. **Unified agent runtime** — Claude, Codex, VSCode all share skills, memory, workflows, templates. Zero duplication.\n2. **Skill discovery** — Agent asks \"What can I do for analytics?\" — server responds from registry.\n3. **Context injection** — Agent requests full project context for a slug; server assembles state + architecture + decisions.\n4. **Workflow orchestration** — Agent triggers `start-prd-workflow`; MCP chains research → PRD → validation → backlog → commit.\n5. **Governance enforcement** — MCP validates frontmatter schemas, naming conventions, and state-transition rules consistently across all agents.\n6. **Agent specialization** — Research, PRD, Architecture, QA agents consume the same runtime with role-specific capability subsets.\n7. **Event-driven runtime** — `prd.created`, `stage.advanced`, `quality.failed` trigger subscribed workflows automatically.\n8. **Obsidian integration** — The vault becomes executable; skills in Obsidian delegate to the same MCP backend as Claude Code.\n\n---\n\n## Technical Stack\n\n| Layer | Technology | Status |\n|---|---|---|\n| **Storage** | Markdown + YAML frontmatter + JSON schemas | Existing |\n| **Runtime** | Node.js + TypeScript strict mode | Existing |\n| **Testing** | `vitest` | Already in devDependencies |\n| **Type-checking** | `typescript` | Already in devDependencies |\n| **MCP SDK** | `@modelcontextprotocol/sdk` | New dependency |\n| **Input validation** | `zod` | New dependency |\n| **Frontmatter parsing** | `gray-matter` (or existing `yaml` dep) | New dependency |\n| **File discovery** | `fast-glob` | New dependency |\n| **Script execution** | `execa` | New dependency |\n| **Markdown processing** | `unified` / `remark` | Phase 4+ |\n| **Search** | `minisearch` (v1) → `sqlite-vss` (later) | Phase 4 |\n| **Workflow state** | `eventemitter3` / `xstate` | Phase 6 |\n\n---\n\n## Reference Implementations\n\n| Project | Tools | Notable patterns |\n|---|---|---|\n| [spec-workflow-mcp (Pimzino)](https://github.com/Pimzino/spec-workflow-mcp) | Spec create/list, task execute, approve, bug report | Web dashboard, Docker, i18n, rate limiting, audit logs |\n| [specflow (lbruton)](https://github.com/lbruton/specflow) | Similar 3-stage pipeline | Real-time dashboard |\n| [mcp-server-spec-driven-development (formulahendry)](https://github.com/formulahendry/mcp-server-spec-driven-development) | `generate-requirements`, `generate-design`, `generate-code` | EARS format, published to npm |\n\nSpecorator's differentiator: all three wrap simple 3-stage pipelines. This server wraps a live 11-stage methodology with quality gates, EARS requirements, ADR traceability, and (post-v1) skill discovery, memory indexing, and event-driven orchestration. The server is the access layer; the methodology is the product.\n\n---\n\n## Open Questions\n\n1. **Frontmatter schema for skills:** Standardize `SKILL.md` frontmatter as a v1 prerequisite, or discover skills heuristically from existing structure first?\n2. **`get_next_stage` logic:** Parse `docs/specorator.md` for stage ordering, or maintain a `stages.json` manifest?\n3. **`gray-matter` vs `yaml`:** The `yaml` package is already in devDependencies — sufficient for frontmatter parsing, or is `gray-matter`'s markdown+YAML split worth the extra dependency?\n4. **`create_feature_workspace` guard:** Reject if slug already exists, or return existing state (idempotent upsert)?\n5. **Obsidian parity:** Should the MCP server also back the Specorator Obsidian plugin as a single runtime for both surfaces?\n\n---\n\n## The Convergence\n\n> You are not building \"an AI integration.\" You are building a **semantic operating system for knowledge work.**\n>\n> MCP is the protocol layer. Markdown is the persistence layer. TypeScript is the execution layer. Agents are interchangeable operators.\n\nThe MCP server is the binding layer. v1 is the foundation.\n\n---\n\n## Sources\n\n- [specorator-ecosystem#31 — Competitive research](https://github.com/Luis85/specorator-ecosystem/issues/31)\n- [Model Context Protocol — Build a server](https://modelcontextprotocol.io/docs/develop/build-server)\n- [MCP TypeScript SDK](https://github.com/modelcontextprotocol/typescript-sdk)\n- [Claude Code MCP integration docs](https://code.claude.com/docs/en/mcp)\n- [MCP Developer Guide 2026 (Lushbinary)](https://lushbinary.com/blog/mcp-model-context-protocol-developer-guide-2026/)\n- [MCP Primitives — Tools, Resources, Prompts (DEV)](https://dev.to/aws-heroes/mcp-prompts-and-resources-the-primitives-youre-not-using-3oo1)\n- [spec-workflow-mcp reference implementation](https://github.com/Pimzino/spec-workflow-mcp)\n- [mcp-server-spec-driven-development reference implementation](https://github.com/formulahendry/mcp-server-spec-driven-development)\n- [Build MCP Server with TypeScript: Complete Tutorial 2026](https://mcpize.com/blog/mcp-server-typescript)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/316/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/316/timeline",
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
        "state_reason": null,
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
      "id": 25229303930,
      "node_id": "LE_lADOSNUxQM8AAAABBdfNEc8AAAAF38igeg",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25229303930",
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
      "created_at": "2026-05-06T17:26:41Z",
      "label": {
        "name": "roadmap:v3",
        "color": "22d3ee"
      },
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/316",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/316/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/316/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/316/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/issues/316",
        "id": 4392996113,
        "node_id": "I_kwDOSNUxQM8AAAABBdfNEQ",
        "number": 316,
        "title": "feat: Add Specorator MCP Server v1 — capability broker for workflow discovery and safe local execution",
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
            "id": 10796282344,
            "node_id": "LA_kwDOSNUxQM8AAAACg4Ix6A",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/enhancement",
            "name": "enhancement",
            "color": "a2eeef",
            "default": true,
            "description": "New feature or request"
          },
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
            "id": 10880931660,
            "node_id": "LA_kwDOSNUxQM8AAAACiI3XTA",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/research",
            "name": "research",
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
        "state": "open",
        "locked": false,
        "assignees": [],
        "milestone": null,
        "comments": 1,
        "created_at": "2026-05-06T16:42:28Z",
        "updated_at": "2026-05-06T17:26:45Z",
        "closed_at": null,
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
        "body": "> **Context:** Follows competitive research in [specorator-ecosystem#31](https://github.com/Luis85/specorator-ecosystem/issues/31), which identifies an MCP server as the highest-priority strategic action. Two rounds of architectural analysis have shaped this issue: a vision layer (what the server becomes) and a v1 scoping layer (what ships first and why). Both are captured here.\n\n---\n\n## North Star: The Semantic OS Vision\n\nSpecorator already contains all the ingredients of an agentic operating system:\n\n| Ingredient | Current role | Ideal role |\n|---|---|---|\n| Markdown files | Documentation | Persistent semantic state — entities, artifacts, memory |\n| YAML frontmatter | Metadata | Lightweight DB schema + dynamic tool registration |\n| TypeScript scripts | Automation | Deterministic execution layer |\n| Skills & commands | Reusable how-tos | Discoverable AI-operable capabilities |\n| Local agents (Claude, Codex, VSCode) | Separate consumers | Interchangeable operators on shared capabilities |\n| Obsidian/vault | Note surface | Executable, queryable knowledge graph |\n| Event-driven thinking | Workflow pattern | Typed event bus + orchestration runtime |\n\nRight now those pieces are loosely connected, duplicated across agents, manually discoverable, inconsistently executed, and hard to govern. An MCP server is the binding layer that makes them composable.\n\nWithout MCP:\n```\nAgent → prompt engineering → manual scripts → hardcoded paths → duplicated logic\n```\n\nWith the Specorator MCP Server:\n```\nAgent → MCP Server → skills / templates / memory / scripts / workflows / commands / execution runtime\n```\n\n---\n\n## Core Design Principle: Capability Broker First\n\n> **Do not make the MCP server the workflow brain. Make it the capability broker.**\n\nThe agents still reason. The MCP server provides trusted context, allowed actions, workflow state, templates, validation, and deterministic checks. Orchestration comes later.\n\nThis principle governs every v1 decision:\n- Read broadly, write narrowly, execute only allowlisted scripts\n- No autonomous background loops in v1\n- No remote server in v1\n- No GitHub write automation in v1\n- No full workflow engine in v1\n- No uncontrolled shell execution — ever\n\n---\n\n## v1 Scope\n\n**Location:** `mcp/` directory in the existing `@luis85/agentic-workflow` repo — no separate package, no workspace split. The MCP server ships as part of the same npm package with a new `specorator-mcp` bin entry alongside the existing `specorator` bin.\n\n**v1 Goal:** Make Specorator discoverable, queryable, and safely executable by multiple local agents — Claude Code, Codex CLI, VSCode agents, terminal runtimes — through one standardized interface.\n\n**Not in v1:** no event bus, no memory index, no workflow engine, no remote transport, no GitHub API wrapping.\n\n---\n\n## Package Integration\n\n### `package.json` additions\n\n```jsonc\n{\n  \"bin\": {\n    \"specorator\":     \"./scripts/specorator-bin.mjs\",   // existing\n    \"specorator-mcp\": \"./scripts/specorator-mcp-bin.mjs\" // new\n  },\n  \"files\": [\n    // existing entries...\n    \"mcp/\"   // new\n  ],\n  \"scripts\": {\n    // existing scripts...\n    \"mcp:server\": \"tsx mcp/src/index.ts\"   // dev convenience\n  },\n  \"dependencies\": {\n    \"tsx\": \"^4.20.6\",                          // existing\n    \"@modelcontextprotocol/sdk\": \"^1.x\",       // new\n    \"zod\": \"^3.x\",                             // new\n    \"gray-matter\": \"^4.x\",                     // new (or reuse existing yaml dep)\n    \"fast-glob\": \"^3.x\",                       // new\n    \"execa\": \"^9.x\"                            // new\n  }\n}\n```\n\n`vitest` and `typescript` are already in `devDependencies` — no additions needed for testing.\n\n### `.mcp.json` at project root (checked in, auto-loaded by Claude Code)\n\n```json\n{\n  \"mcpServers\": {\n    \"specorator\": {\n      \"type\": \"stdio\",\n      \"command\": \"specorator-mcp\",\n      \"env\": {\n        \"SPECORATOR_ROOT\": \".\"\n      }\n    }\n  }\n}\n```\n\nWhen running directly from the repo without installing globally:\n```json\n{\n  \"mcpServers\": {\n    \"specorator\": {\n      \"type\": \"stdio\",\n      \"command\": \"node\",\n      \"args\": [\"--import=tsx/esm\", \"mcp/src/index.ts\"],\n      \"env\": { \"SPECORATOR_ROOT\": \".\" }\n    }\n  }\n}\n```\n\n---\n\n## Architectural Overview\n\n### High-Level Runtime\n\n```\n┌─────────────────────────────────┐\n│ AI Clients                      │\n│ Claude Code · VSCode · Codex    │\n│ Terminal agents · Obsidian      │\n└───────────────┬─────────────────┘\n                │ MCP (stdio)\n┌───────────────▼─────────────────┐\n│   Specorator MCP Server v1      │\n│   (inside @luis85/agentic-wf)   │\n├─────────────────────────────────┤\n│ Tool Registry   Skill Registry  │\n│ Spec Registry   Template Engine │\n│ Command Registry                │\n└───────────────┬─────────────────┘\n                │\n┌───────────────▼─────────────────┐\n│ Same repo filesystem            │\n│ .claude/ · specs/ · templates/  │\n│ scripts/ · memory/ · docs/      │\n└─────────────────────────────────┘\n```\n\n### Four-Layer Clean Architecture\n\n```\nMCP Protocol Layer       exposes tools / resources / prompts\nApplication Layer        Specorator use cases: list skills, read state, run checks\nDomain Layer             Workflow, Stage, Skill, Command, Template, Spec, Gate\nInfrastructure Layer     Markdown filesystem, frontmatter parser, npm script runner\n```\n\n### Future subsystems (post-v1)\n\n| Subsystem | Phase |\n|---|---|\n| Memory Index | 4 — semantic search over `.claude/memory/` and `memory/` markdown |\n| Workflow Engine | 5 — multi-step orchestration, stage transitions |\n| Template Engine (full) | 3 — render + validate, not just list |\n| Event Bus | 6 — typed lifecycle events, workflow subscriptions |\n\n---\n\n## The Key Benefit: Structured Capability Discovery\n\nThe biggest benefit is not tool calling. It is structured capability discovery.\n\nWithout MCP, agents need to remember where files are, how scripts work, naming conventions, workflow sequences, and markdown schemas.\n\n**With MCP, agents ask dynamically:**\n\n> *What skills exist for requirements generation?*\n\nThe MCP server responds from the registry — no hardcoded paths, no manual instructions, no bespoke per-agent prompts.\n\n```json\n[\n  {\n    \"name\": \"pm\",\n    \"description\": \"Stage 3 — Produces requirements.md with EARS-formatted functional requirements\",\n    \"domain\": \"requirements\",\n    \"capabilities\": [\"ears-notation\", \"functional-requirements\", \"nfrs\"],\n    \"inputs\": [\"research.md\", \"idea.md\"]\n  }\n]\n```\n\n---\n\n## How Specorator's Primitives Map to MCP\n\n### Markdown → Persistent Semantic State\nThe MCP server indexes, validates, and exposes these as Resources:\n```\nspecs/<slug>/workflow-state.md   → Workflow state resource\nspecs/<slug>/spec.md             → Specification resource\n.claude/memory/*.md              → Memory resources\ndocs/adr/*.md                    → Decision resources\n```\n\n### Frontmatter → Dynamic Tool Registration\nStructured SKILL.md frontmatter drives **automatic skill discovery at server startup** — no hardcoded registration:\n\n```yaml\n---\ntype: Skill\ndomain: Requirements\ncapabilities:\n  - ears-notation\n  - requirements-generation\nentrypoint: scripts/generate-requirements.ts\ninputs:\n  - hypothesis: string\noutputs:\n  - requirements.md\n---\n```\n\nThe server reads this, builds the inputSchema, and registers the skill as a discoverable MCP tool.\n\n### Skills → Discoverable AI-Operable Capabilities\n`.claude/skills/*/SKILL.md` files already carry prompt strategy, execution strategy, constraints, and outputs. They need a standardized frontmatter schema and a skill-discovery endpoint to become fully MCP-operable.\n\n### Commands → Deterministic MCP Tools\nEvery `/spec:*`, `/discovery:*`, and `/quality:*` command maps to a deterministic MCP tool backed by the existing TypeScript scripts.\n\n### Templates → Output Contracts\nFiles in `templates/` exposed as discoverable and renderable contracts — not static files to locate manually.\n\n### Memory → Contextual Grounding (Phase 4)\n`.claude/memory/` and `memory/` markdown is already structured. Phase 4 makes it searchable and injectable without any file reorganisation.\n\n---\n\n## v1 MCP Surface\n\n### Tools\n\n| Tool | Description |\n|---|---|\n| `specorator.list_capabilities` | Return all registered tools, resources, and prompts with descriptions |\n| `specorator.list_commands` | List all workflow commands from `.claude/commands/` |\n| `specorator.list_skills` | List all skills from `.claude/skills/` with domain and capability tags |\n| `specorator.list_templates` | List available templates from `templates/` |\n| `specorator.list_specs` | List all feature slugs with current stage and status |\n| `specorator.read_resource` | Read any named resource by URI |\n| `specorator.get_workflow_state` | Return full workflow-state.md for a feature slug |\n| `specorator.get_next_stage` | Return the recommended next stage and its prerequisites for a feature |\n| `specorator.create_feature_workspace` | Create `specs/<slug>/` folder and `workflow-state.md` skeleton |\n| `specorator.render_template` | Render a named template with provided variables |\n| `specorator.run_check` | Run an allowlisted npm script check by name |\n| `specorator.run_verify` | Run the full `npm run verify` gate |\n\n**Security contract:** `run_check` accepts only names from the server-side allowlist. No free-form command execution.\n\n### Resources\n\n| URI | Description |\n|---|---|\n| `specorator://commands` | Index of all workflow commands |\n| `specorator://skills` | Index of all skills with metadata |\n| `specorator://templates` | Index of available templates |\n| `specorator://workflow` | 11-stage lifecycle definition with gate criteria |\n| `specorator://memory/constitution` | `memory/constitution.md` — governing principles |\n| `specorator://specs` | Index of all feature slugs with stage and status |\n| `specorator://specs/{slug}/state` | `workflow-state.md` for a feature |\n| `specorator://specs/{slug}/artifacts/{name}` | Any named artifact for a feature |\n| `specorator://quality/checks` | Available quality check scripts and their descriptions |\n\n### Prompts\n\n| Prompt | Description |\n|---|---|\n| `specorator/start-feature` | Guided prompt for starting a new feature |\n| `specorator/advance-stage` | Stage-advancement prompt with gate pre-check |\n| `specorator/gate-review` | Quality gate review for the current stage |\n| `specorator/discover-skills` | Discover available skills for a given domain |\n\n---\n\n## Folder Structure\n\n```\nmcp/\n└── src/\n    ├── index.ts               # entry: connects server to StdioServerTransport\n    ├── server.ts              # McpServer instantiation + tool/resource/prompt registration\n    ├── config.ts              # SPECORATOR_ROOT resolution, env config\n    ├── registry/\n    │   ├── command-registry.ts    # scans .claude/commands/, parses frontmatter\n    │   ├── skill-registry.ts      # scans .claude/skills/, parses frontmatter\n    │   ├── template-registry.ts   # scans templates/, parses frontmatter\n    │   └── spec-registry.ts       # scans specs/*/workflow-state.md\n    ├── resources/\n    │   └── resource-provider.ts   # resolves specorator:// URIs to markdown content\n    ├── tools/\n    │   ├── list-capabilities.ts\n    │   ├── workflow-state.ts      # get_workflow_state, get_next_stage\n    │   ├── render-template.ts\n    │   └── run-check.ts           # run_check, run_verify with allowlist\n    ├── execution/\n    │   ├── script-runner.ts       # wraps execa, captures stdout/stderr\n    │   └── allowlist.ts           # ALLOWED_SCRIPTS constant\n    └── markdown/\n        ├── frontmatter.ts         # gray-matter wrapper with Zod validation\n        └── markdown-reader.ts     # fast-glob file discovery\n\nscripts/\n└── specorator-mcp-bin.mjs     # bin wrapper (same pattern as specorator-bin.mjs)\n\ntests/\n└── mcp/                       # Vitest tests (vitest already in devDependencies)\n    ├── registry.test.ts\n    ├── workflow-state.test.ts\n    └── run-check.test.ts\n```\n\n---\n\n## Implementation Path\n\n### Step 1 — Add dependencies and wire entry point\n\n```bash\nnpm install @modelcontextprotocol/sdk zod gray-matter fast-glob execa\n```\n\nAdd `specorator-mcp` bin to `package.json`. Create `scripts/specorator-mcp-bin.mjs` following the same pattern as `scripts/specorator-bin.mjs`. Wire `mcp/src/index.ts` → `mcp/src/server.ts` → `StdioServerTransport`. Confirm the server starts and responds to `initialize`.\n\n### Step 2 — Build read-only discovery (lowest risk, highest value)\n\nImplement using the existing repo structure:\n- `specorator.list_commands` — `fast-glob(\".claude/commands/**/*.md\")` + frontmatter parse\n- `specorator.list_skills` — `fast-glob(\".claude/skills/**/*.md\")` + frontmatter parse\n- `specorator.list_templates` — `fast-glob(\"templates/*.md\")` + frontmatter parse\n- `specorator.list_specs` — `fast-glob(\"specs/*/workflow-state.md\")` + parse YAML header\n- `specorator.read_resource` — resolve `specorator://` URIs to file content\n\nZero side-effects. Gives immediate value on day one.\n\n### Step 3 — Add workflow awareness\n\nParse `specs/<slug>/workflow-state.md` (YAML frontmatter already machine-readable), `docs/specorator.md`, and `memory/constitution.md`:\n- `specorator.get_workflow_state`\n- `specorator.get_next_stage`\n- `specorator.create_feature_workspace` — writes only `workflow-state.md` skeleton\n\n### Step 4 — Add allowlisted script execution\n\n```typescript\n// mcp/src/execution/allowlist.ts\nexport const ALLOWED_SCRIPTS = [\n  \"doctor\",\n  \"verify\",\n  \"check:fast\",\n  \"check:content\",\n  \"check:workflow\",\n  \"check:frontmatter\",\n  \"check:traceability\",\n  \"quality:metrics\",\n] as const;\n```\n\n`run_check` validates the name against this list before invoking `execa(\"npm\", [\"run\", name])`. Hard rejection on any name not in the list — no fallthrough.\n\n### Step 5 — Add template rendering\n\n`specorator.render_template` reads from `templates/`, substitutes provided variables, returns rendered markdown. Agents use this to produce starter artifacts instead of improvising file structures.\n\n---\n\n## Minimal Server Stub\n\n```typescript\n// mcp/src/index.ts\nimport { McpServer } from \"@modelcontextprotocol/sdk/server/mcp.js\";\nimport { StdioServerTransport } from \"@modelcontextprotocol/sdk/server/stdio.js\";\nimport { z } from \"zod\";\nimport { execa } from \"execa\";\nimport { ALLOWED_SCRIPTS } from \"./execution/allowlist.js\";\n\nconst server = new McpServer({ name: \"specorator-mcp\", version: \"0.1.0\" });\n\nserver.registerTool(\n  \"specorator.run_verify\",\n  {\n    title: \"Run Specorator verification\",\n    description: \"Runs npm run verify in the Specorator repository.\",\n    inputSchema: z.object({}),\n  },\n  async () => {\n    const result = await execa(\"npm\", [\"run\", \"verify\"], {\n      cwd: process.env.SPECORATOR_ROOT ?? process.cwd(),\n      reject: false,\n    });\n    return {\n      content: [{ type: \"text\", text: result.stdout + \"\\n\" + result.stderr }],\n    };\n  }\n);\n\nconst transport = new StdioServerTransport();\nawait server.connect(transport);\n```\n\n> Never use `console.log` in a stdio server — it corrupts JSON-RPC. Use `console.error` for all server-side logging.\n\n---\n\n## Security Rule\n\n> Read broadly. Write narrowly. Execute only allowlisted scripts. Require human approval for destructive actions. Never expose arbitrary bash.\n\n- All tool inputs validated against Zod schemas before any filesystem touch\n- `run_check` rejects at the TypeScript level any name not in `ALLOWED_SCRIPTS`\n- Read-only tools need no confirmation gate\n- `create_feature_workspace` surfaces approval intent in its description\n- All tool invocations logged to `console.error` with timestamp, tool name, and inputs\n\n---\n\n## v1 Acceptance Criteria\n\n```\n[ ] specorator-mcp bin entry added to package.json\n[ ] mcp/ directory added to package.json files\n[ ] .mcp.json checked in at project root\n[ ] Claude/Codex/VSCode agent can list Specorator capabilities\n[ ] Agent can read workflow docs and memory via specorator:// resources\n[ ] Agent can inspect specs/<feature>/workflow-state.md\n[ ] Agent can identify the recommended next stage\n[ ] Agent can render a template into a proposed artifact\n[ ] Agent can run npm run verify through specorator.run_verify\n[ ] run_check rejects any script name not in ALLOWED_SCRIPTS\n[ ] All tools have Vitest unit tests under tests/mcp/\n[ ] No arbitrary filesystem writes outside specs/<slug>/\n[ ] No arbitrary shell execution\n[ ] Server starts cleanly via npx @luis85/agentic-workflow (specorator-mcp bin)\n```\n\n---\n\n## Future Phases (Post-v1)\n\n| Phase | Scope | Value |\n|---|---|---|\n| **2 — Skill registry** | Standardize SKILL.md frontmatter schema + `specorator.skill_describe`, `specorator.skill_execute` | Dynamic skill invocation; agents stop needing bespoke instructions |\n| **3 — Mutation tools** | `specorator.workflow_advance`, `specorator.artifact_validate`, gate criteria in JSON | Full lifecycle progression via MCP |\n| **4 — Memory Index** | `specorator.memory_load`, `specorator.memory_search`, `specorator.context_load` + minisearch | Persistent contextual grounding across sessions and agents |\n| **5 — Template engine (full)** | `specorator.template_validate`, output contract enforcement | Consistent artifact structure enforced at creation time |\n| **6 — Event bus** | Typed events (`stage.advanced`, `quality.failed`), `specorator.event_emit`, subscriptions | Event-driven multi-agent coordination without polling |\n| **7 — Remote transport** | Streamable HTTP + OAuth 2.1 | Multi-user / hosted; CI integration; webhook-triggered gate checks |\n\n---\n\n## Eight North Star Scenarios\n\nThese describe the system at full maturity, not v1 deliverables.\n\n1. **Unified agent runtime** — Claude, Codex, VSCode all share skills, memory, workflows, templates. Zero duplication.\n2. **Skill discovery** — Agent asks \"What can I do for analytics?\" — server responds from registry.\n3. **Context injection** — Agent requests full project context for a slug; server assembles state + architecture + decisions.\n4. **Workflow orchestration** — Agent triggers `start-prd-workflow`; MCP chains research → PRD → validation → backlog → commit.\n5. **Governance enforcement** — MCP validates frontmatter schemas, naming conventions, and state-transition rules consistently across all agents.\n6. **Agent specialization** — Research, PRD, Architecture, QA agents consume the same runtime with role-specific capability subsets.\n7. **Event-driven runtime** — `prd.created`, `stage.advanced`, `quality.failed` trigger subscribed workflows automatically.\n8. **Obsidian integration** — The vault becomes executable; skills in Obsidian delegate to the same MCP backend as Claude Code.\n\n---\n\n## Technical Stack\n\n| Layer | Technology | Status |\n|---|---|---|\n| **Storage** | Markdown + YAML frontmatter + JSON schemas | Existing |\n| **Runtime** | Node.js + TypeScript strict mode | Existing |\n| **Testing** | `vitest` | Already in devDependencies |\n| **Type-checking** | `typescript` | Already in devDependencies |\n| **MCP SDK** | `@modelcontextprotocol/sdk` | New dependency |\n| **Input validation** | `zod` | New dependency |\n| **Frontmatter parsing** | `gray-matter` (or existing `yaml` dep) | New dependency |\n| **File discovery** | `fast-glob` | New dependency |\n| **Script execution** | `execa` | New dependency |\n| **Markdown processing** | `unified` / `remark` | Phase 4+ |\n| **Search** | `minisearch` (v1) → `sqlite-vss` (later) | Phase 4 |\n| **Workflow state** | `eventemitter3` / `xstate` | Phase 6 |\n\n---\n\n## Reference Implementations\n\n| Project | Tools | Notable patterns |\n|---|---|---|\n| [spec-workflow-mcp (Pimzino)](https://github.com/Pimzino/spec-workflow-mcp) | Spec create/list, task execute, approve, bug report | Web dashboard, Docker, i18n, rate limiting, audit logs |\n| [specflow (lbruton)](https://github.com/lbruton/specflow) | Similar 3-stage pipeline | Real-time dashboard |\n| [mcp-server-spec-driven-development (formulahendry)](https://github.com/formulahendry/mcp-server-spec-driven-development) | `generate-requirements`, `generate-design`, `generate-code` | EARS format, published to npm |\n\nSpecorator's differentiator: all three wrap simple 3-stage pipelines. This server wraps a live 11-stage methodology with quality gates, EARS requirements, ADR traceability, and (post-v1) skill discovery, memory indexing, and event-driven orchestration. The server is the access layer; the methodology is the product.\n\n---\n\n## Open Questions\n\n1. **Frontmatter schema for skills:** Standardize `SKILL.md` frontmatter as a v1 prerequisite, or discover skills heuristically from existing structure first?\n2. **`get_next_stage` logic:** Parse `docs/specorator.md` for stage ordering, or maintain a `stages.json` manifest?\n3. **`gray-matter` vs `yaml`:** The `yaml` package is already in devDependencies — sufficient for frontmatter parsing, or is `gray-matter`'s markdown+YAML split worth the extra dependency?\n4. **`create_feature_workspace` guard:** Reject if slug already exists, or return existing state (idempotent upsert)?\n5. **Obsidian parity:** Should the MCP server also back the Specorator Obsidian plugin as a single runtime for both surfaces?\n\n---\n\n## The Convergence\n\n> You are not building \"an AI integration.\" You are building a **semantic operating system for knowledge work.**\n>\n> MCP is the protocol layer. Markdown is the persistence layer. TypeScript is the execution layer. Agents are interchangeable operators.\n\nThe MCP server is the binding layer. v1 is the foundation.\n\n---\n\n## Sources\n\n- [specorator-ecosystem#31 — Competitive research](https://github.com/Luis85/specorator-ecosystem/issues/31)\n- [Model Context Protocol — Build a server](https://modelcontextprotocol.io/docs/develop/build-server)\n- [MCP TypeScript SDK](https://github.com/modelcontextprotocol/typescript-sdk)\n- [Claude Code MCP integration docs](https://code.claude.com/docs/en/mcp)\n- [MCP Developer Guide 2026 (Lushbinary)](https://lushbinary.com/blog/mcp-model-context-protocol-developer-guide-2026/)\n- [MCP Primitives — Tools, Resources, Prompts (DEV)](https://dev.to/aws-heroes/mcp-prompts-and-resources-the-primitives-youre-not-using-3oo1)\n- [spec-workflow-mcp reference implementation](https://github.com/Pimzino/spec-workflow-mcp)\n- [mcp-server-spec-driven-development reference implementation](https://github.com/formulahendry/mcp-server-spec-driven-development)\n- [Build MCP Server with TypeScript: Complete Tutorial 2026](https://mcpize.com/blog/mcp-server-typescript)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/316/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/316/timeline",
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
        "state_reason": null,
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
      "id": 25228787416,
      "node_id": "RTE_lADOSNUxQM8AAAABBdfNEc8AAAAF38C-2A",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25228787416",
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
      "event": "renamed",
      "commit_id": null,
      "commit_url": null,
      "created_at": "2026-05-06T17:09:54Z",
      "rename": {
        "from": "feat: Specorator MCP Server — semantic runtime layer for the knowledge-work OS",
        "to": "feat: Add Specorator MCP Server v1 — capability broker for workflow discovery and safe local execution"
      },
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/316",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/316/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/316/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/316/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/issues/316",
        "id": 4392996113,
        "node_id": "I_kwDOSNUxQM8AAAABBdfNEQ",
        "number": 316,
        "title": "feat: Add Specorator MCP Server v1 — capability broker for workflow discovery and safe local execution",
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
            "id": 10796282344,
            "node_id": "LA_kwDOSNUxQM8AAAACg4Ix6A",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/enhancement",
            "name": "enhancement",
            "color": "a2eeef",
            "default": true,
            "description": "New feature or request"
          },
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
            "id": 10880931660,
            "node_id": "LA_kwDOSNUxQM8AAAACiI3XTA",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/research",
            "name": "research",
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
        "state": "open",
        "locked": false,
        "assignees": [],
        "milestone": null,
        "comments": 1,
        "created_at": "2026-05-06T16:42:28Z",
        "updated_at": "2026-05-06T17:26:45Z",
        "closed_at": null,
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
        "body": "> **Context:** Follows competitive research in [specorator-ecosystem#31](https://github.com/Luis85/specorator-ecosystem/issues/31), which identifies an MCP server as the highest-priority strategic action. Two rounds of architectural analysis have shaped this issue: a vision layer (what the server becomes) and a v1 scoping layer (what ships first and why). Both are captured here.\n\n---\n\n## North Star: The Semantic OS Vision\n\nSpecorator already contains all the ingredients of an agentic operating system:\n\n| Ingredient | Current role | Ideal role |\n|---|---|---|\n| Markdown files | Documentation | Persistent semantic state — entities, artifacts, memory |\n| YAML frontmatter | Metadata | Lightweight DB schema + dynamic tool registration |\n| TypeScript scripts | Automation | Deterministic execution layer |\n| Skills & commands | Reusable how-tos | Discoverable AI-operable capabilities |\n| Local agents (Claude, Codex, VSCode) | Separate consumers | Interchangeable operators on shared capabilities |\n| Obsidian/vault | Note surface | Executable, queryable knowledge graph |\n| Event-driven thinking | Workflow pattern | Typed event bus + orchestration runtime |\n\nRight now those pieces are loosely connected, duplicated across agents, manually discoverable, inconsistently executed, and hard to govern. An MCP server is the binding layer that makes them composable.\n\nWithout MCP:\n```\nAgent → prompt engineering → manual scripts → hardcoded paths → duplicated logic\n```\n\nWith the Specorator MCP Server:\n```\nAgent → MCP Server → skills / templates / memory / scripts / workflows / commands / execution runtime\n```\n\n---\n\n## Core Design Principle: Capability Broker First\n\n> **Do not make the MCP server the workflow brain. Make it the capability broker.**\n\nThe agents still reason. The MCP server provides trusted context, allowed actions, workflow state, templates, validation, and deterministic checks. Orchestration comes later.\n\nThis principle governs every v1 decision:\n- Read broadly, write narrowly, execute only allowlisted scripts\n- No autonomous background loops in v1\n- No remote server in v1\n- No GitHub write automation in v1\n- No full workflow engine in v1\n- No uncontrolled shell execution — ever\n\n---\n\n## v1 Scope\n\n**Location:** `mcp/` directory in the existing `@luis85/agentic-workflow` repo — no separate package, no workspace split. The MCP server ships as part of the same npm package with a new `specorator-mcp` bin entry alongside the existing `specorator` bin.\n\n**v1 Goal:** Make Specorator discoverable, queryable, and safely executable by multiple local agents — Claude Code, Codex CLI, VSCode agents, terminal runtimes — through one standardized interface.\n\n**Not in v1:** no event bus, no memory index, no workflow engine, no remote transport, no GitHub API wrapping.\n\n---\n\n## Package Integration\n\n### `package.json` additions\n\n```jsonc\n{\n  \"bin\": {\n    \"specorator\":     \"./scripts/specorator-bin.mjs\",   // existing\n    \"specorator-mcp\": \"./scripts/specorator-mcp-bin.mjs\" // new\n  },\n  \"files\": [\n    // existing entries...\n    \"mcp/\"   // new\n  ],\n  \"scripts\": {\n    // existing scripts...\n    \"mcp:server\": \"tsx mcp/src/index.ts\"   // dev convenience\n  },\n  \"dependencies\": {\n    \"tsx\": \"^4.20.6\",                          // existing\n    \"@modelcontextprotocol/sdk\": \"^1.x\",       // new\n    \"zod\": \"^3.x\",                             // new\n    \"gray-matter\": \"^4.x\",                     // new (or reuse existing yaml dep)\n    \"fast-glob\": \"^3.x\",                       // new\n    \"execa\": \"^9.x\"                            // new\n  }\n}\n```\n\n`vitest` and `typescript` are already in `devDependencies` — no additions needed for testing.\n\n### `.mcp.json` at project root (checked in, auto-loaded by Claude Code)\n\n```json\n{\n  \"mcpServers\": {\n    \"specorator\": {\n      \"type\": \"stdio\",\n      \"command\": \"specorator-mcp\",\n      \"env\": {\n        \"SPECORATOR_ROOT\": \".\"\n      }\n    }\n  }\n}\n```\n\nWhen running directly from the repo without installing globally:\n```json\n{\n  \"mcpServers\": {\n    \"specorator\": {\n      \"type\": \"stdio\",\n      \"command\": \"node\",\n      \"args\": [\"--import=tsx/esm\", \"mcp/src/index.ts\"],\n      \"env\": { \"SPECORATOR_ROOT\": \".\" }\n    }\n  }\n}\n```\n\n---\n\n## Architectural Overview\n\n### High-Level Runtime\n\n```\n┌─────────────────────────────────┐\n│ AI Clients                      │\n│ Claude Code · VSCode · Codex    │\n│ Terminal agents · Obsidian      │\n└───────────────┬─────────────────┘\n                │ MCP (stdio)\n┌───────────────▼─────────────────┐\n│   Specorator MCP Server v1      │\n│   (inside @luis85/agentic-wf)   │\n├─────────────────────────────────┤\n│ Tool Registry   Skill Registry  │\n│ Spec Registry   Template Engine │\n│ Command Registry                │\n└───────────────┬─────────────────┘\n                │\n┌───────────────▼─────────────────┐\n│ Same repo filesystem            │\n│ .claude/ · specs/ · templates/  │\n│ scripts/ · memory/ · docs/      │\n└─────────────────────────────────┘\n```\n\n### Four-Layer Clean Architecture\n\n```\nMCP Protocol Layer       exposes tools / resources / prompts\nApplication Layer        Specorator use cases: list skills, read state, run checks\nDomain Layer             Workflow, Stage, Skill, Command, Template, Spec, Gate\nInfrastructure Layer     Markdown filesystem, frontmatter parser, npm script runner\n```\n\n### Future subsystems (post-v1)\n\n| Subsystem | Phase |\n|---|---|\n| Memory Index | 4 — semantic search over `.claude/memory/` and `memory/` markdown |\n| Workflow Engine | 5 — multi-step orchestration, stage transitions |\n| Template Engine (full) | 3 — render + validate, not just list |\n| Event Bus | 6 — typed lifecycle events, workflow subscriptions |\n\n---\n\n## The Key Benefit: Structured Capability Discovery\n\nThe biggest benefit is not tool calling. It is structured capability discovery.\n\nWithout MCP, agents need to remember where files are, how scripts work, naming conventions, workflow sequences, and markdown schemas.\n\n**With MCP, agents ask dynamically:**\n\n> *What skills exist for requirements generation?*\n\nThe MCP server responds from the registry — no hardcoded paths, no manual instructions, no bespoke per-agent prompts.\n\n```json\n[\n  {\n    \"name\": \"pm\",\n    \"description\": \"Stage 3 — Produces requirements.md with EARS-formatted functional requirements\",\n    \"domain\": \"requirements\",\n    \"capabilities\": [\"ears-notation\", \"functional-requirements\", \"nfrs\"],\n    \"inputs\": [\"research.md\", \"idea.md\"]\n  }\n]\n```\n\n---\n\n## How Specorator's Primitives Map to MCP\n\n### Markdown → Persistent Semantic State\nThe MCP server indexes, validates, and exposes these as Resources:\n```\nspecs/<slug>/workflow-state.md   → Workflow state resource\nspecs/<slug>/spec.md             → Specification resource\n.claude/memory/*.md              → Memory resources\ndocs/adr/*.md                    → Decision resources\n```\n\n### Frontmatter → Dynamic Tool Registration\nStructured SKILL.md frontmatter drives **automatic skill discovery at server startup** — no hardcoded registration:\n\n```yaml\n---\ntype: Skill\ndomain: Requirements\ncapabilities:\n  - ears-notation\n  - requirements-generation\nentrypoint: scripts/generate-requirements.ts\ninputs:\n  - hypothesis: string\noutputs:\n  - requirements.md\n---\n```\n\nThe server reads this, builds the inputSchema, and registers the skill as a discoverable MCP tool.\n\n### Skills → Discoverable AI-Operable Capabilities\n`.claude/skills/*/SKILL.md` files already carry prompt strategy, execution strategy, constraints, and outputs. They need a standardized frontmatter schema and a skill-discovery endpoint to become fully MCP-operable.\n\n### Commands → Deterministic MCP Tools\nEvery `/spec:*`, `/discovery:*`, and `/quality:*` command maps to a deterministic MCP tool backed by the existing TypeScript scripts.\n\n### Templates → Output Contracts\nFiles in `templates/` exposed as discoverable and renderable contracts — not static files to locate manually.\n\n### Memory → Contextual Grounding (Phase 4)\n`.claude/memory/` and `memory/` markdown is already structured. Phase 4 makes it searchable and injectable without any file reorganisation.\n\n---\n\n## v1 MCP Surface\n\n### Tools\n\n| Tool | Description |\n|---|---|\n| `specorator.list_capabilities` | Return all registered tools, resources, and prompts with descriptions |\n| `specorator.list_commands` | List all workflow commands from `.claude/commands/` |\n| `specorator.list_skills` | List all skills from `.claude/skills/` with domain and capability tags |\n| `specorator.list_templates` | List available templates from `templates/` |\n| `specorator.list_specs` | List all feature slugs with current stage and status |\n| `specorator.read_resource` | Read any named resource by URI |\n| `specorator.get_workflow_state` | Return full workflow-state.md for a feature slug |\n| `specorator.get_next_stage` | Return the recommended next stage and its prerequisites for a feature |\n| `specorator.create_feature_workspace` | Create `specs/<slug>/` folder and `workflow-state.md` skeleton |\n| `specorator.render_template` | Render a named template with provided variables |\n| `specorator.run_check` | Run an allowlisted npm script check by name |\n| `specorator.run_verify` | Run the full `npm run verify` gate |\n\n**Security contract:** `run_check` accepts only names from the server-side allowlist. No free-form command execution.\n\n### Resources\n\n| URI | Description |\n|---|---|\n| `specorator://commands` | Index of all workflow commands |\n| `specorator://skills` | Index of all skills with metadata |\n| `specorator://templates` | Index of available templates |\n| `specorator://workflow` | 11-stage lifecycle definition with gate criteria |\n| `specorator://memory/constitution` | `memory/constitution.md` — governing principles |\n| `specorator://specs` | Index of all feature slugs with stage and status |\n| `specorator://specs/{slug}/state` | `workflow-state.md` for a feature |\n| `specorator://specs/{slug}/artifacts/{name}` | Any named artifact for a feature |\n| `specorator://quality/checks` | Available quality check scripts and their descriptions |\n\n### Prompts\n\n| Prompt | Description |\n|---|---|\n| `specorator/start-feature` | Guided prompt for starting a new feature |\n| `specorator/advance-stage` | Stage-advancement prompt with gate pre-check |\n| `specorator/gate-review` | Quality gate review for the current stage |\n| `specorator/discover-skills` | Discover available skills for a given domain |\n\n---\n\n## Folder Structure\n\n```\nmcp/\n└── src/\n    ├── index.ts               # entry: connects server to StdioServerTransport\n    ├── server.ts              # McpServer instantiation + tool/resource/prompt registration\n    ├── config.ts              # SPECORATOR_ROOT resolution, env config\n    ├── registry/\n    │   ├── command-registry.ts    # scans .claude/commands/, parses frontmatter\n    │   ├── skill-registry.ts      # scans .claude/skills/, parses frontmatter\n    │   ├── template-registry.ts   # scans templates/, parses frontmatter\n    │   └── spec-registry.ts       # scans specs/*/workflow-state.md\n    ├── resources/\n    │   └── resource-provider.ts   # resolves specorator:// URIs to markdown content\n    ├── tools/\n    │   ├── list-capabilities.ts\n    │   ├── workflow-state.ts      # get_workflow_state, get_next_stage\n    │   ├── render-template.ts\n    │   └── run-check.ts           # run_check, run_verify with allowlist\n    ├── execution/\n    │   ├── script-runner.ts       # wraps execa, captures stdout/stderr\n    │   └── allowlist.ts           # ALLOWED_SCRIPTS constant\n    └── markdown/\n        ├── frontmatter.ts         # gray-matter wrapper with Zod validation\n        └── markdown-reader.ts     # fast-glob file discovery\n\nscripts/\n└── specorator-mcp-bin.mjs     # bin wrapper (same pattern as specorator-bin.mjs)\n\ntests/\n└── mcp/                       # Vitest tests (vitest already in devDependencies)\n    ├── registry.test.ts\n    ├── workflow-state.test.ts\n    └── run-check.test.ts\n```\n\n---\n\n## Implementation Path\n\n### Step 1 — Add dependencies and wire entry point\n\n```bash\nnpm install @modelcontextprotocol/sdk zod gray-matter fast-glob execa\n```\n\nAdd `specorator-mcp` bin to `package.json`. Create `scripts/specorator-mcp-bin.mjs` following the same pattern as `scripts/specorator-bin.mjs`. Wire `mcp/src/index.ts` → `mcp/src/server.ts` → `StdioServerTransport`. Confirm the server starts and responds to `initialize`.\n\n### Step 2 — Build read-only discovery (lowest risk, highest value)\n\nImplement using the existing repo structure:\n- `specorator.list_commands` — `fast-glob(\".claude/commands/**/*.md\")` + frontmatter parse\n- `specorator.list_skills` — `fast-glob(\".claude/skills/**/*.md\")` + frontmatter parse\n- `specorator.list_templates` — `fast-glob(\"templates/*.md\")` + frontmatter parse\n- `specorator.list_specs` — `fast-glob(\"specs/*/workflow-state.md\")` + parse YAML header\n- `specorator.read_resource` — resolve `specorator://` URIs to file content\n\nZero side-effects. Gives immediate value on day one.\n\n### Step 3 — Add workflow awareness\n\nParse `specs/<slug>/workflow-state.md` (YAML frontmatter already machine-readable), `docs/specorator.md`, and `memory/constitution.md`:\n- `specorator.get_workflow_state`\n- `specorator.get_next_stage`\n- `specorator.create_feature_workspace` — writes only `workflow-state.md` skeleton\n\n### Step 4 — Add allowlisted script execution\n\n```typescript\n// mcp/src/execution/allowlist.ts\nexport const ALLOWED_SCRIPTS = [\n  \"doctor\",\n  \"verify\",\n  \"check:fast\",\n  \"check:content\",\n  \"check:workflow\",\n  \"check:frontmatter\",\n  \"check:traceability\",\n  \"quality:metrics\",\n] as const;\n```\n\n`run_check` validates the name against this list before invoking `execa(\"npm\", [\"run\", name])`. Hard rejection on any name not in the list — no fallthrough.\n\n### Step 5 — Add template rendering\n\n`specorator.render_template` reads from `templates/`, substitutes provided variables, returns rendered markdown. Agents use this to produce starter artifacts instead of improvising file structures.\n\n---\n\n## Minimal Server Stub\n\n```typescript\n// mcp/src/index.ts\nimport { McpServer } from \"@modelcontextprotocol/sdk/server/mcp.js\";\nimport { StdioServerTransport } from \"@modelcontextprotocol/sdk/server/stdio.js\";\nimport { z } from \"zod\";\nimport { execa } from \"execa\";\nimport { ALLOWED_SCRIPTS } from \"./execution/allowlist.js\";\n\nconst server = new McpServer({ name: \"specorator-mcp\", version: \"0.1.0\" });\n\nserver.registerTool(\n  \"specorator.run_verify\",\n  {\n    title: \"Run Specorator verification\",\n    description: \"Runs npm run verify in the Specorator repository.\",\n    inputSchema: z.object({}),\n  },\n  async () => {\n    const result = await execa(\"npm\", [\"run\", \"verify\"], {\n      cwd: process.env.SPECORATOR_ROOT ?? process.cwd(),\n      reject: false,\n    });\n    return {\n      content: [{ type: \"text\", text: result.stdout + \"\\n\" + result.stderr }],\n    };\n  }\n);\n\nconst transport = new StdioServerTransport();\nawait server.connect(transport);\n```\n\n> Never use `console.log` in a stdio server — it corrupts JSON-RPC. Use `console.error` for all server-side logging.\n\n---\n\n## Security Rule\n\n> Read broadly. Write narrowly. Execute only allowlisted scripts. Require human approval for destructive actions. Never expose arbitrary bash.\n\n- All tool inputs validated against Zod schemas before any filesystem touch\n- `run_check` rejects at the TypeScript level any name not in `ALLOWED_SCRIPTS`\n- Read-only tools need no confirmation gate\n- `create_feature_workspace` surfaces approval intent in its description\n- All tool invocations logged to `console.error` with timestamp, tool name, and inputs\n\n---\n\n## v1 Acceptance Criteria\n\n```\n[ ] specorator-mcp bin entry added to package.json\n[ ] mcp/ directory added to package.json files\n[ ] .mcp.json checked in at project root\n[ ] Claude/Codex/VSCode agent can list Specorator capabilities\n[ ] Agent can read workflow docs and memory via specorator:// resources\n[ ] Agent can inspect specs/<feature>/workflow-state.md\n[ ] Agent can identify the recommended next stage\n[ ] Agent can render a template into a proposed artifact\n[ ] Agent can run npm run verify through specorator.run_verify\n[ ] run_check rejects any script name not in ALLOWED_SCRIPTS\n[ ] All tools have Vitest unit tests under tests/mcp/\n[ ] No arbitrary filesystem writes outside specs/<slug>/\n[ ] No arbitrary shell execution\n[ ] Server starts cleanly via npx @luis85/agentic-workflow (specorator-mcp bin)\n```\n\n---\n\n## Future Phases (Post-v1)\n\n| Phase | Scope | Value |\n|---|---|---|\n| **2 — Skill registry** | Standardize SKILL.md frontmatter schema + `specorator.skill_describe`, `specorator.skill_execute` | Dynamic skill invocation; agents stop needing bespoke instructions |\n| **3 — Mutation tools** | `specorator.workflow_advance`, `specorator.artifact_validate`, gate criteria in JSON | Full lifecycle progression via MCP |\n| **4 — Memory Index** | `specorator.memory_load`, `specorator.memory_search`, `specorator.context_load` + minisearch | Persistent contextual grounding across sessions and agents |\n| **5 — Template engine (full)** | `specorator.template_validate`, output contract enforcement | Consistent artifact structure enforced at creation time |\n| **6 — Event bus** | Typed events (`stage.advanced`, `quality.failed`), `specorator.event_emit`, subscriptions | Event-driven multi-agent coordination without polling |\n| **7 — Remote transport** | Streamable HTTP + OAuth 2.1 | Multi-user / hosted; CI integration; webhook-triggered gate checks |\n\n---\n\n## Eight North Star Scenarios\n\nThese describe the system at full maturity, not v1 deliverables.\n\n1. **Unified agent runtime** — Claude, Codex, VSCode all share skills, memory, workflows, templates. Zero duplication.\n2. **Skill discovery** — Agent asks \"What can I do for analytics?\" — server responds from registry.\n3. **Context injection** — Agent requests full project context for a slug; server assembles state + architecture + decisions.\n4. **Workflow orchestration** — Agent triggers `start-prd-workflow`; MCP chains research → PRD → validation → backlog → commit.\n5. **Governance enforcement** — MCP validates frontmatter schemas, naming conventions, and state-transition rules consistently across all agents.\n6. **Agent specialization** — Research, PRD, Architecture, QA agents consume the same runtime with role-specific capability subsets.\n7. **Event-driven runtime** — `prd.created`, `stage.advanced`, `quality.failed` trigger subscribed workflows automatically.\n8. **Obsidian integration** — The vault becomes executable; skills in Obsidian delegate to the same MCP backend as Claude Code.\n\n---\n\n## Technical Stack\n\n| Layer | Technology | Status |\n|---|---|---|\n| **Storage** | Markdown + YAML frontmatter + JSON schemas | Existing |\n| **Runtime** | Node.js + TypeScript strict mode | Existing |\n| **Testing** | `vitest` | Already in devDependencies |\n| **Type-checking** | `typescript` | Already in devDependencies |\n| **MCP SDK** | `@modelcontextprotocol/sdk` | New dependency |\n| **Input validation** | `zod` | New dependency |\n| **Frontmatter parsing** | `gray-matter` (or existing `yaml` dep) | New dependency |\n| **File discovery** | `fast-glob` | New dependency |\n| **Script execution** | `execa` | New dependency |\n| **Markdown processing** | `unified` / `remark` | Phase 4+ |\n| **Search** | `minisearch` (v1) → `sqlite-vss` (later) | Phase 4 |\n| **Workflow state** | `eventemitter3` / `xstate` | Phase 6 |\n\n---\n\n## Reference Implementations\n\n| Project | Tools | Notable patterns |\n|---|---|---|\n| [spec-workflow-mcp (Pimzino)](https://github.com/Pimzino/spec-workflow-mcp) | Spec create/list, task execute, approve, bug report | Web dashboard, Docker, i18n, rate limiting, audit logs |\n| [specflow (lbruton)](https://github.com/lbruton/specflow) | Similar 3-stage pipeline | Real-time dashboard |\n| [mcp-server-spec-driven-development (formulahendry)](https://github.com/formulahendry/mcp-server-spec-driven-development) | `generate-requirements`, `generate-design`, `generate-code` | EARS format, published to npm |\n\nSpecorator's differentiator: all three wrap simple 3-stage pipelines. This server wraps a live 11-stage methodology with quality gates, EARS requirements, ADR traceability, and (post-v1) skill discovery, memory indexing, and event-driven orchestration. The server is the access layer; the methodology is the product.\n\n---\n\n## Open Questions\n\n1. **Frontmatter schema for skills:** Standardize `SKILL.md` frontmatter as a v1 prerequisite, or discover skills heuristically from existing structure first?\n2. **`get_next_stage` logic:** Parse `docs/specorator.md` for stage ordering, or maintain a `stages.json` manifest?\n3. **`gray-matter` vs `yaml`:** The `yaml` package is already in devDependencies — sufficient for frontmatter parsing, or is `gray-matter`'s markdown+YAML split worth the extra dependency?\n4. **`create_feature_workspace` guard:** Reject if slug already exists, or return existing state (idempotent upsert)?\n5. **Obsidian parity:** Should the MCP server also back the Specorator Obsidian plugin as a single runtime for both surfaces?\n\n---\n\n## The Convergence\n\n> You are not building \"an AI integration.\" You are building a **semantic operating system for knowledge work.**\n>\n> MCP is the protocol layer. Markdown is the persistence layer. TypeScript is the execution layer. Agents are interchangeable operators.\n\nThe MCP server is the binding layer. v1 is the foundation.\n\n---\n\n## Sources\n\n- [specorator-ecosystem#31 — Competitive research](https://github.com/Luis85/specorator-ecosystem/issues/31)\n- [Model Context Protocol — Build a server](https://modelcontextprotocol.io/docs/develop/build-server)\n- [MCP TypeScript SDK](https://github.com/modelcontextprotocol/typescript-sdk)\n- [Claude Code MCP integration docs](https://code.claude.com/docs/en/mcp)\n- [MCP Developer Guide 2026 (Lushbinary)](https://lushbinary.com/blog/mcp-model-context-protocol-developer-guide-2026/)\n- [MCP Primitives — Tools, Resources, Prompts (DEV)](https://dev.to/aws-heroes/mcp-prompts-and-resources-the-primitives-youre-not-using-3oo1)\n- [spec-workflow-mcp reference implementation](https://github.com/Pimzino/spec-workflow-mcp)\n- [mcp-server-spec-driven-development reference implementation](https://github.com/formulahendry/mcp-server-spec-driven-development)\n- [Build MCP Server with TypeScript: Complete Tutorial 2026](https://mcpize.com/blog/mcp-server-typescript)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/316/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/316/timeline",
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
        "state_reason": null,
        "pinned_comment": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25228365686,
      "node_id": "RTE_lADOSNUxQM8AAAABBdfNEc8AAAAF37pPdg",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25228365686",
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
      "event": "renamed",
      "commit_id": null,
      "commit_url": null,
      "created_at": "2026-05-06T16:56:50Z",
      "rename": {
        "from": "feat: add Specorator MCP server — workflow tools, resources, and prompts for Claude Code integration",
        "to": "feat: Specorator MCP Server — semantic runtime layer for the knowledge-work OS"
      },
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/316",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/316/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/316/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/316/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/issues/316",
        "id": 4392996113,
        "node_id": "I_kwDOSNUxQM8AAAABBdfNEQ",
        "number": 316,
        "title": "feat: Add Specorator MCP Server v1 — capability broker for workflow discovery and safe local execution",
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
            "id": 10796282344,
            "node_id": "LA_kwDOSNUxQM8AAAACg4Ix6A",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/enhancement",
            "name": "enhancement",
            "color": "a2eeef",
            "default": true,
            "description": "New feature or request"
          },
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
            "id": 10880931660,
            "node_id": "LA_kwDOSNUxQM8AAAACiI3XTA",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/research",
            "name": "research",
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
        "state": "open",
        "locked": false,
        "assignees": [],
        "milestone": null,
        "comments": 1,
        "created_at": "2026-05-06T16:42:28Z",
        "updated_at": "2026-05-06T17:26:45Z",
        "closed_at": null,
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
        "body": "> **Context:** Follows competitive research in [specorator-ecosystem#31](https://github.com/Luis85/specorator-ecosystem/issues/31), which identifies an MCP server as the highest-priority strategic action. Two rounds of architectural analysis have shaped this issue: a vision layer (what the server becomes) and a v1 scoping layer (what ships first and why). Both are captured here.\n\n---\n\n## North Star: The Semantic OS Vision\n\nSpecorator already contains all the ingredients of an agentic operating system:\n\n| Ingredient | Current role | Ideal role |\n|---|---|---|\n| Markdown files | Documentation | Persistent semantic state — entities, artifacts, memory |\n| YAML frontmatter | Metadata | Lightweight DB schema + dynamic tool registration |\n| TypeScript scripts | Automation | Deterministic execution layer |\n| Skills & commands | Reusable how-tos | Discoverable AI-operable capabilities |\n| Local agents (Claude, Codex, VSCode) | Separate consumers | Interchangeable operators on shared capabilities |\n| Obsidian/vault | Note surface | Executable, queryable knowledge graph |\n| Event-driven thinking | Workflow pattern | Typed event bus + orchestration runtime |\n\nRight now those pieces are loosely connected, duplicated across agents, manually discoverable, inconsistently executed, and hard to govern. An MCP server is the binding layer that makes them composable.\n\nWithout MCP:\n```\nAgent → prompt engineering → manual scripts → hardcoded paths → duplicated logic\n```\n\nWith the Specorator MCP Server:\n```\nAgent → MCP Server → skills / templates / memory / scripts / workflows / commands / execution runtime\n```\n\n---\n\n## Core Design Principle: Capability Broker First\n\n> **Do not make the MCP server the workflow brain. Make it the capability broker.**\n\nThe agents still reason. The MCP server provides trusted context, allowed actions, workflow state, templates, validation, and deterministic checks. Orchestration comes later.\n\nThis principle governs every v1 decision:\n- Read broadly, write narrowly, execute only allowlisted scripts\n- No autonomous background loops in v1\n- No remote server in v1\n- No GitHub write automation in v1\n- No full workflow engine in v1\n- No uncontrolled shell execution — ever\n\n---\n\n## v1 Scope\n\n**Location:** `mcp/` directory in the existing `@luis85/agentic-workflow` repo — no separate package, no workspace split. The MCP server ships as part of the same npm package with a new `specorator-mcp` bin entry alongside the existing `specorator` bin.\n\n**v1 Goal:** Make Specorator discoverable, queryable, and safely executable by multiple local agents — Claude Code, Codex CLI, VSCode agents, terminal runtimes — through one standardized interface.\n\n**Not in v1:** no event bus, no memory index, no workflow engine, no remote transport, no GitHub API wrapping.\n\n---\n\n## Package Integration\n\n### `package.json` additions\n\n```jsonc\n{\n  \"bin\": {\n    \"specorator\":     \"./scripts/specorator-bin.mjs\",   // existing\n    \"specorator-mcp\": \"./scripts/specorator-mcp-bin.mjs\" // new\n  },\n  \"files\": [\n    // existing entries...\n    \"mcp/\"   // new\n  ],\n  \"scripts\": {\n    // existing scripts...\n    \"mcp:server\": \"tsx mcp/src/index.ts\"   // dev convenience\n  },\n  \"dependencies\": {\n    \"tsx\": \"^4.20.6\",                          // existing\n    \"@modelcontextprotocol/sdk\": \"^1.x\",       // new\n    \"zod\": \"^3.x\",                             // new\n    \"gray-matter\": \"^4.x\",                     // new (or reuse existing yaml dep)\n    \"fast-glob\": \"^3.x\",                       // new\n    \"execa\": \"^9.x\"                            // new\n  }\n}\n```\n\n`vitest` and `typescript` are already in `devDependencies` — no additions needed for testing.\n\n### `.mcp.json` at project root (checked in, auto-loaded by Claude Code)\n\n```json\n{\n  \"mcpServers\": {\n    \"specorator\": {\n      \"type\": \"stdio\",\n      \"command\": \"specorator-mcp\",\n      \"env\": {\n        \"SPECORATOR_ROOT\": \".\"\n      }\n    }\n  }\n}\n```\n\nWhen running directly from the repo without installing globally:\n```json\n{\n  \"mcpServers\": {\n    \"specorator\": {\n      \"type\": \"stdio\",\n      \"command\": \"node\",\n      \"args\": [\"--import=tsx/esm\", \"mcp/src/index.ts\"],\n      \"env\": { \"SPECORATOR_ROOT\": \".\" }\n    }\n  }\n}\n```\n\n---\n\n## Architectural Overview\n\n### High-Level Runtime\n\n```\n┌─────────────────────────────────┐\n│ AI Clients                      │\n│ Claude Code · VSCode · Codex    │\n│ Terminal agents · Obsidian      │\n└───────────────┬─────────────────┘\n                │ MCP (stdio)\n┌───────────────▼─────────────────┐\n│   Specorator MCP Server v1      │\n│   (inside @luis85/agentic-wf)   │\n├─────────────────────────────────┤\n│ Tool Registry   Skill Registry  │\n│ Spec Registry   Template Engine │\n│ Command Registry                │\n└───────────────┬─────────────────┘\n                │\n┌───────────────▼─────────────────┐\n│ Same repo filesystem            │\n│ .claude/ · specs/ · templates/  │\n│ scripts/ · memory/ · docs/      │\n└─────────────────────────────────┘\n```\n\n### Four-Layer Clean Architecture\n\n```\nMCP Protocol Layer       exposes tools / resources / prompts\nApplication Layer        Specorator use cases: list skills, read state, run checks\nDomain Layer             Workflow, Stage, Skill, Command, Template, Spec, Gate\nInfrastructure Layer     Markdown filesystem, frontmatter parser, npm script runner\n```\n\n### Future subsystems (post-v1)\n\n| Subsystem | Phase |\n|---|---|\n| Memory Index | 4 — semantic search over `.claude/memory/` and `memory/` markdown |\n| Workflow Engine | 5 — multi-step orchestration, stage transitions |\n| Template Engine (full) | 3 — render + validate, not just list |\n| Event Bus | 6 — typed lifecycle events, workflow subscriptions |\n\n---\n\n## The Key Benefit: Structured Capability Discovery\n\nThe biggest benefit is not tool calling. It is structured capability discovery.\n\nWithout MCP, agents need to remember where files are, how scripts work, naming conventions, workflow sequences, and markdown schemas.\n\n**With MCP, agents ask dynamically:**\n\n> *What skills exist for requirements generation?*\n\nThe MCP server responds from the registry — no hardcoded paths, no manual instructions, no bespoke per-agent prompts.\n\n```json\n[\n  {\n    \"name\": \"pm\",\n    \"description\": \"Stage 3 — Produces requirements.md with EARS-formatted functional requirements\",\n    \"domain\": \"requirements\",\n    \"capabilities\": [\"ears-notation\", \"functional-requirements\", \"nfrs\"],\n    \"inputs\": [\"research.md\", \"idea.md\"]\n  }\n]\n```\n\n---\n\n## How Specorator's Primitives Map to MCP\n\n### Markdown → Persistent Semantic State\nThe MCP server indexes, validates, and exposes these as Resources:\n```\nspecs/<slug>/workflow-state.md   → Workflow state resource\nspecs/<slug>/spec.md             → Specification resource\n.claude/memory/*.md              → Memory resources\ndocs/adr/*.md                    → Decision resources\n```\n\n### Frontmatter → Dynamic Tool Registration\nStructured SKILL.md frontmatter drives **automatic skill discovery at server startup** — no hardcoded registration:\n\n```yaml\n---\ntype: Skill\ndomain: Requirements\ncapabilities:\n  - ears-notation\n  - requirements-generation\nentrypoint: scripts/generate-requirements.ts\ninputs:\n  - hypothesis: string\noutputs:\n  - requirements.md\n---\n```\n\nThe server reads this, builds the inputSchema, and registers the skill as a discoverable MCP tool.\n\n### Skills → Discoverable AI-Operable Capabilities\n`.claude/skills/*/SKILL.md` files already carry prompt strategy, execution strategy, constraints, and outputs. They need a standardized frontmatter schema and a skill-discovery endpoint to become fully MCP-operable.\n\n### Commands → Deterministic MCP Tools\nEvery `/spec:*`, `/discovery:*`, and `/quality:*` command maps to a deterministic MCP tool backed by the existing TypeScript scripts.\n\n### Templates → Output Contracts\nFiles in `templates/` exposed as discoverable and renderable contracts — not static files to locate manually.\n\n### Memory → Contextual Grounding (Phase 4)\n`.claude/memory/` and `memory/` markdown is already structured. Phase 4 makes it searchable and injectable without any file reorganisation.\n\n---\n\n## v1 MCP Surface\n\n### Tools\n\n| Tool | Description |\n|---|---|\n| `specorator.list_capabilities` | Return all registered tools, resources, and prompts with descriptions |\n| `specorator.list_commands` | List all workflow commands from `.claude/commands/` |\n| `specorator.list_skills` | List all skills from `.claude/skills/` with domain and capability tags |\n| `specorator.list_templates` | List available templates from `templates/` |\n| `specorator.list_specs` | List all feature slugs with current stage and status |\n| `specorator.read_resource` | Read any named resource by URI |\n| `specorator.get_workflow_state` | Return full workflow-state.md for a feature slug |\n| `specorator.get_next_stage` | Return the recommended next stage and its prerequisites for a feature |\n| `specorator.create_feature_workspace` | Create `specs/<slug>/` folder and `workflow-state.md` skeleton |\n| `specorator.render_template` | Render a named template with provided variables |\n| `specorator.run_check` | Run an allowlisted npm script check by name |\n| `specorator.run_verify` | Run the full `npm run verify` gate |\n\n**Security contract:** `run_check` accepts only names from the server-side allowlist. No free-form command execution.\n\n### Resources\n\n| URI | Description |\n|---|---|\n| `specorator://commands` | Index of all workflow commands |\n| `specorator://skills` | Index of all skills with metadata |\n| `specorator://templates` | Index of available templates |\n| `specorator://workflow` | 11-stage lifecycle definition with gate criteria |\n| `specorator://memory/constitution` | `memory/constitution.md` — governing principles |\n| `specorator://specs` | Index of all feature slugs with stage and status |\n| `specorator://specs/{slug}/state` | `workflow-state.md` for a feature |\n| `specorator://specs/{slug}/artifacts/{name}` | Any named artifact for a feature |\n| `specorator://quality/checks` | Available quality check scripts and their descriptions |\n\n### Prompts\n\n| Prompt | Description |\n|---|---|\n| `specorator/start-feature` | Guided prompt for starting a new feature |\n| `specorator/advance-stage` | Stage-advancement prompt with gate pre-check |\n| `specorator/gate-review` | Quality gate review for the current stage |\n| `specorator/discover-skills` | Discover available skills for a given domain |\n\n---\n\n## Folder Structure\n\n```\nmcp/\n└── src/\n    ├── index.ts               # entry: connects server to StdioServerTransport\n    ├── server.ts              # McpServer instantiation + tool/resource/prompt registration\n    ├── config.ts              # SPECORATOR_ROOT resolution, env config\n    ├── registry/\n    │   ├── command-registry.ts    # scans .claude/commands/, parses frontmatter\n    │   ├── skill-registry.ts      # scans .claude/skills/, parses frontmatter\n    │   ├── template-registry.ts   # scans templates/, parses frontmatter\n    │   └── spec-registry.ts       # scans specs/*/workflow-state.md\n    ├── resources/\n    │   └── resource-provider.ts   # resolves specorator:// URIs to markdown content\n    ├── tools/\n    │   ├── list-capabilities.ts\n    │   ├── workflow-state.ts      # get_workflow_state, get_next_stage\n    │   ├── render-template.ts\n    │   └── run-check.ts           # run_check, run_verify with allowlist\n    ├── execution/\n    │   ├── script-runner.ts       # wraps execa, captures stdout/stderr\n    │   └── allowlist.ts           # ALLOWED_SCRIPTS constant\n    └── markdown/\n        ├── frontmatter.ts         # gray-matter wrapper with Zod validation\n        └── markdown-reader.ts     # fast-glob file discovery\n\nscripts/\n└── specorator-mcp-bin.mjs     # bin wrapper (same pattern as specorator-bin.mjs)\n\ntests/\n└── mcp/                       # Vitest tests (vitest already in devDependencies)\n    ├── registry.test.ts\n    ├── workflow-state.test.ts\n    └── run-check.test.ts\n```\n\n---\n\n## Implementation Path\n\n### Step 1 — Add dependencies and wire entry point\n\n```bash\nnpm install @modelcontextprotocol/sdk zod gray-matter fast-glob execa\n```\n\nAdd `specorator-mcp` bin to `package.json`. Create `scripts/specorator-mcp-bin.mjs` following the same pattern as `scripts/specorator-bin.mjs`. Wire `mcp/src/index.ts` → `mcp/src/server.ts` → `StdioServerTransport`. Confirm the server starts and responds to `initialize`.\n\n### Step 2 — Build read-only discovery (lowest risk, highest value)\n\nImplement using the existing repo structure:\n- `specorator.list_commands` — `fast-glob(\".claude/commands/**/*.md\")` + frontmatter parse\n- `specorator.list_skills` — `fast-glob(\".claude/skills/**/*.md\")` + frontmatter parse\n- `specorator.list_templates` — `fast-glob(\"templates/*.md\")` + frontmatter parse\n- `specorator.list_specs` — `fast-glob(\"specs/*/workflow-state.md\")` + parse YAML header\n- `specorator.read_resource` — resolve `specorator://` URIs to file content\n\nZero side-effects. Gives immediate value on day one.\n\n### Step 3 — Add workflow awareness\n\nParse `specs/<slug>/workflow-state.md` (YAML frontmatter already machine-readable), `docs/specorator.md`, and `memory/constitution.md`:\n- `specorator.get_workflow_state`\n- `specorator.get_next_stage`\n- `specorator.create_feature_workspace` — writes only `workflow-state.md` skeleton\n\n### Step 4 — Add allowlisted script execution\n\n```typescript\n// mcp/src/execution/allowlist.ts\nexport const ALLOWED_SCRIPTS = [\n  \"doctor\",\n  \"verify\",\n  \"check:fast\",\n  \"check:content\",\n  \"check:workflow\",\n  \"check:frontmatter\",\n  \"check:traceability\",\n  \"quality:metrics\",\n] as const;\n```\n\n`run_check` validates the name against this list before invoking `execa(\"npm\", [\"run\", name])`. Hard rejection on any name not in the list — no fallthrough.\n\n### Step 5 — Add template rendering\n\n`specorator.render_template` reads from `templates/`, substitutes provided variables, returns rendered markdown. Agents use this to produce starter artifacts instead of improvising file structures.\n\n---\n\n## Minimal Server Stub\n\n```typescript\n// mcp/src/index.ts\nimport { McpServer } from \"@modelcontextprotocol/sdk/server/mcp.js\";\nimport { StdioServerTransport } from \"@modelcontextprotocol/sdk/server/stdio.js\";\nimport { z } from \"zod\";\nimport { execa } from \"execa\";\nimport { ALLOWED_SCRIPTS } from \"./execution/allowlist.js\";\n\nconst server = new McpServer({ name: \"specorator-mcp\", version: \"0.1.0\" });\n\nserver.registerTool(\n  \"specorator.run_verify\",\n  {\n    title: \"Run Specorator verification\",\n    description: \"Runs npm run verify in the Specorator repository.\",\n    inputSchema: z.object({}),\n  },\n  async () => {\n    const result = await execa(\"npm\", [\"run\", \"verify\"], {\n      cwd: process.env.SPECORATOR_ROOT ?? process.cwd(),\n      reject: false,\n    });\n    return {\n      content: [{ type: \"text\", text: result.stdout + \"\\n\" + result.stderr }],\n    };\n  }\n);\n\nconst transport = new StdioServerTransport();\nawait server.connect(transport);\n```\n\n> Never use `console.log` in a stdio server — it corrupts JSON-RPC. Use `console.error` for all server-side logging.\n\n---\n\n## Security Rule\n\n> Read broadly. Write narrowly. Execute only allowlisted scripts. Require human approval for destructive actions. Never expose arbitrary bash.\n\n- All tool inputs validated against Zod schemas before any filesystem touch\n- `run_check` rejects at the TypeScript level any name not in `ALLOWED_SCRIPTS`\n- Read-only tools need no confirmation gate\n- `create_feature_workspace` surfaces approval intent in its description\n- All tool invocations logged to `console.error` with timestamp, tool name, and inputs\n\n---\n\n## v1 Acceptance Criteria\n\n```\n[ ] specorator-mcp bin entry added to package.json\n[ ] mcp/ directory added to package.json files\n[ ] .mcp.json checked in at project root\n[ ] Claude/Codex/VSCode agent can list Specorator capabilities\n[ ] Agent can read workflow docs and memory via specorator:// resources\n[ ] Agent can inspect specs/<feature>/workflow-state.md\n[ ] Agent can identify the recommended next stage\n[ ] Agent can render a template into a proposed artifact\n[ ] Agent can run npm run verify through specorator.run_verify\n[ ] run_check rejects any script name not in ALLOWED_SCRIPTS\n[ ] All tools have Vitest unit tests under tests/mcp/\n[ ] No arbitrary filesystem writes outside specs/<slug>/\n[ ] No arbitrary shell execution\n[ ] Server starts cleanly via npx @luis85/agentic-workflow (specorator-mcp bin)\n```\n\n---\n\n## Future Phases (Post-v1)\n\n| Phase | Scope | Value |\n|---|---|---|\n| **2 — Skill registry** | Standardize SKILL.md frontmatter schema + `specorator.skill_describe`, `specorator.skill_execute` | Dynamic skill invocation; agents stop needing bespoke instructions |\n| **3 — Mutation tools** | `specorator.workflow_advance`, `specorator.artifact_validate`, gate criteria in JSON | Full lifecycle progression via MCP |\n| **4 — Memory Index** | `specorator.memory_load`, `specorator.memory_search`, `specorator.context_load` + minisearch | Persistent contextual grounding across sessions and agents |\n| **5 — Template engine (full)** | `specorator.template_validate`, output contract enforcement | Consistent artifact structure enforced at creation time |\n| **6 — Event bus** | Typed events (`stage.advanced`, `quality.failed`), `specorator.event_emit`, subscriptions | Event-driven multi-agent coordination without polling |\n| **7 — Remote transport** | Streamable HTTP + OAuth 2.1 | Multi-user / hosted; CI integration; webhook-triggered gate checks |\n\n---\n\n## Eight North Star Scenarios\n\nThese describe the system at full maturity, not v1 deliverables.\n\n1. **Unified agent runtime** — Claude, Codex, VSCode all share skills, memory, workflows, templates. Zero duplication.\n2. **Skill discovery** — Agent asks \"What can I do for analytics?\" — server responds from registry.\n3. **Context injection** — Agent requests full project context for a slug; server assembles state + architecture + decisions.\n4. **Workflow orchestration** — Agent triggers `start-prd-workflow`; MCP chains research → PRD → validation → backlog → commit.\n5. **Governance enforcement** — MCP validates frontmatter schemas, naming conventions, and state-transition rules consistently across all agents.\n6. **Agent specialization** — Research, PRD, Architecture, QA agents consume the same runtime with role-specific capability subsets.\n7. **Event-driven runtime** — `prd.created`, `stage.advanced`, `quality.failed` trigger subscribed workflows automatically.\n8. **Obsidian integration** — The vault becomes executable; skills in Obsidian delegate to the same MCP backend as Claude Code.\n\n---\n\n## Technical Stack\n\n| Layer | Technology | Status |\n|---|---|---|\n| **Storage** | Markdown + YAML frontmatter + JSON schemas | Existing |\n| **Runtime** | Node.js + TypeScript strict mode | Existing |\n| **Testing** | `vitest` | Already in devDependencies |\n| **Type-checking** | `typescript` | Already in devDependencies |\n| **MCP SDK** | `@modelcontextprotocol/sdk` | New dependency |\n| **Input validation** | `zod` | New dependency |\n| **Frontmatter parsing** | `gray-matter` (or existing `yaml` dep) | New dependency |\n| **File discovery** | `fast-glob` | New dependency |\n| **Script execution** | `execa` | New dependency |\n| **Markdown processing** | `unified` / `remark` | Phase 4+ |\n| **Search** | `minisearch` (v1) → `sqlite-vss` (later) | Phase 4 |\n| **Workflow state** | `eventemitter3` / `xstate` | Phase 6 |\n\n---\n\n## Reference Implementations\n\n| Project | Tools | Notable patterns |\n|---|---|---|\n| [spec-workflow-mcp (Pimzino)](https://github.com/Pimzino/spec-workflow-mcp) | Spec create/list, task execute, approve, bug report | Web dashboard, Docker, i18n, rate limiting, audit logs |\n| [specflow (lbruton)](https://github.com/lbruton/specflow) | Similar 3-stage pipeline | Real-time dashboard |\n| [mcp-server-spec-driven-development (formulahendry)](https://github.com/formulahendry/mcp-server-spec-driven-development) | `generate-requirements`, `generate-design`, `generate-code` | EARS format, published to npm |\n\nSpecorator's differentiator: all three wrap simple 3-stage pipelines. This server wraps a live 11-stage methodology with quality gates, EARS requirements, ADR traceability, and (post-v1) skill discovery, memory indexing, and event-driven orchestration. The server is the access layer; the methodology is the product.\n\n---\n\n## Open Questions\n\n1. **Frontmatter schema for skills:** Standardize `SKILL.md` frontmatter as a v1 prerequisite, or discover skills heuristically from existing structure first?\n2. **`get_next_stage` logic:** Parse `docs/specorator.md` for stage ordering, or maintain a `stages.json` manifest?\n3. **`gray-matter` vs `yaml`:** The `yaml` package is already in devDependencies — sufficient for frontmatter parsing, or is `gray-matter`'s markdown+YAML split worth the extra dependency?\n4. **`create_feature_workspace` guard:** Reject if slug already exists, or return existing state (idempotent upsert)?\n5. **Obsidian parity:** Should the MCP server also back the Specorator Obsidian plugin as a single runtime for both surfaces?\n\n---\n\n## The Convergence\n\n> You are not building \"an AI integration.\" You are building a **semantic operating system for knowledge work.**\n>\n> MCP is the protocol layer. Markdown is the persistence layer. TypeScript is the execution layer. Agents are interchangeable operators.\n\nThe MCP server is the binding layer. v1 is the foundation.\n\n---\n\n## Sources\n\n- [specorator-ecosystem#31 — Competitive research](https://github.com/Luis85/specorator-ecosystem/issues/31)\n- [Model Context Protocol — Build a server](https://modelcontextprotocol.io/docs/develop/build-server)\n- [MCP TypeScript SDK](https://github.com/modelcontextprotocol/typescript-sdk)\n- [Claude Code MCP integration docs](https://code.claude.com/docs/en/mcp)\n- [MCP Developer Guide 2026 (Lushbinary)](https://lushbinary.com/blog/mcp-model-context-protocol-developer-guide-2026/)\n- [MCP Primitives — Tools, Resources, Prompts (DEV)](https://dev.to/aws-heroes/mcp-prompts-and-resources-the-primitives-youre-not-using-3oo1)\n- [spec-workflow-mcp reference implementation](https://github.com/Pimzino/spec-workflow-mcp)\n- [mcp-server-spec-driven-development reference implementation](https://github.com/formulahendry/mcp-server-spec-driven-development)\n- [Build MCP Server with TypeScript: Complete Tutorial 2026](https://mcpize.com/blog/mcp-server-typescript)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/316/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/316/timeline",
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
        "state_reason": null,
        "pinned_comment": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25227912567,
      "node_id": "LE_lADOSNUxQM8AAAABBdfNEc8AAAAF37Nldw",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25227912567",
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
      "created_at": "2026-05-06T16:42:30Z",
      "label": {
        "name": "research",
        "color": "ededed"
      },
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/316",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/316/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/316/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/316/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/issues/316",
        "id": 4392996113,
        "node_id": "I_kwDOSNUxQM8AAAABBdfNEQ",
        "number": 316,
        "title": "feat: Add Specorator MCP Server v1 — capability broker for workflow discovery and safe local execution",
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
            "id": 10796282344,
            "node_id": "LA_kwDOSNUxQM8AAAACg4Ix6A",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/enhancement",
            "name": "enhancement",
            "color": "a2eeef",
            "default": true,
            "description": "New feature or request"
          },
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
            "id": 10880931660,
            "node_id": "LA_kwDOSNUxQM8AAAACiI3XTA",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/research",
            "name": "research",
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
        "state": "open",
        "locked": false,
        "assignees": [],
        "milestone": null,
        "comments": 1,
        "created_at": "2026-05-06T16:42:28Z",
        "updated_at": "2026-05-06T17:26:45Z",
        "closed_at": null,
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
        "body": "> **Context:** Follows competitive research in [specorator-ecosystem#31](https://github.com/Luis85/specorator-ecosystem/issues/31), which identifies an MCP server as the highest-priority strategic action. Two rounds of architectural analysis have shaped this issue: a vision layer (what the server becomes) and a v1 scoping layer (what ships first and why). Both are captured here.\n\n---\n\n## North Star: The Semantic OS Vision\n\nSpecorator already contains all the ingredients of an agentic operating system:\n\n| Ingredient | Current role | Ideal role |\n|---|---|---|\n| Markdown files | Documentation | Persistent semantic state — entities, artifacts, memory |\n| YAML frontmatter | Metadata | Lightweight DB schema + dynamic tool registration |\n| TypeScript scripts | Automation | Deterministic execution layer |\n| Skills & commands | Reusable how-tos | Discoverable AI-operable capabilities |\n| Local agents (Claude, Codex, VSCode) | Separate consumers | Interchangeable operators on shared capabilities |\n| Obsidian/vault | Note surface | Executable, queryable knowledge graph |\n| Event-driven thinking | Workflow pattern | Typed event bus + orchestration runtime |\n\nRight now those pieces are loosely connected, duplicated across agents, manually discoverable, inconsistently executed, and hard to govern. An MCP server is the binding layer that makes them composable.\n\nWithout MCP:\n```\nAgent → prompt engineering → manual scripts → hardcoded paths → duplicated logic\n```\n\nWith the Specorator MCP Server:\n```\nAgent → MCP Server → skills / templates / memory / scripts / workflows / commands / execution runtime\n```\n\n---\n\n## Core Design Principle: Capability Broker First\n\n> **Do not make the MCP server the workflow brain. Make it the capability broker.**\n\nThe agents still reason. The MCP server provides trusted context, allowed actions, workflow state, templates, validation, and deterministic checks. Orchestration comes later.\n\nThis principle governs every v1 decision:\n- Read broadly, write narrowly, execute only allowlisted scripts\n- No autonomous background loops in v1\n- No remote server in v1\n- No GitHub write automation in v1\n- No full workflow engine in v1\n- No uncontrolled shell execution — ever\n\n---\n\n## v1 Scope\n\n**Location:** `mcp/` directory in the existing `@luis85/agentic-workflow` repo — no separate package, no workspace split. The MCP server ships as part of the same npm package with a new `specorator-mcp` bin entry alongside the existing `specorator` bin.\n\n**v1 Goal:** Make Specorator discoverable, queryable, and safely executable by multiple local agents — Claude Code, Codex CLI, VSCode agents, terminal runtimes — through one standardized interface.\n\n**Not in v1:** no event bus, no memory index, no workflow engine, no remote transport, no GitHub API wrapping.\n\n---\n\n## Package Integration\n\n### `package.json` additions\n\n```jsonc\n{\n  \"bin\": {\n    \"specorator\":     \"./scripts/specorator-bin.mjs\",   // existing\n    \"specorator-mcp\": \"./scripts/specorator-mcp-bin.mjs\" // new\n  },\n  \"files\": [\n    // existing entries...\n    \"mcp/\"   // new\n  ],\n  \"scripts\": {\n    // existing scripts...\n    \"mcp:server\": \"tsx mcp/src/index.ts\"   // dev convenience\n  },\n  \"dependencies\": {\n    \"tsx\": \"^4.20.6\",                          // existing\n    \"@modelcontextprotocol/sdk\": \"^1.x\",       // new\n    \"zod\": \"^3.x\",                             // new\n    \"gray-matter\": \"^4.x\",                     // new (or reuse existing yaml dep)\n    \"fast-glob\": \"^3.x\",                       // new\n    \"execa\": \"^9.x\"                            // new\n  }\n}\n```\n\n`vitest` and `typescript` are already in `devDependencies` — no additions needed for testing.\n\n### `.mcp.json` at project root (checked in, auto-loaded by Claude Code)\n\n```json\n{\n  \"mcpServers\": {\n    \"specorator\": {\n      \"type\": \"stdio\",\n      \"command\": \"specorator-mcp\",\n      \"env\": {\n        \"SPECORATOR_ROOT\": \".\"\n      }\n    }\n  }\n}\n```\n\nWhen running directly from the repo without installing globally:\n```json\n{\n  \"mcpServers\": {\n    \"specorator\": {\n      \"type\": \"stdio\",\n      \"command\": \"node\",\n      \"args\": [\"--import=tsx/esm\", \"mcp/src/index.ts\"],\n      \"env\": { \"SPECORATOR_ROOT\": \".\" }\n    }\n  }\n}\n```\n\n---\n\n## Architectural Overview\n\n### High-Level Runtime\n\n```\n┌─────────────────────────────────┐\n│ AI Clients                      │\n│ Claude Code · VSCode · Codex    │\n│ Terminal agents · Obsidian      │\n└───────────────┬─────────────────┘\n                │ MCP (stdio)\n┌───────────────▼─────────────────┐\n│   Specorator MCP Server v1      │\n│   (inside @luis85/agentic-wf)   │\n├─────────────────────────────────┤\n│ Tool Registry   Skill Registry  │\n│ Spec Registry   Template Engine │\n│ Command Registry                │\n└───────────────┬─────────────────┘\n                │\n┌───────────────▼─────────────────┐\n│ Same repo filesystem            │\n│ .claude/ · specs/ · templates/  │\n│ scripts/ · memory/ · docs/      │\n└─────────────────────────────────┘\n```\n\n### Four-Layer Clean Architecture\n\n```\nMCP Protocol Layer       exposes tools / resources / prompts\nApplication Layer        Specorator use cases: list skills, read state, run checks\nDomain Layer             Workflow, Stage, Skill, Command, Template, Spec, Gate\nInfrastructure Layer     Markdown filesystem, frontmatter parser, npm script runner\n```\n\n### Future subsystems (post-v1)\n\n| Subsystem | Phase |\n|---|---|\n| Memory Index | 4 — semantic search over `.claude/memory/` and `memory/` markdown |\n| Workflow Engine | 5 — multi-step orchestration, stage transitions |\n| Template Engine (full) | 3 — render + validate, not just list |\n| Event Bus | 6 — typed lifecycle events, workflow subscriptions |\n\n---\n\n## The Key Benefit: Structured Capability Discovery\n\nThe biggest benefit is not tool calling. It is structured capability discovery.\n\nWithout MCP, agents need to remember where files are, how scripts work, naming conventions, workflow sequences, and markdown schemas.\n\n**With MCP, agents ask dynamically:**\n\n> *What skills exist for requirements generation?*\n\nThe MCP server responds from the registry — no hardcoded paths, no manual instructions, no bespoke per-agent prompts.\n\n```json\n[\n  {\n    \"name\": \"pm\",\n    \"description\": \"Stage 3 — Produces requirements.md with EARS-formatted functional requirements\",\n    \"domain\": \"requirements\",\n    \"capabilities\": [\"ears-notation\", \"functional-requirements\", \"nfrs\"],\n    \"inputs\": [\"research.md\", \"idea.md\"]\n  }\n]\n```\n\n---\n\n## How Specorator's Primitives Map to MCP\n\n### Markdown → Persistent Semantic State\nThe MCP server indexes, validates, and exposes these as Resources:\n```\nspecs/<slug>/workflow-state.md   → Workflow state resource\nspecs/<slug>/spec.md             → Specification resource\n.claude/memory/*.md              → Memory resources\ndocs/adr/*.md                    → Decision resources\n```\n\n### Frontmatter → Dynamic Tool Registration\nStructured SKILL.md frontmatter drives **automatic skill discovery at server startup** — no hardcoded registration:\n\n```yaml\n---\ntype: Skill\ndomain: Requirements\ncapabilities:\n  - ears-notation\n  - requirements-generation\nentrypoint: scripts/generate-requirements.ts\ninputs:\n  - hypothesis: string\noutputs:\n  - requirements.md\n---\n```\n\nThe server reads this, builds the inputSchema, and registers the skill as a discoverable MCP tool.\n\n### Skills → Discoverable AI-Operable Capabilities\n`.claude/skills/*/SKILL.md` files already carry prompt strategy, execution strategy, constraints, and outputs. They need a standardized frontmatter schema and a skill-discovery endpoint to become fully MCP-operable.\n\n### Commands → Deterministic MCP Tools\nEvery `/spec:*`, `/discovery:*`, and `/quality:*` command maps to a deterministic MCP tool backed by the existing TypeScript scripts.\n\n### Templates → Output Contracts\nFiles in `templates/` exposed as discoverable and renderable contracts — not static files to locate manually.\n\n### Memory → Contextual Grounding (Phase 4)\n`.claude/memory/` and `memory/` markdown is already structured. Phase 4 makes it searchable and injectable without any file reorganisation.\n\n---\n\n## v1 MCP Surface\n\n### Tools\n\n| Tool | Description |\n|---|---|\n| `specorator.list_capabilities` | Return all registered tools, resources, and prompts with descriptions |\n| `specorator.list_commands` | List all workflow commands from `.claude/commands/` |\n| `specorator.list_skills` | List all skills from `.claude/skills/` with domain and capability tags |\n| `specorator.list_templates` | List available templates from `templates/` |\n| `specorator.list_specs` | List all feature slugs with current stage and status |\n| `specorator.read_resource` | Read any named resource by URI |\n| `specorator.get_workflow_state` | Return full workflow-state.md for a feature slug |\n| `specorator.get_next_stage` | Return the recommended next stage and its prerequisites for a feature |\n| `specorator.create_feature_workspace` | Create `specs/<slug>/` folder and `workflow-state.md` skeleton |\n| `specorator.render_template` | Render a named template with provided variables |\n| `specorator.run_check` | Run an allowlisted npm script check by name |\n| `specorator.run_verify` | Run the full `npm run verify` gate |\n\n**Security contract:** `run_check` accepts only names from the server-side allowlist. No free-form command execution.\n\n### Resources\n\n| URI | Description |\n|---|---|\n| `specorator://commands` | Index of all workflow commands |\n| `specorator://skills` | Index of all skills with metadata |\n| `specorator://templates` | Index of available templates |\n| `specorator://workflow` | 11-stage lifecycle definition with gate criteria |\n| `specorator://memory/constitution` | `memory/constitution.md` — governing principles |\n| `specorator://specs` | Index of all feature slugs with stage and status |\n| `specorator://specs/{slug}/state` | `workflow-state.md` for a feature |\n| `specorator://specs/{slug}/artifacts/{name}` | Any named artifact for a feature |\n| `specorator://quality/checks` | Available quality check scripts and their descriptions |\n\n### Prompts\n\n| Prompt | Description |\n|---|---|\n| `specorator/start-feature` | Guided prompt for starting a new feature |\n| `specorator/advance-stage` | Stage-advancement prompt with gate pre-check |\n| `specorator/gate-review` | Quality gate review for the current stage |\n| `specorator/discover-skills` | Discover available skills for a given domain |\n\n---\n\n## Folder Structure\n\n```\nmcp/\n└── src/\n    ├── index.ts               # entry: connects server to StdioServerTransport\n    ├── server.ts              # McpServer instantiation + tool/resource/prompt registration\n    ├── config.ts              # SPECORATOR_ROOT resolution, env config\n    ├── registry/\n    │   ├── command-registry.ts    # scans .claude/commands/, parses frontmatter\n    │   ├── skill-registry.ts      # scans .claude/skills/, parses frontmatter\n    │   ├── template-registry.ts   # scans templates/, parses frontmatter\n    │   └── spec-registry.ts       # scans specs/*/workflow-state.md\n    ├── resources/\n    │   └── resource-provider.ts   # resolves specorator:// URIs to markdown content\n    ├── tools/\n    │   ├── list-capabilities.ts\n    │   ├── workflow-state.ts      # get_workflow_state, get_next_stage\n    │   ├── render-template.ts\n    │   └── run-check.ts           # run_check, run_verify with allowlist\n    ├── execution/\n    │   ├── script-runner.ts       # wraps execa, captures stdout/stderr\n    │   └── allowlist.ts           # ALLOWED_SCRIPTS constant\n    └── markdown/\n        ├── frontmatter.ts         # gray-matter wrapper with Zod validation\n        └── markdown-reader.ts     # fast-glob file discovery\n\nscripts/\n└── specorator-mcp-bin.mjs     # bin wrapper (same pattern as specorator-bin.mjs)\n\ntests/\n└── mcp/                       # Vitest tests (vitest already in devDependencies)\n    ├── registry.test.ts\n    ├── workflow-state.test.ts\n    └── run-check.test.ts\n```\n\n---\n\n## Implementation Path\n\n### Step 1 — Add dependencies and wire entry point\n\n```bash\nnpm install @modelcontextprotocol/sdk zod gray-matter fast-glob execa\n```\n\nAdd `specorator-mcp` bin to `package.json`. Create `scripts/specorator-mcp-bin.mjs` following the same pattern as `scripts/specorator-bin.mjs`. Wire `mcp/src/index.ts` → `mcp/src/server.ts` → `StdioServerTransport`. Confirm the server starts and responds to `initialize`.\n\n### Step 2 — Build read-only discovery (lowest risk, highest value)\n\nImplement using the existing repo structure:\n- `specorator.list_commands` — `fast-glob(\".claude/commands/**/*.md\")` + frontmatter parse\n- `specorator.list_skills` — `fast-glob(\".claude/skills/**/*.md\")` + frontmatter parse\n- `specorator.list_templates` — `fast-glob(\"templates/*.md\")` + frontmatter parse\n- `specorator.list_specs` — `fast-glob(\"specs/*/workflow-state.md\")` + parse YAML header\n- `specorator.read_resource` — resolve `specorator://` URIs to file content\n\nZero side-effects. Gives immediate value on day one.\n\n### Step 3 — Add workflow awareness\n\nParse `specs/<slug>/workflow-state.md` (YAML frontmatter already machine-readable), `docs/specorator.md`, and `memory/constitution.md`:\n- `specorator.get_workflow_state`\n- `specorator.get_next_stage`\n- `specorator.create_feature_workspace` — writes only `workflow-state.md` skeleton\n\n### Step 4 — Add allowlisted script execution\n\n```typescript\n// mcp/src/execution/allowlist.ts\nexport const ALLOWED_SCRIPTS = [\n  \"doctor\",\n  \"verify\",\n  \"check:fast\",\n  \"check:content\",\n  \"check:workflow\",\n  \"check:frontmatter\",\n  \"check:traceability\",\n  \"quality:metrics\",\n] as const;\n```\n\n`run_check` validates the name against this list before invoking `execa(\"npm\", [\"run\", name])`. Hard rejection on any name not in the list — no fallthrough.\n\n### Step 5 — Add template rendering\n\n`specorator.render_template` reads from `templates/`, substitutes provided variables, returns rendered markdown. Agents use this to produce starter artifacts instead of improvising file structures.\n\n---\n\n## Minimal Server Stub\n\n```typescript\n// mcp/src/index.ts\nimport { McpServer } from \"@modelcontextprotocol/sdk/server/mcp.js\";\nimport { StdioServerTransport } from \"@modelcontextprotocol/sdk/server/stdio.js\";\nimport { z } from \"zod\";\nimport { execa } from \"execa\";\nimport { ALLOWED_SCRIPTS } from \"./execution/allowlist.js\";\n\nconst server = new McpServer({ name: \"specorator-mcp\", version: \"0.1.0\" });\n\nserver.registerTool(\n  \"specorator.run_verify\",\n  {\n    title: \"Run Specorator verification\",\n    description: \"Runs npm run verify in the Specorator repository.\",\n    inputSchema: z.object({}),\n  },\n  async () => {\n    const result = await execa(\"npm\", [\"run\", \"verify\"], {\n      cwd: process.env.SPECORATOR_ROOT ?? process.cwd(),\n      reject: false,\n    });\n    return {\n      content: [{ type: \"text\", text: result.stdout + \"\\n\" + result.stderr }],\n    };\n  }\n);\n\nconst transport = new StdioServerTransport();\nawait server.connect(transport);\n```\n\n> Never use `console.log` in a stdio server — it corrupts JSON-RPC. Use `console.error` for all server-side logging.\n\n---\n\n## Security Rule\n\n> Read broadly. Write narrowly. Execute only allowlisted scripts. Require human approval for destructive actions. Never expose arbitrary bash.\n\n- All tool inputs validated against Zod schemas before any filesystem touch\n- `run_check` rejects at the TypeScript level any name not in `ALLOWED_SCRIPTS`\n- Read-only tools need no confirmation gate\n- `create_feature_workspace` surfaces approval intent in its description\n- All tool invocations logged to `console.error` with timestamp, tool name, and inputs\n\n---\n\n## v1 Acceptance Criteria\n\n```\n[ ] specorator-mcp bin entry added to package.json\n[ ] mcp/ directory added to package.json files\n[ ] .mcp.json checked in at project root\n[ ] Claude/Codex/VSCode agent can list Specorator capabilities\n[ ] Agent can read workflow docs and memory via specorator:// resources\n[ ] Agent can inspect specs/<feature>/workflow-state.md\n[ ] Agent can identify the recommended next stage\n[ ] Agent can render a template into a proposed artifact\n[ ] Agent can run npm run verify through specorator.run_verify\n[ ] run_check rejects any script name not in ALLOWED_SCRIPTS\n[ ] All tools have Vitest unit tests under tests/mcp/\n[ ] No arbitrary filesystem writes outside specs/<slug>/\n[ ] No arbitrary shell execution\n[ ] Server starts cleanly via npx @luis85/agentic-workflow (specorator-mcp bin)\n```\n\n---\n\n## Future Phases (Post-v1)\n\n| Phase | Scope | Value |\n|---|---|---|\n| **2 — Skill registry** | Standardize SKILL.md frontmatter schema + `specorator.skill_describe`, `specorator.skill_execute` | Dynamic skill invocation; agents stop needing bespoke instructions |\n| **3 — Mutation tools** | `specorator.workflow_advance`, `specorator.artifact_validate`, gate criteria in JSON | Full lifecycle progression via MCP |\n| **4 — Memory Index** | `specorator.memory_load`, `specorator.memory_search`, `specorator.context_load` + minisearch | Persistent contextual grounding across sessions and agents |\n| **5 — Template engine (full)** | `specorator.template_validate`, output contract enforcement | Consistent artifact structure enforced at creation time |\n| **6 — Event bus** | Typed events (`stage.advanced`, `quality.failed`), `specorator.event_emit`, subscriptions | Event-driven multi-agent coordination without polling |\n| **7 — Remote transport** | Streamable HTTP + OAuth 2.1 | Multi-user / hosted; CI integration; webhook-triggered gate checks |\n\n---\n\n## Eight North Star Scenarios\n\nThese describe the system at full maturity, not v1 deliverables.\n\n1. **Unified agent runtime** — Claude, Codex, VSCode all share skills, memory, workflows, templates. Zero duplication.\n2. **Skill discovery** — Agent asks \"What can I do for analytics?\" — server responds from registry.\n3. **Context injection** — Agent requests full project context for a slug; server assembles state + architecture + decisions.\n4. **Workflow orchestration** — Agent triggers `start-prd-workflow`; MCP chains research → PRD → validation → backlog → commit.\n5. **Governance enforcement** — MCP validates frontmatter schemas, naming conventions, and state-transition rules consistently across all agents.\n6. **Agent specialization** — Research, PRD, Architecture, QA agents consume the same runtime with role-specific capability subsets.\n7. **Event-driven runtime** — `prd.created`, `stage.advanced`, `quality.failed` trigger subscribed workflows automatically.\n8. **Obsidian integration** — The vault becomes executable; skills in Obsidian delegate to the same MCP backend as Claude Code.\n\n---\n\n## Technical Stack\n\n| Layer | Technology | Status |\n|---|---|---|\n| **Storage** | Markdown + YAML frontmatter + JSON schemas | Existing |\n| **Runtime** | Node.js + TypeScript strict mode | Existing |\n| **Testing** | `vitest` | Already in devDependencies |\n| **Type-checking** | `typescript` | Already in devDependencies |\n| **MCP SDK** | `@modelcontextprotocol/sdk` | New dependency |\n| **Input validation** | `zod` | New dependency |\n| **Frontmatter parsing** | `gray-matter` (or existing `yaml` dep) | New dependency |\n| **File discovery** | `fast-glob` | New dependency |\n| **Script execution** | `execa` | New dependency |\n| **Markdown processing** | `unified` / `remark` | Phase 4+ |\n| **Search** | `minisearch` (v1) → `sqlite-vss` (later) | Phase 4 |\n| **Workflow state** | `eventemitter3` / `xstate` | Phase 6 |\n\n---\n\n## Reference Implementations\n\n| Project | Tools | Notable patterns |\n|---|---|---|\n| [spec-workflow-mcp (Pimzino)](https://github.com/Pimzino/spec-workflow-mcp) | Spec create/list, task execute, approve, bug report | Web dashboard, Docker, i18n, rate limiting, audit logs |\n| [specflow (lbruton)](https://github.com/lbruton/specflow) | Similar 3-stage pipeline | Real-time dashboard |\n| [mcp-server-spec-driven-development (formulahendry)](https://github.com/formulahendry/mcp-server-spec-driven-development) | `generate-requirements`, `generate-design`, `generate-code` | EARS format, published to npm |\n\nSpecorator's differentiator: all three wrap simple 3-stage pipelines. This server wraps a live 11-stage methodology with quality gates, EARS requirements, ADR traceability, and (post-v1) skill discovery, memory indexing, and event-driven orchestration. The server is the access layer; the methodology is the product.\n\n---\n\n## Open Questions\n\n1. **Frontmatter schema for skills:** Standardize `SKILL.md` frontmatter as a v1 prerequisite, or discover skills heuristically from existing structure first?\n2. **`get_next_stage` logic:** Parse `docs/specorator.md` for stage ordering, or maintain a `stages.json` manifest?\n3. **`gray-matter` vs `yaml`:** The `yaml` package is already in devDependencies — sufficient for frontmatter parsing, or is `gray-matter`'s markdown+YAML split worth the extra dependency?\n4. **`create_feature_workspace` guard:** Reject if slug already exists, or return existing state (idempotent upsert)?\n5. **Obsidian parity:** Should the MCP server also back the Specorator Obsidian plugin as a single runtime for both surfaces?\n\n---\n\n## The Convergence\n\n> You are not building \"an AI integration.\" You are building a **semantic operating system for knowledge work.**\n>\n> MCP is the protocol layer. Markdown is the persistence layer. TypeScript is the execution layer. Agents are interchangeable operators.\n\nThe MCP server is the binding layer. v1 is the foundation.\n\n---\n\n## Sources\n\n- [specorator-ecosystem#31 — Competitive research](https://github.com/Luis85/specorator-ecosystem/issues/31)\n- [Model Context Protocol — Build a server](https://modelcontextprotocol.io/docs/develop/build-server)\n- [MCP TypeScript SDK](https://github.com/modelcontextprotocol/typescript-sdk)\n- [Claude Code MCP integration docs](https://code.claude.com/docs/en/mcp)\n- [MCP Developer Guide 2026 (Lushbinary)](https://lushbinary.com/blog/mcp-model-context-protocol-developer-guide-2026/)\n- [MCP Primitives — Tools, Resources, Prompts (DEV)](https://dev.to/aws-heroes/mcp-prompts-and-resources-the-primitives-youre-not-using-3oo1)\n- [spec-workflow-mcp reference implementation](https://github.com/Pimzino/spec-workflow-mcp)\n- [mcp-server-spec-driven-development reference implementation](https://github.com/formulahendry/mcp-server-spec-driven-development)\n- [Build MCP Server with TypeScript: Complete Tutorial 2026](https://mcpize.com/blog/mcp-server-typescript)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/316/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/316/timeline",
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
        "state_reason": null,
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
      "id": 25227912484,
      "node_id": "LE_lADOSNUxQM8AAAABBdfNEc8AAAAF37NlJA",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25227912484",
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
      "created_at": "2026-05-06T16:42:30Z",
      "label": {
        "name": "enhancement",
        "color": "a2eeef"
      },
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/316",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/316/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/316/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/316/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/issues/316",
        "id": 4392996113,
        "node_id": "I_kwDOSNUxQM8AAAABBdfNEQ",
        "number": 316,
        "title": "feat: Add Specorator MCP Server v1 — capability broker for workflow discovery and safe local execution",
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
            "id": 10796282344,
            "node_id": "LA_kwDOSNUxQM8AAAACg4Ix6A",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/enhancement",
            "name": "enhancement",
            "color": "a2eeef",
            "default": true,
            "description": "New feature or request"
          },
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
            "id": 10880931660,
            "node_id": "LA_kwDOSNUxQM8AAAACiI3XTA",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/research",
            "name": "research",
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
        "state": "open",
        "locked": false,
        "assignees": [],
        "milestone": null,
        "comments": 1,
        "created_at": "2026-05-06T16:42:28Z",
        "updated_at": "2026-05-06T17:26:45Z",
        "closed_at": null,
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
        "body": "> **Context:** Follows competitive research in [specorator-ecosystem#31](https://github.com/Luis85/specorator-ecosystem/issues/31), which identifies an MCP server as the highest-priority strategic action. Two rounds of architectural analysis have shaped this issue: a vision layer (what the server becomes) and a v1 scoping layer (what ships first and why). Both are captured here.\n\n---\n\n## North Star: The Semantic OS Vision\n\nSpecorator already contains all the ingredients of an agentic operating system:\n\n| Ingredient | Current role | Ideal role |\n|---|---|---|\n| Markdown files | Documentation | Persistent semantic state — entities, artifacts, memory |\n| YAML frontmatter | Metadata | Lightweight DB schema + dynamic tool registration |\n| TypeScript scripts | Automation | Deterministic execution layer |\n| Skills & commands | Reusable how-tos | Discoverable AI-operable capabilities |\n| Local agents (Claude, Codex, VSCode) | Separate consumers | Interchangeable operators on shared capabilities |\n| Obsidian/vault | Note surface | Executable, queryable knowledge graph |\n| Event-driven thinking | Workflow pattern | Typed event bus + orchestration runtime |\n\nRight now those pieces are loosely connected, duplicated across agents, manually discoverable, inconsistently executed, and hard to govern. An MCP server is the binding layer that makes them composable.\n\nWithout MCP:\n```\nAgent → prompt engineering → manual scripts → hardcoded paths → duplicated logic\n```\n\nWith the Specorator MCP Server:\n```\nAgent → MCP Server → skills / templates / memory / scripts / workflows / commands / execution runtime\n```\n\n---\n\n## Core Design Principle: Capability Broker First\n\n> **Do not make the MCP server the workflow brain. Make it the capability broker.**\n\nThe agents still reason. The MCP server provides trusted context, allowed actions, workflow state, templates, validation, and deterministic checks. Orchestration comes later.\n\nThis principle governs every v1 decision:\n- Read broadly, write narrowly, execute only allowlisted scripts\n- No autonomous background loops in v1\n- No remote server in v1\n- No GitHub write automation in v1\n- No full workflow engine in v1\n- No uncontrolled shell execution — ever\n\n---\n\n## v1 Scope\n\n**Location:** `mcp/` directory in the existing `@luis85/agentic-workflow` repo — no separate package, no workspace split. The MCP server ships as part of the same npm package with a new `specorator-mcp` bin entry alongside the existing `specorator` bin.\n\n**v1 Goal:** Make Specorator discoverable, queryable, and safely executable by multiple local agents — Claude Code, Codex CLI, VSCode agents, terminal runtimes — through one standardized interface.\n\n**Not in v1:** no event bus, no memory index, no workflow engine, no remote transport, no GitHub API wrapping.\n\n---\n\n## Package Integration\n\n### `package.json` additions\n\n```jsonc\n{\n  \"bin\": {\n    \"specorator\":     \"./scripts/specorator-bin.mjs\",   // existing\n    \"specorator-mcp\": \"./scripts/specorator-mcp-bin.mjs\" // new\n  },\n  \"files\": [\n    // existing entries...\n    \"mcp/\"   // new\n  ],\n  \"scripts\": {\n    // existing scripts...\n    \"mcp:server\": \"tsx mcp/src/index.ts\"   // dev convenience\n  },\n  \"dependencies\": {\n    \"tsx\": \"^4.20.6\",                          // existing\n    \"@modelcontextprotocol/sdk\": \"^1.x\",       // new\n    \"zod\": \"^3.x\",                             // new\n    \"gray-matter\": \"^4.x\",                     // new (or reuse existing yaml dep)\n    \"fast-glob\": \"^3.x\",                       // new\n    \"execa\": \"^9.x\"                            // new\n  }\n}\n```\n\n`vitest` and `typescript` are already in `devDependencies` — no additions needed for testing.\n\n### `.mcp.json` at project root (checked in, auto-loaded by Claude Code)\n\n```json\n{\n  \"mcpServers\": {\n    \"specorator\": {\n      \"type\": \"stdio\",\n      \"command\": \"specorator-mcp\",\n      \"env\": {\n        \"SPECORATOR_ROOT\": \".\"\n      }\n    }\n  }\n}\n```\n\nWhen running directly from the repo without installing globally:\n```json\n{\n  \"mcpServers\": {\n    \"specorator\": {\n      \"type\": \"stdio\",\n      \"command\": \"node\",\n      \"args\": [\"--import=tsx/esm\", \"mcp/src/index.ts\"],\n      \"env\": { \"SPECORATOR_ROOT\": \".\" }\n    }\n  }\n}\n```\n\n---\n\n## Architectural Overview\n\n### High-Level Runtime\n\n```\n┌─────────────────────────────────┐\n│ AI Clients                      │\n│ Claude Code · VSCode · Codex    │\n│ Terminal agents · Obsidian      │\n└───────────────┬─────────────────┘\n                │ MCP (stdio)\n┌───────────────▼─────────────────┐\n│   Specorator MCP Server v1      │\n│   (inside @luis85/agentic-wf)   │\n├─────────────────────────────────┤\n│ Tool Registry   Skill Registry  │\n│ Spec Registry   Template Engine │\n│ Command Registry                │\n└───────────────┬─────────────────┘\n                │\n┌───────────────▼─────────────────┐\n│ Same repo filesystem            │\n│ .claude/ · specs/ · templates/  │\n│ scripts/ · memory/ · docs/      │\n└─────────────────────────────────┘\n```\n\n### Four-Layer Clean Architecture\n\n```\nMCP Protocol Layer       exposes tools / resources / prompts\nApplication Layer        Specorator use cases: list skills, read state, run checks\nDomain Layer             Workflow, Stage, Skill, Command, Template, Spec, Gate\nInfrastructure Layer     Markdown filesystem, frontmatter parser, npm script runner\n```\n\n### Future subsystems (post-v1)\n\n| Subsystem | Phase |\n|---|---|\n| Memory Index | 4 — semantic search over `.claude/memory/` and `memory/` markdown |\n| Workflow Engine | 5 — multi-step orchestration, stage transitions |\n| Template Engine (full) | 3 — render + validate, not just list |\n| Event Bus | 6 — typed lifecycle events, workflow subscriptions |\n\n---\n\n## The Key Benefit: Structured Capability Discovery\n\nThe biggest benefit is not tool calling. It is structured capability discovery.\n\nWithout MCP, agents need to remember where files are, how scripts work, naming conventions, workflow sequences, and markdown schemas.\n\n**With MCP, agents ask dynamically:**\n\n> *What skills exist for requirements generation?*\n\nThe MCP server responds from the registry — no hardcoded paths, no manual instructions, no bespoke per-agent prompts.\n\n```json\n[\n  {\n    \"name\": \"pm\",\n    \"description\": \"Stage 3 — Produces requirements.md with EARS-formatted functional requirements\",\n    \"domain\": \"requirements\",\n    \"capabilities\": [\"ears-notation\", \"functional-requirements\", \"nfrs\"],\n    \"inputs\": [\"research.md\", \"idea.md\"]\n  }\n]\n```\n\n---\n\n## How Specorator's Primitives Map to MCP\n\n### Markdown → Persistent Semantic State\nThe MCP server indexes, validates, and exposes these as Resources:\n```\nspecs/<slug>/workflow-state.md   → Workflow state resource\nspecs/<slug>/spec.md             → Specification resource\n.claude/memory/*.md              → Memory resources\ndocs/adr/*.md                    → Decision resources\n```\n\n### Frontmatter → Dynamic Tool Registration\nStructured SKILL.md frontmatter drives **automatic skill discovery at server startup** — no hardcoded registration:\n\n```yaml\n---\ntype: Skill\ndomain: Requirements\ncapabilities:\n  - ears-notation\n  - requirements-generation\nentrypoint: scripts/generate-requirements.ts\ninputs:\n  - hypothesis: string\noutputs:\n  - requirements.md\n---\n```\n\nThe server reads this, builds the inputSchema, and registers the skill as a discoverable MCP tool.\n\n### Skills → Discoverable AI-Operable Capabilities\n`.claude/skills/*/SKILL.md` files already carry prompt strategy, execution strategy, constraints, and outputs. They need a standardized frontmatter schema and a skill-discovery endpoint to become fully MCP-operable.\n\n### Commands → Deterministic MCP Tools\nEvery `/spec:*`, `/discovery:*`, and `/quality:*` command maps to a deterministic MCP tool backed by the existing TypeScript scripts.\n\n### Templates → Output Contracts\nFiles in `templates/` exposed as discoverable and renderable contracts — not static files to locate manually.\n\n### Memory → Contextual Grounding (Phase 4)\n`.claude/memory/` and `memory/` markdown is already structured. Phase 4 makes it searchable and injectable without any file reorganisation.\n\n---\n\n## v1 MCP Surface\n\n### Tools\n\n| Tool | Description |\n|---|---|\n| `specorator.list_capabilities` | Return all registered tools, resources, and prompts with descriptions |\n| `specorator.list_commands` | List all workflow commands from `.claude/commands/` |\n| `specorator.list_skills` | List all skills from `.claude/skills/` with domain and capability tags |\n| `specorator.list_templates` | List available templates from `templates/` |\n| `specorator.list_specs` | List all feature slugs with current stage and status |\n| `specorator.read_resource` | Read any named resource by URI |\n| `specorator.get_workflow_state` | Return full workflow-state.md for a feature slug |\n| `specorator.get_next_stage` | Return the recommended next stage and its prerequisites for a feature |\n| `specorator.create_feature_workspace` | Create `specs/<slug>/` folder and `workflow-state.md` skeleton |\n| `specorator.render_template` | Render a named template with provided variables |\n| `specorator.run_check` | Run an allowlisted npm script check by name |\n| `specorator.run_verify` | Run the full `npm run verify` gate |\n\n**Security contract:** `run_check` accepts only names from the server-side allowlist. No free-form command execution.\n\n### Resources\n\n| URI | Description |\n|---|---|\n| `specorator://commands` | Index of all workflow commands |\n| `specorator://skills` | Index of all skills with metadata |\n| `specorator://templates` | Index of available templates |\n| `specorator://workflow` | 11-stage lifecycle definition with gate criteria |\n| `specorator://memory/constitution` | `memory/constitution.md` — governing principles |\n| `specorator://specs` | Index of all feature slugs with stage and status |\n| `specorator://specs/{slug}/state` | `workflow-state.md` for a feature |\n| `specorator://specs/{slug}/artifacts/{name}` | Any named artifact for a feature |\n| `specorator://quality/checks` | Available quality check scripts and their descriptions |\n\n### Prompts\n\n| Prompt | Description |\n|---|---|\n| `specorator/start-feature` | Guided prompt for starting a new feature |\n| `specorator/advance-stage` | Stage-advancement prompt with gate pre-check |\n| `specorator/gate-review` | Quality gate review for the current stage |\n| `specorator/discover-skills` | Discover available skills for a given domain |\n\n---\n\n## Folder Structure\n\n```\nmcp/\n└── src/\n    ├── index.ts               # entry: connects server to StdioServerTransport\n    ├── server.ts              # McpServer instantiation + tool/resource/prompt registration\n    ├── config.ts              # SPECORATOR_ROOT resolution, env config\n    ├── registry/\n    │   ├── command-registry.ts    # scans .claude/commands/, parses frontmatter\n    │   ├── skill-registry.ts      # scans .claude/skills/, parses frontmatter\n    │   ├── template-registry.ts   # scans templates/, parses frontmatter\n    │   └── spec-registry.ts       # scans specs/*/workflow-state.md\n    ├── resources/\n    │   └── resource-provider.ts   # resolves specorator:// URIs to markdown content\n    ├── tools/\n    │   ├── list-capabilities.ts\n    │   ├── workflow-state.ts      # get_workflow_state, get_next_stage\n    │   ├── render-template.ts\n    │   └── run-check.ts           # run_check, run_verify with allowlist\n    ├── execution/\n    │   ├── script-runner.ts       # wraps execa, captures stdout/stderr\n    │   └── allowlist.ts           # ALLOWED_SCRIPTS constant\n    └── markdown/\n        ├── frontmatter.ts         # gray-matter wrapper with Zod validation\n        └── markdown-reader.ts     # fast-glob file discovery\n\nscripts/\n└── specorator-mcp-bin.mjs     # bin wrapper (same pattern as specorator-bin.mjs)\n\ntests/\n└── mcp/                       # Vitest tests (vitest already in devDependencies)\n    ├── registry.test.ts\n    ├── workflow-state.test.ts\n    └── run-check.test.ts\n```\n\n---\n\n## Implementation Path\n\n### Step 1 — Add dependencies and wire entry point\n\n```bash\nnpm install @modelcontextprotocol/sdk zod gray-matter fast-glob execa\n```\n\nAdd `specorator-mcp` bin to `package.json`. Create `scripts/specorator-mcp-bin.mjs` following the same pattern as `scripts/specorator-bin.mjs`. Wire `mcp/src/index.ts` → `mcp/src/server.ts` → `StdioServerTransport`. Confirm the server starts and responds to `initialize`.\n\n### Step 2 — Build read-only discovery (lowest risk, highest value)\n\nImplement using the existing repo structure:\n- `specorator.list_commands` — `fast-glob(\".claude/commands/**/*.md\")` + frontmatter parse\n- `specorator.list_skills` — `fast-glob(\".claude/skills/**/*.md\")` + frontmatter parse\n- `specorator.list_templates` — `fast-glob(\"templates/*.md\")` + frontmatter parse\n- `specorator.list_specs` — `fast-glob(\"specs/*/workflow-state.md\")` + parse YAML header\n- `specorator.read_resource` — resolve `specorator://` URIs to file content\n\nZero side-effects. Gives immediate value on day one.\n\n### Step 3 — Add workflow awareness\n\nParse `specs/<slug>/workflow-state.md` (YAML frontmatter already machine-readable), `docs/specorator.md`, and `memory/constitution.md`:\n- `specorator.get_workflow_state`\n- `specorator.get_next_stage`\n- `specorator.create_feature_workspace` — writes only `workflow-state.md` skeleton\n\n### Step 4 — Add allowlisted script execution\n\n```typescript\n// mcp/src/execution/allowlist.ts\nexport const ALLOWED_SCRIPTS = [\n  \"doctor\",\n  \"verify\",\n  \"check:fast\",\n  \"check:content\",\n  \"check:workflow\",\n  \"check:frontmatter\",\n  \"check:traceability\",\n  \"quality:metrics\",\n] as const;\n```\n\n`run_check` validates the name against this list before invoking `execa(\"npm\", [\"run\", name])`. Hard rejection on any name not in the list — no fallthrough.\n\n### Step 5 — Add template rendering\n\n`specorator.render_template` reads from `templates/`, substitutes provided variables, returns rendered markdown. Agents use this to produce starter artifacts instead of improvising file structures.\n\n---\n\n## Minimal Server Stub\n\n```typescript\n// mcp/src/index.ts\nimport { McpServer } from \"@modelcontextprotocol/sdk/server/mcp.js\";\nimport { StdioServerTransport } from \"@modelcontextprotocol/sdk/server/stdio.js\";\nimport { z } from \"zod\";\nimport { execa } from \"execa\";\nimport { ALLOWED_SCRIPTS } from \"./execution/allowlist.js\";\n\nconst server = new McpServer({ name: \"specorator-mcp\", version: \"0.1.0\" });\n\nserver.registerTool(\n  \"specorator.run_verify\",\n  {\n    title: \"Run Specorator verification\",\n    description: \"Runs npm run verify in the Specorator repository.\",\n    inputSchema: z.object({}),\n  },\n  async () => {\n    const result = await execa(\"npm\", [\"run\", \"verify\"], {\n      cwd: process.env.SPECORATOR_ROOT ?? process.cwd(),\n      reject: false,\n    });\n    return {\n      content: [{ type: \"text\", text: result.stdout + \"\\n\" + result.stderr }],\n    };\n  }\n);\n\nconst transport = new StdioServerTransport();\nawait server.connect(transport);\n```\n\n> Never use `console.log` in a stdio server — it corrupts JSON-RPC. Use `console.error` for all server-side logging.\n\n---\n\n## Security Rule\n\n> Read broadly. Write narrowly. Execute only allowlisted scripts. Require human approval for destructive actions. Never expose arbitrary bash.\n\n- All tool inputs validated against Zod schemas before any filesystem touch\n- `run_check` rejects at the TypeScript level any name not in `ALLOWED_SCRIPTS`\n- Read-only tools need no confirmation gate\n- `create_feature_workspace` surfaces approval intent in its description\n- All tool invocations logged to `console.error` with timestamp, tool name, and inputs\n\n---\n\n## v1 Acceptance Criteria\n\n```\n[ ] specorator-mcp bin entry added to package.json\n[ ] mcp/ directory added to package.json files\n[ ] .mcp.json checked in at project root\n[ ] Claude/Codex/VSCode agent can list Specorator capabilities\n[ ] Agent can read workflow docs and memory via specorator:// resources\n[ ] Agent can inspect specs/<feature>/workflow-state.md\n[ ] Agent can identify the recommended next stage\n[ ] Agent can render a template into a proposed artifact\n[ ] Agent can run npm run verify through specorator.run_verify\n[ ] run_check rejects any script name not in ALLOWED_SCRIPTS\n[ ] All tools have Vitest unit tests under tests/mcp/\n[ ] No arbitrary filesystem writes outside specs/<slug>/\n[ ] No arbitrary shell execution\n[ ] Server starts cleanly via npx @luis85/agentic-workflow (specorator-mcp bin)\n```\n\n---\n\n## Future Phases (Post-v1)\n\n| Phase | Scope | Value |\n|---|---|---|\n| **2 — Skill registry** | Standardize SKILL.md frontmatter schema + `specorator.skill_describe`, `specorator.skill_execute` | Dynamic skill invocation; agents stop needing bespoke instructions |\n| **3 — Mutation tools** | `specorator.workflow_advance`, `specorator.artifact_validate`, gate criteria in JSON | Full lifecycle progression via MCP |\n| **4 — Memory Index** | `specorator.memory_load`, `specorator.memory_search`, `specorator.context_load` + minisearch | Persistent contextual grounding across sessions and agents |\n| **5 — Template engine (full)** | `specorator.template_validate`, output contract enforcement | Consistent artifact structure enforced at creation time |\n| **6 — Event bus** | Typed events (`stage.advanced`, `quality.failed`), `specorator.event_emit`, subscriptions | Event-driven multi-agent coordination without polling |\n| **7 — Remote transport** | Streamable HTTP + OAuth 2.1 | Multi-user / hosted; CI integration; webhook-triggered gate checks |\n\n---\n\n## Eight North Star Scenarios\n\nThese describe the system at full maturity, not v1 deliverables.\n\n1. **Unified agent runtime** — Claude, Codex, VSCode all share skills, memory, workflows, templates. Zero duplication.\n2. **Skill discovery** — Agent asks \"What can I do for analytics?\" — server responds from registry.\n3. **Context injection** — Agent requests full project context for a slug; server assembles state + architecture + decisions.\n4. **Workflow orchestration** — Agent triggers `start-prd-workflow`; MCP chains research → PRD → validation → backlog → commit.\n5. **Governance enforcement** — MCP validates frontmatter schemas, naming conventions, and state-transition rules consistently across all agents.\n6. **Agent specialization** — Research, PRD, Architecture, QA agents consume the same runtime with role-specific capability subsets.\n7. **Event-driven runtime** — `prd.created`, `stage.advanced`, `quality.failed` trigger subscribed workflows automatically.\n8. **Obsidian integration** — The vault becomes executable; skills in Obsidian delegate to the same MCP backend as Claude Code.\n\n---\n\n## Technical Stack\n\n| Layer | Technology | Status |\n|---|---|---|\n| **Storage** | Markdown + YAML frontmatter + JSON schemas | Existing |\n| **Runtime** | Node.js + TypeScript strict mode | Existing |\n| **Testing** | `vitest` | Already in devDependencies |\n| **Type-checking** | `typescript` | Already in devDependencies |\n| **MCP SDK** | `@modelcontextprotocol/sdk` | New dependency |\n| **Input validation** | `zod` | New dependency |\n| **Frontmatter parsing** | `gray-matter` (or existing `yaml` dep) | New dependency |\n| **File discovery** | `fast-glob` | New dependency |\n| **Script execution** | `execa` | New dependency |\n| **Markdown processing** | `unified` / `remark` | Phase 4+ |\n| **Search** | `minisearch` (v1) → `sqlite-vss` (later) | Phase 4 |\n| **Workflow state** | `eventemitter3` / `xstate` | Phase 6 |\n\n---\n\n## Reference Implementations\n\n| Project | Tools | Notable patterns |\n|---|---|---|\n| [spec-workflow-mcp (Pimzino)](https://github.com/Pimzino/spec-workflow-mcp) | Spec create/list, task execute, approve, bug report | Web dashboard, Docker, i18n, rate limiting, audit logs |\n| [specflow (lbruton)](https://github.com/lbruton/specflow) | Similar 3-stage pipeline | Real-time dashboard |\n| [mcp-server-spec-driven-development (formulahendry)](https://github.com/formulahendry/mcp-server-spec-driven-development) | `generate-requirements`, `generate-design`, `generate-code` | EARS format, published to npm |\n\nSpecorator's differentiator: all three wrap simple 3-stage pipelines. This server wraps a live 11-stage methodology with quality gates, EARS requirements, ADR traceability, and (post-v1) skill discovery, memory indexing, and event-driven orchestration. The server is the access layer; the methodology is the product.\n\n---\n\n## Open Questions\n\n1. **Frontmatter schema for skills:** Standardize `SKILL.md` frontmatter as a v1 prerequisite, or discover skills heuristically from existing structure first?\n2. **`get_next_stage` logic:** Parse `docs/specorator.md` for stage ordering, or maintain a `stages.json` manifest?\n3. **`gray-matter` vs `yaml`:** The `yaml` package is already in devDependencies — sufficient for frontmatter parsing, or is `gray-matter`'s markdown+YAML split worth the extra dependency?\n4. **`create_feature_workspace` guard:** Reject if slug already exists, or return existing state (idempotent upsert)?\n5. **Obsidian parity:** Should the MCP server also back the Specorator Obsidian plugin as a single runtime for both surfaces?\n\n---\n\n## The Convergence\n\n> You are not building \"an AI integration.\" You are building a **semantic operating system for knowledge work.**\n>\n> MCP is the protocol layer. Markdown is the persistence layer. TypeScript is the execution layer. Agents are interchangeable operators.\n\nThe MCP server is the binding layer. v1 is the foundation.\n\n---\n\n## Sources\n\n- [specorator-ecosystem#31 — Competitive research](https://github.com/Luis85/specorator-ecosystem/issues/31)\n- [Model Context Protocol — Build a server](https://modelcontextprotocol.io/docs/develop/build-server)\n- [MCP TypeScript SDK](https://github.com/modelcontextprotocol/typescript-sdk)\n- [Claude Code MCP integration docs](https://code.claude.com/docs/en/mcp)\n- [MCP Developer Guide 2026 (Lushbinary)](https://lushbinary.com/blog/mcp-model-context-protocol-developer-guide-2026/)\n- [MCP Primitives — Tools, Resources, Prompts (DEV)](https://dev.to/aws-heroes/mcp-prompts-and-resources-the-primitives-youre-not-using-3oo1)\n- [spec-workflow-mcp reference implementation](https://github.com/Pimzino/spec-workflow-mcp)\n- [mcp-server-spec-driven-development reference implementation](https://github.com/formulahendry/mcp-server-spec-driven-development)\n- [Build MCP Server with TypeScript: Complete Tutorial 2026](https://mcpize.com/blog/mcp-server-typescript)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/316/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/316/timeline",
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
        "state_reason": null,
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
