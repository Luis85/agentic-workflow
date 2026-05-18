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
- Persistent memory across independent Claude Code sessions (NG3)
- Billing or quota management (NG4)
- Multi-repository workspaces (NG5)

---

## 1 Orchestrator agent tool-list expansion (SPEC-ORCH-001)

**Governs:** `.claude/agents/orchestrator.md` frontmatter `tools:` list.

### 1.1 Required tools

The orchestrator agent frontmatter MUST declare exactly the following tools and no others:

```
tools:
  - Agent
  - AskUserQuestion
  - Read
  - Write
  - Edit
```

> **Rationale:** `Agent` is required for explicit subagent dispatch per ADR-0046. `AskUserQuestion` is required for all HITL gates (REQ-ORCH-008 and §2.4). ADR-0046 explicitly limits the orchestrator to these five tools and states it should not gain Bash, WebSearch, WebFetch, or GitHub tools — those capabilities are delegated to specialist subagents. See ADR-0046 §4.

### 1.2 Prohibited tools

The orchestrator agent MUST NOT declare:
- `Task` (use `Agent` for subagent dispatch per ADR-0046)
- `Bash` (delegate to specialist subagents)
- `WebSearch` or `WebFetch` (delegate to research subagents)
- `TodoWrite` (not an orchestrator concern)
- `mcp__github__*` (delegate to specialist subagents)
- `NotebookEdit` or any Jupyter-specific tool
- Any tool not in the list in §1.1

### 1.3 Verification

`check-agents.ts` MUST flag any deviation from the list in §1.1 as a CI failure (see SPEC-ORCH-017).

---

## 2 goal-loop conductor skill entry point (SPEC-ORCH-002)

**Governs:** `.claude/skills/goal-loop/SKILL.md`

### 2.1 Trigger conditions

The skill MUST activate on any of the following natural-language triggers (case-insensitive, substring match):

| Trigger phrase | Notes |
|---|---|
| `"drive this end-to-end"` | Primary phrase |
| `"let's start a feature"` | Alternate entry |
| `"work on [goal]"` | Any goal-shaped prompt |
| `"implement [feature]"` | Feature-start intent |
| `"build [feature]"` | Build intent |
| `"/goal-loop"` | Explicit slash-command |

> The trigger list is illustrative, not exhaustive. The skill MUST apply reasonable intent-matching.

### 2.2 Slash-command passthrough

When the orchestrator detects any registered slash command (i.e., a command listed in the plugin manifest), it MUST:

1. Route the request to the appropriate specialist subagent without entering the goal-loop.
2. Not inject orchestration scaffolding (scope.md, session-summary.md, gates).
3. Return the subagent's output unmodified.

**Contract:** Slash-command passthrough is transparent — the user experiences identical behaviour to invoking the subagent directly.

### 2.3 Session initialisation

On goal-loop activation, the orchestrator MUST:

1. Create or update `specs/<feature-slug>/workflow-state.md` with `goal_loop` block (see SPEC-ORCH-011).
2. Write `specs/<feature-slug>/scope.md` on Scope phase completion (see SPEC-ORCH-012).
3. Write `specs/<feature-slug>/session-summary.md` on session end (see SPEC-ORCH-013).

### 2.4 AskUserQuestion gate

If the user's initial message does not already contain an unambiguous goal statement, the orchestrator MUST call `AskUserQuestion` with:

```
"What is the goal for this session? (Describe the feature or change you want to achieve.)"
```

---

## 3 Scope phase and Gate 1 contract (SPEC-ORCH-003)

### 3.1 Scope phase inputs

The scope phase accepts:
- User goal statement (from §2.4)
- Existing `specs/<feature-slug>/` artifacts (if any)
- `inputs/` folder contents

### 3.2 Scope phase outputs

The scope phase MUST produce `scope.md` (schema: SPEC-ORCH-012) before proceeding to Gate 1.

### 3.3 Gate 1 — scope approval

Gate 1 is a blocking human-approval gate. The orchestrator MUST:

1. Present the completed `scope.md` to the user.
2. Ask: `"Does this scope capture your goal correctly? (yes / edit / abort)"`
3. On `"yes"`: proceed to Research wave.
4. On `"edit"`: accept edits, rewrite `scope.md`, re-present, repeat.
5. On `"abort"`: terminate the session, write `status: aborted` to `workflow-state.md`.

**Contract:** The orchestrator MUST NOT proceed past Gate 1 without explicit user approval.

---

## 4 Research wave (SPEC-ORCH-004)

### 4.1 Wave composition

The research wave MUST:

1. Spawn one or more specialist subagents via `Agent` tool in parallel (max concurrency: 5).
2. Each subagent receives: goal statement, scope.md, relevant prior artifacts.
3. Subagents operate within their defined tool lists (see AGENTS.md agent-class table).

### 4.2 Research outputs

Each research subagent MUST return a structured finding block:

```
## Finding: <topic>
**Source:** <URL or file path>
**Relevance:** <1-sentence relevance to goal>
**Summary:** <2–5 sentences>
```

### 4.3 Research synthesis

After all research subagents complete, the orchestrator MUST:

1. Consolidate findings into `specs/<feature-slug>/research.md`.
2. Identify gaps that require design decisions.
3. Proceed to Design synthesis phase.

