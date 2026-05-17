---
title: End-to-end workflow
folder: experiments/rule-engine-poc/docs
description: How content moves from a feature folder to a verdict — config-driven targets, the plan command, the manual AI paste step, the report command, and the HTML output.
entry_point: false
---

# End-to-end workflow

The POC's primary flow is config-driven and ends in an HTML report. Two commands frame the loop:

```
+-----------------+         +-----------------+         +-----------------+
|     CONTENT     |         |   EXTRACTION    |         |     VERDICT     |
|                 |         |                 |         |                 |
|  specs/<slug>/  |  plan   |  prompts/X.md   |  report |  reports/X.html |
|     ...md       | ---->   |       |         | ---->   |    + opens in   |
|  any folder     |         |       v         |         |    browser      |
|                 |         |  user pastes    |         |                 |
|                 |         |  into AI tool   |         |                 |
|                 |         |       |         |         |                 |
|                 |         |       v         |         |                 |
|                 |         |  extractions/   |         |                 |
|                 |         |     X.json      |         |                 |
+-----------------+         +-----------------+         +-----------------+
```

The four numbered stages of the OODA orchestrator are mapped onto this loop:

| OODA stage | Where it lives |
|---|---|
| Observe | The source files referenced from `rule-engine.config.json` (`targets[*].paths`) |
| Orient (stochastic) | The AI tool the user pastes the generated prompt into |
| Decide (deterministic) | `npm run report` — engine + audit trail + HTML rendering |
| Act | The actions listed on the HTML report — wired up externally |

## 1. Configure targets

A `rule-engine.config.json` next to the POC defines what to analyse. Each target produces one prompt, one extraction file, and one HTML report.

```json
{
  "rules": "rules/quality-gates.yaml",
  "flagSchema": "rules/flag-schema.yaml",
  "promptsDir": "prompts",
  "extractionsDir": "extractions",
  "reportsDir": "reports",
  "openBrowser": true,
  "targets": [
    {
      "id": "astro-product-page",
      "label": "Astro product page feature",
      "paths": ["../../specs/astro-product-page"]
    }
  ]
}
```

Paths are resolved relative to the config file. A path may point at a file or a directory; directories are walked, hidden files / `node_modules` / `dist` are skipped, and only allow-listed extensions are inlined (`.md`, `.mdx`, `.yaml`, `.yml`, `.json`, `.txt`).

## 2. Generate prompts — `npm run plan`

```bash
npm run plan                       # every target
npm run plan -- --target <id>      # one target
npm run plan -- --config path.json # custom config location
```

For each target, the command:

1. Loads the rules and flag schema.
2. Walks the configured paths and collects file contents in deterministic order.
3. Truncates each file at 8 KB with a clear marker so prompts stay manageable.
4. Bundles role, rules, flag schema, source material, and a response template into a single Markdown file under `promptsDir/<id>.md`.
5. Warns on stderr if a rule references a flag missing from the schema.

The prompt is engineered (per `research/10-extraction-prompt-patterns.md`) to:

- Cast the model as an **evidence extractor, not a fact-checker**.
- Forbid verdict-shaped fields by name (`verdict`, `assessment`, `conclusion`, `summary`, `recommendation`, `rationale`, `analysis`).
- End with an open `<output>` tag — a forcing function so the next token the model emits has to look like the start of JSON.
- Use XML tags as primary structure (Claude-friendly) with Markdown headers as redundancy (GPT/Gemini-friendly).
- Instruct the model to **omit** flags it cannot determine, so the audit trail later surfaces "flag missing in extraction" rather than the model guessing.

## 3. Paste into an AI tool

Open `prompts/<target-id>.md`, copy the contents, paste into Claude, ChatGPT, or any chat AI. The response should be a single JSON object inside `<output>...</output>` with no surrounding prose.

Save the JSON (just the object, without the `<output>` tags) to `extractions/<target-id>.json`.

> This manual paste step is the POC's defining trade-off. A production wiring would call the LLM API with a constrained-decoding response schema; the manual loop is the lo-fi way to prove the rest of the pipeline before paying for the API integration. See `research/07-workflow-risks.md` for what to watch for during this step.

## 4. Generate reports — `npm run report`

```bash
npm run report                     # every target
npm run report -- --target <id>    # one target
npm run report -- --no-open        # do not try to open a browser
```

For each target, the command:

1. Loads the rules and the extraction file.
2. Runs the engine — deterministic verdict, weighted tally, audit trail.
3. Writes a self-contained HTML report to `reportsDir/<id>.html`.
4. If `openBrowser: true` and `--no-open` is not set, opens the first report in the OS default browser (best-effort).

### Exit codes

| Code | Meaning |
|---|---|
| `0` | All targets evaluated; none `blocked` |
| `1` | At least one target evaluated to `blocked` |
| `2` | At least one extraction missing or malformed |

Usable directly as a CI gate.

### Missing or malformed extractions

If an extraction file is missing, the command prints a friendly error pointing at the right `npm run plan -- --target <id>` invocation, sets exit code 2, and continues with the remaining targets so a partial run still produces what reports it can.

## 5. Read the report

The HTML report renders the verdict prominently, lists the suggested actions, shows the weighted tally per tier, and prints the full audit trail in deterministic order. Provenance hashes at the bottom let you confirm the report came from a specific (engine version, rule set, flags) tuple.

See [`audit-trail.md`](audit-trail.md) for what's captured and how to replay.

## Why two commands and not one

The split is intentional:

- `plan` is **deterministic and fast** — it writes a file. No network.
- The **AI paste step** is the only stochastic part of the loop. Isolating it from the surrounding deterministic machinery makes it easy to swap out (manual today, API tomorrow) without changing the rest of the pipeline.
- `report` is **deterministic and fast** — it reads a file and writes a file. Idempotent. Re-run as many times as you like.

This shape mirrors the [OODA orchestrator separation](ooda-integration.md): stochastic in Orient, deterministic everywhere else.

## What's not yet here

- **No schema-validate gate before `report`** — currently the engine treats absent flags as missing-in-extraction (which is fine) but accepts whatever JSON is in the file. A future `npm run validate` would parse the extraction, check it against the flag schema, refuse forbidden field names, and only then let `report` proceed. See `research/10-extraction-prompt-patterns.md` for the design.
- **No stale-extraction detection** — if you edit the source files after the extraction was produced, the report still renders. The critic in `research/07-workflow-risks.md` flags this as the riskiest UX failure mode; a future iteration would hash the prompt and refuse to render a report from an extraction produced against a different prompt.
- **No automated API call** — the manual paste step is on purpose for the POC.
