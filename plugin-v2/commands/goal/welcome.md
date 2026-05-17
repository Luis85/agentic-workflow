---
description: First-time guided welcome for the goal-loop plugin. Walks the user through the concept, optionally runs a "hello world" loop, or hands off to the getting-started doc.
argument-hint: [tour | hello | docs]
allowed-tools: [Read, Edit, Write, Bash, AskUserQuestion]
model: haiku
---

# /goal:welcome

First-time guided welcome for the `goal-loop` plugin. Orients a new user in under ten minutes and hands them off to a working first loop.

## Inputs

- `$1` — optional path selector. One of `tour`, `hello`, `docs`. When omitted, the [`welcome`](../../skills/welcome/SKILL.md) skill gates with `AskUserQuestion` to let the user pick.
  - `tour` — four-gate plain-language walkthrough of the Goal Loop concept (goal-bounded OODA, the four phases, the two gates, the loop outcomes).
  - `hello` — scaffolds `goals/hello-loop/` from the worked example at [`../../examples/hello-loop/goal-state.md`](../../examples/hello-loop/goal-state.md) and drives a single end-to-end iteration with the user watching.
  - `docs` — prints a short summary and link to [`../../docs/getting-started.md`](../../docs/getting-started.md), exits cleanly.

## Procedure

1. Invoke the [`welcome`](../../skills/welcome/SKILL.md) skill. Pass `$1` straight through as the path selector when present.
2. The skill detects prior use by running `ls goals/ 2>/dev/null`. If `goals/` already contains one or more goal folders, it switches to **Welcome back** mode and offers to resume an existing goal, walk the most recent trace, or run hello-world as a refresher.
3. The skill is the conductor for the welcome flow itself. It dispatches the existing per-phase skills ([`set-goal`](../../skills/set-goal/SKILL.md), [`observe`](../../skills/observe/SKILL.md), [`orient`](../../skills/orient/SKILL.md), [`decide`](../../skills/decide/SKILL.md), [`act`](../../skills/act/SKILL.md), [`review-loop`](../../skills/review-loop/SKILL.md)) for the hello-world iteration. No new subagent is introduced.
4. On exit, the skill prints a three-line summary — what the user just did, where state lives (under `goals/hello-loop/` for the hello path), and three concrete next commands to try.

## Don't

- Don't edit, resume, or close any pre-existing goal under `goals/`. The welcome flow is opt-in and additive — it scaffolds `goals/hello-loop/` only when the user picks the `hello` path and confirms.
- Don't auto-run any irreversible action. The hello-world goal is bounded to `goals/hello-loop/` by its constraints; the act gate still applies before the actor executes anything.
- Don't bypass the goal gate. Even on the hello path, the user must sign off on the seeded `goal-state.md` before the first Observe runs.
- Don't substitute synonyms for `phase`, `gate`, `iteration`, `observation`, `orientation`, `decision`, `action`, or `review`. The vocabulary is locked in [`../../docs/method.md`](../../docs/method.md).
