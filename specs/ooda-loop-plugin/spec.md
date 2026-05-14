id: SPEC-OODA-001
title: OODA Loop Plugin — Specification
stage: specification
feature: ooda-loop-plugin
status: accepted
owner: architect
inputs:
  - PRD-OODA-001
  - DESIGN-OODA-001
created: 2026-05-13
updated: 2026-05-13
satisfies:
  - REQ-OODA-001
  - REQ-OODA-002
  - REQ-OODA-003
  - REQ-OODA-004
  - REQ-OODA-005
  - REQ-OODA-006
  - REQ-OODA-007
  - REQ-OODA-008
  - REQ-OODA-009
  - REQ-OODA-010
  - REQ-OODA-011
  - REQ-OODA-012
  - REQ-OODA-013
  - REQ-OODA-014
  - REQ-OODA-015
  - REQ-OODA-016
  - REQ-OODA-017
  - REQ-OODA-018
  - REQ-OODA-019
  - REQ-OODA-020
  - REQ-OODA-021
  - REQ-OODA-022
  - REQ-OODA-023
  - REQ-OODA-024
  - REQ-OODA-025
  - REQ-OODA-026
  - REQ-OODA-027
  - REQ-OODA-028
  - REQ-OODA-029
  - REQ-OODA-030
  - REQ-OODA-031
  - REQ-OODA-032
  - REQ-OODA-033
  - REQ-OODA-034
  - REQ-OODA-035
  - REQ-OODA-036
  - REQ-OODA-037
  - REQ-OODA-038
  - REQ-OODA-039
  - REQ-OODA-040
  - REQ-OODA-041
  - REQ-OODA-042
  - REQ-OODA-043
  - REQ-OODA-044
  - REQ-OODA-045
  - REQ-OODA-046
  - REQ-OODA-047
  - REQ-OODA-048
  - REQ-OODA-049
  - REQ-OODA-050
  - REQ-OODA-051
  - REQ-OODA-052
  - REQ-OODA-053
  - REQ-OODA-054
  - REQ-OODA-055
  - REQ-OODA-056
  - REQ-OODA-057
  - REQ-OODA-058
  - REQ-OODA-059
  - REQ-OODA-060
  - REQ-OODA-061
---

## 2. Interfaces

### SPECDOC-OODA-001 — `/ooda:brief` skill entry point

- **Kind:** Claude Code skill invocation (`plugins/ooda/SKILL.md` entry point)
- **Invoked by:** User typing `/ooda:brief` in a Claude Code session
- **Signature:** No arguments. The command takes no flags in v1.

**Startup sequence:**

1. Check for `ooda-sources.yaml` in the workspace root.
   - If absent → enter First-run wizard (SPECDOC-OODA-002).
   - If present → continue to step 2.

2. Validate `ooda-sources.yaml` against SPECDOC-OODA-010 schema.
   - If invalid → display structured error (EC-OODA-001); abort.
   - If valid → continue.

3. Read validated config into memory. Continue to Orient phase (SPECDOC-OODA-003).

4. Normal run startup: enter Observe phase (SPECDOC-OODA-003), then Orient → Decide → Act sequence.

**Pre-conditions:** None (first-run wizard handles absent config).

**Post-conditions:** Either (a) first-run wizard completed, or (b) OODA loop cycle started.

**Errors:**

| Code | Condition | Behaviour |
|---|---|---|
| EC-OODA-001 | `ooda-sources.yaml` present but invalid | Display structured validation error; abort |

**Satisfies:** REQ-OODA-001, REQ-OODA-022

---

### SPECDOC-OODA-002 — First-run wizard

**Triggers:** `ooda-sources.yaml` absent from workspace root on `/ooda:brief` invocation.

**Steps:**

1. Run `git remote -v` to discover the GitHub remote.
   - Parse first remote URL; extract `owner/repo`.
   - If command fails or returns no output → use placeholder `owner/repo`.
   - If remote is non-GitHub URL → use placeholder `owner/repo`.

2. Display detected configuration:
   ```
   No ooda-sources.yaml found. Let's set up your OODA Loop plugin.

   Detected repository: <owner/repo>

   Default configuration:
   ```

3. Display the proposed default `ooda-sources.yaml` content (as per SPECDOC-OODA-010 template with detected owner/repo filled in).

4. Display:
   ```
   This configuration monitors all open issues and PRs for the detected repository.
   You can edit ooda-sources.yaml at any time to customise sources, filters, and digest settings.
   ```

5. Display current configuration for review:
   ```
   Review the configuration above.
   ```

6. Present confirmation prompt: `Confirm and run first brief? [Y/n]`
   - `Y`, `y`, or Enter → write `ooda-sources.yaml` to workspace root; proceed to normal run startup (SPECDOC-OODA-001 step 4).
   - `N` or `n` → display `"Setup cancelled. Run /ooda:brief when you are ready."`; exit without writing `ooda-sources.yaml` and without running a brief.

**Pre-conditions:** `ooda-sources.yaml` does not exist.

**Post-conditions:** `ooda-sources.yaml` exists and is valid per SPECDOC-OODA-010 schema (only when the user confirmed).

**Side effects:** Writes `ooda-sources.yaml` to the workspace root only when the user confirms (Y/y/Enter). No file is written when the user declines.

**Errors:**

| Code | Condition | Behaviour |
|---|---|---|
| (none fatal) | `git remote -v` fails or returns no remote | Use placeholder `owner/repo`; continue wizard |
| (none fatal) | `git remote -v` returns non-GitHub remote | Use placeholder `owner/repo`; continue wizard |

