---
goal_slug: <goal-slug>
iteration: <n>
proposed_at: <ISO-8601 timestamp>
---

# Decision — <goal-slug> / iter <n>

Proposed decision set for this iteration. Appended to `decisions.md` history. Act executes only what the human approves below.

## Decision Set

| id | action | rationale | impact (H/M/L) | confidence (H/M/L) | cost (H/M/L) | reversible (Y/N) | dependencies | gate (auto/human) |
|---|---|---|---|---|---|---|---|---|
| <a-1> | <one-line action> | <why — tied to orientation> | <H/M/L> | <H/M/L> | <H/M/L> | <Y/N> | <none | a-X> | <auto | human> |
| <a-2> | <action> | <rationale> | <H/M/L> | <H/M/L> | <H/M/L> | <Y/N> | <deps> | <gate> |

## Recommendation

<The decider's recommended subset (by id) to approve this iteration, with one-line justification.>

## Alternatives Considered

Actions weighed and not proposed, with the reason each was set aside.

- <alternative> — <reason rejected>

## Risks

Risks introduced by the proposed set, or risks accepted by not acting.

- <Risk> — affects <criterion or constraint> — mitigation: <one-line>

## Risks surfaced (risk-scout)

Filled by the `risk-scout` subagent when consulted (see [`../skills/decide/SKILL.md`](../skills/decide/SKILL.md) Step 1a). Omit the section if the decide skill skipped the risk-scout consult.

| id | risk (one-line) | category | blast radius (H/M/L) | orientation citation | suggested mitigation |
|---|---|---|---|---|---|
| <r-1> | <one-line> | <blast | reversibility | dependency | hidden-constraint | second-order> | <H/M/L> | <orientation.md §X line Y> | <one sentence> |

The decider references these by id in its own `## Risks` section if it incorporates them, or in `## Alternatives Considered` if it sets them aside.

## Human Approval

The user fills this before Act runs. The orchestrator blocks until at least one item is approved or the set is rejected.

- [ ] Approved as recommended
- [ ] Approved with exclusions: <ids>
- [ ] Approved with edits (note below)
- [ ] Rejected — rationale: <…>
- [ ] Defer to next iteration

Approver: <name>
Approved at: <ISO-8601 timestamp>
