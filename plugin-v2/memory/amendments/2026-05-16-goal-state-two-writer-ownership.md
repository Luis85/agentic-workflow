---
title: Clarify goal-state.md ownership — two-writer split (set-goal + goal-orchestrator)
article_touched: Article II — Phase Isolation
proposed_at: 2026-05-16T17:00:00Z
proposed_by: maintainer
status: accepted
---

> This template is the artifact required by [`memory/constitution.md`](../constitution.md) §"Amendment process". An amendment without a filled instance of this template is not valid — the constitution may not be edited silently.

# Constitution Amendment — Clarify goal-state.md ownership

One proposal, one file. Documents the wording drift between Article II §2 and the shipped ownership matrix at `skills/_shared/goal-state.md`. Article II §2 reads as if a single agent owns `goal-state.md`; the shipped contract has been two-writer since wave-5.

## Current text

From `memory/constitution.md` Article II §2 (verbatim):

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

The phrase **"Only the `goal-orchestrator` writes `goal-state.md`"** is the load-bearing claim that conflicts with the implementation.

## Proposed text

```
## Article II — Phase Isolation

Each phase has one purpose and one writer. Cross-phase shortcuts are forbidden.

```
Observe ≠ Orient ≠ Decide ≠ Act ≠ Review
```

1. The `observer` writes only observations. The `orienter` writes only `orientation.md`. The `decider` writes only decisions and action specs. The `actor` writes only action logs. The `loop-reviewer` writes only reviews.
2. `goal-state.md` has two writers, split by section: the `set-goal` skill writes the body sections at creation and during amend mode (Intent, Constraints, Acceptance Criteria, Mode & Cadence, Observe Sources, Act Gate Policy); the `goal-orchestrator` subagent writes the frontmatter transitions (`status`, `current_phase`, `iteration`, `updated_at`, `goal_signed_off`, `last_review`) and the `## History` table. Phase agents (`observer`, `orienter`, `decider`, `actor`, `loop-reviewer`) read this file but never write it. The full mapping lives in [`../../skills/_shared/goal-state.md`](../../skills/_shared/goal-state.md) §"Ownership matrix".
3. No agent may edit another agent's artifacts. Disagreements are surfaced through the next phase, not by rewriting upstream output.
4. **Canonical enum lock.** Phase agents and the orchestrator respect canonical enums for `status`, `current_phase`, action-log `status`, per-criterion `verdict`, loop-closure `outcome`, and `reversible`. Drift from these values is treated as a contract defect, not stylistic preference. (Codified by the 2026-05-16 canonical-enum-lock amendment.)
```

The diff:
- §2 §2 expands from one line ("Only the `goal-orchestrator` writes `goal-state.md`") to a precise two-writer statement that matches the ownership matrix.
- §2 retains §4 (canonical enum lock) from the prior amendment so the article reads coherently.

## Rationale

Article II §2's wording predates the `set-goal` skill's shipped ownership of body-section writes. The wording was internally self-consistent at the time of v0.1 (Foundation) but became drift when wave-5 codified `set-goal` as the body-section writer (and the matrix at `skills/_shared/goal-state.md` §"Ownership matrix" documented the split). Codex caught the drift on commit `258d158` (P2 on `templates/goal-state-template.md` line 43); the template was updated in `e7b3ea0` to match the matrix, but the constitution wording itself was deferred to this amendment so the change flows through the documented amendment process rather than as silent drift.

The two-writer split is **not** a phase-isolation violation. `set-goal` is intake-shaped (it produces the goal contract before any phase runs) and never touches `goal-state.md` during a phase. `goal-orchestrator` is the conductor (sequences phases, records transitions) and never authors body content. They occupy disjoint roles in the lifecycle; the file format simply colocates their outputs because the body and the frontmatter+History describe the same goal.

The amendment makes the ownership precise without changing any shipped behavior: every implementation already follows the two-writer model.

## Affected templates / agents / skills

- `templates/goal-state-template.md` — already updated in `e7b3ea0` to cite the matrix; this amendment ratifies that update.
- `agents/goal-orchestrator.md` — already scoped to frontmatter + `## History`; no change.
- `skills/set-goal/SKILL.md` — already the body-section writer; no change.
- `skills/_shared/goal-state.md` — already documents the two-writer matrix; no change.
- `docs/domain-model.md` — already documents the two-writer ownership; no change.
- `docs/non-negotiable-guarantees.md` Guarantee 3 — cites Article II §1-3; will continue to apply (the two-writer matrix is itself a phase-isolation invariant: the orchestrator never writes body sections, `set-goal` never writes frontmatter transitions).

No agent, skill, or template requires functional change. The amendment ratifies the shipped contract.

## Version bump

`0.1 → 0.2` (additive clarification to a load-bearing Article I-III article — same minor-bump rule the prior canonical-enum-lock amendment used; both amendments accumulate into the v0.2 release of the constitution).

## Human approval

- **Approver:** maintainer
- **Approved at:** 2026-05-16T17:00:00Z
- **Signature:** _Acceptance recorded in the commit landing this file. The constitution version bump in `memory/constitution.md` itself lands in a follow-up commit once both 2026-05-16 amendments are accumulated._
