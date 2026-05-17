---
title: Compliance map
folder: experiments/rule-engine-poc/docs
description: Which standards and regulations the "LLM extracts, rules decide" pattern can target — what the POC ticks natively, what the adopter must still provide, what remains out of scope.
entry_point: false
---

# Compliance map

What this POC can credibly claim to support — and what it explicitly cannot — across the regulations and standards an adopter is most likely to be asked about in 2026.

> **Scope and disclaimer.** This document is *engineering reference material* for someone scoping the pattern against a compliance need. It is not legal advice and not a certification. The POC implements *part* of what each standard demands; the rest is governance, organisation, and process work the adopter does around the POC. A legal / compliance professional must sign off before any production use.

## Contents

1. [Quick map](#1-quick-map)
2. [EU AI Act (Regulation (EU) 2024/1689)](#2-eu-ai-act-regulation-eu-20241689)
3. [ISO/IEC 42001 — AI Management System](#3-isoiec-42001--ai-management-system)
4. [ISO/IEC 23894 — AI risk management](#4-isoiec-23894--ai-risk-management)
5. [NIST AI Risk Management Framework 1.0](#5-nist-ai-risk-management-framework-10)
6. [GDPR Article 22 — automated decision-making](#6-gdpr-article-22--automated-decision-making)
7. [OECD AI Principles](#7-oecd-ai-principles)
8. [What the POC ticks natively](#8-what-the-poc-ticks-natively)
9. [What is NOT in this POC](#9-what-is-not-in-this-poc)
10. [Maturity checklist before production](#10-maturity-checklist-before-production)

---

## 1. Quick map

| Standard / regulation | Where it bites | What the POC contributes | What stays the adopter's job |
|---|---|---|---|
| **EU AI Act** | Art. 11–14 (technical file, logs, transparency, oversight); Annex IV | Replayable verdict + content-hashed audit trail; deterministic decide layer; visible LLM/rule boundary | Provider identity, model card, lifetime log retention, human-oversight workflow, conformity assessment |
| **ISO/IEC 42001** | AIMS clauses 6–10 (planning, support, operation, performance, improvement) | Rule lifecycle visible in git history; decision artifacts diffable; engine-version pin | Policy, training records, internal audits, management review, corrective-action register |
| **ISO/IEC 23894** | AI risk identification, treatment, monitoring | Audit trail of every condition observation; missing-flag surface | Risk register, treatment plan, residual-risk acceptance, drift monitoring |
| **NIST AI RMF** | Govern / Map / Measure / Manage | *Measure-on-a-case-basis* artifact (per-decision); deterministic re-run | Population-level metrics, fairness audit, uncertainty quantification, model A/B harness |
| **GDPR Art. 22** | Automated decisions with legal / similarly significant effect | Audit-trail rationale (which rules fired, on which flags); right to contest is enabled by replayability | Lawful basis assessment, meaningful information notice, human review path, data-subject rights handling |
| **OECD AI Principles** | Transparency, accountability, robustness | Severity-first verdict, content hashes, no silent failures | Stakeholder engagement, ethical review, redress channel |

The pattern is strongest at **explainability** and **reproducibility** — weakest at **governance** (rule lifecycle policy, role separation) and **measurement at population scale** (calibration, fairness).

---

## 2. EU AI Act (Regulation (EU) 2024/1689)

Enforcement is staged: prohibited-practice provisions applied Feb 2025; high-risk system obligations (Annex III) apply from **2 Aug 2026** for most use cases (16-month postponement available for new / substantially modified systems per the May 2026 Digital Omnibus).

### Articles relevant to the POC pattern

| Article | Requirement | POC contribution | Adopter must add |
|---|---|---|---|
| **Art. 11 — Technical documentation** | Annex IV technical file describing the system, its components, version history, and intended purpose | `docs/architecture.md`, `docs/audit-trail.md`, ADRs, `research/*` are the engineering corpus | Provider identity, market-placement records, conformity assessment outcome, intended-purpose statement |
| **Art. 12 — Lifetime logs** | Automatic recording of events over the system's lifetime | The `VerdictResult` is the per-decision dossier; `engineVersion + rulesetHash + flagsHash + recomputed promptHash` enable replay; the recompute-on-report design closes the sidecar-paste bypass | Persistent storage (append-only, tamper-evident), retention policy, lifecycle deletion, regulator-access channel |
| **Art. 13 — Transparency to deployers** | Sufficient transparency to interpret output and use it appropriately | HTML report v3: system-identity header, "What fired", reproduce block, verdict-tier + glyph legend, action human-sentences | Provider contact, model card, expected-lifetime statement, capabilities-and-limitations sentence, log-interpretation training for deployers |
| **Art. 14 — Human oversight** | Measures enabling humans to interpret, monitor, intervene, override | The HTML report is the interpretation surface; `--skip-validate` warning is the override-visibility surface; `verified` badge with tooltip is the trust-calibration surface | Reviewer-of-record field, override workflow, two-person rule where required, training |
| **Art. 72 — Post-market monitoring** | Active monitoring after deployment | None — POC is pre-deployment | Production telemetry, drift dashboards, incident reporting |

### How the POC pattern helps

- The **severity-first verdict** keeps the categorical-tier semantics the article expects ("safe / not safe / refer to human") rather than a numeric score that obscures the gate.
- **Recompute-on-report** for the prompt hash means a verdict cannot be replayed against silently-changed source material — closes the auditor's "but the data changed" objection.
- **Forbidden verdict-shaped fields** (`verdict`, `assessment`, `conclusion`, ...) at the validate gate keep the LLM in its scoped role: extraction only. The article's "non-deterministic component" boundary is visible because we drew it.

### How the POC pattern does NOT help

- It does not classify the system's risk tier — Annex III is the adopter's call.
- It does not produce the **conformity assessment** documentation (Annex VI/VII).
- It says nothing about **CE marking** or **EU declaration of conformity**.
- It does not enforce **biometric / emotional / social-scoring** prohibitions (Art. 5) — those are out of pattern scope.

---

## 3. ISO/IEC 42001 — AI Management System

Published 2023. Sector-agnostic management-system standard. Certifiable through accredited bodies. The standard mirrors ISO 9001's clause structure.

| Clause | What the POC contributes | What stays the adopter's job |
|---|---|---|
| **6 Planning** | The OODA / Decide-quadrant framing is a documented architectural decision (`docs/ooda-integration.md`); ADRs record irreversible choices | Risk register, AI policy, role definitions |
| **7 Support** | `docs/extending.md` is the operator manual; `docs/dsl-reference.md` documents the language | Training records, competence assessments |
| **8 Operation** | Plan → AI paste → validate → report loop is documented; exit codes 0/1/2 are CI-integrable | Operational procedures, supplier oversight (if the LLM is hosted), production runbooks |
| **9 Performance evaluation** | Reproducibility tests (`test/engine.test.ts` → `describe("reproducibility")`) are the verification surface | Internal audits, management review, KPI tracking |
| **10 Improvement** | The git history is the corrective-action register; research artifacts are the lessons learned | Non-conformance handling process, CAPA, change-control sign-off |

### Strong fit

ISO/IEC 42001's emphasis on a **documented, reviewable AI process** matches Specorator's stance directly. Every rule change is a PR; every PR is reviewable; every reviewed PR has a content hash. That is the *evidence chain* the auditor wants. The standard does not require the rule engine to be deterministic — but determinism makes the evidence chain credible.

### Weak fit

The standard expects an **organisation-level AIMS** (roles, policy, top management commitment). The POC is engineering, not governance. The adopter writes the policy, identifies the AI Officer / equivalent, runs the management review, and slots this POC into the resulting framework.

---

## 4. ISO/IEC 23894 — AI risk management

Published 2023. Adapts ISO 31000 (risk management) to AI. Voluntary, frequently bundled with 42001 in audit scope.

What the POC contributes:

- **Risk identification surface**: the `unknown` verdict tier and `flag missing in extraction` reason explicitly name two AI-specific risks (insufficient input, model-extraction failure) that ISO 31000 does not enumerate.
- **Risk traceability**: every blocked verdict traces back to a specific rule, which traces back to a specific Definition-of-Done bullet, which traces back to the quality framework. The chain is replayable.

What the POC does not produce:

- The actual **risk register** with likelihood / impact / treatment.
- The **residual risk acceptance** sign-off.
- The **continuous risk-monitoring** loop (drift detection, calibration over time).

---

## 5. NIST AI Risk Management Framework 1.0

US-origin, voluntary, increasingly referenced as the "default" framework where no jurisdiction-specific regulation applies. Four functions: **Govern / Map / Measure / Manage**.

| Function | POC contribution | Adopter must add |
|---|---|---|
| **Govern** | Architecture decisions are ADR-backed; constitution is checked into git | Organisational policy, accountability assignment |
| **Map** | `docs/architecture.md` is the system context map; `research/02` + this doc map the regulatory context | Stakeholder identification, intended/foreseeable use cases |
| **Measure** | Per-decision dossier (verdict + audit trail + provenance) is a *case-basis* Measure artifact | Population-level metrics, uncertainty quantification, calibration, fairness audit |
| **Manage** | Validate gate refuses bad input; severity-first verdict prioritises blocking findings | Incident response, deployment gating, model A/B controls |

The POC is strongest at **Measure-on-a-case-basis** and weakest at the cross-cutting **Govern** function. NIST emphasises that Govern wraps the other three; the POC alone doesn't govern itself.

---

## 6. GDPR Article 22 — automated decision-making

Applies when a decision based **solely** on automated processing produces legal or similarly significant effects on a natural person. Two relevant deployment shapes for this POC:

### When Art. 22 applies

If the verdict directly determines an outcome affecting a person (hiring filter, credit, benefit eligibility), Art. 22 is in scope. The POC then needs to support:

- **Right to obtain human intervention**: the report's "What fired" section is the explanation the data subject would receive; the rule-engine verdict must be reviewable by a human with authority to overturn it.
- **Right to express their point of view**: the audit trail names which flags drove the verdict; the data subject can contest specific flags rather than the whole opaque output.
- **Right to contest the decision**: replayability means a contest can be evaluated against the exact (engine, rules, flags) tuple that produced the original verdict.

### When Art. 22 does NOT apply

The shipped example domain (Specorator workflow quality gates) operates on artifacts, not natural persons — Art. 22 doesn't bite. The pattern still helps with explainability under Art. 13–15 (transparency) and supports the controller's general accountability obligation (Art. 5(2)).

### What stays the adopter's job

- Lawful basis assessment (Art. 6)
- Meaningful information notice to data subjects (Art. 13–14)
- Data subject access request (DSAR) workflow
- DPIA when the deployment shape triggers it (Art. 35)

---

## 7. OECD AI Principles

Published 2019, updated 2024. Five principles: **inclusive growth & well-being / human-centred values & fairness / transparency & explainability / robustness, security & safety / accountability**.

The POC speaks most directly to **transparency & explainability** (the verdict is reproducible from named inputs and named rules) and **robustness** (deterministic, content-hashed, fail-closed on invalid input). The other three are organisational.

OECD has no binding force, but national AI strategies frequently reference it — a clean OECD-mapping table is useful in proposals.

---

## 8. What the POC ticks natively

The artifacts the engine actually produces, mapped to the recurring requirements above:

| Artifact | Where | Speaks to |
|---|---|---|
| `engineVersion` constant | `src/engine.ts` | EU AI Act Art. 11 (version pin); NIST Manage |
| `rulesetHash` per evaluation | `src/engine.ts` | Art. 12 (log integrity); ISO 42001 §10 (change traceability) |
| Per-rule content hash | `src/loader.ts` | Art. 12; granular change-diff between two verdicts |
| `flagsHash` per evaluation | `src/engine.ts` | Art. 12; ties verdict to the exact extraction |
| `promptHash` recomputed on report | `src/prompt-hash.ts`, `src/report.ts` | Art. 12; closes paste-the-sidecar bypass |
| Per-condition `observed` + `reason` | `src/engine.ts` audit trail | Art. 13 (rationale); GDPR Art. 22 (point of view); NIST Measure |
| Forbidden verdict-shaped fields | `src/validate.ts::FORBIDDEN_FIELDS` | LLM/rule boundary visibility; auditor's "what's deterministic" question |
| Validate gate refusing bad input | `src/validate.ts` + `src/report.ts` | NIST Manage; ISO 42001 §8 |
| `--skip-validate` warning banner | `src/html-report.ts` | Art. 14 (oversight visibility); auditor's override audit |
| HTML report sections | `src/html-report.ts` | Art. 13 (transparency to deployers); auditor's 30-second test |
| Verdict-tier glossary + glyph legend | `src/html-report.ts` | Art. 13 (interpretation guidance) |
| Reproduce-command block | `src/html-report.ts` | Art. 12 (replay manifest) |
| Mode label_set candidates (future) | `research/18` | Art. 13 (deployer-appropriate language) |

---

## 9. What is NOT in this POC

Be honest about boundaries when scoping. The POC does NOT provide:

- **Provider identity / model card / intended-purpose statement** — these are organisational outputs, not engineering ones.
- **Persistent audit log storage** — the `VerdictResult` is a return value; durable retention is the caller's job.
- **Tamper-evidence** — no hash chain across decisions, no signed receipts. Adopters needing Art. 12 strictness should layer signed envelopes or anchor hashes externally.
- **Fairness / bias audit of rule weights** — `severity-first` is a normative choice. It is *visible* in YAML; it has not been *reviewed for disparate impact*. That review is the adopter's.
- **Calibration of flag values** — whether the LLM's `requirements_ears_coverage: 0.85` reflects reality is unmeasured. Calibration is a population-level activity the POC cannot do alone.
- **Drift monitoring** — no telemetry, no verdict-distribution dashboard. Production deployment needs this on top.
- **Conformity assessment / CE-marking artifacts** — out of scope; the technical file feeds in, not out.
- **Privacy controls** — no PII handling, no data minimisation, no encryption at rest. Adopters processing personal data layer these.
- **Model A/B harness** — the engine evaluates one rule set against one flag set. Comparing two engine versions or two rule sets requires harness work.
- **Right-to-erasure cascade** — if an extraction is deleted, the report referencing it is not automatically invalidated. Lifecycle is the adopter's job.

---

## 10. Maturity checklist before production

If an adopter wants to take the pattern into a regulated production deployment, here is the minimum work the POC implies they still need to do. The numbers are illustrative effort, not commitments.

| Area | Item | Effort (rough) |
|---|---|---|
| **Governance** | AI policy, role definitions, AIMS scope (ISO 42001 §4–5) | 1–2 weeks |
| **Risk management** | Risk register + treatment plan (ISO 23894) | 1 week |
| **Provider documentation** | Model card, intended-purpose statement, capabilities and limitations | 1 week |
| **Storage & retention** | Per-decision dossier storage with retention policy + tamper-evidence (S3 + object-lock or equivalent) | 1–2 weeks |
| **Human oversight** | Reviewer-of-record workflow, override audit, two-person rule where required | 1 week |
| **Calibration** | Define and run a calibration study on flag values vs ground truth | 2–4 weeks |
| **Fairness audit** | Review severity weights and `disallowed_values` for disparate impact | 1–2 weeks |
| **Telemetry / drift** | Verdict-distribution dashboards; weekly drift report | 1 week |
| **Incident response** | Runbook for: stale extraction in production, schema mismatch, rule regression | 1 week |
| **Legal sign-off** | DPIA (if applicable), Art. 22 lawful-basis assessment, conformity assessment | external |
| **CI integration** | API extractor replacing the paste step; budget caps; rate limiting | 1 week — see [`research/15-ci-operations.md`](../research/15-ci-operations.md) |

The pattern accelerates the engineering side of this list. It does not accelerate the governance side, and adopters who treat the POC as "compliance solved" will fail audit. The right framing is: *the POC gives you the evidence chain; the chain still needs to be governed*.

---

## References

- EU AI Act (Regulation (EU) 2024/1689): https://artificialintelligenceact.eu/
- ISO/IEC 42001:2023 — AI management system: https://www.iso.org/standard/81230.html
- ISO/IEC 23894:2023 — AI risk management: https://www.iso.org/standard/77304.html
- NIST AI Risk Management Framework 1.0 (AI 100-1): https://nvlpubs.nist.gov/nistpubs/ai/nist.ai.100-1.pdf
- GDPR Art. 22 (Regulation (EU) 2016/679): https://gdpr-info.eu/art-22-gdpr/
- OECD AI Principles: https://oecd.ai/en/ai-principles

Earlier research on this topic in this POC:

- [`research/02-regulatory-auditability.md`](../research/02-regulatory-auditability.md) — first regulatory pass at engine maturity
- [`research/20-report-auditor-readability.md`](../research/20-report-auditor-readability.md) — auditor reading-path audit of the HTML report at workflow maturity
