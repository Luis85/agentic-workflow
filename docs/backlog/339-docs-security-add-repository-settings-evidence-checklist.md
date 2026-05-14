---
number: 339
kind: issue
type: issue
type_locked: false
title: "docs(security): add repository settings evidence checklist"
aliases:
  - "docs(security): add repository settings evidence checklist"
state: closed
state_reason: completed
url: https://github.com/Luis85/agentic-workflow/issues/339
author: Luis85
labels:
  - P2
  - area:docs
  - roadmap:quality-debt-cleanup
milestone: null
assignees: []
created_at: 2026-05-07T20:45:22Z
updated_at: 2026-05-08T07:12:36Z
closed_at: 2026-05-08T07:12:36Z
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
  - P2
  - area:docs
  - roadmap:quality-debt-cleanup
  - kind/issue
  - type/issue
  - status/cancelled
---

Source: https://github.com/Luis85/agentic-workflow/issues/339

## Source

Split from [[293-project-review-2026-05-repository-health-risks-and]] / PRV-PROP-004.

## Problem

Committed workflow YAML shows strong security posture, but some important repository controls live in GitHub settings and rulesets rather than files. Project reviews need dated evidence for those settings.

## Scope

- Add a repository settings evidence checklist or equivalent `check-rbac` follow-up plan.
- Cover branch rulesets, bypass lists, Pages environment restrictions, secret/code scanning posture, and credential assumptions that cannot be proven from committed YAML alone.
- Document API commands or manual evidence expectations.

## Acceptance Criteria

- [ ] A maintainer can collect settings evidence using documented commands or checklist steps.
- [ ] Evidence fields include date, actor/tool, and source command or UI path.
- [ ] The checklist explains which settings remain manual because the API/token cannot inspect them.

Parent: [[293-project-review-2026-05-repository-health-risks-and]].
