---
title: Rule-engine POC — report-as-artifact stakeholder audit
folder: experiments/rule-engine-poc/research
description: Who reads the rendered HTML report, when, and what they need. Frames the report as the artifact that leaves the developer's machine — attached to PRs, screenshotted into Slack, forwarded to PMs, filed by compliance. Earlier passes (03, 13) framed value; this pass frames *audience*.
status: draft
phase: discovery / frame (revisit)
author: product-strategist
inputs:
  - experiments/rule-engine-poc/src/html-report.ts
  - experiments/rule-engine-poc/research/03-positioning-jtbd.md
  - experiments/rule-engine-poc/research/09-user-flow.md
  - experiments/rule-engine-poc/research/13-strategy-v2.md
---

# 18 — Report-as-artifact stakeholder audit

The HTML report is the *only* artifact that crosses team boundaries. Inside the
developer's machine, the engine, the YAML rules, and the audit trail are
read-write; outside, they collapse into the rendered HTML. PR attachment,
forwarded link, screenshot in Slack, evidence pack for compliance — every
downstream reader sees only what `html-report.ts` chose to surface. This
audit asks what each of those readers actually needs, where the current
shape serves them, and where it doesn't.

> Note: a `research/sample-reports/` directory was referenced in the brief
> but is not present on the working filesystem at audit time. Findings here
> are grounded in the renderer source (`src/html-report.ts`, the canonical
> spec of every report shape) plus the user-flow audit in `research/09`.

## 1. Stakeholder × goal × first field

| Reader | When they open it | Reading goal (one sentence) | First field they look for |
|---|---|---|---|
| **PR-reviewer (dev)** | Linked from a PR comment or CI artifact | "Should I approve, request changes, or punt?" | The verdict pill + the matched-rule list |
| **PM / EM (sprint check-in)** | Slack screenshot or weekly status | "Is this feature on track or stuck, and what do I do about it?" | Verdict + suggested actions |
| **QA lead (release-readiness)** | Pre-release gate review | "Which blockers are real and which are missing-flag noise?" | The audit trail, filtered to `blocked` contributions |
| **Compliance officer (regulated org)** | Pre-launch governance checkpoint | "Can I prove the AI didn't decide this and that the inputs were what they were claimed to be?" | Provenance block (ruleset hash, flags hash, prompt hash, `verified` badge) |
| **External auditor (post-EU AI Act)** | Annual or incident-driven audit | "Is the decision reproducible, traceable to a versioned rule, and bound to its inputs?" | Engine version + ruleset hash + per-rule content hash |
| **Author, one week later** | Cold re-read after context-switch | "What did past-me decide, and what was the *flag* that swung it?" | Extraction flags table |

Six readers, six different first-fields. Today the report orders content for
the first row only.

## 2. Information hierarchy — one document with stakeholder-aware sectioning

I do not recommend reader-specific export views in the POC. A single
self-contained HTML file is the moat (`research/13` §"Migration story";
no JS, no server, no auth — emailable, archivable, diffable). Splitting it
into per-reader exports breaks the "one artifact, many destinations"
property that makes it survive at all.

Instead, **re-stack the document so each reader's first field is reachable in
one scroll**. Current order: verdict → tally → actions → flags → audit
trail → provenance. Recommend:

1. **Verdict + headline action** (covers PR-reviewer + PM)
2. **Provenance block** (covers compliance + auditor; move from footer to fold)
3. **Suggested actions, expanded to sentences** (covers PM + author)
4. **Audit trail** (covers QA + author)
5. **Extraction flags** (covers author, supporting)
6. **Weighted tally** (internal interest; demote)

Provenance currently sits last because it reads as "appendix." For the
compliance and auditor readers it is the headline, not the appendix.

## 3. Sharing channels — above the fold

The top 1000 px of a screenshot is the de facto spec for what gets shared.
Today that span contains: title, verdict pill, "N of M rules matched · K
suggested actions," weighted-tally grid, suggested-actions list. A screenshot
sent to a PM contains a *verdict and slug actions*, not the rule that fired,
not the prompt hash, not the source feature. Three concrete consequences:

- **Slug actions get screenshotted out of context.** `kick-ci` and
  `request-reviewer` mean nothing to a PM and look unprofessional in a
  forwarded screenshot. Expand to sentences (see §5).
- **No target identity in the fold.** The current `<title>` is "Rule engine
  report — extractions/<file>". The visible H1 is just "Rule engine report."
  A reader who receives a screenshot can't tell which feature it covers.
  Surface the target id and the source feature path in the H1 or a subline.
- **No "as of" timestamp in the fold.** Generated-at sits in the footer; a
  screenshot loses it. Move a short ISO timestamp to the verdict card subline.

## 4. Trust signals — three hashes is right, but the framing is wrong

The cryptographic content (engine version, ruleset hash, flags hash, prompt
hash) is the *correct* trust signal for the auditor and compliance reader —
both `research/02` (EU AI Act, ISO 42001, NIST RMF) and §3.5 of the
Autonomous Systems Evaluation Standard treat content-hashed evidence as
the gold standard. ([UK AISI AS Evaluation Standard](https://ukgovernmentbeis.github.io/as-evaluation-standard/))
The problem is presentation:

- **The `verified` badge is load-bearing but under-emphasised.** Promote it
  next to the verdict pill. "Prompt hash verified" is the single most
  trust-bearing claim on the page; today it hides in fine print.
- **Hashes need a one-line plain-English caption.** "Same inputs produce an
  identical report, byte-for-byte" is already in the footer — move it next
  to the hashes themselves so a non-cryptographer understands what
  matching hashes *prove*.
- **No signer.** Compliance readers expect a signature or at least an
  attestation of *who* ran the report. Add a `signer` field (env user, host,
  CI run id when present). Without it, hashes prove integrity but not
  attestation.

## 5. The "what do I do now?" gap

Today: `kick-ci`, `request-reviewer`, `update-changeset` rendered as
`<code>` chips. Recommendation: every action in the rule pack carries a
`human` field — a complete sentence in the imperative. The HTML renders
that sentence; the slug becomes a hover/title attribute for the dev. PM
reads "Re-run CI — the last attempt failed before any test ran"; dev hovers
to see `kick-ci`. Same artifact, two readers served. This is the single
highest-leverage change for non-developer audiences.

## 6. Headline language — keep one set internally, render per-audience labels

The engine vocabulary (`blocked` / `needs-attention` / `ready-to-progress` /
`unknown`) is fine as an internal contract. It is *not* universal in the
target audiences:

| Audience | Idiomatic verdict labels |
|---|---|
| PR reviewer / dev | block / warn / approve (matches GitHub) |
| PM / EM | blocked / at-risk / on-track / unknown |
| QA / release | fail / hold / pass / inconclusive |
| Compliance / auditor | non-conformant / conditional / conformant / insufficient-evidence |

Recommend a `label_set` field in the config (default `dev`) and store the
audience the report was rendered for in provenance. The verdict slug stays
canonical; the rendered label is a presentational override. This costs
~20 lines in `html-report.ts` and pays for itself the first time a
compliance officer sees "needs-attention" and asks what that maps to in
their RACI.

## 7. Comparison artifacts — what the field has converged on

- **sklearn `classification_report`** — terse precision/recall/F1 table with
  `accuracy`, `macro avg`, `weighted avg` summary rows. The convention worth
  stealing: a *summary row* at the bottom that aggregates the per-class
  numbers. Our audit trail lacks an aggregate. ([scikit-learn docs](https://scikit-learn.org/stable/modules/generated/sklearn.metrics.classification_report.html))
- **LangSmith** — distinguishes Boolean / Categorical / Continuous feedback,
  and treats *Boolean* as the right shape for "hard gates that must pass or
  fail with zero ambiguity." Verdict is the right shape for our domain;
  don't drift toward continuous scores. ([LangChain — LangSmith evaluation](https://docs.langchain.com/langsmith/evaluation))
- **Inspect AI (UK AISI)** — every eval = dataset + solver + scorer; the eval
  log is the artifact. Our audit-trail-per-rule is conceptually identical to
  Inspect's per-sample scorer output. Worth aligning vocabulary: "scorer"
  output is what we call "evaluation"; "log" is what we call "audit trail."
  Aligning vocabulary makes the eventual library readable to AISI-adjacent
  evaluators. ([Inspect AI](https://inspect.aisi.org.uk/))
- **Weights & Biases reports** — supports PDF and LaTeX export; centralises
  evaluations into leaderboards across runs. The export-format pluralism is
  the lesson; the centralised dashboard is the seam we flag in §9. ([W&B Reports](https://docs.wandb.ai/models/reports))

## 8. Format pluralism — HTML is the source, others are projections

HTML is the right primary because every reader has a browser and the
artifact survives forwarding. But:

- **Markdown export** for PR comments and issue bodies. The engine already
  produces structured data; render Markdown alongside HTML from the same
  `VerdictResult`.
- **Plain-text Slack block** — verdict, top three actions, target id, prompt
  hash short form. Fits in a Slack message without an attachment.
- **PDF** — out of scope for the POC, but the self-contained no-JS HTML
  prints reasonably; a `--print` CSS branch would be a one-evening add.

Note: I deliberately do *not* recommend reader-specific HTML variants. One
HTML with re-stacked sections (§2) plus alternate formats (this section)
covers the matrix without breaking the "one artifact" property.

## 9. Single-target vs portfolio — flag the seam

A PM with 12 features wants one page with 12 rows, not 12 tabs. Out of
scope for the POC, but the seam is already visible: `report` emits N HTML
files; an `index.html` of "all targets, sorted by verdict" is a 50-line
addition that would shift the report from per-PR artifact to per-program
artifact. This is also the moment the moat shifts from "audit-trail
per decision" to "decision SIEM" — which is GoRules territory and
explicitly out of bounds per `research/13` §"Pricing and packaging."
Flag for the Decider: a portfolio dashboard is the *first* feature that
would push Specorator toward hosted-SaaS gravity. Build the index page;
do not build the dashboard.

## 10. Recommendations — ranked by leverage

1. **Expand action slugs to human sentences in the report renderer.**
   Highest leverage. One-field schema change, unlocks PM and compliance
   readers. The slug stays as the canonical id.
2. **Re-stack the document: verdict → provenance → actions → audit → flags
   → tally.** Moves the compliance reader's first field above the fold and
   the screenshot-reader's first field into the screenshot. Pure ordering;
   no new content.
3. **Promote the `verified` badge next to the verdict pill, with a one-line
   plain-English caption beside the hash block.** The single most
   trust-bearing fact on the page is currently the easiest to miss.
4. **Add target identity, source feature path, and ISO timestamp to the
   verdict card subline.** A forwarded screenshot becomes self-contained.
5. **Introduce an audience-aware `label_set` for verdict rendering
   (`dev` / `pm` / `qa` / `compliance`) while keeping the engine vocabulary
   fixed.** Unblocks adoption beyond dev audiences without touching the
   determinism story.

Anything not on this list — Markdown/PDF/Slack projections, portfolio
index page, signer attestation — is real but secondary. Ship 1–5 inside
the POC; defer the rest with named owners.

## Handoff

- **To facilitator:** the report-as-artifact framing is consistent with the
  v2 strategy (audit trail is the product) and does not change the North
  Star. No pivot flag.
- **To prototyper:** items 1–5 are renderer-only changes. Item 1 needs a
  rule-schema field (`actions[].human`); coordinate with the architect on
  whether that goes in `rules/quality-gates.yaml` or in a separate
  `action-catalog.yaml`.
- **To user-researcher:** the S2 (eng managers) and S3 (compliance) scripts
  in `research/16` should add one probe each — "show me the last time you
  forwarded a quality report; what did you do with it?" — to validate the
  PM/compliance reading goals in §1.
