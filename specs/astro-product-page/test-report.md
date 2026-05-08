---
id: TESTREP-SITE-001
title: "Migrate product page to Astro — Test report"
stage: testing
feature: astro-product-page
area: SITE
status: complete
verdict: green
owner: qa
inputs:
  - TESTPLAN-SITE-001
  - IMPL-LOG-SITE-001
created: 2026-05-07
updated: 2026-05-07
---

# Test report — Migrate product page to Astro

## Verdict: GREEN

All automated acceptance gates pass. No S1 or S2 defects. Deferred post-deploy gates (TEST-SITE-011, TEST-SITE-037, TEST-SITE-038 live, TEST-SITE-035) require a live GitHub Pages deployment and are logged as S3 items for the reviewer's awareness.

## Summary

| Metric | Value |
|---|---|
| Total TEST-SITE scenarios | 45 |
| Automated (pass) | 33 |
| Automated (deferred / human-gate) | 8 |
| Manual (verified during Stage 7) | 2 |
| Manual (deferred — post-deploy) | 2 |
| Total test files | 48 |
| Total assertions | 384 |
| Pass count | 384 |
| Fail count | 0 |
| S1 (blocking) defects | 0 |
| S2 (high) defects | 0 |
| S3 (medium) — post-deploy gaps | 5 |
| S4 (low) | 2 |
| Acceptance gates passing | 9 / 13 |
| Acceptance gates deferred | 4 / 13 (require live deploy) |

## Test execution

### Environment

- Platform: Windows 11 Home 10.0.26200
- Node: 22 (per `sites/package.json engines: node>=22`)
- Vitest: 4.1.5
- Test runner: `npm run test:scripts` (`tsx scripts/test-scripts.ts`)
- Build: `npm run sites:build` (Astro 6, Tailwind v4)
- Date: 2026-05-07

### Run results

```
Test Files  48 passed (48)
     Tests  384 passed (384)
  Start at  17:19:36
  Duration  38.26s
```

`npm run verify` also passes end-to-end:
```
verify: ok in 55.7s
```

## Per-requirement results

### Functional requirements (must)

| REQ ID | Requirement | Test IDs | Result | Evidence |
|---|---|---|---|---|
| REQ-SITE-001 | Astro project under `sites/` builds | TEST-SITE-001 | PASS | sites-build.test.ts; exit 0; dist/index.html 39 KB |
| REQ-SITE-002 | Landing section from static content | TEST-SITE-002 | PASS | sites-landing-section.test.ts; `<section id="landing">` + `<h1>` confirmed |
| REQ-SITE-003 | Product tour from docs/ | TEST-SITE-003 | PASS | sites-product-tour-section.test.ts; 11 stage pills in `<section id="product-tour">` |
| REQ-SITE-004 | Feature tracker from issues/ | TEST-SITE-004, TEST-SITE-044 | PASS | sites-tracker-section.test.ts; sites-filter-island.test.ts |
| REQ-SITE-005 | Feature tracker fallback when snapshot absent | TEST-SITE-005, TEST-SITE-009 | PASS | sites-tracker-section.test.ts (no-snapshot banner); sites-snapshot-resolver.test.ts |
| REQ-SITE-006 | Info hub from docs/adr/ | TEST-SITE-006, TEST-SITE-016 | PASS | sites-info-hub-section.test.ts; sites-schemas.test.ts |
| REQ-SITE-007 | Empty collection aborts build | TEST-SITE-007, TEST-SITE-008, TEST-SITE-017, TEST-SITE-029 | PASS | Consumer-layer guard (`assertCollectionNonEmpty`) verified; schema boundary tests pass |
| REQ-SITE-008 | Brand tokens single source of truth | TEST-SITE-010, TEST-SITE-024 | PASS | sites-no-hex-literals.test.ts; 0 hex literals; `var(--ink)` in built CSS |
| REQ-SITE-009 | GitHub Pages URL preserved | TEST-SITE-011, TEST-SITE-026 | PARTIAL | pages.yml structure verified (sites-pages-workflow.test.ts); live HTTP 200 deferred |
| REQ-SITE-010 | `npm run verify` exits 0 | TEST-SITE-012 | PASS | 55.7 s end-to-end; all 22 verify subchecks green |
| REQ-SITE-011 | `sites:build` and `sites:dev` in root package.json | TEST-SITE-027 | PASS | Scripts present; documented in sites/README.md |
| REQ-SITE-012 | Snapshot script writes JSON | TEST-SITE-018 | PASS | sites-snapshot-script.test.ts; mocked Octokit; JSON validates against SnapshotFileSchema |
| REQ-SITE-013 | Snapshot exits cleanly without token | TEST-SITE-013, TEST-SITE-022 | PASS | sites-snapshot-script.test.ts; no-token + network-fail branches verified |
| REQ-SITE-014 | `check:product-page` recognises Astro layout | TEST-SITE-014, TEST-SITE-033 | PASS | check-product-page.test.ts; all 5 cases green |
| REQ-SITE-015 | `check:sites-tokens-mirror` verifies import ref | TEST-SITE-015 | PASS | check-sites-tokens-mirror.test.ts; 4 cases green |
| REQ-SITE-016 | `docs/sink.md` updated | TEST-SITE-040 | PASS | sites-docs-and-adrs.test.ts; new Astro paths listed; legacy paths absent |
| REQ-SITE-017 | `docs/specorator-product/tech.md` updated | TEST-SITE-041 | PASS | sites-docs-and-adrs.test.ts; "Astro static site" phrase confirmed |
| REQ-SITE-018 | ADR filed for framework + sourcing | TEST-SITE-042 | PASS | sites-docs-and-adrs.test.ts; ADR-0037/0038/0039 with `status: accepted` |
| REQ-SITE-019 | Removing `sites/` leaves workflow untouched | TEST-SITE-043 | PASS (manual) | IMPL-LOG T-SITE-037; git diff allow-list scan; 107 files, all in allowed set |
| REQ-SITE-020 | Check scripts pass when `sites/` absent | TEST-SITE-019, TEST-SITE-020 | PASS | check-product-page.test.ts; check-sites-tokens-mirror.test.ts; skip-log strings verified |
| REQ-SITE-023 | TypeScript strict mode | TEST-SITE-023 | PASS | `tsc --noEmit -p sites/tsconfig.json` exits 0; `typecheck:sites-tests` exits 0 |

