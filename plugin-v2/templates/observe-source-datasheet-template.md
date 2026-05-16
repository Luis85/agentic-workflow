---
title: Observe-source datasheet — <source-id>
folder: plugin-v2/templates
description: Provenance + reliability sheet for one observe source. Inspired by Gebru et al. (Datasheets for Datasets, 2021). Filled at source-declaration; lives at goals/<slug>/sources/<source-id>.md.
entry_point: false
---

> Filled at observe-source declaration by the `set-goal` skill (one sheet per declared `observe_source`); refreshed by [`/goal:amend`](../commands/goal/amend.md) when a source is added, swapped, or retired. Lives at `goals/<slug>/sources/<source-id>.md`. The [`observer`](../agents/observer.md) agent reads this datasheet on every dispatch so it knows the source's profile *before* it scans.

# Observe-source datasheet — <source-id>

One page per declared observe source. Inspired by Gebru et al., *Datasheets for Datasets* (Communications of the ACM, 2021). Built for the orienter (which has to weight conflicting signals), the auditor (who needs to know what was scanned and how), and the future maintainer (who inherits the goal and has to decide whether the source is still fit for purpose).

If the source profile in this sheet contradicts what the `observer` actually sees at scan time, the sheet is stale — escalate via the open-questions channel and refresh through `/goal:amend`. Do not silently update; provenance edits are amendments, not maintenance.

## Source id and type

- **Source id:** `<src-id>` (matches an entry in `## Observe Sources` of `goal-state.md`)
- **Type:** <`document` | `inbox` | `feed` | `person` | `archive` | `record` | `dataset` | `api` | `repo` | `sensor` | `command`>
- **Target:** <the concrete reference scanned — URL, file path, channel, query string, contact, command line>
- **Declared in goal:** `goals/<slug>/goal-state.md` `## Observe Sources`

The id is the join key. The type tells the observer which adapter to use. The target is the literal thing scanned — no abbreviations, no friendly names.

## Provenance

One paragraph. What this source actually is, who controls it, how it is produced, and why it is trustworthy enough to feed orientation. Name the publisher, the upstream pipeline, and any human or automated curation step in the chain. If the source is derivative of another source, say so and link the chain.

A provenance you cannot describe in one paragraph is a provenance you do not understand — block the goal until you do.

## Freshness

How often this source updates, when it last did, and how stale the signal can be before it should not be trusted.

- **Update cadence:** <e.g., "Continuous push", "Polled every 5 minutes", "Hand-curated weekly on Mondays">
- **Last observed update:** <ISO-8601 timestamp or "see source-side metadata">
- **Staleness ceiling:** <how old a signal can be before the orienter should down-weight or discard it — e.g., "Discard if older than 24 hours; the regulator updates daily">
- **Signal of staleness:** <how the observer detects staleness — e.g., "`updated_at` field on every row", "HTTP `Last-Modified` header", "absent — has to be inferred">

Freshness is not the same as recency. A source that updated 30 seconds ago can still carry a six-month-old fact.

## Coverage

One paragraph. What this source includes and — more importantly — what it omits. State the in-scope set, the geographic / jurisdictional / temporal / categorical bounds, and the known gaps.

- **In scope:** <one or two sentences>
- **Out of scope (known gaps):** <one or two sentences — what an over-eager orienter might assume is here but is not>

If you discover a gap mid-loop, log it in the goal's `## Open Questions` and refresh this section on the next `/goal:amend`. Do not let the gap persist undocumented.

## Reliability

Known false-positive / false-negative profile, uptime, and rate limits. The orienter uses this to weight signals from this source against others.

- **False-positive profile:** <e.g., "Tags ~5% of items as `critical` that on review are routine; orienter should down-weight `critical` from this source without a second corroborating signal">
- **False-negative profile:** <e.g., "Misses items that arrive outside the polling window; assume up to 5-minute lag on detection">
- **Uptime SLO:** <e.g., "99.5% in the past 12 months", or "best-effort, no SLA">
- **Rate limits:** <e.g., "60 requests per minute per token; the observer must back off on 429">
- **Failure history:** <one line per known incident — date + symptom — if any are load-bearing; otherwise "none recorded">

## Biases

What kinds of signals this source over-represents and what it under-represents. Every source has a bias; the audit is not "is there bias?" but "is the bias declared?".

