---
title: OODA integration
folder: experiments/rule-engine-poc/docs
description: How this rule engine slots into the Observe / Orient / Decide / Act loop and what a production wiring would look like.
entry_point: false
---

# OODA integration

This POC implements the **Decide** quadrant of the OODA orchestrator concept described in [`docs/backlog/502-idea-ooda-loop-plugin-observe-orient-decide-act.md`](../../../docs/backlog/502-idea-ooda-loop-plugin-observe-orient-decide-act.md). The other three quadrants are mocked by the fixture JSON files.

## The loop, with explicit determinism boundaries

```
+-----------+    +-----------+    +-----------+    +-----------+
|  OBSERVE  | -> |  ORIENT   | -> |  DECIDE   | -> |    ACT    |
+-----------+    +-----------+    +-----------+    +-----------+
| raw       |    | LLM       |    | rule      |    | execute   |
| signals   |    | extracts  |    | engine    |    | approved  |
|           |    | structured|    |           |    | actions   |
| det.      |    | flags     |    | det.      |    | det.      |
|           |    | (stoch.)  |    | (this POC)|    |           |
+-----------+    +-----------+    +-----------+    +-----------+
                  ^                ^
                  |                |
              the only         everything from
              stochastic       here onward is
              quadrant         reproducible
```

The article's core insight — *"LLM extracts, rules decide"* — translates to a strict rule about where stochasticity is allowed. **The LLM is confined to Orient.** Observe is mechanical. Decide is deterministic. Act is mechanical. Only Orient may "reason"; even there it may only emit structured flags, not opinions.

## The IO contract at each boundary

### Observe -> Orient

A blob of raw signals collected from concrete sources. For a feature folder this might be:

```json
{
  "feature_slug": "rule-engine-poc",
  "workflow_state": "...",
  "requirements_md": "...",
  "open_issues": [...],
  "ci_runs": [...]
}
```

The Observe quadrant is responsible for **provenance**: every signal should carry a citation pointer (file path + git SHA, issue URL + comment id, CI run URL) so that downstream auditing can replay the *input* to Orient, not just the input to Decide.

### Orient -> Decide

This POC's input. A flat `Record<string, FlagValue>` where every key is documented and every value is a boolean, number, string, string array, or null. The LLM's job is constrained to:

```
Given the raw signals above, set each flag below to the value that the
signals support. If the signals are insufficient to decide a flag, leave
the flag out — do not guess.
```

Any flag the LLM cannot decide is **absent**, not `false`. A rule that requires the flag will fail at evaluation with reason `"flag missing in extraction"` and surface in the audit trail. This is the article's "extraction schema misses an edge case" failure mode made visible.

### Decide -> Act

The `VerdictResult` returned by `evaluate()`. The Act quadrant consumes:

- `verdict` — gates whether any Act runs at all (often `blocked` halts the loop).
- `actions` — the proposed list of side effects, alphabetically sorted.
- `evaluations` — the audit trail to attach to whatever Act produces.

Crucially, the Act quadrant **does not re-derive actions** from `flags` — only from `actions`. This keeps the decide-from-act separation honest.

## What a production wiring would look like

A real OODA loop using this engine has four extra concerns:

1. **Observe-quadrant persistence.** The raw signals + their provenance need to be hashed and stored so `flagsHash` traces back to evidence. Suggested format: an [append-only `ndjson` log](https://github.com/ndjson/ndjson-spec) indexed by `(loop_id, observed_at)`.

2. **Orient-quadrant prompt versioning.** The LLM prompt that constrains extraction is itself a piece of the audit chain. Pin it with a content hash and include the hash in the extraction output:

   ```json
   { "extracted_by_prompt_version": "sha256:abc...", "..._flags...": "..." }
   ```

3. **Rule lifecycle governance.** Adding, removing, or re-weighting a rule should be a reviewed change with an issue, a PR, and a changelog entry. The bumped `rulesetHash` should appear in release notes.

4. **Act-quadrant human gate.** For a first deployment, every action should require explicit human approval before execution. Auto-act on `ready-to-progress` should be opt-in per action class and only after empirical evidence that the rule for that class has the false-positive rate we tolerate.

## Where this fits in the Specorator workflow

The engine is well-suited to be invoked from two places in the Specorator lifecycle:

- **Inside `/quality:status` and `/spec:review`** — replaces the "judgment call" portion of a Stage-9 review with a transparent, reproducible verdict. The qualitative reviewer agent still runs; its job becomes corroborating or contesting the rule-engine verdict, not generating one from scratch.
- **Between stage handoffs** — the orchestrator can poll the engine when the user asks "what's next?". If `verdict == ready-to-progress`, advance. If `blocked`, surface the matched rules and proposed actions in the conversation.

Both of these wirings are downstream of this POC. The artifact this POC produces — a stable `VerdictResult` contract with three replay anchors — is the integration surface.

## Reading the research

The research wave in [`research/`](../research/) has four artifacts directly relevant to integration:

- [`research/03-positioning-jtbd.md`](../research/03-positioning-jtbd.md) — the strategist's framing of where the rule engine sharpens Specorator's value prop.
- [`research/04-technical-design.md`](../research/04-technical-design.md) — the architect's deeper sketch including production evolution concerns (priority queue, hot reload, calibration harness).
- [`research/02-regulatory-auditability.md`](../research/02-regulatory-auditability.md) — what the audit trail must capture end-to-end (not just in Decide) to be EU-AI-Act-defensible.
- [`research/05-risks-critique.md`](../research/05-risks-critique.md) — the critic's three Riskiest Assumption Tests that should pass before production wiring is attempted.
