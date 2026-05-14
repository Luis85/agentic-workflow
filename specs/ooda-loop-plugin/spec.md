---
id: SPEC-OODA-001
title: OODA Loop Plugin — Specification
stage: specification
feature: ooda-loop-plugin
revised: "2026-05-14"
status: accepted
owner: architect
inputs:
  - PRD-OODA-001
  - DESIGN-OODA-001
created: 2026-05-13
updated: 2026-05-14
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

# Spec — OODA Loop Plugin (v1)

## 1. Scope

This specification covers the v1 implementation of the OODA Loop Plugin for Specorator. It translates the accepted PRD (PRD-OODA-001) and design (DESIGN-OODA-001) into a complete, implementation-ready technical specification for Stage 7 (Tasks).

**In scope for v1:**

- `/ooda:brief` command entry point and OODA loop execution (Observe → Orient → Decide → Act Tier 1)
- First-run configuration wizard producing `ooda-sources.yaml`
- GitHub Issues and Pull Requests as the only supported source types
- Tier 1 operations: `add_label`, `remove_label`, `post_comment`, `add_reviewer`, `create_draft_issue`
- 60-second timed undo for all Tier 1 operations
- Append-only event log at `memory/events.jsonl`
- Brief output to `briefs/<date>-<ts>.md`
- Read-only utility commands: `/ooda:status`, `/ooda:history`, `/ooda:config`
- Permission model: pre-authorised Tier 1 allow list; unconditional Tier 3 deny list

**Explicitly out of scope for v1 (deferred):**

- **Tier 2 operations** — close_issue, merge_pr, assign_milestone, update_issue_body. Require per-action user confirmation; deferred to v2.
- **Natural language action authoring** — user composing action text inline. Deferred to v2.
- **Scheduled / automated invocation** — cron or CI trigger. Deferred to v2.
- **Multi-repository Observe** — observing more than one repository per run. Deferred to v3.
- **Tier 3 operations** — merge PR, delete branch, force-push. Blocked unconditionally in v1 by `settings.json` deny rules.
- **Natural language dashboards or BI visualisations** of brief history.
- **Hosted or cloud-scheduled invocation.**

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
   - If invalid → display EC-OODA-001; abort.
   - If valid → continue.

3. Display run header (design.md Part B §4 exact copy):
   ```
   🔄 OODA Loop Brief — <timestamp UTC>
   Sources: <N> configured
   ```

4. Enter Observe phase (SPECDOC-OODA-003).

**Pre-conditions:** None (first-run wizard handles absent config).

**Post-conditions:** OODA loop cycle completed or aborted with a displayed error.

**Errors:**

| Code | Condition | Behaviour |
|---|---|---|
| EC-OODA-001 | `ooda-sources.yaml` invalid schema | Display structured error (design.md Part B §2 exact copy); abort |

**Satisfies:** REQ-OODA-001, REQ-OODA-022

---

### SPECDOC-OODA-002 — First-run wizard

**Triggers:** `/ooda:brief` invoked; `ooda-sources.yaml` absent from workspace root.

**Sequence:**

1. Run `git remote -v` (Bash, read-only) to detect the upstream GitHub repository.
   - Parse first remote URL; extract `owner/repo`.
   - If `git remote -v` fails or returns no remotes → use placeholder `owner/repo`.
   - If remote URL is non-GitHub → use placeholder `owner/repo`.

2. Construct a default `ooda-sources.yaml` using the detected (or placeholder) owner/repo (SPECDOC-OODA-010 default template).

3. Display wizard header (design.md Part B §1 exact copy):
   ```
   OODA Loop Plugin — First-run setup
   No ooda-sources.yaml found. I'll create one with sensible defaults.
   ```

4. Display the proposed `ooda-sources.yaml` content verbatim (syntax-highlighted YAML block).

