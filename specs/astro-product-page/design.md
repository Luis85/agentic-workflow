---
id: DESIGN-SITE-001
title: "Migrate product page to Astro — Design"
stage: design
feature: astro-product-page
area: SITE
status: accepted
owner: architect
collaborators:
  - ux-designer
  - ui-designer
  - architect
inputs:
  - REQ-SITE
  - RESEARCH-SITE-001
  - ARC42-SITE-001
adrs:
  - ADR-0037
  - ADR-0038
  - ADR-0039
created: 2026-05-07
updated: 2026-05-07
last_ui_update: 2026-05-07
last_arch_update: 2026-05-07
---

# Design — Migrate product page to Astro

## Context

`sites/index.html` is a hand-authored file that drifts from the repository as ADRs, features, and glossary terms accumulate. The goal is an Astro-based static site where every content section derives from existing repository artifacts, so that a maintainer merging a spec or ADR file sees it reflected on the public page at the next CI build — with no manual page edits.

## Goals (design-level)

- D1. Every user-facing section is reachable via keyboard from the page top in a logical document order.
- D2. All three personas (evaluator, adopter, maintainer) can complete their primary task in one visit without leaving the page except to follow a deliberate outbound link.
- D3. Degraded data states (no snapshot, stale snapshot, empty collections) are surfaced with honest copy — not silent omissions.
- D4. The experience is cohesive with the existing brand voice: direct, evidence-led, no marketing superlatives.

## Non-goals

- ND1. Multi-page navigation, routing, or anchor-deep-link schemes beyond a single scrollable document — the site is intentionally a long-form product page, not an app.
- ND2. Visual component choices, font selections, or color applications — those belong to ui-designer (Part B).
- ND3. Data schema definitions, content collection configuration, or CI pipeline shapes — those belong to architect (Part C).

---

## Part A — UX

### Information architecture

The deployed site is a single scrolling page at `https://luis85.github.io/agentic-workflow/` (the base path, REQ-SITE-009). There are no sub-routes. Navigation is by in-page anchors. The four sections map to anchors and form the site's flat IA:

```
https://luis85.github.io/agentic-workflow/
  ├── #landing          — hero + CTA (REQ-SITE-002)
  ├── #product-tour     — lifecycle stages + capabilities (REQ-SITE-003)
  ├── #feature-tracker  — live issue list from issues/*.md (REQ-SITE-004)
  └── #info-hub         — ADRs, glossary summary (REQ-SITE-006)
```

**Navigation contract.** A sticky site header (per the existing design system pattern) exposes anchor links to each of the four sections. The skip-link ("Skip to main content") is the first focusable element and jumps to `#landing`. Each section carries a matching `id` attribute.

**Deep-link convention.** Because this is a GitHub Pages static site with no server-side routing, only hash-based fragment links are used. External tools (GitHub issue bodies, ADR cross-references) link to `https://luis85.github.io/agentic-workflow/#feature-tracker` or similar. There are no nested routes (e.g. `/adr/0037`) in this iteration — the info hub links out to the raw GitHub file or the rendered GitHub UI for each ADR.

**Outbound links.** ADR detail pages, glossary file views, and GitHub issue pages are GitHub.com links that open in the same tab unless the user explicitly opens them in a new one. The experience does not try to replicate GitHub's own file rendering. This is intentional — the info hub is an index, not a viewer.

---

### User flows

#### Flow 1 — First-time evaluator: understands Specorator, then drills into feature tour

Primary persona: Specorator evaluator / first-time visitor.

```mermaid
flowchart TD
    A["Lands on page root /"] --> B["Reads hero: product name,\nvalue proposition, tagline"]
    B --> C{"Satisfied with hero context?"}
    C -->|"Yes — wants more"| D["Clicks primary CTA\n(Get started / Read the workflow)"]
    C -->|"Needs more context first"| E["Scrolls to #product-tour"]
    D --> F["Navigates to GitHub repo README\n(outbound link)"]
    E --> G["Reads lifecycle stages and capabilities"]
    G --> H{"Ready to evaluate further?"}
    H -->|"Yes"| I["Scrolls to #feature-tracker\nor uses nav anchor"]
    H -->|"Returns for link"| D
    I --> J["Scans feature list —\ncurrent stage, status, labels"]
    J --> K["Clicks item — follows outbound\nlink to GitHub issue"]
    K --> L["Leaves page to GitHub\n(task complete)"]
```

**Key experience decisions:**
- The hero must answer "what is this?" in the first viewport without scrolling. The product name, tagline, and a single-sentence value proposition must be visible above the fold on a 1280×800 desktop viewport.
- The primary CTA points outbound to the repo or docs — the page's job is to orient, not to host all content.
- The first-time visitor can reach the feature tracker from the hero viewport via the nav anchor without scrolling the full page.

---

#### Flow 2 — Maintainer / contributor: tracker filtering and issue drill-down

Primary persona: Specorator maintainer or contributor.

```mermaid
flowchart TD
    A["Navigates directly to\nhttps://.../#feature-tracker"] --> B["Tracker section loads\nwith issue list"]
    B --> C{"Snapshot present?"}
    C -->|"Yes, fresh"| D["Full list with title,\nstage, status, labels"]
    C -->|"Yes, stale (>7 days)"| E["Stale-snapshot banner\ndisplayed above list"]
    E --> D
    C -->|"No snapshot —\nlocal files only"| F["No-snapshot notice\ndisplayed above list"]
    F --> D
    D --> G["User applies filter\n(e.g. stage = implement,\nor label = bug)"]
    G --> H["List re-renders to\nmatching items only"]
    H --> I{"Found item?"}
    I -->|"Yes"| J["Clicks item title →\noutbound GitHub issue link"]
    I -->|"No — clears filter"| G
    J --> K["Issue page on GitHub\n(task complete)"]
```

**Key experience decisions:**
- Filter controls are adjacent to the tracker list, not in a separate sidebar or modal. They must be reachable by keyboard before the list items.
- When a filter is active, the active filter state must be visible (a label, a chip, or equivalent) so the user knows the list is narrowed. Clearing the filter returns to the full list.
- The tracker must display the "Last updated: \<date\>" timestamp when a snapshot is present (REQ-SITE-021), positioned close to — but not obscuring — the list header.

---

#### Flow 3 — Template adopter: evaluating architecture decisions and changelog

Primary persona: Template adopter.

```mermaid
flowchart TD
    A["Lands on page root /"] --> B["Reads hero — confirms\nthis is the Specorator page"]
    B --> C["Scrolls to or clicks\n#product-tour nav anchor"]
    C --> D["Reviews lifecycle stages,\ncapabilities summary"]
    D --> E["Clicks #info-hub\nnav anchor"]
    E --> F["Scans ADR list\n(number, title, status)"]
    F --> G{"Looking for a specific ADR?"}
    G -->|"Yes"| H["Reads ADR title + status\nin the hub list"]
    H --> I["Clicks ADR title →\noutbound GitHub file or rendered view"]
    I --> J["Reads full ADR on GitHub\n(task complete)"]
    G -->|"Browsing all"| K["Scrolls full ADR list"]
    K --> J
    J --> L{"Adopter satisfied?"}
    L -->|"Yes"| M["Returns to #landing\nand uses CTA to get started"]
    L -->|"Needs more"| N["Follows outbound links\nto docs/ or README"]
```

**Key experience decisions:**
- The info hub ADR list is an index with number, title, and status only — the adopter goes to GitHub for the full text. The hub does not reproduce ADR body content.
- The adopter's return path to the CTA from the info hub must be possible without scrolling the entire page (nav anchor in sticky header).
- The glossary surface in the info hub, if present, follows the same pattern: title and one-line definition visible inline; full entry is an outbound link.

---

### Empty / loading / error states

Because this is a build-time static site, there is no runtime loading state for data. All states below are either build-time or render-time degraded states.

---

#### Tracker — no `issues/` files and no snapshot

**Trigger:** `issues/` directory is empty or missing at build time and no snapshot JSON is present in `sites/src/data/`. REQ-SITE-005 requires the build to succeed; REQ-SITE-007 requires a non-zero build exit when the collection is configured but empty — this state therefore signals a configuration gap, not a user-facing empty screen.

**User-facing copy (build will have already failed per REQ-SITE-007; this state is defensive if the guard is removed):**

> No features tracked yet.
> Features are sourced from `issues/*.md` in the repository. Add a file to see it here.

Screen-reader equivalent: the container carries `role="status"` and `aria-label="Feature tracker — no items"`.

---

#### Tracker — no snapshot, local files only

**Trigger:** `sites/src/data/` contains no JSON snapshot. Build proceeds using `issues/*.md` only (REQ-SITE-005).

**User-facing copy (rendered as a notice above the tracker list):**

> Tracker data comes from local repository files. GitHub issue metadata is unavailable — no API snapshot was generated for this build.

Screen-reader: notice container carries `role="note"`.

---

#### Tracker — snapshot present but stale (older than 7 days)

**Trigger:** Snapshot JSON timestamp is more than 7 days before the build date (NFR-SITE-006). A non-blocking CI warning fires; the page renders with a visible banner.

**User-facing copy:**

> This tracker was last synced with GitHub on \<date\>. Some issues may not reflect their current status.

`<date>` is the snapshot generation timestamp from the JSON (REQ-SITE-021). Screen-reader: banner carries `role="note"` and `aria-label="Tracker data may be outdated"`.

---

#### Info hub — zero ADRs in `docs/adr/`

**Trigger:** `docs/adr/` is empty. REQ-SITE-007 causes the build to exit non-zero in this case — the empty state below is defensive and documents the expected copy if the guard is ever relaxed.

**User-facing copy:**

> No architecture decisions recorded yet.
> ADRs are sourced from `docs/adr/*.md` in the repository.

Screen-reader: `role="status"`, `aria-label="Architecture decisions — no items"`.

---

#### Info hub — zero glossary entries in `docs/glossary/`

**Trigger:** `docs/glossary/` is empty. Covered by REQ-SITE-007. Defensive copy:

> No glossary terms recorded yet.
> Terms are sourced from `docs/glossary/*.md` in the repository.

Screen-reader: `role="status"`, `aria-label="Glossary — no items"`.

---

#### Feature tracker — filter returns zero results

**Trigger:** User has applied a filter (e.g. `stage = specify`) and no items match.

**User-facing copy (inline, below the filter controls):**

> No features match the selected filter. Clear the filter to see all items.

"Clear the filter" is an interactive control (a button or link) that resets the active filter. It must be keyboard-operable and focusable.

