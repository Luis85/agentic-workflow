---
title: Rule-engine adoption — re-evaluation against the built POC
folder: experiments/rule-engine-poc/research
description: Second-pass adoption review. Compares json-rules-engine, GoRules ZEN/JDM, OPA/Rego, durable-rules, json-logic, nools, and small TS-native engines against the six constraints the POC has now hard-coded (determinism, severity-first verdict, per-rule content hashes, full audit trail, YAML DSL, sandbox scope).
entry_point: false
---

# 11 — Rule-engine adoption: re-evaluation against the built POC

## Recommendation (lead)

**Stay hand-rolled.** Keep the engine in `experiments/rule-engine-poc/src/engine.ts` as the canonical implementation. Do **not** adopt `json-rules-engine`, ZEN/JDM, OPA/Rego, or any other library at this time. The first-pass research (`01-technical-landscape.md`) recommended `json-rules-engine` behind a thin adapter *before the POC was built*. Having now produced the concrete shape — severity-first verdict, per-condition audit trail with `observed`/`reason`, content-hashed rules, canonical-JSON `rulesetHash`/`flagsHash`, weight-gate at load time, YAML loader with operator-shape validation — every candidate scores worse than what we have against the six locked-in constraints, and every adoption path is net-additive lines, not a reduction.

The first-pass call was reasonable for an empty repo. With ~400 lines of engine + loader + types in place, the build-vs-buy break-even point has already been crossed.

## Constraint-by-constraint scoring

Constraints recap (from 6 rounds of Codex review): **C1** determinism (byte-identical replay), **C2** severity-first verdict tiers, **C3** per-rule content-hash provenance, **C4** full per-condition audit trail, **C5** YAML DSL with `all`/`any`/`not` + 7 operators, **C6** sandbox scope (no operational weight leaking into the main repo).

