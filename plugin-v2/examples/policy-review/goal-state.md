---
title: "EXAMPLE — Goal State — policy-review"
description: "EXAMPLE — do not consume. Worked goal-state.md for the policy-consultation narrative in docs/examples/policy-consultation.md."
example: true
slug: policy-review
aliases:
  - "Synthesise stakeholder feedback on the v3 draft into a defensible v4 revision within 4 weeks."
intent: "Synthesise stakeholder feedback on the v3 draft into a defensible v4 revision within 4 weeks."
constraints:
  - Statutory consultation window has closed; no new submissions accepted.
  - Head of policy must personally sign off the v4 draft.
  - Every named objection from the regulator must be addressed in writing.
  - The final 1-week comment circulation window must complete by the 4-week deadline.
acceptance_criteria:
  - Every public submission that arrived before the deadline is logged, categorised, and linked to a body-section change in the v4 draft (or to a rejected-with-rationale record).
  - Every objection from the named regulator is either accepted into v4 or rebutted in writing, with the rebuttal logged in record-of-decision.md.
  - v4 draft is signed off by the head of policy and circulated for a final 1-week comment window by the deadline.
mode: one-shot
cadence: null
observe_sources:
  - id: src-inbox
    type: inbox
    target: "consultation@example.gov — v3 submissions folder, snapshot at deadline"
  - id: src-v3-draft
    type: document
    target: "policy/v3-draft.md"
  - id: src-qa-log
    type: archive
    target: "consultation/qa-sessions/2026-Q1/"
  - id: src-regulator-letter
    type: record
    target: "correspondence/regulator/2026-04-15-response-letter.pdf"
act_gate: always
status: active
current_phase: review
iteration: 1
goal_signed_off: true
escalation_contact: head of policy
parallel_observe: true
parallel_act: false
last_review: reviews/2026-04-22T10-00-00.md
created_at: 2026-04-15T09:00:00Z
updated_at: 2026-04-22T10:00:00Z
tags:
  - goal-loop/artifact/goal-state
  - goal-loop/status/active
  - goal-loop/phase/review
---

# Goal — policy-review

> [!warning] Example only — do not consume
> This file is a worked example referenced from [`../../docs/examples/policy-consultation.md`](../../docs/examples/policy-consultation.md). Do not point a live orchestrator at this file.

Canonical state for this goal. Owned by `goal-orchestrator`. Other agents read; only the orchestrator writes here.

## Intent

The public consultation on policy v3 has closed. The team must synthesise the 47 public submissions, the regulator's 6 named objections, and the verbatim transcripts of the public Q&A sessions into a defensible v4 revision. The v4 draft must clear head-of-policy sign-off and a 1-week final-circulation comment window within four weeks of the consultation deadline. Outcome is a published, defensible v4.

## Constraints

- Statutory consultation window has closed; no new submissions accepted.
- Head of policy must personally sign off the v4 draft.
- Every named objection from the regulator must be addressed in writing.
- The final 1-week comment circulation window must complete by the 4-week deadline.

## Acceptance Criteria

Each item must be falsifiable — an outside observer can verify met or unmet.

1. Every public submission that arrived before the deadline is logged, categorised, and linked to a body-section change in the v4 draft (or to a rejected-with-rationale record).
2. Every objection from the named regulator is either accepted into v4 or rebutted in writing, with the rebuttal logged in `record-of-decision.md`.
3. v4 draft is signed off by the head of policy and circulated for a final 1-week comment window by the deadline.

## Mode & Cadence

- **Mode:** one-shot
- **Cadence:** null
- **Stop condition:** all three acceptance criteria met, or the goal is explicitly abandoned with rationale recorded.

## Observe Sources

| id | type | target | notes |
|---|---|---|---|
| src-inbox | inbox | `consultation@example.gov` — v3 submissions folder, snapshot at deadline | 47 submissions in-window; 0 expected after the close. |
| src-v3-draft | document | `policy/v3-draft.md` | Stable; will be referenced section-by-section. |
| src-qa-log | archive | `consultation/qa-sessions/2026-Q1/` | Three sessions; verbal commitments recorded. |
| src-regulator-letter | record | `correspondence/regulator/2026-04-15-response-letter.pdf` | 6 named objections (R-1 through R-6). |

## Act Gate Policy

- **Default gate:** always
- **Reversible actions:** human-approve — even editorial changes to v4 are reviewed.
- **Irreversible actions:** human-approve (non-negotiable).
- **Escalation contact:** head of policy.

## Health

- **Iteration count:** 0 of 25 (default `max_iterations`)
- **Consecutive rejects:** 0 of 3 (default `max_consecutive_rejects`)
- **Failed acts (lifetime):** 0 of 5 (default `max_failed_acts`)
- **Hard-stop status:** healthy

## History

| iteration | phase | started_at | ended_at | outcome | artifact |
|---|---|---|---|---|---|
| 1 | observe | 2026-04-22T08:30:00Z | 2026-04-22T09:00:00Z | observations captured across 4 sources | [observations/2026-04-22T08-30-00--consultation-inbox.md](observations/2026-04-22T08-30-00--consultation-inbox.md), [observations/2026-04-22T08-30-00--draft-document.md](observations/2026-04-22T08-30-00--draft-document.md), [observations/2026-04-22T08-30-00--qna-archive.md](observations/2026-04-22T08-30-00--qna-archive.md), [observations/2026-04-22T08-30-00--regulator-letter.md](observations/2026-04-22T08-30-00--regulator-letter.md) |
| 1 | orient | 2026-04-22T09:00:00Z | 2026-04-22T09:20:00Z | orientation refreshed | orientation.md |
| 1 | decide | 2026-04-22T09:20:00Z | 2026-04-22T09:45:00Z | 4-item decision set proposed; head-of-policy approved d-1 and d-2, deferred d-3 and d-4 | decisions.md#ds-iter1-2026-04-22T09-45-00 |
| 1 | act | 2026-04-22T09:45:00Z | 2026-04-22T09:55:00Z | 2 actions executed; submissions-register.md and record-of-decision.md produced | [actions/iter-1/d-1.md](actions/iter-1/d-1.md), [actions/iter-1/d-2.md](actions/iter-1/d-2.md) |
| 1 | review | 2026-04-22T09:55:00Z | 2026-04-22T10:00:00Z | continue | reviews/2026-04-22T10-00-00.md |
| 2 | observe | _(scheduled)_ | _(scheduled)_ | _pending — re-observe register + record-of-decision; produce v4 draft_ | _pending_ |

The iteration-1 decision set `ds-iter1-2026-04-22T09-45-00` was approved by the head of policy at `2026-04-22T09:48:00Z` for actions d-1 and d-2, with one explicit edit on the R-6 disposition recorded in `decisions.md`'s `## Human Approval` section.