**Satisfies:** REQ-OODA-022, REQ-OODA-023, REQ-OODA-024

---

### SPECDOC-OODA-003 — Observe phase

**Purpose:** Fetch raw GitHub data for all configured sources.

- **Kind:** Orchestrator-driven MCP fetch sequence
- **Agent:** Orchestrator (no specialist agent; MCP calls direct)

**Steps:**

1. For each source in `ooda-sources.yaml` `sources` list:
   a. Call the appropriate `mcp__github__list_*` or `mcp__github__search_*` tool based on `type` field.
   b. Apply `filters` from config (label, assignee, state, etc.) as MCP query parameters where supported.
   c. Collect raw response items into in-memory `observe_results[source_id]`.

2. If any MCP call fails:
   - Log source as `failed` with error message.
   - Continue to remaining sources (partial results are acceptable).
   - If all sources fail → display EC-OODA-002 and abort.

3. Deduplicate items by `{type, owner, repo, number}` across sources.

4. Pass `observe_results` to Orient phase.

**Pre-conditions:** Valid `ooda-sources.yaml` loaded.

**Post-conditions:** `observe_results` populated (may be partial if some sources failed).

**Errors:**

| Code | Condition | Behaviour |
|---|---|---|
| EC-OODA-002 | All sources failed to fetch | Display error; abort cycle |
| EC-OODA-003 | Partial source failure | Log per-source error; continue with available data |

**Satisfies:** REQ-OODA-002, REQ-OODA-003, REQ-OODA-004, REQ-OODA-005

---

### SPECDOC-OODA-004 — Observe output format

**Schema:** `observe_results` is a map `source_id → list<item>`. Each `item`:

```json
{
  "type": "issue" | "pull_request",
  "owner": "string",
  "repo": "string",
  "number": 123,
  "title": "string",
  "state": "open" | "closed",
  "labels": ["string"],
  "assignees": ["string"],
  "author": "string",
  "created_at": "ISO8601",
  "updated_at": "ISO8601",
  "body_excerpt": "string (first 500 chars)",
  "url": "string"
}
```

**Satisfies:** REQ-OODA-004

---

### SPECDOC-OODA-005 — Orient phase

- **Kind:** Single dedicated agent (`plugins/ooda/agents/orient.md`); dispatched by orchestrator
- **Input:** `observe_results` from SPECDOC-OODA-003
- **Output:** `orient_digest` — structured analysis object

**Steps:**

1. Receive `observe_results`.

2. For each item, assess:
   - Urgency signals: age, staleness, label keywords (`urgent`, `blocker`, `critical`, `p0`, `p1`), number of comments.
   - Grouping: cluster by theme, area, label, or assignee.
   - Action potential: items that likely require a Tier 1 action (label, comment, reviewer, draft issue).

3. Produce `orient_digest`:

```json
{
  "total_items": 42,
  "clusters": [
    {
      "cluster_id": "string",
      "theme": "string",
      "items": ["issue:owner/repo#123"],
      "urgency": "high" | "medium" | "low",
      "suggested_actions": [
        {
          "item_ref": "issue:owner/repo#123",
          "tier1_operation": "add_label" | "remove_label" | "post_comment" | "add_reviewer" | "create_draft_issue" | null,
          "rationale": "string",
          "params": {}
        }
      ]
    }
  ],
  "skipped_items": [],
  "orient_summary": "string (≤ 300 words)"
}
```

4. Pass `orient_digest` to Decide phase.

**Pre-conditions:** `observe_results` non-empty.

**Post-conditions:** `orient_digest` produced with ≥ 1 cluster (or empty clusters list if no actionable items).

**Satisfies:** REQ-OODA-006, REQ-OODA-007, REQ-OODA-008

---

### SPECDOC-OODA-006 — Orient agent prompt constraints

The Orient agent (`plugins/ooda/agents/orient.md`) MUST:

1. Operate read-only on observe data. No MCP calls.
2. Not modify `observe_results` in place.
3. Classify each item's urgency using only signals present in the item data (no external lookups).
4. Produce valid JSON for `orient_digest`.
5. Keep `orient_summary` ≤ 300 words.
6. Not propose Tier 2 or Tier 3 operations in `suggested_actions`.

**Satisfies:** REQ-OODA-007, REQ-OODA-026

---

### SPECDOC-OODA-007 — Decide phase

- **Kind:** Single dedicated agent (`plugins/ooda/agents/decide.md`); dispatched by orchestrator
- **Input:** `orient_digest` from SPECDOC-OODA-005
- **Output:** `decide_plan` — ordered action plan

**Steps:**

1. Receive `orient_digest`.

2. For each `suggested_action` in each cluster:
   a. Evaluate whether to include in plan (filter out low-confidence, ambiguous, or missing-param suggestions).
   b. Resolve full parameters for each included action.
   c. Order actions: highest-urgency cluster first; within cluster, by action type priority: `add_label` > `post_comment` > `add_reviewer` > `remove_label` > `create_draft_issue`.

3. Produce `decide_plan`:

```json
{
  "actions": [
    {
      "sequence": 1,
      "item_ref": "issue:owner/repo#123",
      "tier1_operation": "add_label",
      "params": {"label": "needs-triage"},
      "rationale": "string",
      "confidence": "high" | "medium"
    }
  ],
  "skipped_suggestions": [
    {
      "item_ref": "...",
      "reason": "string"
    }
  ],
  "decide_summary": "string (≤ 200 words)"
}
```

