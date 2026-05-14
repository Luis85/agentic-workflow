---
date: 2026-05-01
commit: pending
commands: |
  /spec:start cli-todo CLI
  /spec:idea
  /spec:research
  /spec:requirements
  /spec:design
  /spec:specify
  /spec:tasks
  /spec:implement
  /spec:test
  /spec:review
  /spec:release
  /spec:retro
caveats: |
  Artifacts produced as desk-validated evidence. Top-level files are trimmed
  one-page excerpts; the full unabridged mirror lives at cli-todo/full/ for
  human reference. A fully automated end-to-end CI demo (plugin-first install
  path, live interactive session) is deferred until the path is stable.
---

# Golden-path evidence — cli-todo

This file records validation details for the `cli-todo` example per the schema in `docs/golden-path-contract.md`.

## What was produced

- Full lifecycle artifacts in `examples/cli-todo/` (idea → retrospective, all stages including Stage 10 release).
- Top-level files are trimmed one-page excerpts; full unabridged versions live at `cli-todo/full/`.

## How artifacts were produced

Artifacts were produced by following the workflow lifecycle, cross-referenced against:
- Live `/spec:*` command files in `.claude/commands/spec/`
- Agent definitions in `.claude/agents/`
- Artifact templates in `templates/`

## Validation

`npm run verify` green at the commit recorded above.

## Deferred

- Live interactive CI demo (plugin-first install path) per CLAR-V06-003.
