---
id: IDEA-VITEST-001
title: Adopt Vitest as the script test framework
stage: idea
feature: adopt-vitest
status: accepted
owner: analyst
created: 2026-05-06
updated: 2026-05-06
source_issue: 295
---

# Idea — Adopt Vitest as the script test framework

## Problem statement

Specorator's repository script tests run today through a custom `tsx scripts/test-scripts.ts` runner that wraps Node's built-in test runner (`node --test`). Contributors and template adopters work in a TypeScript-heavy, automation-focused codebase but get none of the modern test ergonomics — single-file runs, name filtering, watch mode, expressive assertions, a real config surface — that mainstream JS test frameworks provide. The custom runner has become a thin wrapper that is harder to maintain than a vetted framework would be, and it makes future quality investments (coverage, reporters, environment switching) costly. This blocks Specorator's quality-debt-cleanup roadmap (P2, `roadmap:quality-debt-cleanup`).

## Target users

- **Primary:** Specorator contributors writing or running script tests (`tests/scripts/**/*.test.ts`).
- **Secondary:** template adopters who inherit our test conventions and CI gates; agents (dev, qa) that run tests under `/spec:test`.

## Desired outcome

After adoption, contributors run the suite or a single test under a familiar Vitest CLI; the verify gate stays green using the same `npm run test`/`test:scripts` contract; the automation registry, generated docs, and workflow-doc contract stay accurate; coverage of the existing 28 test files (291 assertions) is preserved with no behavior gap; and future quality work (coverage, reporters) lands as small follow-ups instead of new framework infrastructure.

## Constraints

- **Time:** ship as one PR; no multi-phase migration.
- **Technical:** Node ≥ 20 (CI Node 24); preserve `npm run test` and `npm run test:scripts` script contract; preserve verify-gate stage; keep `tsx` (used by other scripts).
- **Policy:** no quality-gate weakening; no `--no-verify`; branch-per-concern; ADR if irreversible.
- **Other:** `tools/automation-registry.yml`, generated docs (`docs/scripts/test-scripts/README.md`), and `scripts/check-workflow-docs.ts` must remain consistent.

## Open questions

> Treated as design-stage decisions, not research.

- Q1 — Wrapper-vs-direct: keep `scripts/test-scripts.ts` as a thin Vitest forwarder, or replace `test:scripts` with `vitest run tests/scripts` directly? *(CLAR-VITEST-001)*
- Q2 — Assertion style: migrate `node:assert/strict` → Vitest `expect`, or only swap the `test` import and keep `assert`? *(CLAR-VITEST-002)*
- Q3 — Vitest globals on/off? *(CLAR-VITEST-003)*

## Out of scope (preliminary)

- Browser/DOM testing.
- Coverage reporting (treat as a follow-up).
- Replacing non-JS validators (markdown lint, link check, security scans, release-readiness).
- Large-scale test rewrites beyond the framework migration.
- Weakening `npm run verify`.

## References

- GitHub issue [#295](https://github.com/Luis85/agentic-workflow/issues/295) — full implementation plan and acceptance criteria.
- `scripts/test-scripts.ts`, `scripts/lib/tasks.ts`, `tests/scripts/*.test.ts`.
- `tools/automation-registry.yml`, `docs/verify-gate.md`, `docs/pr-ci-gate.md`.

---

## Quality gate

- [x] Problem statement is one paragraph and understandable to a non-expert.
- [x] Target users named.
- [x] Desired outcome stated.
- [x] Constraints listed.
- [x] Open questions captured.
- [x] Scope is bounded — no "boil the ocean" framing.
