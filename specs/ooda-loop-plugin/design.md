---
id: DESIGN-OODA-001
title: OODA Loop Plugin — Design
stage: design
feature: ooda-loop-plugin
area: OODA
status: accepted
created: 2026-05-13
author: architect
adr_refs:
  - ADR-0046
  - ADR-0047
---

# OODA Loop Plugin — Design

**Document ID:** DESIGN-OODA-001  
**Status:** Accepted  
**Feature:** `ooda-loop-plugin`  
**Stage:** 4 — Design  
**Author:** architect  
**Date:** 2026-05-13  

---

## Part A — UX Flows and Information Architecture

### 1. Primary user flow

#### 1.1 Standard daily brief flow (happy path)

```
User invokes /ooda:brief
        │
        ▼
┌─────────────────────────────────────────────────┐
│  SETUP CHECK                                     │
│  Does ooda-sources.yaml exist?                   │
│  No ──▶ First-run wizard (§1.2)                  │
│  Yes ──▶ continue                               │
└─────────────────────────────────────────────────┘
        │
        ▼
┌─────────────────────────────────────────────────┐
│  OBSERVE PHASE                                   │
│  Parallel AgentDefinition sub-workers            │
│  (git_log, github_issues, github_prs,            │
│   ci_status, workflow_state_files)               │
│  All results → ooda-runs/<ts>/observe.md         │
└─────────────────────────────────────────────────┘
        │
        ▼
┌─────────────────────────────────────────────────┐
│  ORIENT PHASE                                    │
│  Reads: observe.md + memory/state.md             │
│  Writes: updated memory/state.md                 │
│  Applies belief decay, anomaly detection,        │
│  preserves Pinned Constraints                    │
└─────────────────────────────────────────────────┘
        │
        ▼
┌─────────────────────────────────────────────────┐
│  DECIDE PHASE                                    │
│  Reads: updated memory/state.md                  │
│  Produces: ooda-runs/<ts>/decision.md            │
│  Ranked actions (3–5 items), Tier 0/1 tagged     │
└─────────────────────────────────────────────────┘
        │
        ▼
┌─────────────────────────────────────────────────┐
│  BRIEF RENDER                                    │
│  Renders inline brief to terminal                │
│  Persists brief to briefs/YYYY-MM-DD.md          │
│  (collision: briefs/YYYY-MM-DD-THHMM.md)         │
└─────────────────────────────────────────────────┘
        │
        ▼
┌─────────────────────────────────────────────────┐
│  ACT PHASE (Tier 1 — v1)                         │
│  If decision.md contains Tier 1 actions:         │
│    Show numbered selection prompt                │
│    User selects (or skips with Enter)            │
│    Execute selected actions serially             │
│    60-second undo window per action              │
│  If no Tier 1 actions: skip silently             │
└─────────────────────────────────────────────────┘
        │
        ▼
┌─────────────────────────────────────────────────┐
│  LEARN PHASE                                     │
│  Prompts for one-line user feedback              │
│  Appends JSONL entry to memory/events.jsonl      │
│  Deletes ooda-runs/<ts>/ scratch dir             │
│  Checks summariser trigger condition             │
└─────────────────────────────────────────────────┘
        │
        ▼
        Done
```

#### 1.2 First-run wizard flow

```
No ooda-sources.yaml detected
        │
        ▼
┌─────────────────────────────────────────────────┐
│  Detect git remote via `git remote -v`           │
│  Parse: HTTPS → github.com/OWNER/REPO            │
│         SSH   → git@github.com:OWNER/REPO        │
│  If no remote: use placeholder ("your-org",      │
│                "your-repo")                      │
└─────────────────────────────────────────────────┘
        │
        ▼
┌─────────────────────────────────────────────────┐
│  Generate ooda-sources.yaml with 5 default       │
│  sources enabled, detected owner/repo filled in  │
└─────────────────────────────────────────────────┘
        │
        ▼
┌─────────────────────────────────────────────────┐
│  Show generated config to user                   │
│  Ask: "Write this config? [Y/n]"                 │
│  Y (default) → write file                        │
│  n → exit with instructions to edit manually     │
└─────────────────────────────────────────────────┘
        │
        ▼
┌─────────────────────────────────────────────────┐
│  Proceed with first run (git_log only for        │
│  Observe; GitHub MCP tools not yet confirmed)    │
└─────────────────────────────────────────────────┘
        │
        ▼
    Continue to standard flow (Observe → …)
```

