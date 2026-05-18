---
id: DESIGN-ORCH-001
title: Goal-oriented orchestrator plugin — Design
stage: design
feature: goal-oriented-orchestrator-plugin
status: accepted
owner: architect
collaborators:
  - ux-designer
  - ui-designer
  - architect
inputs:
  - PRD-ORCH-001
  - RESEARCH-ORCH-001
adrs:
  - ADR-0046
  - ADR-0047
  - ADR-0048
created: 2026-05-13
updated: 2026-05-13
---

# Design — Goal-oriented orchestrator plugin

## Context

Specorator's current command-chain-driven onboarding requires users to manually invoke 11 sequential slash commands before receiving value. The orchestrator agent exists today but is advisory-only — it cannot dispatch subagents, cannot update workflow state, and cannot enforce stage gates. This design promotes the orchestrator to full dispatch authority and introduces the goal-loop: a six-phase conductor that moves a user from a free-text problem statement or GitHub issue reference to a fully traceable, spec-driven resolution without any manual slash-command chaining.

The surface this design covers is a **conversational CLI tool** (Claude Code), not a visual application. Every "screen" is a turn in a chat conversation. UX here means: what the orchestrator says, when it says it, what options it offers, and how it recovers from failure. The medium is text; the interaction primitives are `AskUserQuestion` calls and orchestrator status messages.

## Goals (design-level)

- DG1: A first-time user who can describe their problem in plain English (or paste a GitHub issue number) should reach a confirmed, structured scope — with EARS acceptance criteria they have approved — within one conversation turn plus one explicit confirmation, without reading any documentation.
- DG2: Every HITL gate must present options that are skimmable in under 10 seconds; the user must never need to hold the full session context in their head to make a good decision at a gate.
- DG3: Every error or stall state must name the affected artifact or task, explain what went wrong in one sentence, and offer at least one forward path. "Something went wrong" is not a valid error message.
- DG4: A user who interrupted a session at any HITL gate must be able to resume from exactly that gate without re-running prior phases.
- DG5: All existing `/spec:*` slash commands remain discoverable and usable unchanged. The orchestrator is an accelerator, not a cage.

## Non-goals

- This design does not define visual styling, colours, or font choices. Those are the ui-designer's territory (Part B).
- This design does not specify data structures, file schemas, or service boundaries. Those are the architect's territory (Part C).
- This design does not introduce new requirements beyond those in `requirements.md`. Anything missing is escalated, not invented.
- This design does not cover the web product page, documentation site, or any non-CLI surface.
- This design does not cover async or PR-based approval flows; synchronous `AskUserQuestion` is the chosen gate pattern (NG3 in requirements.md).

---

## Part A — UX

### User flows

#### Flow A1 — Free-text problem statement entry (REQ-ORCH-006)

The user opens a Claude Code session with the Specorator plugin enabled. The orchestrator is the active session agent.

```mermaid
sequenceDiagram
    actor User
    participant Orch as Orchestrator
    participant Grill as grill skill

    User->>Orch: Types a free-text problem description (no slash prefix)
    Orch->>Orch: Detects: no slash prefix, no issue reference → scope phase
    Orch->>Orch: Writes workflow-state.md (phase: scope, status: in-progress)
    Orch->>Grill: Invokes grill skill with problem statement as seed
    Grill-->>Orch: Returns structured EARS acceptance criteria
    Orch->>Orch: Writes workflow-state.md (phase: scope, status: awaiting-hitl-1)
    Orch->>User: AskUserQuestion — Gate 1 (scope confirmation)
    User->>Orch: Responds: approve / edit / abort
    alt approve
        Orch->>Orch: Advances to research wave
    else edit
        Orch->>User: "Open specs/<slug>/scope.md and edit the criteria, then reply 'done' to continue."
        User->>Orch: Replies "done"
        Orch->>Orch: Re-reads edited criteria, re-presents Gate 1
    else abort
        Orch->>Orch: Writes workflow-state.md (phase: aborted)
        Orch->>User: "Session aborted. specs/<slug>/scope.md has been written for reference. No other artifacts were produced. To start fresh, describe your problem again."
    end
```

**Entry condition:** The orchestrator is the active session agent (via plugin `settings.json agent: orchestrator`) and the user's opening message is not prefixed by a slash command and does not contain a GitHub issue reference pattern.

**Exit condition:** User confirms scope (Gate 1 approved) or explicitly aborts.

---

#### Flow A2 — GitHub issue reference entry (REQ-ORCH-007)

```mermaid
sequenceDiagram
    actor User
    participant Orch as Orchestrator
    participant GH as GitHub (read)
    participant Grill as grill skill

    User->>Orch: Sends "#501" or a GitHub issue URL
    Orch->>Orch: Detects issue reference pattern
    Orch->>Orch: Status message: "Fetching issue #501..."
    Orch->>GH: Reads issue title and body
    GH-->>Orch: Returns title + body text
    Orch->>Orch: Status message: "Read issue #501: [title]. Starting scope phase."
    Orch->>Grill: Invokes grill skill with issue title + body as seed
    Grill-->>Orch: Returns structured EARS acceptance criteria
    Orch->>Orch: Writes workflow-state.md (phase: scope, status: awaiting-hitl-1)
    Orch->>User: AskUserQuestion — Gate 1 (scope confirmation, prefaced with issue title)
    User->>Orch: Responds: approve / edit / abort
```

**Notes:** The issue title is displayed at the top of Gate 1 to anchor the user's context. The flow after Gate 1 is identical to Flow A1.

---

#### Flow A3 — `/issue:tackle` entry (REQ-ORCH-023)

```mermaid
sequenceDiagram
    actor User
    participant Orch as Orchestrator

    User->>Orch: /issue:tackle #501
    Orch->>Orch: Normalises to: issue reference #501
    note over Orch: Identical to Flow A2 from this point
    Orch->>Orch: Reads issue title + body, invokes grill, presents Gate 1
```

**Notes:** `/issue:tackle` is treated as syntactic sugar for submitting an issue reference. No divergent path exists; this prevents two separate mental models for the same action.

---

#### Flow A4 — Research wave and design synthesis (REQ-ORCH-009, 010, 011)

This flow begins after Gate 1 is approved. The user does not interact until Gate 2; however, they receive progress messages so the session does not appear hung.

```mermaid
flowchart TD
    A([Gate 1 approved]) --> B[Orchestrator assesses scope surface area]
    B --> C{1–5 researcher\nsubagents needed?}
    C --> D[Status: 'Starting research wave with N analyst agents...']
    D --> E[Parallel Agent tool calls — N analysts dispatched]
    E --> F[Status: 'Research wave complete. Synthesising findings...']
    F --> G[Orchestrator de-duplicates and merges into research.md]
    G --> H[Status: 'Dispatching architect for design synthesis...']
    H --> I[Architect subagent produces design.md]
    I --> J[Orchestrator writes workflow-state.md — awaiting-hitl-2]
    J --> K[AskUserQuestion — Gate 2: design approval]
```

**Status messages (non-interactive, displayed inline):**

- `Starting research wave — dispatching [N] analyst agent(s)...` — shown immediately after Gate 1 approval, before any Agent tool call.
- `Research complete — [N] findings merged into research.md.` — shown after synthesis.
- `Producing design document (design.md)...` — shown while architect subagent runs.

These messages are not questions; they require no response. They exist to prevent the user from thinking the session has stalled during what can be a multi-minute autonomous phase.

---

#### Flow A5 — Plan phase (REQ-ORCH-012)

```mermaid
flowchart TD
    A([Gate 2 approved]) --> B[Status: 'Planning implementation — decomposing design into tasks...']
    B --> C[Planner subagent produces tasks.md with DAG edges]
    C --> D[Status: 'Plan complete — N tasks across M waves. Starting implementation.']
    D --> E[Implement waves — Flow A6]
```

**Notes:** The plan phase does not have its own HITL gate. The user sees the task count and wave count in the transition message. If a user wants to inspect `tasks.md` before implementation begins, they can open the file at any time — but the orchestrator does not pause to prompt them to do so. This is intentional: the design-approval gate (Gate 2) is the last affordable correction point for structural decisions; task-level changes are handled via the targeted-revision path at Gate 3.

---

#### Flow A6 — Implement waves (REQ-ORCH-013, REQ-ORCH-014)

```mermaid
flowchart TD
    A([Plan ready]) --> B[Compute topological wave schedule from tasks.md]
    B --> C[Status: 'Wave 1 of M — dispatching K task agents in parallel...']
    C --> D{All wave-1 tasks\ncomplete without stall?}
    D -- yes --> E[Status: 'Wave 1 complete. Advancing to wave 2 of M.']
    E --> F{More waves?}
    F -- yes --> C
    F -- no --> G[Flow A7: Review phase]
    D -- stall detected --> H[Stall gate — Flow A8]
    H --> I{User chose?}
    I -- retry --> C
    I -- skip --> E
    I -- abort --> J[Session summary with partial results]
```

**Status messages per wave:**

- `Wave [N] of [M] — running [K] task(s) in parallel worktrees...`
- `Wave [N] complete — [K] task(s) merged.`

---

#### Flow A7 — Review phase and Gate 3 (REQ-ORCH-015)

```mermaid
flowchart TD
    A([All implement waves complete]) --> B[Status: 'All implementation waves complete. Starting review...']
    B --> C[Reviewer + QA subagents validate against EARS criteria]
    C --> D[Orchestrator writes workflow-state.md — awaiting-hitl-3]
    D --> E[AskUserQuestion — Gate 3: review verdict]
    E --> F{User chose?}
    F -- accept --> G[Session summary — Flow A9]
    F -- targeted revision --> H[Status: 'Re-entering implementation for affected tasks...']
    H --> I[Implement waves — affected tasks only — Flow A6]
    I --> C
```

---

#### Flow A8 — Stall detection and escalation (REQ-ORCH-014)

```mermaid
flowchart TD
    A([Subagent stalled after 3 retries]) --> B[Orchestrator writes workflow-state.md — stall-detected]
    B --> C[AskUserQuestion — Stall gate]
    C --> D{User chose?}
    D -- retry --> E[Orchestrator retries task — resets counter]
    D -- skip --> F[Task marked deferred — continue to next wave]
    D -- abort --> G[Session summary with partial results written]
```

---

#### Flow A9 — Session completion (REQ-ORCH-016)

```mermaid
flowchart TD
    A([Gate 3 accepted]) --> B[Orchestrator writes session-summary.md]
    B --> C[Orchestrator updates workflow-state.md — complete]
    C --> D[Displays: 'Goal-loop complete. Summary written to specs/slug/session-summary.md.']
    D --> E[Lists artifact paths produced]
    E --> F([Session ends])
```

---

#### Flow A10 — Session resume (REQ-ORCH-022)

A user who re-opens a session that was interrupted at a HITL gate encounters this flow.

```mermaid
sequenceDiagram
    actor User
    participant Orch as Orchestrator

    User->>Orch: Opens Claude Code session (any message)
    Orch->>Orch: Reads workflow-state.md on startup
    Orch->>Orch: Detects: in-progress goal-loop, phase = [phase], status = awaiting-hitl-[N]
    Orch->>User: AskUserQuestion — Resume prompt
    User->>Orch: Responds: resume / restart / abandon
    alt resume
        Orch->>Orch: Replays HITL gate [N] with its original content
    else restart
        Orch->>Orch: Clears phase state, re-enters scope phase
    else abandon
        Orch->>User: "Goal-loop for [slug] abandoned. Partial artifacts remain in specs/[slug]/. Start fresh with a new problem statement."
    end
```

---

### Information architecture