| Candidate | C1 Determinism | C2 Severity-first | C3 Content hash | C4 Audit trail | C5 YAML DSL | C6 Sandbox-friendly | Maint. signal |
|---|---|---|---|---|---|---|---|
| **Our POC (`engine.ts`)** | Documented + enforced (no `Date.now`, no `Math.random`, sorted-key canonical JSON, sorted iteration) | Built-in (`SEVERITY_ORDER`) | Built-in (`sha256(canonicalJson(hashable))` per `LoadedRule`) | Built-in (`RuleEvaluation.conditions[]` carries `observed` + `reason`) | Native (loader is YAML-first) | Sub-1k LOC under `experiments/` | Local, owned |
| **json-rules-engine 7.3.2** ([npm](https://www.npmjs.com/package/json-rules-engine)) | Not documented. `Almanac` supports async fact providers and `successEvents` historically fire after run; non-determinism is allowed by the API surface ([issue #39](https://github.com/CacheControl/json-rules-engine/issues/39)) | No — `priority` is execution ordering, not severity classification; conflict resolution is left to the consumer | No — `toJSON()` serialises but no content hash; no version pin per rule | Yes — strongest of the libraries; `RuleResult.conditions[].result`/`factResult`/`valueResult` ([changelog](https://github.com/CacheControl/json-rules-engine/blob/master/CHANGELOG.md)) | No — JSON only, "Object options \| String json" per [docs/rules.md](https://github.com/CacheControl/json-rules-engine/blob/master/docs/rules.md) | Adds runtime dep + jsonpath-plus (RCE-class CVE history in v6→v7) | ~351k weekly DL, 7.3.2 Feb 2026, active issues (#421 Jun 2025) |
| **GoRules ZEN/JDM 0.54** ([npm](https://www.npmjs.com/package/@gorules/zen-engine), [docs](https://docs.gorules.io/changelog)) | Rust core is deterministic by construction; `EvaluationOptions.trace=true` returns a `Trace` | Hit policies on decision tables, but severity is not a first-class concept; severity must be encoded as a column | No native content hash; bundle-level versioning only | Yes — per-node trace + performance | No — JDM is JSON; YAML not first-class | Heavy: native binary per platform (`@gorules/zen-engine-linux-x64-gnu` etc.), 11 dependents on npm, install footprint ~10MB. Overkill for `experiments/` | Active (0.54, 2 months old). GoRules AI + MCP shipped 2025 — geared at hosted product, not embedded use |
| **OPA / Rego (`@open-policy-agent/opa`, `opa-wasm`)** ([opa.org](https://www.openpolicyagent.org/docs/management-decision-logs)) | Rego evaluation is deterministic; explicit ban on side effects | No — Rego returns documents/decisions; severity is a convention you encode | No — bundle SHA at the `.tar.gz` level, not per-rule | Decision logs are infra-level (HTTP shipping to a remote sink). Not a Node return value | No — Rego is a separate DSL with real learning curve | High operational overhead: WASM compile step, sidecar or in-process WASM runtime, decision-log shipper. Disproportionate for ≤1000-rule node POC | OPA itself is production-grade; Node ecosystem is thin |
| **durable-rules / `durable`** ([npm](https://www.npmjs.com/package/durable)) | Rete-based, C core; deterministic per fact set | Forward-chaining engine — wrong shape; we don't derive facts, we map flags once | No | Limited; designed for streaming, not auditable single-shot | No (JSON DSL) | 379 weekly DL, 1.3k stars but most activity is Python-side. C native dep. | Marginal — see [npmtrends](https://npmtrends.com/durable-vs-json-rules-engine-vs-json-rules-engine-simplified-vs-node-rules-vs-rule-reactor) |
| **`nools`** | Unmaintained 9y, maintainer looking for successor | n/a | No | No | No | n/a | Disqualified |
| **`json-logic-js` / `json-logic-engine`** | Pure expression evaluator | No rule loop, no priorities — not an engine | No | No (single-expression result) | No (JSON) | Tiny but you'd build the engine on top | Stable but inactive |
| **`rules-engine-ts` (andrewvo89)** | TS-native, but no determinism guarantees documented | No | No | Limited | No | Last release 2.0.4, ~3y ago | Effectively unmaintained |
| **"RulesPad" / other 2026 entrants** | No verifiable npm presence found ([search](https://www.npmjs.com/search?q=rules+engine)) | — | — | — | — | — | No signal |

### Where the scoring genuinely hurts the candidates

- **C1 determinism.** No library in the field *documents* determinism as a guarantee. `json-rules-engine` actively allows non-determinism: async fact providers, async event handlers (historically fired after `run` resolved — [issue #39](https://github.com/CacheControl/json-rules-engine/issues/39)), and `jsonpath-plus` expressions whose evaluation order across nested matches is not contractually fixed. We would have to *audit* the library to assert what we *enforce* in 200 lines.
- **C3 content hash.** None of the candidates ship per-rule content hashes. We would have to wrap every candidate to compute hashes anyway. At that point the wrapper owns the determinism story and the library is just providing a boolean tree walker — which `engine.ts` already provides in 90 lines.
- **C5 YAML.** Every candidate is JSON-first. YAML adoption is purely a loader-layer concern, which is already solved in our `loader.ts`.
- **C2 severity-first.** Every candidate uses either priority-as-order (json-rules-engine) or hit-policy/return-document (ZEN, OPA). None encode "blocked > needs-attention > ready-to-progress" as an evaluation primitive. We bolt this on every time.

The only constraint where a candidate matches or exceeds us is **C4 audit trail** — `json-rules-engine`'s `RuleResult` is genuinely good, and `valueResult`/`factResult` (added 7.2.0 Dec 2024) is the closest analogue to our `ConditionResult.observed`. Our trail is at parity for the operators we support.

## Migration cost if we adopted anyway

If we forced an adoption — say, `json-rules-engine` — here is what the diff looks like.

**Lose**
- Severity-first verdict resolution (re-implemented in adapter).
- Per-rule content hash + `rulesetHash`/`flagsHash` (re-implemented in adapter).
- YAML loader with operator-shape and weight-positive validation (re-implemented in adapter; library accepts JSON).
- Synchronous, side-effect-free guarantee (library is async-first; we would have to `await` even for pure runs).
- `exists: false` + value-op rejection at load time.

**Have to wrap**
- A `LoadedRule → Rule` translator (our `Condition` shape → library's `Condition` tree).
- A `RuleResult → RuleEvaluation` translator to keep audit-trail consumers stable.
- A custom verdict resolver to enforce severity-first over the library's success-event stream.
- A canonicalisation pass over `RuleResult.toJSON()` because we cannot rely on library-internal key order.

**Line count, ballpark**
- Today: `engine.ts` 193 + `loader.ts` 189 + `hash.ts` ~30 + `types.ts` 85 ≈ **~497 LOC owned**.
- Post-adoption: adapter + canonicaliser + severity resolver + YAML loader retained ≈ **~450 LOC owned, plus a 351k-DL transitive (with jsonpath-plus history)**. Net: same code, more attack surface, less determinism guarantee.

This is the textbook "the wrapper is the engine" trap.

## 2026 frontier-model angle

Two candidates make this an explicit story:

- **GoRules** shipped a Vertex AI + Gemini integration and a Model Context Protocol (MCP) endpoint in 2025 ([changelog](https://docs.gorules.io/changelog)). External assistants can read, modify, simulate, and test decision graphs. This is interesting for *rule authoring*, not rule *evaluation*, and is geared at GoRules' hosted product. If Specorator ever wants AI-assisted rule editing in a GUI, GoRules is the precedent — but that is a separate workflow concern from the Decide quadrant.
- **`json-rules-engine`** has no first-party LLM story. Community usage is the standard "validate LLM JSON output against rules" pattern, which we already do better.

Our shape — LLM extracts flags, deterministic engine decides — is closer to GoRules' positioning than to anything in the JS ecosystem. But "close to positioning" is not "buys us anything"; their advantage is in graph editing UX, which we don't need.

## OPA/Rego honest read

Skip it. OPA is excellent for authorisation policies distributed across services, where decision logs need to ship to a SIEM and policies are managed by a platform team independently of application code. None of those apply to a Node-only POC that:
- runs once per LLM extraction, in-process,
- expects <1000 rules,
- already produces a richer per-condition audit object than OPA's WASM trace,
- has no need for bundle distribution, partial evaluation, or remote management.

Adopting OPA would mean: a Rego DSL (different from YAML), a WASM compilation step in CI, a decision-log shipper, and Rego training for every rule author. Operational overhead is not justified. Revisit only if Specorator needs to share rules with non-Node consumers.

## What this means for the architect

- The hand-rolled engine is now the design. Any future swap is a `DecisionEngine` interface refactor; the interface boundary already exists in practice (`evaluate(rules, flags) → VerdictResult`).
- If GUI authoring ever becomes a constraint, that is when ZEN/JDM should be re-evaluated — *for the authoring surface*, with our engine still on the evaluation path or a thin re-implementation in JDM terms.
- Persistence and replay (the `trail/<flagsHash>-<rulesetHash>.json` shape from `04-technical-design.md` §4) remains the next concrete deliverable; no candidate ships this for us either.

## Risks of staying hand-rolled

| Risk | Severity | Likelihood | Mitigation |
|---|---|---|---|
| Bus factor — one author owns the engine | med | med | Engine is <200 LOC; doc the contract in `extending.md`; add `ENGINE_VERSION` bump discipline (already in place). |
| Feature creep into chaining / derived facts | med | low | Constitution Article II — separation of concerns. Anything requiring derived facts moves to a separate Orient-quadrant step, not a new engine feature. |
| Hidden non-determinism slips in | high | low | CI fixture: same flags + same rules → byte-identical `VerdictResult` JSON. Already planned as POC test #9 in `04-technical-design.md`. |
| Library matures and overtakes us | low | low | Re-evaluate at the next stage gate (Stage 4 design) or if rule count crosses ~500 rules. |

## Open follow-ups

- **Decision:** record this as an ADR once the POC graduates from `experiments/`. Title: "Use a hand-rolled deterministic rule engine in the Decide quadrant." Inputs cited: `engine.ts`, `loader.ts`, this file. *(TBD — owner: architect.)*
- **Bench:** add a `bench/` micro-benchmark against `json-rules-engine` on a 200-rule fixture to put a number on the perf claim before any production push. *(TBD — owner: sre.)*

## Sources

- json-rules-engine: [npm](https://www.npmjs.com/package/json-rules-engine), [changelog](https://github.com/CacheControl/json-rules-engine/blob/master/CHANGELOG.md), [docs/rules.md](https://github.com/CacheControl/json-rules-engine/blob/master/docs/rules.md), [issue #39 async events](https://github.com/CacheControl/json-rules-engine/issues/39), [issues board](https://github.com/cachecontrol/json-rules-engine/issues), [Snyk security](https://security.snyk.io/package/npm/json-rules-engine)
- GoRules ZEN: [npm](https://www.npmjs.com/package/@gorules/zen-engine), [changelog](https://docs.gorules.io/changelog), [Node.js SDK](https://docs.gorules.io/reference/nodejs), [GitHub](https://github.com/gorules/zen)
- OPA: [decision logs](https://www.openpolicyagent.org/docs/management-decision-logs), [WASM](https://www.openpolicyagent.org/docs/wasm), [integration](https://www.openpolicyagent.org/docs/integration)
- durable-rules: [npm `durable`](https://www.npmjs.com/package/durable), [GitHub jruizgit/rules](https://github.com/jruizgit/rules)
- rules-engine-ts: [GitHub andrewvo89](https://github.com/andrewvo89/rules-engine-ts)
- nools (disqualified): [GitHub noolsjs](https://github.com/noolsjs/nools)
- Comparison: [Nected Top-10 2026 list](https://www.nected.ai/blog/rule-engine-in-node-js-javascript), [npm trends durable vs json-rules-engine](https://npmtrends.com/durable-vs-json-rules-engine-vs-json-rules-engine-simplified-vs-node-rules-vs-rule-reactor)