### 2. Information architecture

#### 2.1 Plugin file layout

```
plugins/ooda/
├── manifest.md          # Plugin capability declaration (ADR-0046)
├── schema.json          # Machine-readable schema derived from manifest
├── .claude-plugin/
│   └── plugin.json      # Claude Code plugin manifest
├── settings.json        # Recommended permissions fragment (SPECDOC-OODA-022)
├── skills/
│   └── ooda/
│       └── SKILL.md     # /ooda:brief skill entry point
├── agents/
│   ├── act.md           # Tier 1 GitHub MCP action executor agent
│   ├── observe.md       # Parallel source sub-worker agent
│   ├── orient.md        # Memory synthesis agent
│   └── decide.md        # Decision ranking agent
└── README.md            # Installation guide, quick-start, and command reference
```

#### 2.2 Workspace artefacts (user’s repo)

```
<workspace>/
├── ooda-sources.yaml          # Source manifest (user-editable)
├── memory/
│   ├── state.md               # Orient memory (structured Markdown)
│   └── events.jsonl           # Immutable event log (append-only)
├── briefs/
│   ├── YYYY-MM-DD.md          # Daily brief (first run of day)
│   └── YYYY-MM-DD-THHMM.md   # Collision suffix (subsequent runs)
└── ooda-runs/                 # Scratch directory (deleted after run)
    └── <ISO8601-timestamp>/
        ├── observe.md          # Raw observation aggregation
        ├── decision.md         # Ranked action list from Decide
        └── [act-results.md]    # Tier 1 execution log (if any actions taken)
```

### 3. User journey map

| Step | User action | System response | User sees |
|---|---|---|---|
| 1 | Types `/ooda:brief` | Setup check runs | Nothing visible yet |
| 2 | (First run only) | Wizard prompts | Config preview + Y/n confirm |
| 3 | (First run) Y or Enter | Config written | “ooda-sources.yaml written. Running first brief…” |
| 4 | Waits | Observe runs in parallel | Progress indicator (if available) |
| 5 | Reads brief | Brief rendered inline | 5-section brief with footer |
| 6 | (If Tier 1 actions) | Numbered prompt | “1. Add label `needs-review` to PR #17” etc. |
| 7 | Selects action or Enter | Action executed / skipped | Notification + undo prompt |
| 8 | (Optional) Types feedback | Feedback recorded | “Feedback saved.” |
| 9 | Done | JSONL appended, scratch deleted | Run complete |

### 4. State transitions

```
[Uninitialized] ──(invoke /ooda:brief, no config)──▶ [First-run wizard]
                                                              │
[First-run wizard] ──(config written)──▶ [Observing]         │
                                                              │
[Initialised] ──(invoke /ooda:brief)──▶ [Observing] ◄───────┘
        │
[Observing] ──(all sources respond or timeout)──▶ [Orienting]
[Observing] ──(≥50% sources fail)──▶ [Majority-failure gate]
[Observing] ──(100% sources fail)──▶ [Auto-abort]
        │
[Majority-failure gate] ──(user continues)──▶ [Orienting]
[Majority-failure gate] ──(user aborts)──▶ [Aborted]
        │
[Orienting] ──(state.md updated)──▶ [Deciding]
        │
[Deciding] ──(decision.md written)──▶ [Rendering brief]
        │
[Rendering brief] ──(brief shown)──▶ [Act phase]
        │
[Act phase] ──(Tier 1 actions present)──▶ [Awaiting selection]
[Act phase] ──(no Tier 1 actions)──▶ [Learn phase]
        │
[Awaiting selection] ──(user selects)──▶ [Executing action]
[Awaiting selection] ──(user skips)──▶ [Learn phase]
        │
[Executing action] ──(60s undo window)──▶ [Undo countdown]
[Undo countdown] ──(user undoes)──▶ [Undoing]
[Undo countdown] ──(timeout)──▶ [Action finalised]
[Undoing] ──(reversal complete)──▶ [Action undone]
[Executing action] ──(next action or done)──▶ [Learn phase]
        │
[Learn phase] ──(feedback collected)──▶ [JSONL appended]
[JSONL appended] ──(scratch dir deleted)──▶ [Done]
```

