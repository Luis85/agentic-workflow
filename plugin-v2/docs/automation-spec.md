---
title: Goal Loop — Automation Pipeline Spec
folder: plugin-v2/docs
description: Specification for the quality / lint / verification / validation / formatting / spell-check / security scripts that gate every PR touching the plugin. Implementation deferred to a follow-up PR.
entry_point: false
---

# Goal Loop — Automation Pipeline Spec

> This is a **specification**. Implementation is deferred to a follow-up PR. When that PR lands, this document is the acceptance contract — every check below MUST exist and behave as described.

## Scope and goals

This spec defines the automated quality pipeline that gates every PR touching `plugin-v2/**`. Eight check categories — lint (A), verification (B), validation (C), formatting (D), spell-check (E), security (F), self-application (G), Obsidian compliance (H) — run as thin scripts under `plugin-v2/scripts/`. Checks emit JSON findings on stdout and exit non-zero on `error`-severity findings. Contracts the checks enforce live in [`method.md`](method.md), [`maintenance.md`](maintenance.md), [`improvement-strategy.md`](improvement-strategy.md), [`skills/_shared/goal-state.md`](../skills/_shared/goal-state.md), [`obsidian-enforcement.md`](obsidian-enforcement.md), and [`.claude-plugin/plugin.json`](../.claude-plugin/plugin.json).

Out of scope:

- Runtime guards on live loops (e.g., asserting `actor` honours the act gate at runtime).
- Adopter-owned `goals/<slug>/` trees — the pipeline scans only `plugin-v2/**`.
- The implementation itself — scripts, manifests, CI YAML, and hooks land in a follow-up PR whose acceptance is this document.

## Check categories

Every check declares a stable id (`<category>.<short-name>`), a severity (`error` / `warning` / `info`), and a false-positive policy. JSON shape on stdout:

```json
{ "check": "lint.frontmatter-shape", "severity": "error", "file": "plugin-v2/agents/observer.md", "line": 1, "message": "missing required field: color", "fix_hint": "add `color: cyan` to frontmatter" }
```

### A. Lint

Style, structure, presence. Cheap; runs first.

#### A1 — `lint.frontmatter-shape` (severity: error, blocking)

Verify YAML frontmatter is present and matches the required field set for each file category:

| Category | Required | Optional |
|---|---|---|
| Agent (`agents/*.md`) | `name`, `description`, `tools` (list), `color` | — |
| Skill (`skills/<name>/SKILL.md`) | `name`, `description`, `argument-hint` | — |
| Command (`commands/goal/*.md`) | `description`, `argument-hint`, `allowed-tools` (list) | `model` (enum `haiku` \| `sonnet` \| `opus`) |
| Template (`templates/*-template.md`) | per-template — see C3 | — |
| Folder README | `title`, `folder`, `description`, `entry_point: true` | — |
| Doc (`docs/*.md`) | `title`, `description` | `folder`, `entry_point` |

