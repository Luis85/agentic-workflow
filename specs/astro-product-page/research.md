---
id: RESEARCH-SITE-001
title: Migrate product page to Astro — ecosystem research
stage: research
feature: astro-product-page
status: complete
owner: analyst
inputs:
  - IDEA-SITE-001
created: 2026-05-07
updated: 2026-05-07
---

# Research — Migrate product page to Astro — ecosystem research

## Research questions

Carried forward from `idea.md`. Each question answered below and cross-referenced in §Answers Q1–Q7.

| ID | Question | Status |
|---|---|---|
| Q1 | Content collections strategy for out-of-`src` markdown | answered |
| Q2 | GitHub API rate-limiting and snapshot CI strategy | answered |
| Q3 | Tailwind CSS v4 vs v3 with Astro 6 | answered |
| Q4 | Feature tracker data model (minimal unified schema) | partial — owner: PM/architect |
| Q5 | `issues/` folder dependency on #333 and fallback | answered |
| Q6 | Deploy URL and Astro `base` path config | answered |
| Q7 | Brand token format and Tailwind compatibility | answered |

---

## Market / ecosystem

### Existing product page

`sites/index.html` is a hand-authored static file with `sites/styles.css`. It deploys via `.github/workflows/pages.yml` which uploads the entire `sites/` directory (`path: sites`) to GitHub Pages on pushes to `demo` or manual dispatch. The live URL is `https://luis85.github.io/agentic-workflow/`. Multiple `npm run verify` scripts depend on this page:

- `check:product-page` — asserts `sites/index.html`, `sites/styles.css`, `sites/README.md` and `.github/workflows/pages.yml` exist and meet structural requirements (skip link, OG tags, artifact-chain block, quickstart section, correct pages workflow shape including `path: sites`).
- `check:sites-tokens-mirror` — asserts `sites/colors_and_type.css` is a byte-for-byte copy of `.claude/skills/specorator-design/colors_and_type.css`.
- `fix:sites-tokens` — regenerates `sites/colors_and_type.css` from the canonical source.

### Astro ecosystem (as of May 2026)

Astro 6.3.0 is the current stable release (May 7 2026). The framework is fully static-site-capable (`output: 'static'`) and is the standard choice for content-heavy static sites with TypeScript strict mode. Astro 6 requires Node.js 22+.

The content layer (formerly "Content Collections") was stabilised across Astro 5 and carries through to 6. The `glob()` loader accepts a `base` path relative to the project root; the Astro docs state content folders "can live anywhere (even outside of your repository)," meaning `base: "../../docs/adr"` from a `sites/` project root is a supported pattern.

Custom loaders implement `load(context)` and push entries into a keyed store; they can read from arbitrary filesystem paths or remote HTTP sources, making GitHub API calls possible at build time.

### Tailwind CSS ecosystem

Tailwind v4 (released January 2025) replaced the JavaScript config file with a CSS-first `@theme` block. The `@astrojs/tailwind` integration is deprecated for Tailwind v4; the correct integration is the Vite plugin `@tailwindcss/vite`. Astro 5.2+ ships first-class support for `npx astro add tailwind`, which wires the Vite plugin automatically.

Tailwind v4's `@theme` directive turns CSS custom property declarations into utility classes. The `@theme inline` variant resolves values from existing `:root` variables into generated classes. This means the existing token file (`.claude/skills/specorator-design/colors_and_type.css`) can be imported and then its variables referenced inside `@theme inline` blocks — no transform needed.

### GitHub Actions / Pages

The existing `pages.yml` deploys from `path: sites`. For an Astro site, the built output (`sites/dist/`) must be substituted for the unbuilt `sites/` directory as the upload path. The Astro-maintained action (`withastro/action`) is an alternative but requires changing the workflow entirely. The lower-disruption path is to add a build step before the existing `upload-pages-artifact` step and change `path: sites` to `path: sites/dist`.

---

## User needs

Evidence base is thin (no user interviews available). The following assumptions must hold and will be validated post-launch:

- Evaluators who land on the GitHub Pages URL decide within the first visit whether Specorator fits their workflow. A stale version badge or missing ADR list creates distrust. (Assumption — source: problem statement in idea.md.)
- Template adopters return to the site as a living reference. If ADRs and features require navigating the raw repo, they leave. (Assumption — source: idea.md desired outcome.)
- Maintainers spend non-trivial time updating `sites/index.html` at each release. Eliminating that is the primary time-save. (Assumption — source: idea.md problem statement.)
- The `check:product-page` and `check:sites-tokens-mirror` CI scripts must continue to pass after the migration without requiring significant rewrites. (Constraint — source: repo scripts inspection.)