The goal-loop does not introduce new top-level navigation for the user. All artifacts land in the existing `specs/<feature-slug>/` convention. The orchestrator is the single entry point; the six goal-loop phases are not separately addressable by the user — they are internal orchestrator states.

**Deep-link convention:** There is no URL-based deep-linking in a CLI context. Session resume is file-based: `workflow-state.md` is the bookmark. A user can direct-link to a specific gate by resuming a session; the orchestrator reads the saved state and replays the gate.

**Feature slug derivation:** The orchestrator derives the feature slug from the first noun phrase of the problem statement or from the GitHub issue number (e.g., `issue-501`). The user sees the slug in the Gate 1 confirmation message. If the slug conflicts with an existing `specs/` folder, the orchestrator appends a short hash suffix and notes this in the Gate 1 message.

**Artifact reachability map:**

| Artifact | Phase produced | Reachable by user |
|---|---|---|
| `specs/<slug>/scope.md` | Scope | Edit directly; orchestrator re-reads after user edits |
| `specs/<slug>/research.md` | Research wave | Read-only during session; inspect at any time |
| `specs/<slug>/design.md` | Design synthesis | Edit directly at Gate 2; orchestrator re-reads |
| `specs/<slug>/tasks.md` | Plan | Read-only during session |
| `specs/<slug>/session-summary.md` | Review (on accept) | Read-only; the primary handoff artifact |
| `specs/<slug>/workflow-state.md` | All phases (orchestrator-owned) | Read only; do not edit manually during a session |

---

### HITL gate designs

All gate prompts follow a consistent structure:

1. **One-line context anchor** — names the feature slug and current phase so the user knows where they are.
2. **Structured content block** — the information the user must evaluate (criteria list, design summary, or verdict table).
3. **Explicit options** — each option has a label and a one-sentence description of what happens next.
4. **Escape hatch** — every gate offers an abort or abandon path so the user never feels trapped.

---

#### Gate 1 — Scope confirmation (REQ-ORCH-008)

Presented after the grill skill completes EARS extraction. The user must be able to evaluate this in under 10 seconds for a well-scoped problem (≤5 criteria).

**Trigger:** grill skill returns structured criteria. Orchestrator writes `workflow-state.md` before displaying.

**Prompt structure:**

```
Goal-loop · [feature-slug] · Scope confirmation

Issue: [issue title if from GitHub issue, else omitted]

I extracted the following acceptance criteria from your description.
Review each one — if anything is wrong or missing, choose "Edit" below.

ACCEPTANCE CRITERIA
───────────────────
1. [EARS criterion 1]
2. [EARS criterion 2]
3. [EARS criterion 3]
...

What would you like to do?

  A  Approve — looks right. Start the research phase.
  E  Edit — open specs/[slug]/scope.md, make changes, reply "done".
  X  Abort — stop here. No further artifacts will be written.
```

**Option definitions:**

| Label | Option | What happens next |
|---|---|---|
| A | Approve | Orchestrator advances to research wave. Status message confirms: "Scope approved. Starting research wave." |
| E | Edit | Orchestrator outputs the file path to `specs/<slug>/scope.md` and waits. On "done", orchestrator re-reads the file, re-extracts criteria, and re-presents Gate 1. |
| X | Abort | Orchestrator outputs: "Session aborted. scope.md has been written to specs/[slug]/scope.md for reference. No other artifacts were produced." Session ends. |

**Design rationale:** The criteria are presented as a flat numbered list rather than a rich table to keep the gate skimmable. The edit path is file-based, not in-chat, because in-chat editing of structured data (EARS clauses) has high error rates and breaks the artifact-as-memory model.

---

#### Gate 2 — Design approval (REQ-ORCH-011)

Presented after the architect subagent produces `design.md`. This is the last affordable correction point before implementation begins.

**Trigger:** Architect subagent returns; `design.md` is written. Orchestrator writes `workflow-state.md` before displaying.

**Prompt structure:**

```
Goal-loop · [feature-slug] · Design approval

The architect has produced a design document (specs/[slug]/design.md).
Here is the inline summary — the full document is available at that path.

DESIGN SUMMARY
──────────────
Architecture decisions:
  · [Decision 1 — one sentence]
  · [Decision 2 — one sentence]
  · [Decision 3 — one sentence]

Key components:
  · [Component 1 — one sentence role]
  · [Component 2 — one sentence role]

Risks flagged:
  · [Risk 1 — one sentence]
  · [Risk 2 — one sentence]

What would you like to do?

  A  Approve — proceed to planning and implementation.
  E  Edit — open specs/[slug]/design.md, make changes, reply "done".
  R  Reject — provide a reason and I will restart the research phase with your feedback.
```

**Option definitions:**

| Label | Option | What happens next |
|---|---|---|
| A | Approve | Orchestrator advances to plan phase. Status: "Design approved. Decomposing into implementation tasks." |
| E | Edit | Orchestrator outputs path to `design.md` and waits. On "done", orchestrator re-reads and re-presents Gate 2 with the updated summary. |
| R | Reject | Orchestrator asks: "Briefly describe what is wrong with this design." User replies with free text. Orchestrator records the rejection reason in `workflow-state.md` and re-enters the research phase with the rejection as additional context. Status: "Returning to research phase with your feedback." |

**Design rationale:** The summary is rendered in three fixed sections (decisions, components, risks) because these are the three categories a developer needs to validate before approving implementation. Unrestricted summaries would vary in structure and be harder to scan. The reject path explicitly captures a reason to prevent the research phase from reproducing the same design.

---

#### Gate 3 — Review verdict (REQ-ORCH-015)

Presented after reviewer and QA subagents validate implementation output against the EARS acceptance criteria.

**Trigger:** All implement waves complete; reviewer + QA subagents return verdict. Orchestrator writes `workflow-state.md` before displaying.

**Prompt structure:**

```
Goal-loop · [feature-slug] · Review verdict

Implementation is complete. The reviewer has validated each acceptance criterion.

ACCEPTANCE CRITERIA — REVIEW RESULTS
──────────────────────────────────────
1. [Criterion text]             PASS   [one-line evidence]
2. [Criterion text]             PASS   [one-line evidence]
3. [Criterion text]             FAIL   [one-line explanation of gap]
4. [Criterion text]             PASS   [one-line evidence]

Overall: [N] passed, [M] failed.

What would you like to do?

  A  Accept — write session summary and close this goal-loop.
  T  Targeted revision — specify which criterion to fix; I will re-run only the affected tasks.
```

**Option definitions:**

| Label | Option | What happens next |
|---|---|---|
| A | Accept | Orchestrator produces `session-summary.md`, updates `workflow-state.md` to `complete`, displays artifact list. |
| T | Targeted revision | Orchestrator asks: "Which criterion number(s) need revision, and what should change?" User replies. Orchestrator re-enters implement waves for affected tasks only, with reviewer findings attached as context. |

**Targeted revision follow-up prompt:**

```
Which criterion number(s) should be revised? You can name multiple (e.g., "3" or "2, 3").
Optionally describe what the correct behaviour should be:
```

**Design rationale:** Showing pass/fail per criterion with evidence lets the user make a targeted decision rather than a binary accept/reject. The targeted revision path re-runs only affected tasks to avoid discarding work on passing criteria. All-fail outcomes still offer the accept path — the user may decide partial results are sufficient for their purposes.

---

#### Stall gate — Subagent stall escalation (REQ-ORCH-014)

Presented when a subagent has completed three consecutive retry iterations without producing progress.

**Trigger:** Stall counter reaches 3 for a given task. Orchestrator writes `workflow-state.md` (stall noted) before displaying.

**Prompt structure:**

```
Goal-loop · [feature-slug] · Task stalled

Task [T-ORCH-NNN] in wave [N] has not made progress after 3 attempts.

TASK DETAILS
────────────
Task:    [task title]
Phase:   Implement wave [N]
Retries: 3

Last agent output (summarised):
  [2–4 sentence summary of what the subagent reported or attempted]

What would you like to do?

  R  Retry — dispatch the agent again for this task.
  S  Skip — mark this task as deferred and continue with the remaining waves.
       Note: tasks that depend on this one will also be deferred.
  X  Abort session — stop all implementation. A partial session summary will be written
       listing completed tasks, deferred tasks, and the reason for stopping.
```

**Option definitions:**

| Label | Option | What happens next |
|---|---|---|
| R | Retry | Orchestrator resets the stall counter for this task and dispatches the subagent again. If stall recurs, gate is presented again. |
| S | Skip | Task and all dependent tasks are marked `deferred` in `workflow-state.md`. Orchestrator continues with remaining independent waves. Deferred tasks appear in `session-summary.md` under "Open follow-ups." |
| X | Abort session | Orchestrator writes partial `session-summary.md` with completed tasks, deferred tasks, and stop reason. `workflow-state.md` is updated to `aborted`. Orchestrator outputs: "Session aborted. Partial session summary written to specs/[slug]/session-summary.md." |

**Design rationale:** The "Skip" option explicitly names the cascade effect (dependent tasks are also deferred) because a user who does not understand DAG dependencies may skip a foundational task and then wonder why later tasks were not run. Surfacing this in the option description prevents confusion.

---

#### Resume prompt (REQ-ORCH-022)

Presented when the orchestrator detects an in-progress goal-loop on session start.

**Prompt structure:**

```
Goal-loop · [feature-slug] · Session found

I found an in-progress goal-loop session for "[feature-slug]".
It was interrupted at: [phase name] (Gate [N] pending your decision).

Last saved: [timestamp from workflow-state.md]
Artifacts produced so far: [comma-separated list]

What would you like to do?

  C  Continue — resume from Gate [N] with the previously extracted content.
  R  Restart — discard this session's state and start the scope phase again.
  A  Abandon — leave the partial artifacts in specs/[slug]/ and start a new session with a different problem.
```

**Option definitions:**

| Label | Option | What happens next |
|---|---|---|
| C | Continue | Orchestrator replays Gate N with its original content from `workflow-state.md`. The user sees the gate as if the session never interrupted. |
| R | Restart | Orchestrator clears the phase state in `workflow-state.md` (preserves artifact files) and re-enters the scope phase. |
| A | Abandon | Orchestrator marks the session abandoned in `workflow-state.md`. Outputs the paths of any artifacts that were written. Accepts a new problem statement immediately. |

---

### Empty / loading / error states

In a CLI conversational context, "empty", "loading", and "error" states are inline orchestrator messages — not visual components. Each state must name what is happening, why it matters to the user, and what the user can do.

---

#### Empty states

**No problem statement detected (on session open)**

Shown when the user's opening message is not recognisable as a problem statement, slash command, or issue reference.

```
Welcome to Specorator.

To start a goal-loop session, describe your problem or paste a GitHub issue reference.

  Examples:
    "Add rate limiting to the API gateway"
    "#501"
    "https://github.com/org/repo/issues/501"

Or use any /spec:* command directly if you prefer manual control.
```

**No in-progress session detected (on attempted resume)**

Shown when the user types "resume" or similar but there is no `workflow-state.md` with an in-progress goal-loop.

```
No in-progress goal-loop session found for this repository.

To start a new session, describe your problem or paste a GitHub issue reference.
```

**Research wave returns no findings**

Shown after the research wave if all analyst subagents return empty or unusable output.

```
Goal-loop · [feature-slug] · Research returned no findings

The research wave completed but produced no usable findings. This can happen when
the problem scope is very narrow or the analysts' questions were too broad to answer
from available context.

Proceeding to design synthesis with the scope criteria only.
If the resulting design.md is not adequate, use the Reject option at Gate 2
to provide additional context for a second research pass.
```

Design proceeds; the user is not blocked but is warned.

---

#### Loading / progress states

These are inline status messages displayed synchronously as the orchestrator advances between phases. They are not interactive.

