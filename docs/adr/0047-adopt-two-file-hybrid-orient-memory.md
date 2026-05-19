---
id: ADR-0047
title: Adopt two-file hybrid orient memory for the OODA Loop plugin
status: accepted
date: 2026-05-13
deciders:
  - architect
consulted:
  - pm
  - analyst
informed:
  - repo maintainers
supersedes: []
superseded-by: []
tags: [ooda, memory, orient, architecture, persistence]
---

# ADR-0047 — Adopt two-file hybrid orient memory for the OODA Loop plugin

## Status

Accepted

## Context

The Orient phase of the OODA Loop plugin must accumulate project-state context across daily runs to detect "new since last check-in" deltas, flag belief decay, and identify anomalies between observed state and recorded beliefs. Without persistent memory, each brief is synthesised from scratch — fully correct for day one, but incapable of answering "what changed since yesterday?" after that.

Four strategies were evaluated for storing Orient memory in a repo-native, file-based environment:

1. **Stateless per-run** — no persistence; Orient reads only the current Observe output.
2. **Two-file hybrid** — a capped working-state file (`memory/state.md`, ≤3,000 tokens) plus an append-only run log (`memory/events.jsonl`). A summariser agent re-derives `state.md` from the last 14 JSONL entries when the token limit is exceeded.
3. **Single growing file** — Orient appends to a single `memory/state.md` with no compression.
4. **Temporal knowledge graph** — facts stored as graph nodes with dual timestamps (e.g., Zep / Graphiti); retrieval via BM25 + cosine + graph traversal.

The repo-native constraint eliminates option 4 (requires an external graph database). Option 3 is eliminated by NFR-OODA-002 (state.md must stay ≤3,000 tokens after any summarisation pass). Option 1 is eliminated by the feature's core value proposition: "new since last check-in" detection requires at minimum a prior state snapshot to diff against.

The MemMachine architecture (arXiv:2604.04853) validates the two-file hybrid pattern: raw episodic log as immutable ground truth + LLM-derived working summary as the loaded context. The paper reports 93% accuracy at 80% token cost reduction versus naive full-history loading. This project's existing `.claude/memory/MEMORY.md` pattern implements the same principle (index file + per-topic detail files), confirming operational feasibility in this codebase.

A second critical design constraint is **summarisation drift**: if the summariser reads a prior summary as its input, each compression cycle compresses the previous compression's lossy output — amplifying errors over time. The two-file hybrid prevents this by making JSONL the immutable ground truth that the summariser always reads from scratch, never the prior `state.md`.

The Orient context budget is sized at ≤20,000 tokens for multi-step reasoning tasks. `state.md` at ≤3,000 tokens plus `observe.md` (typically 2,000–5,000 tokens per run) keeps Orient well within this budget across any project age.

## Decision

We adopt the two-file hybrid as the canonical Orient memory model for the OODA Loop plugin.

**File 1 — `memory/state.md`** (working state; loaded every run):
- YAML frontmatter: `version` (integer, incremented by Orient on each write), `last_summarised` (ISO date, updated when summariser runs), `token_estimate` (integer, computed before each run).
- Sections: `## Orientation summary` (free prose, ≤2,000 tokens), `## Open blockers` (entries with `id`, `description`, `last_seen`, `confidence`), `## Recent decisions` (entries with `id`, `description`, `date`), `## focus_signals` (list of high-priority source names), `## Pinned Constraints` (human-maintained; never touched by agents).
- Token budget: ≤3,000 tokens. Summariser is triggered when `token_estimate` exceeds this threshold at the start of a run.

**File 2 — `memory/events.jsonl`** (append-only run log; never loaded directly by agents):
- One JSON line per completed run: `run_ts`, `sources`, `orient_summary`, `decisions`, `user_feedback`.
- Read exclusively by the summariser agent. Agents in the Observe, Orient, Decide, and Act phases do not read this file.
- Serves as immutable ground truth for reconstruction, audit, and the v3+ upgrade path to SQLite+BM25.

**Summariser trigger:** when `state.md` `token_estimate` exceeds 3,000 at the start of a run, the orchestrator invokes the summariser before dispatching Observe. The summariser reads the last 14 entries from `events.jsonl` only, re-derives `state.md` from scratch, and preserves the `Pinned Constraints` section verbatim.

**Summariser anti-drift rule:** the summariser must not load the existing `state.md` as an input. The only inputs to summarisation are `events.jsonl` entries and the preserved `Pinned Constraints` text extracted separately.

**Belief decay:** entries in `## Open blockers` and `## Recent decisions` carry a `last_seen` field. Orient is instructed to lower the confidence score of any entry whose `last_seen` date is 7 or more days before the current run date and annotate it as requiring human review.

**Upgrade path:** the JSONL structure is designed for a non-breaking migration to SQLite+BM25 (via the memweave pattern). The field names and types in `events.jsonl` entries are stable across v1–v3. No format change is required to adopt a query layer over the log.

