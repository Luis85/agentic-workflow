---
id: RETRO-DOCS-001
title: Tracer Bullet glossary entry — retrospective
stage: learning
feature: glossary-term
status: complete
owner: retrospective
created: 2026-05-12
updated: 2026-05-12
---

# Retrospective — Tracer Bullet glossary entry

## Outcome

Shipped on plan. `docs/glossary/tracer-bullet.md` exists; `related: [spike]` set. `npm run verify` green.

## What worked

- TDD ordering: writing the acceptance criteria first clarified exactly which frontmatter fields were required before implementation started.
- Markdown-only subject kept every stage artifact short and readable in one sitting.

## What didn't work

- Stage 4 (Design) and Stage 5 (Specification) felt like overhead for a single-file markdown addition. The `/spec:design light` mode proposal (if it existed) would have been appropriate here.

## Spec adherence

No deviations from spec.

## Process observations

- This subject is ideal for tutorials: small enough to read all artifacts in 30 minutes, complex enough to exercise every stage.

## Actions

| Action | Type | Owner | Due |
|---|---|---|---|
| Investigate `/spec:design light` mode for markdown-only features | improvement | retrospective → backlog | next retro |

## Lessons

- TDD on a markdown change still catches frontmatter drift.
- "Small subject" does not mean "skip stages" — it means each stage produces a small, readable artifact.