| Phase transition | Message displayed |
|---|---|
| Gate 1 approved → research | `Scope confirmed. Starting research wave — dispatching [N] analyst agent(s)...` |
| Research complete → synthesis | `Research complete — [N] finding(s) merged into research.md. Producing design document...` |
| Gate 2 approved → plan | `Design approved. Decomposing into implementation tasks...` |
| Plan complete → implement wave 1 | `Plan ready — [N] tasks across [M] wave(s). Starting wave 1...` |
| Wave N complete → wave N+1 | `Wave [N] complete — [K] task(s) merged. Advancing to wave [N+1] of [M]...` |
| Final wave complete → review | `All [M] waves complete. Starting review...` |
| Review complete → Gate 3 | `Review complete. Presenting verdict.` |
| Gate 3 accepted → summary | `Writing session summary...` |
| Summary written → done | `Goal-loop complete. Artifacts written to specs/[slug]/.` |

---

#### Error states

**Precondition check failure — missing artifact (REQ-ORCH-003)**

Shown when the orchestrator's pre-flight check finds a required predecessor artifact absent or empty before dispatching a subagent.

```
Goal-loop · [feature-slug] · Missing prerequisite

Cannot advance to the [phase] phase because [artifact-filename] is absent or empty.

Expected path: specs/[slug]/[artifact-filename]

Options:
  · If you edited this file and it should exist, reply "check again" and I will retry.
  · If you want to abort this session, reply "abort".
```

**Specific wording by artifact:**

| Missing artifact | Message extension |
|---|---|
| `scope.md` | "The scope document is missing. This usually means the scope phase was not completed. Reply 'restart scope' to re-run it." |
| `research.md` | "The research document is missing. Reply 'restart research' to re-run the research wave." |
| `design.md` | "The design document is missing. Reply 'restart design' to re-run design synthesis." |
| `tasks.md` | "The task plan is missing. Reply 'restart plan' to re-run the plan phase." |

**Issue fetch failure (REQ-ORCH-007)**

Shown when the orchestrator cannot read the GitHub issue body.

```
Goal-loop · Could not fetch issue

Could not read GitHub issue [#NNN or URL].

Possible reasons:
  · The issue number does not exist in this repository.
  · The repository is private and the session does not have read access.
  · The GitHub API is unavailable.

Options:
  · Paste the issue title and description as free text and I will use that as the scope context.
  · Check the issue reference and reply with the corrected number.
  · Reply "abort" to stop.
```

**Grill skill extraction failure**

Shown when the grill skill cannot extract structured EARS criteria from the problem statement.

```
Goal-loop · [feature-slug] · Scope extraction incomplete

I was not able to extract clear acceptance criteria from your description.
This usually means the problem statement is too broad or contains conflicting goals.

I have saved what I could extract to specs/[slug]/scope.md (possibly partial).

Options:
  · Open that file, add or clarify the acceptance criteria, then reply "done".
  · Reply with a narrower problem description and I will try again.
  · Reply "abort" to stop.
```

**Wave execution failure — subagent returns error**

Shown when a subagent in an implement wave returns an explicit error (as distinct from a stall).

```
Goal-loop · [feature-slug] · Task failed

Task [T-ORCH-NNN] in wave [N] returned an error.

Task:  [task title]
Error: [one-sentence description of what the subagent reported]

Options:
  · Reply "retry" to dispatch this task again.
  · Reply "skip" to mark this task deferred and continue.
  · Reply "abort" to stop the session and write a partial summary.
```

**Session state corrupted or unreadable**

Shown when `workflow-state.md` exists but cannot be parsed (e.g., manually edited and broken).

```
Goal-loop · Session state unreadable

I found a workflow-state.md at specs/[slug]/workflow-state.md but could not parse it.

To recover:
  · If you want to restart this goal-loop from scratch, reply "restart".
  · If you believe the file is valid, reply "check again".
  · To abandon this session entirely, reply "abandon". Artifact files in specs/[slug]/ will remain.
```

---

### Accessibility considerations

In a CLI conversational context, accessibility means: language clarity, progressive disclosure, discoverability of options, and recovery paths. The WCAG visual conformance model does not apply here; the principles behind it do.

**Language clarity**

- All orchestrator messages use plain English at a reading level accessible to a mid-career developer unfamiliar with Specorator's terminology.
- EARS notation is not explained at every gate. Gate 1 presents criteria as a numbered list without labelling them "EARS criteria" — a user does not need to know the term to evaluate whether the list captures their intent.
- Jargon in error messages is avoided. "The architect subagent" is written as "the design document generator" in error copy where the subagent identity is irrelevant to the recovery action.
- All technical terms that a user must act on (file paths, task IDs) are presented on their own line, not embedded in a sentence, so they are easy to copy.

**Option discoverability**

- Every `AskUserQuestion` gate lists all available options explicitly. There are no hidden commands.
- Option labels use single uppercase letters (A, E, R, X, T, S, C) that are easy to type. The full option word follows so the label is always intelligible without memorisation.
- The abort/abandon path is always the last option so it does not accidentally attract the user's attention before they read the other options.

**Progressive disclosure**

- The resume prompt shows only the phase name and gate number, not the full gate content, until the user chooses "Continue." This prevents information overload when a user opens a session without knowing it has in-progress state.
- The design summary at Gate 2 is capped at three sections (decisions, components, risks) and a maximum of five bullets per section. The user is explicitly directed to the file path for the full document.
- The stall gate shows a "summarised" last output, not a full transcript. Long transcripts would bury the recovery options.

**Recovery path completeness**

Every error state provides at least one explicit forward path. No state leaves the user with only a description of what went wrong. Specifically:

- Every error that names a file path also names the action the user can take on that file.
- Every fetch or network error offers a paste-as-text fallback so the user is never blocked by an unavailable external resource.
- Every gate offers an abort/abandon option so the user can always exit cleanly.

**Keyboard / interaction model**

Because this is a CLI chat interface, "keyboard navigation" means: the user types their response and presses Enter. There are no tab-stops, focus traps, or pointer interactions. The design ensures:

- Option labels (A, E, R, X, T, S, C) are single characters so the user never needs to type a long string to select an option.
- When the user must provide free text (targeted revision reason, rejection reason), the prompt clearly states that free text is expected. It does not present a structured option list for those responses.
- All confirmations that require the user to open a file and return to the chat explicitly state the trigger phrase to continue (e.g., "reply 'done'"). The user is never left wondering what to type to resume.

**Screen-reader parity**

Claude Code's CLI output is plain text rendered in a terminal. There are no icon-only buttons, no images, and no non-text content requiring `aria-label`. The ASCII separator lines (`───────────────────`) used for visual grouping in gate prompts are decorative and acceptable in this medium; they are not structural elements. If a screen reader reads them aloud, the content remains fully intelligible without them.

---

### Requirements coverage — Part A

| REQ ID | Requirement summary | Addressed in Part A |
|---|---|---|
| REQ-ORCH-006 | Goal-loop entry from free-text problem statement | Flow A1 |
| REQ-ORCH-007 | Goal-loop entry from GitHub issue reference | Flow A2; error state: issue fetch failure |
| REQ-ORCH-008 | Scope phase: EARS extraction and Gate 1 HITL | Gate 1 design; Flow A1/A2 |
| REQ-ORCH-009 | Research wave: parallel analyst dispatch | Flow A4 status messages |
| REQ-ORCH-010 | Research wave: de-duplicated synthesis | Flow A4 status messages |
| REQ-ORCH-011 | Design synthesis: Gate 2 HITL | Gate 2 design; Flow A4/A5 |
| REQ-ORCH-012 | Plan phase: tasks.md with DAG edges | Flow A5; plan transition message |
| REQ-ORCH-013 | Implement waves: parallel wave dispatch | Flow A6 status messages |
| REQ-ORCH-014 | Stall detection: escalation after 3 retries | Stall gate design; Flow A8 |
| REQ-ORCH-015 | Review phase: Gate 3 HITL | Gate 3 design; Flow A7 |
| REQ-ORCH-016 | Session summary on loop completion | Flow A9 |
| REQ-ORCH-022 | workflow-state.md written before every AskUserQuestion | Noted at each gate trigger condition |
| REQ-ORCH-023 | /issue:tackle absorbed as orchestrator entry mode | Flow A3 |
| REQ-ORCH-003 | Pre-flight precondition check | Error state: missing artifact |

**Requirements not in Part A scope (covered by Part B or Part C):**

| REQ ID | Part |
|---|---|
| REQ-ORCH-001 | Part C (architect) — Agent tool dispatch mechanism |
| REQ-ORCH-002 | Part C — workflow-state.md ownership |
| REQ-ORCH-004 | Part C — model selection |
| REQ-ORCH-005 | Part C — slash command backward compatibility |
| REQ-ORCH-017 | Part C — plugin manifest |
| REQ-ORCH-018 | Part C — settings.json |
| REQ-ORCH-019 | Part C — build pipeline |
| REQ-ORCH-020 | Part C — agent frontmatter validation |
| REQ-ORCH-021 | Part C — non-plugin-user compatibility |

---

## Part B — UI

### Key screens / states

In a CLI conversational context, a "screen" is a distinct orchestrator output state that the user encounters during a goal-loop session. Each state is triggered by a specific system event and follows a defined content pattern. Twelve states cover the full session lifecycle.

| State | Trigger | Purpose | Content pattern |
|---|---|---|---|
| Welcome | Session opens; no in-progress session detected; first message is not a recognisable problem statement or command | Orient a new user. | Plain text: welcome line, two examples of valid input, mention of `/spec:*` fallback. No separator line. |
| Gate 1 — Scope confirmation | grill skill returns structured EARS criteria. `workflow-state.md` written first. | User approves, edits, or aborts the extracted scope before any autonomous work begins. | Gate header → numbered criteria list (ACCEPT CRITERIA block) → option list (A / E / X). |
| Progress — research wave | Gate 1 approved. | Prevent the user from thinking the session has stalled during autonomous analyst dispatch. | Single status line with `→` prefix, phase label, count of agents dispatched. No interaction expected. |
| Progress — design synthesis | Research wave complete and merged. | Signal transition from research to design. | Single status line with `→` prefix and artifact name. |
| Gate 2 — Design approval | Architect subagent writes `design.md`. `workflow-state.md` written first. | User approves, edits, or rejects the design before implementation begins. | Gate header → three-section DESIGN SUMMARY block (decisions · components · risks) → option list (A / E / R). File path shown in code span. |
| Progress — plan phase | Gate 2 approved. | Signal decomposition is running. | Single status line with task and wave counts. |
| Progress — implement wave N | Each wave starts. | Confirm parallel execution is underway; prevent perceived stall during multi-minute waves. | Status line: wave N of M, task count, "in parallel worktrees". |
| Stall gate | Stall counter reaches 3 for a given task. `workflow-state.md` written first. | Surface a stuck task and give the user explicit control before any further retry. | Gate header → TASK DETAILS block (task ID, phase, retry count, summarised last output) → option list (R / S / X). |
| Gate 3 — Review verdict | Reviewer and QA subagents return. `workflow-state.md` written first. | User accepts results or requests targeted revision of specific failing criteria. | Gate header → ACCEPTANCE CRITERIA — REVIEW RESULTS table (criterion · PASS/FAIL · one-line evidence) → overall tally → option list (A / T). |
| Session summary | Gate 3 accepted; `session-summary.md` written; `workflow-state.md` updated to `complete`. | Close the loop; give the user paths to all produced artifacts. | Single confirmation line → bulleted artifact list in code spans. |
| Resume prompt | Session opens; `workflow-state.md` exists with an in-progress goal-loop. | Let the user resume, restart, or abandon without re-running prior phases. | Gate header → interrupted-at line → last-saved timestamp → comma-separated artifact list → option list (C / R / A). |
| Error state | Various: missing artifact, issue fetch failure, grill failure, wave execution error, corrupted session state. | Name what failed, explain in one sentence, offer at least one forward path. | Gate header (naming the error type) → one-sentence cause → labeled forward-path options as middle-dot bullets. |

