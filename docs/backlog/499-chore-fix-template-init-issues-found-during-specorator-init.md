---
number: 499
kind: pull-request
type: pull-request
type_locked: false
title: "chore: fix template init issues found during specorator-init review"
aliases:
  - "chore: fix template init issues found during specorator-init review"
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/499
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-05-12T16:59:59Z
updated_at: 2026-05-12T21:44:25Z
closed_at: 2026-05-12T21:44:24Z
comments_count: 0
events_count: 0
locked: false
feature_slug: null
stage: null
roadmap_status: planned
draft: false
merged: true
merged_at: 2026-05-12T21:44:24Z
merge_commit_sha: f2c51fc00ac163bd8166ecd75b5ae4df910be828
base_ref: develop
head_ref: chore/issue-495-template-init-fixes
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

Source: https://github.com/Luis85/agentic-workflow/pull/499

## Summary

- **Nonexistent commands (7):** removed non-universal iteration scripts from `.codex/workflows/pr-delivery.md`; changed `npm run check:traceability` to `specorator check:traceability` in test templates; annotated `check:specs` in state-file-sections.md as plugin command
- **Missing doc targets (3):** fixed dead discovery-frame link (references `/discovery:frame` conductor instead of absent anchor); made `.claude/skills/improve-codebase-architecture/SKILL.md` reference conditional in `.codex/instructions.md`; marked `.claude/memory/MEMORY.md` as agent-local in `AGENTS.md` read-first list
- **Integration branch + naming drift (3):** clarified Shape A/B detection in `pr-delivery.md` step 2; fixed `INTEGRATION=${INTEGRATION:-develop}` fallback in onboarding template (was `main`); fixed `feat/<scope>/<desc>` (3-segment) → `feat/<desc>` (2-segment) + updated acceptance criteria
- **Stub-as-canonical (1):** marked `docs/specorator.md` as scaffold stub in fresh `specorator init` installs in `AGENTS.md` read-first item 3
- **Issue-mirror scripts (2):** annotated `npm run sync:issues` and `npm run check:issues` as project-specific in project-review templates

## Triage

- **Type:** chore
- **Priority:** high (P1 items: missing doc targets, stub-as-canonical)

## Verification

`npm run check:content` and `npm run check:workflow` both pass. Two CLI-spawn tests time out in the worktree (pre-existing environment issue — all 445 tests pass on main checkout; test failures are unrelated to this markdown-only change).

Closes [[495-template-install-nonexistent-commands-missing-docs-and]]

🤖 Resolved via `/issue:tackle 495`
