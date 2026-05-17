---
title: Rule Engine POC
folder: experiments/rule-engine-poc
description: Terminal-only TypeScript proof-of-concept of a deterministic rule engine that sits on top of LLM-extracted structured flags. Two commands — plan + report — frame the end-to-end loop from feature folder to HTML verdict.
entry_point: true
---

# Rule Engine POC

Terminal-only TypeScript proof-of-concept of the **"LLM extracts, rules decide"** pattern. The engine consumes structured flags and emits a verdict (`blocked` / `needs-attention` / `ready-to-progress` / `unknown`) with a fully replayable audit trail; an HTML report renders the verdict for humans.

## The end-to-end loop

```
1. Add content to the project       (e.g., a feature folder under specs/)
2. npm run plan                     -> writes one extraction prompt per target
3. Paste prompt into Claude/ChatGPT -> AI emits structured JSON flags only
4. Save JSON to extractions/<id>.json
5. npm run report                   -> engine evaluates, HTML opens in browser
```

Configured by a single `rule-engine.config.json` that names targets and the paths to analyse for each. See [`docs/workflow.md`](docs/workflow.md) for the full sequence.

## Why this pattern

The concept comes from a [Reddit thread on AI fact-checking](https://www.reddit.com/r/artificial/) where the author argues the LLM should **never produce verdicts**, only **structured extractions** that a deterministic layer then scores:

> "The LLM in our pipeline never produces a numeric score, never produces a true/false verdict... The LLM extracts structured factual flags from source material. A deterministic Python scoring layer turns those flags into a verdict tier."

That maps cleanly onto our [OODA orchestrator concept](../../docs/backlog/502-idea-ooda-loop-plugin-observe-orient-decide-act.md):

| OODA quadrant | Role | Determinism |
|---|---|---|
| Observe | Raw signal collection (file walk) | Deterministic |
| Orient | **LLM extracts structured flags** | Stochastic (constrained to extraction only) |
| Decide | **Rule engine emits verdict + suggested actions** | **Deterministic — this POC** |
| Act | Execute approved actions | Deterministic |

## Domain example: the repo's own quality framework

The shipped rule set ([`rules/quality-gates.yaml`](rules/quality-gates.yaml)) encodes the per-stage Definition of Done from [`docs/quality-framework.md`](../../docs/quality-framework.md). Every DoD bullet becomes one rule. Flags are documented in [`rules/flag-schema.yaml`](rules/flag-schema.yaml) — the contract between the AI extractor and the engine.

A feature folder's verdict becomes a function of named flags and named rules; nothing about the answer depends on which way the wind was blowing when the LLM ran.

## Get started

```bash
cd experiments/rule-engine-poc
npm install
npm test                          # 123 tests in <10s
```

### Run the workflow against a real feature

The shipped config points at two real feature folders (`specs/astro-product-page/` and `specs/shape-b-branching-adoption/`). Walk the loop:

```bash
# 1. Generate one extraction prompt per target
npm run plan

# 2. Open prompts/astro-product-page.md, copy contents, paste into your AI tool.
#    Save the JSON response (the object inside <output>...</output>) to:
#      extractions/astro-product-page.json

# 3. Render reports and open the first in your browser
npm run report
```

Useful flags:

```bash
npm run plan   -- --target astro-product-page
npm run report -- --no-open
npm run report -- --target shape-b-branching-adoption
```

Exit codes from `report`: `0` = no blockers, `1` = at least one `blocked`, `2` = missing or malformed extraction.

### Run a single-shot evaluation (legacy / fixtures)

The original single-shot CLI is preserved for testing and fixture-based demos:

```bash
npm run demo                  # ready-implementation fixture
npm run demo:blocked-ears     # requirements stage with EARS coverage 0.6
npm run demo:blocked-s1       # any-S1-finding cross-cutting block
npm run demo:needs-attention  # design stage with S2 findings
npm run demo:ready-idea       # idea stage, DoD satisfied
npm run demo:html:all         # one HTML report per fixture into reports/
```

## File map

| Path | Role |
|---|---|
| `rule-engine.config.json` | Targets + paths + directory layout |
| `rules/quality-gates.yaml` | Definition-of-Done-as-rules |
| `rules/flag-schema.yaml` | Documentation of every flag (type, description, example) |
| `rules/action-glossary.yaml` | Render-only sidecar: maps each action slug to a human imperative sentence + optional urgency/category |
| `src/types.ts` | Data contracts |
| `src/hash.ts` | Canonical JSON + SHA-256 — the foundation of replayability |
| `src/engine.ts` | Deterministic evaluation: severity-first verdict, weighted tally, audit trail |
| `src/loader.ts` | YAML rule loader + schema validation + per-rule content hash |
| `src/config.ts` | Config loader + validator |
| `src/flag-schema.ts` | Flag schema loader + coverage diff |
| `src/context.ts` | Walks target paths, collects file contents with truncation |
| `src/prompt-builder.ts` | Builds the AI extraction prompt — role, schema, source, forcing function |
| `src/prompt-hash.ts` | Canonical prompt hashing — binds an extraction to the prompt it was produced against |
| `src/validate.ts` | Validate-gate logic: forbidden-fields check, type check against flag schema, `__prompt_hash` binding |
| `src/validate-cli.ts` | `npm run validate` — runs the validate gate as a standalone command |
| `src/plan.ts` | `npm run plan` — generates prompts |
| `src/report.ts` | `npm run report` — validates (unless `--skip-validate`), runs engine, renders HTML, opens browser |
| `src/cli.ts` | Single-shot escape hatch for fixture-based testing |
| `src/html-report.ts` | Self-contained HTML renderer (inline CSS, no JS) — system-identity header, verdict banner + tier glossary, what-fired section, audit trail (non-matched rules collapsed), reproduce block |
| `src/action-glossary.ts` | Loader for `rules/action-glossary.yaml`; coverage diff (undocumented / unused slugs). Render-only — never touched by the engine |
| `src/open-browser.ts` | Best-effort `xdg-open` / `open` / `start` |
| `fixtures/*.json` | Mock extractions for the single-shot demos |
| `test/*.test.ts` | 123 tests across engine, loader, hash, config, schema, context, prompt-builder, prompt-hash, validate, action glossary, report flow |
| `docs/*.md` | Architecture, DSL reference, audit trail, workflow, extension guide, OODA integration |
| `research/*.md` | 16 research artifacts spanning technical landscape, regulatory, positioning, design alternatives, risks, independent review, workflow risks, plan/report architecture, user flow, prompt patterns, adoption revisit, re-review at HEAD, strategy v2, new failure modes, CI operations, JTBD switch interviews |

## Documentation

| Doc | Read when |
|---|---|
| [`docs/workflow.md`](docs/workflow.md) | You want to run the plan / paste / report loop end-to-end. |
| [`docs/architecture.md`](docs/architecture.md) | You want to understand how the engine is built and why it's deterministic. |
| [`docs/dsl-reference.md`](docs/dsl-reference.md) | You're writing or reading a rule file — every YAML operator. |
| [`docs/audit-trail.md`](docs/audit-trail.md) | You want to replay a verdict, diff two verdicts, or map to EU AI Act / ISO 42001 requirements. |
| [`docs/extending.md`](docs/extending.md) | You want to add rules, flags, or fixtures. |
| [`docs/ooda-integration.md`](docs/ooda-integration.md) | You want to understand how this POC slots into the OODA orchestrator. |

## What this is not

- **Not a production rule engine.** Intentionally minimal. The technical-landscape research recommends [`json-rules-engine`](https://github.com/CacheControl/json-rules-engine) behind a thin adapter when this graduates from POC.
- **Not opinionated about which AI tool.** The prompt is engineered to work with any frontier model (Claude / GPT / Gemini); the paste step is intentionally manual.
- **Not yet calibrated.** Weights and severity ordering are placeholders. The critic flags this as the top risk; see [`research/05-risks-critique.md`](research/05-risks-critique.md) and [`research/07-workflow-risks.md`](research/07-workflow-risks.md) for the proposed Riskiest Assumption Tests.
- **Not leaking into the main repo.** Stays self-contained under `experiments/rule-engine-poc/`. No `/spec:status` wiring, no plugin packaging, no library yet — those are downstream of the POC.

## Research

16 research artifacts under [`research/`](research/) informed the design across successive waves:

| # | Angle |
|---|---|
| 01 | Technical landscape — TS/JS rule engines, build vs adopt |
| 02 | Regulatory & auditability — EU AI Act, ISO 42001, NIST RMF |
| 03 | Positioning, JTBD, North Star metric |
| 04 | Architecture (alternative deeper sketch) |
| 05 | Risks & critique (engine layer) |
| 06 | Independent review of the POC at HEAD |
| 07 | Workflow failure modes & RATs |
| 08 | Plan/report workflow architecture |
| 09 | User-flow audit & friction points |
| 10 | LLM extraction prompt patterns |
| 11 | Rule-engine adoption revisit |
| 12 | Re-review at HEAD |
| 13 | Strategy v2 |
| 14 | New failure modes |
| 15 | CI operations |
| 16 | JTBD switch interviews |

## North Star

From the positioning research: **verdict reproducibility rate** — the percentage of `(flags, rule set) -> verdict` pairs that match byte-for-byte across two runs on the same input. The reproducibility test suite (`test/engine.test.ts -> describe("reproducibility")`) exercises this directly; in this POC the rate is 100% by construction.