---

### Components

In a CLI context, "components" are repeatable output patterns — formatted text blocks that appear across multiple states. Six patterns cover the full goal-loop surface.

#### 1. Progress banner

Used for all non-interactive status messages between phases. The user must not reply to a progress banner.

Format:

```
→ [phase-label] <plain-English description>
```

Rules:
- Prefix is `→` (U+2192) followed by a single space, then the phase label in square brackets, then a space, then the message.
- The phase label uses the tokens defined in the Tokens section below.
- The message is one sentence, present continuous tense, ending with `...` when work is still running, or a period when the step is complete.
- No separator line before or after a progress banner. It is inline with the conversation flow.
- Never begins with "I" — write "Fetching issue #501..." not "I am fetching issue #501...".

Example (research wave start):

```
→ [research-wave] Dispatching 3 analyst agent(s)...
```

Example (research complete):

```
→ [research-wave] 3 finding(s) merged into `specs/auth-rework/research.md`.
```

#### 2. Gate header

Used to open every AskUserQuestion gate call and every stall or error state that requires a user decision. The gate header visually separates the interactive state from the preceding progress stream.

Format:

```
Goal-loop · [feature-slug] · [Gate name]
```

Rules:
- The full line is the first line of the gate block. No blank line before it within the AskUserQuestion call.
- `Goal-loop` is literal, sentence-case. `·` (middle dot, U+00B7) is the separator; one space on each side.
- `[feature-slug]` is the derived slug in kebab-case, not in code span — it is display text.
- `[Gate name]` is the human-readable gate name in sentence case, followed by nothing (no period, no colon).
- On the line immediately following the gate header, print an ASCII separator: `───────────────────` (em-dash-style box-drawing characters). This is the only separator style used; do not use `---` or blank lines as visual separators within gate blocks.

Example:

```
Goal-loop · auth-rework · Scope confirmation
───────────────────
```

This separator is the same character used in the UX Part A gate sketches; it is consistent with the existing convention established there.

#### 3. Criteria list

Used inside Gate 1 (scope confirmation) to present EARS acceptance criteria for user review.

Format:

```
ACCEPTANCE CRITERIA
───────────────────
1. [EARS criterion text — full sentence as produced by the grill skill]
2. [EARS criterion text]
3. [EARS criterion text]
```

Rules:
- The block heading `ACCEPTANCE CRITERIA` is all-caps (consistent with the other block headings in Part A gate sketches: `TASK DETAILS`, `DESIGN SUMMARY`). No colon.
- Followed immediately by a separator line (same style as the gate header separator).
- Criteria are numbered, not bulleted. Numbers are flush-left.
- Each criterion is one line. If a criterion wraps in the terminal, the continuation is indented two spaces to align under the first character of the criterion text. Do not truncate long criteria.
- EARS pattern type (Ubiquitous, Event-driven, etc.) is not shown to the user. The user evaluates the criterion text, not the pattern label. Pattern metadata lives in `scope.md`.
- No trailing punctuation is added to criteria; they are presented as the grill skill produced them.

#### 4. Pass/fail verdict table

Used inside Gate 3 (review verdict) to show criterion-by-criterion review results. This is the primary decision support for the most consequential gate.

Format:

```
ACCEPTANCE CRITERIA — REVIEW RESULTS
──────────────────────────────────────
1. [Criterion text, truncated at 52 chars if needed]     PASS   [one-line evidence]
2. [Criterion text]                                      PASS   [one-line evidence]
3. [Criterion text]                                      FAIL   [one-line gap description]
4. [Criterion text]                                      PASS   [one-line evidence]

Overall: [N] passed, [M] failed.
```

Rules:
- The block heading and separator follow the same convention as the criteria list.
- `PASS` and `FAIL` are all-caps, fixed-width column (6 chars including trailing space). Align the evidence column after the verdict.
- Criterion text is left-aligned, padded to a fixed width. If the full criterion text would make the row exceed 100 characters, truncate with `...` at 52 characters. The full text is always in `scope.md`.
- Evidence is plain text, maximum one line. Do not wrap evidence; truncate at 60 characters with `...` if the reviewer returned more.
- The `Overall` tally line is separated from the table by one blank line.
- PASS/FAIL is never indicated by color or symbol only — the words `PASS` and `FAIL` are always spelled out. This ensures accessibility in monochrome and screen-reader contexts.

#### 5. Artifact link

Used when the orchestrator references a file produced or consumed during the session. File paths are always shown in code spans and relative to the repository root.

Format: `` `specs/<feature-slug>/<artifact-filename>` ``

Rules:
- Always relative to repository root. Never absolute.
- Always in a code span (backtick-delimited in Markdown; rendered as monospace in Claude Code output).
- When listing multiple artifacts (e.g., in the session summary or session resume prompt), use a bullet list where each bullet contains exactly one code span.
- When a file path appears inside a sentence, it remains in a code span but is not put on its own line.
- Never use a trailing slash for directory references; always name the specific file.

Example (in session summary):

```
Artifacts produced:
  · `specs/auth-rework/scope.md`
  · `specs/auth-rework/research.md`
  · `specs/auth-rework/design.md`
  · `specs/auth-rework/tasks.md`
  · `specs/auth-rework/session-summary.md`
```

#### 6. Option labels

Used in every AskUserQuestion gate call. Options are the only interactive elements in a goal-loop session.

Format:

```
  [LETTER]  [Option word] — [one-sentence description of what happens next]
```

Rules:
- Two spaces before the letter, two spaces after, then the option word in sentence case, then an em-dash (` — `), then the consequence.
- Letters are single uppercase characters. The letter mnemonically matches the option word where possible (A = Approve, E = Edit, R = Reject/Retry, X = Abort, T = Targeted revision, S = Skip, C = Continue).
- Option words are 1–5 words, imperative mood: `Approve`, `Edit`, `Reject`, `Retry`, `Skip`, `Abort session`, `Targeted revision`, `Continue`, `Restart`, `Abandon`.
- The consequence is one sentence, plain English, no jargon. It describes what the orchestrator will do next, not what the user should do.
- The abort/abandon/abort-session option is always last in the list.
- No period at the end of the consequence line.
- Inline notes (e.g., the cascade warning for the Skip option at the stall gate) appear indented under the consequence on the next line, prefixed with `     ` (five spaces to align under the consequence text).

---

### Tokens

In a CLI conversational context, tokens are formatting conventions — the rules for when and how to use Markdown emphasis, separators, prefixes, and path notation. These conventions are derived from examining existing SKILL.md files and agent definitions in the codebase, then extended only where the goal-loop surface requires something not yet defined.

#### Emphasis conventions

| Need | Convention | Rationale |
|---|---|---|
| File path or command in running text | `` `code span` `` | Consistent with all existing SKILL.md files and agent definitions. |
| Block heading inside a gate or error state | `ALL-CAPS PLAIN TEXT` (no Markdown bold) | All-caps headings are used in Part A gate sketches (`ACCEPTANCE CRITERIA`, `DESIGN SUMMARY`, `TASK DETAILS`). They render clearly in both Markdown and plain-text terminal output. |
| Inline emphasis of a key term or decision | `**bold**` | Used sparingly: only for a term the user must act on (e.g., the task ID in a stall gate). Not used for decoration. |
| Phase names in prose | `[phase-label]` in square brackets | Matches the phase label token style (see below). |
| Italic | Not used | Italic rendering is inconsistent across terminal emulators. The brand voice is direct; italics add no value here. |

#### Separator style

A single separator style is used throughout:

```
───────────────────
```

This is the box-drawing character U+2500 (`─`), repeated. Length is 19 characters for the gate-header separator; length matches the heading width for content-block separators. This style is established in Part A gate sketches and is consistent with the existing tool-output convention in this codebase (e.g., the orchestrator agent's plain-text output block, the grill skill's output pattern). It renders cleanly as ASCII in all terminal emulators and is read aloud by screen readers as a series of dashes, which does not obscure content.

`---` (Markdown horizontal rule) is not used inside gate blocks. It is valid in section breaks of Markdown documents (e.g., this design.md) but would conflict with Claude Code's Markdown rendering when embedded in conversational output.

Blank lines are used as paragraph separators within a gate block (e.g., between the header block and the option list, between the verdict table and the overall tally). They are not used as visual dividers.

No emoji prefixes. The Specorator brand uses zero emoji anywhere in its product page or documentation, and this convention extends to CLI output.

#### Status line prefix

All progress banners begin with `→` (U+2192) followed by a single space and the phase label. This character is used throughout the Specorator brand as the standard "next" or "advancing" indicator (SKILL.md files, the design system README). It is the only prefix used for progress banners.

Error and forward-path option bullets use `·` (middle dot, U+00B7) as the bullet character. This is consistent with the existing brand convention for meta-item separation and option lists outside AskUserQuestion gates (e.g., the forward-path options in error states that do not warrant a full gate call).

Inside AskUserQuestion option lists, the prefix is the option letter followed by two spaces (not a bullet character).

#### File path format

All file paths:
- Are relative to the repository root.
- Are wrapped in a code span: `` `specs/<slug>/<artifact>.md` ``.
- Use forward slashes regardless of platform.
- Never use `./` or `../` prefixes.
- Are listed one per bullet when appearing in a list.

#### Phase label convention

Phase labels appear inside square brackets at the start of progress banners and in gate headers. The canonical set for this feature:

| Phase | Label |
|---|---|
| Scope phase | `[scope]` |
| Research wave | `[research-wave]` |
| Design synthesis | `[design]` |
| Plan phase | `[plan]` |
| Implement wave | `[wave-N]` where N is the wave number (e.g., `[wave-1]`, `[wave-2]`) |
| Review phase | `[review]` |
| Session complete | `[done]` |

Gate headers do not use phase labels — they use the human-readable gate name after the feature slug (e.g., "Scope confirmation", "Design approval", "Review verdict").

---

### Content

#### Tone and vocabulary

**Voice in status messages.** The orchestrator speaks in first person, present continuous or simple present. "Dispatching 3 analyst agent(s)..." not "3 analyst agents have been dispatched." Short, direct, no hedging. This matches the Specorator brand voice: "opinionated, predictable, direct."

**Tense rules by message type:**

| Message type | Tense | Example |
|---|---|---|
| Work in progress | Present continuous + `...` | `Dispatching 3 analyst agent(s)...` |
| Phase complete | Simple past, period | `3 finding(s) merged into research.md.` |
| Gate context sentence | Simple present | `The architect has produced a design document.` |
| Forward-path consequence | Simple future | `Orchestrator advances to the research wave.` |
| Error explanation | Simple past | `Could not read GitHub issue #501.` |

**How to refer to subagents in user-facing copy.** Users do not need to know the word "subagent." Use the role's function instead:

| Internal term | User-facing copy |
|---|---|
| analyst subagent | analyst agent |
| architect subagent | the design document generator (in error copy only); "the architect" (in gate copy where precision matters) |
| planner subagent | the task planner |
| dev/qa subagents | task agents |
| reviewer subagent | the reviewer |

"Agent" is acceptable in user-facing copy because it is used natively by Claude Code and is familiar to the target persona (senior solo developer, small engineering team). "Subagent" is never used in user-facing copy.

**How to refer to the goal-loop.** The goal-loop is never called that in user-facing output. Refer to it as "this session" (in progress messages and error states) or use no name at all when the context is clear. In session-boundary messages (resume prompt, session summary, abandon message), "goal-loop session" is acceptable because the user needs to understand they are interacting with a session object that can be resumed or abandoned.