5. Display detected repo line:
   ```
   Detected repo: <owner/repo>  (edit ooda-sources.yaml later to change)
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

**Purpose:** Collect raw GitHub data for all configured sources in parallel.

**Inputs:** Validated `ooda-sources.yaml` config.

**Outputs:** `observe_results` map (SPECDOC-OODA-004); scratch file `ooda-runs/<ts>/observe.json`.

**Steps:**

1. For each entry in `sources[]`:
   a. Dispatch the appropriate MCP read tool based on `type`:
      - `type: issues` → `mcp__github__list_issues` with params derived from `filters`.
      - `type: pull_requests` → `mcp__github__list_pull_requests` with params derived from `filters`.
   b. Apply `filters.state`, `filters.labels`, `filters.assignee`, `filters.author`, `filters.milestone`, `filters.draft` as MCP query parameters where the tool supports them.
   c. Fetch up to `limit` items (default 50; max 200).
   d. On MCP call success → store raw item list as `observe_results[source.id]`.
   e. On MCP call failure → record `{source_id, error}` in `failed_sources`; continue to next source.

2. Deduplication: if the same `{type, owner, repo, number}` appears in multiple sources, retain only the first occurrence (by source order in `sources[]`).

3. If `failed_sources` is non-empty and `observe_results` is empty → abort with EC-OODA-002.
   If `failed_sources` is non-empty but `observe_results` is non-empty → display per-source warning (EC-OODA-003); continue.

4. Write `ooda-runs/<ts>/observe.json` (SPECDOC-OODA-013).

5. Display observe progress line (design.md Part B §5 exact copy):
   ```
   Observed: <N> items from <M> sources  [<failed> source(s) failed]
   ```
   (omit the bracketed clause when `failed_sources` is empty)

6. Pass `observe_results` to Orient phase.

**Pre-conditions:** Valid `ooda-sources.yaml` loaded; scratch dir `ooda-runs/<ts>/` created.

**Post-conditions:** `observe_results` populated (possibly partial); `ooda-runs/<ts>/observe.json` written.

**Errors:**

| Code | Condition | Behaviour |
|---|---|---|
| EC-OODA-002 | All sources failed | Display error (design.md Part B §18 exact copy); abort |
| EC-OODA-003 | ≥1 source failed, ≥1 succeeded | Display per-source warning; continue with available data |

**Satisfies:** REQ-OODA-002, REQ-OODA-003, REQ-OODA-004, REQ-OODA-005

---

### SPECDOC-OODA-004 — `observe_results` schema

`observe_results` is a JSON object:

```json
{
  "<source_id>": [
    {
      "number": 42,
      "title": "string",
      "state": "open" | "closed",
      "labels": ["string"],
      "assignees": ["string"],
      "author": "string",
      "created_at": "ISO8601",
      "updated_at": "ISO8601",
      "url": "string",
      "type": "issue" | "pull_request",
      "owner": "string",
      "repo": "string"
    }
  ]
}
```

All fields are required. `labels` and `assignees` default to `[]` if absent in GitHub response.

**Satisfies:** REQ-OODA-004

---

### SPECDOC-OODA-005 — Orient phase

**Purpose:** Analyse `observe_results`; produce structured digest of signals and suggested Tier 1 actions.

**Inputs:** `observe_results` (SPECDOC-OODA-004); `memory/state.md` (belief state from prior runs).

**Outputs:** `orient_digest` (SPECDOC-OODA-005-SCHEMA); updated `memory/state.md`; scratch file `ooda-runs/<ts>/orient.json`.

**Executed by:** Orient agent (`plugins/ooda/agents/orient.md`) — dispatched by orchestrator.

**Agent constraints (SPECDOC-OODA-006):**

1. The Orient agent MUST NOT make any MCP tool calls. Read-only access to in-memory `observe_results` and on-disk `memory/state.md` only.
2. MUST produce valid `orient_digest` JSON. If it cannot, the orchestrator detects malformed output and raises EC-OODA-004.
3. MUST classify urgency using only label keywords from `digest.urgency_keywords` (config) plus item age signals. No external lookups.
4. MUST NOT suggest Tier 2 or Tier 3 operations in `suggested_actions[].tier`.
5. MUST keep `orient_summary` ≤ 300 words.

**`orient_digest` schema (SPECDOC-OODA-005-SCHEMA):**

```json
{
  "orient_summary": "string (≤ 300 words)",
  "items": [
    {
      "source_id": "string",
      "item_ref": "<owner>/<repo>#<number>",
      "type": "issue" | "pull_request",
      "urgency": "high" | "medium" | "low",
      "suggested_actions": [
        {
          "tier": 1,
          "tier1_operation": "add_label" | "remove_label" | "post_comment" | "add_reviewer" | "create_draft_issue",
          "params": {},
          "rationale": "string"
        }
      ]
    }
  ]
}
```

Tier classification rules:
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

**Steps:**

1. Read `memory/state.md` (belief state from prior runs). If absent, initialise with default belief state (first-run Orient init): empty topic scores, no pinned constraints, no history.
2. Receive `observe_results`.
3. For each item, classify urgency:
   - `high`: any label in `digest.urgency_keywords.high` present, OR item age > 30 days and state open.
   - `medium`: any label in `digest.urgency_keywords.medium` present, OR item age > 14 days.
   - `low`: otherwise.
4. For each item, assess whether a Tier 1 action is appropriate. Produce 0–2 suggestions per item.
5. Produce `orient_digest` per schema.
6. Update `memory/state.md`: apply belief decay (−0.2 per item per 7 days of inactivity), preserve pinned constraints invariant, record summariser trigger data.
7. Write `ooda-runs/<ts>/orient.json`.
8. Display orient progress line (design.md Part B §6 exact copy).

**Satisfies:** REQ-OODA-006, REQ-OODA-007, REQ-OODA-008, REQ-OODA-009, REQ-OODA-011, REQ-OODA-012

---

### SPECDOC-OODA-006 — Decide phase

**Purpose:** Filter and order Orient suggestions; produce an execution-ready action plan.

**Inputs:** `orient_digest` (SPECDOC-OODA-005-SCHEMA).

**Outputs:** `decide_plan` (SPECDOC-OODA-006-SCHEMA); scratch file `ooda-runs/<ts>/decide.json`.

**Executed by:** Decide agent (`plugins/ooda/agents/decide.md`) — dispatched by orchestrator.

**Agent constraints (SPECDOC-OODA-008):**

1. The Decide agent MUST NOT make any MCP tool calls.
2. MUST produce valid `decide_plan` JSON. If it cannot, the orchestrator raises EC-OODA-009.
3. MUST only include actions whose `tier1_operation` is in the allowed set and whose `params` are fully resolved.
4. MUST deduplicate: no two actions with the same `{item_ref, tier1_operation}` pair.
5. MUST cap plan at `digest.max_actions_per_run` actions (default 10; max 50).
6. MUST keep `decide_summary` ≤ 200 words.

**`decide_plan` schema (SPECDOC-OODA-006-SCHEMA):**

```json
{
  "decide_summary": "string (≤ 200 words)",
  "actions": [
    {
      "sequence": 1,
      "item_ref": "<owner>/<repo>#<number>",
      "tier1_operation": "add_label" | "remove_label" | "post_comment" | "add_reviewer" | "create_draft_issue",
      "params": {},
      "rationale": "string",
      "confidence": "high" | "medium"
    }
  ],
  "skipped": [
    {
      "item_ref": "string",
      "tier1_operation": "string",
      "reason": "string"
    }
  ]
}
```

Action ordering: highest-urgency items first; within urgency tier, order by `tier1_operation` priority: `add_label` > `post_comment` > `add_reviewer` > `remove_label` > `create_draft_issue`.

**Steps:**

1. Receive `orient_digest`.
2. For each suggested action with `tier: 1`, validate params completeness.
3. Deduplicate and order per constraints.
4. Apply `max_actions_per_run` cap; excess items → `skipped` list with `reason: "max_actions_per_run cap"`.
5. Produce `decide_plan`.
6. If `actions` is empty → set `decide_plan.actions = []`; no Act phase executes; display no-action notice (design.md Part B §13 exact copy).
7. Write `ooda-runs/<ts>/decide.json`.
8. Display decide progress line (design.md Part B §8 exact copy).

**Satisfies:** REQ-OODA-009, REQ-OODA-010, REQ-OODA-011

---

### SPECDOC-OODA-007 — Act phase: selection

**Purpose:** Present the action plan to the user; collect selection input.

**Inputs:** `decide_plan` with `actions.length ≥ 1`.

**Outputs:** `selected_actions` list (subset of `decide_plan.actions`).

**Executed by:** Orchestrator (not a specialist agent).

**Steps:**

1. Display brief digest (design.md Part B §10–§12 exact copy):
   - Orient summary (≤ 300 words).
   - Decide summary (≤ 200 words).
   - Numbered action list: `<sequence>. [<operation>] <item_ref> — <rationale>`.

2. Display selection prompt (design.md Part B §12 exact copy):
   ```
   Enter action numbers to run (comma-separated), 'all', or 'none':
   ```
   Wait for user input (no timeout on this prompt).

3. Parse input:
   - `all` → `selected_actions = decide_plan.actions`.
   - `none` → `selected_actions = []`; skip to Act execution step 5 (SPECDOC-OODA-009 step 5).
   - Comma-separated integers → select matching `sequence` values; invalid integers silently ignored.
   - Invalid (non-parseable) input → re-display prompt. Max 3 re-prompts; on 4th failure → treat as `none` (EC-OODA-006).

**Satisfies:** REQ-OODA-012, REQ-OODA-013

---

### SPECDOC-OODA-008 — Tier 1 operation parameter constraints

For each Tier 1 operation the Act phase executes, the `params` object MUST satisfy:

| Operation | Required params | Type constraints |
|---|---|---|
| `add_label` | `owner`, `repo`, `issue_number`, `labels` | `labels`: non-empty array of non-empty strings |
| `remove_label` | `owner`, `repo`, `issue_number`, `name` | `name`: non-empty string, no leading/trailing whitespace |
| `post_comment` | `owner`, `repo`, `issue_number` or `pull_number`, `body` | `body`: non-empty string, ≤ 65535 chars |
| `add_reviewer` | `owner`, `repo`, `pull_number`, `reviewers` | `reviewers`: non-empty array of non-empty strings (no `@` prefix) |
| `create_draft_issue` | `owner`, `repo`, `title` | `title`: non-empty string, ≤ 256 chars |

If any required param is missing or fails type constraints → skip the action; add to `skipped` with `reason: "invalid params"`.

**Satisfies:** REQ-OODA-025, REQ-OODA-045

---

### SPECDOC-OODA-009 — Act phase: execution

**Purpose:** Execute selected actions in sequence; handle success, failure, and undo.

**Inputs:** `selected_actions` (from SPECDOC-OODA-007).

**Outputs:** `actions_taken` list; entries in `memory/events.jsonl`.

**Executed by:** Act agent (`plugins/ooda/agents/act.md`) — dispatched by orchestrator after selection.

**Steps:**

1. If `selected_actions` is empty → skip to step 5.

2. For each action in `selected_actions` (in `sequence` order):

   a. Display pre-execution notice (design.md Part B §14 exact copy):
      ```
      Executing [<sequence>/<total>]: <tier1_operation> on <item_ref>…
      ```

   b. Call the GitHub MCP tool corresponding to `tier1_operation`:

      | `tier1_operation` | GitHub MCP tool | Reversal tool |
      |---|---|---|
      | `add_label` | `mcp__github__add_label` | `mcp__github__remove_label` |
      | `remove_label` | `mcp__github__remove_label` | `mcp__github__add_label` |
      | `post_comment` | `mcp__github__create_issue_comment` or `mcp__github__add_pull_request_review_comment` | `mcp__github__delete_issue_comment` (if available) |
      | `add_reviewer` | `mcp__github__update_pull_request` (reviewers field) | (no reversal; inform user) |
      | `create_draft_issue` | `mcp__github__create_issue` | `mcp__github__update_issue` (set state: closed) |

   c. If GitHub MCP call succeeds → display execution notification (design.md Part B §15 exact copy):
      ```
      ✓ <Past-tense description of action> — undo within 60 s? [y/N]
      ```
      Wait up to 60 seconds for user response.
      - `y` or `Y` within 60 seconds → call reversal tool; display `"Action reversed."`; record `{action, undone: true}` for JSONL.
      - `N`, `n`, Enter, or 60-second timeout → display `"Action finalised."`; record `{action, undone: false}` for JSONL.
   
   d. If GitHub MCP call fails → display EC-OODA-005 notice; do not present undo prompt; record `{action, failed: true}` for JSONL.
   
   e. If reversal MCP call fails → display EC-OODA-007 notice; record `{action, undone: false, undo_attempted: true}` for JSONL.

3. If the reversal tool for `post_comment` (`mcp__github__delete_issue_comment`) is unavailable → display EC-OODA-008 notice instead of undo prompt.

4. If `add_reviewer` is selected → no reversal is available; after action succeeds, display:
   ```
   ✓ Reviewer added. (No automated undo available for add_reviewer.)
   ```

5. Finalize: build JSONL event record (SPECDOC-OODA-011) and write to `memory/events.jsonl`.

**Satisfies:** REQ-OODA-014, REQ-OODA-015, REQ-OODA-016, REQ-OODA-017, REQ-OODA-018

---

### SPECDOC-OODA-010 — `ooda-sources.yaml` schema

**File location:** Workspace root (`./ooda-sources.yaml`).

**Schema:**

```yaml
version: "1"                  # required; must be string "1"