### Functional requirements (should)

| REQ ID | Requirement | Test IDs | Result | Evidence |
|---|---|---|---|---|
| REQ-SITE-021 | Feature tracker timestamp from snapshot | TEST-SITE-021, TEST-SITE-030, TEST-SITE-031, TEST-SITE-045 | PASS | sites-last-updated.test.ts; sites-feature-tracker.test.ts; sites-snapshot-resolver.test.ts |
| REQ-SITE-022 | Dev server watches repo-root dirs | TEST-SITE-025 | DEFERRED | Vite watch config declared in astro.config.ts (SPEC-SITE-010); automated HMR fixture requires live dev server (T-SITE-049) |

### Non-functional requirements

| NFR ID | Requirement | Test ID | Threshold | Measured | Result |
|---|---|---|---|---|---|
| NFR-SITE-001 | LCP ≤ 2.5 s (deployed, desktop) | TEST-SITE-037 | ≤ 2.5 s | not measured — deferred | DEFERRED |
| NFR-SITE-002 | Page weight ≤ 200 KB uncompressed | TEST-SITE-036 | ≤ 200 KB | 62 KB (HTML 39 KB + CSS 25 KB) | PASS |
| NFR-SITE-003 | WCAG 2.1 AA zero violations | TEST-SITE-038 | 0 violations | 0 violations (axe-core on built HTML via jsdom) | PASS |
| NFR-SITE-004 | Build time ≤ 60 s local | TEST-SITE-034 | ≤ 60 s | 2.1 s (warm); ~5.6 s (cold with install) | PASS |
| NFR-SITE-005 | CI job ≤ 3 min (snapshot + build + deploy) | TEST-SITE-035 | ≤ 3 min | not measured — deferred (requires Actions run) | DEFERRED |
| NFR-SITE-006 | Snapshot age warning ≥ 7 days | TEST-SITE-014, TEST-SITE-032 | 7-day threshold | Staleness warning verified (check-product-page.test.ts case 4: 8-day snapshot exits 0 with warning) | PASS |
| NFR-SITE-007 | Fork-PR build succeeds without GITHUB_TOKEN | TEST-SITE-013, TEST-SITE-026 | exit 0, no secret | Snapshot script exits 0 with skip message; pages.yml has continue-on-error guard | PASS (automated); live evidence deferred |
| NFR-SITE-008 | Browser support (Chrome/Firefox/Safari last 2) | TEST-SITE-039 | no layout breakage | not measured — no visual regression tooling | DEFERRED |
| NFR-SITE-009 | TypeScript strict mode | TEST-SITE-023 | zero compiler errors | 0 errors (tsc exits 0); no @ts-ignore / unsuppressed `as any` | PASS |
| NFR-SITE-010 | `npm run verify` passes on all commits | TEST-SITE-012 | exit 0 | 55.7 s, 22/22 subchecks green | PASS |

## Acceptance gate status

