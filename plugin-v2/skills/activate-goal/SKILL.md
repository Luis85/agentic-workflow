---
name: activate-goal
description: Activate a session-goal file in the current tool. In Claude Code, invokes the native /goal stop-hook command. In Codex/Cursor, writes a session directive. Dispatched by /set-goal. Use when the user says "activate this goal", "/set-goal", "lock in the session goal", "make this the session intent".
argument-hint: [slug]
---

# Activate Goal

Activate an existing **session goal** in the current tool. Job: read `session-goals/<slug>.md`, branch on the tool adapter, and put the goal in front of the assistant for the rest of the session. Stamp the file's `## Activation notes`. This skill is dispatched by the [`/set-goal`](../../commands/set-goal.md) command; the user-visible command name is intentionally `/set-goal`, while this skill is named `activate-goal` to avoid collision with the existing Goal Loop intake skill [`set-goal`](../set-goal/SKILL.md) (a different surface — do not modify it).

## Read first

- [`../../templates/session-goal-template.md`](../../templates/session-goal-template.md) — the file shape this skill reads and stamps.
- [`../../docs/tool-adapters.md`](../../docs/tool-adapters.md) — how Claude Code, Codex, and Cursor adapters work. The three activation branches map directly to the three adapter folders.
- [`../../.codex/instructions.md`](../../.codex/instructions.md) — Codex's load order. Codex reads `AGENTS.md` and `SESSION-GOAL.md` at the project root.
- [`../../.cursor/rules/goal-loop.mdc`](../../.cursor/rules/goal-loop.mdc) — Cursor's rule mechanism. New `.mdc` rules with `alwaysApply: true` fire on every prompt.
- [`../_shared/loop-pattern.md`](../_shared/loop-pattern.md) — shared conductor rules.

## What you do, step by step

### Step 1 — Resolve the slug

If `$ARGUMENTS` is `--clear`, jump to the **Tear-down** section below. Otherwise:

- If `$ARGUMENTS` is a kebab-case slug and `session-goals/<slug>.md` exists, use it.
- If `$ARGUMENTS` is empty, `Bash` `ls session-goals/*.md 2>/dev/null` and gate with `AskUserQuestion` listing the discovered slugs. If the directory is empty, surface that and recommend [`/create-goal`](../../commands/create-goal.md).

### Step 2 — Read and validate

Read `session-goals/<slug>.md`. Verify:

- Frontmatter has `slug`, `intent`, `success_criterion`, `stop_condition`, `reversibility`, `status`.
- Body has `## Intent`, `## Success criterion`, `## Stop condition`.
- `status` is `draft` or `active`. If `done` or `cancelled`, refuse activation and recommend `/create-goal <slug>` (will offer Replace).

If anything is missing, refuse activation. Surface the missing field and recommend `/create-goal <slug>`.

### Step 3 — Check for an existing active goal

`Bash` `grep -l "^status: active" session-goals/*.md 2>/dev/null`. If a different slug is already active, gate with `AskUserQuestion`:

- `Replace <current-slug> with <new-slug>` (Recommended) — tear down the current (jump to the tear-down branch with the current slug, then return), then activate the new.
- `Keep <current-slug> active` — exit without activating.
- `Cancel` — exit cleanly.

### Step 4 — Tool-adapter branch

Detect the tool from the goal's frontmatter `tool` field, or fall back to environment detection:

- Claude Code if the host exposes the native `/goal` command surface.
- Codex if `.codex/` exists at the project root.
- Cursor if `.cursor/rules/` exists at the project root.
- Otherwise ask with `AskUserQuestion`.

Then activate per branch:

#### Branch A — Claude Code (native `/goal`)

Invoke the native `/goal "<stop-condition>"` slash command. Quote the goal's body `stop_condition` field verbatim — do not paraphrase. The native `/goal` holds the assistant in the session until the stop condition is met (or `/set-goal --clear` clears it).

> **Open question — programmatic invocation.** If the host's Claude Code build does not allow a skill to invoke a native slash command programmatically, fall back to printing the exact line for the user to paste and gate with `AskUserQuestion`: `I have pasted /goal "<stop-condition>"` (Recommended) / `Skip — proceed without the native /goal hook`. The skill records the chosen mechanism in `## Activation notes`.

Record `Mechanism: native-goal-command` (or `manual-paste` for the fallback).

#### Branch B — Codex (`SESSION-GOAL.md`)

`Write` `SESSION-GOAL.md` at the project root. Copy the session-goal file's frontmatter and the body sections `## Intent`, `## Success criterion`, `## Stop condition`, `## Anti-goals`, `## Time budget`, `## Reversibility note`. Add a header line at the top: `> This is the active session goal. Read in load order after AGENTS.md.`

Codex picks this up via the load order documented in [`../../.codex/instructions.md`](../../.codex/instructions.md).

Record `Mechanism: session-goal-md`.

#### Branch C — Cursor (`.cursor/rules/session-goal.mdc`)

