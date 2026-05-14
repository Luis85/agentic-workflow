---
number: 113
kind: pull-request
type: pull-request
type_locked: false
title: "feat(scripts): scaffold automation registry discovery"
aliases:
  - "feat(scripts): scaffold automation registry discovery"
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/113
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-05-01T10:29:54Z
updated_at: 2026-05-01T10:46:03Z
closed_at: 2026-05-01T10:46:01Z
comments_count: 0
events_count: 6
locked: false
feature_slug: null
stage: null
roadmap_status: cancelled
draft: false
merged: true
merged_at: 2026-05-01T10:46:01Z
merge_commit_sha: b142130c8913aef2a7c36b3cfdda4b32e3a71c9b
base_ref: main
head_ref: feat/automation-registry-discovery
review_count: 2
review_comments_count: 1
commit_count: 2
changed_files: 13
additions: 372
deletions: 2
tags:
  - kind/pull-request
  - type/pull-request
  - status/cancelled
---

Source: https://github.com/Luis85/agentic-workflow/pull/113

## Summary

- Adds `npm run automation:registry:discover` to emit candidate registry entries for missing package scripts, workflows, skills, and operational agents.
- Marks generated candidate purposes with `TODO` placeholders and rejects those placeholders in `check:automation-registry` so discovered entries require human annotation before they can pass.
- Registers and documents the new discovery command, including JSON output for agents and generated TypeDoc references.

## Verification

- `npm run automation:registry:discover -- --json`
- `npm run verify:changed`
- `npm run verify`

## Chunk

This is chunk 2 of the automation hardening follow-up series after PR [[109-feat-scripts-harden-changed-file-verification]]. It focuses on registry discovery and annotation safety; agent stale-reference checks remain a separate chunk.
