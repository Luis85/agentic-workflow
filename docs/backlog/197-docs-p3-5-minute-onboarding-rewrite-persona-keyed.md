---
number: 197
kind: issue
type: issue
type_locked: false
title: "docs(P3): 5-minute onboarding rewrite — persona-keyed quickstart, move slash inventory"
aliases:
  - "docs(P3): 5-minute onboarding rewrite — persona-keyed quickstart, move slash inventory"
state: closed
state_reason: COMPLETED
url: https://github.com/Luis85/agentic-workflow/issues/197
author: Luis85
labels:
  - documentation
  - P3
milestone: null
assignees: []
created_at: 2026-05-02T11:42:07Z
updated_at: 2026-05-02T14:23:55Z
closed_at: 2026-05-02T14:23:55Z
comments_count: 1
events_count: 3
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
  - P3
  - kind/issue
  - type/issue
  - status/cancelled
---

Source: https://github.com/Luis85/agentic-workflow/issues/197

**Severity:** P3 — onboarding friction.

## Symptom

`README.md` is ~480 lines. New adopter cannot complete the "Get started in 5 minutes" claim because:

- §`Get started in 5 minutes` competes with §`Common starting points`, §`Slash commands reference` (60+ commands), §`Plain-English glossary`, §`Workflow at a glance`, §`Roadmap`, per-role sections.
- Conversational entry (the recommended path per `CLAUDE.md`) is buried below the slash-commands dump.
- Persona ambiguity — adopter on Cursor reads "Claude Code free tier works" plus "tool-agnostic conventions" and gets confused.

## Proposed shape

- README ≤ 80 lines: hero, what + who, install (one block), persona-keyed quickstart (3 lines per persona linking to a deeper guide).
- Move slash-commands inventory to `docs/slash-commands.md` (already exists or generate from `scripts/lib/commands.ts`).
- Move per-role and per-track deep dives to `docs/onboarding/<role>.md`.
- Keep §Roadmap as a small table linking to canonical issues.
- Single "Conversational entry" block at the top: "say *let's start a feature* and Claude takes it from here."

## Acceptance

- [ ] New README ≤ 80 lines, time-on-task to first slash command ≤ 5 min for a Claude Code adopter.
- [ ] Slash-commands inventory lives in `docs/`, not README.
- [ ] Per-persona `docs/onboarding/<role>.md` files (or a single document with persona anchors).
- [ ] No regressions in README link-check.

## Pointers

- [`README.md`](https://github.com/Luis85/agentic-workflow/blob/main/README.md)
- [`scripts/lib/commands.ts`](https://github.com/Luis85/agentic-workflow/blob/main/scripts/lib/commands.ts)
- [`docs/`](https://github.com/Luis85/agentic-workflow/tree/main/docs)

Relates to [[92-v1-0-release-readiness-checklist]] (v1.0 documentation polish) and [[194-docs-p2-cross-tool-walkthroughs-for-non-claude-users-cursor]] (cross-tool walkthroughs).