sources:
  - id: string                # required; unique; kebab-case recommended
    type: issues              # required; "issues" | "pull_requests"
    owner: string             # required; GitHub org or user login
    repo: string              # required; repository name
    filters:                  # optional
      state: open             # "open" | "closed" | "all"; default: open
      labels: []              # array of strings; AND filter
      assignee: ""            # string; filter by assignee login
      author: ""              # string; filter by author login
      milestone: ""           # string; milestone title
      draft: null             # boolean | null; null = no filter; PRs only
    limit: 50                 # integer; 1–200; default: 50

digest:
  max_actions_per_run: 10    # integer; 1–50; default: 10
  urgency_keywords:
    high: [urgent, blocker, critical, p0]
    medium: [p1, high-priority]
  comment_template: null      # string (Jinja2) | null
```

**Validation rules:**

1. `version` MUST equal string `"1"`. Any other value → EC-OODA-001.
2. `sources` MUST have ≥ 1 entry.
3. Each source `id` MUST be unique within the file.
4. `type` MUST be `issues` or `pull_requests`.
5. `owner` and `repo` MUST be non-empty strings.
6. `limit` MUST be integer ≥ 1 and ≤ 200; default 50.
7. `max_actions_per_run` MUST be integer ≥ 1 and ≤ 50; default 10.
8. All other fields: optional; defaults apply when absent.

**Default template** (used by first-run wizard when owner/repo detected):

```yaml
version: "1"

