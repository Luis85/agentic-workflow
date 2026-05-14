---
number: 104
kind: pull-request
type: pull-request
type_locked: false
title: "feat: add v0.7 automation hardening checks"
aliases:
  - "feat: add v0.7 automation hardening checks"
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/104
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-05-01T09:31:02Z
updated_at: 2026-05-01T09:52:22Z
closed_at: 2026-05-01T09:52:20Z
comments_count: 0
events_count: 4
locked: false
feature_slug: null
stage: null
roadmap_status: cancelled
draft: false
merged: true
merged_at: 2026-05-01T09:52:20Z
merge_commit_sha: 9b94f067de4045f147555b3491fcb5424aeb0127
base_ref: main
head_ref: feat/v07-automation-hardening
review_count: 3
review_comments_count: 4
commit_count: 2
changed_files: 50
additions: 2715
deletions: 5
tags:
  - kind/pull-request
  - type/pull-request
  - status/cancelled
---

Source: https://github.com/Luis85/agentic-workflow/pull/104

## Summary

- Adds `tools/automation-registry.yml` as the canonical inventory for scripts, checks, fixers, workflows, skills, and operational agents.
- Adds `check:automation-registry`, `check:agents`, tiered gates (`check:fast`, `check:content`, `check:workflow`), `verify:changed`, and `verify:json`.
- Treats agent/skill/operational bot artifacts as validated automation surfaces and documents the new contract for humans, agents, Codex, and generated script docs.

Refs [[98-v0-7-automation-quality-hardening-for-agents-and-humans]].

## Verification

- `npm run check:automation-registry`
- `npm run check:agents`
- `npm run test:scripts`
- `npm run typecheck:scripts`
- `npm run check:fast`
- `npm run check:content`
- `npm run check:workflow`
- `npm run verify:json`
- `npm run verify`

## Known limitations

- `verify:changed` intentionally maps to the fast gate for now; true changed-file scoping can be added after the registry and diagnostics contract have stabilized.
- Deterministic checks validate artifact structure and discoverability only; critic-agent review remains required for judgment calls.
