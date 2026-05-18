---
id: ADR-0046
title: Expand orchestrator tool list from Read/Grep to full dispatch authority
status: accepted
date: 2026-05-13
deciders:
  - Luis Mendez
consulted:
  - Claude Sonnet 4.6
informed:
  - Specorator contributors
supersedes: []
superseded-by: []
tags: [orchestrator, agents, security, architecture, goal-loop]
---

# ADR-0046 — Expand orchestrator tool list from Read/Grep to full dispatch authority

## Status

Accepted

## Context

The current orchestrator agent definition (`.claude/agents/orchestrator.md`) declares `tools: [Read, Grep]`. With only these two tools, the orchestrator is advisory-only: it can inspect state and recommend what should happen next, but it cannot dispatch subagents, update workflow state, or gate on user decisions. Every action requires a manual slash command from the user.

The goal-loop feature (issue #501, PRD-ORCH-001) requires the orchestrator to:

1. Spawn specialist subagents (researcher, architect, planner, dev, qa, reviewer) via the Agent tool (REQ-ORCH-001).
2. Write and update `workflow-state.md` to track phase transitions and persist state before every HITL gate (REQ-ORCH-002, REQ-ORCH-022).
3. Write new artifacts to `specs/<slug>/` as the goal-loop progresses — specifically `scope.md` and `session-summary.md`.
4. Present synchronous HITL gates to the user via AskUserQuestion (REQ-ORCH-008, REQ-ORCH-011, REQ-ORCH-015).

Granting the orchestrator `Agent` tool access is a trust-boundary expansion. The orchestrator, as the root session agent (via plugin `settings.json agent: orchestrator`), already operates with the session's full permission mode. Adding `Agent`, `Write`, and `Edit` to its tool list makes that scope explicit and exercisable rather than implicit.

The platform constraint that subagents cannot spawn subagents (Claude Code hard limit) means the orchestrator must be the root session agent — it cannot itself be invoked as a subagent. This architectural constraint actually reduces risk: the orchestrator's expanded tool list does not propagate to any subagent context.

## Decision

We expand the orchestrator agent's tool list from `[Read, Grep]` to `[Agent, Read, Write, Edit, AskUserQuestion]`.

The rationale for each addition:

- **Agent** — required to dispatch specialist subagents per REQ-ORCH-001. Without this, the goal-loop cannot spawn any specialist.
- **Write** — required to create `workflow-state.md`, `scope.md`, and `session-summary.md`. The orchestrator is the sole owner of `workflow-state.md` transitions (REQ-ORCH-002).
- **Edit** — required to update `workflow-state.md` in-place between phases without rewriting the full file on each transition.
- **AskUserQuestion** — required to implement the three HITL gates (post-scope, post-design, post-review) and the stall gate (REQ-ORCH-008, REQ-ORCH-011, REQ-ORCH-014, REQ-ORCH-015).
- **Read** — retained for pre-flight precondition checks (REQ-ORCH-003) and for reading `workflow-state.md` on session resume.
- **Grep** — removed. The orchestrator does not perform search operations in the goal-loop; search is delegated to specialist subagents. Removing Grep narrows the tool surface.

The orchestrator's write boundary is restricted to `specs/<slug>/` directories and their content files. It does not gain Bash, WebSearch, or any other tool.

## Considered options

### Option A — Keep Read/Grep; use a wrapper subagent as the dispatch authority

Have the orchestrator remain advisory-only; introduce a separate "goal-loop runner" subagent with full dispatch authority that the user invokes via a slash command.

- Pros: No change to existing orchestrator trust surface.
- Cons: The goal-loop runner would itself need Agent tool access — we have not reduced the trust surface, only moved it. Additionally, the platform constraint (subagents cannot spawn subagents) means a subagent cannot be the dispatch authority. This option is architecturally impossible under the platform constraints.

### Option B — Expand orchestrator tool list (chosen)

Promote the existing orchestrator to full dispatch authority by adding Agent, Write, Edit, AskUserQuestion.

- Pros: Consistent with the platform model (root session agent has dispatch authority); no new agent definition; the trust expansion is explicit in the agent frontmatter; the platform constraint enforces that this authority does not cascade to subagents.
- Cons: The orchestrator now has Write access to `specs/` directories; this is a wider trust surface than the current Read-only posture.

### Option C — Use Agent Teams (experimental)

Use `CLAUDE_CODE_EXPERIMENTAL_AGENT_TEAMS=1` to delegate dispatch authority to a team lead without expanding the orchestrator's own tool list.

- Pros: Experimental feature; no tool list change on the orchestrator.
- Cons: Rejected in research.md (Alternative C) as an experimental feature with known limitations: skills and MCP not applied to teammates, no session resumption, one team per lead. Reserved for v2.

## Consequences

### Positive

- The orchestrator can now autonomously drive the full goal-loop without any user slash-command chaining (REQ-ORCH-001, REQ-ORCH-002, REQ-ORCH-006).
- HITL gates are enforced by the orchestrator itself via AskUserQuestion, not by convention.
- `workflow-state.md` transitions are owned and written by a single agent, preventing multi-agent write races.
- Subagents continue to have no Agent tool access — they cannot spawn further subagents, preserving the star topology.

### Negative

- The orchestrator now has Write access to `specs/<slug>/` paths. A defective orchestrator implementation could overwrite spec artifacts. Mitigation: the orchestrator's write boundary is documented and lint-checked; subagents do not inherit this access.
- Removing Grep is a mild capability reduction for the existing advisory-only use case. Any user who invokes the orchestrator outside a goal-loop and expects search behaviour will notice a gap. Mitigation: the orchestrator's advisory use case is superseded by the goal-loop; the description in the agent definition is updated to reflect the new primary role.

### Neutral

- The plugin's `settings.json` continues to declare `agent: orchestrator`, making the orchestrator the default session agent when the plugin is enabled. This does not change.
- The `build-claude-plugin.ts` pipeline copies `.claude/agents/orchestrator.md` into the plugin bundle unchanged; the tool list expansion is automatically included in the next bundle build.

## Compliance

- The orchestrator's YAML frontmatter `tools:` field in `.claude/agents/orchestrator.md` must list `[Agent, Read, Write, Edit, AskUserQuestion]` exactly.
- `check-agents.ts` must validate that the orchestrator's frontmatter does not declare `hooks`, `mcpServers`, or `permissionMode` (REQ-ORCH-020).
- Design spec (Part C — Components table) must document the orchestrator's write boundary as `specs/<slug>/` only.
- The release-criteria checklist in `requirements.md` includes verification that all 85 existing slash commands continue to function after the orchestrator tool expansion (REQ-ORCH-005, REQ-ORCH-021).

## References

- PRD-ORCH-001 — Goal-oriented orchestrator plugin requirements
- REQ-ORCH-001 — Orchestrator dispatch via Agent tool
- REQ-ORCH-002 — Orchestrator ownership of workflow-state.md transitions
- REQ-ORCH-020 — Plugin agent frontmatter validation
- REQ-ORCH-021 — Backward compatibility for non-plugin users
- `specs/goal-oriented-orchestrator-plugin/design.md` Part C — Architecture
- `research.md` — Alternative B (Anthropic native Orchestrator-Subagent pattern, recommended)
- ADR-0043 — Plugin bundle distribution model
- [Claude Code — Create custom subagents](https://code.claude.com/docs/en/sub-agents)
- [GitHub Issue #19077 — Subagents cannot spawn subagents](https://github.com/anthropics/claude-code/issues/19077)

---

> **ADR bodies are immutable.** To change a decision, supersede it with a new ADR; only the predecessor's `status` and `superseded-by` pointer fields may be updated.
