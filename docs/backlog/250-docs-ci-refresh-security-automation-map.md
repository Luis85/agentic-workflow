---
number: 250
kind: issue
type: issue
type_locked: false
title: "docs(ci): refresh security automation map"
aliases:
  - "docs(ci): refresh security automation map"
state: closed
state_reason: COMPLETED
url: https://github.com/Luis85/agentic-workflow/issues/250
author: Luis85
labels:
  - documentation
  - enhancement
  - P2
milestone: null
assignees: []
created_at: 2026-05-03T10:06:29Z
updated_at: 2026-05-03T20:04:57Z
closed_at: 2026-05-03T20:04:57Z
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
  - documentation
  - enhancement
  - P2
  - kind/issue
  - type/issue
  - status/cancelled
---

Source: https://github.com/Luis85/agentic-workflow/issues/250

Part of [[243-review-automation-workflow-hardening-and-quality-follow-ups]].

## Problem

`docs/security-ci.md` lists CodeQL, dependency-review, OSSF Scorecard, typos, markdownlint, and conventional-commits PR titles as deferred. Stale: typos and PR-title checks already exist; CodeQL/dependency-review/Scorecard are still candidates (tracked in their own child issues).

## Scope

- Split deferred list into `implemented`, `deferred`, and `rejected for now`.
- Cross-link `docs/ci-automation.md` and `docs/security-ci.md` so adopters see one coherent automation map.
- Add a small repository-settings checklist: ruleset, required checks, Dependabot alerts, code scanning, secret scanning, Pages, CODEOWNERS.

## Acceptance criteria

- A downstream adopter can follow the docs and reproduce the intended security posture without reverse-engineering GitHub settings.

## Suggested branch + commit

- Branch: `docs/security-automation-map`
- Commit prefix: `docs(ci):`