---

## Alternatives considered

### Alternative A — Astro glob() loader with relative `base` paths pointing above `sites/`

**Description.** The Astro project lives at `sites/` with its `astro.config.ts` there. Content collections are declared in `sites/src/content/config.ts` using `glob({ pattern: "**/*.md", base: "../../docs/adr" })` — paths relative to `sites/` that resolve to repo-root-level directories (`docs/`, `specs/`, `issues/`).

**Pros.**
- Requires no file copying, no symlinks, and no build-time pre-processing step.
- Paths remain fully relative inside the Astro project; the `sites/` workspace stays self-contained.
- Directly supported by Astro 6 Content Layer API — the `base` option accepts any resolvable filesystem path.
- Content changes in `docs/adr/` or `specs/` are immediately reflected on the next build without a sync step.
- TypeScript types for each collection are auto-generated from Zod schema.

**Cons.**
- The `base` paths (e.g. `../../docs/adr`) are fragile if `sites/` is ever moved within the repo tree.
- An invalid `base` path silently produces an empty collection (no error), making path-typo bugs hard to catch.
- Vite's module watcher does not inherently watch files outside the project root; `astro dev` live-reload for external content may require explicit `vite.server.watch` configuration.
- Does not address the GitHub API need for the feature tracker (issues data not in markdown files only).

**Verdict.** Recommended for static markdown content (ADRs, glossary, docs). Requires pairing with Alternative B or C for issue/GitHub data.

---

### Alternative B — Custom loader with hybrid: filesystem reads + GitHub API snapshot JSON

**Description.** A custom Astro loader (TypeScript, using the Content Loader API `load()` function) reads local markdown from the filesystem for ADRs/glossary/specs and, for issues, first attempts to load pre-generated JSON snapshots from `sites/src/data/` (produced by a `scripts/snapshot.ts` build step). The snapshot script uses the GitHub REST API authenticated via `GITHUB_TOKEN`. If the snapshot is absent or stale, the loader falls back to reading `issues/*.md` local files. The CI job runs `npm run snapshot` before `astro build`.

**Pros.**
- Decouples the build from live API availability: offline builds and fork PRs use snapshot or `issues/*.md` fallback.
- JSON snapshots can carry richer metadata (labels, milestones, PR links) than local `issues/*.md` frontmatter alone.
- Only one authenticated API call set per CI run, not per page render.
- Aligns with the existing `scripts/` TypeScript pattern in the repo.

**Cons.**
- Snapshot drift: if the nightly snapshot job fails or the JSON files are stale, the site shows outdated data.
- Adds a `scripts/snapshot.ts` file and a CI job step. New dependency on GitHub REST API and `@octokit/rest` or `node-fetch`.
- Fork PRs receive a read-only `GITHUB_TOKEN` with 1,000 requests/hour; unauthenticated fallback is 60 req/hr per IP. The snapshot script must handle token absence gracefully (exit 0 and proceed with local files).
- Snapshot JSON files committed to the repo would bloat history or require `.gitignore` + CI regeneration on every build.

**Verdict.** Recommended for the feature tracker section. The snapshot should be generated at CI time (not committed), with `issues/*.md` as the offline fallback.

---

### Alternative C — Pure GitHub API at build time (no snapshot, no local files)

**Description.** All content for the feature tracker is fetched live from the GitHub REST API at every `astro build` invocation, using `GITHUB_TOKEN` in CI and a personal token for local builds.

**Pros.**
- Always current; no snapshot lag.
- No extra JSON files or snapshot scripts.

**Cons.**
- Unauthenticated builds (forks, offline dev) hit 60 req/hr limit and will fail if enough issues exist.
- Every build is network-dependent; a GitHub outage breaks the CI pipeline entirely.
- The `GITHUB_TOKEN` on fork PRs is read-only with 1,000 req/hr — acceptable for small repos but brittle.
- No offline fallback for `npm run dev` without a network connection.

**Verdict.** Not recommended as the sole mechanism. Acceptable only as a live-refresh companion to Alternative B when a scheduled "snapshot refresh" workflow is too heavy.

---

### Alternative D — Build-time file copy step (pre-process into `sites/src/content/`)

**Description.** A pre-build script (`scripts/pre-build-site.ts`) copies markdown files from `docs/`, `specs/`, `issues/` into `sites/src/content/` before `astro build` runs. Astro then reads from its standard `src/content/` directory.