Screen-reader: `role="status"`, `aria-live="polite"` so screen readers announce the "no results" message when the filter changes without a page reload.

---

#### Build failure — empty required collection (REQ-SITE-007)

This is not a user-facing UI state; it is a CI build gate. The diagnostic copy emitted to stderr:

> [astro-product-page] Content collection "\<name\>" returned zero entries. Build aborted. Add at least one valid file to `\<source path\>` before building.

`<name>` is the collection slug (e.g. `adrs`, `glossary`, `issues`). `<source path>` is the directory it reads from.

---

### Accessibility

#### WCAG 2.1 AA baseline (NFR-SITE-003)

All interactive elements and all text content must meet WCAG 2.1 Level AA. The following contracts are binding for the implementation; they are not optional enhancements.

---

#### Focus order

The logical focus order for a keyboard-only user visiting the page top-to-bottom is:

1. Skip-link ("Skip to main content") — renders off-screen, visible on focus, targets `#main-content`.
2. Site header: brand mark / home link, then nav anchor links in section order (`#landing`, `#product-tour`, `#feature-tracker`, `#info-hub`).
3. Hero section: heading (not focusable), body text (not focusable), primary CTA button / link.
4. Product tour section: section heading, then tour item cards in document order (focusable only if they contain interactive elements — outbound links).
5. Feature tracker section: section heading, filter controls (each filter option is individually focusable in left-to-right source order), tracker list items (each title link is focusable), stale/no-snapshot notice if present (not interactive, no tab stop needed, but must be in reading order for screen readers).
6. Info hub section: section heading, ADR list items (each title link is focusable), glossary items (each title link is focusable).
7. Footer: any footer links in document order.

**Focus management rule for filters:** When the user activates a filter, focus must remain on the activated filter control. Focus must not jump to the top of the list or the page. The list updates in-place; `aria-live="polite"` on the list container announces the count of matching results.

---

#### Keyboard navigation contract for tracker filters

- Each filter option (e.g. stage chips or a `<select>`) is reachable via `Tab`.
- If filters are implemented as a group of toggle buttons: `Tab` moves between buttons; `Space` or `Enter` toggles the active state.
- If filters are implemented as a `<select>` element: native keyboard behavior applies; no custom key handling needed.
- The "clear filter" action is a distinct button element, not a link, and must be reachable by `Tab` when a filter is active.
- Filter state changes must not cause a full page navigation or scroll reset.

---

#### ARIA expectations

| Element | Required ARIA |
|---|---|
| Skip-link target (`#main-content`) | `id="main-content"` on the `<main>` element |
| Stale snapshot / no-snapshot banner | `role="note"` |
| Empty state containers | `role="status"` |
| Filter results count | `aria-live="polite"` on the list container or a visually-hidden results count element |
| Tracker list | Semantic `<ul>` / `<li>` structure; no `role="list"` needed unless CSS resets list semantics |
| Active filter button | `aria-pressed="true"` when active, `aria-pressed="false"` when inactive |
| Outbound links that open in a new tab | `aria-label` must include "(opens in new tab)" if the `target="_blank"` behavior is used |
| Brand mark SVG | `aria-label="Specorator"` + `role="img"` |
| Workflow diagram SVG (if present) | `aria-label` describing what the diagram shows, plus a text alternative in adjacent prose |

---

#### Color contrast obligation

No color is chosen by the UX designer; that is ui-designer's scope. The obligation is: every text/background combination using the brand token system (`var(--ink)`, `var(--paper)`, `var(--accent)`, `var(--highlighter)`, etc.) must be verified against WCAG 2.1 AA contrast ratios (4.5:1 for normal text, 3:1 for large text and UI components). The status pill, filter chip, and snapshot banner text/background pairs are especially at risk — ui-designer must verify them explicitly.

---

#### Motion-reduce strategy

Any CSS transition or animation used on the page must be conditional on `prefers-reduced-motion: no-preference`. Under `prefers-reduced-motion: reduce`:

- Card hover transitions (`transition: transform`, `transition: box-shadow`) are disabled.
- Scroll behavior is `scroll-behavior: auto`, not `smooth`.
- No other animation is expected given the brand's "no bouncing, no parallax" constraint.

The brand token file (`var(--paper)` etc.) already includes reduced-motion guards per the design system. Implementation must not add new transitions without applying the same guard.

---

#### Screen-reader copy for non-text elements

| Element | Screen-reader copy |
|---|---|
| Brand mark "S" glyph (SVG) | "Specorator" |
| Workflow diagram (if rendered) | "Specorator workflow diagram showing the 11-stage lifecycle from idea to retrospective." (Adjust copy to match actual diagram content.) |
| Tracker stale-data banner icon (if any) | If a visual indicator is used, it must carry `aria-hidden="true"` and the adjacent text must convey the same information. |
| Filter active state | "Filter active: \<filter label\>" conveyed via `aria-pressed` or `aria-checked` |
| "Last updated" timestamp | Plain text in the DOM; no additional ARIA needed if the surrounding label is descriptive. |

---

### Microcopy guidance

**Voice rules (from `specorator-design/README.md`):**
- Sentence case for all headings. Headlines end with a period.
- Second-person, often imperative. Never "we" in body copy.
- Em-dashes (`—`) to glue thoughts; right-arrows (`→`) at the end of "more" links.
- No emoji. No "seamless", "magical", "revolutionary", "AI-powered", "leverage", "supercharge".
- Monospace chips for commands, file paths, IDs.
- Link text must be descriptive, not "click here" (per `docs/specorator-product/ux.md`).

**Final copy is owned by ui-designer in Part B.** The strings below are placeholders that establish tone and intent for each surface. ui-designer refines them.

---

#### Hero section placeholder copy

**Headline:** "Stop letting AI write the wrong code."

**Subhead / value proposition:** "Specorator is a spec-driven workflow template. You decide what to build — specialist agents handle how. Every decision stays traceable."

**Primary CTA:** "Get started →" (links to GitHub repo README or `docs/specorator.md`)

**Secondary CTA (optional):** "Read the workflow →" (links to `docs/specorator.md`)

---

#### Tracker — no-snapshot notice placeholder

> Tracker data comes from local repository files. GitHub issue metadata is unavailable — no API snapshot was generated for this build.

---

#### Tracker — stale-snapshot banner placeholder

> This tracker was last synced with GitHub on \<date\>. Some issues may not reflect their current status.

---

#### Tracker — filter zero-results placeholder

> No features match the selected filter. Clear the filter to see all items.

---

#### Info hub — empty ADR list placeholder

> No architecture decisions recorded yet. ADRs are sourced from `docs/adr/*.md` in the repository.

---

#### Info hub — empty glossary placeholder

> No glossary terms recorded yet. Terms are sourced from `docs/glossary/*.md` in the repository.

---

### Requirements coverage (Part A)

| REQ ID | Addressed in Part A section |
|---|---|
| REQ-SITE-002 | IA §landing anchor; Flow 1 hero viewport contract; Microcopy §hero |
| REQ-SITE-003 | IA §product-tour anchor; Flow 1 step E–G; Flow 3 step C–D |
| REQ-SITE-004 | IA §feature-tracker anchor; Flow 2 full flow; Empty/loading states §tracker |
| REQ-SITE-005 | Empty states §tracker — no snapshot notice |
| REQ-SITE-006 | IA §info-hub anchor; Flow 3 step E–J; Empty states §info-hub ADRs |
| REQ-SITE-007 | Empty states §build failure diagnostic copy |
| REQ-SITE-009 | IA §navigation contract — single page, hash anchors, no sub-routes |
| NFR-SITE-003 | Accessibility §WCAG 2.1 AA baseline, §focus order, §keyboard contract, §ARIA, §contrast, §motion-reduce |
| REQ-SITE-021 | Flow 2 step D annotation; Empty states §stale snapshot copy |
| NFR-SITE-006 | Empty states §stale snapshot banner |
| NFR-SITE-007 | Empty states §no-snapshot notice (build still succeeds) |

**Notes:**
- REQ-SITE-001, REQ-SITE-008, REQ-SITE-010–015, REQ-SITE-017–020, REQ-SITE-022–023: these are build, CI, script, or token requirements with no user-facing UX impact — addressed in Part C (architect).
- REQ-SITE-016, REQ-SITE-018: documentation and ADR requirements — addressed in Part C.
- REQ-SITE-023, NFR-SITE-001, NFR-SITE-002, NFR-SITE-004, NFR-SITE-005, NFR-SITE-008, NFR-SITE-009, NFR-SITE-010: performance, build, and TypeScript requirements — addressed in Part C.

---

## Part B — UI

> Completed by ui-designer 2026-05-07. Resolves OQ-DESIGN-001.
> No Figma file exists; the canonical brand source is `.claude/skills/specorator-design/` (CSS tokens + React UI kit). All component and token choices below trace to `colors_and_type.css` — no hex literals, no hardcoded sizes.

---

### B.1 — Screen / state inventory

| # | Screen / state | Section anchor | Purpose |
|---|---|---|---|
| S-01 | Page default (above-the-fold) | `#landing` | First viewport: brand mark, headline, value prop, primary CTA, proof grid. Evaluator orientation. |
| S-02 | Hero — stats badge visible | `#landing` | Proof grid (`11 stages · 10 conductor skills · 6+ tools`) confirms product scale without scrolling. |
| S-03 | Product tour — default | `#product-tour` | Lifecycle and Discovery stage rails displayed, all stages visible, no active highlight. |
| S-04 | Product tour — active-step highlight | `#product-tour` | One stage pill rendered with `--lane-*` color and elevated border when referenced from body copy inline link. |
| S-05 | Feature tracker — full list (snapshot present, fresh) | `#feature-tracker` | Complete issue list with title, stage badge, status pill, labels. "Last updated" timestamp rendered. |
| S-06 | Feature tracker — filters open | `#feature-tracker` | FilterChip toggle-button group expanded above list; at least one chip shows `aria-pressed="true"` visual state. |
| S-07 | Feature tracker — filter zero-results | `#feature-tracker` | List area replaced by inline empty-state copy + "Clear filter" button; `aria-live="polite"` region active. |
| S-08 | Feature tracker — no snapshot (local files only) | `#feature-tracker` | InlineBanner (role="note") above list; no "Last updated" timestamp. |
| S-09 | Feature tracker — stale snapshot | `#feature-tracker` | InlineBanner (role="note") above list; "Last updated: \<date\>" timestamp still shown beneath banner. |
| S-10 | Feature tracker — empty (no files, defensive) | `#feature-tracker` | Full-width EmptyState block replaces list; `role="status"`. |
| S-11 | Info hub — ADR list (populated) | `#info-hub` | Scrollable index: ADR number, title, status pill for each entry. Outbound link per row. |
| S-12 | Info hub — ADR list (empty, defensive) | `#info-hub` | EmptyState block with copy; `role="status"`. |
| S-13 | Info hub — glossary sub-section (populated) | `#info-hub` | Inline term + one-line definition; title links outbound. |
| S-14 | Info hub — glossary sub-section (empty, defensive) | `#info-hub` | EmptyState block with copy; `role="status"`. |
| S-15 | NavBar — desktop | (sticky header) | Brand mark left; four anchor links centre/right; visible, single row. |
| S-16 | NavBar — mobile collapsed | (sticky header) | Brand mark only; hamburger-free: anchor links stack below the header bar as a block on focus (no JS toggle required — links are always present in DOM, CSS `flex-wrap` collapses them on narrow viewports). |
| S-17 | Footer | (page bottom) | License line, four footer links in a row. |