`Write` `.cursor/rules/session-goal.mdc` with frontmatter:

```
---
description: Active session goal — read for the duration of this session
alwaysApply: true
---
```

Body: the session goal's body sections (same set as Codex). The `alwaysApply: true` flag fires the rule on every prompt for the rest of the session.

Record `Mechanism: cursor-rule`.

### Step 5 — Stamp the session-goal file

`Edit` `session-goals/<slug>.md`:

- Frontmatter: set `status: active` and `activated_at: <ISO-8601 now>`.
- Body `## Activation notes`: append a row block:

```
- Activated at: <ISO-8601>
- Mechanism: <native-goal-command | session-goal-md | cursor-rule | manual-paste>
- Cleared at: null
```

Multiple activation rows are allowed when the same goal is activated, cleared, and re-activated.

### Step 6 — Reversibility warning

- `mostly_reversible` — no extra warning.
- `mixed` — print a one-line caution: "This session has some irreversible actions in scope; confirm them at the moment of execution."
- `irreversible_actions_present` — print a stronger warning: "This session has irreversible actions in scope. Confirm per-action before executing. Each irreversible action should still carry a rollback plan even though session goals do not require one by default."

### Step 7 — Confirmation

Print one line: `Session goal active: <intent>. Stop condition: <condition>. Until stop (or /set-goal --clear).`

Hand back to the calling command (`/set-goal`).

## Tear-down

Invoked on `/set-goal --clear` (or when Step 3 routes through tear-down before replacing an active goal).

1. **Find the active session goal.** `Bash` `grep -l "^status: active" session-goals/*.md 2>/dev/null`. If none, print "No active session goal." and stop.
2. **Clear per adapter** — read the latest `## Activation notes` row to learn which mechanism was used:
   - `native-goal-command` — invoke the native `/goal` again to clear the stop-hook. If programmatic invocation is not available, print the exact line for the user to paste and gate with `AskUserQuestion`.
   - `session-goal-md` — `Bash` `rm -f SESSION-GOAL.md`.
   - `cursor-rule` — `Bash` `rm -f .cursor/rules/session-goal.mdc`.
   - `manual-paste` — print the line the user should paste (or the native `/goal` clear equivalent) and gate.
3. **Stamp** — `Edit` `session-goals/<slug>.md`:
   - Frontmatter: set `status: draft` (the file remains a re-activatable record; do not delete it).
   - Body `## Activation notes`: on the latest activation row, set `Cleared at: <ISO-8601 now>`.
4. Print one line: `Session goal cleared: <slug>.`

## Outputs

Per branch:

- **Claude Code (Branch A)** — invokes the native `/goal` command (or prints the line for the user to paste in the fallback). No new file beyond the stamp on `session-goals/<slug>.md`.
- **Codex (Branch B)** — writes `SESSION-GOAL.md` at the project root; stamps `session-goals/<slug>.md`.
- **Cursor (Branch C)** — writes `.cursor/rules/session-goal.mdc`; stamps `session-goals/<slug>.md`.

On tear-down: deletes the adapter file (Codex / Cursor) or clears the native hook (Claude Code), and stamps `Cleared at:` on the file's `## Activation notes`.

## Boundaries

Generic conductor constraints: [`../_shared/loop-pattern.md`](../_shared/loop-pattern.md). Specifics for this skill:

- **Never** write the intent / success criterion / stop condition / anti-goals / reversibility / time-budget fields. Those are owned by [`create-goal`](../create-goal/SKILL.md). This skill only stamps `## Activation notes`, `status`, and `activated_at`.
- **Never** activate without an explicit `/set-goal <slug>` invocation. A goal file existing under `session-goals/` is not consent to activate it.
- **Never** mirror across adapters. One tool, one adapter artifact per session.
- **Never** activate a goal whose `success_criterion` or `stop_condition` is missing or empty. Refuse and recommend `/create-goal <slug>`.
- **Never** silently overwrite an already-active session goal. Gate with `AskUserQuestion` per Step 3.
- **Never** modify any file under `goals/<slug>/`. That folder belongs to the Goal Loop iteration goals — a separate surface.
- **Never** dispatch a Goal Loop phase agent. Session goals do not run phases.

## References

- [`../create-goal/SKILL.md`](../create-goal/SKILL.md) — the creation counterpart to this skill.
- [`../../commands/set-goal.md`](../../commands/set-goal.md) — the slash command that dispatches this skill.
- [`../../commands/create-goal.md`](../../commands/create-goal.md) — the creation slash command.
- [`../../templates/session-goal-template.md`](../../templates/session-goal-template.md) — the file shape.
- [`../../docs/tool-adapters.md`](../../docs/tool-adapters.md) — per-tool delivery mechanics.
- [`../../.codex/instructions.md`](../../.codex/instructions.md) — Codex load order (Branch B context).
- [`../../.cursor/rules/goal-loop.mdc`](../../.cursor/rules/goal-loop.mdc) — Cursor rule pattern (Branch C reference).
