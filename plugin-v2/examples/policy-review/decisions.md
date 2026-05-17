---
title: "EXAMPLE — Decisions — policy-review"
description: "EXAMPLE — do not consume. Worked decision log for the policy-consultation narrative."
example: true
goal_slug: policy-review
---

# Decisions — policy-review

> [!warning] Example only — do not consume
> Worked example referenced from [`../../docs/examples/policy-consultation.md`](../../docs/examples/policy-consultation.md). Do not point a live orchestrator at this file.

Appended log of decision sets. Each block represents one iteration's proposed actions. Never edit prior blocks; supersede with a new block and cross-reference.

## Decision set — iter 1 — 2026-04-22T09:45:00Z

- **id:** ds-iter1-2026-04-22T09-45-00
- **iteration:** 1
- **proposed_at:** 2026-04-22T09:45:00Z

### Proposals

| id | action | rationale | impact | confidence | cost | reversible | dependencies | gate |
|---|---|---|---|---|---|---|---|---|
| d-1 | Build `submissions-register.md` with one row per public submission; link each row to one of the five themes from `orientation §Summary` and a target v4 section. List the 6 noise-excluded entries separately with one-line "out of scope" rationale. | because `orientation §Signal-Map #1` shows 47 submissions logged but unlinked, and criterion #1 requires a per-submission link to v4; the register is the foundational artifact that all later v4 changes cite | H | H | M | Y | none | human |
| d-2 | Draft `record-of-decision.md` with six sections — one per regulator objection R-1…R-6 — each carrying a verbatim quote, disposition (`accept` / `partially-accept` / `rebut`), and rationale. Cross-reference the relevant theme cluster from the register. | because `orientation §Signal-Map #2` shows 0 of 6 regulator objections addressed and criterion #2 requires written disposition for each; the record is also the audit artifact at sign-off | H | H | M | Y | d-1 (R-1…R-5 cite theme clusters from the register) | human |
| d-3 | Draft v4 §4 (scope), §6 (transition), §8 (enforcement), and §9 (appeals) — the four sections that absorb the bulk of the input. Each draft section references the submissions register and the record of decision by row / section id. | because the register and the record of decision are inputs to the v4 sections themselves; drafting v4 before the foundations would produce unjustified text | H | M | H | Y (drafts can be revised before circulation) | d-1, d-2 | human |
| d-4 | Circulate the v4 draft + register + record of decision to the head of policy for sign-off, then open the 1-week comment window. | because criterion #3 requires sign-off and circulation by the deadline; this is the final, irreversible step | H | H | M | N (circulation is irreversible once sent) | d-1, d-2, d-3, head-of-policy availability | human |

### Recommendation

Approve **d-1 and d-2 now**. They are foundational, mutually reinforcing (d-2 cites the register), and produce the evidence the head of policy needs to evaluate d-3 and d-4. **Defer d-3 and d-4 to iteration 2** — drafting v4 sections before the foundations are reviewed risks rework, and d-4 is irreversible once executed.

### Alternatives Considered

- **Approve all four as a set.** Rejected — d-3 depends on d-1 and d-2 outputs, which do not yet exist. A combined approval would push the drafter into speculation.
- **Defer d-2 to iteration 2 alongside the v4 drafts.** Rejected — the regulator objections need disposition independent of v4 wording; resolving them first reduces v4 drafting risk.
- **Skip the formal register and link submissions directly inside v4 footnotes.** Rejected — criterion #1 requires the register to exist as a logged, categorised artifact; embedded footnotes would not satisfy the audit trail.

### Risks

- **Industry vs. Community scope contradiction.** `orientation §Contradictions` flags Industry Group B vs. Community Coalition C on scope. d-1 captures both rows; d-2 must take a documented position on R-1 / R-2 and the record-of-decision rationale must be defensible to both audiences.
- **R-6 (appeals) consultation gap.** Only 3 of 47 submissions addressed appeals. Disposition must acknowledge the gap rather than rebut from silence. Mitigation: head-of-policy edit applied at the act gate (see below).
- **Head-of-policy availability for d-4 sign-off.** Identified in `orientation §What's At Risk`. Mitigation: confirm calendar window now; flag as a blocker in iteration 2 if uncertain.

### Human Approval

- [x] Approved as recommended, with edits below
- [ ] Approved with exclusions: _(n/a)_
- [x] Approved with edits — see note
- [ ] Rejected — rationale: _(n/a)_
- [x] Defer d-3 and d-4 to iteration 2

**Approver:** head of policy
**Approved at:** 2026-04-22T09:48:00Z
**Approved ids:** d-1, d-2
**Deferred ids:** d-3, d-4 — to iteration 2 after register and record of decision are reviewed
**Edits applied:**
- d-2, R-6 disposition — the rebuttal to R-6 (appeals) must explicitly cite the Q&A log's silence as evidence that the appeals process was *insufficiently consulted on*, and must propose a supplementary mini-consultation on §9 before final circulation. Disposition for R-6 is therefore `partially-accept` rather than `rebut`.
