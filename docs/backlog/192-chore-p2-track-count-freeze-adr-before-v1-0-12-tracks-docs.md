---
number: 192
kind: issue
type: issue
type_locked: false
title: "chore(P2): Track-count freeze ADR before v1.0 (12+ tracks; docs disagree on count)"
aliases:
  - "chore(P2): Track-count freeze ADR before v1.0 (12+ tracks; docs disagree on count)"
state: closed
state_reason: completed
url: https://github.com/Luis85/agentic-workflow/issues/192
author: Luis85
labels:
  - documentation
  - enhancement
  - roadmap
  - P2
milestone: null
assignees: []
created_at: 2026-05-02T11:41:17Z
updated_at: 2026-05-02T19:14:28Z
closed_at: 2026-05-02T19:14:28Z
comments_count: 0
events_count: 5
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
  - enhancement
  - roadmap
  - P2
  - kind/issue
  - type/issue
  - status/cancelled
---

Source: https://github.com/Luis85/agentic-workflow/issues/192

**Severity:** P2 — pre-req for v1.0 freeze ([[92-v1-0-release-readiness-checklist]]).

## Problem

The repo now ships **12+ tracks** but documentation disagrees on the count.

| Source | Claim |
|---|---|
| `CLAUDE.md` table | 5 opt-in tracks |
| `AGENTS.md` agent-classes | 9 + design + QA |
| `sites/index.html:313` | "Eight more tracks" |
| `.claude/skills/README.md` | 16 first-party skill dirs |
| `docs/specorator-product/product.md` | implies more coming (ISO 9001:2026, etc.) |

Actual tracks today (counted from `docs/*-track.md` + skills + agents):

1. Lifecycle (Stages 1–11)
2. Discovery
3. Stock-taking
4. Sales
5. Project (P3.Express)
6. Roadmap
7. Portfolio
8. Quality
9. Project Scaffolding
10. Specorator Improvement
11. Issue Breakdown ([[183-v0-6-1-issue-breakdown-track-close-out]] — in flight via PR [[184-feat-issue-breakdown-phase-1-conductor-agent-adr-0022]])
12. Design (ADR-0019)

v0.6 ([[91-v0-6-productization-cross-tool-adapters-live-proof-hooks]]) adds "agentic security review path" (T-V06-010) — possibly Track 13.

## Why it matters

- `#92` v1.0 out-of-scope says "New tracks beyond the ten currently defined" — already broken; needs an updated freeze.
- Adopters can't form a clear mental model with 12+ tracks pre-v1.0.
- `docs/specorator.md`, `CLAUDE.md`, `AGENTS.md`, `sites/index.html`, skills README all need to agree on the canonical track set at v1.0.

## Acceptance

- [ ] File ADR enumerating the final track set at v1.0 freeze.
- [ ] Reconcile track table in `CLAUDE.md`, `AGENTS.md`, `docs/specorator.md`, `sites/index.html`, `.claude/skills/README.md` against the ADR. One canonical source.
- [ ] Decide whether v0.6 agentic security path counts as a new track or a QA extension (CLAR-V06-002).
- [ ] Decide whether Design Track is opt-in (current state) or first-class lifecycle (in which case Stage 4 needs an integration ADR).

## Pointers

- [`CLAUDE.md`](https://github.com/Luis85/agentic-workflow/blob/main/CLAUDE.md)
- [`AGENTS.md`](https://github.com/Luis85/agentic-workflow/blob/main/AGENTS.md)
- [`docs/specorator.md`](https://github.com/Luis85/agentic-workflow/blob/main/docs/specorator.md)
- [`sites/index.html`](https://github.com/Luis85/agentic-workflow/blob/main/sites/index.html) line 313
- [`.claude/skills/README.md`](https://github.com/Luis85/agentic-workflow/blob/main/.claude/skills/README.md)

Pre-req for [[92-v1-0-release-readiness-checklist]].