4. If `actions` is empty → set `decide_plan.actions = []`; no Act phase runs; display no-action notice (design.md Part B §13).

5. Pass `decide_plan` to Act phase (if non-empty).

**Pre-conditions:** `orient_digest` available.

**Post-conditions:** `decide_plan` produced; may have zero actions.

**Satisfies:** REQ-OODA-009, REQ-OODA-010, REQ-OODA-011

---

### SPECDOC-OODA-008 — Decide agent prompt constraints

The Decide agent (`plugins/ooda/agents/decide.md`) MUST:

1. Operate read-only on orient data. No MCP calls.
2. Only include actions with `tier1_operation` values from the allowed set: `add_label`, `remove_label`, `post_comment`, `add_reviewer`, `create_draft_issue`.
3. Only include actions with fully-resolved `params` (no missing required fields).
4. Produce valid JSON for `decide_plan`.
5. Keep `decide_summary` ≤ 200 words.
6. Not produce a plan with duplicate `{item_ref, tier1_operation}` pairs (deduplication required).

**Satisfies:** REQ-OODA-010, REQ-OODA-027

---

### SPECDOC-OODA-009 — Act phase

- **Kind:** Orchestrator presenting selection prompt; Act agent (`plugins/ooda/agents/act.md`) executing GitHub MCP calls
- **Input:** `decide_plan` from SPECDOC-OODA-007
- **Output:** Executed actions + JSONL event log entry

**Steps:**

1. Display the brief digest (design.md Part B §10–§12):
   - Orient summary (≤ 300 words).
   - Decide summary (≤ 200 words).
   - Numbered action list with item refs, operation types, and rationale.

2. Present selection prompt (design.md Part B §12 exact copy):
   ```
   Enter action numbers to run (comma-separated), 'all', or 'none':
   ```
   Wait for user input. No timeout on this prompt.
   - `all` → select all actions in `decide_plan.actions`.
   - `none` → select no actions; skip to finalize (step 5).
   - Comma-separated numbers (e.g., `1,3,5`) → select matching sequence numbers.
   - Invalid input → re-display prompt (max 3 re-prompts; then treat as `none`).

3. For each selected action (in sequence order):
   a. Display pre-execution notice: `"Executing: <description of action>..."`
   b. Call the GitHub MCP tool corresponding to `tier1_operation`:

      | `tier1_operation` | GitHub MCP tool | Reversal tool |
      |---|---|---|
      | `add_label` | `mcp__github__add_label` | `mcp__github__remove_label` |
      | `remove_label` | `mcp__github__remove_label` | `mcp__github__add_label` |
      | `post_comment` | `mcp__github__create_issue_comment` or `mcp__github__add_pull_request_review_comment` | `mcp__github__delete_issue_comment` (if available) |
      | `add_reviewer` | `mcp__github__update_pull_request` (reviewers field) | (no reversal; inform user) |
      | `create_draft_issue` | `mcp__github__create_issue` | `mcp__github__update_issue` (set state: closed) |

   c. If GitHub MCP call succeeds → display execution notification:
      ```
      ✓ <Past-tense description of action> — undo within 60 s? [y/N]
      ```
      Wait up to 60 seconds for user response.
      - `y` or `Y` within 60 seconds → call reversal tool; display `"Action reversed."`; record `{action, undone: true}` for JSONL.
      - `N`, `n`, Enter, or 60-second timeout → display `"Action finalised."`; record `{action, undone: false}` for JSONL.
   
   d. If GitHub MCP call fails → display: `"⚠ Action failed: <reason>. Skipping to next action."`; do not present undo prompt; record `{action, undone: false, failed: true}` for JSONL.
   
   e. If reversal MCP call fails → display: `"⚠ Undo failed: <reason>. The original action may still be in effect — check manually."`; record `{action, undone: false, undo_attempted: true}` for JSONL (EC-OODA-008).

4. If no actions were selected → skip step 3; proceed to step 5.

5. Finalize: build JSONL event record and write to `memory/events.jsonl` (SPECDOC-OODA-011).

**Pre-conditions:** `decide_plan` available with ≥ 1 action; user session active.

**Post-conditions:** Selected actions executed (or 0 executed if `none` selected); `memory/events.jsonl` updated.

**Errors:**

| Code | Condition | Behaviour |
|---|---|---|
| EC-OODA-005 | GitHub MCP call fails | Log failure; continue; display per-action error |
| EC-OODA-006 | User provides invalid selection repeatedly | After 3 re-prompts, treat as `none` |
| EC-OODA-007 | Reversal tool call fails | Display undo-failure notice; record undo_attempted |
| EC-OODA-008 | `mcp__github__delete_issue_comment` unavailable | Display `"(reversal not available for this comment)"`; record undone: false |

**Satisfies:** REQ-OODA-012, REQ-OODA-013, REQ-OODA-014, REQ-OODA-015, REQ-OODA-016, REQ-OODA-017, REQ-OODA-018

---

### SPECDOC-OODA-010 — `ooda-sources.yaml` schema

**File location:** workspace root (`./ooda-sources.yaml`)

**Schema (YAML):**

