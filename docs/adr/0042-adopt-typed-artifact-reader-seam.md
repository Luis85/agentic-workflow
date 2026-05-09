---
id: ADR-0042
title: Adopt a typed-artifact reader seam for frontmatter parsing
status: accepted
date: 2026-05-09
deciders:
  - Luis85
consulted:
  - improve-codebase-architecture skill output (issue #377)
informed:
  - specorator-improvement track
supersedes: []
superseded-by: []
tags: [area:scripts, architecture, refactor]
---

# ADR-0042 — Adopt a typed-artifact reader seam for frontmatter parsing

## Status

Accepted

## Context

`scripts/lib/repo.ts` exposes `extractFrontmatter` returning `unknown`. At least nine consumers each re-validate the same fields (`title`, `owner`, `stage`, etc.) using ad-hoc coercions and regex fallbacks:

- `lib/spec-state.ts`
- `lib/agent-artifacts.ts`
- `lib/quality-metrics.ts` (~1018 LOC)
- `lib/release-readiness.ts` (~842 LOC)
- `lib/obsidian.ts`
- `lib/roadmaps.ts`
- `lib/adr.ts`
- `lib/issue-frontmatter.ts`
- `check-token-budget.ts`

Zod is already the chosen runtime validator (ADR-0023). The adapter pipeline must remain additive (ADR-0029). The architecture deepening analysis (issue #377) identified this as Candidate #1 — the highest-leverage seam because it unblocks the check-runner (Candidate #2), artifact-analysis merge (Candidate #5), and sites artifact loader (Candidate #6).

The deletion test passes clearly: removing a typed-artifact reader causes validation logic to re-bloom across nine files.

## Decision

We introduce a `readArtifact<T>(path, schema: ZodSchema<T>) → T` function in a new `scripts/lib/artifact-reader.ts` module. Each artifact type co-locates its Zod schema. The raw `extractFrontmatter` / `parseSimpleYaml` functions remain available for the migration period but are marked `@deprecated`.

Migration of the nine existing consumers is incremental, one consumer per PR, ordered by impact (quality-metrics and release-readiness first, as they are the largest and share the most overlap).

## Considered options

### Option A — Typed artifact reader (selected)
- Pros: Zod schemas are the single source of truth; validation errors surface at read time; tests collapse onto schemas; unblocks Candidates #2, #5, #6.
- Cons: Migration touches nine files; introduces a transitional `@deprecated` period.

### Option B — Keep `extractFrontmatter` returning `unknown`, add per-file guards
- Pros: No new module.
- Cons: Perpetuates duplication; 9× error-surface; no shared schema; test coverage stays fragmented.

### Option C — Generate typed parsers from YAML schema files
- Pros: Schema-first; IDE completion.
- Cons: Adds a code-gen step; overkill for the current scale; delays the seam.

## Consequences

### Positive

- Validation logic lives once; bugs in stage/owner detection are fixed once.
- Schema drift is caught at import time, not scattered across callers.
- Future check scripts have a clean, typed entry point.
- Unblocks Candidates #2 (check-runner), #5 (artifact-analysis merge), #6 (sites loader).

### Negative

- Nine migration PRs required; tech-debt window until all consumers are migrated.
- `@deprecated` markers on `extractFrontmatter` / `parseSimpleYaml` may generate linter noise if tsconfig strictness is raised before migration completes.

### Neutral

- `scripts/lib/repo.ts` remains unchanged during migration; the split described in Candidate #4 is a separate follow-on concern.

## Compliance

- New check scripts must import from `artifact-reader.ts`, not `extractFrontmatter` directly.
- CI `check-*.ts` additions must be reviewed against the registry contract once Candidate #2 lands.
- PR checklist: every consumer migration PR must update the deprecation tracking comment in `artifact-reader.ts`.

## References

- Issue #377 — architecture deepening analysis (source)
- Issue #383 — blocker issue this ADR resolves
- ADR-0023 — Zod as chosen runtime validator
- ADR-0029 — additive adapter pipeline

---

> **ADR bodies are immutable.** To change a decision, supersede it with a new ADR; only the predecessor's `status` and `superseded-by` pointer fields may be updated.