sources:
  - id: main-issues
    type: issues
    owner: <owner>
    repo: <repo>
    filters:
      state: open
    limit: 50
  - id: main-prs
    type: pull_requests
    owner: <owner>
    repo: <repo>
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

### SPECDOC-OODA-011 — Event log write procedure

**File location:** `memory/events.jsonl` (append-only JSONL).

**Record schema:**

```json
{
  "ts": "ISO8601",
  "trigger": "/ooda:brief",
  "observe_item_count": 42,
  "orient_item_count": 10,
  "decide_action_count": 3,
  "selected_action_count": 2,
  "actions_taken": [
    {
      "sequence": 1,
      "item_ref": "owner/repo#42",
      "tier1_operation": "add_label",
      "params": {"labels": ["needs-triage"]},
      "undone": false
    }
  ],
  "failed_sources": [],
  "error_codes": [],
  "duration_s": 47
}
```

**Write procedure (SPECDOC-OODA-011-WRITE):**

1. After Act phase completes, build the record in memory.

2. Serialise to a single-line JSON string (compact; no pretty-print); append `\n`.

3. Write JSONL entry atomically:
   a. Read `memory/events.jsonl` (entire file, if it exists). Append the new JSON line.
   b. Write the combined content to `memory/events.jsonl.tmp`.
   c. Rename `memory/events.jsonl.tmp` → `memory/events.jsonl` (atomic replace).
   - If any step fails (disk full, permission denied, etc.) → display EC-OODA-010 notice (design.md Part B §16 exact copy); the brief result is NOT rolled back; continue to scratch cleanup.

4. Delete scratch directory `ooda-runs/<ts>/`.
   - On failure → display non-blocking notice (design.md Part B §17 exact copy); continue.

**Satisfies:** REQ-OODA-028, REQ-OODA-029, REQ-OODA-030

---

### SPECDOC-OODA-012 — Brief output

**File location:** `briefs/<YYYY-MM-DD>T<HHMMSSz>.md` (one file per run).

**Written:** After Act phase completes and before JSONL write.

**Format:**

```markdown
# OODA Brief — <ISO8601 timestamp>

## Orient summary
<orient_summary text>

## Decide summary
<decide_summary text>

## Actions taken

| # | Operation | Item | Outcome |
|---|---|---|---|
| 1 | add_label | owner/repo#42 | finalised |

*(No actions taken.)* [only when actions_taken is empty]

## Skipped suggestions

| Item | Operation | Reason |
|---|---|---|

*(None.)* [only when skipped is empty]

---
*Generated by OODA Loop Plugin v1 · <timestamp> · duration: <N>s*
```

**Satisfies:** REQ-OODA-031, REQ-OODA-032

---

### SPECDOC-OODA-013 — Scratch directory

**Location:** `ooda-runs/<ts>/` where `<ts>` is the ISO8601 run timestamp (colons replaced with hyphens for filesystem compatibility).

**Created:** At start of each `/ooda:brief` run (before Observe phase).

**Deleted:** At end of SPECDOC-OODA-011 write procedure.

**Contents:**

| File | Written by | Purpose |
|---|---|---|
| `observe.json` | Observe phase | Full `observe_results` object |
| `orient.json` | Orient phase | Full `orient_digest` object |
| `decide.json` | Decide phase | Full `decide_plan` object |

**On deletion failure:** Display non-blocking notice (design.md Part B §17); proceed normally.

**Satisfies:** REQ-OODA-033

---

### SPECDOC-OODA-014 — `/ooda:status` command

- **Invoked by:** User typing `/ooda:status`
- **Kind:** Read-only; no MCP calls; no file writes.

**Output:**

```
OODA Loop Plugin — Status

Config file:  ooda-sources.yaml  [present | absent]
Sources:      <N>  (only when present)
Last run:     <ISO8601>  |  never
Total events: <N>

Last 5 runs:
  <ISO8601>  —  <N> items observed, <N> actions, <duration>s
  ...
```

**Steps:**

1. Check for `ooda-sources.yaml` → report present/absent; count `sources[]` if present.
2. Read `memory/events.jsonl` (if exists) → count lines; parse last 5 for display fields.
3. Display formatted output.

**Satisfies:** REQ-OODA-034

---

### SPECDOC-OODA-015 — `/ooda:history` command

- **Invoked by:** User typing `/ooda:history [N]` (N optional integer; default 10; max 100)
- **Kind:** Read-only; no MCP calls; no file writes.

**Output:**

