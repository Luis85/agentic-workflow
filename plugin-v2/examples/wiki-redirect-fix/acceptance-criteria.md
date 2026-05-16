---
title: "EXAMPLE — Acceptance criteria — wiki-redirect-fix"
folder: plugin-v2/examples/wiki-redirect-fix
description: "EXAMPLE — do not consume. Worked acceptance-criteria sharpening trail for the wiki-redirect-fix issue-resolution example. Three EARS-shaped rewrites with the rubric checklist."
entry_point: false
example: true
---

> [!warning] Example only — do not consume
> Worked example of [`../../templates/acceptance-criteria-template.md`](../../templates/acceptance-criteria-template.md), filled with the three acceptance criteria declared on [`../issue-resolution/goal-state.md`](../issue-resolution/goal-state.md) `## Acceptance Criteria`. Each criterion is shown as the helper-skill rewrite trail (vague intent → chosen EARS pattern → sharpened clause → rubric checklist). Sibling companion to [`lessons.md`](lessons.md), [`health.md`](health.md), [`goal-card.md`](goal-card.md), and [`observe-source-datasheets/inbox-datasheet.md`](observe-source-datasheets/inbox-datasheet.md).

# Acceptance criteria — wiki-redirect-fix

Three falsifiable acceptance criteria. Each criterion was authored by the [`acceptance-criteria-helper`](../../skills/acceptance-criteria-helper/SKILL.md) skill during goal intake, starting from the reporter's vague initial intent and ending with an EARS-shaped clause that an outside observer can verify met or unmet. The body below walks the rewrite trail for each criterion — the elevator pitch lives at [`goal-card.md`](goal-card.md) §"Acceptance criteria summary".

## Criterion 1 — Every legacy URL returns a 301 to a working slug

### Vague candidate (reporter's first phrasing)

> "The redirect map should work for every legacy URL."

### Why it fails the falsifiability check

- `should work` names no observable response — does "work" mean any 2xx / 3xx? Any 301 specifically? To any target, or to a target that itself returns 2xx?
- `every legacy URL` has no enumerated source — without naming the inventory file, an outside observer cannot list the URLs to test.
- No criterion failure mode — what does the observer record when one URL fails? Five? Forty-one?

### Chosen EARS pattern

**Ubiquitous (always true)** — the criterion is an invariant: it must hold for every URL in the inventory at every observable moment after the redirect refresh completes. No discrete trigger, no sustained state, no optional feature. The Ubiquitous shape `The <system> shall <response>` fits cleanly.

### Sharpened clause

> "The redirect map shall return 301 for every legacy URL listed in `wiki/legacy-urls.txt`, with the target URL itself returning 2xx on a fresh staging probe."

### Verification source

- **Primary:** [`observe-source-datasheets/inbox-datasheet.md`](observe-source-datasheets/inbox-datasheet.md) is for `src-issue`; the relevant source for this criterion is `src-redirects` (the live `redirects.yaml`) checked against `src-inventory` (the 312-entry `legacy-urls.txt`).
- **Evidence at close:** [`../issue-resolution/actions/iter-1/a-1.md`](../issue-resolution/actions/iter-1/a-1.md) (38 mapping repairs) + [`../issue-resolution/actions/iter-1/a-2.md`](../issue-resolution/actions/iter-1/a-2.md) (3 new mappings) cover the full 41-URL delta surfaced by orientation.

### Rubric checklist

- [x] EARS pattern explicit (Ubiquitous).
- [x] Response is observable (HTTP 301 → 2xx).
- [x] Trigger / scope is enumerable (the rows of `legacy-urls.txt`).
- [x] Verification source named (`src-redirects` + `src-inventory`).
- [x] Falsifiability check: an outside observer can probe every URL in the inventory and record per-URL pass/fail without consulting the author.

## Criterion 2 — No `/old/...` URL returns a 404 in a fresh staging crawl

### Vague candidate (reporter's first phrasing)

> "If we run the crawler again, it shouldn't find any 404s."

### Why it fails the falsifiability check

- `we run the crawler` names no canonical run; which crawler, which environment, which command line?
- `shouldn't find any` admits flake; a single transient 404 (network blip, rate limit) would unfairly close the criterion `unmet` without a defined retry rule.
- The trigger is implicit; the criterion is conditional on the crawl being run at all, but does not say *when* it must be run.

### Chosen EARS pattern

**Event-driven** — the criterion attaches to a discrete event (the fresh staging crawl) and demands a defined response (zero 404s within the `/old/` namespace). The Event-driven shape `When <trigger>, the <system> shall <response>` fits.

### Sharpened clause

> "When the staging crawl run completes on a snapshot taken after the redirect-map merge, the crawler shall report zero 404 responses for any URL matching `/old/...`, with the run completing within one hour of the merge timestamp."

### Verification source

- **Primary:** `src-crawl-log` (the dated subfolder under `ops/crawl-logs/` covering the post-merge run).
- **Evidence at close:** [`../issue-resolution/actions/iter-1/a-1.md`](../issue-resolution/actions/iter-1/a-1.md) `## Post-Step Crawl` section records 0 of 41 prior 404 URLs still failing on a fresh staging crawl; the iter-1 review verified the count and marked criterion 2 `met`.

