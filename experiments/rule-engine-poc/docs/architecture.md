---
title: Architecture
folder: experiments/rule-engine-poc/docs
description: Component layout, evaluation algorithm, and determinism strategy for the rule engine POC.
entry_point: false
---

# Architecture

How the engine is organised and why it produces the same answer every time.

## Module layout

```
src/
  types.ts        Pure data contracts. No logic, no I/O.
  hash.ts         canonicalJson() + sha256(). The foundation of replayability.
  engine.ts       evaluate(rules, flags) -> VerdictResult. Pure function.
  loader.ts       YAML -> LoadedRule[] with content hash + schema validation.
  html-report.ts  VerdictResult -> self-contained HTML string. Pure function.
  cli.ts          Side-effectful shell: parse argv, read files, write outputs.
```

Three layers, one direction:

```
       loader -> engine -> renderer (text | json | html)
              \         /
               types ---
```

The engine itself is a [pure function](https://en.wikipedia.org/wiki/Pure_function): same inputs, same output, no I/O, no clock, no randomness. All side effects live in `cli.ts`.

## Evaluation algorithm

```
1. Load rules (already validated and content-hashed by the loader).
2. Sort by [priority desc, id asc]. This is the only ordering that matters.
3. For each rule, evaluate its `when` clause against the flags:
     - `all`: every condition must match (AND).
     - `any`: at least one condition must match (OR).
     - `not`: inverts the inner condition's match result.
4. If matched, add (verdict, weight) to a per-verdict tally.
   Append the rule's actions to a deduplicated set.
5. After all rules: pick the verdict tier by severity, not weight.
   Severity order: blocked > needs-attention > ready-to-progress > unknown.
   Within a tier, weight only informs action prioritisation, not verdict.
6. Sort actions alphabetically. Compute rulesetHash and flagsHash.
7. Return VerdictResult — the full audit trail + verdict + provenance.
```

### Why severity-first, not weighted sum?

A weighted sum is what most fact-checking systems use: each piece of evidence adds or subtracts from a score, and a threshold picks the verdict. That works when **all evidence is commensurable** — e.g., "this source supports the claim" is comparable in kind to "this source contradicts the claim".

In our domain, evidence is **categorical**: missing EARS notation is a *gate*, not a *point deduction*. A `blocked` rule expresses "this must be fixed before progressing"; weighting it against a `ready-to-progress` rule would let positive signals drown out a real blocker. Severity-first preserves the semantics of categorical gates.

Within a tier, weight still matters: it sorts which actions are surfaced first.

## Determinism strategy

Determinism is **engineered**, not assumed. Specific hazards we guard against:

| Hazard | Mitigation |
|---|---|
| Object key ordering in JSON | `canonicalJson` sorts keys recursively before serialising |
| `Date.now()` / wall clock | Not used inside the engine; only the CLI's HTML report includes a timestamp |
| `Math.random()` / process IDs | Not used at all |
| `async` / event-loop interleaving | Engine is fully synchronous |
| `Set` iteration order | Actions are collected in a `Set` then explicitly `.sort()`-ed |
| Regex `lastIndex` | A fresh `new RegExp(...)` is constructed per evaluation; no `/g` flag |
| Loaded-file path differences | `rulesetHash` is computed from rule content, not file paths |

The output of `evaluate()` is byte-identical for identical inputs. This is exercised directly by the `describe("reproducibility")` block in `test/engine.test.ts`.

## Provenance

Three hashes anchor a verdict to its inputs:

- **`rulesetHash`** — `sha256(canonicalJson([{id, hash}, ...]))` over the sorted, loaded rules. Changes if any rule's content changes or the rule set is reordered after a content edit.
- **Per-rule `hash`** — `sha256(canonicalJson({id, priority, when, then}))`. Description is intentionally excluded so documentation edits don't invalidate the hash.
- **`flagsHash`** — `sha256(canonicalJson(flags))`. Key order in the source JSON is irrelevant.

Together with the `engineVersion`, these three fields make any verdict replayable: given the same engine version, same rules, and same flags, you reach the same answer.

## What's deliberately missing

- **No rule chaining** (`Rete`-style derived facts). At < 200 rules with a single fact set per LLM extraction, the partial-match cache is pure overhead.
- **No hot reload**. Rules are loaded once per CLI invocation.
- **No DSL macros**, **no rule inheritance**. Each rule stands on its own; copy-paste is honest.
- **No persistence**. The engine returns a value; storing it is the caller's concern.

See [`research/04-technical-design.md`](../research/04-technical-design.md) for the architect's proposal of how to evolve these toward a production rule layer.
