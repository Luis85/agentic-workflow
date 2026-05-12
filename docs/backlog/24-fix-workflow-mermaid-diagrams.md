---
number: 24
kind: pull-request
type: pull-request
type_locked: false
title: Fix workflow Mermaid diagrams
aliases:
  - Fix workflow Mermaid diagrams
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/24
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-04-28T05:39:18Z
updated_at: 2026-04-28T06:13:07Z
closed_at: 2026-04-28T06:13:05Z
comments_count: 0
events_count: 3
locked: false
feature_slug: null
stage: null
roadmap_status: cancelled
draft: false
merged: true
merged_at: 2026-04-28T06:13:05Z
merge_commit_sha: 6a9ffd3b1a9bd7439983684ed45f995247f0409c
base_ref: main
head_ref: docs/fix-workflow-diagrams
review_count: 0
review_comments_count: 0
commit_count: 1
changed_files: 2
additions: 82
deletions: 54
tags:
  - kind/pull-request
  - type/pull-request
  - status/cancelled
---

Source: https://github.com/Luis85/agentic-workflow/pull/24

## Summary
- Replace the fragile Mermaid edge-label syntax in `docs/specorator.md` with GitHub-friendly labeled edges
- Convert the top workflow overview ASCII diagram to Mermaid
- Convert the quality-gates ASCII diagram to Mermaid

## Verification
- Local Markdown link scan passed, excluding the known generated-template-relative `templates/discovery-frame-template.md` link
- Verified that the known generated `discovery/<slug>/frame.md` destination-relative link resolves from its generated artifact location
- Confirmed old ASCII box-drawing/gate-diagram text and fragile `-.brief.->`/`-.feedback.->`/`-.defect.->` Mermaid edge syntax no longer appear in the edited docs

## Notes
- Tried to validate Mermaid blocks with `npx -p mermaid`, but npm blocked execution with `ECOMPROMISED: Lock compromised` before the parser ran.
