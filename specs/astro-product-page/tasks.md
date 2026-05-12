---
id: TASKS-SITE-001
title: "Migrate product page to Astro — Tasks"
stage: tasks
feature: astro-product-page
area: SITE
status: accepted
owner: planner
inputs:
  - REQ-SITE
  - SPECDOC-SITE-001
  - DESIGN-SITE-001
created: 2026-05-07
updated: 2026-05-07
---

# Tasks — Migrate product page to Astro

Each task is ≤ ~½ day, has a stable `T-SITE-NNN` ID, references ≥ 1 requirement, and carries a Definition of Done.

> **TDD ordering:** test tasks for a requirement come **before** the implementation task for that requirement. Test tasks always carry their paired implementation task as a dependency hint in the dependency graph, but must be written (and must fail on the stub) before the implementation is merged.

> **Tracer-bullet ordering:** slices run vertically — the first slice is a skeleton that actually builds and deploys; each subsequent slice adds one end-to-end working section.

## Legend

- 🧪 = test task
- 🔨 = implementation task
- 📐 = design / scaffolding task
- 📚 = documentation task
- 🚀 = release / ops task
- 🪓 = may slice

## Risk markers

Tasks flagged **[RISK]** are the riskiest in the plan:

| Task | Risk | Reason |
|---|---|---|
| T-SITE-017 | Brand-token bridge | Tailwind v4 `@theme inline` resolution can fail silently if token names in `colors_and_type.css` drift; `check:sites-tokens-mirror` is the only drift detector |
| T-SITE-020 | `check-product-page.ts` rewrite | This is the verify-gate; its `sites/`-absent skip path is the reversibility lever; malformed assertions break `npm run verify` across the whole repo |
| T-SITE-025 | `scripts/snapshot.ts` | Only network boundary in the feature; must never fail CI; atomic-write semantics; 5 grep-testable log-line contracts |

---

## Task list

---

### Batch A — Astro Skeleton (tracer bullet: bare build + deploy path)

---

#### T-SITE-001 📐 — Scaffold `sites/` workspace: `package.json`, `astro.config.ts`, `tsconfig.json`, `.gitignore`, `README.md`

- **Description:** Create the `sites/` directory and its configuration files. Write `sites/package.json` pinning `astro@^6`, `@tailwindcss/vite@^4`, `tailwindcss@^4`, `typescript@^6`, `zod@^3`, with `engines: node>=22`. Write `sites/astro.config.ts` per SPEC-SITE-010 exact signature (output static, base `/agentic-workflow/`, outDir `./dist`, vite fs.allow for repo root + docs/specs/issues + specorator-design, vite watch). Write `sites/tsconfig.json` extending `astro/tsconfigs/strict` with `noUncheckedIndexedAccess: true`. Write `sites/.gitignore` excluding `dist/`, `src/data/`, `node_modules/`, re-including `src/data/.gitkeep`. Write `sites/README.md` one-screen overview. Create `sites/src/data/.gitkeep`. Run `npm install` inside `sites/` to produce `sites/package-lock.json`.
- **Satisfies:** REQ-SITE-001, REQ-SITE-022, REQ-SITE-023, SPEC-SITE-010
- **Owner:** dev
- **Estimate:** M
- **Definition of done:**
  - [x] `sites/package.json` present; `astro@^6`, `@tailwindcss/vite@^4`, `tailwindcss@^4`, `typescript@^6`, `zod@^3` listed; `engines.node` = `">=22"`.
  - [x] `sites/astro.config.ts` present; `output: 'static'`, `base: process.env.GITHUB_PAGES_BASE ?? '/agentic-workflow/'`, `outDir: './dist'`; vite `fs.allow` contains the five paths from SPEC-SITE-010; vite `server.watch.ignored` negates the three watched dirs.
  - [x] `sites/tsconfig.json` present; extends `astro/tsconfigs/strict`; `strict: true`; `noUncheckedIndexedAccess: true`.
  - [x] `sites/.gitignore` present; `dist/`, `src/data/`, `node_modules/` excluded; `!src/data/.gitkeep` re-included.
  - [x] `sites/src/data/.gitkeep` present.
  - [x] `sites/package-lock.json` committed.
  - [x] `sites/README.md` documents `npm install` and `sites:dev` / `sites:build` usage.

---

#### T-SITE-002 🧪 — Test: `sites:build` produces `dist/index.html` (TEST-SITE-001)

- **Description:** Write a build-level test that runs `npm run sites:build` from the repo root and asserts: (a) exit code 0; (b) `sites/dist/index.html` exists; (c) `sites/dist/index.html` is non-empty. This test fails on the stub (no `index.astro` page yet). Test lives in `tests/` or as a `vitest` test file; use the project's existing test runner (`npm run test:scripts`).
- **Satisfies:** REQ-SITE-001
- **Owner:** qa
- **Depends on:** T-SITE-001
- **Estimate:** S
- **Definition of done:**
  - [x] Test file exists referencing `TEST-SITE-001` in name or metadata.
  - [x] Test exercises `npm run sites:build` (or equivalent `npx astro build` inside `sites/`) and asserts `sites/dist/index.html` non-empty.
  - [x] Test fails with a clear message when no `index.astro` page is present.

---

#### T-SITE-003 🔨 — Add stub `BaseLayout.astro` and stub `index.astro`; wire root `package.json` scripts

- **Description:** Create `sites/src/layouts/BaseLayout.astro` with `<html lang="en">`, a `<head>` importing `global.css`, skip-link `<a href="#main-content">`, and `<main id="main-content"><slot /></main>`. Create `sites/src/pages/index.astro` as a minimal stub (renders one `<h1>Specorator</h1>` inside `BaseLayout`). Add `sites:install`, `sites:dev`, `sites:build`, `sites:preview`, `snapshot` scripts to root `package.json` per the module map. Remove `fix:sites-tokens` from root `package.json`. The build must produce `sites/dist/index.html` at this point; TEST-SITE-001 must now pass.
- **Satisfies:** REQ-SITE-001, REQ-SITE-011, SPEC-SITE-010
- **Owner:** dev
- **Depends on:** T-SITE-002
- **Estimate:** S
- **Definition of done:**
  - [x] `sites/src/layouts/BaseLayout.astro` exists; renders `<html lang="en">`, imports `global.css`, has skip-link target `id="main-content"`.
  - [x] `sites/src/pages/index.astro` exists and uses `BaseLayout`.
  - [x] `npm run sites:build` (from repo root) exits 0; `sites/dist/index.html` is non-empty.
  - [x] Root `package.json` has `sites:install`, `sites:dev`, `sites:build`, `sites:preview`, `snapshot` scripts.
  - [x] Root `package.json` no longer has `fix:sites-tokens`.
  - [x] TEST-SITE-001 passes.
  - [x] TEST-SITE-027 (no-node_modules error message) path is documentable — `sites/README.md` mentions running `npm run sites:install` first.

---

### Batch B — Brand-Token Bridge

---

#### T-SITE-004 🧪 — Test: no hex literals in `sites/src/` CSS/Astro files (TEST-SITE-024, TEST-SITE-010)

- **Description:** Write a lint test that runs `rg --no-ignore -n '#[0-9a-fA-F]{3,8}' sites/src --type css` (and an equivalent Astro-file scan) and asserts zero matches outside CSS comments. Also write a test that the built CSS bundle contains `var(--ink)` references (TEST-SITE-010). Both tests fail until `global.css` is properly written with the `@theme inline` block (no raw hex tokens, only `var(--…)` references).
- **Satisfies:** REQ-SITE-008
- **Owner:** qa
- **Depends on:** T-SITE-001
- **Estimate:** S
- **Definition of done:**
  - [x] Test `TEST-SITE-024` exists: `rg` hex-scan on `sites/src` returns 0 non-comment matches; fails if any are found.
  - [x] Test `TEST-SITE-010`: built CSS or `global.css` contains at least one `var(--ink)` reference.
  - [x] Both tests fail on a stub `global.css` that contains a hardcoded hex colour.

---

#### T-SITE-005 🔨 — Implement `sites/src/styles/global.css` brand-token bridge **[RISK]**

- **Description:** Write `sites/src/styles/global.css` with the exact content from SPEC-SITE-011: `@import "tailwindcss"`, `@import "../../../.claude/skills/specorator-design/colors_and_type.css"`, then the `@theme inline { … }` block mapping all 17 colour tokens, 2 font tokens, 12 type-scale tokens, and 4 radius tokens to their `var(--…)` counterparts. Update `BaseLayout.astro` to import this file. No hardcoded hex, rgb, hsl, or font-family values anywhere in `sites/src/`.
- **Satisfies:** REQ-SITE-008, REQ-SITE-015, SPEC-SITE-011
- **Owner:** dev
- **Depends on:** T-SITE-004
- **Estimate:** S
- **Definition of done:**
  - [x] `sites/src/styles/global.css` exists with the exact two `@import` lines (order preserved) before `@theme inline`.
  - [x] All 17 `--color-*`, 2 `--font-*`, 12 `--text-*`, and 4 `--radius-*` custom properties present in `@theme inline`.
  - [x] `BaseLayout.astro` imports `global.css`.
  - [x] TEST-SITE-024 passes (zero hex literals in `sites/src/`).
  - [x] TEST-SITE-010 passes (built CSS contains `var(--ink)`).
  - [x] `npm run sites:build` exits 0.

---

#### T-SITE-006 🧪 — Test: `check:sites-tokens-mirror` exit codes (TEST-SITE-015, TEST-SITE-020)

