---
title: "EXAMPLE — Goal card — wiki-redirect-fix"
folder: plugin-v2/examples/wiki-redirect-fix
description: "EXAMPLE — do not consume. One-page auditor card for the wiki-redirect-fix issue-resolution example. Companion to the worked goal-state and reviews."
entry_point: false
example: true
---

> [!warning] Example only — do not consume
> Worked example of [`../../templates/goal-card-template.md`](../../templates/goal-card-template.md), filled for the `wiki-redirect-fix` goal whose contract lives at [`../issue-resolution/goal-state.md`](../issue-resolution/goal-state.md). Sibling companion to [`lessons.md`](lessons.md), [`health.md`](health.md), [`observe-source-datasheets/inbox-datasheet.md`](observe-source-datasheets/inbox-datasheet.md), and [`acceptance-criteria.md`](acceptance-criteria.md).

# Goal card — wiki-redirect-fix

One-page summary of what this goal is, what it claims, who it serves, and what it cannot do. Inspired by Mitchell et al., *Model Cards for Model Reporting* (FAT* 2019). Built for the auditor, the new joiner, and the compliance reviewer who need the elevator pitch before they reach the contract.

The full contract lives in [`../issue-resolution/goal-state.md`](../issue-resolution/goal-state.md); this card never duplicates it. If the two disagree, the contract wins and the card is stale.

## Goal name and slug

- **Name:** Wiki redirect fix (legacy `/old/...` URLs → renamed article slugs)
- **Slug:** `wiki-redirect-fix` (matches `../issue-resolution/` in this example shape; the live equivalent lives at `goals/wiki-redirect-fix/`)

## Owner and approver

- **Owner:** the reporter who opened issue thread #1187 — accountable for confirming the staging crawl returns zero `/old/...` 404s.
- **Approver (goal gate):** the same reporter — recorded `goal_signed_off: true` in the goal-state frontmatter at `2026-01-15T08:45:00Z`.
- **Escalation contact:** wiki maintainer on rota — see [`lessons.md`](lessons.md) §"What did not work" — this rota-based contact is the known gap this card surfaces.

Roles are the same human for owner and approver. Single-person accountability is a known risk for this small fix; the lessons file flagged it for any future similar goal.

## Purpose

Restore correct redirect behaviour for every legacy URL in the wiki's `/old/` namespace so that a fresh staging crawl returns zero 404s and the redirect-map PR ships through a reviewed merge. The breakage was introduced by a slug rename that did not regenerate the redirect map; 38 of 41 broken paths point at stale targets and 3 are missing from the map entirely. Resolving the gap inside one working day prevents the 41 known broken URLs from regressing further inbound traffic.

This card paraphrases `## Intent` from [`../issue-resolution/goal-state.md`](../issue-resolution/goal-state.md); the contract is authoritative.

## In scope

The loop scans the redirect map (`wiki/redirects.yaml`), the legacy URL inventory (`wiki/legacy-urls.txt`), the past-week crawl logs (`ops/crawl-logs/last-week/`), and the issue thread (`#1187`). It proposes edits to the redirect map and a PR opening + merge, and verifies via a fresh staging crawl. The acceptance check covers the three falsifiable criteria summarised below.

## Out of scope

The loop does **not** touch article content (no slug renames, no body edits), does **not** repair URLs outside the `/old/` namespace (modern paths are governed by a separate ownership), does **not** modify the redirect tooling (`tools/refresh-redirects`) itself, and does **not** chase the historical root cause beyond confirming the maintainer's hypothesis on the issue thread. Wider site-map hygiene, sitemap regeneration, and search-index refresh are explicitly deferred to follow-up goals.

If a reviewer reads only one paragraph of this card, it should be this one.

## Acceptance criteria summary

One-line per criterion. Full EARS wording and the rubric trail live at [`acceptance-criteria.md`](acceptance-criteria.md); the per-criterion verification source lives at [`../issue-resolution/goal-state.md`](../issue-resolution/goal-state.md) `## Acceptance Criteria`.

1. Every legacy URL listed in `legacy-urls.txt` returns a 301 to a working article slug.
2. No `/old/...` URL returns a 404 in a fresh crawl run on staging.
3. The redirect map change is reviewed and merged into the trunk branch.

## Known limitations

