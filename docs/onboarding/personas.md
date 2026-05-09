---
title: "Persona onboarding"
folder: "docs/onboarding"
description: "Role-based first steps for adopting Specorator."
---
# Persona Onboarding

Each persona maps to one or more layers of the [product ladder](../specorator-product/product.md#product-ladder). Later layers add convenience but may depend on earlier ones — check the ladder's entry requirements before skipping a layer.

## Product Manager Or Designer

*Ladder: Layer 2 (Claude Code plugin) recommended; Layer 0 works with any AI tool.*

Start by saying "let's start a feature" or "let's run a design sprint" in Claude Code. Review `specs/<feature>/idea.md`, `research.md`, and `requirements.md`; you own intent and acceptance.

## Developer

*Ladder: Layer 1 (CLI runtime) for the verify gate; Layer 2 for native slash commands.*

Start with `specs/<feature>/workflow-state.md`. Continue from the current stage, implement only from accepted specs, and run `npm run verify` before PR handoff.

## Team Lead

*Ladder: Layer 0 (Markdown core) to fork and configure; Layer 1 for CI-compatible gates.*

Fork the template, adapt `memory/constitution.md`, fill `docs/steering/`, and decide who approves each stage gate. Use `docs/quality-framework.md` as the acceptance baseline.

## Solo Builder

*Ladder: Layer 0 (any AI tool) or Layer 2 (Claude Code plugin) for the orchestrated path.*

Use the orchestrated path: say "drive this end-to-end: <idea>". Keep the retrospective even for small work so your local process improves.

## Non-Claude User

*Ladder: Layer 0 — no plugin or runtime required.*

Read `AGENTS.md`, choose your tool guide under `docs/cross-tool/`, and run stages manually. The artifacts and quality gates are portable even when slash commands are not. The full 11-stage lifecycle is available without the Claude Code plugin or the `specorator` CLI.
