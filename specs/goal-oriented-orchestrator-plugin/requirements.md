---
id: PRD-ORCH-001
title: Goal-oriented orchestrator plugin
stage: requirements
feature: goal-oriented-orchestrator-plugin
status: accepted
owner: pm
inputs:
  - IDEA-ORCH-001
  - RESEARCH-ORCH-001
created: 2026-05-13
updated: 2026-05-13
closes: "#501"
---

# PRD — Goal-oriented orchestrator plugin

## Summary

We are building two tightly coupled deliverables that ship as one feature: (1) an orchestrator-first architecture refactor that promotes the existing Specorator orchestrator agent from advisory-only to full dispatch authority, and (2) a proper Claude Code plugin package that makes the orchestrator the main session agent when the plugin is enabled. Together they introduce the **goal-loop** — a six-phase conductor skill (Scope → Research → Design → Plan → Implement → Review) that moves a user from a free-text problem statement or GitHub issue reference to a fully traceable, spec-driven resolution session without requiring any manual slash-command chaining. This is built now because Specorator's command-chain-driven onboarding is the confirmed primary adoption blocker — first-time users must read documentation before receiving value — while competitors (GitHub Copilot Workspace, Cursor 2.0, GitHub Spec Kit) deliver a useful result in under five minutes. The orchestrator-first architecture is the minimal change that closes this gap while preserving all 85 existing slash commands and the full 11-stage lifecycle methodology.

## Goals

- G1: Enable a first-time user to submit a problem statement or GitHub issue reference and receive a complete, traceable resolution session without reading documentation beyond the welcome message.
- G2: Give the orchestrator full dispatch authority over specialist subagents via the Agent tool, replacing its current advisory-only role.
- G3: Deliver a valid Claude Code plugin package (`.claude-plugin/plugin.json` + `settings.json`) that makes the orchestrator the default session agent on plugin enable.
- G4: Introduce exactly three synchronous human-in-the-loop (HITL) gates — post-scope, post-design, and post-review — giving users meaningful control without excessive interruption.
- G5: Preserve full backward compatibility: all 85 existing slash commands remain functional as standalone invocations.

## Non-goals

- NG1: Agent teams mode (`CLAUDE_CODE_EXPERIMENTAL_AGENT_TEAMS=1`) — reserved for v2 when the feature stabilises in Claude Code.
- NG2: Third-party orchestration frameworks (LangGraph, CrewAI, or similar) — incompatible with zero-dependency plugin distribution and tool-agnostic positioning.
- NG3: Async or PR-based approval gates — synchronous AskUserQuestion is the chosen pattern for v1.
- NG4: Changes to the 11-stage lifecycle artifact formats (idea.md, research.md, design.md, tasks.md) — the orchestrator invokes existing stages; it does not alter their schemas.
- NG5: Specorator marketplace entry changes — ADR-0043 distribution model is already correct.
- NG6: Implementation code in this iteration — this feature delivers the specification only; implementation is tracked as a follow-up.
- NG7: MCP capability broker or plugin registry runtime loading — planned for Layer 3; out of scope for this feature.

## Personas / stakeholders

| Persona | Need | Why it matters |
|---|---|---|
| Senior solo developer (primary) | Submit a GitHub issue or problem statement and receive a spec-driven session without chaining 11 commands | Today's command-chain onboarding blocks adoption; this persona chooses tools by time-to-first-result |
| Small engineering team (2–10 people) | Traceable artifacts (EARS requirements, ADRs, traceability.md) that survive session boundaries and can be reviewed by teammates | File-based artifacts are the primary mechanism for team handoffs; session-only state is not sufficient |
| Agency / service provider (secondary) | Repeatable, auditable delivery records to defend decisions and report progress to clients | Traceability ID chain (REQ→T→TEST→finding) is a differentiator; no current competitor produces this chain |
| Enterprise evaluator (tertiary) | Evidence of governance and audit trails for EU AI Act, ISACA, and internal risk review | Specorator's ID chain is uniquely positioned in the market; this persona triggers procurement decisions |
| Existing Specorator user | All current slash commands continue to work exactly as before | Backward compatibility is non-negotiable; orchestrator is an accelerator, not a constraint |

