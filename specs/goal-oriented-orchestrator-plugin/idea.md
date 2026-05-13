---
id: IDEA-ORCH-001
title: Orchestrator-first Claude plugin — goal-loop as core architecture
stage: idea
feature: goal-oriented-orchestrator-plugin
status: accepted
owner: analyst
created: 2026-05-13
updated: 2026-05-13
closes: "#501"
---

# Idea — Orchestrator-first Claude plugin with goal-loop as core architecture

## Problem statement

Specorator's current architecture is **command-chain-driven**: users must manually invoke 11 sequential slash commands (`/spec:idea` → `/spec:research` → … → `/spec:retro`). The orchestrator agent exists but is **advisory-only** — it has Read/Grep tools only, cannot dispatch agents, cannot update workflow state, and cannot enforce stage gates. This means Specorator has all the right building blocks (36 agents, 38 skills, 85 commands, 12 plugin groups) but no single authority that drives a feature from problem statement to shipped solution without constant user hand-holding. The Specorator Claude plugin exists (distributed via `dist/claude-plugin` per ADR-0043) but does not make the orchestrator the primary entry point: installing the plugin gives users the full command palette, not a guided delivery loop. The result is high onboarding friction — a new user must read significant documentation before getting a usable result, while competitors like Cursor, Copilot Workspace, and GitHub Spec Kit deliver value in under five minutes.

## Proposed architecture

The **orchestrator becomes the dispatch authority** — not just an advisor. When a user enables the Specorator plugin, Claude Code loads the orchestrator as the main session agent (`settings.json agent: orchestrator`). The orchestrator:

1. **Scopes** the problem via the `grill` skill (structured EARS-clause intake, AskUserQuestion gates)
2. **Spawns parallel Researcher subagents** (N determined dynamically by scope complexity) each with a clean context and a bounded question
3. **Synthesises** research into a design proposal (invokes analyst/architect subagents), writes to `design.md`
4. **Gates on user approval** (synchronous AskUserQuestion) before locking the plan
5. **Decomposes** the approved design into a task DAG (invokes planner subagent), writes to `tasks.md`
6. **Dispatches implementer subagents** in topological wave order, isolated worktrees per agent, parallel within each wave
7. **Reviews** the output against acceptance criteria (reviewer/qa subagents)
8. **Presents** a structured session summary — decisions made, evidence used, artifacts produced

This loop — Scope → Research → Design → Plan → Implement → Review — is the **goal-loop**: the canonical pattern for resolving any bounded, outcome-defined problem in Specorator. It is not a parallel track alongside the existing 11-stage lifecycle; it IS the lifecycle, collapsed into a single orchestrated session for issue-resolution use cases. The existing `/spec:*` stage commands become the building blocks the orchestrator invokes, not the primary user interface.

The project's plugin packaging is simultaneously refactored to be a **proper Claude Code plugin** with `.claude-plugin/plugin.json`, reconciling the existing ADR-0036 capability manifests (`plugins/*/manifest.md`) with the Claude Code plugin format.

## Architecture diagram

```
User submits problem statement
             │
             ▼
┌────────────────────────┐
│   Orchestrator         │  ← Main session agent (settings.json: agent: orchestrator)
│   Scope phase          │    grill skill: structured intake → EARS acceptance criteria
│                        │    AskUserQuestion gate — confirm scope before research
└──────────┬─────────────┘
           │
           ▼
┌────────────────────────┐
│   Research wave        │  ← N parallel Researcher subagents (analyst agent class)
│   (parallel)           │    Each: bounded question + clean context + worktree isolation
│                        │    Orchestrator synthesises results, removes duplication
└──────────┬─────────────┘
           │
           ▼
┌────────────────────────┐
│   Design synthesis     │  ← Orchestrator + architect subagent
│                        │    Produces design.md
│                        │    AskUserQuestion gate — user approves / rejects / edits
└──────────┬─────────────┘
           │ (approved)
           ▼
┌────────────────────────┐
│   Plan phase           │  ← Planner subagent decomposes design into task DAG
│                        │    tasks.md with explicit dependency edges
│                        │    Wave schedule = topological sort (Kahn BFS)
└──────────┬─────────────┘
           │
           ▼
┌────────────────────────┐
│   Implement waves      │  ← Orchestrator dispatches dev/qa subagents per wave
│   (parallel within     │    isolation: worktree per agent
│    each wave)          │    Stall detection: counter per wave → escalate to HITL
└──────────┬─────────────┘
           │
           ▼
┌────────────────────────┐
│   Review phase         │  ← reviewer + qa subagents validate vs acceptance criteria
│                        │    AskUserQuestion gate — accept / request specific revision
│                        │    Revision re-enters loop at Implement wave
└──────────┬─────────────┘
           │ (accepted)
           ▼
┌────────────────────────┐
│   Session summary      │  ← Orchestrator produces human-readable summary:
│                        │    decisions made, evidence used, artifacts produced,
│                        │    traceability IDs, open follow-ups
└────────────────────────┘
```

