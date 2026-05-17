---
title: Session goal — <slug>
folder: session-goals
slug: <kebab-case-slug>
intent: <one-sentence outcome>
success_criterion: <falsifiable, observable condition>
stop_condition: <concrete trigger; quoted verbatim into the native /goal command in Claude Code>
anti_goals: []
time_budget: <e.g., 30m, 2h, half-day; or null>
reversibility: <mostly_reversible | mixed | irreversible_actions_present>
status: <draft | active | done | cancelled>
created_at: <ISO-8601 timestamp>
activated_at: <ISO-8601 timestamp | null>
tool: <claude-code | codex | cursor | other>
---

# Session goal — <slug>

> **Session goal**, distinct from a [Goal Loop iteration goal](../skills/_shared/goal-state.md). Session-scoped — keeps the assistant aligned for one sitting, then expires. `/set-goal <slug>` activates; `/set-goal --clear` deactivates. For an iterative goal with phases, gates, and history use `/goal:start` instead.

Canonical state for one session goal. Owned by `create-goal` (creation) and `activate-goal` (activation timestamps + `## Activation notes`).

**Body-length cap: 3500 characters** (frontmatter excluded). Enforced by `scripts/check-goal-length.sh`. More than that usually means the session is doing too much — consider `/goal:start`.

## Intent

<One-sentence outcome the user wants the current sitting to produce. Plain language. Outcome-shaped, not task-shaped — push back on "set up dashboard X", restate as "see today's readiness signal for area Y".>

## Success criterion

<A single falsifiable, observable condition that an outside reader can mark met or unmet without consulting the user. Mirrors the Goal Loop falsifiability rubric — see `../docs/goal-orientation.md` §"What 'falsifiable' means here". Avoid vague intensifiers ("better", "smoother") without a defined measure.>

## Stop condition

<The concrete trigger that ends the session. In Claude Code this string is quoted verbatim into the native `/goal` command so the assistant holds the session against it. Examples:
- "I have a signed-off PRD draft at docs/prd.md".
- "The failing test in tests/foo.test.ts passes locally".
- "I have an outline of the Q3 priorities and three risks named per priority".

A stop condition is observer-checkable, like an acceptance criterion. "Until I'm done" is not a stop condition.>

## Anti-goals

Things the assistant must NOT do in this session, even if asked or tempted:

- <Anti-goal 1 — e.g., "Do not open new GitHub issues. Surface them as bullets instead.">
- <Anti-goal 2 — e.g., "Do not edit anything outside docs/.">
- <Anti-goal 3 — optional.>

Empty list is allowed; an empty `## Anti-goals` is a deliberate signal that no scope restriction applies.

## Time budget

<Rough estimate, not a hard limit. One line. Examples: `30m`, `2h`, `half-day`, `until I leave for lunch`, or `null` if no estimate. The assistant should surface elapsed time at sensible checkpoints when a budget is set, but should not auto-stop on the budget alone — the stop condition is authoritative.>

## Reversibility note

<One paragraph naming what is reversible and what is not. Map to one of three frontmatter values:
- `mostly_reversible` — local edits, drafts, scratch files. No extra warning on activation.
- `mixed` — some local irreversible actions in scope (e.g. `git push` to a non-protected branch). One-line caution on activation.
- `irreversible_actions_present` — ≥ 1 irreversible action in scope (deploy, public post, money movement, force-push to protected branch). Stronger warning + per-action confirmation recommended.>

## Activation notes

<Auto-filled by `/set-goal` on activation. Format:

- `Activated at: <ISO-8601>` — same timestamp as `activated_at` in frontmatter.
- `Mechanism: <native-goal-command | session-goal-md | cursor-rule | manual-paste>` — which adapter path was used.
- `Cleared at: <ISO-8601 | null>` — set by `/set-goal --clear`.

Empty section in `draft` status. Multiple activation rows allowed when the same session goal is activated, cleared, and re-activated.>
