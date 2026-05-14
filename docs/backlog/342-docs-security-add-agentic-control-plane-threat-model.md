---
number: 342
kind: issue
type: issue
type_locked: false
title: "docs(security): add agentic control-plane threat model"
aliases:
  - "docs(security): add agentic control-plane threat model"
state: closed
state_reason: completed
url: https://github.com/Luis85/agentic-workflow/issues/342
author: Luis85
labels:
  - P2
  - area:docs
  - roadmap:quality-debt-cleanup
milestone: null
assignees: []
created_at: 2026-05-07T20:45:26Z
updated_at: 2026-05-09T20:21:29Z
closed_at: 2026-05-09T20:21:29Z
comments_count: 0
events_count: 3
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
  - P2
  - area:docs
  - roadmap:quality-debt-cleanup
  - kind/issue
  - type/issue
  - status/planned
---

Source: https://github.com/Luis85/agentic-workflow/issues/342

## Source

Split from [[293-project-review-2026-05-repository-health-risks-and]] / PRV-PROP-008.

## Problem

Local tool permissions, GitHub mutation paths, operational bots, memory/state files, and prompt instructions form an agentic control plane. Controls exist, but the threat model is implicit.

## Scope

- Add a threat model covering local command permissions, `.claude/settings.json`, Codex/GitHub workflows, operational bots, memory/state mutation, and issue/PR write paths.
- Map existing controls to risks such as excessive agency, prompt injection, unsafe command shapes, credential exposure, and drift between prompts and implementation.
- Identify regression tests or checks for likely bypass patterns.

## Acceptance Criteria

- [ ] Threat surfaces and trust boundaries are named.
- [ ] Existing mitigations are mapped to concrete risks.
- [ ] Gaps are separated into actionable follow-up issues or tests.

Parent: [[293-project-review-2026-05-repository-health-risks-and]].