**Vocabulary for Gate 3 resolution options.** At Gate 3, the user is choosing what happens to the completed implementation work:

- `Accept` — not "approve" (approve implies the work is conditional; accept implies the work is sufficient and the session can close).
- `Targeted revision` — not "fix" (too casual) and not "reject" (implies discarding all work; only specific tasks are re-run).

**Vocabulary for Gate 1 and Gate 2 approval options.** At Gate 1 and Gate 2:
- `Approve` — confirms the extracted or produced artifact and authorises the next phase to begin.
- `Edit` — signals the user will modify the file and return.
- `Reject` — at Gate 2 only; signals the design is structurally wrong and research must restart with new context.
- `Abort` — stops the session cleanly and writes no further artifacts.

**Forbidden words in orchestrator output.** Consistent with the Specorator brand voice rules:
- Never: "seamlessly", "magical", "revolutionary", "AI-powered", "leverage", "supercharge."
- Never: "subagent" in user-facing output.
- Never: "please" in status messages (it is padding; the user knows the orchestrator is not sentient).
- Never: "Something went wrong." Every error message names what went wrong and why. This is enforced by design goal DG3.

#### Microcopy standards by state

**Welcome message.** Sentence-case. Two sentences maximum for the orientation line. Examples are indented under a short lead-in. No period on example lines (they are illustrative, not statements). Mention of `/spec:*` commands is present but subordinate — it is the last sentence.

**Gate context anchor sentences.** The first sentence of every gate block after the separator line names what the orchestrator did and what artifact resulted. "The architect has produced a design document (`specs/auth-rework/design.md`)." The user knows where to look before they see the options.

**Error state heading.** The gate header for error states uses a descriptive name that names the problem category, not a generic "Error." Examples: "Missing prerequisite", "Could not fetch issue", "Scope extraction incomplete", "Task failed", "Task stalled", "Session state unreadable." Each name is a noun phrase in sentence case. No exclamation mark.

**Forward-path options in error states.** Presented as middle-dot bullets, not as a full AskUserQuestion option list, when the error is recoverable by a free-text reply (e.g., "reply 'done'" or "reply 'abort'"). AskUserQuestion with labeled options (A/R/X) is used only when the error has discrete branching paths that warrant distinct handling.

**Session summary.** Closes with a single confirmation line in simple past tense: "Goal-loop complete." followed by the path to `session-summary.md` on the next line as a code span. Then the artifact list. No closing salutation or congratulatory language.

**Slug in user-facing copy.** The feature slug is displayed in kebab-case without code span formatting in gate headers (it is a display identifier). It is shown in a code span only when it appears as part of a file path.

#### Requirements coverage — Part B

| REQ ID | Requirement summary | Addressed in Part B |
|---|---|---|
| REQ-ORCH-006 | Goal-loop entry from free-text problem statement | Welcome state content pattern |
| REQ-ORCH-007 | Goal-loop entry from GitHub issue reference | Progress banner for issue fetch; error state for issue fetch failure |
| REQ-ORCH-008 | EARS extraction and Gate 1 HITL | Gate 1 formatting: gate header, criteria list component, option labels |
| REQ-ORCH-009 | Research wave parallel dispatch | Progress banner — research wave; phase label `[research-wave]` |
| REQ-ORCH-010 | Research synthesis | Progress banner — design synthesis transition line |
| REQ-ORCH-011 | Gate 2 HITL design approval | Gate 2 formatting: gate header, DESIGN SUMMARY block, option labels; artifact link convention |
| REQ-ORCH-012 | Plan phase tasks.md | Progress banner — plan phase |
| REQ-ORCH-013 | Implement waves parallel dispatch | Progress banner — implement wave N; phase label `[wave-N]` |
| REQ-ORCH-014 | Stall detection escalation | Stall gate: gate header, TASK DETAILS block, option labels (R/S/X) |
| REQ-ORCH-015 | Review phase Gate 3 HITL | Gate 3: gate header, pass/fail verdict table component, option labels (A/T) |
| REQ-ORCH-016 | Session summary artifact | Session summary state content pattern |
| REQ-ORCH-022 | workflow-state.md written before every AskUserQuestion | Gate header convention notes this; the gate header itself serves as the user signal that state has been persisted |
| REQ-ORCH-023 | /issue:tackle entry | No distinct UI treatment; absorbed into Flow A2 formatting |
| REQ-ORCH-003 | Pre-flight precondition check | Error state: Missing prerequisite; middle-dot forward-path bullets |

---

## Part C — Architecture

### System overview

The goal-loop is a purely in-process, file-mediated orchestration system. There are no external services, no databases, and no network APIs beyond the GitHub MCP tool (issue reference reads) and Claude Code's native Agent tool (subagent dispatch). All state persists to disk in `specs/<slug>/` Markdown files. The orchestrator is the root session agent; all other specialists are subagents that report back to it.

```mermaid
graph TD
    User([User]) -- problem statement / issue ref --> Orch

    subgraph "Root session agent — orchestrator"
        Orch[Orchestrator<br/>tools: Agent, Read, Write, Edit, AskUserQuestion]
        GrillSkill[goal-loop conductor skill]
        Orch --> GrillSkill
    end

    GrillSkill -- scope phase --> ScopePhase[Scope phase<br/>grill skill invocation]
    ScopePhase -- writes --> ScopeMd[(specs/slug/scope.md)]
    ScopePhase -- AskUserQuestion --> Gate1{Gate 1\nScope confirmation}
    Gate1 -- approved --> ResearchWave

    subgraph "Research wave — parallel"
        ResearchWave[Research wave scheduler<br/>1–5 parallel Agent calls]
        ResearchWave --> Analyst1[analyst subagent 1]
        ResearchWave --> Analyst2[analyst subagent 2]
        ResearchWave --> AnalystN[analyst subagent N]
    end
    ResearchWave -- synthesise + write --> ResearchMd[(specs/slug/research.md)]
    ResearchMd --> DesignPhase

    subgraph "Design synthesis"
        DesignPhase[Design synthesis phase]
        DesignPhase --> ArchSub[architect subagent]
    end
    ArchSub -- writes --> DesignMd[(specs/slug/design.md)]
    DesignMd -- AskUserQuestion --> Gate2{Gate 2\nDesign approval}
    Gate2 -- approved --> PlanPhase

    subgraph "Plan phase"
        PlanPhase[Plan phase]
        PlanPhase --> PlannerSub[planner subagent]
    end
    PlannerSub -- writes --> TasksMd[(specs/slug/tasks.md)]
    TasksMd --> DAGScheduler

    subgraph "Implement waves — topological order"
        DAGScheduler[DAG wave scheduler\ntopological sort Kahn BFS]
        DAGScheduler --> Wave1[Wave 1 executor]
        Wave1 --> DevSub1[dev subagent\nworktree isolated]
        Wave1 --> DevSub2[dev subagent\nworktree isolated]
        Wave1 --> StallDet1[Stall detector\nretry counter per task]
        StallDet1 -- 3 retries --> StallGate{Stall gate\nAskUserQuestion}
        StallGate -- retry/skip/abort --> Wave1
        Wave1 -- all tasks complete --> WaveN[Wave N executor ...]
    end
    WaveN --> ReviewPhase

    subgraph "Review phase"
        ReviewPhase[Review phase]
        ReviewPhase --> ReviewSub[reviewer subagent]
        ReviewPhase --> QASub[qa subagent]
    end
    ReviewSub -- verdict --> Gate3{Gate 3\nReview verdict\nAskUserQuestion}
    Gate3 -- accepted --> Summary[Session summary writer]
    Summary -- writes --> SessionSummaryMd[(specs/slug/session-summary.md)]
    Summary -- updates --> WorkflowState[(specs/slug/workflow-state.md\ncomplete)]

    Orch -- writes before every gate --> WorkflowState

    subgraph "Plugin package"
        PluginJson[.claude-plugin/plugin.json]
        SettingsJson[settings.json\nagent: orchestrator]
        BuildScript[build-claude-plugin.ts]
        BuildScript -- generates --> PluginJson
        BuildScript -- copies agents/skills/commands --> PluginBundle[claude-plugin/specorator/]
    end
```

**Topology notes:**
- The orchestrator is the sole root session agent. Subagents cannot spawn further subagents (Claude Code platform hard limit).
- All parallelism is orchestrator-to-subagent only — a star topology with the orchestrator at centre.
- Worktree isolation is applied only to implementer (dev/qa) subagents. Research analyst subagents operate without worktree isolation (read-only research questions); the architect and planner subagents each receive their input artifact by path reference and write a single output file.
- The GitHub MCP tool is the only external resource the orchestrator reads directly; all other reads are from `specs/<slug>/` files.

---

### Components and responsibilities

| Component | Type | Responsibility | Writes | Reads | Tools / invokes |
|---|---|---|---|---|---|
| **Orchestrator agent** | Root session agent | Drives the full goal-loop; owns all state transitions; dispatches all subagents; presents all HITL gates; enforces write boundary to `specs/<slug>/` | `workflow-state.md`, `scope.md`, `research.md` (synthesis), `session-summary.md` | Any `specs/<slug>/` artifact, `workflow-state.md` | Agent, Read, Write, Edit, AskUserQuestion |
| **goal-loop conductor skill** | Skill (`.claude/skills/goal-loop/`) | Encapsulates the six-phase sequencing logic invoked by the orchestrator; not a subagent — runs in the orchestrator's context | (via orchestrator) | Phase outputs | — |
| **Scope phase** | Phase within conductor | Invokes the grill skill to extract EARS criteria from the problem statement or GitHub issue body; writes `scope.md`; calls Gate 1 | `scope.md` | Problem statement or issue body | grill skill, AskUserQuestion |
| **Research wave scheduler** | Phase logic within conductor | Assesses scope surface area; determines researcher count (1–5); dispatches parallel Agent calls to analyst subagents; collects and de-duplicates outputs; writes merged `research.md` | `research.md` | `scope.md` | Agent (parallel calls to analyst subagent) |
| **Design synthesis phase** | Phase logic within conductor | Dispatches architect subagent with `scope.md` + `research.md` as inputs; waits for `design.md`; extracts inline summary; calls Gate 2 | (architect writes `design.md`) | `scope.md`, `research.md`, `design.md` | Agent (architect subagent), AskUserQuestion |
| **DAG wave scheduler** | Phase logic within conductor | Parses `tasks.md` for task nodes and `depends_on` edges; runs Kahn's BFS to produce topological wave list; persists wave schedule to `workflow-state.md`; advances wave by wave | `workflow-state.md` (wave_schedule field) | `tasks.md` | — |
| **Implement wave executor** | Phase logic within conductor | For each wave: dispatches dev/qa subagents in parallel with `isolation: worktree`; collects results; validates against task expected output; drives merge after wave completion | `workflow-state.md` (wave progress) | `tasks.md`, `workflow-state.md` (wave_schedule), `scope.md` | Agent (dev subagent, qa subagent, `isolation: worktree`) |
| **Stall detector** | Logic component within wave executor | Maintains per-task retry counter in `workflow-state.md` (stall_counters field); on third consecutive unproductive retry, halts dispatch and calls the stall gate | `workflow-state.md` (stall_counters) | Per-subagent return value | AskUserQuestion (stall gate) |
| **Review phase** | Phase logic within conductor | Dispatches reviewer and qa subagents with EARS criteria from `scope.md` as explicit validation targets; collects criterion-by-criterion verdict; calls Gate 3 | `workflow-state.md` (awaiting-hitl-3) | `scope.md` (criteria), all implemented artifacts | Agent (reviewer subagent, qa subagent), AskUserQuestion |
| **Session summary writer** | Phase logic within conductor | On Gate 3 acceptance: produces `session-summary.md` with decisions, criteria status, artifact list, traceability IDs, and open follow-ups; updates `workflow-state.md` to `complete` | `session-summary.md`, `workflow-state.md` (complete) | `scope.md`, `design.md`, `tasks.md`, `workflow-state.md`, all phase outputs | Write, Edit |
| **Plugin manifest** | Static artifact | Declares the Specorator plugin to Claude Code; makes the orchestrator the main session agent | — | — | — |
| **build-claude-plugin.ts** | Build script | Generates `.claude-plugin/plugin.json` from `package.json#version`; copies `.claude/agents`, `.claude/skills`, `.claude/commands` into `claude-plugin/specorator/`; rewrites relative Markdown links; supports `--check` mode for CI | `.claude-plugin/plugin.json`, `claude-plugin/specorator/**` | `.claude/**`, `.mcp.json`, `package.json` | Node.js fs |