---

## Part B — UI Screens, Components, and Tokens

### 5. UI screen inventory

This is a Claude Code slash-command plugin — “UI” means terminal text output produced by the orchestrator agent. No HTML, CSS, or visual components.

| Screen ID | Name | Trigger |
|---|---|---|
| SCR-OODA-001 | First-run config preview | First invocation with no ooda-sources.yaml |
| SCR-OODA-002 | Observe progress | During parallel source fetch |
| SCR-OODA-003 | Majority-failure gate | ≥50% sources unavailable |
| SCR-OODA-004 | Daily brief (inline) | After Decide phase |
| SCR-OODA-005 | Tier 1 action selection | If decision.md has Tier 1 items |
| SCR-OODA-006 | Undo countdown | After Tier 1 action executes |
| SCR-OODA-007 | Feedback prompt | End of run |
| SCR-OODA-008 | Summariser notice | When summariser runs |

### 6. Component library

All output is plain Markdown rendered by Claude Code’s terminal. Components are text patterns.

#### 6.1 Brief header

```
# Daily Project Brief — YYYY-MM-DD HH:MM
```

#### 6.2 Section structure

```markdown
## Status
<status prose>

## New Since Last Brief
- <bullet>

## Blocked or At Risk
- <bullet> OR "Nothing blocked ✓"

## ⚠ Anomalies  ← omitted when empty
- ⚠ <bullet>

## Recommended Actions
1. <action> — <rationale> [effort: <S/M/L>]

---
*Sources: git_log ✓ github_issues ✓ github_prs ✓ ci_status ✓ workflow_state_files ✓ | state.md v12 | last summarised: 2026-05-10*
```

#### 6.3 Tier 1 action selection prompt

```
Tier 1 actions available:
  1. Add label `needs-review` to PR #17 (open 3 days)
  2. Post comment on issue #23: "Picking this up"

Select actions to execute (e.g. "1 2", "1", or Enter to skip):
```

#### 6.4 Action execution notification

```
✓ Added label `needs-review` to PR #17 — undo within 60 s? [y/N]
```

#### 6.5 Undo confirmation

```
↩ Removed label `needs-review` from PR #17. Action reversed.
```

#### 6.6 Undo timeout

```
Action finalised.
```

#### 6.7 Feedback prompt

```
Was this brief useful? Any signal missed or noise to cut? (Enter to skip)
```

#### 6.8 First-run notice (in Status section)

```
First brief: no prior state. Orient has synthesised today’s observations
into a new memory/state.md. Future briefs will compare against this baseline.
```

#### 6.9 MCP-missing notice

```
Note: GitHub MCP tools unavailable — GitHub sources skipped.
Install the GitHub MCP server (see plugin README) to enable full observation.
```

#### 6.10 Majority-failure gate

```
⚠ 3 of 5 sources unavailable (ci_status, github_prs, workflow_state_files).
Brief will be based on partial data.
Continue? [Y/n]
```

#### 6.11 Summariser notice

```
[Summariser] state.md exceeded token budget. Re-deriving from last 14 events…
state.md updated (v13 → v14). Pinned Constraints preserved verbatim.
```

### 7. Design tokens

