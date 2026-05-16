---
description: Activate a session goal. In Claude Code, invokes the native /goal command with the goal's stop-hook condition. In Codex/Cursor, writes the goal as a session directive the tool honours for the duration of the session.
argument-hint: [slug]
allowed-tools: [Read, Edit, Write, Bash]
---

# /set-goal

Activate an existing **session goal** in the current session. The user-visible name is `/set-goal`; the backing skill is [`activate-goal`](../skills/activate-goal/SKILL.md) (the name `set-goal` is reserved for the Goal Loop intake skill — see [`../skills/set-goal/SKILL.md`](../skills/set-goal/SKILL.md)).

A session goal is a session-scoped intent — distinct from a [Goal Loop iteration goal](../skills/_shared/goal-state.md). For the structured, gated, phase-driven loop, use `/goal:start` instead.

## Inputs

- `$1` — optional. The slug of an existing session goal. Resolves to `session-goals/<slug>.md`. When omitted, the skill lists `session-goals/*.md` and asks the user to pick.
- `--clear` — special form. Tears down the active session goal: clears the native `/goal` stop-hook in Claude Code, deletes `SESSION-GOAL.md` in Codex, deletes `.cursor/rules/session-goal.mdc` in Cursor.

## Procedure

1. **Resolve the slug.** If `$1` is `--clear`, jump to the tear-down branch in step 5. Otherwise resolve from `$1`; if missing, `Bash` `ls session-goals/*.md 2>/dev/null` and gate with `AskUserQuestion` on the discovered list. If `session-goals/` is empty, surface that and recommend [`/create-goal`](create-goal.md).
2. **Compose check.** Before activating, scan `goals/*/goal-state.md` for any goal with `status: active | paused | blocked`. If one or more exist, surface via `AskUserQuestion`:
   - `Activate session goal alongside the active Goal Loop` (Recommended — they are orthogonal: one is conversation-scoped, the other is iteration-scoped)
   - `Pause the Goal Loop while the session runs` (advanced — only useful for short sessions where loop work would distract)
   - `Cancel — review the Goal Loop first via /goal:status`
   Do not silently activate over an active Goal Loop.
3. **Read the session-goal file.** Verify frontmatter is complete (`slug`, `intent`, `success_criterion`, `stop_condition`, `reversibility`, `status`). Verify the body has `## Intent`, `## Success criterion`, `## Stop condition`. If anything is missing or `status: cancelled | done`, surface the gap and stop — recommend `/create-goal <slug>` to fix.
4. **Local rubric check.** Apply the same falsifiability rubric the [`set-goal`](../skills/set-goal/SKILL.md) skill uses on `acceptance_criteria` to the session goal's `success_criterion` and `stop_condition`. If either fails, gate with `AskUserQuestion`: `Edit the goal first (recommended)` / `Activate as-is` / `Cancel`. On `Edit`, hand off to `/create-goal <slug>`.
5. **Dispatch the [`activate-goal`](../skills/activate-goal/SKILL.md) skill.** The skill owns the tool-adapter branch:
   - **Claude Code.** Invoke the native `/goal "<stop-condition>"` slash command (the activation skill quotes the goal's body `stop_condition` field verbatim). The native `/goal` sets the stop-hook for the session. If programmatic invocation is not available in the host's Claude Code build, fall back to printing the exact line the user should paste, e.g. `/goal "<stop-condition>"`, and ask them to confirm with `AskUserQuestion`.
   - **Codex.** Write or update top-level `SESSION-GOAL.md` with the goal's frontmatter + body. Codex reads `AGENTS.md` and `SESSION-GOAL.md` per [`.codex/instructions.md`](../.codex/instructions.md).
   - **Cursor.** Write `.cursor/rules/session-goal.mdc` with `alwaysApply: true` and the goal contents. Tear down on `/set-goal --clear` deletes the file.
6. **Stamp the file.** `Edit` `session-goals/<slug>.md`: set `status: active`, set `activated_at` to a fresh ISO-8601 timestamp, append the activation row to `## Activation notes` with `Activated at:`, `Mechanism:`, `Cleared at: null`.
7. **Reversibility warning.** If `reversibility: irreversible_actions_present`, surface a stronger one-line caution: "This session has irreversible actions in scope. Confirm per-action before executing." For `mixed`, surface a one-line caution. For `mostly_reversible`, skip the warning.
8. **Confirmation.** Print one line: `Session goal active: <intent>. Stop condition: <condition>. Until stop (or /set-goal --clear).`

### Tear-down branch (`/set-goal --clear`)

1. Read the active session-goal file (find by frontmatter `status: active`). If none, print "No active session goal." and stop.
2. Clear per adapter: Claude Code — invoke native `/goal` to clear (or print the exact line for the user); Codex — `Bash` `rm SESSION-GOAL.md`; Cursor — `Bash` `rm .cursor/rules/session-goal.mdc`.
3. `Edit` `session-goals/<slug>.md`: set `status: draft` (the goal remains a re-activatable record) and stamp `Cleared at: <ISO-8601>` on the latest `## Activation notes` row.
4. Print one line: `Session goal cleared: <slug>.`

## Don't

- Don't run any Goal Loop phase from this command. `/set-goal` is session-goal activation only; the Goal Loop runs through `/goal:*`.
- Don't auto-activate a goal without explicit user invocation of this command. A goal file existing under `session-goals/` is not consent to activate it.
- Don't write into another tool's adapter. The activation path is one per tool — Claude Code uses native `/goal`, Codex uses `SESSION-GOAL.md`, Cursor uses `.cursor/rules/session-goal.mdc`. Don't mirror across adapters.
- Don't silently overwrite an already-active session goal. Gate with `AskUserQuestion` on `Replace <current-slug>` / `Keep <current-slug>` / `Cancel`.
- Don't synthesise a `stop_condition` if the file is missing one. Refuse activation and recommend `/create-goal <slug>`.
