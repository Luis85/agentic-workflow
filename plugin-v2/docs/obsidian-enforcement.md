---
title: Goal Loop — Obsidian enforcement
folder: plugin-v2/docs
description: Enforcement strategy for keeping the plugin's output Obsidian-vault-compliant — automated checks, recommended tooling, integration with the broader quality pipeline.
entry_point: false
---

# Obsidian enforcement

> Companion to [`obsidian-compatibility.md`](obsidian-compatibility.md) (the contract). This doc is **how the contract is enforced** — at PR time for plugin contributors, and at runtime for adopters who want to be sure their loop's output stays vault-clean.

The plugin's output under `goals/<slug>/` is meant to drop into an Obsidian vault and behave like every other note: wikilinks resolve, properties render with the right type icon, callouts pick up the right colour, tags fold into the panel, filenames sync across desktop and mobile. Compliance is cheap to maintain when checked; expensive to retrofit when not. This document pins the tools, the checks, and where they run.

## Enforcement layers

Three layers, each with a different audience, scope, and tempo.

| Layer | Audience | When it runs | Scope | Severity floor |
|---|---|---|---|---|
| **L1 — Plugin CI** | Plugin contributors | Every PR touching `plugin-v2/**` | `plugin-v2/examples/**`, `plugin-v2/templates/**`, plugin-emitted output samples | `error` blocks merge |
| **L2 — Adopter pre-commit** | Adopters running a loop | Adopter's `git commit` on `goals/<slug>/**` | The staged files only | `error` blocks commit; opt-in |
| **L3 — Adopter on-demand** | Adopters at any cadence | `/goal:validate <slug>` or `/goal:validate --all` | One goal folder or every `goals/**` folder | Report-only; severity surfaces in the response |

L1 is the source of truth. L2 and L3 reuse the same rule set; only the file scope and the failure mode differ. Pin the rule set in one place — `plugin-v2/scripts/obsidian/` — and let all three layers consume it.

## Checks (per category)

Every check has a stable id (`O<n>`), a severity (`error` / `warning` / `info`), a tool, and a false-positive policy. JSON-finding shape matches the automation-spec convention (`{ check, severity, file, line, message, fix_hint }`).

### O1 — Frontmatter property types