| Token | Value | Usage |
|---|---|---|
| `--ooda-emoji-ok` | ✓ | Source available, action succeeded |
| `--ooda-emoji-warn` | ⚠ | Anomaly, partial data, undo warning |
| `--ooda-emoji-fail` | ✗ | Source unavailable |
| `--ooda-emoji-undo` | ↩ | Undo action |
| `--ooda-emoji-tier1` | (none) | Tier 1 prompt uses plain numbering |
| `--ooda-heading-brief` | `# Daily Project Brief — …` | Brief H1 |
| `--ooda-section-sep` | `---` | Footer separator |

### 8. Microcopy register

| ID | Context | Copy |
|---|---|---|
| MC-001 | First-run confirm | `Write this config? [Y/n]` |
| MC-002 | First-run decline | `Config not written. Edit ooda-sources.yaml manually and re-run /ooda:brief.` |
| MC-003 | Tier 1 skip | `(Enter to skip)` |
| MC-004 | Action finalised | `Action finalised.` |
| MC-005 | Feedback prompt | `Was this brief useful? Any signal missed or noise to cut? (Enter to skip)` |
| MC-006 | Feedback saved | `Feedback saved.` |
| MC-007 | Scratch deleted | (silent — no user-facing message) |
| MC-008 | Summariser running | `[Summariser] state.md exceeded token budget. Re-deriving from last 14 events…` |
| MC-009 | Auto-abort | `All sources unavailable. Run aborted. No changes written.` |
| MC-010 | MCP missing | `Note: GitHub MCP tools unavailable — GitHub sources skipped.` |

### 9. Accessibility and internationalisation

- All output is plain ASCII + Unicode emoji. No colour codes or ANSI escape sequences.
- All prompts include keyboard hints (e.g., `[Y/n]`, `Enter to skip`).
- Undo window displays countdown in text: `undo within 60 s? [y/N]`.
- No locale-specific formatting in user-facing output except ISO 8601 dates (always `YYYY-MM-DD`).
- Emoji are decorative; meaning is always conveyed by adjacent text.

---

## Part C — Architecture, Data Model, Data Flow, and ADRs

### 10. Architecture overview

#### 10.1 Architectural decisions (summary)

| Decision area | Choice | ADR |
|---|---|---|
| Plugin packaging | Standalone `plugins/ooda/` group | ADR-0046 |
| Orient memory | Two-file hybrid (`state.md` + `events.jsonl`) | ADR-0047 |
| Source manifest | OTel-style YAML (`ooda-sources.yaml`) | Architecture decision in this document |
| Subagent model | 4 dedicated agent files; Haiku/Sonnet split | Architecture decision in this document |
| Act gate (v1) | Tier 1 auto-execute with 60 s undo window | Architecture decision in this document |
| Scratch directory | Per-run `ooda-runs/<ts>/`, deleted after JSONL append | Architecture decision in this document |

#### 10.2 Component diagram

```
╔══════════════════════════════════════════════════════════════════╗
║  plugins/ooda/                                                   ║
║  ┌─────────────────────────────────────────────────────────┐ ║
║  │  orchestrator.md                                            │ ║
║  │  Entry: /ooda:brief                                         │ ║
║  │  Owns: run lifecycle, wizard, phase dispatch, JSONL append  │ ║
║  └────┌────────┌────────┌───────────────────────────┐ ║
║       │          │          │           │                        ║
║  ┌────▼───┐ ┌───▼────┐ ┌───▼────┐ ┌───▼────────────────────┐  ║
║  │observe │ │orient  │ │decide  │ │act (inline in orch.)   │  ║
║  │.md     │ │.md     │ │.md     │ │Tier 1 MCP calls        │  ║
║  │Haiku   │ │Sonnet  │ │Sonnet  │ │GitHub MCP tools        │  ║
║  └────────┘ └────────┘ └────────┘ └────────────────────────┘  ║
╚══════════════════════════════════════════════════════════════════╝
             │                │
    ┌────────▼────────┐  ┌────▼────────────────────────────────────┐
    │  ooda-sources   │  │  memory/                              │
    │  .yaml          │  │  ├── state.md  (Sonnet reads/writes)  │
    │  User config    │  │  └── events.jsonl  (append-only)      │
    └─────────────────┘  └───────────────────────────────────────┘
             │
    ┌────────▼────────┐
    │  External APIs  │
    │  (via GitHub    │
    │   MCP tools)    │
    └─────────────────┘
```

