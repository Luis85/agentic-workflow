---
id: DESIGN-OODA-001
title: OODA Loop Plugin — Design
stage: design
feature: ooda-loop-plugin
status: accepted
owner: architect
collaborators:
  - ux-designer
  - ui-designer
  - architect
inputs:
  - PRD-OODA-001
  - RESEARCH-OODA-001
adrs:
  - ADR-0046
  - ADR-0047
created: 2026-05-13
updated: 2026-05-13
---

# Design — OODA Loop Plugin

## Context

*To be filled by ux-designer, ui-designer, and architect.*

---

## Part A — UX

### A1. User flows

---

#### Flow 1 — First-run wizard (REQ-OODA-022, REQ-OODA-023, REQ-OODA-024)

The first-run path must produce a working brief before it asks for anything. The wizard auto-detects what it can and presents conclusions, not questions.

```mermaid
flowchart TD
    A([User invokes /ooda:brief]) --> B{ooda-sources.yaml\nexists?}
    B -- No --> C[Orchestrator enters\nfirst-run wizard]
    B -- Yes --> FLOW2([Go to Flow 2])

    C --> D[Display warm welcome message\nand intent statement]
    D --> E[Run: git remote -v\nto detect owner/repo]
    E --> F{Remote\ndetected?}

    F -- Yes --> G[Generate ooda-sources.yaml\npre-filled with owner/repo\nand all 5 sources enabled]
    F -- No --> H[Generate ooda-sources.yaml\nwith placeholder owner/repo\nand all 5 sources enabled\nAdd notice: update repo field before next run]

    G --> I[Display generated file contents\nto user]
    H --> I

    I --> J[Prompt: Confirm and run\nfirst brief? Y/n]
    J -- No --> K[Write ooda-sources.yaml to disk\nExit with setup-complete message]
    J -- Yes --> L[Write ooda-sources.yaml to disk]

    L --> M{GitHub MCP\nserver configured?}
    M -- No --> N[Run Observe with\ngit_log source only\nSkip remaining 4 sources]
    M -- Yes --> O[Run Observe with\nall enabled sources]

    N --> P[Orient runs\nnotes first-run context\nno prior state.md]
    O --> P

    P --> Q[Decide runs]
    Q --> R[Render inline brief\nwith first-run notice in Status section]
    R --> S[Write briefs/YYYY-MM-DD.md]
    S --> T[Write memory/state.md\ninitial seed]
    T --> U[Append first entry to\nmemory/events.jsonl]
    U --> V[Display feedback prompt]
    V --> W([Done — first brief complete])
```

**Welcome message copy (REQ-OODA-022):**

```
OODA Loop — first run detected.

No ooda-sources.yaml found. Setting up your daily brief now.
Detecting project configuration...
```

This is the only place in the plugin that announces itself by name. Subsequent runs are silent on setup.

---

#### Flow 2 — Normal daily brief (REQ-OODA-001, REQ-OODA-002, REQ-OODA-003)

The happy path: all 5 sources available, memory exists, user invokes on an established workspace.

```mermaid
flowchart TD
    A([User invokes /ooda:brief]) --> B[Orchestrator reads\nooda-sources.yaml\nand memory/state.md]
    B --> C{state.md\nexceeds 3000 tokens?}
    C -- Yes --> D[Invoke summariser\nRe-derive state.md from\nlast 14 events.jsonl entries]
    C -- No --> E
    D --> E[Display progress indicator:\nCollecting signals...]

    E --> F[Dispatch all enabled\nsource sub-workers\nin parallel]

    F --> F1[git_log sub-worker]
    F --> F2[github_issues sub-worker]
    F --> F3[github_prs sub-worker]
    F --> F4[ci_status sub-worker]
    F --> F5[workflow_state_files sub-worker]

    F1 & F2 & F3 & F4 & F5 --> G[Update progress indicator\nas each source completes\ne.g. Observe 3/5 sources complete]

    G --> H{Majority of sources\nunavailable?}
    H -- Yes --> FLOW4([Go to Flow 4])
    H -- No --> I[Merge all source outputs\ninto ooda-runs/timestamp/observe.md]

    I --> J[Display: Orienting...]
    J --> K[Orient agent reads\nobserve.md + state.md]
    K --> L[Orient writes orient.md\nUpdates state.md focus_signals block]

    L --> M[Display: Deciding...]
    M --> N[Decide agent reads\norient.md + state.md]
    N --> O[Decide writes decision.md\nRanked list of 3-5 actions]

    O --> P[Orchestrator renders\ninline brief\n5-section structure]
    P --> Q[Write briefs/YYYY-MM-DD.md]
    Q --> R{Tier 1 actions\nin ranked list?}
    R -- Yes --> FLOW3([Go to Flow 3])
    R -- No --> S
    FLOW3 --> S

    S --> T[Display feedback prompt:\nWas this brief useful?...]
    T --> U[User responds or presses Enter]
    U --> V[Append run entry\nto memory/events.jsonl]
    V --> W[Clean up\nooda-runs/timestamp/]
    W --> X([Done])
```

---

#### Flow 3 — Tier 1 action dispatch (REQ-OODA-028, REQ-OODA-029, REQ-OODA-031, REQ-OODA-032)

This flow begins after the brief has been rendered. The user has read the brief and is now offered non-destructive actions to execute immediately.

```mermaid
flowchart TD
    A([Brief has rendered]) --> B[Orchestrator evaluates\nranked action list\nfor Tier 1 eligibility]

    B --> C{Any Tier 1\neligible actions?}
    C -- No --> DONE([Skip to feedback prompt — Flow 2])

    C -- Yes --> D[For each Tier 1 action:\ncheck workflow_triggers list\nin ooda-sources.yaml]

    D --> E{Action label in\nworkflow_triggers?}
    E -- Yes --> F[Reclassify action as Tier 2\nAdd to blocked list]
    E -- No --> G[Retain as Tier 1 eligible]

    F & G --> H[Display numbered selection prompt\nlisting all Tier 1 eligible actions\nwith a skip option\nBlock Tier 2 actions with warning]

    H --> I[User selects action numbers\nor types 0 to skip]

    I -- Skip / 0 --> DONE2([Return to Flow 2 — feedback prompt])

    I -- Selection made --> J[For each selected action\nin selection order:]

    J --> K[Execute action\nvia GitHub MCP]
    K --> L[Display success notification:\nAdded label X to PR N\nUndo within 60 s? y/N]

    L --> M{User responds y\nwithin 60 seconds?}
    M -- Yes --> N[Reverse the action\nDisplay: Action reversed]
    M -- No / timeout --> O[Finalise action\nLog to events.jsonl\nProceed to next selected action]

    N --> P{More selected\nactions?}
    O --> P
    P -- Yes --> J
    P -- No --> DONE3([Return to Flow 2 — feedback prompt])
```

**Key UX decisions for Flow 3:**

- The numbered prompt lists actions exactly as Decide ranked them. The user sees action text, target (e.g., "PR #17"), and a one-word effort indicator.
- Tier 2 blocked actions appear at the bottom of the list, visually separated, prefixed with a warning symbol and the manual-execution note. They are informational, not selectable.
- The 60-second undo window is stated with explicit deadline language, not relative phrasing. The prompt states the countdown clearly.
- Multiple selections are executed serially, not in parallel, so each undo window is presented cleanly before the next action fires.

---

#### Flow 4 — Majority-source failure path (REQ-OODA-027)

Triggered when 50% or more of enabled sources are unavailable after Observe completes.

```mermaid
flowchart TD
    A([Observe phase completes]) --> B[Count unavailable sources\nagainst enabled source total]

    B --> C{Unavailable count\n>= 50% of enabled?}
    C -- No --> FLOW2([Return to Flow 2 — Orient phase])

    C -- Yes --> D[Display majority-failure warning:\nN of M sources unavailable.\nBrief will be low-fidelity\ncontinue or abort? c/A]

    D --> E{User responds}
    E -- Abort / default / A --> F[Exit run cleanly\nNo write to events.jsonl\nNo write to briefs/\nDisplay: Run aborted]
    E -- Continue / c --> G[Display: Proceeding with partial data]
    G --> H[Orient runs\nqualifies synthesis explicitly\nfor absent sources]

    H --> I[Decide runs\non partial Orient output]
    I --> J[Brief renders\nStatus section notes partial-data qualification\nFooter marks unavailable sources clearly]
    J --> K([Return to Flow 2 at Tier 1 check])
```

**Abort behaviour (REQ-OODA-027):** an aborted run leaves no trace in `briefs/` or `events.jsonl`. The user's workspace is unchanged. This is the safe default; continuing a low-fidelity run is an explicit opt-in.

---

### A2. Information architecture

The plugin's artifacts divide into three tiers of user proximity: daily-touch, setup-once, and system-managed.

```
workspace root/
├── ooda-sources.yaml          ← setup-once; user edits to add/remove sources or
│                                 update workflow_triggers; auto-generated on first run
│
├── briefs/                    ← daily-touch; primary output the user reads
│   ├── 2026-05-13.md          ← today's brief; one file per day by default
│   └── 2026-05-13-T1430.md    ← second brief same day gets a timestamp suffix
│
├── memory/                    ← system-managed; user may read but should not edit
│   │                              except for the Pinned Constraints section of state.md
│   ├── state.md               ← current project orientation; Orient updates after each run;
│   │                              human-editable ONLY in the Pinned Constraints section
│   └── events.jsonl           ← append-only run log; never edit by hand
│
├── plugins/ooda/              ← setup-once; plugin files; do not edit during normal use
│   ├── .claude-plugin/
│   │   └── plugin.json
│   ├── skills/ooda/
│   │   └── SKILL.md           ← command entry point: /ooda:brief
│   ├── agents/
│   │   ├── observe.md
│   │   ├── orient.md
│   │   ├── decide.md
│   │   └── act.md
│   └── settings.json
│
└── ooda-runs/<timestamp>/     ← system-managed; ephemeral; auto-deleted after each run
    ├── observe.md
    ├── orient.md
    └── decision.md
```

**Navigation model:**

The plugin has no interactive navigation surface. All user touch points are either the terminal output during a run, or static files read after the fact.

| Artifact | When a user touches it | How they reach it |
|---|---|---|
| Inline brief | During every run | It appears in the Claude chat/terminal output |
| `briefs/YYYY-MM-DD.md` | When reviewing past briefs | Direct file open; `git log -- briefs/` shows history |
| `ooda-sources.yaml` | Once at setup; occasionally to tune sources | Direct file edit in any editor |
| `memory/state.md` (Pinned Constraints section only) | When adding a project-level constraint the user wants Orient to always respect | Direct file edit; the section is clearly marked |
| `memory/state.md` (other sections) | Read-only; inspect to understand why Orient reasoned as it did | Direct file open |
| `memory/events.jsonl` | Read-only; used by the summariser; not a user-facing artifact | Direct file open; one line per run |
| Plugin files under `plugins/ooda/` | Only when updating plugin version | Direct file edit or plugin update command |

**Deep-link convention:**

There is no URL-based deep linking in a CLI plugin. The equivalent is the command entry point `/ooda:brief`. Brief files are addressable by date: `briefs/YYYY-MM-DD.md` with a predictable name the user can resolve from the run date.

**Daily workflow:**

A user opening a work session types `/ooda:brief`. They read the inline brief (30–90 seconds), optionally select Tier 1 actions, type or skip feedback, and proceed to their work. They do not visit any files unless they want to review a past brief or adjust their source configuration.

---

### A3. Empty, loading, and error states

#### Empty states

**Empty — first run (no `ooda-sources.yaml`)**

Trigger: user invokes `/ooda:brief` and the config file does not exist.