---

### B.2 — Component selection

All components are custom Astro components unless marked otherwise. No third-party component library is introduced. Components follow the pattern established in the React UI kit (`.claude/skills/specorator-design/ui_kits/product-page/`).

| Component | Role | Source | Notes |
|---|---|---|---|
| `SiteHeader.astro` | Sticky nav bar with skip-link, brand mark (`specorator-mark.svg`), and four section anchor links. | Custom Astro component | Matches `Header.jsx` in UI kit. Backdrop blur via `rgba(--paper-value, 0.9) + backdrop-filter: blur(16px)`. No JavaScript; anchor links always in DOM. |
| `SkipLink.astro` | Off-screen skip link, reveals on focus, targets `#main-content`. | Custom Astro component; rendered inside `SiteHeader.astro` | Uses `.skip-link` class from token baseline. |
| `HeroSection.astro` | Two-column layout: copy block (headline, lead, CTAs, proof grid) + workflow SVG figure. | Custom Astro component | Matches `Hero.jsx`. Copy rendered from static prop or Astro frontmatter. |
| `Button` (HTML `<a>` styled) | Primary CTA (`.button.highlight`), secondary CTA (`.button.secondary`). | Plain HTML `<a>` with token-driven CSS classes | `.button.highlight`: `--highlighter` fill, `--ink-soft` text, `--fw-strong` weight, `--r-md` radius, min-height 44px. `.button.secondary`: transparent fill, `--ink` text, `--line` border. |
| `StatusPill.astro` | Inline status indicator: "Open-source template" in hero eyebrow; issue status in tracker. | Custom Astro component | `.status-pill` class from `colors_and_type.css`; `--soft-green` bg, `--accent-strong` text, `--fs-micro` size, `--tracking-pill`, dot via `::before`. |
| `ProofGrid.astro` | Three-up stat block in hero: value + label pairs. | Custom Astro component | Values use `--fw-xx` + `--fs-h3` or `proof-value` class; labels use `--fs-caption` + `--muted`. |
| `TourSection.astro` | Product tour wrapper; contains `StageRail` for Discovery and Lifecycle. | Custom Astro component | Alternating band: `--surface-2` or `--surface-3`. Section header pattern: `<h2>` left, kicker `<p>` right. |
| `StageRail.astro` | Scrollable rail of `StagePill` items for one track. | Custom Astro component | Matches `Workflow.jsx` layout. Horizontal scroll on narrow viewports. |
| `StagePill.astro` | Individual stage pill: name + monospace owner label, lane-coded background. | Custom Astro component | `.stage` class; `--lane-define-soft` / `--lane-build-soft` / `--lane-ship-soft` fills; `--lane-define-text` / `--lane-build-text` / `--lane-ship-text` text; `--r-md` radius. Gate stages use `--soft-yellow`. |
| `TrackerSection.astro` | Feature tracker wrapper: InlineBanner (conditional), FilterGroup, TrackerList or EmptyState. | Custom Astro component | `--surface` card on `--paper` band. |
| `FilterGroup.astro` | **Toggle-button group** (resolves OQ-DESIGN-001 — see §B.3 below). Container for `FilterChip` items + "Clear filter" `<button>`. | Custom Astro component; client-side interactivity via an inline `<script>` or Astro `client:load` island | `role="group"`, `aria-label="Filter features"`. |
| `FilterChip.astro` | Single toggle button for one filter value (e.g. stage name or label). | Custom Astro component | `<button type="button">` with `aria-pressed`. Active state: `--accent` border + `--soft-green` bg + `--accent-strong` text. Inactive: `--line` border + `--surface` bg + `--ink` text. `--r-pill` radius, `--fs-caption` size, `--fw-medium` weight. |
| `ClearFilterButton.astro` | Resets active filter; rendered only when a filter is active. | Plain `<button type="button">` | `aria-label="Clear active filter"`. Rendered as `.button.secondary` at smaller size. Keyboard-reachable via `Tab` after the filter chips. |
| `TrackerList.astro` | Semantic `<ul>` of `TrackerItem` entries. | Custom Astro component | `aria-live="polite"` on container for filter updates. `role="list"` added only if CSS resets list semantics (Tailwind `list-none` resets — apply `role="list"` defensively). |
| `TrackerItem.astro` | Single feature row: title link, `StagePill`, `StatusPill`, label chips. | Custom Astro component | `<li>` inside `TrackerList`. Title is an `<a>` pointing to GitHub issue (outbound). `--line` bottom border between items. |
| `InlineBanner.astro` | Non-blocking informational banner above tracker list: no-snapshot notice or stale-snapshot warning. | Custom Astro component | `role="note"`, `aria-label` per state. Background: `--soft-yellow` for stale; `--soft-blue` for no-snapshot. Border: 1px `--line`, `--r-md`. Padding: 14px 18px. Text: `--fs-body-sm`, `--muted`. No icons — copy only. |
| `EmptyState.astro` | Full-width empty-state block for zero-item collections or zero-results filter. | Custom Astro component | `role="status"`. Centered text block; `--muted` color; `--fs-body`. Code path references use `.code-chip`. |
| `InfoHubSection.astro` | Information hub wrapper: ADR sub-section + optional glossary sub-section. | Custom Astro component | `--surface-2` background band. |
| `AdrList.astro` | Scrollable `<ul>` of ADR entries: number + title link + `StatusPill`. | Custom Astro component | Matches `TrackerList` structure. Outbound links to GitHub file. |
| `AdrItem.astro` | Single ADR row: monospace number chip, title `<a>`, `StatusPill`. | Custom Astro component | Number rendered as `.id-token` (`.code-chip` variant). |
| `GlossaryList.astro` | `<dl>` of term + one-line definition pairs. | Custom Astro component | `<dt>` as outbound link; `<dd>` as `--muted` body text. |
| `SiteFooter.astro` | License line + four footer links. | Custom Astro component | Matches `Footer.jsx`. Dark band: `--ink` bg, `--on-ink` text, `--on-ink-mute` link color. |
| `LastUpdated.astro` | "Last updated: \<date\>" timestamp rendered near tracker section header. | Custom Astro component | `--fs-meta` size, `--muted` color, `--fw-regular`. Rendered only when snapshot present (conditional in Astro template). |

**OQ-DESIGN-001 resolution — FilterGroup pattern: toggle buttons.**

Toggle buttons (`<button type="button" aria-pressed>`) are chosen over `<select>` for the tracker filter. Rationale: the WCAG keyboard contract for toggle buttons is tab-then-space/enter, which is a natural one-handed flow when browsing a list; `<select>` requires a two-step open-then-choose interaction and collapses multiple values to a single dropdown that hides all options until opened — which reduces scannability for a small, fixed set of filter values (lifecycle stages: 11 items; labels: typically <10 items). Both patterns satisfy the WCAG 2.1 AA keyboard contract stated in Part A, but toggle buttons expose all filter choices at a glance without interaction, matching the brand's "evidence-led" information density.

**No new components are introduced to the design system.** All components are feature-specific Astro implementations of existing patterns in the UI kit and `colors_and_type.css`. If a shared component library is adopted in a future feature, these components are candidates for extraction.

---

### B.3 — Design tokens

All values reference named custom properties from `.claude/skills/specorator-design/colors_and_type.css`. No hex literals or hardcoded sizes appear in `sites/src/`.

**Token bridge (ADR-0038):**

```
colors_and_type.css  →  @import in sites/src/styles/global.css
                     →  @theme inline { --color-ink: var(--ink); … }
                     →  Tailwind utility classes (bg-ink, text-paper, …)
                     →  Component CSS via var() references or Tailwind utilities
```

#### Color tokens consumed

| Token | Value reference | Where used |
|---|---|---|
| `--paper` | `#fbfcf8` | Page background |
| `--surface` | `#ffffff` | Cards, tracker items, filter chips (inactive) |
| `--surface-2` | `#f5f7f1` | Tour section, info hub background band |
| `--surface-3` | `#eef1ea` | Alternate section band (if a second alt-band section is needed) |
| `--ink` | `#17201b` | Body text, heading text, inactive button text, footer background |
| `--ink-soft` | `#0e1512` | Button hover/active state background |
| `--muted` | `#59645e` | Lead text, secondary copy, empty-state text, last-updated timestamp |
| `--accent` | `#1b6f55` | Focus ring, FilterChip active border, status dot |
| `--accent-strong` | `#12543f` | Eyebrow text, link color, FilterChip active text, status pill text |
| `--highlighter` | `#e6ff70` | Primary CTA `.button.highlight` fill, brand mark glyph, step number circles |
| `--line` | `#d8ded3` | Hairline borders on cards, tracker items, filter chips (inactive border) |
| `--line-soft` | `rgba(216,222,211,0.72)` | Header bottom border |
| `--soft-green` | `#e6f6ef` | Status pill background, hero eyebrow pill, filter chip active background |
| `--soft-blue` | `#ebf0ff` | No-snapshot InlineBanner background |
| `--soft-yellow` | `#fff8d8` | Stale-snapshot InlineBanner background |
| `--on-ink` | `#f8faf5` | Footer text on dark band |
| `--on-ink-mute` | `#c7d5cd` | Footer link color on dark band |
| `--lane-define-soft` | `#bce5d2` | Define-lane stage pill background |
| `--lane-build-soft` | `#cbd9f7` | Build-lane stage pill background |
| `--lane-ship-soft` | `#f9e3a0` | Ship-lane stage pill background |
| `--lane-define-text` | `#0e6a48` | Define-lane stage pill text |
| `--lane-build-text` | `#2d4a73` | Build-lane stage pill text |
| `--lane-ship-text` | `#6b5400` | Ship-lane stage pill text |

