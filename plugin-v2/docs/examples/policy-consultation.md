---
title: "Example — Policy consultation (non-software)"
description: Worked walkthrough of one Goal Loop iteration on a public-policy consultation. Shows how the same loop drives non-software work.
folder: plugin-v2/docs/examples
entry_point: false
---

# Example — Policy Consultation Walkthrough

> A narrative walkthrough of the Goal Loop driving a **non-software** outcome: a public-policy team synthesising stakeholder feedback into a defensible draft revision. The loop, the gates, the artifacts, and the subagent roles are identical to the [issue-resolution walkthrough](issue-resolution.md). Only the domain changes.

The example is deliberately free of software vocabulary — no repositories, no tests, no deploys. The participants are policy officers, a regulator, members of the public, and a head of policy. Their artifacts are submissions, draft sections, rebuttals, and a record of decision. A worked artifact set lives under [`../../examples/policy-review/`](../../examples/policy-review/).

## Setup

A senior policy officer opens the plugin in the team's working folder and types:

> "We have to turn the v3 consultation feedback into a v4 draft in four weeks. Run a goal loop for it."

The orchestrator invokes the `set-goal` skill, which interviews the officer for intent, constraints, acceptance criteria, mode, and observe sources. The interview produces:

- **Slug.** `policy-review`
- **Intent.** "Synthesise stakeholder feedback on the v3 draft into a defensible v4 revision within 4 weeks."
- **Constraints.** Statutory consultation window already closed — no new submissions accepted; the head of policy must personally sign off the v4 draft; the regulator's named objections must be addressed in writing; the final 1-week comment circulation is non-negotiable.
- **Acceptance criteria.**
  1. Every public submission that arrived before the deadline is logged, categorised, and linked to a body-section change in the v4 draft (or to a rejected-with-rationale record).
  2. Every objection from the named regulator is either accepted into v4 or rebutted in writing, with the rebuttal logged in `record-of-decision.md`.
  3. v4 draft is signed off by the head of policy and circulated for a final 1-week comment window by the deadline.
- **Mode.** `one-shot`, no cadence.
- **Observe sources.**
  - `src-inbox` — the consultation inbox (`type: inbox`).
  - `src-v3-draft` — the v3 draft document under review (`type: document`).
  - `src-qa-log` — the stakeholder Q&A log from public sessions (`type: archive`).
  - `src-regulator-letter` — the regulator's response letter (`type: record`).
- **Act gate.** `always` — every change to v4 is human-approved. No auto-approval, even for editorial fixes.

The head of policy reviews `goal-state.md` and signs off. The orchestrator records the **goal gate** as cleared and recommends `/goal:observe`.

## Iteration 1

### Observe

The orchestrator dispatches one `observer` per source — four observers in parallel, since the goal allows fan-out. Each writes a file under `goals/policy-review/observations/`:

- `2026-04-22T08-30-00--inbox.md` — quotes every submission received before the deadline. Each entry: sender, ISO timestamp, one-sentence position summary, and a verbatim pull-quote of the key claim. Tally: 47 submissions, of which 12 represent industry, 19 community groups, 14 individual citizens, and 2 academic responses.
- `2026-04-22T08-30-00--v3-draft.md` — section-by-section index of the v3 draft. Records section IDs (e.g. `§4.2`), one-line summary per section, and a flag where the section explicitly invited public comment.
- `2026-04-22T08-30-00--qa-log.md` — quotes the questions raised at the three public Q&A sessions, with the policy team's on-the-day responses. Marks where commitments were made to "consider in v4".
- `2026-04-22T08-30-00--regulator-letter.md` — quotes the regulator's letter section by section. The letter raises 6 named objections, numbered R-1 through R-6, each with a paragraph of rationale.

Each observation file lists raw signals only — quotes, counts, identifiers. No interpretation. The orchestrator records each artifact in `goal-state.md`'s iteration log and moves to Orient.

The user sees: four files written, a one-line summary per source, and a prompt to proceed.

### Orient

The orchestrator dispatches one `orienter`. It reads the four observation files and writes `goals/policy-review/orientation.md`. The synthesis includes:

- **Summary.** Of the 47 public submissions, 41 cluster into 5 thematic concerns (cost burden, definitional scope of "small operator", transition timeline, enforcement mechanism, appeals process). 6 are off-topic or duplicates. The regulator's 6 objections map onto the same themes — R-1 and R-2 to scope, R-3 to transition, R-4 and R-5 to enforcement, R-6 to appeals. The Q&A log shows the team has already verbally committed to "revisit scope and transition timeline in v4", which carries reputational risk if v4 contradicts those commitments.
- **Signal map against acceptance criteria.**
  1. Every submission logged and linked to a v4 change — **partial** — 47 submissions logged in observations; none yet linked to v4 changes because v4 does not exist yet.
  2. Every regulator objection accepted or rebutted — **unmet** — 0 of 6 addressed.
  3. Head-of-policy sign-off and 1-week circulation by deadline — **unknown** — depends on v4 production.
- **Contradictions.** One: a submission from Industry Group B (inbox §17) argues against the same scope expansion that Community Coalition C (inbox §29) argues for. The contradiction must be resolved in v4 with an explicit rationale.
- **Open questions.** None of the public submissions explicitly addressed the appeals process, yet R-6 (regulator) flags it as a gap. Is the gap a v3 oversight or a v4 deferral?
- **Recommended areas for decision.** Produce a categorised submissions register, produce point-by-point rebuttals/acceptances for the 6 regulator objections, draft the v4 sections most affected (§4 scope, §6 transition, §8 enforcement, §9 appeals), then circulate.