## Jobs to be done

- When I have a GitHub issue number but no time to manually run 11 slash commands, I want to hand it to the orchestrator and receive a fully resolved, traceable result, so I can focus on decisions rather than command logistics.
- When I am scoping a new feature, I want structured EARS acceptance criteria extracted from my description through a guided conversation, so I can trust that downstream agents work from unambiguous goals.
- When I am reviewing a design proposal, I want to see a generated `design.md` artifact and approve or reject it before any implementation begins, so I retain control at the most consequential decision point.
- When I install the Specorator plugin, I want the orchestrator to be my default session agent immediately, so I receive a guided experience without any additional configuration.
- When a subagent stalls and makes no progress, I want to be notified and given control rather than waiting for an infinite loop, so I can redirect or abort without losing the session state accumulated so far.

## Functional requirements (EARS)

> All requirements use EARS notation. One requirement per entry. Stable IDs. MoSCoW priorities use "must", "should", "could".

---

### REQ-ORCH-001 — Orchestrator dispatch via Agent tool

- **Pattern:** Ubiquitous
- **Statement:** The orchestrator shall invoke specialist subagents (researcher, architect, planner, dev, qa, reviewer) exclusively via the Agent tool, not via text recommendations.
- **Acceptance:**
  - Given the orchestrator has determined that a specialist subagent is needed
  - When the orchestrator initiates that specialist's work
  - Then an Agent tool call is issued with the specialist's agent definition and a bounded prompt — no text instruction to the user to run a slash command is emitted in lieu of dispatch
- **Priority:** must
- **Satisfies:** IDEA-ORCH-001, RESEARCH-ORCH-001
- **Downstream:** SPEC-ORCH-001

---

### REQ-ORCH-002 — Orchestrator ownership of workflow-state.md transitions

- **Pattern:** Event-driven
- **Statement:** WHEN the orchestrator completes a goal-loop phase, the orchestrator shall write the updated stage and phase status to `workflow-state.md` before proceeding to the next phase.
- **Acceptance:**
  - Given a goal-loop session is active and a phase (scope, research, design, plan, implement, review) has just completed
  - When the orchestrator transitions to the next phase
  - Then `workflow-state.md` reflects the completed phase and the next active phase before any subagent for the next phase is dispatched
  - And specialist subagents do not write stage transitions to `workflow-state.md`
- **Priority:** must
- **Satisfies:** IDEA-ORCH-001, RESEARCH-ORCH-001
- **Downstream:** SPEC-ORCH-002

---

### REQ-ORCH-003 — Pre-flight precondition check before subagent dispatch

- **Pattern:** Event-driven
- **Statement:** WHEN the orchestrator is about to dispatch a specialist subagent, the orchestrator shall verify that all required predecessor artifacts exist and are non-empty before issuing the Agent tool call.
- **Acceptance:**
  - Given the orchestrator is preparing to dispatch a specialist (e.g., planner) that depends on a predecessor artifact (e.g., design.md)
  - When the orchestrator checks the precondition
  - Then dispatch proceeds only if the artifact file exists and contains content
  - And if the artifact is absent or empty, the orchestrator surfaces a specific error to the user via AskUserQuestion naming the missing artifact — it does not dispatch the subagent
- **Priority:** must
- **Satisfies:** IDEA-ORCH-001, RESEARCH-ORCH-001
- **Downstream:** SPEC-ORCH-003

---

### REQ-ORCH-004 — Model selection for heavy-tier subagents

