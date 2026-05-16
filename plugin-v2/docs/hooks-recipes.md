---
title: Goal Loop — Hooks Recipes
description: Opt-in Claude Code hook recipes that surface Goal Loop state. The plugin ships no executable hooks; adopters wire these into their own settings.json.
folder: plugin-v2/docs
---

# Goal Loop — Hooks Recipes

> The plugin ships **no executable hooks** — runtime dependencies are out of scope (see [`customizing.md`](customizing.md)). This doc gives you ready-to-paste recipes for common Claude Code hooks that surface Goal Loop state, which you can adopt into your project's own `.claude/settings.json`.

These recipes are **opt-in, adopter-owned**, not plugin-owned. The plugin remains pure data + prompts; the hooks below are conveniences the adopter wires into their own harness. Nothing in the plugin assumes any of these run, and removing them never breaks the loop.

All recipes are POSIX-compatible shell. No exotic dependencies — `find`, `awk`, `grep`, `git`. They are self-contained and run from the repository root.

---

## Recipe 1 — SessionStart: surface active goals

**Purpose.** When Claude Code starts a session in a project with active goals, print a one-line roster so the user (and Claude) know what is in flight before the first prompt.

**Shell command.** Scans `goals/*/goal-state.md` for any goal whose `status:` is `active`, `paused`, or `blocked`. Prints `slug | status | current_phase | updated_at` per match. Silent when no goals are active.

```sh
#!/bin/sh
# .claude/hooks/goal-loop/active-goals.sh
set -eu
GOALS_DIR="${GOALS_DIR:-goals}"
[ -d "$GOALS_DIR" ] || exit 0

found=0
for state in "$GOALS_DIR"/*/goal-state.md; do
  [ -f "$state" ] || continue
  slug=$(awk -F': *' '/^slug:/ {print $2; exit}' "$state")
  status=$(awk -F': *' '/^status:/ {print $2; exit}' "$state")
  phase=$(awk -F': *' '/^current_phase:/ {print $2; exit}' "$state")
  updated=$(awk -F': *' '/^updated_at:/ {print $2; exit}' "$state")
  case "$status" in
    active|paused|blocked)
      if [ "$found" -eq 0 ]; then
        echo "Active Goal Loop goals:"
        found=1
      fi
      echo "  - $slug | $status | phase $phase | updated $updated"
      ;;
  esac
done
exit 0
```

**`.claude/settings.json` snippet.**

```json
{
  "hooks": {
    "SessionStart": [
      {
        "command": ".claude/hooks/goal-loop/active-goals.sh"
      }
    ]
  }
}
```

---

## Recipe 2 — Stop: remind about untracked goal-state changes

**Purpose.** When a session ends, warn if anything under `goals/` was modified but not committed. Goal state is auditable; uncommitted changes silently break the trail.

**Shell command.** Uses `git status --porcelain` filtered to the `goals/` path. Warns on dirty files; silent on clean.

```sh
#!/bin/sh
# .claude/hooks/goal-loop/goal-dirty-check.sh
set -eu
GOALS_DIR="${GOALS_DIR:-goals}"
[ -d "$GOALS_DIR" ] || exit 0
command -v git >/dev/null 2>&1 || exit 0
git rev-parse --is-inside-work-tree >/dev/null 2>&1 || exit 0

dirty=$(git status --porcelain -- "$GOALS_DIR" 2>/dev/null | head -20)
if [ -n "$dirty" ]; then
  echo "Goal Loop: uncommitted changes under $GOALS_DIR/ — commit before ending the session for an auditable trail:"
  echo "$dirty"
fi
exit 0
```

**`.claude/settings.json` snippet.**

```json
{
  "hooks": {
    "Stop": [
      {
        "command": ".claude/hooks/goal-loop/goal-dirty-check.sh"
      }
    ]
  }
}
```

---

## Recipe 3 — UserPromptSubmit: append active-goal context

**Purpose.** When exactly one goal is `active`, prepend a one-line context tag to the user's prompt — `Active goal: <slug> (phase <X>, iter <N>)`. With zero or multiple active goals, the hook does nothing (avoids ambiguity).

**Shell command.** Same scan as Recipe 1, but counts `active`-status goals only. If the count is exactly 1, emit the tag; otherwise emit nothing.

```sh
#!/bin/sh
# .claude/hooks/goal-loop/active-goal-context.sh
set -eu
GOALS_DIR="${GOALS_DIR:-goals}"
[ -d "$GOALS_DIR" ] || exit 0

count=0
slug=""; phase=""; iter=""
for state in "$GOALS_DIR"/*/goal-state.md; do
  [ -f "$state" ] || continue
  status=$(awk -F': *' '/^status:/ {print $2; exit}' "$state")
  [ "$status" = "active" ] || continue
  count=$((count + 1))
  slug=$(awk -F': *' '/^slug:/ {print $2; exit}' "$state")
  phase=$(awk -F': *' '/^current_phase:/ {print $2; exit}' "$state")
  iter=$(awk -F': *' '/^iteration:/ {print $2; exit}' "$state")
done

[ "$count" -eq 1 ] || exit 0
echo "Active goal: $slug (phase $phase, iter $iter)"
exit 0
```

**`.claude/settings.json` snippet.**

```json
{
  "hooks": {
    "UserPromptSubmit": [
      {
        "command": ".claude/hooks/goal-loop/active-goal-context.sh"
      }
    ]
  }
}
```

---

## Notes

- These recipes are conveniences. The Goal Loop's correctness does not depend on any hook firing.
- Keep hooks read-only against `goals/`. A hook that writes goal state breaks [Article II](../memory/constitution.md) phase isolation.
- If a hook is slow, gate it behind a project-local toggle (`GOAL_LOOP_HOOKS=1` env var, etc.) — Claude Code waits on hook output.
- Adapt the scripts to your shell of choice; the contract is the printed line, not the language.

## See also

- [`customizing.md`](customizing.md) — broader extension points for the plugin.
- [`cadence-recipes.md`](cadence-recipes.md) — recipes for wiring `/goal:run` to a scheduler.
- [`troubleshooting.md`](troubleshooting.md) — when surfaced state surprises you.