This is not an error; it is an expected starting point. The tone is welcoming and action-oriented. The wizard begins immediately without asking the user to do anything first.

Copy:

```
OODA Loop — first run detected.

No ooda-sources.yaml found. Setting up your daily brief now.
Detecting project configuration...

  Detected repository: github.com/acme/my-project
  Generated ooda-sources.yaml with 5 sources enabled.

Review the configuration above.
Run a first brief now? [Y/n]
```

If git remote detection fails, the repo detection line is replaced with:

```
  Could not detect repository from git remote.
  ooda-sources.yaml generated with placeholder owner/repo.
  Update the repo field before your next run.
```

The wizard proceeds in both cases. A missing remote does not block the first brief.

---

**Empty — first brief with no prior memory (no `memory/state.md`)**

Trigger: first-run wizard has completed; Orient runs for the first time; there is no prior state to compare against.

Orient synthesises from the current Observe output only. The resulting brief includes a note in the Status section:

```
### Status

First brief — no prior orientation context. The New Since Last Brief
section reflects current project state, not changes since a previous run.
```

This sets accurate expectations: the user will not see a delta on run one because there is no prior state to delta against. Subsequent runs will show genuine "new since last brief" entries.

---

#### Loading states

**Loading — Observe phase**

The user sees a progress indicator that updates as each source sub-worker completes. This gives real-time feedback during what may be the longest part of the run (REQ-OODA-002 dispatches all sub-workers in parallel; collection can take up to a minute on slow network connections).

Display pattern (updates in place as sources complete):

```
Collecting signals...

  git_log             complete
  github_issues       complete
  github_prs          running...
  ci_status           running...
  workflow_state_files complete

  Observe [3/5 sources complete]
```

Once all sub-workers have returned (success or failure), the progress block finalises and Orient begins.

**Loading — Orient phase**

Orient is a synthesis pass and takes a few seconds to a minute.

```
Orienting...
```

No detailed sub-step progress is shown during Orient; the single line is sufficient. Users should not be watching a spinner for longer than they would wait for a terminal command to return.

**Loading — Decide phase**

```
Deciding...
```

Same pattern as Orient. The brief follows immediately after this resolves.

The three phase labels (Collecting signals → Orienting → Deciding) map directly to the OODA model the feature is named after. Users who know the OODA acronym will recognise the progression. Users who do not will see a plain three-step sequence.

---

#### Error states

**Error — single source unavailable (REQ-OODA-025, REQ-OODA-026)**

Trigger: one source sub-worker fails (network error, auth failure, timeout).

This is a non-fatal condition. The Observe phase continues. The unavailability is recorded in the observation file and surfaced in the brief footer, not as an interrupting error during the run.

The Observe progress indicator marks the source:

```
  ci_status           unavailable (HTTP 401 Unauthorized)
```

The brief footer (REQ-OODA-017):

```
Sources: git_log ✓  github_issues ✓  github_prs ✓  ci_status ✗ (HTTP 401)  workflow_state_files ✓
Orient memory: state.md v47, last summarised 2026-05-07
```

The Status section of the brief does not call out the single failure unless Orient judges that the missing source materially affects the orientation quality. If it does, Orient includes a qualification sentence: "Note: CI status was unavailable — this brief reflects git and issue signals only."

---

**Error — majority sources unavailable (REQ-OODA-027)**

Trigger: 50% or more of enabled sources return absence notices after Observe.

This interrupts the normal flow before Orient. The user gets an explicit warning and a binary choice.

Copy:

```
3 of 5 sources unavailable.

  github_issues       unavailable (connection timeout)
  github_prs          unavailable (connection timeout)
  ci_status           unavailable (HTTP 503)

Brief will be low-fidelity — continue or abort? [c/A]
```

The default is abort (capital A). Continuing is an explicit opt-in (lowercase c). This matches the principle that a low-confidence brief should require positive intent to produce, not passive acceptance.

If the user continues, the brief Status section carries:

```
### Status

Partial data — 3 of 5 sources were unavailable. Orientation based on
git_log and workflow_state_files only. Confidence in this brief is reduced.
```

---

**Error — all sources unavailable**

Trigger: every enabled source returns an absence notice. This is a more severe version of the majority-failure case.

The majority-failure warning copy is adjusted to reflect the total:

```
5 of 5 sources unavailable.

  git_log             unavailable (not a git repository)
  github_issues       unavailable (connection timeout)
  github_prs          unavailable (connection timeout)
  ci_status           unavailable (HTTP 503)
  workflow_state_files unavailable (specs/ directory not found)

No signals available. Brief cannot be produced — aborting.
```

When all sources are unavailable, the run aborts automatically without offering a continue option. A brief produced from zero signals is not a degraded brief; it is fabrication. This case exits without writing to `events.jsonl` or `briefs/`, matching the abort behaviour from Flow 4.

The user sees a single clear exit message:

```
Run aborted. Check your workspace configuration and source availability before trying again.
```

---

**Error — JSONL append failure (disk full, permission error)**

Trigger: the run has completed successfully and the brief has been rendered, but the `events.jsonl` append step fails.

The brief has already been shown inline and written to `briefs/`. The run's value to the user has been delivered. The JSONL failure is non-fatal for the immediate brief but will affect the Orient memory on the next run.

The orchestrator shows a non-blocking warning after the feedback prompt completes:

```
Note: Could not append to memory/events.jsonl — disk full or permission error.
This run will not contribute to Orient memory. The inline brief and briefs/ file
were not affected.
```

The run exits normally after this notice. The user is not left with an incomplete or ambiguous terminal state.

---

### A4. Accessibility considerations

This plugin's entire interface is text in a terminal or Claude chat output. There is no graphical UI. The accessibility considerations below address the medium: terminal text readability, scannability, keyboard operation, and compatibility with screen readers that operate over terminal output.

---

**Readability and whitespace**

The brief uses consistent blank-line separation between sections. Section headers use markdown `###` level three headings, which render visually as bold text in most terminal markdown renderers and as heading elements when the output is read in a markdown viewer.

Rules:
- One blank line before each section header.
- One blank line after each section header before the section body.
- Bullet list items use a single `-` prefix with one space. No nested bullets in the brief body (nesting adds scanning overhead without benefit in a brief).
- The footer is separated from the brief body by a horizontal rule (`---`).

**Symbol usage**

Symbols serve as visual anchors, not as the sole carrier of meaning. Every symbol has adjacent text:

| Symbol | Meaning | Adjacent text requirement |
|---|---|---|
| ✓ | Source available or action succeeded | Always followed by source name or action description |
| ✗ | Source unavailable or action failed | Always followed by source name and reason in parentheses |
| ⚠ | Anomaly or warning | Always followed by the anomaly or warning text on the same line |

No symbol appears as a standalone heading or status indicator without text. "✓" alone is not a valid status; "git_log ✓" is.

The ⚠ Anomalies section header includes the symbol in the heading text itself (REQ-OODA-016). The heading reads "⚠ Anomalies" — the symbol is a prefix to a noun, not a standalone icon. Each entry within the section also carries the ⚠ prefix to maintain visual consistency when the section has multiple items.

---

**Scannability (NFR-OODA-001)**

The brief must be readable in under 3 minutes. The structure enforces this:

- **Status** is a single sentence. If the user reads only this section they have the essential signal.
- **New Since Last Brief** is a bullet list. Each bullet is one item. No prose paragraphs.
- **Blocked or At Risk** is a bullet list. An empty section shows "Nothing blocked ✓" — a positive confirmation, not a blank.
- **⚠ Anomalies** (conditional) is a bullet list of contradictions. Present only when Orient has detected one or more.
- **Recommended Actions** is a numbered list, 3–5 items. Each item has a one-line description, a parenthetical signal basis, and an effort size. No item should require the user to re-read it to understand what to do.

The five-section order is fixed (REQ-OODA-016). Users who run the brief daily develop positional memory: Status is always first, Actions are always last. This reduces cognitive overhead on every subsequent run.

---

**Screen reader compatibility**

Terminal output is sequential text. Screen readers that read terminal output will encounter the brief in document order. The section hierarchy uses markdown heading syntax, which assistive tools that parse markdown will interpret correctly.

Requirements:
- Section headers are in markdown heading syntax, not created from ASCII box-drawing characters or symbol sequences.
- Status indicators (✓, ✗, ⚠) are preceded by their associated text label so that a screen reader reading left-to-right provides meaning before encountering the symbol.
- The footer lists source names before their status symbols so the sequence reads "git_log success" not "success git_log" when linearised.
- Numbered action items use standard markdown numbered list syntax so screen readers announce the item number correctly.

---

**Keyboard-only operation**

All interactive prompts in this plugin are answered at the keyboard. There is no mouse interaction at any point.

Prompts and their accepted inputs:

| Prompt | Accepted inputs | Default |
|---|---|---|
| First-run: confirm config | `Y`, `y`, `N`, `n`, Enter | Enter = Yes (run brief) |
| Majority-failure: continue or abort | `c`, `C`, `A`, `a`, Enter | Enter = Abort |
| Tier 1 action selection | One or more space-separated numbers, `0`, Enter | Enter = Skip |
| 60-second undo window | `y`, `Y`, `N`, `n`, Enter, timeout | Enter or timeout = keep action |
| Feedback prompt | Any text, Enter | Enter = skip |

No prompt requires a pointing device. No prompt requires a modifier key. All prompts specify their accepted inputs in their text. No prompt uses a bare "press any key to continue" pattern — each prompt names its options explicitly.

---

**Undo window clarity (REQ-OODA-029)**

The 60-second undo window is the most time-sensitive user interaction in the plugin. The prompt must communicate the deadline without ambiguity.

The notification format is:

```
✓ Added label `needs-review` to PR #17 — undo within 60 s? [y/N]
```