**Pros.**
- No unusual `base` paths; Astro's default behavior throughout.
- No Vite watcher config needed.
- Simplest mental model.

**Cons.**
- Violates the "no new content files for the site" constraint from `idea.md` — the copied files are repo artifacts duplicated inside `sites/`.
- Copied files in `sites/src/content/` would need to be gitignored, adding complexity.
- Content drift if the copy script is not run before every build.
- Additional CI step with potential for stale-content bugs.

**Verdict.** Not recommended. Violates the "no new content files" constraint and adds fragility.

---

## Technical considerations

### Content collections and path resolution

The `glob()` loader `base` parameter resolves relative to the Astro project root (the directory containing `astro.config.ts`). If `sites/astro.config.ts` is the project root, then `base: "../../docs/adr"` resolves to `<repo-root>/docs/adr`. Astro 6 explicitly supports this. The Vite dev-server watcher requires `vite.server.watch.ignored` to be adjusted (or `server.fs.allow` expanded) to serve files outside the project root during `astro dev`. This is a feasibility note, not a blocker.

### Astro project layout inside `sites/`

The recommended layout places the Astro config at `sites/astro.config.ts` with `srcDir: "./src"` (default) and `outDir: "./dist"`. This keeps the built output at `sites/dist/`, which the pages workflow can upload by changing `path: sites` to `path: sites/dist`.

The `base` config option must be set to `"/agentic-workflow/"` to match the GitHub Pages URL path. Without this, all asset references and internal links break on the deployed site.

### check:product-page compatibility

The current `check:product-page.ts` script checks for `sites/index.html` and `sites/styles.css` as flat files. After the Astro migration:
- `sites/index.html` will be a source file in `sites/src/pages/index.astro` — no longer a root-level flat file.
- The check script will need to be updated (or a new check added) to validate the Astro build output in `sites/dist/`.
- The `path: sites` check in `checkPagesWorkflow()` must be updated to `path: sites/dist`.

This is a non-trivial change to the verify gate. The PM/architect must decide whether to update `check:product-page` in-scope or as a follow-up task.

### check:sites-tokens-mirror

The existing mechanism copies `colors_and_type.css` to `sites/colors_and_type.css`. With Astro and Tailwind v4:
- The canonical token file (`.claude/skills/specorator-design/colors_and_type.css`) is imported into the Astro global CSS file and referenced in the Tailwind `@theme` block.
- The mirror at `sites/colors_and_type.css` becomes unnecessary (the import path points directly to the canonical file).
- The `check:sites-tokens-mirror` and `fix:sites-tokens` scripts must be updated to verify the import reference rather than a byte-for-byte copy.

### Brand token bridge

The canonical token file is `.claude/skills/specorator-design/colors_and_type.css`. It defines CSS custom properties under `:root` (see §Brand token bridge below for the full mapping). Tailwind v4's `@theme inline` can reference these directly without a transform step:

```css
@import "tailwindcss";
@import "../../../.claude/skills/specorator-design/colors_and_type.css";

@theme inline {
  --color-ink: var(--ink);
  --color-paper: var(--paper);
  --color-accent: var(--accent);
  --color-highlighter: var(--highlighter);
  /* ... remaining tokens */
}
```

The `@theme inline` pattern tells Tailwind v4 to resolve the variable value at class-generation time, making `bg-paper`, `text-ink`, `bg-highlighter` etc. available as utilities.

### Tailwind version selection

Tailwind v4 with `@tailwindcss/vite` is the correct pairing for Astro 6. The `@astrojs/tailwind` integration is deprecated for v4. `npx astro add tailwind` on Astro 5.2+ installs and wires the Vite plugin automatically; this behavior carries forward to Astro 6.

### Node.js version

Astro 6 requires Node.js 22+. The repo's `package.json` already specifies `"node": ">=20.6"` at the repo root. The `sites/package.json` for the Astro workspace should specify `"node": ">=22"`. The Pages CI runner uses Node 22 by default with `withastro/action@v6`.

### GitHub Pages workflow change

The current workflow:
1. Checkout
2. Configure Pages
3. Upload `path: sites`
4. Deploy

The Astro workflow requires:
1. Checkout
2. Setup Node 22
3. `npm ci` inside `sites/`
4. `npx astro build` inside `sites/`
5. Configure Pages
6. Upload `path: sites/dist`
7. Deploy

The `configure-pages` step sets the `base` URL environment variable that Astro can read. Permissions remain identical (`pages: write`, `id-token: write`).