- **What it checks.** Every YAML key in every plugin-emitted artifact maps to one of Obsidian's seven property types (`text`, `list`, `number`, `checkbox`, `date`, `datetime`, `tags`). The check parses the YAML, classifies each value, and asserts the inferred type matches the canonical type declared in [`skills/_shared/goal-state.md`](../skills/_shared/goal-state.md) plus the per-template tables in `automation-spec.md` §C3.
- **Tool.** Node script using `gray-matter@4.x` for parsing + a hand-written classifier (no off-the-shelf tool covers Obsidian's exact type set; the [`obsidian-linter`](https://github.com/platers/obsidian-linter) plugin is closest but is Obsidian-runtime-only and uses regex-based YAML parsing per its own docs).
- **Severity.** `error`.
- **False-positive policy.** Template files (`templates/*-template.md`) contain placeholders like `<one-shot | recurring>` that are not valid YAML values; exempt anything matching `^<[^>]+>$`. Allow-list resides at `plugin-v2/scripts/obsidian/.o1-type-overrides.json` with `path`, `key`, `declared_type`, `reason` per entry.

### O2 — Date and datetime literal form

- **What it checks.** `date` properties match `^\d{4}-\d{2}-\d{2}$`; `datetime` properties match `^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(\.\d+)?(Z|[+-]\d{2}:\d{2})$`. **String-quoted timestamps fail** — Obsidian renders a quoted `"2026-05-16"` as text, not date, surfacing as the "type mismatch, expected date" error the Obsidian forum documents.
- **Tool.** Same Node script as O1 (regex over the raw YAML node, not the JS-parsed string).
- **Severity.** `error`.
- **False-positive policy.** None. Quoted timestamps are always a defect; if a value must be a literal string, the field is a `text` property and should be declared as such in the schema.

### O3 — Forbidden filename characters

- **What it checks.** No file under `plugin-v2/examples/**` or `goals/**` uses characters Obsidian forbids on **any** platform — superset of every OS's restrictions so vaults sync across desktop, iOS, iPadOS, Android, and Windows without dropping files. Forbidden set: `[`, `]`, `#`, `^`, `|`, `\`, `/` (in the filename component, not the path separator), `:`, `*`, `"`, `<`, `>`, `?`. Also flag filenames beginning with a leading `.`.
- **Tool.** Shell one-liner suitable for L2/L3, plus a Node helper for L1's JSON-finding emission. Pseudo-code: `find "$root" -type f -print0 | grep -zE '/\.[^/]*$|[][#^|*"<>?:]'`.
- **Severity.** `error`.
- **False-positive policy.** None on user-emitted files. Internal tool config files (`.gitignore`, `.lycheeignore`) are scope-excluded by glob, not by allow-list — they're not vault content.

### O4 — Filename timestamp form

- **What it checks.** Phase-artifact filenames carrying a timestamp use the colon-free form `2026-05-16T10-00-00` (per [`AGENTS.md`](../AGENTS.md) §"Repo conventions" and [`method.md`](method.md) §"State model"). The colon-bearing ISO form is forbidden in filenames because O3 forbids `:` on macOS-flavour vaults.
- **Tool.** Regex over `observations/`, `actions/`, `reviews/`, `archive/` subtrees. Pattern: `^\d{4}-\d{2}-\d{2}T\d{2}-\d{2}-\d{2}(\.[^/]+)?$`.
- **Severity.** `error`.
- **False-positive policy.** Action-id filenames (e.g., `actions/iter-1/a-1.md`) are exempt by glob — they're not timestamped.

### O5 — Internal-link resolution

- **What it checks.** Every Markdown link `[text](path)` whose target is a relative path resolves to an existing file. Every wikilink `[[Note]]` or `[[Note|alias]]` likewise resolves under the vault root (the plugin tree itself for L1; the adopter's vault for L2/L3).
- **Tool.** [`lychee@0.24.x`](https://github.com/lycheeverse/lychee) with `--offline --include-wikilinks --base <vault-root>`. For wikilink resolution behaviour matching Obsidian's "shortest unique" rule, run [`markdownlint-obsidian-cli@1.1.x`](https://github.com/alisonaquinas/markdownlint-obsidian) (the OFM00x rule family) as the secondary check — its wikilink resolver is vault-aware where lychee is path-aware.
- **Severity.** `error` on broken targets; `warning` on ambiguous wikilinks (matches more than one file).
- **False-positive policy.** Allow-listed placeholders in templates (`[<source-id>](<observation-path>)`) detected by the `<…>` envelope. Adopter `[example-link](example.md)` placeholders in docs go in `plugin-v2/scripts/obsidian/.o5-allow.toml` with a `reason` field; same file format as `lychee.example.toml`.

### O6 — Heading-anchor validity

- **What it checks.** Every `[[Note#Heading]]` or `[Heading](Note.md#heading)` reference points to a heading that exists in the target file. Obsidian's anchor rule (per `obsidian.md/help/links`): preserve case, shrink runs of whitespace, drop a small set of special characters — no full kebab-case slugification like GFM. The check builds a heading set per file (AST visitor) and lookup-matches references.
- **Tool.** Custom AST walker on top of [`remark-parse@11.x`](https://github.com/remarkjs/remark) + [`remark-frontmatter@5.x`](https://github.com/remarkjs/remark-frontmatter) + [`@portaljs/remark-wiki-link@1.x`](https://www.npmjs.com/package/@portaljs/remark-wiki-link) (Obsidian-flavour resolver). `markdownlint-obsidian-cli`'s OFM00x rules cover this for the standard cases.
- **Severity.** `error`.
- **False-positive policy.** Subheading chains (`[[Note#Parent#Child]]`) resolve against any heading path in the file, not just leaf-to-leaf. Quoted-text references (`[[Note#"raw text"]]`) are deferred to a follow-up; flagged `info` until then.

### O7 — Block-reference validity

- **What it checks.** Every `[[Note^block-id]]` resolves to a `^block-id` anchor that actually exists in the target file. Block-id syntax: trailing-space `^id` for paragraphs, separate-line `^id` between blank lines for structured blocks. Allowed id characters: Latin letters, numbers, dashes.
- **Tool.** Custom AST walker; `markdownlint-obsidian-cli` (block-references rule family) is the canonical implementation.
- **Severity.** `error` on missing targets; `warning` on duplicate `^id` declarations within one file.
- **False-positive policy.** Block-id references inside fenced code blocks are stripped before resolution (code blocks are content, not links).

### O8 — Tag-namespace enforcement

- **What it checks.** Every artifact carries the expected canonical tag namespace. The plugin's canonical tag set: `goal-loop/goal/<slug>`, `goal-loop/phase/<observe|orient|decide|act|review>`, `goal-loop/iteration/<n>`. The check walks `tags:` frontmatter arrays and inline `#tag` occurrences; both sides count. Tag-character rule (per `help.obsidian.md/tags`): letters, numbers, underscores, hyphens, forward slashes — no emoji, no spaces.
- **Tool.** Node script reading frontmatter + scanning body for `/(?:^|\s)#([\w/-]+)/g`. Per-template required-tag matrix lives at `plugin-v2/scripts/obsidian/.o8-required-tags.json`.
- **Severity.** `error` on missing required tag; `warning` on malformed tag character; `info` on inline tags when frontmatter is also present (potential duplicate of intent).
- **False-positive policy.** Inline tags inside fenced code blocks are stripped (same as O7). Adopter goals MAY add extra tags; the check enforces the **required subset**, not equality.

### O9 — Callout-syntax validity

- **What it checks.** Every callout (`> [!type]` ... ) declares a `type` from Obsidian's twelve-callout default set or the documented aliases: `note` (`abstract` / `summary` / `tldr`), `info` (`todo`), `tip` (`hint` / `important`), `success` (`check` / `done`), `question` (`help` / `faq`), `warning` (`caution` / `attention`), `failure` (`fail` / `missing`), `danger` (`error`), `bug`, `example`, `quote` (`cite`). Type identifier is case-insensitive. Folding modifiers `+` / `-` after the closing bracket are valid.
- **Tool.** `markdownlint-obsidian-cli@1.1.x` (callout rule family). Regex fallback for L2 quick-check: `/^>\s*\[!([a-z]+)\][+-]?/i`.
- **Severity.** `error` on unknown type; `warning` on case-variant style drift (e.g., mixed `[!Note]` / `[!note]` in the same file).
- **False-positive policy.** Custom callout types declared via vault CSS are adopter-side concerns; an adopter override list at `plugin-v2/scripts/obsidian/.o9-extra-types.json` (with `reason`) widens the allowed set per adopter.

### O10 — File-count and folder-shape

- **What it checks.** A `goals/<slug>/` folder declares only the files and subfolders allowed by [`method.md`](method.md) §"State model": `goal-state.md`, `orientation.md`, `decisions.md`, `brief.md` (recurring only), `observations/`, `actions/`, `reviews/`, `archive/`. Stray top-level files (e.g., `notes.md`, `scratch.md`) are flagged as drift. Exactly one `goal-state.md`. Per-phase artifact counts: at least one observation per scanned source per iteration; at least one action log per approved action.
- **Tool.** Node script using `fast-glob@3.x` to enumerate, with the canonical shape table as the contract.
- **Severity.** `error` on missing required file or unknown top-level file; `warning` on per-phase count anomalies (observations < approved-sources).
- **False-positive policy.** Adopter-emitted notes that aren't part of the loop go under an `_adopter/` subfolder which the check skips by glob. Surfacing the convention here so adopters don't fight it: the loop owns the documented files; adopter notes opt out via the prefix.

### O11 — Vault-orphan detection (L3 only)

- **What it checks.** Every file in `goals/**` is reachable from at least one entry — a `goal-state.md`, a link from `decisions.md`, a `## History` row, or a `last_review` frontmatter pointer. Unreachable files are likely artifacts of an interrupted iteration.
- **Tool.** AST walker over the full vault, building a reachability graph from declared entry points.
- **Severity.** `warning`.
- **False-positive policy.** Files under `archive/**` are entry points in their own right (closed iterations); they don't need to be reachable from the live tree. List of allowed entry-point globs at `plugin-v2/scripts/obsidian/.o11-roots.json`.
- **Scope note.** Skipped at L1 because plugin examples are intentionally minimal; expensive on large adopter vaults so it's report-only.

### O12 — Dataview-query syntax (adopter-emitted dashboards only)

- **What it checks.** When an adopter renders a dashboard view that embeds Dataview queries (e.g., `/goal:list` output rendered as a Dataview table), the query body parses against the documented [Dataview Query Language](https://blacksmithgu.github.io/obsidian-dataview/queries/structure/) grammar: `<QUERY-TYPE> <fields> FROM <source> <DATA-COMMAND> <expression>`.
- **Tool.** A thin grammar check using a hand-rolled PEG parser (no shipped Dataview validator exists per current research). Scoped to fenced blocks declared `dataview` only.
- **Severity.** `warning`. Dataview is itself a community plugin — strictness here would punish adopters who don't use it.
- **False-positive policy.** Adopters who don't use Dataview can disable the check entirely by setting `o12_enabled: false` in `plugin-v2/scripts/obsidian/config.json`.

## Recommended tooling stack

Pin these versions in `plugin-v2/scripts/package.json` (Node deps) and the workflow YAML (CLI deps). Bump them in one PR with a regression run against the example artifacts.

| Tool | Version | Used for | Why this one |
|---|---|---|---|
| `markdownlint-obsidian-cli` | `1.1.x` | O5, O6, O7, O9 — Obsidian-flavour Markdown rules | Purpose-built for OFM in CI; namespaced rule codes (OFM00x wikilinks, OFM06x tags, OFM08x frontmatter); SARIF / JUnit / JSON output |
| `lychee` | `0.24.x` | O5 — link resolution at scale | Rust, async, stream-based; benchmarked at ~576 links/min on the analysis-tools-dev corpus; offline-safe via `--offline`; native wikilink mode via `--include-wikilinks` |
| `remark-parse` | `11.x` | O6, O7, O11 — AST walks | Already a stack staple for [`automation-spec.md`](automation-spec.md) §A5; reuse the parser |
| `@portaljs/remark-wiki-link` | `1.x` | O6 — Obsidian-flavour resolver | "obsidian-short" path-resolution mode matches Obsidian's "shortest unique" rule |
| `gray-matter` | `4.x` | O1, O2, O8 — YAML frontmatter | Already pinned in `automation-spec.md` A1/C2; do not introduce a second parser |
| `fast-glob` | `3.x` | O10, O11 — folder enumeration | Already pinned for B1; reuse |
| **Standardise on:** | `markdownlint-obsidian-cli` + `lychee` | The whole stack | The two tools jointly cover OFM-aware lint and link-resolution at scale; everything else is supporting glue the plugin already owns |

`obsidian-linter` is **not** in the stack. It is excellent inside the Obsidian app but ships only as a community plugin — no headless CLI mode — and its YAML parsing is regex-based per its own documentation. It is documented here as the gold-standard for what a fixed-up file looks like, not as an enforcement tool.

## Plugin-side enforcement (L1)

Wire into [`automation-spec.md`](automation-spec.md)'s existing pipeline. A new `plugin-v2/scripts/obsidian.sh` runs the O-check suite and emits the standard JSON-finding shape. `check-all.sh` invokes it between category G (self-application) and the verdict pass.

```
plugin-v2/scripts/
├── obsidian.sh                         # new — category H runner
├── obsidian/
│   ├── lint-config.jsonc               # markdownlint-obsidian-cli config
│   ├── lychee.toml                     # lychee config (offline + include-wikilinks)
│   ├── .o1-type-overrides.json
│   ├── .o5-allow.toml
│   ├── .o8-required-tags.json
│   ├── .o9-extra-types.json
│   ├── .o11-roots.json
│   └── config.json                     # toggles per check (e.g., o12_enabled)
```

The runner accepts the standard `--json`, `--files <glob>`, `--quick` flags `automation-spec.md` already defines.

## Adopter-side enforcement (L2, L3)

The plugin **does not** ship a pre-commit hook to adopters — hooks are opinionated and adopter-owned. Instead, ship:

1. **A copy-target script** at `plugin-v2/scripts/obsidian.sh` that an adopter copies (or invokes from a submodule) into their own project. Same JSON-finding shape, same flags.
2. **A `/goal:validate` slash command** (deferred — see Open Q 1) that wraps the script and runs at the adopter's request. Default scope: one slug at a time. `--all` widens to every `goals/<slug>/`.
3. **A `cadence-recipes.md` recipe** documenting the cron / Actions / pre-commit shapes an adopter can choose. Echo the L1 stack; do not invent new ones.

Adopters who **don't** want runtime enforcement skip both. The plugin remains compatible with vanilla Obsidian without the script ever running — compliance is the contract; enforcement is the safety net.

## Integration with `automation-spec.md`

**Decision: add Section H rather than extend A/B/C.** Justification:

1. **Scope.** A–G scan `plugin-v2/**` (the template itself). H scans **plugin-emitted output shape** — artifacts the plugin will produce in adopter vaults, plus the example artifacts that prove the shape. Different scope, different contract.
2. **Tool footprint.** H adds two new CLIs (`markdownlint-obsidian-cli`, `lychee`-with-wikilink-mode). Folding them into A (lint) or B (verification) muddies the dependency story of those sections, both of which currently advertise their own tool list.
3. **Severity floor.** A/B/C block PR merge. H blocks PR merge **for plugin examples and templates**, and is **report-only for L3 adopter scans**. That severity duality fits its own section better than a footnote inside an existing one.
4. **Adopter reuse.** Section H's tools are the only ones in the pipeline an adopter is likely to re-invoke against their own `goals/<slug>/` tree. Keeping them in one section makes the copy-target obvious.

Cross-references the new Section H back to this doc for the full treatment, and back to [`obsidian-compatibility.md`](obsidian-compatibility.md) for the contract H enforces.

## Performance notes

Indicative timings measured against published benchmarks; rerun on the plugin's own corpus before pinning SLAs.

| Scope | File count | `lychee --offline` | `markdownlint-obsidian-cli` | `remark` AST walk | Combined wall-clock |
|---|---|---|---|---|---|
| L1 (plugin tree, examples + templates) | ~80 files | < 2 s | < 3 s | < 1 s | < 6 s |
| L2 (staged-only, typical commit) | 1–10 files | < 0.5 s | < 0.5 s | < 0.5 s | < 2 s |
| L3 quick (one goal, mid-loop) | ~30 files | < 1 s | < 2 s | < 1 s | < 4 s |
| L3 full (500 goal folders ≈ 15 k files) | ~15 000 files | ~30 s with `--cache` | ~60 s | ~25 s | ~2 min |

Lychee's `.lycheecache` cuts repeat scans by an order of magnitude. Enable it on L1 (CI cache key on `plugin-v2/scripts/obsidian/.lycheecache.lock`) and L3 only.

## Open questions

1. **`/goal:validate` shape.** Should the validate command be a new slash command (`/goal:validate <slug>`) or a flag on `/goal:status` (`/goal:status --validate`)? Author leans new command — validation is a distinct verb and survives a slug-less full-vault scan (`/goal:validate --all`).
2. **Wikilinks vs Markdown links.** The plugin currently emits Markdown links exclusively. Should it also support emitting wikilinks for adopters whose vault default is `[[wiki]]`? If yes, O5 must run both resolvers; if no, add an O-check that forbids `[[...]]` syntax in plugin-emitted output. Defer to a follow-up — `obsidian-compatibility.md` is the right place to decide.
3. **Custom callout types.** O9 hard-codes the twelve defaults. Adopters with custom CSS may declare their own; the `.o9-extra-types.json` escape is acceptable, but if more than a handful of adopters carry the same list, promote it to a shared file.
4. **Property-type registry.** O1 needs a per-key declared-type map. The cleanest home is a `properties:` block in [`skills/_shared/goal-state.md`](../skills/_shared/goal-state.md) frontmatter rather than an external JSON. Spec-bump warrants its own ADR.
5. **L3 caching.** Full-vault scans at 500-goal scale lean on lychee's cache. Should the plugin ship a `.lycheecache` strategy doc, or leave it to the adopter? Author leans ship the strategy in [`cadence-recipes.md`](cadence-recipes.md) so adopters get a proven recipe.
6. **Heading-anchor algorithm fidelity.** Obsidian's slugify rule is "preserve case, shrink whitespace, drop some specials" — exact rule is not formally specified. The AST walker matches case-insensitively as a pragmatic compromise; if Obsidian changes the rule, the check breaks silently. Track upstream and pin the algorithm in this doc once stabilised.

## References

- platers, "obsidian-linter" — community plugin: <https://github.com/platers/obsidian-linter>
- alisonaquinas, "markdownlint-obsidian" — CI-oriented OFM linter: <https://github.com/alisonaquinas/markdownlint-obsidian>
- lycheeverse, "lychee" — async link checker (Rust): <https://github.com/lycheeverse/lychee>
- portaljs, "remark-wiki-link" — Obsidian-flavour wikilink AST plugin: <https://www.npmjs.com/package/@portaljs/remark-wiki-link>
- Obsidian Help, "Properties" — property-type rules: <https://obsidian.md/help/properties>
- Obsidian Help, "Internal links" — wikilink and anchor syntax: <https://obsidian.md/help/links>
- Obsidian Help, "Callouts" — twelve default types and aliases: <https://help.obsidian.md/Editing+and+formatting/Callouts>
- Obsidian Help, "Tags" — tag character rules and nesting: <https://help.obsidian.md/tags>
- Obsidian Forum, "List of all forbidden filename characters" (v1.8.10): <https://forum.obsidian.md/t/list-of-all-forbidden-filename-characters/103977>
- blacksmithgu, "Obsidian Dataview" — query-language grammar: <https://blacksmithgu.github.io/obsidian-dataview/queries/structure/>
- DavidAnson, "markdownlint-cli2" — base lint engine: <https://github.com/DavidAnson/markdownlint-cli2>