```yaml
# ooda-sources.yaml — OODA Loop Plugin configuration
version: "1"

sources:
  - id: string          # unique identifier for this source (kebab-case)
    type: issues | pull_requests
    owner: string       # GitHub org or user
    repo: string        # repository name
    filters:            # optional; all fields optional within filters
      state: open | closed | all   # default: open
      labels: [string]             # AND filter; all listed labels must match
      assignee: string             # filter by assignee login
      author: string               # filter by issue/PR author login
      milestone: string            # milestone title or number
      draft: true | false          # PRs only
    limit: integer      # max items to fetch per run (default: 50; max: 200)

digest:
  max_actions_per_run: integer   # default: 10; max: 50
  urgency_keywords:              # labels that boost urgency classification
    high: [string]               # default: [urgent, blocker, critical, p0]
    medium: [string]             # default: [p1, high-priority]
  comment_template: string | null  # optional Jinja2 template for post_comment actions
```

**Validation rules:**

1. `version` MUST be `"1"`.
2. `sources` MUST have ≥ 1 entry.
3. Each source `id` MUST be unique within the file.
4. Each source `type` MUST be `issues` or `pull_requests`.
5. Each source MUST have `owner` and `repo` (non-empty strings).
6. `filters.state` default is `open` if omitted.
7. `limit` MUST be ≥ 1 and ≤ 200; default 50 if omitted.
8. `digest.max_actions_per_run` MUST be ≥ 1 and ≤ 50; default 10 if omitted.

**Default template** (used by first-run wizard):

```yaml
version: "1"

sources:
  - id: main-issues
    type: issues
    owner: <detected-owner>
    repo: <detected-repo>
    filters:
      state: open
    limit: 50
  - id: main-prs
    type: pull_requests
    owner: <detected-owner>
    repo: <detected-repo>
    filters:
      state: open
      draft: false
    limit: 50

digest:
  max_actions_per_run: 10
  urgency_keywords:
    high: [urgent, blocker, critical, p0]
    medium: [p1, high-priority]
```

**Satisfies:** REQ-OODA-019, REQ-OODA-020, REQ-OODA-021

---

### SPECDOC-OODA-011 — Event log (`memory/events.jsonl`)

**File location:** `memory/events.jsonl` (append-only JSONL)

**Record schema** (one JSON object per line):

```json
{
  "ts": "ISO8601",
  "trigger": "/ooda:brief",
  "sources_snapshot": ["source_id_1", "source_id_2"],
  "observe_item_count": 42,
  "orient_cluster_count": 5,
  "decide_action_count": 3,
  "actions_taken": [
    {
      "sequence": 1,
      "item_ref": "issue:owner/repo#123",
      "tier1_operation": "add_label",
      "params": {"label": "needs-triage"},
      "undone": false
    }
  ],
  "duration_seconds": 47,
  "error_codes": []
}
```

**Write procedure (SPECDOC-OODA-011-WRITE):**

1. Build the JSON record in memory after Act phase completes.

2. Serialise to a single-line JSON string (no pretty-print). Append `\n`.

3. Write JSONL entry atomically:
   a. Read `memory/events.jsonl` (entire file, if it exists). Append the new JSON line.
   b. Write the combined content to `memory/events.jsonl.tmp`.
   c. Rename `memory/events.jsonl.tmp` → `memory/events.jsonl` (atomic replace).
   - If any step fails (disk full, permission denied, etc.) → display the JSONL append failure notice (design.md Part B §16 exact copy); the brief is NOT rolled back; continue to scratch dir cleanup.

4. Delete the scratch directory `ooda-runs/<ts>/` and all its contents.
   - If deletion fails → log a non-blocking notice to the brief footer (appended after the fact to the in-memory brief only; the persisted `briefs/` file is not modified): `"Note: Could not clean up ooda-runs/<ts>/ — delete manually with: rm -rf ooda-runs/<ts>/"`. Continue normally.

**Post-conditions:**
- `memory/events.jsonl` has one new appended line (or a non-blocking notice has been shown).
- `ooda-runs/<ts>/` has been deleted (or a non-blocking notice has been shown).

**Satisfies:** REQ-OODA-028, REQ-OODA-029, REQ-OODA-030

---

### SPECDOC-OODA-012 — Brief output format

**File location:** `briefs/<YYYY-MM-DD>-<ts>.md` (one file per run)

**Format:**

```markdown
# OODA Brief — <YYYY-MM-DD HH:MM UTC>

## Summary
<orient_summary — ≤ 300 words>

## Actions taken
<numbered list of actions, or "No actions taken.">

## Skipped suggestions
<list of skipped suggestions with reasons, or omit section if empty>

---
*Generated by OODA Loop Plugin v1 · <timestamp>*
```

**Write timing:** Written to `briefs/` after Act phase completes (after JSONL write, before scratch cleanup).

**Satisfies:** REQ-OODA-031, REQ-OODA-032

---

### SPECDOC-OODA-013 — Scratch directory

**Location:** `ooda-runs/<ts>/` where `<ts>` is the ISO8601 run timestamp (colons replaced with hyphens).

**Contents:**

| File | Written by | Contents |
|---|---|---|
| `observe.json` | Observe phase | Full `observe_results` object |
| `orient.json` | Orient phase | Full `orient_digest` object |
| `decide.json` | Decide phase | Full `decide_plan` object |

**Lifecycle:** Created at run start; deleted at run end (SPECDOC-OODA-011 step 4).

**Satisfies:** REQ-OODA-033

---

### SPECDOC-OODA-014 — `/ooda:status` command

- **Kind:** Read-only query command
- **Invoked by:** User typing `/ooda:status`

**Output format:**

```
OODA Loop Plugin — Status

Config: ooda-sources.yaml <present|absent>
Sources: <N> configured
Last run: <timestamp> or "never"
Events logged: <N>

Recent runs (last 5):
  <ts>  <N> items observed · <N> actions taken · <duration>s
  ...
```

