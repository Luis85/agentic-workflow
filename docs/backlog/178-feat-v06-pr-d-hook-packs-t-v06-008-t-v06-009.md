---
number: 178
kind: pull-request
type: pull-request
type_locked: false
title: "feat: hook packs"
aliases:
  - "feat: hook packs"
  - "feat(v06): PR-D hook packs (T-V06-008 + T-V06-009)"
state: open
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/178
author: Luis85
labels:
  - roadmap:hook-packs
milestone: null
assignees: []
created_at: 2026-05-02T09:37:57Z
updated_at: 2026-05-09T12:00:42Z
closed_at: null
comments_count: 0
events_count: 2
locked: false
feature_slug: null
stage: null
roadmap_status: planned
draft: true
merged: false
merged_at: null
merge_commit_sha: null
base_ref: develop
head_ref: feat/v06-hook-packs
review_count: 0
review_comments_count: 0
commit_count: 6
changed_files: 1
additions: 97
deletions: 0
tags:
  - roadmap:hook-packs
  - kind/pull-request
  - type/pull-request
  - status/planned
---

Source: https://github.com/Luis85/agentic-workflow/pull/178

## Current branch context

- Base retargeted to `develop` on 2026-05-04 after Shape B became the repository default.
- Merged `origin/develop` into head branch `feat/v06-hook-packs` and pushed `8e8dad1` during this refresh.
- PR remains draft until its scope-specific CLAR and Definition of Done items are complete.

## Refs

- Tracking issue: [[91-v0-6-productization-cross-tool-adapters-live-proof-hooks]]
- Milestone: v0.6
- Tasks: **T-V06-008**, **T-V06-009**
- Plan: [`specs/version-0-6-plan/pr-plan-d-hook-packs.md`](https://github.com/Luis85/agentic-workflow/blob/feat/v06-hook-packs/specs/version-0-6-plan/pr-plan-d-hook-packs.md)

## Scope

Provide opt-in deterministic guardrails for worktree, branch, Markdown, secret, and risky-command checks. Advisory/dry-run by default; promotion to blocking requires maintainer ADR.

| Task | Owner role | Description |
|---|---|---|
| T-V06-008 | architect | Define hook pack contracts — scope, dry-run defaults, false-positive handling, disable paths, promotion criteria |
| T-V06-009 | dev | Implement advisory hook examples + docs |

## Spec references

- [requirements.md](https://github.com/Luis85/agentic-workflow/blob/develop/specs/version-0-6-plan/requirements.md) — REQ-V06-005, REQ-V06-006, REQ-V06-012
- [design.md](https://github.com/Luis85/agentic-workflow/blob/develop/specs/version-0-6-plan/design.md) — *Hook pack model*
- [spec.md](https://github.com/Luis85/agentic-workflow/blob/develop/specs/version-0-6-plan/spec.md) — SPEC-V06-004
- [tasks.md](https://github.com/Luis85/agentic-workflow/blob/develop/specs/version-0-6-plan/tasks.md) — T-V06-008, T-V06-009

## Requirements satisfied

- **REQ-V06-005** — Add opt-in hook packs (should)
- **REQ-V06-006** — Document hook safety + disable paths (must)
- **REQ-V06-012** — Keep v0.6 opt-in and reversible (must)
- **NFR-V06-003** — Hooks start opt-in and reversible
- **SPEC-V06-004** — Hook pack contract

## Test scenarios

| ID | Scenario | Expected |
|---|---|---|
| TEST-V06-005 | Maintainer enables hook packs advisory | Hooks report findings; no silent block |
| TEST-V06-006 | Hook false positive occurs | Docs explain disable / bypass / remediation |
| TEST-V06-012 | Default contributor runs verify after v0.6 | New hooks impose no mandatory opt-in behavior |

## Hook packs (per design.md)

| Pack | Trigger class | Initial behavior |
|---|---|---|
| Worktree guard | session start / pre-tool-use | Warn when editing outside `.worktrees/<slug>` for non-trivial work |
| Branch guard | pre-git operation | Warn or block direct commits/pushes to `main`/`develop` |
| Markdown guard | post-edit / stop | Targeted frontmatter, link, spec-state, product-page checks |
| Secret/risky guard | pre-tool-use | Warn on suspicious secrets, destructive commands, release/publish |
| Handoff context | session start | Surface current `workflow-state` + open clarifications |

## Files of interest

- New `docs/hooks.md`
- New `.claude/hooks/` (advisory examples)
- New `.claude/settings.example.json`
- `.claude/settings.json` — only if unavoidable (default contributor path must remain unchanged)
- `tools/automation-registry.yml` — if registering new automation

## Definition of Done

- [ ] T-V06-008 hook contracts landed
- [ ] T-V06-009 advisory example hooks for ≥3 packs
- [ ] Disable + bypass procedures documented per pack
- [ ] No mandatory opt-in change to default contributor path
- [ ] `npm run verify` green
- [ ] PR title matches `feat(v06): ...`

## CLAR resolution

None required.

## Coordination

- No file overlap with other Wave 1 PRs.
- T-V06-012 (positioning) cites hook guardrails after merge.

## Workflow refs

- [AGENTS.md](https://github.com/Luis85/agentic-workflow/blob/develop/AGENTS.md)
- [docs/specorator.md](https://github.com/Luis85/agentic-workflow/blob/develop/docs/specorator.md)
- [docs/verify-gate.md](https://github.com/Luis85/agentic-workflow/blob/develop/docs/verify-gate.md)
- [docs/branching.md](https://github.com/Luis85/agentic-workflow/blob/develop/docs/branching.md)
- [docs/worktrees.md](https://github.com/Luis85/agentic-workflow/blob/develop/docs/worktrees.md)
- [.claude/settings.json](https://github.com/Luis85/agentic-workflow/blob/develop/.claude/settings.json)
