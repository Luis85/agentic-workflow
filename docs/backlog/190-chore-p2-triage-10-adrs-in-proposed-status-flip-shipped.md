---
number: 190
kind: issue
type: issue
type_locked: false
title: "chore(P2): Triage 10 ADRs in proposed status — flip shipped tracks to accepted"
aliases:
  - "chore(P2): Triage 10 ADRs in proposed status — flip shipped tracks to accepted"
state: closed
state_reason: completed
url: https://github.com/Luis85/agentic-workflow/issues/190
author: Luis85
labels:
  - documentation
  - enhancement
milestone: null
assignees: []
created_at: 2026-05-02T11:41:14Z
updated_at: 2026-05-02T13:35:53Z
closed_at: 2026-05-02T13:35:53Z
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
  - enhancement
  - kind/issue
  - type/issue
  - status/cancelled
---

Source: https://github.com/Luis85/agentic-workflow/issues/190

**Severity:** P2 — 10 ADRs in `proposed` status; many already shipped.

## Symptom

`grep -l "status: proposed" docs/adr/*.md` returns 10 ADRs (0010–0019). At least 7 of these track features already on `main`:

| ADR | Status | Reality |
|---|---|---|
| ADR-0010 (shard glossary) | proposed | shipped — `docs/glossary/` exists |
| ADR-0011 (project scaffolding track) | proposed | shipped — `.claude/agents/project-scaffolder.md` |
| ADR-0012 (roadmap management track) | proposed | shipped — `roadmaps/` dir + agent |
| ADR-0013 (Obsidian as UI layer) | proposed | speculative — v2.0 ([[96-v2-0-planning-obsidian-plugin-for-user-friendly-workflow]]) |
| ADR-0014 (shard log-shaped artifacts) | proposed | speculative — listed in [[92-v1-0-release-readiness-checklist]] |
| ADR-0015 (Codex review loop) | proposed | shipped — see `.codex/README.md` |
| ADR-0016 (design system as skill) | proposed | shipped — `.claude/skills/specorator-design/` |
| ADR-0017 (inputs folder) | proposed | shipped — `inputs/` + `docs/inputs-ingestion.md` |
| ADR-0018 (sites consumes tokens) | proposed | shipped — `sites/tokens.css` |
| ADR-0019 (design track) | proposed | shipped — `.claude/skills/design:*` |

## Why it matters

- Constitution Article VIII says decisions are recorded in ADRs in present tense once accepted.
- v1.0 release readiness ([[92-v1-0-release-readiness-checklist]]) explicitly requires "no `proposed` ADRs blocking v1.0".
- A `proposed` ADR for a shipped feature is misleading documentation.

## Proposed action

Single triage PR that flips each shipped ADR to `accepted` (or `superseded` where applicable) with no body changes (Article VIII: bodies immutable; supersede to change). Defer ADR-0013 + ADR-0014 to their own decisions.

## Acceptance

- [ ] One PR flipping ADR-0010, 0011, 0012, 0015, 0016, 0017, 0018, 0019 to `accepted`.
- [ ] ADR-0013 explicit decision: defer to v2.0 ([[96-v2-0-planning-obsidian-plugin-for-user-friendly-workflow]]) or close.
- [ ] ADR-0014 explicit decision: promote when first track shards, supersede if not pursued.
- [ ] `npm run check:adr` (if exists) green.

## Pointers

- [`docs/adr/`](https://github.com/Luis85/agentic-workflow/tree/main/docs/adr)
- Article VIII — [`memory/constitution.md`](https://github.com/Luis85/agentic-workflow/blob/main/memory/constitution.md)

Pre-req for [[92-v1-0-release-readiness-checklist]] (v1.0 stability commitments).
