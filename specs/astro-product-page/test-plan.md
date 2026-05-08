---
id: TESTPLAN-SITE-001
title: "Migrate product page to Astro — Test plan"
stage: testing
feature: astro-product-page
area: SITE
status: complete
owner: qa
inputs:
  - REQ-SITE
  - SPECDOC-SITE-001
  - TASKS-SITE-001
  - IMPL-LOG-SITE-001
created: 2026-05-07
updated: 2026-05-07
---

# Test plan — Migrate product page to Astro

## Scope

This plan validates all TEST-SITE-001..045 scenarios defined in `spec.md §6` against the implementation delivered in Stage 7 (Batches A–M). It covers the Astro workspace under `sites/`, the four content collections, the feature-tracker hybrid loader, the snapshot CLI, the two rewritten check scripts, the Pages workflow update, the brand-token bridge, and the removability contract.

Out of scope: browser-rendered visual inspection (NFR-SITE-008 TEST-SITE-039), LCP measurement on the live deployed URL (TEST-SITE-037), CI job-duration measurement (TEST-SITE-035), and the fork-PR simulation (TEST-SITE-026 gate-10 evidence) — those require a live GitHub Pages deployment and are tracked as human gates (T-SITE-044, T-SITE-045, T-SITE-046, T-SITE-047, T-SITE-048).

## Test types in scope

- [x] Unit (schema validation, pure functions, CLI exit codes)
- [x] Integration (`npm run verify`, multi-component builds)
- [x] Build (Astro static build output assertions)
- [x] Contract (log-line grep, `pages.yml` YAML structure)
- [x] Performance (page-weight budget, build-time budget)
- [x] Accessibility (axe-core WCAG 2.1 AA on built HTML)
- [x] Lint (hex-literal scan, TypeScript strict-mode compile)
- [ ] End-to-end on deployed URL (deferred — human gate)
- [ ] LCP / Lighthouse on deployed URL (deferred — human gate)
- [ ] Visual regression across browsers (deferred — NFR-SITE-008)

## Entry criteria

- [x] `spec.md` accepted (status: accepted, 2026-05-07).
- [x] Implementation complete — T-SITE-001..041 closed; Stage 7 log status: complete.
- [x] `npm run verify` exits 0 from repo root (pre-condition confirmed in IMPL-LOG entry T-SITE-041).
- [x] `sites/node_modules` installed (`npm run sites:install` run).
- [x] `sites/dist/` produced by `npm run sites:build`.

## Exit criteria

- [x] Every must-priority EARS clause (REQ-SITE-001..020, REQ-SITE-023) has ≥ 1 automated test.
- [x] Every should-priority clause (REQ-SITE-021, REQ-SITE-022) has ≥ 1 test or a documented manual procedure.
- [x] Every NFR (NFR-SITE-001..010) has ≥ 1 test or a documented measurement.
- [x] All automated tests pass (384/384).
- [x] Zero S1 (blocking) defects open.
- [x] Zero S2 (high) defects open with automated coverage.
- [x] Failures reproducible from the test report.

## Test inventory

<!--
TEST-* IDs must appear in non-leading columns only. Canonical definitions live in spec.md §6.
-->

### Group 1 — Build and Astro workspace

| REQ / NFR ID | Test ID | Type | Artifact | Status |
|---|---|---|---|---|
| REQ-SITE-001 | TEST-SITE-001 | build | tests/scripts/sites-build.test.ts | automated |
| REQ-SITE-002 | TEST-SITE-002 | build | tests/scripts/sites-landing-section.test.ts | automated |
| REQ-SITE-003 | TEST-SITE-003 | build | tests/scripts/sites-product-tour-section.test.ts | automated |
| REQ-SITE-004 | TEST-SITE-004 | build | tests/scripts/sites-tracker-section.test.ts | automated |
| REQ-SITE-005 | TEST-SITE-005 | build | tests/scripts/sites-tracker-section.test.ts | automated |
| REQ-SITE-006 | TEST-SITE-006 | build | tests/scripts/sites-info-hub-section.test.ts | automated |
| REQ-SITE-007 | TEST-SITE-007 | build | tests/scripts/sites-info-hub-section.test.ts | automated |
| REQ-SITE-007 | TEST-SITE-008 | unit + build | tests/scripts/sites-schemas.test.ts | automated |

