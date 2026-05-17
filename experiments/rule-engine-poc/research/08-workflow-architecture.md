# 08 — Workflow Architecture: `plan` / `report` CLIs

Architecture sketch for the two-CLI workflow being added on top of the
existing engine. Goal: turn the POC from "run the engine on a hand-written
flags JSON" into "point at a project, get a prompt, paste back an
extraction, get an HTML verdict in the browser" — without disturbing the
existing engine, loader, or HTML reporter public API.

The implementer is working in parallel. This is the independent sketch
for sanity-check.

## 1. Component overview

```
                    rule-engine.config.json
                              |
              +---------------+---------------+
              |                               |
              v                               v
   +---------------------+        +-------------------------+
   |  plan CLI           |        |  report CLI             |
   |  src/plan.ts        |        |  src/report.ts          |
   +----------+----------+        +-----------+-------------+
              |                               |
              v                               v
   +---------------------+        +-------------------------+
   | context-gatherer    |        | extraction-loader       |
   | src/context.ts      |        | src/extraction.ts       |
   +----------+----------+        +-----------+-------------+
              |                               |
              v                               v
   +---------------------+        +-------------------------+
   | prompt-builder      |        | engine + html-report    |
   | src/prompt.ts       |        | (existing, unchanged)   |
   +---------------------+        +-----------+-------------+
                                              |
                                              v
                                  +-------------------------+
                                  | open-browser            |
                                  | src/open-browser.ts     |
                                  +-------------------------+

Shared:
   src/config.ts          load + validate rule-engine.config.json
   src/flag-schema.ts     load rules/flag-schema.yaml, validate against rules
   src/loader.ts          (existing — extended with optional schema arg)
```

Two CLIs, six new modules, one extension point on the existing loader.
Nothing new on the engine.

## 2. Module layout

| File | Exports | Depends on |
|---|---|---|
| `src/config.ts` | `loadConfig(path)`, `type RuleEngineConfig`, `type TargetConfig`, `ConfigError` | node:fs, node:path |
| `src/flag-schema.ts` | `loadFlagSchema(path)`, `validateRulesAgainstSchema(rules, schema)`, `type FlagSchema`, `type FlagSchemaEntry` | js-yaml, types |
| `src/context.ts` | `gatherContext(paths, opts)`, `type GatheredFile`, `type ContextSlice` | node:fs, node:path |
| `src/prompt.ts` | `buildExtractionPrompt(input)`, `type PromptInput` | flag-schema types, context types |
| `src/extraction.ts` | `loadExtraction(path)`, `ExtractionMissingError`, `ExtractionParseError` | node:fs, types |
| `src/open-browser.ts` | `openInBrowser(path, opts)` | node:child_process, node:os |
| `src/plan.ts` | CLI entry (default export = `main(argv)`) | config, flag-schema, context, prompt |
| `src/report.ts` | CLI entry (default export = `main(argv)`) | config, loader, extraction, engine, html-report, open-browser |

Existing files untouched except `src/loader.ts`, which gains **one
optional** parameter:

```ts
loadRulesFromFile(filePath: string, opts?: { schema?: FlagSchema; onUnknownFlag?: "warn" | "throw" })
```

Default behaviour (no opts) is byte-identical to today. `plan` and
`report` pass `{ schema, onUnknownFlag: "warn" }`. The existing `cli.ts`
stays as-is — it's the low-level escape hatch for ad-hoc runs.

`package.json` `bin` adds `rule-engine-plan` and `rule-engine-report`;
the original `rule-engine-poc` stays.

## 3. Config TS contract

```ts
export interface TargetConfig {
  id: string;              // [a-z0-9-]+, unique within file
  label: string;           // human-readable
  paths: string[];         // glob-free, file or directory, relative to config dir
}

export interface RuleEngineConfig {
  rules: string;                   // path to YAML rule file
  flagSchema: string;              // path to flag-schema.yaml
  extractionsDir: string;          // where extraction JSON lives
  promptsDir: string;              // where plan writes prompts
  reportsDir: string;              // where report writes HTML
  openBrowser: boolean;            // default true
  targets: TargetConfig[];         // >= 1
}
```

Validation rules (all enforced in `loadConfig`):

1. File exists, parses as JSON, top-level object. Otherwise:
   `ConfigError: rule-engine.config.json not found at <abs>` /
   `ConfigError: <abs>: invalid JSON: <message>`.
