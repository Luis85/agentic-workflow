---
id: SPECDOC-ORCH-001
title: Goal-oriented orchestrator plugin — Specification
stage: specification
feature: goal-oriented-orchestrator-plugin
status: accepted
owner: architect
inputs:
  - PRD-ORCH-001
  - DESIGN-ORCH-001
adrs:
  - ADR-0046
  - ADR-0047
  - ADR-0048
created: 2026-05-13
updated: 2026-05-13
---

# Specification — Goal-oriented orchestrator plugin

Implementation-ready contracts. The spec is precise enough that two independent teams could implement it and produce indistinguishable behaviour.

---

## Scope

This specification covers the behavioural contracts for the goal-oriented orchestrator plugin feature. It does not cover implementation details that the spec does not need to constrain (e.g., exact TypeScript module structure, internal variable naming) and does not restate design rationale already captured in `design.md` or the three ADRs.

| Item | SPEC-ID | REQ-IDs |
|---|---|---|
| Orchestrator agent tool-list expansion | SPEC-ORCH-001 | REQ-ORCH-001, REQ-ORCH-002, REQ-ORCH-003, REQ-ORCH-004, REQ-ORCH-005, REQ-ORCH-021 |
| goal-loop conductor skill entry point | SPEC-ORCH-002 | REQ-ORCH-006, REQ-ORCH-007, REQ-ORCH-023 |
| Scope phase and Gate 1 contract | SPEC-ORCH-003 | REQ-ORCH-008, REQ-ORCH-022 |
| Research wave | SPEC-ORCH-004 | REQ-ORCH-009, REQ-ORCH-010 |
| Design synthesis phase and Gate 2 | SPEC-ORCH-005 | REQ-ORCH-011, REQ-ORCH-022 |
| Plan phase | SPEC-ORCH-006 | REQ-ORCH-012 |
| Implement wave executor | SPEC-ORCH-007 | REQ-ORCH-013, REQ-ORCH-004 |
| Stall detector and stall gate | SPEC-ORCH-008 | REQ-ORCH-014 |
| Review phase and Gate 3 | SPEC-ORCH-009 | REQ-ORCH-015, REQ-ORCH-022 |
| Session summary writer | SPEC-ORCH-010 | REQ-ORCH-016 |
| workflow-state.md goal_loop schema extension | SPEC-ORCH-011 | REQ-ORCH-002, REQ-ORCH-022 |
| scope.md artifact schema | SPEC-ORCH-012 | REQ-ORCH-008 |
| session-summary.md artifact schema | SPEC-ORCH-013 | REQ-ORCH-016 |
| .claude-plugin/plugin.json contract | SPEC-ORCH-014 | REQ-ORCH-017, REQ-ORCH-019 |
| settings.json agent declaration | SPEC-ORCH-015 | REQ-ORCH-018, REQ-ORCH-019 |
| build-claude-plugin.ts generation changes | SPEC-ORCH-016 | REQ-ORCH-019 |
| check-agents.ts frontmatter validation rule | SPEC-ORCH-017 | REQ-ORCH-020 |

**Out of scope for this spec:**
- Implementation code (NG6 in requirements.md)
- Agent teams mode or third-party orchestration frameworks (NG1, NG2)
- MCP capability broker / plugin registry runtime loading (NG7)
- Changes to existing stage artifact formats (idea.md, research.md, design.md, tasks.md schemas for manually-driven stages — NG4)

---

## Interfaces

### SPEC-ORCH-001 — Orchestrator agent definition

- **Kind:** Agent definition file (`.claude/agents/orchestrator.md`)
- **Signature:**
  ```yaml
  # YAML frontmatter of .claude/agents/orchestrator.md
  name: orchestrator
  tools:
    - Agent
    - Read
    - Write
    - Edit
    - AskUserQuestion
  # No hooks key
  # No mcpServers key
  # No permissionMode key
  ```
  The `tools` list must contain exactly these five entries in any order. No other tool entries are permitted. The keys `hooks`, `mcpServers`, and `permissionMode` must be absent from the frontmatter.

- **Behaviour:**
  1. The orchestrator is the root session agent. It is activated as the default session agent when the Specorator plugin is enabled (via `settings.json agent: orchestrator`).
  2. When the plugin is NOT enabled, the orchestrator file remains in `.claude/agents/` as a named agent but is not the default session agent. In this case no goal-loop behaviour is invoked and existing slash-command behaviour is unchanged.
  3. The Agent tool in the orchestrator's tool list grants dispatch authority over specialist subagents (analyst, architect, planner, dev, qa, reviewer).
  4. The Write and Edit tools are constrained by convention (documented in the orchestrator system prompt and in ADR-0046) to writes within `specs/<slug>/` paths only. The orchestrator does not write to `.claude/`, `docs/`, `templates/`, or any other directory.
  5. Subagents dispatched by the orchestrator do NOT inherit the Agent tool. The platform hard limit (subagents cannot spawn subagents) enforces this at the runtime level.

- **Pre-conditions:**
  - The file `.claude/agents/orchestrator.md` exists with valid YAML frontmatter.
  - `check-agents.ts` has run and passed (no prohibited frontmatter keys present).

- **Post-conditions:**
  - When the plugin is active, any free-text message or issue reference submitted by the user as the session's first message is routed to the goal-loop conductor skill by the orchestrator.
  - When the plugin is not active, the orchestrator file exists but does not intercept any slash-command execution paths.

- **Side effects:** None at agent definition level; activation effects are documented in SPEC-ORCH-002 through SPEC-ORCH-010.

- **Errors:**
  - If `hooks`, `mcpServers`, or `permissionMode` appear in the frontmatter, `check-agents.ts` (SPEC-ORCH-017) emits a build error and no bundle is produced.
  - If the `tools` list is missing or empty, the Claude Code runtime will treat the agent as having no tool access, preventing goal-loop execution. This is a misconfiguration; no runtime recovery is specified — the implementer must correct the frontmatter.

- **Satisfies:** REQ-ORCH-001, REQ-ORCH-005, REQ-ORCH-021

---

### SPEC-ORCH-002 — goal-loop conductor skill entry point

- **Kind:** Skill invocation (`.claude/skills/goal-loop/SKILL.md`), executed in the orchestrator's context

- **Signature:**
  ```
  Input detection on session opening message:
    message: string  (the user's first message to the orchestrator)

  Output: one of three routing decisions:
    { route: 'scope-phase', input: ProblemStatement }
    { route: 'scope-phase', input: IssueContent }
    { route: 'command-passthrough' }

  ProblemStatement:
    type: 'free-text'
    text: string  (the full message verbatim)

  IssueContent:
    type: 'github-issue'
    issue_number: number
    issue_url: string | null
    title: string     (fetched from GitHub)
    body: string      (fetched from GitHub)
  ```

- **Behaviour:**
  1. **Input classification.** The orchestrator classifies the user's opening message by the following rules applied in priority order:
     - **Slash command:** if the message starts with `/` (Unicode `/`), route to `command-passthrough`. The orchestrator does not intercept slash commands.
     - **Issue reference:** if the message matches the issue reference pattern (see pattern below), route to `scope-phase` with `IssueContent`. Fetch the issue before proceeding.
     - **Free-text problem statement:** otherwise (non-empty message, no slash prefix, no issue reference), route to `scope-phase` with `ProblemStatement`.
     - **Unrecognisable input:** if the message is empty or consists only of whitespace, display the welcome message (defined in design.md Part B) and wait for a new message. Do not enter the goal-loop.

  2. **Issue reference regex pattern.** The orchestrator matches issue references using the following pattern (applied against the full message string):
     ```
     Issue number only:     \B#(\d+)\b
     Full GitHub issue URL: https://github\.com/[^/\s]+/[^/\s]+/issues/(\d+)
     ```
     - `\B#(\d+)\b` — matches `#NNN` where NNN is one or more digits, preceded by a non-word boundary (not alphanumeric or underscore), and followed by a word boundary. This prevents matching `abc#123` in a code snippet.
     - The URL pattern captures the issue number from the path. The repository org/name is extracted from the URL path segments (positions 4 and 5 after splitting on `/`).
     - If the message contains BOTH a slash command prefix and an issue reference (e.g., `/issue:tackle #501`), the slash command rule takes priority and the message is dispatched as a `/issue:tackle` command. The `/issue:tackle` command handler (SPEC-ORCH-002 item 3) then normalises to an issue reference.
     - Only the first matching issue reference in the message is used.

  3. **`/issue:tackle` normalisation.** When the user invokes `/issue:tackle #NNN` or `/issue:tackle <issue-url>`, the orchestrator:
     - Extracts the issue number or URL from the command arguments.
     - Treats this as equivalent to submitting that issue reference directly.
     - Proceeds identically to the "Issue reference" routing case above.
     - The user experience is indistinguishable from submitting the issue reference as a free-text message.

  4. **workflow-state.md initialisation.** Before entering the scope phase, the orchestrator:
     - Checks whether a `workflow-state.md` exists in `specs/<slug>/` with an in-progress goal_loop block.
     - If found: displays the resume prompt (defined in design.md Part A Flow A10) and waits for user choice before proceeding.
     - If not found: writes a new `workflow-state.md` with `goal_loop.current_phase: scope` and `goal_loop.hitl_state.pending: false` before invoking the scope phase.
     - The feature slug is derived from the first substantive noun phrase of the problem statement or from `issue-<NNN>` for issue references. If the derived slug conflicts with an existing `specs/` directory, a 4-character lowercase hex suffix is appended (e.g., `auth-rework-a3f1`). The user is informed of the slug in the Gate 1 message.

- **Pre-conditions:** The orchestrator is the active session agent (plugin settings.json active).

- **Post-conditions:**
  - `command-passthrough` route: no workflow-state changes; command executes through its normal handler.
  - `scope-phase` route: `workflow-state.md` is initialised; scope phase begins.

- **Side effects:**
  - On issue reference: reads GitHub issue via GitHub MCP tool (read-only).
  - On scope-phase route: creates `specs/<slug>/workflow-state.md` if not already present.

- **Errors:**
  - GitHub issue fetch fails: display "Could not fetch issue" error message (design.md Part A §Issue fetch failure) via inline message (not AskUserQuestion). Offer: paste-as-text fallback, corrected issue reference, or abort.
  - Non-existent issue (GitHub returns 404): display same error with explicit mention of "The issue number does not exist in this repository."
  - Empty message: display welcome message; no error state.

- **Satisfies:** REQ-ORCH-006, REQ-ORCH-007, REQ-ORCH-023

---

### SPEC-ORCH-003 — Scope phase and Gate 1 contract

- **Kind:** Phase execution within conductor skill; includes a grill skill invocation and an AskUserQuestion call

- **Signature:**
  ```
  Input: ProblemStatement | IssueContent  (from SPEC-ORCH-002)

  Grill skill invocation:
    seed_text: string  (problem statement text or issue title + "\n\n" + issue body)
    Output: EARSCriteriaList

  EARSCriteriaList:
    criteria: ScopeCriterion[]  (≥1 item; see data structures section)

  Gate 1 AskUserQuestion call:
    question: string  (formatted per design.md Part A Gate 1 prompt structure)
    options:
      - label: "A"
        text: "Approve — looks right. Start the research phase."
      - label: "E"
        text: "Edit — open specs/[slug]/scope.md, make changes, reply \"done\"."
      - label: "X"
        text: "Abort — stop here. No further artifacts will be written."
  ```

- **Behaviour:**
  1. The orchestrator invokes the grill skill in its own execution context (not as a subagent Agent call). The grill skill's clarifying-question loop runs until EARS criteria are unambiguous or the maximum of 5 grill-rounds is reached.
  2. After the grill skill returns, the orchestrator writes `scope.md` (schema in SPEC-ORCH-012) to `specs/<slug>/scope.md`.
  3. The orchestrator writes `workflow-state.md` with `goal_loop.hitl_state: {gate: 1, pending: true}` and adds `specs/<slug>/scope.md` to `goal_loop.artifacts_produced`.
  4. The orchestrator calls `AskUserQuestion` with the Gate 1 prompt (formatted per design.md Part A §Gate 1). The prompt includes: gate header, acceptance criteria as a numbered list (the `criteria[].text` fields from `scope.md`), and the three options (A / E / X).
  5. **On response A (Approve):** The orchestrator updates `workflow-state.md` with `goal_loop.hitl_state.pending: false` and `goal_loop.current_phase: research`, then proceeds to the research wave (SPEC-ORCH-004).
  6. **On response E (Edit):** The orchestrator outputs the path `specs/<slug>/scope.md` and waits for the user to reply "done" (case-insensitive). On "done", the orchestrator re-reads `scope.md`, re-parses the criteria from the `## Acceptance criteria` section, updates `scope.md` frontmatter field `ears_count` to the new count, and re-presents Gate 1 with the updated criteria list. This cycle repeats until the user chooses A or X.
  7. **On response X (Abort):** The orchestrator updates `workflow-state.md` with `goal_loop.current_phase: aborted`. It outputs: "Session aborted. `specs/[slug]/scope.md` has been written for reference. No other artifacts were produced." The session ends; no further orchestrator actions are taken.
  8. **Grill skill zero-output handling:** If the grill skill returns zero criteria, the orchestrator writes any partial output to `scope.md`, then displays the "Scope extraction incomplete" error message (design.md Part A §Grill skill extraction failure) via inline message. Options offered: edit scope.md manually and reply "done", retry with a narrower description, or abort. This is not a Gate 1 call — it is a recovery path before Gate 1.
  9. **Maximum edit cycles:** There is no enforced limit on the number of times the user may cycle through the Edit path at Gate 1. Each cycle re-presents the same Gate 1 prompt with the updated criteria.