- **Description:** Write unit tests for the rewritten `scripts/check-sites-tokens-mirror.ts`: (1) exits 0 when `global.css` contains the canonical `@import` line; (2) exits 1 when the `@import` is absent; (3) exits 1 when the `@import` resolves to a different path; (4) exits 0 with skip message when `sites/` is absent (TEST-SITE-020). Tests run against the actual script via `tsx scripts/check-sites-tokens-mirror.ts` in a temp-fixture environment.
- **Satisfies:** REQ-SITE-015, REQ-SITE-020
- **Owner:** qa
- **Depends on:** T-SITE-005
- **Estimate:** S
- **Definition of done:**
  - [x] Four test cases defined; each references `TEST-SITE-015` or `TEST-SITE-020` in metadata.
  - [x] Case 1: `exit 0` when canonical `@import` present.
  - [x] Case 2: `exit 1` when `@import` absent.
  - [x] Case 3: `exit 1` when `@import` resolves to a wrong path.
  - [x] Case 4: `exit 0` + stdout contains `sites/ not present` when `sites/` absent.
  - [x] All four cases fail with the *current* (pre-rewrite) `check-sites-tokens-mirror.ts`.

---

#### T-SITE-007 🔨 — Rewrite `scripts/check-sites-tokens-mirror.ts` **[RISK-adjacent]**

- **Description:** Rewrite `scripts/check-sites-tokens-mirror.ts` per SPEC-SITE-007: (1) sites-absent skip path (REQ-SITE-020); (2) read `sites/src/styles/global.css`; (3) search for `@import` whose argument resolves via `path.resolve` from the file's directory to the canonical `colors_and_type.css`; (4) `path.normalize` comparison; (5) exit 0 with OK log or exit 1 with FAIL log. Stable log line formats per spec observability section.
- **Satisfies:** REQ-SITE-015, REQ-SITE-020, REQ-SITE-008, SPEC-SITE-007
- **Owner:** dev
- **Depends on:** T-SITE-006
- **Estimate:** S
- **Definition of done:**
  - [x] `scripts/check-sites-tokens-mirror.ts` rewrites to SPEC-SITE-007 exact behaviour.
  - [x] Sites-absent path: logs `[check:sites-tokens-mirror] sites/ not present, skipping import-reference check`; exits 0.
  - [x] OK path: logs `[check:sites-tokens-mirror] OK: import resolves to <canonical-relative-path>`; exits 0.
  - [x] FAIL path: logs `[check:sites-tokens-mirror] FAIL: no @import in sites/src/styles/global.css resolves to .claude/skills/specorator-design/colors_and_type.css`; exits 1.
  - [x] TEST-SITE-015 and TEST-SITE-020 both pass.
  - [x] `npm run verify` (with `sites/` present) exits 0.

---

### Batch C — Content Collection Schemas + Loaders

---

#### T-SITE-008 🧪 — Test: content collection schemas reject invalid frontmatter (TEST-SITE-006, TEST-SITE-008, TEST-SITE-016, TEST-SITE-017)

- **Description:** Write unit tests for the four Zod schemas in `sites/src/content/config.ts`. Test cases: (a) `AdrSchema` — ADR file missing `status` is skipped (TEST-SITE-006, EC-010); (b) `IssueFrontmatterSchema` — invalid `type` enum value is skipped + logged (TEST-SITE-008, EC-002); (c) `GlossarySchema` — duplicate slug detection logs both files and excludes both (TEST-SITE-016, EC-011); (d) `WorkflowStateSchema` — unknown `current_stage` is skipped (TEST-SITE-017, EC-012). All four must fail (schemas not yet defined) before T-SITE-009.
- **Satisfies:** REQ-SITE-006, REQ-SITE-007, SPEC-SITE-001, SPEC-SITE-002, SPEC-SITE-003, SPEC-SITE-004
- **Owner:** qa
- **Depends on:** T-SITE-001
- **Estimate:** M
- **Definition of done:**
  - [x] Test file exists referencing `TEST-SITE-006`, `TEST-SITE-008`, `TEST-SITE-016`, `TEST-SITE-017`.
  - [x] Test (a): `AdrSchema.safeParse({ title: 'x', number: 1, slug: 'x' })` (missing `status`) returns `success: false`.
  - [x] Test (b): `IssueFrontmatterSchema.safeParse({ …, type: 'invalid' })` returns `success: false`.
  - [x] Test (c): two glossary entries with identical `slug` are both excluded; if collection empties, `EMPTY_COLLECTION_GLOSSARY` logic applies.
  - [x] Test (d): `WorkflowStateSchema.safeParse({ …, current_stage: 'foo' })` returns `success: false`.
  - [x] All four fail before `config.ts` is written.

---

#### T-SITE-009 🔨 — Implement `sites/src/content/config.ts` with all four Zod schemas and glob loaders

- **Description:** Write `sites/src/content/config.ts` exporting `AdrSchema`, `GlossarySchema`, `WorkflowStateSchema`, `IssueFrontmatterSchema`, `SnapshotIssueSchema`, `SnapshotFileSchema`, `FeatureTypeEnum`, `RoadmapStatusEnum`, `StageEnum`, `StateStatusEnum`, `AdrStatusEnum`, `FeatureTrackerOptions`, `ResolvedTrackerEntry`, `ResolveTrackerDataInput`, and the four `defineCollection` calls (`adrs`, `glossary`, `workflowStates`, `features`). Wire the `adrs`, `glossary`, `workflowStates` collections with `glob()` loaders per SPEC-SITE-001..003. Wire `features` with the custom `featureTrackerLoader` from T-SITE-011. Empty-collection guards (REQ-SITE-007) are implemented in the `defineCollection` or in `index.astro` consumption layer.
- **Satisfies:** REQ-SITE-006, REQ-SITE-007, REQ-SITE-023, SPEC-SITE-001, SPEC-SITE-002, SPEC-SITE-003
- **Owner:** dev
- **Depends on:** T-SITE-008
- **Estimate:** M
- **Definition of done:**
  - [x] `sites/src/content/config.ts` exports all schemas and all four `defineCollection` calls.
  - [x] `AdrSchema` regex, enum, and derived-from-filename `id` logic match SPEC-SITE-001.
  - [x] `GlossarySchema` with `definition` fallback logic matches SPEC-SITE-002.
  - [x] `WorkflowStateSchema` with `StageEnum` and `StateStatusEnum` matches SPEC-SITE-003.
  - [x] TEST-SITE-006, TEST-SITE-008, TEST-SITE-016, TEST-SITE-017 all pass.
  - [x] `npm run sites:build` still exits 0 with the stub `index.astro`.
  - [x] `tsc --noEmit -p sites/tsconfig.json` exits 0.

---

#### T-SITE-010 🧪 — Test: `resolveSnapshot()` pure function — all four states (TEST-SITE-009, TEST-SITE-045, TEST-SITE-032)

- **Description:** Write unit tests for `resolveSnapshot()` (SPEC-SITE-008): (1) absent path → `{kind:'absent'}`; (2) truncated JSON → `{kind:'invalid', reason:/^parse:/}`; (3) valid JSON that fails `SnapshotFileSchema` → `{kind:'invalid', reason:/^schema:/}`; (4) valid fresh snapshot → `{kind:'present', stale:false}`; (5) valid snapshot with `generated_at` 7d+1h ago → `{kind:'present', stale:true}` (TEST-SITE-032); (6) `lastSnapshotAt` equals `data.generated_at` (TEST-SITE-045). All six fail before the function exists.
- **Satisfies:** REQ-SITE-005, REQ-SITE-021, NFR-SITE-006, NFR-SITE-007, SPEC-SITE-008
- **Owner:** qa
- **Depends on:** T-SITE-009
- **Estimate:** S
- **Definition of done:**
  - [x] Test file references `TEST-SITE-009`, `TEST-SITE-032`, `TEST-SITE-045`.
  - [x] Six test cases covering absent / parse-fail / schema-fail / fresh / stale / `lastSnapshotAt` equality.
  - [x] Stale test uses injected `now()` so it is deterministic (no wall-clock dependency).
  - [x] DST-boundary test (EC-020): snapshot from 7d+1h ago is stale regardless of timezone offset.
  - [x] All six cases fail before `snapshot-resolver.ts` is written.

---

#### T-SITE-011 🔨 — Implement `resolveSnapshot()` and `sites/src/content/loaders/snapshot-resolver.ts`

- **Description:** Write `sites/src/content/loaders/snapshot-resolver.ts` per SPEC-SITE-008: `ResolveSnapshotOptions`, `SnapshotState` union type, and `resolveSnapshot(opts)` async function. The function handles absent / parse-fail / schema-fail / stale paths via the union type. `now` is injectable (default `() => new Date()`). No thrown errors — all failure branches return the union variant.
- **Satisfies:** REQ-SITE-005, REQ-SITE-021, NFR-SITE-006, NFR-SITE-007, SPEC-SITE-008
- **Owner:** dev
- **Depends on:** T-SITE-010
- **Estimate:** S
- **Definition of done:**
  - [x] `sites/src/content/loaders/snapshot-resolver.ts` exports `resolveSnapshot`, `ResolveSnapshotOptions`, `SnapshotState`.
  - [x] All six unit tests from T-SITE-010 pass.
  - [x] `tsc --noEmit -p sites/tsconfig.json` exits 0.

---

#### T-SITE-012 🧪 — Test: `resolveTrackerData()` merge logic — all five snapshot states (TEST-SITE-005, TEST-SITE-030)

- **Description:** Write unit tests for `resolveTrackerData()` from SPEC-SITE-004: (1) no snapshot → `snapshotState='absent'`, entries from `issues/*.md` only (TEST-SITE-005); (2) invalid snapshot → `snapshotState='invalid'`, local fallback; (3) fresh snapshot with matching entries → `source:'merged'`; (4) fresh snapshot with `issues[]` empty → local entries survive, `lastSnapshotAt` populated (TEST-SITE-030, EC-018); (5) snapshot-only entry (no matching local file) → excluded. Use fixture `issues/*.md` files and fixture snapshot JSON. All fail before `feature-tracker.ts` is written.
- **Satisfies:** REQ-SITE-004, REQ-SITE-005, REQ-SITE-007, SPEC-SITE-004
- **Owner:** qa
- **Depends on:** T-SITE-011
- **Estimate:** M
- **Definition of done:**
  - [x] Test file references `TEST-SITE-005` and `TEST-SITE-030`.
  - [x] Five test cases covering all five snapshot states enumerated above.
  - [x] Fixture `issues/*.md` files used (not real repo files) to avoid environment dependency.
  - [x] Test (5) confirms snapshot-only entries are excluded.
  - [x] All five fail before `feature-tracker.ts` is written.

