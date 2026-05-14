---
number: 492
kind: pull-request
type: pull-request
type_locked: false
title: "docs(publishing): release scripts design + implementation plan"
aliases:
  - "docs(publishing): release scripts design + implementation plan"
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/492
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-05-11T13:06:50Z
updated_at: 2026-05-12T14:02:00Z
closed_at: 2026-05-12T14:01:57Z
comments_count: 0
events_count: 0
locked: false
feature_slug: null
stage: null
roadmap_status: planned
draft: false
merged: true
merged_at: 2026-05-12T14:01:57Z
merge_commit_sha: 223a9fd407ca820bc82067c695f94b967e97d73c
base_ref: develop
head_ref: docs/publishing-audit-and-release-scripts-plan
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

Source: https://github.com/Luis85/agentic-workflow/pull/492

## Summary

- Adds approved design doc for `specorator release:*` CLI subcommands at `docs/superpowers/specs/2026-05-11-release-scripts-design.md`
- Adds full task-by-task implementation plan at `docs/superpowers/plans/2026-05-11-release-scripts.md`
- Covers three publish targets (npm, Claude plugin, product page) unified under a single coordinator + three independent scripts

## What this enables

```
specorator release           # full ceremony: npm → plugin → pages, sequential, fail-fast
specorator release:npm       # npm package + GitHub Release only
specorator release:plugin    # Claude Code plugin bundle only
specorator release:pages     # product page deploy only
```

## Structural fixes included in plan

- **PR-A** Fix `pages.yml` trigger from `product-page` branch → `main` + paths filter (deletes `product-page` branch)
- **PR-B** Complete plugin migration to `dist/claude-plugin` orphan branch; gitignore bundle from `main`; file ADR-0043
- **PR-C** Four release scripts + shared lib + CLI registration (the main delivery)

## Test plan

- [ ] Review design doc for gaps or design changes before implementation starts
- [ ] Review plan tasks for completeness and correct file paths
- [ ] Implementation tracked in [[491-research-publishing-audit-redesign-publishing-pipeline-npm]]

Refs [[491-research-publishing-audit-redesign-publishing-pipeline-npm]]