- **Pre-conditions:** Problem statement or issue content is non-empty.

- **Post-conditions:**
  - A: `scope.md` is written and non-empty; `workflow-state.md` reflects `current_phase: research`; `hitl_state.pending: false`.
  - E: `scope.md` is re-read and frontmatter `ears_count` is updated; Gate 1 is re-presented.
  - X: `workflow-state.md` reflects `current_phase: aborted`; only `scope.md` and `workflow-state.md` have been written.

- **Side effects:**
  - Writes `specs/<slug>/scope.md`.
  - Writes and updates `specs/<slug>/workflow-state.md`.

- **Errors:**
  - `scope.md` write fails (disk error): surface error message naming the path; offer retry or abort.

- **Satisfies:** REQ-ORCH-008, REQ-ORCH-022

---

### SPEC-ORCH-004 — Research wave

- **Kind:** Phase execution within conductor skill; includes parallel Agent tool calls

- **Signature:**
  ```
  Input: ScopeContext
    slug: string
    criteria: ScopeCriterion[]
    scope_md_path: string  (e.g., "specs/<slug>/scope.md")

  Research question derivation:
    N: integer (1–5)  — researcher count determined by scope surface area heuristic
    questions: string[]  — N distinct bounded research questions

  Parallel Agent tool call contract (per analyst subagent):
    agent: "analyst"                        (existing analyst agent definition)
    prompt: ResearchPrompt                  (see below)
    model: string | undefined               (SPECORATOR_HEAVY_MODEL NOT applied to analysts)

  ResearchPrompt:
    task: string                            (bounded research question — max 120 words)
    context_path: string                    (path to scope.md for reference)
    instruction: "Return findings as a structured list. Each finding: a heading (one sentence),
                  followed by supporting detail (2–4 sentences). Do not repeat findings from
                  other researchers — focus on your assigned question."

  Return from each analyst:
    findings: ResearchFinding[]             (see data structures section)
    OR empty output (treated as zero findings for this analyst)
  ```

- **Behaviour:**

  **Researcher count heuristic (N determination):**
  The orchestrator determines N by counting the number of distinct "surface dimensions" in the scope criteria list:
  - 1–2 criteria, single area of change → N = 1
  - 3–4 criteria, or criteria that span two identifiable concern areas → N = 2
  - 5–7 criteria, or criteria spanning three concern areas → N = 3
  - 8–10 criteria, or criteria spanning four concern areas → N = 4
  - 11+ criteria, or criteria spanning five or more concern areas → N = 5
  - N is always clamped to the range [1, 5].
  - A "concern area" is identified by the orchestrator from the criterion texts: common areas include data model, API behaviour, security, performance, and UI/UX. The orchestrator assigns each criterion to its primary concern area; distinct areas drive the count.
  - The determined N is written to `workflow-state.md` field `goal_loop.researcher_count` before any Agent calls are issued.

  **Question assignment:**
  - Each analyst receives a distinct question targeting one concern area.
  - No two analysts receive the same question.
  - Questions are bounded (max 120 words) and derived from the scope criteria. The orchestrator must not include the full criteria text in the question — only the aspect relevant to that analyst's concern area.

  **Parallel dispatch:**
  - The orchestrator issues all N Agent tool calls in a SINGLE orchestrator turn (parallel execution).
  - The orchestrator emits the status banner `→ [research-wave] Dispatching [N] analyst agent(s)...` immediately before issuing the calls.
  - The orchestrator waits for all N calls to complete before proceeding.

  **De-duplication algorithm:**
  - After all analysts return, the orchestrator de-duplicates findings using the following rules:
    1. Two findings are considered duplicates if their heading sentences are semantically equivalent (same factual claim, possibly different phrasing) OR if their supporting detail overlaps by more than 60% of key claims.
    2. When a duplicate is detected, the finding from the analyst with the lower index (first dispatched) is retained; the duplicate is discarded.
    3. Attribution is preserved: the retained finding's `analyst_index` field records all analyst indices that surfaced the same finding (e.g., `analyst_index: [0, 2]`).
  - The de-duplication step is performed in-context by the orchestrator (not by a subagent).

  **research.md write:**
  - The orchestrator writes `specs/<slug>/research.md` with the merged, de-duplicated findings.
  - Format: standard research.md header (matching existing `/spec:research` output format), followed by findings grouped by concern area, with attribution comments.
  - Attribution format per finding: `<!-- sourced from analyst-[N] -->` HTML comment on the line preceding the finding heading.
  - After writing, the orchestrator adds `specs/<slug>/research.md` to `workflow-state.md`'s `goal_loop.artifacts_produced`.

  **Zero-results handling:**
  - If ALL analysts return empty output or findings that de-duplicate to zero items, the orchestrator displays the "Research wave returned no findings" inline message (design.md Part A §Research wave returns no findings) and proceeds to design synthesis with scope criteria only.
  - This is not an AskUserQuestion gate call; the user is informed but not blocked.
  - `research.md` is still written, with a body stating: `No findings were returned by the research wave. Design synthesis will use scope criteria only.`

  **Partial results:**
  - If some analysts return findings and some return empty output, the non-empty results are used. The user is not notified about the partial return unless zero total findings result.

- **Pre-conditions:** `scope.md` exists and is non-empty; Gate 1 has been approved.

- **Post-conditions:** `research.md` exists and is non-empty (even if containing only the zero-findings notice); `workflow-state.md` `goal_loop.researcher_count` is set; design synthesis phase begins.

- **Side effects:**
  - Writes `specs/<slug>/research.md`.
  - Updates `workflow-state.md` `goal_loop.researcher_count` and `goal_loop.artifacts_produced`.

- **Errors:**
  - All analyst Agent calls fail (tool error, not empty output): display "Research wave failed" inline message naming the error; offer retry (re-dispatch all analysts) or proceed to design with scope criteria only.

- **Satisfies:** REQ-ORCH-009, REQ-ORCH-010

---

### SPEC-ORCH-005 — Design synthesis phase and Gate 2 contract

- **Kind:** Phase execution; single Agent tool call (architect subagent); AskUserQuestion call

- **Signature:**
  ```
  Architect subagent Agent call:
    agent: "architect"
    prompt:
      scope_md_path: "specs/<slug>/scope.md"
      research_md_path: "specs/<slug>/research.md"
      instruction: "Read scope.md and research.md at the given paths.
                    Produce specs/<slug>/design.md following the design.md template convention.
                    The design must address all acceptance criteria in scope.md.
                    Write the file to disk before returning."
    model: string | undefined   (SPECORATOR_HEAVY_MODEL if set — REQ-ORCH-004)

  Gate 2 AskUserQuestion call:
    question: string  (formatted per design.md Part A Gate 2 prompt structure, including
                       inline design summary extracted from design.md)
    options:
      - label: "A"
        text: "Approve — proceed to planning and implementation."
      - label: "E"
        text: "Edit — open specs/[slug]/design.md, make changes, reply \"done\"."
      - label: "R"
        text: "Reject — provide a reason and I will restart the research phase with your feedback."
  ```

- **Behaviour:**
  1. The orchestrator emits status banner `→ [design] Producing design document...` before dispatching the architect.
  2. Pre-flight check: both `specs/<slug>/scope.md` and `specs/<slug>/research.md` must exist and be non-empty. If either is absent or empty, surface the "Missing prerequisite" error (design.md Part A §Precondition check failure) and do not dispatch the architect.
  3. The orchestrator dispatches a SINGLE architect Agent call. If `SPECORATOR_HEAVY_MODEL` env var is set and non-empty, its value is passed as the `model` parameter of the Agent call.
  4. After the architect returns, the orchestrator verifies that `specs/<slug>/design.md` exists and is non-empty. If absent, display "Missing prerequisite" error with artifact = `design.md`.
  5. The orchestrator extracts an inline summary from `design.md` by reading the following sections: the first `## Key decisions` table (up to 3 rows), the first `## Components` table (up to 5 rows), and the first `## Risks` section (up to 3 items). If these sections are absent, the orchestrator uses any available summary content.
  6. The inline summary is truncated to at most: 3 architecture decision bullets, 5 component bullets, 3 risk bullets (as specified in design.md Part A Gate 2 §Design rationale).
  7. The orchestrator writes `workflow-state.md` with `goal_loop.current_phase: design`, `goal_loop.hitl_state: {gate: 2, pending: true}`, and adds `specs/<slug>/design.md` to `goal_loop.artifacts_produced`.
  8. The orchestrator calls `AskUserQuestion` with the Gate 2 prompt.
  9. **On response A (Approve):** Update `workflow-state.md` to `current_phase: plan`, `hitl_state.pending: false`. Proceed to plan phase (SPEC-ORCH-006).
  10. **On response E (Edit):** Output the path `specs/<slug>/design.md` and wait for "done". On "done", re-read `design.md`, re-extract the inline summary, and re-present Gate 2.
  11. **On response R (Reject):** The orchestrator issues a follow-up inline message asking: "Briefly describe what is wrong with this design." (not an AskUserQuestion call — a plain text prompt). The user replies with free text. The orchestrator records the rejection reason in `workflow-state.md` body under a `## Rejection notes` section (appended, not overwriting). The orchestrator updates `workflow-state.md` to `current_phase: research` and re-enters the research wave (SPEC-ORCH-004) with the rejection note appended to the scope context passed to analysts.

- **Pre-conditions:**
  - `scope.md` and `research.md` exist and are non-empty.
  - Gate 1 has been approved.

- **Post-conditions:**
  - A: `design.md` exists; `workflow-state.md` reflects `current_phase: plan`.
  - E: `design.md` is re-read; Gate 2 is re-presented.
  - R: Rejection reason written to `workflow-state.md`; research wave re-entered.

- **Side effects:**
  - Writes/overwrites `specs/<slug>/design.md` (via architect subagent).
  - Updates `workflow-state.md` multiple times (before dispatch, before Gate 2, on gate resolution).

- **Errors:**
  - `design.md` absent after architect returns: "Missing prerequisite — design.md" error message. User offered: retry (re-dispatch architect) or abort.
  - Architect Agent call fails (tool error): display error message naming the failure; offer retry or abort.

- **Satisfies:** REQ-ORCH-011, REQ-ORCH-022

---

### SPEC-ORCH-006 — Plan phase

- **Kind:** Phase execution; single Agent tool call (planner subagent)

- **Signature:**
  ```
  Planner subagent Agent call:
    agent: "planner"
    prompt:
      scope_md_path: "specs/<slug>/scope.md"
      design_md_path: "specs/<slug>/design.md"
      instruction: "Read scope.md and design.md at the given paths.
                    Produce specs/<slug>/tasks.md.
                    Every task entry must include: id (T-<SLUG>-NNN format), title,
                    description, depends_on (list of task IDs; empty list if none),
                    expected_output (one sentence).
                    Ensure no circular dependencies exist.
                    Write the file to disk before returning."
    model: undefined   (planner is not a heavy-tier subagent; session default model)

  tasks.md task entry schema:
    ### T-<SLUG>-NNN — <title>
    - description: <string>
    - depends_on: [<T-SLUG-NNN>, ...] | []
    - expected_output: <string>
  ```