The orchestrator updates `goal-state.md` to `current_phase: decide` and dispatches the `decider`.

### Decide

The `decider` reads orientation, prior decisions (none), and the goal. It writes a decision-set block appended to `goals/policy-review/decisions.md` containing four ranked proposals:

1. **d-1** — Build the submissions register: one row per submission, linking each to one of the 5 themes and to a target v4 section.
2. **d-2** — Draft rebuttals/acceptances for the 6 regulator objections in `record-of-decision.md`, one paragraph each.
3. **d-3** — Draft v4 §4, §6, §8, and §9 with the changes implied by the register and the regulator response.
4. **d-4** — Circulate v4 draft + supporting register + record of decision to the head of policy for sign-off, then open the 1-week comment window.

Each row carries `impact`, `confidence`, `cost`, `reversible`, `dependencies`, and `gate`. All four are gated as `human` because the act-gate policy is `always`. The decider recommends approving d-1 and d-2 immediately (foundational work) and deferring d-3 and d-4 to a follow-up iteration once the foundations exist.

The block is the **act gate** — the orchestrator stops and asks the head of policy.

### Act gate

The head of policy reads `decisions.md`. They approve d-1 and d-2 unchanged, defer d-3 and d-4 to iteration 2, and add one explicit edit: the rebuttal to R-6 (appeals) must reference the Q&A log's silence as evidence that the appeals process was insufficiently consulted on, and propose a supplementary mini-consultation.

The orchestrator records the approval against the decision-set id in `goal-state.md`, captures the head-of-policy edit on R-6, and dispatches the `actor`.

### Act

Two actors run, one per approved action:

- `goals/policy-review/actions/iter-1/d-1.md` — produces `submissions-register.md` with 47 rows, each carrying source observation index, theme tag, target v4 section, and a one-line disposition. Records the methodology used to cluster (manual review against the 5 themes named in orientation). Lists the 6 off-topic submissions separately with a one-line "out of scope" rationale.
- `goals/policy-review/actions/iter-1/d-2.md` — produces `record-of-decision.md` with 6 sections, one per regulator objection. Each section quotes the objection verbatim, states the disposition (`accept` / `partially-accept` / `rebut`), and gives the rationale. R-6 includes the head-of-policy's mini-consultation proposal.

Each action file copies the approved action verbatim, lists executed steps with timestamps, links the produced artifacts, and sets `status: done`. The actor on d-2 explicitly notes the head-of-policy edit on R-6 in the action log's "Approved edits applied" section.

The user sees: two completed action files, two new artifact files (`submissions-register.md`, `record-of-decision.md`), and a prompt to review.

### Review

The `loop-reviewer` reads all iteration-1 artifacts and writes `goals/policy-review/reviews/2026-04-22T10-00-00.md`:

- **Acceptance check.**
  1. Every submission logged and linked to a v4 change — **partial** — all 47 logged and categorised; not yet linked to v4 changes (v4 does not yet exist).
  2. Every regulator objection accepted or rebutted in writing — **partial** — 6 of 6 dispositions drafted in `record-of-decision.md`; head-of-policy edit applied; final sign-off pending.
  3. Head-of-policy sign-off + 1-week circulation — **unmet** — v4 not drafted yet.
- **Outcome.** `continue` — foundations laid; iteration 2 produces the v4 draft and the final circulation.
- **Next steps.** Re-observe only the freshly-produced register and record of decision (the public inbox is closed; the v3 draft is stable). Decide d-3 and d-4 in iteration 2.

The orchestrator updates `goal-state.md` to `current_phase: observe`, increments `iteration` to 2, and pauses for the user.

## What the user typed, in total

Across the four-week loop, the head of policy and the senior officer between them typed roughly seven prompts:

1. The initial goal statement.
2. Sign-off on `goal-state.md` (the goal gate).
3. "Run the next phase" or "drive the full iteration" — the orchestrator gates at Act regardless.
4. Approval of the iteration-1 decision set, with one explicit edit on R-6 (the act gate).
5. Approval of the iteration-2 decision set covering d-3 and d-4.
6. Confirmation that the v4 draft circulation completed by the deadline (the close-met gate is implicit in iteration 2's review).
7. Sign-off on closure.

Everything else — the submissions register, the record of decision, the v4 section drafts, the reviews — was produced by subagents. The humans reviewed, edited at gates, and signed off.

## Why this example matters

The Goal Loop is **domain-agnostic**. The same five phase agents (`observer`, `orienter`, `decider`, `actor`, `loop-reviewer`), the same two human gates (goal, act), the same `goals/<slug>/` state layout, and the same review verdicts drive a public-policy consultation as drive a wiki redirect fix. No software vocabulary is needed. If your work has signals to gather, an outcome to drive toward, and irreversible steps that need human approval, the loop fits.

## Files referenced

- [`../method.md`](../method.md) — the canonical loop definition.
- [`../usage-patterns.md`](../usage-patterns.md) — picking the right pattern.
- [`issue-resolution.md`](issue-resolution.md) — the software-domain twin of this walkthrough.
- [`../../examples/policy-review/`](../../examples/policy-review/) — the worked artifact set for this example.