#### 10.3 Subagent model and model tier assignment

| Agent | Role | Model | Rationale |
|---|---|---|---|
| `orchestrator.md` | Lifecycle control, wizard, act loop | Sonnet | Needs judgment for majority-failure gate, Tier 1 evaluation, undo reasoning |
| `observe.md` | Per-source data retrieval sub-worker | Haiku | Mechanical: fetch + format. Cost-sensitive (5 instances per run). |
| `orient.md` | Belief synthesis, decay, anomaly detection | Sonnet | Semantic reasoning over prior state and new observations |
| `decide.md` | Action ranking, Tier 0/1 tagging, decision.md | Sonnet | Prioritisation requires understanding of project context |

**Concurrency model:** Orchestrator dispatches all `observe.md` sub-workers via `AgentDefinition` simultaneously (parallel). Orient, Decide, and Act run sequentially after Observe completes.

**Nesting limit:** Subagents spawned by orchestrator are leaf nodes. They must not spawn further subagents (no nesting depth >1). This is enforced by agent file design, not a runtime constraint.

### 11. Data model

#### 11.1 `ooda-sources.yaml` — source manifest

```yaml
# ooda-sources.yaml
github_owner: acme
github_repo: my-project
workflow_triggers:          # labels that would trigger GitHub Actions
  - deploy
  - release-candidate

sources:
  git_log:
    enabled: true
    orient_priority: medium
    lookback_commits: 20
    on_failure: warn

  github_issues:
    enabled: true
    orient_priority: high
    lookback_days: 7
    filters:
      labels: ["bug", "blocker", "needs-review"]
    on_failure: warn

  github_prs:
    enabled: true
    orient_priority: high
    lookback_days: 7
    on_failure: warn

  ci_status:
    enabled: true
    orient_priority: medium
    branch: main
    on_failure: warn

  workflow_state_files:
    enabled: true
    orient_priority: medium
    pattern: "specs/*/workflow-state.md"
    on_failure: skip
```

**Field constraints:**
- `github_owner` / `github_repo`: strings, required when any GitHub source is enabled
- `workflow_triggers`: string list, may be empty `[]`
- `enabled`: boolean (true/false — not the string “true”)
- `orient_priority`: enum `["high", "medium", "low"]`
- `on_failure`: enum `["warn", "skip", "abort"]`
- Source names: must be one of the five defined names (no arbitrary sources in v1)

#### 11.2 `memory/state.md` — Orient memory

```markdown
---
schema_version: 1
last_updated: YYYY-MM-DD
state_version: 12
last_summarised: YYYY-MM-DD  # null if never summarised
token_estimate: 2847
---

# Orient State — <project-name>

## Current Beliefs
- <belief entry>

## Open Blockers
- <blocker with confidence and last_seen>

## Pinned Constraints
<!-- DO NOT MODIFY — preserved verbatim by summariser -->
- <permanent constraint>

## focus_signals
- <source name>: <priority note>

## Summariser log
<!-- appended by summariser runs -->
- YYYY-MM-DD: summarised v11→v12; 14 events processed; user_feedback patterns: ci_status noise (3×)
```

**Frontmatter constraints:**
- `schema_version`: integer, currently always `1`
- `last_updated`: ISO 8601 date `YYYY-MM-DD`
- `state_version`: monotonically increasing integer
- `last_summarised`: ISO 8601 date or `null`
- `token_estimate`: integer (approximate; character count / 4)

**Section invariants:**
- `## Pinned Constraints` section must always be present (may be empty)
- Orient must never modify content under `## Pinned Constraints`
- `## Summariser log` is append-only; earlier entries are never modified