### Rubric checklist

- [x] EARS pattern explicit (Event-driven).
- [x] Trigger is concrete (staging crawl completes post-merge).
- [x] Response is observable (404 count = 0 within the `/old/` namespace).
- [x] Verification source named (`src-crawl-log`).
- [x] Falsifiability check: an outside observer can run the staging crawler against the merged tree and count 404s without consulting the author.

## Criterion 3 — The redirect map change is reviewed and merged into trunk

### Vague candidate (reporter's first phrasing)

> "Eventually we should get the change merged."

### Why it fails the falsifiability check

- `eventually` names no window; an open PR could sit indefinitely and the criterion never falsifies.
- `get the change merged` does not separate two distinct events — the PR being reviewed by the maintainer, and the PR being merged to trunk. The first is a precondition; the second is the close signal.
- No actor named — who must do the merging? The reporter, the maintainer, an automated bot? Without that, the criterion can be closed by any merge, including a self-merge that bypasses review.

### Chosen EARS pattern

**Unwanted behaviour (split into two clauses)** — the goal needs both a review-completed precondition *and* a merge-to-trunk close signal. The `## What did not work` section of [`lessons.md`](lessons.md) calls out the compound-criterion failure mode this rewrite tried to anticipate but did not split fully. For this example we keep the original single-clause Event-driven shape and flag the open compound issue in the rubric.

### Sharpened clause (single-clause, original)

> "When the wiki maintainer on rota reviews the redirect-fix PR and approves it for merge, the trunk branch shall carry the redirect-map change within one working day of PR open."

### Sharpened clause (post-lessons rewrite, recommended for next similar goal)

> "Criterion 3a: When the redirect-fix PR is opened, the on-rota maintainer shall record a review verdict (approve / request-changes / reject) within four hours of PR open. Criterion 3b: If the PR's review verdict is `approve`, then the trunk branch shall carry the redirect-map change within one working day of PR open."

### Verification source

- **Primary:** the PR's review and merge state (added at iter 2 as `src-pr` — see [`../issue-resolution/goal-state.md`](../issue-resolution/goal-state.md) `## Observe Sources` row `src-pr`).
- **Evidence at close:** iter-1 review marked criterion 3 `partial` (PR opened, not yet merged) — see [`../issue-resolution/reviews/2026-01-15T11-30-00.md`](../issue-resolution/reviews/2026-01-15T11-30-00.md) `## Acceptance Check` row 3. Iter-2 review (rolled into the close-met outcome at `2026-01-15T13:45:00Z`) marked it `met` once the maintainer merged the PR.

### Rubric checklist

- [x] EARS pattern explicit (Event-driven, single clause — the original).
- [ ] Single-state criterion (FAIL — original compounds "review" and "merge"; iter-1 review forced a `partial` verdict because of the compound; [`lessons.md`](lessons.md) `## Carry-overs for next goal` says to split on the next similar goal).
- [x] Verification source named (`src-pr`, added at iter 2).
- [x] Actor named (on-rota maintainer).
- [x] Falsifiability check: an outside observer can inspect the PR's merge state and the trunk branch's commit history without consulting the author.

The recommended rewrite into 3a + 3b satisfies the failing rubric item. Adopters copying this example for their own redirect-map repair should adopt the split form.

## What this set teaches (helper-skill summary)

- **Ubiquitous fits invariants.** Criterion 1 is "every URL in a finite set must redirect" — no event, no state, no flag — the Ubiquitous shape is the cleanest fit.
- **Event-driven fits triggered responses.** Criterion 2 is "after the crawl runs, count 404s" — the discrete event (crawl completion) anchors the response.
- **Compound criteria force `partial` verdicts.** Criterion 3 mixed two events ("reviewed" + "merged") and the iter-1 review correctly recorded `partial`. The fix is splitting into independent single-state criteria — the helper skill flags any criterion containing a co-ordinating conjunction ("and", "then") as a candidate split.
- **The rubric is the gate, not the wording.** The helper does not pass a criterion until every rubric box is checked. The compound box on criterion 3 was left unchecked — and the goal still ran, with the cost surfacing in the review.

## See also

- [`../../templates/acceptance-criteria-template.md`](../../templates/acceptance-criteria-template.md) — the template this example fills, including the worked-rewrite examples the helper skill cites.
- [`../../skills/acceptance-criteria-helper/SKILL.md`](../../skills/acceptance-criteria-helper/SKILL.md) — the skill that consumes this template and surfaces the five patterns as `AskUserQuestion` options.
- [`../../skills/set-goal/SKILL.md`](../../skills/set-goal/SKILL.md) §Step 3 — the clarity gate that loops on a non-falsifiable criterion until it passes.
- [`../../docs/goal-orientation.md`](../../docs/goal-orientation.md) — falsifiability primer, Goal Quality Checklist, EARS subsection.
- [`lessons.md`](lessons.md) §"What we would change about the goal definition" — the post-close recommendation to split criterion 3.
- Mavin, Wilkinson, Harwood, Novak (2009), *Easy Approach to Requirements Syntax (EARS)* — the canonical paper introducing the five patterns.
