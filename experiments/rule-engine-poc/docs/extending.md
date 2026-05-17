---
title: Extending the POC
folder: experiments/rule-engine-poc/docs
description: How to add rules, flags, and fixtures; how to point the engine at a new domain; how to run the tests.
entry_point: false
---

# Extending the POC

The engine is domain-agnostic. The example rule set encodes our quality framework; nothing prevents you from pointing it at a different concern.

## Add a new rule

1. Open `rules/quality-gates.yaml` (or create a new file under `rules/`).
2. Append a YAML entry. The minimum required fields:

   ```yaml
   - id: my-new-rule
     description: One sentence saying when it fires.
     priority: 50
     when:
       all:
         - flag: my_new_flag
           eq: true
     then:
       verdict: needs-attention
       weight: 20
       actions: [my-new-action]
   ```

3. Choose a `priority` so it lands where you want in the audit trail (`priority desc, id asc`). Use round numbers (10, 20, 50, 80, 100, 200) to leave room for later insertion.
4. Choose a `weight` thoughtfully: weight does **not** decide the verdict (severity does), but it influences action ordering within a tier.
5. Run the demo against an existing fixture to verify the rule fires when expected:

   ```bash
   npx tsx src/cli.ts rules/quality-gates.yaml fixtures/<chosen>.json
   ```

   Look for your rule id in the audit trail. The condition rows show the observed values, so it's obvious why a rule did or didn't match.

## Authoring action human sentences

The HTML report renders an action slug (e.g. `fix-lint-errors`) as a human sentence (e.g. "Fix the outstanding lint errors on the changed surface.") when the slug is defined in `rules/action-glossary.yaml`. The glossary is a **render-only sidecar**: the engine never reads it, so editing a sentence cannot change a verdict.

1. Open `rules/action-glossary.yaml`.
2. Append an entry keyed by the action slug exactly as it appears in `rules/quality-gates.yaml`:

   ```yaml
   my-new-action:
     human: "Do the thing the rule wants you to do."
     urgency: high          # optional: high | medium | low
     category: dod          # optional: ci | review | qa | governance | dod | traceability | ...
   ```

3. Write `human` in **imperative second-person voice**, one sentence ending in a period. Match the existing entries' tone: concrete, action-leading, no marketing language.
4. If you omit a slug, the renderer falls back to the bare slug — so the report still works, it just looks like the old version for that action. Treat missing glossary entries as a small drift bug, not a render error.

The glossary is not authoritative for rule behaviour. If you change what an action *does*, edit `rules/quality-gates.yaml`; if you change what an action *says*, edit `rules/action-glossary.yaml`. Keeping the two seams separate is what lets non-engineers tune the readout without ADR-grade scrutiny.

## Add a new flag

Flags are arbitrary key/value pairs on the input JSON. To use one:

1. Choose a snake_case flag name. Document the type explicitly — booleans should always be booleans, never strings like `"true"`.
2. Add the flag to the fixtures that should exercise it. If a rule references a flag that is missing from a fixture, the condition will fail with reason `"flag missing in extraction"` — this is intentional and surfaces gaps in coverage.
3. Add a rule that references the flag.
4. Update [`docs/dsl-reference.md`](dsl-reference.md) only if you've added a new condition **operator** (not a new flag).

## Add a new fixture

A fixture is a single JSON object representing one Orient-quadrant extraction:

```json
{
  "feature_slug": "my-feature",
  "current_stage": "implementation",
  "implementation_lint_clean": true
}
```

Save under `fixtures/<scenario>.json`. The `run-all-fixtures.mjs` and `run-all-html.mjs` scripts pick up every `*.json` file automatically.

If the scenario should appear in `npm run demo:<scenario>`, add an entry to `package.json` under `scripts`.

## Point the engine at a different domain

The engine has no domain coupling. To use it for, say, PR readiness instead of quality gates:

1. Create `rules/pr-readiness.yaml` with PR-domain rules (flags like `ci_passing`, `approvals_count`, etc.).
2. Create `fixtures/pr-*.json` with PR-domain extractions.
3. Invoke the CLI with the new paths:

   ```bash
   npx tsx src/cli.ts rules/pr-readiness.yaml fixtures/pr-ready.json
   ```

The verdict tiers (`blocked` / `needs-attention` / `ready-to-progress` / `unknown`) are general enough to fit most decide-quadrant use cases. If your domain genuinely needs different tiers, edit the `Verdict` union in `src/types.ts` and the `SEVERITY_ORDER` constant in `src/engine.ts`.

## Run the tests

```bash
npm test          # one-shot
npm run test:watch
```

The suite covers three things in roughly equal measure:

- **Engine semantics** — every operator, severity-first verdict, missing-flag behaviour.
- **Reproducibility** — the North Star metric; identical inputs produce identical outputs, including across JSON key reordering.
- **Loader validation** — malformed rules are caught at load time, not runtime.

When adding a new rule, prefer adding a test fixture that exercises it over adding a new unit test — fixtures double as regression cases for the audit trail's textual format.

## Generate reports for sharing

```bash
npm run demo:html         # one-fixture HTML report under reports/
npm run demo:html:all     # one HTML report per fixture
```

HTML reports are self-contained (inline CSS, no external assets). Drop one in a Slack message, attach to a PR, or pipe to a static-site directory. The `reports/` folder is gitignored — these are derived artifacts.

## When the engine itself needs to change

Bumping `ENGINE_VERSION` in `src/engine.ts` is mandatory whenever you change:

- The set of recognised operators
- The conflict-resolution rule (severity-first vs anything else)
- The shape of `VerdictResult`, `RuleEvaluation`, or `ConditionResult`
- The canonical-JSON algorithm or the hash algorithm

A version bump is the auditor's signal that prior verdicts may not replay exactly. Without it, the replay guarantee in [`audit-trail.md`](audit-trail.md) silently breaks.
