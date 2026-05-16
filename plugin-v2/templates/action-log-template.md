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
