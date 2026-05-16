---
goal_slug: <goal-slug>
iteration: <n>
proposed_at: <YYYY-MM-DDTHH:MM:SSZ>
tags:
  - goal-loop/artifact/decisions
  - goal-loop/iteration/<n>
---

# Decision — <goal-slug> / iter <n>

Proposed decision set for this iteration. Appended to `decisions.md` history. Act executes only what the human approves below.

## Decision Set

The **definition-list block(s) below are the canonical record** for each action. The summary table is for human scanning only; if it ever disagrees with the definition list, the definition list wins.

### Summary (scan only)

| id | action | impact | reversible | gate |
|---|---|---|---|---|
| <a-1> | <one-line action> | <H/M/L> | <Y/N> | <auto/human> |
| <a-2> | <one-line action> | <H/M/L> | <Y/N> | <auto/human> |

### Action `<a-1>`

- **Action:** <one-line action>
- **Rationale (required):** <why — tied to orientation>
- **Impact:** <H/M/L>
- **Confidence (required):** <H/M/L>
- **Cost:** <H/M/L>
- **Reversible (required):** <Y/N>
- **Dependencies:** <none | a-X>
- **Gate:** <auto | human>

### Action `<a-2>`

- **Action:** <one-line action>
- **Rationale (required):** <why — tied to orientation>
- **Impact:** <H/M/L>
- **Confidence (required):** <H/M/L>
- **Cost:** <H/M/L>
- **Reversible (required):** <Y/N>
- **Dependencies:** <none | a-X>
- **Gate:** <auto | human>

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

## Verification

Every action MUST carry `rationale`, `confidence`, and `reversible`. The [`decide`](../skills/decide/SKILL.md) skill verifies these before the act gate opens; missing fields block dispatch and surface as a clarification to the user, not as a silent skip. `impact`, `cost`, `dependencies`, and `gate` remain optional and may be left blank when the action is trivially scoped.

## Human Approval

The user fills this before Act runs. The orchestrator blocks until at least one item is approved or the set is rejected.

- [ ] Approved as recommended
- [ ] Approved with exclusions: <ids>
- [ ] Approved with edits (note below)
- [ ] Rejected — rationale: <…>
- [ ] Defer to next iteration

Approver: <name>
Approved at: <ISO-8601 timestamp>