### Modularity (removability test)

Removing `sites/` today would break the following:

| Item | What breaks |
|---|---|
| `check:product-page` script | Fails on missing `sites/index.html`, `sites/styles.css`, `sites/README.md` |
| `check:sites-tokens-mirror` script | Fails on missing `sites/colors_and_type.css` |
| `fix:sites-tokens` script | Produces an error (target path missing) |
| `.github/workflows/pages.yml` | Upload step points to non-existent `sites/` directory |
| `docs/sink.md` § sites/ | Documentation reference, not a runtime failure |
| `docs/specorator-product/tech.md` | "Public page: static HTML/CSS/JS under `sites/`" — stale if removed |

None of these are workflow-template files (agents, skills, commands, templates). Removing `sites/` does not break `npm run verify` if the three scripts above are either updated or guarded. The Pages workflow simply fails silently (no push event reaches `demo` branch if `sites/` is absent). **Modularity is achievable with guard conditions in the three scripts and a note in the Pages workflow.**

---

## Risks

| ID | Risk | Severity | Likelihood | Mitigation |
|---|---|---|---|---|
| RISK-SITE-001 | Fork PRs hit GitHub API rate limit (60 req/hr unauthenticated, 1,000 req/hr with read-only `GITHUB_TOKEN`) and snapshot step fails, breaking the CI build. | high | high | Snapshot script exits 0 and falls back to `issues/*.md` when token absent or rate limit exceeded. The build continues with local data only. Add `if: env.GITHUB_TOKEN != ''` guard in the snapshot step. |
| RISK-SITE-002 | Snapshot JSON drift — the nightly refresh job fails silently and the deployed site shows outdated issue/feature data. | med | med | Add a snapshot age check in `check:product-page`; warn (not hard-fail) if snapshot is older than N days. Surface last-updated timestamp on the feature tracker section. |
| RISK-SITE-003 | `check:product-page` and `check:sites-tokens-mirror` scripts fail after migration because they check for flat `sites/index.html` and `sites/styles.css` that no longer exist as root-level files. | high | high (certain) | Update both scripts in-scope as part of this feature. The PM must include script-update tasks in requirements. |
| RISK-SITE-004 | Brand token CSS custom property API changes in `.claude/skills/specorator-design/colors_and_type.css` break the Tailwind `@theme inline` bridge (e.g. a variable rename). | med | low | The `check:sites-tokens-mirror` script (once updated) serves as the drift detector. Add a CI step that validates the import chain compiles without errors. |
| RISK-SITE-005 | Astro major-version churn (Astro 7 alpha announced). Breaking changes in the content loader API or `@tailwindcss/vite` integration could require rework. | med | low | Pin Astro to `^6.x` in `sites/package.json`. Evaluate upgrade only during a dedicated maintenance cycle. Astro 6 is current stable as of May 2026. |
| RISK-SITE-006 | `glob()` loader `base` paths that traverse above `sites/` (`../../docs/adr`) produce an empty collection with no error on misconfiguration. | med | med | Add an integration test in the Astro project that asserts at least one entry exists per collection. Fail the build if a collection returns zero entries. |
| RISK-SITE-007 | The existing `pages.yml` deploys from `demo` branch only. If the Astro build is added to the `demo` branch workflow, a broken Astro build blocks the demo deploy. There is no rollback mechanism beyond reverting the commit. | med | med | Maintain the pre-Astro `sites/index.html` as a build fallback (copy to `sites/dist/index.html` if `astro build` fails — architect decision). Alternatively, add `continue-on-error: true` for the initial rollout period only. |
| RISK-SITE-008 | Vite dev server does not watch files outside the Astro project root by default. Developers editing `docs/adr/*.md` will not see live-reload in `astro dev`. | low | high (certain) | Add `vite.server.watch` / `server.fs.allow` configuration in `astro.config.ts` to include the repo-root directories. Document in `sites/README.md`. |

---

## Recommendation

**Recommended approach: Alternative A (glob() loader for static markdown) + Alternative B (hybrid snapshot + local fallback for issues/tracker data).**

For the four content sections in the issue brief:
- **Landing / product tour** — static Astro components; no collection needed.
- **ADR info hub** — `glob()` loader with `base: "../../docs/adr"` (relative from `sites/`).
- **Glossary** — `glob()` loader with `base: "../../docs/glossary"`.
- **Feature tracker** — custom loader: reads `issues/*.md` as primary local source; optionally merges JSON snapshot from `scripts/snapshot.ts` for richer GitHub metadata.

