---
title: "EXAMPLE — Amendment 0001 — Lock canonical enum vocabulary at v1.0"
article_touched: "Article II — Phase Isolation (extends with a vocabulary clause)"
proposed_at: 2026-05-16T14:00:00Z
proposed_by: "Plugin maintainer (example)"
status: proposed
example: true
---

> [!warning] Example only — do not consume
> Worked example of [`../templates/constitution-amendment-template.md`](../templates/constitution-amendment-template.md). The proposal below is illustrative — it shows the shape of an amendment a maintainer would file to lock the plugin's canonical enum vocabulary (action status, per-criterion verdict, loop-closure outcome) as a constitutional clause rather than a convention. It is not in force; `status: proposed` makes that explicit. Adopters copy the shape and the rationale style, not the proposal itself.

# Constitution Amendment 0001 — Lock canonical enum vocabulary at v1.0

One proposal, one file. Lives alongside [`../memory/constitution.md`](../memory/constitution.md) and is referenced from the amendment log when accepted.

## Current text

Verbatim block from [`../memory/constitution.md`](../memory/constitution.md) §"Article II — Phase Isolation":

```
## Article II — Phase Isolation

Each phase has one purpose and one writer. Cross-phase shortcuts are forbidden.

```
Observe ≠ Orient ≠ Decide ≠ Act ≠ Review
```

1. The `observer` writes only observations. The `orienter` writes only `orientation.md`. The `decider` writes only decisions and action specs. The `actor` writes only action logs. The `loop-reviewer` writes only reviews.
2. Only the `goal-orchestrator` writes `goal-state.md`.
3. No agent may edit another agent's artifacts. Disagreements are surfaced through the next phase, not by rewriting upstream output.
```

## Proposed text

The article gains §4 — a vocabulary clause:

```
## Article II — Phase Isolation

Each phase has one purpose and one writer. Cross-phase shortcuts are forbidden.

```
Observe ≠ Orient ≠ Decide ≠ Act ≠ Review
```

1. The `observer` writes only observations. The `orienter` writes only `orientation.md`. The `decider` writes only decisions and action specs. The `actor` writes only action logs. The `loop-reviewer` writes only reviews.
2. Only the `goal-orchestrator` writes `goal-state.md`.
3. No agent may edit another agent's artifacts. Disagreements are surfaced through the next phase, not by rewriting upstream output.
4. The locked enums for action status, per-criterion verdict, and loop-closure outcome (defined in [`docs/method.md`](../docs/method.md) §"Naming reference") are stable contract; agents and skills MUST NOT introduce synonyms or alternative spellings. Drift in this vocabulary is the canonical failure mode of the plugin's first 100 PRs (see [`docs/anti-patterns.md`](../docs/anti-patterns.md) items 1, 8).
```

## Rationale

Eleven review rounds during plugin-v2 development caught the same regression in slightly different shape — enum drift on closure outcome, ghost frontmatter fields, boolean reversibility (`true|false` vs `Y|N`), an invented pre-iteration `current_phase` value instead of the canonical `scope`. The fix every round aligned the offending artifact back to the canonical roster pinned at [`../docs/method.md`](../docs/method.md) §"Naming reference" and the schema contract at [`../skills/_shared/goal-state.md`](../skills/_shared/goal-state.md).

- The drift surfaced in [`agents/decider.md`](../agents/decider.md), [`skills/act/SKILL.md`](../skills/act/SKILL.md), [`templates/action-log-template.md`](../templates/action-log-template.md), and three Codex workflow files in different release cycles. The pattern is not author carelessness — it is the absence of a structural rule, so each new author re-discovers the convention by accident.
- The current text covers writer ownership but is silent on the vocabulary the writers use. A `decider` is permitted to write `decisions.md`; nothing in the constitution forbids that file from inventing a fresh enum, even though [`docs/anti-patterns.md`](../docs/anti-patterns.md) item 1 ("Enum drift on closure outcome") and item 8 ("Boolean reversibility") name the exact failure mode.
- This wording lifts the rule from convention to constitutional clause, which routes any future change through the Amendment process. The cost is one additional sentence in Article II; the benefit is that vocabulary evolution becomes deliberate rather than a silent regression caught at review time.

## Affected templates / agents / skills

The accepting human walks this list to keep downstream artifacts from drifting:

- [`../templates/action-log-template.md`](../templates/action-log-template.md) — confirm `status` enum matches the canonical roster.
- [`../templates/action-spec-template.md`](../templates/action-spec-template.md) — confirm `reversible: Y|N` and no synonyms.
- [`../templates/review-template.md`](../templates/review-template.md) — confirm per-criterion verdict enum (`met | partial | unmet | blocked`).
- [`../templates/goal-state-template.md`](../templates/goal-state-template.md) — confirm `status` and History-row `outcome` enums are pinned.
- [`../agents/decider.md`](../agents/decider.md) — confirm procedure references the canonical reversibility encoding.
- [`../agents/loop-reviewer.md`](../agents/loop-reviewer.md) — confirm verdict roster matches the template.
- [`../skills/act/SKILL.md`](../skills/act/SKILL.md) — confirm action-status references.
- [`../skills/review-loop/SKILL.md`](../skills/review-loop/SKILL.md) — confirm closure-outcome routing matches the four canonical values.
- [`../skills/_shared/goal-state.md`](../skills/_shared/goal-state.md) — keep the ownership matrix and enum roster as the single source of truth this clause cites.
- [`../scripts/check-vocabulary.sh`](../scripts/check-vocabulary.sh) — confirm the forbidden-token sweep already lists the synonyms this amendment forbids; extend if new ones are discovered post-acceptance.

## Version bump

- **Current version:** 0.1
- **New version:** 0.2

Additive change — existing artifacts already conform; the amendment locks the contract rather than mutating it. Per [`../memory/constitution.md`](../memory/constitution.md) §"Amendment process", amendments to Article II are load-bearing and warrant a minor-version bump at minimum even when additive.

## Human approval

Required for `status: accepted`. Without these three lines filled in, the amendment is not in force.

- **Approver:** *(stub — example is `status: proposed`, not yet approved)*
- **Approved at:** *(stub)*
- **Signature:** *(stub)*

## See also

- [`../memory/constitution.md`](../memory/constitution.md) — the document being amended.
- [`../templates/lessons-template.md`](../templates/lessons-template.md) — recurring failures captured there often justify an amendment; this proposal's rationale is the kind of pattern a lessons file would surface.
- [`../docs/method.md`](../docs/method.md) §"Naming reference" — the locked vocabulary this clause makes constitutional.
- [`../docs/anti-patterns.md`](../docs/anti-patterns.md) items 1 and 8 — the drift instances that justify the clause.
