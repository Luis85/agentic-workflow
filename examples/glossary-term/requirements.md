---
id: PRD-DOCS-001
title: Tracer Bullet glossary entry — requirements
stage: requirements
feature: glossary-term
status: complete
owner: pm
created: 2026-05-12
updated: 2026-05-12
---

# Requirements — Tracer Bullet glossary entry

> Trimmed excerpt. See `templates/prd-template.md` for the full PRD shape.

## Summary

Add `docs/glossary/tracer-bullet.md` so contributors and AI agents have a canonical definition of the term.

## Functional requirements (EARS)

### REQ-DOCS-001 — Tracer Bullet glossary entry exists

- **Pattern:** ubiquitous
- **Statement:** *The system shall include a `docs/glossary/tracer-bullet.md` entry whose Definition section names the term in the sense of Hunt and Thomas (1999) and distinguishes it from Spike.*
- **Acceptance:**
  - Given a fresh checkout
  - When `docs/glossary/tracer-bullet.md` is read
  - Then it parses, has frontmatter `term: Tracer Bullet` and `status: accepted`, and the Definition section is non-empty
- **Priority:** must
- **Satisfies:** IDEA-DOCS-001

## Non-functional requirements

- NFR-DOCS-001 — File must pass `npm run verify` (frontmatter, links, markdown lint).

## Release criteria

- REQ-DOCS-001 satisfied and verified.