- **Pattern:** Event-driven
- **Statement:** WHEN the orchestrator dispatches a heavy-tier subagent (architect, dev, or reviewer), the orchestrator shall apply the model identifier from the `SPECORATOR_HEAVY_MODEL` environment variable if that variable is set and non-empty.
- **Acceptance:**
  - Given the `SPECORATOR_HEAVY_MODEL` environment variable is set to a valid model identifier
  - When the orchestrator dispatches an architect, dev, or reviewer subagent
  - Then the Agent tool call specifies the model from `SPECORATOR_HEAVY_MODEL`
  - And when `SPECORATOR_HEAVY_MODEL` is absent or empty, the orchestrator uses the session default model for all subagents
- **Priority:** should
- **Satisfies:** RESEARCH-ORCH-001
- **Downstream:** SPEC-ORCH-004

---

### REQ-ORCH-005 — Standalone slash-command operability

- **Pattern:** Ubiquitous
- **Statement:** The orchestrator shall not alter the behaviour of any existing `/spec:*` slash command when that command is invoked directly by the user outside of a goal-loop session.
- **Acceptance:**
  - Given a user invokes any of the 85 existing slash commands directly (e.g., `/spec:requirements`, `/spec:design`)
  - When the command executes
  - Then the command completes with the same artifact output and workflow-state.md update it produced before this feature was introduced
  - And no orchestrator goal-loop logic is inserted into the command's execution path
- **Priority:** must
- **Satisfies:** IDEA-ORCH-001
- **Downstream:** SPEC-ORCH-005

---

### REQ-ORCH-006 — Goal-loop entry from free-text problem statement

- **Pattern:** Event-driven
- **Statement:** WHEN the orchestrator receives a free-text problem statement from the user as the session's opening message, the orchestrator shall initiate the scope phase of the goal-loop.
- **Acceptance:**
  - Given the orchestrator is the active session agent (via plugin `settings.json agent: orchestrator`)
  - When the user's first message contains a natural-language problem description that is not prefixed by a slash command
  - Then the orchestrator begins the scope phase by invoking the grill skill to extract structured EARS acceptance criteria
  - And the orchestrator does not ask the user to run a slash command first
- **Priority:** must
- **Satisfies:** IDEA-ORCH-001, RESEARCH-ORCH-001
- **Downstream:** SPEC-ORCH-006

---

### REQ-ORCH-007 — Goal-loop entry from GitHub issue reference

- **Pattern:** Event-driven
- **Statement:** WHEN the orchestrator receives a message containing a GitHub issue reference (e.g., "#501" or a GitHub issue URL), the orchestrator shall fetch the issue body and use it as the initial scope context before initiating the scope phase.
- **Acceptance:**
  - Given the orchestrator is the active session agent
  - When the user's input contains a GitHub issue number or URL
  - Then the orchestrator reads the issue title and body
  - And uses that content as the initial problem statement passed to the grill skill
  - And the scope phase proceeds as it would from a free-text entry
- **Priority:** must
- **Satisfies:** IDEA-ORCH-001, RESEARCH-ORCH-001
- **Downstream:** SPEC-ORCH-007

---

### REQ-ORCH-008 — Scope phase: EARS acceptance criteria extraction and HITL gate

- **Pattern:** Event-driven
- **Statement:** WHEN the scope phase begins, the orchestrator shall invoke the grill skill to extract EARS acceptance criteria from the problem statement and then present a summary to the user via AskUserQuestion before spawning any researcher subagents.
- **Acceptance:**
  - Given the goal-loop scope phase is active
  - When the grill skill completes its structured intake
  - Then the orchestrator presents the extracted EARS acceptance criteria to the user as a numbered list via AskUserQuestion
  - And the orchestrator waits for explicit user confirmation (approve, edit, or abort) before advancing to the research phase
  - And if the user edits the criteria, the orchestrator incorporates the edits and re-presents before advancing
- **Priority:** must
- **Satisfies:** IDEA-ORCH-001
- **Downstream:** SPEC-ORCH-008

---

### REQ-ORCH-009 — Research wave: dynamic parallel researcher dispatch