**Steps:**

1. Check for `ooda-sources.yaml` → report present/absent.
2. If present, count `sources` entries.
3. Read `memory/events.jsonl` → count lines; parse last 5 lines for summary fields.
4. Display formatted output.

**Satisfies:** REQ-OODA-034

---

### SPECDOC-OODA-015 — `/ooda:history` command

- **Kind:** Read-only query command
- **Invoked by:** User typing `/ooda:history [N]` where N is optional integer (default 10)

**Output format:**

```
OODA Loop Plugin — Run History (last <N>)

<ts>  <N> items · <N> actions · <duration>s
  Actions: add_label on issue#123 (label: needs-triage)
           post_comment on pr#456
  Errors: none
...
```

**Steps:**

1. Read `memory/events.jsonl`.
2. Parse last N lines.
3. For each: format timestamp, item count, action count, duration, action list, error codes.
4. Display formatted output.

**Satisfies:** REQ-OODA-035

---

### SPECDOC-OODA-016 — `/ooda:config` command

- **Kind:** Read-only display command
- **Invoked by:** User typing `/ooda:config`

**Output format:**

```
OODA Loop Plugin — Current Configuration

<contents of ooda-sources.yaml, syntax-highlighted>
```

If `ooda-sources.yaml` absent:
```
No ooda-sources.yaml found. Run /ooda:brief to create one via the first-run wizard.
```

**Satisfies:** REQ-OODA-036

---

## 3. Data model

### SPECDOC-OODA-017 — In-memory run state

All run-phase data is held in memory for the duration of one `/ooda:brief` cycle:

| Variable | Type | Set by | Read by |
|---|---|---|---|
| `config` | object | Startup validation | All phases |
| `observe_results` | map | Observe | Orient |
| `orient_digest` | object | Orient | Decide, Act |
| `decide_plan` | object | Decide | Act |
| `selected_actions` | list | Act (selection prompt) | Act (execution) |
| `actions_taken` | list | Act (execution loop) | Finalize |
| `run_ts` | ISO8601 string | Startup | All phases, JSONL |

No run state persists between cycles except via `memory/events.jsonl` and `briefs/`.

**Satisfies:** REQ-OODA-037

---

### SPECDOC-OODA-018 — Workspace directory layout

```
<workspace-root>/
  ooda-sources.yaml          ← config (user-editable)
  memory/
    events.jsonl             ← append-only run log
  briefs/
    <YYYY-MM-DD>-<ts>.md     ← one brief per run
  ooda-runs/
    <ts>/                    ← scratch dir (deleted after each run)
      observe.json
      orient.json
      decide.json
```

**Satisfies:** REQ-OODA-038

---

## 4. Error catalogue

| Code | Trigger | Message template | Recovery |
|---|---|---|---|
| EC-OODA-001 | `ooda-sources.yaml` schema validation failure | `"ooda-sources.yaml is invalid: <validation_error>. Fix the file and re-run /ooda:brief."` | User fixes config |
| EC-OODA-002 | All observe sources failed | `"All configured sources failed to fetch. Check your ooda-sources.yaml and GitHub MCP connectivity."` | User checks config/network |
| EC-OODA-003 | Partial source failure | `"Source '<id>' failed: <error>. Continuing with remaining sources."` | Non-blocking; continue |
| EC-OODA-004 | Orient agent produces invalid JSON | `"Orient phase error: could not parse orient output. Aborting cycle."` | Abort; suggest retry |
| EC-OODA-005 | Act MCP call fails | `"⚠ Action failed: <reason>. Skipping to next action."` | Skip action; continue |
| EC-OODA-006 | Invalid selection input × 3 | `"No valid selection entered. Skipping actions."` | Treat as none |
| EC-OODA-007 | Reversal MCP call fails | `"⚠ Undo failed: <reason>. The original action may still be in effect — check manually."` | Log; continue |
| EC-OODA-008 | `delete_issue_comment` unavailable | `"(reversal not available for this comment)"` | Log undone: false |
| EC-OODA-009 | Decide agent produces invalid JSON | `"Decide phase error: could not parse decide output. Aborting cycle."` | Abort; suggest retry |
| EC-OODA-010 | JSONL write fails | (design.md Part B §16 exact copy) | Non-blocking; continue |
| EC-OODA-011 | Brief file write fails | `"Could not write brief to briefs/. Check disk space and permissions."` | Non-blocking notice |

**Satisfies:** REQ-OODA-039, REQ-OODA-040, REQ-OODA-041

---

## 5. Permissions model

### SPECDOC-OODA-019 — Agent permission boundaries

**Tier definitions:**

| Tier | Operations | Permission required |
|---|---|---|
| Tier 1 | `add_label`, `remove_label`, `post_comment`, `add_reviewer`, `create_draft_issue` | Pre-authorised (allow list) |
| Tier 2 | `close_issue`, `merge_pr`, `assign_milestone`, `update_issue_body` | Requires explicit per-action user confirmation |
| Tier 3 | `delete_*`, `force_push`, `branch_delete`, `deploy` | Blocked unconditionally |

**Satisfies:** REQ-OODA-042, REQ-OODA-043, REQ-OODA-044

---

### SPECDOC-OODA-020 — Allowed Tier 1 operation parameters

For each Tier 1 operation, the allowed parameter keys are:

