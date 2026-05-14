---
title: Session Goals
folder: docs/goals
description: Well-formed session goal documents produced by /create-goal; each contains a stop-hook condition, success criteria, scope, constraints, and a session log.
entry_point: true
---

# Session Goals

Goal documents in this directory capture the objective, scope, success criteria, constraints, and session log for long-running Claude Code sessions.

Each file is produced by the [`create-goal`](../../.claude/skills/create-goal/SKILL.md) skill and contains a stop-hook condition string ready for `/goal`.

## Usage

Design a goal:

```
/create-goal <slug>
```

Activate it as a session stop hook:

```
/goal <condition string from the goal file>
```

Inspect or clear an active goal:

```
/goal          # show current status
/goal clear    # clear early
```

## File naming

`<slug>.md` — kebab-case, ≤6 words, stable for the lifetime of the goal.

## Status values

| Status | Meaning |
|---|---|
| `active` | Goal is in flight; stop hook may be active |
| `achieved` | All success criteria checked off |
| `abandoned` | Goal was cleared early or superseded |

## Session log convention

Append a dated one-line entry to the `## Session log` section at each session boundary:

```
YYYY-MM-DD: <decision made or constraint discovered>
```

Keep entries terse — this is a working log, not a narrative.