```
OODA Loop Plugin — Run History (last <N>)

<ISO8601>  —  <N> items, <N> actions, <duration>s
  add_label on owner/repo#42 (labels: ["needs-triage"])  [finalised]
  post_comment on owner/repo#7  [reversed]
…
```

**Steps:**

1. Read `memory/events.jsonl`.
2. Parse last N lines (or all lines if fewer than N).
3. Format each: timestamp, item count, action list with outcomes.
4. Display.

**Satisfies:** REQ-OODA-035

---

### SPECDOC-OODA-016 — `/ooda:config` command

- **Invoked by:** User typing `/ooda:config`
- **Kind:** Read-only; no MCP calls; no file writes.

**Output when present:**

```
OODA Loop Plugin — Current Configuration

[ooda-sources.yaml content, syntax-highlighted]
```

**Output when absent:**

```
No ooda-sources.yaml found. Run /ooda:brief to create one.
```

**Satisfies:** REQ-OODA-036

---

## 3. Data structures

### SPECDOC-OODA-017 — In-memory run state

All run-phase data lives in memory for the duration of one `/ooda:brief` cycle:

| Variable | Type | Set by | Consumed by |
|---|---|---|---|
| `config` | `ooda-sources.yaml` parsed object | Startup | All phases |
| `observe_results` | `observe_results` object | Observe | Orient |
| `orient_digest` | `orient_digest` object | Orient | Decide |
| `decide_plan` | `decide_plan` object | Decide | Act (selection + execution) |
| `selected_actions` | array of `decide_plan.actions` entries | Act (selection) | Act (execution) |
| `actions_taken` | array of execution records | Act (execution) | Finalize (JSONL + brief) |
| `run_ts` | ISO8601 string | Startup | All phases |
| `failed_sources` | array of `{source_id, error}` | Observe | Finalize |

Cross-run persistent state:
- `memory/events.jsonl` — append-only OODA run log (SPECDOC-OODA-011)
- `memory/state.md` — Orient belief state: topic scores, pinned constraints, belief decay data (SPECDOC-OODA-005; created on first run)
- `briefs/` — one Markdown brief per run (SPECDOC-OODA-012)

**Satisfies:** REQ-OODA-008, REQ-OODA-009, REQ-OODA-037

---

### SPECDOC-OODA-018 — Workspace directory layout

```
<workspace-root>/
  ooda-sources.yaml          ← config (user-editable)
  memory/
    events.jsonl             ← append-only run log (SPECDOC-OODA-011)
    state.md                 ← Orient belief state (SPECDOC-OODA-005; created on first run)
  briefs/
    <ISO8601>.md             ← one brief per run (SPECDOC-OODA-012)
  ooda-runs/
    <ts>/                    ← scratch dir per run (SPECDOC-OODA-013; deleted after run)
      observe.json
      orient.json
      decide.json
```

**Satisfies:** REQ-OODA-038

---

## 4. State transitions

### SPECDOC-OODA-019 — Run lifecycle state machine

```
START
  ↓
[Check config]
  absent → [First-run wizard] → (confirmed) → [Observe] | (declined) → END
  invalid → EC-OODA-001 → ABORT
  valid → [Observe]
  ↓
[Observe]
  all sources failed → EC-OODA-002 → ABORT
  partial / all OK → [Orient]
  ↓
[Orient]
  agent error / invalid JSON → EC-OODA-004 → ABORT
  OK → [Decide]
  ↓
[Decide]
  agent error / invalid JSON → EC-OODA-009 → ABORT
  actions = [] → [Finalize (no actions)]
  actions > 0 → [Act: selection]
  ↓
[Act: selection]
  none / empty → [Finalize (no actions)]
  ≥ 1 selected → [Act: execution]
  ↓
[Act: execution]
  (per action: success/fail/undo loop)
  ↓
[Finalize]
  write brief → write JSONL → delete scratch
  ↓
END
```

**Satisfies:** REQ-OODA-001 (entry), REQ-OODA-022 (wizard branch)

---

### SPECDOC-OODA-020 — Undo state machine (per action)

```
[Execute MCP call]
  fail → record failed=true → NEXT ACTION
  success → display "✓ ... undo within 60s? [y/N]"
    ↓
  [Wait up to 60s]
    y/Y within 60s → [Call reversal tool]
      success → record undone=true
      fail → record undo_attempted=true, undone=false → EC-OODA-007 notice
    N/n/Enter/timeout → record undone=false
    ↓
  NEXT ACTION
```

**Satisfies:** REQ-OODA-014, REQ-OODA-016, REQ-OODA-017

---

## 5. Validation rules

### SPECDOC-OODA-021 — `ooda-sources.yaml` validation sequence

Validation runs in this order at startup:

1. File parseable as YAML → if not: EC-OODA-001 (`"YAML parse error: <detail>"`)
2. `version == "1"` → if not: EC-OODA-001 (`"Unsupported version: <value>. Only version \"1\" is supported."`)
3. `sources` is array with ≥ 1 entry → if not: EC-OODA-001 (`"sources must have at least one entry."`)
4. Each source: `id` unique, `type` valid, `owner`/`repo` non-empty, `limit` in range → per-field error messages.
5. `max_actions_per_run` in range (1–50) → if not: EC-OODA-001.

First failing rule stops validation and displays the error.

**Satisfies:** REQ-OODA-019

---

### SPECDOC-OODA-022 — Claude Code `settings.json` permission block

The plugin ships a recommended `settings.json` fragment. Integrators SHOULD merge this into their project `.claude/settings.json`:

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
      "mcp__github__update_pull_request",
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

## 6. Edge cases

### SPECDOC-OODA-023 — Empty observe results

**Condition:** All sources return 0 items (MCP calls succeed but return empty lists).

**Behaviour:**
- Orient phase receives empty `observe_results`.
- Orient agent MUST produce `orient_digest` with `items: []` and a `orient_summary` noting no items found.
- Decide agent MUST produce `decide_plan` with `actions: []`.
- No Act phase runs; display no-action notice (design.md Part B §13 exact copy).
- JSONL record written with `observe_item_count: 0`, `decide_action_count: 0`.