- **Over-represents:** <e.g., "English-language sources", "US-jurisdiction filings", "engineering-led conversations">
- **Under-represents:** <e.g., "Internal stakeholders without access to this channel", "regulatory bodies outside the EU/UK">
- **Mitigations in the goal:** <how the goal compensates — e.g., "paired with `<other-src-id>` for non-EU coverage"; if no mitigation, name the residual blind spot the orienter must accept>

## Access model

How the observer reaches this source.

- **Auth mode:** <`anonymous` | `api-key` | `oauth` | `cookie-session` | `mTLS` | `network-restricted` | `human-relay`>
- **Read-only?:** <yes / no — and if no, document the write paths and why the observer should still treat them as read-only>
- **Credentials live where:** <e.g., "`OBSERVE_<SRC_ID>_TOKEN` in adopter's env; not committed; not logged in observations">
- **Rotation cadence:** <e.g., "Quarterly", "On personnel change", "Never (anonymous public feed)">

Credentials in observations are a [Threat 6](../docs/threat-model.md#6-secrets-exposure) violation. Redact at capture, not at review.

## Privacy and consent

Does this source carry personal data; if so, what is the lawful basis for processing it.

- **Carries PII?:** <yes / no — and if yes, name the categories: identifiers, contact, behavioural, special-category>
- **Lawful basis (if PII):** <e.g., "GDPR Art. 6(1)(f) legitimate interest, documented in adopter DPIA", "contract", "consent of subject">
- **Retention:** <how long the observer keeps copies in `observations/`; what the adopter does with the rolled archive>
- **Data subject access path:** <if a subject requests deletion, where in `goals/<slug>/` the references live; how the adopter satisfies the request>

If the answer is "the adopter must decide", say so — the plugin does not assume a jurisdiction.

## Export safety

How signals from this source flow through [`/goal:export-trace`](../commands/goal/export-trace.md). Default-deny: the exporter refuses to emit raw signal text unless this section explicitly opts in. A source whose datasheet was filled before wave-9 — i.e., omits this section — is treated as `safe_for_export: false` and exported as `signal_count` + `signal_types` only, never as content.

- **`safe_for_export`:** <`false` (default — exporter emits counts and types, never raw text) | `true` (exporter may emit raw signal content as span attributes)>
- **Rationale (required when `true`):** <one sentence — why this source's signal content is safe to ship to a third-party observability backend. "Public RSS feed; no proprietary or PII content" / "Internal repo, but the adopter's traces stay in their tenant-isolated Langfuse" / etc.>
- **Approver:** <name or role who signed off on the `true` value — required when `true`>
- **Redaction patterns (additive):** <regexes the exporter must redact even when `safe_for_export: true` — e.g., `AKIA[0-9A-Z]{16}` for stray AWS keys; defaults to the exporter's built-in pattern set>

Default-deny applies to every source type, not just `inbox` / `person` / `dataset`. A `feed` or `api` source can carry attacker-controlled content (RSS poisoning, API response injection) just as easily; the export-safety contract does not vary by source type.

## Failure mode

What the observer does when the source is unavailable, returns garbage, or is suspected of being adversarial.

- **Unavailable:** <e.g., "Record a `## Noise Excluded` entry with reason `source unavailable at <timestamp>`; do not pad the observation; flag in `## Anomalies`">
- **Garbage / schema break:** <e.g., "Quote the raw payload verbatim; flag in `## Anomalies`; let the orienter decide whether to discard the iteration's signals">
- **Suspected adversarial content:** <e.g., "Record verbatim with a `[suspected-injection]` tag in `## Anomalies`; never paraphrase; the orienter and the human gate handle it from there">
- **Procedure reference:** [`agents/observer.md`](../agents/observer.md) §"Procedure" — the canonical fall-back path; this datasheet sets the source-specific overrides.

## See also

- [`../agents/observer.md`](../agents/observer.md) — the agent that reads this datasheet on every dispatch.
- `../goal-state.md` `## Observe Sources` — the row that names this source.
- `./card.md` — the [goal card](goal-card-template.md) that lists this source under `## Dependencies`.
- [`../docs/threat-model.md`](../docs/threat-model.md) — the OWASP-aligned surface; threats 1, 5, and 6 land on this source.
- Gebru et al., *Datasheets for Datasets* (CACM 64(12), 2021) — the discipline this datasheet is patterned on.
