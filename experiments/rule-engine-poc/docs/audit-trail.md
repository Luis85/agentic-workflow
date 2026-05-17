---
title: Audit trail and replay
folder: experiments/rule-engine-poc/docs
description: What the rule engine captures per verdict, how to replay a decision, and how this maps to EU AI Act explainability requirements.
entry_point: false
---

# Audit trail and replay

Every call to `evaluate()` returns a fully self-describing `VerdictResult`. The article's core promise — "anyone can audit which sources contributed how much to a given verdict" — is met by what's in this object.

## What gets captured

```ts
interface VerdictResult {
  verdict: Verdict;                    // categorical tier (severity-first)
  weightedTally: WeightedTally;        // weight contributed per tier
  actions: string[];                   // deduplicated, alphabetically sorted
  evaluations: RuleEvaluation[];       // one per rule, in deterministic order
  rulesetHash: string;                 // sha256 of (sorted rule ids + their hashes)
  flagsHash: string;                   // sha256 of the canonical-JSON flags
  engineVersion: string;               // pinned at the top of engine.ts
}

interface RuleEvaluation {
  rule: LoadedRule;                    // including its content hash + source file
  matched: boolean;
  conditions: ConditionResult[];       // one entry per condition, in declaration order
  contribution?: {                     // only present when matched
    verdict: Verdict;
    weight: number;
    actions: string[];
  };
}

interface ConditionResult {
  condition: Condition;                // the original condition shape
  matched: boolean;
  observed: FlagValue | undefined;     // what the engine actually saw
  reason?: string;                     // e.g., "flag missing in extraction"
}
```

For any rule in `evaluations`, you can answer:

- Did it match? (`matched`)
- What did each condition see? (`conditions[*].observed`)
- Why didn't it match if it should have? (`conditions[*].reason`)
- What did it contribute to the verdict? (`contribution`)
- What version of the rule did we evaluate? (`rule.hash`)
- Where is the rule defined? (`rule.sourceFile`, `rule.sourceIndex`)

## Replay

To replay a verdict you need three things, all present in the result:

1. The **engine version** (`engineVersion`).
2. The **rule set** — pinnable via `rulesetHash` and the individual rule hashes.
3. The **flags** — pinnable via `flagsHash`.

Replay procedure:

```bash
# 1. Pin the engine at the recorded version (git tag or commit).
git checkout v0.1.0

# 2. Re-run the engine against the same rule file and same flags.
npx tsx src/cli.ts rules/quality-gates.yaml fixtures/ready-implementation.json --json > replay.json

# 3. Compare hashes.
jq '.rulesetHash, .flagsHash, .verdict' replay.json
# Must match the recorded values.
```

Because the engine is a pure synchronous function over canonicalised inputs, the replay verdict and audit trail will be byte-identical (modulo the HTML report's timestamp footer).

## Diffing two verdicts

A change in a verdict between two runs is one of three things:

| `engineVersion` differs | `rulesetHash` differs | `flagsHash` differs | Diagnosis |
|---|---|---|---|
| yes | — | — | Engine behaviour change. Read the engine changelog. |
| no | yes | — | Rule edit. Compare per-rule hashes to find which rules changed. |
| no | no | yes | Extraction changed. The LLM saw different inputs or produced different flags. |
| no | no | no | The verdict cannot have changed; this is a bug. |

The per-rule `hash` lets you bisect a rule-edit diff without comparing the YAML text.

## Mapping to EU AI Act explainability

From `research/02-regulatory-auditability.md`, an auditable AI-derived decision under EU AI Act Articles 11–14 needs a per-decision dossier with the following parts. Our `VerdictResult` plus the HTML report cover them as follows:

| Required artifact | Covered by | Status |
|---|---|---|
| Decision envelope (input + output) | `flagsHash` + `verdict` | yes |
| Input hash | `flagsHash` | yes |
| Model invocation log | LLM extraction layer | **out of scope for the POC** — needs upstream Orient capture |
| Flags with source spans | LLM extraction layer | **out of scope for the POC** — needs spans in extraction schema |
| Ruleset version + hash | `rulesetHash` + per-rule `hash` | yes |
| Ordered rule trace | `evaluations` in deterministic order | yes |
| Verdict + rationale | `verdict` + matched `conditions`, surfaced on the HTML report as the **what-fired section** with human sentences from `rules/action-glossary.yaml` | yes |
| Human-readable "why" presentation (Art. 13) | HTML report: system-identity header, verdict-tier glossary + glyph legend, what-fired section, reproduce block | yes — closes [research/02 §6 item 4](../research/02-regulatory-auditability.md) |
| Confidence | n/a (verdicts are categorical) | by design |
| Human-oversight record | Caller's responsibility (Act-phase gate) | **upstream** |
| Replay manifest | `engineVersion` + the two hashes, plus the on-page reproduce block that prints the exact `npm run report` invocation | yes |

The pattern handles the **decide** half of the audit chain; the **observe / orient** half (provenance of the raw signals and the LLM extraction) is upstream and must be captured separately.

The HTML report is the explainability surface for non-technical readers: the JSON `VerdictResult` satisfies machine-readable audit, and the rendered report satisfies the Art. 13 requirement that a deployer can interpret the output without reading the trace. The reproduce block prints the three replay anchors (`engineVersion`, `rulesetHash`, `flagsHash`) plus the recomputed `promptHash` so a reader can re-run the exact verdict from the page itself.

## What this does not give you

- **No fairness audit.** Severity ordering and weights encode normative choices. They are visible (in YAML) but not yet reviewed.
- **No calibration data.** Whether a verdict tier actually predicts the outcome the rule intends to predict is an open empirical question. See `research/05-risks-critique.md` for proposed Riskiest Assumption Tests.
- **No tamper evidence at rest.** The audit trail is a return value; persisting it durably (append-only log, hash chain) is the caller's job.