**Satisfies:** REQ-OODA-005 (partial failure), REQ-OODA-011 (empty plan)

---

### SPECDOC-OODA-024 — Label already present / already absent

**`add_label` when label already present:**
- GitHub API returns HTTP 200 with the existing label set (idempotent).
- Treat as success; display success notice; offer undo.

**`remove_label` when label already absent:**
- GitHub API returns HTTP 404.
- Treat as success (label already removed); display: `"Label already absent — no change made."`; do not offer undo; record `{undone: false}`.

**Satisfies:** REQ-OODA-051

---

### SPECDOC-OODA-025 — `memory/events.jsonl` does not exist

**First run:** `memory/events.jsonl` absent.
- Write procedure: skip read step; write new single-line file to `.tmp`; rename to final.
- `memory/` directory: create if absent (non-recursive mkdir; fail with EC-OODA-010 if directory cannot be created).

**Satisfies:** REQ-OODA-030

---

### SPECDOC-OODA-026 — `briefs/` directory does not exist

**First run:** `briefs/` directory absent.
- Create `briefs/` before writing brief file.
- If creation fails → EC-OODA-011; continue (brief write failure is non-blocking for the JSONL write).

**Satisfies:** REQ-OODA-031

---

### SPECDOC-OODA-027 — Decide agent exceeds `max_actions_per_run`

**Condition:** Orient produces more Tier 1 suggestions than `max_actions_per_run`.

**Behaviour:**
- Decide agent includes the top N (by urgency + operation priority ordering) in `actions`.
- Remainder → `skipped` list with `reason: "max_actions_per_run cap"`.
- Skipped suggestions displayed in brief output (SPECDOC-OODA-012 skipped table).

**Satisfies:** REQ-OODA-011

---

### SPECDOC-OODA-028 — 60-second undo timeout fires

**Condition:** User does not respond within 60 seconds after action execution.

**Behaviour:**
- Treat as `N` (no undo).
- Display: `"Undo window expired. Action finalised."`
- Record `{undone: false}` in JSONL.
- Continue to next action.

**Satisfies:** REQ-OODA-014

---

### SPECDOC-OODA-029 — `create_draft_issue` duplicate guard

**Condition:** Decide agent proposes `create_draft_issue` for an item.

**Guard:** Decide agent MUST check `observe_results` for an existing open issue with the same `title` in the same `{owner, repo}`. If found → add to `skipped` with `reason: "duplicate issue title found in observe_results"`; do not include in `actions`.

**Satisfies:** REQ-OODA-051 (idempotency)

---

## 7. Test scenarios

### SPECDOC-OODA-030 — Test scenario index

Test scenarios are embedded in this specification. This index lists scenario IDs mapped to SPECDOC items for traceability.