- **Pattern:** Event-driven
- **Statement:** WHEN the scope phase is confirmed by the user, the orchestrator shall dispatch between one and five researcher (analyst) subagents in parallel, with the count determined by the scope surface area assessed during the scope phase.
- **Acceptance:**
  - Given the scope phase has been confirmed by the user
  - When the orchestrator initiates the research wave
  - Then the orchestrator issues between one and five parallel Agent tool calls to analyst subagents in a single orchestrator turn
  - And each subagent receives a distinct, bounded research question derived from the scope
  - And no two subagents receive the same research question
- **Priority:** must
- **Satisfies:** IDEA-ORCH-001, RESEARCH-ORCH-001
- **Downstream:** SPEC-ORCH-009

---

### REQ-ORCH-010 — Research wave: de-duplicated synthesis into research.md

- **Pattern:** Event-driven
- **Statement:** WHEN all researcher subagents in the research wave have returned their outputs, the orchestrator shall merge those outputs into a single `research.md` file, removing duplicate findings, before advancing to the design phase.
- **Acceptance:**
  - Given all researcher subagents in the current wave have returned results
  - When the orchestrator synthesises the research outputs
  - Then a single `research.md` is written to `specs/<feature-slug>/research.md`
  - And no finding that appears in two or more researcher outputs is duplicated in the synthesised file
  - And the file includes attribution (which subagent surfaced each finding) for traceability
- **Priority:** must
- **Satisfies:** IDEA-ORCH-001, RESEARCH-ORCH-001
- **Downstream:** SPEC-ORCH-010

---

### REQ-ORCH-011 — Design synthesis: architect subagent produces design.md and HITL gate

- **Pattern:** Event-driven
- **Statement:** WHEN the research wave is complete, the orchestrator shall dispatch an architect subagent to produce `design.md` and then present the design to the user via AskUserQuestion before advancing to the plan phase.
- **Acceptance:**
  - Given `research.md` has been written and the research wave is complete
  - When the orchestrator dispatches the architect subagent
  - Then the architect subagent writes `design.md` to `specs/<feature-slug>/design.md`
  - And the orchestrator presents an inline summary of `design.md` to the user via AskUserQuestion with options to approve, edit (by editing the file), or reject
  - And the orchestrator advances to the plan phase only after the user explicitly approves
  - And if the user rejects, the orchestrator records the rejection reason and returns to the research phase with the rejection as additional context
- **Priority:** must
- **Satisfies:** IDEA-ORCH-001, RESEARCH-ORCH-001
- **Downstream:** SPEC-ORCH-011

---

### REQ-ORCH-012 — Plan phase: planner subagent produces tasks.md with DAG edges

- **Pattern:** Event-driven
- **Statement:** WHEN the design is approved by the user, the orchestrator shall dispatch a planner subagent that produces `tasks.md` with explicit `depends_on` edges for every task that has a dependency.
- **Acceptance:**
  - Given the user has approved `design.md`
  - When the planner subagent produces `tasks.md`
  - Then every task entry in `tasks.md` that depends on another task includes a `depends_on` field listing the IDs of its predecessor tasks
  - And tasks with no dependencies have an empty or absent `depends_on` field
  - And the wave schedule derivable from a topological sort of the DAG matches the intended execution order
- **Priority:** must
- **Satisfies:** IDEA-ORCH-001, RESEARCH-ORCH-001
- **Downstream:** SPEC-ORCH-012

---

### REQ-ORCH-013 — Implement waves: parallel subagent dispatch in topological wave order

- **Pattern:** Event-driven
- **Statement:** WHEN `tasks.md` is available, the orchestrator shall dispatch dev and qa subagents in topological wave order, with all tasks in the same wave dispatched as parallel Agent tool calls, each subagent isolated in its own worktree.
- **Acceptance:**
  - Given `tasks.md` with `depends_on` edges is available
  - When the orchestrator computes the wave schedule via topological sort
  - Then tasks with no unmet dependencies form the first wave; tasks whose dependencies are in completed waves form subsequent waves
  - And within each wave, the orchestrator issues one Agent tool call per task simultaneously in a single orchestrator turn
  - And each Agent tool call specifies `isolation: worktree` for the subagent
  - And the orchestrator does not advance to the next wave until all tasks in the current wave have returned results
