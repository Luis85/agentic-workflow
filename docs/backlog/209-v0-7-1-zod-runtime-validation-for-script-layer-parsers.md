---
number: 209
kind: issue
type: issue
type_locked: false
title: "feat: Zod runtime validation for script-layer parsers"
aliases:
  - "feat: Zod runtime validation for script-layer parsers"
  - v0.7.1 — Zod runtime validation for script-layer parsers
state: open
state_reason: null
url: https://github.com/Luis85/agentic-workflow/issues/209
author: Luis85
labels:
  - enhancement
  - dependencies
  - area:scripts
  - roadmap
  - P2
  - roadmap:automation-hardening
milestone: null
assignees: []
created_at: 2026-05-02T13:49:43Z
updated_at: 2026-05-09T12:00:27Z
closed_at: null
comments_count: 1
events_count: 7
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
  - dependencies
  - area:scripts
  - roadmap
  - P2
  - roadmap:automation-hardening
  - kind/issue
  - type/issue
  - status/planned
---

Source: https://github.com/Luis85/agentic-workflow/issues/209

**v0.7.1 — Zod runtime validation for script-layer parsers**

Patch release of [v0.7]([[98-v0-7-automation-quality-hardening-for-agents-and-humans]]). Adopts `zod ^4.x` as the first runtime dependency and migrates four `scripts/lib/` parsers from hand-rolled `typeof` guards to declarative schemas, preserving the stable `RELEASE_READINESS_*` and `RELEASE_PKG_*` diagnostic-code surfaces via a thin wrapper.

## Why

- Current `scripts/lib/` parsers validate input shapes with hand-rolled `typeof` ladders. Failures are noisy, error messages inconsistent, and TypeScript gets no inference from the validation logic.
- `package.json` `"files"` ships `scripts/` to consumers; today `dependencies` is empty. Any runtime guard imported by a shipped script must land in `dependencies`, not `devDependencies`.
- Stable `RELEASE_READINESS_*` and `RELEASE_PKG_*` diagnostic codes are a consumer-facing surface and must remain byte-identical.

See `specs/zod-script-validation/` (in-flight on branch `feat/zod-script-validation`).

## Scope

**In:**
- `scripts/lib/release-package-contract.ts` — inline schema, wrapper for `RELEASE_PKG_*`.
- `scripts/lib/release-readiness.ts` — sibling `release-readiness-schema.ts`, wrapper for `RELEASE_READINESS_*`. Semantic carve-outs (`checkTagAtMain`, quality-signal thresholds) remain imperative.
- `scripts/lib/spec-state.ts` — sibling `spec-state-schema.ts` + post-schema imperative consistency pass.
- `scripts/lib/traceability.ts` — inline regex schema for `area`.
- `scripts/lib/zod-diagnostic.ts` (new shared wrapper).
- `package.json` — `dependencies: { zod: ^4.0.0 }`; `npm-shrinkwrap.json` regen.
- `docs/specorator-product/tech.md` — first-runtime-dep note + ADR-0023 reference.

**Out (deferred):**
- Markdown frontmatter validation across the broader workflow artifact set.
- Replacing `parseSimpleYaml` (zod validates its `Record<string, unknown>` output).
- Renaming or reshaping any `RELEASE_READINESS_*` / `RELEASE_PKG_*` identifier.

## Spec artifacts (in worktree until merged)

- [`specs/zod-script-validation/idea.md`](https://github.com/Luis85/agentic-workflow/blob/feat/zod-script-validation/specs/zod-script-validation/idea.md) — IDEA-ZSV-001 (accepted).
- [`specs/zod-script-validation/research.md`](https://github.com/Luis85/agentic-workflow/blob/feat/zod-script-validation/specs/zod-script-validation/research.md) — RESEARCH-ZSV-001 (zod ^4 vs valibot vs assertShape, migration order, error format, test strategy).
- [`specs/zod-script-validation/requirements.md`](https://github.com/Luis85/agentic-workflow/blob/feat/zod-script-validation/specs/zod-script-validation/requirements.md) — PRD-ZSV-001 (13 EARS reqs, 5 NFRs, all `must`).
- [`specs/zod-script-validation/arc42-questionnaire.md`](https://github.com/Luis85/agentic-workflow/blob/feat/zod-script-validation/specs/zod-script-validation/arc42-questionnaire.md) — ARC42-ZSV-001 (answered).
- [`specs/zod-script-validation/design.md`](https://github.com/Luis85/agentic-workflow/blob/feat/zod-script-validation/specs/zod-script-validation/design.md) — DESIGN-ZSV-001 (Part C only; Parts A+B skipped).
- [`specs/zod-script-validation/spec.md`](https://github.com/Luis85/agentic-workflow/blob/feat/zod-script-validation/specs/zod-script-validation/spec.md) — SPECDOC-ZSV-001 (8 SPECs, 14 edge cases, 24 tests).
- [`specs/zod-script-validation/tasks.md`](https://github.com/Luis85/agentic-workflow/blob/feat/zod-script-validation/specs/zod-script-validation/tasks.md) — TASKS-ZSV-001 (14 tasks, tracer-bullet, 4 per-target slice pairs).
- [`docs/adr/0023-adopt-zod-as-first-runtime-dependency.md`](https://github.com/Luis85/agentic-workflow/blob/feat/zod-script-validation/docs/adr/0023-adopt-zod-as-first-runtime-dependency.md) — ADR-0023 (accepted).

## Migration order

1. `release-package-contract.ts` — cleanest, smallest surface.
2. `release-readiness.ts` — largest (six shape schemas + args).
3. `spec-state.ts` — cross-property consistency complexity.
4. `traceability.ts` — single regex.

Each per-target migration ships as one atomic commit (schema + wrapper integration + tests + parser refactor) per RISK-ZSV-004 mitigation.

## Definition of done (from tasks.md)

- All four target parsers route their shape validation through zod schemas.
- `RELEASE_READINESS_*` and `RELEASE_PKG_*` diagnostic codes byte-identical for all currently-tested fixtures (REQ-ZSV-005, REQ-ZSV-006).
- `npm run verify` green; `npm run test:scripts` green with all 24 `TEST-ZSV-NNN` cases added.
- `package.json` `dependencies` carries `zod ^4.0.0`; `npm-shrinkwrap.json` regenerated.
- `docs/specorator-product/tech.md` references ADR-0023 and notes first runtime dep.
- `npm run verify` wall-clock regression ≤ 5% vs pre-migration baseline (NFR-ZSV-001).

## Open follow-ups (non-blocking)

- Glossary entries for `Diagnostic`, `ZodError`, `wrapper`, `schema-conformance test` — flagged in `tasks.md`. Run `/glossary:new "<term>"` before broader cross-feature reuse if needed.

## Status

Currently on Stage 7 (Implementation), starting at T-ZSV-001 (dep-landing scaffolding slice). Worktree: `.worktrees/zod-script-validation/` on branch `feat/zod-script-validation`.

Parent: [[98-v0-7-automation-quality-hardening-for-agents-and-humans]] (v0.7 epic).
