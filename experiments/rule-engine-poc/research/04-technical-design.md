---
title: Rule Engine POC — Technical Design
folder: experiments/rule-engine-poc/research
description: Independent technical design for the "LLM extracts, rules decide" TypeScript proof of concept; types, DSL, evaluation, audit trail, determinism, integration into the OODA Decide quadrant.
entry_point: false
---

# Rule Engine POC — Technical Design

This document proposes a design for a deterministic rule engine that consumes
LLM-produced extraction flags and emits a `Verdict` plus suggested `Act`s. It
slots into the **Decide** quadrant of the OODA plugin
(`docs/backlog/502-idea-ooda-loop-plugin-observe-orient-decide-act.md`).

The guiding principle is *separation of judgment*: the LLM is allowed to be
fuzzy when classifying a situation; the rule layer is forbidden from being
fuzzy when deciding what to do about it.

## 1. Type contracts

```ts
// Pure data; no methods, no Dates, no functions. JSON-cloneable.

export type FlagValue = string | number | boolean | null;

export interface ExtractionFlag {
  readonly key: string;                 // dot.path identifier, e.g. "claim.has_citation"
  readonly value: FlagValue;
  readonly confidence?: number;         // 0..1, LLM-self-reported, optional
  readonly source?: string;             // span id or evidence pointer
}

export interface ExtractionEnvelope {
  readonly schemaVersion: 1;
  readonly extractorId: string;         // e.g. "claim-extractor@2026-05-17"
  readonly flags: readonly ExtractionFlag[];
  readonly flagsHash: string;           // sha256 of canonicalised flags
}

export type Op =
  | "eq" | "ne" | "gt" | "lt"
  | "in" | "regex" | "exists";

export interface Predicate {
  readonly op: Op;
  readonly flag: string;                // key under test
  readonly value?: FlagValue | readonly FlagValue[]; // op-dependent
}

export type WhenClause =
  | Predicate
  | { readonly all: readonly WhenClause[] }
  | { readonly any: readonly WhenClause[] }
  | { readonly not: WhenClause };

export type Severity = "info" | "low" | "medium" | "high" | "critical";

export interface Rule {
  readonly id: string;                  // stable, unique, kebab-case
  readonly version: string;             // semver of authored content
  readonly priority: number;            // integer; higher = earlier
  readonly severity: Severity;
  readonly weight: number;              // signed contribution to score
  readonly when: WhenClause;
  readonly act: {                       // recommended action template
    readonly kind: string;              // e.g. "request_citation"
    readonly params?: Readonly<Record<string, FlagValue>>;
  };
  readonly contentHash: string;         // sha256 of canonicalised rule body
}

export interface RuleEvaluation {
  readonly ruleId: string;
  readonly ruleVersion: string;
  readonly ruleContentHash: string;
  readonly order: number;               // 0-based eval index
  readonly matched: boolean;
  readonly matchedPredicates: readonly { path: string; flag: string; op: Op; }[];
  readonly weightContribution: number;  // weight if matched else 0
  readonly severity: Severity;
  readonly act?: Rule["act"];           // present iff matched
  readonly skippedReason?: "short_circuit" | "guard_failed" | "missing_flag";
}

export type Verdict = "pass" | "warn" | "block";

export interface VerdictResult {
  readonly verdict: Verdict;
  readonly score: number;               // sum of weight contributions
  readonly dominantSeverity: Severity;
  readonly suggestedActs: readonly Rule["act"][];
  readonly evaluations: readonly RuleEvaluation[];
  readonly rulesetHash: string;
  readonly flagsHash: string;
  readonly engineVersion: string;       // semver of the engine binary
}
```

Rationale: every field needed to replay a verdict is on the result. `readonly`
everywhere prevents accidental mutation between evaluation and serialisation.
Hashes (not timestamps) are the identity primitives — a verdict from May and
one from October are bit-identical if inputs are.

## 2. DSL grammar — one example per operator