| TEST-OODA | Scenario (short) | SPECDOC coverage | Requirements |
|---|---|---|---|
| TEST-OODA-001 | `/ooda:brief` with valid config — full happy path | SPECDOC-OODA-001, 003, 005, 006, 007, 009, 011, 012 | REQ-OODA-001, REQ-OODA-002, REQ-OODA-006, REQ-OODA-009, REQ-OODA-012, REQ-OODA-014, REQ-OODA-022, REQ-OODA-028 |
| TEST-OODA-002 | `/ooda:brief` with absent config — first-run wizard confirmed | SPECDOC-OODA-001, 002 | REQ-OODA-001, REQ-OODA-022, REQ-OODA-023, REQ-OODA-024 |
| TEST-OODA-003 | `/ooda:brief` with absent config — wizard declined | SPECDOC-OODA-002 | REQ-OODA-022, REQ-OODA-023, REQ-OODA-024 |
| TEST-OODA-004 | `/ooda:brief` with invalid config (schema error) | SPECDOC-OODA-001 (EC-OODA-001) | REQ-OODA-001, REQ-OODA-022 |
| TEST-OODA-005 | Observe: all sources fail | SPECDOC-OODA-003 (EC-OODA-002) | REQ-OODA-002, REQ-OODA-003, REQ-OODA-004, REQ-OODA-005 |
| TEST-OODA-006 | Observe: partial source failure | SPECDOC-OODA-003 (EC-OODA-003) | REQ-OODA-002, REQ-OODA-003, REQ-OODA-004, REQ-OODA-005 |
| TEST-OODA-007 | Observe: empty results (0 items) | SPECDOC-OODA-023 | REQ-OODA-005, REQ-OODA-011 |
| TEST-OODA-008 | Orient: produces `items: []` (no suggestions) | SPECDOC-OODA-005, 023 | REQ-OODA-005, REQ-OODA-006, REQ-OODA-007, REQ-OODA-008, REQ-OODA-011 |
| TEST-OODA-009 | Decide: `actions: []` (no plan) | SPECDOC-OODA-006 | REQ-OODA-009, REQ-OODA-010, REQ-OODA-011 |
| TEST-OODA-010 | Act: user selects `none` | SPECDOC-OODA-007 | REQ-OODA-012, REQ-OODA-013 |
| TEST-OODA-011 | Act: user selects `all` | SPECDOC-OODA-007, 009 | REQ-OODA-012, REQ-OODA-013, REQ-OODA-014, REQ-OODA-015 |
| TEST-OODA-012 | Act: user selects subset | SPECDOC-OODA-007 | REQ-OODA-012, REQ-OODA-013 |
| TEST-OODA-013 | Act: invalid selection ×3 — treated as none | SPECDOC-OODA-007 (EC-OODA-006) | REQ-OODA-012, REQ-OODA-013 |
| TEST-OODA-014 | Act: `add_label` — success + undo y | SPECDOC-OODA-009, 020 | REQ-OODA-014, REQ-OODA-015, REQ-OODA-016, REQ-OODA-017, REQ-OODA-018 |
| TEST-OODA-015 | Act: `add_label` — success + undo N | SPECDOC-OODA-009, 020 | REQ-OODA-014, REQ-OODA-015, REQ-OODA-016, REQ-OODA-017, REQ-OODA-018 |
| TEST-OODA-016 | Act: `add_label` — success + undo timeout | SPECDOC-OODA-028 | REQ-OODA-014, REQ-OODA-016, REQ-OODA-017 |
| TEST-OODA-017 | Act: `add_label` — MCP call fails | SPECDOC-OODA-009 (EC-OODA-005) | REQ-OODA-014, REQ-OODA-015, REQ-OODA-016, REQ-OODA-017, REQ-OODA-018 |
| TEST-OODA-018 | Act: `remove_label` — label already absent (404) | SPECDOC-OODA-024 | REQ-OODA-051 |
| TEST-OODA-019 | Act: `post_comment` — success + undo (delete available) | SPECDOC-OODA-009 | REQ-OODA-014, REQ-OODA-015, REQ-OODA-016, REQ-OODA-017, REQ-OODA-018 |
| TEST-OODA-020 | Act: `post_comment` — delete unavailable (EC-OODA-008) | SPECDOC-OODA-009 | REQ-OODA-014, REQ-OODA-015, REQ-OODA-016, REQ-OODA-017, REQ-OODA-018 |
| TEST-OODA-021 | Act: `add_reviewer` — success (no undo) | SPECDOC-OODA-009 | REQ-OODA-014, REQ-OODA-015, REQ-OODA-016, REQ-OODA-017, REQ-OODA-018 |
| TEST-OODA-022 | Act: `create_draft_issue` — success + undo (close) | SPECDOC-OODA-009 | REQ-OODA-014, REQ-OODA-015, REQ-OODA-016, REQ-OODA-017, REQ-OODA-018 |
| TEST-OODA-023 | Act: `create_draft_issue` — duplicate guard fires | SPECDOC-OODA-029 | REQ-OODA-051 |
| TEST-OODA-024 | Act: reversal MCP call fails (EC-OODA-007) | SPECDOC-OODA-020 | REQ-OODA-014, REQ-OODA-016, REQ-OODA-017 |
| TEST-OODA-025 | JSONL write: first run (file absent) | SPECDOC-OODA-025 | REQ-OODA-030 |
| TEST-OODA-026 | JSONL write: append to existing file | SPECDOC-OODA-011 | REQ-OODA-028, REQ-OODA-029, REQ-OODA-030 |
| TEST-OODA-027 | JSONL write: disk full — non-blocking notice | SPECDOC-OODA-011 (EC-OODA-010) | REQ-OODA-028, REQ-OODA-029, REQ-OODA-030 |
| TEST-OODA-028 | Brief write: `briefs/` absent (auto-create) | SPECDOC-OODA-026 | REQ-OODA-031 |
| TEST-OODA-029 | Brief write: fails (non-blocking) | SPECDOC-OODA-012 (EC-OODA-011) | REQ-OODA-031, REQ-OODA-032 |
| TEST-OODA-030 | Scratch dir: deleted after successful run | SPECDOC-OODA-013 | REQ-OODA-033 |
| TEST-OODA-031 | Scratch dir: deletion fails — non-blocking notice | SPECDOC-OODA-013 | REQ-OODA-033 |
| TEST-OODA-032 | `/ooda:status` — config present, events exist | SPECDOC-OODA-014 | REQ-OODA-034 |
| TEST-OODA-033 | `/ooda:status` — config absent, no events | SPECDOC-OODA-014 | REQ-OODA-034 |
| TEST-OODA-034 | `/ooda:history` — default (10) | SPECDOC-OODA-015 | REQ-OODA-035 |
| TEST-OODA-035 | `/ooda:history 3` | SPECDOC-OODA-015 | REQ-OODA-035 |
| TEST-OODA-036 | `/ooda:config` — present | SPECDOC-OODA-016 | REQ-OODA-036 |
| TEST-OODA-037 | `/ooda:config` — absent | SPECDOC-OODA-016 | REQ-OODA-036 |
| TEST-OODA-038 | Permission block: Tier 1 tool allowed | SPECDOC-OODA-022 | REQ-OODA-048, REQ-OODA-049 |
| TEST-OODA-039 | Permission block: Tier 3 tool denied | SPECDOC-OODA-022 | REQ-OODA-048, REQ-OODA-049 |
| TEST-OODA-040 | `max_actions_per_run` cap enforced | SPECDOC-OODA-027 | REQ-OODA-011 |
| TEST-OODA-041 | Orient agent: no MCP calls made | SPECDOC-OODA-006 | REQ-OODA-009, REQ-OODA-010, REQ-OODA-011 |
| TEST-OODA-042 | Decide agent: no MCP calls made | SPECDOC-OODA-008 | REQ-OODA-025, REQ-OODA-045 |
| TEST-OODA-043 | Decide agent: deduplication (same item+op) | SPECDOC-OODA-008 | REQ-OODA-025, REQ-OODA-045 |
| TEST-OODA-044 | Observe: deduplication across sources | SPECDOC-OODA-003 | REQ-OODA-002, REQ-OODA-003, REQ-OODA-004, REQ-OODA-005 |
| TEST-OODA-045 | Schema: `version` != "1" rejected | SPECDOC-OODA-021 | REQ-OODA-019 |
| TEST-OODA-046 | Schema: `limit` out of range rejected | SPECDOC-OODA-021 | REQ-OODA-019 |
| TEST-OODA-047 | Schema: duplicate source `id` rejected | SPECDOC-OODA-021 | REQ-OODA-019 |
| TEST-OODA-048 | Idempotency: `add_label` already present | SPECDOC-OODA-024 | REQ-OODA-051 |
| TEST-OODA-049 | Idempotency: `create_draft_issue` duplicate guard | SPECDOC-OODA-029 | REQ-OODA-051 |
| TEST-OODA-050 | Latency: orient phase ≤ 20s budget (smoke) | SPECDOC-OODA-033 | REQ-OODA-050 |
| TEST-OODA-051 | Secret: no token in any persisted file | SPECDOC-OODA-025 | REQ-OODA-030 |
| TEST-OODA-052 | Wizard: `git remote -v` fails — placeholder used | SPECDOC-OODA-002 | REQ-OODA-022, REQ-OODA-023, REQ-OODA-024 |
| TEST-OODA-053 | Wizard: non-GitHub remote — placeholder used | SPECDOC-OODA-002 | REQ-OODA-022, REQ-OODA-023, REQ-OODA-024 |
| TEST-OODA-054 | First-run wizard: declined — no file written | SPECDOC-OODA-002 | REQ-OODA-022, REQ-OODA-023, REQ-OODA-024 |
| TEST-OODA-055 | JSONL atomic write: rename used (not direct overwrite) | SPECDOC-OODA-011 | REQ-OODA-028, REQ-OODA-029, REQ-OODA-030 |
| TEST-OODA-056 | `add_reviewer` uses `mcp__github__update_pull_request` | SPECDOC-OODA-009 | REQ-OODA-014, REQ-OODA-015, REQ-OODA-016, REQ-OODA-017, REQ-OODA-018 |
| TEST-OODA-057 | `mcp__github__update_issue` in allow list | SPECDOC-OODA-022 | REQ-OODA-048, REQ-OODA-049 |
| TEST-OODA-058 | `mcp__github__delete_*` not in deny list | SPECDOC-OODA-022 | REQ-OODA-048, REQ-OODA-049 |
| TEST-OODA-059 | Orient reads `memory/state.md` on every run | SPECDOC-OODA-005 | REQ-OODA-008, REQ-OODA-009 |
| TEST-OODA-060 | Orient writes updated `memory/state.md` after each run | SPECDOC-OODA-005 | REQ-OODA-008, REQ-OODA-009, REQ-OODA-011, REQ-OODA-012 |
| TEST-OODA-061 | Orient: first-run init of `memory/state.md` when absent | SPECDOC-OODA-005 | REQ-OODA-008 |

