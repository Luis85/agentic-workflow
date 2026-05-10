---
number: 47
kind: pull-request
type: pull-request
type_locked: false
title: Add Specorator improvement commands
aliases:
  - Add Specorator improvement commands
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/47
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-04-28T20:29:31Z
updated_at: 2026-04-28T20:39:55Z
closed_at: 2026-04-28T20:39:52Z
comments_count: 0
events_count: 3
locked: false
feature_slug: null
stage: null
roadmap_status: cancelled
draft: false
merged: true
merged_at: 2026-04-28T20:39:52Z
merge_commit_sha: 45f2136f6692e4ca8778280ef5ec70f6356c6260
base_ref: main
head_ref: feat/improve-specorator-tooling
review_count: 0
review_comments_count: 0
commit_count: 2
changed_files: 26
additions: 782
deletions: 0
tags:
  - kind/pull-request
  - type/pull-request
  - status/cancelled
---

Source: https://github.com/Luis85/agentic-workflow/pull/47

## Summary
- Add `/specorator:update`, `/specorator:add-script`, `/specorator:add-tooling`, and `/specorator:add-workflow` command entry points.
- Add the shared `specorator-improvement` skill for template improvements across scripts, tooling, workflows, docs, generated references, verification, and PR delivery.
- Update Specorator docs, README, skill catalog, sink docs, generated command inventories, and the owning lifecycle artifacts under `specs/improve-specorator-tooling/`.

## Verification
- `npm run check:commands`
- `npm run check:specs`
- `npm run check:traceability`
- `npm run verify`

## Traceability
- Owns `T-IST-001` through `T-IST-004` in `specs/improve-specorator-tooling/tasks.md`.
- Requirements and RTM live under `specs/improve-specorator-tooling/`.

## Known limitations
- This PR adds the guided workflow for quality drift automation but does not implement a concrete quality drift review script. That should be a follow-up via `/specorator:add-script`.