#### Typography tokens consumed

| Token | Where used |
|---|---|
| `--font-sans` | Body, headings, nav, buttons |
| `--font-mono` | `.code-chip`, `.id-token`, stage owner labels, code references in empty-state copy |
| `--fs-display` | Hero `<h1>` |
| `--fs-h2` | Section `<h2>` headings |
| `--fs-h3` | Sub-section headings, proof-grid values |
| `--fs-lead` | Hero lead paragraph |
| `--fs-body` | General body copy, empty-state copy |
| `--fs-body-sm` | Banner copy |
| `--fs-body-lg` | Section kicker / sub-head |
| `--fs-caption` | Tracker item labels, filter chip text, proof-grid labels |
| `--fs-meta` | Last-updated timestamp, footer byline |
| `--fs-eyebrow` | Eyebrow labels |
| `--fs-micro` | Status pill text, lane chip text |
| `--fs-mono` | Code chip text |
| `--fw-regular` | Body, timestamp |
| `--fw-medium` | Filter chips |
| `--fw-semi` | Nav links |
| `--fw-bold` | Code chips |
| `--fw-strong` | Button copy |
| `--fw-x` | Headings, eyebrow, status pill |
| `--fw-xx` | Proof-grid stat values |
| `--tracking-display` | Hero `<h1>` |
| `--tracking-eyebrow` | Eyebrow labels |
| `--tracking-pill` | Status pills, lane chips |
| `--tracking-lane` | Lane chip labels |
| `--leading-display` | Hero `<h1>` |
| `--leading-snug` | `<h3>` |
| `--leading-body` | Body paragraphs |

#### Spacing tokens consumed

| Token | Where used |
|---|---|
| `--gutter-section` | Vertical padding inside every `<section>` |
| `--gutter-page` | Horizontal page margin |
| `--gap-card` | Gap between tracker items, ADR rows |
| `--gap-panel` | Gap between FilterGroup and TrackerList |

#### Radius tokens consumed

| Token | Where used |
|---|---|
| `--r-sm` | `.code-chip`, `.id-token` |
| `--r-md` | Buttons, stage pills, filter chips (active), InlineBanner, EmptyState |
| `--r-lg` | Tracker cards (if card-style layout is used per TrackerItem) |
| `--r-pill` | Status pills, filter chips (default) |

#### Shadow tokens consumed

| Token | Where used |
|---|---|
| `--shadow-sm` | TrackerItem hover state |
| `--shadow-md` | Card hover state (if tracker uses card layout) |
| `--shadow-hero` | Hero visual (`specorator-workflow.svg` figure) |

#### Motion tokens consumed

| Token | Where used |
|---|---|
| `--ease-out` | Card hover transition, FilterChip state transition |
| `--dur-fast` | All transitions (200ms) |

**Missing token — proposed addition:**

No tokens are missing for the described UI. All needs resolve to named tokens in `colors_and_type.css`. No additions are proposed at this time.

---

### B.4 — Microcopy

All strings are sentence-case. Headlines end with a period. Voice: terse, technical, second-person. Em-dashes (`—`) glue thoughts. `→` ends "more" links. No emoji. Monospace chips for commands and paths.

#### Site header / nav

| Element | Copy |
|---|---|
| Skip link | `Skip to main content` |
| Brand wordmark | `Specorator` |
| Brand mark `aria-label` | `Specorator` |
| Nav link — landing | `Overview` |
| Nav link — product tour | `Workflow` |
| Nav link — feature tracker | `Tracker` |
| Nav link — info hub | `Reference` |

#### Hero section (`#landing`)

| Element | Copy |
|---|---|
| Eyebrow pill | `Open-source template` |
| Eyebrow meta | `MIT · the` `agentic-workflow` `repo` |
| `<h1>` | `Stop letting AI write the wrong code.` |
| Lead paragraph | `Specorator is a spec-driven workflow template. You decide what to build — specialist agents handle how. Every decision stays traceable.` |
| Primary CTA | `Get started →` (links to `https://github.com/Luis85/agentic-workflow/blob/main/docs/specorator.md`) |
| Secondary CTA | `Read the workflow →` (links to `https://github.com/Luis85/agentic-workflow/blob/main/docs/specorator.md`) |
| Proof item 1 value | `11` |
| Proof item 1 label | `stages, idea → retro` |
| Proof item 2 value | `10` |
| Proof item 2 label | `conductor skills` |
| Proof item 3 value | `6+` |
| Proof item 3 label | `AI coding tools supported` |
| Workflow SVG `alt` | `Specorator workflow diagram showing the 11-stage lifecycle from idea to retrospective.` |

#### Product tour section (`#product-tour`)

| Element | Copy |
|---|---|
| Section eyebrow | `Workflow` |
| `<h2>` | `Two tracks, one source of truth.` |
| Section kicker | `Discovery creates the brief. The lifecycle turns it into tested, reviewed, releasable work.` |
| Discovery rail label | `Discovery` |
| Discovery rail meta | `optional` |
| Lifecycle rail label | `Lifecycle` |
| Lifecycle rail meta | `11 stages` |
| Stage pills | Stage names from `Workflow.jsx` constants — no change to existing labels. |

#### Feature tracker section (`#feature-tracker`)

| Element | Copy |
|---|---|
| Section eyebrow | `Tracker` |
| `<h2>` | `What's being built.` |
| Section kicker | `Features sourced from` `issues/*.md` `in the repository.` |
| Filter group label | `Filter by stage` |
| Filter chip — "All" | `All` |
| Filter chip — per stage | Stage name (e.g. `Idea`, `Requirements`, `Design`) |
| Clear filter button | `Clear filter` |
| Last-updated label | `Last updated: <date>` |
| Filter aria-label (group) | `Filter features by stage` |
| Active chip `aria-pressed` | `true` / `false` |

**Tracker — no-snapshot notice (InlineBanner, `role="note"`):**

> Tracker data comes from local repository files. GitHub issue metadata is unavailable — no API snapshot was generated for this build.

**Tracker — stale-snapshot banner (InlineBanner, `role="note"`, `aria-label="Tracker data may be outdated"`):**

> This tracker was last synced with GitHub on \<date\>. Some issues may not reflect their current status.

**Tracker — filter zero-results (EmptyState, `role="status"`, `aria-live="polite"`):**

> No features match the selected filter.

Followed immediately by `ClearFilterButton`: `Clear filter`.

**Tracker — empty / no files (EmptyState, `role="status"`, `aria-label="Feature tracker — no items"`):**

> No features tracked yet.
> Features are sourced from `issues/*.md` in the repository. Add a file to see it here.

#### Info hub section (`#info-hub`)

| Element | Copy |
|---|---|
| Section eyebrow | `Reference` |
| `<h2>` | `Decisions and language.` |
| Section kicker | `Every architecture decision and glossary term, sourced from the repository.` |
| ADR sub-section heading | `Architecture decisions` |
| ADR list item link copy | ADR title from frontmatter (e.g. `Adopt Astro 6 as site framework`) |
| ADR number chip | `ADR-NNNN` |
| Glossary sub-section heading | `Glossary` |
| Glossary outbound link suffix | ` →` |

**Info hub — empty ADR list (EmptyState, `role="status"`, `aria-label="Architecture decisions — no items"`):**

> No architecture decisions recorded yet.
> ADRs are sourced from `docs/adr/*.md` in the repository.

**Info hub — empty glossary (EmptyState, `role="status"`, `aria-label="Glossary — no items"`):**

> No glossary terms recorded yet.
> Terms are sourced from `docs/glossary/*.md` in the repository.

#### Footer

| Element | Copy |
|---|---|
| License line | `Specorator is MIT licensed.` |
| Footer link 1 | `GitHub` (links to repo root) |
| Footer link 2 | `README` (links to `README.md` on GitHub) |
| Footer link 3 | `Workflow docs` (links to `docs/specorator.md` on GitHub) |
| Footer link 4 | `License` (links to `LICENSE` on GitHub) |

---

### B.5 — Responsive behavior

All breakpoints are defined in component CSS using the token-derived spacing system. No additional breakpoint tokens are needed beyond what `clamp()` already provides for type and spacing.

| Breakpoint | Width | Changes |
|---|---|---|
| Desktop | ≥ 980px | Hero: two-column (`0.82fr / 1fr`), workflow SVG visible alongside copy. Nav: single row, all four anchor links visible. Tracker: full-width list, FilterGroup in a single row above. Info hub: ADR list + optional glossary in a two-column split (ADR left, glossary right). |
| Tablet | 720px – 979px | Hero: single column, workflow SVG moves below copy block. Nav: anchor links wrap to a second row under the brand mark (CSS `flex-wrap`; no JS). Tracker: full-width, FilterGroup wraps to two rows if needed. Info hub: single column (ADR full-width, glossary below). Proof grid: two-up (third item drops to second row). |
| Mobile | < 720px | Hero: single column, workflow SVG hidden (SVG is `display: none` below 720px — diagram is too dense to be readable at mobile width; the text alternative in prose covers screen-reader users). Nav: brand mark only visible in sticky header; anchor links wrap below the header sticky band in a collapsed strip (always in DOM, not toggled by JS). Filter chips wrap freely. Tracker list: single-column, label chips below title. Type scale: `clamp()` tokens reduce naturally — no extra overrides needed. |

**Note on mobile nav:** No hamburger menu or JavaScript toggle is used. The nav links are always present in the DOM (accessible to screen readers and keyboard users). On mobile they reflow below the header bar via CSS `flex-wrap: wrap` and a `width: 100%` rule on the nav container. This satisfies the WCAG keyboard contract without requiring a JavaScript-driven disclosure widget, which would need additional ARIA management (`aria-expanded`, `aria-controls`).

---

### B.6 — Iconography

Per the brand's non-negotiable rule (`specorator-design/README.md` §Iconography): **no SVG icons, no icon font, no Lucide, no Heroicons.** The following substitutions apply across all screens:

| Need | Treatment |
|---|---|
| "More" / outbound link | Trailing `→` (U+2192) in link text copy |
| Status indicator | `.status-pill` with `::before` 6×6 dot — no icon |
| Active filter state | Visual: `--accent` border + `--soft-green` fill on `FilterChip`. Semantic: `aria-pressed="true"`. No checkmark icon. |
| Stale / no-snapshot warning | InlineBanner copy only — no warning icon. Adjacent `aria-label` on `role="note"` container conveys the same information for screen readers. |
| Brand mark | `assets/specorator-mark.svg` — the chartreuse-on-ink `S` glyph, `aria-label="Specorator"` + `role="img"`. This is the only SVG image on the page besides the workflow diagram. |
| Workflow diagram | `assets/specorator-workflow.svg` — rendered in `HeroSection.astro` inside a `<figure>`. `alt` text: `Specorator workflow diagram showing the 11-stage lifecycle from idea to retrospective.` Hidden on mobile (`display: none` below 720px). |
| Process step numbers | `.step-number` circle (chartreuse `--highlighter` fill, `--ink` text, `--fw-strong`) — used in product tour step numbering if the tour renders steps sequentially. |
| Code / path references | `.code-chip` (light) or `.code-chip-dark` (on dark backgrounds). JetBrains Mono, `--fs-mono`, `--r-sm`. |

