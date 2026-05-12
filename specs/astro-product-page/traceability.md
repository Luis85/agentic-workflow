---
id: RTM-SITE-001
title: "Migrate product page to Astro — Traceability matrix"
stage: review
feature: astro-product-page
area: SITE
status: complete
owner: reviewer
inputs:
  - REQ-SITE
  - DESIGN-SITE-001
  - SPECDOC-SITE-001
  - TASKS-SITE-001
  - IMPL-LOG-SITE-001
  - TESTPLAN-SITE-001
  - TESTREP-SITE-001
  - REVIEW-SITE-001
generated: 2026-05-07
---

# Traceability matrix — Migrate product page to Astro

Regenerated from artifact frontmatter + body markup. Every must-priority REQ has all downstream cells populated. NFRs are tracked in a sibling table. ADRs and edge cases are reverse-checked. No orphan tests / tasks / ADRs.

## Forward chain — Functional requirements

| REQ | Spec | Tasks | Code | Tests | Status |
|---|---|---|---|---|---|
| REQ-SITE-001 | SPEC-SITE-010 | T-SITE-001, T-SITE-002, T-SITE-003 | `sites/astro.config.ts:1-43`, `sites/package.json:1-22`, `sites/tsconfig.json:1-9`, `sites/src/pages/index.astro:1-85`, `sites/src/layouts/BaseLayout.astro:1-47` | TEST-SITE-001 | green |
| REQ-SITE-002 | SPEC-SITE-010 (componentry); design.md Part B §B.2 | T-SITE-014, T-SITE-015, T-SITE-016, T-SITE-017 | `sites/src/components/HeroSection.astro:1-96`, `sites/src/components/ProofGrid.astro:1-51`, `sites/src/components/SiteHeader.astro:1-119`, `sites/src/components/SkipLink.astro:1-20` | TEST-SITE-002 | green |
| REQ-SITE-003 | SPEC-SITE-010; design.md Part B §B.2 | T-SITE-018, T-SITE-019 | `sites/src/components/TourSection.astro:1-53`, `sites/src/components/StageRail.astro:1-93`, `sites/src/components/StagePill.astro:1-90`, `sites/src/content/loaders/lifecycle-stages.ts:1-125` | TEST-SITE-003 | green |
| REQ-SITE-004 | SPEC-SITE-003, SPEC-SITE-004 | T-SITE-009, T-SITE-012, T-SITE-013, T-SITE-022, T-SITE-023, T-SITE-025, T-SITE-026 | `sites/src/content/loaders/feature-tracker.ts:1-289`, `sites/src/content/schemas.ts:1-222`, `sites/src/components/TrackerSection.astro:1-117`, `sites/src/components/TrackerList.astro:1-59`, `sites/src/components/TrackerItem.astro:1-165`, `sites/src/components/FilterGroup.astro:1-81`, `sites/src/components/FilterChip.astro:1-66`, `sites/src/components/ClearFilterButton.astro:1-39`, `sites/src/scripts/filter.ts:1-122` | TEST-SITE-004, TEST-SITE-044 | green |
| REQ-SITE-005 | SPEC-SITE-004, SPEC-SITE-008 | T-SITE-010, T-SITE-011, T-SITE-012, T-SITE-013, T-SITE-022, T-SITE-023 | `sites/src/content/loaders/snapshot-resolver.ts:1-66`, `sites/src/content/loaders/feature-tracker.ts:181-243`, `sites/src/components/InlineBanner.astro:1-50` | TEST-SITE-005, TEST-SITE-009 | green |
| REQ-SITE-006 | SPEC-SITE-001, SPEC-SITE-002 | T-SITE-008, T-SITE-009, T-SITE-020, T-SITE-021 | `sites/src/content/loaders/adr-loader.ts:1-123`, `sites/src/content/loaders/glossary-loader.ts:1-167`, `sites/src/content/schemas.ts` (AdrSchema, GlossarySchema), `sites/src/components/InfoHubSection.astro:1-120`, `sites/src/components/AdrList.astro:1-49`, `sites/src/components/AdrItem.astro:1-71`, `sites/src/components/GlossaryList.astro:1-88` | TEST-SITE-006, TEST-SITE-016, TEST-SITE-029 | green |
| REQ-SITE-007 | SPEC-SITE-001, SPEC-SITE-002, SPEC-SITE-003, SPEC-SITE-004 (empty-collection guards) | T-SITE-008, T-SITE-009, T-SITE-020, T-SITE-021, T-SITE-038 | `sites/src/content/guards.ts:1-48` (`assertCollectionNonEmpty`), `sites/src/pages/index.astro:1-85` (consumer fires guard), `sites/src/content/schemas.ts` | TEST-SITE-007, TEST-SITE-008, TEST-SITE-016, TEST-SITE-017, TEST-SITE-029 | green |
| REQ-SITE-008 | SPEC-SITE-007, SPEC-SITE-011 | T-SITE-004, T-SITE-005, T-SITE-006, T-SITE-007 | `sites/src/styles/global.css:1-90`, `scripts/check-sites-tokens-mirror.ts:1-83` | TEST-SITE-010, TEST-SITE-024 | green |
| REQ-SITE-009 | SPEC-SITE-010, SPEC-SITE-012 | T-SITE-001, T-SITE-031, T-SITE-032, T-SITE-044 (deferred) | `sites/astro.config.ts:9-12` (`base` from `GITHUB_PAGES_BASE`), `.github/workflows/pages.yml:57-66` (build env + upload path) | TEST-SITE-011 (deferred to live deploy), TEST-SITE-026 | partial — gate-8 deferred to release-manager |
| REQ-SITE-010 | TEST-SITE-012 + acceptance gate 2 | T-SITE-035, T-SITE-041 (verify-gate restoration) | end-to-end: `npm run verify` passes (55.7 s) | TEST-SITE-012 | green |
| REQ-SITE-011 | Module map (root `package.json`) | T-SITE-003, T-SITE-027 | `package.json` (sites:install / sites:dev / sites:build / sites:preview / snapshot scripts) | TEST-SITE-027 (manual / EC-014) | green |
| REQ-SITE-012 | SPEC-SITE-005, SPEC-SITE-009, SPEC-SITE-012 | T-SITE-027, T-SITE-028, T-SITE-031, T-SITE-032 | `scripts/snapshot.ts:1-394`, `.github/workflows/pages.yml:49-55` | TEST-SITE-018 | green |
| REQ-SITE-013 | SPEC-SITE-005, SPEC-SITE-012 | T-SITE-027, T-SITE-028 | `scripts/snapshot.ts:285-393` (five-state envelope, atomic write) | TEST-SITE-013, TEST-SITE-022 | green |
| REQ-SITE-014 | SPEC-SITE-006 | T-SITE-029, T-SITE-030, T-SITE-039 | `scripts/check-product-page.ts:1-172` | TEST-SITE-014, TEST-SITE-019, TEST-SITE-028, TEST-SITE-033 | green |
| REQ-SITE-015 | SPEC-SITE-007 | T-SITE-006, T-SITE-007 | `scripts/check-sites-tokens-mirror.ts:1-84` | TEST-SITE-015, TEST-SITE-020 | green |
| REQ-SITE-016 | Module map (`docs/sink.md` row) | T-SITE-033, T-SITE-034 | `docs/sink.md` (Astro paths added; legacy paths removed) | TEST-SITE-040 | green |
| REQ-SITE-017 | Module map (`docs/specorator-product/tech.md` row) | T-SITE-033, T-SITE-034 | `docs/specorator-product/tech.md` ("Astro static site under `sites/`") | TEST-SITE-041 | green |
| REQ-SITE-018 | ADR-0037, ADR-0038, ADR-0039 | T-SITE-033 (verification only — ADRs filed at arc42 baseline) | `docs/adr/0037-adopt-astro-for-product-page.md`, `docs/adr/0038-adopt-tailwind-v4-with-vite-plugin.md`, `docs/adr/0039-adopt-hybrid-feature-tracker-data-source.md` | TEST-SITE-042 | green |
| REQ-SITE-019 | Module map (touchpoints), acceptance gate 13 | T-SITE-035, T-SITE-037 | `scripts/check-product-page.ts:114-118`, `scripts/check-sites-tokens-mirror.ts:41-44`, `scripts/typecheck-sites-tests.ts`, `scripts/test-scripts.ts` (sites-absent branches) | TEST-SITE-019, TEST-SITE-020, TEST-SITE-043 (manual) | partial — see R-SITE-001 (diff allow-list deviation) |
| REQ-SITE-020 | SPEC-SITE-006, SPEC-SITE-007 | T-SITE-029, T-SITE-030, T-SITE-006, T-SITE-007 | `scripts/check-product-page.ts:114-118`, `scripts/check-sites-tokens-mirror.ts:41-44` | TEST-SITE-019, TEST-SITE-020 | green |
| REQ-SITE-021 | SPEC-SITE-004 step 5, SPEC-SITE-008, SPEC-SITE-009 | T-SITE-022, T-SITE-023, T-SITE-024 | `sites/src/components/LastUpdated.astro:1-44`, `sites/src/components/last-updated.ts:1-24`, `sites/src/content/loaders/snapshot-resolver.ts` | TEST-SITE-021, TEST-SITE-030, TEST-SITE-031, TEST-SITE-045 | green |
| REQ-SITE-022 | SPEC-SITE-010 (`vite.server.fs.allow` + watch config) | T-SITE-001 | `sites/astro.config.ts:28-41` | TEST-SITE-025 | partial — structural config in place; runtime SLA deferred (S3 R-SITE-005) |
| REQ-SITE-023 | Module map (`sites/tsconfig.json`), SPEC-SITE-005 | T-SITE-001, T-SITE-028, T-SITE-036 | `sites/tsconfig.json:1-9` (strict: true; noUncheckedIndexedAccess), `scripts/snapshot.ts` (TS strict-clean), `tsconfig.scripts.json`, `tsconfig.sites-tests.json` | TEST-SITE-023 | green |

