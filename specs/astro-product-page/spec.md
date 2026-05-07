---
id: SPECDOC-SITE-001
title: "Migrate product page to Astro — Specification"
stage: specification
feature: astro-product-page
area: SITE
status: accepted
owner: architect
inputs:
  - REQ-SITE
  - DESIGN-SITE-001
  - ARC42-SITE-001
adrs:
  - ADR-0037
  - ADR-0038
  - ADR-0039
created: 2026-05-07
updated: 2026-05-07
---

# Specification — Migrate product page to Astro

Implementation-ready contracts. The spec is precise enough that two independent teams could implement it and produce indistinguishable behaviour. Inherits the architectural baseline from `specs/astro-product-page/design.md` Part C and `specs/astro-product-page/arc42-questionnaire.md`. Three ADRs already lock the load-bearing decisions (ADR-0037, ADR-0038, ADR-0039); this spec defines the precise field shapes, signatures, edge cases, and observability that the planner and qa agents need to decompose into tasks and tests.

## Scope

**In scope.** Every public surface introduced or rewritten by this feature: the four Astro content collections (`adrs`, `glossary`, `workflowStates`, `features`); the snapshot CLI at `scripts/snapshot.ts`; the rewritten `check:product-page` and `check:sites-tokens-mirror` scripts; the Astro project configuration; the brand-token bridge in `sites/src/styles/global.css`; the `pages.yml` workflow update; the four-touchpoint deletion contract from REQ-SITE-019.

**Out of scope.** UX flows (Part A of `design.md`), visual component shapes (Part B), client-side filter UI markup (defined in Part B §B.2). This spec defines the data the components consume and the build-time contract that produces it; it does not re-specify Astro component templates.

---

## Module map

Every file or directory the implementation creates or modifies. Grouped by component. One-line purpose each. The four `★` rows are the touchpoint contract from REQ-SITE-019.

### Astro workspace (`sites/`)

| Path | Purpose |
|---|---|
| `sites/package.json` | Astro workspace manifest. Pins `astro@^6`, `@tailwindcss/vite@^4`, `tailwindcss@^4`, `typescript@^6`, `zod@^3`. Engines: `node>=22`. Independent lockfile. |
| `sites/package-lock.json` | Workspace lockfile produced by `npm install` inside `sites/`. Committed. |
| `sites/astro.config.ts` | Astro config — `output: 'static'`, `base: '/agentic-workflow/'`, `outDir: './dist'`, `vite.server.fs.allow` for repo root + `docs/` + `specs/` + `issues/` + `.claude/skills/specorator-design/`, registers `@tailwindcss/vite()` integration. |
| `sites/tsconfig.json` | TypeScript strict-mode config. `extends: 'astro/tsconfigs/strict'`, `compilerOptions.strict: true`, `noUncheckedIndexedAccess: true`. |
| `sites/.gitignore` | Excludes `dist/`, `src/data/` (snapshot artefact), `node_modules/`. Re-includes `src/data/.gitkeep`. |
| `sites/.gitkeep` not used; instead `sites/src/data/.gitkeep` | (see below) |
| `sites/README.md` | One-screen workspace overview. Document `cd sites && npm install` and that JS is required only for filtering (RISK-SITE-010). |
| `sites/src/data/.gitkeep` | Empty placeholder so the snapshot output directory exists at clone time. The directory is otherwise gitignored. |
| `sites/src/content/config.ts` | Declares all four content collections and exports their Zod schemas (`AdrSchema`, `GlossarySchema`, `WorkflowStateSchema`, `FeatureSchema`). Wires the custom feature-tracker loader. |
| `sites/src/content/loaders/feature-tracker.ts` | Custom Astro Content Loader implementing the hybrid `issues/*.md` + snapshot + workflow-state merge per ADR-0039 and `design.md` §C.4.2. |
| `sites/src/content/loaders/snapshot-resolver.ts` | Pure function `resolveSnapshot(opts)` that loads, validates, and returns the snapshot JSON or `null`. Imported by `feature-tracker.ts`; testable in isolation. |
| `sites/src/styles/global.css` | Single token-bridge file. `@import 'tailwindcss';` then `@import '../../../.claude/skills/specorator-design/colors_and_type.css';` then `@theme inline { … }`. |
| `sites/src/layouts/BaseLayout.astro` | Root layout — imports `global.css`, renders `<html lang="en">`, `<head>` with skip-link target `<main id="main-content">`, slots page body. |
| `sites/src/pages/index.astro` | Single route. Composes `SiteHeader`, `HeroSection`, `TourSection`, `TrackerSection`, `InfoHubSection`, `SiteFooter`. Reads collections via `getCollection()`. |
| `sites/src/components/SiteHeader.astro` | Sticky nav per Part B §B.2. |
| `sites/src/components/SkipLink.astro` | Off-screen skip link. |
| `sites/src/components/HeroSection.astro` | Two-column hero. |
| `sites/src/components/StatusPill.astro` | Generic status pill. |
| `sites/src/components/ProofGrid.astro` | Three-up stat block. |
| `sites/src/components/TourSection.astro` | Product-tour wrapper. |
| `sites/src/components/StageRail.astro` | Scrollable stage rail. |
| `sites/src/components/StagePill.astro` | Lane-coloured stage pill. |
| `sites/src/components/TrackerSection.astro` | Feature-tracker wrapper. |
| `sites/src/components/FilterGroup.astro` | Toggle-button group; the only `client:load` island. |
| `sites/src/components/FilterChip.astro` | Single toggle button. |
| `sites/src/components/ClearFilterButton.astro` | Plain `<button>` to reset the active filter. |
| `sites/src/components/TrackerList.astro` | Semantic `<ul>` of tracker entries. |
| `sites/src/components/TrackerItem.astro` | Single feature row. |
| `sites/src/components/InlineBanner.astro` | `role="note"` banner for stale / no-snapshot states. |
| `sites/src/components/EmptyState.astro` | `role="status"` empty-collection block. |
| `sites/src/components/InfoHubSection.astro` | Info-hub wrapper. |
| `sites/src/components/AdrList.astro` | `<ul>` of ADR rows. |
| `sites/src/components/AdrItem.astro` | Single ADR row. |
| `sites/src/components/GlossaryList.astro` | `<dl>` of glossary terms. |
| `sites/src/components/SiteFooter.astro` | Footer band. |
| `sites/src/components/LastUpdated.astro` | Timestamp under tracker section header. |
| `sites/src/scripts/filter.ts` | Client-side filter logic for `FilterGroup`. Bundled via `client:load`. ≤ 5 KB minified (NFR-SITE-002, decision D-09). |
| `sites/public/assets/specorator-mark.svg` | Brand mark referenced by `SiteHeader`. Sourced from `.claude/skills/specorator-design/`. |
| `sites/public/assets/specorator-workflow.svg` | Workflow diagram referenced by `HeroSection`. |

### Repo-root scripts (★ touchpoints outside `sites/`)

| Path | Purpose |
|---|---|
| `scripts/snapshot.ts` ★ | New CLI. Calls GitHub REST API, writes `sites/src/data/issues.json` atomically, never fails CI. Spec §SPEC-SITE-005. |
| `scripts/check-product-page.ts` ★ | Rewritten. Validates Astro layout, snapshot freshness, `pages.yml` upload path. Skips when `sites/` absent. Spec §SPEC-SITE-006. |
| `scripts/check-sites-tokens-mirror.ts` ★ | Rewritten. Verifies the `@import` reference in `global.css` resolves to the canonical token file. Skips when `sites/` absent. Spec §SPEC-SITE-007. |
| `scripts/fix-sites-tokens.ts` | **Deleted** per design.md §C.5 D-03. The `fix:sites-tokens` npm script is removed from root `package.json`. |

### Repo-root config and CI

| Path | Purpose |
|---|---|
| `package.json` (root) | Adds `sites:install`, `sites:dev`, `sites:build`, `sites:preview`, `snapshot` scripts. Removes `fix:sites-tokens`. Adds `@octokit/rest@^21` and `tsx` (existing) to `dependencies` per design.md §C.5 D-08. |
| `.github/workflows/pages.yml` ★ | Adds Node 22 setup, `npm ci` inside `sites/`, gated `npm run snapshot`, `npx astro build`, changes upload `path:` from `sites` to `sites/dist`. |
| `docs/sink.md` | Updated `sites/` section (REQ-SITE-016): adds `sites/src/`, `sites/dist/`, `sites/src/data/`, `sites/astro.config.ts`. Removes `sites/index.html`, `sites/styles.css`, `sites/colors_and_type.css`. |
| `docs/specorator-product/tech.md` | Updated description (REQ-SITE-017): "Astro static site under `sites/`" replaces "static HTML/CSS/JS". |

### Files removed by this PR

| Path | Reason |
|---|---|
| `sites/index.html` | Replaced by `sites/src/pages/index.astro`. CLAR-SITE-003. |
| `sites/styles.css` | Replaced by `sites/src/styles/global.css`. CLAR-SITE-003. |
| `sites/colors_and_type.css` | Byte-mirror retired by ADR-0038; the `@import` in `global.css` references the canonical file directly. |
| `sites/README.md` (existing) | Re-authored for the Astro workspace. |
| `scripts/fix-sites-tokens.ts` | Decision D-03. |

