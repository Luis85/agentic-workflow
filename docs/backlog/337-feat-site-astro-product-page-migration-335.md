---
number: 337
kind: pull-request
type: pull-request
type_locked: false
title: "feat(site): astro product page migration (#335)"
aliases:
  - "feat(site): astro product page migration (#335)"
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/337
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-05-07T11:47:23Z
updated_at: 2026-05-08T09:20:32Z
closed_at: 2026-05-08T09:18:34Z
comments_count: 13
events_count: 42
locked: false
feature_slug: null
stage: null
roadmap_status: cancelled
draft: false
merged: true
merged_at: 2026-05-08T09:18:33Z
merge_commit_sha: 09885d3e26967a2a20f3cc158cc7ffc0ba45a047
base_ref: develop
head_ref: feat/astro-product-page
review_count: 27
review_comments_count: 32
commit_count: 77
changed_files: 122
additions: 22341
deletions: 2660
tags:
  - kind/pull-request
  - type/pull-request
  - status/cancelled
---

Source: https://github.com/Luis85/agentic-workflow/pull/337

## Summary

Living PR for issue [[335-migrate-product-page-to-astro-automated-repo-driven-content]] — migrate `sites/index.html` to an Astro-based, repo-driven content hub on GitHub Pages. Drives the Specorator lifecycle workflow end-to-end on this branch; this PR will accumulate every stage's artifact + commit so reviewers can see traceability from idea → retrospective.

Closes [[335-migrate-product-page-to-astro-automated-repo-driven-content]].

## Workflow state

Lives at [`specs/astro-product-page/workflow-state.md`](specs/astro-product-page/workflow-state.md).

| Stage | Artifact | Status |
|---|---|---|
| 1. Idea | `idea.md` | complete |
| 2. Research | `research.md` | pending |
| 3. Requirements | `requirements.md` | pending |
| 4. Design | `design.md` | pending |
| 5. Specification | `spec.md` | pending |
| 6. Tasks | `tasks.md` | pending |
| 7. Implementation | `implementation-log.md` + code | pending |
| 8. Testing | `test-plan.md`, `test-report.md` | pending |
| 9. Review | `review.md`, `traceability.md` | pending |
| 10. Release | `release-notes.md` | pending |
| 11. Learning | `retrospective.md` | pending |

This block is updated after each stage commit. Marked Ready for Review at Stage 9.

## Test plan

- [ ] All 11 lifecycle stages run; each produces its canonical artifact
- [ ] ADR filed for Astro framework adoption + content-sourcing strategy
- [ ] `npm run verify` green from repo root
- [ ] Astro `sites/` builds and Pages deploy URL unchanged
- [ ] All four sections (landing, tour, tracker, info hub) render real repo content
- [ ] Brand tokens from `.claude/skills/specorator-design/` wired into Tailwind
- [ ] `sites/` removable without touching workflow template files

🤖 Generated with [Claude Code](https://claude.com/claude-code)