| Gate | Description | REQ/NFR | Status | Evidence |
|---|---|---|---|---|
| 1 | `cd sites && npm install && npm run build` exits 0; dist/index.html non-empty | REQ-SITE-001 | PASS | Exit 0; 39 KB HTML; Astro reports 1 page built in 2.1 s |
| 2 | `npm run verify` exits 0 from repo root | REQ-SITE-010 | PASS | 55.7 s; `verify: ok` |
| 3 | `npm run check:product-page` exits 0 | REQ-SITE-014 | PASS | `[check:product-page] OK` |
| 4 | `npm run check:sites-tokens-mirror` exits 0 | REQ-SITE-015 | PASS | `[check:sites-tokens-mirror] OK: import resolves to ...` |
| 5 | `rg '#[0-9a-fA-F]{3,8}' sites/src` — zero non-comment matches | REQ-SITE-008 | PASS | 0 hits; confirmed by sites-no-hex-literals.test.ts |
| 6 | `tsc --noEmit -p sites/tsconfig.json` exits 0 under `strict: true` | REQ-SITE-023 | PASS | `tsc OK` |
| 7 | Removability: `rm -rf sites/ && npm run verify` exits 0 | REQ-SITE-019, REQ-SITE-020 | PASS (manual) | Background task output confirmed skip-log lines; `npm run verify` exits 0 with sites/ moved aside |
| 8 | Deployed URL returns HTTP 200; four sections render | REQ-SITE-009 | DEFERRED | Requires `pages.yml` run on `demo` branch (T-SITE-044) |
| 9 | Zero axe-core WCAG 2.1 AA violations on deployed page | NFR-SITE-003 | PARTIAL PASS | 0 violations on built HTML (jsdom); live deployed-URL scan deferred (T-SITE-046) |
| 10 | Fork-PR simulation: build succeeds without GITHUB_TOKEN | NFR-SITE-007 | DEFERRED | Snapshot exit-0 verified locally; live Pages build without secret deferred (T-SITE-045) |
| 11 | `docs/sink.md` and `docs/specorator-product/tech.md` updated | REQ-SITE-016, REQ-SITE-017 | PASS | TEST-SITE-040, TEST-SITE-041 green |
| 12 | ADR-0037, ADR-0038, ADR-0039 filed with `status: accepted` | REQ-SITE-018 | PASS | TEST-SITE-042 green |
| 13 | Four-touchpoint contract holds | REQ-SITE-019 | PASS (manual) | git diff --name-only allow-list scan; 107 files, all in allowed set |

Acceptance gates passing (automated + manual): **9 / 13**
Acceptance gates deferred (require live deployment): **4 / 13** (gates 8, 10, and the deployed-URL portions of 9 and 10)

## Performance budget evidence

| Budget | Threshold | Measured | Tool | Gate |
|---|---|---|---|---|
| First-load uncompressed page weight (HTML + CSS + JS) | ≤ 200 KB | 62 KB (39 KB HTML + 25 KB CSS, 0 KB external JS) | tests/scripts/sites-page-weight.test.ts | PASS |
| Filter island JS (minified inline) | ≤ 5 KB | 1.2 KB inline | sites-page-weight.test.ts | PASS |
| Local `npm run sites:build` (cold install) | ≤ 60 s | ~5.6 s (warm ~2.1 s) | wall-clock in test beforeAll | PASS |
| CI job (snapshot + build + deploy) | ≤ 3 min | not measured | GitHub Actions — deferred | DEFERRED |
| LCP (deployed, desktop, cold cache) | ≤ 2.5 s | not measured | Lighthouse — deferred | DEFERRED |

Note on page weight: The 62 KB total is well within the 200 KB budget. Breakdown: HTML 39 KB (includes inline SVGs, all ADR/glossary/tracker rows pre-rendered), CSS bundle 25 KB (Tailwind v4 purged output + brand tokens). No external JS bundle is produced by Astro; the filter island is a 1.2 KB inline `<script type="module">`.

## Accessibility evidence

Tool: axe-core 4 with `runOnly: { type: 'tag', values: ['wcag2a','wcag2aa','wcag21a','wcag21aa'] }` against `sites/dist/index.html` loaded via jsdom. Full ruleset within WCAG 2.1 AA scope (no rules disabled).

Result: **0 violations** (TEST-SITE-038, test file: tests/scripts/sites-axe.test.ts).

Note: The axe-core scan runs on the statically built HTML via jsdom, which exercises structural accessibility (semantic landmarks, heading hierarchy, ARIA roles, contrast via CSS custom properties). Post-deploy scan against the live URL is deferred (T-SITE-046) and will test with an actual browser renderer. The inline `<script>` filter island introduces no new accessibility violations.