**Why not Alternative C (live API only):** Fork PRs are blocked from secrets by default; unauthenticated rate limit (60 req/hr) is too low for CI reliability.

**Why not Alternative D (file copy):** Violates the "no new content files" constraint from `idea.md`.

**Astro version:** `astro@^6` (current stable 6.3.0, Node 22+).

**Tailwind version:** Tailwind v4 with `@tailwindcss/vite` plugin. No `tailwind.config.ts` needed.

**Brand tokens:** Import `.claude/skills/specorator-design/colors_and_type.css` directly in the global CSS file; bridge CSS variables to Tailwind utilities using `@theme inline`. No transform or copy step needed (the existing `fix:sites-tokens` mechanism can be retired or repurposed).

**Pages workflow:** Add a build step before `upload-pages-artifact`; change `path: sites` to `path: sites/dist`. Set `base: "/agentic-workflow/"` in `astro.config.ts`.

**Still needs validation:**
- Q4 (feature tracker unified schema) — needs PM + architect input to define the minimal Zod shape that unifies `issues/*.md` frontmatter, `specs/*/workflow-state.md` stage data, and optional snapshot JSON.
- The scope of `check:product-page` script changes — PM must decide whether script rewrites land in-scope or as a follow-up.

---

## Answers Q1–Q7

**Q1 — Content collections strategy for out-of-`src` markdown.**