**Coverage:** 23 / 23 must-priority and should-priority functional REQs mapped to Spec, Tasks, Code, and Tests. No empty cells. Two REQs marked partial (REQ-SITE-009 awaits live deploy; REQ-SITE-022 has runtime SLA gap) — both classified as accepted-gap and routed to release-manager / future test-task respectively.

## Forward chain — Non-functional requirements

| NFR | Spec | Tasks | Evidence | Tests | Status |
|---|---|---|---|---|---|
| NFR-SITE-001 | Performance budget § | T-SITE-047 (deferred) | Lighthouse run on deployed URL | TEST-SITE-037 | deferred — release-manager / sre |
| NFR-SITE-002 | Performance budget §; SPEC-SITE-004 step bundle budget | T-SITE-026, T-SITE-042 | `tests/scripts/sites-page-weight.test.ts` measured 62 KB (HTML 39 KB + CSS 25 KB + inline JS 1.2 KB); budget 200 KB | TEST-SITE-036 | green |
| NFR-SITE-003 | Design Part A §Accessibility | T-SITE-016, T-SITE-046 (deferred) | axe-core (jsdom) on built HTML: 0 violations; live-URL scan deferred | TEST-SITE-038 | green (built HTML); live deferred |
| NFR-SITE-004 | Performance budget § | T-SITE-043 | wall-clock in `tests/scripts/sites-page-weight.test.ts`: 2.1 s warm, ~5.6 s cold (budget 60 s) | TEST-SITE-034 | green |
| NFR-SITE-005 | SPEC-SITE-012, performance budget § | T-SITE-048 (deferred) | GitHub Actions job summary on live `pages.yml` run | TEST-SITE-035 | deferred — release-manager |
| NFR-SITE-006 | SPEC-SITE-006, SPEC-SITE-008 | T-SITE-011, T-SITE-029, T-SITE-030 | `scripts/check-product-page.ts:75-91` (7-day warning); `sites/src/content/loaders/snapshot-resolver.ts` | TEST-SITE-014, TEST-SITE-032 | green |
| NFR-SITE-007 | SPEC-SITE-005, SPEC-SITE-012 | T-SITE-027, T-SITE-028, T-SITE-032, T-SITE-045 (deferred live evidence) | `scripts/snapshot.ts:285-393`; `.github/workflows/pages.yml:54-55` (`continue-on-error` + token guard) | TEST-SITE-013, TEST-SITE-026 | green (automated); live deferred |
| NFR-SITE-008 | (no spec slice; design.md §Browser support) | T-SITE-039 (deferred) | No visual-regression tooling configured in scope; manual fallback documented | TEST-SITE-039 | deferred — follow-up |
| NFR-SITE-009 | SPEC-SITE-005, REQ-SITE-023 | T-SITE-001, T-SITE-036 | `tsc --noEmit -p sites/tsconfig.json` exits 0; `npm run typecheck:scripts`, `npm run typecheck:sites-tests` exit 0 | TEST-SITE-023 | green |
| NFR-SITE-010 | Acceptance gate 7 (removability) | T-SITE-035, T-SITE-041 | `npm run verify` exits 0 in 55.7 s on every commit; 22/22 verify subchecks green | TEST-SITE-012 | green |

