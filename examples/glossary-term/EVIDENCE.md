---
date: 2026-05-12
commit: 2858af75a379fe682c65383a1184fc1f006d7c1f
commands: |
  /spec:start glossary-term DOCS
  /spec:idea
  /spec:research
  /spec:requirements
  /spec:design
  /spec:specify
  /spec:tasks
  /spec:implement
  /spec:implement
  /spec:test
  /spec:review
  /spec:retro
caveats: |
  Artifacts produced as desk-validated evidence following docs/golden-path-contract.md.
  Cross-checked against live /spec:* command files in .claude/commands/spec/, agent
  definitions in .claude/agents/, and artifact templates in templates/.
  CLAR-V06-003: A fully automated end-to-end CI demo (plugin-first install path,
  live interactive session) is deferred until the path is stable. This package
  satisfies "maintainer-run evidence + CI validation of artifacts/scripts" per
  the scope-cut verdict in specs/version-0-6-plan/workflow-state.md.
---

# Golden-path evidence — glossary-term

This file records validation details for the `glossary-term` golden-path demo per the schema in `docs/golden-path-contract.md`.

## What was produced

- 13 lifecycle artifacts in `examples/glossary-term/` (idea → retrospective, Stage 10 skipped per tutorial scope).
- Delivered artifact: `docs/glossary/tracer-bullet.md`.

## How artifacts were produced

Artifacts were produced by following the golden-path contract and the tutorial in `docs/tutorials/first-feature.md`, cross-referenced against:
- Live `/spec:*` command files in `.claude/commands/spec/`
- Agent definitions in `.claude/agents/`
- Artifact templates in `templates/`

## Validation

`npm run verify` green at the commit recorded above. Checks run:
- `check-frontmatter` — workflow-state.md frontmatter valid, no future dates
- `check-spec-state` — artifact map matches stage progress table; EVIDENCE.md present
- `check-markdown-links` — all internal links resolve

## Deferred

- Live interactive CI demo (plugin-first install path) per CLAR-V06-003.