## Target users

- **Primary:** Senior solo developer or small team (2–10 people) building production features who need structured delivery without the friction of manually chaining 11 slash commands. They accept discipline in exchange for confidence in what they shipped.
- **Secondary:** Agency or service provider doing repeatable client delivery who needs traceable artifacts (ADRs, EARS requirements, traceability.md) to defend decisions and report to stakeholders.
- **Tertiary:** Enterprise evaluator assessing agentic tools against governance requirements (EU AI Act audit trails, ISACA governance standards) — Specorator's ID chain (REQ→T→TEST→review finding) is unique in the market.

## Desired outcome

A first-time Specorator user can install the plugin, submit a GitHub issue number or a free-text problem statement, and receive a fully spec-driven, traceable resolution session — complete with requirements, design, implementation, tests, and a session summary — without reading any documentation beyond the welcome message. Experienced users can override any gate, skip any stage, and drop into individual commands when needed. The orchestrator is the accelerator, not a constraint.

## Resolved decisions (from issue #501 decision table)

| # | Decision | Resolution | Rationale |
|---|---|---|---|
| D1 | Scope intake format | EARS clauses extracted via `grill` skill (one structured question at a time until goals, constraints, and acceptance criteria are unambiguous) | EARS maps 1:1 to tests; grill is already the proven intake primitive |
| D2 | Researcher subagent count | Dynamic: 1 for narrow/spike, 3 for standard, up to 5 for broad/complex (orchestrator decides based on scope surface area) | Anthropic research shows performance gains plateau above 5 parallel agents; wave size bound prevents context explosion |
| D3 | Design presentation | Generated `design.md` artifact written to specs folder + inline summary in chat; user edits the artifact, not raw chat | File-based artifacts survive session boundaries; consistent with "spec is the memory" principle |
| D4 | Plan format | Existing `tasks.md` format extended with explicit `depends_on` edges; wave schedule derived at runtime by topological sort | Reuses proven format; DAG edges are the only addition needed for wave-parallel execution |
| D5 | Parallel execution model | `isolation: worktree` per implementer subagent (Claude Code native); merge mediated by orchestrator after each wave completes | Prevents parallel write conflicts; no external infrastructure needed; native to Claude Code platform |
| D6 | Review criteria source | Acceptance criteria captured in scope intake (EARS format) + auto-derived from EARS functional requirements in requirements.md | Two-layer validation: human-declared intent + machine-checkable EARS clause coverage |
| D7 | Plugin packaging | Proper `.claude-plugin/plugin.json` manifest + `settings.json { "agent": "orchestrator" }` making orchestrator the main session agent on plugin enable; reconcile ADR-0036 `plugins/*/manifest.md` capability layer with Claude Code plugin format | Claude Code's `settings.json agent` key is the supported mechanism for an orchestrator-first entry point; ADR-0036 manifests become the MCP contract layer (separate concern) |

## Resolved open questions (from issue #501)

| Question | Resolution |
|---|---|
| Slash command vs. natural-language trigger? | Natural language is the entry point (orchestrator is the main agent; user just describes their problem). `/orchestrate` slash command remains for explicit invocation or resume. |
| Multi-file codebase vs. single-file — worktree support? | `isolation: worktree` per implementer subagent handles this natively; the orchestrator is not isolated (it needs full repo access for state management). |
| Minimum viable scope for first release? | MVP = goal-loop skill + orchestrator dispatch authority + proper plugin packaging. The 11-stage lifecycle commands remain as building blocks; no stage is removed. |
| Design review step synchronous or async (PR)? | Synchronous AskUserQuestion (chosen by product owner). Three defined gate points: post-scope, post-design, post-review. |
| How does this compose with `/issue:tackle`? | `/issue:tackle` is subsumed as the "issue-first entry mode" of the orchestrator. The orchestrator detects a GitHub issue reference in the input and uses the issue body as the initial scope context, then runs the full goal-loop. `/issue:tackle` becomes an alias that pre-configures the scope phase. |

