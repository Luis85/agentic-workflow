# 02 — Regulatory & Auditability Landscape

**Scope:** What the EU AI Act, ISO/IEC 42001, ISO/IEC 23894, and NIST AI RMF 1.0 demand of an AI-derived decision pipeline, mapped against the "LLM extracts, rules decide" architecture chosen for the `experiments/rule-engine-poc/` proof of concept.

**Anchoring quote (Reddit, AI fact-checking thread):** *"Architectures that internalize the verification tax upfront have a clearer path to high-stakes domains than ones that ignore it. The EU AI Act will accelerate that distinction."*

---

## 1. EU AI Act — the binding instrument

The Act applies progressively, with full roll-out by **2 August 2027**; the bulk of high-risk obligations and Article 50 transparency rules become enforceable on **2 August 2026**, and the May 2026 Digital Omnibus added a 16-month postponement for *new or substantially modified* Annex III systems ([implementation timeline](https://artificialintelligenceact.eu/implementation-timeline/), [Travers Smith summary](https://www.traverssmith.com/knowledge/knowledge-container/eu-agrees-to-delay-key-ai-act-compliance-deadlines/)). Annex III covers biometrics, critical infrastructure, education, employment, essential services, law enforcement, migration, and justice — exactly the domains where "rules decide" pays off.

Four articles dominate the audit surface:

- **Article 12 — Record-keeping.** High-risk systems must produce automatic logs over their lifetime that are sufficient to identify risk situations, support post-market monitoring, and trace each use (start/end timestamps, reference data, input that produced a match, persons verifying results) ([Art. 12](https://artificialintelligenceact.eu/article/12/), [ISMS.online primer](https://www.isms.online/iso-42001/eu-ai-act/article-12/)).
- **Article 13 — Transparency to deployers.** Operation must be "sufficiently transparent" to let deployers interpret output; instructions for use must cover capabilities, limitations, intended purpose, foreseeable misuse, and how to read logs ([Art. 13](https://artificialintelligenceact.eu/article/13/)). Explainability is defined as *"level of understanding how the AI-based system came up with a given result."*
- **Article 14 — Human oversight.** Designs must allow a competent person to interpret output, override, or stop the system; some use cases require two-person verification ([Art. 14](https://artificialintelligenceact.eu/article/14/)).
- **Article 11 + Annex IV — Technical documentation.** Provider must keep a dossier (system description, data governance, validation, risk management, post-market plan) regulators can demand.

## 2. ISO/IEC 42001 — the AI Management System standard

ISO/IEC 42001:2023 is the first certifiable AIMS standard ([ISO page](https://www.iso.org/standard/42001), [Microsoft offering](https://learn.microsoft.com/en-us/compliance/regulatory/offering-iso-42001)). It demands lifecycle controls covering **bias assessments, explainability, data governance, security, human-in-the-loop, continuous performance tracking, drift detection, and audit trails**, plus Clause 9.2 internal audits at planned intervals. Traceability — data provenance, model traceability, explainability records, audit logs — is treated as a first-class control objective.

## 3. ISO/IEC 23894 — risk management companion

ISO/IEC 23894:2023 extends ISO 31000 to AI-specific risks (opacity, data dependency, adaptation) and is intended to sit alongside 42001 and NIST AI RMF ([ISO page](https://www.iso.org/standard/77304.html), [ANSI explainer](https://blog.ansi.org/ansi/iso-iec-23894-2023-ai-risk-management/)). It explicitly calls out **real-time analytics, audit trails, and incident detection** as monitoring obligations, and **human-in-the-loop** as a treatment strategy.

## 4. NIST AI RMF 1.0 — voluntary but expected

NIST AI 100-1 organises trustworthy-AI work into **Govern, Map, Measure, Manage** ([NIST AI RMF](https://www.nist.gov/itl/ai-risk-management-framework), [PDF](https://nvlpubs.nist.gov/nistpubs/ai/nist.ai.100-1.pdf)). Seven characteristics: valid/reliable, safe, secure/resilient, accountable/transparent, **explainable/interpretable**, privacy-enhanced, fair-with-bias-managed. The framework names *inscrutability* as the failure mode our architecture is built to avoid.

## 5. What counts as an "auditable decision"?

Across the four frameworks, regulators/auditors converge on the same dossier per decision:

| Artifact | Purpose | Source frameworks |
|---|---|---|
| Decision ID + timestamp + actor | Identify what happened, when, by whom | AI Act Art. 12; 42001 |
| Input snapshot (raw + redacted) | Reproduce the case | Art. 12; 23894 |
| Source citations behind every flag | Ground LLM output in evidence | Art. 13; NIST Measure |
| Flag provenance (model, prompt, version, temperature, token usage) | Tie extractions to a model-card entry | Model Cards (Mitchell et al., 2019) |
| Rule set version + hash | Pin the deterministic logic that fired | 42001 traceability; Art. 11 |
| Triggered rules + verdict | Explainable chain `flags → rules → verdict` | Art. 13; NIST Explainable |
| Confidence / calibration data | Support human oversight | Art. 14; NIST Measure |
| Human override record | Evidence of oversight | Art. 14; 42001 |
| Replay manifest (rule + flag + input hash) | Deterministic re-execution | 23894 monitoring; 42001 audit |

Supporting documentation patterns: **model cards** for the LLM extractor, **datasheets/data cards** for any reference data, and a **decision log** that is the per-case row of the table above ([Model Cards](https://www.researchgate.net/publication/330268857_Model_Cards_for_Model_Reporting), [Data Cards](https://www.datacentricai.org/neurips21/papers/112_CameraReady_Data_Cards.pdf)).

## 6. How "LLM extracts, rules decide" maps to the requirements

**Native wins:**

- *Explainability (Art. 13, NIST).* The verdict is a pure function of named flags and named rules — a regulator can read the chain in plain language without probing the LLM.
- *Replayability (Art. 12, 42001).* Given pinned rule version + stored flags, the verdict is byte-identical on re-run. The LLM extraction step is the only nondeterministic boundary, and it is logged.
- *Human oversight (Art. 14).* Rule outcomes are inspectable; an overseer can disagree with one flag and see the downstream verdict change.
- *Separation of duty.* Rule changes go through code review/governance independently of model swaps — clean fit with 42001 change-control.

**Still requires deliberate work:**

1. **Rule-change governance** — rules need semver, signed releases, an ADR-style rationale per change, and an "as-of" lookup so old decisions stay reproducible.
2. **Flag-extraction calibration** — LLM flag accuracy must be measured per flag type (precision/recall, drift), not just overall; this is the NIST *Measure* gap.
3. **Bias review** — both layers can encode bias. Rules need a fairness audit (disparate-impact testing on historical inputs); LLM flags need subgroup evaluation.
4. **Explainability *presentation*** — Art. 13 demands the deployer can interpret output; a JSON trace is not enough. Need a human-readable "why" view.
5. **Source-citation integrity** — flags must carry verifiable spans/URIs into source documents; otherwise "grounded" is a claim, not an artifact.
6. **Post-market monitoring (Art. 72)** — incident channel, drift alerts, periodic re-validation against ground truth.
7. **Technical-file maintenance (Art. 11 / Annex IV)** — the dossier is a living document, not a one-off.

---

## 7. Audit-trail checklist — what the POC MUST capture per decision

To be defensible under the EU AI Act and ISO/IEC 42001, every verdict the POC emits must persist:

- [ ] **Decision envelope** — UUID, UTC timestamp, deployer/operator identity, system version.
- [ ] **Input record** — raw input hash + stored payload (with PII redaction policy noted).
- [ ] **Model invocation log** — LLM provider, model ID, model version/snapshot, prompt template ID + hash, temperature/seed, token counts, latency.
- [ ] **Extracted flags** — structured object, each flag tagged with `{name, value, confidence, source_span(s), source_uri}`.
- [ ] **Rule set pin** — rule-engine version, ruleset semver, content hash, link to signed release.
- [ ] **Rule trace** — ordered list of evaluated rules with `{rule_id, version, inputs, matched: bool, output}`.
- [ ] **Verdict** — final decision, severity, machine-readable code, plus human-readable rationale string composed from triggered rules.
- [ ] **Confidence + uncertainty** — calibrated score and the abstention threshold applied.
- [ ] **Human-oversight record** — reviewer ID, action (accept/override/escalate), timestamp, rationale, two-person flag where required by Art. 14.
- [ ] **Replay manifest** — minimal tuple `{input_hash, ruleset_hash, flag_set_hash}` that reproduces the verdict offline.
- [ ] **Cross-references** — pointer to the model card, ruleset changelog entry, and the relevant Annex IV technical-file section.
- [ ] **Retention + integrity** — append-only store, tamper-evident (hash chain or WORM), retention period aligned with Art. 19 (≥ 6 months unless sectoral law says longer).
- [ ] **Incident hook** — a decision flagged as anomalous must auto-emit a post-market monitoring event (Art. 72).

If a verdict is missing any of the bold items above, treat it as a **non-conforming decision** under the 42001 internal-audit clause and quarantine it from downstream use.

---

## Sources

- [EU AI Act Article 12 — Record-Keeping](https://artificialintelligenceact.eu/article/12/)
- [EU AI Act Article 13 — Transparency](https://artificialintelligenceact.eu/article/13/)
- [EU AI Act Article 14 — Human Oversight](https://artificialintelligenceact.eu/article/14/)
- [EU AI Act Implementation Timeline](https://artificialintelligenceact.eu/implementation-timeline/)
- [Travers Smith — EU agrees to delay key AI Act compliance deadlines](https://www.traverssmith.com/knowledge/knowledge-container/eu-agrees-to-delay-key-ai-act-compliance-deadlines/)
- [Annex III — High-Risk AI Systems](https://artificialintelligenceact.eu/annex/3/)
- [ISO/IEC 42001:2023 — AI Management Systems](https://www.iso.org/standard/42001)
- [Microsoft Compliance — ISO/IEC 42001 offering](https://learn.microsoft.com/en-us/compliance/regulatory/offering-iso-42001)
- [ISO/IEC 23894:2023 — AI Risk Management Guidance](https://www.iso.org/standard/77304.html)
- [ANSI Blog — ISO/IEC 23894 explainer](https://blog.ansi.org/ansi/iso-iec-23894-2023-ai-risk-management/)
- [NIST AI Risk Management Framework](https://www.nist.gov/itl/ai-risk-management-framework)
- [NIST AI 100-1 (AI RMF 1.0) PDF](https://nvlpubs.nist.gov/nistpubs/ai/nist.ai.100-1.pdf)
- [Mitchell et al. — Model Cards for Model Reporting](https://www.researchgate.net/publication/330268857_Model_Cards_for_Model_Reporting)
- [Pushkarna et al. — Data Cards](https://www.datacentricai.org/neurips21/papers/112_CameraReady_Data_Cards.pdf)
- [ISMS.online — Is your AI logging Article 12-ready?](https://www.isms.online/iso-42001/eu-ai-act/article-12/)