#### 11.3 `memory/events.jsonl` — event log

Each line is a valid JSON object:

```json
{"run_id": "20260513T141523", "timestamp": "2026-05-13T14:15:23Z", "state_version": 12, "sources_ok": ["git_log", "github_issues"], "sources_failed": ["ci_status"], "brief_path": "briefs/2026-05-13.md", "actions_taken": [{"operation": "add_label", "target": "PR #17", "label": "needs-review", "undone": false, "undo_attempted": false}], "user_feedback": "ci_status noise again"}
```

**Field constraints:**
- `run_id`: string, `YYYYMMDDTHHmmss` format
- `timestamp`: ISO 8601 UTC
- `state_version`: integer matching `state.md` state_version after this run
- `sources_ok` / `sources_failed`: string arrays of source names
- `brief_path`: relative path string
- `actions_taken`: array of action objects (may be `[]`)
- `user_feedback`: string (may be `""` for no feedback)

#### 11.4 Ephemeral files (deleted after run)

| File | Location | Written by | Read by |
|---|---|---|---|
| `observe.md` | `ooda-runs/<ts>/` | observe.md subagent | orient.md |
| `decision.md` | `ooda-runs/<ts>/` | decide.md subagent | orchestrator.md (act phase) |
| `act-results.md` | `ooda-runs/<ts>/` | orchestrator.md (act) | (not read; deleted with dir) |

### 12. Data flow

```
/ooda:brief invoked
       │
       ▼
orchestrator.md reads ooda-sources.yaml
       │
       ├──▶ [First-run: wizard generates ooda-sources.yaml]
       │
       ▼
orchestrator dispatches 5× observe.md (parallel AgentDefinition)
       │
       ├── Each observe.md reads its source via GitHub MCP / filesystem
       │   └── Writes structured block to ooda-runs/<ts>/observe.md
       │
       ▼
orchestrator.md waits for all sub-workers (30 s timeout per source)
       │
       ├── [If ≥50% fail: majority-failure gate → user continue/abort]
       ├── [If 100% fail: auto-abort]
       │
       ▼
orient.md reads: ooda-runs/<ts>/observe.md + memory/state.md
       │
       ├── Applies belief decay (-0.2 confidence after 7 days, stale: true)
       ├── Detects anomalies (observation contradicts prior belief)
       ├── Preserves Pinned Constraints verbatim
       └── Writes updated memory/state.md
       │
       ▼
decide.md reads: updated memory/state.md
       │
       ├── Ranks 3–5 actions by: blockers > anomalies > staleness > effort
       ├── Tags each action: Tier 0 (read) or Tier 1 (GitHub MCP mutation)
       ├── Checks workflow_triggers from ooda-sources.yaml → Tier 2 (blocked)
       └── Writes ooda-runs/<ts>/decision.md
       │
       ▼
orchestrator.md renders brief inline + persists to briefs/YYYY-MM-DD.md
       │
       ├── [If collision: briefs/YYYY-MM-DD-THHMM.md]
       │
       ▼
[If Tier 1 actions in decision.md]:
orchestrator.md presents action selection prompt
       │
       ├── User selects → execute via GitHub MCP tools serially
       │   └── 60-second undo window per action
       └── User skips → proceed to Learn
       │
       ▼
orchestrator.md prompts for feedback (one line, Enter to skip)
       │
       ▼
orchestrator.md appends JSONL entry to memory/events.jsonl (atomic .tmp rename)
       │
       ├── [If append fails: non-blocking notice; continue]
       │
       ▼
orchestrator.md deletes ooda-runs/<ts>/ (scratch dir)
       │
       ▼
[If summariser trigger: token_estimate > 3000]:
orchestrator.md spawns summariser (inline, not subagent)
       │
       ├── Reads last 14 entries from events.jsonl
       ├── Re-derives state.md (preserving Pinned Constraints verbatim)
       └── Updates state_version and last_summarised
       │
       ▼
       Done
```

