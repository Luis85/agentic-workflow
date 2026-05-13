# GitHub Copilot instructions

This repository is **Specorator** — a template for spec-driven, agentic software development. The workflow itself is the deliverable.

## Source of truth

[`AGENTS.md`](../AGENTS.md) is the single source of truth for workflow rules, agent roles, operating conventions, and repo layout. Read it before making changes.

Supporting context (in load order):

1. `AGENTS.md` — project conventions, agent classes, operating rules
2. `memory/constitution.md` — governing principles
3. `.claude/memory/MEMORY.md` — operational memory index
4. `docs/specorator.md` — full lifecycle workflow definition
5. `specs/<feature>/workflow-state.md` — active feature state

## How to work here

- All implementation derives from specs. Read the relevant `specs/<slug>/` before writing code.
- Use imperative commit messages referencing task IDs: `feat(area): add T-AREA-NNN description`.
- One concern per branch. Verify locally before pushing: `npm run verify`.
- Do not commit directly to `main` or `develop`.

## Adapter note

This file is a Copilot-specific thin pointer. It does not replace `AGENTS.md`. When `AGENTS.md` *Tool-specific notes* changes, sync this file accordingly. See [`docs/adapters.md`](../docs/adapters.md).
