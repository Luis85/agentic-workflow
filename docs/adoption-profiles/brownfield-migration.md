---
title: "Brownfield Migration"
profile: brownfield-migration
layer: "L0 or L1+2"
---

# Brownfield Migration

**You:** A team with an existing codebase wanting to introduce traceable, AI-assisted feature delivery without a rewrite.

**Goal:** Inventory the existing system, find the right seam for the first new feature, and prove the workflow with one tracer-bullet slice.

## Recommended layer

- **Layer 0** — if you need minimal tooling commitment: drive the audit and first feature using `AGENTS.md` and Markdown artifacts only.
- **Layer 1+2** — if your team uses Claude Code: adds the Stock-taking, Scaffolding, and Discovery conductors as slash commands.

## Minimal path

1. Run `specorator init` (Layer 2) or clone and `npm install` (Layer 0).
2. Inventory the existing system with the Stock-taking Track: `/stock-taking:start` → `/stock-taking:scope` → `/stock-taking:audit` → `/stock-taking:synthesize` → `/stock-taking:handoff`. Produces `stock-taking-inventory.md`.
3. If the project has scattered documentation, use the Project Scaffolding Track first to organise context: `/scaffold:start`.
4. Run a Discovery Sprint to choose the first tracer-bullet feature: `/discovery:start`.
5. Enter the core lifecycle at Stage 1 with the chosen brief: `/spec:start` → `/spec:idea`.
6. Implement the first vertical slice end-to-end — see the Tracer Bullet skill (`tracer-bullet`) if you want the smallest-first decomposition.

## Relevant tracks

- Legacy audit and inventory: [`docs/stock-taking-track.md`](../stock-taking-track.md)
- Source-led onboarding: [`docs/project-scaffolding-track.md`](../project-scaffolding-track.md)
- Pre-feature ideation: [`docs/discovery-track.md`](../discovery-track.md)
- Core lifecycle (Stages 1–11): [`docs/specorator.md`](../specorator.md)

## Further reading

Product layer details: [`docs/specorator-product/product.md`](../specorator-product/product.md)