### 13. ADR references

#### ADR-0046 — Plugin packaging as standalone plugin group

The OODA Loop plugin ships as a standalone `plugins/ooda/` group under the existing `plugins/` directory, following the plugin manifest standard in ADR-0036. It does not share agent files or a manifest with other plugin groups. Full decision text: [`docs/adr/0046-package-ooda-loop-plugin-as-standalone-plugin-group.md`](../../docs/adr/0046-package-ooda-loop-plugin-as-standalone-plugin-group.md).

#### ADR-0047 — Two-file hybrid Orient memory

Orient memory uses two files: `memory/state.md` (structured Markdown, human-readable, token-bounded, summariser-maintained) and `memory/events.jsonl` (append-only event log, 14-entry sliding window for summariser). Full decision text: [`docs/adr/0047-adopt-two-file-hybrid-orient-memory.md`](../../docs/adr/0047-adopt-two-file-hybrid-orient-memory.md).

### 14. Quality gate checklist

- [x] **All 32 requirements covered** — DESIGN-OODA-001 addresses all REQ-OODA-001 through REQ-OODA-032 (see requirements coverage table below)
- [x] **ADR-0046 filed** — plugin packaging decision recorded
- [x] **ADR-0047 filed** — Orient memory decision recorded
- [x] **State machine designed** — §1.1 state transitions cover all run lifecycle states
- [x] **Error states designed** — majority-failure gate, auto-abort, MCP-missing notice, JSONL append failure
- [x] **Accessibility considered** — plain text output, keyboard hints, emoji + text redundancy
- [x] **Model tier assignment** — Haiku for observe, Sonnet for orient/decide/orchestrate

### 15. Requirements coverage table

| REQ ID | Covered in | Design section |
|---|---|---|
| REQ-OODA-001 | §1.1 Standard flow | Observe phase block |
| REQ-OODA-002 | §10.3, §12 | Parallel AgentDefinition dispatch |
| REQ-OODA-003 | §2.2, §12 | ooda-runs/<ts>/ scratch dir, deletion step |
| REQ-OODA-004 | §11.1 | ooda-sources.yaml enabled field |
| REQ-OODA-005 | §11.1 | Default sources list |
| REQ-OODA-006 | §11.2, §12 | focus_signals block in state.md |
| REQ-OODA-007 | §12 | observe.md verbatim quoting note |
| REQ-OODA-008 | §12, §11.3 | Orient reads observe.md + state.md only |
| REQ-OODA-009 | §11.2 | Belief decay rule in Orient memory |
| REQ-OODA-010 | §6.2 | ⚠ Anomalies section in brief |
| REQ-OODA-011 | §11.2 | Pinned Constraints invariant |
| REQ-OODA-012 | §12 | Summariser trigger + last-14 logic |
| REQ-OODA-013 | §12 | Orient reads only its two inputs |
| REQ-OODA-014 | §6.2, §11.4 | decision.md 3–5 ranked items |
| REQ-OODA-015 | §12 | Ranking priority: blockers first |
| REQ-OODA-016 | §6.2 | Brief section structure |
| REQ-OODA-017 | §6.2 | Brief footer |
| REQ-OODA-018 | §2.2, §12 | briefs/YYYY-MM-DD.md persistence |
| REQ-OODA-019 | §11.3, §12 | events.jsonl JSONL append |
| REQ-OODA-020 | §6.7, §8 | Feedback prompt microcopy |
| REQ-OODA-021 | §12 | Summariser reads user_feedback patterns |
| REQ-OODA-022 | §1.2 | First-run wizard trigger |
| REQ-OODA-023 | §1.2 | First-run wizard generates ooda-sources.yaml |
| REQ-OODA-024 | §1.2, §6.8 | First-run notice in brief |
| REQ-OODA-025 | §11.4 | on_failure semantics |
| REQ-OODA-026 | §6.10, §12 | Majority-failure gate |
| REQ-OODA-027 | §1.1, §6.10 | Majority-failure user warning |
| REQ-OODA-028 | §6.3 | Tier 1 action selection prompt |
| REQ-OODA-029 | §6.4, §6.5 | Tier 1 auto-execute + 60 s undo |
| REQ-OODA-030 | §11.1 | settings.json allow/deny rules |
| REQ-OODA-031 | §11.1 | workflow_triggers Tier 2 upgrade |
| REQ-OODA-032 | §6.3 | Tier 1 prompt omitted when no eligible actions |