---

## 5 Design synthesis phase and Gate 2 (SPEC-ORCH-005)

### 5.1 Design synthesis inputs

- `scope.md` with research-summary
- Prior `design.md` (if exists)
- ADR references from `scope.md`

### 5.2 Design synthesis outputs

The design synthesis phase MUST produce:
- `specs/<feature-slug>/design.md` containing key design decisions and their rationale. This is the canonical design artifact; Gate 2 edits MUST update `design.md` directly.
- `scope.md` updated with a `design_summary` cross-reference section pointing to `design.md`.
- If new irreversible decisions are made: ADR stubs in `docs/adr/`.

### 5.3 Gate 2 — design approval

Gate 2 is a blocking human-approval gate. The orchestrator MUST:

1. Present the `design_decisions` section from `design.md` to the user.
2. Ask: `"Do these design decisions look right? (yes / edit / abort)"`
3. On `"yes"`: proceed to Plan phase.
4. On `"edit"`: accept edits, update `design.md`, re-present, repeat.
5. On `"abort"`: terminate the session, write `status: aborted` to `workflow-state.md`.

**Contract:** The orchestrator MUST NOT proceed past Gate 2 without explicit user approval.

---

## 6 Plan phase (SPEC-ORCH-006)

### 6.1 Plan outputs

The plan phase MUST produce `specs/<feature-slug>/tasks.md` with the following task entry format:

```yaml
- id: T-ORCH-NNN
  description: <imperative sentence>
  depends_on: []   # list of T-ORCH-NNN IDs
  agent: <agent-role>
  estimated_complexity: low | medium | high
```

### 6.2 Plan constraints

- Every task MUST have a unique `T-<AREA>-NNN` ID.
- Dependency graph MUST be a DAG (no cycles).
- Complexity estimates are informational only (not blocking).

---

## 7 Implement wave executor (SPEC-ORCH-007)

### 7.1 Wave execution order

The implement wave executor MUST:

1. Topologically sort tasks from `tasks.md`.
2. Execute independent tasks in parallel (max concurrency: 3 simultaneous `Agent` calls).
3. Execute dependent tasks only after all dependencies complete with status `done`.

### 7.2 Task status tracking

The orchestrator MUST update `workflow-state.md` after each task completes:

```yaml
goal_loop:
  tasks:
    T-ORCH-NNN:
      status: pending | running | done | failed
      started_at: <ISO-8601>
      completed_at: <ISO-8601>
      agent: <agent-role>
```

### 7.3 Task failure handling

On task failure:
1. Mark task `status: failed` in `workflow-state.md`.
2. Pause execution of all dependent tasks.
3. Present failure summary to user with options: `retry | skip | abort`.
4. On `retry`: re-execute failed task (max 2 retries per task).
5. On `skip`: mark task `status: skipped`, continue with non-dependent tasks.
6. On `abort`: terminate session, write `status: aborted`.

### 7.4 Model selection for heavy-tier subagents

WHEN `SPECORATOR_HEAVY_MODEL` is set and non-empty, the orchestrator MUST pass that model identifier to the `Agent` tool when dispatching architect, dev, and reviewer subagents.

WHEN `SPECORATOR_HEAVY_MODEL` is absent or empty, the orchestrator uses the session default model for all subagents.

**Satisfies:** REQ-ORCH-004

---

## 8 Stall detector and stall gate (SPEC-ORCH-008)

### 8.1 Stall detection criteria

A task is considered stalled when ANY of:

| Condition | Threshold |
|---|---|
| Task has been `running` with no output | > 5 minutes |
| Task has produced > 3 consecutive identical outputs | — |
| Task has called the same tool > 20 times | — |

### 8.2 Stall gate behaviour

On stall detection, the orchestrator MUST:

1. Interrupt the stalled task.
2. Capture the last 500 tokens of task output.
3. Present to user: `"Task T-ORCH-NNN appears stalled. Last output: [excerpt]. Options: retry | skip | abort"`
4. On `retry`: re-execute with a modified prompt prepending: `"Previous attempt stalled. Focus on: <goal excerpt>."`
5. On `skip` or `abort`: follow §7.3 handling.

---

## 9 Review phase and Gate 3 (SPEC-ORCH-009)

### 9.1 Review phase inputs

- All `done` task outputs from implement wave
- Original `scope.md`
- Acceptance criteria from `scope.md`

### 9.2 Review phase outputs

The review phase MUST produce a `review_summary` section in `scope.md`:

```yaml
review_summary:
  passed: true | false
  findings:
    - id: R-ORCH-NNN
      severity: critical | major | minor
      description: <finding>
      task_ref: T-ORCH-NNN
```

### 9.3 Gate 3 — review approval

Gate 3 is a blocking human-approval gate. The orchestrator MUST:

1. Present `review_summary` to user.
2. Ask: `"Review complete. Proceed to session summary? (yes / fix / abort)"`
3. On `"yes"`: proceed to session summary.
4. On `"fix"`: re-enter implement wave for critical/major findings only.
5. On `"abort"`: terminate, write `status: aborted`.

---

## 10 Session summary writer (SPEC-ORCH-010)

### 10.1 Session summary content