## Considered options

### Option A — Stateless per-run Orient

- Pros: zero state management complexity; no summarisation drift or context poisoning risk; simplest implementation.
- Cons: no "new since last check-in" detection (cannot diff against prior state); Orient never improves over time; each brief looks identical to the previous one; fundamentally violates Boyd's Orient model, which depends on accumulated experience.
- **Rejected:** eliminates the feature's core value proposition.

### Option B — Two-file hybrid with cadenced summarisation (chosen)

- Pros: ground truth never overwritten; context budget stays bounded at any project age; fully repo-native; human-readable; git-diffable; rollback via `git revert`; upgrade path to SQLite+BM25 is non-breaking.
- Cons: requires disciplined JSONL structure; noisy feedback entries degrade the summariser; summariser adds a periodic LLM call (~$0.01–$0.05); compression loss risk if summariser prompt is poorly designed (mitigated by retaining JSONL as ground truth).

### Option C — Single growing `state.md`

- Pros: simplest possible persistent model; no JSONL management.
- Cons: violates NFR-OODA-002 (≤3,000 tokens) after ~14 days of daily runs; Orient context degrades as file grows; no clean boundary between current working state and historical entries; no immutable ground truth for reconstruction.
- **Rejected:** fails NFR-OODA-002 by construction.

### Option D — Temporal knowledge graph (Zep / Graphiti)

- Pros: best handling of evolving facts; best retrieval accuracy (94.8% on DMR benchmark); purpose-built for "things change over time" data.
- Cons: requires graph database (Neo4j or Graphiti embedded) — not repo-native; breaks the "no external services" constraint from idea.md; overkill for a single-project daily brief with <100 distinct facts; significantly higher operational complexity.
- **Rejected:** violates the repo-native, no-external-services constraint; appropriate for v3+ multi-repo scope if needed.

## Consequences

### Positive

- Orient memory is bounded, git-native, and human-inspectable at all times.
- The `Pinned Constraints` section gives the human maintainer a durable override surface that survives all compression cycles.
- `events.jsonl` as immutable ground truth means any summarisation error is recoverable by re-running the summariser.
- The user feedback field in JSONL feeds the summariser's `orient_priority` update logic, closing the OODA feedback loop without additional infrastructure.

### Negative

- Summariser prompt quality matters: a poorly designed prompt produces lossy `state.md` that silently drops low-salience but relevant facts. Mitigated by retaining JSONL.
- Two files to manage vs. one. Users unfamiliar with the model may be tempted to edit `events.jsonl` by hand (documented as forbidden in IA section of design.md).
- The 14-entry window in the summariser means context older than ~14 days can be lost if the summariser is triggered frequently. The archive pass to `memory/archive/YYYY-MM.md` (v2+) addresses long-term retention.

### Neutral

- `memory/` is a new workspace-level directory introduced by this plugin. If other plugins need per-workspace persistent memory, `memory/` under the workspace root is the precedent to follow.
- The summariser LLM call is bounded: one Sonnet call per trigger event, typically once per 1–2 weeks of daily use. Cost is within the NFR-OODA-005 per-run budget envelope on trigger days (adds ~$0.01–$0.05 to that run).

## Compliance

- Orient agent system prompt must include an explicit rule: "Do not read `memory/events.jsonl`. Your memory inputs are `memory/state.md` and the current run's `ooda-runs/<timestamp>/observe.md` only."
- Summariser agent system prompt must include an explicit rule: "Do not read the existing `memory/state.md` as a summarisation input. Read only the last 14 entries from `memory/events.jsonl`. Extract and preserve the `## Pinned Constraints` section from the prior `state.md` as a literal copy."
- `spec.md` for the OODA plugin must specify the `state.md` frontmatter schema, the `events.jsonl` entry schema, and the summariser trigger condition with the ≤3,000 token threshold.
- NFR-OODA-002 test: after 7 simulated daily runs on a reference workspace, `state.md` token count must be ≤3,000. This is a release criterion in PRD-OODA-001.

## References

- PRD-OODA-001 — OODA Loop Plugin requirements (REQ-OODA-008, REQ-OODA-009, REQ-OODA-011, REQ-OODA-012, REQ-OODA-019, REQ-OODA-021; NFR-OODA-002)
- RESEARCH-OODA-001 Q3 — Orient memory research question and Alternative B recommendation
- DESIGN-OODA-001 — OODA Loop Plugin design (Part C, C3 Data model, C6 Key Decisions)
- arXiv:2604.04853 — MemMachine: A Ground-Truth-Preserving Memory System (validates the two-file hybrid pattern)
- arXiv:2310.08560 — MemGPT: Towards LLMs as Operating Systems (paging / working memory analogy)
- `.claude/memory/MEMORY.md` — existing in-repo memory pattern this design extends

---

> **ADR bodies are immutable.** To change a decision, supersede it with a new ADR; only the predecessor's `status` and `superseded-by` pointer fields may be updated.
