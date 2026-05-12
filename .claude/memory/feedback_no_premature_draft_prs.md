# Feedback: no premature draft PRs as issue breakdown

## Rule

Do not create draft PRs to break an issue down before committing to that issue.

## Rationale

The real world changes constantly. A draft PR created speculatively as a decomposition exercise becomes stale almost immediately if the work is not actively in flight. Reviewing, updating, and closing those stale PRs adds overhead without adding value.

## Correct pattern

1. Issue is created and refined until it carries `status: ready`.
2. Work is actively committed to (assigned, in-progress).
3. Only then is a PR opened — scoped to the slice of work that is actually being executed right now.

## Anti-pattern

Opening multiple draft PRs as an issue-breakdown exercise before anyone has committed to doing the work. These PRs drift out of sync with the evolving issue and create noise in the review queue.

## See also

- [`feedback_pr_hygiene.md`](./feedback_pr_hygiene.md) — one PR, one concern
- [`feedback_pr_workflow.md`](./feedback_pr_workflow.md) — independent PRs + batch review