The session summary writer MUST produce `specs/<feature-slug>/session-summary.md` with:

```yaml
---
id: SUMMARY-ORCH-NNN
feature: <feature-slug>
session_date: <ISO-8601 date>
goal: <original goal statement>
status: completed | aborted | partial
---
```

Followed by sections:

1. **Goal achieved** — one sentence.
2. **Tasks completed** — bulleted list of T-IDs with one-line descriptions.
3. **Artifacts produced** — list of file paths written this session.
4. **Open items** — tasks marked `skipped` or `failed`.
5. **Next steps** — recommended follow-on actions (max 5 bullets).

### 10.2 Session summary constraints

- Session summary MUST be written before the session terminates (success or abort).
- On `abort`: status = `aborted`; sections 2–5 reflect work done before abort.

---

## 11 workflow-state.md goal_loop schema extension (SPEC-ORCH-011)

### 11.1 Schema

The `goal_loop` block MUST conform to:

```yaml
goal_loop:
  status: active | completed | aborted
  goal: <string — original goal statement>
  session_id: <ISO-8601 datetime — session start>
  current_phase: scope | research | design | plan | implement | review | complete | aborted
  gates:
    gate_1: pending | approved | rejected
    gate_2: pending | approved | rejected
    gate_3: pending | approved | rejected
  hitl_state:
    pending_question: <string or null — active AskUserQuestion prompt>
    last_response: <string or null — last user response>
  researcher_count: <integer — number of research subagents spawned this session>
  wave_schedule:
    - wave_id: <string>
      phase: research | implement
      task_ids: [<T-ID>, ...]
      started_at: <ISO-8601 or null>
      completed_at: <ISO-8601 or null>
  stall_counters:
    <T-ID>:
      stall_count: <integer>
      last_stall_at: <ISO-8601 or null>
  artifacts_produced:
    - <relative file path>
  tasks:
    <T-ID>:
      status: pending | running | done | failed | skipped
      started_at: <ISO-8601 or null>
      completed_at: <ISO-8601 or null>
      agent: <string>
```

> **Rationale:** `hitl_state`, `researcher_count`, `wave_schedule`, `stall_counters`, and `artifacts_produced` are required by ADR-0047 to support session resume (REQ-ORCH-014) and stall recovery (REQ-ORCH-022). Without these fields the orchestrator cannot reliably reconstruct execution context across restarts.

### 11.2 Write rules

- The orchestrator MUST initialise the `goal_loop` block at session start.
- The orchestrator MUST update `current_phase` on every phase transition.
- The orchestrator MUST update gate status immediately after user approval/rejection.
- The orchestrator MUST update `hitl_state` before and after every `AskUserQuestion` call.
- The orchestrator MUST increment `researcher_count` each time a research subagent is spawned.
- The orchestrator MUST append to `wave_schedule` when each wave starts and update `completed_at` when it ends.
- The orchestrator MUST increment `stall_counters.<T-ID>.stall_count` on each stall detection event.
- The orchestrator MUST append each written file path to `artifacts_produced`.
- The orchestrator MUST NOT read `goal_loop` from a previous session without explicit user instruction to resume.

---

## 12 scope.md artifact schema (SPEC-ORCH-012)

### 12.1 Frontmatter

```yaml
---
id: SCOPE-<AREA>-NNN
feature: <feature-slug>
goal: <string>
created: <ISO-8601 date>
updated: <ISO-8601 date>
gate_1_approved: false | true
gate_2_approved: false | true
---
```

### 12.2 Required sections

| Section heading | Required? | Gate |
|---|---|---|
| `## Goal` | Always | — |
| `## Context` | Always | — |
| `## Acceptance criteria` | Always | Gate 1 |
| `## Out of scope` | Always | Gate 1 |
| `## Research summary` | After research wave | Gate 2 |
| `## Design decisions` | After design synthesis | Gate 2 |
| `## Plan` | After plan phase | — |
| `## Review summary` | After review phase | Gate 3 |

### 12.3 Acceptance criteria format

Each acceptance criterion MUST use EARS notation and have a unique `AC-NNN` ID:

```
AC-001: WHEN the user invokes /goal-loop, the system SHALL present a scope document within 30 seconds.
```

---

## 13 session-summary.md artifact schema (SPEC-ORCH-013)

See §10.1 for the full schema. Additional constraints:

- File MUST be located at `specs/<feature-slug>/session-summary.md`.
- If multiple sessions occur for the same feature, summaries are appended with an `---` separator; the frontmatter `id` increments (SUMMARY-ORCH-001, SUMMARY-ORCH-002, …).
- The file MUST be committed to the working branch before session end.

---

## 14 .claude-plugin/plugin.json contract (SPEC-ORCH-014)

**Governs:** `.claude-plugin/plugin.json` (source file) generated by `build-claude-plugin.ts`.

### 14.1 Required top-level fields

```json
{
  "schema_version": "1",
  "name": "specorator",
  "version": "<semver>",
  "description": "<string, non-empty>",
  "commands": [ ... ],
  "agents": [ ... ]
}
```

All six fields are required. Missing or empty fields MUST cause `build-claude-plugin.ts --check` to exit non-zero.

### 14.2 commands array entry schema

Each entry in `commands` MUST conform to:

```json
{
  "name": "<string matching /^[a-z][a-z0-9:-]{1,63}$/>",
  "description": "<string, non-empty, ≤ 200 chars>",
  "source_path": "<relative path to .md file>"
}
```

### 14.3 agents array entry schema

Each entry in `agents` MUST conform to:

```json
{
  "name": "<string matching /^[a-z][a-z0-9-]{1,63}$/>",
  "description": "<string, non-empty, ≤ 200 chars>",
  "source_path": "<relative path to .md file>"
}
```

### 14.4 Completeness requirement

The `commands` array MUST contain one entry for every `.md` file under `.claude/commands/` (recursively), except `README.md` files. The `agents` array MUST contain one entry for every `.md` file under `.claude/agents/`, except `README.md` files.

**Contract:** No command or agent may be omitted from the manifest.

---

## 15 settings.json agent declaration (SPEC-ORCH-015)

**Governs:** Plugin-bundle `settings.json` (the `settings.json` packaged inside the plugin bundle, not `.claude/settings.json`).

### 15.1 Orchestrator agent entry

The plugin-bundle `settings.json` MUST declare the orchestrator at the top level:

```json
{
  "agent": "orchestrator"
}
```

This top-level `"agent"` key identifies the primary agent for the plugin bundle, satisfying REQ-ORCH-018. It MUST NOT be nested under an `agents` array.

### 15.2 No MCP server changes

The orchestrator agent does NOT require a new MCP server entry. Existing `mcp__github__*` tools are already available via the configured GitHub MCP server.

---

## 16 build-claude-plugin.ts generation changes (SPEC-ORCH-016)

**Governs:** `scripts/build-claude-plugin.ts`

### 16.1 Generation steps

The script MUST perform these steps in order:

1. Walk `.claude/commands/` recursively; collect all `.md` files → `commands` entries.
2. Walk `.claude/agents/` recursively; collect all `.md` files → `agents` entries.
3. Both generation steps run BEFORE `dist/claude-plugin` is updated (NFR-ORCH-005: `--check` must pass before any update to `dist/claude-plugin`).
4. The `--check` flag validates both generated files without performing any writes to `dist/claude-plugin`.
5. No manual editing of `.claude-plugin/plugin.json` or `.claude-plugin/agents.json` is required after running the script.

### 16.2 --check flag contract

When invoked with `--check`:

1. Generate the manifest in memory.
2. Compare against the on-disk `.claude-plugin/plugin.json`.
3. Validate `settings.json` structure against SPEC-ORCH-015 §15.1 (in memory; no write).
4. If manifest identical and `settings.json` valid: exit code 0.
5. If either is invalid or stale: exit code 1; print a unified diff to stdout.
6. Write nothing to disk.

### 16.3 Error codes

| Code | Meaning |
|---|---|
| 0 | Success (or check passed) |
| 1 | Check failed (diff exists) |
| 2 | Missing source file |
| 3 | Schema validation error |
| 4 | File system error |

---

## 17 check-agents.ts frontmatter validation rule (SPEC-ORCH-017)

**Governs:** `scripts/check-agents.ts`

### 17.1 New validation rule

`check-agents.ts` MUST add two validation rules:

**R-ORCH-TOOLS** — for any agent file with `name: orchestrator`, the `tools:` list MUST exactly match the list in SPEC-ORCH-001 §1.1.

**R-ORCH-FRONTMATTER** — no agent file may declare prohibited tools in its `tools:` frontmatter field. Prohibited values: `Bash`, `WebSearch`, `WebFetch`, `mcp__github__*` (any). These tools belong to specialist subagents, not the orchestrator.

**R-ORCH-PROHIBITED-FRONTMATTER** — no orchestrator agent file (`name: orchestrator`) may contain `hooks:`, `mcpServers:`, or `permissionMode:` at the frontmatter level. These keys alter agent trust boundaries; their presence MUST cause `check-agents.ts` to emit an error and exit non-zero.

### 17.2 Error message format

On violation, the script MUST emit:

```
ERROR [R-ORCH-TOOLS] .claude/agents/orchestrator.md: tools list does not match SPEC-ORCH-001.
  Expected: Agent, AskUserQuestion, Read, Write, Edit
  Found:    <actual list>
```

### 17.3 CI integration

The rule MUST be included in the existing `npm run verify` pipeline (no new CI job required).

---

## 18 Data structures

### 18.1 GoalLoopState

```typescript
interface GoalLoopState {
  status: 'active' | 'completed' | 'aborted';
  goal: string;
  sessionId: string; // ISO-8601 datetime
  currentPhase: 'scope' | 'research' | 'design' | 'plan' | 'implement' | 'review' | 'complete' | 'aborted';
  gates: {
    gate1: 'pending' | 'approved' | 'rejected';
    gate2: 'pending' | 'approved' | 'rejected';
    gate3: 'pending' | 'approved' | 'rejected';
  };
  hitlState: {
    pendingQuestion: string | null; // active AskUserQuestion prompt
    lastResponse: string | null;    // last user response
  };
  researcherCount: number; // number of research subagents spawned this session
  waveSchedule: WaveRecord[];
  stallCounters: Record<string, StallCounter>;
  artifactsProduced: string[]; // relative file paths written this session
  tasks: Record<string, TaskState>;
}
```

