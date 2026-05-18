---
id: RESEARCH-ORCH-001
title: Orchestrator-first Claude plugin — research synthesis
stage: research
feature: goal-oriented-orchestrator-plugin
status: complete
owner: analyst
inputs:
  - IDEA-ORCH-001
created: 2026-05-13
updated: 2026-05-13
---

# Research — Orchestrator-first Claude plugin

## Research questions

| ID | Question | Status |
|---|---|---|
| Q1 | What is the Claude Code plugin format and how does `settings.json agent` work? | answered |
| Q2 | Which multi-agent orchestrator pattern best fits Specorator's bounded issue-resolution loop? | answered |
| Q3 | What do competitors offer and where is the defensible differentiation gap? | answered |
| Q4 | What is the current Specorator architecture inventory and what gaps exist vs. the orchestrator-first vision? | answered |
| Q5 | What are the hard platform constraints that the architecture must work within? | answered |
| Q6 | How does the orchestrator handle human approval gates durably? | answered |
| Q7 | How do parallel subagent write conflicts get resolved in implementation waves? | answered |
| Q8 | What naming collision exists between ADR-0036 `plugins/` and Claude Code's `.claude-plugin/`? | answered |

---

## Market / ecosystem

### Spec-driven development tool landscape (May 2026)

The spec-driven development (SDD) category has become contested in under 18 months. Key players:

| Solution | Approach | Strengths | Weaknesses | Source |
|---|---|---|---|---|
| **Devin** (Cognition) | Fully autonomous; Plan→DAG execute→critic loop; Slack-first, async | Handles self-contained tasks end-to-end; self-corrects on test failures | 15% task success rate; fails on ambiguous requirements; $500/month; opaque reasoning | Trickle, The Register |
| **GitHub Copilot Workspace** | Issue→Plan→Code→PR; 4 explicit stages; plan is editable | Editable plan before code; GitHub-native integration; 60–70% production-ready output | GitHub-only; no EARS notation; no quality gates; single handoff at code generation | GitHub Blog, VibeCoder review |
| **Cursor 2.0** | IDE-first; Composer with parallel worktree agents; background cloud agents | Speed and polish; repo-wide semantic search; parallel agents in isolated worktrees | No specification layer; no traceability; context rot at scale; informal HITL | Cursor changelog |
| **Windsurf (Codeium) Cascade** | Real-time context tracking; background planning + short-term execution model | Multi-file editing strength; real-time intent inference | 15–20% autocomplete degradation; reliability complaints; no spec/requirements layer | DeployHQ guide |
| **Aider** | CLI; architect model designs → editor model implements; git-native | Open-source; clean commit history; 85% benchmark score; BYOK | No parallel subagents; no workflow state; no quality gates; context rot in long sessions | aider.chat |
| **Cline** | VS Code; Plan mode (read-only) + Act mode (approval-per-action) | Strongest explicit HITL controls; open-source; MCP extensibility; 300K+ installs | Per-action approval doesn't scale; critical prompt injection unpatched 90+ days; no spec layer | Cline GitHub |
| **AWS Kiro** | EARS-native spec generation; steering files (product/design/structure); requirements.md | EARS notation built-in; AWS IDE integration; enterprise positioning | AWS infrastructure dependency; no stable traceability IDs; no verify gate | kiro.dev |
| **GitHub Spec Kit** | 3 commands: /specify, /plan, /tasks; Claude Code + Cursor integration | GitHub-backed; simple DX; quick first result | No EARS; no ID traceability chain; no quality gates; no verify gate; shallow lifecycle | GitHub blog |
| **BMAD-METHOD** | 46,700+ stars; 46+ agents; V6 cross-platform; role-separated lifecycle | Large community; role-separated specialists; enterprise-scale | Enterprise-heavy; steep learning curve; solo-dev inaccessible; no EARS notation | BMAD GitHub |
| **GSD** | Meta-prompting; flat learning curve; solo-dev focused | Fastest time-to-first-result | No methodology; no traceability; single-model assumptions; no quality gates | ObviousWorks |
| **Specorator (current)** | 11-stage lifecycle; EARS notation; REQ/T/TEST ID chains; verify gate; 12 tracks | Only tool with full ID traceability chain + verify gate + multi-track + tool-agnostic Layer 0 | High onboarding friction; command-chain-driven (no single entry point); advisory-only orchestrator | This repo |

