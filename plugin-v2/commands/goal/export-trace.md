---
description: Export a Goal Loop iteration as an OpenTelemetry GenAI trace JSON. Read-only. Pairs with /goal:trace (human-facing) for the same chain in machine-readable form.
argument-hint: [slug] [iter|--all] [--format=otel-genai|langfuse|raw] [--output=<path>]
allowed-tools: [Read, Grep, Write, Bash, AskUserQuestion]
model: haiku
---

# /goal:export-trace

Export one (or every) iteration of a Goal Loop as a machine-readable trace JSON. **Read-only** — every artifact is read, none is modified (the only write is the optional `traces/iter-<n>-<format>.json` output file). Wraps the [`export-trace`](../../skills/export-trace/SKILL.md) skill.

The companion of [`/goal:trace`](trace.md). Both walk the same chain — acceptance criterion → review verdict → action evidence → approved decision → orientation claim → observation signal — but `/goal:trace` renders Markdown for a human reader, while `/goal:export-trace` renders JSON for observability tooling (OpenTelemetry collectors, Langfuse, Datadog, Helicone, Arize Phoenix, or any sink that accepts OTel GenAI semconv).

Use this when the user wants to ship a Goal Loop run into their observability stack, archive an audit-ready record of a closed iteration, diff two iterations programmatically, or hand a regulator a structured trail.

## Inputs

- `$1` — goal slug (optional). When omitted:
  - If exactly one goal under `goals/` has `status` in `{active, paused, blocked, done, cancelled}`, use it.
  - Otherwise list candidates (slug, status, last iteration) and ask the user to pick.
- `$2` — iteration number or `--all` (optional). When omitted, default to the most recent **closed** iteration (latest `## History` row whose `outcome` is `continue` / `close-met` / `close-abandon` / `amend`). `--all` exports every iteration as one batch.
- `--format=<otel-genai | langfuse | raw>` (optional) — defaults to `otel-genai`. OTel GenAI semconv span batch (OTLP/JSON), Langfuse-native sessions / traces / observations, or pretty-printed raw iteration graph.
- `--output=<path>` (optional) — defaults to stdout. When set, write to that path; the skill suggests `goals/<slug>/traces/iter-<n>-<format>.json` on a follow-up prompt if neither `--output` nor a stdout pipe is detected.

## Procedure

1. Resolve `$1` to a goal slug. If unset and the goal is not unique, ask via `AskUserQuestion`.
2. Resolve `$2` to an iteration number (or `--all`). If unset, pick the most recent closed iteration from `goals/<slug>/goal-state.md`'s `## History`; if the latest iteration is mid-flight, let the skill ask which to export.
3. Parse `--format` and `--output` flags. Default `--format=otel-genai` and stdout if unset.
4. Invoke the [`export-trace`](../../skills/export-trace/SKILL.md) skill with the resolved slug, iteration (or `--all`), format, and optional output path. The skill reads the artifact tree, builds the iteration graph, renders the chosen format, validates the output (every span has trace_id / span_id, parent links resolve, no orphans), and writes to stdout or the file.
5. Print the path written (or stream the JSON to stdout) and exit.

## Don't

- **Don't dispatch a phase agent.** Export is descriptive; it never starts, advances, or closes a loop. If the goal is mid-iteration, export what is on disk; do not run the next phase to "complete" the trace.
- **Don't write anywhere under `goals/<slug>/`** except `traces/`. No edits to `goal-state.md`, observations, orientation, decisions, actions, or reviews — ever.
- **Don't include source content that hasn't been explicitly opted-in.** The exporter's canonical contract is **default-deny on every source type** (per [`../../skills/export-trace/SKILL.md`](../../skills/export-trace/SKILL.md) §Boundaries and the datasheet template's [`## Export safety` section](../../templates/observe-source-datasheet-template.md)) — `feed`, `api`, `repo`, `document`, `inbox`, `person`, `dataset`, `archive`, `record`, `sensor`, `command` all default to count-and-type-only emission unless the source's datasheet declares `safe_for_export: true`. Sources whose datasheets were filled before wave-9 (and therefore omit `## Export safety` entirely) are treated as `safe_for_export: false`. The exporter additionally applies a built-in secret-pattern redaction (AWS keys, GitHub tokens, JWTs, OAuth secrets, PEM blocks) before emission even when `safe_for_export: true`.
- **Don't recommend a vendor.** Format labels (`langfuse`) name technical shapes, not endorsements. The plugin's stance is to emit standards-shaped output; adopters choose their sink.
- **Don't run from outside the plugin's directory.** Relative paths in the skill assume the plugin layout.
