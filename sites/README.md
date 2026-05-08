---
title: "Product page workspace"
folder: "sites"
description: "Astro workspace for the Specorator product page."
entry_point: true
---
# Product page workspace

Astro 6 + Tailwind v4 workspace that builds the public Specorator product page deployed to GitHub Pages at `https://luis85.github.io/agentic-workflow/`.

The workspace owns its own `package.json` and `package-lock.json`; root-level scripts proxy through `npm --prefix sites`.

## First-run setup

From the repository root, install the workspace dependencies once:

```sh
npm run sites:install
```

This is equivalent to `npm --prefix sites install`. Without it, `npm run sites:dev` and `npm run sites:build` fail with an explicit "missing node_modules" error — see TEST-SITE-027.

## Local development

```sh
npm run sites:dev      # start the Astro dev server (watches docs/, specs/, issues/, .claude/skills/specorator-design)
npm run sites:build    # produce sites/dist/
npm run sites:preview  # serve the built artefact locally to verify dev/prod parity
```

Build output lands in `sites/dist/`; that directory is gitignored and is the artefact uploaded by `.github/workflows/pages.yml`.

## Layout

```
sites/
├── astro.config.ts        # output: static; base: /agentic-workflow/; vite fs.allow for content roots
├── tsconfig.json          # extends astro/tsconfigs/strict; noUncheckedIndexedAccess
├── package.json           # astro@^6, @tailwindcss/vite@^4, tailwindcss@^4, typescript@^6, zod@^3
├── public/                # static assets copied verbatim into dist/
└── src/
    ├── content/           # collection config + custom loaders (added in later batches)
    ├── data/              # build-time snapshot JSON (gitignored except .gitkeep)
    ├── layouts/           # BaseLayout.astro
    ├── pages/             # index.astro
    └── styles/            # global.css token bridge (added in later batches)
```

## Brand-token contract

`src/styles/global.css` (added in Batch B) is the single token-bridge file. It imports the canonical brand tokens from `.claude/skills/specorator-design/colors_and_type.css` and re-exports them as Tailwind v4 `@theme inline` tokens. No CSS file under `sites/src/` declares hex literals, `rgb(`, `hsl(`, named CSS colours, or hardcoded font-family values — only `var(--…)` references. The drift detector lives at `scripts/check-sites-tokens-mirror.ts` and is part of the verify gate.

## Base-path override

`base` defaults to `/agentic-workflow/`. Set `GITHUB_PAGES_BASE=/` for a no-prefix local build (rare; only useful when previewing against a non-GitHub-Pages host). See `specs/astro-product-page/spec.md` SPEC-SITE-010.