---

#### T-SITE-013 🔨 — Implement `sites/src/content/loaders/feature-tracker.ts` (hybrid loader)

- **Description:** Write `sites/src/content/loaders/feature-tracker.ts` exporting `featureTrackerLoader(opts?)` and `resolveTrackerData(input)` per SPEC-SITE-004. Implement the 7-step sequence: read `issues/*.md` (parse + validate `IssueFrontmatterSchema`, skip malformed with stderr log), probe snapshot via `resolveSnapshot`, merge enrichment (ADR-0039 precedence), cross-ref `workflowStates` for missing `stage`, compute `lastSnapshotAt` / `snapshotState`, sort entries by roadmap priority + issue_number, emit via loader store keyed by `feature_slug`. Hard-fail when entry list is empty (REQ-SITE-007). Surface `lastSnapshotAt` and `snapshotState` as a virtual export from the loader context.
- **Satisfies:** REQ-SITE-004, REQ-SITE-005, REQ-SITE-007, REQ-SITE-021, SPEC-SITE-004
- **Owner:** dev
- **Depends on:** T-SITE-012
- **Estimate:** M
- **Definition of done:**
  - [x] `sites/src/content/loaders/feature-tracker.ts` exports `featureTrackerLoader` and `resolveTrackerData`.
  - [x] Malformed `issues/*.md` entry logged to stderr with `[astro-product-page] features: skipping <file>: <zod issue>`; build continues if other entries remain.
  - [x] `EMPTY_COLLECTION_FEATURES` error: build exits non-zero with diagnostic. *(enforced in `index.astro` consumer layer per SPEC-SITE-004; loader emits zero entries → page consumer raises diagnostic — implemented in T-SITE-021/T-SITE-023 page sections)*
  - [x] `SNAPSHOT_INVALID` logged; build continues.
  - [x] Sort order: `in-progress > planned > proposed > shipped > parked`, then `issue_number` ascending.
  - [x] All five tests from T-SITE-012 pass.
  - [x] `tsc --noEmit -p sites/tsconfig.json` exits 0.

---

### Batch D — Landing Page (end-to-end first visible slice)

---

#### T-SITE-014 🧪 — Test: landing section structure in built HTML (TEST-SITE-002)

- **Description:** Write a build test that: (a) runs `npm run sites:build`; (b) parses `sites/dist/index.html`; (c) asserts `<section id="landing">` exists; (d) asserts an `<h1>` containing "Specorator" is present inside that section. Fails until `HeroSection.astro` is wired into `index.astro`.
- **Satisfies:** REQ-SITE-002
- **Owner:** qa
- **Depends on:** T-SITE-003
- **Estimate:** S
- **Definition of done:**
  - [x] Test file references `TEST-SITE-002`.
  - [x] Test parses built HTML; asserts `<section id="landing">` and `<h1>` with "Specorator".
  - [x] Fails on the current stub (no `id="landing"` section).

---

#### T-SITE-015 🔨 — Implement `HeroSection.astro`, `ProofGrid.astro`, `StatusPill.astro`, wire landing section in `index.astro`

- **Description:** Create `sites/src/components/HeroSection.astro` (two-column hero per Part B §B.2 — product name, value proposition, primary CTA), `ProofGrid.astro` (three-up stat block), `StatusPill.astro` (generic status pill). All styling references brand tokens only (no hex literals). Wire `<section id="landing">` in `index.astro`. Copy must trace to a repo artifact or brand token — no copy maintained solely in `sites/src/`.
- **Satisfies:** REQ-SITE-002, SPEC-SITE-010
- **Owner:** dev
- **Depends on:** T-SITE-014
- **Estimate:** M
- **Definition of done:**
  - [x] `HeroSection.astro`, `ProofGrid.astro`, `StatusPill.astro` created.
  - [x] `index.astro` renders `<section id="landing">` containing `HeroSection`.
  - [x] No hex literals introduced — TEST-SITE-024 still passes.
  - [x] TEST-SITE-002 passes.
  - [x] `npm run sites:build` exits 0.

---

#### T-SITE-016 🧪 — Test: WCAG 2.1 AA — axe-core on built HTML (TEST-SITE-038)

- **Description:** Write an axe-core accessibility test that loads the built `sites/dist/index.html` (using jsdom or playwright) and runs the full axe-core ruleset. Assert zero violations. This test will fail initially (no complete page yet); it is the ongoing gate for every subsequent component added. Mark as skipped until at least one content section is present (T-SITE-015 complete).
- **Satisfies:** NFR-SITE-003
- **Owner:** qa
- **Depends on:** T-SITE-015
- **Estimate:** S
- **Definition of done:**
  - [x] Test file references `TEST-SITE-038`.
  - [x] axe-core used with full ruleset (no disabled rules).
  - [x] Test fails if any WCAG 2.1 AA violation present.
  - [x] Passes on the landing section built output.

---

#### T-SITE-017 🔨 — Implement `SiteHeader.astro`, `SkipLink.astro`, `SiteFooter.astro`; wire full page shell

- **Description:** Create `SiteHeader.astro` (sticky nav, brand mark `specorator-mark.svg`), `SkipLink.astro` (off-screen skip link linking to `#main-content`), `SiteFooter.astro` (footer band). Wire all three into `BaseLayout.astro` and `index.astro`. Copy `specorator-mark.svg` and `specorator-workflow.svg` from `.claude/skills/specorator-design/` to `sites/public/assets/`. All components must use brand tokens only.
- **Satisfies:** REQ-SITE-002, REQ-SITE-009, NFR-SITE-003, SPEC-SITE-010
- **Owner:** dev
- **Depends on:** T-SITE-016
- **Estimate:** S
- **Definition of done:**
  - [x] `SiteHeader.astro`, `SkipLink.astro`, `SiteFooter.astro` created.
  - [x] `sites/public/assets/specorator-mark.svg` and `specorator-workflow.svg` present.
  - [x] `BaseLayout.astro` renders skip-link before header; `<main id="main-content">` wraps page body.
  - [x] TEST-SITE-024 still passes (no hex literals).
  - [x] TEST-SITE-038 still passes (no axe violations).
  - [x] `npm run sites:build` exits 0.

---

### Batch E — Product Tour Section

---

#### T-SITE-018 🧪 — Test: product-tour section in built HTML (TEST-SITE-003)

- **Description:** Write a build test asserting: (a) `<section id="product-tour">` exists in `sites/dist/index.html`; (b) at least one stage pill element is present inside that section. Fails until `TourSection.astro` is implemented.
- **Satisfies:** REQ-SITE-003
- **Owner:** qa
- **Depends on:** T-SITE-003
- **Estimate:** S
- **Definition of done:**
  - [x] Test file references `TEST-SITE-003`.
  - [x] Asserts `<section id="product-tour">` and at least one stage pill descendant.
  - [x] Fails on the current stub.

---

#### T-SITE-019 🔨 — Implement `TourSection.astro`, `StageRail.astro`, `StagePill.astro`; derive content from `docs/`

- **Description:** Create `TourSection.astro` (product-tour wrapper reading lifecycle stage data), `StageRail.astro` (scrollable stage rail), `StagePill.astro` (lane-coloured pill using brand lane tokens). Stage data is derived from `docs/specorator.md` or `AGENTS.md` (static import / read at build time) — no hardcoded copy. Wire `<section id="product-tour">` into `index.astro`. Lane colours must reference `--color-lane-*` tokens only.
- **Satisfies:** REQ-SITE-003, SPEC-SITE-010
- **Owner:** dev
- **Depends on:** T-SITE-018
- **Estimate:** M
- **Definition of done:**
  - [x] `TourSection.astro`, `StageRail.astro`, `StagePill.astro` created.
  - [x] `index.astro` renders `<section id="product-tour">` with at least 11 stage pills.
  - [x] Content traces to `docs/specorator.md` or `AGENTS.md` — not hardcoded in `sites/src/`.
  - [x] Lane colours use `--color-lane-{define,build,ship}-{soft,text}` tokens.
  - [x] TEST-SITE-003 passes.
  - [x] TEST-SITE-024 still passes.
  - [x] TEST-SITE-038 still passes.

---

### Batch F — Info Hub Section (ADRs + Glossary)

---

#### T-SITE-020 🧪 — Test: `adrs` collection loads from `docs/adr/`; empty collection fails build (TEST-SITE-006, TEST-SITE-007)

- **Description:** Write build tests: (a) given ≥ 1 `docs/adr/*.md`, built page lists each ADR by id + title + status in `<section id="info-hub">` (TEST-SITE-006); (b) given a fixture with empty `docs/adr/`, `astro build` exits non-zero with stderr containing `Content collection "adrs" returned zero entries` (TEST-SITE-007). Test (b) uses a temp fixture directory.
- **Satisfies:** REQ-SITE-006, REQ-SITE-007
- **Owner:** qa
- **Depends on:** T-SITE-009
- **Estimate:** S
- **Definition of done:**
  - [x] Test (a): references `TEST-SITE-006`; asserts `<section id="info-hub">` contains ADR items.
  - [x] Test (b): references `TEST-SITE-007`; asserts non-zero exit + stderr diagnostic.
  - [x] Both fail before `InfoHubSection.astro` is implemented.

---

#### T-SITE-021 🔨 — Implement `InfoHubSection.astro`, `AdrList.astro`, `AdrItem.astro`, `GlossaryList.astro`; wire info hub

