# 21 — Report misread risks (HTML report as communication artifact)

Critic pass on the rendered HTML emitted by `src/html-report.ts`. Prior
critiques (`05`, `07`, `14`) covered the engine and the workflow; this one
asks: given the artifact a reader actually opens in a browser, where does
it mislead, invite the wrong action, or earn unearned trust?

Note on evidence: the prompt referred to three committed sample reports
under `research/sample-reports/`. That directory is not present in the
working tree at the time of writing — only `fixtures/*.json` and the
renderer in `src/html-report.ts`. I quote the renderer source and the
fixtures directly (they fully determine the rendered output); calling
that out so this critique is not mistaken for evidence-of-eye review.

## 1. The skim trap: verdict tile + action list, nothing else

The verdict tile renders verdict label, then a stats line:

> `${matchedCount} of ${totalCount} rules matched · ${result.actions.length} suggested actions`

A "ready-to-progress" tile next to "3 of 21 rules matched" is structurally
ambiguous. The reader sees the green tile and skims past `3 of 21`. But in
this codebase that ratio is *normal* — most rules are stage-gated and
intentionally don't fire. A reader who has internalised "high coverage =
trustworthy" from test reports will misread it the other way: "only 3
fired, so I have low confidence in the green". Neither reading is
calibrated.

Worse, severity-first means the verdict can be `ready-to-progress` because
exactly one positive rule fired (e.g., `idea-ready`, weight 100) — *and
no blocker fired because the flags those blockers depend on were absent
from the extraction*. The renderer makes no distinction between "blocker
checked and clean" and "blocker not evaluable" in the verdict tile.

## 2. Tally-vs-verdict tension

The weighted-tally table shows e.g.

```
Blocked              80
Needs attention      60
Ready to progress   100
```

with the verdict tile reading `Blocked`. To a skimmer, the tally column
reads as a horse-race the green column won. Severity-first is invisible in
the tally widget — there is no annotation that says "Blocked wins
regardless of magnitude". Reader risk: opens the report, sees one red rule
contributing 80 vs a hundred green points, concludes the engine is
overreacting, overrides. Recommend a `(severity-first: highest non-zero
tier wins)` caption rendered above the table, or shading the winning row.

## 3. `cond--missing` vs `cond--miss` — same shape, different epistemology

These render as `[?]` (orange) and `[-]` (red) bullets respectively. The
visual distinction is real, but the labels in the report are operator
shorthand. The reader is not told:

- `[?]` = **the LLM never decided** — the extraction did not supply this
  flag. The world might be fine; we don't know.
- `[-]` = **the LLM decided and the value lost the check** — a domain
  signal that the rule disagrees.

The reason text (`(flag missing in extraction)`) is the only differentiator
and it's set in 13px italic `var(--muted)` grey. A reader who is colour-
blind on the orange/red axis loses the signal entirely. Worse: a rule
where every condition is `[?]` shows up as `did not match` exactly like a
rule that genuinely failed — the rule-card pill is identical. The
falsifiable risk is that operators will treat `[?]`-only rules as
*passes*, when they're actually un-evaluable.

## 4. Alphabetical action list reads as a priority list

`engine.ts:203` sorts the de-duplicated action set with `.sort()`. The
report then renders them as a top-down `<ul>`. Western readers read top-
to-bottom as importance-descending — that is the convention
issue-trackers, todo lists, and email clients all reinforce. So a list
like

```
- advance-to-testing
- clear-blockers
- fix-failing-tests
```

silently elevates `advance-to-testing` over `clear-blockers` on the page.
The engine doesn't think there's a priority — *but the visual ordering
asserts one*. Either sort by contributing-rule priority desc, or annotate
the list with a leading "(unordered)" caption. Today's choice is the worst
of both worlds: deterministic *and* misleading.

## 5. "verified" badge — trust beyond what was checked

The provenance footer renders

> `Prompt hash: 1a2b3c4d5e6f… <span class="badge--verified">verified</span>`

when `extraction.__prompt_hash === recomputed`. The badge text is one
word. An auditor reading "Prompt hash: ... verified" will reasonably
infer: *the extraction has been verified*. What was actually verified is
*the binding between the extraction and the prompt inputs* — not that the
LLM's extraction was correct, not that the flag values reflect the
underlying files, not that the rules are calibrated. Recommend: rename
the badge to `prompt-bound` or `inputs-match`, and remove the green `#114a29`
colouring that visually echoes the `ready-to-progress` tile. Today the
green-on-green pairing is a trust-calibration trap.

This compounds risk 1 from `research/14`: a `--skip-validate` run does
not stamp anything in the footer. A report with no `verified` badge is
indistinguishable from a report where validate was bypassed — silence
reads as either "validate not asked for" or "validate explicitly turned
off", and the reader can't tell which.

## 6. `generatedAt` is tombstone-sized footer text