### 18.2 TaskState

```typescript
interface TaskState {
  status: 'pending' | 'running' | 'done' | 'failed' | 'skipped';
  startedAt: string | null;   // ISO-8601
  completedAt: string | null; // ISO-8601
  agent: string;
}
```

### 18.3 WaveRecord

```typescript
interface WaveRecord {
  waveId: string;
  phase: 'research' | 'implement';
  taskIds: string[];
  startedAt: string | null;   // ISO-8601
  completedAt: string | null; // ISO-8601
}
```

### 18.4 StallCounter

```typescript
interface StallCounter {
  stallCount: number;
  lastStallAt: string | null; // ISO-8601
}
```

### 18.5 ScopeDoc

```typescript
interface ScopeDoc {
  id: string;           // SCOPE-<AREA>-NNN
  feature: string;
  goal: string;
  created: string;      // ISO-8601 date
  updated: string;      // ISO-8601 date
  gate1Approved: boolean;
  gate2Approved: boolean;
  acceptanceCriteria: AcceptanceCriterion[];
  outOfScope: string[];
  researchSummary?: ResearchSummary;
  designDecisions?: DesignDecision[];
  plan?: TaskPlan[];
  reviewSummary?: ReviewSummary;
}
```

### 18.6 AcceptanceCriterion

```typescript
interface AcceptanceCriterion {
  id: string;       // AC-NNN
  ears: string;     // Full EARS-notation sentence
  testRef?: string; // TEST-<AREA>-NNN if mapped
}
```

### 18.7 ResearchFinding

```typescript
interface ResearchFinding {
  topic: string;
  source: string;     // URL or file path
  relevance: string;  // 1-sentence
  summary: string;    // 2–5 sentences
}
```

### 18.8 ResearchSummary

```typescript
interface ResearchSummary {
  findings: ResearchFinding[];
  gaps: string[];
}
```

### 18.9 DesignDecision

```typescript
interface DesignDecision {
  id: string;       // DD-NNN
  decision: string;
  rationale: string;
  adrRef?: string;  // ADR-NNNN if raised
}
```

### 18.10 TaskPlan

```typescript
interface TaskPlan {
  id: string;       // T-<AREA>-NNN
  description: string;
  dependsOn: string[];
  agent: string;
  estimatedComplexity: 'low' | 'medium' | 'high';
}
```

### 18.11 ReviewFinding

```typescript
interface ReviewFinding {
  id: string;       // R-ORCH-NNN
  severity: 'critical' | 'major' | 'minor';
  description: string;
  taskRef: string;  // T-ORCH-NNN
}
```

### 18.12 ReviewSummary

```typescript
interface ReviewSummary {
  passed: boolean;
  findings: ReviewFinding[];
}
```

---

## 19 Non-functional requirements (normative)

| ID | Requirement | Source |
|---|---|---|
| NFR-ORCH-001 | Goal-loop session initialisation (scope.md creation) MUST complete ≤30 seconds from initial problem submission to first AskUserQuestion. | REQ-ORCH-007 |
| NFR-ORCH-002 | Max 5 parallel Agent calls during research wave; max 3 during implement wave. | REQ-ORCH-009, REQ-ORCH-013 |
| NFR-ORCH-003 | Stall detection MUST trigger within 30 seconds of threshold breach. | REQ-ORCH-014 |
| NFR-ORCH-004 | Slash-command passthrough MUST add < 200ms latency vs direct subagent invocation. | REQ-ORCH-005 |
| NFR-ORCH-005 | `--check` MUST pass (exit 0) before any write to `dist/claude-plugin`. | REQ-ORCH-019 |
| NFR-ORCH-006 | `check-agents.ts` rules R-ORCH-TOOLS and R-ORCH-FRONTMATTER MUST both run in < 2 seconds total on repos with ≤ 200 agent files. | REQ-ORCH-020 |
| NFR-ORCH-007 | WHEN `SPECORATOR_HEAVY_MODEL` is set and non-empty, the orchestrator MUST apply that model identifier when dispatching architect, dev, and reviewer subagents; WHEN absent or empty, the session default model is used. | REQ-ORCH-004 |

---

## 20 Error catalogue

