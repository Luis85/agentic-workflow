---
description: Interactive interview that produces a comprehensive, best-practices-shaped session-goal file at session-goals/<slug>.md. Pairs with /set-goal which activates the goal in the current session.
argument-hint: [slug or one-line intent]
allowed-tools: [Read, Edit, Write, Bash, AskUserQuestion]
---

# /create-goal

Run a focused interview that produces a well-formed **session goal** at `session-goals/<slug>.md`. A session goal is a session-scoped intent that keeps the assistant aligned on what the user wants the *current sitting* to produce. It is distinct from a [Goal Loop iteration goal](../skills/_shared/goal-state.md) — for the structured, gated, phase-driven loop, use [`/goal:start`](goal/start.md) instead.

This command writes the file. It does **not** activate the goal in the current session — that is [`/set-goal`](set-goal.md)'s job.

## Inputs

- `$1` — optional. Either a kebab-case slug (e.g. `draft-q3-priorities`, `triage-incident-checkout`) or a free-text one-line intent. When omitted, the [`create-goal`](../skills/create-goal/SKILL.md) skill elicits it.

## When to use this vs. `/goal:start`

Rule of thumb: pick a session goal when the work fits in one sitting and you mostly need the assistant to stay on rails. Pick the Goal Loop (`/goal:start`) when the work spans multiple iterations and needs evidence-based phase artifacts (`observations/`, `orientation.md`, `decisions.md`, `actions/`, `reviews/`).

A session goal has one falsifiable success criterion and one stop condition. A Goal Loop goal has constraints, multiple acceptance criteria, observe sources, an act-gate policy, and a phase state machine. They are different surfaces and live in different folders (`session-goals/` vs. `goals/<slug>/`).

## Procedure

1. Invoke the [`create-goal`](../skills/create-goal/SKILL.md) skill. Pass `$1` straight through.
2. The skill detects whether `session-goals/<slug>.md` already exists and gates with `AskUserQuestion` on `Edit existing` / `Replace existing` / `Cancel`. On `Replace`, the prior file is archived under `session-goals/archive/<slug>-<iso-timestamp>.md` before the overwrite.
3. The skill derives a kebab-case slug from `$1`. If `$1` is free-text intent, it proposes an outcome-named slug and confirms with the user. Slugs that collide with an existing `goals/<slug>/` (a Goal Loop iteration goal) are rejected — the two surfaces must not share a name.
4. The skill drives two batched interview rounds (one `AskUserQuestion` call per round):
   - **Round A** — primary intent, success criterion, stop condition (the falsifiable trigger the assistant blocks on; in Claude Code this string is quoted verbatim into the native `/goal` command).
   - **Round B** — anti-goals (list; empty allowed), time budget (optional), reversibility flag (`mostly_reversible` / `mixed` / `irreversible_actions_present`).
5. The skill runs a clarity gate on the success criterion and the stop condition. On a second failure it consults [`acceptance-criteria-helper`](../skills/acceptance-criteria-helper/SKILL.md). The same falsifiability rubric the Goal Loop intake skill uses applies here.
6. The skill drafts the file from [`../templates/session-goal-template.md`](../templates/session-goal-template.md), surfaces it for sign-off via `AskUserQuestion`, and saves under `session-goals/<slug>.md`. The user may pick `Save and activate now` (hands off to [`/set-goal`](set-goal.md) immediately), `Save without activating` (Recommended on first runs), `Edit before saving`, or `Discard`.
7. On exit, print a one-line summary with the file path and the recommended next command — typically `/set-goal <slug>` if the user opted out of activating during creation, or `/goal:start <slug>` if the session reveals the work is bigger than one sitting.

## Don't

- Don't activate the goal here. Activation belongs to [`/set-goal`](set-goal.md); this command only writes the file.
- Don't dispatch any Goal Loop phase agent. Session goals do not run phases — they are session-scoped guard rails, not iteration contracts.
- Don't silently overwrite an existing `session-goals/<slug>.md`. Always gate on the prior file with `Edit existing` / `Replace existing` / `Cancel`.
- Don't accept a non-falsifiable success criterion or stop condition. The clarity gate is the backstop — loop until it passes.
- Don't conflate `session-goals/<slug>.md` with the Goal Loop's `goals/<slug>/goal-state.md`. They live in different folders and serve different jobs. If the user wants the Goal Loop, hand off to [`/goal:start`](goal/start.md).
