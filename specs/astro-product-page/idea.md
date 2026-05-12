---
id: IDEA-SITE-001
title: Migrate product page to Astro — repo-driven content hub on GitHub Pages
stage: idea
feature: astro-product-page
status: accepted
owner: analyst
created: 2026-05-07
updated: 2026-05-07
---

# Idea — Migrate product page to Astro — repo-driven content hub on GitHub Pages

## Problem statement

The current `sites/index.html` is a hand-maintained static file. As Specorator grows — new ADRs, new features, new issues, evolving docs — the public product page drifts out of sync with what the repository actually contains. Keeping it current requires manual edits on every release cycle, which compounds as the project matures. There is no mechanism to reflect repository reality on the public page without a human remembering to update it. The result is a page that either overstates what exists, understates recent progress, or simply goes stale.

## Target users

- **Primary — Specorator evaluators / first-time visitors:** People who land on the GitHub Pages URL to decide whether Specorator fits their workflow. They need an accurate, up-to-date picture of what Specorator is, what it can do, and where it is headed — without having to read the raw repository.
- **Primary — Template adopters:** Developers or teams who have already installed or forked Specorator and use the site as a living reference for capabilities, ADRs, and the feature tracker.
- **Secondary — Specorator maintainers:** Contributors who need the site to stay green in CI and reflect recent changes without manual copy-paste work.

## Desired outcome

After this is built and adopted, the public product page reflects the actual state of the repository automatically: every merged feature shows in the feature tracker, every new ADR appears in the information hub, and every glossary term is rendered from its source file. Maintainers no longer touch the `sites/` content layer at release time — they merge the spec, ADR, or issue file and the next CI build picks it up. A first-time visitor can understand Specorator's value, capabilities, and roadmap status in a single visit. Removing `sites/` has zero effect on the workflow template.

## Constraints

- **Technical — no server side:** The site must be fully static; no runtime server, no SSR, no dynamic API routes at request time.
- **Technical — no new content files for the site:** All content is derived from existing repo artifacts (`docs/`, `specs/`, `issues/`, `docs/adr/`, `docs/glossary/`, `CHANGELOG.md`, `README.md`). No new markdown written exclusively to serve the site.
- **Technical — brand token single source of truth:** Colour, typography, and spacing come exclusively from `.claude/skills/specorator-design/` brand tokens wired into Tailwind config; no hardcoded values.
- **Technical — TypeScript strict mode:** The Astro project uses strict TypeScript throughout.
- **Technical — existing deploy URL unchanged:** The GitHub Pages URL (`https://luis85.github.io/agentic-workflow/`) must not break; no URL migration needed for existing links.
- **Integration — repo-root verify must stay green:** `npm run verify` from the repo root must continue to pass after `sites/` is added.
- **Integration — modularity:** `sites/` is a self-contained workspace; removing it leaves every workflow template file untouched.
- **Dependency — `issues/` folder (issue #333):** The feature tracker's primary data source is an `issues/` folder that may not yet be fully populated. The design must handle its absence gracefully by falling back to the GitHub API at build time.
- **Policy — ADR required:** The choice of Astro as framework and the content-sourcing strategy are architecturally load-bearing and must be recorded as an ADR before implementation.
- **Budget / timeline:** Not specified in the brief — TBD owner: human maintainer.

## Open questions

> These become the research agenda in stage 2.

- Q1 — **Astro content collections vs. remark plugins vs. Vite virtual modules:** Which mechanism best supports reading repo markdown from outside `sites/src/` (e.g., `docs/adr/`, `docs/glossary/`) without copying files? Is symlinking or Astro's `root`/`srcDir` config the right approach, or does a build-time copy step fit better with the modularity constraint?
- Q2 — **GitHub API rate-limiting and token scope in CI:** The snapshot script (`scripts/snapshot.ts`) must produce `sites/src/data/*.json` for offline builds. What is the right CI strategy — always generate the snapshot before build, or only regenerate on a schedule? How should the build fail gracefully when the token is absent (e.g., in forks)?
- Q3 — **Tailwind CSS v4 vs. v3 with Astro:** Astro's first-class Tailwind integration changed across versions. Which version pair (Astro + Tailwind) is the current stable recommendation, and does it support the brand token wiring pattern (`@theme` or `tailwind.config.ts` extend)?
- Q4 — **Feature tracker data model:** The issue brief specifies rendering `specs/*/workflow-state.md` alongside `issues/*.md` and GitHub API data. What is the minimal shared schema that unifies these three sources into one filterable tracker view? Who defines that schema — the PM stage or the architect?
- Q5 — **`issues/` folder dependency on #333:** Issue #333 is listed as the source of the `issues/` folder. If #333 is not yet merged when this feature lands, what is the fallback strategy for the feature tracker, and does the acceptance criterion for this feature gate on #333?
- Q6 — **Deploy URL path and Astro base path config:** The current `sites/index.html` is served from the repo root of GitHub Pages. An Astro site built to `sites/dist/` and deployed via the existing workflow may need `base: '/agentic-workflow/'` in `astro.config.ts`. Needs verification against the current workflow config before the URL-unchanged constraint can be confirmed.
- Q7 — **Brand token format compatibility:** `.claude/skills/specorator-design/` holds brand tokens. What format are they in (CSS custom properties, JSON, YAML)? Are they already compatible with Tailwind's `theme.extend` or will a transform step be needed?

## Out of scope (preliminary)

- CMS or admin UI for editing content.
- Server-side rendering or dynamic API routes at request time.
- Authentication or private content gating.
- Restructuring or renaming any existing repo artifact (`docs/`, `specs/`, `.claude/`, `templates/`) to better serve the site.
- A standalone domain or CDN setup beyond GitHub Pages.
- Internationalisation or multi-language support.
- Any change to the Specorator workflow itself (stages, agents, skills, templates).

## References

- GitHub issue #335: https://github.com/Luis85/agentic-workflow/issues/335
- Local mirror: `issues/335-astro-product-page.md`
- Current product page: `sites/index.html`
- Brand and product steering: `docs/specorator-product/product.md`
- UX steering: `docs/specorator-product/ux.md`
- Tech steering: `docs/specorator-product/tech.md`
- Sink map: `docs/sink.md`
- ADR template: `templates/adr-template.md`
- Related issue #333 (`issues/` folder): referenced in feature tracker dependency

---

## Quality gate

- [x] Problem statement is one paragraph and understandable to a non-expert.
- [x] Target users named.
- [x] Desired outcome stated.
- [x] Constraints listed.
- [x] Open questions captured.
- [x] Scope is bounded — no "boil the ocean" framing.