Tool: Node script using [`gray-matter@4.x`](https://github.com/jonschlinkert/gray-matter); or `yamllint@1.35.x` for the YAML alone. **No false-positive policy** — frontmatter is the contract.

#### A2 — `lint.folder-path` (error)

Every folder README's `folder:` MUST match its path from the repo root (`plugin-v2/agents`, `plugin-v2/skills`, `plugin-v2/commands/goal`, `plugin-v2/docs`, `plugin-v2/templates`, `plugin-v2/examples`). Same Node script as A1.

#### A3 — `lint.entry-point` (error)

Every folder README MUST declare `entry_point: true`. Other docs MAY declare `entry_point: false`.

#### A4 — `lint.skill-trigger-phrases` (error / warning)

Each skill's `description` MUST contain at least one quoted trigger phrase (substring inside `"..."`). Conductor and per-phase skills MUST have at least two distinct phrases. Tool: regex `/"([^"]+)"/g`. No false-positive policy — triggers are the natural-language surface.

#### A5 — `lint.heading-order` (error; info on extras)

Body section order MUST match the contract per category:

- **Agent:** `## Scope` → `## Read first` → `## Procedure` → `## Boundaries` → `## Outputs`.
- **Skill:** `## Read first` → `## What you do, step by step` → `## Outputs` → `## Boundaries` → `## References`.
- **Command:** `## Inputs` → `## Procedure` → `## Don't`.

Extra `## …` sections allowed after the required ones; flagged `info` so drift surfaces. Tool: Markdown AST walker via [`remark-parse@11.x`](https://github.com/remarkjs/remark) or `markdown-it@14.x`. Silence extras by listing in `plugin-v2/scripts/.lint-heading-extras.json`.

#### A6 — `lint.relative-link-convention` (error / warning)

Flag absolute paths (`](/…)`) as `error`; flag relative paths escaping more than two parents (`](../../../…)`) as `warning`. External `http(s)://` exempt. Silence via `plugin-v2/scripts/.lint-link-exceptions.json` (with justification field).

#### A7 — `lint.no-emoji` (info, advisory)

Flag emoji introduced in any file that did not previously contain one (baseline computed against PR merge base). Tool: [`emoji-regex@10.x`](https://github.com/mathiasbynens/emoji-regex). Silence via `plugin-v2/scripts/.lint-emoji-allow.json`.

#### A8 — `lint.line-length` (info, advisory)

Flag lines > 200 chars in Markdown. Tool: `markdownlint-cli2@0.13.x` rule `MD013` with `line_length: 200, code_blocks: false, tables: false`. Silence inline with `<!-- markdownlint-disable-next-line MD013 -->`.

#### A9 — `lint.indent-discipline` (warning)

Markdown nested lists: 2-space indent (no tabs, no four-space). YAML frontmatter: 2-space indent. Tools: `markdownlint-cli2` (`MD007`) and `yamllint@1.35.x`.

### B. Verification

Semantic, cross-file. Runs second.

#### B1 — `verify.manifest-roster` (error)

For [`.claude-plugin/plugin.json`](../.claude-plugin/plugin.json):

1. Every path under `capabilities.agents`, `capabilities.skills`, `capabilities.commands` exists.
2. Every `agents/*.md` (excluding `README.md`) is listed in `capabilities.agents`.
3. Every `skills/<name>/` folder (excluding `_shared/`) is listed in `capabilities.skills`.
4. Every command folder referenced from `capabilities.commands` contains the expected `*.md` files.
5. `entrypoints.method_doc` and `entrypoints.readme` resolve.

Tool: Node script using `fast-glob@3.x`. No false-positive policy.

#### B2 — `verify.roster-index-consistency` (error)

> **Status:** implemented — all surfaces covered. See [`../scripts/check-roster.sh`](../scripts/check-roster.sh). The script cross-checks eight surfaces: `.claude-plugin/plugin.json` (manifest agents and skills, each direction), `agents/README.md`, `skills/README.md`, `commands/goal/README.md` (goal commands + cross-tool See-also entries), `AGENTS.md` (`## Subagent roster` + `## Skill roster` blocks vs. disk), `README.md`'s `## Status` inventory counts (subagents / skills / slash-commands / templates) vs. disk reality, and per-command frontmatter consistency between each `commands/goal/*.md` file's own `description:` field and the matching "One-liner" cell in `commands/goal/README.md`'s `## Commands` table (substantive-keyword overlap, stop-word filtered).

The agent / skill / command rosters in five surfaces MUST be set-equal:

- [`AGENTS.md`](../AGENTS.md) — Subagent / Skill / Slash-command roster tables.
- [`README.md`](../README.md) — "What you get" table.
- [`agents/README.md`](../agents/README.md) — Agent index.
- [`skills/README.md`](../skills/README.md) — Skill tables.
- [`commands/goal/README.md`](../commands/goal/README.md) — Commands table.

Tool: custom — parse each table by header signature, normalise paths, compare sets.

#### B3 — `verify.cross-references` (error file / warning anchor)

Every relative Markdown link inside `plugin-v2/**` MUST resolve to an existing file. Anchor fragments validated against the target's heading set. Tool: [`lychee@0.15.x`](https://github.com/lycheeverse/lychee) with `--offline --base plugin-v2`. External URLs handled by an opt-in nightly run, not this gate. Silence via `plugin-v2/.lycheeignore`.

#### B4 — `verify.locked-vocabulary` (error)

Flag any occurrence of these deprecated / never-introduced tokens anywhere under `plugin-v2/**`:

- `/goal:set` — never existed; the slash command is `/goal:start`.
- `pending_actions` — not a `goal-state.md` field.
- `act_approval` — not a field; canonical approval lives in `decisions.md` `## Human Approval`.
- `act_gate_policy` — frontmatter key is `act_gate`, body section is `## Act Gate Policy`.
- `closed_at` — not a field; closure is recorded in `## History`.
- `current_phase: goal` — invalid; pre-iteration phase is `scope`.
- `goal_orchestrator` with underscore where `goal-orchestrator` (kebab) is expected — `warning`.

The list above is the single source of truth and MUST be re-read whenever [`method.md`](method.md) §"Naming reference" changes. Tool: `ripgrep@14.x` against `plugin-v2/scripts/.verify-locked-vocab.txt`. Inline escape: `<!-- verify-locked-vocab-ok: <reason> -->` on the preceding line.

#### B5 — `verify.phase-isolation` (error)

Each agent's `## Procedure` and `## Outputs` MUST only reference write paths the ownership matrix in [`skills/_shared/goal-state.md`](../skills/_shared/goal-state.md) permits:

| Agent | Allowed write paths |
|---|---|
| `goal-orchestrator` | `goals/<slug>/goal-state.md` only |
| `observer` | `goals/<slug>/observations/*.md` |
| `orienter` | `goals/<slug>/orientation.md` (+ archive of prior) |
| `decider` | `goals/<slug>/decisions.md` |
| `actor` | `goals/<slug>/actions/iter-<n>/<action-id>.md` |
| `loop-reviewer` | `goals/<slug>/reviews/*.md` |
| `goal-critic`, `signal-deduper`, `risk-scout` | — (consult-only) |

Pseudo-code: parse `## Outputs` + `## Procedure`, collect `goals/<slug>/…` path strings, fail any not in the agent's allowed set. Inline escape: `<!-- phase-isolation-exception: <reason> -->`. (See Open Q 3 — a `writes:` frontmatter list would make this trivial.)

#### B6 — `verify.canonical-enums` (error)

These enums MUST appear consistently and exclusively wherever they are mentioned in `plugin-v2/**`:

| Enum | Allowed values | Source of truth |
|---|---|---|
| `status` (goal) | `draft` \| `active` \| `paused` \| `blocked` \| `done` \| `cancelled` | [`_shared/goal-state.md`](../skills/_shared/goal-state.md) |
| `current_phase` | `scope` \| `observe` \| `orient` \| `decide` \| `act` \| `review` \| `closed` | [`_shared/goal-state.md`](../skills/_shared/goal-state.md) |
| `mode` | `one-shot` \| `recurring` | [`_shared/goal-state.md`](../skills/_shared/goal-state.md) |
| `act_gate` | `always` \| `low-risk-auto` \| `never` | [`_shared/goal-state.md`](../skills/_shared/goal-state.md) |
| Action-outcome `status:` | `done` \| `partial` \| `stopped` \| `blocked` \| `failed` | [`actor.md`](../agents/actor.md) + [`templates/action-log-template.md`](../templates/action-log-template.md) |
| Per-criterion verdict | `met` \| `partial` \| `unmet` \| `blocked` | [`method.md`](method.md) + [`templates/review-template.md`](../templates/review-template.md) |
| Loop-closure `outcome` | `continue` \| `close-met` \| `close-abandon` \| `amend` | [`method.md`](method.md) + [`templates/review-template.md`](../templates/review-template.md) |

Tool: `ripgrep@14.x` with a pattern bundle per enum. Values inside the source-of-truth file's own enum-documentation row are exempt.

#### B7 — `verify.tool-list-discipline` (error / warning)

Each agent's `tools:` frontmatter MUST be consistent with the verbs in its `## Procedure`. Verb→tool dictionary at `plugin-v2/scripts/.verify-tool-verbs.json`:

| Verb | Required tool |
|---|---|
| "write a file", "writes …" | `Write` |
| "edit", "update inline" | `Edit` |
| "read", "scan signals" | `Read` |
| "search", "grep" | `Grep` |
| "fetch URL" | `WebFetch` |
| "run search query" | `WebSearch` |
| "run command", "execute bash" | `Bash` |

Procedure verb without backing tool → `error`. Declared but unused → `warning`. Inline escape: `<!-- tool-verb-ok: <verb> -->`.

#### B8 — `verify.slash-command-coverage` (error)

Each `commands/goal/*.md` MUST be referenced from:

1. The commands table in [`commands/goal/README.md`](../commands/goal/README.md).
2. The Slash-command roster in [`AGENTS.md`](../AGENTS.md).
3. The skill it wraps (when one exists) — the skill's body MUST cite the matching `/goal:*` invocation.

### C. Validation

Schema enforcement. Runs third.

#### C1 — `validate.plugin-json` (error)

Validate `.claude-plugin/plugin.json` against `plugin-v2/scripts/schemas/plugin.schema.json`. Required: `name` (string), `version` (semver), `description` (string), `author.name` (string), `license` (string), `homepage` (URL), `keywords` (array), `capabilities.{agents,skills,commands}` (arrays of relative paths), `entrypoints.{primary_skill,primary_command,method_doc,readme}`, `compatibility.claude_code` (semver range), `compatibility.adapters` (array, subset of `codex` / `cursor`). Tool: [`ajv@8.x`](https://ajv.js.org).

#### C2 — `validate.goal-state-examples` (error)

Validate every `examples/<slug>/goal-state.md` against [`skills/_shared/goal-state.md`](../skills/_shared/goal-state.md):

1. All required frontmatter fields present with correct types.
2. Frontmatter `constraints` ↔ body `## Constraints` bullets (set-equal, whitespace-normalised).
3. Frontmatter `acceptance_criteria` ↔ body `## Acceptance Criteria` numbered list.
4. Frontmatter `observe_sources` ↔ body `## Observe Sources` table on `id`, `type`, `target`.
5. Body section order per `_shared/goal-state.md` §"Body sections".
6. Enum values fall in allowed sets (B6).

Tool: Node script with `gray-matter@4.x` + `ajv@8.x`; body parsing via `remark-parse@11.x`.

#### C3 — `validate.template-frontmatter` (error)

Each template under `templates/*-template.md` MUST declare its consumers' expected fields. Minimum required keys (hard-coded in `plugin-v2/scripts/schemas/templates.schema.json`):

| Template | Required keys |
|---|---|
| `goal-state-template.md` | full `_shared/goal-state.md` schema |
| `observation-template.md` | `goal_slug`, `iteration`, `source_id`, `captured_at` |
| `orientation-template.md` | `goal_slug`, `iteration`, `refreshed_at` |
| `decision-template.md` | `goal_slug`, `iteration`, `proposed_at` |
| `action-spec-template.md` | `goal_slug`, `iteration`, `action_id`, `reversible` |
| `action-log-template.md` | `goal_slug`, `iteration`, `action_id`, `started_at`, `ended_at`, `status` |
| `review-template.md` | `goal_slug`, `iteration`, `reviewed_at`, `outcome` |
| `brief-template.md` | `goal_slug`, `rendered_at`, `cadence` |
| `goal-archive-template.md` | `goal_slug`, `archived_at`, `final_status` |
| `lessons-template.md` | `goal_slug`, `captured_at` |
| `constitution-amendment-template.md` | `article`, `version_before`, `version_after`, `proposed_at` |

#### C4 — `validate.enum-values-in-frontmatter` (error)

Scan every YAML frontmatter under `plugin-v2/**/*.md` for `status`, `current_phase`, `mode`, `act_gate`, `outcome`; values MUST fall in B6's sets. Template placeholders matching `<one-shot | recurring>` are exempt (detected by leading `<`).

#### C5 — `validate.iso-8601-timestamps` (error)

> **Status:** implemented — see [`../scripts/check-iso8601.sh`](../scripts/check-iso8601.sh). Widens the timestamp-shape rule already partially covered by `check-obsidian.sh` (O2) to every artifact frontmatter under `agents/`, `skills/`, `commands/`, `templates/`, `examples/`, and `docs/`.

Every timestamp value in frontmatter (`created_at`, `updated_at`, `captured_at`, `started_at`, `ended_at`, `refreshed_at`, `proposed_at`, `reviewed_at`, `rendered_at`, `archived_at`) MUST match `^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}Z$` (colon-bearing form) or be a template placeholder (`<ISO-8601 timestamp>`). Filename timestamps use the colon-free form (`2026-05-16T10-00-00`) — covered by C2 path patterns.

### D. Formatting

Deterministic rewriters. Two modes: `check` (CI, fails on diff) and `fix` (local, applies). Picked at implementation; the spec accepts either tool per row.

| Check | Scope | Tools (pick one) | Severity | Auto-fix in `fix.sh` |
|---|---|---|---|---|
| **D1** `format.markdown` | `**/*.md` | `markdownlint-cli2@0.13.x` (config at `plugin-v2/scripts/.markdownlint-cli2.jsonc`) **or** `prettier@3.x --parser markdown` | error (blocking rules) / info (`MD013`) | yes (subset) |
| **D2** `format.yaml` | YAML frontmatter blocks | `prettier@3.x --parser yaml` **or** `yamllint@1.35.x` (`plugin-v2/scripts/.yamllint`) | error (parse) / warning (style) | yes |
| **D3** `format.json` | `.claude-plugin/plugin.json`, `plugin-v2/scripts/schemas/*.json` | `prettier@3.x --parser json` **or** `jq --indent 2` | error | yes |
| **D4** `format.trailing-whitespace` | all text files | line scan | error | yes |
| **D5** `format.final-newline` | all text files | byte check | error | yes |

D1 blocking rules (when `markdownlint-cli2` is chosen): `MD001` (heading levels), `MD003` (ATX), `MD004` (list dash), `MD009` (no trailing spaces), `MD010` (no hard tabs), `MD012` (no multiple blanks), `MD022` (heading blank lines), `MD025` (single H1), `MD040` (fenced code language). `MD013` runs at `info` (covered by A8).

### E. Spell-check

#### E1 — `spell.typos` (error)

Run [`crate-ci/typos@v1.46.0`](https://github.com/crate-ci/typos) with a plugin-local config at `plugin-v2/_typos.toml`. Intentionally separate from the repo-root [`_typos.toml`](../../_typos.toml) so adopters who copy `plugin-v2/` get a self-contained allow-list.

Minimum allow-list (under `[default.extend-words]` unless noted):

- **Method / framework names:** `OODA`, `Boyd`, `Goldratt`, `Goldratt's`, `Schön`, `Schon`, `Cynefin`, `MAPE-K`, `PDCA`, `Specorator`, `goal-loop`.
- **Trigger-phrase vocabulary (deliberately unusual):** `falsifiable`, `falsifiability`, `orienter`.
- **Under `[default]`:** `extend-ignore-re = ["[A-Z]+(-[A-Z]+)+(-\\d+)?"]` to skip trace-style IDs.
- **Under `[files]`:** `extend-exclude = ["examples/**"]` so adopter-shaped examples may drift.

Auto-fix: `typos --write-changes` in `fix.sh` for safe single-suggestion typos only. False-positive policy: extend the word list in the same PR that introduces the term, with a comment citing where it's used.

### F. Security / safety

#### F1 — `security.no-secrets` (error)

Run [`gitleaks@8.18.x`](https://github.com/gitleaks/gitleaks) with config at `plugin-v2/scripts/.gitleaks.toml`. Allow-listed false positives: `<token>`, `<api-key>`, `<secret>` placeholders in templates; `Bearer <token>` example strings; `ghp_xxx` examples in [`docs/cadence-recipes.md`](cadence-recipes.md). New allow-list entries go in `.gitleaks.toml` `allowlist.regexes` with a justification comment.

#### F2 — `security.no-urls-in-agent-procedures` (error)

Flag any `http(s)://` URL embedded in an agent file's `## Procedure` section. Agents MAY receive URLs as runtime inputs; agents MUST NOT hard-code live URLs. Templates, docs, and skills are exempt. Tool: section-bounded scan on `agents/*.md` only.

#### F3 — `security.no-destructive-bash` (error)

Flag any of these patterns in any agent's `## Procedure`:

- `rm -rf`
- `git push --force` / `git push -f`
- `git reset --hard`
- `git clean -fd`
- `> /dev/sd[a-z]` and similar disk-write sinks
- `curl … | sh` / `wget … | sh`
- `chmod -R 777`
- `kill -9 1`

Tool: `ripgrep@14.x` against `plugin-v2/scripts/.security-destructive-bash.txt`. Inline escape: `<!-- destructive-bash-ok: <reason> -->`; every exception surfaces in the PR description.

### G. Self-application meta-check

#### G2 — `self.goal-length-cap` (error)

> **Status:** implemented — see [`../scripts/check-goal-length.sh`](../scripts/check-goal-length.sh).

The body of every goal artifact (everything after the closing `---` of the frontmatter) MUST be ≤ 3500 characters. The cap applies equally to:

- `templates/goal-state-template.md`, `templates/session-goal-template.md`
- `examples/**/goal-state.md`, `examples/session-goal-example.md`
- adopter-side `goals/<slug>/goal-state.md` and `session-goals/<slug>.md`

`set-goal` and `create-goal` surface the count to the user at write time. The check runs in `check-all.sh` and on PRs touching `plugin-v2/**`. A goal whose body needs more than 3500 characters is usually doing too much — split it.

#### G1 — `self.release-loop` (error, release-blocking)

> **Status:** implemented (static subset) — see [`../scripts/check-self-application.sh`](../scripts/check-self-application.sh). The script enforces the static preconditions the live `/goal:run` would assume: a clean `goals/` shape, template→example coverage, locked-vocabulary references, constitution-article coverage in `non-negotiable-guarantees.md`, and a semver `plugin.json` `version`. The dynamic loop run itself stays `[spec]` — it requires a Claude Code runtime and lands when the maintainer cuts the release.

The plugin MUST be able to run a Goal Loop on its own release. Per [`maintenance.md`](maintenance.md) §Versioning, the maintainer runs `/goal:run plugin-v2-release-<version>` against a goal whose acceptance criteria are this spec. The goal's `goal-state.md` MUST include:

```yaml
acceptance_criteria:
  - "All eight check categories (A–H) defined in docs/automation-spec.md are implemented as scripts under plugin-v2/scripts/, callable individually, and exit non-zero on error-severity findings."
  - "plugin-v2/scripts/check-all.sh returns 0 against the current tip of the release branch."
  - "plugin-v2/scripts/fix.sh applies the deterministic formatters (D1–D5, E1) and leaves a clean tree on a second run."
  - ".github/workflows/plugin-v2-quality.yml runs check-all.sh on a PR touching plugin-v2/** and surfaces findings as PR annotations."
  - "Every check emits JSON findings on stdout matching the shape in docs/automation-spec.md §Check categories."
  - "Version bump in .claude-plugin/plugin.json matches the release tag (see docs/maintenance.md §Versioning)."
```

If the loop will not close `close-met`, the release is not ready.

### H. Obsidian compliance

Vault-shape checks on plugin-emitted artifacts. Full treatment in [`obsidian-enforcement.md`](obsidian-enforcement.md). The category-H subset below is the PR-blocking floor for `plugin-v2/examples/**` and `plugin-v2/templates/**`; the full O1–O12 set runs at adopter-side L2 / L3 layers per `obsidian-enforcement.md` §"Enforcement layers".

#### H1 — `obsidian.frontmatter-types` (error)

Every YAML key in every plugin-emitted artifact maps to one of Obsidian's seven property types (`text`, `list`, `number`, `checkbox`, `date`, `datetime`, `tags`). Type per key is fixed by [`skills/_shared/goal-state.md`](../skills/_shared/goal-state.md) and the per-template tables in C3. Tool: Node script using `gray-matter@4.x` + hand-written classifier. False-positive policy: template placeholders matching `^<[^>]+>$` are exempt; overrides at `plugin-v2/scripts/obsidian/.o1-type-overrides.json`. See `obsidian-enforcement.md` §O1.

#### H2 — `obsidian.date-literal-form` (error)

`date` properties match `^\d{4}-\d{2}-\d{2}$`; `datetime` properties match `^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(\.\d+)?(Z|[+-]\d{2}:\d{2})$`. Quoted strings fail — Obsidian renders them as `text`, surfacing the "type mismatch, expected date" defect. No false-positive policy. See `obsidian-enforcement.md` §O2.

#### H3 — `obsidian.forbidden-filename-chars` (error)

No file under `plugin-v2/examples/**` or `plugin-v2/templates/**` uses characters Obsidian forbids on **any** platform — superset across desktop, iOS, iPadOS, Android, Windows. Forbidden: `[ ] # ^ | \ : * " < > ?` plus filenames beginning with `.`. Tool: shell scan plus Node helper for JSON-finding emission. No false-positive policy on user-visible files; internal tool config is scope-excluded by glob. See `obsidian-enforcement.md` §O3.

#### H4 — `obsidian.internal-link-resolution` (error / warning)

Every Markdown link `[text](path)` with a relative target resolves to an existing file; every wikilink `[[Note]]` likewise resolves under the vault root. Tool: [`lychee@0.24.x`](https://github.com/lycheeverse/lychee) with `--offline --include-wikilinks --base plugin-v2`, plus [`markdownlint-obsidian-cli@1.1.x`](https://github.com/alisonaquinas/markdownlint-obsidian) (OFM00x rule family) for the Obsidian-aware wikilink resolver. `error` on broken targets; `warning` on ambiguous wikilinks. False-positive allow-list at `plugin-v2/scripts/obsidian/.o5-allow.toml`. Coexists with B3 (B3 covers `plugin-v2/**` arbitrary cross-references; H4 covers vault-rooted resolution). See `obsidian-enforcement.md` §O5.

#### H5 — `obsidian.heading-and-block-refs` (error / warning)

Every `[[Note#Heading]]` reference points to a heading that exists in the target file (case-insensitive, whitespace-shrunk per Obsidian's anchor rule). Every `[[Note^block-id]]` reference points to a `^block-id` declared in the target with the canonical syntax (Latin letters, numbers, dashes). Tool: custom AST walker on `remark-parse@11.x` + `@portaljs/remark-wiki-link@1.x`; `markdownlint-obsidian-cli@1.1.x` block-references rule family for the standard cases. `error` on missing targets; `warning` on duplicate `^id` declarations within one file. False-positive policy: code-block contents are stripped before resolution. See `obsidian-enforcement.md` §O6, §O7.

#### H6 — `obsidian.callout-syntax` (error / warning)

Every callout (`> [!type]`) declares a `type` from Obsidian's twelve-default set or documented aliases (`note` / `abstract` / `summary` / `tldr`, `info` / `todo`, `tip` / `hint` / `important`, `success` / `check` / `done`, `question` / `help` / `faq`, `warning` / `caution` / `attention`, `failure` / `fail` / `missing`, `danger` / `error`, `bug`, `example`, `quote` / `cite`). Folding modifiers `+` / `-` allowed. Tool: `markdownlint-obsidian-cli@1.1.x` callout rule family; regex fallback for `--quick`. `error` on unknown type; `warning` on case-variant style drift. Adopter custom-callout escape at `plugin-v2/scripts/obsidian/.o9-extra-types.json`. See `obsidian-enforcement.md` §O9.

#### H7 — `obsidian.tag-namespace` (error / warning / info)

Plugin-emitted artifacts carry the canonical tag namespace where required: `goal-loop/goal/<slug>`, `goal-loop/phase/<observe|orient|decide|act|review>`, `goal-loop/iteration/<n>`. Tag characters: letters, numbers, underscores, hyphens, forward slashes — no emoji or spaces. Tool: Node script reading frontmatter `tags:` + scanning body for `/(?:^|\s)#([\w/-]+)/g`. Required-tag matrix at `plugin-v2/scripts/obsidian/.o8-required-tags.json`. `error` on missing required tag; `warning` on malformed character; `info` on inline+frontmatter duplication. See `obsidian-enforcement.md` §O8.

#### H8 — `obsidian.folder-shape` (error / warning)

For every `goals/<slug>/` (within `plugin-v2/examples/**`), the file inventory matches [`method.md`](method.md) §"State model": `goal-state.md` (exactly one), optional `orientation.md`, `decisions.md`, `brief.md`, plus `observations/`, `actions/`, `reviews/`, `archive/` subfolders. Stray top-level files are flagged. Tool: Node script using `fast-glob@3.x`. `error` on unknown top-level file or missing `goal-state.md`; `warning` on per-phase count anomalies. Adopter escape: files prefixed `_adopter/` are skipped. See `obsidian-enforcement.md` §O10.

## Pipeline structure

### `plugin-v2/scripts/` layout

```
plugin-v2/scripts/
├── check-all.sh          # orchestrator
├── fix.sh                # local — D1–D5 + E1 auto-fix
├── lint.sh               # category A
├── verify.sh             # category B
├── validate.sh           # category C
├── format.sh             # category D (check mode)
├── spell.sh              # category E
├── security.sh           # category F
├── obsidian.sh           # category H — see obsidian-enforcement.md
├── lib/                  # shared helpers
│   ├── frontmatter.js
│   ├── markdown-ast.js
│   ├── roster.js
│   └── findings.js       # JSON-finding emitter
├── schemas/              # JSON schemas for C1, C3
│   ├── plugin.schema.json
│   └── templates.schema.json
├── obsidian/             # category H configs — see obsidian-enforcement.md
│   ├── lint-config.jsonc
│   ├── lychee.toml
│   ├── .o1-type-overrides.json
│   ├── .o5-allow.toml
│   ├── .o8-required-tags.json
│   ├── .o9-extra-types.json
│   ├── .o11-roots.json
│   └── config.json
├── .markdownlint-cli2.jsonc
├── .yamllint
├── .gitleaks.toml
├── .lint-heading-extras.json
├── .lint-link-exceptions.json
├── .lint-emoji-allow.json
├── .verify-locked-vocab.txt
├── .verify-tool-verbs.json
└── .security-destructive-bash.txt
```

Each script MUST:

1. Accept `--json` (JSON findings on stdout; default is human-readable summary on stderr + JSON on stdout when `--json`).
2. Accept `--files <glob>` to limit scan scope (used by the pre-commit hook).
3. Exit `0` on no `error`-severity findings, `1` on any `error`, `2` on a tool-invocation failure.

### `check-all.sh`

1. Run each category script in declared order: A → B → C → D → E → F → H.
2. Aggregate findings into a single JSON document at `plugin-v2/scripts/.findings.json` (gitignored).
3. Print a final verdict: `GREEN` (zero findings), `YELLOW` (warnings / info only), `RED` (any `error`).
4. Honour `--quick`: skip B and C; run A + D + E on staged files only. Used by the pre-commit hook.

### `fix.sh`

1. Run D1 (`markdownlint --fix` or `prettier --write`), D2, D3, D4 (strip trailing whitespace), D5 (append final newline).
2. Run E1 (`typos --write-changes`) for the safe-fix subset only.
3. Print touched files.
4. NEVER run categories that mutate semantic content (B, C, F).

### CI workflow shape

> **Status:** implemented — see [`.github/workflows/plugin-v2-quality.yml`](../../.github/workflows/plugin-v2-quality.yml) at the repo root. The landed workflow is the minimum gate: it checks out the tree (SHA-pinned `actions/checkout@de0fac2e4500dabe0009e67214ff5f5447ce83dd` — v6.0.2) and runs `bash plugin-v2/scripts/check-all.sh`. Deferred from the spec block below: `actions/setup-node` + `npm ci --prefix plugin-v2/scripts` (no Node deps yet — the seven landed checks are POSIX shell + optional `jq`), `--json` invocation + `findings.json` artifact upload via `actions/upload-artifact`, and the `lib/annotate-pr.js` PR-annotation step. The `permissions: contents: read` floor is in place; `pull-requests: write` will be added when the annotator lands. The reference shape below stays as the acceptance contract for those follow-up slices.

At `.github/workflows/plugin-v2-quality.yml`:

```yaml
name: plugin-v2-quality
on:
  pull_request:
    paths: ['plugin-v2/**']
  push:
    branches: [main]
    paths: ['plugin-v2/**']

permissions:
  contents: read
  pull-requests: write   # for finding annotations

concurrency:
  group: ${{ github.workflow }}-${{ github.event.pull_request.number || github.ref }}
  cancel-in-progress: true

jobs:
  quality:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@<sha-pinned>          # v6.x
      - uses: actions/setup-node@<sha-pinned>        # v6.x, node 24, cache: npm
      - run: npm ci --prefix plugin-v2/scripts
      - run: plugin-v2/scripts/check-all.sh --json > findings.json
      - uses: actions/upload-artifact@<sha-pinned>    # v5.x
        if: always()
      - name: Annotate PR
        if: failure() && github.event_name == 'pull_request'
        run: plugin-v2/scripts/lib/annotate-pr.js findings.json
```

Action versions MUST be SHA-pinned matching the parent repo's convention in [`.github/workflows/verify.yml`](../../.github/workflows/verify.yml) and [`.github/workflows/typos.yml`](../../.github/workflows/typos.yml). No matrix; node 24 on `ubuntu-latest`. Cache: `actions/setup-node` `cache: npm` keyed on `plugin-v2/scripts/package-lock.json`.

### Pre-commit hook

Opt-in for the maintainer's own clone — not shipped to adopters:

```bash
#!/usr/bin/env bash
# .git/hooks/pre-commit (or .husky/pre-commit)
set -e
plugin-v2/scripts/check-all.sh --quick --files "$(git diff --cached --name-only --diff-filter=ACM | grep '^plugin-v2/')"
```

Runs A + D + E only; exits non-zero on any `error`; never auto-fixes (use `fix.sh`).

## Acceptance criteria for the implementation PR

Falsifiable, numbered. This section is the acceptance contract.

1. `plugin-v2/scripts/check-all.sh` exists, is executable, and on a clean tree exits `0` (or documents every pre-existing finding as a known issue in the PR description).
2. One script per category exists at `plugin-v2/scripts/{lint,verify,validate,format,spell,security,obsidian}.sh`, each callable standalone with `--json` and `--files <glob>`.
3. Every check id from §"Check categories" (A1–A9, B1–B8, C1–C5, D1–D5, E1, F1–F3, G1, H1–H8) is reachable via at least one category script and emits findings in the JSON shape from §"Check categories".
4. `plugin-v2/scripts/fix.sh` exists, runs only D1–D5 + E1 auto-fix, and is idempotent (second run produces no diff).
5. `plugin-v2/_typos.toml` exists with the minimum allow-list from E1.
6. `.github/workflows/plugin-v2-quality.yml` exists, runs on every PR touching `plugin-v2/**`, SHA-pins every `uses:` line, and uploads `findings.json` as an artifact.
7. All tool versions are pinned per these targets: `crate-ci/typos@v1.46.0`, `prettier@3.x`, `markdownlint-cli2@0.13.x`, `markdownlint-obsidian-cli@1.1.x`, `yamllint@1.35.x`, `ajv@8.x`, `gitleaks@8.18.x`, `lychee@0.24.x`, `ripgrep@14.x`, `gray-matter@4.x`, `remark-parse@11.x`, `@portaljs/remark-wiki-link@1.x`, `fast-glob@3.x`, `emoji-regex@10.x`. SHA pins in the workflow YAML; minor-range pins in `package.json`. (Note: B3 stays on `lychee@0.15.x` until H4 bumps the floor; the implementation PR aligns them.)
8. The G1 self-application meta-check is referenced from [`maintenance.md`](maintenance.md) §Versioning or §Release with a link back to this spec.
9. Every finding emitted in CI surfaces as a PR annotation with file path and line number.
10. The implementation PR cites this spec by section number for every check it adds.

## Out of scope

- Runtime guards on a live goal's `goals/<slug>/` tree. Adopter trees are not scanned.
- Domain-specific linters (e.g., regulatory keyword scanners). Adopters add their own in their project, not in `plugin-v2/scripts/`.
- External URL availability checks (B3 is offline). An opt-in nightly workflow MAY add this later; not part of the PR-blocking gate.
- Performance benchmarking of the loop itself.
- Adapter-internal checks for `.codex/` and `.cursor/` beyond what their adapter shim documents (see [`tool-adapters.md`](tool-adapters.md)).
- Documentation-coverage metrics. Tracked separately in [`improvement-strategy.md`](improvement-strategy.md).

## Open questions

1. **Markdown formatter pick.** D1 lists `markdownlint-cli2` and `prettier` as alternatives. The implementation PR MUST pick one and document the choice. Author leans `markdownlint-cli2` for rule granularity; `prettier` is simpler to wire.
2. **Roster-table parsing.** B2 parses Markdown tables across five surfaces. Header-signature match vs. positional column index vs. AST visitor — left to implementation. Recommend committing a unit-test fixture set.
3. **B5 phase-isolation algorithm.** Parsing prose for write paths is brittle. Proposal: add a structured `writes:` frontmatter list to every agent in a follow-up MINOR bump; B5 then checks the list, not the prose.
4. **Pre-commit framework.** Bash hook vs. [pre-commit.com](https://pre-commit.com) framework — leave to the implementation PR.
5. **Adopter copy fidelity.** When an adopter copies `plugin-v2/`, do the scripts copy too? Default: yes (scripts live under `plugin-v2/scripts/`). Confirm; some adopters may want a thinner subset.
6. **Severity thresholds.** Block on `error` only for PRs; should the G1 self-application loop block on `error | warning`? Author leans yes.
7. **JSON-finding schema versioning.** Should the JSON shape carry a `schema_version`? Proposal: yes, start at `1`. Defer to implementation.