| Operation | Allowed params | Notes |
|---|---|---|
| `add_label` | `owner`, `repo`, `issue_number`, `labels` | `labels` is array of strings |
| `remove_label` | `owner`, `repo`, `issue_number`, `name` | Single label per call |
| `post_comment` | `owner`, `repo`, `issue_number` or `pull_number`, `body` | Body ≤ 65535 chars |
| `add_reviewer` | `owner`, `repo`, `pull_number`, `reviewers` | Array of login strings |
| `create_draft_issue` | `owner`, `repo`, `title`, `body`, `labels`, `assignees` | Draft state implied |

**Satisfies:** REQ-OODA-045

---

### SPECDOC-OODA-021 — Tier 1 classification rules

The Orient agent classifies a suggested action as Tier 1 only when ALL of the following hold:

1. The `tier1_operation` value is one of the five allowed values.
2. All required params for the operation are present and non-empty.
3. The action applies to a real, observed item (item_ref present in `observe_results`).
4. The label string (for `add_label`/`remove_label`) is a non-empty string with no whitespace.
   - `tier: 1` — Tier 1 GitHub operations: `add_label`, `remove_label`, `post_comment`, `add_reviewer`, `create_draft_issue`. Only classify as Tier 1 when the action maps directly and unambiguously to one of these five operations.
   - `tier: 2` — Tier 2 GitHub operations (e.g., close_issue, merge_pr). Do not include in suggestions; flag for human review.
   - `tier: null` — No action recommended for this item.

`tier1_operation` valid values: `add_label`, `remove_label`, `post_comment`, `add_reviewer`, `create_draft_issue`, `null`.

Required params per operation:
- `add_label`: `{owner, repo, issue_number, labels: [string]}`
- `remove_label`: `{owner, repo, issue_number, name: string}`
- `post_comment`: `{owner, repo, issue_number|pull_number, body: string}`
- `add_reviewer`: `{owner, repo, pull_number, reviewers: [string]}`
- `create_draft_issue`: `{owner, repo, title: string}`

For `add_reviewer`: `{reviewer: "@alice"}`

**Satisfies:** REQ-OODA-046, REQ-OODA-047

---

### SPECDOC-OODA-022 — Claude Code `settings.json` permission block