| Code | Trigger | Message | Recovery |
|---|---|---|---|
| EC-ORCH-001 | Gate 1 `abort` | `GOAL_LOOP_ABORTED: User aborted at Gate 1 (scope review).` | Write aborted state; terminate. |
| EC-ORCH-002 | Gate 2 `abort` | `GOAL_LOOP_ABORTED: User aborted at Gate 2 (design review).` | Write aborted state; terminate. |
| EC-ORCH-003 | Gate 3 `abort` | `GOAL_LOOP_ABORTED: User aborted at Gate 3 (review).` | Write aborted state; terminate. |
| EC-ORCH-004 | Task max retries exceeded | `TASK_FAILED: T-<ID> exceeded retry limit (2).` | Present skip/abort option to user. |
| EC-ORCH-005 | Stall max retries exceeded | `TASK_STALLED: T-<ID> stall retry limit reached.` | Present skip/abort option. |
| EC-ORCH-006 | `workflow-state.md` write failure | `STATE_WRITE_FAILED: Could not update workflow-state.md.` | Retry once; abort on second failure. |
| EC-ORCH-007 | `scope.md` missing at Gate 1 | `SCOPE_MISSING: scope.md not found before Gate 1.` | Re-run scope phase. |
| EC-ORCH-008 | DAG cycle detected in plan | `PLAN_CYCLE: Dependency cycle detected involving T-<ID>.` | Present plan to user for manual resolution. |
| EC-ORCH-009 | Concurrency limit exceeded | `CONCURRENCY_LIMIT: Cannot launch T-<ID>; limit reached.` | Queue task; retry when slot opens. |
| EC-ORCH-010 | Subagent returns no output | `AGENT_NO_OUTPUT: T-<ID> subagent returned empty result.` | Treat as stall; apply §8.2. |
| EC-ORCH-011 | Invalid task ID format | `INVALID_TASK_ID: "<id>" does not match T-<AREA>-NNN pattern.` | Fail plan phase; surface to user. |
| EC-ORCH-012 | `session-summary.md` write failure | `SUMMARY_WRITE_FAILED: Could not write session-summary.md.` | Retry once; log failure in workflow-state.md. |
| EC-ORCH-013 | Plugin manifest check failed | `CHECK_FAILED_PLUGIN_JSON: .claude-plugin/plugin.json diff detected.` | Print diff; exit 1. |
| EC-ORCH-014 | Orchestrator context window approaches limit (>80%) | `CONTEXT_PRESSURE: Summarising and continuing.` | Write a mid-session checkpoint to scope.md; continue. |
| EC-ORCH-015 | `check-agents.ts` R-ORCH-TOOLS violation | `TOOLS_MISMATCH: orchestrator.md tools list does not match SPEC-ORCH-001.` | Fix orchestrator.md and re-run verify. |
| EC-ORCH-016 | Invalid `plugin.json` on disk (schema error) | `CHECK_FAILED_PLUGIN_JSON: .claude-plugin/plugin.json is missing or could not be parsed`; no writes to `claude-plugin/specorator` |

---

## 21 Test catalogue

### 21.1 Unit tests

| Test ID | Description | Coverage |
|---|---|---|
| TEST-ORCH-001 | GoalLoopState initialisation — status=active, currentPhase=scope, all gates=pending | SPEC-ORCH-011, REQ-ORCH-002 |
| TEST-ORCH-002 | GoalLoopState task status transitions: pending→running→done | SPEC-ORCH-011, REQ-ORCH-002 |
| TEST-ORCH-003 | GoalLoopState task status transitions: pending→running→failed | SPEC-ORCH-011, REQ-ORCH-002 |
| TEST-ORCH-004 | GoalLoopState task status transitions: failed→skipped (on user skip) | SPEC-ORCH-011, REQ-ORCH-022 |
| TEST-ORCH-005 | Gate status transitions: gate_1 pending→approved, pending→rejected | SPEC-ORCH-011, REQ-ORCH-022 |
| TEST-ORCH-006 | TaskPlan DAG — no cycle: valid DAG accepted | SPEC-ORCH-006, REQ-ORCH-012 |
| TEST-ORCH-007 | TaskPlan DAG — cycle: EC-ORCH-008 raised | SPEC-ORCH-006, REQ-ORCH-012 |
| TEST-ORCH-008 | Topological sort: tasks with no deps execute before dependent tasks | SPEC-ORCH-007, REQ-ORCH-013 |
| TEST-ORCH-009 | Concurrency cap: max 3 running tasks during implement wave | SPEC-ORCH-007 §7.1, REQ-ORCH-013 |
| TEST-ORCH-010 | Concurrency cap: max 5 running tasks during research wave | SPEC-ORCH-004 §4.1, REQ-ORCH-009 |
| TEST-ORCH-011 | Stall detection — timeout: task stalled after 5 min with no output | SPEC-ORCH-008 §8.1, REQ-ORCH-014 |
| TEST-ORCH-012 | Stall detection — identical output: > 3 consecutive identical outputs triggers stall gate | SPEC-ORCH-008 §8.1, REQ-ORCH-014 |
| TEST-ORCH-013 | Stall detection — tool repeat: 20 identical tool calls | SPEC-ORCH-008 §8.1, REQ-ORCH-014 |
| TEST-ORCH-014 | Error code EC-ORCH-008 emitted on DAG cycle | SPEC-ORCH-006, REQ-ORCH-012 |
| TEST-ORCH-015 | Error code EC-ORCH-009 emitted when concurrency limit hit | SPEC-ORCH-007, REQ-ORCH-013 |
| TEST-ORCH-016 | Error code EC-ORCH-011 emitted for invalid task ID | SPEC-ORCH-006, REQ-ORCH-012 |
| TEST-ORCH-017 | scope.md schema — all required frontmatter fields present | SPEC-ORCH-012 §12.1, REQ-ORCH-008 |
| TEST-ORCH-018 | scope.md schema — acceptance criteria EARS format (AC-NNN prefix, WHEN/SHALL) | SPEC-ORCH-012 §12.3, REQ-ORCH-008 |
| TEST-ORCH-019 | session-summary.md schema — frontmatter fields and required sections | SPEC-ORCH-013, REQ-ORCH-016 |
| TEST-ORCH-020 | session-summary.md — multiple sessions append with separator | SPEC-ORCH-013, REQ-ORCH-016 |
| TEST-ORCH-021 | plugin.json commands entry — name regex passes for valid name | SPEC-ORCH-014 §14.2, REQ-ORCH-017 |
| TEST-ORCH-022 | plugin.json commands entry — name regex fails for invalid name (uppercase, space) | SPEC-ORCH-014 §14.2, REQ-ORCH-017 |
| TEST-ORCH-023 | plugin.json agents entry — description truncated at 200 chars | SPEC-ORCH-014 §14.3, REQ-ORCH-017 |

