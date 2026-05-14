---
number: 353
kind: issue
type: issue
type_locked: false
title: "test/chore(adr): warn on stale proposed ADRs"
aliases:
  - "test/chore(adr): warn on stale proposed ADRs"
  - "test(adr): warn on stale proposed ADRs"
state: open
state_reason: null
url: https://github.com/Luis85/agentic-workflow/issues/353
author: Luis85
labels:
  - area:scripts
  - P3
  - track:specorator-improvement
  - area:docs
milestone: null
assignees: []
created_at: 2026-05-07T20:58:10Z
updated_at: 2026-05-10T11:28:43Z
closed_at: null
comments_count: 0
events_count: 2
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
  - area:scripts
  - P3
  - track:specorator-improvement
  - area:docs
  - kind/issue
  - type/issue
  - status/planned
---

Source: https://github.com/Luis85/agentic-workflow/issues/353

## Source

Follow-up from [[340-docs-governance-sweep-proposed-adr-statuses]].

## Problem

The 2026-05 ADR status sweep resolved the current proposed ADR ambiguity manually. Future long-lived `status: proposed` ADRs can drift back into ambiguous policy unless reviewers remember to sweep them.

## Scope

- Evaluate adding an advisory warning to `check:adr-index` or a separate ADR hygiene check for proposed ADRs older than a threshold.
- Keep the warning advisory unless the maintainer decides stale proposed ADRs should fail `verify`.
- Allow explicit deferrals to remain proposed when the ADR index records a current disposition.

## Acceptance Criteria

- [ ] The threshold and severity are documented.
- [ ] Existing intentionally proposed ADRs with a current disposition do not create noisy failures.
- [ ] Any implemented check has focused tests.

Parent: [[340-docs-governance-sweep-proposed-adr-statuses]].
