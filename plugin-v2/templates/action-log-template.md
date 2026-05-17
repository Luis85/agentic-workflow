---
goal_slug: <goal-slug>
iteration: <n>
action_id: <a-id>
started_at: <YYYY-MM-DDTHH:MM:SSZ>
ended_at: <YYYY-MM-DDTHH:MM:SSZ>
status: <done | partial | stopped | blocked | failed>
tags:
  - goal-loop/artifact/action-log
  - goal-loop/iteration/<n>
  - goal-loop/status/<status>
---

# Action Log — <goal-slug> / iter <n> / <action_id>

Execution record. Written by `actor` after the action completes (or after a skip/failure). One log per action.

## Status enum — canonical boundaries

The five values are mutually exclusive. Two actors observing the same scenario must reach the same status; the boundaries are operational, not stylistic.

| `status` | When to use | Cap-counter effect |
|---|---|---|
| `done` | Every step in the action spec completed; every verification check passed; the action achieved its intended effect on the world. | None. |
| `partial` | Some steps completed and were recorded; the action made real progress but did not reach completion; the loop should re-observe to decide the next move. The action did not error — it ran into a natural stopping point (e.g., scope larger than one iteration). | None. |
| `stopped` | The actor halted at a scope/policy/constraint boundary **before** completing. Boundary-driven, not error-driven (e.g., discovered the approved action would violate a constraint, or hit an out-of-scope adjacent change). Reach this status from inside the action; record what the boundary was. | None. |
| `blocked` | The action could not start, or could not complete, because of an upstream gap: approval missing, dependency unreachable, credentials absent, prerequisite artifact malformed. Distinct from `stopped` (which is a boundary the action discovered) — `blocked` is a dependency the action cannot satisfy. | None. |
| `failed` | The action **ran** and verifiably did not achieve its effect: a step errored with captured evidence, a verification check returned `fail`, or the action's output contradicts its spec. Error-driven (evidence required). | Counts toward `max_failed_acts`. |

[`agents/goal-orchestrator.md`](../agents/goal-orchestrator.md) §"Hard-stop gate evaluation" reads only `status: failed` rows from `## History` when computing the `max_failed_acts` counter. `stopped` and `blocked` do **not** count — they are upstream-fix signals, not act-quality death spirals. This boundary is load-bearing for the cap-counter contract; do not blur it.

## What Was Approved

Quote from the decision artifact, including any human edits or exclusions.

- **Action:** <one-line action as approved>
- **Approval reference:** `decisions.md` iteration <n>, item <action_id>
- **Edits at approval:** <none | description>

## What Was Done

Ordered timeline with timestamps. One line per material step.

- <ISO-8601> — <step executed and result>
- <ISO-8601> — <step executed and result>
- <ISO-8601> — <step executed and result>

## What Was Skipped

Steps in the action spec that were not executed, with the reason.

- <step> — <reason: precondition unmet | user halted | superseded | not applicable>

## Verification Results

Each verification check from the action spec, with verdict.

- <check> — <pass | fail | inconclusive> — <evidence ref>
- <check> — <pass | fail | inconclusive> — <evidence ref>

## Diff / Evidence

Concrete trail of what changed in the world.

- <Link, path, hash, screenshot, or quoted output>
- <Link, path, hash, screenshot, or quoted output>

## Follow-ups

Things uncovered while acting that the next iteration must address.

- <Follow-up — recommend as observation source, decision input, or amendment>
