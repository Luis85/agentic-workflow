---
description: List every goal under goals/ with phase, iteration, status, and last-activity. Read-only portfolio view.
argument-hint: [--all | --active | --stalled | --done | --cancelled]
allowed-tools: [Read, Grep, Bash, AskUserQuestion]
model: haiku
---

# /goal:list

Render a portfolio view of every goal under `goals/`. **Read-only** — no artifact is written or modified. The single most recent activity timestamp per goal sorts the table. Pair with [`/goal:status`](status.md) for a deep dive into one slug, and with [`/goal:trace`](trace.md) for a full reasoning walk on one iteration.

## Inputs

- `$1` — optional filter flag. One of:
  - `--all` (default) — every goal, regardless of status.
  - `--active` — only `status: active`.
  - `--stalled` — only goals with `status: active | paused | blocked` whose `updated_at` is older than 7 days.
  - `--done` — only `status: done`.
  - `--cancelled` — only `status: cancelled`.

If `$1` is anything else, treat it as `--all` and print a one-line note that the flag was unrecognised.

## Procedure

1. Invoke the [`list-goals`](../../skills/list-goals/SKILL.md) skill with the resolved filter flag.
2. The skill scans `goals/*/goal-state.md`, extracts `slug`, `status`, `mode`, `current_phase`, `iteration`, `updated_at`, and the most recent `## History` row's `outcome` per goal, applies the filter, and sorts by `updated_at` descending.
3. Print a one-line summary at the top: `N active, M paused/blocked, K closed` (closed = `done` + `cancelled`). Then print the table:

   ```
   | slug | status | phase | iter | last_outcome | last_activity_ago | next_command |
   |---|---|---|---|---|---|---|
   ```

   `last_activity_ago` is a humanised delta against today (e.g. `2h`, `3d`, `2w`). `next_command` is the suggested follow-up per status (see `list-goals` skill).
4. If any rows match the stalled rule (status `active | paused | blocked`, `updated_at` older than 7 days), append a **Stalled goals** subsection listing those slugs with their `updated_at` and the suggested next command (`/goal:status <slug>` or `/goal:close <slug>`).

## Don't

- Don't edit any goal artifact. `/goal:list` is read-only — that is its contract.
- Don't dispatch a phase agent. The skill reads `goal-state.md` and the latest `## History` row directly.
- Don't fabricate fields when a `goal-state.md` is malformed. Report the slug with `status: unknown` and move on.
