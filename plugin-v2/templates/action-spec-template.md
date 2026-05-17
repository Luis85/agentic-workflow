---
goal_slug: <goal-slug>
iteration: <n>
action_id: <a-id from decision set>
reversible: <Y | N>
tags:
  - goal-loop/artifact/action-spec
  - goal-loop/iteration/<n>
---

# Action Spec — <goal-slug> / iter <n> / <action_id>

Pre-execution specification for one approved action. Written before Act runs; the `actor` follows it verbatim and records deviations in the action log.

## Goal Of Action

<One- or two-sentence statement of what this action is meant to achieve, tied to an acceptance criterion or risk.>

## Steps

Ordered, concrete steps. Each step is one verb + one object. No branching narrative.

1. <Step>
2. <Step>
3. <Step>

## Expected Outcome

Observable changes after the steps succeed. The verification check uses these.

- <Expected change — what an outside observer would see>
- <Expected change>

## Rollback Plan

**Required when `reversible: N`.** Omit only if reversible.

- **Trigger:** <when to roll back — failure mode, verification miss, user signal>
- **Steps:** <ordered rollback steps>
- **Owner:** <who executes the rollback>

## Verification

How the actor confirms the action took effect, before writing `status: done` in the action log.

- <Check 1 — concrete, observable>
- <Check 2>
