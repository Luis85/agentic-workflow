---
id: SPECDOC-DOCS-001
title: Tracer Bullet glossary entry — specification
stage: specification
feature: glossary-term
status: accepted
owner: architect
created: 2026-05-12
updated: 2026-05-12
---

# Specification — Tracer Bullet glossary entry

> Trimmed excerpt. See `templates/spec-template.md` for the full shape.

## Interfaces

### SPEC-DOCS-001 — `docs/glossary/tracer-bullet.md`

- **Satisfies:** REQ-DOCS-001
- **Pre-conditions:** `templates/glossary-entry-template.md` exists; `docs/glossary/` exists.
- **Exact path:** `docs/glossary/tracer-bullet.md`
- **Required frontmatter:**
  ```yaml
  term: Tracer Bullet
  slug: tracer-bullet
  status: accepted
  last-updated: YYYY-MM-DD
  related: [spike]
  tags: [workflow, practice, implementation]
  ```
- **Required body sections:** `## Definition` (non-empty, cites Hunt & Thomas), `## Why it matters`, `## Examples`, `## Avoid` (distinguishes from spike and prototype), `## See also`
- **Acceptance:** `npm run verify` green; frontmatter parses; all sections present.

## Test scenarios

| TEST-ID | Scenario | Expected | Requirement |
|---|---|---|---|
| TEST-DOCS-001 | `docs/glossary/tracer-bullet.md` is read | File exists; frontmatter has `term: Tracer Bullet`, `status: accepted`; Definition section non-empty | REQ-DOCS-001 |
