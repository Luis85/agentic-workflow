---
number: 253
kind: issue
type: issue
type_locked: false
title: "ci(security): add OpenSSF Scorecard scheduled report"
aliases:
  - "ci(security): add OpenSSF Scorecard scheduled report"
state: closed
state_reason: completed
url: https://github.com/Luis85/agentic-workflow/issues/253
author: Luis85
labels:
  - enhancement
  - area:ci
  - P3
milestone: null
assignees: []
created_at: 2026-05-03T10:06:54Z
updated_at: 2026-05-03T22:06:25Z
closed_at: 2026-05-03T22:06:25Z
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
  - P3
  - kind/issue
  - type/issue
  - status/cancelled
---

Source: https://github.com/Luis85/agentic-workflow/issues/253

Part of [[243-review-automation-workflow-hardening-and-quality-follow-ups]].

## Problem

Public workflow/template repo with no public supply-chain posture signal. OSSF Scorecard is a good periodic report — best added after the P1/P2 hardening (issues [[245-ci-rules-require-status-checks-review-policy-on-main]]-[[250-docs-ci-refresh-security-automation-map]]) lands, so initial findings reflect intended posture.

## Scope

- Add scheduled Scorecard workflow with SARIF output.
- Confirm `id-token: write` requirement and workflow restrictions are acceptable before publishing publicly.
- Treat findings as advisory at first; promote specific checks only after triage.

## Acceptance criteria

- Scorecard results visible in Security/code scanning or linked from docs.
- Findings triaged into concrete repo issues — not ignored noise.

## Dependencies

- Should follow merge of P1/P2 hardening issues so initial Scorecard reflects intended posture.

## Suggested branch + commit

- Branch: `ci/ossf-scorecard`
- Commit prefix: `ci(security):`