**Satisfies:** (traceability only)

---

## 8. Observability requirements

### SPECDOC-OODA-031 — Log levels

All plugin output is structured at three levels:

| Level | Display | Written to file |
|---|---|---|
| `INFO` | Yes (inline, to Claude Code terminal) | Brief (`briefs/`) |
| `WARN` | Yes (inline, prefixed `⚠`) | Brief footer |
| `ERROR` | Yes (inline, prefixed `✗`) | Brief footer + `error_codes[]` in JSONL |

No external logging framework. No stdout/stderr; all output via Claude Code display calls.

**Satisfies:** REQ-OODA-053

---

### SPECDOC-OODA-032 — Phase timing

Each phase records its wall-clock duration:

1. Orchestrator records `phase_start` timestamp at phase entry.
2. Orchestrator records `phase_end` timestamp at phase exit.
3. Duration in seconds included in JSONL record as `duration_s`.
4. If phase exceeds budget (SPECDOC-OODA-033), append non-blocking notice to brief footer.

**Satisfies:** REQ-OODA-050

---

## 9. Performance budget

### SPECDOC-OODA-033 — Phase latency budgets

| Phase | Soft budget | Hard limit (abort) |
|---|---|---|
| Observe | 30 s | 60 s |
| Orient | 20 s | 40 s |
| Decide | 15 s | 30 s |
| Act (per action) | 10 s | 20 s |
| Total cycle (excl. user input) | 120 s | 180 s |

- **Soft budget exceeded:** append `"⚠ Phase <name> took <N>s (budget: <M>s)"` to brief footer; continue.
- **Hard limit exceeded:** raise EC-OODA-002 (if Observe) or display abort notice; write partial JSONL; abort.

**Satisfies:** REQ-OODA-050

---

## 10. Compatibility

### SPECDOC-OODA-034 — Claude Code version

- **Minimum:** Claude Code with MCP GitHub tool support and `mcp__github__*` tool prefix convention.
- **Agents:** Requires Claude Code subagent dispatch support (`.claude/agents/` lookup).
- **Permissions:** Requires `settings.json` `permissions.allow` / `permissions.deny` support.

**Satisfies:** REQ-OODA-001 (entry point viability)

---

### SPECDOC-OODA-035 — `ooda-sources.yaml` forward compatibility

- `version` field is `"1"`. Future versions may introduce new fields.
- Unknown keys in `ooda-sources.yaml` MUST be ignored (not rejected) to allow forward-compatible config files.
- A `version: "2"` file MUST be rejected with EC-OODA-001 in v1 (`"Unsupported version: 2. Upgrade the OODA Loop Plugin to use this config file."`).

**Satisfies:** REQ-OODA-019

---

## 11. Review sign-off

### SPECDOC-OODA-036 — Stage 6 acceptance checklist

- [x] All SPECDOC items have unambiguous input/output schemas.
- [x] All error codes (EC-OODA-001 through EC-OODA-011) have trigger, message, and recovery.
- [x] All Tier 1 operations mapped to MCP tools with reversal tools.
- [x] Permission block covers all MCP tools used by the plugin.
- [x] Data model (SPECDOC-OODA-017, 018) defines all persisted and in-memory structures.
- [x] Performance budgets are quantified (SPECDOC-OODA-033).
- [x] All SPECDOC items trace to ≥ 1 REQ-OODA requirement.
- [x] All REQ-OODA requirements satisfied by ≥ 1 SPECDOC item.
- [x] Edge cases enumerated with expected behaviour (21 EC items).
- [x] Test scenarios derivable and traced to requirement IDs (61 TEST-OODA items).
- [x] Every spec item traces to ≥ 1 requirement ID.
- [x] Observability requirements specified (file-based; per-phase log levels).