**Specialist subagent roles (dispatched by orchestrator; not new):**

| Subagent | Role in goal-loop | Key inputs | Output artifact |
|---|---|---|---|
| analyst | Researcher in research wave | Bounded research question derived from scope | Section of `research.md` (merged by orchestrator) |
| architect | Design synthesis | `scope.md`, `research.md` | `specs/<slug>/design.md` |
| planner | Plan phase | `scope.md`, `design.md` | `specs/<slug>/tasks.md` with `depends_on` edges |
| dev | Implement wave | Task spec from `tasks.md`, worktree isolation | Code changes in worktree |
| qa | Implement wave and review | Task spec or EARS criteria from `scope.md` | Test results; review verdict contribution |
| reviewer | Review phase | EARS criteria from `scope.md`, all implemented artifacts | Criterion-by-criterion pass/fail verdict |

---

### Data model

#### workflow-state.md — extended fields for goal-loop

The existing `workflow-state.md` schema (typed by ADR-0042 Zod reader) is extended with an optional `goal_loop` block. Fields without `goal_loop` are unaffected — the manual 11-stage command workflow continues to write only the existing fields.

```yaml
# Existing fields (unchanged)
stage: implement
status: in-progress
feature: auth-rework
updated: 2026-05-13T14:23:00Z

# New optional block — present only during a goal-loop session
goal_loop:
  current_phase: implement          # scope | research | design | plan | implement | review | complete | aborted
  hitl_state:
    gate: 2                         # 1 | 2 | 3 | stall — which gate is pending
    pending: false                  # true = orchestrator is waiting for user response
  researcher_count: 3               # how many analyst subagents were dispatched
  wave_schedule:
    - wave: 1
      task_ids: [T-ORCH-001, T-ORCH-002]
    - wave: 2
      task_ids: [T-ORCH-003]
  stall_counters:
    T-ORCH-003: 1                   # retry count per task ID; reset on progress
  artifacts_produced:
    - specs/auth-rework/scope.md
    - specs/auth-rework/research.md
    - specs/auth-rework/design.md
    - specs/auth-rework/tasks.md
```

Gate content for HITL gate replay (needed for session resume) is embedded in the `workflow-state.md` body as a Markdown block under a `## Gate content` heading. This keeps the checkpoint as a single file.

See ADR-0047 for the full schema decision.

---

#### specs/\<slug>/scope.md — new artifact

Produced by the scope phase before Gate 1. User-editable (Gate 1 "Edit" path). Re-read by the orchestrator after user edits.

```yaml
---
id: SCOPE-<slug>-001
feature: <slug>
created: <ISO-8601>
source: free-text | github-issue-<NNN>
ears_count: <integer>
---
```

Body structure:
```
# Scope — <feature-slug>

## Problem statement

<Original problem statement or GitHub issue title + body, verbatim or lightly formatted>

## Acceptance criteria

1. [EARS criterion text]
   Pattern: Ubiquitous | Event-driven | Unwanted | State-driven | Optional
   Source: problem-statement | issue-#NNN

2. [EARS criterion text]
   Pattern: Event-driven
   Source: problem-statement
```

Traceability note: `scope.md` criteria are the source for the Gate 3 pass/fail table and the `session-summary.md` criteria-status section. They are not the same as `requirements.md` (which is a full PRD produced by Stage 3) — `scope.md` is a lighter, session-scoped artifact.

See ADR-0048 for the artifact decision.

---

#### specs/\<slug>/session-summary.md — new artifact

Produced at goal-loop completion (Gate 3 accepted) or on abort. Not user-editable during a session; the primary handoff and audit artifact.

```yaml
---
id: SESSION-<slug>-001
feature: <slug>
session_start: <ISO-8601>
session_end: <ISO-8601>
goal_loop_outcome: complete | aborted
artifacts_produced:
  - specs/<slug>/scope.md
  - specs/<slug>/research.md
  - specs/<slug>/design.md
  - specs/<slug>/tasks.md
  - specs/<slug>/session-summary.md
---
```

Body sections (required, in order):

1. **Decisions** — key architectural and scope decisions made during the session, with the gate at which each was confirmed.
2. **Acceptance criteria status** — pass/fail per EARS criterion (from `scope.md`), with one-line evidence per criterion.
3. **Artifacts produced** — list of file paths with one-sentence description of each artifact's role.
4. **Traceability** — maps REQ/T/TEST IDs to their artifact files for the session's scope.
5. **Open follow-ups** — deferred tasks (skipped via stall gate), unresolved failing criteria, and any open questions noted during the session.

See ADR-0048 for the artifact decision.

---

#### .claude-plugin/plugin.json — generated by build-claude-plugin.ts

```json
{
  "name": "specorator",
  "version": "<from package.json#version>",
  "description": "Spec-driven agentic software development workflow for Claude Code.",
  "author": { "name": "Luis Mendez" },
  "repository": "https://github.com/Luis85/agentic-workflow",
  "license": "MIT"
}
```

No `agent` key in `plugin.json`. The agent declaration lives in `settings.json` (see below). This matches the current build script output (`buildExpectedManifest()` function in `build-claude-plugin.ts`). No changes to `plugin.json` structure are required for this feature.

---

#### settings.json — agent key declaration

```json
{
  "agent": "orchestrator"
}
```

Located at `claude-plugin/specorator/settings.json`. Declares the orchestrator as the main session agent when the Specorator plugin is enabled. Written by the build script (not currently generated — must be added as a `fileCopyPlan` entry in `build-claude-plugin.ts` from a canonical source file at `.claude/settings-plugin.json` or similar).

---

### Data flow

#### Happy path: problem statement → session summary

```
User submits problem statement
  │
  ▼
Orchestrator detects: not a slash command, not an issue ref
  → writes workflow-state.md: {goal_loop: {current_phase: scope, hitl_state: {pending: false}}}
  │
  ▼
Scope phase (grill skill invoked in orchestrator context)
  → grill skill asks clarifying questions until EARS criteria unambiguous
  → orchestrator writes scope.md with extracted criteria
  → orchestrator writes workflow-state.md: {goal_loop: {current_phase: scope, hitl_state: {gate: 1, pending: true}}}
  → orchestrator calls AskUserQuestion (Gate 1)
  │
  ├── User: Edit → user edits scope.md → replies "done"
  │     → orchestrator re-reads scope.md → re-presents Gate 1
  │
  ├── User: Abort → session ends; scope.md remains on disk
  │
  └── User: Approve →
        orchestrator writes workflow-state.md: {goal_loop: {current_phase: research, hitl_state: {pending: false}}}
        │
        ▼
Research wave scheduler
  → orchestrator assesses scope surface area → determines N (1–5)
  → emits status banner: "→ [research-wave] Dispatching N analyst agent(s)..."
  → issues N parallel Agent tool calls (analyst subagent, bounded question per subagent)
  → each analyst returns its findings
  → orchestrator de-duplicates and merges findings
  → orchestrator writes research.md
  → emits status: "→ [research-wave] N finding(s) merged into research.md."
        │
        ▼
Design synthesis phase
  → orchestrator emits status: "→ [design] Producing design document..."
  → dispatches architect subagent (inputs: scope.md path, research.md path)
  → architect writes design.md to specs/<slug>/design.md
  → orchestrator reads design.md, extracts inline summary (decisions, components, risks)
  → orchestrator writes workflow-state.md: {goal_loop: {current_phase: design, hitl_state: {gate: 2, pending: true}}}
  → orchestrator calls AskUserQuestion (Gate 2)
        │
        ├── User: Edit → user edits design.md → replies "done"
        │     → orchestrator re-reads design.md → re-presents Gate 2
        │
        ├── User: Reject → orchestrator records rejection reason in workflow-state.md
        │     → returns to research wave with rejection as additional context
        │
        └── User: Approve →
              orchestrator writes workflow-state.md: {goal_loop: {current_phase: plan}}
              │
              ▼
Plan phase
  → orchestrator emits status: "→ [plan] Decomposing design into tasks..."
  → dispatches planner subagent (inputs: scope.md, design.md)
  → planner writes tasks.md with depends_on edges
  → orchestrator reads tasks.md, runs topological sort → wave schedule
  → orchestrator writes wave_schedule to workflow-state.md
  → emits status: "→ [plan] N tasks across M wave(s). Starting wave 1..."
              │
              ▼
Implement waves (for each wave W):
  → orchestrator writes workflow-state.md: {goal_loop: {current_phase: implement}}
  → emits status: "→ [wave-W] Dispatching K task agent(s)..."
  → issues K parallel Agent tool calls (dev/qa subagents, isolation: worktree, task spec per call)
  → each subagent returns result or error
  → orchestrator validates results; updates stall_counters for any unproductive tasks
  → stall detection: if stall_counters[taskId] >= 3 → stall gate (see stall path below)
  → all tasks in wave complete → orchestrator merges worktrees (via reviewer subagent)
  → emits status: "→ [wave-W] K task(s) merged."
  → advances to wave W+1, or exits to review phase if no more waves
              │
              ▼
Review phase
  → orchestrator emits status: "→ [review] Validating against acceptance criteria..."
  → dispatches reviewer subagent (inputs: scope.md criteria, all implemented artifact paths)
  → dispatches qa subagent (inputs: scope.md criteria, test suite)
  → orchestrator collects criterion-by-criterion verdict
  → orchestrator writes workflow-state.md: {goal_loop: {current_phase: review, hitl_state: {gate: 3, pending: true}}}
  → orchestrator calls AskUserQuestion (Gate 3)
              │
              ├── User: Targeted revision → orchestrator asks which criteria;
              │     re-enters implement waves for affected tasks only
              │
              └── User: Accept →
                    orchestrator emits status: "→ [done] Writing session summary..."
                    orchestrator writes session-summary.md
                    orchestrator writes workflow-state.md: {goal_loop: {current_phase: complete}}
                    orchestrator displays artifact list
```

**Artifact authorship summary:**

| Phase | Artifact written | Written by |
|---|---|---|
| Scope | `scope.md` | Orchestrator |
| Scope | `workflow-state.md` (phase updates) | Orchestrator |
| Research | `research.md` | Orchestrator (after merging analyst outputs) |
| Design synthesis | `design.md` | Architect subagent |
| Plan | `tasks.md` | Planner subagent |
| Implement waves | Code files in worktrees | Dev/qa subagents |
| Review | (verdict returned, not a file) | Reviewer/qa subagents |
| Completion | `session-summary.md` | Orchestrator |

---

#### Stall path: implement wave → retry → escalation

