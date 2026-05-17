---
number: 512
kind: pull-request
type: pull-request
type_locked: false
title: "feat(positioning): evidence-first public copy for v0.8.1 (T-V06-012)"
aliases:
  - "feat(positioning): evidence-first public copy for v0.8.1 (T-V06-012)"
state: open
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/512
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-05-14T11:23:51Z
updated_at: 2026-05-14T18:03:11Z
closed_at: null
comments_count: 0
events_count: 0
locked: false
feature_slug: null
stage: null
roadmap_status: planned
draft: false
merged: false
merged_at: null
merge_commit_sha: 4e58a868f19caa3b55e39bdae2937dc6b7733198
base_ref: develop
head_ref: feat/v081-product-page
review_count: null
review_comments_count: null
commit_count: null
changed_files: null
additions: null
deletions: null
tags:
  - kind/pull-request
  - type/pull-request
  - status/planned
---

Source: https://github.com/Luis85/agentic-workflow/pull/512

## Summary

Closes T-V06-012 (SPEC-V06-007 — evidence-first public positioning). Updates product page and README with evidence-backed claims for work shipped in the v0.6 plan.

- **Product page lead** (`sites/src/pages/index.astro`): updated from generic workflow description to cite live verified examples, cross-tool adapters (Copilot/Codex/Cursor), adoption profiles, and OWASP-aligned agentic security review path
- **README "What You Get"**: four new bullet points linking to the shipped artifacts (`examples/`, `docs/adapters.md`, `docs/adoption-profiles/`, `docs/agentic-security-review.md`)
- **README Roadmap**: v0.6 marked Done; v0.8.1 entry added as in-progress consolidation patch

## What is intentionally absent

Hook-pack positioning omitted per scope-cut verdict (PR-D/T-V06-008/009 shipped advisory but public claims wait for v0.7 per `workflow-state.md` note from 2026-05-02).

## Traceability

- Satisfies: REQ-V06-010 (SPEC-V06-007), NFR-V06-005
- Closes: FINDING-V06-002 from `specs/version-0-6-plan/review.md`

## Test plan

- [x] `npm run verify` — green (114.2s)
- [x] `npm run sites:build` — green (7.36s, 1 page built)
- [x] Product page lead updated and evidence-backed (no unsupported claims)
- [x] Hook-pack claims absent

🤖 Generated with [Claude Code](https://claude.com/claude-code)