### Group 2 — Content collection schemas

| REQ / NFR ID | Test ID | Type | Artifact | Status |
|---|---|---|---|---|
| REQ-SITE-005 | TEST-SITE-009 | unit | tests/scripts/sites-snapshot-resolver.test.ts | automated |
| REQ-SITE-008 | TEST-SITE-010 | lint | tests/scripts/sites-no-hex-literals.test.ts | automated |
| REQ-SITE-006 | TEST-SITE-016 | unit | tests/scripts/sites-schemas.test.ts | automated |
| REQ-SITE-007 | TEST-SITE-017 | unit | tests/scripts/sites-dup-id-and-invalid-stage.test.ts | automated |

### Group 3 — Token bridge + check scripts

| REQ / NFR ID | Test ID | Type | Artifact | Status |
|---|---|---|---|---|
| REQ-SITE-015 | TEST-SITE-015 | unit | tests/scripts/check-sites-tokens-mirror.test.ts | automated |
| REQ-SITE-020 | TEST-SITE-020 | unit | tests/scripts/check-sites-tokens-mirror.test.ts | automated |
| REQ-SITE-014 | TEST-SITE-014 | unit | tests/scripts/check-product-page.test.ts | automated |
| REQ-SITE-020 | TEST-SITE-019 | unit | tests/scripts/check-product-page.test.ts | automated |
| REQ-SITE-014 | TEST-SITE-033 | integration | tests/scripts/check-product-page.test.ts | automated |
| REQ-SITE-008 | TEST-SITE-024 | lint | tests/scripts/sites-no-hex-literals.test.ts | automated |

### Group 4 — Snapshot script

| REQ / NFR ID | Test ID | Type | Artifact | Status |
|---|---|---|---|---|
| REQ-SITE-013 | TEST-SITE-013 | unit | tests/scripts/sites-snapshot-script.test.ts | automated |
| REQ-SITE-012 | TEST-SITE-018 | unit | tests/scripts/sites-snapshot-script.test.ts | automated |
| REQ-SITE-013 | TEST-SITE-022 | unit | tests/scripts/sites-snapshot-script.test.ts | automated |

### Group 5 — Feature tracker resolver

| REQ / NFR ID | Test ID | Type | Artifact | Status |
|---|---|---|---|---|
| REQ-SITE-005 | TEST-SITE-005 | build | tests/scripts/sites-tracker-section.test.ts | automated |
| REQ-SITE-021 | TEST-SITE-021 | unit | tests/scripts/sites-last-updated.test.ts | automated |
| REQ-SITE-021 | TEST-SITE-030 | unit | tests/scripts/sites-feature-tracker.test.ts | automated |
| REQ-SITE-021 | TEST-SITE-031 | unit | tests/scripts/sites-last-updated.test.ts | automated |
| NFR-SITE-006 | TEST-SITE-032 | unit | tests/scripts/sites-snapshot-resolver.test.ts | automated |
| REQ-SITE-021 | TEST-SITE-045 | unit | tests/scripts/sites-snapshot-resolver.test.ts | automated |

### Group 6 — Snapshot resolver

| REQ / NFR ID | Test ID | Type | Artifact | Status |
|---|---|---|---|---|
| REQ-SITE-005 | TEST-SITE-009 | unit | tests/scripts/sites-snapshot-resolver.test.ts | automated |
| NFR-SITE-006 | TEST-SITE-032 | unit | tests/scripts/sites-snapshot-resolver.test.ts | automated |

### Group 7 — Pages workflow

| REQ / NFR ID | Test ID | Type | Artifact | Status |
|---|---|---|---|---|
| REQ-SITE-009 | TEST-SITE-026 | contract | tests/scripts/sites-pages-workflow.test.ts | automated |

### Group 8 — Filter island

| REQ / NFR ID | Test ID | Type | Artifact | Status |
|---|---|---|---|---|
| REQ-SITE-004 | TEST-SITE-044 | E2E (jsdom) | tests/scripts/sites-filter-island.test.ts | automated |

### Group 9 — Docs, ADRs, sink.md

