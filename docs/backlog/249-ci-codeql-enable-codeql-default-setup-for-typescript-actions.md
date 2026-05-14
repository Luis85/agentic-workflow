---
number: 249
kind: issue
type: issue
type_locked: false
title: "ci(codeql): enable CodeQL default setup for TypeScript + Actions"
aliases:
  - "ci(codeql): enable CodeQL default setup for TypeScript + Actions"
state: closed
state_reason: completed
url: https://github.com/Luis85/agentic-workflow/issues/249
author: Luis85
labels:
  - enhancement
  - area:ci
  - P2
milestone: null
assignees: []
created_at: 2026-05-03T10:06:22Z
updated_at: 2026-05-03T21:08:02Z
closed_at: 2026-05-03T21:08:02Z
comments_count: 0
events_count: 4
locked: false
feature_slug: null
stage: null
roadmap_status: cancelled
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
  - P2
  - kind/issue
  - type/issue
  - status/cancelled
---

Source: https://github.com/Luis85/agentic-workflow/issues/249

Part of [[243-review-automation-workflow-hardening-and-quality-follow-ups]].

## Problem

Code scanning currently runs only zizmor SARIF. CodeQL default setup reports `not-configured` for `actions`, `javascript`, `javascript-typescript`, and `typescript` — even though the repo contains TypeScript scripts and many GitHub Actions workflows.

## Scope

- Enable GitHub CodeQL default setup for `actions`, `javascript-typescript`, and `typescript`.
- If default setup conflicts with the repo's CI shape, add an explicit pinned CodeQL workflow instead.
- Add CodeQL to `docs/security-ci.md` and the automation registry if it becomes an explicit workflow.

## Acceptance criteria

- GitHub code scanning includes CodeQL results for supported languages — not only zizmor findings.

## Suggested branch + commit

- Branch: `ci/enable-codeql`
- Commit prefix: `ci(codeql):`