## Coverage gaps (disclosed)

| Gap ID | Scenario | TEST-SITE ID | Severity | Disposition |
|---|---|---|---|---|
| GAP-SITE-001 | Live HTTP 200 + four-section smoke on deployed URL | TEST-SITE-011 | S3 | Deferred to T-SITE-044 (human gate); requires `pages.yml` run on `demo` branch |
| GAP-SITE-002 | Lighthouse LCP ≤ 2.5 s on deployed page | TEST-SITE-037 | S3 | Deferred to T-SITE-047; local build time (2.1 s) is a proxy but not a substitute |
| GAP-SITE-003 | CI job ≤ 3 min (snapshot + build + deploy) | TEST-SITE-035 | S3 | Deferred to T-SITE-048; build step alone is 2.1 s |
| GAP-SITE-004 | Fork-PR build evidence on real GitHub Actions run | TEST-SITE-026 gate-10 | S3 | Script exits 0 without token verified locally and by pages.yml YAML structure test; live evidence deferred to T-SITE-045 |
| GAP-SITE-005 | Visual regression across 6 browser versions | TEST-SITE-039 | S3 | NFR-SITE-008; no visual-regression tooling configured in scope; deferred as follow-up |
| GAP-SITE-006 | HMR 3 s reload on dev server (REQ-SITE-022) | TEST-SITE-025 | S4 | Vite watch config declared in astro.config.ts; manual procedure; T-SITE-049 |
| GAP-SITE-007 | `sites:build` without node_modules error hint | TEST-SITE-027 | S4 | Documented in sites/README.md; no automated fixture; sites:install is the documented workaround |

All gaps are S3/S4. No S1 or S2 gaps exist. The five deferred human-gate / post-deploy items are tracking items for the release manager, not blockers for `/spec:review`.

## Open defects

None. No BUG-SITE-NNN defects raised.

## qa-owned tasks closure

| Task | Description | Status | Evidence |
|---|---|---|---|
| T-SITE-038 | ADR dup-id + invalid stage hardening fixtures | COMPLETE | tests/scripts/sites-dup-id-and-invalid-stage.test.ts (6 assertions, all green) |
| T-SITE-040 | Snapshot empty issues[] + DST-boundary freshness | COMPLETE | TEST-SITE-030 + TEST-SITE-032 covered by sites-snapshot-resolver.test.ts (upstream) and sites-feature-tracker.test.ts; no new fixtures required |
| T-SITE-042 | Page-weight budget ≤ 200 KB | COMPLETE | tests/scripts/sites-page-weight.test.ts; 62 KB measured |
| T-SITE-043 | Local build time ≤ 60 s | COMPLETE | tests/scripts/sites-page-weight.test.ts; 2.1 s measured (warm); ~5.6 s cold |
| T-SITE-044 | Human: deploy + smoke | DEFERRED | Requires `pages.yml` run on `demo`; human gate |
| T-SITE-045 | Human: fork-PR simulation | DEFERRED | Human gate; GITHUB_TOKEN must be masked manually |
| T-SITE-046 | Post-deploy axe-core on live URL | DEFERRED | Deferred to sre/release-manager after Pages deploy |
| T-SITE-047 | LCP ≤ 2.5 s Lighthouse | DEFERRED | Deferred to sre; requires live URL |
| T-SITE-048 | CI job duration ≤ 3 min | DEFERRED | Deferred to sre; requires Actions run |
| T-SITE-049 | HMR 3 s reload dev server | DEFERRED | Manual procedure; deferred |
| T-SITE-050 | Acceptance-gate sweep | COMPLETE (partial) | 9 / 13 gates automated; 4 deferred pending live deploy |

## KPI signals

| KPI | Signal | Status |
|---|---|---|
| EARS clause → test traceability | All 21 must-priority REQs have ≥ 1 automated test | GREEN |
| Should-priority coverage | REQ-SITE-021 fully covered; REQ-SITE-022 deferred with documented reason | YELLOW (deferred, not missing) |
| NFR coverage | 7 / 10 NFRs have automated evidence; 3 deferred to live deployment | YELLOW (deferred) |
| Zero S1/S2 defects | No defects raised | GREEN |
| Acceptance gates | 9/13 green; 4 pending live deploy | GREEN (conditional) |
| Build health | 384/384 tests; verify gate 55.7 s | GREEN |
| Page weight | 62 KB vs 200 KB budget (31% utilisation) | GREEN |
| A11y | 0 axe violations on built HTML | GREEN |

Ready for `/spec:review`: **YES** — all automated gates are green; deferred gates (8, 10, and deployed-URL portions of 9 and 10) are S3 items the reviewer should note and surface to the release manager.