- **Behaviour:**
  1. Pre-flight check: `scope.md` and `design.md` must exist and be non-empty.
  2. Orchestrator emits `→ [plan] Decomposing design into tasks...` before dispatch.
  3. Orchestrator dispatches a SINGLE planner Agent call.
  4. After planner returns, orchestrator verifies `specs/<slug>/tasks.md` exists and is non-empty.
  5. **DAG validation and wave schedule derivation (Kahn's BFS):**
     - Parse all task IDs from `tasks.md` (`T-<SLUG>-NNN` headings).
     - Parse all `depends_on` lists.
     - Validate: every task ID in any `depends_on` list must be present as a task heading in the same file. Unknown ID → error (see Errors below).
     - Validate: no self-referential dependency (a task whose `depends_on` contains its own ID).
     - Run Kahn's BFS topological sort:
       - Compute in-degree for each task (count of tasks that list it as a predecessor).
       - Initialise queue with tasks where in-degree = 0 (no dependencies).
       - Process queue: assign each dequeued task to the current wave; decrement in-degree of successor tasks; enqueue any successor whose in-degree reaches 0.
       - After processing, if any task has in-degree > 0, a cycle exists.
     - If a cycle is detected: the orchestrator does not write the wave schedule. It displays an inline error message: "Circular dependency detected in tasks.md. Tasks involved: [list of task IDs with non-zero remaining in-degree]. Please open `specs/<slug>/tasks.md` and resolve the cycle, then reply 'done'." The orchestrator waits for "done" and re-runs validation.
     - On successful sort: write the derived wave schedule to `workflow-state.md` `goal_loop.wave_schedule` (array of `{wave: number, task_ids: string[], status: 'pending'}`).
  6. Orchestrator emits `→ [plan] [N] tasks across [M] wave(s). Starting wave 1...`.

- **Pre-conditions:** `scope.md` and `design.md` exist and are non-empty; Gate 2 approved.

- **Post-conditions:** `tasks.md` exists; `workflow-state.md` `goal_loop.wave_schedule` is populated; no circular dependencies remain; implement wave executor begins.

- **Side effects:**
  - Writes `specs/<slug>/tasks.md` (via planner subagent).
  - Writes `goal_loop.wave_schedule` and `goal_loop.current_phase: plan` to `workflow-state.md`.
  - Adds `specs/<slug>/tasks.md` to `goal_loop.artifacts_produced`.

- **Errors:**
  - `tasks.md` absent after planner returns: "Missing prerequisite — tasks.md" error. User offered: restart plan phase or abort.
  - Unknown task ID in `depends_on`: inline error naming the offending task and the unknown ID. User directed to correct `tasks.md` and reply "done".
  - Circular dependency: inline error naming involved task IDs (see step 5 above). Correction path: user edits file, replies "done".
  - Cycle correction loop: the orchestrator re-validates up to 3 times before escalating with an AskUserQuestion offering restart plan or abort.

- **Satisfies:** REQ-ORCH-012

---

### SPEC-ORCH-007 — Implement wave executor

- **Kind:** Phase execution; parallel Agent tool calls (dev/qa subagents); worktree isolation

- **Signature:**
  ```
  Per-wave dispatch (for wave W containing tasks [T-1, T-2, ..., T-K]):
    Parallel Agent tool calls (issued in a SINGLE orchestrator turn):
      For each task T in wave W:
        agent: "dev" | "qa"       (implementation choice; may use "dev" for all)
        isolation: "worktree"     (required; every implementer subagent has its own worktree)
        prompt:
          task_id: string
          task_title: string
          task_description: string
          expected_output: string
          scope_md_path: "specs/<slug>/scope.md"
          instruction: "Implement the task as described. Your worktree is isolated.
                        Commit your changes before returning.
                        Report: 'complete' with a one-line summary of what was done,
                        OR 'cannot proceed' with a specific reason."
        model: string | undefined   (SPECORATOR_HEAVY_MODEL if set — REQ-ORCH-004)

  Subagent return value schema:
    status: 'complete' | 'cannot-proceed' | 'error'
    summary: string         (one-line for 'complete'; specific reason for 'cannot-proceed')
    worktree_path: string   (path to the isolated worktree containing changes)
  ```

- **Behaviour:**
  1. For each wave W in `workflow-state.md` `goal_loop.wave_schedule` with `status: 'pending'`:
     a. Update `goal_loop.wave_schedule[W].status` to `'in-progress'` in `workflow-state.md`.
     b. Emit `→ [wave-W] Dispatching [K] task agent(s)...`.
     c. Issue K parallel Agent calls (one per task in the wave) in a SINGLE orchestrator turn. All calls specify `isolation: worktree`.
     d. Wait for ALL K agents to return.
     e. For each returned agent result:
        - If `status: 'complete'`: record task as complete; stall_counters[task_id] = 0.
        - If `status: 'cannot-proceed'` or `status: 'error'`: increment `stall_counters[task_id]` in `workflow-state.md`. If `stall_counters[task_id] >= 3`, invoke the stall gate (SPEC-ORCH-008) for that task. Otherwise, re-dispatch that task (same wave, this time only the failing task).
     f. **Post-wave merge:** After all tasks in the wave are complete (not stalled or skipped), the orchestrator merges worktrees. The merge strategy is: for each worktree, apply its committed changes to the main working directory. If two agents in the same wave have modified the same file, this is a conflict (see conflict handling below).
     g. Update `goal_loop.wave_schedule[W].status` to `'complete'` and emit `→ [wave-W] [K] task(s) merged.`
  2. Advance to wave W+1. If no more waves, proceed to review phase (SPEC-ORCH-009).

  **Model selection (REQ-ORCH-004):** If `SPECORATOR_HEAVY_MODEL` is set and non-empty, ALL dev subagent Agent calls include `model: process.env.SPECORATOR_HEAVY_MODEL`. If the value is not a recognised model identifier, the orchestrator falls back to the session default model and emits an inline warning: "SPECORATOR_HEAVY_MODEL value '[value]' is not a recognised model identifier. Using session default model." The warning does not block execution.

  **Worktree conflict handling:** If two agents in the same wave have modified the same file:
  - The orchestrator surfaces an inline message: "Conflict in wave [W]: tasks [T-A] and [T-B] both modified `[file-path]`. Applying [T-A]'s changes first. If this is incorrect, open the file and correct it, then reply 'done'."
  - The orchestrator applies the changes from the lower-indexed task (first dispatched) first.
  - After applying: waits for user "done" reply before proceeding to the next wave.
  - This is not an AskUserQuestion gate call — it is a recovery notice.

  **Skip semantics:** When a task is skipped via the stall gate:
  - The task is marked `deferred` in `workflow-state.md`. No new field is introduced; `deferred` is tracked via a `deferred_tasks: string[]` list added to the `goal_loop` block.
  - All tasks that have the skipped task ID in their `depends_on` list are also marked `deferred` (cascading). The cascade is computed transitively.
  - Deferred tasks are excluded from all subsequent wave dispatches.
  - Deferred tasks appear in `session-summary.md` under "Open follow-ups."

- **Pre-conditions:** `tasks.md` exists and is non-empty; `workflow-state.md` `goal_loop.wave_schedule` is populated; all preceding waves are complete.

- **Post-conditions:** All non-deferred tasks across all waves are complete; worktrees merged; `workflow-state.md` all wave statuses are `'complete'` or tasks are `deferred`.

- **Side effects:**
  - Creates isolated worktrees for each dev/qa subagent.
  - Writes implementation changes to the working directory (via worktree merge).
  - Updates `workflow-state.md` `goal_loop.wave_schedule`, `stall_counters`, and optionally `deferred_tasks`.

- **Errors:**
  - Worktree creation failure: surface error naming the task ID; offer retry or skip.
  - All tasks in a wave are deferred: emit `→ [wave-W] All tasks deferred. Advancing to wave [W+1].`

- **Satisfies:** REQ-ORCH-013, REQ-ORCH-004

---

### SPEC-ORCH-008 — Stall detector and stall gate

- **Kind:** Logic component within wave executor; AskUserQuestion call

- **Signature:**
  ```
  Stall counter increment condition:
    A task return is considered "non-productive" when:
      (a) subagent returns status: 'cannot-proceed', OR
      (b) subagent returns status: 'complete' but summary is substantively identical
          to the previous attempt's summary for the same task (see identity check below),
      OR
      (c) subagent returns status: 'error'.

  Substantive identity check:
    Two summaries are substantively identical if both:
      - Their lengths are within 20% of each other, AND
      - More than 80% of the unique tokens in one appear in the other.
    (Token = whitespace-split word, case-folded, punctuation stripped.)

  Stall gate AskUserQuestion call (triggered when stall_counters[task_id] == 3):
    question: string  (formatted per design.md Part A §Stall gate prompt structure)
    options:
      - label: "R"
        text: "Retry — dispatch the agent again for this task."
      - label: "S"
        text: "Skip — mark this task as deferred and continue with the remaining waves.
               Note: tasks that depend on this one will also be deferred."
      - label: "X"
        text: "Abort session — stop all implementation. A partial session summary will be written."
  ```

- **Behaviour:**
  1. After each subagent return for a task, the orchestrator evaluates the non-productive condition.
  2. If non-productive: `workflow-state.md` `goal_loop.stall_counters[task_id] += 1`.
  3. If productive: `goal_loop.stall_counters[task_id] = 0` (reset on any progress).
  4. If `stall_counters[task_id] < 3`: the orchestrator re-dispatches the task immediately (no user interaction). The re-dispatch uses the same Agent call parameters as the original dispatch.
  5. If `stall_counters[task_id] == 3`:
     - Orchestrator writes `workflow-state.md` with `goal_loop.hitl_state: {gate: 'stall', pending: true}`.
     - Orchestrator calls `AskUserQuestion` with the stall gate prompt.
  6. **On response R (Retry):** Orchestrator resets `stall_counters[task_id] = 0` in `workflow-state.md`. Updates `hitl_state.pending: false`. Re-dispatches the task. If the stall recurs (counter reaches 3 again), the stall gate is presented again — no cap on number of user-initiated retries.
  7. **On response S (Skip):** Mark `task_id` and all transitively dependent tasks as `deferred` in `workflow-state.md` `goal_loop.deferred_tasks`. Update `hitl_state.pending: false`. Continue wave execution with remaining non-deferred tasks.
  8. **On response X (Abort):** Orchestrator writes a partial `session-summary.md` (see SPEC-ORCH-010 §Abort path). Updates `workflow-state.md` to `goal_loop.current_phase: aborted`. Outputs: "Session aborted. Partial session summary written to `specs/[slug]/session-summary.md`."

- **Pre-conditions:** Stall counter for `task_id` equals 3; task is in the current wave.

- **Post-conditions:**
  - R: `stall_counters[task_id] = 0`; task re-dispatched.
  - S: `task_id` and dependents in `deferred_tasks`; wave continues.
  - X: `current_phase: aborted`; partial `session-summary.md` written.

- **Side effects:**
  - Writes `workflow-state.md` `stall_counters` and `hitl_state` before gate call.
  - On X: writes `session-summary.md`.

- **Errors:** None specific beyond the stall condition itself. If `workflow-state.md` write fails before the gate call, the orchestrator retries the write once; if it fails again, it proceeds with the gate call and logs a warning in the session summary.

- **Satisfies:** REQ-ORCH-014

---

### SPEC-ORCH-009 — Review phase and Gate 3 contract

- **Kind:** Phase execution; two Agent tool calls (reviewer + qa subagents); AskUserQuestion call

- **Signature:**
  ```
  Reviewer subagent Agent call:
    agent: "reviewer"
    prompt:
      scope_md_path: "specs/<slug>/scope.md"
      artifacts: string[]   (paths to all implemented artifact files)
      instruction: "Read scope.md. For each EARS acceptance criterion in the
                    '## Acceptance criteria' section, validate the implemented artifacts.
                    Return a verdict for every criterion — no criterion may be omitted.
                    Verdict schema per criterion:
                      criterion_index: integer (1-based, matching order in scope.md)
                      status: 'PASS' | 'FAIL'
                      evidence: string (one sentence, max 60 words)"
    model: string | undefined   (SPECORATOR_HEAVY_MODEL if set)

  QA subagent Agent call (issued in parallel with or after reviewer):
    agent: "qa"
    prompt:
      scope_md_path: "specs/<slug>/scope.md"
      artifacts: string[]
      instruction: [same as reviewer but focused on test coverage and edge cases]
    model: undefined   (qa is not heavy-tier; session default model)

  Gate 3 AskUserQuestion call:
    question: string  (formatted per design.md Part A Gate 3 prompt structure,
                       including criterion-by-criterion pass/fail table)
    options:
      - label: "A"
        text: "Accept — write session summary and close this goal-loop."
      - label: "T"
        text: "Targeted revision — specify which criterion to fix; I will re-run only the affected tasks."
  ```

- **Behaviour:**
  1. Pre-flight check: all implement waves must be `status: 'complete'` or tasks are `deferred`; `scope.md` must be present.
  2. Orchestrator emits `→ [review] Validating against acceptance criteria...`.
  3. Reviewer and qa subagent Agent calls may be issued in parallel or sequentially — the implementation may choose. If `SPECORATOR_HEAVY_MODEL` is set, it is applied to the reviewer call only.
  4. After both subagents return, the orchestrator merges verdicts. If reviewer and qa produce conflicting verdicts for the same criterion (one PASS, one FAIL), the FAIL verdict takes precedence. The evidence is combined: `"[reviewer evidence]; [qa evidence]"` truncated to 60 words.
  5. The orchestrator validates that every criterion in `scope.md` has exactly one verdict entry. If any criterion is missing a verdict, the orchestrator re-dispatches the reviewer (not the qa) with an instruction to cover the missing criteria. This retry is attempted once; if still incomplete after retry, the missing criteria are marked `FAIL` with evidence `"Verdict not returned by reviewer."`.
  6. Orchestrator writes `workflow-state.md` with `goal_loop.current_phase: review`, `goal_loop.hitl_state: {gate: 3, pending: true}`. Gate content (the full verdict table) is embedded in `workflow-state.md` body under `## Gate content` for session resume replay.
  7. Orchestrator calls `AskUserQuestion` with the Gate 3 prompt including the pass/fail table.
  8. **On response A (Accept):** Update `workflow-state.md` to `hitl_state.pending: false`. Proceed to session summary writer (SPEC-ORCH-010).
  9. **On response T (Targeted revision):** Orchestrator issues a follow-up plain text prompt: "Which criterion number(s) should be revised? You can name multiple (e.g., '3' or '2, 3'). Optionally describe what the correct behaviour should be." User replies. Orchestrator:
     - Identifies which tasks in `tasks.md` correspond to the failing criteria (by matching task descriptions to criterion text).
     - If no tasks can be identified: asks the user to specify the task IDs manually.
     - Re-enters the implement wave executor (SPEC-ORCH-007) for ONLY the identified tasks, with the reviewer's FAIL evidence attached as additional context in the subagent prompt.
     - After re-implementation, re-runs the review phase (this SPEC-ORCH-009 step) for the revised criteria only. Passing criteria from the prior review are retained.
     - Re-presents Gate 3 with the updated combined verdict.

- **Pre-conditions:** All implement waves complete or tasks deferred; `scope.md` present.

- **Post-conditions:**
  - A: `workflow-state.md` `hitl_state.pending: false`; session summary writer begins.
  - T: Identified tasks re-dispatched; review phase re-runs for affected criteria.

- **Side effects:**
  - Updates `workflow-state.md` with verdict gate state and gate content.
  - On targeted revision: re-runs partial implement waves.

- **Errors:**
  - Reviewer Agent call fails: display error; offer retry reviewer dispatch or accept current incomplete verdict.
  - Both reviewer and qa return zero verdicts: mark all criteria FAIL; present Gate 3 with all FAIL and note "Review could not be completed."

- **Satisfies:** REQ-ORCH-015, REQ-ORCH-022

---

### SPEC-ORCH-010 — Session summary writer

- **Kind:** Phase execution; orchestrator writes `session-summary.md`

- **Signature:**
  ```
  Trigger conditions:
    (a) Gate 3 accepted (complete path)
    (b) Stall gate X (Abort) chosen — partial summary
    (c) Gate 1 X (Abort) chosen — partial summary (scope.md only; all other fields empty)

  Output: specs/<slug>/session-summary.md  (schema in SPEC-ORCH-013)

  workflow-state.md update:
    goal_loop.current_phase: 'complete' | 'aborted'
    goal_loop.hitl_state.pending: false
    goal_loop.artifacts_produced: [..., 'specs/<slug>/session-summary.md']
  ```

- **Behaviour:**
  1. **Complete path (Gate 3 accepted):** The orchestrator writes `session-summary.md` containing all five required sections (Decisions, Acceptance Criteria Status, Artifacts Produced, Traceability, Open Follow-ups) — see SPEC-ORCH-013 for full schema.
     - `goal_loop_outcome: complete` in frontmatter.
     - `session_end` = current ISO-8601 timestamp.
     - Acceptance criteria status section: verbatim criterion text + PASS/FAIL + evidence from the final Gate 3 verdict.
     - Deferred tasks (if any) appear in the Open Follow-ups section.
  2. **Abort path (stall gate X or any other abort):** The orchestrator writes a partial `session-summary.md`:
     - `goal_loop_outcome: aborted` in frontmatter.
     - `session_end` = current ISO-8601 timestamp.
     - Only sections with available data are populated; missing sections are present as headings with `_No data available — session was aborted before this phase completed._`
     - Acceptance criteria status: `UNKNOWN` for all criteria (verdict not yet obtained).
     - Deferred tasks and stop reason appear in the Open Follow-ups section.
  3. After writing `session-summary.md`, the orchestrator updates `workflow-state.md`:
     - `goal_loop.current_phase: 'complete'` (or `'aborted'`).
     - `goal_loop.hitl_state.pending: false`.
     - Adds `specs/<slug>/session-summary.md` to `goal_loop.artifacts_produced`.
  4. The orchestrator displays the session completion message (design.md Part A Flow A9 §Session summary):
     - "Goal-loop complete." (or "Session aborted." for abort path)
     - The path `specs/<slug>/session-summary.md` on its own line as a code span.
     - A bulleted list of all artifact paths in `goal_loop.artifacts_produced`.

- **Pre-conditions:** Gate 3 accepted OR abort signal received from stall gate or Gate 1.

- **Post-conditions:**
  - `session-summary.md` exists and is non-empty.
  - `workflow-state.md` reflects `current_phase: complete` or `aborted`.
  - Session ends (no further orchestrator actions).

- **Side effects:**
  - Writes `specs/<slug>/session-summary.md`.
  - Updates `workflow-state.md`.

- **Errors:**
  - `session-summary.md` write fails: retry once; if still failing, output the summary content inline in the conversation as a fallback, with a note that it could not be written to disk.

- **Satisfies:** REQ-ORCH-016

---

### SPEC-ORCH-011 — workflow-state.md goal_loop schema extension

- **Kind:** File schema (YAML frontmatter extension); Zod schema module

- **Signature:**
  ```typescript
  // Zod schema for the goal_loop optional block
  // All goal_loop sub-fields are optional — absence of the goal_loop key
  // is valid (indicates manual 11-stage workflow, not goal-loop)

  const WaveEntrySchema = z.object({
    wave: z.number().int().positive(),
    task_ids: z.array(z.string()),
    status: z.enum(['pending', 'in-progress', 'complete', 'partial'])
  });

  const HitlStateSchema = z.object({
    gate: z.union([z.literal(1), z.literal(2), z.literal(3), z.literal('stall')]),
    pending: z.boolean()
  });

  const GoalLoopStateSchema = z.object({
    current_phase: z.enum([
      'scope', 'research', 'design', 'plan', 'implement', 'review', 'complete', 'aborted'
    ]),
    hitl_state: HitlStateSchema.optional(),
    researcher_count: z.number().int().min(1).max(5).optional(),
    wave_schedule: z.array(WaveEntrySchema).optional(),
    stall_counters: z.record(z.string(), z.number().int().min(0)).optional(),
    deferred_tasks: z.array(z.string()).optional(),
    artifacts_produced: z.array(z.string()).optional()
  });

  // Extension to the existing WorkflowStateSchema (established by ADR-0042)
  // The goal_loop field is optional; its absence does not affect existing validators
  const WorkflowStateSchemaExtension = z.object({
    goal_loop: GoalLoopStateSchema.optional()
  });
  ```

- **Behaviour and field semantics:**

  | Field | Required? | Default | Written when |
  |---|---|---|---|
  | `goal_loop` (block) | Optional | absent | Orchestrator begins a goal-loop session |
  | `goal_loop.current_phase` | Required if `goal_loop` present | `'scope'` | Written at every phase transition |
  | `goal_loop.hitl_state` | Optional | absent | Written immediately before every AskUserQuestion gate call; cleared (removed) after gate resolution |
  | `goal_loop.hitl_state.gate` | Required if `hitl_state` present | — | Written before gate call |
  | `goal_loop.hitl_state.pending` | Required if `hitl_state` present | `false` | `true` before gate call; `false` after resolution |
  | `goal_loop.researcher_count` | Optional | absent | Written before first analyst dispatch in research wave |
  | `goal_loop.wave_schedule` | Optional | absent | Written after topological sort in plan phase |
  | `goal_loop.wave_schedule[].status` | Required per entry | `'pending'` | Updated per wave execution |
  | `goal_loop.stall_counters` | Optional | absent | Written on first stall event; each entry incremented on non-productive return |
  | `goal_loop.deferred_tasks` | Optional | absent | Written when first task is skipped via stall gate |
  | `goal_loop.artifacts_produced` | Optional | `[]` | Updated every time the orchestrator writes a new artifact |

- **Gate content for session resume:**
  The gate content required to replay a HITL gate (criteria list for Gate 1, design summary for Gate 2, verdict table for Gate 3) is embedded in the `workflow-state.md` body (not YAML frontmatter) under a `## Gate content` Markdown section. This keeps the checkpoint as a single file. Old gate content is removed from the body section on gate resolution (when `hitl_state.pending` is set to `false`).

- **Backward compatibility:** Existing `workflow-state.md` files without a `goal_loop` key are fully valid under the extended schema. No migration of existing files is required or performed.

- **Pre-conditions:** ADR-0042 Zod schema module exists (prerequisite per release criteria).

- **Post-conditions:** The Zod schema module accepts both old (no `goal_loop`) and new (with `goal_loop`) `workflow-state.md` files. `npm run verify` passes schema validation for all produced `workflow-state.md` files.

- **Side effects:** None at schema definition level. The schema module update is a code change with no file system side effects.

- **Satisfies:** REQ-ORCH-002, REQ-ORCH-022

---

### SPEC-ORCH-012 — scope.md artifact schema

- **Kind:** File schema (Markdown with YAML frontmatter)

- **Signature:**
  ```yaml
  # YAML frontmatter (required fields)
  ---
  id: SCOPE-<slug>-001        # string; format: SCOPE-<slug>-NNN; NNN zero-padded
  feature: <slug>             # string; kebab-case feature slug
  created: <ISO-8601>         # datetime string; e.g. "2026-05-13T14:23:00Z"
  source: free-text | github-issue-<NNN>
                              # free-text = problem statement; github-issue-NNN = issue number
  ears_count: <integer>       # number of EARS criteria in the body; ≥1
  ---
  ```

  ```markdown
  # Scope — <feature-slug>

  ## Problem statement

  <Original problem statement text (free-text) or GitHub issue title followed
   by a blank line and the issue body (verbatim, lightly formatted for readability).
   This section must be present and non-empty.>

  ## Acceptance criteria

  1. <EARS criterion text — full sentence>
     Pattern: Ubiquitous | Event-driven | Unwanted behaviour | State-driven | Optional feature
     Source: problem-statement | issue-#<NNN>

  2. <EARS criterion text>
     Pattern: <pattern>
     Source: <source>
  ```

- **Validation rules:**
  - `id`: must match `SCOPE-[a-z0-9-]+-\d{3}`.
  - `feature`: must match `[a-z0-9-]+` (kebab-case).
  - `created`: must be parseable as ISO-8601 datetime.
  - `source`: must be either `free-text` or `github-issue-\d+`.
  - `ears_count`: must be a positive integer; must equal the count of numbered items in `## Acceptance criteria`.
  - Body must contain `## Problem statement` and `## Acceptance criteria` sections (case-insensitive heading match).
  - Each criterion entry: a numbered list item (1., 2., 3., ...) followed by two indented metadata lines (`Pattern:` and `Source:`). The criterion text is the list item text on the numbered line.
  - EARS pattern values: exactly one of `Ubiquitous`, `Event-driven`, `Unwanted behaviour`, `State-driven`, `Optional feature`.

- **User-editability:** The file is user-editable. The Gate 1 "Edit" path directs the user to modify this file. The orchestrator re-reads and re-parses after user edits. An edited file that fails validation causes the orchestrator to display a parse error and re-present the Edit option.

- **Satisfies:** REQ-ORCH-008

---

### SPEC-ORCH-013 — session-summary.md artifact schema

- **Kind:** File schema (Markdown with YAML frontmatter)

- **Signature:**
  ```yaml
  # YAML frontmatter (required fields)
  ---
  id: SESSION-<slug>-001       # string; format: SESSION-<slug>-NNN
  feature: <slug>              # string; kebab-case feature slug
  session_start: <ISO-8601>    # datetime; when orchestrator first wrote workflow-state.md
  session_end: <ISO-8601>      # datetime; when session-summary.md was written
  goal_loop_outcome: complete | aborted
  artifacts_produced:
    - specs/<slug>/scope.md
    - specs/<slug>/research.md    # present only if research wave ran
    - specs/<slug>/design.md      # present only if design phase ran
    - specs/<slug>/tasks.md       # present only if plan phase ran
    - specs/<slug>/session-summary.md
  ---
  ```

  ```markdown
  # Session summary — <feature-slug>

  ## Decisions

  <!-- Required section. List key decisions made during the session.
       Each decision: bullet with decision text + "(confirmed at Gate N)" label.
       If no decisions were made (abort at Gate 1): write "No decisions confirmed." -->

  - <Decision 1 text> *(confirmed at Gate 1)*
  - <Decision 2 text> *(confirmed at Gate 2)*

  ## Acceptance criteria status

  <!-- Required section. One row per criterion from scope.md.
       Format: "N. [criterion text] — PASS | FAIL | UNKNOWN (evidence)" -->

  1. [criterion text] — PASS (evidence)
  2. [criterion text] — FAIL (gap description)

  ## Artifacts produced

  <!-- Required section. One bullet per artifact file path (code span)
       with one-sentence description of its role. -->

  - `specs/<slug>/scope.md` — EARS acceptance criteria extracted from the problem statement.
  - `specs/<slug>/research.md` — Merged findings from the research wave.

  ## Traceability

  <!-- Required section. Maps IDs to artifacts.
       Format: REQ/T/TEST ID | artifact file path | status (produced | pending | deferred) -->

  | ID | Artifact | Status |
  |---|---|---|
  | REQ-<SLUG>-NNN | specs/<slug>/requirements.md | produced |

  ## Open follow-ups

  <!-- Required section. Deferred tasks (skipped via stall gate) + unresolved failing
       criteria + open questions noted during session.
       If none: write "No open follow-ups." -->

  - Deferred task T-<SLUG>-NNN: <task title> (skipped due to stall)
  - Failing criterion 3: <criterion text> — needs targeted revision
  ```

- **Validation rules:**
  - All five body sections (`## Decisions`, `## Acceptance criteria status`, `## Artifacts produced`, `## Traceability`, `## Open follow-ups`) must be present in order.
  - A section may have its heading and a single "No X" placeholder line; it must not be entirely absent.
  - `goal_loop_outcome`: must be `complete` or `aborted`.
  - For `complete` sessions: all criteria must have `PASS` or `FAIL` status (not `UNKNOWN`).
  - For `aborted` sessions: all criteria may have `UNKNOWN` status.
  - `artifacts_produced` in frontmatter must match the list in the `## Artifacts produced` body section.

- **Write timing:**
  - Written at Gate 3 acceptance (complete path) — `goal_loop_outcome: complete`.
  - Written at stall gate abort (X option) — `goal_loop_outcome: aborted`.
  - NOT written at Gate 1 abort (only `scope.md` is written in that case).
  - Written at any other abort that occurs after the research wave begins.

- **Satisfies:** REQ-ORCH-016

---

### SPEC-ORCH-014 — .claude-plugin/plugin.json contract

- **Kind:** File schema (JSON); generated artifact

- **Signature:**
  ```json
  {
    "name": "specorator",
    "version": "<string>",
    "description": "Spec-driven agentic software development workflow for Claude Code.",
    "author": { "name": "Luis Mendez" },
    "repository": "https://github.com/Luis85/agentic-workflow",
    "license": "MIT"
  }
  ```

- **Field specifications:**

  | Field | Type | Required | Source | Validation |
  |---|---|---|---|---|
  | `name` | string | Yes | Constant `"specorator"` | Must equal `"specorator"` |
  | `version` | string | Yes | `package.json#version` | Must be a valid semver string |
  | `description` | string | Yes | Constant (see above) | Must be non-empty |
  | `author` | object | Yes | Constant | Must have `name` string field |
  | `repository` | string | Yes | Constant | Must be a valid URL string |
  | `license` | string | Yes | Constant `"MIT"` | Must equal `"MIT"` |

- **Behaviour:**
  - `build-claude-plugin.ts` generates this file at `.claude-plugin/plugin.json` during the build process.
  - The `version` field is read from `package.json#version` at build time. If `package.json` is absent or does not contain a `version` field, the build must fail with a named error: `MISSING_PACKAGE_VERSION`.
  - The file must be valid JSON (parseable with `JSON.parse`).
  - No `agent` key is present in `plugin.json`. The agent declaration is in `settings.json` (SPEC-ORCH-015).

- **Pre-conditions:** `package.json` exists with a valid `version` field.

- **Post-conditions:** `.claude-plugin/plugin.json` is present in the plugin bundle; `JSON.parse` succeeds; `name`, `version`, and `description` are non-empty strings.

- **Errors:**
  - `package.json` missing or `version` absent: build fails with `MISSING_PACKAGE_VERSION` error message naming the expected file path.
  - Generated JSON fails `JSON.parse`: build fails with `INVALID_JSON_OUTPUT` error message.

- **Satisfies:** REQ-ORCH-017, REQ-ORCH-019

---

### SPEC-ORCH-015 — settings.json agent declaration contract

- **Kind:** File schema (JSON); generated artifact in plugin bundle

- **Signature:**
  ```json
  { "agent": "orchestrator" }
  ```

- **Field specifications:**

  | Field | Type | Required | Value | Notes |
  |---|---|---|---|---|
  | `agent` | string | Yes | `"orchestrator"` | The value must exactly equal the string `"orchestrator"` |

- **Behaviour:**
  - `build-claude-plugin.ts` generates (or copies) this file to `claude-plugin/specorator/settings.json`.
  - The file is the canonical source for declaring the orchestrator as the main session agent when the plugin is enabled.
  - Additional keys in `settings.json` are permitted (the Claude Code runtime may support other `settings.json` keys in future); the `agent` key must be present with value `"orchestrator"`.
  - The file is generated from a canonical source file at `.claude/settings-plugin.json` (or equivalent) maintained in the repository. It is not hand-edited in the plugin bundle.

  **Agent key priority resolution (open question — known behaviour to be documented):**
  When the plugin's `settings.json` specifies `agent: "orchestrator"` AND the project's `.claude/settings.json` also specifies an `agent` key with a different value:
  - The Claude Code runtime resolves this conflict. Current expected behaviour (pending empirical confirmation during beta): project-level `.claude/settings.json` takes precedence over plugin `settings.json` for the same key.
  - The implementation team must test this during beta and document the confirmed behaviour.
  - This does not block the plugin build or any tests other than the priority resolution test.

- **Pre-conditions:** Build script has run without errors.

- **Post-conditions:** `claude-plugin/specorator/settings.json` is present; `JSON.parse` succeeds; `agent` field equals `"orchestrator"`.

- **Errors:**
  - If the canonical source file is absent, build fails with: `MISSING_SETTINGS_SOURCE — expected canonical source at .claude/settings-plugin.json`.

- **Satisfies:** REQ-ORCH-018, REQ-ORCH-019

---

### SPEC-ORCH-016 — build-claude-plugin.ts generation changes

- **Kind:** Build script modification

- **Signature:**
  ```typescript
  // New generation steps added to build-claude-plugin.ts

  // Step A — generate .claude-plugin/plugin.json
  function generatePluginJson(packageJsonPath: string, outputPath: string): void
  // Input: packageJsonPath — absolute path to package.json
  // Output: writes output to outputPath (e.g. ".claude-plugin/plugin.json")
  // Reads: package.json#version, #name (for validation only)
  // Writes: JSON per SPEC-ORCH-014 schema with version from package.json

  // Step B — generate/copy settings.json into plugin bundle
  function generateSettingsJson(sourceSettingsPath: string, outputPath: string): void
  // Input: sourceSettingsPath — canonical source (e.g. ".claude/settings-plugin.json")
  // Output: writes/copies to outputPath (e.g. "claude-plugin/specorator/settings.json")
  // Validates: output file contains agent: "orchestrator"

  // --check mode (existing; extended)
  // Must verify: .claude-plugin/plugin.json exists, is valid JSON, has non-empty
  //              name/version/description fields
  // Must verify: claude-plugin/specorator/settings.json exists, is valid JSON,
  //              has agent: "orchestrator"
  // Exit code 0 if both checks pass; non-zero with named error if either fails
  ```

- **Behaviour:**
  1. `generatePluginJson` is called during the normal build path (not only in `--check` mode).
  2. `generateSettingsJson` is added as a new `fileCopyPlan` entry or dedicated function in the build script.
  3. Both generation steps run BEFORE `dist/claude-plugin` is updated (NFR-ORCH-005: `--check` must pass before any update to `dist/claude-plugin`).
  4. The `--check` flag validates both generated files without performing any writes to `dist/claude-plugin`.
  5. No manual editing of `.claude-plugin/plugin.json` or `settings.json` in the bundle is required or expected after a build.
  6. The build script reads `package.json#version` for `plugin.json` generation; the `name` field of `package.json` is not used in `plugin.json` (the plugin name is the constant `"specorator"`).

- **Pre-conditions:** `package.json` exists with `version` field; `.claude/settings-plugin.json` (or equivalent canonical source) exists with `agent: "orchestrator"`.

- **Post-conditions:**
  - `.claude-plugin/plugin.json` is present with valid semver `version` matching `package.json`.
  - `claude-plugin/specorator/settings.json` is present with `agent: "orchestrator"`.
  - `build-claude-plugin.ts --check` exits with code 0.

- **Errors:**
  - `MISSING_PACKAGE_VERSION`: `package.json` or `version` field absent.
  - `MISSING_SETTINGS_SOURCE`: canonical settings source absent.
  - `CHECK_FAILED_PLUGIN_JSON`: `--check` mode finds `plugin.json` missing, invalid JSON, or missing required fields.
  - `CHECK_FAILED_SETTINGS_JSON`: `--check` mode finds `settings.json` missing, invalid JSON, or `agent` field absent/wrong value.

- **Satisfies:** REQ-ORCH-019

---

### SPEC-ORCH-017 — check-agents.ts frontmatter validation rule

- **Kind:** Validation script (CI check)

- **Signature:**
  ```typescript
  // For each .md file in the agents/ directory of the plugin bundle:
  function validateAgentFrontmatter(agentFilePath: string): ValidationResult

  interface ValidationResult {
    valid: boolean
    errors: ValidationError[]
  }

  interface ValidationError {
    file: string          // absolute or relative path to the agent .md file
    field: string         // the prohibited frontmatter key that was found
    message: string       // error message string (format specified below)
  }

  // Error message format:
  // "PROHIBITED_FRONTMATTER_KEY: <file-path>: field '<field-name>' is not permitted
  //  in plugin agent definitions. Remove this field from the YAML frontmatter."
  // Example:
  // "PROHIBITED_FRONTMATTER_KEY: agents/orchestrator.md: field 'hooks' is not permitted
  //  in plugin agent definitions. Remove this field from the YAML frontmatter."
  ```

- **Behaviour:**
  1. `check-agents.ts` is invoked as part of the build (`npm run build`) and as a standalone CI check.
  2. The script scans all `.md` files in the `agents/` directory of the plugin bundle (path configurable; default: `claude-plugin/specorator/agents/` or `.claude/agents/` for pre-bundle validation).
  3. For each file, parse YAML frontmatter (the block between the first `---` and the second `---` at the top of the file).
  4. Check for the presence of any of the three prohibited keys: `hooks`, `mcpServers`, `permissionMode`.
  5. If ANY prohibited key is found:
     - Emit an error message per the format above (one message per prohibited key per file).
     - After processing all files, exit with non-zero exit code.
     - The exact exit code is 1.
  6. If no prohibited keys are found in any file, exit with code 0.
  7. The script does NOT check for the presence of the `tools` key or validate any other frontmatter fields. Its sole responsibility is the absence of the three prohibited keys.
  8. Files without YAML frontmatter (no leading `---` block) are considered valid and produce no error.

- **Pre-conditions:** Plugin bundle is built (or `.claude/agents/` directory exists for pre-bundle run).

- **Post-conditions:**
  - Exit code 0: all agent files are clean.
  - Exit code 1: at least one agent file has a prohibited key; error messages name the file and field.

- **Side effects:** None (read-only script).

- **Errors:**
  - YAML parse error on a frontmatter block: emit a warning (not an error) naming the file; treat as no frontmatter; continue. Do not fail the build for an unparsable frontmatter.
  - Directory not found: emit `AGENTS_DIR_NOT_FOUND: <path>` and exit with code 1.

- **Satisfies:** REQ-ORCH-020

---

## Data structures

### GoalLoopState

The `goal_loop` block in `workflow-state.md` YAML frontmatter.

```typescript
type CurrentPhase = 'scope' | 'research' | 'design' | 'plan' | 'implement' | 'review' | 'complete' | 'aborted';
type GateId = 1 | 2 | 3 | 'stall';
type WaveStatus = 'pending' | 'in-progress' | 'complete' | 'partial';

interface HitlState {
  gate: GateId;
  pending: boolean;    // true when orchestrator is waiting for user response
}

interface WaveEntry {
  wave: number;        // 1-indexed; positive integer
  task_ids: string[];  // T-<SLUG>-NNN format
  status: WaveStatus;
}

interface GoalLoopState {
  current_phase: CurrentPhase;          // required when goal_loop block is present
  hitl_state?: HitlState;               // optional; present only when at a gate
  researcher_count?: number;            // 1–5; set in research wave
  wave_schedule?: WaveEntry[];          // set in plan phase after topological sort
  stall_counters?: Record<string, number>;  // keyed by task_id; values are retry counts
  deferred_tasks?: string[];            // task_ids skipped via stall gate
  artifacts_produced?: string[];        // relative paths; updated incrementally
}
```

Validation rules:
- `current_phase`: one of the eight enum values; required.
- `hitl_state.gate`: 1, 2, 3, or `'stall'`.
- `hitl_state.pending`: boolean; `true` before gate call; `false` after resolution.
- `researcher_count`: integer, 1 ≤ value ≤ 5.
- `wave_schedule[].wave`: positive integer; must be unique across entries; entries ordered by wave ascending.
- `stall_counters` values: non-negative integer.
- `artifacts_produced` entries: relative file paths, no leading `./`.

---

### ScopeCriterion

A single EARS criterion entry, as stored in `scope.md` and used internally.

```typescript
type EARSPattern = 'Ubiquitous' | 'Event-driven' | 'Unwanted behaviour' | 'State-driven' | 'Optional feature';
type CriterionSource = `problem-statement` | `issue-${number}`;

interface ScopeCriterion {
  index: number;           // 1-based position in the acceptance criteria list
  text: string;            // full EARS criterion sentence; non-empty; max 500 chars
  pattern: EARSPattern;    // EARS pattern type
  source: CriterionSource; // where the criterion originated
}
```

Validation rules:
- `index`: positive integer; unique within a scope.
- `text`: non-empty string; max 500 characters; must be a complete sentence.
- `pattern`: exactly one of the five enum values.
- `source`: either `'problem-statement'` or `'issue-<NNN>'` where NNN is a positive integer.

---

### ResearchFinding

A single finding entry in the merged research wave output.

```typescript
interface ResearchFinding {
  heading: string;          // one-sentence summary of the finding; max 120 chars
  detail: string;           // 2–4 sentences of supporting detail; max 500 chars
  concern_area: string;     // one of: 'data-model', 'api', 'security', 'performance', 'ux', 'other'
  analyst_index: number[];  // indices of analysts that surfaced this finding (0-based)
                            // array has >1 element if de-duplicated from multiple analysts
}
```

Validation rules:
- `heading`: non-empty; max 120 characters.
- `detail`: non-empty; max 500 characters.
- `concern_area`: one of the six enum values.
- `analyst_index`: non-empty array of non-negative integers; all values unique within array.

---

### TaskDAGNode

A task entry in `tasks.md` with the `depends_on` field.

```typescript
interface TaskDAGNode {
  id: string;              // format: T-<SLUG>-NNN; unique within tasks.md
  title: string;           // one-line task title; max 120 chars; non-empty
  description: string;     // multi-sentence task description; non-empty
  depends_on: string[];    // IDs of predecessor tasks; empty array if no dependencies
  expected_output: string; // one sentence describing the artifact or change produced
}
```

Validation rules:
- `id`: must match `T-[A-Z0-9]+-\d{3}` (case-insensitive prefix allowed in practice; canonical form is uppercase SLUG).
- `title`: non-empty; max 120 characters.
- `description`: non-empty.
- `depends_on`: array of strings; each element must be an `id` present in the same `tasks.md`; no self-reference; no circular dependencies.
- `expected_output`: non-empty; max 200 characters.

---

### WaveSchedule

The derived wave execution plan, stored in `workflow-state.md`.

```typescript
type WaveSchedule = WaveEntry[];
// WaveEntry is defined in GoalLoopState above

// Additional constraints:
// - Wave numbers are contiguous starting from 1 (1, 2, 3, ...)
// - Every task_id in the schedule appears exactly once across all waves
// - Every task_id in tasks.md appears in exactly one wave entry
// - A task's wave index N must be > the wave index of all its depends_on tasks
```

---

### ReviewVerdict

The criterion-by-criterion review output from reviewer + qa subagents.

```typescript
type VerdictStatus = 'PASS' | 'FAIL';

interface CriterionVerdict {
  criterion_index: number;   // 1-based; matches index in scope.md criteria list
  status: VerdictStatus;
  evidence: string;          // one sentence; max 60 words; non-empty
}

type ReviewVerdict = CriterionVerdict[];
// Constraint: every criterion_index from 1 to scope.ears_count must appear exactly once
// Conflicting verdicts (one PASS, one FAIL from reviewer vs qa): FAIL wins; evidence merged
```

---

### SessionSummaryArtifact

The `session-summary.md` structure (frontmatter + body).

```typescript
type GoalLoopOutcome = 'complete' | 'aborted';

interface SessionSummaryFrontmatter {
  id: string;                      // SESSION-<slug>-NNN
  feature: string;                 // kebab-case slug
  session_start: string;           // ISO-8601 datetime
  session_end: string;             // ISO-8601 datetime
  goal_loop_outcome: GoalLoopOutcome;
  artifacts_produced: string[];    // relative file paths
}

// Body sections (in order):
// 1. ## Decisions
// 2. ## Acceptance criteria status
// 3. ## Artifacts produced
// 4. ## Traceability
// 5. ## Open follow-ups
// Each section must be present; may contain "No X." placeholder if empty.
```

---

### PluginManifest

The `.claude-plugin/plugin.json` structure.

```typescript
interface PluginManifest {
  name: string;            // constant "specorator"
  version: string;         // semver string; sourced from package.json#version
  description: string;     // constant non-empty string
  author: { name: string }; // constant { name: "Luis Mendez" }
  repository: string;      // constant URL string
  license: string;         // constant "MIT"
}
```

---

### StallRecord

A single entry in `stall_counters` within `GoalLoopState`.

```typescript
// stall_counters is a Record<string, number> where:
// - key: task_id (string matching T-<SLUG>-NNN format)
// - value: number of consecutive non-productive retry attempts (0–3)
//   0 = no stall or reset after progress
//   1 = one non-productive attempt
//   2 = two consecutive non-productive attempts
//   3 = three consecutive non-productive attempts → stall gate triggered
// Values above 3 are not valid; stall gate fires exactly at 3
```

---

## State transitions

Complete goal-loop state machine. States and transitions define what is written to `workflow-state.md` at each step.

```mermaid
stateDiagram-v2
  [*] --> idle : session opens
  idle --> scope : problem statement or issue ref detected\nEntry: write workflow-state.md {current_phase: scope, hitl_state: absent}
  idle --> idle : slash command detected (passthrough)

  scope --> awaiting_gate_1 : grill skill returns ≥1 EARS criterion\nEntry: write scope.md; write workflow-state.md {hitl_state: {gate:1, pending:true}}; embed gate content in body

  awaiting_gate_1 --> research : user chooses Approve\nEntry: update workflow-state.md {current_phase: research, hitl_state.pending: false}; clear gate content
  awaiting_gate_1 --> awaiting_gate_1 : user chooses Edit → re-reads scope.md → re-presents gate\nEntry: update scope.md ears_count; re-embed gate content in body
  awaiting_gate_1 --> aborted : user chooses Abort\nEntry: update workflow-state.md {current_phase: aborted}

  research --> design : research wave complete; research.md written\nEntry: update workflow-state.md {current_phase: design, researcher_count: N, artifacts_produced: +research.md}
  research --> design : all analysts return empty (zero findings)\nEntry: write research.md with zero-findings notice; same state transition

  design --> awaiting_gate_2 : architect subagent writes design.md\nEntry: write workflow-state.md {current_phase: design, hitl_state: {gate:2, pending:true}}; embed gate content in body

  awaiting_gate_2 --> plan : user chooses Approve\nEntry: update workflow-state.md {current_phase: plan, hitl_state.pending: false}; clear gate content; add design.md to artifacts_produced
  awaiting_gate_2 --> awaiting_gate_2 : user chooses Edit → re-reads design.md → re-presents gate\nEntry: re-embed gate content
  awaiting_gate_2 --> research : user chooses Reject (with reason)\nEntry: record rejection in workflow-state.md body; update {current_phase: research, hitl_state: absent}

  plan --> implement : planner writes tasks.md; topological sort succeeds\nEntry: write workflow-state.md {current_phase: implement, wave_schedule: [...]}; add tasks.md to artifacts_produced
  plan --> plan : cycle detected in DAG → user corrects file → orchestrator re-validates\nEntry: display inline error; no state change until re-validation passes

  implement --> awaiting_stall : stall_counters[task_id] == 3\nEntry: write workflow-state.md {hitl_state: {gate: stall, pending: true}}
  implement --> review : all waves complete\nEntry: update workflow-state.md {current_phase: review}

  awaiting_stall --> implement : user chooses Retry\nEntry: reset stall_counters[task_id] = 0; hitl_state.pending: false
  awaiting_stall --> implement : user chooses Skip\nEntry: add task_id + dependents to deferred_tasks; hitl_state.pending: false; continue wave
  awaiting_stall --> aborted : user chooses Abort session\nEntry: update workflow-state.md {current_phase: aborted}; write partial session-summary.md

  review --> awaiting_gate_3 : reviewer + qa return complete verdicts\nEntry: write workflow-state.md {current_phase: review, hitl_state: {gate: 3, pending: true}}; embed verdict in body

  awaiting_gate_3 --> done : user chooses Accept\nEntry: write session-summary.md; update workflow-state.md {current_phase: complete, hitl_state.pending: false}; add session-summary.md to artifacts_produced
  awaiting_gate_3 --> implement : user chooses Targeted revision\nEntry: update workflow-state.md {hitl_state.pending: false, current_phase: implement}; re-enter partial implement waves for affected tasks; return to review on completion

  aborted --> [*]
  done --> [*]
```

**Entry/exit actions summary:**

| From | To | workflow-state.md writes |
|---|---|---|
| idle | scope | `{goal_loop: {current_phase: scope}}` (new file or update) |
| scope | awaiting_gate_1 | `{hitl_state: {gate: 1, pending: true}}`; body: `## Gate content` with criteria list; `artifacts_produced: [scope.md]` |
| awaiting_gate_1 | research | `{current_phase: research, hitl_state: null}`; body: gate content section removed |
| awaiting_gate_1 | aborted | `{current_phase: aborted}` |
| research | design | `{current_phase: design, researcher_count: N}`; `artifacts_produced: [..., research.md]` |
| design | awaiting_gate_2 | `{hitl_state: {gate: 2, pending: true}}`; body: gate content with design summary |
| awaiting_gate_2 | plan | `{current_phase: plan, hitl_state: null}`; `artifacts_produced: [..., design.md]` |
| awaiting_gate_2 | research | body: rejection note appended to `## Rejection notes`; `{current_phase: research, hitl_state: null}` |
| plan | implement | `{current_phase: implement, wave_schedule: [...]}`; `artifacts_produced: [..., tasks.md]` |
| implement | awaiting_stall | `{hitl_state: {gate: stall, pending: true}}`; `stall_counters[task_id]: 3` |
| awaiting_stall | implement | `{stall_counters[task_id]: 0, hitl_state: null}` (Retry) OR `{deferred_tasks: [...], hitl_state: null}` (Skip) |
| awaiting_stall | aborted | `{current_phase: aborted}` |
| implement | review | `{current_phase: review}` |
| review | awaiting_gate_3 | `{hitl_state: {gate: 3, pending: true}}`; body: gate content with verdict table |
| awaiting_gate_3 | done | `{current_phase: complete, hitl_state: null}`; `artifacts_produced: [..., session-summary.md]` |
| awaiting_gate_3 | implement | `{hitl_state: null, current_phase: implement}` (partial re-run) |

---

## Validation rules

### Input validation — problem statement

| Rule | Condition | Behaviour |
|---|---|---|
| V-ORCH-001 | Message is empty or whitespace-only | Display welcome message; do not enter goal-loop |
| V-ORCH-002 | Message starts with `/` | Route as slash command; no goal-loop entry |
| V-ORCH-003 | Message matches issue ref pattern | Fetch issue before scope phase; see SPEC-ORCH-002 |
| V-ORCH-004 | Message is non-empty, non-slash, no issue ref | Enter scope phase as free-text statement |
| V-ORCH-005 | Issue reference matches `\B#(\d+)\b` | Extract issue number; fetch from GitHub |
| V-ORCH-006 | Issue reference matches GitHub URL pattern | Extract org, repo, issue number; fetch from GitHub |
| V-ORCH-007 | `/issue:tackle` with issue reference | Extract issue number from command arguments; treat as V-ORCH-005 or V-ORCH-006 |

### scope.md validation

| Rule | Condition | Behaviour |
|---|---|---|
| V-ORCH-008 | YAML frontmatter parse fails | Surface parse error message; offer re-edit |
| V-ORCH-009 | `ears_count` does not match actual count of criteria | Update `ears_count` to actual count; proceed |
| V-ORCH-010 | EARS pattern value not in enum | Surface parse error naming the criterion and the invalid value; offer re-edit |
| V-ORCH-011 | Criterion text is empty | Surface error naming the criterion index; offer re-edit |

### tasks.md validation

| Rule | Condition | Behaviour |
|---|---|---|
| V-ORCH-012 | Unknown `depends_on` ID | Inline error naming task ID and unknown reference; user corrects; re-validate |
| V-ORCH-013 | Self-referential `depends_on` | Inline error; user corrects; re-validate |
| V-ORCH-014 | Circular dependency | Inline error naming involved tasks; user corrects; re-validate |
| V-ORCH-015 | `tasks.md` absent after planner returns | "Missing prerequisite — tasks.md" error; offer restart plan or abort |

### Plugin artifact validation

| Rule | Condition | Behaviour |
|---|---|---|
| V-ORCH-016 | `plugin.json` is not valid JSON | Build fails with `INVALID_JSON_OUTPUT` |
| V-ORCH-017 | `plugin.json#version` is not valid semver | Build fails with `INVALID_SEMVER_VERSION` naming the value |
| V-ORCH-018 | `settings.json#agent` is not `"orchestrator"` | Build fails with `WRONG_AGENT_VALUE` |
| V-ORCH-019 | Agent .md frontmatter has `hooks` | `check-agents.ts` exits 1; error message names file and field |
| V-ORCH-020 | Agent .md frontmatter has `mcpServers` | Same as V-ORCH-019 |
| V-ORCH-021 | Agent .md frontmatter has `permissionMode` | Same as V-ORCH-019 |

---

## Edge cases

| ID | Case | Expected behaviour |
|---|---|---|
| EC-ORCH-001 | User submits empty string as problem statement | Display welcome message with examples; do not enter scope phase; wait for next message |
| EC-ORCH-002 | GitHub issue reference points to non-existent issue (404) | Display "Could not fetch issue" error, explicitly stating "The issue number does not exist in this repository"; offer paste-as-text fallback, corrected reference, or abort |
| EC-ORCH-003 | grill skill returns zero EARS criteria after maximum 5 rounds | Write partial `scope.md`; display "Scope extraction incomplete" message; offer: edit scope.md and reply "done", retry with narrower description, or abort; do not call Gate 1 |
| EC-ORCH-004 | All N researcher subagents return empty results | Write `research.md` with zero-findings notice; display inline warning; proceed to design synthesis with scope criteria only; no AskUserQuestion gate |
| EC-ORCH-005 | User rejects design at Gate 2 three consecutive times | No enforced limit on Gate 2 rejections; each rejection re-enters research with the accumulated rejection notes appended to scope context; orchestrator does not abort automatically; user must choose X (Abort) to stop |
| EC-ORCH-006 | Circular dependency in tasks.md DAG | Kahn's BFS detects cycle (non-empty remaining-in-degree set after BFS); inline error names the involved task IDs; orchestrator waits for user to correct and reply "done"; re-validates; after 3 failed correction attempts: AskUserQuestion with restart plan or abort options |
| EC-ORCH-007 | Two implement-wave agents modify the same file in their worktrees | Orchestrator applies lower-indexed task's changes first; surfaces inline conflict notice naming both task IDs and the conflicting file; waits for user "done" before proceeding to next wave |
| EC-ORCH-008 | User aborts at Gate 3 (Gate 3 does not have an Abort option) | Gate 3 offers only Accept (A) and Targeted revision (T); there is no abort at Gate 3. If the user wants to abort, they must reply with a free-text "abort" response; the orchestrator surfaces the stall gate's X options — or more accurately, asks: "To abort the session, choose a response and then type 'abort' in the targeted revision follow-up." Implementation note: if the user types free-text "abort" at Gate 3, the orchestrator must handle it by writing a partial session-summary.md and marking the session aborted |
| EC-ORCH-009 | workflow-state.md is corrupted or missing when resume is attempted | Display "Session state unreadable" message (design.md Part A §Session state corrupted) with three options: restart (clear and re-enter scope), check again (re-parse), or abandon (leave artifacts, accept new problem statement) |
| EC-ORCH-010 | SPECORATOR_HEAVY_MODEL is set to an invalid model identifier | Emit inline warning: "SPECORATOR_HEAVY_MODEL value '[value]' is not a recognised model identifier. Using session default model." Proceed using the session default model; do not fail or abort the session |
| EC-ORCH-011 | Plugin settings.json agent key conflicts with project .claude/settings.json agent key | Document as known behaviour (RISK-ORCH-014); implementation team tests priority resolution during beta; spec does not mandate a specific resolution; the implementation must confirm and document the Claude Code runtime's actual priority order |
| EC-ORCH-012 | check-agents.ts finds a prohibited frontmatter key in a plugin agent | Script exits with code 1; error message format: `PROHIBITED_FRONTMATTER_KEY: <file>: field '<key>' is not permitted in plugin agent definitions. Remove this field from the YAML frontmatter.`; one message per violation; all violations reported before exit |
| EC-ORCH-013 | build-claude-plugin.ts --check fails due to missing plugin.json | Script exits with non-zero code; error: `CHECK_FAILED_PLUGIN_JSON: .claude-plugin/plugin.json is missing or could not be parsed`; no writes to `dist/claude-plugin` |
| EC-ORCH-014 | Orchestrator context window approaches limit mid-session | The orchestrator reads artifacts by file path (not accumulating history); each subagent spawns with a clean context. If the orchestrator's own context approaches the limit (implementation-detectable via Claude Code context length signals), it should: write the current state fully to `workflow-state.md`; emit status: "Saving session state..."; the user may need to resume in a new session. Exact detection mechanism is implementation-defined; the spec requires that `workflow-state.md` is always up-to-date as the recovery mechanism |
| EC-ORCH-015 | User invokes /spec:* command directly while a goal-loop session is active | The slash command executes normally (REQ-ORCH-005). The goal-loop session state in `workflow-state.md` is preserved. The slash command may write to the same `specs/<slug>/` directory. On next session open, if `workflow-state.md` shows an in-progress goal-loop, the resume prompt is displayed. The spec does not guarantee that manual slash-command modifications during an active goal-loop session will be consistent with the session state; this is a user responsibility |

---

## Test scenarios

> **TEST-* IDs are defined ONLY here.** `test-plan.md` and `test-report.md` cross-reference these IDs — they never re-define them in a leading-cell column. See `docs/traceability.md`.

| Test ID | Scenario | Type | Covers |
|---|---|---|---|
| TEST-ORCH-001 | Happy path E2E — free-text entry: submit problem statement, approve scope (Gate 1), research wave runs, approve design (Gate 2), plan produced, wave 1 completes, Gate 3 accept, session-summary.md written, workflow-state.md is `complete` | e2e | REQ-ORCH-001, REQ-ORCH-002, REQ-ORCH-006, REQ-ORCH-008–016 |
| TEST-ORCH-002 | Happy path E2E — issue reference entry: submit `#501`, issue fetched, scope phase, Gate 1 approve, full loop to session summary | e2e | REQ-ORCH-007, REQ-ORCH-023 |
| TEST-ORCH-003 | `/issue:tackle #501` entry: normalised to issue reference; scope phase begins with issue content; behaviour identical to TEST-ORCH-002 | e2e | REQ-ORCH-023 |
| TEST-ORCH-004 | Gate 1 — Edit path: user chooses E, edits scope.md, replies "done", Gate 1 re-presented with updated criteria, user approves | integration | REQ-ORCH-008 |
| TEST-ORCH-005 | Gate 1 — Abort path: user chooses X; only scope.md and workflow-state.md written; `current_phase: aborted` | integration | REQ-ORCH-008 |
| TEST-ORCH-006 | Gate 2 — Approve path: architect subagent writes design.md; orchestrator presents Gate 2 with inline summary; user approves; plan phase begins | integration | REQ-ORCH-011 |
| TEST-ORCH-007 | Gate 2 — Edit path: user edits design.md; replies "done"; Gate 2 re-presented with updated summary | integration | REQ-ORCH-011 |
| TEST-ORCH-008 | Gate 2 — Reject path: user provides rejection reason; research wave re-entered; rejection note appended to scope context in analyst prompts | integration | REQ-ORCH-011 |
| TEST-ORCH-009 | Gate 3 — Accept path: all criteria PASS; session-summary.md written with complete status; workflow-state.md `complete` | integration | REQ-ORCH-015, REQ-ORCH-016 |
| TEST-ORCH-010 | Gate 3 — Targeted revision: user specifies criterion 3; orchestrator identifies affected tasks; partial implement wave re-runs; Gate 3 re-presented with updated verdict | integration | REQ-ORCH-015 |
| TEST-ORCH-011 | Stall detection — retry counting: subagent returns non-productive output twice (stall_counters = 2); orchestrator retries without user interaction | unit | REQ-ORCH-014 |
| TEST-ORCH-012 | Stall detection — escalation at 3: stall_counters[task_id] reaches 3; stall gate AskUserQuestion presented with R/S/X options | unit | REQ-ORCH-014 |
| TEST-ORCH-013 | Stall gate — Retry: user chooses R; stall_counters reset to 0; task re-dispatched | unit | REQ-ORCH-014 |
| TEST-ORCH-014 | Stall gate — Skip: user chooses S; task marked deferred; dependent tasks also deferred (cascade); wave continues | unit | REQ-ORCH-014 |
| TEST-ORCH-015 | Stall gate — Abort: user chooses X; partial session-summary.md written with `aborted` status; workflow-state.md `aborted` | integration | REQ-ORCH-014, REQ-ORCH-016 |
| TEST-ORCH-016 | Research wave N=1: scope has 1–2 criteria, single concern area; orchestrator dispatches exactly 1 analyst; research.md written | unit | REQ-ORCH-009 |
| TEST-ORCH-017 | Research wave N=3: scope has 5–7 criteria spanning 3 concern areas; orchestrator dispatches exactly 3 analysts in parallel (single orchestrator turn); research.md contains findings attributed to 3 analysts | unit | REQ-ORCH-009 |
| TEST-ORCH-018 | Research wave N=5: scope has 11+ criteria spanning 5+ concern areas; orchestrator dispatches exactly 5 analysts; de-duplication removes any duplicates; all analysts attributed in research.md | unit | REQ-ORCH-009, REQ-ORCH-010 |
| TEST-ORCH-019 | Research de-duplication: two analysts return substantively identical findings; merged research.md contains the finding once; `analyst_index` includes both analyst indices | unit | REQ-ORCH-010 |
| TEST-ORCH-020 | Research zero results: all analysts return empty; research.md written with zero-findings notice; design phase proceeds with scope criteria only | unit | REQ-ORCH-009 |
| TEST-ORCH-021 | DAG scheduler — no dependencies (single wave): all tasks have empty `depends_on`; topological sort assigns all tasks to wave 1; single parallel dispatch | unit | REQ-ORCH-013 |
| TEST-ORCH-022 | DAG scheduler — linear chain (N waves): tasks A→B→C; topological sort produces 3 waves of 1 task each; orchestrator dispatches sequentially | unit | REQ-ORCH-013 |
| TEST-ORCH-023 | DAG scheduler — diamond pattern: A→B, A→C, B→D, C→D; produces waves [A], [B, C], [D]; B and C dispatched in parallel | unit | REQ-ORCH-013 |
| TEST-ORCH-024 | DAG scheduler — cycle detection: tasks.md has A→B→A; Kahn's BFS detects cycle; inline error names A and B; build waits for correction | unit | REQ-ORCH-012 |
| TEST-ORCH-025 | Plugin packaging — plugin.json generation: `build-claude-plugin.ts` runs; `.claude-plugin/plugin.json` is written; version matches package.json; JSON is valid; `name` = "specorator" | integration | REQ-ORCH-017, REQ-ORCH-019 |
| TEST-ORCH-026 | Plugin packaging — settings.json generation: `build-claude-plugin.ts` runs; `claude-plugin/specorator/settings.json` is written; `agent` = "orchestrator"; JSON is valid | integration | REQ-ORCH-018, REQ-ORCH-019 |
| TEST-ORCH-027 | Plugin packaging — `--check` mode passes: both files present and valid; exit code 0; no writes to `dist/claude-plugin` | integration | NFR-ORCH-005 |
| TEST-ORCH-028 | Plugin packaging — `--check` fails: `plugin.json` missing; exit code 1; error message `CHECK_FAILED_PLUGIN_JSON` | unit | NFR-ORCH-005 |
| TEST-ORCH-029 | check-agents.ts — validation pass: orchestrator.md frontmatter has only permitted keys; exit code 0 | unit | REQ-ORCH-020 |
| TEST-ORCH-030 | check-agents.ts — validation fail (hooks): agent .md has `hooks` in frontmatter; exit code 1; error names file and field `hooks` | unit | REQ-ORCH-020 |
| TEST-ORCH-031 | check-agents.ts — validation fail (mcpServers): exit code 1; error names file and field `mcpServers` | unit | REQ-ORCH-020 |
| TEST-ORCH-032 | check-agents.ts — validation fail (permissionMode): exit code 1; error names file and field `permissionMode` | unit | REQ-ORCH-020 |
| TEST-ORCH-033 | Backward compatibility: invoke `/spec:requirements` while plugin is active; command completes with same output as before; no goal-loop state changes | e2e | REQ-ORCH-005, REQ-ORCH-021 |
| TEST-ORCH-034 | Backward compatibility: invoke all 85 slash commands in sequence (or a representative sample of 10); each produces its expected artifact with no orchestrator interference | e2e | REQ-ORCH-021, NFR-ORCH-004 |
| TEST-ORCH-035 | Session resume — interrupted at Gate 1: re-open session; resume prompt displayed; user chooses Continue; Gate 1 re-presented with original criteria from gate content in workflow-state.md | integration | REQ-ORCH-022, NFR-ORCH-008 |
| TEST-ORCH-036 | Session resume — interrupted at Gate 2: user chooses Continue; Gate 2 re-presented with original design summary from gate content | integration | REQ-ORCH-022, NFR-ORCH-008 |
| TEST-ORCH-037 | Session resume — interrupted at Gate 3: user chooses Continue; Gate 3 re-presented with original verdict table from gate content | integration | REQ-ORCH-022, NFR-ORCH-008 |
| TEST-ORCH-038 | Error case — empty problem statement: orchestrator displays welcome message; session does not start | unit | REQ-ORCH-006, EC-ORCH-001 |
| TEST-ORCH-039 | Error case — non-existent issue reference: GitHub returns 404; orchestrator displays "Could not fetch issue" with "does not exist" message; paste-as-text fallback offered | unit | REQ-ORCH-007, EC-ORCH-002 |
| TEST-ORCH-040 | Error case — corrupted workflow-state.md: YAML parse fails; "Session state unreadable" message displayed; user offered restart/check-again/abandon options | unit | REQ-ORCH-022, EC-ORCH-009 |
| TEST-ORCH-041 | SPECORATOR_HEAVY_MODEL valid: architect and reviewer subagents receive the specified model in their Agent call parameters | unit | REQ-ORCH-004 |
| TEST-ORCH-042 | SPECORATOR_HEAVY_MODEL invalid: orchestrator emits inline warning; proceeds with session default model; no abort | unit | REQ-ORCH-004, EC-ORCH-010 |
| TEST-ORCH-043 | workflow-state.md written before EVERY AskUserQuestion call: for each of the 4 gate types (1, 2, 3, stall), assert that workflow-state.md is written (or updated) before the gate call is issued | unit | REQ-ORCH-022, NFR-ORCH-008 |
| TEST-ORCH-044 | Worktree conflict: two agents in same wave modify the same file; orchestrator surfaces conflict notice naming both tasks and the file; waits for user "done"; lower-indexed task's changes applied first | integration | REQ-ORCH-013, EC-ORCH-007 |
| TEST-ORCH-045 | Skip cascade: task T-A skipped via stall gate; tasks T-B and T-C have T-A in depends_on; both T-B and T-C added to deferred_tasks; neither is dispatched in subsequent waves | unit | REQ-ORCH-013, SPEC-ORCH-007 §Skip semantics |

---

## Observability requirements

The goal-loop has no external telemetry infrastructure. Observability is entirely file-based.

### workflow-state.md (primary observable artifact)

| Observable event | Field written | How to read |
|---|---|---|
| Goal-loop started | `goal_loop.current_phase: scope` | Presence of `goal_loop` block with `scope` phase |
| Phase transition | `goal_loop.current_phase: <phase>` | Read `current_phase` field |
| HITL gate pending | `goal_loop.hitl_state: {gate: N, pending: true}` | `hitl_state.pending == true` |
| Gate resolved | `goal_loop.hitl_state.pending: false` | `hitl_state.pending == false` |
| Stall event | `goal_loop.stall_counters[task_id]: N` | Non-zero value in stall_counters |
| Task deferred | `goal_loop.deferred_tasks: [...task_id]` | Presence in deferred_tasks list |
| Wave progress | `goal_loop.wave_schedule[W].status: in-progress | complete` | Wave status field |
| Artifact produced | `goal_loop.artifacts_produced: [...path]` | Cumulative list |
| Session complete | `goal_loop.current_phase: complete` | Terminal state |
| Session aborted | `goal_loop.current_phase: aborted` | Terminal state |
| Session timestamp | `updated: <ISO-8601>` | Updated on every write |

**State reconstruction after interruption:** All fields needed to replay a HITL gate are present in `workflow-state.md` at the time of interruption:
- `current_phase` identifies where the session was.
- `hitl_state.gate` identifies which gate was pending.
- `## Gate content` body section contains the gate's display content (criteria list / design summary / verdict table) verbatim, enabling re-presentation without re-running prior phases.

### session-summary.md (post-session audit artifact)

Written at session completion (or abort). Provides:
- Full EARS criteria pass/fail status for the session.
- All artifacts produced, with paths.
- Decisions made, with gate references.
- Open follow-ups and deferred tasks.

This is the primary audit record for enterprise evaluators and the handoff artifact for team reviews.

### Stall events

Stall detection events are logged:
- In `workflow-state.md` `stall_counters` (count persists across session restarts).
- Surfaced to the user via the stall gate AskUserQuestion (with task ID, retry count, last output summary).
- Captured in `session-summary.md` under "Open follow-ups" if the task was skipped.

### Inline status messages (non-persistent observability)

Phase transition status messages are emitted inline in the conversation (progress banners per design.md Part B §Progress banner component). These are not written to disk; they are the real-time observability signal during active sessions.

---

## Performance budget

Per-interface budgets, inherited from NFR-ORCH-001 through NFR-ORCH-008 and allocated by phase.

| Interface | Budget | NFR | Allocation notes |
|---|---|---|---|
| SPEC-ORCH-003 (Scope phase → Gate 1) | ≤ 30 seconds from problem statement submission to Gate 1 presentation | NFR-ORCH-001 | Budget allocation: grill skill runtime ≤ 25s (bounded by ≤5 rounds); orchestrator processing + scope.md write + workflow-state.md write ≤ 5s. The grill skill runs in the orchestrator's context (no subagent spawn latency). |
| SPEC-ORCH-004 (Research wave parallelism) | Parallel wall-clock time < sequential time at N=3 | NFR-ORCH-002 | Measurement method: compare `workflow-state.md#updated` timestamps at wave start and wave complete; parallel wall-clock time ≈ slowest analyst latency; sequential would be 3× average analyst latency. Parallelism is enforced by the single-orchestrator-turn dispatch requirement. |
| SPEC-ORCH-008 (Stall detection threshold) | ≤ 3 retries per subagent | NFR-ORCH-003 | Hard limit: stall gate fires exactly at `stall_counters[task_id] == 3`. No subagent may be auto-retried more than 2 times (counter 1 and 2) before HITL escalation. |
| SPEC-ORCH-003 through SPEC-ORCH-006 (Problem statement → Gate 2) | ≤ 5 minutes for well-scoped issues | NFR-ORCH-006 | Well-scoped defined as: single-area change, ≤5 EARS criteria, ≤3 research questions. Budget allocation: scope phase ≤ 30s; research wave (N=1–2) ≤ 90s; design synthesis (architect subagent) ≤ 120s; orchestrator processing ≤ 30s. Heavy model selection via SPECORATOR_HEAVY_MODEL may affect architect latency. |
| SPEC-ORCH-016 (Plugin build with --check) | Exit code 0 before any dist/claude-plugin update | NFR-ORCH-005 | Enforced structurally: `--check` runs before dist update in build script. No wall-clock budget needed — this is a logical ordering constraint. |
| SPEC-ORCH-017 (check-agents.ts) | Must reject prohibited keys in CI | NFR-ORCH-007 | No latency budget; correctness is the constraint. CI runs check-agents.ts before bundle publication. |
| SPEC-ORCH-002 through SPEC-ORCH-010 (Session resume) | State recoverable from disk after interruption | NFR-ORCH-008 | Enforced by writing `workflow-state.md` before every AskUserQuestion call. No latency budget for resume; correctness is the constraint. |

---

## Compatibility

### Backward compatibility

- **All 85 existing slash commands:** produce identical outputs to pre-feature behaviour (REQ-ORCH-005, REQ-ORCH-021, NFR-ORCH-004). The orchestrator only intercepts session-opening free-text messages and issue references when active as the default session agent. Slash commands bypass the goal-loop entry point entirely (route: `command-passthrough` in SPEC-ORCH-002).
- **Non-plugin users:** If the Specorator plugin is NOT enabled (`settings.json agent: orchestrator` not active), the orchestrator agent definition exists in `.claude/agents/` but is not the default session agent. The existing advisory-only orchestrator behaviour is superseded when the plugin is active; without the plugin, the user's existing session agent (if any) remains in effect.
- **workflow-state.md extension is additive:** Existing `workflow-state.md` files without a `goal_loop` block are valid under the extended Zod schema. No migration of existing `specs/*/workflow-state.md` files is required or performed.

### New artifacts

- `specs/<slug>/scope.md` and `specs/<slug>/session-summary.md` are new artifact types. No existing file is replaced or renamed. No migration of existing `specs/` directories is required — these files only appear in directories created by a goal-loop session.

### Plugin deployment

- The plugin is distributed via the `dist/claude-plugin` orphan branch (ADR-0043). Enabling the plugin activates orchestrator-first behaviour; disabling it restores the previous session behaviour. No configuration changes are required for non-plugin users.

### Versioning

- `plugin.json#version` tracks `package.json#version`. All plugin bundle updates increment the package version per standard semver conventions.
- The `workflow-state.md` Zod schema is extended additively (ADR-0047). No schema version bump is required; existing parsers that do not know about `goal_loop` will simply ignore the unknown key.

---

## Requirements coverage

| REQ ID | Summary | Satisfied by |
|---|---|---|
| REQ-ORCH-001 | Orchestrator dispatches via Agent tool | SPEC-ORCH-001, SPEC-ORCH-003–SPEC-ORCH-009 |
| REQ-ORCH-002 | Orchestrator owns workflow-state.md transitions | SPEC-ORCH-011 (schema); SPEC-ORCH-002–SPEC-ORCH-010 (transition write contracts) |
| REQ-ORCH-003 | Pre-flight precondition check | SPEC-ORCH-005 (design phase pre-flight), SPEC-ORCH-006 (plan phase pre-flight) |
| REQ-ORCH-004 | SPECORATOR_HEAVY_MODEL for heavy-tier subagents | SPEC-ORCH-005 (architect), SPEC-ORCH-007 (dev), SPEC-ORCH-009 (reviewer); EC-ORCH-010 |
| REQ-ORCH-005 | Slash commands unchanged | SPEC-ORCH-002 (command-passthrough route); TEST-ORCH-033, TEST-ORCH-034 |
| REQ-ORCH-006 | Goal-loop entry from free-text problem statement | SPEC-ORCH-002 (input classification) |
| REQ-ORCH-007 | Goal-loop entry from GitHub issue reference | SPEC-ORCH-002 (issue reference regex); EC-ORCH-002 |
| REQ-ORCH-008 | Scope phase EARS extraction and Gate 1 HITL | SPEC-ORCH-003; SPEC-ORCH-012 (scope.md schema) |
| REQ-ORCH-009 | Research wave parallel analyst dispatch | SPEC-ORCH-004 (researcher count heuristic; parallel dispatch) |
| REQ-ORCH-010 | Research wave de-duplicated synthesis | SPEC-ORCH-004 (de-duplication algorithm; research.md write) |
| REQ-ORCH-011 | Design synthesis architect subagent and Gate 2 HITL | SPEC-ORCH-005 |
| REQ-ORCH-012 | Plan phase planner subagent with DAG edges | SPEC-ORCH-006; TaskDAGNode data structure |
| REQ-ORCH-013 | Implement waves parallel dispatch in topological order | SPEC-ORCH-007; WaveSchedule data structure |
| REQ-ORCH-014 | Stall detection after 3 unproductive retries | SPEC-ORCH-008; StallRecord data structure |
| REQ-ORCH-015 | Review phase validation against EARS criteria and Gate 3 HITL | SPEC-ORCH-009; ReviewVerdict data structure |
| REQ-ORCH-016 | Session summary at loop completion | SPEC-ORCH-010; SPEC-ORCH-013 (session-summary.md schema) |
| REQ-ORCH-017 | Plugin bundle includes valid .claude-plugin/plugin.json | SPEC-ORCH-014 (contract); SPEC-ORCH-016 (generation) |
| REQ-ORCH-018 | Plugin bundle includes settings.json with agent: orchestrator | SPEC-ORCH-015 (contract); SPEC-ORCH-016 (generation) |
| REQ-ORCH-019 | build-claude-plugin.ts generates both files without manual editing | SPEC-ORCH-016 |
| REQ-ORCH-020 | check-agents.ts rejects prohibited frontmatter keys | SPEC-ORCH-017; TEST-ORCH-029–TEST-ORCH-032 |
| REQ-ORCH-021 | Zero behavioural change for non-plugin users | SPEC-ORCH-001 (non-plugin behaviour); SPEC-ORCH-002 (command-passthrough); Compatibility section |
| REQ-ORCH-022 | workflow-state.md written before every AskUserQuestion call | SPEC-ORCH-003 step 3, SPEC-ORCH-005 step 7, SPEC-ORCH-008 step 5, SPEC-ORCH-009 step 6; SPEC-ORCH-011; TEST-ORCH-043 |
| REQ-ORCH-023 | /issue:tackle absorbed as orchestrator entry mode | SPEC-ORCH-002 (normalisation rule) |

---

## Quality gate

- [x] Behaviour unambiguous — each interface specifies exact inputs, outputs, and decision rules without "TBD".
- [x] Every interface specifies signature, behaviour, pre/post-conditions, side effects, and errors.
- [x] Validation rules explicit — V-ORCH-001 through V-ORCH-021 enumerate accepted and rejected inputs.
- [x] Edge cases enumerated — EC-ORCH-001 through EC-ORCH-015 cover all specified scenarios.
- [x] Test scenarios derivable — TEST-ORCH-001 through TEST-ORCH-045 cover happy paths, HITL gates, stall detection, DAG scheduling, plugin packaging, backward compatibility, session resume, and error cases (≥25 scenarios as required).
- [x] Each spec item traces to ≥ 1 requirement ID — coverage table maps all 23 REQ-ORCH-NNN IDs.
- [x] Observability requirements specified — file-based observability via workflow-state.md and session-summary.md fully specified.
- [x] Performance budgets stated — per-interface budgets allocated from NFR-ORCH-001 through NFR-ORCH-008.
- [x] Compatibility stated — backward compatibility for 85 slash commands, non-plugin users, and existing workflow-state.md files.
- [x] State machine specified — complete Mermaid state diagram with entry/exit actions and a transition table.
- [x] Data structures specified — 9 TypeScript-style type definitions with validation rules.
- [x] ADR references included — ADR-0046, ADR-0047, ADR-0048 referenced at relevant interfaces.