Recommendation: use the Astro 6 `glob()` loader with `base` paths relative to `sites/` pointing above the project root (e.g. `base: "../../docs/adr"`). This is explicitly supported by the Astro Content Layer API — the docs state content can live "anywhere on the filesystem." No symlinks or copy steps needed. Vite dev-mode watcher requires `server.fs.allow` expansion for live reload. Sources: [Astro content collections](https://docs.astro.build/en/guides/content-collections/), [Content Loader API](https://docs.astro.build/en/reference/content-loader-reference/).

**Q2 — GitHub API rate-limiting and snapshot CI strategy.**

Recommendation: generate the snapshot in CI before `astro build` using `GITHUB_TOKEN` (1,000 req/hr on the repo's own runners). The snapshot script must exit 0 and fall back to `issues/*.md` when the token is absent (fork PRs) or the API is unreachable. Unauthenticated rate limit is 60 req/hr per IP; authenticated is 5,000 req/hr for personal tokens and 1,000 req/hr for `GITHUB_TOKEN` in Actions. Do not gate the Astro build on snapshot success. Sources: [GitHub REST API rate limits](https://docs.github.com/en/rest/using-the-rest-api/rate-limits-for-the-rest-api), [GitHub Actions secrets from forks](https://docs.github.com/en/actions/security-guides/using-secrets-in-github-actions).

**Q3 — Tailwind CSS v4 vs v3 with Astro 6.**

Use Tailwind v4 with the `@tailwindcss/vite` plugin. The `@astrojs/tailwind` integration is deprecated for Tailwind v4. Astro 5.2+ and Astro 6 both support `npx astro add tailwind` which sets up `@tailwindcss/vite` automatically. No `tailwind.config.ts` is needed; all configuration happens in CSS via `@theme`. Sources: [Astro Tailwind integration docs](https://docs.astro.build/en/guides/integrations-guide/tailwind/), [Tailwind CSS with Astro install guide](https://tailwindcss.com/docs/installation/framework-guides/astro), [Astro 5.2 release](https://astro.build/blog/astro-520/).

**Q4 — Feature tracker data model (minimal unified schema).**

Partially answered. The fields available from `issues/*.md` frontmatter are: `issue_number`, `title`, `feature_slug`, `type`, `roadmap_status`, `stage`, `github_url`, `labels`, `milestone`, `assignees`. The fields available from `specs/*/workflow-state.md` frontmatter are: `feature`, `area`, `current_stage`, `status`. A snapshot JSON from GitHub Issues adds: PR link, body excerpt, commenter count. Defining the exact Zod schema and the merge strategy is a PM/architect decision. TBD — owner: PM (requirements), architect (Zod schema in spec).

**Q5 — `issues/` folder dependency on #333 and fallback.**

Issue #333 (which would formalise the `issues/` folder) does not have a local mirror in the `issues/` directory. The `issues/` folder already exists in this worktree (it contains `335-astro-product-page.md` and `README.md`), consistent with ADR-0031 which adopted the folder. The `issues/*.md` files are therefore available as a fallback source today. If #333 introduces changes to the frontmatter schema, those changes must be accounted for in the Zod schema. This feature should not gate on #333 being merged; the fallback is always the local `issues/*.md` files as they exist at build time.

**Q6 — Deploy URL and Astro `base` path config.**

The current URL `https://luis85.github.io/agentic-workflow/` maps to a repository-scoped GitHub Pages deployment. Astro requires `base: "/agentic-workflow/"` in `astro.config.ts` to prefix all asset and page links correctly. The `configure-pages` Action step provides a `base_path` output that Astro's official action reads; when using the manual workflow (keeping the existing `pages.yml` structure), the `base` value must be hardcoded. The URL does not change. Sources: [Astro GitHub Pages deploy guide](https://docs.astro.build/en/guides/deploy/github/), [Astro configuration reference](https://docs.astro.build/en/reference/configuration-reference/).

**Q7 — Brand token format and Tailwind compatibility.**

The canonical tokens are CSS custom properties in `.claude/skills/specorator-design/colors_and_type.css` under `:root`. No JSON, YAML, or design-token JSON format — pure CSS. Tailwind v4's `@theme inline` directive can reference these variables directly (`--color-ink: var(--ink)`) without any transform. The existing `fix:sites-tokens` copy mechanism becomes redundant once the import path is wired directly. The `check:sites-tokens-mirror` script must be updated to verify the import reference exists rather than checking a copied file. Sources: [Tailwind v4 theme docs](https://tailwindcss.com/docs/theme), [colors_and_type.css in repo](../../.claude/skills/specorator-design/colors_and_type.css).

---

## Open questions for PM

- **OQ-1** — Should the `check:product-page` and `check:sites-tokens-mirror` script rewrites be in-scope for this feature, or filed as a follow-up? (High impact on acceptance criteria and task plan.)
- **OQ-2** — Is the feature tracker Zod schema (Q4) defined in Requirements by PM or deferred to architect in the Specification stage?
- **OQ-3** — Should the pre-Astro `sites/index.html` be deleted as part of this PR, or preserved temporarily as a rollback artifact?
- **OQ-4** — What is the maximum acceptable snapshot age for the feature tracker before a CI warning fires (e.g. 7 days, 30 days)?
- **OQ-5** — Should `astro dev` be added to `package.json` scripts at the repo root (e.g. `"site:dev": "npm --prefix sites run dev"`) or does the developer run from `sites/` directly?

---

## Sources

- [Astro content collections](https://docs.astro.build/en/guides/content-collections/)
- [Astro Content Loader API reference](https://docs.astro.build/en/reference/content-loader-reference/)
- [Astro GitHub Pages deploy guide](https://docs.astro.build/en/guides/deploy/github/)
- [Astro configuration reference](https://docs.astro.build/en/reference/configuration-reference/)
- [Astro 5.2 release notes](https://astro.build/blog/astro-520/)
- [Astro what's new April 2026](https://astro.build/blog/whats-new-april-2026/)
- [Astro Tailwind integration docs](https://docs.astro.build/en/guides/integrations-guide/tailwind/)
- [Tailwind CSS with Astro install guide](https://tailwindcss.com/docs/installation/framework-guides/astro)
- [Tailwind v4 theme variables](https://tailwindcss.com/docs/theme)
- [Tailwind CSS v4.0 release](https://tailwindcss.com/blog/tailwindcss-v4)
- [GitHub REST API rate limits](https://docs.github.com/en/rest/using-the-rest-api/rate-limits-for-the-rest-api)
- [GitHub updated unauthenticated rate limits 2025](https://github.blog/changelog/2025-05-08-updated-rate-limits-for-unauthenticated-requests/)
- [GitHub Actions using secrets in forks](https://docs.github.com/en/actions/security-guides/using-secrets-in-github-actions)
- [GitHub Actions automatic token authentication](https://docs.github.com/actions/security-guides/automatic-token-authentication)
- [Astro + Tailwind v4 setup guide 2026](https://tailkits.com/blog/astro-tailwind-setup/)
- [Tailwind v4 @theme design tokens guide](https://medium.com/@sureshdotariya/tailwind-css-4-theme-the-future-of-design-tokens-at-2025-guide-48305a26af06)

---

## Quality gate

- [x] Each research question is answered or marked open.
- [x] Sources cited.
- [x] >= 2 alternatives explored (4 alternatives covered).
- [x] User needs supported by evidence (or assumptions explicit).
- [x] Technical considerations noted.
- [x] Risks listed with severity (8 risks).
- [x] Recommendation made.
