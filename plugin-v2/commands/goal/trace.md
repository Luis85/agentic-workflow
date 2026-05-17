---
description: Reconstruct the full reasoning trail for one Goal Loop iteration — read-only walk from acceptance criteria back through observations.
argument-hint: [slug] [iteration]
allowed-tools: [Read, Grep, Write, AskUserQuestion]
model: haiku
---

# /goal:trace

Audit one iteration of a Goal Loop end-to-end. **Read-only** — every artifact is read, none is modified. Wraps the [`trace-loop`](../../skills/trace-loop/SKILL.md) skill.

Use this when the user wants to walk how a decision was reached, prepare a postmortem on a closed loop, or surface the evidence chain behind a single acceptance criterion.

## Inputs

- `$1` — goal slug (optional). When omitted:
  - If exactly one goal under `goals/` has `status` in `{active, paused, blocked, done, cancelled}`, use it.
  - Otherwise list candidates (slug, status, last iteration) and ask the user to pick.
- `$2` — iteration number (optional). When omitted, default to the most recent **closed** iteration (latest `## History` row whose `outcome` is `continue` / `close-met` / `close-abandon` / `amend`). The skill will ask if the choice is ambiguous (e.g., loop is mid-iteration).

## Procedure

1. Resolve `$1` to a goal slug. If unset and the goal is not unique, ask via `AskUserQuestion`.
2. Resolve `$2` to an iteration number. If unset, pick the most recent closed iteration from `goals/<slug>/goal-state.md`'s `## History`; if the latest iteration is mid-flight, let the skill ask which to trace.
3. Invoke the [`trace-loop`](../../skills/trace-loop/SKILL.md) skill with the resolved slug and iteration. The skill walks each acceptance criterion backwards from the review verdict to the cited observations, renders the chain criterion-by-criterion, and surfaces every missing link as `[gap]`.
4. Print the rendered trace to console. If the user opts in via the skill's follow-up prompt, the skill persists a copy to `goals/<slug>/traces/iter-<n>-<iso-timestamp>.md` — otherwise the output is console-only.

## Don't

- Don't write to any phase artifact. The only allowed write is the optional persisted trace under `goals/<slug>/traces/`, and only on explicit user opt-in inside the skill.
- Don't fill chain gaps. Every missing link is reported as `[gap]` with the observed deficit named.
- Don't speculate about *why* a chain is incomplete. Report only what the artifacts say.
- Don't run from outside the plugin's directory — relative paths in the skill assume the plugin layout.
