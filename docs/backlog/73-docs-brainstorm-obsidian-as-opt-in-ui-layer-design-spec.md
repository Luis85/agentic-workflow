---
number: 73
kind: pull-request
type: pull-request
type_locked: false
title: "docs(brainstorm): obsidian as opt-in UI layer design spec"
aliases:
  - "docs(brainstorm): obsidian as opt-in UI layer design spec"
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/73
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-04-28T22:58:42Z
updated_at: 2026-04-28T23:10:07Z
closed_at: 2026-04-28T23:10:05Z
comments_count: 0
events_count: 3
locked: false
feature_slug: null
stage: null
roadmap_status: cancelled
draft: false
merged: true
merged_at: 2026-04-28T23:10:05Z
merge_commit_sha: e52c86844389a2b2bdcc5eb5058a6cef0a0cf5f5
base_ref: main
head_ref: docs/obsidian-ui-layer-design
review_count: 2
review_comments_count: 2
commit_count: 6
changed_files: 1
additions: 310
deletions: 0
tags:
  - kind/pull-request
  - type/pull-request
  - status/cancelled
---

Source: https://github.com/Luis85/agentic-workflow/pull/73

## Summary

- Brainstorming-stage design spec for adding Obsidian as the official opt-in UI layer over the markdown-native Specorator repo.
- Phase 1 ships: vault config conventions (`.obsidian/` ignored), setup guide, four committed Bases queries (specs / ADRs / glossary / project-followups), two Canvas layouts (home + lifecycle), ADR-0013, sink updates, and a new CI guard `check:obsidian-assets`.
- Phase 2 (custom Obsidian plugin with workflow control) is explicitly deferred — not part of this spec.

## What's in this PR

Single design document under the brainstorming sink: `docs/superpowers/specs/2026-04-29-obsidian-ui-layer-design.md`. No code, no canonical artifacts changed. This PR exists so the spec can be reviewed before `/spec:start` opens a feature folder and writing-plans builds the implementation plan.

## Process

- Followed the brainstorming skill end-to-end (intent → approaches → sectioned design → spec → reviewer loop).
- Spec-document-reviewer ran twice. Iteration 1 surfaced 9 substantive issues (script convention mismatch, naming collision with existing \`check:obsidian\`, verify-gate wiring incompleteness, gitignore-vs-Bases tension, sink fit, deferred \`.base\` schema, etc.). Iteration 2 approved with three advisory notes, all folded in.

## Test plan

- [ ] Repo maintainer reads the design doc and confirms it respects the constitution and existing conventions (sink, ADR numbering, frontmatter rules, verify gate).
- [ ] Confirm the four .base schema sketches read as accurate against your installed Obsidian Bases version.
- [ ] Approve to proceed to `/spec:start obsidian-ui-layer` and writing-plans; or request changes here first.

🤖 Generated with [Claude Code](https://claude.com/claude-code)