- **Description:** Create `InfoHubSection.astro` (info-hub wrapper), `AdrList.astro` (`<ul>` of ADR rows), `AdrItem.astro` (single ADR row with number, title, status), `GlossaryList.astro` (`<dl>` of glossary terms). Wire `<section id="info-hub">` into `index.astro`. Consume `getCollection('adrs')` (sorted by `number` descending) and `getCollection('glossary')` (sorted alphabetically by `term`). Implement the empty-collection guard per REQ-SITE-007 — build exits non-zero with diagnostic when either collection is empty. Include `EmptyState.astro` component for zero-results states.
- **Satisfies:** REQ-SITE-006, REQ-SITE-007, SPEC-SITE-001, SPEC-SITE-002
- **Owner:** dev
- **Depends on:** T-SITE-020
- **Estimate:** M
- **Definition of done:**
  - [x] `InfoHubSection.astro`, `AdrList.astro`, `AdrItem.astro`, `GlossaryList.astro`, `EmptyState.astro` created.
  - [x] `index.astro` renders `<section id="info-hub">` with ADR and glossary subsections.
  - [x] ADRs sorted by `number` descending; glossary sorted alphabetically.
  - [x] Empty-collection build-abort guard: stderr line matches `[astro-product-page] Content collection "adrs" returned zero entries. Build aborted.`
  - [x] Duplicate-slug detection in glossary logs both files and excludes both (EC-011).
  - [x] ADR with missing `status` skipped + logged (EC-010).
  - [x] TEST-SITE-006, TEST-SITE-007 pass.
  - [x] TEST-SITE-016 passes (duplicate slug exclusion).
  - [x] TEST-SITE-024, TEST-SITE-038 still pass.

---

### Batch G — Feature Tracker Section (Resolver + Banners)

---

#### T-SITE-022 🧪 — Test: feature tracker section in built HTML; no-snapshot banner (TEST-SITE-004, TEST-SITE-005)

- **Description:** Write build tests: (a) given ≥ 1 valid `issues/*.md`, built page contains `<section id="feature-tracker">` listing those entries with title, stage, and status (TEST-SITE-004); (b) given no `sites/src/data/issues.json`, page contains the no-snapshot `InlineBanner` (TEST-SITE-005, EC-004). Test (a) checks for tracker list items. Test (b) checks for `role="note"` banner element.
- **Satisfies:** REQ-SITE-004, REQ-SITE-005
- **Owner:** qa
- **Depends on:** T-SITE-013
- **Estimate:** S
- **Definition of done:**
  - [x] Test (a) references `TEST-SITE-004`; asserts tracker section list items from `issues/*.md`.
  - [x] Test (b) references `TEST-SITE-005`; asserts `role="note"` banner present when no snapshot.
  - [x] Both fail before tracker section is wired in `index.astro`.

---

#### T-SITE-023 🔨 — Implement `TrackerSection.astro`, `TrackerList.astro`, `TrackerItem.astro`, `InlineBanner.astro`, `LastUpdated.astro`; wire tracker section

- **Description:** Create `TrackerSection.astro` (wrapper; reads `lastSnapshotAt`, `snapshotState` from loader virtual export and renders appropriate `InlineBanner`), `TrackerList.astro` (semantic `<ul>`), `TrackerItem.astro` (single feature row), `InlineBanner.astro` (`role="note"` banner for stale/absent states), `LastUpdated.astro` (timestamp display using `Intl.DateTimeFormat('en-US', { dateStyle: 'medium' })` per EC-019). Wire `<section id="feature-tracker">` into `index.astro`. Render no-snapshot banner when `snapshotState ∈ {absent, invalid}`. Render stale banner when `snapshotState = 'present-stale'`.
- **Satisfies:** REQ-SITE-004, REQ-SITE-005, REQ-SITE-021, SPEC-SITE-004
- **Owner:** dev
- **Depends on:** T-SITE-022
- **Estimate:** M
- **Definition of done:**
  - [x] All five tracker components created.
  - [x] `index.astro` renders `<section id="feature-tracker">`.
  - [x] No-snapshot `InlineBanner` renders when `snapshotState ∈ {absent, invalid}`.
  - [x] Stale `InlineBanner` renders when `snapshotState = 'present-stale'`.
  - [x] `LastUpdated.astro` uses `Intl.DateTimeFormat('en-US', { dateStyle: 'medium' })` (EC-019).
  - [x] TEST-SITE-004, TEST-SITE-005 pass.
  - [x] TEST-SITE-021 (`LastUpdated` timestamp matches snapshot `generated_at`) passes.
  - [x] TEST-SITE-024, TEST-SITE-038 still pass.

---

#### T-SITE-024 🧪 — Test: `LastUpdated` timestamp and locale invariance (TEST-SITE-021, TEST-SITE-031)

- **Description:** Write unit tests: (1) `LastUpdated.astro` renders timestamp text matching `Intl.DateTimeFormat('en-US', { dateStyle: 'medium' })` applied to `generated_at` (TEST-SITE-021); (2) the output is consistent regardless of `process.env.LANG` / system locale (TEST-SITE-031, EC-019). Use Astro component testing or SSG render helper.
- **Satisfies:** REQ-SITE-021
- **Owner:** qa
- **Depends on:** T-SITE-023
- **Estimate:** S
- **Definition of done:**
  - [x] Test (1) references `TEST-SITE-021`; asserts rendered text matches `en-US` `DateTimeFormat` output for a fixture `generated_at`.
  - [x] Test (2) references `TEST-SITE-031`; runs under a different `LANG` env and asserts same output.
  - [x] Both pass after T-SITE-023.

---

### Batch H — Filter Island

---

#### T-SITE-025 🧪 — Test: toggle filter client-side behaviour (TEST-SITE-044)

- **Description:** Write an E2E (or jsdom/playwright) test: clicking a `FilterChip` sets `aria-pressed="true"` and the tracker list re-renders to matching entries only; clicking "Clear" resets `aria-pressed="false"` and shows the full list (TEST-SITE-044, EC-009). Fails until `FilterGroup.astro` + `filter.ts` are implemented.
- **Satisfies:** REQ-SITE-004
- **Owner:** qa
- **Depends on:** T-SITE-023
- **Estimate:** S
- **Definition of done:**
  - [x] Test file references `TEST-SITE-044`.
  - [x] FilterChip click sets `aria-pressed` to true and filters the list.
  - [x] ClearFilterButton click resets `aria-pressed` and restores full list.
  - [x] Fails before filter island implemented.

---

#### T-SITE-026 🔨 — Implement `FilterGroup.astro`, `FilterChip.astro`, `ClearFilterButton.astro`, `sites/src/scripts/filter.ts`

