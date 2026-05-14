---
number: 434
kind: pull-request
type: pull-request
type_locked: false
title: "docs: add automation-contract entry point and cross-reference all surfaces"
aliases:
  - "docs: add automation-contract entry point and cross-reference all surfaces"
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/434
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-05-09T19:10:59Z
updated_at: 2026-05-09T19:27:19Z
closed_at: 2026-05-09T19:26:06Z
comments_count: 0
events_count: 0
locked: false
feature_slug: null
stage: null
roadmap_status: planned
draft: false
merged: true
merged_at: 2026-05-09T19:26:06Z
merge_commit_sha: 92c72cd589d7eaf5d667625b783609e6fe17229a
base_ref: develop
head_ref: fix/issue-406-automation-contract
review_count: null
review_comments_count: null
commit_count: null
changed_files: 5
additions: 91
deletions: 2
tags:
  - kind/pull-request
  - type/pull-request
  - status/planned
---

Source: https://github.com/Luis85/agentic-workflow/pull/434

## Summary

- Creates `docs/automation-contract.md` as the single entry point for the automation contract — what to run, when, and why — for humans and agents alike.
- Adds cross-references to `automation-contract.md` from `docs/verify-gate.md`, `docs/ci-automation.md`, and `agents/operational/README.md`.
- Registers `docs/automation-contract.md` and `tools/automation-registry.yml` in `docs/sink.md` (layout tree + ownership table).

Closes [[406-docs-make-automation-contract-discoverable-from-single]].

## Acceptance criteria check

- [x] Single entry point for automation contract documented (`docs/automation-contract.md`).
- [x] `agents/operational/README.md` and relevant `docs/` pages cross-reference it.
- [x] No duplication — the new page links to the detail pages rather than duplicating their content.

## Test plan

- [x] `npm run check:links` — ok (all cross-references resolve).
- [x] `npm run check:frontmatter` — ok (new doc has correct frontmatter).
- Pre-existing test failures (`cli.test.ts`, `project-init.test.ts`) are unrelated to this docs-only change and present on `develop` before this branch.

🤖 Generated with [Claude Code](https://claude.com/claude-code)
