---
number: 375
kind: pull-request
type: pull-request
type_locked: false
title: "docs(skills): add improve-codebase-architecture skill"
aliases:
  - "docs(skills): add improve-codebase-architecture skill"
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/375
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-05-08T14:16:06Z
updated_at: 2026-05-08T14:34:23Z
closed_at: 2026-05-08T14:34:21Z
comments_count: 0
events_count: 0
locked: false
feature_slug: null
stage: null
roadmap_status: planned
draft: false
merged: true
merged_at: 2026-05-08T14:34:21Z
merge_commit_sha: bf8ad48683ce290ff4f96da65b200e11690640ef
base_ref: develop
head_ref: docs/improve-codebase-architecture-skill
review_count: null
review_comments_count: null
commit_count: null
changed_files: 17
additions: 276
deletions: 11
tags:
  - kind/pull-request
  - type/pull-request
  - status/planned
---

Source: https://github.com/Luis85/agentic-workflow/pull/375

## Summary
- Vendor the MIT-licensed `improve-codebase-architecture` practice skill with companion language, deepening, and interface-design references.
- Register the skill in the skill catalog, automation registry, architect guidance, and Specorator methodology.
- Add Codex and cross-tool guidance so non-Claude tools load the skill file before architecture-improvement work.

## Verification
- `npm run check:links`
- `npm run check:agents`
- `npm run check:token-budget`
- `npm run test:scripts -- tests/scripts/automation-registry.test.ts`
- `npm run check:automation-registry`
- `npm run verify`

## Notes
- Source skill adapted from https://github.com/mattpocock/skills/tree/main/skills/engineering/improve-codebase-architecture under MIT license.
- Codex cannot recursively autoload nested skill bodies from normal repo-root sessions; this PR adds an always-loaded `AGENTS.md` trigger plus Codex docs to read the skill when architecture-refactor intent appears.
