---
number: 34
kind: pull-request
type: pull-request
type_locked: false
title: "[codex] Add GitHub Pages product site"
aliases:
  - "[codex] Add GitHub Pages product site"
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/34
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-04-28T18:48:02Z
updated_at: 2026-04-28T18:57:17Z
closed_at: 2026-04-28T18:57:15Z
comments_count: 0
events_count: 4
locked: false
feature_slug: null
stage: null
roadmap_status: cancelled
draft: false
merged: true
merged_at: 2026-04-28T18:57:15Z
merge_commit_sha: ad3ee6bd557a486a1bd15e29a5fb2e0a7a327da5
base_ref: main
head_ref: feat/add-product-site
review_count: 0
review_comments_count: 0
commit_count: 2
changed_files: 17
additions: 984
deletions: 5
tags:
  - kind/pull-request
  - type/pull-request
  - status/cancelled
---

Source: https://github.com/Luis85/agentic-workflow/pull/34

## What does this PR do?

Adds a dependency-free static GitHub Pages product page for Specorator. The page positions this repository as a reusable spec-driven, agentic development workflow and includes a workflow visual, feature sections, audience sections, getting-started steps, and GitHub/docs links.

This also adds first-class Claude-facing product-page upkeep as a repo capability:

- `sites/index.html` is now the canonical directly accessible product page entrypoint.
- `.claude/skills/product-page/SKILL.md` defines when and how to create or refresh product pages.
- `.claude/agents/product-page-designer.md` owns the public product page and Pages workflow upkeep.
- `/product:page` dispatches the capability for Claude users.
- Discovery handoff and release preparation now remind agents to keep the product page current when product direction or user-visible capability changes.

The Pages workflow deploys `sites/` from `main` and supports manual `workflow_dispatch`.

## Type of change

- [x] New feature / skill / agent
- [x] Documentation or template improvement
- [x] Workflow / process change

## Verification

- [x] `npm run verify` gate is green locally
- [x] `git diff --check` passed
- [x] Confirmed `sites/index.html`, `sites/styles.css`, and `sites/assets/specorator-workflow.svg` exist
- [x] Confirmed Pages workflow deploys `sites/` on pushes to `main` and manual `workflow_dispatch`

## Notes

Browser screenshot verification was not run because Playwright installation was blocked by npm integrity protection in this environment, and no local Chrome/Edge executable was found in standard Windows install paths.
