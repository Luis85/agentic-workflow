---
goal_slug: policy-review
iteration: 1
observer_id: observer-src-regulator-letter
source_id: src-regulator-letter
started_at: 2026-04-22T08:30:00Z
ended_at: 2026-04-22T08:40:00Z
example: true
tags:
  - goal-loop/artifact/observation
  - goal-loop/iteration/1
  - goal-loop/source/src-regulator-letter
---

# Observation — policy-review / iter 1 / src-regulator-letter

> [!warning] Example only — do not consume
> Worked observation referenced from the policy-consultation narrative. Do not point a live orchestrator at this file.

Raw signals only. No interpretation. The `orienter` synthesises across observations; this file feeds it.

## Source

- **id:** src-regulator-letter
- **type:** record
- **target:** `correspondence/regulator/2026-04-15-response-letter.pdf`
- **scan window:** snapshot at 2026-04-22T08:30:00Z (letter dated 2026-04-15, received 2026-04-16)

## Signals

Each line: one numbered objection (R-1 through R-6) lifted verbatim from the regulator's letter, plus letter-level metadata.

1. 2026-04-22T08:30:25Z — Objection R-1 (letter §2, page 1): "The proposed scope at §2.7 is too narrow. We recommend the small-operator definition be revised upward to cover operators with turnover up to £150,000, with an explicit clause covering sole traders below that ceiling."
2. 2026-04-22T08:30:48Z — Objection R-2 (letter §2, page 2): "The undefined 'turnover' in §2.7 introduces ambiguity that will be exploited at the margin. We recommend the v4 draft define 'turnover' explicitly by reference to the accounting standard already used by the regulator's reporting regime."
3. 2026-04-22T08:31:12Z — Objection R-3 (letter §3, page 2): "The single 12-month transition window in §6 is operationally unworkable for clauses (b), (e), and (h). We recommend a tiered transition — 12 months for clauses (a), (c), (d), (f), (g), (i)–(l), and 24 months for clauses (b), (e), (h)."
4. 2026-04-22T08:31:34Z — Objection R-4 (letter §4, page 3): "The enforcement tiers in §8 lack a mediation step between notice and fine. We recommend inserting a statutory mediation tier and clarifying that suspension applies only on wilful or persistent breach."
5. 2026-04-22T08:31:58Z — Objection R-5 (letter §4, page 4): "The enforcement scheme lacks any provision for transparency. We recommend §8 require publication of notices of breach (subject to redaction for commercially sensitive information)."
6. 2026-04-22T08:32:23Z — Objection R-6 (letter §5, page 4): "The appeals process at §9 was not flagged for consultation in v3. We recommend the v4 draft either (a) include a supplementary mini-consultation on §9 before final circulation or (b) explicitly justify the absence of public consultation on the appeals process in the record of decision."
7. 2026-04-22T08:32:45Z — Letter signature block: "[Regulator's Director of Policy], dated 2026-04-15."
8. 2026-04-22T08:32:57Z — Letter cover paragraph (page 1): "We thank the team for the v3 draft and submit the following six named objections under the consultation response protocol. Each objection is numbered for clarity and ease of reference in the record of decision."
9. 2026-04-22T08:33:12Z — Letter closing paragraph (page 5): "The regulator will treat the record of decision as the canonical evidence of v3-to-v4 changes and reserves the right to publish its own commentary if any of R-1 to R-6 are rebutted without rationale."
10. 2026-04-22T08:33:28Z — Document metadata: PDF, 5 pages, signed digitally on 2026-04-15T11:14:00Z; SHA of file: `7b1d3c5`; not amended since.

## Noise Excluded

- The letter's opening pleasantries and the closing protocol footer — formal, not substantive.
- An annex listing the regulator's standing-order references — administrative.

## Anomalies

- R-1 (scope widening) and R-3 (tiered transition) explicitly track the same themes raised by submissions in `src-inbox` — but R-1 lands on the *opposite* side of the contradiction between submissions 006/029 (widen) and 017 (do not widen). The regulator backs the widening position.
- R-6 (appeals consultation gap) flags an issue that only 3 of 47 public submissions touched. The regulator treats the public-comment silence as evidence of a v3 consultation gap, not as evidence of public agreement.

## Open Questions

- Does the regulator's preference for option (a) under R-6 (supplementary mini-consultation) carry weight beyond the recommendation, or is it advisory? The letter does not say.
- The regulator threatens its own commentary in the closing paragraph if rebuttals lack rationale (signal 9). Is this a procedural escalation route the v4 drafters must plan around?