2. All path fields are non-empty strings. Relative paths resolve against
   `dirname(configPath)`. Resolved paths are returned absolute on the
   loaded object so downstream code never re-resolves.
3. `rules` and `flagSchema` must exist on disk; `extractionsDir`,
   `promptsDir`, `reportsDir` are created lazily (mkdir -p) by the
   consumers, not by the loader.
4. `targets` is a non-empty array; each entry has unique `id` matching
   `^[a-z0-9][a-z0-9-]*$`; `paths` is non-empty array of strings;
   per-path existence is **not** checked at load time (paths may be
   created later — checked by `gatherContext` with a per-target warning).
5. `openBrowser` defaults to `true` if absent.

Error messages prefix `rule-engine.config.json:` and name the offending
key path, e.g. `rule-engine.config.json: targets[2].paths must be a
non-empty array of strings`. Same format the existing loader uses for
YAML errors — keeps the UX consistent.

## 4. FlagSchema TS contract

```ts
export type FlagType = "boolean" | "number" | "string" | "string[]" | "enum";

export interface FlagSchemaEntry {
  type: FlagType;
  description: string;     // required, used in the prompt
  example: unknown;        // required, shown in the prompt as a JSON literal
  enum?: string[];         // required iff type === "enum"
}

export type FlagSchema = Record<string, FlagSchemaEntry>;
```

YAML shape (sidecar `rules/flag-schema.yaml`):

```yaml
current_stage:
  type: enum
  enum: [idea, research, requirements, design, specification, tasks,
         implementation, testing, review, release, learning]
  description: The lifecycle stage the feature folder is currently in.
  example: implementation

s1_findings_count:
  type: number
  description: Count of S1 (critical) findings on the feature.
  example: 0
```

Loader integration: after `loadRulesFromFile` finishes its existing
validation, if a schema was provided it walks every condition in every
rule and collects the set of referenced flag names. The diff
`referenced \ schemaKeys` is the unknown set; the diff `schemaKeys \
referenced` is the unused set.

- **Unknown flags** — emit `[flag-schema] warn: rule '<id>' references
  flag '<flag>' not in <schemaPath>` to stderr by default
  (`onUnknownFlag: "warn"`). `report` and `plan` always pass `"warn"`;
  CI users can set `RULE_ENGINE_STRICT_SCHEMA=1` to flip to `throw`.
  Warning is non-fatal because the schema is intentionally an *aid*,
  not a gate — the engine itself already handles missing flags
  deterministically.
- **Unused flags** — only logged when `--verbose`. Common during
  iteration; rarely a real error.

The warn-not-throw default matches the existing loader's philosophy of
surfacing rather than swallowing.

## 5. `plan` CLI

```
rule-engine-plan --target <id> [--config <path>] [--out <path>] [--all]
```

| Flag | Default | Behaviour |
|---|---|---|
| `--target <id>` | required unless `--all` | which target from config |
| `--config <path>` | `./rule-engine.config.json` (cwd-relative) | path to config |
| `--out <path>` | `<promptsDir>/<targetId>.prompt.md` | override output |
| `--all` | off | generate one prompt per target |

Behaviour:

1. Load config + flag schema.
2. Resolve target → list of paths.
3. `gatherContext(paths, ...)` → ordered list of `GatheredFile`.
4. `buildExtractionPrompt({ target, schema, files })` → Markdown string.
5. Write to `--out` (or default), `mkdir -p` the parent.
6. Print `wrote <abs>  (N files, K bytes)` to stderr; print the abs path
   alone to stdout (pipe-friendly).
7. Never opens browser. Exit 0 unless the config or paths fail to load.

Prompt structure (Markdown, fixed section order — determinism matters
because we want diffable prompts):

```
# Extraction prompt — <target.label>

## Your job
You are extracting structured flags from a project folder. You DO NOT
make judgements. You DO NOT produce a verdict. Return ONLY a JSON object
matching the schema below.

## Output schema
<table: flag | type | description | example>

## Response template
```json
{
  "current_stage": "...",
  "s1_findings_count": 0,
  ...
}
```
Every flag in the schema MUST appear in the response. Use `null` only
where the schema explicitly allows it.

## Context
### <relative/path/to/file.md>  (N bytes)
```<lang or text>
<file contents, possibly truncated>
```
### ... (more files in deterministic order)

## Reminders
- Return only the JSON object. No prose, no fences, no commentary.
- If a field is not determinable from the context, set it to its
  schema default rather than guessing.
```

