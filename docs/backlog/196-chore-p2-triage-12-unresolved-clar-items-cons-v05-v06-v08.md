---
number: 196
kind: issue
type: issue
type_locked: false
title: "chore(P2): Triage 12 unresolved CLAR-* items (CONS/V05/V06/V08/V09)"
aliases:
  - "chore(P2): Triage 12 unresolved CLAR-* items (CONS/V05/V06/V08/V09)"
state: closed
state_reason: completed
url: https://github.com/Luis85/agentic-workflow/issues/196
author: Luis85
labels:
  - enhancement
  - P2
milestone: null
assignees: []
created_at: 2026-05-02T11:41:22Z
updated_at: 2026-05-02T19:44:45Z
closed_at: 2026-05-02T19:44:45Z
comments_count: 2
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
  - enhancement
  - P2
  - kind/issue
  - type/issue
  - status/cancelled
---

Source: https://github.com/Luis85/agentic-workflow/issues/196

**Severity:** P2 — 12 unresolved CLAR-* items blocking downstream work.

## Resolution

Resolved by PR [[235-docs-resolve-clar-decision-slate]] on 2026-05-02. All tracked `CLAR-*` checklist items from CONS, V05, V06, V08, and V09 are now answered or already resolved in their owning `workflow-state.md` files. Repository quality metrics report zero open clarification signals.

## Inventory (2026-05-02)

| ID | Topic | Resolution |
|---|---|---|
| CLAR-CONS-001 | Historical workflow evidence | Template-era exceptions; no invented backfill. New completed workflows require evidence or approved exception marker. |
| CLAR-CONS-002 | Clarification debt vs. new release work | Active release-blocking clarification debt first; then v0.6 unblockers, v0.7.1/Zod, v0.8/v0.9. |
| CLAR-V05-003 | First publish: draft/pre-release only? | Resolved before PR [[235-docs-resolve-clar-decision-slate]]: draft + prerelease first, then stable publish. |
| CLAR-V06-001 | Full cross-tool adapter set vs. thin set | Thin first-class v0.6 set: Claude Code baseline, Codex, Copilot, and one Cursor/Aider-style editor-agent path. |
| CLAR-V06-002 | Agentic security: new track vs. QA extension | Resolved by ADR-0026: QA/reviewer extension, not a new track. |
| CLAR-V06-003 | Golden path: CI-automated vs. maintainer-run | Maintainer-run evidence plus CI validation of artifacts/scripts first; full CI automation deferred. |
| CLAR-V08-001 | Astro default vs. generator-neutral | Astro default; no generator-neutral adapter layer in v0.8. |
| CLAR-V08-002 | `sites/index.html` canonical source vs. generated | Canonical source moves to Markdown/content plus Astro source; generated output is build/deploy output. |
| CLAR-V08-003 | Generator default vs. opt-in scaffold | Specorator can use it by default; downstream adopters get it as opt-in scaffold. |
| CLAR-V09-001 | Stakeholder sparring artifact shape | Single append-oriented `roadmaps/<slug>/stakeholder-sparring.md`. |
| CLAR-V09-002 | Command vs. skill surface | Both `/roadmap:spar` command and reusable skill/manual flow. |
| CLAR-V09-003 | Past-conversation source policy | Committed artifacts, logs, issue/PR comments, and human-approved summaries by default; raw/private transcripts require explicit session approval. |

## Acceptance

- [x] Triage session — decide priority order.
- [x] For each CLAR: answer or explicit defer with rationale.
- [x] Clarification answers logged in respective `specs/<plan>/workflow-state.md` files.
- [x] Unblocked PRs/tasks can restart.

## Pointers

- PR [[235-docs-resolve-clar-decision-slate]]
- `specs/version-0-5-plan/workflow-state.md`
- `specs/version-0-6-plan/workflow-state.md`
- `specs/version-0-8-plan/workflow-state.md`
- `specs/version-0-9-plan/workflow-state.md`
- `specs/project-consistency-hardening/workflow-state.md`