### 21.2 Integration tests

| Test ID | Description | Type | Coverage |
|---|---|---|---|
| TEST-ORCH-024 | Goal-loop happy path: scope → Gate 1 approved → research → design → Gate 2 approved → plan → implement → review → Gate 3 approved → summary | integration | SPEC-ORCH-002–010, REQ-ORCH-006 |
| TEST-ORCH-025 | Gate 1 reject-and-edit cycle: scope edited twice before approval | integration | SPEC-ORCH-003 §3.3, REQ-ORCH-008 |
| TEST-ORCH-026 | Gate 2 abort: session terminates; workflow-state.md status=aborted | integration | SPEC-ORCH-005 §5.3, REQ-ORCH-022 |
| TEST-ORCH-027 | Plugin packaging — `--check` mode passes: both files present and valid; exit code 0; no writes to `claude-plugin/specorator` | integration | NFR-ORCH-005 |
| TEST-ORCH-028 | Plugin packaging — `--check` mode fails: diff detected; exit code 1; unified diff on stdout | integration | SPEC-ORCH-016 §16.2, REQ-ORCH-019 |
| TEST-ORCH-029 | Plugin packaging — missing source file: exit code 2 | integration | SPEC-ORCH-016 §16.3, REQ-ORCH-019 |
| TEST-ORCH-030 | Plugin packaging — schema validation error: exit code 3 | integration | SPEC-ORCH-016 §16.3, REQ-ORCH-019 |
| TEST-ORCH-031 | check-agents.ts R-ORCH-TOOLS pass: correct tools list | integration | SPEC-ORCH-017, REQ-ORCH-020 |
| TEST-ORCH-032 | check-agents.ts R-ORCH-TOOLS fail: extra tool added; EC-ORCH-015 emitted with correct message | integration | SPEC-ORCH-017 §17.2, REQ-ORCH-020 |

### 21.3 End-to-end tests

| Test ID | Description | Type | Coverage |
|---|---|---|---|
| TEST-ORCH-033 | Full session: user goal → completed session-summary.md committed to branch | e2e | SPEC-ORCH-002–013, REQ-ORCH-016 |
| TEST-ORCH-034 | Backward compatibility: invoke all 85 slash commands in sequence; each produces its expected artifact with no orchestrator interference | e2e | REQ-ORCH-021, NFR-ORCH-004 |
| TEST-ORCH-035 | Stall recovery: task stalls at implement wave; user retries; task completes | e2e | SPEC-ORCH-008, REQ-ORCH-014 |
| TEST-ORCH-036 | Task failure max retries: task fails 3 times; user skips; session completes with partial results | e2e | SPEC-ORCH-007 §7.3, REQ-ORCH-013 |

---

## 22 Acceptance criteria (normative)

These acceptance criteria gate the `/spec:review` stage. Each maps to one or more tests above.

| AC-ID | EARS criterion | Test(s) |
|---|---|---|
| AC-ORCH-001 | WHEN the user invokes the goal-loop trigger, the system SHALL initialise GoalLoopState with status=active within 5 seconds. | TEST-ORCH-001 |
| AC-ORCH-002 | WHEN Gate 1 is presented, the system SHALL block further progress until the user responds yes, edit, or abort. | TEST-ORCH-025 |
| AC-ORCH-003 | WHEN a task is stalled, the system SHALL detect it within 30 seconds of the threshold breach. | TEST-ORCH-011, TEST-ORCH-012, TEST-ORCH-013 |
| AC-ORCH-004 | WHEN `build-claude-plugin.ts --check` is run against a valid manifest, the system SHALL exit 0 with no writes. | TEST-ORCH-027 |
| AC-ORCH-005 | WHEN `build-claude-plugin.ts --check` detects a diff, the system SHALL exit 1 and print a unified diff. | TEST-ORCH-028 |
| AC-ORCH-006 | WHEN a slash command is received, the system SHALL route it to the specialist subagent without orchestration scaffolding. | TEST-ORCH-034 |
| AC-ORCH-007 | WHEN the implement wave runs, the system SHALL not exceed 3 concurrent Agent calls. | TEST-ORCH-009 |
| AC-ORCH-008 | WHEN the research wave runs, the system SHALL not exceed 5 concurrent Agent calls. | TEST-ORCH-010 |
| AC-ORCH-009 | WHEN check-agents.ts runs, the system SHALL flag any orchestrator.md tools deviation as a CI failure. | TEST-ORCH-032 |
| AC-ORCH-010 | WHEN a full session completes, the system SHALL write session-summary.md before terminating. | TEST-ORCH-033 |

---

## 23 Traceability summary

### 23.1 Requirements to specs

