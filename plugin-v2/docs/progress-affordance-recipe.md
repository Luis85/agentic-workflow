---
title: Goal Loop — Progress affordance recipe
folder: plugin-v2/docs
description: Opt-in adopter recipe for surfacing fan-out / async progress during Observe and Act phases. The plugin ships no progress affordance by default; this doc shows how to add one without breaking phase isolation.
entry_point: false
---

# Goal Loop — Progress affordance recipe

> Goal Loop's Observe and Act phases can fan out to N or M concurrent subagents. The plugin ships no progress affordance by default; the fan-in is silent until artifacts land. For long-running observers (parallel-observer dedup at fan-in, deep web fetches, slow `Bash` invocations), adopters often want a "something is happening" signal. This doc gives you two recipes: a file-system primitive (no runtime dependencies) and a hook-based notification (requires Claude Code session hooks).

The recipes here are **opt-in, adopter-owned**, not plugin-owned. They borrow the same posture as [`hooks-recipes.md`](hooks-recipes.md): the plugin stays pure data + prompts; the adopter wires conveniences into their own harness. Neither recipe is required for correctness; removing them never breaks the loop.

## Recipe A — `_progress.md` (file-system primitive, no dependencies)

The recommended baseline. Works in every harness because it relies on the file system alone.

### Where the file lives

- During Observe: `goals/<slug>/observations/_progress.md`.
- During Act: `goals/<slug>/actions/iter-<n>/_progress.md`.

The underscore prefix keeps the file out of the artifact namespace so it never collides with an ISO-timestamped observation or an action-id action log. Glob patterns that scan `goals/<slug>/observations/*.md` should explicitly exclude `_*.md`.

### Who writes it

The dispatching skill — [`observe`](../skills/observe/SKILL.md) for the Observe phase, [`act`](../skills/act/SKILL.md) for the Act phase — owns the file. **Single writer per phase.** Subagents never read or write `_progress.md`; the orchestrator never touches it. This is what keeps the affordance compatible with [Article II — Phase Isolation](../memory/constitution.md): the file is the *conductor's* progress log, not a phase artifact.

### What it contains

Frontmatter records the iteration, phase, and the subagent roster. The body is a three-bucket roll-up of active / completed / pending subagents.

```markdown
---
goal_slug: <slug>
iteration: <n>
phase: <observe | act>
started_at: <ISO-8601>
updated_at: <ISO-8601>
subagents:
  - id: observer-1
    source_id: src-inbox
    status: running
    started_at: <ISO-8601>
  - id: observer-2
    source_id: src-feed
    status: done
    started_at: <ISO-8601>
    finished_at: <ISO-8601>
---
# Progress — <slug> / iter <n> / <phase>

## Active
- `observer-1` (source: `src-inbox`) — running since <time>

## Completed
- `observer-2` (source: `src-feed`) — done at <time>

## Pending
- `observer-3` (source: `src-document`) — waiting for dispatch
```

### Lifecycle

`_progress.md` exists only during the phase. The dispatching skill deletes it after fan-in completes successfully. A surviving `_progress.md` after the phase transitions away from Observe (or away from Act) is a **crash signal** — the skill never got to its cleanup step. A returning user can read it to reconstruct what was in flight when the crash happened.

### Why this works without breaking phase isolation

The file is owned by the **skill** (the conductor), not by any subagent. Subagents read their assigned source row from `goal-state.md` and write their own artifact under `observations/` or `actions/`; they do not touch `_progress.md`. The orchestrator updates `goal-state.md` and never touches `_progress.md`. The progress file is conductor-internal scratch — outside the phase-artifact ownership graph entirely. This honours Article II.

### Adopter cost

The dispatching skill needs three small touch-points: write the file before fan-out, update one row per subagent return, and delete the file on clean fan-in. Rough pseudo-code:

```text
on_phase_start(slug, iteration, phase, subagents):
    write_progress_file(slug, phase, iteration, subagents)  # all rows status=pending

on_subagent_dispatch(slug, phase, subagent_id):
    update_progress_row(slug, phase, subagent_id, status="running", started_at=now())

on_subagent_return(slug, phase, subagent_id, ok):
    update_progress_row(slug, phase, subagent_id,
                       status="done" if ok else "failed",
                       finished_at=now())

on_phase_complete(slug, phase):
    delete_progress_file(slug, phase)
```