No new icon set is introduced. If a future surface (settings panel, file tree) genuinely requires icons, Lucide is the flagged candidate (see `specorator-design/README.md` §Substitution flag) — but that decision requires a separate ADR.

---

### B.7 — Accessibility verification

Explicit contrast checks for at-risk token pairs (per Part A §Color contrast obligation):

| Token pair | Combination | Estimated ratio | WCAG 2.1 AA threshold | Pass? |
|---|---|---|---|---|
| `--ink` on `--paper` | `#17201b` on `#fbfcf8` | ~15.9:1 | 4.5:1 (normal text) | Pass |
| `--accent-strong` on `--soft-green` | `#12543f` on `#e6f6ef` | ~7.2:1 | 4.5:1 (normal text) | Pass |
| `--ink` on `--highlighter` | `#17201b` on `#e6ff70` | ~14.1:1 | 4.5:1 (normal text) | Pass |
| `--on-ink` on `--ink` | `#f8faf5` on `#17201b` | ~15.4:1 | 4.5:1 (normal text) | Pass |
| `--muted` on `--paper` | `#59645e` on `#fbfcf8` | ~5.6:1 | 4.5:1 (normal text) | Pass |
| `--muted` on `--surface-2` | `#59645e` on `#f5f7f1` | ~5.4:1 | 4.5:1 (normal text) | Pass |
| `--accent-strong` on `--soft-yellow` | `#12543f` on `#fff8d8` | ~8.1:1 | 4.5:1 (normal text) | Pass |
| `--lane-define-text` on `--lane-define-soft` | `#0e6a48` on `#bce5d2` | ~4.6:1 | 4.5:1 (normal text) | Pass (marginal — verify in implementation) |
| `--lane-build-text` on `--lane-build-soft` | `#2d4a73` on `#cbd9f7` | ~4.7:1 | 4.5:1 (normal text) | Pass (marginal — verify in implementation) |
| `--lane-ship-text` on `--lane-ship-soft` | `#6b5400` on `#f9e3a0` | ~5.1:1 | 4.5:1 (normal text) | Pass |

The two "marginal" lane pairs must be verified by the implementation team using an axe-core run or a browser contrast checker before the quality gate closes. If either falls below 4.5:1 at actual rendered sizes, the lane-text tokens need darkening — this should be proposed as a named-token update in `colors_and_type.css`, not a local override.

No information is conveyed by color alone: filter chip active state uses both `--accent` border (color) and `aria-pressed="true"` (semantic). Status indicators use both the colored dot and the uppercase text label. Stage pills use both lane color and the stage name text.

---

## Part C — Architecture

> Baseline inherited from `specs/astro-product-page/arc42-questionnaire.md` (ARC42-SITE-001). §5–§8 and §10–§11 of that questionnaire cover building blocks, runtime, deployment, and crosscutting concerns. ADRs already filed: ADR-0037 (Astro 6 + glob-loader), ADR-0038 (Tailwind v4 + token bridge), ADR-0039 (hybrid feature-tracker data source). Part C below captures only feature-specific deltas — patterns, components, and decisions not already settled by the baseline.

### C.1 — System overview (feature-specific)

The Astro project sits inside the existing repo as a self-contained workspace at `sites/`. The single deployment artefact is `sites/dist/`, which `pages.yml` uploads to GitHub Pages. No new top-level directories are introduced; only `sites/` is restructured and `scripts/snapshot.ts` is added.

```mermaid
flowchart TB
    subgraph Repo["Repository (Luis85/agentic-workflow)"]
        direction TB
        subgraph Sources["Content sources (read-only at build)"]
            adr["docs/adr/*.md"]
            glossary["docs/glossary/*.md"]
            issues["issues/*.md"]
            wstate["specs/*/workflow-state.md"]
            tokens[".claude/skills/specorator-design/<br/>colors_and_type.css"]
        end
        subgraph Sites["sites/ (self-contained Astro workspace)"]
            direction TB
            cfg["astro.config.ts<br/>+ tsconfig.json<br/>+ package.json"]
            globalcss["src/styles/global.css<br/>(Tailwind + token bridge)"]
            colcfg["src/content/config.ts<br/>(zod schemas + glob loaders)"]
            ftloader["src/content/loaders/<br/>feature-tracker.ts"]
            pages["src/pages/index.astro"]
            components["src/components/*"]
            data["src/data/*.json<br/>(gitignored snapshot)"]
            dist["dist/<br/>(build artefact)"]
        end
        subgraph Scripts["scripts/ (Node + TypeScript)"]
            snap["scripts/snapshot.ts<br/>(Octokit, fork-PR safe)"]
            checkpp["scripts/check-product-page.ts<br/>(updated)"]
            checktok["scripts/check-sites-tokens-mirror.ts<br/>(rewritten)"]
        end
        subgraph Workflows[".github/workflows/"]
            pyml["pages.yml<br/>(updated build step)"]
        end
    end
    api[("GitHub REST API")]
    cdn[["GitHub Pages CDN<br/>luis85.github.io/agentic-workflow/"]]

    adr -.glob loader.-> colcfg
    glossary -.glob loader.-> colcfg
    issues -.custom loader.-> ftloader
    wstate -.custom loader.-> ftloader
    tokens -.@import.-> globalcss
    api -."GITHUB_TOKEN<br/>(CI build only)".-> snap
    snap -- writes JSON --> data
    data -.optional read.-> ftloader
    colcfg --> pages
    ftloader --> pages
    components --> pages
    globalcss --> pages
    pages --> dist
    pyml -- npm ci + snapshot + astro build --> dist
    pyml -- upload-pages-artifact --> cdn
    checkpp -.validates.-> Sites
    checktok -.validates @import line.-> globalcss
```

**Boundary contract.** No file outside `sites/` is written by the Astro build; no file outside `sites/src/data/` is written by the snapshot script. The build is deterministic given (a) the repo tree at HEAD and (b) any JSON in `sites/src/data/` (optional). The deployed page makes zero outbound calls at runtime — REQ-SITE-001, NFR-SITE-007, ARC42 §3.3.

---

### C.2 — Components and responsibilities (deltas only)

The arc42 questionnaire §5.1 lists module-level building blocks. The table below adds only feature-specific responsibilities not already captured there, plus the four touchpoints outside `sites/` that this feature must edit.

| Component | Responsibility | Owns | Dependencies |
|---|---|---|---|
| `sites/astro.config.ts` | Astro project config — sets `output: 'static'`, `base: '/agentic-workflow/'`, `outDir: './dist'`, `vite.server.fs.allow` for `../../docs`, `../../specs`, `../../issues`, `../../.claude/skills/specorator-design`. Registers `@tailwindcss/vite`. | The full Astro build configuration. | Astro 6, `@tailwindcss/vite`. |
| `sites/src/content/config.ts` | Declares three glob-backed content collections (`adrs`, `glossary`, `workflowStates`) with Zod schemas; declares the `features` collection with the custom hybrid loader. Enforces non-empty assertion per collection (REQ-SITE-007). | Schema for every collection consumed by the page. | zod (per ADR-0023). |
| `sites/src/content/loaders/feature-tracker.ts` | Custom Astro Content Loader. Reads `issues/*.md` frontmatter unconditionally, optionally merges `sites/src/data/*.json` snapshot, optionally cross-refs `specs/*/workflow-state.md` to surface `current_stage`. Implements the merge precedence stated in ADR-0039. Surfaces a `lastSnapshotAt` timestamp for REQ-SITE-021. | The unified feature-tracker entry shape. | Filesystem only. No network. |
| `sites/src/styles/global.css` | Single token-bridge file. `@import 'tailwindcss';` then `@import '../../../.claude/skills/specorator-design/colors_and_type.css';` then `@theme inline { --color-*: var(--*); … }`. Imported once from the root layout. | The token bridge for the whole site (REQ-SITE-008). | Tailwind v4, canonical token file. |
| `sites/src/pages/index.astro` | The single route — orchestrates the four sections; renders `SiteHeader`, `HeroSection`, `TourSection`, `TrackerSection`, `InfoHubSection`, `SiteFooter` (all defined in Part B). Reads collections via `getCollection()`. No client-side JS by default; `FilterGroup` is the only `client:load` island. | Page layout and section composition. | All `sites/src/components/*`, all collections. |
| `sites/src/data/` | Build-time-only directory for snapshot JSON. Listed in `sites/.gitignore`. Never deleted on snapshot failure (atomic writes only, ADR-0039). | The snapshot artefact lifecycle. | Output of `scripts/snapshot.ts`. |
| `scripts/snapshot.ts` | Repo-root TypeScript script. Reads `GITHUB_TOKEN` and `GITHUB_REPOSITORY` from env (plus `--repo` flag for local DX, see §C.5 D-04). Calls GitHub REST API via `@octokit/rest` for the issue listing of the repo. Writes one JSON file (`sites/src/data/issues.json`) atomically. Exits 0 on token absence, on rate-limit, on 4xx/5xx; logs reason to stderr (REQ-SITE-013, ADR-0039). Never deletes existing JSON on failure. | The single network boundary in the entire feature. | `@octokit/rest`, Node `fs`. |
| `scripts/check-product-page.ts` (updated) | Validates Astro-era layout: asserts `sites/src/pages/index.astro`, `sites/astro.config.ts`, `sites/dist/index.html` (post-build) all exist and that `pages.yml` uploads from `path: sites/dist`. Emits a non-blocking warning when the newest `sites/src/data/*.json` is older than 7 days (NFR-SITE-006). When `sites/` is absent, exits 0 with an informational skip message (REQ-SITE-020). | The post-migration verify-gate contract for the site. | Filesystem only. |
| `scripts/check-sites-tokens-mirror.ts` (rewritten) | Replaces the byte-mirror check. Asserts `sites/src/styles/global.css` contains an `@import` line resolving to `.claude/skills/specorator-design/colors_and_type.css` (canonical path). Exits 0 with an informational skip when `sites/` is absent (REQ-SITE-020). | The token-import drift detector (RISK-SITE-004). | Filesystem only. |
| `.github/workflows/pages.yml` (updated) | Adds `actions/setup-node@v4` + `npm ci` (inside `sites/`) + `npm run snapshot` (gated `if: env.GITHUB_TOKEN != ''`) + `npx astro build` before the upload step. Changes upload `path:` from `sites` to `sites/dist`. Adds the read-only `GITHUB_TOKEN` env on the snapshot step only (job-level `permissions:` keeps `contents: read`, `pages: write`, `id-token: write`). | The CI/CD pipeline for the public site. | Existing Pages action set; new `withastro/action` is *not* adopted (§C.5 D-07). |
| Root `package.json` | Adds `sites:build` (`npm --prefix sites run build`), `sites:dev` (`npm --prefix sites run dev`), `sites:preview` (`npm --prefix sites run preview`), `snapshot` (`tsx scripts/snapshot.ts`). Removes `fix:sites-tokens` (§C.5 D-03). Adds the `@octokit/rest` dependency (or hoists it into `sites/` if architect prefers — §C.5 D-08). | Single-file script and dependency surface for the maintainer. | tsx (existing). |
| `sites/package.json` | Astro workspace deps: `astro@^6`, `@tailwindcss/vite@^4`, `tailwindcss@^4`, `typescript@^6`. Engines: `node >= 22`. | Workspace-local dependencies. Independent lockfile (`sites/package-lock.json`). | None outside `sites/`. |
| `sites/.gitignore` | Lists `dist/` and `src/data/`. Prevents the build artefact and the snapshot from being committed. | Tracker data hygiene. | — |

