---
name: list-goals
description: Scan goals/, summarise each goal-state.md, and emit a portfolio table sorted by recency. Read-only. Use when the user asks "what goals do I have", "show all my goals", "list goals", "what's active", "/goal:list", or after /goal:welcome's Welcome-back mode detects multiple resumable goals.
argument-hint: [filter]
---

# List Goals

Render a portfolio view of every goal under `goals/`. **Read-only** — the skill never writes a file. The `goals/INDEX.md` artifact described in [`../../templates/goal-archive-template.md`](../../templates/goal-archive-template.md) is the orchestrator's responsibility, not this skill's. This is a console-only summary you print on demand.

Sister command: [`/goal:list`](../../commands/goal/list.md). Sister read-only commands: [`/goal:status`](../../commands/goal/status.md) (one slug, deep), [`/goal:trace`](../../commands/goal/trace.md) (one iteration, full chain).

## Read first

- [`../_shared/goal-state.md`](../_shared/goal-state.md) — the schema you parse out of every `goal-state.md`. Frontmatter fields used: `slug`, `status`, `mode`, `current_phase`, `iteration`, `updated_at`. Body section used: the last row of `## History`.
- [`../../templates/goal-archive-template.md`](../../templates/goal-archive-template.md) — the shape of `goals/INDEX.md`, owned by `goal-orchestrator`. Read this so you understand what you do *not* write.
- [`../../commands/goal/list.md`](../../commands/goal/list.md) — the slash command that invokes this skill and the filter flags it passes through.

## What you do, step by step

### Step 1 — Discover candidate goals

Run `ls goals/ 2>/dev/null` (Bash). Each child directory is a **candidate** slug — but housekeeping folders also live under `goals/` (`goals/_archive/` from `/goal:demo` re-scaffold, `goals/_session/` for session goals per `commands/set-goal.md`, future leading-underscore folders). Filter to **only** the candidates that actually contain a `goal-state.md`: for each candidate `<slug>`, skip if `goals/<slug>/goal-state.md` does not exist. This keeps housekeeping folders out of the portfolio and avoids `status: unknown` rows for non-goal directories. If the resulting filtered list is empty, print *"No goals on file yet. Run /goal:welcome or /goal:start <slug>."* and stop.

### Step 2 — Read each goal-state.md

For each slug, `Read` `goals/<slug>/goal-state.md`. Extract from the frontmatter:

- `slug`, `status`, `mode`, `current_phase`, `iteration`, `updated_at`.

From the body, locate the last row of the `## History` table and extract its `outcome` column. If the table is empty (no iterations yet), use `—`.

If a `goal-state.md` is missing, unreadable, or malformed, record the slug with `status: unknown` and move on. Never invent fields.

### Step 3 — Apply the filter

The caller passes one of: `--all` (default), `--active`, `--stalled`, `--done`, `--cancelled`.

- `--all` — keep every row.
- `--active` — keep rows with `status: active`.
- `--stalled` — keep rows with `status` in {`active`, `paused`, `blocked`} *and* `updated_at` older than 7 days (compare against today).
- `--done` — keep rows with `status: done`.
- `--cancelled` — keep rows with `status: cancelled`.

Unknown flags fall back to `--all` with a one-line note.

### Step 4 — Sort and render

Sort the surviving rows by `updated_at` descending (most recent first). Compute a humanised `last_activity_ago` per row (`Nh`, `Nd`, `Nw` — round to the largest whole unit).

Print a one-line summary first: `N active, M paused/blocked, K closed` where closed = `done` + `cancelled`.

Then print the table:

```
| slug | status | phase | iter | last_outcome | last_activity_ago | next_command |
|---|---|---|---|---|---|---|
```

The `next_command` per row:

- `status: active` → `/goal:status <slug>`
- `status: paused` → derive from `current_phase` (pause is allowed mid-iteration per [`../_shared/loop-pattern.md`](../_shared/loop-pattern.md) §"Re-entry / resume rules"; `/goal:run` rejects every mid-iteration phase):
  - `scope` or `observe` (head of a fresh iteration) → `/goal:run <slug>`
  - `orient` → `/goal:orient <slug>`
  - `decide` → `/goal:decide <slug>`
  - `act` → `/goal:act <slug>`
  - `review` → `/goal:review <slug>`
  - `closed` → `(terminal; treat as done — should not normally pair with `paused`, surface as state drift)`
- `status: blocked` → `/goal:trace <slug>`
- `status: done` → `(closed; archive only)`
- `status: cancelled` → `(closed; archive only)`
- `status: draft` → `/goal:start <slug>`
- `status: unknown` → `(repair goal-state.md)`

If a row is stalled (per Step 3's stalled rule) regardless of the active filter, prefer the recovery suggestion: `/goal:status <slug> or /goal:close <slug> amend`.

### Step 5 — Stalled subsection

Independent of the filter, scan all surviving rows for the stalled rule (`status` in {`active`, `paused`, `blocked`} and `updated_at` older than 7 days). If any match, append a **Stalled goals** subsection listing them with their `updated_at` and the recovery command. If none match, omit the subsection entirely.

## Outputs

Console only. The skill writes no file. In particular:

- It does **not** write or refresh `goals/INDEX.md`. That artifact is owned by `goal-orchestrator` per [`../../templates/goal-archive-template.md`](../../templates/goal-archive-template.md).
- It does **not** modify any `goal-state.md`, observation, decision, action, or review.
- It does **not** dispatch any phase agent.

## Boundaries

- **Never** write to disk. `list-goals` is read-only by contract — same shape as `/goal:status` and `/goal:trace`.
- **Never** dispatch `observer`, `orienter`, `decider`, `actor`, `loop-reviewer`, or `goal-orchestrator`. The skill reads frontmatter and the last `## History` row directly.
- **Never** invent fields when a `goal-state.md` is malformed. Surface `status: unknown` and let the user repair.
- **Never** refresh the `goals/INDEX.md` archive. If the index is stale, that is a `goal-orchestrator` concern; this skill does not encroach.
- **Never** filter on anything not declared in Step 3. Adding a new flag requires a paired edit to [`../../commands/goal/list.md`](../../commands/goal/list.md).

## References

- [`../../commands/goal/list.md`](../../commands/goal/list.md) — the slash command surface.
- [`../_shared/goal-state.md`](../_shared/goal-state.md) — `goal-state.md` schema and ownership matrix.
- [`../../templates/goal-archive-template.md`](../../templates/goal-archive-template.md) — the shape of the canonical `goals/INDEX.md`.
- [`../welcome/SKILL.md`](../welcome/SKILL.md) — invokes this skill in Welcome-back mode when more than three goals are resumable.
- [`../../commands/goal/status.md`](../../commands/goal/status.md), [`../../commands/goal/trace.md`](../../commands/goal/trace.md) — sister read-only commands.
