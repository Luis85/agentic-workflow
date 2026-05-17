# 20 — Report Auditor-Readability

**Scope:** Closes the open thread from `02-regulatory-auditability.md` — "the audit trail ticks the boxes natively, but human-readable rationale presentation is open." This pass walks a regulator through the rendered HTML report (renderer at `src/html-report.ts`; samples at `research/sample-reports/{blocked-missing-ears, needs-attention-design-risks, ready-implementation}.html`) and benchmarks the shape against the AI-eval tools an auditor in 2026 is likely to have seen.

**Anchoring quote (EU AI Act, Art. 13):** *"sufficiently transparent to enable deployers to interpret a system's output and use it appropriately."*

---

## 1. Auditor reading path (the 30-second test)

Cold-open a sample report. Eye-tracking follows the document order, which is also the visual-weight order:

1. **Verdict tile** (`Blocked` / `Needs attention` / `Ready to progress`) — large, colour-coded, top-of-fold. Confirms outcome instantly.
2. **Stats line** (`1 of 21 rules matched · 1 suggested action`) — immediately quantifies *how* contested the decision is.
3. **Weighted tally** + **Suggested actions** side-by-side — answers "what is the system telling me to *do*?"
4. **Extraction flags table** — answers "what did the model think it saw?"
5. **Audit trail** of every rule (matched + skipped) with `[+]/[-]/[?]` glyphs on each condition — the *why*.
6. **Provenance** block — engine version + ruleset hash + flags hash + file paths.

The 30-second test passes: a regulator who has never seen the codebase can name the verdict, the firing rule, the rule's plain-English description, the observed flag value, and the suggested remediation, without leaving the verdict card + audit-trail header pair. That is materially better than a raw `EvaluationResult` dictionary (HF `evaluate`) or a JSON log file (Inspect raw). The `[+]/[-]/[?]` ternary — match / mismatch / *missing in extraction* — also makes the LLM-extractor failure mode visually distinct from a domain mismatch, which is itself an Art. 14 oversight aid.

What the 30-second test *fails* on: the report does not name **what kind of system this is**, who built it, what version of the workflow it governs, or what the verdict is binding against. A regulator landing on `blocked-missing-ears.html` has to infer from `feature_slug: "auth-refresh"` and `current_stage: "requirements"` that this is a Specorator workflow gate, not a customer-facing AI decision.

## 2. EU AI Act Article 13 walkthrough