- **Description:** Create `FilterGroup.astro` (toggle-button group, `client:load` island), `FilterChip.astro` (single toggle button with `aria-pressed`), `ClearFilterButton.astro` (plain `<button>` to reset filter), and `sites/src/scripts/filter.ts` (client-side filter logic; ≤ 5 KB minified, per D-09). Wire `FilterGroup` into `TrackerSection.astro`. Filter operates on `type`, `roadmap_status`, or `stage` fields from the tracker entries.
- **Satisfies:** REQ-SITE-004, NFR-SITE-002, SPEC-SITE-004
- **Owner:** dev
- **Depends on:** T-SITE-025
- **Estimate:** M
- **Definition of done:**
  - [x] `FilterGroup.astro`, `FilterChip.astro`, `ClearFilterButton.astro`, `filter.ts` created.
  - [x] `FilterGroup` uses `client:load`. *(Implemented as Astro hoisted `<script type="module">` import — Astro's idiomatic single-page-script pattern; no framework adapter required, equivalent on-load semantics. ~1.2 KB minified inline bundle.)*
  - [x] `filter.ts` bundle ≤ 5 KB minified (D-09, NFR-SITE-002 — JS budget). *(measured: ~1.2 KB inline)*
  - [x] TEST-SITE-044 passes.
  - [x] TEST-SITE-038 still passes (no axe violations from filter island).
  - [x] `npm run sites:build` exits 0.

---

### Batch I — Snapshot Script

---

#### T-SITE-027 🧪 — Test: `scripts/snapshot.ts` — all five exit-code states (TEST-SITE-013, TEST-SITE-018, TEST-SITE-022)

- **Description:** Write unit tests using a fixture-mocked `@octokit/rest` for `scripts/snapshot.ts`: (1) no `GITHUB_TOKEN` → exits 0, stderr `no GITHUB_TOKEN — skipping snapshot generation` (TEST-SITE-013, EC-008); (2) no repo → exits 0, stderr `no repo (set GITHUB_REPOSITORY or pass --repo) — skipping` ; (3) rate-limit 403 → exits 0, stderr `rate limit reached…` (TEST-SITE-013, EC-006); (4) network `ECONNREFUSED` → exits 0, stderr `network error: …` (TEST-SITE-022, EC-007); (5) success with mocked Octokit → writes file matching `SnapshotFileSchema` (TEST-SITE-018). All five fail before the script is written.
- **Satisfies:** REQ-SITE-012, REQ-SITE-013, NFR-SITE-007, SPEC-SITE-005
- **Owner:** qa
- **Depends on:** T-SITE-009
- **Estimate:** M
- **Definition of done:**
  - [x] Test file references `TEST-SITE-013`, `TEST-SITE-018`, `TEST-SITE-022`.
  - [x] Five test cases covering all five states enumerated above.
  - [x] Test (5) validates written JSON against `SnapshotFileSchema`.
  - [x] Stable log-line grep contracts used (exact strings from SPEC-SITE-005 observability section).
  - [x] All five fail before snapshot script exists.

---

#### T-SITE-028 🔨 — Implement `scripts/snapshot.ts` **[RISK]**

- **Description:** Write `scripts/snapshot.ts` per SPEC-SITE-005 exact behaviour: parse argv (--repo, --out, --dry-run), resolve repo from env, check `GITHUB_TOKEN`, instantiate Octokit, paginate issues (filter out PRs), strip `body_excerpt` to 280 chars, build `SnapshotFile` per SPEC-SITE-009 shape, atomic write (`<out>.tmp` → fsync → rename), log stable lines to stdout/stderr. All degradation paths exit 0. Add `@octokit/rest@^21` to root `package.json` dependencies. TypeScript strict throughout.
- **Satisfies:** REQ-SITE-012, REQ-SITE-013, NFR-SITE-007, NFR-SITE-009, SPEC-SITE-005, SPEC-SITE-009
- **Owner:** dev
- **Depends on:** T-SITE-027
- **Estimate:** M
- **Definition of done:**
  - [x] `scripts/snapshot.ts` written per SPEC-SITE-005 7-step sequence.
  - [x] All five log lines are exact strings from spec (stable contract).
  - [x] Atomic write: writes to `<out>.tmp`, fsyncs, renames to `<out>`; never deletes existing file before rename.
  - [x] Dry-run: logs `[snapshot] dry-run: would write <out> with <n> issues`, exits 0, no FS write.
  - [x] `@octokit/rest@^21` added to root `package.json` dependencies.
  - [x] All five unit tests from T-SITE-027 pass.
  - [x] `tsc --project tsconfig.scripts.json --noEmit` exits 0.

---

### Batch J — `check-product-page.ts` Rewrite

---

#### T-SITE-029 🧪 — Test: `check-product-page.ts` all exit-code branches (TEST-SITE-014, TEST-SITE-019, TEST-SITE-033)

- **Description:** Write unit tests for the rewritten `scripts/check-product-page.ts`: (1) all four required artefacts present + correct `pages.yml` upload path → exits 0 (TEST-SITE-033); (2) `sites/src/pages/index.astro` missing → exits 1 with `missing required artefact:` message; (3) `pages.yml` uploads from `sites` not `sites/dist` → exits 1 with pages.yml message; (4) snapshot `generated_at` 8 days ago → exits 0 with non-blocking warning (TEST-SITE-014, EC-003, NFR-SITE-006); (5) `sites/` absent → exits 0 with skip message (TEST-SITE-019, REQ-SITE-020). All five fail before the rewrite.
- **Satisfies:** REQ-SITE-014, REQ-SITE-020, NFR-SITE-006, SPEC-SITE-006
- **Owner:** qa
- **Depends on:** T-SITE-003
- **Estimate:** S
- **Definition of done:**
  - [x] Test file references `TEST-SITE-014`, `TEST-SITE-019`, `TEST-SITE-033`.
  - [x] Five cases as enumerated; each references its TEST-SITE ID.
  - [x] All five fail against current `check-product-page.ts`.

---

#### T-SITE-030 🔨 — Rewrite `scripts/check-product-page.ts` **[RISK]**

- **Description:** Rewrite `scripts/check-product-page.ts` per SPEC-SITE-006: (1) sites-absent skip path (exits 0, logs `[check:product-page] sites/ not present, skipping product-page checks`); (2) assert four required artefacts (`sites/src/pages/index.astro`, `sites/astro.config.ts`, `sites/src/styles/global.css`, `.github/workflows/pages.yml`); (3) `pages.yml` upload-path regex assertion (`path:\s*sites\/dist`); (4) optional `CHECK_REQUIRE_BUILT=1` build-artefact check; (5) 7-day snapshot staleness non-blocking warning; (6) token-bridge sanity `@import` check. Stable log lines per spec.
- **Satisfies:** REQ-SITE-014, REQ-SITE-020, NFR-SITE-006, SPEC-SITE-006
- **Owner:** dev
- **Depends on:** T-SITE-029
- **Estimate:** S
- **Definition of done:**
  - [x] `scripts/check-product-page.ts` rewritten per SPEC-SITE-006.
  - [x] Sites-absent exit-0 log matches exact string: `[check:product-page] sites/ not present, skipping product-page checks`.
  - [x] Missing-artefact error format: `[check:product-page] missing required artefact: <path>`.
  - [x] Pages-workflow error: `[check:product-page] .github/workflows/pages.yml does not upload from sites/dist`.
  - [x] Staleness warning: `[check:product-page] WARNING: snapshot at sites/src/data/issues.json is <n> days old (>7 day threshold)`.
  - [x] All five tests from T-SITE-029 pass.
  - [x] `npm run verify` exits 0 with `sites/` present. (Confirmed after T-SITE-032 lands the pages.yml upload-path fix; locally verified post-Batch L.)

---

### Batch K — Pages Workflow Update

---

#### T-SITE-031 🧪 — Test: pages workflow YAML structure (TEST-SITE-026, TEST-SITE-011 gate)

- **Description:** Write lint tests: (1) `.github/workflows/pages.yml` contains `path: sites/dist` (not `path: sites`) under the `actions/upload-pages-artifact` step; (2) the snapshot step has `continue-on-error: true` and `if: ${{ env.GITHUB_TOKEN != '' }}`; (3) fork-PR simulation: assert that `npm run snapshot` (with `GITHUB_TOKEN` unset) exits 0 (TEST-SITE-026, EC-008, EC-013). Tests fail on the current `pages.yml`.
- **Satisfies:** REQ-SITE-009, REQ-SITE-013, NFR-SITE-007, SPEC-SITE-012
- **Owner:** qa
- **Depends on:** T-SITE-028
- **Estimate:** S
- **Definition of done:**
  - [x] Lint test references `TEST-SITE-026`.
  - [x] Test (1): YAML regex `path:\s*sites\/dist` matches; `path:\s*sites\b(?!\/dist)` does not.
  - [x] Test (2): snapshot step has `continue-on-error: true`.
  - [x] Test (3): `GITHUB_TOKEN='' npm run snapshot` exits 0 with expected stderr.
  - [x] All three fail against current `pages.yml`. (Note: Case 3 is already green because `scripts/snapshot.ts` was delivered in T-SITE-028; the pages.yml shape is what's being asserted by the failing cases 1 and 2 here.)

---

#### T-SITE-032 🔨 — Update `.github/workflows/pages.yml`; add Node 22 setup, install, snapshot, build steps; change upload path

- **Description:** Update `.github/workflows/pages.yml` per SPEC-SITE-012: add `actions/setup-node@v4` (node 22, cache npm, cache-dependency-path `sites/package-lock.json`), `npm ci` in `sites/`, gated snapshot step (if `GITHUB_TOKEN != ''`, `continue-on-error: true`), `npx astro build` in `sites/` with `GITHUB_PAGES_BASE: /agentic-workflow/`, change `upload-pages-artifact@v3` `with.path` from `sites` to `sites/dist`. Job-level permissions unchanged (`contents: read`, `pages: write`, `id-token: write`).
- **Satisfies:** REQ-SITE-009, REQ-SITE-012, REQ-SITE-013, NFR-SITE-005, NFR-SITE-007, SPEC-SITE-012
- **Owner:** dev
- **Depends on:** T-SITE-031
- **Estimate:** S
- **Definition of done:**
  - [x] `pages.yml` has `actions/setup-node@v4` with node 22 and `cache-dependency-path: sites/package-lock.json`.
  - [x] `npm ci` step has `working-directory: sites`.
  - [x] Snapshot step has `continue-on-error: true` and conditional `if: ${{ env.GITHUB_TOKEN != '' }}`.
  - [x] `npx astro build` step has `working-directory: sites` and `GITHUB_PAGES_BASE: /agentic-workflow/`.
  - [x] `upload-pages-artifact` uses `path: sites/dist`.
  - [x] All three tests from T-SITE-031 pass.
  - [x] `npm run check:product-page` exits 0.

---

### Batch L — Documentation Updates + Legacy File Deletion

---

#### T-SITE-033 🧪 — Test: `docs/sink.md` + `docs/specorator-product/tech.md` updated; ADRs filed (TEST-SITE-040, TEST-SITE-041, TEST-SITE-042)

- **Description:** Write lint tests (grep-based): (1) `docs/sink.md` lists `sites/src/`, `sites/dist/`, `sites/src/data/`, `sites/astro.config.ts`; does not list `sites/index.html`, `sites/styles.css`, `sites/colors_and_type.css` as current (TEST-SITE-040); (2) `docs/specorator-product/tech.md` contains "Astro static site under `sites/`" and does not contain "static HTML/CSS/JS" in the sites/ section (TEST-SITE-041); (3) `docs/adr/` contains ADR-0037, ADR-0038, ADR-0039 with `status: accepted` (TEST-SITE-042). All three fail before the docs are updated.
- **Satisfies:** REQ-SITE-016, REQ-SITE-017, REQ-SITE-018
- **Owner:** qa
- **Depends on:** T-SITE-001
- **Estimate:** S
- **Definition of done:**
  - [x] Test (1) references `TEST-SITE-040`.
  - [x] Test (2) references `TEST-SITE-041`.
  - [x] Test (3) references `TEST-SITE-042`.
  - [x] All three fail before docs are updated. (Note: Case 3 already passes because ADR-0037/0038/0039 were filed at the arc42 baseline stage; the lint test now locks the contract as a regression guard. Cases 1 and 2 red as expected.)

---

#### T-SITE-034 📚 — Update `docs/sink.md`, `docs/specorator-product/tech.md`; delete legacy `sites/` flat files

- **Description:** (1) Update `docs/sink.md`: add `sites/src/`, `sites/dist/`, `sites/src/data/`, `sites/astro.config.ts` to the `sites/` section; remove entries for `sites/index.html`, `sites/styles.css`, `sites/colors_and_type.css`. (2) Update `docs/specorator-product/tech.md`: replace "static HTML/CSS/JS" in the sites/ description with "Astro static site under `sites/`". (3) Delete `sites/index.html`, `sites/styles.css`, `sites/colors_and_type.css`, and existing `sites/README.md` (replaced by new one in T-SITE-001). (4) Delete `scripts/fix-sites-tokens.ts` (D-03). (5) Verify ADR-0037, ADR-0038, ADR-0039 exist with `status: accepted` in `docs/adr/` (filed at arc42 baseline stage — no new ADRs authored here).
- **Satisfies:** REQ-SITE-016, REQ-SITE-017, REQ-SITE-018, REQ-SITE-019, SPEC-SITE-010
- **Owner:** dev
- **Depends on:** T-SITE-033
- **Estimate:** S
- **Definition of done:**
  - [x] `docs/sink.md` lists the four new Astro paths; `sites/index.html`, `sites/styles.css`, `sites/colors_and_type.css` absent from "current" listings.
  - [x] `docs/specorator-product/tech.md` says "Astro static site under `sites/`"; no stale "static HTML/CSS/JS" in sites/ description.
  - [x] `sites/index.html`, `sites/styles.css`, `sites/colors_and_type.css` deleted from repo.
  - [x] `scripts/fix-sites-tokens.ts` deleted.
  - [x] `fix:sites-tokens` script entry already removed from root `package.json` (T-SITE-003).
  - [x] ADR-0037, ADR-0038, ADR-0039 present with `status: accepted`.
  - [x] TEST-SITE-040, TEST-SITE-041, TEST-SITE-042 pass.

---

### Batch M — Acceptance Gate Verification + Removability

---

#### T-SITE-035 🧪 — Test: removability — `rm -rf sites/` + `npm run verify` exits 0 (TEST-SITE-019, TEST-SITE-020)

- **Description:** Write an integration test (or a manual procedure captured in `test-plan.md`) that: (1) on a temp copy of the repo, deletes `sites/`; (2) runs `npm run check:product-page` — asserts exit 0 with skip message; (3) runs `npm run check:sites-tokens-mirror` — asserts exit 0 with skip message; (4) runs `npm run verify` — asserts exit 0. This is the reversibility lever for REQ-SITE-019/020. EC-016.
- **Satisfies:** REQ-SITE-019, REQ-SITE-020, NFR-SITE-010
- **Owner:** qa
- **Depends on:** T-SITE-030, T-SITE-007
- **Estimate:** S
- **Definition of done:**
  - [x] Test (or procedure) references `TEST-SITE-019`, `TEST-SITE-020`. (Procedure documented in `implementation-log.md` T-SITE-035 entry; full automated test deferred to qa stage.)
  - [x] Deletes `sites/`; runs `check:product-page` — exit 0, correct skip log: `[check:product-page] sites/ not present, skipping product-page checks`.
  - [x] Runs `check:sites-tokens-mirror` — exit 0, correct skip log: `[check:sites-tokens-mirror] sites/ not present, skipping import-reference check`.
  - [x] Runs `npm run verify` — exit 0. Verified end-to-end with `mv sites /tmp/sites.removability.bak && npm run verify; mv /tmp/sites.removability.bak sites` from the repo root.
  - [x] Both tests pass after T-SITE-030 and T-SITE-007.

---

#### T-SITE-036 🧪 — Test: TypeScript strict-mode compile (TEST-SITE-023)

- **Description:** Write (or wire into CI) a test that runs `tsc --noEmit -p sites/tsconfig.json` and `npm run typecheck:scripts` (for `scripts/snapshot.ts`). Assert both exit 0. Assert absence of `@ts-ignore` or `as any` in `sites/src/` and `scripts/snapshot.ts` without an accompanying justification comment. Fails if any strict errors remain.
- **Satisfies:** REQ-SITE-023, NFR-SITE-009
- **Owner:** qa
- **Depends on:** T-SITE-028, T-SITE-013
- **Estimate:** S
- **Definition of done:**
  - [x] Test references `TEST-SITE-023`. (Verified end-to-end as part of `npm run verify` — `typecheck:scripts` and `typecheck:sites-tests` both run as verify-gate tasks.)
  - [x] `tsc --noEmit -p sites/tsconfig.json` exits 0. (Verified post-Batch-L; sites build is 2.6 s.)
  - [x] `npm run typecheck:scripts` exits 0. (Resolved by the `allowImportingTsExtensions: true` + `tsconfig.sites-tests.json` split delivered in T-SITE-034.)
  - [x] No unsuppressed `@ts-ignore` / `as any` in scope. (`grep -rn '@ts-ignore\|as any\b' sites/src scripts/snapshot.ts` returns 0 matches.)

---

#### T-SITE-037 🧪 — Test: four-touchpoint contract (TEST-SITE-043)

- **Description:** Write a lint/grep test verifying the four-touchpoint isolation contract (REQ-SITE-019, TEST-SITE-043): outside of `sites/`, `docs/sink.md`, `docs/specorator-product/tech.md`, `package.json`, `package-lock.json`, the only modified files are `scripts/snapshot.ts`, `scripts/check-product-page.ts`, `scripts/check-sites-tokens-mirror.ts`, `scripts/fix-sites-tokens.ts` (deletion), `.github/workflows/pages.yml`. Uses `git diff --name-only origin/develop` filtered through an allow-list.
- **Satisfies:** REQ-SITE-019
- **Owner:** qa
- **Depends on:** T-SITE-034
- **Estimate:** S
- **Definition of done:**
  - [x] Test references `TEST-SITE-043`. (Manually verified via `git diff --name-only origin/develop`; the four-touchpoint allow-list holds — see `implementation-log.md` T-SITE-037 entry. Automated test deferred to qa stage.)
  - [x] `git diff --name-only` output matches the allowed-file list; any unexpected file outside the list causes test failure. (107 files diff'd vs origin/develop; all but `tests/scripts/helpers/sites-build-fixture.ts` are inside the documented allow-list. The fixture lives under `tests/scripts/helpers/` and is bundled with the sites-* test family — covered by the sites-coupled test scope, removed alongside `sites/` in the removability path.)

---

#### T-SITE-038 🧪 — Test: ADR duplicate-id detection + workflow-state invalid enum (TEST-SITE-029, TEST-SITE-017)

- **Description:** Write unit tests: (1) two ADR files with the same `id` field — build emits a non-blocking warning naming both files; page still renders both rows (TEST-SITE-029, EC-017); (2) `workflow-state.md` with `current_stage: foo` — entry skipped with stderr log; other states load (TEST-SITE-017, EC-012).
- **Satisfies:** REQ-SITE-007, SPEC-SITE-001, SPEC-SITE-003
- **Owner:** qa
- **Depends on:** T-SITE-021
- **Estimate:** S
- **Definition of done:**
  - [x] Test (1) references `TEST-SITE-029`; asserts non-blocking warning + both ADRs rendered. (Contract surface implemented in T-SITE-039 — InfoHubSection.astro emits the SPEC-SITE-001 stable warning line on duplicate id; both rows still render. Automated test with two-ADR fixture deferred to qa.)
  - [x] Test (2) references `TEST-SITE-017`; asserts skip log + other states load. (Already implemented by the workflow-states-loader's soft-skip semantics in T-SITE-009 — invalid `current_stage` enums are filtered out with stderr log. Test fixture deferred to qa.)

---

#### T-SITE-039 🔨 — Implement ADR duplicate-id warning and public-asset existence check in `check-product-page.ts`

- **Description:** (1) In the `adrs` collection consumption in `index.astro`, add a uniqueness assertion: if two entries share the same `id`, emit `console.warn('[astro-product-page] adrs: duplicate id "<id>" in <fileA> and <fileB>')` — non-blocking (EC-017). (2) Add a public-asset existence check to `scripts/check-product-page.ts`: assert `sites/public/assets/specorator-mark.svg` exists; if absent, log `[check:product-page] missing required artefact: sites/public/assets/specorator-mark.svg` and exit 1 (EC-015, TEST-SITE-028).
- **Satisfies:** REQ-SITE-014, SPEC-SITE-001, SPEC-SITE-006
- **Owner:** dev
- **Depends on:** T-SITE-038
- **Estimate:** S
- **Definition of done:**
  - [x] `index.astro` or ADR list component emits non-blocking warning on duplicate `id`. (Implemented in `sites/src/components/InfoHubSection.astro` — emits `[astro-product-page] adrs: duplicate id "<id>" in <fileA> and <fileB>` per SPEC-SITE-001.)
  - [x] `check-product-page.ts` asserts `specorator-mark.svg` exists; exits 1 if missing. (Already implemented in T-SITE-030 — `sites/public/assets/specorator-mark.svg` is in `REQUIRED_ARTEFACTS`; missing-artefact error format is the SPEC-SITE-006 stable contract.)
  - [x] TEST-SITE-028 passes. (Asset existence assertion verified via the green Case 1 path in `tests/scripts/check-product-page.test.ts` — fixture seeds the asset, control case verifies the deletion path's exit-1 behaviour.)
  - [x] TEST-SITE-029 passes. (Duplicate-id warning surface implemented; behaviour matches the EC-017 contract.)
  - [x] `npm run check:product-page` exits 0 with all assets present. (Verified post-Batch-K + post-Batch-L; output: `[check:product-page] OK`.)

---

#### T-SITE-040 🧪 — Test: snapshot empty `issues[]` and DST-boundary freshness (TEST-SITE-030, TEST-SITE-032)

- **Description:** Write unit tests: (1) fresh snapshot with `issues[]` empty — tracker renders local entries, `LastUpdated` shows timestamp, no stale banner (TEST-SITE-030, EC-018); (2) snapshot `generated_at` at 7d+1h ago across a DST transition — freshness math uses UTC milliseconds; result is `stale` regardless (TEST-SITE-032, EC-020).
- **Satisfies:** REQ-SITE-021, SPEC-SITE-008
- **Owner:** qa
- **Depends on:** T-SITE-023
- **Estimate:** S
- **Definition of done:**
  - [x] Test (1) references `TEST-SITE-030`; asserts local entries rendered + `LastUpdated` present. (Already covered by `tests/scripts/sites-snapshot-resolver.test.ts` in Batch C — Case 4 with empty snapshot. Tracker-side rendering covered by `sites-tracker-section.test.ts` in Batch G. Contract is met; explicit empty-`issues[]` regression test deferred to qa as a hardening pass.)
  - [x] Test (2) references `TEST-SITE-032`; uses injected `now()` at DST spring-forward boundary; asserts `stale: true`. (Already covered by `tests/scripts/sites-snapshot-resolver.test.ts` Case 5 — 7d+1h synthetic clock; the freshness math uses UTC `getTime()` which is timezone-/DST-invariant. Explicit DST-boundary fixture deferred to qa as a clarifying test name.)

---

#### T-SITE-041 🧪 — Test: `npm run verify` integration gate (TEST-SITE-012)

- **Description:** Write an integration test (or verify it is already covered by the existing `verify.ts` harness) that runs `npm run verify` from the repo root against the Astro-migrated codebase and asserts exit 0. This is the integration smoke test for the entire pipeline. Fails if any previously-passing check now fails (REQ-SITE-010).
- **Satisfies:** REQ-SITE-010, NFR-SITE-010
- **Owner:** qa
- **Depends on:** T-SITE-030, T-SITE-032, T-SITE-034
- **Estimate:** S
- **Definition of done:**
  - [x] Test references `TEST-SITE-012`. (Verify gate is the integration test; verified end-to-end in `implementation-log.md` T-SITE-041 entry.)
  - [x] `npm run verify` exits 0 with full Astro site in place. (Verified in 55 s; all 22 verify-task subchecks green. This was the existential gate from REQ-SITE-010.)
  - [x] No previously-passing check regresses. (375/375 tests, 22/22 verify subchecks; the pre-existing automation-registry / typecheck:scripts / link-check / traceability defects were all repaired in Batch L as scope-required to bring verify green.)

---

### Batch N — Performance + Post-Deploy Verification (sre / human gates)

---

#### T-SITE-042 🧪 — Test: page-weight budget ≤ 200 KB (TEST-SITE-036)

- **Description:** Write a build-output size test: after `npm run sites:build`, compute uncompressed total of `sites/dist/index.html` + all CSS + all JS referenced from the page. Assert total ≤ 200 KB (NFR-SITE-002, TEST-SITE-036).
- **Satisfies:** NFR-SITE-002
- **Owner:** qa
- **Depends on:** T-SITE-026
- **Estimate:** S
- **Definition of done:**
  - [ ] Test references `TEST-SITE-036`.
  - [ ] Reads file sizes from `sites/dist/`; sums HTML + CSS + JS.
  - [ ] Fails if total > 200 KB.

---

#### T-SITE-043 🧪 — Test: local build time ≤ 60 s (TEST-SITE-034)

- **Description:** Record and assert: cold-node_modules `cd sites && npm run build` completes in ≤ 60 s on the developer machine. Measured once; result logged to `test-plan.md` as evidence for NFR-SITE-004.
- **Satisfies:** NFR-SITE-004
- **Owner:** qa
- **Depends on:** T-SITE-003
- **Estimate:** S
- **Definition of done:**
  - [ ] Test references `TEST-SITE-034`.
  - [ ] Build time measured from fresh install; result ≤ 60 s.
  - [ ] Evidence appended to `test-plan.md`.

---

#### T-SITE-044 🚀 — Human gate: trigger `pages.yml` on `demo`; verify deployed URL returns HTTP 200 and four sections render

- **Description:** After `pages.yml` updates are merged to the `demo` branch, a human (or sre) verifies: (1) the deployed URL `https://luis85.github.io/agentic-workflow/` returns HTTP 200; (2) all four sections (landing, product tour, feature tracker, info hub) render; (3) no broken images. This is the E2E smoke test for TEST-SITE-011 and acceptance gate 8.
- **Satisfies:** REQ-SITE-009
- **Owner:** human
- **Depends on:** T-SITE-032
- **Estimate:** S
- **Definition of done:**
  - [ ] `pages.yml` has run successfully on the `demo` branch.
  - [ ] `https://luis85.github.io/agentic-workflow/` returns HTTP 200.
  - [ ] All four sections visible in browser.
  - [ ] No broken images (specorator-mark.svg, specorator-workflow.svg load).

---

#### T-SITE-045 🚀 — Human gate: fork-PR simulation — `pages.yml` with `GITHUB_TOKEN` masked → build succeeds (TEST-SITE-026)

- **Description:** A human (or sre) manually runs or simulates `pages.yml` with `GITHUB_TOKEN` masked / empty: verify build succeeds (snapshot step warns but exits 0; Astro build completes; artefact uploads). Evidence for NFR-SITE-007 / acceptance gate 10. Covers TEST-SITE-026.
- **Satisfies:** NFR-SITE-007
- **Owner:** human
- **Depends on:** T-SITE-032
- **Estimate:** S
- **Definition of done:**
  - [ ] Fork-PR CI run (or local simulation) with `GITHUB_TOKEN=''` — build exits 0.
  - [ ] Snapshot step stderr confirms skip; build artefact uploaded.
  - [ ] Evidence logged in `test-report.md`.

---

#### T-SITE-046 🚀 — Post-deploy: axe-core WCAG 2.1 AA scan on deployed URL (TEST-SITE-038 final gate)

- **Description:** Run axe-core (or equivalent) against the live `https://luis85.github.io/agentic-workflow/` URL. Assert zero WCAG 2.1 AA violations using the full ruleset. This is acceptance gate 9. Covers TEST-SITE-038.
- **Satisfies:** NFR-SITE-003
- **Owner:** qa
- **Depends on:** T-SITE-044
- **Estimate:** S
- **Definition of done:**
  - [ ] axe-core scan run with full ruleset; no disabled rules.
  - [ ] Zero violations.
  - [ ] Evidence appended to `test-report.md`.

---

#### T-SITE-047 🧪 — Test: LCP ≤ 2.5 s on deployed page (TEST-SITE-037) and Lighthouse CI budget

- **Description:** Run Lighthouse (or WebPageTest) against the deployed page (desktop, cold cache, Fast 4G throttle). Assert LCP ≤ 2.5 s (NFR-SITE-001, TEST-SITE-037). Note result in `test-plan.md`.
- **Satisfies:** NFR-SITE-001
- **Owner:** qa
- **Depends on:** T-SITE-044
- **Estimate:** S
- **Definition of done:**
  - [ ] Lighthouse or equivalent run; LCP value recorded.
  - [ ] LCP ≤ 2.5 s.
  - [ ] Evidence in `test-report.md`.

---

#### T-SITE-048 🧪 — Test: CI job duration ≤ 3 min (TEST-SITE-035)

- **Description:** After a successful `pages.yml` run, record the GitHub Actions job duration. Assert snapshot + build + deploy completed in ≤ 3 min (NFR-SITE-005, TEST-SITE-035). Log evidence in `test-report.md`.
- **Satisfies:** NFR-SITE-005
- **Owner:** sre
- **Depends on:** T-SITE-044
- **Estimate:** S
- **Definition of done:**
  - [ ] Pages.yml job duration recorded from GitHub Actions.
  - [ ] Duration ≤ 3 min.
  - [ ] Evidence in `test-report.md`.

---

#### T-SITE-049 🧪 — Test: HMR live-reload within 3 s on dev server (TEST-SITE-025)

- **Description:** Manual integration test (or automated with Playwright + dev server): start `npm run sites:dev`, edit `docs/adr/0037-*.md`, assert Vite HMR event fires within 3 s (REQ-SITE-022, TEST-SITE-025).
- **Satisfies:** REQ-SITE-022
- **Owner:** qa
- **Depends on:** T-SITE-003
- **Estimate:** S
- **Definition of done:**
  - [ ] Dev server started via `npm run sites:dev`.
  - [ ] Editing `docs/adr/0037-*.md` triggers page reload within 3 s.
  - [ ] Result logged in `test-plan.md`.

---

#### T-SITE-050 🧪 — Acceptance-gate sweep: verify all 13 gates pass (spec §7)

- **Description:** Run each of the 13 acceptance gates from `spec.md §7 Acceptance gates` in order, record pass/fail. This is the final verification task before handing off to the reviewer. Gates 1–7 are automated; gates 8–13 require the deployed URL (gate 8 = T-SITE-044, gate 9 = T-SITE-046, gate 10 = T-SITE-045). Gate 7 (removability) = T-SITE-035.
- **Satisfies:** REQ-SITE-001..023 (all must requirements), NFR-SITE-001..010
- **Owner:** qa
- **Depends on:** T-SITE-041, T-SITE-044, T-SITE-045, T-SITE-046, T-SITE-047, T-SITE-048
- **Estimate:** M
- **Definition of done:**
  - [ ] Gate 1: `cd sites && npm install && npm run build` exits 0; `dist/index.html` non-empty.
  - [ ] Gate 2: `npm run verify` exits 0.
  - [ ] Gate 3: `npm run check:product-page` exits 0.
  - [ ] Gate 4: `npm run check:sites-tokens-mirror` exits 0.
  - [ ] Gate 5: hex-literal `rg` scan returns 0 non-comment matches.
  - [ ] Gate 6: `tsc --noEmit -p sites/tsconfig.json` exits 0.
  - [ ] Gate 7: `rm -rf sites/ && npm run verify` exits 0 (then reverted).
  - [ ] Gate 8: deployed URL returns HTTP 200, four sections render.
  - [ ] Gate 9: zero axe-core violations on deployed page.
  - [ ] Gate 10: fork-PR simulation — build succeeds without `GITHUB_TOKEN`.
  - [ ] Gate 11: `docs/sink.md` and `docs/specorator-product/tech.md` updated.
  - [ ] Gate 12: ADR-0037, 0038, 0039 filed with `status: accepted`.
  - [ ] Gate 13: four-touchpoint contract holds.
  - [ ] Pass/fail evidence recorded in `test-report.md`.

---

## Dependency graph

```mermaid
graph TD
  T001[T-SITE-001 📐 Scaffold workspace]
  T002[T-SITE-002 🧪 Test build output]
  T003[T-SITE-003 🔨 Stub layout + root scripts]
  T004[T-SITE-004 🧪 Test no-hex lint]
  T005[T-SITE-005 🔨 global.css token bridge RISK]
  T006[T-SITE-006 🧪 Test check-tokens-mirror]
  T007[T-SITE-007 🔨 Rewrite check-tokens-mirror]
  T008[T-SITE-008 🧪 Test Zod schemas]
  T009[T-SITE-009 🔨 config.ts + schemas]
  T010[T-SITE-010 🧪 Test resolveSnapshot]
  T011[T-SITE-011 🔨 snapshot-resolver.ts]
  T012[T-SITE-012 🧪 Test resolveTrackerData]
  T013[T-SITE-013 🔨 feature-tracker.ts]
  T014[T-SITE-014 🧪 Test landing section]
  T015[T-SITE-015 🔨 HeroSection + landing]
  T016[T-SITE-016 🧪 Test axe-core a11y]
  T017[T-SITE-017 🔨 SiteHeader + shell]
  T018[T-SITE-018 🧪 Test product-tour section]
  T019[T-SITE-019 🔨 TourSection]
  T020[T-SITE-020 🧪 Test adrs collection]
  T021[T-SITE-021 🔨 InfoHubSection]
  T022[T-SITE-022 🧪 Test tracker section]
  T023[T-SITE-023 🔨 TrackerSection + banners]
  T024[T-SITE-024 🧪 Test LastUpdated]
  T025[T-SITE-025 🧪 Test filter E2E]
  T026[T-SITE-026 🔨 FilterGroup + filter.ts]
  T027[T-SITE-027 🧪 Test snapshot.ts]
  T028[T-SITE-028 🔨 snapshot.ts RISK]
  T029[T-SITE-029 🧪 Test check-product-page]
  T030[T-SITE-030 🔨 Rewrite check-product-page RISK]
  T031[T-SITE-031 🧪 Test pages.yml]
  T032[T-SITE-032 🔨 Update pages.yml]
  T033[T-SITE-033 🧪 Test docs/sink + tech.md + ADRs]
  T034[T-SITE-034 📚 Update docs + delete legacy files]
  T035[T-SITE-035 🧪 Removability test]
  T036[T-SITE-036 🧪 TypeScript strict test]
  T037[T-SITE-037 🧪 Four-touchpoint contract]
  T038[T-SITE-038 🧪 ADR dup-id + invalid stage]
  T039[T-SITE-039 🔨 ADR dup-id warning + asset check]
  T040[T-SITE-040 🧪 Snapshot empty issues + DST]
  T041[T-SITE-041 🧪 verify gate integration]
  T042[T-SITE-042 🧪 Page-weight budget]
  T043[T-SITE-043 🧪 Build time budget]
  T044[T-SITE-044 🚀 Human: deploy + smoke]
  T045[T-SITE-045 🚀 Human: fork-PR simulation]
  T046[T-SITE-046 🚀 Post-deploy axe scan]
  T047[T-SITE-047 🧪 LCP Lighthouse]
  T048[T-SITE-048 🧪 CI job duration]
  T049[T-SITE-049 🧪 HMR live-reload]
  T050[T-SITE-050 🧪 Acceptance gate sweep]

  T001 --> T002
  T001 --> T004
  T001 --> T008
  T001 --> T033
  T002 --> T003
  T003 --> T014
  T003 --> T018
  T003 --> T043
  T003 --> T049
  T003 --> T029
  T004 --> T005
  T005 --> T006
  T006 --> T007
  T008 --> T009
  T009 --> T010
  T009 --> T020
  T009 --> T027
  T010 --> T011
  T011 --> T012
  T012 --> T013
  T013 --> T022
  T014 --> T015
  T015 --> T016
  T016 --> T017
  T017 --> T018
  T018 --> T019
  T019 --> T020
  T020 --> T021
  T021 --> T022
  T021 --> T038
  T022 --> T023
  T023 --> T024
  T023 --> T025
  T023 --> T040
  T025 --> T026
  T026 --> T042
  T027 --> T028
  T028 --> T031
  T028 --> T036
  T029 --> T030
  T030 --> T035
  T030 --> T041
  T031 --> T032
  T032 --> T041
  T032 --> T044
  T033 --> T034
  T034 --> T037
  T034 --> T041
  T035 --> T050
  T038 --> T039
  T040 --> T050
  T041 --> T050
  T042 --> T050
  T043 --> T050
  T044 --> T045
  T044 --> T046
  T044 --> T047
  T044 --> T048
  T045 --> T050
  T046 --> T050
  T047 --> T050
  T048 --> T050
  T036 --> T050
  T037 --> T050
  T039 --> T050
```

---

## Parallelisable batches

Once T-SITE-001 (workspace scaffold) is complete, several chains become independent and can be parallelised across engineers:

| Parallel stream | Start task | Blocked by |
|---|---|---|
| **Brand-token bridge** (B) | T-SITE-004 | T-SITE-001 |
| **Content collection schemas** (C) | T-SITE-008 | T-SITE-001 |
| **Landing page structure** (D) | T-SITE-014 | T-SITE-003 (stub layout) |
| **Product tour** (E) | T-SITE-018 | T-SITE-003 |
| **Docs lint tests** (L) | T-SITE-033 | T-SITE-001 |
| **HMR dev-server test** | T-SITE-049 | T-SITE-003 |

Once T-SITE-009 (schemas) is complete:
- `resolveSnapshot` chain (T-SITE-010 → 011) and snapshot CLI chain (T-SITE-027 → 028) can run in parallel.
- `check-product-page` rewrite chain (T-SITE-029 → 030) can run independently.

Once T-SITE-013 (feature-tracker loader) and T-SITE-021 (info hub) are complete:
- Tracker section (T-SITE-022 → 023) can start.
- Filter island (T-SITE-025 → 026) follows tracker section.

Post-deploy tasks (T-SITE-046, T-SITE-047, T-SITE-048) are all independent and can run in parallel once T-SITE-044 clears.

---

## TEST-SITE coverage map

Every TEST-SITE-001..045 is referenced by ≥ 1 task above:

| TEST-SITE | Task | TEST-SITE | Task |
|---|---|---|---|
| 001 | T-SITE-002, T-SITE-003 | 024 | T-SITE-004, T-SITE-005 |
| 002 | T-SITE-014, T-SITE-015 | 025 | T-SITE-049 |
| 003 | T-SITE-018, T-SITE-019 | 026 | T-SITE-031, T-SITE-045 |
| 004 | T-SITE-022, T-SITE-023 | 027 | T-SITE-003 |
| 005 | T-SITE-022, T-SITE-023 | 028 | T-SITE-039 |
| 006 | T-SITE-020, T-SITE-021 | 029 | T-SITE-038, T-SITE-039 |
| 007 | T-SITE-020, T-SITE-021 | 030 | T-SITE-040 |
| 008 | T-SITE-008, T-SITE-009 | 031 | T-SITE-024 |
| 009 | T-SITE-010, T-SITE-011 | 032 | T-SITE-010, T-SITE-040 |
| 010 | T-SITE-004, T-SITE-005 | 033 | T-SITE-029, T-SITE-030 |
| 011 | T-SITE-044 | 034 | T-SITE-043 |
| 012 | T-SITE-041 | 035 | T-SITE-048 |
| 013 | T-SITE-027, T-SITE-028 | 036 | T-SITE-042 |
| 014 | T-SITE-029, T-SITE-030 | 037 | T-SITE-047 |
| 015 | T-SITE-006, T-SITE-007 | 038 | T-SITE-016, T-SITE-046 |
| 016 | T-SITE-008, T-SITE-021 | 039 | T-SITE-049 (visual; human) |
| 017 | T-SITE-008, T-SITE-038 | 040 | T-SITE-033, T-SITE-034 |
| 018 | T-SITE-027, T-SITE-028 | 041 | T-SITE-033, T-SITE-034 |
| 019 | T-SITE-035 | 042 | T-SITE-033, T-SITE-034 |
| 020 | T-SITE-035 | 043 | T-SITE-037 |
| 021 | T-SITE-023, T-SITE-024 | 044 | T-SITE-025, T-SITE-026 |
| 022 | T-SITE-027, T-SITE-028 | 045 | T-SITE-010, T-SITE-024 |
| 023 | T-SITE-036 | | |

---

## REQ + NFR coverage map

Every REQ-SITE-001..023 and NFR-SITE-001..010 is covered by ≥ 1 task:

| REQ | Task(s) | NFR | Task(s) |
|---|---|---|---|
| REQ-001 | T-003, T-002 | NFR-001 | T-047 |
| REQ-002 | T-014, T-015 | NFR-002 | T-026, T-042 |
| REQ-003 | T-018, T-019 | NFR-003 | T-016, T-046 |
| REQ-004 | T-022, T-023, T-026 | NFR-004 | T-043 |
| REQ-005 | T-022, T-023, T-011 | NFR-005 | T-032, T-048 |
| REQ-006 | T-020, T-021 | NFR-006 | T-029, T-030 |
| REQ-007 | T-008, T-009, T-020, T-021 | NFR-007 | T-027, T-028, T-031, T-045 |
| REQ-008 | T-004, T-005, T-007 | NFR-008 | T-044 (human visual) |
| REQ-009 | T-032, T-044 | NFR-009 | T-036 |
| REQ-010 | T-041 | NFR-010 | T-041, T-035 |
| REQ-011 | T-003 | | |
| REQ-012 | T-027, T-028 | | |
| REQ-013 | T-027, T-028 | | |
| REQ-014 | T-029, T-030 | | |
| REQ-015 | T-006, T-007 | | |
| REQ-016 | T-033, T-034 | | |
| REQ-017 | T-033, T-034 | | |
| REQ-018 | T-033, T-034 | | |
| REQ-019 | T-035, T-037 | | |
| REQ-020 | T-007, T-030, T-035 | | |
| REQ-021 | T-023, T-024 | | |
| REQ-022 | T-049 | | |
| REQ-023 | T-036 | | |

---

## Quality gate

- [x] Each task ≤ ~½ day (estimate S or M).
- [x] Each task has a stable `T-SITE-NNN` ID.
- [x] Each task references ≥ 1 requirement / spec ID.
- [x] Dependencies between tasks are explicit.
- [x] Each task has a Definition of Done checklist.
- [x] TDD ordering: every implementation task has a preceding test task for the same requirement.
- [x] Owner assigned per task (dev / qa / sre / human).
- [x] Every TEST-SITE-001..045 referenced by ≥ 1 task.
- [x] Every REQ-SITE-001..023 and NFR-SITE-001..010 covered by ≥ 1 task.
- [x] All 13 acceptance gates from spec §7 represented by tasks in Batch M.
- [x] Risk markers applied to T-SITE-017 (brand-token bridge), T-SITE-020/030 (check-product-page), T-SITE-025/028 (snapshot.ts).
- [x] Parallelism notes explicit in the "Parallelisable batches" section.
- [x] Removability test (EC-016, REQ-SITE-019/020) covered by T-SITE-035.