**Coverage:** 10 / 10 NFRs mapped. 7 green, 3 deferred to live deployment (NFR-SITE-001, NFR-SITE-005, NFR-SITE-008) — release-manager owns the first two; NFR-SITE-008 visual regression is a deliberate scope cut (no tooling in this PR).

## Reverse coverage check

### Orphan tests (tests without a REQ/NFR ID)

— none. Every test in `tests/scripts/sites-*.test.ts` and `tests/scripts/check-*.test.ts` traces to ≥ 1 REQ-SITE or NFR-SITE via the spec.md TEST-SITE table.

### Orphan tasks (tasks without a REQ/SPEC ID)

— none. All 50 T-SITE tasks (T-SITE-001..050) carry a `Satisfies:` field pointing at REQ-SITE-* or SPEC-SITE-* IDs. T-SITE-042..050 are qa / sre / human / acceptance-gate tasks that satisfy the gates listed in spec.md §Acceptance gates.

### Orphan ADRs

— none. ADR-0037 / ADR-0038 / ADR-0039 are filed in this PR per REQ-SITE-018 and trace into the design via Part B / Part C and into the spec via SPEC-SITE-004 / SPEC-SITE-011. The pre-existing ADR-0018 was edited (token-mirror clause superseded by ADR-0038's import-reference mechanism per implementation-log) — `docs/adr/README.md` updates the index accordingly.

### Orphan code (modules without an upstream task)

— none. Each module in `sites/src/`, the rewritten `scripts/*.ts`, and the updated `pages.yml` traces to a `T-SITE-NNN` task in the implementation log. Three new infrastructure files were added during T-SITE-034 / T-SITE-035 to make the verify-gate pass and the removability lever work end-to-end:

- `scripts/typecheck-sites-tests.ts` — sites-absent skip wrapper (T-SITE-035 batch).
- `tsconfig.sites-tests.json` — separated typecheck root for sites-coupled test files (T-SITE-035 batch).
- `tests/scripts/helpers/sites-build-fixture.ts` — shared helper for the three vitest files that each spawn an Astro build, plus a Windows EPERM-rename mutex.

These are coupled to `sites/` and removed alongside it under the removability lever; they are not separate touchpoints. See R-SITE-001 in `review.md` for the diff allow-list discussion.

## Edge case → test mapping

| EC | Test | Status |
|---|---|---|
| EC-001 | TEST-SITE-007 | green |
| EC-002 | TEST-SITE-008 | green |
| EC-003 | TEST-SITE-014, TEST-SITE-021 | green |
| EC-004 | TEST-SITE-005 | green |
| EC-005 | TEST-SITE-009 | green |
| EC-006 | TEST-SITE-013 (rate-limit case) | green |
| EC-007 | TEST-SITE-022 | green |
| EC-008 | TEST-SITE-013, TEST-SITE-026 | green (automated); live deferred |
| EC-009 | TEST-SITE-024 | green |
| EC-010 | TEST-SITE-006 (status required, schema-skip) | green |
| EC-011 | TEST-SITE-016 (`detectGlossarySlugCollisions`) | green |
| EC-012 | TEST-SITE-017 | green |
| EC-013 | TEST-SITE-026 | green |
| EC-014 | TEST-SITE-027 | green (manual / documented in `sites/README.md`) |
| EC-015 | TEST-SITE-028 (asset existence in `check:product-page`) | green |
| EC-016 | TEST-SITE-019, TEST-SITE-020 | green |
| EC-017 | TEST-SITE-029 (dup-id non-blocking warning) | green |
| EC-018 | TEST-SITE-030 (snapshot present, empty issues[]) | green |
| EC-019 | TEST-SITE-031 (locale invariance) | green |
| EC-020 | TEST-SITE-032 (DST-boundary freshness) | green |

20 / 20 edge cases covered.

## Coverage summary

| Bucket | Total | Covered | % |
|---|---|---|---|
| Functional REQs (must) | 21 | 21 | 100% |
| Functional REQs (should) | 2 | 2 | 100% |
| NFRs | 10 | 10 (7 green + 3 deferred-by-design) | 100% |
| Edge cases (EC-001..020) | 20 | 20 | 100% |
| Acceptance gates | 13 | 9 green + 4 deferred to release-manager | 100% mapped |
| ADRs | 3 (0037, 0038, 0039) | 3 filed with `status: accepted` | 100% |

## Open items blocking review

— none. The four conditions in `review.md` are post-merge / post-deploy prerequisites for `/spec:release`, not unmapped review-stage items.

---

## Quality gate

- [x] Every REQ row has all downstream cells filled or marked as accepted gap (deferred items annotated with owner + procedure).
- [x] No orphan tests / tasks / ADRs / code.
- [x] Every NFR mapped to spec / tasks / evidence / test.
- [x] Edge cases EC-001..020 enumerated and mapped to TEST-SITE-NNN.
- [x] Coverage summary meets the bar set in `docs/quality-framework.md`.
- [x] Stage 7 implementation deviations from spec are logged in `implementation-log.md` with reasons (R-SITE-002, R-SITE-003, R-SITE-004 record them in `review.md`).
- [x] No must-priority REQ is unmapped.
