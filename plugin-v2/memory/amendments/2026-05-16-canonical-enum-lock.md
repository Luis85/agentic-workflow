---
title: Amendment — Canonical enum lock
article_touched: "Article II — Phase Isolation; Article VIII — Transparency"
proposed_at: 2026-05-16T12:00:00Z
proposed_by: maintainer
status: accepted
---

> This template is the artifact required by [`../constitution.md`](../constitution.md) §"Amendment process". An amendment without a filled instance of this template is not valid — the constitution may not be edited silently.

# Constitution Amendment — Canonical enum lock

One proposal, one file. Lives alongside the constitution and is referenced from the amendment log when accepted.

## Current text

From [`../constitution.md`](../constitution.md) Article II §3 and Article VIII §1.

```
## Article II — Phase Isolation

Each phase has one purpose and one writer. Cross-phase shortcuts are forbidden.

Observe ≠ Orient ≠ Decide ≠ Act ≠ Review

1. The `observer` writes only observations. The `orienter` writes only `orientation.md`. The `decider` writes only decisions and action specs. The `actor` writes only action logs. The `loop-reviewer` writes only reviews.
2. Only the `goal-orchestrator` writes `goal-state.md`.
3. No agent may edit another agent's artifacts. Disagreements are surfaced through the next phase, not by rewriting upstream output.

## Article VIII — Transparency

1. Every decision and every action is logged. The trail must reconstruct the reasoning end-to-end: observation → orientation → decision → approval → execution → verification.
```

## Proposed text

```
## Article II — Phase Isolation

Each phase has one purpose and one writer. Cross-phase shortcuts are forbidden.

Observe ≠ Orient ≠ Decide ≠ Act ≠ Review

1. The `observer` writes only observations. The `orienter` writes only `orientation.md`. The `decider` writes only decisions and action specs. The `actor` writes only action logs. The `loop-reviewer` writes only reviews.
2. Only the `goal-orchestrator` writes `goal-state.md`.
3. No agent may edit another agent's artifacts. Disagreements are surfaced through the next phase, not by rewriting upstream output.
4. The orchestrator and phase agents respect canonical enums for `status` (`draft | active | paused | blocked | done | cancelled`), `current_phase` (`scope | observe | orient | decide | act | review | closed`), action-log `status` (`done | partial | stopped | blocked | failed`), per-criterion `verdict` (`met | partial | unmet | blocked`), History-row `outcome` (`continue | close-met | close-abandon | amend`), and decision `reversible` (`Y | N`). Drift from these values is a contract defect, not a stylistic preference.

## Article VIII — Transparency

1. Every decision and every action is logged. The trail must reconstruct the reasoning end-to-end: observation → orientation → decision → approval → execution → verification. Logged values use the canonical enums fixed in Article II §4; readers and downstream consumers may rely on those enums as a stable contract.
```

## Rationale

Why the change is needed. What failure mode prompted it.

- During plugin-v2 development, twelve or more Codex P1/P2 review rounds caught the same drift family: an authored skill or template invented its own roster for closure-row outcomes, for reversibility encoding (boolean instead of single-character), for the pre-iteration `current_phase` value, or for ghost frontmatter fields on `goal-state.md`. The exact non-canonical tokens are catalogued in [`../../docs/anti-patterns.md`](../../docs/anti-patterns.md) (entries 1, 2, and 8) and enumerated in [`../../scripts/check-vocabulary.sh`](../../scripts/check-vocabulary.sh) — not repeated here so this amendment record stays out of the forbidden-token sweep. Each drift looked locally reasonable; each broke downstream consumers (`loop-reviewer`, `trace-loop`, Dataview queries, adapter readers) silently.
- The current Article II §1–3 wording reaches the *who-writes-what* axis but not the *which-values-are-legal* axis. A phase agent can be perfectly Article-II compliant on writer identity while emitting non-canonical enum values that any other reader treats as an unknown literal. Interpretation alone cannot close this gap — the enums are not implied by "one writer per phase".
- The amendment formalises what [`../../scripts/check-vocabulary.sh`](../../scripts/check-vocabulary.sh) already enforces and what [`../../docs/anti-patterns.md`](../../docs/anti-patterns.md) entries 1, 2, and 8 already document. The constitutional lock makes the script's job legible — the check is a contract enforcer, not a stylistic preference, and adopters who fork the plugin inherit the contract rather than only the script.
- This wording (rather than a broader "enums are locked" sentence) names each enum explicitly so reviewers and downstream tools have a single citable list. Article VIII §1 picks up the same list to ground the audit-trail's machine-readability claim — a typed trace export (`/goal:export-trace`) is only meaningful if the enums it exports are constitution-bound.