[Article 13](https://artificialintelligenceact.eu/article/13/) requires instructions for use covering provider identity, characteristics/capabilities/limitations, expected lifetime, technical and non-technical specifications, computational resources, log-interpretation guidance, and human-oversight measures. Mapped against the rendered HTML:

| Art. 13 element | Present in report? | Where / gap |
|---|---|---|
| Provider identity + contact | **No** | `experiments/rule-engine-poc` footer only; no provider, no contact, no version of the *workflow* it scores. |
| Capabilities | **Partially** | Implicit in the rule descriptions. No top-level "what this engine decides / does not decide" sentence. |
| Limitations | **No** | The non-deterministic LLM-extraction boundary is invisible. A regulator cannot tell that `requirements_ears_coverage: 0.6` is an LLM judgement, not a measurement. |
| Expected lifetime / maintenance | **No** | `Engine version: 0.2.0` is shown; semver policy, support window, and re-evaluation cadence are not. |
| Technical specs | **Partial** | Ruleset hash + flags hash present; LLM provider/model/prompt template + temperature not surfaced (despite the `__prompt_hash` plumbing in the renderer). |
| Non-technical specs | **No** | No glossary of `Blocked` vs `Needs attention` vs `Ready to progress` — a deployer must guess at semantics. |
| Computational resources | **N/A** | Reasonable to omit for a CLI; would matter for hosted deployment. |
| Log-interpretation guidance | **Partial** | Section labels are clear; ordering ("deterministic order: priority desc, id asc") is a nice touch. No legend for `[+]/[-]/[?]` glyphs or the "weight" column. |
| Human oversight measures | **No** | No reviewer field, no override field, no "two-person" indicator. Sample reports show a pure machine verdict. |

The Art. 13 gap is concentrated on **framing**: the data is in the trail; the labels that let a regulator *recognise* the data as Art. 13-compliant are not.

## 3. NIST AI RMF "Measure" outputs

NIST AI 100-1's *Measure* function asks for "rigorous software testing and performance assessment methodologies with associated measures of uncertainty, comparisons to performance benchmarks, and formalized reporting and documentation of results" ([NIST AI 100-1](https://nvlpubs.nist.gov/nistpubs/ai/nist.ai.100-1.pdf)). The report is doing *Measure-on-a-case-basis* — a per-decision evaluation artifact, not a population-level benchmark.

What it does well: deterministic re-run, named scorers (rules), priority weighting, structured pass/skip per scorer. This is the same shape as Inspect's `Scoring` tab (input + target + extracted + explanation per sample) — and the rule-engine report's per-rule `<article>` is functionally that, but for rules instead of LLM-judge scorers.

What is missing for NIST shape:
- **Uncertainty.** Every flag is a point estimate. NIST Measure wants confidence intervals or at least a stated calibration. The report has no place to put a flag-confidence number even if the extractor produced one.
- **Benchmark comparison.** No "vs. previous run" or "vs. baseline". HF `evaluate` and Weave both lead with comparison tiles; the rule-engine report is single-shot.
- **Aggregate trustworthy characteristics.** NIST names seven (valid, safe, secure, accountable, explainable, privacy, fair). The report scores against *workflow gates*, not these characteristics. Acceptable for an internal DoD gate; insufficient if reused as the substantive Measure artifact.

## 4. ISO/IEC 42001 record-keeping (re-readability in N years)

The provenance block holds three hashes (`engineVersion`, `rulesetHash`, `flagsHash`), the rules path, the flags path, and a generation timestamp. ISO/IEC 42001 traceability asks: in 3-5 years, can a successor re-read this and reconstruct what happened?

Strengths: hashes are content-addressable; ruleset hash plus rules-file path is sufficient to fetch the exact YAML from VCS; engine version pins behaviour. The footer's promise — "same inputs → identical report, byte-for-byte (except this timestamp)" — is the right re-readability statement.

Weaknesses:
- No **resolvable URL** for the ruleset (path alone won't survive a repo rename / org move).
- No **schema version** for the report itself — a future reader cannot tell whether the absence of e.g. a `confidence` field is "we didn't measure" vs "this report format predates the field".
- No **LLM-side provenance** unless `ctx.promptHash` is passed (the renderer supports it conditionally; the three committed samples do not include it).
- The rule descriptions are present but the **rule bodies are not** — see §6.

## 5. Benchmark vs current AI-eval tools (2026)

Verified-only claims; speculative entries are marked.

| Tool | Headline verdict surface | Per-item breakdown | Provenance | Notable property the rule-engine report lacks |
|---|---|---|---|---|
| **LangSmith** | Side-by-side comparison dashboards across experiments / prompt versions / models ([docs](https://docs.langchain.com/langsmith/evaluation)) | Run-level scores per evaluator; LLM-as-judge, heuristic, human, pairwise | Trace tree per run; "LangSmith Engine" suggests fixes on failures (2026) | Multi-run comparison; trace tree |
| **Inspect (UK AISI)** | Task summary + per-sample list; filterable by score status ([log-viewer](https://inspect.aisi.org.uk/log-viewer.html)) | Per-sample tabs: Messages / Scoring / Metadata; default grading `C/I/P/N` mapped to `1/0.5/0/0` ([scorers](https://inspect.aisi.org.uk/scorers.html)) | Git revision, token usage, model + tool calls per sample | Conversational trace; scorer `answer` + `explanation` fields next to each score |
| **W&B Weave** | Evaluation tile linked to Model Registry; combines dataset + scorers; side-by-side eval comparison ([docs](https://docs.wandb.ai/weave)) | Per-scorer aggregate; Weave links eval result → registered model version for "durable audit trail" | Tied to the registered model version | Eval-to-model-version binding |
| **HF `evaluate`** | Metric dict, e.g. `{'accuracy': 0.934}`; optionally with `confidence_interval` + `standard_error` ([docs](https://huggingface.co/docs/evaluate/a_quick_tour)) | Per-metric value; `EvaluationSuite` returns list of per-task dicts | `push_to_hub` writes results into a model card | Bootstrapped confidence intervals; standardised model-card section |
| **Anthropic transparency** | Transparency Hub (Feb 2026) consolidates model card + system card + safeguards + release notes ([hub](https://www.anthropic.com/transparency)); Claude Opus 4.6 system card is 244 pages ([overview](https://en.cryptonomist.ch/2026/04/12/claude-mythos-system-card/)) — *page count claim is third-party-reported, treat as speculative until cross-verified* | Capability section is comparative across benchmarks; safeguards co-located | Single canonical reference path for a model lifecycle | Capability/limitation framing co-located with the verdict |

Shape-wise, the rule-engine report is closest to **Inspect's per-sample card** (status pill + scorer rationale + metadata badges) and to **sklearn's `classification_report`** (pass/fail per class + aggregate). Where it differs: there is no comparator (no "vs. last run", no "vs. another ruleset"), no model-card-style framing block at the top, and no scorer-confidence column.

## 6. The "what's-not-here" check — rule bodies

Today the audit trail shows `rule.id`, `rule.description`, `rule.hash` (12 chars), `rule.priority`, `rule.stage`, `rule.tags`, the evaluated conditions with their observed values, and the contribution. The reader can see *what* matched but **cannot read the rule's actual YAML body** — only an English paraphrase plus the condition summary line.

This is fine for an engineer with the repo. It is **not fine** for a regulator who needs to verify that the English description is faithful to the executable rule. Two options:

- **Inline the rule body** (collapsed `<details>` block with the YAML). Maximises self-containment; bloats the file.
- **Deep-link to the rule** at the pinned commit (e.g. `https://<repo>/blob/<commit>/rules/quality-gates.yaml#L<line>` resolved from the ruleset hash). Keeps the report compact; depends on the repo staying reachable.

Hybrid recommendation: inline the YAML for the *matched* rules (typically 1-3 per report) and link-out for the skipped majority. That preserves the 30-second test while making the matched chain fully self-describing.

## 7. Replayability — discoverable from the report alone?

The three hashes plus the two file paths *are* a complete replay manifest. The footer hints at it ("same inputs → identical report, byte-for-byte"). But a regulator who has not read `02-regulatory-auditability.md` cannot tell:

- That `Ruleset hash` is a SHA-256 of canonicalised YAML (not, say, a git SHA).
- That feeding the same `flagsHash`-producing JSON back into engine `0.2.0` reproduces the verdict.
- That the `__prompt_hash` "verified" badge means the extraction was produced against the same source the rules were evaluated against.

Replayability is plumbed; replayability is not *advertised*. A short labelled "How to reproduce this verdict" block immediately under Provenance would close that gap with under 200 bytes of HTML.

## 8. Concrete recommendations (ranked by leverage)

1. **Add a system-identity header** above the verdict tile: provider, system name, system version, workflow this verdict governs, deployer-facing one-liner of what `Ready to progress` means. *(EU AI Act Art. 13 — provider identity, capabilities, non-technical specs)*
2. **Inline the YAML body of every matched rule** (collapsed `<details>`); link-out for skipped rules at the pinned ruleset URL. *(ISO/IEC 42001 traceability; Art. 13 capabilities/limitations)*
3. **Add a "Limitations & confidence" panel** that explicitly names the LLM-extractor as the non-deterministic boundary, lists which flags are LLM-derived vs measured, and shows per-flag confidence where available. *(Art. 13 limitations; NIST Measure uncertainty)*
4. **Add a "How to reproduce" block** under Provenance: literal command line that consumes the three hashes + the rules and flags paths, plus an explanation of what each hash covers. *(ISO/IEC 42001 record-keeping; Art. 12 logs)*
5. **Add a glossary / legend section**: define `Blocked` / `Needs attention` / `Ready to progress` / `Unknown`, explain the `[+]/[-]/[?]` glyphs, and explain "weight". *(Art. 13 log-interpretation guidance)*
6. **Add a human-oversight slot** (reviewer ID, decision, rationale, timestamp; empty placeholder when not reviewed) so the same template carries both the machine and the human verdict. *(Art. 14; ISO/IEC 42001 human-in-the-loop control)*
7. **Surface LLM provenance** (provider, model ID, model version, prompt template ID, prompt hash with verified/stale badge) whenever the extraction supplies it, instead of only conditionally on `ctx.promptHash`. *(Art. 12 model-invocation log; Model Cards convention)*
8. **Add a report-format `schemaVersion` field** in Provenance so the artifact is forward-compatible. *(ISO/IEC 42001 re-readability; future-proofing)*

Recommendations 1, 2, and 5 give the largest readability-per-byte gain. 3 and 7 close the "LLM boundary is invisible" gap. 4 and 8 are cheap and unblock re-audit years later. 6 is structural — empty placeholders today, populated when a project-manager / reviewer track wires in.

---

## Sources

- [EU AI Act Article 13 — Transparency and Provision of Information to Deployers](https://artificialintelligenceact.eu/article/13/)
- [EU AI Act Article 12 — Record-Keeping](https://artificialintelligenceact.eu/article/12/)
- [EU AI Act Article 14 — Human Oversight](https://artificialintelligenceact.eu/article/14/)
- [NIST AI 100-1 (AI RMF 1.0) PDF](https://nvlpubs.nist.gov/nistpubs/ai/nist.ai.100-1.pdf)
- [NIST AI RMF Playbook](https://www.nist.gov/itl/ai-risk-management-framework/nist-ai-rmf-playbook)
- [ISO/IEC 42001:2023 — AI Management Systems](https://www.iso.org/standard/42001)
- [LangSmith Evaluation docs](https://docs.langchain.com/langsmith/evaluation)
- [Inspect AI — Log Viewer](https://inspect.aisi.org.uk/log-viewer.html)
- [Inspect AI — Scorers](https://inspect.aisi.org.uk/scorers.html)
- [W&B Weave documentation](https://docs.wandb.ai/weave)
- [Hugging Face Evaluate — A quick tour](https://huggingface.co/docs/evaluate/a_quick_tour)
- [Anthropic Transparency Hub](https://www.anthropic.com/transparency)
- [Anthropic Transparency Hub launch summary](https://insights.marvin-42.com/articles/anthropic-launches-transparency-hub-to-centralize-model-cards-safeguards-and-release-notes)
- [Claude Mythos / Opus 4.6 system card overview — third-party report, page-count claim treated as speculative](https://en.cryptonomist.ch/2026/04/12/claude-mythos-system-card/)