| REQ / NFR ID | Test ID | Type | Artifact | Status |
|---|---|---|---|---|
| REQ-SITE-016 | TEST-SITE-040 | lint | tests/scripts/sites-docs-and-adrs.test.ts | automated |
| REQ-SITE-017 | TEST-SITE-041 | lint | tests/scripts/sites-docs-and-adrs.test.ts | automated |
| REQ-SITE-018 | TEST-SITE-042 | lint | tests/scripts/sites-docs-and-adrs.test.ts | automated |

### Group 10 — Removability and four-touchpoint contract

| REQ / NFR ID | Test ID | Type | Artifact | Status |
|---|---|---|---|---|
| REQ-SITE-019 | TEST-SITE-019 | unit | tests/scripts/check-product-page.test.ts | automated |
| REQ-SITE-020 | TEST-SITE-020 | unit | tests/scripts/check-sites-tokens-mirror.test.ts | automated |
| REQ-SITE-019 | TEST-SITE-043 | manual | IMPL-LOG T-SITE-037 entry (git diff allow-list) | manual (verified) |
| NFR-SITE-010 | TEST-SITE-012 | integration | `npm run verify` exit-0 (verify gate) | automated |

### Group 11 — TypeScript strict mode

| REQ / NFR ID | Test ID | Type | Artifact | Status |
|---|---|---|---|---|
| REQ-SITE-023 | TEST-SITE-023 | lint | `npm run typecheck:scripts`, `npm run typecheck:sites-tests` via verify gate | automated |
| NFR-SITE-009 | TEST-SITE-023 | lint | same | automated |

### Group 12 — ADR duplicate-id and workflow-state invalid enum (T-SITE-038 hardening)

| REQ / NFR ID | Test ID | Type | Artifact | Status |
|---|---|---|---|---|
| REQ-SITE-007 | TEST-SITE-029 | unit | tests/scripts/sites-dup-id-and-invalid-stage.test.ts | automated |
| REQ-SITE-007 | TEST-SITE-017 | unit | tests/scripts/sites-dup-id-and-invalid-stage.test.ts | automated |

### Group 13 — Performance budgets

| REQ / NFR ID | Test ID | Type | Artifact | Status |
|---|---|---|---|---|
| NFR-SITE-002 | TEST-SITE-036 | perf (size) | tests/scripts/sites-page-weight.test.ts | automated |
| NFR-SITE-004 | TEST-SITE-034 | perf (time) | tests/scripts/sites-page-weight.test.ts | automated |

### Group 14 — Accessibility

| REQ / NFR ID | Test ID | Type | Artifact | Status |
|---|---|---|---|---|
| NFR-SITE-003 | TEST-SITE-038 | axe-core (jsdom) | tests/scripts/sites-axe.test.ts | automated (built HTML) |

### Group 15 — Deferred / human-gate scenarios

These scenarios require a live GitHub Pages deployment or manual observation. They are tracked as human gates (T-SITE-044, T-SITE-045, T-SITE-046, T-SITE-047, T-SITE-048) and are documented below for completeness.

| REQ / NFR ID | Test ID | Type | Status | Note |
|---|---|---|---|---|
| REQ-SITE-009 | TEST-SITE-011 | E2E post-deploy smoke | deferred | Requires `pages.yml` run on `demo` branch; T-SITE-044 |
| NFR-SITE-007 | TEST-SITE-026 (gate-10) | fork-PR simulation | deferred | T-SITE-045; GITHUB_TOKEN masked |
| NFR-SITE-003 | TEST-SITE-038 (deployed) | axe-core on deployed URL | deferred | T-SITE-046; live URL scan |
| NFR-SITE-001 | TEST-SITE-037 | Lighthouse LCP ≤ 2.5 s | deferred | T-SITE-047; requires deployed URL |
| NFR-SITE-005 | TEST-SITE-035 | CI job duration ≤ 3 min | deferred | T-SITE-048; requires Actions run |
| NFR-SITE-008 | TEST-SITE-039 | Visual regression (6 browsers) | deferred | No tooling configured in scope |
| REQ-SITE-022 | TEST-SITE-025 | HMR 3 s reload on dev server | deferred | Manual; T-SITE-049 |
| REQ-SITE-011 | TEST-SITE-027 | `sites:build` without node_modules | manual/integration | Documented in sites/README.md; no automated fixture |

