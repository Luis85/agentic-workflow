---
number: 106
kind: issue
type: issue
type_locked: false
title: "feat: Content-driven product page generator"
aliases:
  - "feat: Content-driven product page generator"
  - "v0.8: Content-driven product page generator"
state: open
state_reason: null
url: https://github.com/Luis85/agentic-workflow/issues/106
author: Luis85
labels:
  - enhancement
  - roadmap
  - product-page
  - P3
  - roadmap:product-page
milestone: null
assignees: []
created_at: 2026-05-01T09:34:26Z
updated_at: 2026-05-09T12:00:32Z
closed_at: null
comments_count: 1
events_count: 8
locked: false
feature_slug: null
stage: null
roadmap_status: planned
draft: null
merged: null
merged_at: null
merge_commit_sha: null
base_ref: null
head_ref: null
review_count: null
review_comments_count: null
commit_count: null
changed_files: null
additions: null
deletions: null
tags:
  - enhancement
  - roadmap
  - product-page
  - P3
  - roadmap:product-page
  - kind/issue
  - type/issue
  - status/planned
---

Source: https://github.com/Luis85/agentic-workflow/issues/106

## Summary

Track v0.8 implementation for better product page creation: a Markdown-driven static site generator that builds a GitHub Pages-ready product page from repository artifacts plus dedicated page-purpose content files.

Planning PR: [[105-docs-plan-v08-content-driven-product-page]] (merged)
Plan folder: https://github.com/Luis85/agentic-workflow/tree/main/specs/version-0-8-plan
Workflow state: https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-8-plan/workflow-state.md
Tasks: https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-8-plan/tasks.md
Requirements: https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-8-plan/requirements.md
Specification: https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-8-plan/spec.md
Design: https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-8-plan/design.md
Research: https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-8-plan/research.md

## Pickup instructions

Start from `main` in a fresh worktree and implement Stage 7 from `specs/version-0-8-plan/workflow-state.md`. Keep the implementation PR scoped to the content-driven product-page generator and update lifecycle artifacts in the same branch.

Before changing the product-page build contract, resolve these open clarifications in the implementation artifacts or PR description:

- `CLAR-V08-001` - Confirm whether v0.8 adopts Astro as the default generator or keeps a generator-neutral adapter with Astro as the first implementation.
- `CLAR-V08-002` - Confirm whether the generated site must preserve `sites/index.html` as the canonical source file or may make it a generated artifact committed or built by CI.
- `CLAR-V08-003` - Confirm whether downstream adopters should get the product-page generator by default or as an opt-in scaffold.

## Planned scope

- Select and document the default static-site generator, with Astro recommended and Jekyll/Hugo compared (`REQ-V08-001`, `SPEC-V08-001`, `T-V08-001`).
- Define page-purpose Markdown/frontmatter content files for hero copy, CTAs, feature groups, proof points, navigation, and getting-started copy (`REQ-V08-002`, `REQ-V08-004`, `SPEC-V08-002`, `T-V08-002`).
- Read selected canonical artifacts at build time for public facts, evidence, version-plan summaries, and source links (`REQ-V08-003`, `SPEC-V08-003`, `T-V08-003`, `T-V08-006`).
- Scaffold the static site build and migrate current product-page content into the new content model (`REQ-V08-002`, `REQ-V08-005`, `REQ-V08-010`, `T-V08-004`, `T-V08-005`).
- Generate static output deployable by GitHub Pages and resolve the `sites/index.html` direct static access contract (`REQ-V08-005`, `REQ-V08-006`, `SPEC-V08-004`, `T-V08-007`, `T-V08-008`).
- Update product-page checks so schema, build output, links, assets, and Pages workflow paths are verified (`REQ-V08-007`, `SPEC-V08-005`, `T-V08-009`).
- Update product-page skill, agent, command, site docs, sink ownership map, generated script docs as needed, and downstream adoption docs (`REQ-V08-008`, `REQ-V08-009`, `SPEC-V08-006`, `T-V08-010`, `T-V08-011`, `T-V08-012`).
- Run release readiness verification and record skipped checks or residual risks (`T-V08-013`).

## Recommended implementation order

1. `T-V08-001` - Decide and record the generator stack.
2. `T-V08-002` and `T-V08-003` - Define the page content schema and canonical artifact inputs.
3. `T-V08-004` - Scaffold the static-site build.
4. `T-V08-005` and `T-V08-006` - Migrate current content and implement artifact readers.
5. `T-V08-007` and `T-V08-008` - Update GitHub Pages deployment and resolve the static access contract.
6. `T-V08-009` - Update product-page checks and wire relevant verification.
7. `T-V08-010`, `T-V08-011`, and `T-V08-012` - Update agent/skill/command/docs/downstream guidance.
8. `T-V08-013` - Run and record verification.

## Acceptance signal

Use `specs/version-0-8-plan/` as the source plan. Implementation is ready for review when:

- Open clarifications are resolved or explicitly deferred with rationale.
- The static product-page build consumes at least one dedicated page-purpose content source and at least one canonical artifact source.
- The GitHub Pages workflow deploys generated static output or the existing direct static page contract is explicitly preserved/superseded.
- Product-page checks validate the new content/build contract.
- Product-page skill, agent, command, and ownership docs point to the new workflow.
- Lifecycle artifacts for implementation/testing/review are updated for v0.8.

## Verification target

Before v0.8 implementation ships, run content checks, static build checks, link checks, product-page checks, relevant tests, and `npm run verify`. Record skipped browser/accessibility checks and remaining risks in the lifecycle artifacts.

## Out of scope

- Runtime CMS, database, server rendering, analytics platform, or external content service.
- A multi-generator abstraction layer for Astro, Jekyll, and Hugo.
- Mandatory downstream migration unless explicitly accepted in a later release decision.
- Automatic public claim generation from private or draft artifacts.
- Replacing canonical workflow artifacts under `specs/`, `docs/`, `projects/`, `quality/`, or `roadmaps/`.
