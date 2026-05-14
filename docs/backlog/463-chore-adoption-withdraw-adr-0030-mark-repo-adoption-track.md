---
number: 463
kind: pull-request
type: pull-request
type_locked: false
title: "chore(adoption): withdraw ADR-0030, mark repo-adoption-track superseded by plugin packaging"
aliases:
  - "chore(adoption): withdraw ADR-0030, mark repo-adoption-track superseded by plugin packaging"
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/463
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-05-10T13:58:49Z
updated_at: 2026-05-10T14:18:26Z
closed_at: 2026-05-10T14:18:24Z
comments_count: 0
events_count: 0
locked: false
feature_slug: null
stage: null
roadmap_status: planned
draft: false
merged: true
merged_at: 2026-05-10T14:18:24Z
merge_commit_sha: ee4d48566e2845229b31cfb28e7ec4f713bead8e
base_ref: develop
head_ref: chore/withdraw-repo-adoption-track
review_count: null
review_comments_count: null
commit_count: null
changed_files: 8
additions: 99
deletions: 432
tags:
  - kind/pull-request
  - type/pull-request
  - status/planned
---

Source: https://github.com/Luis85/agentic-workflow/pull/463

## Summary

The plugin release of `@luis85/agentic-workflow` and the introduction of `/specorator:init` invalidated the premise of the Repo Adoption Track — adoption no longer requires a clone-and-PR pipeline into a foreign repo. Withdrawing ADR-0030 and marking the feature spec superseded.

## Why

- **Plugin model.** Adopters install via `claude plugin install @luis85/agentic-workflow`. The four-phase `Review → Parity → Enrich → Push` pipeline assumed scaffold copy was the install path.
- **`/specorator:init`** already covers post-install project shell creation in the user's own folder.
- **[[444-research-claude-plugin-developer-best-practices-audit-gaps]]** (Claude plugin developer best-practices audit) and **[[454-improvement-add-plugin-adoption-guide]]** (plugin adoption guide) are where the adoption surface conversation continues.
- Tracking issue **[[257-feat-workflow-add-repo-adoption-track-v1-1-clone-foreign]]** is already closed; PR [[265-feat-adoption-repo-adoption-track-stages-1-4-idea-design]] merged Stages 1-4 then the track stalled. No code depended on ADR-0030 (it was `proposed`, never `accepted`).

Re-scoping to "post-install steering enrichment" would require rewriting Stages 1-4 from scratch, not amending them. A fresh feature in a future iteration is the correct path if such a track is ever needed.

## Changes

| File | Change |
|---|---|
| `docs/adr/0030-add-repo-adoption-track.md` | `status: proposed` → `withdrawn`, drop `supersedes: [ADR-0026]` (never effective), add `## Withdrawal` section |
| `docs/adr/README.md` | regenerated index (row 45 now `Withdrawn`); disposition table updated; `Withdrawn` added to allowed status list; section header generalised to "ADR Dispositions" |
| `specs/repo-adoption-track/workflow-state.md` | `status: active` → `superseded`, `last_agent: human`, prepend WITHDRAWN banner with reasoning |
| `docs/superpowers/specs/2026-05-03-repo-adoption-track-design.md` | deleted (obsolete superpowers brainstorm; `specs/repo-adoption-track/design.md` retained as historical record) |
| `scripts/lib/workflow-schema.ts` | add `superseded` to `workflowStatuses` |
| `scripts/check-frontmatter.ts` | add `withdrawn` to allowed ADR statuses |

## Effect on ADR-0026

ADR-0026 (freeze v1.0 workflow track taxonomy) stays `accepted`. No supersession occurred. Track count remains 12 first-party tracks.

## Out of scope

- Plugin adoption guide ([[454-improvement-add-plugin-adoption-guide]])
- Plugin best-practices audit ([[444-research-claude-plugin-developer-best-practices-audit-gaps]])
- `/specorator:init` improvements
- Removing other historic adoption references (e.g. tracking-issue archive in `docs/issues/000257.md`) — the issue is already closed; archive remains as historical record

## Test plan

- [x] `npm run verify` green locally
- [x] `npm run fix:adr-index` regenerated cleanly
- [x] `check:frontmatter` accepts new `withdrawn` (ADR) and `superseded` (workflow) statuses
- [ ] CI green
- [ ] Reviewer agrees re-scoping is not warranted; withdrawal is the correct disposition

🤖 Generated with [Claude Code](https://claude.com/claude-code)