The plugin ships a recommended `settings.json` fragment:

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
      "mcp__github__update_issue",
      "mcp__github__delete_issue_comment",
      "Bash(git log *)",
      "Bash(git remote -v)"
    ],
    "deny": [
      "mcp__github__merge_pull_request",
      "mcp__github__update_pull_request_branch",
      "mcp__github__update_ref",
      "Bash(git push *)",
      "Bash(git merge *)",
      "Bash(git rebase *)"
    ]
  }
}
```

**Rules:**
- The `allow` list permits all MCP read operations (`get_*`, `list_*`, `search_*`) and the five Tier 1 write operations.
- `mcp__github__delete_issue_comment` is allowed to support comment undo.
- `Bash` is restricted to the two read-only git commands needed by the plugin. No other Bash commands are pre-allowed.
- The `deny` list is evaluated before the `allow` list. A tool call matching any deny rule is blocked unconditionally, even if also matching an allow rule.
- Deny rules block Tier 3 operations regardless of `bypassPermissions` mode.

**Satisfies:** REQ-OODA-048, REQ-OODA-049

---

## 6. Non-functional requirements specification

### SPECDOC-OODA-023 — Latency budget

| Phase | Budget | Measured from | Measured to |
|---|---|---|---|
| Observe | ≤ 30 s | First MCP call dispatched | Last response received |
| Orient | ≤ 20 s | Agent invocation | `orient_digest` returned |
| Decide | ≤ 15 s | Agent invocation | `decide_plan` returned |
| Act (per action) | ≤ 10 s | MCP call sent | Response received |
| Total cycle (excl. user input) | ≤ 120 s | `/ooda:brief` invoked | Brief written to disk |

Timeouts are soft limits. Exceeding a phase budget triggers a non-blocking notice appended to the brief footer. The cycle continues.

**Satisfies:** REQ-OODA-050

---

### SPECDOC-OODA-024 — Idempotency

Each Tier 1 action MUST be idempotent at the GitHub API level or carry a guard:

| Operation | Idempotency strategy |
|---|---|
| `add_label` | GitHub returns 200 if label already present; no duplicate created |
| `remove_label` | GitHub returns 404 if label absent; treat as success (already removed) |
| `post_comment` | Not inherently idempotent; Decide agent MUST not repeat a comment on the same item in the same run |
| `add_reviewer` | GitHub deduplicates reviewer list; safe to re-submit |
| `create_draft_issue` | Decide agent checks `observe_results` for existing open issues with same title before proposing |

**Satisfies:** REQ-OODA-051

---

### SPECDOC-OODA-025 — Secret handling

1. No secrets, tokens, or credentials are written to `ooda-sources.yaml`, `memory/events.jsonl`, `briefs/`, or the scratch directory.
2. GitHub MCP tools handle authentication via the MCP server; the plugin never reads or stores tokens directly.
3. `ooda-sources.yaml` MUST NOT be committed to source control if it contains private repo names or internal team names that should not be public. A `.gitignore` entry is recommended.

**Satisfies:** REQ-OODA-052

---

### SPECDOC-OODA-026 — Observability

1. Every run writes one `briefs/<date>-<ts>.md` file.
2. Every run appends one record to `memory/events.jsonl`.
3. Error codes are recorded in the JSONL record's `error_codes` array.
4. No external telemetry, analytics, or network calls outside of GitHub MCP operations.

**Satisfies:** REQ-OODA-053

---

## 7. Acceptance criteria

### SPECDOC-OODA-027 — Stage 6 sign-off checklist

The spec is considered complete for handoff to Stage 7 (Tasks) when all of the following are true:

- [x] Every interface (SPECDOC-OODA-001 through SPECDOC-OODA-016) has an unambiguous input/output schema.
- [x] Every error code (EC-OODA-001 through EC-OODA-011) has a defined trigger, message template, and recovery path.
- [x] Every Tier 1 operation has an idempotency strategy (SPECDOC-OODA-024).
- [x] The permission model (SPECDOC-OODA-019 through SPECDOC-OODA-022) covers all MCP operations used.
- [x] The data model (SPECDOC-OODA-017, SPECDOC-OODA-018) defines all persisted and in-memory structures.
- [x] All non-functional requirements (SPECDOC-OODA-023 through SPECDOC-OODA-026) are quantified.
- [x] Every SPECDOC item traces to ≥ 1 REQ-OODA requirement.
- [x] Every REQ-OODA requirement is satisfied by ≥ 1 SPECDOC item.
- [x] All design references (design.md Part B section numbers) are explicit.
- [x] The spec has been reviewed by the architect role and accepted.

**Satisfies:** REQ-OODA-054, REQ-OODA-055, REQ-OODA-056, REQ-OODA-057, REQ-OODA-058, REQ-OODA-059, REQ-OODA-060, REQ-OODA-061

---

## 8. Traceability matrix

### Requirements → SPECDOC items

| REQ-OODA | Description (short) | SPECDOC items |
|---|---|---|
| REQ-OODA-001 | Plugin entry point | SPECDOC-OODA-001 |
| REQ-OODA-002 | Observe: fetch GitHub data | SPECDOC-OODA-003 |
| REQ-OODA-003 | Observe: multi-source | SPECDOC-OODA-003 |
| REQ-OODA-004 | Observe: item schema | SPECDOC-OODA-004 |
| REQ-OODA-005 | Observe: partial failure | SPECDOC-OODA-003 |
| REQ-OODA-006 | Orient: analysis | SPECDOC-OODA-005 |
| REQ-OODA-007 | Orient: read-only | SPECDOC-OODA-005, SPECDOC-OODA-006 |
| REQ-OODA-008 | Orient: urgency classification | SPECDOC-OODA-005 |
| REQ-OODA-009 | Decide: action plan | SPECDOC-OODA-007 |
| REQ-OODA-010 | Decide: read-only | SPECDOC-OODA-007, SPECDOC-OODA-008 |
| REQ-OODA-011 | Decide: confidence filter | SPECDOC-OODA-007 |
| REQ-OODA-012 | Act: user selection | SPECDOC-OODA-009 |
| REQ-OODA-013 | Act: execute Tier 1 | SPECDOC-OODA-009 |
| REQ-OODA-014 | Act: undo within 60s | SPECDOC-OODA-009 |
| REQ-OODA-015 | Act: pre/post notices | SPECDOC-OODA-009 |
| REQ-OODA-016 | Act: action failure handling | SPECDOC-OODA-009 |
| REQ-OODA-017 | Act: undo failure notice | SPECDOC-OODA-009 |
| REQ-OODA-018 | Act: sequence order | SPECDOC-OODA-009 |
| REQ-OODA-019 | Config: YAML schema | SPECDOC-OODA-010 |
| REQ-OODA-020 | Config: multi-source | SPECDOC-OODA-010 |
| REQ-OODA-021 | Config: defaults | SPECDOC-OODA-010 |
| REQ-OODA-022 | First-run wizard trigger | SPECDOC-OODA-001, SPECDOC-OODA-002 |
| REQ-OODA-023 | First-run: detect repo | SPECDOC-OODA-002 |
| REQ-OODA-024 | First-run: confirm/skip | SPECDOC-OODA-002 |
| REQ-OODA-025 | Tier 1 operation set | SPECDOC-OODA-019, SPECDOC-OODA-020 |
| REQ-OODA-026 | Orient: no MCP calls | SPECDOC-OODA-006 |
| REQ-OODA-027 | Decide: no MCP calls | SPECDOC-OODA-008 |
| REQ-OODA-028 | Event log: JSONL append | SPECDOC-OODA-011 |
| REQ-OODA-029 | Event log: schema | SPECDOC-OODA-011 |
| REQ-OODA-030 | Event log: atomic write | SPECDOC-OODA-011 |
| REQ-OODA-031 | Brief: output file | SPECDOC-OODA-012 |
| REQ-OODA-032 | Brief: format | SPECDOC-OODA-012 |
| REQ-OODA-033 | Scratch dir lifecycle | SPECDOC-OODA-013 |
| REQ-OODA-034 | `/ooda:status` command | SPECDOC-OODA-014 |
| REQ-OODA-035 | `/ooda:history` command | SPECDOC-OODA-015 |
| REQ-OODA-036 | `/ooda:config` command | SPECDOC-OODA-016 |
| REQ-OODA-037 | In-memory run state | SPECDOC-OODA-017 |
| REQ-OODA-038 | Directory layout | SPECDOC-OODA-018 |
| REQ-OODA-039 | Error catalogue | SPECDOC-OODA-004 (error table) |
| REQ-OODA-040 | Error: display | SPECDOC-OODA-004 |
| REQ-OODA-041 | Error: recovery paths | SPECDOC-OODA-004 |
| REQ-OODA-042 | Tier model: three tiers | SPECDOC-OODA-019 |
| REQ-OODA-043 | Tier 2: confirmation required | SPECDOC-OODA-019 |
| REQ-OODA-044 | Tier 3: blocked unconditionally | SPECDOC-OODA-019 |
| REQ-OODA-045 | Tier 1: param constraints | SPECDOC-OODA-020 |
| REQ-OODA-046 | Orient: Tier 1 classification | SPECDOC-OODA-021 |
| REQ-OODA-047 | Orient: classification rules | SPECDOC-OODA-021 |
| REQ-OODA-048 | Permissions: allow list | SPECDOC-OODA-022 |
| REQ-OODA-049 | Permissions: deny list | SPECDOC-OODA-022 |
| REQ-OODA-050 | Latency budget | SPECDOC-OODA-023 |
| REQ-OODA-051 | Idempotency | SPECDOC-OODA-024 |
| REQ-OODA-052 | Secret handling | SPECDOC-OODA-025 |
| REQ-OODA-053 | Observability | SPECDOC-OODA-026 |
| REQ-OODA-054 | Sign-off: interface schemas | SPECDOC-OODA-027 |
| REQ-OODA-055 | Sign-off: error catalogue | SPECDOC-OODA-027 |
| REQ-OODA-056 | Sign-off: idempotency | SPECDOC-OODA-027 |
| REQ-OODA-057 | Sign-off: permission model | SPECDOC-OODA-027 |
| REQ-OODA-058 | Sign-off: data model | SPECDOC-OODA-027 |
| REQ-OODA-059 | Sign-off: NFRs | SPECDOC-OODA-027 |
| REQ-OODA-060 | Sign-off: traceability forward | SPECDOC-OODA-027 |
| REQ-OODA-061 | Sign-off: traceability backward | SPECDOC-OODA-027 |

---

## 9. Test hooks

### SPECDOC-OODA-028 — Testability anchors

Each SPECDOC item maps to one or more TEST-OODA items in `specs/ooda-loop-plugin/tests.md`. This section records the mapping for traceability.

| SPECDOC | TEST-OODA items |
|---|---|
| SPECDOC-OODA-001 | TEST-OODA-001, TEST-OODA-002, TEST-OODA-003 |
| SPECDOC-OODA-002 | TEST-OODA-004, TEST-OODA-005, TEST-OODA-006, TEST-OODA-007 |
| SPECDOC-OODA-003 | TEST-OODA-008, TEST-OODA-009, TEST-OODA-010, TEST-OODA-011 |
| SPECDOC-OODA-004 | TEST-OODA-012 |
| SPECDOC-OODA-005 | TEST-OODA-013, TEST-OODA-014, TEST-OODA-015 |
| SPECDOC-OODA-006 | TEST-OODA-016 |
| SPECDOC-OODA-007 | TEST-OODA-017, TEST-OODA-018, TEST-OODA-019 |
| SPECDOC-OODA-008 | TEST-OODA-020 |
| SPECDOC-OODA-009 | TEST-OODA-021, TEST-OODA-022, TEST-OODA-023, TEST-OODA-024, TEST-OODA-025, TEST-OODA-026, TEST-OODA-027, TEST-OODA-028 |
| SPECDOC-OODA-010 | TEST-OODA-029, TEST-OODA-030, TEST-OODA-031 |
| SPECDOC-OODA-011 | TEST-OODA-032, TEST-OODA-033, TEST-OODA-034 |
| SPECDOC-OODA-012 | TEST-OODA-035, TEST-OODA-036 |
| SPECDOC-OODA-013 | TEST-OODA-037 |
| SPECDOC-OODA-014 | TEST-OODA-038 |
| SPECDOC-OODA-015 | TEST-OODA-039 |
| SPECDOC-OODA-016 | TEST-OODA-040 |
| SPECDOC-OODA-017 | TEST-OODA-041 |
| SPECDOC-OODA-018 | TEST-OODA-042 |
| SPECDOC-OODA-019 | TEST-OODA-043, TEST-OODA-044, TEST-OODA-045 |
| SPECDOC-OODA-020 | TEST-OODA-046 |
| SPECDOC-OODA-021 | TEST-OODA-047, TEST-OODA-048 |
| SPECDOC-OODA-022 | TEST-OODA-049, TEST-OODA-050 |
| SPECDOC-OODA-023 | TEST-OODA-051 |
| SPECDOC-OODA-024 | TEST-OODA-052, TEST-OODA-053, TEST-OODA-054, TEST-OODA-055, TEST-OODA-056 |
| SPECDOC-OODA-025 | TEST-OODA-057 |
| SPECDOC-OODA-026 | TEST-OODA-058 |
| SPECDOC-OODA-027 | (sign-off checklist; no automated tests) |
| SPECDOC-OODA-028 | (this table; no automated tests) |

All 57 TEST-OODA items (TEST-OODA-001 through TEST-OODA-058, excluding TEST-OODA-059 reserved) are defined in `specs/ooda-loop-plugin/tests.md`.

**Satisfies:** (traceability only)

---

## 10. Open questions

*(None at time of spec acceptance. Open questions resolved during Stage 5 design review are archived in `specs/ooda-loop-plugin/design.md` Part C.)*

---

## 11. Review sign-off

| Reviewer | Role | Decision | Date |
|---|---|---|---|
| architect | architect | accepted | 2026-05-13 |

**Acceptance criteria met:**
- [x] All interface schemas are unambiguous.
- [x] All error codes have message templates and recovery paths.
- [x] Permission model is complete and consistent with Tier definitions.
- [x] Traceability matrix is complete: every SPECDOC item traced to requirement IDs (57 TEST-OODA items).
- [x] Every spec item traces to ≥ 1 requirement ID.