**Touchpoint inventory outside `sites/` (the deletion contract — REQ-SITE-019).** Exactly four files outside `sites/` are modified by this feature:

1. `scripts/snapshot.ts` (new file).
2. `scripts/check-product-page.ts` (rewrite per REQ-SITE-014).
3. `scripts/check-sites-tokens-mirror.ts` (rewrite per REQ-SITE-015).
4. `.github/workflows/pages.yml` (build step + upload path).

Plus three documentation edits required by REQs that already exist: root `package.json` scripts (REQ-SITE-011), `docs/sink.md` (REQ-SITE-016), `docs/specorator-product/tech.md` (REQ-SITE-017). The legacy file `scripts/fix-sites-tokens.ts` and the root `package.json` script `fix:sites-tokens` are removed (§C.5 D-03). No file under `docs/` (other than the two doc edits), `specs/`, `.claude/`, `templates/`, `tests/`, `agents/`, or `.github/workflows/*` other than `pages.yml` is touched.

**Removability test.** `rm -rf sites/` plus reverting those four touchpoints (or running the check scripts under their `sites/` absent guard, REQ-SITE-020) leaves the rest of the repo functional: `npm run verify` continues to pass (NFR-SITE-010), all template files (`.claude/`, `docs/`, `templates/`, `agents/`, `memory/`) are untouched, and no other CI workflow regresses.

---

### C.3 — Data model

This feature introduces no persistent data store. All data is read-only at build time, validated by Zod schemas, and shipped inside the static HTML/CSS/JS artefact. The exact field shapes are owned by `spec.md` per CLAR-SITE-002; below are the architecture-level shapes of the four collections consumed by the build.

| Collection | Loader | Source | Required output fields | Zod ownership |
|---|---|---|---|---|
| `adrs` | Astro `glob({ pattern: '**/*.md', base: '../../docs/adr' })` | `docs/adr/*.md` frontmatter + body | `id` (e.g. `ADR-0037`), `title`, `status`, `date`, file slug | `spec.md` per CLAR-SITE-002 |
| `glossary` | Astro `glob({ pattern: '**/*.md', base: '../../docs/glossary' })` | `docs/glossary/*.md` frontmatter + body | `term`, `slug`, one-line `definition`, optional `aliases` | `spec.md` |
| `workflowStates` | Astro `glob({ pattern: '*/workflow-state.md', base: '../../specs' })` | `specs/*/workflow-state.md` frontmatter | `feature`, `area`, `current_stage`, `status` | `spec.md` |
| `features` | Custom loader at `sites/src/content/loaders/feature-tracker.ts` | Hybrid: `issues/*.md` + optional `sites/src/data/*.json` + cross-ref against `workflowStates` collection | `issue_number`, `title`, `feature_slug`, `type`, `roadmap_status`, `stage`, `github_url`, `labels[]`, `last_seen_at` (from snapshot if present) | `spec.md` per CLAR-SITE-002 + ADR-0039 |

**Snapshot JSON shape (architecture-level only).** A single file at `sites/src/data/issues.json`. Top-level shape: `{ generated_at: ISO8601 string, repo: 'owner/name', issues: Issue[] }`. The `issues[]` element shape is owned by `spec.md`. The single-file pattern is chosen over per-issue files (§C.5 D-05) to keep loader logic simple and atomic-write reliable. `generated_at` drives REQ-SITE-021's "Last updated" label and NFR-SITE-006's 7-day staleness check.

**Migration impact.** None — there is no existing site-time database. The legacy `sites/index.html`, `sites/styles.css`, and `sites/colors_and_type.css` are removed in the same PR (CLAR-SITE-003). Existing `issues/`, `docs/adr/`, `docs/glossary/`, `specs/*/workflow-state.md` files are read-only inputs; their frontmatter is unchanged by this feature.

---

### C.4 — Data flow

#### C.4.1 — Build path (every CI run, every local build)

```mermaid
sequenceDiagram
    autonumber
    participant Maintainer as Maintainer / CI
    participant CI as pages.yml runner
    participant Snap as scripts/snapshot.ts
    participant API as GitHub REST API
    participant Loaders as Astro content/loaders
    participant FS as Filesystem (repo)
    participant Build as astro build
    participant Pages as GitHub Pages CDN

    Maintainer->>CI: push to demo / workflow_dispatch
    CI->>CI: actions/checkout (no creds)
    CI->>CI: setup-node@v4 (Node 22)
    CI->>CI: npm ci (inside sites/)
    alt GITHUB_TOKEN present
        CI->>Snap: npm run snapshot
        Snap->>API: GET /repos/:owner/:repo/issues?state=all
        API-->>Snap: 200 OK + JSON
        Snap->>FS: atomic write sites/src/data/issues.json
    else token absent or rate-limited
        CI->>Snap: npm run snapshot
        Snap-->>CI: stderr warn + exit 0 (REQ-SITE-013)
        Note right of Snap: existing JSON untouched (ADR-0039)
    end
    CI->>Build: npx astro build
    Build->>Loaders: instantiate collections
    Loaders->>FS: glob docs/adr, docs/glossary, specs/*/workflow-state.md
    Loaders->>FS: read issues/*.md (custom loader)
    opt snapshot present
        Loaders->>FS: read sites/src/data/issues.json
        Loaders->>Loaders: merge per ADR-0039 precedence
    end
    Loaders->>Build: typed entries
    Build->>FS: write sites/dist/*.html, *.css, *.js, /_astro/*
    CI->>Pages: upload-pages-artifact (path: sites/dist)
    Pages-->>Maintainer: deploy succeeded; previous deploy stays live until cut-over
```

**Hand-off contracts.** (a) Snapshot script exit code is *always* 0 unless the script itself crashes; the build path never short-circuits on snapshot failure. (b) Astro build *fails non-zero* if any required collection returns zero entries (REQ-SITE-007). (c) The deployed artefact is a frozen build — it makes no outbound calls at runtime.

#### C.4.2 — Feature-tracker resolution (in-loader logic)

Numbered sequence — owned by `feature-tracker.ts`:

