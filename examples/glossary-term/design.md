---
id: DESIGN-DOCS-001
title: Tracer Bullet glossary entry — design
stage: design
feature: glossary-term
status: complete
owner: architect
collaborators: [ux-designer, ui-designer, architect]
created: 2026-05-12
updated: 2026-05-12
---

# Design — Tracer Bullet glossary entry

> Trimmed excerpt. See `templates/design-template.md` for the full shape.

## Part A — UX (ux-designer)

Single new file at `docs/glossary/tracer-bullet.md`. Existing cross-links point to it via `related:` frontmatter. No flow change.

## Part B — UI (ui-designer)

Markdown-only. No visual treatment. Template provides all formatting.

## Part C — Architecture (architect)

- **File path:** `docs/glossary/tracer-bullet.md`
- **Source template:** `templates/glossary-entry-template.md`
- **Frontmatter fields required:** `term`, `slug`, `status`, `last-updated`, `related`, `tags`
- **Body sections required:** `## Definition`, `## Why it matters`, `## Examples`, `## Avoid`, `## See also`
- **No code paths touched.**

## Requirements coverage

| REQ | Part covering it |
|---|---|
| REQ-DOCS-001 | Part C — file path + template + acceptance criteria |
