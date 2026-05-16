---
title: "Example: Release Readiness Walkthrough"
description: End-to-end narrative of using the goal-loop plugin for the release-readiness checklist pattern.
---

# Example — Release Readiness Walkthrough

> A narrative walkthrough of the release-readiness pattern (see [`../usage-patterns.md`](../usage-patterns.md#4-release-readiness-checklist-gated)). The example is intentionally generic: confirming v1.4.0 of an unspecified product is ready to publish. Software framing is illustrative — the same flow works for a policy publication, a journal-issue lock, or any "we are about to publish; is every precondition green?" decision.

A worked artifact set for this example lives under [`../../examples/release-readiness/`](../../examples/release-readiness/).

## Setup

The user starts the conversation with:

> "We are scheduled to ship v1.4.0 on Friday. I want a goal loop that confirms every precondition is green before we cut the release."

The orchestrator calls the `set-goal` skill. The interview produces:

- **Slug.** `release-v1-4-readiness`
- **Intent.** "Confirm v1.4.0 is ready to publish — tests green, changelog complete, sign-offs collected, rollback documented."
- **Constraints.** Release date is fixed at Friday 2026-03-13. Tests must be green on the release branch. Every changelog entry must trace to a merged PR. Two named sign-offs are required: engineering lead and product lead. A rollback runbook entry must exist for this version.
- **Acceptance criteria.**
  1. CI is green on the release branch `release/v1.4.0`, with all required jobs passing, captured as a frozen status link.
  2. `CHANGELOG.md` has a complete `## v1.4.0` section, every entry tied to a merged PR id, and the unreleased section is empty for items now in scope of v1.4.0.
  3. Sign-offs are recorded for engineering lead and product lead in the release record, with timestamps and attribution.
  4. Rollback runbook entry `R-v1.4.0` exists and names the operator, the rollback target, and the verification command.
- **Mode.** `one-shot`. The loop runs once when invoked and closes when every checklist item is green (or when the release is explicitly abandoned).
- **Cadence.** `null` — triggered on demand.
- **Observe sources.** CI status feed, repo status (open PRs, branch protections, version tags), `CHANGELOG.md`, sign-off ledger, draft release notes.
- **Act gate.** `always` — the release itself is irreversible; every intermediate change ships through human approval.
- **Escalation.** Release captain (the engineering lead in their secondary role).

The user signs `goal-state.md`. The orchestrator records the goal gate and recommends `/goal:observe`.

## Iteration 1

### Observe

The orchestrator dispatches three observers in parallel (release-readiness loops are I/O-light; three observers cover the scope):

- `observations/2026-03-12T09-00-00--ci-status.md` — CI pipeline state on `release/v1.4.0`: 17 required jobs, 16 green, 1 amber (the `cross-platform-integration` job is flaky and has retried twice).
- `observations/2026-03-12T09-00-00--changelog.md` — `CHANGELOG.md` state: `## v1.4.0` section exists with 11 entries; 2 entries lack a trailing PR id; the `## Unreleased` section still lists 3 items that are merged into the release branch.
- `observations/2026-03-12T09-00-00--open-issues.md` — repo status: 4 PRs open against `release/v1.4.0`, of which 2 are labelled `release-blocker`, 2 are `nice-to-have`; release captain has not posted a sign-off and product-lead has not been pinged yet; rollback runbook `R-v1.4.0` is missing — the closest entry is `R-v1.3.x` from last quarter.

Each observation file lists signals only. No interpretation. The orchestrator notes the artifacts in `goal-state.md` and moves on.

### Orient

The `orienter` synthesises across the three observation files and writes `orientation.md`. The synthesis includes:

- **Summary.** The release branch is mostly ready: 16-of-17 CI jobs are green, 11 changelog entries land in v1.4.0 with 2 needing PR id back-fill, 2 release-blocker PRs remain open, 0 sign-offs collected, rollback runbook missing.
- **Signal map.**
  1. CI green — **partial** — 16/17 jobs green; the amber job is the known flaky `cross-platform-integration` test.
  2. Changelog complete — **partial** — 2 entries missing PR ids; 3 items still in `## Unreleased` that belong in v1.4.0.
  3. Sign-offs collected — **unmet** — 0/2 sign-offs recorded.
  4. Rollback runbook — **unmet** — `R-v1.4.0` does not exist.
- **What's at risk.** The 2 release-blocker PRs (`#1287` and `#1291`) sit on the critical path; if they are not merged or explicitly deferred today, the Friday date slips.
- **Contradictions.** None.
- **Recommended areas for decision.** Resolve the flaky CI job; back-fill the 2 changelog PR ids and prune `## Unreleased`; ping the named approvers for sign-off; draft and file the rollback runbook entry.

The orchestrator updates `goal-state.md` and moves on.

### Decide

The `decider` reads orientation, prior decisions (none), and the goal. It writes a decision block in `decisions.md`:

| id | action | rationale | impact | confidence | cost | reversible | gate |
|---|---|---|---|---|---|---|---|
| a-1 | Re-run the flaky `cross-platform-integration` CI job and, if green on retry, mark the job stable for this release with a follow-up issue to investigate the flake. | because orientation §Signal-Map #1 names this as the single remaining red signal on CI | H | M | L | Y | human |
| a-2 | Back-fill PR ids on the 2 changelog entries from orientation §Signal-Map #2, move the 3 `## Unreleased` items into the `## v1.4.0` section, run the changelog linter. | because criterion #2 requires every entry trace to a PR id and the unreleased section to be empty for in-scope items | H | H | L | Y | human |
| a-3 | Ping engineering lead and product lead in the release channel, link the release record, request explicit sign-off comments with timestamps. | because criterion #3 cannot close without their approval; pinging is reversible and cheap | M | H | L | Y | human |
| a-4 | Draft rollback runbook entry `R-v1.4.0` referencing the v1.4.0 release tag, the previous tag (v1.3.6), the named on-call rollback operator, and the verification command; file as a PR against `ops/runbooks.md`. | because criterion #4 cannot close without the runbook entry; drafting from the v1.3.x template keeps cost low | H | H | L | Y | human |

The decider recommends approving all four as a set; they are independent and parallelisable. The decision block is the act gate — the orchestrator stops and asks the user.

### Act gate

The release captain reviews `decisions.md`. They approve a-1, a-2, and a-4 unchanged; they edit a-3 to add a second product-side approver (the product manager owning the feature) — recorded as an "Approved with edits" entry in the decision block. The orchestrator records the approval against the decision-set id and dispatches the actor.

### Act

Four actors run, one per action. a-1 reruns CI and gets a green result on the second retry; a-2 back-fills the changelog and runs the linter clean; a-3 pings the approvers with the edited list and captures their immediate "will review by 14:00" acknowledgements; a-4 files the runbook PR and tags the on-call operator.

Each action file copies the approved action verbatim, lists the executed steps with timestamps, links the produced artifacts, and sets `status: done`. No actor expands scope.

### Review

The `loop-reviewer` reads all artifacts and writes `reviews/2026-03-12T11-00-00.md`:

- **Acceptance check.**
  1. CI green — **met** — the flake retried green and the follow-up issue is filed.
  2. Changelog complete — **met** — 11 entries with PR ids; `## Unreleased` empty for in-scope items.
  3. Sign-offs collected — **partial** — approvers pinged with edited list; no sign-off comments yet.
  4. Rollback runbook — **partial** — PR filed; not yet merged.
- **Outcome.** `continue` — criteria #3 and #4 are pending external confirmation; one short follow-up iteration expected once approvers respond and the runbook PR merges.

## Iteration 2

The orchestrator re-enters Observe with a narrower scope: the sign-off ledger and the runbook PR's merge state. The two named approvers post sign-off comments at 13:42 and 13:58; the runbook PR merges at 14:11. The orienter records criteria #3 and #4 as met. The decider proposes "no action — confirm closure". The reviewer writes `outcome: close-met`.

The orchestrator sets `goal-state.md` to `status: done` and archives the working artifacts. The release record is now the single auditable artefact of every precondition that gated the publish.

## Why the loop fits release readiness

- **Acceptance is the checklist.** The release is irreversible; the checklist is what makes the release reviewable. The loop captures every checklist item as a falsifiable acceptance criterion, which is exactly what an auditor wants.
- **Act gate stays human.** Every intermediate action (rerun CI, back-fill changelog, ping approver, file runbook PR) passes through human approval. The release captain is not waving items through — they are actively shaping the iteration's action set.
- **Audit is automatic.** Every observation, decision, action log, and review is on disk under `goals/release-v1-4-readiness/`. The post-release report writes itself from the artifacts.
- **Closure is deterministic.** The loop closes only when every criterion is met. "Mostly ready" is `outcome: continue`, not `outcome: close-met` — there is no fudging.

## What the user typed, in total

Four prompts:

1. The initial goal statement.
2. Sign-off on `goal-state.md` (the goal gate).
3. Approval of the iteration-1 decision set, with one edit to a-3 (the act gate).
4. Confirmation that the merged runbook PR and the two sign-off comments close the loop (the close-met read is implicit in iteration-2's review).

Everything else — the three observations, the orientation, the four ranked decisions, the four action logs, and the two reviews — was produced by the subagents. The user reviewed; the loop did the work.

## Files referenced

- [`../method.md`](../method.md) — the canonical loop definition.
- [`../usage-patterns.md`](../usage-patterns.md#4-release-readiness-checklist-gated) — pattern details.
- [`../../examples/release-readiness/`](../../examples/release-readiness/) — the worked artifact set for this example.