---

## Interfaces

Every public interface specifies signature, behaviour, pre/post-conditions, side effects, errors, and upstream REQ links.

### SPEC-SITE-001 — Content collection: `adrs`

- **Kind:** Astro content collection (filesystem-backed via `glob()` loader).
- **Signature (TypeScript / Zod):**
  ```ts
  // sites/src/content/config.ts
  import { defineCollection, z } from 'astro:content';
  import { glob } from 'astro/loaders';

  export const AdrStatusEnum = z.enum([
    'proposed', 'accepted', 'superseded', 'deprecated', 'rejected',
  ]);

  export const AdrSchema = z.object({
    id:       z.string().regex(/^ADR-\d{4}$/),  // derived from filename or frontmatter
    number:   z.number().int().nonnegative(),   // numeric form of id
    title:    z.string().min(1).max(200),
    status:   AdrStatusEnum,
    date:     z.string().regex(/^\d{4}-\d{2}-\d{2}$/).optional(),
    slug:     z.string().regex(/^[a-z0-9][a-z0-9-]*$/),
    supersedes:    z.array(z.string().regex(/^ADR-\d{4}$/)).default([]),
    superseded_by: z.string().regex(/^ADR-\d{4}$/).optional(),
  });

  const adrs = defineCollection({
    loader: glob({ pattern: '**/*.md', base: '../../docs/adr' }),
    schema: AdrSchema,
  });
  ```
- **Behaviour:**
  - Globs `docs/adr/*.md` from the repo root (relative to `sites/` project root).
  - Parses each file's YAML frontmatter; extracts `id`, `title`, `status`, `date`, `supersedes`, `superseded_by`. When frontmatter omits `id`, derive it from the filename prefix (`NNNN-slug.md` → `ADR-NNNN`).
  - Validates against `AdrSchema`. On schema failure, logs the file path and error to stderr and **excludes that entry**. Build only fails if the collection ends up empty (REQ-SITE-007).
  - Sorts the resulting array by `number` descending (newest ADR first) at consumption time in `index.astro`.
- **Pre-conditions:** `docs/adr/` exists at build time and contains ≥ 1 `.md` file with parseable frontmatter (or filename matching `NNNN-*.md`).
- **Post-conditions:** `getCollection('adrs')` returns a typed array conforming to `AdrSchema`. Every entry has a stable `slug` for outbound links.
- **Side effects:** Build-time only filesystem reads. No writes.
- **Errors:**
  - `EMPTY_COLLECTION_ADRS` — exit non-zero with stderr `[astro-product-page] Content collection "adrs" returned zero entries. Build aborted. Add at least one valid file to docs/adr/ before building.` (REQ-SITE-007).
  - `MALFORMED_FRONTMATTER` — log `[astro-product-page] adrs: skipping <file>: <zod issue>`; entry excluded; build continues.
- **Satisfies:** REQ-SITE-006, REQ-SITE-007.

### SPEC-SITE-002 — Content collection: `glossary`

- **Kind:** Astro content collection (filesystem-backed via `glob()` loader).
- **Signature:**
  ```ts
  export const GlossarySchema = z.object({
    term:        z.string().min(1).max(120),
    slug:        z.string().regex(/^[a-z0-9][a-z0-9-]*$/),
    definition:  z.string().min(1).max(280),  // one-line definition rendered in the hub
    aliases:     z.array(z.string().min(1)).default([]),
    related:     z.array(z.string().min(1)).default([]),  // slugs of related terms
  });

  const glossary = defineCollection({
    loader: glob({ pattern: '**/*.md', base: '../../docs/glossary' }),
    schema: GlossarySchema,
  });
  ```
- **Behaviour:**
  - Globs `docs/glossary/*.md`. Each file is one term per ADR-0010.
  - `term` and `definition` come from frontmatter; if `definition` is absent, fall back to the first non-frontmatter paragraph trimmed to 280 chars.
  - `slug` derives from filename when absent in frontmatter.
- **Pre-conditions:** `docs/glossary/` exists and contains ≥ 1 valid file.
- **Post-conditions:** `getCollection('glossary')` returns entries sorted alphabetically by `term` for stable rendering.
- **Errors:**
  - `EMPTY_COLLECTION_GLOSSARY` — symmetric to ADR variant (REQ-SITE-007).
  - `SLUG_COLLISION` — when two files resolve to the same `slug`, log `[astro-product-page] glossary: duplicate slug "<slug>" in <fileA> and <fileB>`; both entries excluded; build fails if it would empty the collection.
- **Satisfies:** REQ-SITE-006 (info hub also surfaces glossary per design.md §C.5 D-12), REQ-SITE-007.

### SPEC-SITE-003 — Content collection: `workflowStates`

- **Kind:** Astro content collection (filesystem-backed via `glob()` loader).
- **Signature:**
  ```ts
  export const StageEnum = z.enum([
    'idea', 'research', 'requirements', 'design', 'specification',
    'tasks', 'implementation', 'testing', 'review', 'release', 'learning',
  ]);
  export const StateStatusEnum = z.enum([
    'pending', 'active', 'in-progress', 'complete', 'skipped', 'blocked',
  ]);

  export const WorkflowStateSchema = z.object({
    feature:       z.string().regex(/^[a-z0-9][a-z0-9-]*$/),
    area:          z.string().regex(/^[A-Z][A-Z0-9]*$/),
    current_stage: StageEnum,
    status:        StateStatusEnum,
    last_updated:  z.string().regex(/^\d{4}-\d{2}-\d{2}$/).optional(),
    last_agent:    z.string().min(1).optional(),
  });

  const workflowStates = defineCollection({
    loader: glob({ pattern: '*/workflow-state.md', base: '../../specs' }),
    schema: WorkflowStateSchema,
  });
  ```
- **Behaviour:**
  - Globs `specs/<feature>/workflow-state.md`. Reads YAML frontmatter only — body is ignored.
  - Used as a cross-reference for the `features` collection (see SPEC-SITE-004 step 4).