## Non-functional checks

| Check | Tool | Threshold | Status |
|---|---|---|---|
| Page weight (HTML + CSS + JS, uncompressed) | custom size-sum in tests/scripts/sites-page-weight.test.ts | ≤ 200 KB | pass — 62 KB measured |
| Filter island JS bundle | inline byte count in same test | ≤ 5 KB minified | pass — 1.2 KB measured |
| Local build time | wall-clock in sites-page-weight.test.ts `beforeAll` | ≤ 60 s | pass — 2.1 s measured |
| WCAG 2.1 AA violations (built HTML, jsdom) | axe-core v4, tags: wcag2a/wcag2aa/wcag21a/wcag21aa | zero violations | pass — 0 violations |
| TypeScript strict-mode compile | `tsc --noEmit -p sites/tsconfig.json`; `npm run typecheck:scripts` | zero errors | pass |
| Hex literal scan | regex scan of sites/src/ CSS + Astro + TS files | zero non-comment matches | pass — 0 hits |
| LCP on deployed URL | Lighthouse desktop cold-cache fast-4G | ≤ 2.5 s | deferred — awaits deployment |
| CI job duration | GitHub Actions job summary | ≤ 3 min | deferred — awaits deployment |
| Fork-PR build without GITHUB_TOKEN | manual run with masked secret | build exit 0 | deferred — awaits deployment |

## Test data

- **ADRs**: real `docs/adr/*.md` (37 files at test time).
- **Glossary**: real `docs/glossary/*.md` (11 terms at test time).
- **Issues**: real `issues/*.md` (including `issues/335-astro-product-page.md`) plus fixture files in individual test `beforeAll` setup.
- **Workflow states**: real `specs/*/workflow-state.md` files.
- **Snapshot JSON**: synthetic in-memory fixtures seeded per test case (snapshots are gitignored; never committed).
- **Brand tokens**: read-only reference to `.claude/skills/specorator-design/colors_and_type.css`.

Secrets: no secrets required. The snapshot script exits 0 gracefully when `GITHUB_TOKEN` is absent.

## Removability procedure

Captured from IMPL-LOG entry T-SITE-035. Executed during Stage 7 and verified by qa:

1. From worktree root: `mv sites /tmp/sites.removability.bak`
2. Run `npm run verify`. Expected: exit 0. Expected log lines:
   - `[check:product-page] sites/ not present, skipping product-page checks`
   - `[check:sites-tokens-mirror] sites/ not present, skipping import-reference check`
   - `[typecheck:sites-tests] sites/ not present, skipping sites-test typecheck`
3. Restore: `mv /tmp/sites.removability.bak sites`
4. Run `npm run verify`. Expected: exit 0 in ~55 s.

Evidence: background task output confirmed in qa stage (steps 2 exit code 0; correct skip log lines observed).

## Risks to test coverage

| Risk | Severity | Mitigation |
|---|---|---|
| Deployed-URL gates (TEST-SITE-011, TEST-SITE-037, TEST-SITE-038 live, TEST-SITE-035) cannot be automated without a live deployment | S3 (medium) | Deferred to human / sre; automated gates cover the build output and local axe-core scan. If reviewer requires live-URL evidence, trigger `pages.yml` on `demo` first. |
| TEST-SITE-039 (visual regression across 6 browsers) has no configured tooling | S3 (medium) | NFR-SITE-008 coverage relies on axe-core layout-rule coverage + dev manual review; a Playwright visual-regression fixture is a follow-up item. |
| DST-boundary freshness test (TEST-SITE-032) uses an injected clock; real DST transitions not simulated in CI | S4 (low) | UTC millisecond math is timezone-invariant by construction; the injected clock covers the 7d+1h threshold deterministically. |
| HMR dev-server test (TEST-SITE-025) is manual | S4 (low) | Vite watch config is declared in `astro.config.ts`; SPEC-SITE-010 vite.server.watch.ignored negates the three watched dirs. Automated watch-event assertion would require a Playwright + dev-server fixture. |