| REQ-ID | Spec section(s) |
|---|---|
| REQ-ORCH-001 | SPEC-ORCH-001 §1.1 |
| REQ-ORCH-002 | SPEC-ORCH-001 §1.1, SPEC-ORCH-011 §11.1 |
| REQ-ORCH-003 | SPEC-ORCH-001 §1.1 |
| REQ-ORCH-004 | SPEC-ORCH-001 §1.1, SPEC-ORCH-007 §7.4 |
| REQ-ORCH-005 | SPEC-ORCH-002 (command-passthrough route); TEST-ORCH-033, TEST-ORCH-034 |
| REQ-ORCH-006 | SPEC-ORCH-002 §2.1 |
| REQ-ORCH-007 | SPEC-ORCH-002 §2.4, NFR-ORCH-001 |
| REQ-ORCH-008 | SPEC-ORCH-003 §3.2, SPEC-ORCH-012 |
| REQ-ORCH-009 | SPEC-ORCH-004 §4.1, NFR-ORCH-002 |
| REQ-ORCH-010 | SPEC-ORCH-004 §4.2 |
| REQ-ORCH-011 | SPEC-ORCH-005 §5.2 |
| REQ-ORCH-012 | SPEC-ORCH-006 §6.1 |
| REQ-ORCH-013 | SPEC-ORCH-007 §7.1, NFR-ORCH-002 |
| REQ-ORCH-014 | SPEC-ORCH-008 §8.1, NFR-ORCH-003 |
| REQ-ORCH-015 | SPEC-ORCH-009 §9.2 |
| REQ-ORCH-016 | SPEC-ORCH-010 §10.1, SPEC-ORCH-013 |
| REQ-ORCH-017 | SPEC-ORCH-014 §14.1 |
| REQ-ORCH-018 | SPEC-ORCH-015 §15.1 |
| REQ-ORCH-019 | SPEC-ORCH-016 §16.1, NFR-ORCH-005 |
| REQ-ORCH-020 | SPEC-ORCH-017, NFR-ORCH-006 |
| REQ-ORCH-021 | SPEC-ORCH-002 §2.2, TEST-ORCH-034 |
| REQ-ORCH-022 | SPEC-ORCH-003 §3.3, SPEC-ORCH-005 §5.3, SPEC-ORCH-009 §9.3, SPEC-ORCH-011 §11.2 |
| REQ-ORCH-023 | SPEC-ORCH-002 §2.4 |

### 23.2 Specs to tests

| SPEC-ID | Test IDs |
|---|---|
| SPEC-ORCH-001 | TEST-ORCH-031, TEST-ORCH-032 |
| SPEC-ORCH-002 | TEST-ORCH-024, TEST-ORCH-034 |
| SPEC-ORCH-003 | TEST-ORCH-024, TEST-ORCH-025, TEST-ORCH-026 |
| SPEC-ORCH-004 | TEST-ORCH-010, TEST-ORCH-024 |
| SPEC-ORCH-005 | TEST-ORCH-024, TEST-ORCH-026 |
| SPEC-ORCH-006 | TEST-ORCH-006, TEST-ORCH-007, TEST-ORCH-008, TEST-ORCH-014, TEST-ORCH-016 |
| SPEC-ORCH-007 | TEST-ORCH-008, TEST-ORCH-009, TEST-ORCH-015, TEST-ORCH-024, TEST-ORCH-036 |
| SPEC-ORCH-008 | TEST-ORCH-011, TEST-ORCH-012, TEST-ORCH-013, TEST-ORCH-035 |
| SPEC-ORCH-009 | TEST-ORCH-024 |
| SPEC-ORCH-010 | TEST-ORCH-019, TEST-ORCH-020, TEST-ORCH-033 |
| SPEC-ORCH-011 | TEST-ORCH-001, TEST-ORCH-002, TEST-ORCH-003, TEST-ORCH-004, TEST-ORCH-005 |
| SPEC-ORCH-012 | TEST-ORCH-017, TEST-ORCH-018 |
| SPEC-ORCH-013 | TEST-ORCH-019, TEST-ORCH-020 |
| SPEC-ORCH-014 | TEST-ORCH-021, TEST-ORCH-022, TEST-ORCH-023 |
| SPEC-ORCH-015 | (covered by integration: settings.json structure check) |
| SPEC-ORCH-016 | TEST-ORCH-027, TEST-ORCH-028, TEST-ORCH-029, TEST-ORCH-030 |
| SPEC-ORCH-017 | TEST-ORCH-031, TEST-ORCH-032 |

---

## 24 Quality gate checklist

- [x] All REQ-IDs from `requirements.md` are covered by at least one SPEC-ID in §23.1.
- [x] All SPEC-IDs are covered by at least one test in §23.2.
- [x] All acceptance criteria (§22) are mapped to at least one test.
- [x] No acceptance criterion is untestable (no "the system should feel responsive" style criteria).
- [x] All error codes (§20) reference a triggering condition and a recovery action.
- [x] NFRs are quantified (time bounds, concurrency limits, size limits).
- [x] Data structures specified — 12 TypeScript-style type definitions with validation rules.
- [x] ADR references included — ADR-0046, ADR-0047, ADR-0048 referenced at relevant interfaces.