```yaml
# rules/citations.yaml
ruleset: claim-quality
version: 0.3.0
rules:
  - id: missing-citation
    version: 1.0.0
    priority: 100
    severity: high
    weight: 10
    when:
      all:
        - { op: eq,     flag: claim.kind,           value: factual }
        - { op: exists, flag: claim.citation_url } # negated below
        - { not: { op: regex, flag: claim.citation_url, value: "^https?://" } }
    act: { kind: request_citation, params: { reason: "no_http_url" } }

  - id: stale-source
    version: 1.0.0
    priority: 90
    severity: medium
    weight: 5
    when:
      all:
        - { op: gt, flag: source.age_days, value: 365 }
        - { op: lt, flag: source.age_days, value: 3650 }
    act: { kind: flag_stale }

  - id: banned-domain
    version: 1.0.0
    priority: 200
    severity: critical
    weight: 50
    when:
      op: in
      flag: source.domain
      value: ["example.invalid", "spam.test"]
    act: { kind: reject }

  - id: not-opinion
    version: 1.0.0
    priority: 50
    severity: info
    weight: 0
    when:
      not: { op: eq, flag: claim.kind, value: opinion }
    act: { kind: noop }

  - id: numeric-mismatch
    version: 1.0.0
    priority: 80
    severity: medium
    weight: 4
    when:
      op: ne
      flag: claim.year_stated
      value: 2024
    act: { kind: verify_year }
```

Operators covered: `eq`, `ne`, `gt`, `lt`, `in`, `regex`, `exists`, plus
`all` / `any` / `not` grouping. No `else`, no loops, no expressions. The DSL
is intentionally weaker than JSONLogic — every rule is a finite decision tree.

## 3. Evaluation algorithm

```
1. Load and validate ruleset (schema + duplicate-id check + regex precompile).
2. Sort rules by (priority desc, id asc). Tie-break by id is purely lexical.
3. For each rule in order:
     a. Walk the WhenClause depth-first, left-to-right.
     b. Short-circuit `all` on first false; `any` on first true.
     c. A predicate against a missing flag evaluates to false and records
        skippedReason="missing_flag" on the RuleEvaluation.
     d. Append RuleEvaluation with `order = i`.
4. Aggregate:
     score             = sum of weightContribution
     dominantSeverity  = max severity among matched rules (info<low<med<high<critical)
     suggestedActs     = matched rules' acts, in evaluation order, dedup by (kind,params)
5. Map to verdict:
     dominantSeverity == critical               -> "block"
     dominantSeverity in {high, medium} OR
        score >= warnThreshold                  -> "warn"
     else                                       -> "pass"
```

**Ordering pick: priority desc → id asc.** Priority gives the rule author
explicit control; id-asc tiebreak is the only stable, content-free tiebreak
that does not depend on file order or YAML key order.

**Conflict resolution: severity-first, weighted-sum as a secondary signal.**
Pure weighted-sum hides a `critical` finding under a pile of `info` rules;
pure severity-only loses signal when several mediums accumulate. The hybrid
keeps `critical` non-negotiable while letting score nudge the warn boundary.

Trade-offs: this is *not* a Rete network; complexity is O(rules × predicates).
That is fine for the POC scale (≤10³ rules). Migrating to Rete later is a
performance concern, not a semantic one — the verdict contract stays stable.

## 4. Audit trail

Each `RuleEvaluation` is the audit record. The full `VerdictResult` is the
trail. Make it replayable by persisting three things together:

```
trail/<flagsHash>-<rulesetHash>.json
  ├── input.envelope      (ExtractionEnvelope verbatim)
  ├── ruleset.snapshot    (canonical JSON of the rules, not the YAML)
  └── result              (VerdictResult)
```

**Diffing two trails**: canonicalise both, then compare
`evaluations[i]` pairs. The first index where `(ruleId, matched,
weightContribution, matchedPredicates)` diverges is the regression point.
Surface only diverging entries — identical prefixes are noise.

## 5. Determinism hazards

| Hazard | Mitigation |
|---|---|
| `JSON.stringify` key order | Canonicalise: sort object keys, stringify numbers in shortest round-trip form, use `\n` only. |
| Async race | Engine is fully synchronous. IO happens at the edges (load YAML, write trail). |
| `Math.random` | Banned in engine code; lint rule. |
| `Date.now()` / `new Date()` | Engine never reads wall clock. Trail timestamps live in the *caller's* envelope, not the result. |
| Regex `lastIndex` | Always use fresh `RegExp` instances per evaluation, never `/g` or `/y`. |
| `Set` / `Map` iteration | Materialise to sorted arrays before iteration. |
| `Object.entries` | Use explicit `Object.keys(...).sort()`. |
| Floating-point sum order | Sort weight contributions by `(priority desc, id asc)` before summing (already the eval order). |
| Locale-sensitive compare | All string compares use code-point compare, not `localeCompare`. |