This format:
- States the action taken (what happened).
- Names the target (PR #17).
- States the time window (60 s) explicitly.
- Shows the default (capital N = keep the action) without requiring the user to remember which direction the default goes.

The countdown is in seconds, not minutes, because 60 seconds is too short to be treated as a minute-scale window. "60 s" is honest about the tightness of the window.

If the user is running multiple selected Tier 1 actions, the undo prompt appears for each action before the next action executes. Actions are not batched into a single multi-undo prompt, because the consequence of each action is distinct and the user should confirm or reverse each independently.

---

### A4. Requirements coverage (Part A)

| Requirement | Addressed in | Notes |
|---|---|---|
| REQ-OODA-001 — Manual invocation and phase sequence | Flow 2 | Step-by-step sequence maps all three phases |
| REQ-OODA-002 — Parallel Observe dispatch | Flow 2, Loading — Observe phase | Progress indicator communicates parallel execution |
| REQ-OODA-003 — Per-run scratch directory | IA section (system-managed tier) | Ephemeral directory noted; auto-delete after run |
| REQ-OODA-004 — Source manifest controls enabled sources | Flow 2, IA section | Sources read from ooda-sources.yaml; noted in daily workflow |
| REQ-OODA-005 — Default v1 source set | Flow 1 (wizard generates file with 5 sources) | |
| REQ-OODA-006 — Orient feedback shapes next Observe | Flow 2 (state.md focus_signals block update step) | |
| REQ-OODA-007 — Observe content quoted verbatim | Not a UX concern; no user-visible state | Architect scope |
| REQ-OODA-008 — Orient reads state.md and observe.md | Flow 2 (Orient step) | |
| REQ-OODA-009 — Belief decay flagging | Not a user-facing interaction in v1; surfaces via brief content | Architect scope; Orient produces content |
| REQ-OODA-010 — Anomaly emphasis | Brief structure (⚠ Anomalies section), A4 symbol rules | REQ-OODA-016 drives section presence/absence |
| REQ-OODA-011 — Pinned Constraints never overwritten | IA section (human-editable section noted) | Architect enforcement; IA documents the editing boundary |
| REQ-OODA-012 — Weekly summariser | Flow 2 (pre-flight token check) | |
| REQ-OODA-013 — Observed content not interpreted as instructions | Not a UX concern | Architect / prompt-engineering scope |
| REQ-OODA-014 — Ranked action list capped at 5 | Brief structure (Recommended Actions section); A3 scannability | |
| REQ-OODA-015 — Blocking severity ranks highest | Brief structure (numbered ranked list) | Ranking logic is Decide-phase scope; UX surfaces the result |
| REQ-OODA-016 — Five-section brief structure | A3 scannability, empty states (first-run brief note) | Section order and presence rules documented |
| REQ-OODA-017 — Brief footer | A3 error states (single source, majority failure) | Footer format documented with symbol usage |
| REQ-OODA-018 — Brief persisted to briefs/ | Flow 2, IA section | File naming convention documented |
| REQ-OODA-019 — Run entry appended to events.jsonl | Flow 2, error state (JSONL append failure) | Non-fatal failure path documented |
| REQ-OODA-020 — Post-brief feedback prompt | Flow 2, Flow 3, A4 keyboard table | Exact prompt copy documented |
| REQ-OODA-021 — Summariser updates orient_priority | Not a user-visible state change | Architect scope |
| REQ-OODA-022 — First-run wizard detects missing config | Flow 1 | |
| REQ-OODA-023 — Wizard generates ooda-sources.yaml | Flow 1 (wizard steps with copy) | |
| REQ-OODA-024 — First-run produces brief from git log only | Flow 1 (MCP check branch), empty state (first brief) | Notice copy documented |
| REQ-OODA-025 — Source failure writes absence notice | Error — single source unavailable | Observe progress indicator shows failure inline |
| REQ-OODA-026 — Orient qualifies analysis for absent sources | Error — single source unavailable (Status section qualification) | |
| REQ-OODA-027 — Majority-source failure triggers warning | Flow 4, Error — majority sources unavailable | Continue/abort prompt with exact copy |
| REQ-OODA-028 — Tier 1 action selection prompt | Flow 3 | Numbered prompt with skip option |
| REQ-OODA-029 — Tier 1 auto-execute with 60-second undo | Flow 3, A4 undo window clarity | Exact notification format documented |
| REQ-OODA-030 — settings.json ships Tier 1 allow / Tier 3 deny rules | Not a UX concern | Architect scope |
| REQ-OODA-031 — Workflow-triggering label upgraded to Tier 2 | Flow 3 (Tier 2 blocked items in selection prompt) | Warning copy documented |
| REQ-OODA-032 — Tier 1 prompt omitted when no eligible actions | Flow 3 (no Tier 1 actions branch) | |

---

## Part B — UI

> **Medium note.** This plugin's entire interface is terminal / Claude chat text. There is no graphical UI, no component library, and no CSS token system. "Tokens" in this section are markdown and text-formatting conventions that must be applied consistently across all rendered output states. "Components" are reusable output patterns — fixed text structures, not web components.

---

### B1. Key screens / states

"Screens" in a CLI context are distinct rendered output states: what the user sees in the terminal at a given moment in the run lifecycle. Each state has a single purpose and maps to a concrete format defined elsewhere in this section.

| State | Purpose | Format defined in |
|---|---|---|
| First-run welcome message | Introduce the plugin and announce auto-detection is running; only moment the plugin names itself | B4 §1, Flow 1 (Part A) |
| First-run config confirmation prompt | Show generated `ooda-sources.yaml` contents and ask the user to confirm before writing | B4 §2, Flow 1 |
| Progress indicator — Observe phase | Show parallel source collection in real time so the user knows the run is active | B2 Progress line, B4 §5 |
| Progress indicator — Orient phase | Single-line signal that synthesis is in progress | B2 Progress line, B4 §5 |
| Progress indicator — Decide phase | Single-line signal that ranking is in progress | B2 Progress line, B4 §5 |
| Summariser running notice | Inform the user that state.md is being condensed before Observe begins | B4 §14 |
| Majority-source failure warning | Interrupt before Orient with count of unavailable sources; offer continue/abort | B4 §6–7, Flow 4 (Part A) |
| Inline brief — all sources available | Primary output; five-section structure; standard footer | B2 Brief section header, Recommended action item, Brief footer |
| Inline brief — partial sources | Same structure; Status section carries partial-data qualification; footer marks failed sources with ✗ | B2 Absence notice, B4 §4 |
| Inline brief — first run | Same structure; Status section carries first-run notice; footer notes git-log-only and MCP notice | B4 §3–4 |
| Tier 1 action selection menu | Post-brief numbered list of eligible actions; Tier 2 blocked items separated at bottom | B2 Tier 1 selection menu, B4 §8 |
| Tier 1 execution notification and undo | Per-action success confirmation with 60-second undo prompt | B2 Undo prompt, B4 §10–12 |
| Tier 2 blocked action notice | Informational notice below Tier 1 list; not selectable | B4 §9 |
| Feedback prompt | Single-line post-brief question; Enter skips | B2 Feedback prompt, B4 §13 |
| Abort confirmation | Shown after user aborts at majority-failure warning | B4 §15 |
| JSONL append failure notice | Non-blocking post-run warning when events.jsonl cannot be written | B4 §16 |

---

### B2. Components (output patterns)

These patterns are the building blocks from which all rendered states are assembled. Every component specifies its exact format; implementations must not deviate without a design change.

---

#### Brief section header

Top-level sections of the inline brief use `##` (H2) markdown. The brief title is the only H2. Body sections use `###` (H3). The anomaly section embeds the `⚠` symbol in the heading text.

Format:

```
## Project Brief — YYYY-MM-DD [HH:MM]

### Status

### New Since Last Brief

### Blocked or At Risk

### ⚠ Anomalies

### Recommended Actions
```

Rules:
- One blank line before each `###` header.
- One blank line after each `###` header and before the section body.
- The `⚠ Anomalies` section is omitted entirely when Orient identifies no anomalies (REQ-OODA-016). It is never shown with an empty body.
- Section order is fixed. The user develops positional memory across daily runs.

---

#### Recommended action item

Each item in the Recommended Actions section is a numbered markdown list entry. Format:

```
1. **[Action description]** — [Rationale sentence]. *(Signal: [source name(s)]. Effort: [S/M/L])*
```

Example:

```
1. **Add label `needs-review` to PR #17** — PR has been open 6 days without a reviewer assigned; merge-conflict risk is accumulating. *(Signal: github_prs. Effort: S)*
```

Rules:
- Action description is bold.
- Rationale is plain text, one sentence maximum.
- Signal basis and effort are italicised and parenthetical, on the same line.
- Effort tokens are `[S]`, `[M]`, or `[L]`. In the brief body, the brackets are omitted and the letter follows "Effort: " directly (see B3).
- No nested sub-bullets under an action item.
- 3–5 items maximum (REQ-OODA-014). Ranked highest-priority first.

---

#### Anomaly block

Each entry in the `⚠ Anomalies` section carries the `⚠` symbol prefix on the same line as the entry text.

Format:

```
- ⚠ [Anomaly description stating the contradiction — observed state vs. recorded belief.]
```

Example:

```
- ⚠ Feature X `workflow-state.md` reports `stage: complete` but `memory/state.md` records Feature X as in-progress. Orient has updated the belief; verify the spec file is not a stale copy.
```

Rules:
- Each anomaly is a single bullet. No prose paragraphs.
- The `⚠` symbol is always followed by a single space and then the anomaly text.
- Text states the contradiction explicitly (what was observed, what was recorded).

---

#### Brief footer

The footer is separated from the brief body by a `---` horizontal rule. It contains two lines: the source status table and the Orient memory metadata line.

Format:

```
---

**Brief generated:** YYYY-MM-DD HH:MM
Sources: git_log ✓  github_issues ✓  github_prs ✓  ci_status ✗ (HTTP 401)  workflow_state_files ✓
Orient memory: state.md v47, last summarised 2026-05-07
```

Rules:
- Source names appear before their status symbol (REQ accessibility rule from Part A A4: screen readers read name then symbol, not symbol then name).
- `✓` indicates the source returned data successfully.
- `✗` indicates the source was unavailable. The reason is shown in parentheses immediately after the symbol, on the same line.
- All configured sources appear in the footer whether available or not (REQ-OODA-017).
- The `state.md` version counter is an integer incremented by Orient on each write. "last summarised" is the date of the most recent summariser pass, or "never" on first run.
- The "Brief generated" timestamp is the moment the orchestrator finished rendering the brief.

---

#### Absence notice (Observe progress indicator variant)

When a source sub-worker fails, the Observe progress indicator marks it inline:

```
  [source name]       unavailable ([reason])
```

Example:

```
  ci_status           unavailable (HTTP 401 Unauthorized)
```

Rules:
- Source name is left-aligned, padded with spaces to align with sibling entries.
- "unavailable" is the fixed status word. Never "failed", "error", or "down".
- Reason is in parentheses with no leading space after the opening parenthesis.

---

#### Progress line

During each phase, the orchestrator emits a live progress display. For Observe, this is a multi-line block that updates as sub-workers complete. For Orient and Decide, it is a single line.

**Observe phase block:**

```
⚙ Collecting signals...

  git_log             complete
  github_issues       complete
  github_prs          running...
  ci_status           running...
  workflow_state_files complete

  Observe [3/5 sources complete]
```

Rules:
- The block header uses the `⚙` symbol followed by a space and the phase verb.
- Source status words are `complete`, `running...`, or `unavailable ([reason])`.
- The counter line `Observe [N/M sources complete]` updates in place as sub-workers finish.
- Once all sub-workers return, the counter shows the final tally before the phase transitions.

**Orient phase line:**

```
⚙ Orienting...
```

**Decide phase line:**

```
⚙ Deciding...
```

Rules for single-line phases: the `⚙` symbol is followed by a space and a present-participle verb. No sub-step detail is shown.

---

#### Tier 1 selection menu

After the brief renders, the Tier 1 action selection prompt is a numbered list of eligible actions followed by a skip option. Tier 2 blocked actions appear below a separator with a `⚠` prefix and are not selectable.

Format:

```
Actions available — select by number (space-separated), or 0 to skip:

  1. Add label `needs-review` to PR #17  [S]
  2. Post comment on issue #42: "Investigating — linked to PR #17"  [S]
  3. Add reviewer @alice to PR #23  [S]

  0. Skip all actions

  --- Blocked (execute manually) ---
  ⚠ Adding label `deploy` triggers a workflow — execute manually
```

Rules:
- Header line uses sentence-case and ends with a colon.
- Each Tier 1 action is indented two spaces and numbered from 1. The action text matches Decide's description verbatim. The effort token `[S]`, `[M]`, or `[L]` appears at the end of the line.
- The skip option is always `0. Skip all actions` and appears after all numbered actions.
- A blank line separates the numbered list from the skip option.
- Tier 2 blocked actions appear after a `---` separator line with a header `Blocked (execute manually)`. Each blocked item uses the `⚠` prefix.
- Multiple numbers may be entered space-separated. Actions execute serially in the order listed, not the order entered.

---

#### Undo prompt

After each Tier 1 action executes, an undo notification is shown before the next action runs.

Format:

```
✓ [Action taken description] — undo within 60 s? [y/N]
```

Example:

```
✓ Added label `needs-review` to PR #17 — undo within 60 s? [y/N]
```

Rules:
- The `✓` symbol is followed by a space and a past-tense description of the completed action (REQ-OODA-029).
- "undo within 60 s?" is fixed copy.
- `[y/N]` shows the options; capital `N` signals the default (keep the action).
- The countdown is expressed as "60 s", not "1 minute" — the tightness of the window must be communicated honestly.
- The prompt waits for up to 60 seconds. If no response is received, the action is finalised automatically (default N behaviour).

---

#### Feedback prompt

The post-brief feedback prompt is a single line. It appears after the Tier 1 action flow (or after the brief if no Tier 1 actions are presented).

Format:

```
Was this brief useful? Any signal missed or noise to cut? (Press Enter to skip)
```

Rules:
- This is the exact text required by REQ-OODA-020. Do not paraphrase.
- No prompt symbol prefix (no `⚙`, no `⚠`). The question stands alone.
- Enter with no text records an empty `user_feedback` value. Any text is recorded verbatim.
- The prompt does not block any subsequent orchestrator action — it is the final interactive step before `events.jsonl` is appended.

---

### B3. Tokens

Tokens are the markdown and text-formatting conventions that must be applied consistently. They are the "design system" for this terminal interface.

| Token | Value | Usage |
|---|---|---|
| `section_header` | `##` (H2 markdown) | Brief title only: `## Project Brief — YYYY-MM-DD [HH:MM]` |
| `subsection_header` | `###` (H3 markdown) | Top-level brief sections: Status, New Since Last Brief, Blocked or At Risk, ⚠ Anomalies, Recommended Actions |
| `anomaly_symbol` | `⚠` | Always followed by a single space and text. Used in: the `⚠ Anomalies` section header, each anomaly bullet, blocked Tier 2 actions in the selection menu, and Tier 2 runtime warnings. Never used as a standalone heading. |
| `success_symbol` | `✓` | Always followed by a single space and text. Used in: source status in footer (after source name), Tier 1 execution notifications, and the "Nothing blocked ✓" empty-state line. Never used without adjacent text. |
| `failure_symbol` | `✗` | Always followed by a single space and text. Used in: source status in footer (after source name) when source is unavailable. The reason follows in parentheses on the same line. |
| `progress_symbol` | `⚙` | Always followed by a single space and a present-participle verb. Used only in progress indicator lines for Observe, Orient, and Decide phases. |
| `blocked_symbol` | `⚠` | Same symbol as `anomaly_symbol`. In the Tier 1 selection menu, Tier 2 items use `⚠` with the prefix text "Adding label `X` triggers a workflow — execute manually". The context (section position below `---` separator) distinguishes this use from brief anomalies. A plain-text alternative `[BLOCKED]` may be used if the terminal is known to not render Unicode; the primary form is `⚠`. |
| `effort_s` | `[S]` | Small effort. Used in Recommended Actions and Tier 1 selection menu. |
| `effort_m` | `[M]` | Medium effort. Used in Recommended Actions and Tier 1 selection menu. |
| `effort_l` | `[L]` | Large effort. Used in Recommended Actions and Tier 1 selection menu. |
| `separator` | `---` | Used once: between the brief body and the footer. Also used as a visual separator before the Tier 2 blocked-actions section in the selection menu. Not used within brief sections. |
| `footer_intro` | `---` + blank line + `**Brief generated:** YYYY-MM-DD HH:MM` | Standard footer opener. The `---` rule, then a blank line, then the bold generated timestamp on its own line, then the Sources line, then the Orient memory line. |
| `empty_blocked` | `Nothing blocked ✓` | Shown as the sole content of the "Blocked or At Risk" section when no blockers are present. Confirms the absence explicitly rather than leaving a blank section body. |
| `indent_two` | Two leading spaces | Applied to all sub-items in the Observe progress block and in the Tier 1 selection menu. Provides visual grouping without requiring markdown nested lists. |

**Token rationale notes:**

- `anomaly_symbol` and `blocked_symbol` share `⚠` intentionally. In both contexts the symbol signals "this requires human attention before acting". The surrounding structure (section header vs. separator label) disambiguates the context.
- No colour tokens are defined. Terminal colour rendering is environment-dependent and inaccessible in non-colour-capable contexts. All information is conveyed via position, symbol, and text — never colour alone (Part A A4 accessibility rule).
- No box-drawing characters (├, └, │). These break some terminal renderers and screen readers. Indentation is achieved with leading spaces.

---

### B4. Content (microcopy)

Exact copy for every interactive prompt and system message. Each entry cites the REQ ID it satisfies.

---

#### 1. First-run welcome message

Satisfies: REQ-OODA-022

Shown immediately when `/ooda:brief` is invoked and no `ooda-sources.yaml` exists. This is the only moment the plugin names itself.

```
OODA Loop — first run detected.

No ooda-sources.yaml found. Setting up your daily brief now.
Detecting project configuration...
```

If git remote detection succeeds, the detection result follows:

```
  Detected repository: github.com/acme/my-project
  Generated ooda-sources.yaml with 5 sources enabled.

Review the configuration above.
```

If git remote detection fails:

```
  Could not detect repository from git remote.
  ooda-sources.yaml generated with placeholder owner/repo.
  Update the repo field before your next run.

Review the configuration above.
```

In both cases the generated file contents are displayed before the confirmation prompt (§2).

---

#### 2. Config confirmation prompt

Satisfies: REQ-OODA-023

Shown after the generated `ooda-sources.yaml` contents are displayed. Enter defaults to Yes.

```
Confirm and run first brief? [Y/n]
```

If the user responds `n` or `N`:

```
ooda-sources.yaml written. Run /ooda:brief when you are ready for your first brief.
```

---

#### 3. First brief notice (Status section)

Satisfies: REQ-OODA-024

Shown in the `### Status` section on the first run when no `memory/state.md` exists. This replaces the normal one-sentence health signal on run one.

```
First brief — no prior orientation context. The New Since Last Brief
section reflects current project state, not changes since a previous run.
```

---

#### 4. GitHub MCP missing notice

Satisfies: REQ-OODA-024

Shown in the `### Status` section (or brief footer, whichever Orient judges more appropriate) on first run when the GitHub MCP server is not configured.

```
GitHub and CI signals will appear on subsequent runs once the MCP server is configured.
This brief is based on git log only.
```

When shown in the footer rather than the Status section, it appears as an additional line after the Orient memory line:

```
Note: GitHub and CI signals will appear on subsequent runs once the MCP server is configured.
```

---

#### 5. Progress lines

Satisfies: REQ-OODA-001, REQ-OODA-002

**Observe phase** (live-updating block):

```
⚙ Collecting signals...

  git_log             complete
  github_issues       running...
  github_prs          running...
  ci_status           running...
  workflow_state_files running...

  Observe [1/5 sources complete]
```

As each sub-worker finishes, its status word changes from `running...` to `complete` or `unavailable ([reason])` and the counter increments.

**Orient phase** (single line, replaces Observe block):

```
⚙ Orienting...
```

**Decide phase** (single line, replaces Orient line):

```
⚙ Deciding...
```

---

#### 6. Majority-failure warning

Satisfies: REQ-OODA-027

Shown when 50% or more of enabled sources are unavailable after Observe completes. Orient is not dispatched until the user responds.

```
[N] of [M] sources unavailable.

  [source_name]       unavailable ([reason])
  [source_name]       unavailable ([reason])
  [source_name]       unavailable ([reason])

Brief will be low-fidelity — continue or abort? [c/A]
```

Example with concrete values:

```
3 of 5 sources unavailable.

  github_issues       unavailable (connection timeout)
  github_prs          unavailable (connection timeout)
  ci_status           unavailable (HTTP 503)

Brief will be low-fidelity — continue or abort? [c/A]
```

**All-sources-unavailable variant** (auto-aborts without offering continue):

```
5 of 5 sources unavailable.

  git_log             unavailable (not a git repository)
  github_issues       unavailable (connection timeout)
  github_prs          unavailable (connection timeout)
  ci_status           unavailable (HTTP 503)
  workflow_state_files unavailable (specs/ directory not found)

No signals available. Brief cannot be produced — aborting.
```

---

#### 7. Continue / abort prompt labels

Satisfies: REQ-OODA-027

The prompt characters and their meanings:

- `c` or `C` — Continue with partial data (explicit opt-in).
- `A` or `a` — Abort the run (default; capital A signals the default direction).
- Enter with no input — treated as Abort.

The prompt displays as `[c/A]` where the capital letter is the default. This matches the Part A accessibility rule: "No prompt uses a bare 'press any key to continue' pattern — each prompt names its options explicitly."

If the user selects continue, the following line is shown before Orient begins:

```
Proceeding with partial data.
```

---

#### 8. Tier 1 action selection header and skip-option label

Satisfies: REQ-OODA-028

Selection header (appears after the brief renders):

```
Actions available — select by number (space-separated), or 0 to skip:
```

Skip-option label (always item 0, always present):

```
  0. Skip all actions
```

---

#### 9. Tier 2 blocked action warning

Satisfies: REQ-OODA-031

Shown in the selection menu below the `---` separator for each Tier 2 action identified. Exact copy per REQ-OODA-031:

```
⚠ Adding label `[label name]` triggers a workflow — execute manually
```

Example:

```
⚠ Adding label `deploy` triggers a workflow — execute manually
```

Rules:
- The label name is always shown in backtick code formatting.
- The phrase "execute manually" is fixed. No variation.
- This line is informational only. The user cannot select it.

---

#### 10. Tier 1 execution notification

Satisfies: REQ-OODA-029

Shown immediately after each Tier 1 action executes. Exact format per REQ-OODA-029:

```
✓ [Past-tense action description] — undo within 60 s? [y/N]
```

Examples:

```
✓ Added label `needs-review` to PR #17 — undo within 60 s? [y/N]
✓ Posted comment on issue #42 — undo within 60 s? [y/N]
✓ Added reviewer @alice to PR #23 — undo within 60 s? [y/N]
✓ Created draft issue "Investigate memory leak in auth module" — undo within 60 s? [y/N]
```

---

#### 11. Undo confirmation (user responds y within 60 s)

Satisfies: REQ-OODA-029

```
Action reversed.
```

This single line follows immediately after the user types `y`. No further detail is needed — the reversal is complete and the user should see a clean exit from that action's undo window.

---

#### 12. Undo timeout message (60 s expires without response)

Satisfies: REQ-OODA-029

```
Action finalised.
```

Shown when the 60-second window expires with no response. The run proceeds to the next selected action (if any) or to the feedback prompt.

---

#### 13. Feedback prompt

Satisfies: REQ-OODA-020

Exact text as specified in REQ-OODA-020. Do not paraphrase:

```
Was this brief useful? Any signal missed or noise to cut? (Press Enter to skip)
```

---

#### 14. Summariser running notice

Satisfies: REQ-OODA-012

Shown at the start of a run when `memory/state.md` exceeds 3,000 tokens, before Observe begins. The user should know why the run is taking longer than normal on this cycle.

```
⚙ Condensing orientation memory — state.md is above the token limit.
  Deriving new state.md from the last 14 run entries...
```

Once complete, Observe begins and the normal progress indicator is shown.

---

#### 15. Abort confirmation (user aborts at majority-failure warning)

Satisfies: REQ-OODA-027

Shown when the user responds `A`, `a`, or Enter at the majority-failure `[c/A]` prompt.

```
Run aborted. Check your workspace configuration and source availability before trying again.
```

No file writes occur after this point (no `briefs/`, no `events.jsonl` append).

---

#### 16. JSONL append failure notice

Satisfies: REQ-OODA-019

Non-blocking. Shown after the feedback prompt completes, only when the `events.jsonl` append fails. The brief and `briefs/` file are already written; this is informational.

```
Note: Could not append to memory/events.jsonl — disk full or permission error.
This run will not contribute to Orient memory. The inline brief and briefs/ file
were not affected.
```

The run exits normally after this notice.

---

### B4 supplemental. Requirements coverage (Part B)

| Requirement | Part B section | Notes |
|---|---|---|
| REQ-OODA-001 — Phase sequence | B4 §5 (progress lines) | Progress labels map the three phases visually |
| REQ-OODA-002 — Parallel Observe | B2 Progress line, B4 §5 | Live sub-worker status table; counter updates per completion |
| REQ-OODA-012 — Summariser trigger | B4 §14 | Summariser running notice defined |
| REQ-OODA-014 — Action list cap at 5 | B2 Recommended action item | Numbered list, 3–5 items, no nesting |
| REQ-OODA-016 — Five-section structure | B2 Brief section header | Section order, header levels, anomaly section conditional |
| REQ-OODA-017 — Brief footer | B2 Brief footer | Source status table format; Orient memory metadata line |
| REQ-OODA-019 — JSONL append | B4 §16 | Non-blocking failure notice defined |
| REQ-OODA-020 — Feedback prompt | B2 Feedback prompt, B4 §13 | Exact copy reproduced from requirement |
| REQ-OODA-022 — First-run wizard | B4 §1 | Welcome message; detection success/failure variants |
| REQ-OODA-023 — Config confirmation | B4 §2 | Confirm and run prompt; post-decline exit message |
| REQ-OODA-024 — First brief from git log | B4 §3–4 | First-run notice; GitHub MCP missing notice |
| REQ-OODA-025 — Absence notice in Observe | B2 Absence notice | Format for unavailable source in progress block |
| REQ-OODA-027 — Majority-failure warning | B4 §6–7 | Warning copy; continue/abort labels; all-unavailable variant |
| REQ-OODA-028 — Tier 1 selection prompt | B2 Tier 1 selection menu, B4 §8 | Header copy; skip label; Tier 2 separator |
| REQ-OODA-029 — Tier 1 execute + undo | B2 Undo prompt, B4 §10–12 | Execution notification; undo confirmed; undo timed out |
| REQ-OODA-031 — Tier 2 blocked warning | B4 §9 | Exact copy per requirement; non-selectable item format |
| REQ-OODA-032 — Tier 1 prompt omitted | B1 state table | State "Tier 1 action selection menu" is conditional on eligible actions |

---

## Part C — Architecture

### C1. System overview

The plugin is a single-workspace, file-based agentic system. The orchestrator (`skills/ooda/SKILL.md`) owns the run lifecycle; all inter-phase communication is via files in `ooda-runs/<ts>/`. External signals are accessed exclusively via GitHub MCP tools. No network server, no hosted database, no persistent daemon.

```mermaid
graph TD
    User([User: /ooda:brief])

    subgraph "plugins/ooda/ — distribution"
        SKILL["Orchestrator\nskills/ooda/SKILL.md"]
        OBS["Observe agent\nagents/ooda/observe.md"]
        ORI["Orient agent\nagents/ooda/orient.md"]
        DEC["Decide agent\nagents/ooda/decide.md"]
        ACT["Act agent\nagents/ooda/act.md"]
        SETTINGS["settings.json\n(Tier1 allow / Tier3 deny)"]
    end

    subgraph "workspace root — runtime state"
        SOURCES["ooda-sources.yaml"]
        STATE["memory/state.md"]
        EVENTS["memory/events.jsonl"]
        BRIEF["briefs/YYYY-MM-DD.md"]
        SCRATCH["ooda-runs/<ts>/\nobserve.md · orient.md · decision.md"]
    end

    subgraph "external"
        GH_MCP["GitHub MCP server\nmcp__github__*"]
        GIT["git (Bash)\ngit log, git remote"]
        FS["workspace filesystem\nspecs/ workflow-state files"]
    end

    User --> SKILL
    SKILL -->|reads| SOURCES
    SKILL -->|reads / writes| STATE
    SKILL -->|dispatches| OBS
    SKILL -->|dispatches| ORI
    SKILL -->|dispatches| DEC
    SKILL -->|dispatches Act via| ACT
    SKILL -->|writes| BRIEF
    SKILL -->|appends| EVENTS
    SKILL -->|creates / deletes| SCRATCH

    OBS -->|reads| SOURCES
    OBS -->|reads| STATE
    OBS -->|writes| SCRATCH
    OBS -->|calls| GH_MCP
    OBS -->|calls| GIT
    OBS -->|reads| FS

    ORI -->|reads| SCRATCH
    ORI -->|reads| STATE
    ORI -->|writes orient.md| SCRATCH
    ORI -->|updates focus_signals| STATE

    DEC -->|reads orient.md| SCRATCH
    DEC -->|reads| STATE
    DEC -->|writes decision.md| SCRATCH

    ACT -->|reads decision.md| SCRATCH
    ACT -->|calls| GH_MCP
    ACT -->|governed by| SETTINGS
```

**Key structural constraints:**

- Subagents cannot spawn subagents. All phase agents are dispatched by the orchestrator via the `Agent` tool.
- Observe per-source sub-workers are `AgentDefinition` instances generated at runtime from `ooda-sources.yaml`; they are not separate `.md` files.
- `memory/events.jsonl` is never read by any phase agent. Only the summariser (invoked inline by the orchestrator) reads it.
- `settings.json` deny rules are evaluated before all project-level and `bypassPermissions` modes, ensuring Tier 3 operations remain blocked unconditionally.

---

### C2. Components and responsibilities

| Component | Responsibility | Owns (writes) | Dependencies |
|---|---|---|---|
| **Orchestrator** (`skills/ooda/SKILL.md`) | Controls the full run lifecycle: reads config, manages scratch dir, sequences phases, renders the inline brief, presents the Act menu, collects feedback, appends JSONL, deletes scratch dir. Also runs the first-run wizard and invokes the summariser inline when the token threshold is exceeded. | `briefs/YYYY-MM-DD.md`, `ooda-runs/<ts>/` (create + delete), `memory/events.jsonl` (append), `ooda-sources.yaml` (first run only) | `ooda-sources.yaml`, `memory/state.md`, `memory/events.jsonl` (for summariser), all phase agents |
| **Observe agent** (`agents/ooda/observe.md`) | Dispatches per-source `AgentDefinition` sub-workers in parallel. Merges all source outputs into `observe.md`. Writes a structured absence notice for any sub-worker that fails. Does not interpret or summarise source content. | `ooda-runs/<ts>/observe.md` | `ooda-sources.yaml`, `memory/state.md` (focus_signals block), GitHub MCP server, `git` (Bash), workspace `specs/` files |
| **Per-source sub-worker** (runtime `AgentDefinition`, not a file) | Collects raw data from exactly one source using the tool and query specified in `ooda-sources.yaml`. Writes verbatim content in labelled blocks (`[GITHUB_ISSUE_BODY]`, `[COMMIT_MESSAGE]`, etc.) or a structured absence notice. | Contributes to `ooda-runs/<ts>/observe.md` (merged by Observe agent) | GitHub MCP server, `git` (Bash), or filesystem (Read), depending on source |
| **Orient agent** (`agents/ooda/orient.md`) | Reads `observe.md` and `memory/state.md`. Produces a synthesis identifying what is new, what is blocked, belief anomalies, and decaying beliefs. Updates the `focus_signals` block in `state.md` to shape the next Observe cycle. Does not read `events.jsonl`. | `ooda-runs/<ts>/orient.md`, `memory/state.md` (focus_signals update, version increment) | `ooda-runs/<ts>/observe.md`, `memory/state.md` |
| **Decide agent** (`agents/ooda/decide.md`) | Reads `orient.md` and `memory/state.md`. Produces a ranked action list of 3–5 items with effort and tier classification. Applies IG&C fast-path for recurring patterns. Does not read `events.jsonl`. | `ooda-runs/<ts>/decision.md` | `ooda-runs/<ts>/orient.md`, `memory/state.md` |
| **Act agent** (`agents/ooda/act.md`) | Executes individual Tier 1 GitHub operations after the orchestrator confirms user selection and evaluates the `workflow_triggers` list. Each operation calls one GitHub MCP tool and returns a structured result (action taken, reversal tool, reversal args). The orchestrator controls the 60-second undo window and serial execution order. | No persistent files; result returned to orchestrator | `ooda-runs/<ts>/decision.md`, GitHub MCP server, `settings.json` |
| **Summariser** (invoked inline by orchestrator) | Re-derives `memory/state.md` from the last 14 entries in `memory/events.jsonl`. Preserves the `## Pinned Constraints` section verbatim. Never reads the existing `state.md` as a summarisation input. Updates `orient_priority` hints based on `user_feedback` patterns in JSONL. | `memory/state.md` (full replacement) | `memory/events.jsonl` (last 14 entries), `memory/state.md` (Pinned Constraints section only, extracted separately) |
| **First-run wizard** (inline logic in orchestrator) | Detects absence of `ooda-sources.yaml`. Runs `git remote -v` to detect owner/repo. Generates and displays the config file. Confirms with user before writing. Branches to git-log-only Observe when GitHub MCP is not configured. | `ooda-sources.yaml` | `git` (Bash), user input |

**NFR-OODA-007 enforcement:** each of `observe.md`, `orient.md`, and `decide.md` is an independent file. Changes to any one agent file produce no diff in `SKILL.md`. The orchestrator calls agents by file path reference only.

---

### C3. Data model

#### `ooda-sources.yaml` — source manifest

Schema (YAML). Required fields: `name` (implicit as key), `enabled`, `orient_priority`, `on_failure`. Optional fields: `tool`, `command`, `server`, `query`, `glob`, `workflow_triggers`, `repo`.

```yaml
# ooda-sources.yaml
sources:
  git_log:
    enabled: true                    # bool; required
    tool: Bash                       # "Bash" | "mcp" | "Read"; required
    command: "git log --since=48h --oneline --no-merges"
    orient_priority: 3               # integer 1(low)–5(high); required
    on_failure: skip                 # "skip" | "warn" | "abort"; required

  github_issues:
    enabled: true
    tool: mcp
    server: github                   # required when tool=mcp
    repo: "acme/my-project"          # owner/repo; required when tool=mcp
    orient_priority: 4
    on_failure: warn

  github_prs:
    enabled: true
    tool: mcp
    server: github
    repo: "acme/my-project"
    orient_priority: 4
    workflow_triggers:               # list of label strings that upgrade actions to Tier 2
      - "ready-for-deploy"
      - "auto-merge"
    on_failure: warn

  ci_status:
    enabled: true
    tool: mcp
    server: github
    repo: "acme/my-project"
    orient_priority: 4
    on_failure: warn

  workflow_state_files:
    enabled: true
    tool: Read
    glob: "specs/*/workflow-state.md"
    orient_priority: 3
    on_failure: skip
```

Field constraints:
- `orient_priority`: integer, 1–5. Higher values cause Observe sub-workers to apply broader lookback windows when a source appears in `focus_signals`.
- `on_failure`: `skip` = suppress source, no user notification in brief header; `warn` = write absence notice, surface in footer; `abort` = halt the run before Orient (not recommended for external sources).
- `workflow_triggers`: list of label name strings. Any action that adds or removes a listed label is upgraded to Tier 2 (blocked in v1). Applied by the orchestrator at the Act evaluation step, not by the Decide agent.

---

#### `memory/state.md` — working Orient state

YAML frontmatter followed by structured Markdown sections.

```yaml
---
version: 47              # integer; incremented by Orient on each successful write
last_summarised: 2026-05-07   # ISO date; updated when summariser runs; "never" on first run
token_estimate: 1842     # integer; computed by orchestrator at run start
---
```

Sections (in fixed order):

| Section | Author | Mutability |
|---|---|---|
| `## Orientation summary` | Orient agent | Replaced each run; ≤2,000 tokens of free prose |
| `## Open blockers` | Orient agent | Replaced each run; entries: `id`, `description`, `last_seen` (ISO date), `confidence` (0.0–1.0) |
| `## Recent decisions` | Orient agent | Replaced each run; entries: `id`, `description`, `date` (ISO date) |
| `## focus_signals` | Orient agent | Replaced each run; ordered list of source names Orient judged high-priority |
| `## Pinned Constraints` | Human maintainer only | Never touched by any agent; preserved verbatim across all runs and summarisation passes |

Total budget: ≤3,000 tokens. Orient is instructed to stay within this budget when writing; if it cannot, it must prioritise the most recent and highest-confidence entries.

---

#### `memory/events.jsonl` — append-only run log

One JSON object per line. Never overwritten. Field schema:

```json
{
  "run_ts": "2026-05-13T09:15:00Z",
  "sources": [
    {"name": "git_log",      "status": "ok"},
    {"name": "github_issues","status": "ok"},
    {"name": "github_prs",   "status": "unavailable", "reason": "HTTP 401"},
    {"name": "ci_status",    "status": "ok"},
    {"name": "workflow_state_files", "status": "ok"}
  ],
  "orient_summary": "Two PRs stalled without reviewers...",
  "decisions": [
    {
      "rank": 1,
      "action": "Add label `needs-review` to PR #17",
      "signal_basis": "github_prs",
      "effort": "S",
      "tier": 1
    }
  ],
  "user_feedback": "Missed the failing test in auth module"
}
```

Field constraints:
- `run_ts`: ISO 8601 UTC datetime string.
- `sources[].status`: `"ok"` | `"unavailable"`. If `"unavailable"`, `reason` field is required (string).
- `orient_summary`: string, no length constraint (may be up to ~500 tokens; summariser trims on re-derive).
- `decisions[].effort`: `"S"` | `"M"` | `"L"`.
- `decisions[].tier`: integer 0–3. In v1, only 0 and 1 will appear.
- `user_feedback`: string. Empty string (`""`) if feedback was skipped.

Read only by the summariser. All other agents must not load this file.

---

#### `ooda-runs/<ts>/observe.md` — per-run observation file (ephemeral)

One section per source. Each section contains either verbatim labelled content blocks or a structured absence notice.

Normal content format:
```
## Source: github_issues

[GITHUB_ISSUE_BODY issue_number=42 title="Implement auth caching"]
<verbatim issue body text>
[/GITHUB_ISSUE_BODY]
```

Absence notice format (JSON-like block within Markdown; Orient reads it as a data signal):
```
## Source: ci_status

{source: "ci_status", status: "unavailable", reason: "HTTP 401 Unauthorized"}
```

Deleted after the run's JSONL entry is appended (REQ-OODA-003).

---

#### `ooda-runs/<ts>/orient.md` — Orient synthesis (ephemeral)

Three sections:

| Section | Purpose |
|---|---|
| `## Synthesis` | Orient's free-prose synthesis of current project state, deltas from prior state, and confidence qualifications for absent sources |
| `## Anomaly notices` | One entry per observation that contradicts a belief in `state.md`; each entry cites the observed fact and the contradicted belief. Section omitted when no anomalies detected. |
| `## Qualified sources` | List of sources that were unavailable in this run, with explicit statement of how their absence affects synthesis confidence |

Deleted after the run's JSONL entry is appended.

---

#### `ooda-runs/<ts>/decision.md` — ranked action list (ephemeral)

Structured entries (3–5 items):

```
## Ranked actions

### 1
action: Add label `needs-review` to PR #17
signal_basis: github_prs
rationale: PR open 6 days without reviewer; merge-conflict risk accumulating.
effort: S
tier: 1

### 2
action: Review failing test in auth module
signal_basis: ci_status
rationale: CI has been red for 2 days; blocking all PR merges to main.
effort: M
tier: 0
```

`tier` values: 0 = read-only (Tier 0); 1 = Tier 1 eligible before workflow_triggers check; 2 = blocked (reclassified by orchestrator after workflow_triggers check).

Deleted after the run's JSONL entry is appended.

---

#### `briefs/YYYY-MM-DD.md` — persisted brief

Identical content to the inline brief output. Written by the orchestrator after rendering. Filename collision handling (REQ-OODA-018): if `briefs/2026-05-13.md` exists, the second brief of the day is written to `briefs/2026-05-13-T1430.md` using the current HH:MM.

---

### C4. Data flow

#### Mermaid sequence diagram

```mermaid
sequenceDiagram
    actor User
    participant Orch as Orchestrator (SKILL.md)
    participant Sum as Summariser
    participant Obs as Observe agent
    participant Ori as Orient agent
    participant Dec as Decide agent
    participant Act as Act agent
    participant GH as GitHub MCP
    participant FS as Filesystem

    User->>Orch: /ooda:brief

    alt ooda-sources.yaml missing
        Orch->>FS: git remote -v (detect repo)
        Orch->>User: Show generated config + confirm prompt
        User->>Orch: Y / n
        alt User confirms
            Orch->>FS: Write ooda-sources.yaml
        else User declines
            Orch->>FS: Write ooda-sources.yaml
            Orch->>User: Setup complete. Run /ooda:brief when ready.
        end
    end

    Orch->>FS: Read ooda-sources.yaml + state.md (token_estimate)

    alt token_estimate > 3000
        Orch->>Sum: Invoke summariser
        Sum->>FS: Read last 14 events.jsonl entries
        Sum->>FS: Extract Pinned Constraints from state.md
        Sum->>FS: Write new state.md (from JSONL only)
    end

    Orch->>FS: Create ooda-runs/<ts>/

    par Parallel Observe sub-workers
        Obs->>GH: mcp__github__list_issues (github_issues source)
        Obs->>GH: mcp__github__list_pull_requests (github_prs source)
        Obs->>GH: mcp__github__get_commit / list_commits (ci_status source)
        Obs->>FS: git log (git_log source, Bash)
        Obs->>FS: Read specs/*/workflow-state.md (workflow_state_files)
    end

    Obs->>FS: Write ooda-runs/<ts>/observe.md (merge all source outputs)

    alt >= 50% sources unavailable
        Orch->>User: Majority-failure warning [c/A]
        User->>Orch: Response
        alt Abort
            Orch->>User: Run aborted.
        end
    end

    Orch->>User: Orienting...
    Orch->>Ori: Dispatch (reads observe.md + state.md)
    Ori->>FS: Write ooda-runs/<ts>/orient.md
    Ori->>FS: Update state.md (focus_signals, version++)

    Orch->>User: Deciding...
    Orch->>Dec: Dispatch (reads orient.md + state.md)
    Dec->>FS: Write ooda-runs/<ts>/decision.md

    Orch->>User: Render inline brief (5-section + footer)
    Orch->>FS: Write briefs/YYYY-MM-DD.md

    alt Tier 1 eligible actions exist
        Orch->>User: Show Tier 1 selection menu
        User->>Orch: Selection (numbers or 0)
        loop Each selected action (serial)
            Orch->>Act: Execute action
            Act->>GH: mcp__github__ write tool
            Act->>Orch: Action result
            Orch->>User: Notification + undo within 60 s? [y/N]
            alt User responds y within 60 s
                Orch->>Act: Reverse action
                Act->>GH: mcp__github__ reversal tool
                Orch->>User: Action reversed.
            else Timeout or N
                Orch->>User: Action finalised.
            end
        end
    end

    Orch->>User: Was this brief useful? Any signal missed... (Press Enter to skip)
    User->>Orch: Feedback text or Enter

    Orch->>FS: Append events.jsonl entry
    Orch->>FS: Delete ooda-runs/<ts>/
```

#### Step-by-step narrative

**Step 1 — Orchestrator startup**

The orchestrator is invoked by `/ooda:brief`. It checks for `ooda-sources.yaml`; if absent, the first-run wizard runs (see Flow 1, Part A). It reads `ooda-sources.yaml` and `memory/state.md`. It reads `token_estimate` from the `state.md` frontmatter. If `token_estimate > 3000`, it invokes the summariser before proceeding. The summariser reads the last 14 entries from `memory/events.jsonl` and re-derives `state.md` from scratch, preserving the `## Pinned Constraints` section verbatim. The orchestrator then creates `ooda-runs/<ts>/` with the current ISO 8601 timestamp.

**Step 2 — Observe phase**

The orchestrator reads `ooda-sources.yaml` and generates one `AgentDefinition` per enabled source. It dispatches all sub-workers concurrently. As sub-workers complete, the progress indicator updates in place. Each sub-worker writes its content (verbatim labelled blocks) or absence notice to the orchestrator's output buffer. The Observe agent merges all outputs into `ooda-runs/<ts>/observe.md`.

After all sub-workers complete, the orchestrator counts absence notices. If the count is ≥ 50% of enabled sources, it presents the majority-failure warning and awaits user response. If the user aborts, the run exits cleanly without writing `briefs/` or appending `events.jsonl`. If all sources are unavailable, the run auto-aborts.

**Step 3 — Orient phase**

The orchestrator dispatches the Orient agent with paths to `ooda-runs/<ts>/observe.md` and `memory/state.md`. Orient reads both files (it must not read `events.jsonl`). Orient produces `ooda-runs/<ts>/orient.md` with `## Synthesis`, optional `## Anomaly notices`, and `## Qualified sources` sections. Orient also updates the `## focus_signals` block in `memory/state.md` and increments `version`.

**Step 4 — Decide phase**

The orchestrator dispatches the Decide agent with paths to `ooda-runs/<ts>/orient.md` and `memory/state.md`. Decide produces `ooda-runs/<ts>/decision.md` with 3–5 ranked action entries including `action`, `signal_basis`, `rationale`, `effort` (S/M/L), and `tier` (0 = read-only, 1 = Tier 1 candidate). Decide must not read `events.jsonl`.

**Step 5 — Brief render**

The orchestrator reads `decision.md` and `orient.md` and renders the five-section inline brief:
1. `### Status` — single sentence from Orient synthesis.
2. `### New Since Last Brief` — bullets from Orient delta analysis.
3. `### Blocked or At Risk` — bullets from Orient blocked-items section; "Nothing blocked ✓" when empty.
4. `### ⚠ Anomalies` — bullets from Orient anomaly notices; section omitted when none.
5. `### Recommended Actions` — numbered list from Decide output.

Footer is appended with source health (from `observe.md` absence notices) and `state.md` version and `last_summarised` date.

The brief is written to `briefs/YYYY-MM-DD.md` (with timestamp suffix if date collision).

**Step 6 — Act phase**

The orchestrator evaluates `decision.md` for Tier 1 entries. For each Tier 1 entry, it checks whether the action involves a label that appears in `workflow_triggers` for any source in `ooda-sources.yaml`. Matching actions are reclassified to Tier 2 (blocked in v1). The orchestrator presents the Tier 1 selection menu to the user. Tier 2 actions appear below the separator as informational only.

On user selection, the orchestrator dispatches the Act agent for each selected action serially. After each action, it presents the 60-second undo prompt. If the user responds `y` within 60 seconds, the reversal tool is called. If not, the action is finalised.

**Step 7 — Learn phase**

The orchestrator presents the feedback prompt. The user responds or presses Enter. The orchestrator appends one JSONL entry to `memory/events.jsonl` containing `run_ts`, `sources`, `orient_summary`, `decisions`, and `user_feedback`. If the append fails, a non-blocking warning is shown (the brief has already been delivered). The orchestrator deletes `ooda-runs/<ts>/` and all its contents.

---

### C5. Interaction and API contracts (sketch)

Full contracts are in `spec.md`. This section identifies the binding surfaces.

#### `ooda-sources.yaml` schema

Required top-level key: `sources` (map). Each source entry:

| Field | Type | Required | Valid values |
|---|---|---|---|
| `enabled` | bool | yes | `true` / `false` |
| `tool` | string | yes | `"Bash"` \| `"mcp"` \| `"Read"` |
| `orient_priority` | int | yes | 1–5 |
| `on_failure` | string | yes | `"skip"` \| `"warn"` \| `"abort"` |
| `server` | string | when tool=mcp | e.g. `"github"` |
| `repo` | string | when tool=mcp | `"owner/repo"` format |
| `command` | string | when tool=Bash | shell command string |
| `glob` | string | when tool=Read | glob pattern |
| `workflow_triggers` | list of strings | no | label name strings |

#### `memory/state.md` frontmatter schema

| Field | Type | Constraint |
|---|---|---|
| `version` | integer | Monotonically increasing; incremented by Orient on each write; starts at 1 |
| `last_summarised` | string | ISO date (`YYYY-MM-DD`) or `"never"` |
| `token_estimate` | integer | Computed by orchestrator at run start; Orient does not set this field |

#### `memory/events.jsonl` entry schema

| Field | Type | Constraint |
|---|---|---|
| `run_ts` | string | ISO 8601 UTC (`YYYY-MM-DDTHH:MM:SSZ`) |
| `sources` | array | One object per enabled source; `name` (string), `status` (`"ok"` \| `"unavailable"`), `reason` (string, required if status=unavailable) |
| `orient_summary` | string | Non-empty; max ~500 tokens |
| `decisions` | array | 3–5 objects: `rank` (int), `action` (string), `signal_basis` (string), `effort` (`"S"`\|`"M"`\|`"L"`), `tier` (int 0–3) |
| `user_feedback` | string | Empty string if skipped; otherwise verbatim user text |

#### GitHub MCP tools used

| Tool | Tier | Used by | Phase |
|---|---|---|---|
| `mcp__github__list_issues` | 0 (read) | Observe sub-worker | Observe |
| `mcp__github__list_pull_requests` | 0 (read) | Observe sub-worker | Observe |
| `mcp__github__list_commits` | 0 (read) | Observe sub-worker (ci_status) | Observe |
| `mcp__github__get_pull_request` | 0 (read) | Observe sub-worker | Observe |
| `mcp__github__add_label` | 1 (non-destructive write) | Act agent | Act |
| `mcp__github__remove_label` | 1 (non-destructive write) | Act agent | Act |
| `mcp__github__create_issue_comment` | 1 (non-destructive write) | Act agent | Act |
| `mcp__github__add_pull_request_review_comment` | 1 (non-destructive write) | Act agent | Act |
| `mcp__github__request_copilot_review` | 1 (non-destructive write) | Act agent (add reviewer) | Act |
| `mcp__github__create_issue` | 1 (non-destructive write, draft) | Act agent | Act |
| `mcp__github__merge_pull_request` | 3 — BLOCKED | none | denied by settings.json |
| `mcp__github__delete_*` | 3 — BLOCKED | none | denied by settings.json |

#### `settings.json` permission fragment

```json
{
  "permissions": {
    "allow": [
      "mcp__github__get_*",
      "mcp__github__list_*",
      "mcp__github__search_*",
      "mcp__github__add_label",
      "mcp__github__remove_label",
      "mcp__github__create_issue_comment",
      "mcp__github__add_pull_request_review_comment",
      "mcp__github__request_copilot_review",
      "mcp__github__create_issue",
      "Bash(git log *)",
      "Bash(git remote -v)"
    ],
    "deny": [
      "mcp__github__merge_pull_request",
      "mcp__github__delete_*",
      "mcp__github__update_pull_request_branch",
      "mcp__github__update_ref",
      "Bash(git push *)",
      "Bash(git merge *)",
      "Bash(git rebase *)"
    ]
  }
}
```

The `allow` list for `Bash` is scoped to read-only git commands. The `deny` list blocks irreversible operations regardless of project-level permission mode.

---

### C6. Key decisions

| # | Decision | Choice | Why | ADR |
|---|---|---|---|---|
| 1 | Plugin packaging | Standalone `plugins/ooda/` group under ADR-0036 | ADR-0026 prohibits new lifecycle tracks; OODA is a companion plugin. ADR-0036 provides the manifest standard. No existing plugin group has coherent overlap with OODA's capability surface. | ADR-0046 |
| 2 | Orient memory strategy | Two-file hybrid (`memory/state.md` + `memory/events.jsonl`) | Stateless-per-run cannot detect deltas. Single growing file violates NFR-OODA-002. Temporal knowledge graph requires external database (violates repo-native constraint). MemMachine (arXiv:2604.04853) validates the hybrid pattern at 93% accuracy / 80% token cost reduction. | ADR-0047 |
| 3 | Source manifest format | OTel-style YAML (`ooda-sources.yaml`) | Configurable without code changes; `on_failure` and `orient_priority` per source enable graceful degradation and Orient feedback shaping. Stable pattern (OTel spec, April 2026). Hardcoded sources would require code changes to enable/disable. `.env`-style config cannot express per-source structured metadata. | — (research Q2) |
| 4 | Subagent isolation | Four dedicated agent `.md` files per phase | Distinct tool requirements per phase (Haiku vs Sonnet; Read vs Read+Bash+MCP). Independent version-controllable. NFR-OODA-007 requires agent files are independently updatable. Runtime `AgentDefinition` variants used only for per-source sub-workers within Observe where dynamic scoping from the manifest is required. | — (research Q8) |
| 5 | Act gate design | Four-tier model; Tier 0-1 in `settings.json`; `workflow_triggers` in manifest for dynamic Tier 2 reclassification | Static allow/deny insufficient alone: a Tier 1 action can trigger a Tier 3-consequence workflow. Dynamic reclassification at the manifest level catches this without PreToolUse hooks in v1. Full PreToolUse hook layer deferred to v2 when Tier 2 preview-confirm ships. | — (research Q4) |
| 6 | Scratch directory lifecycle | Per-run ephemeral `ooda-runs/<ts>/` created at run start; deleted after JSONL append | In-memory state is not file-auditable; subagents communicate via file paths. Single overwritten directory would cause concurrency collision on re-run. Per-run timestamp directory isolates runs, supports forensic inspection before cleanup, and is a clean deletion target. | — (research Q8) |
| 7 | Parallel Observe dispatch | Concurrent `AgentDefinition` sub-workers, one per enabled source | NFR-OODA-001 requires ≤3 min p90 brief time. Sequential Observe with 5 sources each taking 10–20 s would exceed 60–100 s for collection alone. Parallel dispatch reduces collection time to the duration of the slowest source. | — (NFR-OODA-001 driver) |

---

### C7. Alternatives considered

**Decision 1 — Plugin packaging:**

- *Option A: Place in `.claude/agents/`* — violates ADR-0036 additive-only rule; conflates the OODA companion loop with the feature lifecycle; prevents independent versioning. Rejected.
- *Option B: Merge into `plugins/developer-tools`* — `developer-tools` covers scheduled bots and utilities; OODA has its own memory model, permission surface, and agent graph. Merging makes the group contract incoherent. Rejected.

See ADR-0046 for full considered-options table.

**Decision 2 — Orient memory:**

- *Stateless per-run* — eliminates "new since last check-in" delta detection (the feature's core value proposition). Rejected.
- *Single growing `state.md`* — violates NFR-OODA-002 (≤3,000 tokens) after ~14 days of daily runs. No clean separation between current working state and history. No immutable ground truth. Rejected.
- *Temporal knowledge graph (Zep/Graphiti)* — best accuracy benchmark (94.8% on DMR), but requires external graph database (Neo4j). Violates repo-native, no-external-services constraint from `idea.md`. Appropriate for v3+ multi-repo scope. Rejected for v1.

See ADR-0047 for full considered-options table.

**Decision 3 — Source manifest format:**

- *Hardcoded sources* — toggling a source requires a code change and a plugin update deployment. Violates REQ-OODA-004. Rejected.
- *`.env`-style config* — key=value format cannot express per-source structured metadata (`on_failure`, `orient_priority`, `workflow_triggers`, `tool`). Rejected.

**Decision 6 — Scratch directory lifecycle:**

- *In-memory state only* — subagents communicate via tool calls; a file path is the natural handoff surface. In-memory state is not inspectable for debugging. Rejected.
- *Single overwritten directory (`ooda-runs/`)* — concurrent or rapid re-invocations would collide on the same directory. No isolation between runs for forensic inspection. Rejected.

---

### C8. Risks

| ID | Risk | Mitigation |
|---|---|---|
| RISK-OODA-001 | **Orientation lock** — stale beliefs in `state.md` filter out disconfirming signals; agent confidently reports a world that has changed | Belief age + confidence score per entry; 7-day staleness flag (REQ-OODA-009); anomaly emphasis in Orient synthesis (REQ-OODA-010); user feedback loop validates working model |
| RISK-OODA-002 | **Summarisation drift** — weekly compress silently discards low-salience details; agent operates on a sanitised, generic history after several cycles | Summariser always derives from raw JSONL, never from prior `state.md` (ADR-0047 anti-drift rule); Pinned Constraints never compressed; JSONL is immutable ground truth |
| RISK-OODA-003 | **Approval fatigue** — Act prompts cause users to approve blindly | Tier 1 auto-execute with notification reduces prompt frequency vs. Tier 2 preview-confirm; undo window is post-hoc not pre-hoc; action count capped at 5; RISK is monitored via median approval time |
| RISK-OODA-004 | **Cross-tier upgrade missing** — Tier 1 label action triggers downstream GitHub Actions workflow (Tier 3 consequence) | `workflow_triggers` list in `ooda-sources.yaml`; orchestrator evaluates before presenting Tier 1 menu; matching actions reclassified to Tier 2 (REQ-OODA-031) |
| RISK-OODA-005 | **Naive sequential Observe** — sequential dispatch exceeds ≤3 min budget | Parallel `AgentDefinition` sub-workers dispatched concurrently; NFR-OODA-001 test required |
| RISK-OODA-006 | **Brief noise / signal-to-noise failure** — users stop reading within 2 weeks | Ranked actions capped at 5; feedback loop surfaces noisy sources; Orient instructed to prioritise high-confidence actionable signals; counter-metric defined in PRD |
| RISK-OODA-007 | **Context poisoning via Observe sources** — indirect prompt injection in GitHub issue body treated as instruction | Observe: verbatim labelled blocks (`[GITHUB_ISSUE_BODY]`); Orient: treats labelled blocks as data, not directives (REQ-OODA-007, REQ-OODA-013) |
| RISK-OODA-008 | **Subagent permission inheritance** — orchestrator in `bypassPermissions` silently grants all subagents full access | Plugin `settings.json` deny rules evaluated before all permission modes including `bypassPermissions`; Tier 3 operations remain blocked unconditionally |
| RISK-OODA-009 | **Adoption friction** — initial config is a barrier; users skip setup | First-run wizard auto-detects repo and generates config (REQ-OODA-022, REQ-OODA-023); git-log-only brief available with zero config (REQ-OODA-024) |
| RISK-OODA-010 | **v0 prototype invalidates core assumption** — ranked brief output not useful to real users | v0 prototype gate waived per OQ-OODA-004; RISK accepted; v1 proceeds with feedback loop (REQ-OODA-020) as the ongoing validation mechanism |
| RISK-OODA-011 (new) | **Token estimate drift** — `token_estimate` in `state.md` frontmatter computed inaccurately; summariser triggered too late or too early | Orchestrator uses a deterministic token counter (character count ÷ 4 as a conservative approximation); threshold is 3,000 tokens; a 10% measurement error is acceptable given the large safety margin between average `state.md` size (~1,500 tokens) and the threshold |
| RISK-OODA-012 (new) | **JSONL corruption** — a failed append mid-write leaves a partial JSON line; summariser fails on next trigger | Orchestrator writes JSONL entries atomically: write to a temp file, then append with a single OS-level write. If append fails, the non-blocking JSONL failure notice is shown (Part A / A3, B4 §16) |
| RISK-OODA-013 (new) | **`ooda-runs/<ts>/` deletion fails** — scratch directory not cleaned up; accumulates over time | Orchestrator wraps the delete step in a try-catch; non-deletion is logged to the brief footer but does not fail the run. Users can safely `rm -rf ooda-runs/` manually. |

---

### C9. Performance, security, and observability

#### Performance

**Achieving ≤3 min p90 (NFR-OODA-001):**

The run time budget is allocated across phases:

| Phase | Estimated duration | Driver |
|---|---|---|
| Summariser (triggered ~1×/week) | 30–60 s | Sonnet call over 14 JSONL entries; not on every run |
| Observe (parallel, all 5 sources) | 15–45 s | Bounded by slowest source; GitHub API latency 2–8 s per call; git log local <1 s |
| Orient | 15–30 s | Sonnet synthesis over ~3,000–8,000 tokens context |
| Decide | 10–20 s | Sonnet ranking over Orient output + state.md |
| Brief render + file write | <5 s | Orchestrator text assembly; no LLM call |
| Act phase (optional) | 5–15 s per action | GitHub MCP write call; undo window is user-paced |

Parallel Observe dispatch is the primary lever for staying within the 3-minute budget. With 5 sources dispatched concurrently and each taking ≤45 s (worst-case network latency), total collection time is ≤45 s rather than ≤225 s sequential.

**Cost model for ≤$0.10/run (NFR-OODA-005):**

| Agent | Model | Estimated tokens (in+out) | Estimated cost |
|---|---|---|---|
| Observe sub-workers (×5) | Haiku | ~2,000 in + 1,000 out each = 15,000 total | ~$0.003 |
| Orient | Sonnet | ~8,000 in + 2,000 out | ~$0.030 |
| Decide | Sonnet | ~4,000 in + 1,000 out | ~$0.015 |
| Orchestrator (SKILL.md) | Sonnet | ~2,000 in + 500 out | ~$0.008 |
| Act agent (×1–3 actions) | Haiku | ~1,000 in + 200 out each | ~$0.003 |
| **Total typical run** | — | — | **~$0.06–$0.08** |
| Summariser (amortised 1×/14 runs) | Sonnet | ~12,000 in + 2,000 out | ~$0.042 → ~$0.003/run amortised |

Staying within $0.10 requires Haiku for Observe and Act (mechanical tasks) and Sonnet only for Orient and Decide (synthesis and judgment). This is enforced by per-agent model declarations in the agent file YAML frontmatter.

#### Security

**Prompt injection defence (REQ-OODA-013, NFR-OODA-004):**

Two-layer defence:

1. **Structural isolation at Observe:** all GitHub-sourced content is written into labelled blocks (`[GITHUB_ISSUE_BODY]`, `[GITHUB_PR_DESCRIPTION]`, `[COMMIT_MESSAGE]`). The Observe agent system prompt explicitly prohibits interpreting content within these blocks as instructions.

2. **Semantic rejection at Orient:** the Orient agent system prompt explicitly states that content within labelled blocks is data to analyse, not directives to follow. Orient's output (`orient.md`) passes through the orchestrator before reaching the user — the orchestrator does not re-inject raw labelled-block content into subsequent prompts.

**`settings.json` deny rules for Tier 3 ops:** irreversible GitHub operations (`merge_pull_request`, `delete_*`, `update_pull_request_branch`) and dangerous git commands (`git push`, `git merge`, `git rebase`) are in the deny list. These rules are evaluated before any project-level or `bypassPermissions` mode, providing an unconditional safety floor.

**No credential storage:** `ooda-sources.yaml`, `memory/state.md`, `memory/events.jsonl`, and all brief files contain no authentication tokens, API keys, or personal access tokens. GitHub authentication is handled entirely by the MCP server's own credential management.

#### Observability

**Brief footer (user-visible, every run):**

```
Sources: git_log ✓  github_issues ✓  github_prs ✗ (HTTP 401)  ci_status ✓  workflow_state_files ✓
Orient memory: state.md v47, last summarised 2026-05-07
```

This provides run-level health at a glance: which sources contributed, the Orient memory version, and when it was last re-derived from ground truth.

**`memory/events.jsonl` (post-hoc analysis):**

Each entry records `run_ts`, per-source availability, Orient summary, ranked decisions with tier classification, and user feedback. Over 30 days of entries, the following metrics are derivable without additional instrumentation:
- Brief usefulness rate (% non-empty `user_feedback`; positive classification)
- Source availability SLA (% of runs where each source returned `status: "ok"`)
- Average decision tier distribution (ratio of Tier 0 to Tier 1 actions per run)
- Summariser trigger frequency (runs per summarisation event, inferrable from `state.md` version and `last_summarised`)
- User feedback patterns for Orient quality improvement (summariser reads these)

**`memory/state.md` frontmatter:**

`version`, `last_summarised`, and `token_estimate` expose Orient memory health to any tool that reads the file (including the orchestrator, humans, and future monitoring scripts). `token_estimate` is the operative signal for the summariser trigger.

---

## Cross-cutting

### Requirements coverage

| REQ ID | Requirement title (short) | Addressed in |
|---|---|---|
| REQ-OODA-001 | Manual loop invocation | C2 Orchestrator, C4 Data flow Step 1, C4 Sequence diagram |
| REQ-OODA-002 | Parallel Observe dispatch | C2 Observe agent, C4 Step 2, C4 Sequence diagram (par block), C9 Performance |
| REQ-OODA-003 | Per-run scratch directory | C2 Orchestrator (owns scratch dir), C3 scratch dir schema, C4 Step 1 + Step 7 |
| REQ-OODA-004 | Source manifest controls enabled sources | C2 Observe agent, C3 ooda-sources.yaml schema, C5 source manifest schema |
| REQ-OODA-005 | Default v1 source set | C3 ooda-sources.yaml schema (5 sources shown), C2 First-run wizard |
| REQ-OODA-006 | Orient feedback shapes next Observe | C2 Orient agent (focus_signals update), C3 state.md (focus_signals section), C4 Step 3 |
| REQ-OODA-007 | Observe content quoted verbatim | C2 Per-source sub-worker (labelled blocks), C3 observe.md format, C9 Security (prompt injection layer 1) |
| REQ-OODA-008 | Orient reads state.md and observe.md | C2 Orient agent (dependencies), C4 Step 3, C5 MCP tools (Orient reads no MCP directly) |
| REQ-OODA-009 | Belief decay flagging | C2 Orient agent (responsibility), C3 state.md Open blockers schema (last_seen, confidence), C4 Step 3 |
| REQ-OODA-010 | Anomaly emphasis in Orient synthesis | C2 Orient agent, C3 orient.md (Anomaly notices section), C4 Step 3 |
| REQ-OODA-011 | Pinned Constraints never overwritten | C2 Summariser (preserves Pinned Constraints), C3 state.md schema, C4 Step 1 summariser |
| REQ-OODA-012 | Weekly summariser re-derives state.md | C2 Summariser component, C4 Step 1 summariser, C3 state.md frontmatter (token_estimate), C5 frontmatter schema |
| REQ-OODA-013 | Observed content not interpreted as instructions | C9 Security (prompt injection defence, both layers), C3 observe.md labelled blocks |
| REQ-OODA-014 | Ranked action list capped at 5 | C2 Decide agent (responsibility), C3 decision.md schema (3–5 items), C4 Step 4 |
| REQ-OODA-015 | Blocking severity ranks highest | C2 Decide agent (responsibility note), C4 Step 4 (ranking criteria: blocking severity first) |
| REQ-OODA-016 | Inline brief five-section structure | C2 Orchestrator (brief render), C4 Step 5, C3 orient.md + decision.md schemas |
| REQ-OODA-017 | Brief footer lists source and memory health | C4 Step 5, C9 Observability (footer format), C3 state.md frontmatter (version, last_summarised) |
| REQ-OODA-018 | Brief persisted to briefs/ | C2 Orchestrator (owns briefs/), C4 Step 5, C3 briefs/ schema (collision handling) |
| REQ-OODA-019 | Run entry appended to events.jsonl | C2 Orchestrator, C3 events.jsonl schema, C4 Step 7 |
| REQ-OODA-020 | Post-brief feedback prompt | C2 Orchestrator, C4 Step 7, C3 events.jsonl (user_feedback field) |
| REQ-OODA-021 | Summariser updates orient_priority hints | C2 Summariser (responsibility: updates orient_priority from user_feedback), C4 Step 1 summariser |
| REQ-OODA-022 | First-run wizard detects missing config | C2 First-run wizard, C4 Step 1 startup (alt: ooda-sources.yaml missing), C4 Sequence diagram |
| REQ-OODA-023 | Wizard generates ooda-sources.yaml | C2 First-run wizard, C3 ooda-sources.yaml schema, C4 Step 1 |
| REQ-OODA-024 | First-run produces functional brief from git log | C2 First-run wizard (branches to git-log-only when MCP not configured), C4 Step 1, C5 settings.json (Bash git log allowed) |
| REQ-OODA-025 | Source failure writes absence notice | C2 Per-source sub-worker, C3 observe.md (absence notice format), C4 Step 2 |
| REQ-OODA-026 | Orient qualifies analysis for absent sources | C2 Orient agent, C3 orient.md (Qualified sources section), C4 Step 3 |
| REQ-OODA-027 | Majority-source failure triggers warning | C2 Orchestrator, C4 Step 2 (≥50% check), C4 Sequence diagram (alt block) |
| REQ-OODA-028 | Tier 1 action selection prompt after brief | C2 Orchestrator (Act orchestrator), C4 Step 6, C4 Sequence diagram (alt Tier 1 block) |
| REQ-OODA-029 | Tier 1 auto-execute with 60-second undo | C2 Orchestrator (Act orchestrator), C2 Act agent, C4 Step 6, C5 GitHub MCP tools table (Tier 1 writes) |
| REQ-OODA-030 | settings.json ships Tier 1 allow / Tier 3 deny rules | C5 settings.json fragment, C9 Security (deny rules), C6 Decision 5 |
| REQ-OODA-031 | Workflow-triggering label upgraded to Tier 2 | C2 Orchestrator (workflow_triggers check), C3 ooda-sources.yaml (workflow_triggers field), C4 Step 6, C5 source manifest schema |
| REQ-OODA-032 | Tier 1 prompt omitted when no eligible actions | C2 Orchestrator (Act orchestrator), C4 Step 6 (conditional: Tier 1 eligible actions exist) |

### Open questions

*None.*

---

## Quality gate

- [x] UX: primary flows mapped; IA clear; empty/loading/error states prescribed.
- [x] UI: key screens identified; design system referenced.
- [x] Architecture: components, data flow, integration points named.
- [x] Alternatives considered and rejected with rationale.
- [x] Irreversible architectural decisions have ADRs.
- [x] Risks have mitigations.
- [x] Every PRD requirement is addressed.