Truncation policy (single knob; not configurable in the POC):
per-file cap = 64 KB. Files larger than the cap are truncated to the
first 32 KB + `\n... [TRUNCATED N bytes] ...\n` + last 16 KB. A
`(truncated)` suffix appears in the section header. Binary files are
detected by null-byte sniff in the first 8 KB and replaced with
`[binary file omitted]`. Total prompt cap = 256 KB; once reached,
remaining files become `[OMITTED — prompt size cap reached]` placeholders
listed at the end so the LLM knows they exist.

## 6. `report` CLI

```
rule-engine-report --target <id> [--config <path>] [--no-open] [--json] [--all]
```

| Flag | Default | Behaviour |
|---|---|---|
| `--target <id>` | required unless `--all` | which target |
| `--config <path>` | `./rule-engine.config.json` | as for plan |
| `--no-open` | off | suppress browser open even if config says true |
| `--json` | off | also print full `VerdictResult` to stdout |
| `--all` | off | run for every target, open none, exit blocked on any blocked |

Behaviour:

1. Load config + flag schema + rules (with schema in warn mode).
2. Resolve `<extractionsDir>/<targetId>.json` (configurable per-target
   later; not in v1). If missing:
   ```
   error: no extraction for target 'idea' at
     <abs>/extractions/idea.json
   run:
     npm run plan -- --target idea
   then paste the LLM's JSON response into that file and re-run report.
   ```
   Exit code 2.
3. If present but invalid JSON: same shape, message
   `invalid JSON: <parser message at line:col>`. Exit code 2.
4. `evaluate(rules, flags)` → `VerdictResult`.
5. Render HTML via existing `renderHtmlReport`. Write to
   `<reportsDir>/<targetId>.html`.
6. Print verdict + path to stderr (the existing text summary, trimmed:
   verdict line + actions + report path).
7. `--json` echoes `VerdictResult` to stdout.
8. Best-effort browser open unless `--no-open` or `config.openBrowser
   === false` or `process.env.CI`.
9. Exit code: existing map (`blocked` → 1, else 0). `--all`: exit 1 if
   any target blocked.

## 7. Context gathering

`gatherContext(paths, opts)` walks each path:

- If a file: include if extension is in the allow-list.
- If a directory: recursive walk, sorted `readdir` (lexicographic) for
  determinism. Skip dot-directories (`.git`, `.next`, `node_modules`,
  `dist`, `coverage`, `.worktrees`). The skip list is hard-coded; the
  POC isn't a search engine.

Allow-list (also hard-coded for POC):
`.md .markdown .yaml .yml .json .ts .tsx .js .jsx .py .go .rs .toml
.txt .csv` — plus any explicitly-listed file regardless of extension
(if the user puts `package.json` in `paths`, it's included even though
the dir walker would also pick it up).

`GatheredFile`:

```ts
interface GatheredFile {
  absPath: string;
  relPath: string;       // relative to nearest target.paths[i]
  bytes: number;
  truncated: boolean;
  contents: string;      // already truncated per §5 policy
  language: string;      // fenced-code hint, "" for text
}
```

Ordering: files are sorted by `relPath` after gathering — independent
of `paths[]` order — so the same target produces the same prompt
regardless of how its `paths` were listed. A duplicate file (reachable
via two `paths` entries) is deduped by `absPath`, first occurrence wins.

## 8. Browser open

```ts
openInBrowser(absPath: string, opts?: { logger?: (s: string) => void }): void
```

Synchronous fire-and-forget:

1. Detect platform via `process.platform`.
   - `darwin` → `open <path>`
   - `win32` → `cmd /c start "" <path>`
   - else → `xdg-open <path>`
2. `spawn(cmd, args, { detached: true, stdio: "ignore" }).unref()`.
3. Wrap in `try/catch`; on any throw, log
   `note: could not open browser (<errno>): <path>` and return.
4. Whether or not the spawn succeeds, always log
   `report: <path>` to stderr — that line is the contract, not the
   browser opening.
5. Skip entirely when `process.env.CI` is truthy (CI never wants a
   browser; one fewer way to fail).

Never throws. Never sets exit code.

## 9. Multi-target

**Recommendation: one prompt per target, one report per target.**
Combined output explicitly out of scope for v1.

Rationale:

- Prompts are LLM-bound; mixing 4 targets into one extraction request
  blows token budgets and confuses the model about which file belongs
  to which "thing". Per-target prompts also let the user iterate on one
  target (re-paste one JSON) without invalidating the others.