## Affected templates / agents / skills

The amendment formalises constraints that already live in code and prose; affected files require no immediate edit if they already comply, but they are tagged here so a future drift in any of them is read as a constitution-touching change:

- `templates/action-log-template.md` — `status` enum already correct (`done | partial | stopped | blocked | failed`); locked.
- `templates/decision-template.md` — `reversible` already `Y | N`; locked.
- `templates/review-template.md` — `outcome` enum (`continue | close-met | close-abandon | amend`) and per-criterion `verdict` (`met | partial | unmet | blocked`) both already correct; locked.
- `templates/orientation-template.md` — body sections cite observations using the canonical link form; no enum change but the document's frontmatter falls under Article II §4.
- `agents/actor.md` — emits action-log `status`; bound to the canonical enum.
- `agents/decider.md` — emits decision `reversible`; bound to the canonical enum.
- `agents/loop-reviewer.md` — emits review `outcome` and per-criterion `verdict`; bound to the canonical enums.
- `skills/decide/SKILL.md` — verifies `reversible`, `rationale`, `confidence` before the act gate opens; the verification list is now constitution-grounded.
- `skills/act/SKILL.md` — writes the action-log `status`; bound to the canonical enum.
- `skills/review-loop/SKILL.md` — returns one of the four canonical `outcome` values; bound by Article II §4.
- `scripts/check-vocabulary.sh` — the forbidden-token sweep is now the constitution's enforcement arm; any future enum addition must add a corresponding pattern (or removal) here.
- `docs/anti-patterns.md` — entries 1 (Enum drift on closure outcome), 2 (Ghost frontmatter fields), and 8 (Boolean reversibility) cite this amendment as their constitutional basis.

## Version bump

- **Current version:** 0.1
- **New version:** 0.2

Article II is one of the load-bearing articles (Articles I–III). Amendments to it warrant a minor-version bump at minimum per the constitution's amendment process. This change is additive (a new §4; no wording change to §1–3) and therefore the smallest minor bump that the rule allows.

## Human approval

- **Approver:** maintainer
- **Approved at:** 2026-05-16T12:00:00Z
- **Signature:** Approved as written. The enum list is the canonical roster as of 2026-05-16; future enum additions require their own amendment.

## See also

- [`../constitution.md`](../constitution.md) — the document being amended.
- [`../../templates/lessons-template.md`](../../templates/lessons-template.md) — recurring failures captured here often justify an amendment; the enum-drift family was logged across multiple lessons before this amendment was drafted.
- [`../../docs/method.md`](../../docs/method.md) §"Naming reference (locked vocabulary)" — the parallel name lock for concepts; this amendment is the enum-value parallel.
- [`../../docs/anti-patterns.md`](../../docs/anti-patterns.md) — tactical catalogue; entries 1, 2, and 8 ground this amendment in real drift.
- [`../../scripts/check-vocabulary.sh`](../../scripts/check-vocabulary.sh) — the machine-checkable enforcement of this amendment.
- [`../../skills/_shared/goal-state.md`](../../skills/_shared/goal-state.md) — the schema and ownership matrix the enums populate.
