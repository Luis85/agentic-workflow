---
name: export-trace
description: Export a Goal Loop iteration as an OpenTelemetry GenAI semconv-compliant trace JSON. Read-only. Lets adopters ingest Goal Loop runs into Langfuse, Datadog, Helicone, Arize, Phoenix, or any OTel-GenAI-compatible observability tool. Use when the user asks to export, ship, ingest, or stream a goal's trace, when the user mentions observability, OTel, OpenTelemetry, GenAI semconv, Langfuse, Datadog, Arize, Helicone, Phoenix, or when the user says "/goal:export-trace".
argument-hint: [goal-slug] [iteration | --all] [--format=otel-genai | --format=langfuse | --format=raw]
---

# Export Trace

Machine-readable companion to [`trace-loop`](../trace-loop/SKILL.md). The two skills walk the same chain — acceptance criterion → review verdict → action evidence → approved decision → orientation claim → observation signal — but render to different audiences. `trace-loop` writes Markdown for a human reader; `export-trace` writes JSON for observability tooling. The default output conforms to the **OpenTelemetry GenAI semantic conventions** (OTel semconv 1.27+), the emerging standard for tracing agentic LLM workloads. Adopters can pipe the JSON to an OTel collector, an OpenTelemetry-shaped ingest API (Langfuse, Datadog, Helicone, Arize Phoenix), or save it for offline analysis. **Read-only.**

## Read first

- [`../_shared/loop-pattern.md`](../_shared/loop-pattern.md) — gating, escalation, and the four loop outcomes.
- [`../_shared/goal-state.md`](../_shared/goal-state.md) — state-file schema and the ownership matrix that says which artifact owns which claim.
- [`../trace-loop/SKILL.md`](../trace-loop/SKILL.md) — the human-facing sibling whose chain shape this skill mirrors.
- The target goal's `goals/<slug>/goal-state.md` — frontmatter (`iteration`, `status`), `## Acceptance Criteria`, `## History`.
- Every artifact under `goals/<slug>/` for the target iteration: `observations/<iso-timestamp>--<src-id>.md` (and `observations/<iso-timestamp>--_merged.md` if present), `orientation.md` (or archived copy), the decision-set block in `decisions.md` for this iteration, each executed `actions/iter-<n>/<a-id>.md`, the review at `reviews/<iso-timestamp>.md`.
- **OpenTelemetry GenAI semantic conventions** (semconv ≥ 1.27, namespace `gen_ai.*`) — cite as the trace shape contract. The exporter sets `gen_ai.system: "goal-loop"` and `gen_ai.operation.name` per span.

## What you do, step by step

1. **Resolve scope.** From `$ARGUMENTS`:
   - `$1` — goal slug. If empty and exactly one goal is active, use it; otherwise list candidates via `AskUserQuestion`.
   - `$2` — iteration number, or `--all`. If empty, default to the most recent **closed** iteration (the latest `## History` row whose `outcome` is `continue` / `close-met` / `close-abandon` / `amend`). `--all` exports every iteration as one batch.
   - `--format=<otel-genai | langfuse | raw>` — defaults to `otel-genai`.
   - `--output=<path>` — defaults to stdout; when set, write to that path (must end in `.json`).
2. **Read the artifact tree.** Same set as `trace-loop`:
   - `goal-state.md` frontmatter + `## Acceptance Criteria` + every `## History` row for the target iteration(s).
   - All observation files referenced by the iteration's observe rows (per-source + merged when `signal-deduper` ran).
   - `orientation.md` (or archived copy).
   - The decision-set block in `decisions.md` matching the iteration's decide row, including the `## Human Approval` sub-block.
   - Every `actions/iter-<n>/<a-id>.md` listed in the iteration's act row(s).
   - The `reviews/<iso-timestamp>.md` referenced by the iteration's review row.

   Construct an in-memory **iteration graph** keyed by `(slug, iteration)`, with phases as children and observations / actions / decisions / review-checks as grandchildren.