```
Implement wave executor dispatches dev subagent for task T-NNN
  │
  ▼
Subagent returns result
  │
  ├── Result shows progress → stall_counters[T-NNN] = 0 → continue
  │
  └── Result shows no progress (substantively identical to previous attempt
      OR subagent reports it cannot proceed)
          → stall_counters[T-NNN] += 1
          │
          ├── stall_counters[T-NNN] < 3 → orchestrator retries immediately (re-dispatches)
          │
          └── stall_counters[T-NNN] == 3 →
                orchestrator writes workflow-state.md: {stall noted for T-NNN}
                orchestrator calls AskUserQuestion (Stall gate)
                    │
                    ├── User: Retry → stall_counters[T-NNN] = 0; re-dispatch
                    │
                    ├── User: Skip →
                    │     task T-NNN marked deferred in workflow-state.md
                    │     all tasks with depends_on: [T-NNN] also marked deferred
                    │     orchestrator continues with remaining wave tasks
                    │
                    └── User: Abort →
                          orchestrator writes partial session-summary.md
                          (completed tasks, deferred tasks, stop reason)
                          workflow-state.md updated to: aborted
```

---

### Interaction / API contracts (sketch)

Full contracts go in `spec.md`. This section captures the bounded interface between the orchestrator and each specialist it dispatches.

#### Orchestrator → grill skill (scope phase)

The grill skill runs in the orchestrator's own context (not a subagent dispatch). It is a skill invocation, not an Agent call.

- **Input:** The problem statement string (free text or GitHub issue title + body).
- **Behaviour:** The grill skill asks clarifying questions one at a time until goals, constraints, and acceptance criteria are unambiguous (per `.claude/skills/grill/SKILL.md` conventions).
- **Output:** Structured EARS criteria list — each criterion as a tuple: `(text: string, pattern: EARSPattern, source: string)`.
- **Pre-condition:** Problem statement is non-empty.
- **Post-condition:** At least one EARS criterion is extracted. If zero criteria are extracted, the scope phase emits the "Scope extraction incomplete" error state (Part A).
- **Side effect:** Orchestrator writes `scope.md` from the returned criteria list.

---

#### Orchestrator → analyst subagent (research wave)

- **Invocation:** Parallel `Agent` tool calls, one per subagent. Count N is 1–5, determined by scope surface area.
- **Input per subagent:** A bounded research question string derived from the scope. No two subagents receive the same question. Each subagent also receives the path to `scope.md` for context.
- **Expected output schema:** Unstructured text findings (the analyst role does not produce a typed artifact). The orchestrator merges and de-duplicates.
- **Pre-condition:** `scope.md` exists and is non-empty.
- **Post-condition:** At least one analyst returns findings (empty findings handled by the "Research returned no findings" state in Part A).
- **Side effect:** Orchestrator writes `research.md` from the merged findings.
- **Error:** If all analyst subagents return empty output, orchestrator surfaces the "Research wave returned no findings" message and proceeds to design synthesis with scope criteria only.

---

#### Orchestrator → architect subagent (design synthesis)

- **Invocation:** Single `Agent` tool call.
- **Input:** System prompt references `scope.md` and `research.md` by path; the architect reads them on dispatch.
- **Expected output:** The architect writes `specs/<slug>/design.md` to disk. The orchestrator detects completion by checking that `design.md` is present and non-empty.
- **Pre-condition:** Both `scope.md` and `research.md` exist and are non-empty.
- **Post-condition:** `design.md` exists and is non-empty.
- **Side effect:** None beyond the artifact file.
- **Error:** If `design.md` is absent after the architect subagent returns, the orchestrator surfaces the "Missing prerequisite" error state.
- **Model:** If `SPECORATOR_HEAVY_MODEL` is set, the Agent call specifies that model for the architect (REQ-ORCH-004).

---

#### Orchestrator → planner subagent (plan phase)

- **Invocation:** Single `Agent` tool call.
- **Input:** System prompt references `scope.md` and `design.md` by path.
- **Expected output schema for tasks.md:** Each task entry must include:
  - `id`: string (e.g., `T-<SLUG>-NNN`)
  - `title`: string
  - `description`: string
  - `depends_on`: list of task IDs (empty list if no dependencies)
  - `expected_output`: string (one sentence describing the artifact or change produced)
- **Pre-condition:** `scope.md` and `design.md` exist and are non-empty.
- **Post-condition:** `tasks.md` exists; all `depends_on` references resolve to task IDs present in the same file; topological sort is acyclic.
- **Error:** If `tasks.md` is absent or contains a cyclic dependency, the orchestrator surfaces the "Missing prerequisite" error state and invites the user to restart the plan phase.

---

#### Orchestrator → dev/qa subagent (implement wave)

- **Invocation:** Parallel `Agent` tool calls, one per task in the wave. Each call specifies `isolation: worktree`.
- **Input per subagent:** A task spec block (task ID, title, description, expected output from `tasks.md`) + path to `scope.md` for acceptance criteria reference.
- **Expected output:** Subagent reports completion (code changes committed to its worktree) or an explicit error.
- **Pre-condition:** The task's `depends_on` tasks have all completed in prior waves.
- **Post-condition:** If successful, the worktree contains the changes described in `expected_output`. The orchestrator merges after each wave (via reviewer subagent).
- **Stall detection:** The orchestrator compares the subagent's return value to its previous return for the same task. If substantively identical or if the subagent reports it cannot proceed, `stall_counters[taskId]` is incremented.
- **Model:** If `SPECORATOR_HEAVY_MODEL` is set, dev subagents use that model (REQ-ORCH-004).

---

#### Orchestrator → reviewer/qa subagent (review phase)

- **Invocation:** Two separate `Agent` tool calls (reviewer + qa), issued in parallel or sequentially (implementation choice; the spec does not mandate ordering).
- **Input:** EARS criteria list from `scope.md` (verbatim criterion text) + paths to implemented artifacts.
- **Expected output schema:** For each EARS criterion, a verdict tuple: `(criterion_index: int, status: PASS | FAIL, evidence: string)`. The evidence string is one sentence.
- **Pre-condition:** All implement waves are complete; `scope.md` is present.
- **Post-condition:** Every criterion in `scope.md` has exactly one verdict entry.
- **Error:** If the reviewer subagent returns without covering all criteria, the orchestrator asks for a retry rather than presenting an incomplete Gate 3.
- **Model:** If `SPECORATOR_HEAVY_MODEL` is set, reviewer subagent uses that model (REQ-ORCH-004).

---

### Key decisions

| # | Decision | Rationale | Status | ADR |
|---|---|---|---|---|
| D1 | Scope intake via grill skill (EARS extraction) | EARS maps 1:1 to tests; grill is already the proven intake primitive | Resolved (idea.md) | — |
| D2 | Dynamic researcher count (1–5, orchestrator-determined) | Anthropic research shows performance gains plateau above 5 parallel agents | Resolved (idea.md) | — |
| D3 | Design.md file-based; inline summary at Gate 2 | File-based artifacts survive session boundaries; consistent with "spec is the memory" principle | Resolved (idea.md) | — |
| D4 | tasks.md extended with `depends_on` edges; wave schedule by topological sort | Reuses proven format; DAG edges are the only addition needed for wave-parallel execution | Resolved (idea.md) | — |
| D5 | `isolation: worktree` per implementer subagent | Prevents parallel write conflicts; no external infrastructure; native to Claude Code | Resolved (idea.md) | — |
| D6 | Review validation targets = EARS criteria from `scope.md` + requirements.md | Two-layer validation: human-declared intent + machine-checkable EARS clause coverage | Resolved (idea.md) | — |
| D7 | Plugin packaging: `.claude-plugin/plugin.json` + `settings.json {agent: orchestrator}` | Claude Code `settings.json agent` key is the supported mechanism for orchestrator-first entry | Resolved (idea.md) | — |
| D8 | Orchestrator tool list expanded to Agent, Read, Write, Edit, AskUserQuestion | Required to achieve dispatch authority, state ownership, and HITL gating | Accepted | ADR-0046 |
| D9 | goal-loop state persisted as extended fields in `workflow-state.md` | Single checkpoint file; session resume reads one file; additive to existing schema | Accepted | ADR-0047 |
| D10 | `scope.md` and `session-summary.md` introduced as new canonical artifact types | Single-responsibility artifacts with distinct ownership, user-editability rules, and templates | Accepted | ADR-0048 |
| D11 | `settings.json` added as a new `fileCopyPlan` entry in `build-claude-plugin.ts` | The agent key must be in the plugin bundle's `settings.json`; the build script is the correct generator | Architecture-level (Part C) | — |
| D12 | Gate content embedded in `workflow-state.md` body for session resume | Single checkpoint file; no new artifact for transient state; cleared after gate resolution | Architecture-level (Part C) | — |

---

### Alternatives considered

**LangGraph / CrewAI (Alternative A in research.md):** Rejected. Requires a persistent checkpointer backend (PostgreSQL or Redis) incompatible with zero-dependency plugin distribution; Python-first; contradicts tool-agnostic Layer 0 positioning. See research.md §Alternative A.

**Claude Code Agent Teams (Alternative C in research.md):** Reserved for v2. Known limitations: `skills` and `mcpServers` frontmatter fields are silently ignored when running as a teammate; no session resumption for in-process teammates; disabled by default. See research.md §Alternative C.

**Wrapper subagent as dispatch authority (ADR-0046 Option A):** Architecturally impossible. The platform hard limit (subagents cannot spawn subagents) means any dispatch authority must be the root session agent. The orchestrator is the only viable dispatch authority.

**Separate `goal-loop-state.md` file (ADR-0047 Option B):** Rejected. Creates two "sources of truth" for session state; requires atomic two-file writes; increases risk of partial-write inconsistency during session interruption.

**Embedding scope criteria in `requirements.md` (ADR-0048 Option A):** Rejected. `requirements.md` is a full PRD produced by Stage 3 (`/spec:requirements`) and has a distinct structure. `scope.md` serves a different audience and lifecycle phase.

---

### Risks

References to `RISK-ORCH-001` through `RISK-ORCH-012` are in `research.md §Risks`. Architecture-specific notes follow.

| Risk reference | Architecture-level note |
|---|---|
| RISK-ORCH-001 (error compounding 17.2x) | Mitigated by: typed output schemas at each phase boundary; reviewer subagent as a blocking check before Gate 3; stall detection preventing infinite loops. |
| RISK-ORCH-002 (parallel write conflicts) | Mitigated by: `isolation: worktree` per dev/qa subagent; orchestrator-mediated merge after each wave via reviewer subagent — not automatic. |
| RISK-ORCH-004 (orchestrator context exhaustion) | Mitigated by: orchestrator reads artifact files by path (not full conversation history); subagents spawn with clean contexts; session summary truncates session state at completion. |
| RISK-ORCH-005 (infinite loops / stalled subagents) | Mitigated by: stall_counters per task in `workflow-state.md`; hard limit of 3 retries before HITL escalation; stall_counters persist across session restarts. |
| RISK-ORCH-006 (decomposition errors) | Mitigated by: planner outputs explicit `depends_on` edges; orchestrator validates acyclicity before writing wave schedule; human review at Gate 2 before implementation begins. |
| RISK-ORCH-007 (agent performance degradation over consecutive runs) | Mitigated by: fresh subagent spawn per task; orchestrator does not reuse persistent agents across phases. |
| RISK-ORCH-008 (plugin manifest naming collision) | Resolved: `plugins/*/manifest.md` (ADR-0036) and `.claude-plugin/plugin.json` are separate files at different paths with separate concerns. `build-claude-plugin.ts` generates the latter and does not touch the former. |
| RISK-ORCH-009 (`settings.json` agent priority) | Documented as known behaviour: Claude Code project settings (`.claude/settings.json`) override plugin settings for the same key. Orchestrator is the plugin default, not forced. |
| RISK-ORCH-012 (orchestrator becoming monolithic) | Mitigated by: decomposing the goal-loop into phase-specific logic sections within the conductor skill; each phase has defined inputs, outputs, and a single responsibility. The orchestrator's system prompt invokes the conductor skill rather than containing all phase logic inline. |