## Constraints

- **Technical:** Subagents cannot spawn subagents (Claude Code platform hard limit). The orchestrator must be the root session agent, not itself a subagent. All parallelism is orchestrator-to-subagent only.
- **Technical:** Agent teams (experimental) require `CLAUDE_CODE_EXPERIMENTAL_AGENT_TEAMS=1` and have known limitations (skills/MCP not loaded in teammate definitions, no session resumption). MVP uses stable subagent model only.
- **Technical:** Plugin agents cannot declare `hooks`, `mcpServers`, or `permissionMode` in frontmatter — these are stripped for security. Plugin-level hooks and MCP are declared in the plugin manifest.
- **Naming collision:** Specorator's `plugins/*/manifest.md` (ADR-0036 capability contract layer) uses a different format than Claude Code's `.claude-plugin/plugin.json`. These must coexist: `plugins/` stays as the MCP contract layer; `.claude-plugin/` is the new Claude Code plugin entry point.
- **Distribution:** Plugin bundle is gitignored on `develop`/`main` (ADR-0043). Build pipeline CI already handles this. Orchestrator-first architecture must work within that distribution model.
- **Backward compatibility:** All 85 existing slash commands must remain functional. The orchestrator is an accelerator on top of the existing command system, not a replacement.
- **Scope (this feature):** Spec only — no implementation code in this iteration. Implementation tracked in a follow-up feature.

## Out of scope (preliminary)

- Agent teams mode (experimental) — tracked as v2 candidate once agent teams stabilize in Claude Code
- LangGraph, CrewAI, or any third-party orchestration framework — adding external dependencies contradicts the "methodology, not a product" positioning
- Async/PR-based approval gates — synchronous gates chosen; async mode is a future extension
- Specorator marketplace entry changes — ADR-0043 distribution model is already correct; no marketplace changes in this feature
- Changes to the 11-stage lifecycle artifact formats — orchestrator invokes existing stages, does not alter them

## Acceptance criteria (refined)

- [ ] User can submit a free-text problem statement or GitHub issue reference and receive a complete goal-loop session without reading documentation.
- [ ] Orchestrator correctly gates on user approval at three defined points: post-scope, post-design-approval, post-review.
- [ ] Researcher subagents run in parallel, their outputs are merged without duplication, and the synthesised result is written to `research.md` in the feature's spec folder.
- [ ] Implementer subagents run in topological wave order; agents within the same wave run in parallel in isolated worktrees.
- [ ] Orchestrator detects stalled subagents (no progress within max iteration budget) and escalates to human review rather than looping indefinitely.
- [ ] Session ends with a structured summary: decisions made, EARS acceptance criteria status, artifacts produced, traceability IDs, open follow-ups.
- [ ] All existing `/spec:*` slash commands continue to function as standalone invocations.
- [ ] Specorator plugin has a valid `.claude-plugin/plugin.json` and `settings.json` that make the orchestrator the main session agent on plugin enable.
- [ ] The orchestrator's dispatch authority is exercised via the Agent tool, not via text recommendations — it invokes, not advises.

## References

- Issue #501 — [original concept](https://github.com/Luis85/agentic-workflow/issues/501)
- ADR-0036 — Adopt plugin manifests as the Specorator capability contract
- ADR-0043 — Distribute Claude Code plugin bundle from orphan dist branch via git-subdir
- ADR-0026 — Freeze v1 workflow track taxonomy
- Claude Code docs — [plugins reference](https://code.claude.com/docs/en/plugins-reference)
- Claude Code docs — [create custom subagents](https://code.claude.com/docs/en/sub-agents)
- Anthropic Engineering — [How we built our multi-agent research system](https://www.anthropic.com/engineering/multi-agent-research-system)

---

## Quality gate

- [x] Problem statement is one paragraph and understandable to a non-expert.
- [x] Target users named.
- [x] Desired outcome stated.
- [x] Constraints listed.
- [x] Open questions captured and resolved.
- [x] Scope is bounded — no "boil the ocean" framing.