`generatedAt` is rendered inside `<footer>` styled `font-size: 12px;
color: var(--muted)`. A reader who arrives via a Slack-pasted link,
artifact archive, or screenshot has no header-level "as of" tag. A
green verdict from October read in May looks identical to one from this
morning. Recommend: stamp the date *inside* the verdict tile ("Verdict as
of YYYY-MM-DD HH:MM") and, if older than N days, downgrade the colour or
render a "stale" pill. Without this, the report is the easiest of the
artifact set to mistake for fresh.

## 7. No diff against previous run — POC-acceptable, but flag it

Today's HTML is standalone — no link to the previous run, no summary of
what changed. For a POC this is defensible scope, but it has a specific
cost: the *most common* reader question after a verdict change ("what
changed?") cannot be answered from the artifact. Engine reproducibility
gives us the substrate (rulesetHash, flagsHash) — a one-line "since last
run: flagsHash changed, rulesetHash unchanged" footer line is one PR away
and would close the misread loop. Recommend documenting this as a known
P1 follow-up rather than a POC limitation, because the omission
*systematically* favours optimism on flip-flopping verdicts.

## 8. Uncertainty leaks but is never named

The report design said "verdicts are categorical, no confidence intervals".
That is correct for the verdict, but uncertainty *does* leak through two
channels the report under-signals:

- `unknown` verdict (no rule fired with weight)
- `[?]` flag-missing rows

Neither rolls up into a header-level "you have N un-evaluable conditions
across M rules" summary. A reader gets `ready-to-progress` with three
`[?]` rows buried in the audit trail and has no way to know that one
missing flag would have flipped them to `blocked`. Recommend rendering an
"evaluability" line under the verdict tile: `K of N rules fully evaluated;
M rules had missing inputs`. The information is already in the audit
trail; surfacing it is mechanical.

## 9. Three concrete ways a busy reader gets misled

1. **Blocker-by-absence flip**: `fixtures/blocked-missing-ears.json`
   contains `s3_findings_count: 1` and no `s1_findings_count`/
   `blockers_count` flags for some hypothetical extraction. If the
   extractor *omits* `s1_findings_count`, the `any-s1-finding-blocks` rule
   does not fire (priority 200, but `flag missing in extraction`). With
   `requirements_ears_coverage: 0.6` present, the verdict still lands
   `blocked` — *for the wrong reason*. Reader fixes EARS coverage, re-runs,
   gets green, and ships with an unchecked S1 gate. The report does not
   warn that a higher-priority rule was un-evaluable.

2. **Green tile, ten green rule cards, one quiet red**: severity-first
   means a `Blocked` weight-80 rule beats `100 + 100 + 60` green points. A
   skimmer who scans the colour-bar row from `ready-implementation.json`
   sees a wall of green rule cards (most matched) and one red, mis-reads
   the page as "ready, minor issue", and overrides the verdict because
   "the tally clearly leans green".

3. **"verified" === "trusted"**: an auditor opening the provenance
   section sees `Prompt hash: ab12cd34… verified` and records "extraction
   verified" in the compliance log. What was verified was input-binding,
   not content. The badge wording invites the misread; the green styling
   confirms it.

## 10. Three Riskiest Assumption Tests for report readability

Each is designed so it *can* fail; default to no-go if any fails.

- **RAT-R1 — Verdict-tile alone**: show 6 reviewers only the cropped
  verdict tile from a `ready-to-progress` report where two `[?]` rows
  exist deeper in the audit trail. Ask: "is this feature safe to advance?"
  Falsification: 4 of 6 say "yes" without asking what wasn't evaluated.
  If we fail this, the tile must show evaluability before the label.

- **RAT-R2 — Action list as priority**: show 6 reviewers the report and
  ask: "you can do exactly one of these actions today. Which?" Falsification:
  4 of 6 pick the alphabetically-first action when the contributing rules
  imply a different priority. If we fail this, sort by priority desc and
  add a caption.

- **RAT-R3 — "Verified" interpretation**: show 6 reviewers (ideally
  including one auditor profile) the provenance footer in isolation. Ask
  in their own words: "what does the 'verified' badge mean?" Falsification:
  3 of 6 say anything stronger than "the extraction matches the prompt
  inputs" — e.g., "the extraction is correct", "the rules passed",
  "compliance check passed". If we fail, rename and recolour the badge
  before the next POC iteration.

## Recommendation to the facilitator

The report is a competent first cut but **its visual hierarchy contradicts
its semantic model**: severity-first verdict is invisible in the tally, the
"verified" badge over-claims, missing-flag rows are too easy to dismiss,
and the alphabetical action list invents a priority the engine deliberately
withholds. None of these are engine defects. All of them ship as
misreads. Default verdict on the report-as-artifact: **needs-attention**,
gating on RAT-R1 and RAT-R3 before any external demo.