**Architecture-specific risk (new):**

| ID | Risk | Severity | Likelihood | Mitigation |
|---|---|---|---|---|
| RISK-ORCH-013 | Orchestrator writes to `specs/` outside the declared write boundary (e.g., overwrites `requirements.md` from a prior stage run) | High | Low | Write boundary documented in ADR-0046 and in orchestrator system prompt; `check-agents.ts` does not enforce path restrictions at runtime — this is a system-prompt-level constraint, not a tool-level one |
| RISK-ORCH-014 | `settings.json` agent key conflict between plugin default and project `.claude/settings.json` | Low | Low | Documented as known behaviour per RISK-ORCH-009; implementation team must test priority resolution during beta |
| RISK-ORCH-015 | Topological sort produces incorrect wave order if planner writes malformed `depends_on` edges (circular or self-referential) | Medium | Low | Orchestrator validates acyclicity via Kahn's BFS before writing wave schedule; self-referential edges are trivially detected; circular dependencies surface as BFS termination failure → orchestrator reports an error and invites user to restart the plan phase |

---

### Performance, security, and observability

#### Performance

- **Scope phase (NFR-ORCH-001):** Target ≤ 30 seconds from problem statement to Gate 1. The scope phase is the grill skill running in the orchestrator's context — no subagent dispatch latency. Bottleneck is grill skill iteration count; bounded by early exit on EARS completeness.
- **Research wave parallelism (NFR-ORCH-002):** N analyst subagents dispatched in a single orchestrator turn (parallel Agent tool calls). Wall-clock time scales approximately as the slowest analyst, not as N × analyst-time. This is the primary parallelism mechanism.
- **Design-to-Gate-2 target (NFR-ORCH-006):** ≤ 5 minutes for well-scoped issues (≤ 5 EARS criteria, ≤ 3 research questions). Dominated by architect subagent latency; model selection via `SPECORATOR_HEAVY_MODEL` allows trading cost for quality.
- **Worktree creation overhead:** Each dev/qa subagent with `isolation: worktree` creates a new worktree. On a large monorepo, 5 parallel worktrees may take 10–30 seconds to create. This is logged in `workflow-state.md` as wave start/end timestamps for empirical measurement during beta (per requirements.md open questions).
- **Orchestrator context management:** The orchestrator reads artifact files by path rather than accumulating phase outputs in-context. Each subagent spawns with a clean context (no conversation history). These two mechanisms prevent context rot across a long session.

#### Security

- **Write boundary enforcement:** The orchestrator has Write and Edit tools. By convention (enforced in the system prompt and documented in ADR-0046), the orchestrator writes only to `specs/<slug>/` paths. It does not write to `.claude/`, `docs/`, or any other directory. This is a system-prompt constraint, not a platform-enforced path restriction.
- **GitHub issue content:** The orchestrator reads GitHub issue title and body via the scoped GitHub MCP read tool. This content is passed to the grill skill as the initial problem statement — it is not executed as instructions. Prompt injection via a malicious issue body is mitigated by the grill skill's structured output extraction (EARS criteria, not free-form LLM instructions).
- **Plugin agent frontmatter validation (REQ-ORCH-020 / NFR-ORCH-007):** `check-agents.ts` runs in CI and rejects any plugin agent that declares `hooks`, `mcpServers`, or `permissionMode` in its YAML frontmatter. This prevents a plugin agent from escalating its own permissions. The orchestrator's expanded tool list (`Agent`, `Write`, `Edit`) is declared in frontmatter — this is expected and validated to be present only on the orchestrator definition.
- **Subagent tool isolation:** Subagents do not inherit the Agent tool. The platform hard limit (subagents cannot spawn subagents) ensures the star topology is enforced at the platform level, not just by convention.
- **Plugin bundle trust boundary:** The plugin bundle is distributed via the `dist/claude-plugin` orphan branch (ADR-0043). The bundle contents are generated by `build-claude-plugin.ts` from canonical sources — no hand-edited files in the bundle. Any modification to the canonical sources goes through the standard PR + CI pipeline.

#### Observability

The goal-loop has no external telemetry infrastructure. Observability is file-based.

| Observable | Mechanism | Who reads it |
|---|---|---|
| Current phase | `workflow-state.md#goal_loop.current_phase` | User (session resume), orchestrator (pre-flight checks) |
| HITL gate state | `workflow-state.md#goal_loop.hitl_state` | Orchestrator (session resume replay) |
| Stall events | `workflow-state.md#goal_loop.stall_counters` | Orchestrator (stall detection), user (stall gate prompt) |
| Artifacts produced | `workflow-state.md#goal_loop.artifacts_produced` | User (session resume prompt), orchestrator (pre-flight checks) |
| Wave progress | `workflow-state.md#goal_loop.wave_schedule` (implicit: which waves are complete vs. pending) | Orchestrator (wave advancement) |
| Session outcome | `session-summary.md` | User, teammates, enterprise auditors |
| Phase start/end times | `workflow-state.md#updated` timestamp, refreshed at each write | User (performance tracking) |

No structured logging to an external system is introduced in v1. If the implementation team needs richer observability during beta, they should append structured log entries to the `workflow-state.md` body rather than introducing external logging infrastructure.

---

### Requirements coverage

All 23 REQ-ORCH-NNN IDs are mapped below. Requirements covered by Parts A and B are noted for completeness; Part C addresses the architectural and structural concerns for each.

| REQ ID | Summary | Addressed in |
|---|---|---|
| REQ-ORCH-001 | Orchestrator dispatches subagents via Agent tool | Part C — Components §Orchestrator agent; Interaction contracts; ADR-0046 |
| REQ-ORCH-002 | Orchestrator owns workflow-state.md transitions | Part C — Components §Orchestrator agent; Data model §workflow-state.md; ADR-0046, ADR-0047 |
| REQ-ORCH-003 | Pre-flight precondition check before subagent dispatch | Part C — Components §Orchestrator agent; Data flow (pre-condition per phase); Interaction contracts (pre-conditions per spawn) |
| REQ-ORCH-004 | SPECORATOR_HEAVY_MODEL applied to heavy-tier subagents | Part C — Interaction contracts §architect, §dev, §reviewer (model selection note) |
| REQ-ORCH-005 | Slash commands unchanged for non-goal-loop use | Part C — System overview (orchestrator activated only via plugin settings.json); Security §Plugin bundle trust boundary |
| REQ-ORCH-006 | Goal-loop entry from free-text problem statement | Part A (flow); Part C — System overview (orchestrator as root session agent) |
| REQ-ORCH-007 | Goal-loop entry from GitHub issue reference | Part A (flow); Part C — Security §GitHub issue content; Components §Scope phase |
| REQ-ORCH-008 | Scope phase: EARS extraction and Gate 1 HITL | Part A (gate design); Part C — Components §Scope phase; Interaction contracts §grill skill; Data model §scope.md; ADR-0048 |
| REQ-ORCH-009 | Research wave: parallel analyst dispatch (1–5) | Part C — Components §Research wave scheduler; Data flow §happy path; Interaction contracts §analyst subagent |
| REQ-ORCH-010 | Research wave: de-duplicated synthesis into research.md | Part C — Components §Research wave scheduler; Interaction contracts §analyst subagent (post-condition); Data flow §research wave |
| REQ-ORCH-011 | Design synthesis: architect subagent, Gate 2 HITL | Part A (gate design); Part C — Components §Design synthesis phase; Interaction contracts §architect subagent |
| REQ-ORCH-012 | Plan phase: planner subagent, tasks.md with DAG edges | Part C — Components §DAG wave scheduler; Interaction contracts §planner subagent (expected output schema) |
| REQ-ORCH-013 | Implement waves: parallel dispatch in topological order | Part C — Components §DAG wave scheduler, §Implement wave executor; Interaction contracts §dev/qa subagent |
| REQ-ORCH-014 | Stall detection: HITL after 3 unproductive retries | Part A (stall gate design); Part C — Components §Stall detector; Data model §workflow-state.md stall_counters; Data flow §stall path; RISK-ORCH-005 |
| REQ-ORCH-015 | Review phase: validation against EARS criteria, Gate 3 HITL | Part A (gate design); Part C — Components §Review phase; Interaction contracts §reviewer/qa subagent |
| REQ-ORCH-016 | Session summary artifact at loop completion | Part C — Components §Session summary writer; Data model §session-summary.md; ADR-0048 |
| REQ-ORCH-017 | Plugin bundle includes valid .claude-plugin/plugin.json | Part C — Components §Plugin manifest; Data model §plugin.json |
| REQ-ORCH-018 | Plugin bundle includes settings.json with agent: orchestrator | Part C — Components §Plugin manifest; Data model §settings.json; Key decision D7 |
| REQ-ORCH-019 | build-claude-plugin.ts generates both files without manual editing | Part C — Components §build-claude-plugin.ts; Key decision D11 |
| REQ-ORCH-020 | check-agents.ts rejects hooks, mcpServers, permissionMode in frontmatter | Part C — Security §Plugin agent frontmatter validation; ADR-0046 §Compliance |
| REQ-ORCH-021 | Zero behavioural change for non-plugin users | Part C — System overview (orchestrator active only when plugin enables it); Security §Plugin bundle trust boundary |
| REQ-ORCH-022 | workflow-state.md written before every AskUserQuestion | Part A (noted at each gate); Part C — Data flow (explicit write before each gate call); Data model §workflow-state.md hitl_state; ADR-0047 |
| REQ-ORCH-023 | /issue:tackle absorbed as orchestrator entry mode | Part A (Flow A3); Part C — System overview (orchestrator detects issue reference pattern) |

---

### Open questions

The following items require empirical validation during implementation beta and are tracked as open questions in `requirements.md`. They are not blockers for the specification:

1. **`settings.json` agent key priority resolution:** Exact behaviour when the plugin's `settings.json` specifies `agent: "orchestrator"` and the project also has a `.claude/settings.json` with a different `agent` key. Needs testing against the Claude Code runtime; document as known behaviour before GA.

2. **Wave scheduler performance at scale:** Worktree creation time with 5 parallel subagents on a large monorepo may become a bottleneck. Measure during beta using the `workflow-state.md#updated` timestamp mechanism; set an explicit threshold if warranted (candidate: wave execution wall-clock time ≤ 2 minutes per wave for standard repo sizes).

3. **Stall detection threshold calibration:** The 3-retry maximum (NFR-ORCH-003) requires empirical validation. If beta testing reveals it is too tight for complex tasks, it should be raised via a spec amendment before general availability.

---

## Quality gate

- [x] UX: primary flows mapped (10 flows A1–A10); IA clear; empty/loading/error states prescribed (no-input welcome, issue-fetch failure, grill failure, wave error, corrupted state).
- [x] UI: key screens identified (12-state table); CLI design system conventions referenced (tokens, component patterns, microcopy rules).
- [x] Architecture: components (12), data flow (happy path + stall path), integration points (grill skill, 6 subagent spawn contracts, GitHub MCP) all named.
- [x] Alternatives considered and rejected with rationale (LangGraph, CrewAI, Agent teams — in research.md; referenced from Part C).
- [x] Irreversible architectural decisions have ADRs: ADR-0046 (orchestrator tool expansion), ADR-0047 (workflow-state.md schema extension), ADR-0048 (scope.md + session-summary.md artifact types).
- [x] Risks have mitigations: RISK-ORCH-001–015 documented with architecture-level mitigations.
- [x] Every PRD requirement is addressed: all 23 REQ-ORCH-NNN IDs appear in the requirements coverage table.