- **Pre-conditions:** `specs/` contains ≥ 1 directory with a parseable `workflow-state.md`. (At time of writing, the repo always has at least the current feature's state file — collection cannot be empty in practice.)
- **Errors:**
  - `EMPTY_COLLECTION_WORKFLOW_STATES` — same diagnostic shape (REQ-SITE-007).
  - `INVALID_STAGE_ENUM` — when `current_stage` is outside the enum, log and exclude the entry. The other entries continue.
- **Satisfies:** REQ-SITE-004 (feature-tracker enrichment).

### SPEC-SITE-004 — Content collection: `features` (custom hybrid loader)

- **Kind:** Astro content collection backed by a custom `Loader` implementation.
- **Module:** `sites/src/content/loaders/feature-tracker.ts`.
- **Signature (loader factory):**
  ```ts
  // sites/src/content/loaders/feature-tracker.ts
  import type { Loader } from 'astro/loaders';

  export interface FeatureTrackerOptions {
    issuesDir:    string;   // default: '../../issues'
    snapshotPath: string;   // default: 'src/data/issues.json'
    fetchOptions?: never;   // build-time only; no network
  }

  export function featureTrackerLoader(opts?: Partial<FeatureTrackerOptions>): Loader;

  // Public resolver, exported for testing
  export interface ResolvedTrackerEntry {
    issue_number:    number;
    title:           string;
    feature_slug:    string;
    type:            'feature' | 'chore' | 'bug' | 'spike' | 'docs';
    roadmap_status:  'proposed' | 'planned' | 'in-progress' | 'shipped' | 'parked';
    stage:           z.infer<typeof StageEnum> | null;
    github_url:      string;
    labels:          string[];
    body_excerpt:    string | null;  // from snapshot only
    last_seen_at:    string | null;  // ISO-8601, from snapshot only
    source:          'local' | 'snapshot' | 'merged';  // provenance
  }

  export interface ResolveTrackerDataInput {
    issuesDir:     string;
    snapshotPath:  string;
    workflowStates: ReadonlyArray<z.infer<typeof WorkflowStateSchema>>;
  }

  export function resolveTrackerData(
    input: ResolveTrackerDataInput
  ): Promise<{
    entries: ResolvedTrackerEntry[];
    lastSnapshotAt: string | null;
    snapshotState: 'present-fresh' | 'present-stale' | 'absent' | 'invalid';
  }>;
  ```
- **Issue Zod schema (frontmatter of `issues/*.md`):**
  ```ts
  export const FeatureTypeEnum    = z.enum(['feature', 'chore', 'bug', 'spike', 'docs']);
  export const RoadmapStatusEnum  = z.enum(['proposed', 'planned', 'in-progress', 'shipped', 'parked']);

  export const IssueFrontmatterSchema = z.object({
    issue_number:    z.number().int().positive(),
    title:           z.string().min(1).max(200),
    feature_slug:    z.string().regex(/^[a-z0-9][a-z0-9-]*$/),
    type:            FeatureTypeEnum,
    roadmap_status:  RoadmapStatusEnum,
    stage:           StageEnum.optional(),
    github_url:      z.string().url(),
    labels:          z.array(z.string()).default([]),
    milestone:       z.string().nullable().default(null),
    assignees:       z.array(z.string()).default([]),
    created_at:      z.string().regex(/^\d{4}-\d{2}-\d{2}/).optional(),
    updated_at:      z.string().regex(/^\d{4}-\d{2}-\d{2}/).optional(),
  });
  ```
- **Snapshot enrichment — `SnapshotIssueSchema`:**
  ```ts
  export const SnapshotIssueSchema = z.object({
    number:        z.number().int().positive(),
    title:         z.string().min(1),
    state:         z.enum(['open', 'closed']),
    html_url:      z.string().url(),
    labels:        z.array(z.string()).default([]),
    milestone:     z.string().nullable().default(null),
    body_excerpt:  z.string().max(280).nullable().default(null),
    pull_request_url: z.string().url().nullable().default(null),
    comments:      z.number().int().nonnegative().default(0),
    updated_at:    z.string().datetime(),  // ISO-8601 with timezone
  });
  ```
- **Behaviour (precise sequence — owns design.md §C.4.2 logic):**
  1. **Read `issues/*.md`.** Glob `issuesDir`. For each file, parse frontmatter, validate against `IssueFrontmatterSchema`. On failure, log `[astro-product-page] features: skipping <file>: <zod issue>` and skip the entry. Build only fails when the final entry list is empty (REQ-SITE-007).
  2. **Probe snapshot.** Call `resolveSnapshot({ snapshotPath })` (SPEC-SITE-008). If it returns `null` or `'invalid'`, set `snapshotState` to `'absent'` or `'invalid'` and skip step 3.
  3. **Merge enrichment.** For each local entry, find the snapshot entry with matching `number === issue_number`. Apply ADR-0039 precedence: snapshot fields override local fields for `title`, `labels`, `milestone`; local frontmatter wins for `feature_slug`, `type`, `roadmap_status`, `stage`. Snapshot-only fields (`body_excerpt`, `last_seen_at`) are added. Set `source: 'merged'`. Local-only entries get `source: 'local'`. Snapshot entries with no matching local file are **excluded** — `issues/*.md` is the authoritative entry list.
  4. **Cross-ref `workflowStates`.** For each entry whose `feature_slug` matches a `feature` field in the `workflowStates` collection, override `stage` only if the local frontmatter `stage` is missing/empty.
  5. **Compute `lastSnapshotAt` and `snapshotState`.** If snapshot is present and its `generated_at` is within 7 days of build time (`Date.now()`), `snapshotState = 'present-fresh'`. If older than 7 days, `snapshotState = 'present-stale'`. Surface `lastSnapshotAt` for REQ-SITE-021.
  6. **Sort.** Final entries sort by (a) `roadmap_status` priority (`in-progress` > `planned` > `proposed` > `shipped` > `parked`), then (b) `issue_number` ascending.
  7. **Emit.** Push each entry into the loader store keyed by `feature_slug`.
- **Pre-conditions:** `issuesDir` exists; the `workflowStates` collection has been resolved (loader ordering guaranteed by Astro because the custom loader is registered after the static glob loaders in `config.ts`, but the implementation reads the parsed `workflowStates` snapshot via the loader context API).
- **Post-conditions:** `getCollection('features')` returns `ResolvedTrackerEntry[]`. The page also exposes `lastSnapshotAt` and `snapshotState` via a virtual data export consumed by `index.astro` to render banners.
- **Side effects:** Build-time-only filesystem reads. No network.
- **Errors:**
  - `EMPTY_COLLECTION_FEATURES` — symmetric (REQ-SITE-007).
  - `MALFORMED_FRONTMATTER_ISSUE` — file skipped with stderr log.
  - `SNAPSHOT_INVALID` — log `[astro-product-page] features: snapshot at <path> failed validation, proceeding without enrichment`; build continues.
- **Satisfies:** REQ-SITE-004, REQ-SITE-005, REQ-SITE-007, REQ-SITE-021.

### SPEC-SITE-005 — CLI: `scripts/snapshot.ts`

- **Kind:** Node.js CLI (executed via `tsx`).
- **Invocation contract:**
  ```
  tsx scripts/snapshot.ts [--repo <owner/name>] [--out <path>] [--dry-run]
  npm run snapshot                   # via root package.json
  ```
- **argv shape:**
  | Flag | Type | Default | Source |
  |---|---|---|---|
  | `--repo <owner/name>` | string | `process.env.GITHUB_REPOSITORY` (set automatically in Actions) | design.md §C.5 D-04 |
  | `--out <path>` | string | `sites/src/data/issues.json` | matches D-02 |
  | `--dry-run` | boolean flag | `false` | logs what would be written, never touches FS |
- **Environment variables:**
  | Var | Required | Behaviour when missing |
  |---|---|---|
  | `GITHUB_TOKEN` | optional | log `[snapshot] no GITHUB_TOKEN — skipping snapshot generation`; exit 0; existing JSON preserved (REQ-SITE-013) |
  | `GITHUB_REPOSITORY` | optional | required only when `--repo` not passed; missing both → log error and exit 0 |
  | `SNAPSHOT_OUT` | optional | overrides `--out` default when `--out` not passed |
- **Behaviour:**
  1. Parse argv. Validate `--repo` shape (`/^[\w.-]+\/[\w.-]+$/`); if invalid, log and exit 0.
  2. Resolve repo from `--repo` || `GITHUB_REPOSITORY`. If unresolved, log warning and exit 0.
  3. If `GITHUB_TOKEN` missing → log + exit 0.
  4. Instantiate `@octokit/rest` Octokit client with `auth: token`, `userAgent: 'specorator-snapshot/1.0'`.
  5. Call `octokit.paginate('GET /repos/{owner}/{repo}/issues', { owner, repo, state: 'all', per_page: 100 })`. Filter out PRs (entries with `pull_request` set) — issues only.
  6. Read GitHub `x-ratelimit-remaining` from the last response; if any request hit a 403 with `documentation_url` containing `rate-limit`, log `[snapshot] rate limit reached (remaining=0, resets at <iso>) — proceeding with no write` and exit 0 (REQ-SITE-013).
  7. Map each issue to `SnapshotIssueSchema` shape. Drop `body_excerpt` to first 280 chars of `body` after stripping markdown links / code fences.
  8. Build the snapshot file: `{ generated_at: new Date().toISOString(), repo: 'owner/name', issues: SnapshotIssue[], rate_limit: { limit, remaining, reset: ISO-8601 } }` per SPEC-SITE-009.
  9. **Atomic write.** Write to `<out>.tmp`, fsync, rename to `<out>`. Never delete the existing file before the rename succeeds.
  10. Log `[snapshot] wrote <out> (issues=<n>, generated_at=<iso>, rate_limit_remaining=<n>)` to stdout. Exit 0.
- **Exit codes (binding contract):**
  | Code | Cause |
  |---|---|
  | 0 | Success, or any expected degradation (no token, rate-limit, network failure, invalid repo, dry run). REQ-SITE-013. |
  | 0 (with stderr) | Same — see log lines below. The snapshot script never returns non-zero in normal operation. |
  | non-zero | Only on a thrown unhandled exception (e.g. filesystem permission denied during atomic write). Treated as a CI bug, not a degradation path. |
- **Log line formats (stable contract for grep-based tests):**
  - `[snapshot] no GITHUB_TOKEN — skipping snapshot generation` (stderr)
  - `[snapshot] no repo (set GITHUB_REPOSITORY or pass --repo) — skipping` (stderr)
  - `[snapshot] rate limit reached (remaining=0, resets at <iso>) — proceeding with no write` (stderr)
  - `[snapshot] network error: <message> — proceeding with no write` (stderr)
  - `[snapshot] wrote <out> (issues=<n>, generated_at=<iso>, rate_limit_remaining=<n>)` (stdout)
  - `[snapshot] dry-run: would write <out> with <n> issues` (stdout)
- **Pre-conditions:** Node 22+; network reachable when `GITHUB_TOKEN` is set; output directory exists (created if missing).
- **Post-conditions:** `<out>` exists and is a valid `SnapshotFile` if and only if the success path ran. Otherwise the prior file (if any) is preserved.
- **Side effects:** One atomic file write to `<out>`. Up to 2 GitHub REST API calls (paginated, capped by repo issue count).
- **Errors:** All branches above exit 0 with logged reason. ENOSPC / EACCES bubble up as exit 1 (CI surface treats as bug).
- **Satisfies:** REQ-SITE-012, REQ-SITE-013, NFR-SITE-007, NFR-SITE-009.

### SPEC-SITE-006 — CLI: `scripts/check-product-page.ts` (rewritten)

- **Kind:** Node.js CLI (run by `npm run check:product-page`, called from `npm run verify`).
- **Invocation:** `tsx scripts/check-product-page.ts`
- **Behaviour:**
  1. **Sites-absent skip path (REQ-SITE-020).** If `sites/` directory does not exist at the cwd-root, log `[check:product-page] sites/ not present, skipping product-page checks` to stdout and exit 0.
  2. Otherwise, assert each of the following exists:
     - `sites/src/pages/index.astro`
     - `sites/astro.config.ts`
     - `sites/src/styles/global.css`
     - `.github/workflows/pages.yml`
  3. **Astro layout check** — `pages.yml` must contain a YAML node `with.path: sites/dist` under any step using `actions/upload-pages-artifact`. Detection: regex `path:\s*sites\/dist` AND no `path:\s*sites\b(?!\/dist)`.
  4. **Build-artefact check (post-build only).** When the env var `CHECK_REQUIRE_BUILT=1` is set (verify gate sets this after running `sites:build`), additionally assert `sites/dist/index.html` exists and is non-empty. When the env var is unset, the build-artefact check is skipped (default).
  5. **Snapshot-freshness warning (NFR-SITE-006).** Inspect `sites/src/data/issues.json` if present. If `generated_at` is older than 7 days, emit a non-blocking warning: `[check:product-page] WARNING: snapshot at sites/src/data/issues.json is <n> days old (>7 day threshold)`. Do not fail.
  6. **Token-bridge sanity** — assert `sites/src/styles/global.css` contains an `@import` line resolving to `.claude/skills/specorator-design/colors_and_type.css`. (Belt-and-braces; the dedicated check at SPEC-SITE-007 owns this rigorously.)
- **Required-file error format:** `[check:product-page] missing required artefact: <path>` then non-zero exit.
- **Pages-workflow error format:** `[check:product-page] .github/workflows/pages.yml does not upload from sites/dist` then non-zero exit.
- **Exit codes:**
  | Code | Cause |
  |---|---|
  | 0 | All assertions pass, OR `sites/` is absent (REQ-SITE-020), OR only the snapshot-staleness warning fires. |
  | 1 | Any required artefact missing or `pages.yml` upload path incorrect. |
- **Pre-conditions:** Run from repo root.
- **Post-conditions:** Process exits with the code above. No side effects on filesystem.
- **Satisfies:** REQ-SITE-014, REQ-SITE-020, NFR-SITE-006.

### SPEC-SITE-007 — CLI: `scripts/check-sites-tokens-mirror.ts` (rewritten)

- **Kind:** Node.js CLI.
- **Invocation:** `tsx scripts/check-sites-tokens-mirror.ts`
- **Behaviour:**
  1. **Sites-absent skip (REQ-SITE-020).** If `sites/` is absent, log `[check:sites-tokens-mirror] sites/ not present, skipping import-reference check` and exit 0.
  2. Read `sites/src/styles/global.css`. If missing, log `[check:sites-tokens-mirror] missing sites/src/styles/global.css` and exit 1.
  3. Search for an `@import` line whose argument resolves (after path normalisation from the file's directory) to the canonical absolute path of `.claude/skills/specorator-design/colors_and_type.css`.
  4. The canonical resolution must use `path.resolve` from `path.dirname(globalCssPath)`, joined with the `@import` argument literal. Quotes (`'…'` or `"…"`), and a trailing semicolon, are tolerated.
  5. The resolved absolute path must equal the absolute path of the canonical file, with `path.normalize` applied to both.
  6. If found, log `[check:sites-tokens-mirror] OK: import resolves to <canonical-relative-path>` and exit 0.
  7. If absent or resolves elsewhere, log `[check:sites-tokens-mirror] FAIL: no @import in sites/src/styles/global.css resolves to .claude/skills/specorator-design/colors_and_type.css` and exit 1.
- **Exit codes:**
  | Code | Cause |
  |---|---|
  | 0 | Import found and resolves to canonical path, OR `sites/` is absent (REQ-SITE-020). |
  | 1 | Import absent or resolves to a different file. |
- **Satisfies:** REQ-SITE-015, REQ-SITE-020, REQ-SITE-008 (drift detection).

### SPEC-SITE-008 — Function: `resolveSnapshot()`

- **Kind:** Pure async function. Module: `sites/src/content/loaders/snapshot-resolver.ts`.
- **Signature:**
  ```ts
  import type { z } from 'zod';

  export interface ResolveSnapshotOptions {
    snapshotPath: string;
    now?: () => Date;          // injectable for tests; defaults to () => new Date()
    staleThresholdMs?: number; // default: 7 * 24 * 60 * 60 * 1000
  }

  export type SnapshotState =
    | { kind: 'absent' }
    | { kind: 'invalid'; reason: string }
    | { kind: 'present'; data: SnapshotFile; ageMs: number; stale: boolean };

  export async function resolveSnapshot(opts: ResolveSnapshotOptions): Promise<SnapshotState>;
  ```
- **Behaviour:**
  - If `snapshotPath` does not exist or is unreadable → `{ kind: 'absent' }`.
  - If file exists but JSON parse fails → `{ kind: 'invalid', reason: 'parse: <message>' }`.
  - If JSON parses but fails `SnapshotFileSchema` validation → `{ kind: 'invalid', reason: 'schema: <issue path>' }`.
  - If valid → compute `ageMs = now().getTime() - Date.parse(data.generated_at)`. Set `stale = ageMs > staleThresholdMs`.
- **Errors:** None thrown; failure is encoded in the union type.
- **Satisfies:** REQ-SITE-005, REQ-SITE-021, NFR-SITE-006, NFR-SITE-007.

### SPEC-SITE-009 — Data: snapshot file (`sites/src/data/issues.json`)

- **Kind:** JSON file written by `scripts/snapshot.ts`.
- **Shape (Zod):**
  ```ts
  export const SnapshotRateLimitSchema = z.object({
    limit:     z.number().int().nonnegative(),
    remaining: z.number().int().nonnegative(),
    reset:     z.string().datetime(),  // ISO-8601 with TZ
  });

  export const SnapshotFileSchema = z.object({
    generated_at: z.string().datetime(),  // ISO-8601 UTC
    repo:         z.string().regex(/^[\w.-]+\/[\w.-]+$/),
    issues:       z.array(SnapshotIssueSchema),  // see SPEC-SITE-004
    rate_limit:   SnapshotRateLimitSchema,
  });

  export type SnapshotFile = z.infer<typeof SnapshotFileSchema>;
  ```
- **Validation rules:**
  - `generated_at` is ISO-8601 with timezone designator (e.g. `2026-05-07T12:34:56.000Z`).
  - `issues` may be empty (a valid repo can have zero issues without making the snapshot itself invalid).
  - `rate_limit.reset` must be a future timestamp at write time.
- **File handling:** Atomic write only. `0644` permissions. UTF-8 encoded JSON, no BOM, two-space indent.
- **Lifecycle:** Gitignored (`sites/.gitignore` line `src/data/`). Regenerated each CI run when token is present. Never deleted by the snapshot script (preserves prior good snapshot when current run cannot write).
- **Satisfies:** REQ-SITE-012, REQ-SITE-021.

### SPEC-SITE-010 — Astro config: `sites/astro.config.ts`

- **Kind:** TypeScript module exporting Astro `defineConfig` result.
- **Signature:**
  ```ts
  import { defineConfig } from 'astro/config';
  import tailwindcss from '@tailwindcss/vite';
  import { fileURLToPath } from 'node:url';
  import { dirname, resolve } from 'node:path';

  const __dirname = dirname(fileURLToPath(import.meta.url));
  const repoRoot = resolve(__dirname, '..');

  export default defineConfig({
    site: 'https://luis85.github.io',
    base: process.env.GITHUB_PAGES_BASE ?? '/agentic-workflow/',
    output: 'static',
    outDir: './dist',
    srcDir: './src',
    publicDir: './public',
    integrations: [],
    vite: {
      plugins: [tailwindcss()],
      server: {
        fs: {
          allow: [
            repoRoot,
            resolve(repoRoot, 'docs'),
            resolve(repoRoot, 'specs'),
            resolve(repoRoot, 'issues'),
            resolve(repoRoot, '.claude/skills/specorator-design'),
          ],
        },
        watch: {
          ignored: ['!**/docs/adr/**', '!**/docs/glossary/**', '!**/issues/**'],
        },
      },
    },
  });
  ```
- **Build-time path detection:** `base` reads from env `GITHUB_PAGES_BASE` when set (allows preview deploys with a different prefix); otherwise hardcoded `'/agentic-workflow/'` per ADR-0024 + REQ-SITE-009.
- **Local-dev impact:** Vite dev server (`npm run sites:dev`) watches the four allowed directories so REQ-SITE-022's 3-second reload SLA can be met for `docs/adr/*.md`, `docs/glossary/*.md`, `issues/*.md`.
- **Satisfies:** REQ-SITE-001, REQ-SITE-009, REQ-SITE-022.

### SPEC-SITE-011 — Tailwind v4 token bridge (`sites/src/styles/global.css`)

- **Kind:** CSS file imported once from `BaseLayout.astro`.
- **Required content (verbatim shape — order matters):**
  ```css
  @import "tailwindcss";
  @import "../../../.claude/skills/specorator-design/colors_and_type.css";

  @theme inline {
    /* Color tokens */
    --color-paper:        var(--paper);
    --color-surface:      var(--surface);
    --color-surface-2:    var(--surface-2);
    --color-surface-3:    var(--surface-3);
    --color-ink:          var(--ink);
    --color-ink-soft:     var(--ink-soft);
    --color-muted:        var(--muted);
    --color-accent:       var(--accent);
    --color-accent-strong:var(--accent-strong);
    --color-highlighter:  var(--highlighter);
    --color-line:         var(--line);
    --color-line-soft:    var(--line-soft);
    --color-soft-green:   var(--soft-green);
    --color-soft-blue:    var(--soft-blue);
    --color-soft-yellow:  var(--soft-yellow);
    --color-on-ink:       var(--on-ink);
    --color-on-ink-mute:  var(--on-ink-mute);
    --color-lane-define-soft: var(--lane-define-soft);
    --color-lane-build-soft:  var(--lane-build-soft);
    --color-lane-ship-soft:   var(--lane-ship-soft);
    --color-lane-define-text: var(--lane-define-text);
    --color-lane-build-text:  var(--lane-build-text);
    --color-lane-ship-text:   var(--lane-ship-text);

    /* Typography */
    --font-sans: var(--font-sans);
    --font-mono: var(--font-mono);

    /* Type scale (passed through unchanged) */
    --text-display:  var(--fs-display);
    --text-h2:       var(--fs-h2);
    --text-h3:       var(--fs-h3);
    --text-lead:     var(--fs-lead);
    --text-body:     var(--fs-body);
    --text-body-sm:  var(--fs-body-sm);
    --text-body-lg:  var(--fs-body-lg);
    --text-caption:  var(--fs-caption);
    --text-meta:     var(--fs-meta);
    --text-eyebrow:  var(--fs-eyebrow);
    --text-micro:    var(--fs-micro);
    --text-mono:     var(--fs-mono);

    /* Radius */
    --radius-sm:   var(--r-sm);
    --radius-md:   var(--r-md);
    --radius-lg:   var(--r-lg);
    --radius-pill: var(--r-pill);
  }
  ```
- **Constraints:**
  - The two `@import` lines must appear before the `@theme inline` block.
  - The path in the second `@import` resolves to the canonical token file from `sites/src/styles/`.
  - No CSS file inside `sites/src/` (other than this one's `@import`s) declares a hex literal, an `rgb(`, an `hsl(`, a named CSS colour (e.g. `red`), a `font-family:` value, or a hardcoded `px`/`rem` value that is not a `var(--…)` reference.
- **Validation:** Verified by SPEC-SITE-007 + the no-hex assertion in TEST-SITE-024.
- **Satisfies:** REQ-SITE-008, REQ-SITE-015.

### SPEC-SITE-012 — Pages workflow: `.github/workflows/pages.yml`

- **Kind:** GitHub Actions workflow YAML.
- **Required structure (delta from current):** add the four highlighted steps **before** the existing `actions/upload-pages-artifact@v3` step; change that step's `with.path` from `sites` to `sites/dist`.
  ```yaml
  - uses: actions/setup-node@v4
    with:
      node-version: '22'
      cache: 'npm'
      cache-dependency-path: 'sites/package-lock.json'
  - name: Install site deps
    run: npm ci
    working-directory: sites
  - name: Snapshot GitHub issues (optional)
    run: npm run snapshot
    env:
      GITHUB_TOKEN: ${{ secrets.GITHUB_TOKEN }}
      GITHUB_REPOSITORY: ${{ github.repository }}
    if: ${{ env.GITHUB_TOKEN != '' }}
    continue-on-error: true   # belt-and-braces; the script itself exits 0
  - name: Build Astro site
    run: npx astro build
    working-directory: sites
    env:
      GITHUB_PAGES_BASE: /agentic-workflow/
  - uses: actions/upload-pages-artifact@v3
    with:
      path: sites/dist   # was: sites
  ```
- **Permissions** (job-level, unchanged from existing): `contents: read`, `pages: write`, `id-token: write`.
- **Triggers** (unchanged): push to `demo`, `workflow_dispatch`.
- **Satisfies:** REQ-SITE-009, REQ-SITE-012, REQ-SITE-013, NFR-SITE-005, NFR-SITE-007.

---

## Data structures

Beyond the schemas inlined with each interface above, the following composite types are exported from `sites/src/content/config.ts` for use by `index.astro`:

```ts
// Re-exports for component consumption
export type Adr             = z.infer<typeof AdrSchema>;
export type GlossaryEntry   = z.infer<typeof GlossarySchema>;
export type WorkflowState   = z.infer<typeof WorkflowStateSchema>;
export type IssueFrontmatter= z.infer<typeof IssueFrontmatterSchema>;
export type SnapshotIssue   = z.infer<typeof SnapshotIssueSchema>;
export type SnapshotFile    = z.infer<typeof SnapshotFileSchema>;
export type TrackerEntry    = ResolvedTrackerEntry;  // from feature-tracker.ts
```

**Validation rules per field** are encoded in the Zod schemas above. Each `regex` and `min/max` is binding — the planner must add tests for boundary inputs (see Edge cases §EC-002, §EC-005, §EC-009).

---

## State transitions

### Snapshot script states

The snapshot CLI has four terminal states; **all exit 0** (REQ-SITE-013). State is determined entirely by environment + network outcome.

```mermaid
stateDiagram-v2
  [*] --> Start
  Start --> NoToken: GITHUB_TOKEN unset
  Start --> NoRepo: --repo unset AND GITHUB_REPOSITORY unset
  Start --> CallApi: token + repo present
  CallApi --> Success: 200 OK
  CallApi --> RateLimited: 403 + rate-limit header
  CallApi --> NetworkFail: ECONN* / ENOTFOUND / 5xx
  Success --> [*]: write JSON, exit 0
  RateLimited --> [*]: stderr warn, exit 0, JSON untouched
  NetworkFail --> [*]: stderr warn, exit 0, JSON untouched
  NoToken --> [*]: stderr warn, exit 0, JSON untouched
  NoRepo --> [*]: stderr warn, exit 0, JSON untouched
```

### Tracker resolver states

Resolved by `resolveTrackerData()` (SPEC-SITE-004) from the combination of `issues/*.md` presence and snapshot resolution outcome.

```mermaid
stateDiagram-v2
  [*] --> Probe
  Probe --> IssuesEmpty: issues/ empty AND no snapshot
  Probe --> LocalOnly: issues/*.md present, snapshot absent
  Probe --> SnapshotInvalid: issues/*.md present, snapshot file invalid
  Probe --> Merged: issues/*.md present, snapshot valid
  IssuesEmpty --> BuildFail: REQ-SITE-007 fires
  LocalOnly --> Render: snapshotState=absent (no banner shown? — see note)
  SnapshotInvalid --> Render: snapshotState=invalid (treat as absent for UI)
  Merged --> RenderFresh: ageMs <= 7 days
  Merged --> RenderStale: ageMs > 7 days, banner per design.md §A
  RenderFresh --> [*]
  RenderStale --> [*]
  Render --> [*]
  BuildFail --> [*]
```

> **Note on `LocalOnly` banner.** Design.md Part A specifies a "no-snapshot notice" InlineBanner. Implementation: render the no-snapshot banner whenever `snapshotState ∈ {absent, invalid}` (the user-visible distinction collapses; the loader's `invalid` reason is logged to stderr only).

### Build-time `base` path detection

| Environment | `GITHUB_PAGES_BASE` value | Resulting `base` |
|---|---|---|
| GitHub Actions for `pages.yml` | set explicitly to `/agentic-workflow/` (SPEC-SITE-012) | `/agentic-workflow/` |
| Local dev (`npm run sites:dev`) | unset | `/agentic-workflow/` (matches production for parity, decision D-11) |
| Local preview (`npm run sites:preview`) | unset | `/agentic-workflow/` |

Setting `GITHUB_PAGES_BASE=/` locally lets a maintainer build with a no-prefix layout for testing; this is documented in `sites/README.md`.

---

## Validation rules

Every field is validated by the Zod schema attached to its collection. Failures are categorised:

- **Hard fail (build aborts non-zero):** any *collection* ends up empty after schema filtering (REQ-SITE-007).
- **Soft fail (entry skipped, build continues):** any individual file's frontmatter fails its schema. Logged to stderr with file path + Zod issue path.
- **Tolerated (data accepted):** missing optional fields fall through to schema defaults (e.g. `labels: []`, `body_excerpt: null`).

The `pages.yml` shape is validated by `check:product-page` (regex assertion). The `@import` reference is validated by `check:sites-tokens-mirror` (path-resolution assertion).

---

## Edge cases

The minimum 12 edge cases requested by the planner. Every row maps to ≥ 1 TEST-SITE-NNN scenario in §Test scenarios.

| ID | Case | Expected behaviour | Linked TEST |
|---|---|---|---|
| EC-001 | Empty `issues/` folder at build time | `features` collection empty; REQ-SITE-007 fires; build exits non-zero with diagnostic naming `features` and source path. | TEST-SITE-007 |
| EC-002 | `issues/335-x.md` with malformed frontmatter (`type: invalid`) | Zod fails on enum; entry logged + skipped; build continues if other entries are valid. | TEST-SITE-008 |
| EC-003 | Snapshot JSON older than 7 days | Tracker renders stale banner; `check:product-page` emits non-blocking warning; CI does not fail. | TEST-SITE-021, TEST-SITE-014 |
| EC-004 | Snapshot JSON missing entirely | `snapshotState='absent'`; tracker renders no-snapshot banner; build succeeds (REQ-SITE-005). | TEST-SITE-005 |
| EC-005 | Snapshot JSON malformed (truncated, invalid utf-8, schema mismatch) | `resolveSnapshot` returns `{kind:'invalid'}`; loader logs + treats as absent; build succeeds. | TEST-SITE-009 |
| EC-006 | GitHub API returns 403 rate-limit | Snapshot CLI exits 0 with stderr `rate limit reached…`; existing JSON untouched. | TEST-SITE-013 |
| EC-007 | GitHub API returns 5xx / network ENOTFOUND | Snapshot CLI exits 0 with stderr `network error…`; existing JSON untouched. | TEST-SITE-022 |
| EC-008 | Fork PR build (no `GITHUB_TOKEN` secret) | Snapshot CLI exits 0 with stderr `no GITHUB_TOKEN…`; Astro build succeeds using `issues/*.md` only; deploy completes. | TEST-SITE-013, TEST-SITE-026 |
| EC-009 | Brand token reference in component CSS that does not exist (e.g. `var(--foo)`) | CSS compiles (browser falls back to `unset`); contrast check may fail; caught by axe-core post-deploy. (Hard CI fail not feasible at CSS level; flagged for review.) | TEST-SITE-024 |
| EC-010 | ADR markdown without `id`/`title`/`status` frontmatter, but valid filename pattern | `id`, `slug` derived from filename; `status` falls back to `'accepted'`? **No** — `status` is required, so the entry is skipped with stderr log. | TEST-SITE-006 |
| EC-011 | Glossary slug collision (two files resolve to the same slug) | Both entries excluded with stderr log. If this empties the collection, REQ-SITE-007 fires. | TEST-SITE-016 |
| EC-012 | `workflow-state.md` with `current_stage: 'foo'` outside StageEnum | Entry skipped with stderr log; other workflow states load normally; tracker cross-ref simply skips that feature_slug. | TEST-SITE-017 |
| EC-013 | Pages workflow run on a PR (not on `demo`) | Build runs (PR check); upload step runs but deploy job is gated by branch ref — no deploy occurs. CI exit 0. | TEST-SITE-026 |
| EC-014 | `npm run sites:build` invoked from repo root with no `sites/node_modules` | The root script does `npm --prefix sites run build`. If `sites/node_modules` is missing, `astro` is not on PATH; npm errors with exit 1. Fix: maintainer runs `npm run sites:install` first; documented in `sites/README.md`. | TEST-SITE-027 |
| EC-015 | Image asset missing (`sites/public/assets/specorator-mark.svg` deleted) | Astro build still succeeds (Astro does not 404 on missing public assets at build time); deployed page shows broken `<img>`. Caught by `check:product-page` extension that asserts the file exists when referenced. | TEST-SITE-028 |
| EC-016 | Removability test: `rm -rf sites/` then `npm run verify` | Both check scripts hit their sites-absent skip path; `npm run verify` exits 0. The legacy artefact paths are not asserted against. | TEST-SITE-019, TEST-SITE-020 |
| EC-017 | Two ADRs with the same number | Both files' frontmatter `id` is the same; the `glob()` loader keys by file slug, so both entries appear, but their `id` clashes when rendered. Detect by adding a uniqueness assertion in `index.astro`'s consumption layer; emit a build warning if collisions occur. | TEST-SITE-029 |
| EC-018 | Snapshot present but `issues[]` empty (zero open + zero closed) | `snapshotState='present-fresh'`; loader merges nothing; tracker shows local-only entries with `lastSnapshotAt` populated. | TEST-SITE-030 |
| EC-019 | A locale that uses commas as decimal separators (e.g. `de-DE`) when formatting `lastSnapshotAt` | All timestamp formatting uses `Intl.DateTimeFormat('en-US', { dateStyle: 'medium' })` to avoid locale variance in the deployed page output. | TEST-SITE-031 |
| EC-020 | DST boundary: snapshot generated at 02:30 local time on a spring-forward day | Snapshot stores ISO-8601 UTC; freshness math uses millisecond delta; DST is irrelevant. No regression. | TEST-SITE-032 |

---

## Test scenarios

Every requirement and NFR maps to ≥ 1 TEST-SITE-NNN. **TEST-* IDs are defined ONLY here**; `test-plan.md` and `test-report.md` cross-reference these IDs without redefining them.

| Test ID | Scenario | Type | Maps to |
|---|---|---|---|
| TEST-SITE-001 | `cd sites && npm run build` exits 0 with `dist/index.html` non-empty. | build | REQ-SITE-001 |
| TEST-SITE-002 | Built `dist/index.html` contains `<section id="landing">` with the hero `<h1>`. | build | REQ-SITE-002 |
| TEST-SITE-003 | Built `dist/index.html` contains `<section id="product-tour">` with at least one stage pill. | build | REQ-SITE-003 |
| TEST-SITE-004 | Given ≥ 1 valid `issues/*.md`, built page contains `<section id="feature-tracker">` listing those entries. | build | REQ-SITE-004 |
| TEST-SITE-005 | Given no `sites/src/data/issues.json`, build succeeds and page contains the no-snapshot InlineBanner. | build | REQ-SITE-005 |
| TEST-SITE-006 | Given ≥ 1 `docs/adr/*.md`, built page lists each ADR by id + title + status. | build | REQ-SITE-006 |
| TEST-SITE-007 | Given empty `docs/adr/`, `astro build` exits non-zero with stderr containing `Content collection "adrs" returned zero entries`. | build | REQ-SITE-007 |
| TEST-SITE-008 | Given a malformed `issues/X.md` (invalid `type` enum), build succeeds with that entry skipped + stderr log; remaining entries listed. | unit + build | REQ-SITE-007 (soft-fail branch) |
| TEST-SITE-009 | Given `sites/src/data/issues.json` with truncated JSON, `resolveSnapshot` returns `{kind:'invalid', reason:/^parse:/}`; build succeeds. | unit | REQ-SITE-005, SPEC-SITE-008 |
| TEST-SITE-010 | Built CSS bundle contains `var(--ink)` references and zero hex literals when scanned with `rg --type=html '#[0-9a-fA-F]{3,8}' sites/src` (and equivalent regex on built CSS). | lint | REQ-SITE-008 |
| TEST-SITE-011 | After `pages.yml` runs with the `path: sites/dist` change, the deployed URL `https://luis85.github.io/agentic-workflow/` returns HTTP 200. | E2E (post-deploy smoke) | REQ-SITE-009 |
| TEST-SITE-012 | `npm run verify` from repo root exits 0 after the migration. | integration | REQ-SITE-010, NFR-SITE-010 |
| TEST-SITE-013 | `GITHUB_TOKEN=`'' `npm run snapshot` exits 0 with stderr `no GITHUB_TOKEN — skipping snapshot generation`. | unit | REQ-SITE-013, NFR-SITE-007 |
| TEST-SITE-014 | `npm run check:product-page` emits warning when the only `sites/src/data/issues.json` has `generated_at` 8 days ago; exit 0. | unit | NFR-SITE-006 |
| TEST-SITE-015 | `npm run check:sites-tokens-mirror` exits 0 when `global.css` contains the canonical `@import`. | unit | REQ-SITE-015 |
| TEST-SITE-016 | Given two glossary files resolving to the same slug, build logs `duplicate slug` and excludes both; if collection becomes empty, exit non-zero. | unit | REQ-SITE-006, REQ-SITE-007, EC-011 |
| TEST-SITE-017 | Given `workflow-state.md` with `current_stage: foo`, that file is skipped; other entries load. | unit | REQ-SITE-007, EC-012 |
| TEST-SITE-018 | `scripts/snapshot.ts` writes a JSON file matching `SnapshotFileSchema` when given a fixture-mocked Octokit. | unit | REQ-SITE-012 |
| TEST-SITE-019 | After `rm -rf sites/`, `npm run check:product-page` exits 0 with skip message. | unit | REQ-SITE-019, REQ-SITE-020 |
| TEST-SITE-020 | After `rm -rf sites/`, `npm run check:sites-tokens-mirror` exits 0 with skip message. | unit | REQ-SITE-019, REQ-SITE-020 |
| TEST-SITE-021 | Given a fresh snapshot, `LastUpdated.astro` renders the timestamp text matching `Intl.DateTimeFormat('en-US')` of `generated_at`. | unit | REQ-SITE-021 |
| TEST-SITE-022 | `scripts/snapshot.ts` exits 0 with stderr `network error: …` when Octokit throws `ECONNREFUSED`. | unit | EC-007, REQ-SITE-013 |
| TEST-SITE-023 | `tsc --noEmit` against `sites/src/` and `scripts/snapshot.ts` exits 0 under `strict: true`. | unit | REQ-SITE-023, NFR-SITE-009 |
| TEST-SITE-024 | `rg -n '#[0-9a-fA-F]{3,8}' sites/src` matches only hex codes inside comments (none in declared values). | lint | REQ-SITE-008 |
| TEST-SITE-025 | `npm run sites:dev`: editing `docs/adr/0037-*.md` triggers a Vite HMR event within 3 s. | integration | REQ-SITE-022 |
| TEST-SITE-026 | Fork-PR simulation (run `pages.yml` with `secrets: GITHUB_TOKEN` masked to empty): build succeeds, snapshot step warns, deploy step still runs (artefact uploaded). | integration | NFR-SITE-007, EC-008, EC-013 |
| TEST-SITE-027 | `npm run sites:build` from a fresh clone (no `sites/node_modules`) exits non-zero with a clear "run sites:install first" hint surfaced from `sites/README.md`. The maintainer-friendly flow: run `npm run sites:install`, then `sites:build`. | integration | EC-014, REQ-SITE-011 |
| TEST-SITE-028 | When `sites/public/assets/specorator-mark.svg` is missing, the build still succeeds; an extension to `check:product-page` (file-existence assertion for referenced public assets) flags it. | unit | REQ-SITE-014, EC-015 |
| TEST-SITE-029 | Given two ADRs with the same `id` field, the build emits a non-blocking warning naming both files; the page still renders both rows. | unit | REQ-SITE-006, EC-017 |
| TEST-SITE-030 | Given a fresh snapshot whose `issues[]` is `[]`, the tracker renders the local entries and shows `LastUpdated`; no banner. | unit | REQ-SITE-021, EC-018 |
| TEST-SITE-031 | `LastUpdated.astro` formats `generated_at` consistently regardless of `process.env.LANG` (uses fixed `Intl.DateTimeFormat('en-US')`). | unit | REQ-SITE-021, EC-019 |
| TEST-SITE-032 | Snapshot freshness math is timezone-independent; a snapshot generated 7 days + 1 hour ago is `stale`, 6 days 23 h ago is `fresh`, regardless of DST. | unit | EC-020, NFR-SITE-006 |
| TEST-SITE-033 | After running `npm run verify` with `CHECK_REQUIRE_BUILT=1`, `check:product-page` asserts `sites/dist/index.html` exists. | integration | REQ-SITE-014 |
| TEST-SITE-034 | After full migration: `cd sites && npm run build` completes in ≤ 60 s on the developer machine baseline (NFR-SITE-004) measured from a cold `node_modules`. | perf | NFR-SITE-004 |
| TEST-SITE-035 | The full `pages.yml` job (snapshot + build + deploy) completes in ≤ 3 min on `ubuntu-latest`. | perf | NFR-SITE-005 |
| TEST-SITE-036 | First-load uncompressed weight of HTML + CSS + JS for `/agentic-workflow/` ≤ 200 KB. | perf (size) | NFR-SITE-002 |
| TEST-SITE-037 | LCP on the deployed page (desktop, cold cache, throttled to "Fast 4G") ≤ 2.5 s. | perf (Lighthouse) | NFR-SITE-001 |
| TEST-SITE-038 | axe-core scan on the deployed page reports zero WCAG 2.1 AA violations. | E2E (axe) | NFR-SITE-003 |
| TEST-SITE-039 | Visual regression on Chrome, Firefox, Safari (last two stable each) — no layout breakage on landing, tour, tracker, info hub. | E2E (browsers) | NFR-SITE-008 |
| TEST-SITE-040 | `docs/sink.md` lists each new path under `sites/` (`sites/src/`, `sites/dist/`, `sites/src/data/`, `sites/astro.config.ts`); does not list `sites/index.html`, `sites/styles.css`, `sites/colors_and_type.css` as current. | lint (grep) | REQ-SITE-016 |
| TEST-SITE-041 | `docs/specorator-product/tech.md` describes the public page as "Astro static site under `sites/`"; the literal phrase "static HTML/CSS/JS" no longer appears in the sites/ description. | lint (grep) | REQ-SITE-017 |
| TEST-SITE-042 | `docs/adr/` contains all three ADRs (`0037-*`, `0038-*`, `0039-*`) with `status: accepted`. | lint (grep) | REQ-SITE-018 |
| TEST-SITE-043 | The four-touchpoint contract: `git diff origin/develop -- ':!sites/' ':!docs/sink.md' ':!docs/specorator-product/tech.md' ':!package.json' ':!package-lock.json'` reports changes only in `scripts/snapshot.ts`, `scripts/check-product-page.ts`, `scripts/check-sites-tokens-mirror.ts`, `scripts/fix-sites-tokens.ts` (deletion), `.github/workflows/pages.yml`. | lint (git diff) | REQ-SITE-019 |
| TEST-SITE-044 | Toggle filter: clicking a `FilterChip` updates `aria-pressed` and re-renders the list to matching entries client-side; clearing returns the full list. | E2E | REQ-SITE-004 (filterability), design.md §B.2 D-09 |
| TEST-SITE-045 | Given a fresh snapshot and the loader running with `now()` injected, `lastSnapshotAt` equals `data.generated_at`. | unit | REQ-SITE-021, SPEC-SITE-008 |

**Coverage check.** Every REQ-SITE-001..023 maps to ≥ 1 TEST. Every NFR-SITE-001..010 maps to ≥ 1 TEST. See §Spec → REQ traceability table for the explicit map.

---

## Observability requirements

Three new log surfaces (deltas; design.md §C.8). The exact line formats above are **stable contracts** — tests grep them.

### `scripts/snapshot.ts`
- **stdout:** success line `[snapshot] wrote <out> (issues=<n>, generated_at=<iso>, rate_limit_remaining=<n>)`; dry-run line.
- **stderr:** one line per degradation reason (no token, no repo, rate-limit, network).
- **No metrics emitted.** GitHub Actions captures duration; that's the metric for NFR-SITE-005.

### `scripts/check-product-page.ts`
- **stdout:** skip line, OK line.
- **stderr:** missing-artefact line, pages.yml line, snapshot-staleness warning line.

### `scripts/check-sites-tokens-mirror.ts`
- **stdout:** skip line, OK line.
- **stderr:** FAIL line on missing/incorrect `@import`.

### Astro build
- **stdout:** Astro emits its own per-collection entry counts.
- **stderr:** custom guard emits the `Content collection "<name>" returned zero entries…` line on REQ-SITE-007 fire.

### Alerts
- None at runtime (static site). CI failure alerts via standard GitHub notifications when `pages.yml` or `npm run verify` fails.

---

## Performance budget

Inherited from PRD NFRs; no tighter local budgets.

| Surface | Budget | Source |
|---|---|---|
| LCP, deployed page, desktop cold cache | ≤ 2.5 s | NFR-SITE-001 |
| First-load uncompressed page weight (HTML + CSS + JS) | ≤ 200 KB | NFR-SITE-002 |
| Local `npm run sites:build` (no snapshot) | ≤ 60 s | NFR-SITE-004 |
| CI full job (snapshot + build + deploy) | ≤ 3 min | NFR-SITE-005 |
| Filter island JS | ≤ 5 KB minified | design.md §C.5 D-09 |

---

## Compatibility

- **Backward-compatible (deployed URL).** REQ-SITE-009 — `https://luis85.github.io/agentic-workflow/` continues to return 200. No external link breaks.
- **Backward-compatible (verify-gate).** Both check scripts continue to exit 0 on the legacy file layout? **No** — they are rewritten to the Astro layout; the old shape is removed in the same PR (CLAR-SITE-003). Backwards compatibility is not a goal during the migration window; rollback is "revert merge + re-run pages.yml" per design.md §6.2.
- **Forward-compatible.** The four collections plus the snapshot file are independent; adding a fifth collection (e.g. `releases`) is additive. The snapshot file shape is versioned only by `generated_at` semantics; if a future change adds required fields to `SnapshotIssueSchema`, the loader's "validation fails → treat as absent" branch (SPEC-SITE-008) keeps the build green during transition.
- **Versioning.** No semver surface — the site is published to a single Pages URL. Astro and Tailwind are pinned via `^6` and `^4` respectively.

---

## Acceptance gates

Reviewer-runnable binary checks. All must pass before `/spec:release`.

1. `cd sites && npm install && npm run build` exits 0; `sites/dist/index.html` exists and is non-empty. (REQ-SITE-001, TEST-SITE-001)
2. `npm run verify` from repo root exits 0. (REQ-SITE-010, TEST-SITE-012)
3. `npm run check:product-page` exits 0 in the present-sites case. (REQ-SITE-014, TEST-SITE-033)
4. `npm run check:sites-tokens-mirror` exits 0 when `global.css` `@import` resolves to canonical token file. (REQ-SITE-015, TEST-SITE-015)
5. `rg --no-ignore -n '#[0-9a-fA-F]{3,8}' sites/src --type css --type astro` returns no matches outside CSS comments. (REQ-SITE-008, TEST-SITE-024)
6. `tsc --noEmit -p sites/tsconfig.json` exits 0 under `strict: true`. (REQ-SITE-023, TEST-SITE-023)
7. **Removability procedure (TEST-SITE-019, -020):**
   1. On a temp branch, run `rm -rf sites/`.
   2. Run `npm run verify`. Both check scripts must hit their `sites/`-absent skip path; `verify` exits 0. (No need to revert the four touchpoints because the scripts themselves contain the `sites/` absence guard — REQ-SITE-020.)
   3. Discard the temp branch.
8. The deployed URL `https://luis85.github.io/agentic-workflow/` returns HTTP 200 and renders all four sections after `pages.yml` succeeds on `demo`. (REQ-SITE-009, TEST-SITE-011)
9. Zero axe-core WCAG 2.1 AA violations on the deployed page. (NFR-SITE-003, TEST-SITE-038)
10. Fork-PR simulation: `pages.yml` runs with `GITHUB_TOKEN` unset; build still succeeds; deploy artefact still uploads. (NFR-SITE-007, TEST-SITE-026)
11. `docs/sink.md` updated; `docs/specorator-product/tech.md` updated. (REQ-SITE-016, REQ-SITE-017, TEST-SITE-040, TEST-SITE-041)
12. ADR-0037, ADR-0038, ADR-0039 are filed with `status: accepted` in `docs/adr/`. (REQ-SITE-018, TEST-SITE-042)
13. The four-touchpoint contract holds: only `scripts/{snapshot,check-product-page,check-sites-tokens-mirror,fix-sites-tokens}.ts` and `.github/workflows/pages.yml` are modified outside `sites/` and the three doc/config edits. (REQ-SITE-019, TEST-SITE-043)

---

## Implementation notes / non-goals

**Non-goals (call-outs).**
- This PR does **not** introduce new glossary entries authored solely to populate the page. The glossary section renders whatever is in `docs/glossary/` at build time; "feature-tracker" / "site-snapshot" / "content-collection" terms flagged in arc42 §12.1 are *not* added in this iteration unless the user explicitly requests them via a separate `/glossary:new` invocation.
- This PR does **not** alter the brand kit (`.claude/skills/specorator-design/`). If a marginal lane-contrast pair (UI Part B §B.7) genuinely fails axe at runtime, the fix lands in a follow-up PR that updates `colors_and_type.css` — not in this PR.
- This PR does **not** introduce a scheduled-snapshot-refresh workflow (arc42 §11.2 row "scheduled snapshot refresh"). That is a follow-up issue.
- This PR does **not** introduce a separate `staging` GitHub Pages environment.
- This PR does **not** restructure or rename existing repo artefacts (`docs/`, `specs/`, `.claude/`, `templates/`).

**Implementation notes (planner hints).**
- The riskiest task is `scripts/snapshot.ts` because it owns the only network boundary and must never fail CI. Test it with a mocked Octokit (per arc42 §9.2 row 2).
- The second-riskiest task is the `check-product-page.ts` rewrite — its assertions are the verify-gate, and its `sites/`-absent skip path must be exercised before the migration is considered reversible.
- The third-riskiest task is the brand-token bridge (`global.css`) — Tailwind v4's `@theme inline` resolution can fail silently if the variable name in `colors_and_type.css` ever drifts; the `check:sites-tokens-mirror` rewrite mitigates this.
- The custom `feature-tracker.ts` loader has two non-obvious requirements: (a) it must import the resolved `workflowStates` collection via the loader context, not by re-globbing; (b) it must surface `lastSnapshotAt` and `snapshotState` through a virtual export so `index.astro` can render banners.
- `FilterGroup` is the only `client:load` island. Keep its bundle size under 5 KB minified.

---

## Spec → REQ traceability table

Every spec item maps back to ≥ 1 requirement ID. The reviewer regenerates `traceability.md` from this table.

| Spec ID | Title | Satisfies |
|---|---|---|
| SPEC-SITE-001 | Content collection: `adrs` | REQ-SITE-006, REQ-SITE-007 |
| SPEC-SITE-002 | Content collection: `glossary` | REQ-SITE-006, REQ-SITE-007 |
| SPEC-SITE-003 | Content collection: `workflowStates` | REQ-SITE-004, REQ-SITE-007 |
| SPEC-SITE-004 | Content collection: `features` (custom hybrid loader) | REQ-SITE-004, REQ-SITE-005, REQ-SITE-007, REQ-SITE-021 |
| SPEC-SITE-005 | CLI: `scripts/snapshot.ts` | REQ-SITE-012, REQ-SITE-013, NFR-SITE-007, NFR-SITE-009 |
| SPEC-SITE-006 | CLI: `scripts/check-product-page.ts` | REQ-SITE-014, REQ-SITE-020, NFR-SITE-006 |
| SPEC-SITE-007 | CLI: `scripts/check-sites-tokens-mirror.ts` | REQ-SITE-015, REQ-SITE-020, REQ-SITE-008 |
| SPEC-SITE-008 | Function: `resolveSnapshot()` | REQ-SITE-005, REQ-SITE-021, NFR-SITE-006, NFR-SITE-007 |
| SPEC-SITE-009 | Data: snapshot file (`sites/src/data/issues.json`) | REQ-SITE-012, REQ-SITE-021 |
| SPEC-SITE-010 | Astro config: `sites/astro.config.ts` | REQ-SITE-001, REQ-SITE-009, REQ-SITE-022 |
| SPEC-SITE-011 | Tailwind v4 token bridge (`global.css`) | REQ-SITE-008, REQ-SITE-015 |
| SPEC-SITE-012 | Pages workflow: `.github/workflows/pages.yml` | REQ-SITE-009, REQ-SITE-012, REQ-SITE-013, NFR-SITE-005, NFR-SITE-007 |

**REQ → Spec inverse map (every REQ has ≥ 1 spec item):**

| REQ-SITE | Spec items | NFR-SITE | Spec items |
|---|---|---|---|
| REQ-SITE-001 | SPEC-SITE-010 | NFR-SITE-001 | TEST-SITE-037 (perf budget §) |
| REQ-SITE-002 | TEST-SITE-002 (build asserts) | NFR-SITE-002 | Performance budget §, TEST-SITE-036 |
| REQ-SITE-003 | TEST-SITE-003 | NFR-SITE-003 | TEST-SITE-038 |
| REQ-SITE-004 | SPEC-SITE-003, SPEC-SITE-004 | NFR-SITE-004 | TEST-SITE-034 |
| REQ-SITE-005 | SPEC-SITE-004, SPEC-SITE-008 | NFR-SITE-005 | SPEC-SITE-012, TEST-SITE-035 |
| REQ-SITE-006 | SPEC-SITE-001, SPEC-SITE-002 | NFR-SITE-006 | SPEC-SITE-006, SPEC-SITE-008 |
| REQ-SITE-007 | SPEC-SITE-001..004 (empty-collection guards) | NFR-SITE-007 | SPEC-SITE-005, SPEC-SITE-012 |
| REQ-SITE-008 | SPEC-SITE-007, SPEC-SITE-011 | NFR-SITE-008 | TEST-SITE-039 |
| REQ-SITE-009 | SPEC-SITE-010, SPEC-SITE-012 | NFR-SITE-009 | SPEC-SITE-005, TEST-SITE-023 |
| REQ-SITE-010 | TEST-SITE-012, acceptance gate 2 | NFR-SITE-010 | Acceptance gate 7 (removability) |
| REQ-SITE-011 | Module map (root `package.json` row), TEST-SITE-027 | | |
| REQ-SITE-012 | SPEC-SITE-005, SPEC-SITE-009, SPEC-SITE-012 | | |
| REQ-SITE-013 | SPEC-SITE-005, SPEC-SITE-012 | | |
| REQ-SITE-014 | SPEC-SITE-006 | | |
| REQ-SITE-015 | SPEC-SITE-007 | | |
| REQ-SITE-016 | Module map (`docs/sink.md` row), TEST-SITE-040 | | |
| REQ-SITE-017 | Module map (`docs/specorator-product/tech.md` row), TEST-SITE-041 | | |
| REQ-SITE-018 | ADR-0037, ADR-0038, ADR-0039 (filed during arc42 baseline); TEST-SITE-042 | | |
| REQ-SITE-019 | Module map touchpoint section, acceptance gate 13, TEST-SITE-043 | | |
| REQ-SITE-020 | SPEC-SITE-006, SPEC-SITE-007 | | |
| REQ-SITE-021 | SPEC-SITE-004 step 5, SPEC-SITE-008, SPEC-SITE-009 | | |
| REQ-SITE-022 | SPEC-SITE-010 (`vite.server.fs.allow` + watch config) | | |
| REQ-SITE-023 | Module map (`sites/tsconfig.json` row), SPEC-SITE-005 (TS strict), TEST-SITE-023 | | |

Zero unmapped REQs. Zero unmapped NFRs.

---

## Quality gate

- [x] Behaviour unambiguous — every interface specifies signature, behaviour, pre/post-conditions, side effects, errors with codes, and upstream REQ links.
- [x] Validation rules explicit — Zod schemas pinned per field, with regex / min / max / enum.
- [x] Edge cases enumerated — 20 cases (EC-001..020), exceeding the 12-case minimum.
- [x] Test scenarios derivable — 45 TEST-SITE-NNN scenarios; every REQ + NFR maps to ≥ 1.
- [x] Each spec item traces to ≥ 1 requirement ID — see Spec → REQ table.
- [x] Observability requirements specified — log line formats are stable contracts (grep-testable).
- [x] State transitions modelled — snapshot CLI + tracker resolver Mermaid diagrams.
- [x] Performance budget set — inherits PRD NFRs; no tighter local budgets.
- [x] Compatibility addressed — backward-compatible URL; CLAR-SITE-003 dictates non-backward-compat for legacy file layout (intentional).
- [x] Acceptance gates restated as binary checks — 13 gates; reviewer-runnable.
- [x] Implementation notes & non-goals — explicit list of out-of-scope items and planner hints.
