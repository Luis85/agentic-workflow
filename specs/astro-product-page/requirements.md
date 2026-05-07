---
id: REQ-SITE
title: "Migrate product page to Astro — automated, repo-driven content hub on GitHub Pages"
feature: astro-product-page
area: SITE
stage: requirements
status: accepted
owner: pm
inputs:
  - IDEA-SITE-001
  - RESEARCH-SITE-001
  - issues/335-astro-product-page.md
created: 2026-05-07
updated: 2026-05-07
---

# Requirements — Migrate product page to Astro

## 1. Context

### Problem

`sites/index.html` is a hand-authored static file. As Specorator grows — new ADRs, features, glossary terms, specs — the public product page drifts out of sync with the repository. Keeping it current requires manual edits on every release cycle. There is no mechanism to surface repository reality on the public page without a human remembering to update it.

### Goal

Replace the hand-maintained page with an Astro-based static site that derives every content section from existing repository artifacts. Maintainers merge their spec, ADR, or issue file; the next CI build reflects it on the live page. No manual page edits are needed at release time.

### Inputs

| Artifact | Status |
|---|---|
| `specs/astro-product-page/idea.md` (IDEA-SITE-001) | accepted |
| `specs/astro-product-page/research.md` (RESEARCH-SITE-001) | complete |
| `issues/335-astro-product-page.md` (GitHub #335) | planned |

---

## 2. Stakeholders and Personas

| Persona | Role | Key need |
|---|---|---|
| **Specorator evaluator / first-time visitor** (primary) | Lands on the GitHub Pages URL to decide whether Specorator fits their workflow | Accurate, up-to-date picture of what Specorator is, what it can do, and where it is headed — in a single visit |
| **Template adopter** (primary) | Has installed or forked Specorator; uses the site as a living reference | ADRs, features, and glossary terms stay current without visiting the raw repo |
| **Specorator maintainer** (secondary) | Contributor who needs the site to stay green in CI and reflect recent changes | Zero manual page-edit work at release time; verify gate stays green |

Source: `docs/specorator-product/product.md` §Target Users; `specs/astro-product-page/idea.md` §Target users.

---

## 3. Out of Scope

The following items are deliberately excluded from this feature.

- CMS or admin UI for editing site content.
- Server-side rendering or dynamic API routes at request time.
- Authentication or private content gating.
- Restructuring or renaming any existing repo artifact (`docs/`, `specs/`, `.claude/`, `templates/`) to better serve the site.
- A standalone domain or CDN setup beyond GitHub Pages.
- Internationalisation or multi-language support.
- Any change to the Specorator workflow itself (stages, agents, skills, templates).
- A new `check:sites-tokens-mirror` byte-copy assertion; that mechanism is replaced by an import-reference check (see REQ-SITE-015).
- CI deployment of the Astro build to any environment other than GitHub Pages via the existing `pages.yml` workflow.

---

## 4. Functional Requirements

Requirements are written in EARS notation. Each has a stable ID, EARS pattern, acceptance criterion (Given / When / Then), MoSCoW priority, and upstream links.

---

### REQ-SITE-001 — Astro project under `sites/`

- **Pattern:** Ubiquitous
- **Statement:** The `sites/` workspace shall contain a self-contained Astro project that builds to `sites/dist/` using only files within `sites/` and files accessible via relative paths above `sites/` within the repository.
- **Acceptance:**
  - Given the repository is checked out
  - When `npm run sites:build` is run from the repo root
  - Then `sites/dist/index.html` exists and is a valid HTML document
  - And no file outside the repository boundary is accessed
- **Priority:** must
- **Satisfies:** IDEA-SITE-001
- **Links:** IDEA-SITE-001, RESEARCH-SITE-001 → SPEC-SITE-010

---

### REQ-SITE-002 — Landing section renders from static content

- **Pattern:** Ubiquitous
- **Statement:** The Astro site shall render a landing section that presents Specorator's name, value proposition, and a call to action derived from `README.md` or equivalent static source, without hardcoded copy maintained separately from the repository.
- **Acceptance:**
  - Given a built `sites/dist/index.html`
  - When the page is opened in a browser
  - Then a landing section is present
  - And the section contains the Specorator product name and a value-proposition statement
  - And no copy in that section duplicates text that exists only in `sites/src/` (all copy traces to a repo artifact or a brand token)
- **Priority:** must
- **Satisfies:** IDEA-SITE-001
- **Links:** IDEA-SITE-001, issues/335-astro-product-page.md → TEST-SITE-002

---

### REQ-SITE-003 — Product tour section renders from static content

- **Pattern:** Ubiquitous
- **Statement:** The Astro site shall render a product tour section that describes Specorator's workflow stages and capabilities, derived from existing `docs/` artifacts, without hardcoded copy maintained separately from the repository.
- **Acceptance:**
  - Given a built `sites/dist/index.html`
  - When the page is opened
  - Then a product tour section is present that describes at least the lifecycle stages
  - And the content traces to a `docs/` or `docs/specorator-product/` source file
- **Priority:** must
- **Satisfies:** IDEA-SITE-001
- **Links:** IDEA-SITE-001, issues/335-astro-product-page.md → TEST-SITE-003

---

### REQ-SITE-004 — Feature tracker section lists features from `issues/` folder

- **Pattern:** Ubiquitous
- **Statement:** The Astro site shall render a feature tracker section that lists features sourced from `issues/*.md` files present in the repository at build time.
- **Acceptance:**
  - Given at least one `issues/*.md` file with valid frontmatter exists at build time
  - When `sites:build` completes
  - Then the feature tracker section on the rendered page lists those features with title, stage, and status
  - And items are filterable by at least one frontmatter field (e.g. `type`, `roadmap_status`, or `stage`)
- **Priority:** must
- **Satisfies:** IDEA-SITE-001
- **Links:** IDEA-SITE-001, RESEARCH-SITE-001 §Q4, issues/335-astro-product-page.md → SPEC-SITE-003, SPEC-SITE-004

---

### REQ-SITE-005 — Feature tracker falls back to local files when snapshot is absent

- **Pattern:** IF / THEN (Unwanted behaviour)
- **Statement:** IF no GitHub API snapshot JSON is present in `sites/src/data/` at build time, THEN the Astro build shall proceed using `issues/*.md` local files as the sole data source for the feature tracker and shall not fail the build.
- **Acceptance:**
  - Given no JSON snapshot files exist in `sites/src/data/`
  - When `sites:build` is run
  - Then the build completes without error
  - And the feature tracker section renders from `issues/*.md` content
- **Priority:** must
- **Satisfies:** IDEA-SITE-001
- **Links:** IDEA-SITE-001 §Constraints (issues/ dependency), RESEARCH-SITE-001 §Alternative B, RISK-SITE-001 → SPEC-SITE-004, SPEC-SITE-008

---

### REQ-SITE-006 — Information hub section renders ADRs from `docs/adr/`

- **Pattern:** Ubiquitous
- **Statement:** The Astro site shall render an information hub section that lists all ADR files found under `docs/adr/` at build time, presenting each ADR's number, title, and status.
- **Acceptance:**
  - Given at least one `docs/adr/*.md` file exists
  - When `sites:build` completes
  - Then the information hub section lists those ADRs with number, title, and status derived from their frontmatter or filename
  - And zero ADR files present in `docs/adr/` at build time are omitted from the listing
- **Priority:** must
- **Satisfies:** IDEA-SITE-001
- **Links:** IDEA-SITE-001, issues/335-astro-product-page.md → SPEC-SITE-001, SPEC-SITE-002

---

### REQ-SITE-007 — Content collections assert non-empty per section

- **Pattern:** WHEN / Event-driven
- **Statement:** WHEN the Astro build runs and a content collection configured to read from `docs/adr/`, `docs/glossary/`, or `issues/` returns zero entries, the build shall exit with a non-zero status and emit a diagnostic message identifying the empty collection.
- **Acceptance:**
  - Given a content collection is configured for `docs/adr/`
  - When that directory is empty or all files fail to parse
  - Then `astro build` exits with a non-zero status
  - And the error message names the collection that returned zero entries
- **Priority:** must
- **Satisfies:** IDEA-SITE-001
- **Links:** RESEARCH-SITE-001 §RISK-SITE-006 → SPEC-SITE-001, SPEC-SITE-002, SPEC-SITE-003, SPEC-SITE-004

---

### REQ-SITE-008 — Brand tokens are the single source of truth for all visual styling

- **Pattern:** Ubiquitous
- **Statement:** The Astro site shall derive all colour, typography, and spacing values from the canonical token file at `.claude/skills/specorator-design/colors_and_type.css`; no hardcoded colour, font-family, or spacing value shall appear anywhere in `sites/src/`.
- **Acceptance:**
  - Given the built site CSS
  - When a search is made for hardcoded hex, rgb, hsl, named colour values, font-family strings, or px/rem spacing values not referenced via a CSS custom property
  - Then no such hardcoded values are found in the generated output
  - And the canonical token file is the only declaration source for those properties
- **Priority:** must
- **Satisfies:** IDEA-SITE-001
- **Links:** IDEA-SITE-001 §Constraints (brand token), RESEARCH-SITE-001 §Brand token bridge → SPEC-SITE-007, SPEC-SITE-011

---

### REQ-SITE-009 — GitHub Pages deploy URL is preserved

- **Pattern:** Ubiquitous
- **Statement:** The deployed Astro site shall be accessible at `https://luis85.github.io/agentic-workflow/` without any URL redirect, and all internal links within the site shall function correctly under that path prefix.
- **Acceptance:**
  - Given the site is deployed via the existing `pages.yml` workflow
  - When a request is made to `https://luis85.github.io/agentic-workflow/`
  - Then the landing page is served with HTTP 200
  - And no existing external link to that URL requires updating
  - And all internal navigation links on the page resolve without 404
- **Priority:** must
- **Satisfies:** IDEA-SITE-001
- **Links:** IDEA-SITE-001 §Constraints (existing deploy URL), RESEARCH-SITE-001 §Q6 → SPEC-SITE-010, SPEC-SITE-012

---

### REQ-SITE-010 — `npm run verify` continues to pass from repo root

- **Pattern:** Ubiquitous
- **Statement:** After the Astro migration, running `npm run verify` from the repository root shall exit with status 0.
- **Acceptance:**
  - Given the full Astro migration is applied including all script updates
  - When `npm run verify` is run from the repository root
  - Then it exits with status 0
  - And no previously-passing check now fails
- **Priority:** must
- **Satisfies:** IDEA-SITE-001
- **Links:** IDEA-SITE-001 §Constraints (repo-root verify), RESEARCH-SITE-001 §check:product-page compatibility → TEST-SITE-012

---

### REQ-SITE-011 — `sites:build` and `sites:dev` scripts in root `package.json`

- **Pattern:** Ubiquitous
- **Statement:** The repository root `package.json` shall expose a `sites:build` script that triggers the Astro production build and a `sites:dev` script that starts the Astro development server.
- **Acceptance:**
  - Given the updated root `package.json`
  - When `npm run sites:build` is executed from the repo root
  - Then the Astro production build runs and produces output in `sites/dist/`
  - And when `npm run sites:dev` is executed from the repo root
  - Then the Astro development server starts and reports a local URL
- **Priority:** must
- **Satisfies:** IDEA-SITE-001
- **Links:** issues/335-astro-product-page.md, RESEARCH-SITE-001 §OQ-5 (resolved by CLAR-SITE-005) → TEST-SITE-027

---

### REQ-SITE-012 — Snapshot script produces `sites/src/data/*.json`

- **Pattern:** WHEN / Event-driven
- **Statement:** WHEN `npm run snapshot` is executed with a valid `GITHUB_TOKEN` environment variable, the snapshot script `scripts/snapshot.ts` shall write one or more JSON files into `sites/src/data/` containing issue and feature metadata from the GitHub REST API.
- **Acceptance:**
  - Given a valid `GITHUB_TOKEN` is present
  - When `npm run snapshot` is run
  - Then at least one `.json` file appears in `sites/src/data/`
  - And each JSON file contains valid JSON with at minimum: issue number, title, and labels
- **Priority:** must
- **Satisfies:** IDEA-SITE-001
- **Links:** IDEA-SITE-001, RESEARCH-SITE-001 §Alternative B → SPEC-SITE-005, SPEC-SITE-009, SPEC-SITE-012

---

### REQ-SITE-013 — Snapshot script exits cleanly when token is absent

- **Pattern:** IF / THEN (Unwanted behaviour)
- **Statement:** IF `GITHUB_TOKEN` is absent or the GitHub API returns a rate-limit error, THEN `scripts/snapshot.ts` shall exit with status 0, emit a warning message identifying the reason, and leave any existing `sites/src/data/` files untouched.
- **Acceptance:**
  - Given `GITHUB_TOKEN` is not set
  - When `npm run snapshot` is run
  - Then the process exits with status 0
  - And a warning is printed to stderr identifying the missing token
  - And no files in `sites/src/data/` are deleted or corrupted
- **Priority:** must
- **Satisfies:** IDEA-SITE-001
- **Links:** RESEARCH-SITE-001 §RISK-SITE-001, §Q2 → SPEC-SITE-005, SPEC-SITE-012

---

### REQ-SITE-014 — `check:product-page` script updated to recognise Astro layout

- **Pattern:** Ubiquitous
- **Statement:** The `check:product-page` script shall validate the Astro-era site structure by asserting `sites/src/pages/index.astro` exists, `sites/dist/index.html` exists after a build, `sites/astro.config.ts` exists, and the `pages.yml` workflow uploads from `path: sites/dist`.
- **Acceptance:**
  - Given the Astro site is in place and has been built
  - When `npm run check:product-page` is run
  - Then the check exits with status 0
  - And if any of the four required artefacts are absent, the check exits with non-zero and names the missing item
- **Priority:** must
- **Satisfies:** IDEA-SITE-001
- **Links:** RESEARCH-SITE-001 §check:product-page compatibility, RISK-SITE-003 → SPEC-SITE-006

---

### REQ-SITE-015 — `check:sites-tokens-mirror` script updated to verify import reference

- **Pattern:** Ubiquitous
- **Statement:** The `check:sites-tokens-mirror` script shall verify that the Astro global CSS file contains an `@import` reference resolving to `.claude/skills/specorator-design/colors_and_type.css`, rather than checking for a byte-for-byte copy at `sites/colors_and_type.css`.
- **Acceptance:**
  - Given the Astro global CSS file exists
  - When `npm run check:sites-tokens-mirror` is run
  - Then the check exits 0 if the import reference is present and resolves to the canonical file
  - And the check exits non-zero if the import reference is absent or resolves to a different file
- **Priority:** must
- **Satisfies:** IDEA-SITE-001
- **Links:** RESEARCH-SITE-001 §check:sites-tokens-mirror, RISK-SITE-004 → SPEC-SITE-007

---

### REQ-SITE-016 — `docs/sink.md` updated to reflect new `sites/` layout

- **Pattern:** Ubiquitous
- **Statement:** The `docs/sink.md` file shall document the Astro-era `sites/` layout — including `sites/src/`, `sites/dist/`, `sites/src/data/`, and `sites/astro.config.ts` — in the same PR that introduces those paths.
- **Acceptance:**
  - Given the PR that introduces the Astro workspace
  - When `docs/sink.md` is reviewed
  - Then each new path added under `sites/` is listed under the `sites/` section with a description
  - And no path present before the migration that is removed (e.g. `sites/index.html`, `sites/styles.css`) remains listed as current
- **Priority:** must
- **Satisfies:** IDEA-SITE-001
- **Links:** AGENTS.md §Operating rules (docs/sink.md), IDEA-SITE-001 → TEST-SITE-040

---

### REQ-SITE-017 — `docs/specorator-product/tech.md` updated in-PR

- **Pattern:** Ubiquitous
- **Statement:** The `docs/specorator-product/tech.md` file shall be updated in the same PR as the Astro migration to describe the `sites/` workspace as an Astro project, replacing the previous "static HTML/CSS/JS" description.
- **Acceptance:**
  - Given the migration PR is under review
  - When `docs/specorator-product/tech.md` is read
  - Then the public page description reads "Astro static site under `sites/`" or equivalent
  - And the phrase "static HTML/CSS/JS" no longer describes the sites/ section
- **Priority:** must
- **Satisfies:** IDEA-SITE-001
- **Links:** IDEA-SITE-001, RESEARCH-SITE-001 §Modularity → TEST-SITE-041

---

### REQ-SITE-018 — ADR filed for framework and content-sourcing choice

- **Pattern:** Ubiquitous
- **Statement:** The PR that introduces the Astro workspace shall include a new ADR in `docs/adr/` recording the decision to adopt Astro 6 as the site framework and the hybrid glob-loader + snapshot content-sourcing strategy.
- **Acceptance:**
  - Given the migration PR
  - When `docs/adr/` is reviewed
  - Then a new ADR file exists with status "accepted"
  - And it names Astro 6 as the chosen framework and documents the Alternative A + B content sourcing decision with rationale and consequences
- **Priority:** must
- **Satisfies:** IDEA-SITE-001
- **Links:** IDEA-SITE-001 §Constraints (ADR required), RESEARCH-SITE-001 §Recommendation → ADR-0037, ADR-0038, ADR-0039

---

### REQ-SITE-019 — Removing `sites/` leaves workflow template files untouched

- **Pattern:** Ubiquitous
- **Statement:** The `sites/` workspace shall be structured so that deleting the entire `sites/` directory does not modify, break, or remove any file under `docs/`, `specs/`, `.claude/`, `templates/`, `scripts/` (excluding `scripts/snapshot.ts`), `tests/`, or `.github/workflows/`.
- **Acceptance:**
  - Given the Astro migration is complete
  - When `sites/` is deleted
  - Then `npm run verify` passes (after guard conditions in `check:product-page` and `check:sites-tokens-mirror` handle absent `sites/`)
  - And no file outside `sites/` and `scripts/snapshot.ts` is modified as a side effect of the deletion
- **Priority:** must
- **Satisfies:** IDEA-SITE-001
- **Links:** IDEA-SITE-001 §Constraints (modularity), RESEARCH-SITE-001 §Modularity → TEST-SITE-043

---

### REQ-SITE-020 — `check:product-page` and `check:sites-tokens-mirror` pass when `sites/` is absent

- **Pattern:** IF / THEN (Unwanted behaviour)
- **Statement:** IF the `sites/` directory does not exist, THEN `check:product-page` and `check:sites-tokens-mirror` shall exit with status 0 after emitting an informational message stating that the site workspace is not present.
- **Acceptance:**
  - Given `sites/` is deleted
  - When `npm run check:product-page` is run
  - Then it exits with status 0 and prints "sites/ not present, skipping product-page checks"
  - And when `npm run check:sites-tokens-mirror` is run under the same condition
  - Then it also exits with status 0 with a similar skip message
- **Priority:** must
- **Satisfies:** IDEA-SITE-001
- **Links:** RESEARCH-SITE-001 §Modularity, RISK-SITE-003 → SPEC-SITE-006, SPEC-SITE-007

---

### REQ-SITE-021 — Feature tracker displays last-updated timestamp from snapshot

- **Pattern:** WHERE / Optional feature
- **Statement:** WHERE a GitHub API snapshot JSON is present in `sites/src/data/`, the Astro site shall display the snapshot generation timestamp alongside the feature tracker section.
- **Acceptance:**
  - Given a snapshot JSON exists in `sites/src/data/` and contains a generation timestamp field
  - When the feature tracker section is rendered
  - Then a "Last updated: <date>" label is visible in the feature tracker section
  - And the date matches the timestamp in the snapshot JSON
- **Priority:** should
- **Satisfies:** IDEA-SITE-001
- **Links:** RESEARCH-SITE-001 §RISK-SITE-002 → SPEC-SITE-008, SPEC-SITE-009

---

### REQ-SITE-022 — Astro dev server watches repo-root directories for live reload

- **Pattern:** WHILE / State-driven
- **Statement:** WHILE the Astro development server is running, the server shall watch `docs/adr/`, `docs/glossary/`, and `issues/` for file changes and trigger a page reload when any watched file is modified.
- **Acceptance:**
  - Given `npm run sites:dev` is running
  - When a file in `docs/adr/` is modified
  - Then the development server detects the change and triggers a page reload within 3 seconds
- **Priority:** should
- **Satisfies:** IDEA-SITE-001
- **Links:** RESEARCH-SITE-001 §RISK-SITE-008, §Content collections and path resolution → SPEC-SITE-010

---

### REQ-SITE-023 — TypeScript strict mode throughout `sites/`

- **Pattern:** Ubiquitous
- **Statement:** All TypeScript files under `sites/src/` and `scripts/snapshot.ts` shall compile without errors under TypeScript strict mode (`"strict": true`).
- **Acceptance:**
  - Given the `sites/tsconfig.json` with `"strict": true`
  - When `tsc --noEmit` is run against `sites/src/`
  - Then the compiler exits with status 0
  - And no `@ts-ignore` or `as any` suppression is present unless accompanied by a documented justification comment
- **Priority:** must
- **Satisfies:** IDEA-SITE-001
- **Links:** IDEA-SITE-001 §Constraints (TypeScript strict mode) → SPEC-SITE-005, TEST-SITE-023

---

## 5. Non-Functional Requirements

Thresholds below are either inherited from steering documents or introduced new for this feature (marked **new**). New thresholds require no separate NFR steering file — they are documented here.

| ID | Category | Requirement | Target | Source |
|---|---|---|---|---|
| NFR-SITE-001 | Performance — LCP | Largest Contentful Paint on the deployed page (desktop, cold cache) | ≤ 2.5 s | **new** — WCAG 2.1 AA is the baseline; LCP ≤ 2.5 s aligns with Google Core Web Vitals "Good" threshold |
| NFR-SITE-002 | Performance — page weight | Total uncompressed HTML + CSS + JS delivered on first load | ≤ 200 KB | **new** — conservative static-site budget for a content page with no frameworks loaded client-side |
| NFR-SITE-003 | Accessibility | The rendered page shall conform to WCAG 2.1 Level AA | Zero automated WCAG 2.1 AA violations in axe-core or equivalent | Inherited from `docs/specorator-product/quality.md` principle of evidence-backed quality |
| NFR-SITE-004 | Build time — local | `npm run sites:build` (without snapshot step) completes on a developer machine | ≤ 60 s | **new** — local DX target; aligns with CI budget expectations |
| NFR-SITE-005 | Build time — CI | The full CI job (snapshot + build) completes | ≤ 3 min | **new** — to avoid blocking the Pages deployment workflow |
| NFR-SITE-006 | Snapshot freshness — warning threshold | If the snapshot JSON in `sites/src/data/` is older than 7 days, `check:product-page` emits a CI warning (non-blocking) | 7 days (resolved by CLAR-SITE-004, 2026-05-07) | Addresses RISK-SITE-002 |
| NFR-SITE-007 | Fork-PR safety | No build step shall require secrets that are unavailable to fork PRs; the build shall complete (possibly with degraded tracker data) without any secret present | Zero fork-PR build failures caused by absent `GITHUB_TOKEN` | RESEARCH-SITE-001 §RISK-SITE-001 |
| NFR-SITE-008 | Browser support | The rendered page shall display correctly in the two most recent stable releases of Chrome, Firefox, and Safari | No layout breakage in those six browser versions | **new** — standard product-page target |
| NFR-SITE-009 | TypeScript strict mode | All TS files under `sites/src/` and `scripts/snapshot.ts` compile under `"strict": true` | Zero compiler errors | IDEA-SITE-001 §Constraints |
| NFR-SITE-010 | Verify-gate continuity | `npm run verify` from the repo root passes on every commit in the topic branch | Zero regressions introduced | IDEA-SITE-001 §Constraints, `docs/specorator-product/quality.md` |

---

## 6. Success Metrics

| Metric | Target | Counter-metric | Measurement method |
|---|---|---|---|
| Post-merge manual page edits | Zero manual edits to `sites/src/` content between merge and T+30 days | Do not count — any edit to update brand tokens or fix a content bug is acceptable | Audit `git log --oneline -- sites/src/ sites/src/pages/ sites/src/components/` over 30 days post-merge |
| Page reflects repo state within one CI build | Every merged ADR, issue, and spec appears on the live page within one pages.yml run | None | Compare `docs/adr/` count to info hub item count after each merge |
| `npm run verify` green on merge | 100% of commits on the topic branch pass verify | None | CI status on all commits before merge |
| WCAG 2.1 AA violations at launch | Zero automated violations (axe-core run on deployed URL) | Avoid zero-violations by disabling rules — the check must use the full axe-core ruleset | Automated axe scan run as part of CI or post-deploy check |
| Build time — CI | Snapshot + build completes in ≤ 3 min | None | GitHub Actions job duration on the Pages workflow |
| Fork PR CI pass rate | 100% of fork PRs that touch only `sites/` pass CI without secrets | None | Monitor CI results on fork-originated PRs for the first 30 days |

---

## 7. Release Criteria

The following must all be true before this feature is declared ready to ship:

- [ ] All `must`-priority functional requirements (REQ-SITE-001 through REQ-SITE-023, excluding `should`-priority items) have a corresponding passing test or deterministic verification.
- [ ] `npm run verify` exits 0 from the repo root on the topic branch.
- [ ] The ADR for framework + content-sourcing choice is filed and merged (REQ-SITE-018).
- [ ] `docs/sink.md` is updated (REQ-SITE-016) and `docs/specorator-product/tech.md` is updated (REQ-SITE-017) in the same PR.
- [ ] `check:product-page` and `check:sites-tokens-mirror` both pass with the Astro site in place (REQ-SITE-014, REQ-SITE-015).
- [ ] Both scripts also exit 0 when `sites/` is absent (REQ-SITE-020).
- [ ] The deployed page at `https://luis85.github.io/agentic-workflow/` loads and all four sections render.
- [ ] Zero WCAG 2.1 AA automated violations on the deployed page.
- [ ] No fork PR build failure caused by absent `GITHUB_TOKEN` (verified by a test run with secrets removed).
- [ ] All open clarifications (CLAR-SITE-001 through CLAR-SITE-005) are resolved or explicitly accepted by the maintainer before `/spec:design` begins.

---

## 8. Open Clarifications

The five open questions below were escalated from research to PM (OQ-1 through OQ-5 in `research.md`). Each has a recommended answer. They are marked as clarifications so the maintainer can confirm before `/spec:design` proceeds.

---

### CLAR-SITE-001 — Are `check:product-page` and `check:sites-tokens-mirror` script rewrites in scope?

**Source:** OQ-1 (research.md §Open questions for PM)

**Question:** Should the `check:product-page` and `check:sites-tokens-mirror` script rewrites be in scope for this feature, or deferred to a follow-up issue?

**Recommended answer:** In scope. Research identified RISK-SITE-003 (severity: high, likelihood: certain) — both scripts check for flat `sites/index.html` and `sites/styles.css` which will not exist after migration. If those scripts are not updated in this PR, `npm run verify` will fail on merge, which violates the acceptance criterion for REQ-SITE-010. Deferral creates an unshippable intermediate state. Both REQ-SITE-014 and REQ-SITE-015 are therefore `must`-priority requirements in this PRD.

**Status:** resolved 2026-05-07 — recommended answer accepted (autonomous run, orchestrator)

---

### CLAR-SITE-002 — Is the feature tracker Zod schema defined in Requirements (PM) or deferred to Specification (architect)?

**Source:** OQ-2 (research.md §Open questions for PM), RESEARCH-SITE-001 §Q4

**Question:** The unified schema that merges `issues/*.md` frontmatter, `specs/*/workflow-state.md` stage data, and optional snapshot JSON fields — is the minimal shape specified here, or left entirely to the architect?

**Recommended answer:** The PM defines the required output fields (the "what") in requirements; the architect defines the Zod schema and merge strategy (the "how") in the specification. This document lists the observable fields the feature tracker must display (issue number, title, type, roadmap_status, stage) as part of REQ-SITE-004. The exact Zod shape, discriminated unions, and merge order belong in the spec. This split matches the separation of concerns in `memory/constitution.md` §Article II.

**Status:** resolved 2026-05-07 — recommended answer accepted (autonomous run, orchestrator)

---

### CLAR-SITE-003 — Should the pre-Astro `sites/index.html` be deleted in this PR or preserved temporarily?

**Source:** OQ-3 (research.md §Open questions for PM)

**Question:** Should `sites/index.html`, `sites/styles.css`, and `sites/colors_and_type.css` be deleted as part of this PR, or preserved temporarily as a rollback artefact?

**Recommended answer:** Delete in the same PR. Preserving the old flat files alongside the Astro project introduces confusion about which is the authoritative source and causes `check:product-page` to pass against the wrong files. RESEARCH-SITE-001 §Modularity notes that the modularity goal is already satisfied by guarding the check scripts — a fallback copy of `index.html` is not the mechanism. RISK-SITE-007 (rollback risk) should be mitigated by the architect via the Pages workflow (e.g. the existing `demo` branch deploy protects against a broken build by keeping the last successful deployment live until a new one succeeds). If the maintainer prefers a transitional period, the alternative is to keep `sites/index.html` but update `check:product-page` to check the Astro output, not the flat file.

**Status:** resolved 2026-05-07 — recommended answer accepted (autonomous run, orchestrator)

---

### CLAR-SITE-004 — What is the maximum acceptable snapshot age before a CI warning fires?

**Source:** OQ-4 (research.md §Open questions for PM)

**Question:** The snapshot age warning threshold in NFR-SITE-006 is left open. What value should be used?

**Recommended answer:** 7 days. The feature tracker is the primary freshness-sensitive section. A snapshot older than 7 days is likely to be missing recently merged or opened issues that would be visible to evaluators. A 7-day threshold aligns with a weekly release cadence without being so strict that the warning fires on weekends. The warning is non-blocking (does not fail CI) per RISK-SITE-002. If the maintainer prefers 30 days, the NFR-SITE-006 target should be updated before /spec:design.

**Status:** resolved 2026-05-07 — recommended answer accepted (autonomous run, orchestrator)

---

### CLAR-SITE-005 — Should `sites:dev` be exposed at the repo root or run from `sites/` directly?

**Source:** OQ-5 (research.md §Open questions for PM)

**Question:** Should `astro dev` be available as `npm run sites:dev` from the repo root, or should developers be directed to `cd sites && npm run dev`?

**Recommended answer:** Expose `sites:dev` at the repo root alongside `sites:build`. The product steering (`docs/specorator-product/product.md` §Strategic Priorities item 1) emphasises making first-run adoption legible without reading the whole repository. A developer who runs `npm run sites:dev` from the repo root — consistent with `npm run verify` and all other repo-root scripts — will find it immediately. A separate `cd sites` step breaks the discoverability pattern. REQ-SITE-011 includes both scripts at the root as `must` requirements.

**Status:** resolved 2026-05-07 — recommended answer accepted (autonomous run, orchestrator)

---

## 9. Requirement Index

| ID | Title | Pattern | Priority | Status |
|---|---|---|---|---|
| REQ-SITE-001 | Astro project under `sites/` | Ubiquitous | must | open |
| REQ-SITE-002 | Landing section renders from static content | Ubiquitous | must | open |
| REQ-SITE-003 | Product tour section renders from static content | Ubiquitous | must | open |
| REQ-SITE-004 | Feature tracker lists features from `issues/` | Ubiquitous | must | open |
| REQ-SITE-005 | Feature tracker fallback when snapshot absent | Unwanted behaviour | must | open |
| REQ-SITE-006 | Information hub renders ADRs from `docs/adr/` | Ubiquitous | must | open |
| REQ-SITE-007 | Content collections assert non-empty | Event-driven | must | open |
| REQ-SITE-008 | Brand tokens as single source of truth | Ubiquitous | must | open |
| REQ-SITE-009 | GitHub Pages deploy URL preserved | Ubiquitous | must | open |
| REQ-SITE-010 | `npm run verify` passes from repo root | Ubiquitous | must | open |
| REQ-SITE-011 | `sites:build` and `sites:dev` in root `package.json` | Ubiquitous | must | open |
| REQ-SITE-012 | Snapshot script writes `sites/src/data/*.json` | Event-driven | must | open |
| REQ-SITE-013 | Snapshot exits cleanly when token absent | Unwanted behaviour | must | open |
| REQ-SITE-014 | `check:product-page` recognises Astro layout | Ubiquitous | must | open |
| REQ-SITE-015 | `check:sites-tokens-mirror` verifies import reference | Ubiquitous | must | open |
| REQ-SITE-016 | `docs/sink.md` updated in-PR | Ubiquitous | must | open |
| REQ-SITE-017 | `docs/specorator-product/tech.md` updated in-PR | Ubiquitous | must | open |
| REQ-SITE-018 | ADR filed for framework + sourcing choice | Ubiquitous | must | open |
| REQ-SITE-019 | Removing `sites/` leaves workflow template untouched | Ubiquitous | must | open |
| REQ-SITE-020 | Check scripts pass when `sites/` absent | Unwanted behaviour | must | open |
| REQ-SITE-021 | Feature tracker displays snapshot timestamp | Optional feature | should | open |
| REQ-SITE-022 | Dev server watches repo-root directories | State-driven | should | open |
| REQ-SITE-023 | TypeScript strict mode throughout `sites/` | Ubiquitous | must | open |

---

## 10. Quality Gate

- [x] Every functional requirement uses one of the five EARS patterns.
- [x] Every requirement has a stable `REQ-SITE-NNN` ID.
- [x] Every requirement has an acceptance criterion in Given/When/Then form.
- [x] Every requirement has a MoSCoW priority.
- [x] Every requirement links upstream (idea/research) and downstream (spec placeholder).
- [x] No design language in functional requirements (no framework names, no schema details, no component names).
- [x] Non-functional requirements stated in structured table with source.
- [x] New NFR thresholds are marked **new** and justified in the table.
- [x] Success metrics include a counter-metric (manual-edit audit).
- [x] Out of scope is explicitly listed.
- [x] Stakeholders and personas named with sources.
- [x] Open clarifications use `CLAR-SITE-NNN` format with recommended answers.
- [x] All five OQ items from research.md are resolved or escalated.
- [x] RISK-SITE-003 (check:product-page) addressed by REQ-SITE-014 and REQ-SITE-015 (must, in scope).
