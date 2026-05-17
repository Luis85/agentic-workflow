---
title: Rule-engine POC — strategic re-evaluation (v2)
folder: experiments/rule-engine-poc/research
description: Second strategic pass after the workflow is concrete — config-driven targets, plan/report split, validate gate refusing verdict-shaped output, prompt-hash binding for stale-extraction detection, HTML reports. Re-checks JTBD, moat, migration story, packaging, North Star, brand alignment, and the manual-paste design choice.
status: draft
phase: discovery / frame (revisit)
author: product-strategist
supersedes_partial: research/03-positioning-jtbd.md (sections 1, 3, 5)
---

# 13 — Strategy v2: positioning after the workflow exists

## Updated positioning (one sentence)

**Specorator's rule engine is a portable contract that forces every AI-extracted JSON object to bind to the prompt that produced it before a deterministic verdict is allowed to render** — the audit trail is the product, the YAML DSL and HTML report are the surface, the manual paste step is a feature, not a regression.

## Does the JTBD hold?

Mostly — but the centre of gravity shifted. The first pass framed three JTBDs (reviewer/approver, OODA-Decide author, enterprise evaluator) and the wedge was "make agentic decisions auditable." After building the full loop, the load-bearing job is narrower and sharper: **"when an AI gave me structured output, I want to refuse to act on it unless I can prove it came from the prompt I currently have in source control."** Validate-gate-refuses-verdict-shape and prompt-hash-binding are not features layered on top of the auditability story — they *are* the story. JTBD #1 (reviewer/approver) and #3 (enterprise evaluator) survive intact. JTBD #2 (OODA-Decide) is now contingent on the OODA plugin existing and should be parked until that lands. A new JTBD has emerged that #1–#3 did not name explicitly: **"verify the extraction matches the source it was extracted from"** — this is the stale-extraction problem and is the strongest single justification for the engine's existence in a world where LLMs are cheap.

## Competitive moat — pick one

Every major framework now ships structured output (OpenAI strict mode, Anthropic tool-use JSON, Vercel AI SDK `generateObject`, LangGraph + Pydantic, CrewAI structured outputs). Structured output is table stakes. The differentiation that matters is **prompt-hash-binding plus a validate gate that refuses verdict-shaped fields** — i.e. the workflow shape, not the DSL and not the verdict tiers.

- The YAML DSL is replaceable (json-rules-engine, JDM, JSON-Logic all work). Not a moat.
- Severity-first verdict tiers are a five-line convention. Not a moat.
- The audit trail is best-in-class but `json-rules-engine` is at parity for tree walks. Modest moat.
- **The plan/paste/report loop where the prompt hash binds to the extraction and the validate gate enforces "no verdict fields" — that is genuinely unusual.** No major framework forces this contract; they all let the model emit verdict-shaped fields and trust the caller to ignore them.

Pick: **the workflow shape (prompt-hash binding + validate gate) is the moat.** Everything else is implementation.

## Migration story: paste -> API call

The split between `plan` and `report` was built for exactly this. An adopter who likes the pattern but wants real API calls swaps the single stochastic step. Concretely:

- `src/plan.ts` already writes a self-contained prompt to disk with a deterministic content hash. An adopter writes an alternative entry point — `src/orient.ts` — that takes the same prompt string, calls their chosen LLM with constrained decoding (OpenAI strict mode / Anthropic tool use / Gemini schema), writes the JSON to `extractions/<id>.json` with the same prompt-hash header.
- `src/report.ts` stays untouched. The validate gate, engine, audit trail, and HTML output do not know whether the JSON came from a paste or an API call.
- The migration is a one-file addition, not a refactor. `prompt-builder.ts`, `engine.ts`, `loader.ts`, `hash.ts`, `html-report.ts` all stay byte-identical.

