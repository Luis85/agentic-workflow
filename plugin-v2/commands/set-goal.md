---
description: Activate a session goal. In Claude Code, invokes the native /goal command with the goal's stop-hook condition. In Codex/Cursor, writes the goal as a session directive the tool honours for the duration of the session.
argument-hint: [slug]
allowed-tools: [Read, Edit, Write, Bash, AskUserQuestion]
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
5. **Dispatch the [`activate-goal`](../skills/activate-goal/SKILL.md) skill.** The skill owns **both** the tool-adapter branch (Claude Code native `/goal "<stop-condition>"` / Codex `SESSION-GOAL.md` / Cursor `.cursor/rules/session-goal.mdc`) **and** the stamp on `session-goals/<slug>.md` (`status: active`, `activated_at`, and the `## Activation notes` row). The command does not edit the session-goal file itself — `activate-goal` is the sole writer for activation state, matching the single-writer ownership pattern the plugin uses elsewhere (`decide` skill owns `## Human Approval`; `goal-orchestrator` owns `## History`).
6. **Confirmation.** Print one line: `Session goal active: <intent>. Stop condition: <condition>. Until stop (or /set-goal --clear).`

### Tear-down branch (`/set-goal --clear`)

1. Dispatch the [`activate-goal`](../skills/activate-goal/SKILL.md) skill in **tear-down mode**. The skill finds the active session-goal file by frontmatter `status: active`, clears per adapter (Claude Code: `/goal clear` — explicit `clear` argument; Codex: `rm SESSION-GOAL.md`; Cursor: `rm .cursor/rules/session-goal.mdc`), and stamps the `Cleared at:` timestamp on the latest `## Activation notes` row. As with activation, the command does not edit the session-goal file itself.
2. Print one line: `Session goal cleared: <slug>.`

## Don't

- Don't run any Goal Loop phase from this command. `/set-goal` is session-goal activation only; the Goal Loop runs through `/goal:*`.
- Don't auto-activate a goal without explicit user invocation of this command. A goal file existing under `session-goals/` is not consent to activate it.
- Don't write into another tool's adapter. The activation path is one per tool — Claude Code uses native `/goal`, Codex uses `SESSION-GOAL.md`, Cursor uses `.cursor/rules/session-goal.mdc`. Don't mirror across adapters.
- Don't silently overwrite an already-active session goal. Gate with `AskUserQuestion` on `Replace <current-slug>` / `Keep <current-slug>` / `Cancel`.
- Don't synthesise a `stop_condition` if the file is missing one. Refuse activation and recommend `/create-goal <slug>`.