A reasonable starting point is to write the file as a whole on each update — the file is small (a few rows) and the I/O cost is dwarfed by the cost of one subagent turn.

## Recipe B — UserPromptSubmit hook + heartbeat

Claude Code only, opt-in. Sits on top of Recipe A and turns the file into a 30-second heartbeat printed to the terminal.

A `UserPromptSubmit` (or `Stop`) hook scans `_progress.md` for the current goal and prints a one-liner like:

```text
Goal Loop: goal-slug / iter 3 / observe — 2 of 4 observers done, 1 running, 1 pending.
```

### Shell command

```sh
#!/bin/sh
# .claude/hooks/goal-loop/progress-heartbeat.sh
set -eu
GOALS_DIR="${GOALS_DIR:-goals}"
[ -d "$GOALS_DIR" ] || exit 0

for state in "$GOALS_DIR"/*/goal-state.md; do
  [ -f "$state" ] || continue
  status=$(awk -F': *' '/^status:/ {print $2; exit}' "$state")
  [ "$status" = "active" ] || continue
  slug=$(awk -F': *' '/^slug:/ {print $2; exit}' "$state")
  phase=$(awk -F': *' '/^current_phase:/ {print $2; exit}' "$state")
  iter=$(awk -F': *' '/^iteration:/ {print $2; exit}' "$state")
  # Map current_phase enum value to artifact-directory name.
  # current_phase values are singular (observe / act); artifact dirs are pluralised (observations/, actions/iter-<n>/).
  case "$phase" in
    observe) phase_dir="observations" ;;
    orient)  phase_dir="orientation" ;;   # not a directory; progress file lives at orientation_progress (see below)
    decide)  phase_dir="decisions" ;;     # not a directory; progress file lives at decisions_progress (see below)
    act)     phase_dir="actions/iter-$iter" ;;
    review)  phase_dir="reviews" ;;
    *)       continue ;;
  esac
  progress="$GOALS_DIR/$slug/$phase_dir/_progress.md"
  [ -f "$progress" ] || continue
  running=$(grep -c '^- ' "$progress" 2>/dev/null || echo 0)
  echo "Goal Loop: $slug / iter $iter / $phase — see $progress ($running rows)."
done
exit 0
```

### `.claude/settings.json` snippet

```json
{
  "hooks": {
    "UserPromptSubmit": [
      {
        "command": ".claude/hooks/goal-loop/progress-heartbeat.sh"
      }
    ]
  }
}
```

**Loud caveat.** This is a tool-level affordance, not a plugin-level one. Cursor and Codex adopters use Recipe A only — they read `_progress.md` directly when they want a status check. Do not assume the hook will fire in non-Claude-Code harnesses, and do not lean on its output for correctness.

## When to use which

| Situation | Recipe |
|---|---|
| One source, short observe (< 10 s wall-clock) | No affordance needed. Silence is fine. |
| Multi-source fan-out (N ≥ 2 observers) | Recipe A. |
| Slow `Bash` actions or deep `WebFetch` chains | Recipe A + Recipe B. |
| Cursor / Codex adopters | Recipe A only. |
| CI / non-interactive runs | Recipe A only — Recipe B has nowhere to print. |

## What the plugin will not do

These are explicit non-goals; they keep the plugin pure data + prompts.

- **The plugin will not ship a built-in progress affordance.** Bundling one would couple the plugin to one runtime (a Claude Code hook, a Codex CLI surface, a Cursor extension). Recipe A is the portable primitive; adopters opt in.
- **The plugin will not poll subagents.** The plugin has no harness control — it cannot ask "are you still alive?" of a running observer. Progress is updated on dispatch and on return only.
- **The plugin will not require a progress file.** Goal Loop runs the same with or without `_progress.md`; the file is purely a UX affordance for the human watching the fan-out.

## See also

- [`hooks-recipes.md`](hooks-recipes.md) — the broader set of opt-in hook recipes that surface Goal Loop state. Same posture, same constraints.
- [`customizing.md`](customizing.md) — the canonical extension-points doc; Recipe A is the kind of conductor-level affordance that fits there.
- [`ux-agentic-cowork.md`](ux-agentic-cowork.md) — UX research that motivated this recipe (Pattern 7 "Feedback latency and 'thinking visible'" and Pattern 11 "Asynchronous agentic UX").
