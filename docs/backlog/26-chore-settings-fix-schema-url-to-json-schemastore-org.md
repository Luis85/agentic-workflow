---
number: 26
kind: pull-request
type: pull-request
type_locked: false
title: "chore(settings): fix $schema URL to json.schemastore.org"
aliases:
  - "chore(settings): fix $schema URL to json.schemastore.org"
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/26
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-04-28T16:43:52Z
updated_at: 2026-04-28T16:43:59Z
closed_at: 2026-04-28T16:43:57Z
comments_count: 0
events_count: 3
locked: false
feature_slug: null
stage: null
roadmap_status: cancelled
draft: false
merged: true
merged_at: 2026-04-28T16:43:57Z
merge_commit_sha: 94ef5e22c20e8a22060ec2e1eb6a4ec530adb467
base_ref: main
head_ref: chore/fix-settings-schema
review_count: 0
review_comments_count: 0
commit_count: 1
changed_files: 1
additions: 1
deletions: 1
tags:
  - kind/pull-request
  - type/pull-request
  - status/cancelled
---

Source: https://github.com/Luis85/agentic-workflow/pull/26

## Summary
- /doctor flagged invalid `$schema` value in `.claude/settings.json`
- Switched from `www.schemastore.org` → `json.schemastore.org` per Claude Code settings schema spec

## Test plan
- [x] /doctor passes (diagnostics dismissed locally)