1. **Read `issues/*.md`.** Glob the pattern from the repo root. Parse frontmatter via Astro's built-in markdown parser. Validate against the `Issue` Zod schema (defined in `spec.md`). On parse failure of any single file, log to stderr and skip that file; do not abort. (Build only fails when the *collection* would be empty — REQ-SITE-007.)
2. **Probe `sites/src/data/issues.json`.** If the file exists, parse and validate against the `SnapshotFile` Zod schema. If validation fails, log a warning and proceed as if absent (graceful degradation per ADR-0039). If absent or invalid, skip step 3 enrichment.
3. **Merge enrichment.** For each `issues/*.md` entry, find the matching snapshot entry by `issue_number`. Apply the merge precedence from ADR-0039: `snapshot fields > issues/*.md frontmatter > workflowStates derived stage`.
4. **Cross-ref `workflowStates`.** For each entry whose `feature_slug` matches a key in the `workflowStates` collection, surface the `current_stage` field (override only if the entry's own `stage` is empty/missing).
5. **Compute `lastSnapshotAt`.** If the snapshot is present, set `lastSnapshotAt` to its `generated_at`. If absent, leave undefined. Surfaces to REQ-SITE-021 in the rendered page.
6. **Emit typed entries.** Push each entry into the Astro loader store. Astro generates types for `getCollection('features')`.

The loader is filesystem-only; no network call. Build-time-only.

#### C.4.3 — Brand-token flow (compile-time)

```
.claude/skills/specorator-design/colors_and_type.css   ← canonical (ADR-0016, ADR-0018)
                  │
                  │  @import (single line in sites/src/styles/global.css)
                  ▼
sites/src/styles/global.css
                  │
                  ├── @import 'tailwindcss';           ← Tailwind v4 (ADR-0038)
                  └── @theme inline {                  ← bridges :root vars → utilities
                          --color-ink: var(--ink);
                          --color-paper: var(--paper);
                          --color-accent: var(--accent);
                          /* … remaining tokens, see Part B §B.3 */
                      }
                  │
                  │  imported once from sites/src/layouts/BaseLayout.astro
                  ▼
sites/src/components/*.astro   (utility classes: bg-paper, text-ink, …)
                                (or var(--ink) directly in component CSS)
                  │
                  ▼
sites/dist/_astro/*.css        (single bundled CSS, hashed filename)
```

**Source of truth contract.** No CSS file inside `sites/src/` declares a hex literal, an rgb/hsl literal, a named colour, a font-family string, or a hardcoded px/rem value that is not a `var(--…)` reference (REQ-SITE-008). The single import in `global.css` is verified by `check:sites-tokens-mirror` (REQ-SITE-015). Single-import pattern (one root layout, not per-component) is chosen over per-component imports (§C.5 D-06).

---

### C.5 — Key decisions (deltas only)

The three load-bearing decisions are already filed: ADR-0037 (Astro), ADR-0038 (Tailwind v4 + token bridge), ADR-0039 (hybrid feature-tracker source). The decisions below are reversible and inline; none rises to ADR-worthiness because each can be flipped in a follow-up PR without breaking the public contract or migrating data.

| ID | Decision | Choice | Why | Reversibility |
|---|---|---|---|---|
| D-01 | Zod schema location for static collections (`adrs`, `glossary`, `workflowStates`) | Defined inside `sites/src/content/config.ts` alongside the `defineCollection()` call. | Astro idiom; auto-generated TypeScript types flow naturally; co-locates schema with loader registration. | Inline-reversible. Could split into `sites/src/content/schemas/*.ts` later without changing call sites. |
| D-02 | Snapshot JSON path and shape — single file vs many | Single file: `sites/src/data/issues.json`. Top-level `{ generated_at, repo, issues[] }`. | One atomic write keeps the failure mode simple (rename-into-place); single file matches a single GitHub API resource (issues listing); no fan-out logic in the loader. | Inline-reversible. Splitting into per-state files (`open.json`, `closed.json`) is a loader-only change; no public-facing artefact moves. |
| D-03 | `fix:sites-tokens` script — repurpose or remove? (Resolves §9.2 row 3 of arc42) | **Remove.** Drop `scripts/fix-sites-tokens.ts` and the `fix:sites-tokens` npm script. The single import line is hand-edited rarely; `check:sites-tokens-mirror` is sufficient. | The byte-mirror obligation is gone (ADR-0038); a fixer for a one-line import is more confusing than helpful. | Inline-reversible. Re-add the script in a follow-up PR if drift recurs. |
| D-04 | `scripts/snapshot.ts` repo selection — env vs flag? (Resolves §9.2 row 4 of arc42) | **Env primary, `--repo owner/name` flag override for local DX.** Reads `GITHUB_REPOSITORY` from env in CI (set automatically by Actions); accepts `--repo` flag to point at any repo for local testing. | CI is fully driven by env; local maintainer can run `npm run snapshot --repo Luis85/agentic-workflow` against a personal token without editing the script. | Inline-reversible. Flag can be dropped without breaking CI. |
| D-05 | Snapshot — committed artefact vs gitignored? | **Gitignored** (`sites/src/data/` in `sites/.gitignore`). Already settled by ADR-0039 §"snapshot is never committed"; restated here as the inline-decision implementation step. | Avoids git history bloat; build works offline by falling back to `issues/*.md`. | Already in ADR-0039; not reversible without superseding that ADR. |
| D-06 | Token-bridge import location — root layout vs per-component | **Single import in the root layout** (`sites/src/layouts/BaseLayout.astro` imports `sites/src/styles/global.css`). | Tailwind v4 generates one bundled CSS file regardless of import count; the single root import is the convention and easiest to audit by `check:sites-tokens-mirror`. | Inline-reversible. Per-component imports would still resolve correctly; this choice is purely about audit clarity. |
| D-07 | Pages workflow update mechanism (Resolves §9.2 row 1 of arc42) | **Keep the existing `pages.yml` shape; add build steps.** Do not migrate to `withastro/action`. | Lower-disruption per RESEARCH-SITE-001 §GitHub Actions; preserves the existing trigger and `permissions: {}` job-level shape; Astro builds cleanly with the standard `setup-node` + `npm ci` + `npx astro build` pattern. | Inline-reversible. Migrating to `withastro/action` later is a workflow-only change. |
| D-08 | `@octokit/rest` placement — repo root vs `sites/` package | **Repo root** `package.json` `dependencies`. The snapshot script lives at `scripts/snapshot.ts` (already a repo-root script per arc42 §5.1) and is invoked from the repo root via `tsx`. | Co-locates the dep with the only consumer; keeps `sites/` deps focused on Astro/Tailwind only; allows the dep to be available outside the `sites/` workspace if a future operational bot needs it. | Inline-reversible. |
| D-09 | Tracker filtering — server-rendered static vs client-side JS | **Client-side JS island** (Astro `client:load` directive on `FilterGroup` only). Build-time renders the full list; the `aria-pressed` toggle and list filter run in the browser. | Per Part B §B.2 toggle-button decision; server-rendering one page per filter combination would explode static pages and lose deep-link sharing of `#feature-tracker`. The JS bundle for one toggle group is ≪ 5 KB and stays inside NFR-SITE-002's 200 KB budget. | Inline-reversible. Filtering could later move to a separate `?stage=…` query-string + static page combinations if SEO requirements emerge. |
| D-10 | Site-only diff detection in `pages.yml` (Resolves §9.2 row 6 of arc42) | **Build always.** Do not add path-filter logic to skip builds on PRs that don't touch `sites/`. | Build time is ≤ 3 min (NFR-SITE-005); CI-minute saving is small at current cadence; complexity of stale-deploy detection is not justified. | Inline-reversible. Add a `paths-filter` action later if CI minutes become a constraint. |
| D-11 | Local dev/prod parity (Resolves §11.2 staging row of arc42) | **Add `sites:preview` script.** Expose `npm run sites:preview` (= `npm --prefix sites run preview`) at the repo root. Maintainers verifying parity run `sites:build` then `sites:preview` to serve the bundled artefact locally. | Closes the dev-vs-prod gap surfaced in 12-Factor Factor X without adding a separate environment. | Inline-reversible. |
| D-12 | Glossary surface in info hub (Resolves OQ-DESIGN-002 from Part A) | **In scope this iteration.** Render glossary terms inline (term + one-line definition) per Part B S-13/S-14; outbound link per term to `docs/glossary/<slug>.md` on GitHub. | The cost is one additional content collection (`glossary`, already itemised in §C.3). REQ-SITE-007 already protects against zero-entries surprises. Defers nothing to a follow-up. | Inline-reversible. Drop the section by removing `GlossaryList` from `index.astro` and the collection from `config.ts`. |

**No new ADRs required.** Each row above is reversible by changing one or two files and shipping a follow-up PR; none of them locks future maintainers into an irreversible architectural shape that the three filed ADRs do not already cover.

---

### C.6 — Alternatives considered (rejected, feature-specific)

The arc42 questionnaire §9.1 and `research.md` §Alternatives already cover the framework- and sourcing-level rejections (Alternatives B/C/D from research, plus Tailwind v3 / hand-CSS / UnoCSS from ADR-0038). The rejections below are scoped to architectural choices made in §C.5.

| Alternative | Rejected because |
|---|---|
| **Astro DB or build-time SQLite** | The site is fully static and has no per-request data. Adding a database for an issues listing of < 1 000 rows that already exists as JSON is over-engineering. Out of scope per `idea.md`. |
| **Render the feature tracker fully on the client (fetch from GitHub at runtime)** | Defeats fork-PR safety (NFR-SITE-007), worsens LCP (NFR-SITE-001), introduces a runtime dependency on GitHub API availability for every visitor, and breaks SEO/preview-link rendering. ADR-0039 already settled the build-time pattern; this alternative is named here for completeness. |
| **Per-component CSS-token imports (one `@import` per `.astro` component)** | Tailwind v4 already generates a single bundle; per-component imports add audit surface for `check:sites-tokens-mirror` without changing the output. Single-root-import (D-06) is the chosen pattern. |
| **Commit `sites/src/data/issues.json` to git** | Bloats history; every snapshot refresh = a commit; reproducibility is not a goal of the snapshot per ADR-0039 §Negative consequences. Gitignored is the chosen pattern (D-05). |
| **Switch the deploy mechanism to `withastro/action`** | Replaces a working `pages.yml` shape with a new abstraction, increasing migration surface area. The current shape is lower-disruption (D-07). Reversible later. |
| **Build per-stage pages (`/agentic-workflow/feature-tracker/stage/idea/`) for filter combinations** | Multiplies static-page count by the number of filter values; breaks the single-page IA in Part A; fragments deep-link sharing. Client-side filter (D-09) keeps the IA flat and the bundle small. |
| **Use `astro:env` for `GITHUB_REPOSITORY`** | Astro's env interface is designed for runtime client/server config; the snapshot script is a Node CLI and reads env directly. `astro:env` would add a layer with no runtime payoff. |

---

### C.7 — Risks (deltas — feature-specific only)

The arc42 questionnaire §11.1 lists eight inherited risks (RISK-SITE-001 through RISK-SITE-008) covering rate limits, snapshot drift, check-script breakage, token rename, Astro 7 churn, empty-collection silent fail, broken-build deploy block, and Vite-watch gaps. The risks below are *new*, surfaced only by the feature-specific deltas in §C.2–§C.5.

| ID | Risk | Severity | Likelihood | Mitigation |
|---|---|---|---|---|
| RISK-SITE-009 | The single-file snapshot at `sites/src/data/issues.json` (D-02) hits the practical 1 MB JSON-parse memory ceiling once the repo accumulates several thousand issues, slowing down `astro build` and breaking NFR-SITE-005 (≤ 3 min CI). | low | low | The Octokit issue listing currently fits in well under 1 MB for ~100 issues; Loader reads with streaming JSON if the file grows past 5 MB. Tracking row in retrospective: re-evaluate if snapshot file > 1 MB. Reversible to per-state file split (D-02 alternative). |
| RISK-SITE-010 | The single client-side filter island (D-09) fails to hydrate on browsers with JS disabled or under CSP that blocks the inline hydration script, leaving the filter chips visible but inert. | med | low | The static build renders the *full* list — no JS required to read tracker data. Only the filter is non-functional. Mitigation: the chips degrade gracefully (a no-JS user sees all items unfiltered, which is the same as clicking "All"). The design contract in Part A §"Empty / loading" already allows this — no new copy needed. Document in `sites/README.md` that JS is required only for filtering. |
| RISK-SITE-011 | The four-touchpoint deletion contract (§C.2) silently regresses if a future PR adds an unrelated dependency from outside `sites/` into `sites/` (e.g. importing a `sites/` component from a `tests/` fixture). The removability assertion in NFR-SITE-010 then fails. | med | med | Add a `check:product-page` assertion that scans `tests/`, `agents/`, `scripts/` (excluding `snapshot.ts`), `docs/`, `templates/` for any literal `sites/src/` import path; emit a non-blocking warning. The QA agent specifies the exact assertion in `test-plan.md`. |

---

### C.8 — Performance, security, observability (feature-specific deltas)

Inherits arc42 §10.2 and §8.2. Below are deltas introduced by §C.2–§C.5.

**Performance.** Adding the client-side filter island (D-09) introduces ≤ 5 KB of JS bundle; budget headroom against NFR-SITE-002 (200 KB) is preserved. The Astro build cost is dominated by content-collection scanning (`docs/adr`, `docs/glossary`, `specs/*/workflow-state.md`, `issues/`). Content-collection counts are bounded by the repo's ADR/glossary/issue counts (currently < 200 total), keeping local build within NFR-SITE-004 (≤ 60 s).

**Security (deltas).** The new attack surface is the snapshot step, which holds the Actions-supplied `GITHUB_TOKEN` in env for the duration of one CI step. Job-level `permissions:` are unchanged from the existing `pages.yml` (§C.2 §pages.yml row): `contents: read`, `pages: write`, `id-token: write`. The token is read-only against repository metadata and is never written to the build artefact. The snapshot output (`sites/src/data/issues.json`) is included in `sites/dist/` only as the data the Astro loader reads at build time — it is not exposed at a public path. No additional secrets are introduced. Existing repo content scans (verify-gate) continue to assert no secrets in committed files.

**Observability (deltas).** Three new log surfaces:

1. **`scripts/snapshot.ts` stderr** — emits one line on token absence, one line on rate-limit, one line on success (with issue count and `generated_at`). All exits are 0 except a hard crash. Captured by GitHub Actions step logs.
2. **`scripts/check-product-page.ts` stderr** — emits a non-blocking warning when the newest snapshot is older than 7 days (NFR-SITE-006). Captured by every `npm run verify` invocation.
3. **Astro build stdout** — the build prints the per-collection entry count. The empty-collection guard (REQ-SITE-007) emits a clear diagnostic that names the empty collection on non-zero exit.

No new metrics dashboards. The existing GitHub Actions surface (job duration, success rate) covers NFR-SITE-005 (build ≤ 3 min) and NFR-SITE-007 (fork-PR pass rate). LCP (NFR-SITE-001) and page weight (NFR-SITE-002) are verified post-deploy by an axe-core + Lighthouse run scoped in `quality/<slug>/` (out of scope here; QA agent owns the test plan).

---

## Cross-cutting

### Requirements coverage

Every PRD requirement (REQ-SITE-001..023) and every NFR (NFR-SITE-001..010) maps to at least one design section. Part A is the UX surface (UXA), Part B is the UI surface (UIB), Part C is the architecture surface (ARC). Where a requirement is settled by an existing ADR, the ADR is named alongside the section.

| REQ / NFR ID | Addressed in |
|---|---|
| REQ-SITE-001 | ARC §C.1 system overview; ARC §C.2 components — `sites/astro.config.ts`, `sites/package.json`; ADR-0037 |
| REQ-SITE-002 | UXA §IA `#landing`; UXA §Flow 1 hero contract; UXA §Microcopy hero; UIB §B.1 S-01/S-02; UIB §B.4 hero copy |
| REQ-SITE-003 | UXA §IA `#product-tour`; UXA §Flow 1 step E–G; UXA §Flow 3 step C–D; UIB §B.1 S-03/S-04; UIB §B.4 product tour copy |
| REQ-SITE-004 | UXA §IA `#feature-tracker`; UXA §Flow 2 full flow; UIB §B.1 S-05/S-06; ARC §C.3 `features` collection; ARC §C.4.2 loader resolution; ADR-0039 |
| REQ-SITE-005 | UXA §empty states — no snapshot; UIB §B.1 S-08; ARC §C.4.1 build path "token absent" branch; ARC §C.4.2 step 2; ADR-0039 |
| REQ-SITE-006 | UXA §IA `#info-hub`; UXA §Flow 3 step E–J; UXA §empty states — info hub ADRs; UIB §B.1 S-11/S-12; ARC §C.3 `adrs` collection |
| REQ-SITE-007 | UXA §empty states — build failure diagnostic; ARC §C.2 `sites/src/content/config.ts` row; ARC §C.4.2 step 1 |
| REQ-SITE-008 | UIB §B.3 token tables; ARC §C.2 `sites/src/styles/global.css` row; ARC §C.4.3 brand-token flow; ADR-0038 |
| REQ-SITE-009 | UXA §IA navigation contract; ARC §C.1 system overview "deployed CDN" node; ARC §C.2 `astro.config.ts` `base` setting |
| REQ-SITE-010 | ARC §C.2 component table — both check scripts; ARC §C.2 touchpoint inventory; ARC §C.7 RISK-SITE-011 |
| REQ-SITE-011 | ARC §C.2 root `package.json` row (`sites:build`, `sites:dev`, `sites:preview`); ARC §C.5 D-11 |
| REQ-SITE-012 | ARC §C.2 `scripts/snapshot.ts` row; ARC §C.4.1 snapshot step; ADR-0039 |
| REQ-SITE-013 | ARC §C.2 `scripts/snapshot.ts` row; ARC §C.4.1 "token absent or rate-limited" branch; ARC §C.5 D-04; ADR-0039 |
| REQ-SITE-014 | ARC §C.2 `scripts/check-product-page.ts` row; ARC §C.7 RISK-SITE-011 mitigation |
| REQ-SITE-015 | ARC §C.2 `scripts/check-sites-tokens-mirror.ts` row; ARC §C.4.3 single-import contract; ADR-0038 |
| REQ-SITE-016 | ARC §C.2 touchpoint inventory (doc edit list) |
| REQ-SITE-017 | ARC §C.2 touchpoint inventory (doc edit list) |
| REQ-SITE-018 | ARC §C.5 — three ADRs already filed (ADR-0037, ADR-0038, ADR-0039) |
| REQ-SITE-019 | ARC §C.2 touchpoint inventory; ARC §C.2 removability test |
| REQ-SITE-020 | ARC §C.2 `scripts/check-product-page.ts` row; ARC §C.2 `scripts/check-sites-tokens-mirror.ts` row |
| REQ-SITE-021 | UXA §Flow 2 step D annotation; UXA §empty states — stale snapshot; UIB §B.1 S-09; UIB §B.2 `LastUpdated.astro`; ARC §C.3 snapshot JSON shape `generated_at`; ARC §C.4.2 step 5 |
| REQ-SITE-022 | ARC §C.2 `astro.config.ts` row (`vite.server.fs.allow`); inherited from arc42 §11.3 |
| REQ-SITE-023 | ARC §C.2 `sites/package.json` row (`typescript@^6` + `tsconfig.json`); ARC §C.2 `scripts/snapshot.ts` row |
| NFR-SITE-001 | ARC §C.8 performance — LCP via static-only output; UIB §B.5 responsive (workflow SVG hidden < 720 px) |
| NFR-SITE-002 | ARC §C.8 performance — bundle size; ARC §C.5 D-09 (≤ 5 KB filter JS) |
| NFR-SITE-003 | UXA §Accessibility (WCAG 2.1 AA, focus order, keyboard contract, ARIA, contrast, motion-reduce); UIB §B.7 contrast verification table |
| NFR-SITE-004 | ARC §C.8 performance — local build cost bounded by collection count |
| NFR-SITE-005 | ARC §C.8 performance — CI build budget; ARC §C.7 RISK-SITE-009 mitigation |
| NFR-SITE-006 | UXA §empty states — stale snapshot banner; UIB §B.1 S-09; UIB §B.4 stale-snapshot copy; ARC §C.2 `check:product-page` row (7-day warning); ARC §C.8 observability |
| NFR-SITE-007 | UXA §empty states — no snapshot; UIB §B.1 S-08; ARC §C.4.1 "token absent" branch; ARC §C.8 security; ADR-0039 |
| NFR-SITE-008 | UIB §B.5 responsive behavior (Chrome/Firefox/Safari support implicit in static HTML/CSS contract) |
| NFR-SITE-009 | ARC §C.2 `sites/package.json` row; ARC §C.2 `scripts/snapshot.ts` row |
| NFR-SITE-010 | ARC §C.2 touchpoint inventory; ARC §C.2 removability test; ARC §C.7 RISK-SITE-011 |

### Open questions

- OQ-DESIGN-001 (for ui-designer): **Resolved 2026-05-07 by ui-designer.** Toggle-button group chosen over `<select>` — see Part B §B.2 FilterGroup row.
- OQ-DESIGN-002 (for architect): **Resolved 2026-05-07 by architect.** Glossary is in scope this iteration — see Part C §C.5 D-12. The `glossary` content collection is added to `sites/src/content/config.ts` and rendered via `GlossaryList.astro` in the info hub. REQ-SITE-007's non-empty assertion covers it.

No other open questions block stage 5 (specification). The six §9.2 open decisions in `arc42-questionnaire.md` are resolved as follows: row 1 → C.5 D-07; row 3 → C.5 D-03; row 4 → C.5 D-04; row 6 → C.5 D-10; row 5 (scheduled snapshot refresh) is intentionally deferred (out of scope, follow-up issue, per arc42 §11.2); row 2 (snapshot test strategy) is QA's scope at `/spec:test`.

---

## Quality gate

- [x] UX: primary flows mapped (3 flows); IA clear (flat single-page, 4 anchors); empty/loading/error states prescribed (6 states + build-failure diagnostic).
- [x] UI: key screens identified (17 states); design system referenced; OQ-DESIGN-001 resolved (toggle buttons). _(ui-designer 2026-05-07)_
- [x] Architecture: components, data flow, integration points named. 12 component rows in §C.2 (deltas only — arc42 §5.1 baseline inherited); 3 data-flow diagrams in §C.4 (build path, tracker resolution, token bridge); 4 external-touchpoint inventory in §C.2; 1 system-overview diagram in §C.1. _(architect 2026-05-07)_
- [x] Alternatives considered and rejected with rationale. 7 feature-specific rejections in §C.6; arc42 §9.1 inherited for framework-/sourcing-level rejections. _(architect 2026-05-07)_
- [x] Irreversible architectural decisions have ADRs. ADR-0037, ADR-0038, ADR-0039 filed during arc42 baseline. The 12 inline decisions in §C.5 are reversible by design and intentionally not promoted to ADRs. _(architect 2026-05-07)_
- [x] Risks have mitigations. 8 inherited (arc42 §11.1); 3 new feature-specific risks in §C.7 (RISK-SITE-009, -010, -011), each with severity, likelihood, and mitigation. _(architect 2026-05-07)_
- [x] Every PRD requirement is addressed. Cross-cutting table maps all 23 REQs and all 10 NFRs to at least one of UXA / UIB / ARC sections plus relevant ADRs. Zero unmapped requirements.
- [x] Every Part A flow has a visual treatment in Part B (Flow 1 → S-01..S-04, Flow 2 → S-05..S-10, Flow 3 → S-11..S-14).
- [x] Every Part B token references the brand source — Part B §B.3 token tables draw from `colors_and_type.css`; no hex literals introduced.
- [x] Every §C.5 decision is either ADR-linked or explicitly marked reversible.
