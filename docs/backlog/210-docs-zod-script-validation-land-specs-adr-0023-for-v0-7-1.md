---
number: 210
kind: pull-request
type: pull-request
type_locked: false
title: "docs(zod-script-validation): land specs + ADR-0023 for v0.7.1"
aliases:
  - "docs(zod-script-validation): land specs + ADR-0023 for v0.7.1"
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/210
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-05-02T13:58:19Z
updated_at: 2026-05-02T14:06:40Z
closed_at: 2026-05-02T14:06:39Z
comments_count: 0
events_count: 4
locked: false
feature_slug: null
stage: null
roadmap_status: cancelled
draft: false
merged: true
merged_at: 2026-05-02T14:06:39Z
merge_commit_sha: 29995c47a4598f4712499d5f4f11d63b283a6ded
base_ref: main
head_ref: feat/zod-script-validation
review_count: 0
review_comments_count: 0
commit_count: 2
changed_files: 10
additions: 3185
deletions: 0
tags:
  - kind/pull-request
  - type/pull-request
  - status/cancelled
---

Source: https://github.com/Luis85/agentic-workflow/pull/210

## Summary

Lands the spec-driven artifacts (Stages 1–6 + arc42 baseline + ADR-0023) for the **zod runtime-validation** feature targeting **v0.7.1**.

This PR contains **docs only — no code**. Implementation lands in follow-up PRs against this branch (or its successor) per `tasks.md`.

Roadmap epic: [[209-v0-7-1-zod-runtime-validation-for-script-layer-parsers]] (parent: [[98-v0-7-automation-quality-hardening-for-agents-and-humans]] v0.7).

## What's included

| Artifact | ID | Status |
|---|---|---|
| `specs/zod-script-validation/idea.md` | `IDEA-ZSV-001` | accepted |
| `specs/zod-script-validation/research.md` | `RESEARCH-ZSV-001` | complete |
| `specs/zod-script-validation/requirements.md` | `PRD-ZSV-001` | accepted (13 EARS reqs, 5 NFRs, all `must`) |
| `specs/zod-script-validation/arc42-questionnaire.md` | `ARC42-ZSV-001` | answered |
| `specs/zod-script-validation/design.md` | `DESIGN-ZSV-001` | accepted (Part C only; UX+UI skipped) |
| `specs/zod-script-validation/spec.md` | `SPECDOC-ZSV-001` | accepted (8 SPECs, 14 ECs, 24 tests) |
| `specs/zod-script-validation/tasks.md` | `TASKS-ZSV-001` | accepted (14 tasks, tracer-bullet, 4 per-target slice pairs) |
| `specs/zod-script-validation/workflow-state.md` | — | current_stage: implementation |
| `docs/adr/0023-adopt-zod-as-first-runtime-dependency.md` | `ADR-0023` | **accepted** |
| `docs/adr/README.md` | — | regenerated index |

## Decisions locked

- **CLAR-001** — Scope: scripts-only (four parsers).
- **CLAR-002** — Dep policy: `zod ^4.0.0` in `dependencies`. ADR-0023 formalises.
- **CLAR-003** — Wrapper module: shared `scripts/lib/zod-diagnostic.ts`.
- **CLAR-004** — Schema location: sibling files for readiness + spec-state; inline for contract + traceability.
- **CLAR-005** — Test fixtures: inline (4×2 fixtures total).

## Risks surfaced (with mitigations)

`RISK-ZSV-001` supply-chain (first runtime dep), `RISK-ZSV-002` zod major churn, `RISK-ZSV-003` error-format regression, `RISK-ZSV-004` test-coverage gap during atomic migration, `RISK-ZSV-005` `parseSimpleYaml` boundary, `RISK-ZSV-006` semantic mis-classification, `RISK-ZSV-007` circular-import risk between sibling schema/parser modules. Mitigations recorded in design.md and arc42-questionnaire.md §11.

## Migration order (locked)

1. `release-package-contract.ts`
2. `release-readiness.ts`
3. `spec-state.ts`
4. `traceability.ts`

Each per-target migration ships as one atomic commit (schema + wrapper integration + tests + parser refactor).

## Verify gate

`npm run verify` green locally on this branch — 18 gates pass, 209 tests.

## Test plan

- [x] `npm run verify` green locally before push.
- [ ] CI verify gate green on PR.
- [ ] PR-title check (Conventional Commits).
- [ ] Spell check.
- [ ] Reviewer confirms ADR-0023 status `accepted` is intentional (yes — flipped at design gate per arc42-baseline skill Step 3).
- [ ] Reviewer scans `tasks.md` ordering against migration order in research/design.
- [ ] No code changes in this PR — implementation lands in follow-up PRs starting with T-ZSV-001.

## Glossary follow-ups (non-blocking)

`Diagnostic`, `ZodError`, `wrapper`, `schema-conformance test` flagged in `tasks.md` for `/glossary:new` if cross-feature durability is needed before Stage 7.

🤖 Generated with [Claude Code](https://claude.com/claude-code)
