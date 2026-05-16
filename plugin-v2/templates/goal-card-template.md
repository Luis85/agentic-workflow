---
title: Goal card — <goal-slug>
folder: plugin-v2/templates
description: One-page summary of a Goal Loop goal. Inspired by Mitchell et al. (Model Cards, 2019). Filled at goal creation and refreshed on amendment.
entry_point: false
---

> Filled at goal-creation by the `set-goal` skill in extended mode; refreshed by [`/goal:amend`](../commands/goal/amend.md). Lives at `goals/<slug>/card.md`. One page. If it grows past two, you are duplicating `goal-state.md` — link instead.

# Goal card — <goal-slug>

One-page summary of what this goal is, what it claims, who it serves, and what it cannot do. Inspired by Mitchell et al., *Model Cards for Model Reporting* (FAT* 2019). Built for the auditor, the new joiner, and the compliance reviewer: the audiences who need the elevator pitch before they need the contract.

The full contract lives in `goal-state.md`; the card never duplicates it. The card answers *"what is this goal actually doing, and who said so?"* — the contract answers *"how is it run?"*. If the two disagree, the contract wins and the card is stale.

## Goal name and slug

- **Name:** <plain-language name — e.g., "Quarterly regulatory monitoring">
- **Slug:** `<kebab-case-slug>` (matches `goals/<slug>/` folder)

## Owner and approver

- **Owner:** <named human accountable for the goal — first.last@org or role + name>
- **Approver (goal gate):** <named human who signed `goal_signed_off: true` — must be a person, not a team>
- **Escalation contact:** <named human reached when the loop blocks; mirrors `escalation_contact` frontmatter in `goal-state.md`>

Roles, not just names. If "Owner" and "Approver" are the same human, say so — single-person accountability is a known risk worth surfacing.

## Purpose

One paragraph. What this goal exists to achieve, and why now. Plain language; no software jargon. An outside reader should be able to repeat back the intent without consulting any other file.

Quote or paraphrase `## Intent` from `goal-state.md`; do not redefine.

## In scope

One paragraph. What the loop will look at, propose action on, and verify against acceptance. Mirrors `## Observe Sources` and the spirit of `## Acceptance Criteria` without restating them line by line.

## Out of scope

One paragraph. Often more important than "In scope". What the loop will explicitly **not** touch — adjacent systems, neighbouring decisions, deferred concerns. If a reviewer reads only one paragraph of this card, make it this one.

## Acceptance criteria summary

One-line per criterion. Full text and falsifiability rationale live in `goal-state.md` `## Acceptance Criteria`; this is the elevator pitch.

1. <criterion 1 — one line, observer-checkable>
2. <criterion 2 — one line, observer-checkable>
3. <criterion 3 — one line, observer-checkable>

Limit to five lines. If you cannot summarise a criterion in one line, the criterion is probably under-specified — sharpen it via [`acceptance-criteria-helper`](../skills/acceptance-criteria-helper/SKILL.md) before signing the card.

## Known limitations

What this goal cannot do; where it will give up; what an observer might mistake it for. At least three items.

- <limitation 1 — e.g., "Cannot detect regulatory changes published outside the declared `eur-lex` and `gov-uk` feeds; blind spots are listed in `sources/`">
- <limitation 2 — e.g., "Does not weight by jurisdiction; a UK and an EU change rank equally">
- <limitation 3 — e.g., "Closes only on `close-met` against criteria 1–3; longer-horizon trends are out of scope until a follow-up goal is opened">

## Risks and mitigations

At least three known risks, each with a one-line mitigation. Cross-link to [`docs/threat-model.md`](../docs/threat-model.md) where applicable.

- **Risk:** <risk 1 — e.g., "Prompt injection through an external feed swaps `intent`"> → **Mitigation:** <one-line — e.g., "Curated feeds + goal-gate re-sign on amend; see [threat 1](../docs/threat-model.md#1-goal-hijack)">
- **Risk:** <risk 2 — e.g., "Observer source goes silent without alarm"> → **Mitigation:** <one-line — e.g., "Per-source datasheet declares freshness SLO; orienter flags stale signals; see `sources/<src-id>.md`">
- **Risk:** <risk 3 — e.g., "Single-human approver bottleneck"> → **Mitigation:** <one-line — e.g., "Escalation contact named above; pause status routes around the bottleneck">

## Dependencies

What this goal needs that is not under its control.

- **Data sources:** <observe sources by id — full datasheets at `sources/<src-id>.md`>
- **Other goals:** <slugs of upstream / sibling goals, if any>
- **External systems:** <APIs, services, vendors the loop reads from or writes to>
- **Humans:** <named approvers, reviewers, subject-matter experts the loop relies on>

A dependency without a named owner is a future block. Resolve before signing the card.

## Reversibility profile

Overall reversibility posture of actions this goal might take. Cite the goal's `act_gate` policy from `goal-state.md` `## Act Gate Policy`.

- **Default `act_gate`:** <`always` | `low-risk-auto` | `never`>
- **Typical action class:** <reversible | mixed | mostly-irreversible>
- **Rollback expectation:** <one line — e.g., "Every irreversible action carries a rollback plan in its action spec, per [Article V](../memory/constitution.md)">

If the loop never takes action (e.g., a pure awareness goal), say so explicitly — `act_gate: never` plus "no irreversible actions" is a valid and important posture.

## Audit trail

Where a reviewer goes to reconstruct what this goal did.

- **State:** `goals/<slug>/goal-state.md` — frontmatter, body sections, and `## History` (append-only).
- **Reviews:** `goals/<slug>/reviews/*.md` — one per iteration, per-criterion verdicts.
- **Decisions:** `goals/<slug>/decisions.md` — appended each iteration, including `## Human Approval` blocks.
- **Actions:** `goals/<slug>/actions/iter-<n>/*.md` — one log per executed action, namespaced by iteration to keep recurring-goal evidence immutable.
- **Trace command:** `/goal:trace <slug> [iter]` reconstructs end-to-end.

## See also

- `goal-state.md` — the contract this card summarises.
- `sources/` — one `observe-source-datasheet` per declared source.
- [`../docs/non-negotiable-guarantees.md`](../docs/non-negotiable-guarantees.md) — the plugin-level promises this card inherits.
- [`../docs/threat-model.md`](../docs/threat-model.md) — the OWASP-aligned threat surface this card's "Risks and mitigations" links into.
- Mitchell et al., *Model Cards for Model Reporting* (FAT* 2019) — the discipline this card is patterned on.
