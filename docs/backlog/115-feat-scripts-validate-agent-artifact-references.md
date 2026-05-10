---
number: 115
kind: pull-request
type: pull-request
type_locked: false
title: "feat(scripts): validate agent artifact references"
aliases:
  - "feat(scripts): validate agent artifact references"
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/115
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-05-01T10:51:18Z
updated_at: 2026-05-01T11:16:14Z
closed_at: 2026-05-01T11:16:13Z
comments_count: 2
events_count: 3
locked: false
feature_slug: null
stage: null
roadmap_status: cancelled
draft: false
merged: true
merged_at: 2026-05-01T11:16:13Z
merge_commit_sha: 3e66f39f011988a9dc71366060a6c2851c834561
base_ref: main
head_ref: feat/agent-artifact-references
review_count: 3
review_comments_count: 4
commit_count: 3
changed_files: 5
additions: 322
deletions: 7
tags:
  - kind/pull-request
  - type/pull-request
  - status/cancelled
---

Source: https://github.com/Luis85/agentic-workflow/pull/115

## Summary

- Extends `check:agents` to validate concrete inline repository path references in agent, skill, and operational-agent artifacts.
- Adds undefined `npm run <script>` detection for agent-facing artifacts while ignoring fenced examples and documented generated/template paths.
- Documents the expanded agent artifact contract and adds regression coverage for missing references and ignored examples.

## Verification

- `npm run check:agents -- --json`
- `npm run verify:changed`
- `npm run verify`

## Chunk

This is chunk 3 of the automation hardening follow-up series. It focuses on stale path and command references in agent-facing product artifacts. The requested long-term self-check command should be handled in a separate chunk to keep this PR scoped.