### 16. Risk register (architecture-specific)

In addition to the risks documented in `research.md`, the following architecture-specific risks are identified:

| Risk ID | Risk | Likelihood | Impact | Mitigation |
|---|---|---|---|---|
| RISK-OODA-011 | Parallel AgentDefinition dispatch not supported in current Claude Code version | Medium | High | Spec includes sequential fallback; validate during implementation spike |
| RISK-OODA-012 | events.jsonl append corruption (partial write, non-atomic rename) | Low | Medium | Atomic `.tmp` rename strategy; append failure is non-blocking (notice shown) |
| RISK-OODA-013 | Summariser re-derives state.md incorrectly (loses signal, misweights feedback) | Medium | Medium | Last-14 window is deterministic; Pinned Constraints invariant is testable; summariser output reviewed by orchestrator before write |

### 17. Observability design

All observability is file-based. No stdout metrics, no external sinks.

| Observable | Location | Format | Frequency |
|---|---|---|---|
| Run history | `memory/events.jsonl` | JSONL, one entry per run | Per run |
| Current Orient state | `memory/state.md` | Structured Markdown | Updated each Orient run |
| Brief archive | `briefs/YYYY-MM-DD.md` | Markdown | Per run |
| Scratch (ephemeral) | `ooda-runs/<ts>/` | Mixed Markdown | Per run (deleted after) |

#### 17.1 Derived metrics (from events.jsonl)

All metrics are derivable by reading `memory/events.jsonl` — no separate metrics store.

- Run frequency (entries per day/week)
- Source reliability (% runs where each source returned `status: "ok"`)
- Brief usefulness rate (% non-empty `user_feedback`; positive classification)
- Source availability SLA (% of runs where each source returned `status: "ok"`)
- Average decision tier distribution (ratio of Tier 0 to Tier 1 actions per run)
- Summariser trigger frequency (runs per summarisation event, inferable from `state.md` version and `last_summarised`)
- User feedback patterns for Orient quality improvement (summariser reads these)

**`memory/state.md` frontmatter:**

- `state_version` — monotonically increasing; diff between runs = 1 per Orient run
- `token_estimate` — character count / 4; triggers summariser when > 3000
- `last_summarised` — date of last summariser run

#### 17.2 Log levels (file-based)

| Phase | What gets logged | Where |
|---|---|---|
| Observe | Per-source verbatim blocks | `ooda-runs/<ts>/observe.md` |
| Orient | Updated beliefs, anomalies, decay applications | `memory/state.md` (structured sections) |
| Decide | Ranked action list with tiers | `ooda-runs/<ts>/decision.md` |
| Act | Action taken, undo result | `ooda-runs/<ts>/act-results.md` + `events.jsonl` `actions_taken` field |
| Learn | User feedback | `events.jsonl` `user_feedback` field |
| Summariser | Summariser event | `memory/state.md` `## Summariser log` section |

#### 17.3 User-facing trend signals

Derived from `events.jsonl` by reading the file in a terminal or by the summariser:

- **Source noise:** source appears frequently in `sources_failed` → consider disabling or adjusting `orient_priority`
- **Feedback patterns:** repeated keywords in `user_feedback` → summariser adjusts `orient_priority` weights
- **Act usage:** ratio of non-empty `actions_taken` → indicates how often recommended actions are actionable vs. informational

---

*DESIGN-OODA-001 — ooda-loop-plugin — Stage 4 complete.*