- **Priority:** must
- **Satisfies:** IDEA-ORCH-001, RESEARCH-ORCH-001
- **Downstream:** SPEC-ORCH-013

---

### REQ-ORCH-014 — Stall detection: escalation after three unproductive iterations

- **Pattern:** Unwanted behaviour
- **Statement:** IF a subagent completes three consecutive retry iterations without producing progress on its assigned task, THEN the orchestrator shall halt further retries for that subagent and surface the stall to the user via AskUserQuestion, reporting the task ID, the subagent's last output, and the options available (retry, skip, abort session).
- **Acceptance:**
  - Given a subagent has been retried for the same task
  - When the subagent's third consecutive retry produces no progress (the task output is substantively identical to the previous attempt or the subagent reports it cannot proceed)
  - Then the orchestrator issues no further Agent tool calls for that task in the current iteration
  - And AskUserQuestion presents the task ID, the subagent's last output, and three explicit options: retry, skip this task, or abort the session
  - And the orchestrator waits for the user's choice before taking any further action
- **Priority:** must
- **Satisfies:** IDEA-ORCH-001, RESEARCH-ORCH-001
- **Downstream:** SPEC-ORCH-014

---

### REQ-ORCH-015 — Review phase: validation against EARS criteria and HITL gate

- **Pattern:** Event-driven
- **Statement:** WHEN all implement waves are complete, the orchestrator shall dispatch reviewer and qa subagents to validate the implementation output against the EARS acceptance criteria captured in the scope phase, then present the review verdict to the user via AskUserQuestion.
- **Acceptance:**
  - Given all implement waves have completed and their worktrees have been merged
  - When the orchestrator dispatches the reviewer and qa subagents
  - Then each subagent receives the EARS acceptance criteria from the scope phase as explicit validation targets
  - And the review verdict lists each acceptance criterion and its pass/fail status
  - And the orchestrator presents the verdict via AskUserQuestion with options to accept, or specify a targeted revision
  - And if the user specifies a revision, the orchestrator re-enters the implement wave phase with the reviewer's findings attached as additional context for affected tasks
- **Priority:** must
- **Satisfies:** IDEA-ORCH-001, RESEARCH-ORCH-001
- **Downstream:** SPEC-ORCH-009

---

### REQ-ORCH-016 — Session summary artifact at loop completion

- **Pattern:** Event-driven
- **Statement:** WHEN the user accepts the review verdict, the orchestrator shall write a session summary artifact to `specs/<feature-slug>/session-summary.md` listing decisions made, EARS acceptance criteria status, artifacts produced, traceability IDs, and open follow-ups.
- **Acceptance:**
  - Given the user has accepted the review verdict
  - When the orchestrator produces the session summary
  - Then `specs/<feature-slug>/session-summary.md` is written and contains at minimum: a decisions section, an acceptance-criteria section with pass/fail per criterion, an artifacts section listing each file produced with its path, a traceability section mapping REQ/T/TEST IDs to their artifacts, and an open follow-ups section
  - And the orchestrator updates `workflow-state.md` to mark the goal-loop as complete
- **Priority:** must
- **Satisfies:** IDEA-ORCH-001
- **Downstream:** SPEC-ORCH-016

---

### REQ-ORCH-017 — Plugin manifest: valid .claude-plugin/plugin.json in bundle

- **Pattern:** Ubiquitous
- **Statement:** The plugin bundle shall include a `.claude-plugin/plugin.json` file containing at minimum the `name`, `version`, and `description` fields conforming to the Claude Code plugin manifest format.
- **Acceptance:**
  - Given the plugin bundle has been built by `build-claude-plugin.ts`
  - When the bundle contents are inspected
  - Then `.claude-plugin/plugin.json` is present
  - And it contains non-empty `name`, `version`, and `description` fields
  - And the file is valid JSON
