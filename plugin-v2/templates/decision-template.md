---
goal_slug: <goal-slug>
iteration: <n>
proposed_at: <YYYY-MM-DDTHH:MM:SSZ>
mode: <ranked | rpd>
tempo: <deliberate | compressed>
tags:
  - goal-loop/artifact/decisions
  - goal-loop/iteration/<n>
---

# Decision — <goal-slug> / iter <n>

Proposed decision set for this iteration. Appended to `decisions.md` history. Act executes only what the human approves below.

The frontmatter's `mode:` field mirrors the goal's `decision_mode` ([`../skills/_shared/goal-state.md`](../skills/_shared/goal-state.md) §"Optional frontmatter"): `ranked` (default; full enumeration with a ranked subset) or `rpd` (Klein's Recognition-Primed Decision shortcut — a single satisfactory proposal at confidence `H`). The `tempo:` field mirrors the goal's `tempo` and shapes the per-proposal block depth: `deliberate` (default; full block) or `compressed` (top proposal in the full block, alternatives in §"Alternatives Considered" as one-liners). Both are read-only here — the values are owned by the goal contract.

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

**Numeric basis for sorting (canonical).** H/M/L values map to **H=3, M=2, L=1** for the decider's score math. Default score formula: `impact × confidence ÷ cost` (see [`../agents/decider.md`](../agents/decider.md) §"Procedure"). Goals may override via the optional `decision_dimensions:` frontmatter — see [`../docs/customizing.md`](../docs/customizing.md). The mapping is part of the canonical-enum-lock contract: exporters and downstream observability tooling assume H=3/M=2/L=1, not 1=H/2=M/3=L. Reversing the mapping flips ranked Langfuse / Datadog charts upside-down.

## Human Approval

The user fills this before Act runs. The `decide` skill is the sole writer of this section ([`../skills/decide/SKILL.md`](../skills/decide/SKILL.md) §Boundaries). The orchestrator blocks until at least one action id is approved or the set is rejected. Act and Actor both read the **explicit approved-id list** below; without it, Act refuses to dispatch.

**Choose exactly one option:**

- [ ] Approved as recommended
- [ ] Approved with exclusions
- [ ] Approved with edits (describe each edit per id below)
- [ ] Rejected — rationale: <…>
- [ ] Defer to next iteration

**Approved action ids:** <a-1, a-2, …>
*(required when any "Approved" option is checked; the explicit list is the canonical machine-readable record Act and Actor parse. For "Approved as recommended", list the recommended ids verbatim from §Recommendation rather than relying on the textual cross-reference.)*

**Excluded action ids:** <a-3 | none>
*(required when "Approved with exclusions" is checked; the orchestrator routes excluded items to next-iteration deferral, not silent drop.)*

**Edits per id** *(when "Approved with edits"):*

- `<a-id>` — <one-line description of the edit applied at approval time>

Approver: <name>
Approved at: <ISO-8601 timestamp>

**Parsing rule (canonical, byte-fixed).** Act and Actor parse **only** the `**Approved action ids:**` line. Checkbox state is informational for human readers — the id list is the binding contract. Specifically:

- The id list is comma-and-space-separated. Example: `a-1, a-3, a-5`. Trailing comma rejected.
- Each id matches `[a-z0-9-]+`.
- The literal placeholder `<a-1, a-2, …>` (or any `<…>`-wrapped value) is treated as **no ids** — Act refuses to dispatch and routes the user back to `/goal:decide`.
- An empty value (whitespace only) is treated as **no ids** — Act refuses to dispatch.
- If **two or more** checkboxes are checked, the `decide` skill refuses to record the approval and re-runs its Step 4 (the act-gate prompt). Multi-checkbox state is a clarification request, not a valid approval.
- If **zero** checkboxes are checked and a non-empty id list is present, the `decide` skill refuses to record the approval and re-runs Step 4 — an unchecked block with placeholder-replaced ids is treated as draft, not approval.
- The `decide` skill records the approval in `decisions.md` only after exactly one checkbox is checked, the id list is non-empty and non-placeholder, and `Approver` + `Approved at` are populated.

These rules are the act-gate's load-bearing contract per [Article III §2](../memory/constitution.md). The [`act`](../skills/act/SKILL.md) skill re-validates at dispatch time; it does not re-ask the human — the binding approval is the one `decide` recorded.
