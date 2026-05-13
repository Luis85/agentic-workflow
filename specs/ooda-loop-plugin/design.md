---
id: DESIGN-OODA-001
title: OODA Loop Plugin — Design
stage: design
feature: ooda-loop-plugin
status: draft
owner: architect
collaborators:
  - ux-designer
  - ui-designer
  - architect
inputs:
  - PRD-OODA-001
  - RESEARCH-OODA-001
adrs: []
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

*Pending architect pass.*

---

## Cross-cutting

### Requirements coverage

*Pending architect pass.*

### Open questions

*None yet.*

---

## Quality gate

- [ ] UX: primary flows mapped; IA clear; empty/loading/error states prescribed.
- [ ] UI: key screens identified; design system referenced.
- [ ] Architecture: components, data flow, integration points named.
- [ ] Alternatives considered and rejected with rationale.
- [ ] Irreversible architectural decisions have ADRs.
- [ ] Risks have mitigations.
- [ ] Every PRD requirement is addressed.
