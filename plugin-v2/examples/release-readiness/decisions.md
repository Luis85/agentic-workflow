---
title: "EXAMPLE — Decisions — release-v1-4-readiness"
description: "EXAMPLE — do not consume. Worked decision log for the release-readiness narrative."
example: true
goal_slug: release-v1-4-readiness
---

# Decisions — release-v1-4-readiness

> [!warning] Example only — do not consume
> Worked example referenced from [`../../docs/examples/release-readiness.md`](../../docs/examples/release-readiness.md). Do not point a live orchestrator at this file.

Appended log of decision sets. Each block represents one iteration's proposed actions. Never edit prior blocks; supersede with a new block and cross-reference.

## Decision set — iter 1 — 2026-03-12T10:00:00Z

- **id:** ds-iter1-2026-03-12T10-00-00
- **iteration:** 1
- **proposed_at:** 2026-03-12T10:00:00Z

### Proposals

| id | action | rationale | impact | confidence | cost | reversible | dependencies | gate |
|---|---|---|---|---|---|---|---|---|
| a-1 | Re-run the flaky `cross-platform-integration` CI job on `release/v1.4.0`; if green on retry, accept "green on retry" as satisfying criterion #1 and file a follow-up issue tracking the `sso-handoff-darwin` flake. | because [`orientation.md §Signal-Map #1`](orientation.md#signal-map) names this as the single remaining red CI signal; branch-protection accepts green-on-retry; the flake history (4/14) should be tracked rather than blocking | H | M | L | Y | none | human |
| a-2 | Back-fill PR ids on changelog signals 5 and 10 (or rationale-stamp them as direct edits), move signals 14–16 from `## Unreleased` into the `## v1.4.0` section, run `tools/changelog-lint`. | because [`orientation.md §Signal-Map #2`](orientation.md#signal-map) names exactly these gaps; the linter is the deterministic closure check | H | H | L | Y | none | human |
| a-3 | Ping engineering lead and product lead in the release channel; link the release record; request explicit sign-off comments with timestamps. | because criterion #3 cannot close without their explicit approval; pinging is reversible and cheap; the product lead's last activity is 2 days ago, so the ping is also a soft availability probe | M | H | L | Y | none | human |
| a-4 | Draft rollback runbook entry `R-v1.4.0` from the v1.3.6 template; name the on-call SRE as operator; cite v1.3.6 as the rollback target; include `ops/scripts/smoke-checkout --version v1.3.6` as the verification command; file as a PR against `ops/runbooks.md`. | because criterion #4 cannot close without the runbook entry on disk; the v1.3.6 template is the canonical shape; filing as a PR keeps the change reviewable | H | H | L | Y | none | human |

### Recommendation

Approve a-1, a-2, a-3, and a-4 as a set. They are independent and parallelisable — fan-out across four actors is appropriate. The release captain should also disposition PRs `#1287` and `#1291` outside this decision set, since the loop's acceptance criteria do not directly cover open PRs; the orientation flags them for the captain's separate attention.

### Alternatives Considered

- **Re-run the entire CI pipeline rather than just the flaky job.** Rejected — slow and wasteful; the protection rule's "green on retry" mechanic does not require a full re-run.
- **Skip the changelog back-fill and accept the gaps as a release-note caveat.** Rejected — criterion #2 is falsifiable on "every entry tied to a merged PR id"; a caveat does not close the criterion.
- **Have the orchestrator auto-draft the runbook entry without a human in the loop.** Rejected — the runbook entry is a named-operator commitment; the operator must consent. The action's gate stays `human`.
- **Defer collecting the product-lead sign-off to the day of the cut.** Rejected — closing the loop early is the point; deferring a sign-off creates a fresh dependency on Friday morning.

### Risks

- a-1's flake-investigation follow-up may slip if no one owns it. Mitigation: assign the follow-up issue to the team that introduced `cross-platform-integration` (per PR `#1199` history).
- a-3 may fail if either approver is unavailable today. Mitigation: ping both and record the response window in the release record; if either does not respond by EOD, escalation contact (release captain) decides whether to slip the date.
- a-4's runbook PR may receive review comments that change the runbook shape. Mitigation: file early, expect ≤ 24h review turnaround; the criterion closes when the PR merges, not when it opens.

### Human Approval

- [x] Approved as recommended
- [ ] Approved with exclusions: _(n/a)_
- [x] Approved with edits (note below)
- [ ] Rejected — rationale: _(n/a)_
- [ ] Defer to next iteration

**Edit applied at approval:** a-3's approver list extended to include the product manager owning the bulk-upload feature (added per the release captain's note). The amended a-3 reads: "Ping engineering lead, product lead, and the bulk-upload feature owner in the release channel; link the release record; request explicit sign-off comments with timestamps." Criterion #3 still requires only engineering lead and product lead to close, but the feature owner's input is requested for the release notes draft.

Approver: release captain (engineering lead)
Approved at: 2026-03-12T10:00:00Z