- **Priority:** must
- **Satisfies:** IDEA-ORCH-001, RESEARCH-ORCH-001
- **Downstream:** SPEC-ORCH-017

---

### REQ-ORCH-018 — Plugin bundle: settings.json declares orchestrator as session agent

- **Pattern:** Ubiquitous
- **Statement:** The plugin bundle shall include a `settings.json` file that declares `"agent": "orchestrator"` at the top level.
- **Acceptance:**
  - Given the plugin bundle has been built by `build-claude-plugin.ts`
  - When the bundle contents are inspected
  - Then `settings.json` is present in the plugin bundle root
  - And it contains the key-value pair `"agent": "orchestrator"` parseable as valid JSON
- **Priority:** must
- **Satisfies:** IDEA-ORCH-001, RESEARCH-ORCH-001
- **Downstream:** SPEC-ORCH-015

---

### REQ-ORCH-019 — Plugin bundle generation from canonical sources

- **Pattern:** Event-driven
- **Statement:** WHEN `build-claude-plugin.ts` is executed, the build script shall generate both `.claude-plugin/plugin.json` and `settings.json` from canonical repository sources without requiring manual editing of either file.
- **Acceptance:**
  - Given `build-claude-plugin.ts` is invoked with no extra flags
  - When the build completes without error
  - Then `.claude-plugin/plugin.json` and `settings.json` in the plugin bundle reflect the current state of their canonical sources
  - And no manual editing of `.claude-plugin/plugin.json` or `settings.json` is required after the build
- **Priority:** must
- **Satisfies:** RESEARCH-ORCH-001
- **Downstream:** SPEC-ORCH-014, SPEC-ORCH-015, SPEC-ORCH-016

---

### REQ-ORCH-020 — Plugin agent frontmatter must not declare hooks, mcpServers, or permissionMode

- **Pattern:** Unwanted behaviour
- **Statement:** IF a plugin agent definition's YAML frontmatter declares any of the fields `hooks`, `mcpServers`, or `permissionMode`, THEN the `check-agents.ts` validation script shall emit a build error naming the offending agent file and the prohibited field.
- **Acceptance:**
  - Given a plugin agent file has been authored with a `hooks`, `mcpServers`, or `permissionMode` key in its YAML frontmatter
  - When `check-agents.ts` runs as part of the build or CI pipeline
  - Then the script exits with a non-zero code
  - And the error output names the specific agent file and the specific prohibited field
  - And no plugin bundle is produced until the violation is corrected
- **Priority:** must
- **Satisfies:** RESEARCH-ORCH-001
- **Downstream:** SPEC-ORCH-017

---

### REQ-ORCH-021 — Backward compatibility: zero behavioural change for non-plugin users

- **Pattern:** Ubiquitous
- **Statement:** The orchestrator shall not introduce any change in observable behaviour for users who invoke Specorator without enabling the plugin.
- **Acceptance:**
  - Given a user has not installed or enabled the Specorator Claude Code plugin
  - When that user invokes any existing slash command or workflow pattern
  - Then the command behaves identically to its pre-feature behaviour
  - And the user does not encounter any new prompts, errors, or state changes introduced by the orchestrator-first architecture
- **Priority:** must
- **Satisfies:** IDEA-ORCH-001
- **Downstream:** SPEC-ORCH-001

---

### REQ-ORCH-022 — Orchestrator writes workflow-state.md before every AskUserQuestion call

