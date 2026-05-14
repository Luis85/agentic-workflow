---
number: 441
kind: issue
type: issue
type_locked: false
title: "feat(scripts): implement typed-artifact reader seam — migrate frontmatter consumers to Zod schemas"
aliases:
  - "feat(scripts): implement typed-artifact reader seam — migrate frontmatter consumers to Zod schemas"
state: open
state_reason: null
url: https://github.com/Luis85/agentic-workflow/issues/441
author: Luis85
labels:
  - enhancement
  - area:scripts
  - P2
  - track:specorator-improvement
  - roadmap:quality-debt-cleanup
  - architecture
milestone: null
assignees: []
created_at: 2026-05-09T21:48:41Z
updated_at: 2026-05-09T21:48:41Z
closed_at: null
comments_count: 0
events_count: 0
locked: false
feature_slug: null
stage: null
roadmap_status: planned
draft: null
merged: null
merged_at: null
merge_commit_sha: null
base_ref: null
head_ref: null
review_count: null
review_comments_count: null
commit_count: null
changed_files: null
additions: null
deletions: null
tags:
  - enhancement
  - area:scripts
  - P2
  - track:specorator-improvement
  - roadmap:quality-debt-cleanup
  - architecture
  - kind/issue
  - type/issue
  - status/planned
---

Source: https://github.com/Luis85/agentic-workflow/issues/441

## Source

ADR-0042 / architecture deepening Candidate [[1-spec-kit-v0-1-agentic-sdlc-workflow-foundation]] from [[377-arch-deepening-opportunities-in-scripts-and-sites]]. Resolves blocker [[383-blocker-plan-script-site-architecture-deepening-before]].

## Problem

`extractFrontmatter` in `scripts/lib/repo.ts` returns `unknown`. Nine consumers each re-validate the same fields ad-hoc. Validation bugs are fixed in multiple places; tests are fragmented across regex + yaml combos rather than concentrated on schemas.

## Scope

Introduce `readArtifact<T>(path, schema: ZodSchema<T>) → T` in a new `scripts/lib/artifact-reader.ts`. Migrate the nine consumers incrementally, one per PR. Mark `extractFrontmatter` / `parseSimpleYaml` as `@deprecated`.

### Migration order (by impact)
1. `lib/quality-metrics.ts` (~1018 LOC) — largest consumer
2. `lib/release-readiness.ts` (~842 LOC) — second largest, overlaps with quality-metrics
3. `lib/spec-state.ts` + `lib/agent-artifacts.ts` — core workflow readers
4. `lib/adr.ts` + `lib/issue-frontmatter.ts` + `lib/roadmaps.ts` — domain readers
5. `lib/obsidian.ts` + `check-token-budget.ts` — periphery

### Production consumers (≥ 2 required per ADR-0029 seam rule)
- `lib/quality-metrics.ts` ✓
- `lib/release-readiness.ts` ✓
- (plus 7 additional consumers)

## Acceptance Criteria

- [ ] `scripts/lib/artifact-reader.ts` exists with `readArtifact<T>` export and at least one Zod schema.
- [ ] `extractFrontmatter` and `parseSimpleYaml` are marked `@deprecated` in `repo.ts`.
- [ ] At least two production consumers migrated (quality-metrics and release-readiness).
- [ ] Remaining consumers tracked in a deprecation comment inside `artifact-reader.ts`.
- [ ] `npm run verify` passes on each migration PR.
- [ ] No new `check-*.ts` scripts introduce direct calls to `extractFrontmatter` after this issue lands.

## Constraints

- ADR-0023 — use Zod (already a dependency).
- ADR-0029 — migration is incremental; do not break existing callers.
- Branch per consumer migration; do not bundle unrelated feature work.

## Related

- [[377-arch-deepening-opportunities-in-scripts-and-sites]] — architecture deepening analysis
- [[383-blocker-plan-script-site-architecture-deepening-before]] — blocker (resolved by this issue + ADR-0042)
- ADR-0042 — decision record
- ADR-0023 — Zod runtime validator
- ADR-0029 — additive adapter pipeline