- **Crawl source is past-week-bound.** The `src-crawl-log` source covers only the past week of crawl runs; older broken paths that have already stopped being crawled will not appear. Mitigation lives in the lessons file's "carry-over" to date-bound the source explicitly.
- **No reverse map.** The loop verifies forward redirects (legacy → modern) but does not check whether any modern slugs depend on legacy paths still being live for some inbound purpose. Out of scope; flag any such dependency before the merge.
- **Single-PR scope.** Acceptance criterion #3 closes the goal at the merge of a single PR. If the redirect refresh has to be split across multiple PRs (e.g., a config-format change forces a separate prep PR), the goal must be amended via [`/goal:amend`](../../commands/goal/amend.md) — closure on a partial merge is forbidden.
- **No domain-content review.** The loop does not check whether the renamed article slugs themselves are the *right* targets — only that they exist and are reachable. Slug-correctness is owned upstream by the article-rename author.

## Risks and mitigations

- **Risk:** Maintainer-on-rota unavailable during the one-working-day window → criterion #3 slips → goal misses the constraint. → **Mitigation:** Iteration-1 review flagged a 4-hour merge-window watch; [`lessons.md`](lessons.md) recommends naming a specific maintainer instead of "rota" on the next similar goal.
- **Risk:** Crawl-log source target points at a directory with mixed dates → observation captures stale 404s alongside fresh ones → orientation over-counts the broken set. → **Mitigation:** Observer filtered mid-scan during iter 1; carry-over recommends a date-bounded glob. See [`observe-source-datasheets/inbox-datasheet.md`](observe-source-datasheets/inbox-datasheet.md) §Coverage.
- **Risk:** A `--dry-run` skip on the redirect refresh writes broken targets to `redirects.yaml` → reverse damage. → **Mitigation:** Decision spec on `a-1` requires `--dry-run` first; actor logged the dry-run output before live edit. See [`../issue-resolution/actions/iter-1/a-1.md`](../issue-resolution/actions/iter-1/a-1.md).

## Dependencies

- **Data sources:** `src-redirects`, `src-inventory`, `src-crawl-log`, `src-issue` (datasheet for the inbox-style issue-thread source at [`observe-source-datasheets/inbox-datasheet.md`](observe-source-datasheets/inbox-datasheet.md); the other three would carry their own datasheets in a real run).
- **Other goals:** none upstream; the slug rename that introduced the breakage is closed and not a live dependency.
- **External systems:** the staging crawl runner (read-only consumer) and the wiki's source repo (host of `redirects.yaml`).
- **Humans:** wiki maintainer on rota for PR sign-off; the reporter as owner/approver.

A dependency without a named owner is a future block — the rota-based maintainer is the surfaced one; flagged in lessons.

## Reversibility profile

- **Default `act_gate`:** `always`
- **Typical action class:** mixed — local edits to `redirects.yaml` are reversible (revert the commit); a merged PR to trunk is irreversible without a follow-up revert PR.
- **Rollback expectation:** every irreversible action carries a rollback plan in its action spec, per [Article V](../../memory/constitution.md). Action `a-1`'s rollback path is documented as "revert the staging branch and re-run `tools/refresh-redirects` from the prior `redirects.yaml`".

## Status

- **Goal lifecycle status:** `done` (closed `close-met` at `2026-01-15T13:45:00Z` after the maintainer merged the PR).
- **Iteration count at close:** 2.
- **Outcome:** all three acceptance criteria met; see [`acceptance-criteria.md`](acceptance-criteria.md) and the iter-1 review at [`../issue-resolution/reviews/2026-01-15T11-30-00.md`](../issue-resolution/reviews/2026-01-15T11-30-00.md).

## Audit trail

- **State:** [`../issue-resolution/goal-state.md`](../issue-resolution/goal-state.md) — frontmatter, body sections, and `## History`.
- **Reviews:** [`../issue-resolution/reviews/`](../issue-resolution/reviews/) — per-iteration verdicts.
- **Decisions:** [`../issue-resolution/decisions.md`](../issue-resolution/decisions.md) — proposals and `## Human Approval` blocks.
- **Actions:** [`../issue-resolution/actions/`](../issue-resolution/actions/) — one log per executed action set, with evidence links.
- **Trace command:** `/goal:trace wiki-redirect-fix` reconstructs end-to-end.

## See also

- [`../issue-resolution/goal-state.md`](../issue-resolution/goal-state.md) — the contract this card summarises.
- [`observe-source-datasheets/inbox-datasheet.md`](observe-source-datasheets/inbox-datasheet.md) — the worked observe-source datasheet listed under §Dependencies.
- [`acceptance-criteria.md`](acceptance-criteria.md) — the worked criteria-sharpening trail behind §"Acceptance criteria summary".
- [`health.md`](health.md) — sibling companion: rolling observability snapshot at goal close.
- [`lessons.md`](lessons.md) — sibling companion: cross-iteration learning for adopters of similar goals.
- Mitchell et al., *Model Cards for Model Reporting* (FAT* 2019) — the discipline this card is patterned on.