- **Pattern:** Event-driven
- **Statement:** WHEN the orchestrator is about to call AskUserQuestion at any of the three defined HITL gates or at the stall gate, the orchestrator shall first write the current goal-loop state to `workflow-state.md`.
- **Acceptance:**
  - Given a HITL gate has been reached (post-scope, post-design, post-review, or stall escalation)
  - When the orchestrator prepares to issue the AskUserQuestion call
  - Then `workflow-state.md` is written with the current phase, the accumulated artifact list, and the pending decision before the AskUserQuestion call is issued
  - And if the session is interrupted during the human decision window, `workflow-state.md` reflects the last known consistent state
- **Priority:** must
- **Satisfies:** RESEARCH-ORCH-001
- **Downstream:** SPEC-ORCH-003, SPEC-ORCH-005, SPEC-ORCH-008, SPEC-ORCH-009, SPEC-ORCH-011

---

### REQ-ORCH-023 — Issue-tackle absorbed as orchestrator entry mode

- **Pattern:** Event-driven
- **Statement:** WHEN the user invokes `/issue:tackle` with a GitHub issue reference, the orchestrator shall treat this as equivalent to submitting that issue reference directly, initiating the goal-loop scope phase with the issue body as the initial context.
- **Acceptance:**
  - Given the user invokes `/issue:tackle #NNN` or `/issue:tackle <issue-url>`
  - When the orchestrator handles this command
  - Then the goal-loop scope phase begins with the issue title and body as the initial problem statement
  - And the experience is identical to submitting the issue reference as a free-text message to the orchestrator
- **Priority:** should
- **Satisfies:** IDEA-ORCH-001
- **Downstream:** SPEC-ORCH-002

---

## Non-functional requirements

> **Note on inherited baselines:** `docs/steering/quality.md` and `docs/steering/operations.md` are template stubs without populated numeric thresholds. All NFR targets below are introduced by this feature and stated explicitly. New thresholds introduced here are marked "(new threshold)".

| ID | Category | Requirement | Target |
|---|---|---|---|
| NFR-ORCH-001 | performance | Time from user submitting a problem statement to orchestrator presenting the scope confirmation (first AskUserQuestion) | ≤ 30 seconds (new threshold) |
| NFR-ORCH-002 | performance | Wall-clock time for N parallel researcher subagents versus N sequential researcher runs at N = 3 | Parallel wall-clock time shall be strictly less than sequential wall-clock time (new threshold) |
| NFR-ORCH-003 | reliability | Maximum retry iterations per subagent before stall escalation to HITL | No subagent shall execute more than 3 retry iterations without escalating (new threshold) |
| NFR-ORCH-004 | compatibility | Behavioural change to existing `/spec:*` slash commands after orchestrator refactor | Zero breaking changes — all 85 commands must produce identical outputs to pre-feature behaviour (new threshold) |
| NFR-ORCH-005 | build integrity | Plugin bundle validation before `dist/claude-plugin` update | `build-claude-plugin.ts --check` must pass with exit code 0 before any update to `dist/claude-plugin` (new threshold) |
| NFR-ORCH-006 | performance | Time from problem statement to design-approval HITL gate (post-design) for a well-scoped issue | Target ≤ 5 minutes (new threshold; well-scoped is defined as: single-area change, ≤ 5 EARS criteria, ≤ 3 open research questions) |
| NFR-ORCH-007 | security | Plugin agent frontmatter fields `hooks`, `mcpServers`, and `permissionMode` | `check-agents.ts` must reject any plugin agent bundle that declares these fields, enforced in CI (new threshold) |
| NFR-ORCH-008 | reliability | Goal-loop state durability across session interruption at a HITL gate | `workflow-state.md` written before every AskUserQuestion call; state recoverable from disk after interruption (new threshold) |

## Success metrics

- **North star:** Percentage of goal-loop sessions that reach the Session Summary artifact without the user manually invoking any `/spec:*` command. Target: ≥ 70% of sessions in the first 30 days after release.
- **Supporting:** Median elapsed time from problem statement submission to design-approval HITL gate, measured across observed sessions. Target: ≤ 5 minutes for well-scoped issues (≤ 5 EARS criteria).
- **Supporting:** Percentage of sessions where the plugin `settings.json` agent key is respected and the orchestrator is the active session agent on first message. Target: 100% (verifiable in plugin build test).
- **Counter-metric:** Percentage of goal-loop sessions where the user abandons or invokes `/spec:*` manually after the first HITL gate (post-scope). A rate above 25% signals the scope phase is too burdensome or the grill skill extraction is producing low-quality EARS criteria.

