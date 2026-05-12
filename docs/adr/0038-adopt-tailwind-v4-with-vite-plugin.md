---
id: ADR-0038
title: Adopt Tailwind v4 with @tailwindcss/vite and bridge brand tokens via @theme inline
status: accepted
date: 2026-05-07
deciders:
  - maintainer
  - architect
consulted:
  - analyst (RESEARCH-SITE-001 §Tailwind ecosystem)
informed:
  - all lifecycle agents
supersedes: []
superseded-by: []
tags: [sites, tailwind, css, design-tokens, brand]
---

# ADR-0038 — Adopt Tailwind v4 with `@tailwindcss/vite` and bridge brand tokens via `@theme inline`

## Status

Accepted

## Context

The Astro product page (ADR-0037) needs a styling layer. The brand-token contract (ADR-0016) defines `.claude/skills/specorator-design/colors_and_type.css` as the canonical source of all colour, typography, and spacing values. REQ-SITE-008 forbids any hardcoded colour, font-family, or spacing value in `sites/src/`. ADR-0018 established that `sites/` consumes those tokens (previously through a byte-identical mirror at `sites/colors_and_type.css`).

Tailwind has two relevant versions:

- **Tailwind v3** uses `tailwind.config.ts` with JavaScript configuration. The Astro integration is `@astrojs/tailwind`.
- **Tailwind v4** (released January 2025) replaces the JS config with a CSS-first `@theme` directive. The `@astrojs/tailwind` integration is **deprecated** for v4. The official integration is the Vite plugin `@tailwindcss/vite`. Astro 5.2+ ships first-class support via `npx astro add tailwind`, which now wires `@tailwindcss/vite`.

Tailwind v4's `@theme inline` directive resolves variable values at class-generation time. This means the canonical `colors_and_type.css` file can be `@import`-ed directly and its CSS custom properties referenced inside `@theme inline { ... }` to materialise utility classes (`bg-paper`, `text-ink`, `bg-highlighter`, …) without any transform, JSON conversion, or build script.

## Decision

We adopt **Tailwind CSS v4** with the **`@tailwindcss/vite`** plugin in the `sites/` Astro project.

We bridge brand tokens to Tailwind utilities using `@theme inline`:

```css
@import "tailwindcss";
@import "../../../.claude/skills/specorator-design/colors_and_type.css";

@theme inline {
  --color-ink: var(--ink);
  --color-paper: var(--paper);
  --color-accent: var(--accent);
  --color-highlighter: var(--highlighter);
  /* remaining tokens */
}
```

We do not ship a `tailwind.config.ts`. All Tailwind configuration that the project needs lives in CSS via `@theme` and `@theme inline`.

The byte-mirror at `sites/colors_and_type.css` is removed. The Astro global CSS file imports the canonical file directly. The `check:sites-tokens-mirror` script is rewritten under REQ-SITE-015 to verify the import reference rather than a byte-for-byte copy.

## Considered options

### Option A — Tailwind v4 + `@tailwindcss/vite` + `@theme inline` bridge (chosen)

- Pros: Current upstream-recommended path for Astro 5.2+ and Astro 6. No JS config file. CSS-first; tokens flow from a single canonical file. No transform step. Aligns with the v4 ecosystem direction.
- Cons: `@theme inline` is a v4-only feature; downgrade path is non-trivial. Some Tailwind v3 plugins (typography, forms) require their v4 equivalents.

### Option B — Tailwind v3 + `@astrojs/tailwind` + `tailwind.config.ts`

- Pros: Mature; many examples online. `tailwind.config.ts` can read the canonical token file via a Node `import` and synthesise theme entries.
- Cons: `@astrojs/tailwind` is deprecated for v4 and on a deprecation path overall. Locks the project to Tailwind v3 just as v4 becomes the default. Adds a JS-config layer the v4 ecosystem is moving away from.

### Option C — No Tailwind; hand-authored CSS only

- Pros: Smallest dependency surface; full control.
- Cons: Loses utility-class velocity for a content-heavy page; design tokens still need manual wiring; no built-in responsive / state variants.

### Option D — A different utility CSS framework (UnoCSS, Open Props)

- Pros: Lightweight; Open Props integrates well with CSS custom properties.
- Cons: Smaller community than Tailwind; team familiarity skewed toward Tailwind. No clear Astro integration story superior to Tailwind v4.

We choose Option A because Tailwind v4 with the Vite plugin is the upstream-recommended path for Astro 6, the `@theme inline` bridge eliminates the byte-mirror duplication, and the migration cost is bounded to a single feature.

## Consequences

### Positive

- One canonical token file (`.claude/skills/specorator-design/colors_and_type.css`); no mirror, no transform.
- `bg-ink`, `text-paper`, `bg-highlighter` and similar utility classes are generated automatically from the brand tokens.
- The `sites/colors_and_type.css` byte-mirror is retired; `fix:sites-tokens` becomes redundant in its current form (the script either is repurposed to validate the import path or is removed entirely — architect decision in `/spec:design`).
- All future brand-token additions in `colors_and_type.css` automatically become Tailwind utilities by adding one line in `@theme inline`.
- No `tailwind.config.ts` file means one less surface to drift.

### Negative

- Tailwind v4 is newer than v3; some third-party plugins lag behind. The product page does not currently need typography or forms plugins, so this is bounded.
- The relative `@import "../../../.claude/skills/specorator-design/colors_and_type.css"` path crosses the `sites/` boundary; it is intentional and stable as long as `.claude/skills/specorator-design/` is the canonical brand source per ADR-0016.
- Contributors familiar with Tailwind v3 must learn the CSS-first config model.

### Neutral

- The visual output continues to match the brand. Token values are unchanged.
- `check:sites-tokens-mirror` continues to run as part of `npm run verify`; its check semantics change (import-reference instead of byte-copy) under REQ-SITE-015.

## Compliance

- `sites/package.json` declares `tailwindcss@^4` and `@tailwindcss/vite@^4`; no `@astrojs/tailwind`, no `tailwind.config.ts`.
- The Astro global CSS file imports `tailwindcss` and the canonical token file, and uses `@theme inline` to map brand tokens to Tailwind theme variables.
- `check:sites-tokens-mirror` (rewritten per REQ-SITE-015) asserts the import reference resolves to `.claude/skills/specorator-design/colors_and_type.css`.
- No file under `sites/src/` declares hardcoded hex, rgb, hsl, named-colour, font-family-string, or px/rem spacing values outside variable references (REQ-SITE-008).

## References

- ADR-0016 — `specorator-design` skill as the canonical brand source.
- ADR-0018 — `sites/styles.css` consumes tokens; the byte-mirror mechanism is retired here.
- ADR-0037 — Astro 6 framework adoption.
- REQ-SITE-008 — brand tokens as single source of truth.
- REQ-SITE-015 — `check:sites-tokens-mirror` import-reference check.
- Tailwind v4 release notes: <https://tailwindcss.com/blog/tailwindcss-v4>.
- Tailwind + Astro install guide: <https://tailwindcss.com/docs/installation/framework-guides/astro>.
- Astro Tailwind integration docs: <https://docs.astro.build/en/guides/integrations-guide/tailwind/>.

---

> **ADR bodies are immutable.** To change a decision, supersede it with a new ADR; only the predecessor's `status` and `superseded-by` pointer fields may be updated.
