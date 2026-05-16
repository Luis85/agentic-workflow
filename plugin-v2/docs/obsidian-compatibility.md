---
title: Goal Loop — Obsidian compatibility
folder: plugin-v2/docs
description: How the plugin's output integrates with Obsidian vaults — frontmatter properties, links, tags, file naming, and the conventions that keep artifacts vault-friendly without adopting any Obsidian-specific plugin.
entry_point: false
---

# Obsidian compatibility

> The plugin produces plain-Markdown artifacts that work in any editor, but it is **designed to be Obsidian-vault-native**. This doc lists the conventions the plugin honours and the adopter-side setup that makes the most of them.

The Goal Loop's value depends on the audit trail. Obsidian turns that trail into a queryable graph for free — backlinks across every History row, tag-faceted portfolio views, embedded orientation summaries inside a brief, a graph of which observation feeds which decision. None of that requires writing Obsidian-plugin code. It only requires honouring a handful of conventions in the Markdown the plugin already emits.

## Goals and non-goals

**Goals.** Make `goals/<slug>/` a first-class Obsidian sub-vault. An adopter should be able to (a) open the project root as a vault, (b) see every goal artifact render correctly in Reading view, Live Preview, and Source mode, (c) get backlinks across observation → orientation → decision → action → review without lifting a finger, (d) drop in Dataview or Bases for portfolio rollups, (e) work from mobile without filename or sync surprises.

**Non-goals.** The plugin does not ship Obsidian-plugin code. It does not depend on Templater, Dataview, Bases, Periodic Notes, or any other community plugin. It does not require the adopter to enable wikilinks — Markdown links are the default and remain authoritative for tool portability. None of the Obsidian-specific surface (callouts, embeds, block IDs) is mandatory; everything degrades cleanly to plain CommonMark + GFM for editors that do not speak Obsidian Flavored Markdown.

## The compatibility contract

The plugin guarantees the following about every artifact under `goals/<slug>/`:

1. **Pure UTF-8 Markdown.** No HTML wrappers around content. Obsidian does not render Markdown inside HTML elements ([Obsidian Flavored Markdown — Obsidian Help](https://obsidian.md/help/obsidian-flavored-markdown)); the plugin therefore keeps callout titles, table cells, and list items as plain Markdown.
2. **YAML frontmatter on every artifact.** Field order is not significant; presence is. Types map 1:1 to Obsidian's Properties data types ([Properties — Obsidian Help](https://obsidian.md/help/properties)).
3. **Cross-platform safe filenames.** No character in the universal-forbidden set `[ ] # ^ |`, no `: \ / *  " < > ?`, no leading dot. See [forbidden filename characters — Obsidian Forum](https://forum.obsidian.md/t/list-of-all-forbidden-filename-characters/103977).
4. **Relative Markdown links.** Every internal reference uses `[text](path)` with a path relative to the linking file. Wikilinks are optional and adopter-controlled.
5. **One artifact per file.** No multi-document YAML, no concatenated journals. Each observation, action log, review, and brief is its own file so backlinks resolve to a single node.
6. **CommonMark + GFM body.** Tables, task lists, strikethrough, fenced code blocks, autolinks. Nothing in body content relies on a community plugin.

If an artifact violates any of these, that is a defect in the plugin, not in the vault setup.

## Property types in the plugin's frontmatter

Obsidian recognises six property types — Text, List, Number, Checkbox, Date (`YYYY-MM-DD`), Date & Time (`YYYY-MM-DDTHH:MM:SS`) — plus the reserved Tags type bound to `tags` ([Properties — Obsidian Help](https://obsidian.md/help/properties); [Front matter format changes in Obsidian 1.9 — actions.work Forum](https://forum.actions.work/t/front-matter-format-changes-in-obsidian-1-9-and-how-to-deal-with-them/671)). The reserved plural names are `tags`, `aliases`, `cssclasses`; the singular forms `tag`, `alias`, `cssclass` were deprecated in Obsidian 1.9.

Below: every frontmatter field across the plugin's templates and the property type Obsidian will infer.

### `goal-state.md`

| Field | Obsidian type | YAML shape | Notes |
|---|---|---|---|
| `slug` | Text | bare string | Kebab-case. Must equal the folder name. |
| `intent` | Text | quoted string | Quote if it contains `:` or `#`. |
| `constraints` | List | block list `- item` | Each item is plain text. |
| `acceptance_criteria` | List | block list `- item` | Each item is falsifiable. |
| `mode` | Text | bare string | `one-shot` or `recurring`. |
| `cadence` | Text | bare string or `null` | Use `null` for one-shot. |
| `observe_sources` | List of objects | block sequence of mappings | Each item has `id`, `type`, `target`. Indexed by Dataview as an object array. |
| `act_gate` | Text | bare string | `always`, `low-risk-auto`, or `never`. |
| `status` | Text | bare string | `draft` / `active` / `paused` / `blocked` / `done` / `cancelled`. |
| `current_phase` | Text | bare string | `scope` / `observe` / `orient` / `decide` / `act` / `review` / `closed`. |
| `iteration` | Number | bare integer | Starts at `0`. |
| `goal_signed_off` | Checkbox | `true` / `false` | Boolean. |
| `created_at` | Date & Time | ISO-8601 timestamp | `YYYY-MM-DDTHH:MM:SSZ`. Obsidian parses this as Date & Time when the time component is present. |
| `updated_at` | Date & Time | ISO-8601 timestamp | Same. |
| `escalation_contact` | Text | optional string | Quote if it contains a comma — Obsidian splits unquoted commas in alias-like contexts ([YAML commas in quoted values — Obsidian Forum](https://forum.obsidian.md/t/yaml-entry-with-commas-within-quotation-marks-should-produce-a-single-entry/19046)). |
| `parallel_observe` | Checkbox | `true` / `false` | Optional. |
| `parallel_act` | Checkbox | `true` / `false` | Optional. |
| `last_review` | Text | quoted string | Path. Quote because it contains `/`. |

### `observation-template.md`, `orientation-template.md`, `decision-template.md`, `action-log-template.md`, `review-template.md`, `brief-template.md`

| Field | Type | Notes |
|---|---|---|
| `goal_slug` | Text | Backlink target — see "Aliases" below. |
| `iteration` | Number | Index for Dataview `GROUP BY`. |
| `observer_id`, `source_id`, `action_id` | Text | Free-form ids. |
| `started_at`, `ended_at`, `synthesised_at`, `proposed_at`, `reviewed_at` | Date & Time | ISO-8601 with time. |
| `brief_date` | Date | `YYYY-MM-DD` only — pairs cleanly with the Daily Notes plugin's default format. |
| `status` (action log) | Text | `done` / `partial` / `stopped` / `blocked` / `failed`. |
| `outcome` (review) | Text | `continue` / `close-met` / `close-abandon` / `amend`. |

### Three YAML gotchas every template avoids

1. **Unquoted colons.** Anything containing `:` outside an ISO timestamp must be quoted. The plugin always quotes `intent` and `target` strings. ([YAML Rules — Linter](https://platers.github.io/obsidian-linter/settings/yaml-rules/))
2. **Bare booleans that look like words.** Obsidian YAML interprets `yes`, `no`, `on`, `off`, `true`, `false` as booleans. The plugin never uses these as list values; if you extend it, quote them.
3. **Commas inside quoted strings.** A historic Obsidian quirk splits comma-separated alias entries even inside quotes ([YAML commas in quoted values — Obsidian Forum](https://forum.obsidian.md/t/yaml-entry-with-commas-within-quotation-marks-should-produce-a-single-entry/19046)). The plugin uses block-list YAML (`- item` on separate lines) wherever items might contain commas.

## Tags

Obsidian tags are `#tag` inline or a frontmatter `tags:` list ([Tags — Obsidian Help](https://obsidian.md/help/tags)). They support hierarchical namespaces via `/`, e.g. `#goal-loop/phase/observe`. Valid characters: letters, numbers, `_`, `-`, `/`, Unicode, emoji. They must contain at least one alphabetic character (purely numeric tags are invalid).

The plugin is opinionated about a small set of canonical tags. Adopters are free to add their own; the plugin will not strip them.

### Canonical tag namespace

| Tag | Where it appears | Purpose |
|---|---|---|
| `goal-loop/artifact/goal-state` | `goal-state.md` | Marks the canonical state file. |
| `goal-loop/artifact/observation` | observations | Indexes raw signal sets. |
| `goal-loop/artifact/orientation` | `orientation.md` | Marks the current synthesis. |
| `goal-loop/artifact/decision` | `decisions.md` | Marks the decision log. |
| `goal-loop/artifact/action` | action logs | Indexes executed actions. |
| `goal-loop/artifact/review` | reviews | Indexes per-iteration verdicts. |
| `goal-loop/artifact/brief` | `brief.md` | Marks the periodic brief. |
| `goal-loop/artifact/lessons` | `lessons.md` | Marks the closure retrospective. |
| `goal-loop/phase/<phase>` | every per-iteration artifact | `observe`, `orient`, `decide`, `act`, `review`. |
| `goal-loop/status/<status>` | `goal-state.md` | `draft`, `active`, `paused`, `blocked`, `done`, `cancelled`. Mirrors the `status` frontmatter field for tag-faceted graph views. |
| `goal-loop/mode/<mode>` | `goal-state.md` | `one-shot`, `recurring`. |
| `goal-loop/outcome/<outcome>` | reviews | `continue`, `close-met`, `close-abandon`, `amend`. |
| `goal-loop/gate/<gate>` | `goal-state.md` | `always`, `low-risk-auto`, `never`. |

Tags ride in frontmatter as a YAML list, not inline. Reading via the Tags pane is the same; the YAML form keeps body text uncluttered.

```yaml
tags:
  - goal-loop/artifact/goal-state
  - goal-loop/status/active
  - goal-loop/mode/recurring
```

The plugin **does not** require adopters to enable any tag. Removing a tag does not break the loop. The tags exist so portfolio rollups (Dataview, Bases, native search) work out-of-the-box.

## Aliases and titles

Every `goal-state.md` carries an `aliases` list with the goal's `intent` as a one-line alias:

```yaml
aliases:
  - "Resolve wiki-redirect 404s within one working day"
```

This lets a reader type `[[Reso...` in any note and autocomplete to the goal-state file by intent rather than by slug. Aliases also surface in the search palette and in unlinked-mentions backlinks.

The plugin does not set `aliases` on per-iteration artifacts; their identity is structural (iteration + phase) and they are reached via backlinks from the goal-state, not by name.

## Links and embeds

Obsidian supports two link forms: wikilinks (`[[file]]`) and Markdown links (`[text](path)`). Both produce backlinks and graph edges ([Internal links — Obsidian Help](https://obsidian.md/help/link-notes); [Wikilink vs Markdown — Obsidian Forum](https://forum.obsidian.md/t/wikilink-vs-markdown-the-latter-suffers-from-lack-of-support/86920)). The plugin emits Markdown links because they survive outside Obsidian (Codex, Cursor, GitHub, plain editors, static-site generators). Wikilinks are not forbidden — adopters who want them can rewrite via Obsidian's built-in command "Format → Convert link to wikilink".

### When the plugin uses links

| Where | Link target | Form |
|---|---|---|
| `goal-state.md` `## History` `artifact` column | the artifact the row produced (goal-relative path per the canonical row format) | `[observations/2026-01-15T09-00-00--issue-thread.md](observations/2026-01-15T09-00-00--issue-thread.md)` (per-source; single-source goals may omit the `--<src-id>` suffix) |
| `orientation.md` evidence citations | observation files | `[obs](observations/...md)` plus signal index in the link text |
| `decisions.md` rationale citations | orientation | `[orientation.md](orientation.md)` |
| Action logs "What Was Approved" | decision-set id | `[decisions.md#ds-iter1-...](decisions.md#ds-iter1-...)` |
| Reviews evidence column | action logs | `[a-1](actions/iter-1/a-1.md)` |
| `INDEX.md` roster | per-goal folder | `[wiki-redirect-fix/](wiki-redirect-fix/)` |

### Heading and block references

Obsidian's `[[Note#Heading]]` and `[[Note^block-id]]` are Obsidian-only — they do not work in plain readers ([Link to blocks — Obsidian Help](https://help.obsidian.md/How+to/Link+to+blocks); [Block reference compatibility — Obsidian Forum](https://forum.obsidian.md/t/making-heading-and-block-reference-more-compatible-with-other-editors/7810)). The plugin uses Markdown fragment links instead: `[orientation summary](orientation.md#summary)`. Most Markdown renderers resolve heading anchors via slugification (`## What's New` → `#whats-new`), and Obsidian resolves heading fragments the same way. Block-id references (`^id`) are not emitted by the plugin.

### Embeds

Obsidian's `![[file]]` and `![[file#heading]]` syntax embeds content inline in Reading view and Live Preview ([Embed file preview — Obsidian Forum](https://forum.obsidian.md/t/embed-file-preview/73646)). This is a powerful tool for a goal brief: the `brief.md` template can embed the current orientation summary so the brief stays in sync without copy-paste.

The plugin **does not** emit embed syntax in its default templates — embeds are Obsidian-only and would render as raw `![[...]]` text in Codex or Cursor. Adopters who want them can edit the brief template locally; the addition is non-destructive. A worked example for adopters:

```markdown
## Current orientation summary

![[orientation.md#summary]]
```

In Reading view this inlines the synthesis. In Codex it renders as a literal `![[orientation.md#summary]]` token — visible but not actionable. Choose embeds only when the vault is the primary reader.

### Wiki-link config recommendation

For adopters who want the strongest Obsidian experience without the plugin emitting wikilinks, the recommended vault settings are:

- **Settings → Files & Links → Use [[Wikilinks]]** = off. Forces Obsidian to author Markdown links when the user creates new ones (matching the plugin's emit shape). ([Settings: New Link Format — Obsidian Forum](https://forum.obsidian.md/t/settings-new-link-format-what-is-shortest-path-when-possible/6748))
- **Settings → Files & Links → New link format** = `Relative path to file`. Matches the plugin's relative-path convention so links round-trip through rename refactors without churn.
- **Settings → Files & Links → Automatically update internal links** = on. Renames inside the vault propagate into existing links.

## File and folder naming

Obsidian's filename rules are the cross-platform intersection ([forbidden characters — Obsidian Forum](https://forum.obsidian.md/t/list-of-all-forbidden-filename-characters/103977); [forbidden file names — Obsidian Forum](https://forum.obsidian.md/t/forbidden-file-names/112191)):

- **Always forbidden:** `[`, `]`, `#`, `^`, `|`. Filename must not begin with a dot.
- **macOS / iOS / iPadOS / Linux:** `\`, `/`, `:`.
- **Windows:** `*`, `"`, `\`, `/`, `<`, `>`, `:`, `|`, `?`.
- **Android:** `\`, `/`, `:`, `*`, `?`, `<`, `>`, `"`.

### How the plugin's existing patterns map

| Pattern the plugin emits | Cross-platform safe? | Notes |
|---|---|---|
| `goals/<slug>/goal-state.md` | yes | Slugs are kebab-case ASCII. |
| `observations/2026-05-16T10-00-00--<src-id>.md` (or `<iso-timestamp>.md` for single-source goals) | yes | ISO timestamp with `-` substituted for `:` to satisfy macOS / iOS / Windows. The plugin already replaces colons; this is the reason. The per-source `--<src-id>` suffix is canonical for multi-source goals. |
| `orientation.md`, `decisions.md`, `brief.md` | yes | Plain ASCII. |
| `actions/iter-1/a-1.md`, `actions/iter-<n>/<action-id>.md` | yes | Action ids are kebab-case ASCII; `iter-<n>/` subdirectory disambiguates ids across iterations of recurring goals. |
| `reviews/2026-05-16T10-30-00.md` | yes | Same ISO-with-dashes pattern. |
| `archive/<rolled-state>.md` | yes | Free-form, but adopters must avoid the forbidden set. |
| `INDEX.md` (goals roster) | yes | Plain ASCII. |
| `lessons.md` | yes | Plain ASCII. |

The ISO-`T`-with-dashes pattern (`2026-05-16T10-00-00`) is the single most important hardening — a `:` would lock the file out of macOS, iOS, Windows, and Android simultaneously. Keep it.

### Folder shape

```
project-root/
└── goals/
    ├── INDEX.md
    └── <slug>/
        ├── goal-state.md
        ├── observations/
        │   └── 2026-05-16T10-00-00.md
        ├── orientation.md
        ├── decisions.md
        ├── actions/
        │   └── a-1.md
        ├── reviews/
        │   └── 2026-05-16T10-30-00.md
        ├── brief.md
        ├── lessons.md
        └── archive/
```

Every level is a plain folder. No `_attachments`, no `.obsidian` requirement, no hidden files outside the standard `.obsidian/` config dir Obsidian itself manages.

## Recommended adopter vault setup

The plugin works on any vault root, but two shapes are common.

**Shape A — project root as vault.** Open the entire project directory in Obsidian. `goals/` sits alongside `specs/`, `docs/`, `discovery/`, etc. Everything cross-links. The graph view shows the relationship between a feature spec and the goals that drove it. Recommended for adopters running the Specorator stack.

**Shape B — `goals/` as vault root.** Open just the `goals/` folder. Tighter graph, faster indexing, no cross-track noise. Recommended for adopters using only the Goal Loop, or for review-only sessions on a finished portfolio.

Both shapes work without any plugin change.

### Properties UI configuration

In **Settings → Editor → Properties view** set:

- **Default visibility** = Visible. Frontmatter is the audit trail; surface it.
- For each canonical property the plugin uses, Obsidian infers the type from the YAML value. No manual type-pinning required unless the first artifact in the vault uses an ambiguous value.

If Obsidian guesses wrong (e.g., infers `created_at` as Text because the first artifact has a malformed value), click the type icon next to the property in the side panel and pin it to **Date & time**.

### Recommended community plugins

| Plugin | What it unlocks | Required? |
|---|---|---|
| [Dataview](https://blacksmithgu.github.io/obsidian-dataview/) | Portfolio rollups, criterion-by-criterion review aggregation, "all observations from source X this week" queries. | No. |
| [Periodic Notes](https://github.com/liamcain/obsidian-periodic-notes) | Daily/weekly/monthly notes that can link straight into recurring-mode brief files. | No. |
| [Templater](https://silentvoid13.github.io/Templater/introduction.html) | Adopter-side templating if they want to scaffold goals from inside Obsidian. The plugin's own templates do **not** use Templater syntax — they are plain Markdown. | No. |
| Bases (core, 1.9+) | Native database views over goal frontmatter. See [Bases syntax — Obsidian Help](https://obsidian.md/help/bases/syntax). | No. |

None is required. The plugin's artifacts render and link correctly with zero community plugins.

## Dataview rollups (optional)

Three ready-to-paste queries for `goals/_dashboard.md`. All read frontmatter that the plugin already writes.

### Active goals, recency-sorted

````markdown
```dataview
TABLE
  intent AS "Intent",
  mode AS "Mode",
  iteration AS "Iter",
  current_phase AS "Phase",
  updated_at AS "Updated"
FROM "goals"
WHERE status = "active" AND file.name = "goal-state"
SORT updated_at DESC
```
````

### Acceptance status across the portfolio

````markdown
```dataview
TABLE
  intent,
  status,
  length(acceptance_criteria) AS "Criteria",
  iteration
FROM "goals"
WHERE file.name = "goal-state"
SORT status ASC, updated_at DESC
```
````

### Recent reviews and their outcome

````markdown
```dataview
TABLE
  goal_slug AS "Goal",
  iteration AS "Iter",
  outcome AS "Outcome",
  reviewed_at AS "Reviewed"
FROM "goals"
WHERE outcome
SORT reviewed_at DESC
LIMIT 20
```
````

Dataview query mechanics: TABLE / LIST / TASK / CALENDAR are the four query types, with FROM, WHERE, SORT, GROUP BY, FLATTEN, LIMIT as data commands ([Structure of a Query — Dataview](https://blacksmithgu.github.io/obsidian-dataview/queries/structure/)). Inline fields (`key:: value`) are supported but the plugin does not emit them — frontmatter is sufficient.

## Bases templates (optional)

Bases is the native database core plugin shipped in Obsidian 1.9+ ([Bases syntax — Obsidian Help](https://obsidian.md/help/bases/syntax)). A `.base` file is a YAML config with four sections — `filters`, `formulas`, `properties`, `views`. The plugin does not ship a `.base` file by default (adopter ergonomics vary), but the shape below is the recommended seed.

### `goals/goals.base` — portfolio view

```yaml
filters:
  and:
    - file.hasTag("goal-loop/artifact/goal-state")

formulas:
  is_terminal: 'status == "done" || status == "cancelled"'

properties:
  intent:
    displayName: Intent
  status:
    displayName: Status
  current_phase:
    displayName: Phase
  iteration:
    displayName: Iter
  updated_at:
    displayName: Updated

views:
  - type: table
    name: "All goals"
    order:
      - intent
      - status
      - current_phase
      - iteration
      - updated_at
    sort:
      - property: updated_at
        direction: desc

  - type: table
    name: "Active only"
    filters:
      and:
        - 'status == "active"'
    order:
      - intent
      - current_phase
      - iteration
      - updated_at
```

### `goals/reviews.base` — review outcomes

```yaml
filters:
  and:
    - file.hasTag("goal-loop/artifact/review")

properties:
  goal_slug:
    displayName: Goal
  iteration:
    displayName: Iter
  outcome:
    displayName: Outcome
  reviewed_at:
    displayName: Reviewed

views:
  - type: table
    name: "Recent reviews"
    order:
      - goal_slug
      - iteration
      - outcome
      - reviewed_at
    sort:
      - property: reviewed_at
        direction: desc
    limit: 50
```

The `goal-loop/artifact/<type>` tag namespace is what makes this work — Bases filters on `file.hasTag(...)` without needing every goal to declare a custom property.

## Callouts (optional sugar)

Obsidian supports thirteen built-in callout types — `note`, `abstract`/`summary`/`tldr`, `info`, `todo`, `tip`/`hint`/`important`, `success`/`check`/`done`, `question`/`help`/`faq`, `warning`/`caution`/`attention`, `failure`/`fail`/`missing`, `danger`/`error`, `bug`, `example`, `quote`/`cite` ([Callouts — Obsidian Help](https://obsidian.md/help/callouts)). Syntax: `> [!type]` on the first line of a blockquote, `+`/`-` after the type for foldable, deeper `>` prefixes for nesting.

The plugin's templates do not emit callouts by default — they render as plain blockquotes in non-Obsidian readers. Adopters can locally rewrite section preambles (e.g. `> [!warning] Act gate — irreversible action`); the `[!type]` token degrades to literal text in plain Markdown with no information loss.

## What the plugin does NOT do

- **No Obsidian-plugin code.** No `.obsidian/plugins/goal-loop/` directory, no JavaScript, no manifest. The plugin operates at the artifact layer.
- **No Templater dependency.** Templates are plain Markdown with `<placeholder>` tokens, filled by the plugin's skills, not by Templater's `<% %>` engine.
- **No Dataview dependency.** Dataview is an opt-in adopter choice. Frontmatter is rich enough that any indexer (Dataview, Bases, native search, custom scripts) can read it.
- **No `.base` file shipped by default.** Adopters who want one paste the snippets above into `goals/goals.base`.
- **No Canvas files.** JSON Canvas ([jsoncanvas.org](https://jsoncanvas.org/)) is a clean spec, but a loop's reasoning trail is a graph, not a board. The graph view already does this job.
- **No mandatory tags.** Remove every `goal-loop/*` tag and the loop still runs. The tags exist for portfolio facets, nothing more.
- **No wikilinks.** Markdown links are the default emit shape. Adopters can convert manually; the plugin will not.
- **No `.canvas`, no Excalidraw, no graph artifacts.** Visual layout is the vault's responsibility.

## Mobile and sync compatibility

Obsidian Mobile (iOS, Android) renders the same Markdown the desktop app does ([Obsidian for iOS and Android](https://obsidian.md/mobile)). The plugin's artifacts are mobile-safe because file naming, frontmatter, and link forms all satisfy the strictest platform — Android's `\/:*?<>"` set.

Sync caveats apply to the vault, not the plugin:

- **Git** is the cleanest sync — pair with Working Copy on iOS, mgit on Android ([How to Sync Obsidian — Stephan Miller](https://www.stephanmiller.com/sync-obsidian-vault-across-devices/)).
- **iCloud Drive** works for native Obsidian iOS; keep `.git` **outside** the vault to avoid iCloud file-count thrash ([Obsidian-git iCloud guidance — Obsidian Forum](https://forum.obsidian.md/t/obsidian-git-users-how-to-put-the-git-folder-outside-of-my-vault-to-avoid-sync-issues-with-icloud/101968)).
- **Obsidian Sync** and **Syncthing** Just Work with the plugin's output.

## Reading-view, Live-Preview, and Source-mode parity

Obsidian renders Markdown in three modes ([Views and editing mode — Obsidian Help](https://help.obsidian.md/edit-and-read); [Live Preview vs Reading mode — Obsidian Forum](https://forum.obsidian.md/t/live-preview-and-reading-mode-are-very-different/87552)):

- **Reading view** — fully rendered, no syntax markers.
- **Live Preview** — rendered except for the line with the cursor.
- **Source mode** — raw Markdown.

The plugin's artifacts render identically in all three because they avoid the known parity-breakers:

- No HTML wrappers (Markdown inside HTML does not render in any mode).
- No `<br>` inside table cells — the plugin keeps cells single-line and uses adjacent rows when a cell would otherwise wrap (Reading view wraps automatically; Live Preview is fine; Source is fine).
- No callouts in default output — Reading view and Live Preview render them identically, Source shows the raw `> [!type]`. The plugin keeps the body callout-free so all three look the same.
- No inline math (`$...$`) inside table cells — math-in-tables is fragile; the plugin's artifacts contain no math.

## Open questions

- **Should the plugin emit `aliases:` on every artifact?** Currently only `goal-state.md` carries an alias. Per-iteration artifacts identify themselves structurally (iteration + phase). Adding aliases would inflate the global alias palette but improve search recall. Defer until a concrete user request lands.
- **Should `INDEX.md` ship a Dataview block by default?** Convenience vs adopter-friction trade-off — adopters without Dataview would see a literal code block. Likely answer: ship a commented-out Dataview block adopters can uncomment.
- **Is a `.base` file worth shipping?** Bases is core in Obsidian 1.9+ but adopters on older versions would see a `goals.base` file they cannot open. Likely answer: ship as a doc snippet (this file), not as a vault artifact.
- **Should the plugin generate a `.canvas` per goal?** Tempting — Observe→Orient→Decide→Act is naturally a four-node graph — but the JSON Canvas 1.0 format ([JSON Canvas spec](https://github.com/obsidianmd/jsoncanvas/blob/main/spec/1.0.md)) is Obsidian-coupled and not text-diff-friendly. Probable answer: no, keep the graph view as the dynamic projection.
- **How should Templater users scaffold goals?** The plugin's own scaffolding runs through skills, not Templater. A community-contributed Templater snippet that wraps `/goal:start` could exist, but it lives in adopter space.

## References

- Obsidian Flavored Markdown (Obsidian) — [help.obsidian.md/obsidian-flavored-markdown](https://obsidian.md/help/obsidian-flavored-markdown)
- Properties (Obsidian) — [help.obsidian.md/properties](https://obsidian.md/help/properties)
- Callouts (Obsidian) — [help.obsidian.md/callouts](https://obsidian.md/help/callouts)
- Tags (Obsidian) — [help.obsidian.md/tags](https://obsidian.md/help/tags)
- Link notes (Obsidian) — [help.obsidian.md/link-notes](https://obsidian.md/help/link-notes)
- Link to blocks (Obsidian) — [help.obsidian.md/How+to/Link+to+blocks](https://help.obsidian.md/How+to/Link+to+blocks)
- Views and editing mode (Obsidian) — [help.obsidian.md/edit-and-read](https://help.obsidian.md/edit-and-read)
- Bases syntax (Obsidian) — [help.obsidian.md/bases/syntax](https://obsidian.md/help/bases/syntax)
- Obsidian for iOS and Android (Obsidian) — [obsidian.md/mobile](https://obsidian.md/mobile)
- "List of all forbidden filename characters" — [Obsidian Forum](https://forum.obsidian.md/t/list-of-all-forbidden-filename-characters/103977)
- "Wikilink vs Markdown: The Latter Suffers From Lack Of Support" — [Obsidian Forum](https://forum.obsidian.md/t/wikilink-vs-markdown-the-latter-suffers-from-lack-of-support/86920)
- "Settings: New Link Format: What is 'Shortest path when possible'?" — [Obsidian Forum](https://forum.obsidian.md/t/settings-new-link-format-what-is-shortest-path-when-possible/6748)
- "YAML entry with commas within quotation marks should produce a single entry" — [Obsidian Forum](https://forum.obsidian.md/t/yaml-entry-with-commas-within-quotation-marks-should-produce-a-single-entry/19046)
- "Making heading and block reference more compatible with other editors" — [Obsidian Forum](https://forum.obsidian.md/t/making-heading-and-block-reference-more-compatible-with-other-editors/7810)
- "Live Preview and Reading Mode are very different" — [Obsidian Forum](https://forum.obsidian.md/t/live-preview-and-reading-mode-are-very-different/87552)
- "Obsidian-git users: How to put the .git folder outside of my vault" — [Obsidian Forum](https://forum.obsidian.md/t/obsidian-git-users-how-to-put-the-git-folder-outside-of-my-vault-to-avoid-sync-issues-with-icloud/101968)
- "Front matter format changes in Obsidian 1.9" — Maurits van Mastrigt, [actions.work Forum](https://forum.actions.work/t/front-matter-format-changes-in-obsidian-1-9-and-how-to-deal-with-them/671)
- "Fixing YAML Metadata in Obsidian 1.9" — Practical PKM, [practicalpkm.com](https://practicalpkm.com/fixing-yaml-metadata-in-obsidian-1-9/)
- "Adding Metadata" — Dataview docs, [blacksmithgu.github.io/obsidian-dataview/annotation/add-metadata/](https://blacksmithgu.github.io/obsidian-dataview/annotation/add-metadata/)
- "Structure of a Query" — Dataview docs, [blacksmithgu.github.io/obsidian-dataview/queries/structure/](https://blacksmithgu.github.io/obsidian-dataview/queries/structure/)
- "obsidian-periodic-notes" — Liam Cain, [github.com/liamcain/obsidian-periodic-notes](https://github.com/liamcain/obsidian-periodic-notes)
- "Templater — Introduction" — SilentVoid13, [silentvoid13.github.io/Templater/introduction.html](https://silentvoid13.github.io/Templater/introduction.html)
- "JSON Canvas spec 1.0" — Obsidian, [github.com/obsidianmd/jsoncanvas/blob/main/spec/1.0.md](https://github.com/obsidianmd/jsoncanvas/blob/main/spec/1.0.md)
- "How to Sync Obsidian Across All Your Devices" — Stephan Miller, [stephanmiller.com](https://www.stephanmiller.com/sync-obsidian-vault-across-devices/)
- "YAML Rules" — Obsidian Linter, [platers.github.io/obsidian-linter/settings/yaml-rules/](https://platers.github.io/obsidian-linter/settings/yaml-rules/)
