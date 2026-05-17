---
title: "EXAMPLE — Decisions — wiki-redirect-fix"
description: "EXAMPLE — do not consume. Worked decision log for the issue-resolution narrative."
example: true
goal_slug: wiki-redirect-fix
---

# Decisions — wiki-redirect-fix

> [!warning] Example only — do not consume
> Worked example referenced from [`../../docs/examples/issue-resolution.md`](../../docs/examples/issue-resolution.md). Do not point a live orchestrator at this file.

Appended log of decision sets. Each block represents one iteration's proposed actions. Never edit prior blocks; supersede with a new block and cross-reference.

> **Form note.** The proposal table below is shown as a summary for narrative readability. The **canonical form is the definition-list per action** declared in [`../../templates/decision-template.md`](../../templates/decision-template.md) §"Decision set" — `decisions.md` produced by a live `decide` skill carries the def-list shape (one `### Action <a-id>` block per proposal with bulleted `Action / Rationale / Impact / Confidence / Cost / Reversible / Dependencies / Gate` lines). Downstream readers (`act`, `actor`, `export-trace`, the orchestrator's hard-stop counter) parse the def-list, not the table. See [`../../docs/domain-model.md`](../../docs/domain-model.md) §"DecisionSet".

## Decision set — iter 1 — 2026-01-15T10:15:00Z

- **id:** ds-iter1-2026-01-15T10-15-00
- **iteration:** 1
- **proposed_at:** 2026-01-15T10:15:00Z

### Proposals

| id | action | rationale | impact | confidence | cost | reversible | dependencies | gate |
|---|---|---|---|---|---|---|---|---|
| a-1 | Regenerate redirect targets for the 38 mapped-but-broken entries by running `tools/refresh-redirects` against `legacy-urls.txt` and writing the new targets into `redirects.yaml`. | because `orientation §Signal-Map #2` lists 38 stale targets and the refresh tool already exists; resolves the bulk of criterion #1 | H | H | L | Y | none | auto (local edit pre-push) |
| a-2 | Add the 3 unmapped legacy URLs to `redirects.yaml` with targets chosen from the inventory's annotation column. | because `orientation §Recommended-areas` flags 3 unmapped URLs and the inventory names canonical replacements | H | M | L | Y | none | auto (local edit pre-push) |
| a-3 | Open a PR titled `fix: refresh stale wiki redirects` containing the updated `redirects.yaml`, link to issue #1187, and request a maintainer review explicitly. | because criterion #3 requires merge through a reviewed PR; the maintainer is on rota and an explicit ask controls the merge window | H | H | L | Y (until merged) | a-1, a-2 | human |

### Recommendation

Approve a-1, a-2, and a-3 as a set. They are tightly coupled — a-3 carries a-1 and a-2 across the review boundary. Approving a subset would leave acceptance criterion #3 open with no path to closure.

### Alternatives Considered

- **Hand-edit each of the 38 entries.** Rejected — refresh tool exists, hand-edit is high-cost with no upside.
- **Skip criterion #3 by direct-merging.** Rejected — violates the goal's "all changes ship through a reviewed PR" constraint.
- **Defer the 3 unmapped URLs to a follow-up issue.** Rejected — acceptance criterion #1 covers every legacy URL, no exceptions.

### Risks

- The maintainer review may slip past the one-working-day window. Mitigation: escalation contact in the goal-state policy; surface as orientation risk if review does not start within 4 hours of PR open.
- `tools/refresh-redirects` may behave differently from its last run if `legacy-urls.txt` schema changed. Mitigation: a-1's actor runs `--dry-run` first and captures the diff before the real write.

### Human Approval

- [x] Approved as recommended
- [ ] Approved with exclusions: _(n/a)_
- [ ] Approved with edits (note below)
- [ ] Rejected — rationale: _(n/a)_
- [ ] Defer to next iteration

Approver: reporter (issue #1187 author)
Approved at: 2026-01-15T10:20:00Z