- Reports inherit the same pressure: the existing HTML reporter is
  per-`VerdictResult`. A combined report = a fifth surface to design,
  which the POC doesn't need. `--all` produces N independent files and
  opens none of them; an index page is a v2 question.
- Determinism story is cleaner: `flagsHash` stays per-target. Combined
  flags would need a target dimension on the engine — a real change to
  the public API.

If a v2 index page is desired, the obvious shape is a
`<reportsDir>/index.html` written by `--all` that links to each
per-target report with its verdict pill. Out of scope here.

## 10. Test surface

Worth unit-testing:

| Module | Test | Why |
|---|---|---|
| `config.ts` | each validation rule fires with its message | message stability is part of the UX |
| `config.ts` | relative paths resolve against config dir, not cwd | classic foot-gun |
| `flag-schema.ts` | unknown-flag detection (warn list, throw mode) | the headline feature of the schema |
| `flag-schema.ts` | rules with no schema = no warnings (back-compat) | guards the loader's existing call sites |
| `context.ts` | deterministic ordering, dedup, dot-dir skip, allow-list, truncation policy (each branch), binary detection | snapshot-prone; high regression risk |
| `prompt.ts` | section order stable, schema table renders every flag, JSON template lists every flag, truncated-file marker present | the prompt is the product |
| `extraction.ts` | missing file message includes the `npm run plan` hint verbatim | error UX is load-bearing |
| `extraction.ts` | invalid JSON message includes line:col | likewise |
| `open-browser.ts` | platform branch selection (mock `process.platform`), spawn-failure swallowed, CI skip | tiny but easy to regress |

Covered by integration (one end-to-end test per CLI is enough):

- `plan --target idea` end-to-end against a tiny fixture target.
- `report --target idea` against a paired fixture extraction.
- `report` exit codes — blocked vs ready.
- `report --no-open` actually suppresses the spawn.

Snapshot tests on prompt and HTML are fine; the existing reproducibility
test discipline applies — strip the generated-at timestamp before diff.

## 11. Edge cases

| Case | Handling |
|---|---|
| Empty `targets` array | `loadConfig` throws `targets must be non-empty` |
| Missing config file | `ConfigError: rule-engine.config.json not found at <abs>` with hint `pass --config or create one in cwd` |
| `--target foo` not in config | `error: target 'foo' not found. known targets: idea, requirements, design` then exit 2 |
| Extraction file missing | per §6 — exit 2 with `npm run plan` pointer |
| Extraction file invalid JSON | per §6 — exit 2 with line:col |
| Extraction missing schema-required flag | engine already records `flag missing in extraction` per condition. `report` additionally prints a one-line warning summary above the verdict: `warning: extraction missing 3 flags declared in schema: a, b, c` |
| Rule references flag not in schema | loader warning (per §4); no exit-code change |
| Target path doesn't exist | `gatherContext` records it as `[missing: <relPath>]` and continues; prompt header lists missing paths in a `## Missing paths` section so the LLM doesn't hallucinate their contents |
| Target with zero usable files after filtering | `plan` exits 2 with `target 'x' produced 0 files after filtering — check paths and allow-list` |
| Browser command not installed | swallowed by §8; user sees `note: could not open browser (ENOENT): <path>` |
| Config has `openBrowser: false` and CLI omits `--no-open` | no open (config wins as the floor; CLI can only further suppress, not re-enable) |
| `--all` with one target erroring | continue processing the rest, aggregate failures, exit 1 if any blocked or errored |
| Prompt size cap reached | per §5 — placeholders + count printed to stderr |
| Schema entry with `type: enum` but no `enum` array | `flag-schema.ts` throws at load |
| Two targets with same `id` | `loadConfig` throws `duplicate target id 'x'` |

## 12. Open questions for the implementer

1. Should the per-target extraction filename be configurable (e.g.
   `targets[].extractionFile`)? Default `<extractionsDir>/<id>.json`
   is fine for v1; flagging in case you've already designed otherwise.
2. Allow-list as hard-coded vs `config.allowExtensions`? I'd keep it
   hard-coded for the POC and revisit if a real user hits it.
3. Should `plan` also emit a `.flags.template.json` stub alongside the
   prompt? Tempting but adds a fourth artifact; the prompt's
   "Response template" fenced block covers the same need.

---

If the implementer's design diverges materially on §5 (prompt shape),
§7 (truncation / ordering), or §9 (multi-target stance), those are the
places to compare notes before merging.
