---
number: 316
kind: issue
type: issue
type_locked: false
title: "feat: Add Specorator MCP Server v1 capability broker for workflow discovery and safe local execution"
aliases:
  - "feat: Add Specorator MCP Server v1 capability broker for workflow discovery and safe local execution"
  - "feat: Add Specorator MCP Server v1 — capability broker for workflow discovery and safe local execution"
state: open
state_reason: null
url: https://github.com/Luis85/agentic-workflow/issues/316
author: Luis85
labels:
  - enhancement
  - P3
  - roadmap:v3
  - research
  - architecture
milestone: null
assignees: []
created_at: 2026-05-06T16:42:28Z
updated_at: 2026-05-09T16:51:13Z
closed_at: null
comments_count: 2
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
  - P3
  - roadmap:v3
  - research
  - architecture
  - kind/issue
  - type/issue
  - status/planned
---

Source: https://github.com/Luis85/agentic-workflow/issues/316

> **Context:** Follows competitive research in [specorator-ecosystem#31]([[31-chore-validate-traceability-ids]]), which identifies an MCP server as the highest-priority strategic action. Two rounds of architectural analysis have shaped this issue: a vision layer (what the server becomes) and a v1 scoping layer (what ships first and why). Both are captured here.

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

- [specorator-ecosystem#31 — Competitive research]([[31-chore-validate-traceability-ids]])
- [Model Context Protocol — Build a server](https://modelcontextprotocol.io/docs/develop/build-server)
- [MCP TypeScript SDK](https://github.com/modelcontextprotocol/typescript-sdk)
- [Claude Code MCP integration docs](https://code.claude.com/docs/en/mcp)
- [MCP Developer Guide 2026 (Lushbinary)](https://lushbinary.com/blog/mcp-model-context-protocol-developer-guide-2026/)
- [MCP Primitives — Tools, Resources, Prompts (DEV)](https://dev.to/aws-heroes/mcp-prompts-and-resources-the-primitives-youre-not-using-3oo1)
- [spec-workflow-mcp reference implementation](https://github.com/Pimzino/spec-workflow-mcp)
- [mcp-server-spec-driven-development reference implementation](https://github.com/formulahendry/mcp-server-spec-driven-development)
- [Build MCP Server with TypeScript: Complete Tutorial 2026](https://mcpize.com/blog/mcp-server-typescript)