## 6. Error handling

- **Missing flag** referenced by a predicate: predicate is false, evaluation
  records `skippedReason="missing_flag"`. Never throws.
- **Malformed rule file**: fail fast at load, before any evaluation, with the
  offending YAML path and a JSON-Schema error. No partial rulesets.
- **Empty extraction**: legal input; produces a `VerdictResult` where every
  rule with a predicate is skipped and verdict is `pass`.
- **Regex compile error**: rejected at load time; ruleset hash is never
  computed for an invalid set.
- **Duplicate rule ids**: hard error at load. Determinism depends on `id`
  being a primary key.
- **Unknown operator**: hard error at load; do not silently coerce.

## 7. Integration sketch (OODA Decide)

```mermaid
flowchart LR
  O1["Observe<br/>raw text + context"] --> O2["Orient<br/>LLM extractor"]
  O2 -- ExtractionEnvelope --> D1["Decide<br/>Rule engine"]
  D1 -- VerdictResult --> A1["Act<br/>action dispatcher"]
  D1 -. trail .-> TR[("trail store")]

  classDef llm fill:#eef,stroke:#557;
  classDef det fill:#efe,stroke:#575;
  class O2 llm
  class D1,A1 det
```

IO contracts at each boundary:

| Boundary | In | Out |
|---|---|---|
| Observe → Orient | `RawContext` (text, refs) | `RawContext` + LLM prompt |
| Orient → Decide  | `ExtractionEnvelope`     | — |
| Decide → Act     | `VerdictResult`          | `Act[]` dispatch tickets |
| Decide → Trail   | `VerdictResult` + inputs | append-only file |

The fuzzy/deterministic seam sits exactly at Orient→Decide. Anything past
that line is reproducible.

## 8. Edge cases for the POC test suite

1. Empty `flags` array → verdict `pass`, all evaluations carry `missing_flag`.
2. Two rules with identical priority — id-asc tiebreak verified.
3. Rule whose `when` references a flag absent from the envelope.
4. Regex with catastrophic backtracking input — bounded by a length guard.
5. `in` operator with a value list of one element (scalar-vs-array shape).
6. Negated `exists` (`not: { op: exists, flag: x }`) — falsy on present, null-valued flag.
7. Critical rule with `weight: 0` — still forces `block`.
8. Two acts with identical `(kind, params)` from different rules — deduped.
9. Identical inputs across two engine instances produce byte-identical JSON.
10. Adding a no-op `info` rule does not change the verdict of any prior case
    (regression-safety property).

## 9. Path from POC to production

- **Priority queue / indexed predicates** — index rules by referenced flag
  key; skip rule families when their guard flag is absent. O(rules) → O(hits).
- **Hot reload** — watch `rules/*.yaml`, recompute `rulesetHash`, swap
  atomically between requests; in-flight evaluations finish on the old set.
- **Rule unit tests** — colocated `rule-id.spec.yaml` with input envelopes
  and expected `RuleEvaluation` fragments; run in CI on every rule change.
- **Calibration harness** — replay a labelled corpus of envelopes; emit a
  confusion matrix per severity bucket; gate merges on no-regression.
- **Shadow mode** — run a candidate ruleset alongside production, diff
  trails, surface only divergences.
- **Rule lints** — unreachable rules (subsumed `when`), conflicting acts,
  weight-without-act, severity-without-weight.
- **Versioned ruleset bundles** — publish `@org/rules-claim-quality@x.y.z`
  with the same hash discipline as code dependencies.
- **Observability** — per-rule hit counters, p50/p95 evaluation time,
  ruleset-hash gauge for deploy verification.
- **Policy review loop** — every weight or severity edit requires a recorded
  rationale; the audit trail backfills calibration evidence.

The intent is that production never has to change the contract in §1; it
only changes how rules are stored, indexed, deployed, and reviewed.
