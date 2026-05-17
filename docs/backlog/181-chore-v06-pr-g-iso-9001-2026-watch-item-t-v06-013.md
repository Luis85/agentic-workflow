---
number: 181
kind: pull-request
type: pull-request
type_locked: false
title: "chore: ISO 9001:2026 watch item"
aliases:
  - "chore: ISO 9001:2026 watch item"
  - "chore(v06): PR-G ISO 9001:2026 watch item (T-V06-013)"
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/181
author: Luis85
labels:
  - roadmap:productization-v06
milestone: null
assignees: []
created_at: 2026-05-02T09:41:04Z
updated_at: 2026-05-14T09:33:54Z
closed_at: 2026-05-14T09:26:44Z
comments_count: 0
events_count: 2
locked: false
feature_slug: null
stage: null
roadmap_status: planned
draft: false
merged: true
merged_at: 2026-05-14T09:26:44Z
merge_commit_sha: dbf41c21296833dc1623649b1985df37f47fa0a9
base_ref: develop
head_ref: chore/v06-iso-9001-watch
review_count: 0
review_comments_count: 0
commit_count: 6
changed_files: 1
additions: 72
deletions: 0
tags:
  - roadmap:productization-v06
  - kind/pull-request
  - type/pull-request
  - status/planned
---

Source: https://github.com/Luis85/agentic-workflow/pull/181

## Status — READY FOR PICKUP

- **Slice:** PR-G ISO 9001:2026 watch item (v0.6)
- **Tracking issue:** [[91-v0-6-productization-cross-tool-adapters-live-proof-hooks]] · **Milestone:** v0.6
- **Tasks:** T-V06-013 (qa)
- **Plan file:** [`specs/version-0-6-plan/pr-plan-g-iso-9001-watch.md`](https://github.com/Luis85/agentic-workflow/blob/chore/v06-iso-9001-watch/specs/version-0-6-plan/pr-plan-g-iso-9001-watch.md)
- **Scope-cut verdict (workflow-state.md):** Ships in v0.6 — watch item + follow-up trigger only. **No premature ISO requirement / compliance change.**
- **CLARs:** none required.

## Scope

Record a watch item so the QA track is reviewed when ISO 9001:2026 is published or before v1.0 readiness. Documentation + tracking issue only.

## Tasks

| Task | Owner | Description |
|---|---|---|
| T-V06-013 | qa | Watch item + tracking issue + review trigger |

## Implementation outline (pickup order)

1. **Pick watch-item home** — prefer `docs/quality-assurance-track.md` *Watch items* section (new sub-section if absent). Alternative: dedicated `docs/iso-9001-watch.md`.
2. **Capture content** — publication timeline (currently expected late 2026), affected QA sections, explicit review trigger (date OR event = ISO 9001:2026 publication).
3. **Tracking GitHub issue** — open with labels `roadmap`, `qa`; link from the watch-item doc; link doc back from the issue.
4. **Light annotation** — one-line pointer in `docs/quality-framework.md` if the watch doc is not its sibling.
5. **No requirement / compliance changes** — explicitly assert this in the watch item.
6. **Stage 7 logging** — append to `specs/version-0-6-plan/implementation-log.md`.

## Files of interest

- `docs/quality-assurance-track.md` (preferred home)
- `docs/iso-9001-watch.md` (alternative home)
- `docs/quality-framework.md` (pointer only)
- New GitHub tracking issue

## Spec references

- [requirements.md](https://github.com/Luis85/agentic-workflow/blob/develop/specs/version-0-6-plan/requirements.md) — REQ-V06-011
- [design.md](https://github.com/Luis85/agentic-workflow/blob/develop/specs/version-0-6-plan/design.md) — RISK-V06-006
- [spec.md](https://github.com/Luis85/agentic-workflow/blob/develop/specs/version-0-6-plan/spec.md) — SPEC-V06-008
- [tasks.md](https://github.com/Luis85/agentic-workflow/blob/develop/specs/version-0-6-plan/tasks.md) — T-V06-013

## Test scenario

| ID | Scenario | Expected |
|---|---|---|
| TEST-V06-011 | ISO 9001:2026 publication status changes | Tracked follow-up prompts QA track review before v1.0 or next QA release |

## Definition of Done

- [ ] Watch item recorded in chosen doc
- [ ] Tracking issue opened + cross-linked
- [ ] Review trigger explicit (date or event)
- [ ] No premature requirement changes
- [ ] Stage 7 entry in `implementation-log.md`
- [ ] `npm run verify` green
- [ ] PR title `chore(v06): ...`

## Coordination

- `docs/quality-framework.md` / `docs/quality-assurance-track.md` collision with PR-E ([[179-feat-v06-pr-e-agentic-security-review-path-t-v06-010]]). Memory rule: merge not rebase.
- T-V06-014 (release readiness) confirms the watch item exists.

## Workflow refs

- [docs/quality-framework.md](https://github.com/Luis85/agentic-workflow/blob/develop/docs/quality-framework.md)
- [docs/quality-assurance-track.md](https://github.com/Luis85/agentic-workflow/blob/develop/docs/quality-assurance-track.md)
- [AGENTS.md](https://github.com/Luis85/agentic-workflow/blob/develop/AGENTS.md)