### Claude Code plugin ecosystem

The Claude Code plugin ecosystem has grown to 176+ community plugins, 135 agents, 35+ skills, 42 commands. Plugin categories relevant to Specorator: workflow orchestration (task decomposition, parallel agents), code review automation, DevOps. No existing plugin combines spec-driven lifecycle + EARS + traceability + orchestrated execution.

### User needs — evidence

- **Trust crisis:** Stack Overflow 2025 survey — AI tool trust at 29%, down from 40% in 2024. Developers are willing but reluctant to trust autonomous agents. *(Stack Overflow 2025 Developer Survey)*
- **Verification gap:** 95% of developers report spending significant time reviewing, testing, and correcting AI output. No current tool provides a deterministic pre-stage verification chain. *(O'Reilly radar 2025)*
- **Context rot:** Experienced developers using AI coding tools were 19% slower in a METR RCT, despite predicting 24% gains. Root cause: context windows fill with failed attempts and debug noise, deprioritising earlier constraints. Specorator's file-based spec artifacts directly address this — agents re-read canonical artifacts rather than relying on conversation history. *(METR RCT, CodeRabbit analysis)*
- **AI-coauthored PRs:** 1.7x more major issues than human-written code (CodeRabbit 2025 analysis). The gap is traceable to absent requirements, missing acceptance criteria, and lack of intermediate verification.
- **Enterprise audit demand:** EU AI Act requirements, ISACA governance concerns, and enterprise risk teams are creating demand for agentic workflows that produce durable, human-readable evidence of their reasoning. No current SDD tool outside Specorator produces this chain. *(Galileo, ISACA)*
- **Onboarding friction:** Most-adopted tools (Cursor, Cline, GSD) succeed because users get a useful result in under 5 minutes. Specorator's current onboarding requires reading documentation before getting value — a confirmed adoption blocker.

---

## Alternatives considered

### Alternative A — Third-party orchestration framework (LangGraph / CrewAI)

Adopt LangGraph or CrewAI as the orchestration engine. LangGraph provides directed-graph execution with native checkpoint-and-resume (PostgresSaver/SqliteSaver), structured HITL via `interrupt()` + `Command(resume=...)`, and parallel fan-out with barrier synchronisation. CrewAI provides declarative DAG-driven task execution with `Flows` for deterministic routing.

**Pros:**
- LangGraph: most mature HITL + durable checkpoint model available; explicit state schema with reducers; large production user base with documented failure modes.
- CrewAI: cleanest declarative DAG-driven execution; natural wave scheduling; manager LLM routing built-in.
- Both: battle-tested in production; not invented here.

**Cons:**
- LangGraph requires a persistent checkpointer backend (PostgreSQL or Redis) for true durable HITL — operational complexity incompatible with a zero-dependency Claude plugin.
- Python-first; TypeScript support is less mature; Specorator is a Markdown-first, TypeScript-tooled project.
- External framework dependency contradicts the "methodology, not a product" positioning and the tool-agnostic Layer 0 value proposition.
- Adding any third-party framework introduces a version coupling risk in a fast-moving ecosystem.
- CrewAI HITL is less mature than LangGraph — no native durable pause-and-resume across process boundaries.

**Verdict:** Rejected. The operational cost and positioning risk outweigh the checkpoint sophistication. Specorator's `workflow-state.md` on disk provides durable-enough state for synchronous HITL gates where the human responds in seconds to minutes, not days.

---

### Alternative B — Anthropic native Orchestrator-Subagent pattern (recommended)

Implement the Anthropic-published Orchestrator-Subagent pattern directly using Claude Code's native Agent tool dispatch, without adopting a third-party orchestration framework. State is managed in `workflow-state.md` (Zod-typed per ADR-0042). HITL gates use `AskUserQuestion` at three defined points. DAG wave scheduling is a topological sort (~100 lines of control flow) in the orchestrator skill.

**Pros:**
- Zero additional dependencies — Claude Code's Agent tool is the only dispatch mechanism needed.
- Direct alignment with Anthropic's own published patterns. The orchestrator's 90.2% performance improvement in Anthropic's multi-agent research system traces to parallel reasoning across more aggregate context, not to framework magic.
- Each stage specialist already receives only its predecessor artifact — context compression is natural by design.
- `workflow-state.md` written to disk before each `AskUserQuestion` call provides durable-enough state persistence for synchronous HITL.
- No platform lock-in beyond Claude Code itself (which is the target environment by definition).
- Subagent context is clean per spawn — no context rot.

**Cons:**
- No built-in durable pause-and-resume across process crashes (if the orchestrator process dies between HITL gates, in-flight subagent results from the current wave are lost and must be re-run).
- Stall detection, retry logic, and wave scheduling are hand-rolled rather than framework-provided. Estimated ~200–300 lines of orchestrator control flow.
- No peer-to-peer subagent communication (subagents report to orchestrator only) — complex multi-subagent negotiation patterns are not possible in v1.

**Verdict:** Recommended. The architectural fit with Specorator's existing model is high; the engineering investment in wave scheduling and stall detection is bounded and implementable; the HITL durability constraint is acceptable for synchronous gates.

---

### Alternative C — Claude Code Agent Teams (experimental)

Use Claude Code's experimental agent teams feature (`CLAUDE_CODE_EXPERIMENTAL_AGENT_TEAMS=1`) to give subagents peer-to-peer communication, a shared task list, and independent context windows. The orchestrator is the lead; specialists are teammates.

**Pros:**
- Peer-to-peer messaging enables richer coordination between parallel implementers.
- Shared task list allows teammates to mark their own tasks complete without returning to orchestrator.
- Independent context windows prevent any single agent's context from growing unbounded.

**Cons:**
- Experimental feature, disabled by default — shipping risk for a publicly distributed plugin.
- Known limitations: `skills` and `mcpServers` frontmatter fields are NOT applied when an agent definition runs as a teammate, silently breaking any agent that depends on pre-loaded skills.
- No session resumption for in-process teammates — a crash loses all teammate state.
- Task status can lag; teammates may not mark tasks complete reliably.
- One team at a time per lead — no nested teams.
- Performance: agent teams scale token costs linearly with teammate count.

**Verdict:** Reserved for v2. Track `CLAUDE_CODE_EXPERIMENTAL_AGENT_TEAMS` status; revisit when teams stabilise. The v1 architecture is designed to be extensible to teams without breaking changes.

---

## Technical considerations

### Claude Code plugin architecture

**Plugin format:** A proper Claude Code plugin requires:
- `.claude-plugin/plugin.json` — the Claude Code plugin manifest (name is the only required field; all component paths are relative to the plugin root)
- `settings.json` at the plugin root — declares `agent: "orchestrator"` to make the orchestrator the main session agent when the plugin is enabled
- `agents/orchestrator.md` — the main agent definition (YAML frontmatter + system prompt)
- `agents/`, `skills/`, `commands/` — component directories mirrored from `.claude/`
- `.mcp.json` — MCP server declarations for the plugin

**Security constraints on plugin agents (hard limits):**
- `hooks`, `mcpServers`, and `permissionMode` frontmatter fields are stripped from plugin agent definitions. Plugin-level hooks and MCP must be declared in the plugin manifest.
- Path traversal (`../`) is blocked after plugin caching — all resources must be within the plugin root.
- Plugin agents inherit the session permission mode; they cannot override it.

**Subagent execution constraints (hard platform limits):**
- Subagents cannot spawn subagents — the Agent tool is removed from subagent contexts. The orchestrator must be the root session agent (enforced by `settings.json agent: orchestrator`).
- Subagents do not inherit the parent's conversation history — they receive only their spawn prompt. Context compression is enforced by the platform, not optional.
- `isolation: worktree` is the only supported isolation mode for plugin agents. Worktrees are auto-cleaned if the agent makes no changes.

**Naming collision resolution:** Specorator uses two manifest systems that must coexist:
- `plugins/*/manifest.md` + `plugins/*/schema.json` (ADR-0036): Specorator's internal capability contract layer, used as input to the future MCP Server (issue #316). These remain unchanged — they are the MCP contract layer.
- `.claude-plugin/plugin.json`: the new Claude Code plugin entry point. This is a separate file at the repo root within the `claude-plugin/specorator/` bundle directory, generated by `build-claude-plugin.ts` from canonical sources. The two systems coexist without conflict.

### Dispatch authority refactor (current gap)

The current orchestrator agent has only `tools: [Read, Grep]`. To become a dispatch authority, it needs `tools: [Agent, Read, Edit, Write, AskUserQuestion]`:
- `Agent` — to spawn specialist subagents (researcher, architect, planner, dev, qa, reviewer)
- `Read/Write/Edit` — to manage `workflow-state.md` state transitions
- `AskUserQuestion` — to implement HITL gates

The orchestrator must also own `workflow-state.md` transitions (currently updated by individual commands). This is a breaking change to the command dispatch model: commands become building blocks invoked by the orchestrator, not standalone entry points for state mutation.

### State management model

`workflow-state.md` is the durable checkpoint:
- Written to disk before every `AskUserQuestion` call (HITL gate) — ensures state is recoverable if the session crashes during the human decision window
- Typed via Zod schema (ADR-0042 migration path) — enables the orchestrator to validate preconditions before dispatching
- Owned by the orchestrator — only the orchestrator writes stage transitions; specialist subagents write their artifact files but do not modify workflow-state.md

Living spec principle: specialist subagents receive only the artifact relevant to their task (e.g., planner receives `requirements.md` and `design.md`, not full conversation history). This is the primary mechanism for preventing context rot across a multi-stage session.

### DAG wave execution

The task DAG from `tasks.md` is executed in topological waves:
1. Parse `tasks.md` — extract nodes (tasks) and edges (depends_on)
2. Topological sort (Kahn's BFS algorithm) — produces ordered waves
3. Each wave: orchestrator dispatches one subagent per task in the wave (parallel Agent tool calls in a single turn)
4. Collect results — orchestrator validates each result against the task's expected output schema
5. Stall detection — counter per wave; if N consecutive steps produce no progress, orchestrate escalates to HITL
6. Advance to next wave only after all tasks in the current wave pass validation

Parallel write conflict prevention: `isolation: worktree` per implementer subagent. Each subagent works in its own isolated worktree. The orchestrator merges worktrees after each wave via the reviewer subagent, not automatically.

### Plugin distribution

ADR-0043 distribution model is compatible with the orchestrator-first architecture:
- `.claude-plugin/plugin.json` is added to the build output of `build-claude-plugin.ts`
- `settings.json` (with `agent: "orchestrator"`) is added to `claude-plugin/specorator/`
- CI rebuilds `dist/claude-plugin` orphan branch on every push to `main` — no change needed
- Marketplace entry (`git-subdir` source) continues to point at `dist/claude-plugin` — no change needed

### Model selection for subagents

The orchestrator reads `SPECORATOR_HEAVY_MODEL` env var (if set) and applies it to heavy-tier subagents (architect, dev, reviewer). Light-tier subagents (researcher for simple scopes, planner for small task lists) use the session default model. This replaces the current per-command model selection with orchestrator-owned routing — consistent application across all dispatches.

---

## Risks

| ID | Risk | Severity | Likelihood | Mitigation |
|---|---|---|---|---|
| RISK-ORCH-001 | Error compounding in multi-agent chains: documented 17.2x amplification in uncoordinated systems, ~4.4x even with centralized coordination | High | High | Typed output schemas + validation gate between every stage; reviewer subagent as blocking check before results surface to user |
| RISK-ORCH-002 | Parallel write conflicts if implementer subagents modify overlapping files | High | Medium | `isolation: worktree` per implementer; merge mediated by reviewer subagent after each wave, not automatic |
| RISK-ORCH-003 | HITL gate bottleneck if placed too frequently | Medium | Medium | Three defined gates only (post-scope, post-design-approval, post-review); no additional gates in v1 |
| RISK-ORCH-004 | Orchestrator context window exhaustion on long-running sessions | High | Medium | Living spec pattern: orchestrator reads artifact files, not conversation history; subagents with clean contexts; session summary at completion |
| RISK-ORCH-005 | Infinite loops / stalled subagents | Medium | Medium | Max iteration budget per subagent (3 retries); stall detection counter in orchestrator; escalation to HITL on unrecoverable state |
| RISK-ORCH-006 | Decomposition errors: orchestrator marks dependent tasks as parallel | High | Medium | Human review of DAG at design-approval gate (HITL point 2) before implementers are spawned; planner subagent produces explicit `depends_on` edges |
| RISK-ORCH-007 | Agent performance degrades over consecutive runs (58% degradation from 1 to 8 consecutive runs) | Medium | Medium | Spawn fresh subagents per task; orchestrator does not reuse persistent agents across the full workflow |
| RISK-ORCH-008 | Plugin manifest naming collision breaks build pipeline | Medium | Low | `plugins/*/manifest.md` (ADR-0036 layer) and `.claude-plugin/plugin.json` are separate files with separate concerns; `build-claude-plugin.ts` generates the latter, doesn't touch the former |
| RISK-ORCH-009 | `settings.json agent` priority resolution if project `.claude/settings.json` declares a different agent | Low | Low | Claude Code project settings override plugin settings for same keys; document this as expected behavior; orchestrator is the plugin default, not forced |
| RISK-ORCH-010 | Kiro (AWS) becomes default EARS-aware spec tool before Specorator achieves awareness | High | Medium | Publish verify gate + traceability chain + multi-track breadth as headline capabilities; Specorator's tool-agnostic Layer 0 cannot be matched by an AWS-specific tool |
| RISK-ORCH-011 | BMAD's community momentum (46,700+ stars) dominates Claude plugin searches | Medium | High | Target specific persona (senior solo dev, small agency) with concrete before/after examples; compete on depth, not star counts |
| RISK-ORCH-012 | Orchestrator becomes monolithic as all dispatch logic concentrates in one skill | High | Medium | Decompose orchestrator into phase-specific sub-skills (scope-phase, research-phase, design-phase, plan-phase, implement-phase, review-phase); orchestrator skill is the conductor only |

---

## Recommendation

**Adopt Alternative B: Anthropic native Orchestrator-Subagent pattern with explicit DAG wave execution and three synchronous HITL gates.**

Implement the goal-loop as a new conductor skill (`goal-loop` or `orchestrate-issue`) that gives the existing `orchestrator` agent dispatch authority. Simultaneously refactor the plugin packaging to add `.claude-plugin/plugin.json` and `settings.json { "agent": "orchestrator" }`. The 11 existing stage commands become building blocks invoked by the orchestrator; they remain available as standalone slash commands for users who prefer direct control.

**Three HITL interrupt points (AskUserQuestion):**
1. Post-scope: confirm problem framing, EARS acceptance criteria, and researcher scope before spawning parallel Researchers. Cost of getting this wrong is high (wasted parallel research waves).
2. Post-design: show the synthesised design.md and proposed task DAG; human approves, edits, or rejects before Implementers are spawned. Last affordable correction point before code is written.
3. Post-review: human accepts the final output or specifies a targeted revision. Revision re-enters the loop at the Implement wave with the reviewer's findings as additional context.

**Phase approach for implementation:**
- Phase 1: Plugin packaging (`.claude-plugin/plugin.json` + `settings.json`); orchestrator tool expansion (`Agent, Read, Write, Edit, AskUserQuestion`); workflow-state.md Zod schema (ADR-0042 prerequisite)
- Phase 2: Goal-loop conductor skill (`scope-phase → research-wave → design-synthesis → plan-phase → implement-waves → review-phase → summary`)
- Phase 3: Issue-tackle integration (orchestrator detects GitHub issue reference, uses issue body as scope context, delegates to goal-loop)
- Phase 4: Plugin registry runtime loading (orchestrator reads `plugins/*/schema.json` to discover capabilities; enables extensible dispatch without code changes)

**What still needs validating:**
- Exact behavior when a plugin's `settings.json` specifies `agent: "orchestrator"` and the project also has a `.claude/settings.json` — priority resolution for the `agent` key needs testing
- Wave scheduler performance with 5 parallel subagents on a large monorepo — worktree creation time may become a bottleneck
- Stall detection threshold tuning — the right max-iteration budget per subagent needs empirical calibration during beta testing

---

## Sources

- [Claude Code — Create plugins](https://code.claude.com/docs/en/plugins)
- [Claude Code — Plugins reference](https://code.claude.com/docs/en/plugins-reference)
- [Claude Code — Create and distribute a plugin marketplace](https://code.claude.com/docs/en/plugin-marketplaces)
- [Claude Code — Create custom subagents](https://code.claude.com/docs/en/sub-agents)
- [Claude Code — Orchestrate teams of Claude Code sessions](https://code.claude.com/docs/en/agent-teams)
- [Claude Code — Plugins in the SDK](https://code.claude.com/docs/en/agent-sdk/plugins)
- [Anthropic Engineering — How we built our multi-agent research system](https://www.anthropic.com/engineering/multi-agent-research-system)
- [Anthropic — Multi-agent coordination patterns: Five approaches](https://claude.com/blog/multi-agent-coordination-patterns)
- [Anthropic — Building effective AI agents](https://resources.anthropic.com/building-effective-ai-agents)
- [LangGraph — Interrupts (HITL)](https://docs.langchain.com/oss/python/langgraph/interrupts)
- [LangGraph — Making it easier to build human-in-the-loop agents](https://www.langchain.com/blog/making-it-easier-to-build-human-in-the-loop-agents-with-interrupt)
- [Microsoft Research — Magnetic-One: A Generalist Multi-Agent System](https://www.microsoft.com/en-us/research/articles/magentic-one-a-generalist-multi-agent-system-for-solving-complex-tasks/)
- [Towards Data Science — Why Your Multi-Agent System is Failing: The 17x Error Trap](https://towardsdatascience.com/why-your-multi-agent-system-is-failing-escaping-the-17x-error-trap-of-the-bag-of-agents/)
- [Anthropic — Building agents with the Claude Agent SDK](https://claude.com/blog/building-agents-with-the-claude-agent-sdk)
- [GitHub Blog — From idea to PR: a guide to GitHub Copilot's agentic workflows](https://github.blog/ai-and-ml/github-copilot/from-idea-to-pr-a-guide-to-github-copilots-agentic-workflows/)
- [GitHub — Spec Kit](https://github.com/github/spec-kit)
- [BMAD-METHOD — GitHub](https://github.com/bmad-code-org/BMAD-METHOD)
- [Kiro — Introducing Kiro](https://kiro.dev/blog/introducing-kiro/)
- [Stack Overflow — 2025 Developer Survey](https://stackoverflow.blog/2025/12/29/developers-remain-willing-but-reluctant-to-use-ai-the-2025-developer-survey-results-are-here/)
- [METR RCT — AI tools slow experienced developers](https://metr.org/blog/2025-07-10-early-2025-ai-experienced-developer-study/)
- [O'Reilly — AI is writing code faster than we can verify it](https://www.oreilly.com/radar/ai-is-writing-our-code-faster-than-we-can-verify-it/)
- [ISACA — The growing challenge of auditing agentic AI](https://www.isaca.org/resources/news-and-trends/industry-news/2025/the-growing-challenge-of-auditing-agentic-ai)
- [Subagents cannot spawn subagents — GitHub Issue](https://github.com/anthropics/claude-code/issues/19077)
- Specorator codebase audit (internal, 2026-05-13) — 36 agents, 38 skills, 85 commands, 12 plugin groups; current orchestrator advisory-only; ADR-0036 through ADR-0045 reviewed

---

## Quality gate

- [x] Each research question is answered or marked open.
- [x] Sources cited.
- [x] ≥ 2 alternatives explored.
- [x] User needs supported by evidence (or assumptions explicit).
- [x] Technical considerations noted.
- [x] Risks listed with severity.
- [x] Recommendation made.