The seam is stable. Confidence: high — provided the prompt-hash header contract is documented as the public interface (it currently isn't, mark `TBD — owner: architect`).

## Pricing and packaging

Three viable paths, ranked by fit to Specorator's stated non-goals ("do not turn Specorator into a hosted SaaS"):

1. **Specorator skill / track (recommended).** Ship the engine as an opt-in track under `.claude/skills/rule-engine/` or as a Stage 9 (Review) sub-skill. Value capture: increases adoption of the broader Specorator template by adding a governance surface. No direct revenue. Aligns with the Layer 0 Markdown-first ladder and the non-goal of hosted SaaS.
2. **Standalone open-source library (`@luis85/rule-engine`).** Carve out the engine + loader + validate gate into a separate package, depend on it from the Specorator track. Value capture: ecosystem reach (other agentic frameworks adopt the pattern). Cost: separate release surface, separate docs. Worth it only if external adoption signals appear after path 1.
3. **Paid SaaS (rule-pack hosting, GUI authoring, decision-log SIEM shipping).** This is GoRules' territory and Specorator's product steering explicitly forbids it ("do not turn Specorator into a hosted SaaS"). Skip unless the constitution changes.

Recommendation: **path 1 now, path 2 if external pull appears, never path 3.** Justifies the build cost because the engine reinforces the existing audit/governance arc on the product ladder without expanding scope.

## North Star check

The first pass picked **verdict reproducibility rate**. With the validate gate and prompt-hash binding now built, that metric is 100% by construction and no longer falsifiable. It has become a unit-test invariant, not a North Star.

The metric that now captures the most value is **extraction conformance rate** — the percentage of LLM extractions that pass the validate gate on first try (correct JSON shape, no forbidden verdict-shaped fields, prompt hash matches, all required-by-rule flags present). It is leading (drops before adoption drops), understandable, actionable (fixes route to prompt or schema), and measurable from the existing logs. Stale-extraction catch rate is a strong secondary — it directly measures the prompt-hash-binding feature's value, but it is too narrow to be the headline.

**Recommendation: switch the North Star to extraction conformance rate.** Target ≥ 90% on first paste; ≥ 99% on second paste after the model sees its own error. Current value `TBD — owner: prototyper` (no measurement loop yet).

## Brand alignment with Specorator

Same brand, same product. Specorator's brand promise is **workflow discipline that survives contact with stochastic AI**. The rule engine extends that promise from "discipline around agent plumbing" to "discipline inside agent decisions." The vocabulary already matches — "specs are the source of truth" in Specorator becomes "rules are the source of truth" in the rule engine; "EARS maps 1:1 to tests" becomes "flags map 1:1 to rule conditions"; "traceability matrix" becomes "audit trail." This is the same product framed at a different layer. No second-brand work needed. Risk: if the engine grows a GUI authoring surface (ZEN/JDM territory), the brand starts to fracture — flag for the Decider if that direction is ever explored.

## Open question — is the manual paste step temporary or permanent?

Surface this for the facilitator. The current docs frame paste as "lo-fi until the API integration is paid for." That is one reading. A second reading is **paste is the on-prem / air-gapped / sovereignty story** — the only mode where the LLM, the extraction, and the verdict can live on three different sides of a firewall and the audit trail still works because the prompt and the extraction are both files on disk. If permanence is the chosen frame:

- The plan/paste/report loop becomes the public interface, not a stepping stone.
- The migration story above becomes an alternative mode rather than the default future.
- Marketing reads "your LLM stays where it is; we just bind the answer to the question" — a credible enterprise-evaluator pitch.
- Engineering work shifts: better prompt rendering, better validate-gate error messages, better stale-extraction diagnostics — not API client code.

Pivot flag: if user research surfaces that adopters want the paste loop *because of* sovereignty, not despite friction, the strategic outcome shifts and the divergent-thinker should be re-engaged on what a "permanent lo-fi mode" UI looks like.

## Riskiest commercial assumption (cross-check)

The critic's riskiest *technical* assumption was "rule weights are uncalibrated." The riskiest *commercial* assumption is different and unaddressed: **that adopters will accept the manual paste step long enough for the rest of the pipeline to demonstrate value.** If they bounce at the paste step, the validate gate and the prompt-hash binding never get a chance to differentiate from any other structured-output framework. The RAT for this is a five-user usability study on the paste loop — owner: user-researcher, not prototyper.

## Handoff

To the facilitator: raise the paste-step permanence question with the Decider before Phase 3 converge. To the user-researcher: validate JTBD #1 + #3 and the new "verify extraction matches source" job; run the paste-step RAT. To the architect: document the prompt-hash header as a public contract before any API-mode migration ships.