## Release criteria

What must be true to ship this specification (and, by extension, the implementation it produces):

- [ ] All `must` functional requirements (REQ-ORCH-001 through REQ-ORCH-022) pass their acceptance criteria.
- [ ] All NFRs met (NFR-ORCH-001 through NFR-ORCH-008) or explicitly waived with an ADR.
- [ ] `check-agents.ts` rejects any plugin agent bundle with prohibited frontmatter fields (REQ-ORCH-020, NFR-ORCH-007).
- [ ] `build-claude-plugin.ts --check` passes on the built bundle (NFR-ORCH-005).
- [ ] All 85 existing slash commands verified to produce identical outputs to their pre-feature behaviour (REQ-ORCH-005, REQ-ORCH-021, NFR-ORCH-004).
- [ ] Test plan executed against goal-loop phases with no critical bugs open against `must` requirements.
- [ ] `workflow-state.md` Zod schema (ADR-0042 prerequisite) is in place before implementation of REQ-ORCH-002 and REQ-ORCH-022.
- [ ] `specs/goal-oriented-orchestrator-plugin/session-summary.md` format documented in the spec (SPEC-ORCH-016).
- [ ] No open clarifications remain in this document.

## Open questions / clarifications

None. All clarifications were resolved in issue #501 and are incorporated as resolved decisions D1–D7 in `idea.md`. The following items are noted as requiring empirical validation during implementation beta — they are not blockers for this specification, but the implementation team should open follow-up issues for each:

- **Priority resolution for `agent` key:** Exact behaviour when the plugin's `settings.json` specifies `agent: "orchestrator"` and the project also has a `.claude/settings.json` with a different `agent` key. Needs testing against the Claude Code runtime; document as known behaviour.
- **Wave scheduler performance at scale:** Worktree creation time with 5 parallel subagents on a large monorepo may become a bottleneck. Measure during beta and set a threshold if needed.
- **Stall detection threshold calibration:** The 3-retry maximum (NFR-ORCH-003) requires empirical validation. If beta testing reveals it is too tight for complex tasks, it should be raised via a spec amendment before general availability.

## Out of scope

What we explicitly will not do this cycle:

- Agent teams mode (`CLAUDE_CODE_EXPERIMENTAL_AGENT_TEAMS=1`) — reserved v2, as the platform feature has known limitations (skills/MCP not applied to teammates, no session resumption).
- LangGraph, CrewAI, or any third-party orchestration framework — contradicts zero-dependency plugin distribution and tool-agnostic Layer 0 positioning.
- Async or PR-based approval gates — synchronous AskUserQuestion is the chosen pattern; async mode is a future extension.
- Changes to stage artifact formats (idea.md, research.md, design.md, tasks.md schemas) — the orchestrator invokes existing stages as-is.
- Specorator marketplace entry changes — ADR-0043 distribution model is already correct.
- Implementation code — this iteration produces the specification only; implementation is a follow-up feature.
- MCP capability broker / plugin registry runtime loading (Layer 3) — tracked in issue #316.
- Nested or peer-to-peer subagent communication — the platform hard limit (subagents cannot spawn subagents) makes this impossible in v1.

---

## Quality gate

- [x] Goals and non-goals explicit.
- [x] Personas / stakeholders named.
- [x] Jobs to be done captured.
- [x] Every functional requirement uses EARS and has an ID.
- [x] Acceptance criteria testable.
- [x] NFRs listed with targets.
- [x] Success metrics defined (including a counter-metric).
- [x] Release criteria stated.
- [x] `/spec:clarify` returned no open questions.
