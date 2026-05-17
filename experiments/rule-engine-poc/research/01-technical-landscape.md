# 01 — Technical Landscape: TS/JS Rule Engines for the Decide Quadrant

**Context.** POC at `experiments/rule-engine-poc/` for the "LLM extracts, rules decide" pattern: an LLM emits structured factual flags (booleans / categoricals), a deterministic TypeScript layer turns those flags into a verdict tier. Terminal-only. Expected scale: well under 200 rules.

## Candidate libraries

### 1. `json-rules-engine` (CacheControl)

- Most-installed JS rule engine: ~350k weekly downloads, 189 dependents ([npm](https://www.npmjs.com/package/json-rules-engine)).
- Latest release `6.5.0`, Nov 2023 ([GitHub](https://github.com/CacheControl/json-rules-engine)) — about 18 months stale at time of writing; npm summary calls maintenance "low attention" but the codebase is stable and widely depended on.
- Built-in TypeScript types under `types/` ([d.ts source](https://github.com/CacheControl/json-rules-engine/blob/master/types/index.d.ts)); the old `@types/json-rules-engine` is obsolete.
- DSL: JSON rules (`all` / `any` / `not` boolean trees over fact paths) plus pluggable `Almanac` facts for dynamic lookups.
- **Audit trail story is the strongest of the candidates.** `RuleResult` exposes the full evaluated condition tree with per-condition `result` and `factResult` fields, and the engine emits success/failure events with the Almanac attached, so you can serialize the exact reasoning for each run ([rules docs](https://github.com/CacheControl/json-rules-engine/blob/master/docs/rules.md), [engine docs](https://github.com/cachecontrol/json-rules-engine/blob/master/docs/engine.md)).

### 2. `@gorules/zen-engine` (GoRules ZEN / JDM)

- Rust core with NodeJS native bindings (and a WASM build), latest `0.54.0`, ~60k monthly downloads ([npm](https://www.npmjs.com/package/@gorules/zen-engine), [docs](https://docs.gorules.io/reference/nodejs)).
- DSL: JSON Decision Model (JDM) — decision graphs of tables, expressions, and switch nodes with hit policies, authored visually in the open-source JDM Editor ([docs](https://docs.gorules.io/reference/json-decision-model-jdm)).
- Audit trail: `EvaluationOptions.trace=true` returns a structured `Trace` plus a `Performance` field per evaluation ([DeepWiki](https://deepwiki.com/gorules/zen/2.1-zen-engine)).
- TS support via package typings; native binary per platform adds install-time weight.
- Strong fit if business users will eventually edit rules in a GUI; heavier than needed for a CLI POC.

### 3. Open Policy Agent (Rego) via `@open-policy-agent/opa` or `opa-wasm`

- Production-grade policy engine; TS SDK gives typed input/result, WASM path runs in-process ([npm SDK](https://www.npmjs.com/package/@open-policy-agent/opa), [opa-wasm](https://github.com/open-policy-agent/npm-opa-wasm)).
- DSL: Rego — a separate language with a real learning curve, optimized for authorization, not flag-to-verdict scoring.
- Decision logs exist but are infra-level (OPA server / sidecar), not a Node-library-call return value. Overkill for terminal POC.

### 4. `json-logic-js`

- Tiny, portable JSON expression evaluator; inactive (`2.0.5`, 2 years old) but stable ([npm](https://www.npmjs.com/package/json-logic-js)).
- Pure expressions — no rule loop, priorities, salience, or trace structure. Would have to be wrapped to act as an engine, at which point you've built your own.

### 5. `nools`

- Rete-based, JS-native. Unmaintained for ~9 years; maintainers explicitly looking for a successor ([GitHub](https://github.com/noolsjs/nools)). Disqualified.

### 6. `hyperjump/*`

- This is a JSON Schema validation stack, not a rule engine ([npm](https://www.npmjs.com/package/@hyperjump/json-schema)). Not in scope here.

## Rete vs top-down evaluation

Rete amortises pattern matching across many rules and fact updates by caching partial matches; the trade is memory and graph-build overhead. Multiple sources are explicit that for small rule sets the overhead exceeds the gain and simpler algorithms (TREAT or brute-force sequential evaluation) win ([Wikipedia](https://en.wikipedia.org/wiki/Rete_algorithm), [HandWiki](https://handwiki.org/wiki/Rete_algorithm)). Our shape — <200 rules, one fact set per LLM extraction, no rule chaining or fact derivation — is the textbook anti-case for Rete. Linear top-down with short-circuit boolean trees is correct here.

## DSL surface trade-offs

- **JSON** — Best for diffability, schema validation, GUI authoring, and serialization into audit logs. Verbose for nested boolean logic. Chosen by `json-rules-engine`, JDM, json-logic.
- **YAML** — Same expressiveness as JSON, friendlier for humans, worse for machine round-tripping (anchors, types). No major TS engine ships YAML natively; you'd convert at load time.
- **TS functions** — Maximum expressiveness, zero serialization. Kills the "rules as data" property: you can't version, diff, or hot-reload rules without redeploying code, and the audit trail has to be reconstructed by hand. Acceptable only for rules that genuinely need arbitrary computation.

For an LLM-driven flag pipeline the rules are overwhelmingly boolean combinations over categorical fields — JSON wins.

## Audit / explainability summary

| Engine | Per-decision trace | Per-condition outcome | Format |
|---|---|---|---|
| json-rules-engine | Yes (events + `RuleResult`) | Yes (`factResult`, `result` on every node) | JSON-serializable |
| ZEN / JDM | Yes (`trace`, `performance`) | Yes (per-node) | JSON |
| OPA | Decision logs (infra) | Partial (query trace) | JSON, but out-of-band |
| json-logic-js | No | No | n/a |

## Recommendation

**Adopt `json-rules-engine` for the POC; keep a thin in-house adapter so we can swap later.** Rationale:

1. It hits the three things that actually matter for the Decide quadrant: JSON-as-data rules, first-class `RuleResult` introspection for audit, and built-in TS types.
2. At our scale (<200 rules, no fact derivation, single-shot evaluation per LLM extraction) we get nothing from Rete, and OPA/ZEN bring deployment weight we don't need in a terminal POC.
3. Maintenance staleness is the real risk. Mitigate by wrapping the engine behind a `DecisionEngine` interface (input flags → `{verdict, tier, trace}`) so a future swap to ZEN (if GUI authoring becomes a requirement) or an in-house evaluator (if we hit a feature wall) is a one-file change.

**Do not build from scratch yet.** A minimal in-house engine would re-implement boolean trees, fact resolution, priority ordering, and a trace structure — work that `json-rules-engine` already ships and that would distract from the POC's actual question (does the LLM-extracts / rules-decide split produce stable verdicts?). Revisit build-vs-buy after the POC, with concrete evidence of what the library can't express.

**Open follow-ups for the architect / pm stages**

- Rule-authoring ergonomics: do operators edit JSON directly, or do we generate it from a higher-level YAML/TS surface? (TBD — owner: ux-designer.)
- Trace persistence format and retention — needs to align with the OODA orchestrator's Observe-quadrant logging. (TBD — owner: architect.)
- Version-pinning policy given the upstream's slow release cadence. (TBD — owner: sre.)
