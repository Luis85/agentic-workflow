---
number: 453
kind: issue
type: issue
type_locked: false
title: "improvement: add claude plugin validate to CI pipeline"
aliases:
  - "improvement: add claude plugin validate to CI pipeline"
state: closed
state_reason: completed
url: https://github.com/Luis85/agentic-workflow/issues/453
author: Luis85
labels:
  - enhancement
  - area:ci
  - P1
  - track:specorator-improvement
  - roadmap:automation-hardening
milestone: null
assignees: []
created_at: 2026-05-09T23:00:50Z
updated_at: 2026-05-14T10:29:11Z
closed_at: 2026-05-14T10:29:11Z
comments_count: 0
events_count: 0
locked: false
feature_slug: null
stage: null
roadmap_status: planned
draft: null
merged: null
merged_at: null
merge_commit_sha: null
base_ref: null
head_ref: null
review_count: null
review_comments_count: null
commit_count: null
changed_files: null
additions: null
deletions: null
tags:
  - enhancement
  - area:ci
  - P1
  - track:specorator-improvement
  - roadmap:automation-hardening
  - kind/issue
  - type/issue
  - status/planned
---

Source: https://github.com/Luis85/agentic-workflow/issues/453

## Context

Part of the plugin audit in [[444-research-claude-plugin-developer-best-practices-audit-gaps]] (§8 Quick Wins). The official Claude Code CLI provides a `claude plugin validate` command that checks plugin packages against the canonical schema. Currently, CI runs only the custom `check:claude-plugin` script — the official validator is not wired in.

## Work

1. Add `claude plugin validate claude-plugin/specorator` as a CI step in the GitHub Actions workflow
2. Run it after the existing `npm run check:claude-plugin` step (both must pass)
3. Confirm the installed Claude Code version in CI supports `plugin validate` — add a version check if not

## Caveat

Confirm `claude plugin validate` is available in the pinned Claude Code version before landing. If not yet available, open as a future gate and track readiness.

## Definition of Done

- [ ] `claude plugin validate` runs in CI after `check:claude-plugin`
- [ ] Both checks must pass for green CI
- [ ] Verify gate green

## References

- Parent audit: [[444-research-claude-plugin-developer-best-practices-audit-gaps]] §8
- Validator docs: https://code.claude.com/docs/en/plugins
