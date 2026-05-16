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

## Human Approval

The user fills this before Act runs. The orchestrator blocks until at least one item is approved or the set is rejected.

- [ ] Approved as recommended
- [ ] Approved with exclusions: <ids>
- [ ] Approved with edits (note below)
- [ ] Rejected — rationale: <…>
- [ ] Defer to next iteration

Approver: <name>
Approved at: <ISO-8601 timestamp>