3. **Map to OTel GenAI span shape.** One root span per iteration, one child span per phase, sub-spans where the phase fans out, span events for sub-step records.

   **Deterministic id generation (canonical).** `traceId` is the SHA-256 of the literal string `<slug>|<iteration>` truncated to the first 32 hex chars; `spanId` is the SHA-256 of `<traceId>|<phase>|<sub-id>` truncated to the first 16 hex chars (`<sub-id>` is the source-id for observation sub-spans, the action-id for action sub-spans, `_root` for the iteration root, the phase name for phase children with no sub-id). Re-exports of the same iteration produce **byte-identical** output — modulo `endTimeUnixNano` for in-flight phases. This determinism lets adopter sinks (Langfuse, Datadog, Helicone, Phoenix) de-duplicate re-emissions without inflating ingestion cost; random ids would double-count every re-export.

   - **Root span** per iteration (`name: goal_loop.iteration`):
     - `gen_ai.operation.name`: `"goal_loop_iteration"`
     - `gen_ai.system`: `"goal-loop"`
     - `goal_loop.slug`: `<slug>`
     - `goal_loop.iteration`: `<n>`
     - `goal_loop.intent`: `<intent>` (truncate if > 500 chars; never emit secrets)
     - `goal_loop.outcome`: `<continue | close-met | close-abandon | amend>` (from review)
     - `goal_loop.iteration.started_at`: ISO-8601 (first `## History` row's `started_at`)
     - `goal_loop.iteration.ended_at`: ISO-8601 (review row's `ended_at`; null if in-flight)
   - **Child spans** per phase (`name: goal_loop.phase.<observe | orient | decide | act | review>`):
     - `gen_ai.operation.name`: `"goal_loop_phase"`
     - `goal_loop.phase`: `<observe | orient | decide | act | review>`
     - `goal_loop.phase.started_at` / `ended_at`: ISO-8601 from the `## History` row.
     - `goal_loop.phase.duration_ms`: computed.
     - `goal_loop.phase.status`: per phase's artifact — `done` for actions; `outcome: continue | close-met | close-abandon | amend` for reviews; free-text mirror for observe / orient / decide.
     - `goal_loop.phase.artifact`: relative path under `goals/<slug>/`.
   - **Observation sub-spans** (one per source when fan-out; or one for the merged file):
     - `name: goal_loop.observe.source`
     - `goal_loop.observe.source.id`: `<src-id>` from `## Observe Sources`.
     - `goal_loop.observe.source.type`: `document | repo | feed | inbox | …`.
     - `goal_loop.observe.signal_count`: integer.
   - **Action sub-spans** (one per approved action when Act fans out):
     - `name: goal_loop.act.action`
     - `goal_loop.action.id`: `<a-id>`.
     - `goal_loop.action.reversible`: `Y | N`.
     - `goal_loop.action.status`: `done | partial | stopped | blocked | failed`.
     - `goal_loop.action.gate`: `auto | human`.
   - **Decision events** (as span events under the decide span — one per proposed action):
     - `name: goal_loop.decide.proposal`
     - attrs: `id`, `rationale`, `confidence`, `reversible`, `gate`.
     - One additional event `name: goal_loop.decide.approval` with `approver`, `approved_at`, `approved_ids`, `excluded_ids`, `edits`. The `approver` attribute respects the goal's `approver_anonymisation` policy (see [`../_shared/goal-state.md`](../_shared/goal-state.md) §"Optional frontmatter"): `role-only` (default) → emit `approver: "<role>"` plus `approver_hash: "<sha256(name|slug|approved_at) truncated to 16 hex>"`; `full` → emit `approver: "<name>"` verbatim (requires explicit per-goal opt-in); `redacted` → emit `approver: "[redacted]"` (no hash). Closes the approver-PII leak in exported traces.
   - **Review events** (as span events under the review span — one per acceptance criterion):
     - `name: goal_loop.review.criterion`
     - attrs: `criterion_number`, `criterion`, `verdict` (`met | partial | unmet | blocked`), `evidence_path` (the cited artifact).
   - **Hard-stop cap events** (when any cap is `approaching-cap` or `at-cap` for this iteration — read from `## Health`):
     - `name: goal_loop.cap`
     - attrs: `goal_loop.cap.name` (`max_iterations | max_consecutive_rejects | max_failed_acts`), `goal_loop.cap.value`, `goal_loop.cap.current`, `goal_loop.cap.ratio` (current / value, 0.0–1.0), `goal_loop.cap.status` (`approaching-cap | at-cap`). Attached to the root iteration span.
4. **Render** to the chosen format:
   - **`--format=otel-genai` (default)** — emit an OTLP/JSON span batch (`{"resourceSpans": [{"resource": {…}, "scopeSpans": [{"scope": {"name": "goal-loop"}, "spans": [...]}]}]}`). Every span carries `traceId` (32 hex chars), `spanId` (16 hex chars), `parentSpanId` (omitted on root), `name`, `startTimeUnixNano`, `endTimeUnixNano`, `attributes`, and `events`. Ready to POST to an OTel collector or to ingest APIs that accept OTLP/JSON (Langfuse, Datadog, Helicone, Phoenix).
   - **`--format=langfuse`** — Langfuse-native shape: top-level `sessions[]` keyed by goal slug; `traces[]` per iteration; `observations[]` per phase / sub-span with `type` (`SPAN | EVENT`), `input`, `output`, `metadata`. Lossless re-projection of the OTel graph into Langfuse's vocabulary for adopters who ingest by HTTP rather than collector.
   - **`--format=raw`** — pretty-printed JSON of the in-memory iteration graph (one object per iteration with nested `phases[]`, `observations[]`, `actions[]`, `decision_proposals[]`, `review_checks[]`). Use for debug, diff between iterations, or downstream tools that want a flat shape without OTel envelopes.
5. **Output destination.**
   - Default: write to stdout.
   - `--output=<path>`: write to that path. If the user omits `--output` and asks via the follow-up `AskUserQuestion`, default the suggested path to `goals/<slug>/traces/iter-<n>-<format>.json` (or `iter-all-<format>.json` for `--all`). Create `traces/` if absent. The file is descriptive only; the loop never reads it back.
6. **Validate** the output before printing or writing. Refuse to emit a malformed trace.
   - Every span has `traceId` (32 hex) and `spanId` (16 hex), unique within the batch.
   - Every non-root span's `parentSpanId` resolves to a span in the same batch.
   - No orphan child spans, no duplicate span ids, no events outside a span.
   - `startTimeUnixNano` ≤ `endTimeUnixNano` for every span.
   - For `--all`, each iteration is one independent trace (its own `traceId`); cross-iteration links go through `goal_loop.slug`, not span parentage.
   - **History integrity (fail-loud).** Scan `goal-state.md`'s `## History` for non-contiguous iteration numbers (gap in iterations, or a closure row missing for a revived goal). If the integrity check fails, **refuse to emit** and print the validation error citing the gap. Silent success on a tampered or partially-deleted History is forbidden — the export is a privileged audit surface and must not paper over upstream corruption. The orchestrator's own integrity check (per [`agents/goal-orchestrator.md`](../../agents/goal-orchestrator.md)) writes `goals/<slug>/history-integrity-gap.md` when this happens; the exporter cites that file in its error if present.
   - **Dangling evidence (don't drop the criterion).** When a span event's `evidence_path` (e.g., a Review criterion's cited action log) resolves to a file that does not exist on disk, emit the event with the original path **and** an adjacent `goal_loop.gap` event whose attributes include `goal_loop.gap.kind: "dangling-evidence"` and `goal_loop.gap.path: "<path>"`. Never drop the criterion — downstream Datadog/Langfuse/Phoenix consumers all assume span events have a 1:1 relationship to criteria.

   If validation fails, print the validation error and the offending span id; do **not** print the malformed JSON.

## Outputs

- **stdout (default)** — the rendered JSON in the chosen format.
- **Optional file** — `goals/<slug>/traces/iter-<n>-<format>.json` (or the user-supplied `--output` path). The only write this skill performs.

State (`goal-state.md`, any phase artifact) is never modified.

## Boundaries

Generic conductor constraints: [`../_shared/loop-pattern.md`](../_shared/loop-pattern.md) §"Constraints common to all Goal Loop conductors". Specifics for this skill:

- **Read-only on every artifact** except the optional `traces/iter-<n>-<format>.json` write. Never modify observations, orientation, decisions, actions, reviews, or `goal-state.md`.
- **Never dispatch a phase agent.** Export is descriptive; the next loop entry is the user's call. If the goal is mid-iteration, export what is on disk and mark the in-flight phase's span as open (no `endTimeUnixNano`).
- **Never invent attributes the artifacts don't carry.** Every span value traces to a file path; if a phase artifact is missing, emit the span shell with `goal_loop.phase.status: "missing"` and a `goal_loop.gap` event. No silent fill.
- **Never include secrets or PII** the goal owner did not declare safe. Cite the observe-source datasheet for the export-safety contract (see [Recommendation H-5 in `../../docs/research-goal-oriented-ai.md`](../../docs/research-goal-oriented-ai.md) and the [datasheet template's `## Export safety` section](../../templates/observe-source-datasheet-template.md)). **Default-deny across every source type**, not just `inbox` / `person` / `dataset` — a `feed`, `api`, `repo`, or `document` source can carry attacker-controlled or proprietary content just as easily. Raw signal text from a source whose datasheet does not declare `safe_for_export: true` is emitted as `signal_count` + `signal_types` only, never as content. Sources whose datasheets were filled before wave-9 (and therefore omit the `## Export safety` section entirely) are treated as `safe_for_export: false` — failing open is forbidden. When `safe_for_export: true`, the exporter still applies the source's declared `Redaction patterns` plus a built-in pattern set (AWS keys, GitHub tokens, JWTs, OAuth secrets, PEM blocks) before emission.
- **Never export across goals in one pass.** One slug per invocation; the slug boundary is the natural multi-tenant boundary in adopter setups.
- **Never recommend a vendor.** The skill emits standards-shaped output; the adopter chooses where to ship it. Format names (`langfuse`) are technical shape labels, not endorsements.

## References

- [`../trace-loop/SKILL.md`](../trace-loop/SKILL.md) — the human-facing sibling.
- [`../_shared/goal-state.md`](../_shared/goal-state.md) — ownership matrix and `## History` contract.
- [`../../docs/method.md`](../../docs/method.md) §"State model" and §"Hard-stop gates".
- [`../../docs/research-goal-oriented-ai.md`](../../docs/research-goal-oriented-ai.md) §H-2 — the recommendation this skill implements; §H-5 — the datasheet contract the redaction rule depends on.
- [`../../memory/constitution.md`](../../memory/constitution.md) §Article VIII (Transparency).
- **OpenTelemetry GenAI semantic conventions** — the trace shape contract (`gen_ai.*` namespace; semconv ≥ 1.27).
- **Langfuse ingest API** — the target shape for `--format=langfuse` (sessions / traces / observations).
- `docs/automation-spec.md` §G — the self-application meta-check (`/goal:trace` walks its own automation chain; export-trace must too).
