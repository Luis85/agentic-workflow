---
title: Rule Engine POC
folder: experiments/rule-engine-poc
description: Terminal-only TypeScript proof-of-concept of a deterministic rule engine that sits on top of LLM-extracted structured flags. Demonstrates the "LLM extracts, rules decide" pattern applied to the repo's own quality framework.
entry_point: true
---

# Rule Engine POC

Terminal-only TypeScript proof-of-concept of a deterministic rule engine that sits on top of LLM-extracted structured flags. The engine consumes flags and emits a verdict (`blocked` / `needs-attention` / `ready-to-progress`) with a fully replayable audit trail.

## Why

The concept comes from a [Reddit thread on AI fact-checking](https://www.reddit.com/r/artificial/) where the author argues the LLM should **never produce verdicts**, only **structured extractions** that a deterministic layer then scores:

> "The LLM in our pipeline never produces a numeric score, never produces a true/false verdict... The LLM extracts structured factual flags from source material. A deterministic Python scoring layer turns those flags into a verdict tier."

That maps perfectly onto our [OODA orchestrator concept](../../docs/backlog/502-idea-ooda-loop-plugin-observe-orient-decide-act.md):

| OODA quadrant | Role | Determinism |
|---|---|---|
| Observe | Raw signal collection (git, CI, files) | Deterministic |
| Orient | **LLM extracts structured flags** | Stochastic (constrained to extraction only) |
| Decide | **Rule engine emits verdict + suggested actions** | **Deterministic — this POC** |
| Act | Execute approved actions | Deterministic |

## Domain: the repo's own quality framework

The example rule set encodes the Definition of Done from [`docs/quality-framework.md`](../../docs/quality-framework.md) as machine-checkable rules — one rule per DoD bullet, per stage. A feature folder's verdict becomes a function of named flags and named rules; nothing about the answer depends on which way the wind was blowing when the LLM ran.

## Run it

```bash
cd experiments/rule-engine-poc
npm install
npm run demo                  # ready-implementation fixture
npm run demo:blocked-ears     # requirements stage with EARS coverage 0.6
npm run demo:blocked-s1       # any-S1-finding cross-cutting block
npm run demo:needs-attention  # design stage with S2 findings
npm run demo:ready-idea       # idea stage, DoD satisfied
npm run demo:all              # walk every fixture in turn
npm test                      # unit + reproducibility tests
```

Three output modes:

```bash
# default: human-readable text report
npx tsx src/cli.ts rules/quality-gates.yaml fixtures/ready-implementation.json

# machine-readable JSON (the full VerdictResult)
npx tsx src/cli.ts rules/quality-gates.yaml fixtures/ready-implementation.json --json

# self-contained HTML report (no external assets)
npx tsx src/cli.ts rules/quality-gates.yaml fixtures/ready-implementation.json --html reports/out.html

# generate one HTML report per fixture into reports/
npm run demo:html:all
```

The CLI exits **1** on `blocked`, **0** otherwise — usable as a CI gate.

## File map

| Path | Role |
|---|---|
| `src/types.ts` | Data contracts (`ExtractionFlags`, `Rule`, `VerdictResult`, ...) |
| `src/hash.ts` | Canonical JSON + SHA-256 — the foundation of replayability |
| `src/engine.ts` | Deterministic evaluation: severity-first verdict, weighted tally, audit trail |
| `src/loader.ts` | YAML rule file loader + schema validation + per-rule content hash |
| `src/cli.ts` | Terminal renderer + JSON / HTML modes + verdict-as-exit-code |
| `src/html-report.ts` | Self-contained HTML renderer (inline CSS, no JS) |
| `rules/quality-gates.yaml` | Example rules — Definition of Done per stage |
| `fixtures/*.json` | Mock Orient-quadrant outputs (the LLM's structured extraction) |
| `test/*.test.ts` | Unit, reproducibility, and operator coverage |
| `docs/*.md` | Architecture, DSL reference, audit trail, extension guide, OODA integration |
| `research/*.md` | Research wave that informed the design (5 angles) |

## Documentation

Detailed documentation lives under [`docs/`](docs/README.md):

- [`docs/architecture.md`](docs/architecture.md) — how the engine works, severity-first conflict resolution, determinism strategy
- [`docs/dsl-reference.md`](docs/dsl-reference.md) — full YAML grammar with every operator
- [`docs/audit-trail.md`](docs/audit-trail.md) — what's captured, how to replay, EU AI Act mapping
- [`docs/extending.md`](docs/extending.md) — adding rules, flags, fixtures; pointing the engine at a new domain
- [`docs/ooda-integration.md`](docs/ooda-integration.md) — how this POC slots into the OODA orchestrator

## Design choices and why

- **Severity-first verdict.** A `blocked` rule beats any number of `ready-to-progress` rules, regardless of weight. Verdicts are categorical tiers — exactly as the source pattern argues.
- **Determinism by construction.** Rules are sorted `[priority desc, id asc]` at load time; flags are serialised through `canonicalJson` (sorted keys) before hashing; no `Date.now`, no `Math.random`, no async, no `Object.entries` in the hot path.
- **Content-hash provenance.** Each rule carries a SHA-256 of its content; the result carries `rulesetHash` and `flagsHash`. An auditor can replay a verdict from those three artifacts alone.
- **Missing flags are not silent.** A rule that references an absent flag fails with reason `"flag missing in extraction"` — surfaced in the audit trail rather than swallowed.
- **YAML, with strict load-time validation.** Picked for diff-ability; the loader rejects malformed rules with a helpful error before any evaluation.

## What this is not

- **Not a production rule engine.** It is intentionally minimal (~250 LOC engine + loader). The technical-landscape research recommends [`json-rules-engine`](https://github.com/CacheControl/json-rules-engine) behind a thin adapter when this graduates from POC; see `research/01-technical-landscape.md` for the comparison.
- **Not opinionated about extraction.** The LLM half of the pipeline is mocked by the fixture JSON files. Wiring a real Claude / GPT extraction call is a separate POC.
- **Not yet calibrated.** Weights and severity ordering are placeholders. The critic flags this as the top risk; see `research/05-risks-critique.md` for the proposed Riskiest Assumption Tests.

## Research artifacts

Each of the five research angles produced a standalone brief under `research/`:

1. [`01-technical-landscape.md`](research/01-technical-landscape.md) — library comparison; build-vs-buy recommendation
2. [`02-regulatory-auditability.md`](research/02-regulatory-auditability.md) — EU AI Act / ISO 42001 / NIST RMF audit-trail checklist
3. [`03-positioning-jtbd.md`](research/03-positioning-jtbd.md) — JTBD, North Star, competitive positioning
4. [`04-technical-design.md`](research/04-technical-design.md) — alternative architecture sketch (deeper than the POC implementation)
5. [`05-risks-critique.md`](research/05-risks-critique.md) — failure modes, blindspots, 3 RATs to falsify first

## North Star

From the positioning research: **verdict reproducibility rate** — the percentage of `(flags, rule set) -> verdict` pairs that match byte-for-byte across two runs on the same input. The reproducibility test suite (`test/engine.test.ts` -> `describe("reproducibility")`) exercises this directly; in this POC the rate is 100% by construction.
