---
number: 178
kind: pull-request
type: pull-request
type_locked: false
title: "feat(hooks): opt-in advisory hook packs"
aliases:
  - "feat(hooks): opt-in advisory hook packs"
  - "feat: hook packs"
  - "feat(v06): PR-D hook packs (T-V06-008 + T-V06-009)"
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/178
author: Luis85
labels:
  - roadmap:hook-packs
milestone: null
assignees: []
created_at: 2026-05-02T09:37:57Z
updated_at: 2026-05-13T22:11:52Z
closed_at: 2026-05-13T22:08:11Z
comments_count: 0
events_count: 2
locked: false
feature_slug: null
stage: null
roadmap_status: planned
draft: false
merged: true
merged_at: 2026-05-13T22:08:11Z
merge_commit_sha: 44b7ae3ffadc869eb856e7b2664aa81ed8873311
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

## Status — DEFERRED TO v0.7

- **Slice:** PR-D hook packs
- **Tracking issue:** [[91-v0-6-productization-cross-tool-adapters-live-proof-hooks]] · **Milestone (revised):** v0.7
- **Tasks:** T-V06-008 (architect), T-V06-009 (dev)
- **Plan file:** [`specs/version-0-6-plan/pr-plan-d-hook-packs.md`](https://github.com/Luis85/agentic-workflow/blob/feat/v06-hook-packs/specs/version-0-6-plan/pr-plan-d-hook-packs.md)
- **Scope-cut verdict (workflow-state.md, 2026-05-02 [[195-chore-p2-v0-6-scope-cut-decision-protect-v1-0-timeline]]):** *PR-D hook packs slips to v0.7 because it is optional automation hardening and not required for v1.0 readiness.* PR stays open to stage v0.7 work. **Do not pick up for v0.6 release.** PR-H public positioning omits hook-pack claims until this lands. PR-I release readiness records this as a planned v0.7 follow-up.

## Why deferred

Opt-in advisory hooks — worktree / branch / Markdown / secrets / handoff — are valuable hardening but the default contributor path must stay unchanged. v0.6 is the productization + trust release; hook packs are pulled to v0.7 to avoid scope creep.

## Pickup gate

This PR re-opens for active work when:

1. v0.6 is shipped (release-notes.md merged for `version-0-6-plan`).
2. v0.7 milestone is opened and this PR is moved to it.
3. A v0.7 planning pass re-confirms scope and acceptance.

Until then, **keep draft, no implementation pushes**. Body refreshes / plan refinements only.

## Scope (when picked up for v0.7)

Provide opt-in deterministic guardrails. Advisory / dry-run by default; promotion to blocking requires maintainer ADR. Default contributor path unchanged.

## Tasks

| Task | Owner | Description |
|---|---|---|
| T-V06-008 | architect | Define hook pack contracts — scope, dry-run defaults, false-positive handling, disable paths, promotion criteria |
| T-V06-009 | dev | Implement advisory hook examples + docs |

## Hook packs (per design.md)

| Pack | Trigger class | Initial behavior |
|---|---|---|
| Worktree guard | session start / pre-tool-use | Warn when editing outside `.worktrees/<slug>` for non-trivial work |
| Branch guard | pre-git op | Warn / block direct commits / pushes to `main` / `develop` |
| Markdown guard | post-edit / stop | Targeted frontmatter, link, spec-state, product-page checks |
| Secret / risky guard | pre-tool-use | Warn on suspicious secrets, destructive commands, release / publish |
| Handoff context | session start | Surface current `workflow-state` + open clarifications |

## Implementation outline (when v0.7 unblocked)

1. **T-V06-008 — Hook contracts** (`docs/hooks.md`). Per pack: scope, dry-run default, false-positive handling, disable + bypass procedure, promotion-to-blocking criteria.
2. **T-V06-009 — Advisory examples** (`.claude/hooks/`). At least 3 packs implemented as advisory examples. New `.claude/settings.example.json` showing opt-in wiring. **Do not modify `.claude/settings.json`** for default contributors.
3. **Stage 7 logging** — append to `specs/version-0-6-plan/implementation-log.md` (or v0.7 plan if rehomed).

## Files of interest

- New `docs/hooks.md`
- New `.claude/hooks/` (advisory examples)
- New `.claude/settings.example.json`
- `tools/automation-registry.yml` — if registering automation

## Spec references

- [requirements.md](https://github.com/Luis85/agentic-workflow/blob/develop/specs/version-0-6-plan/requirements.md) — REQ-V06-005, REQ-V06-006, REQ-V06-012
- [design.md](https://github.com/Luis85/agentic-workflow/blob/develop/specs/version-0-6-plan/design.md) — *Hook pack model*
- [spec.md](https://github.com/Luis85/agentic-workflow/blob/develop/specs/version-0-6-plan/spec.md) — SPEC-V06-004
- [tasks.md](https://github.com/Luis85/agentic-workflow/blob/develop/specs/version-0-6-plan/tasks.md) — T-V06-008, T-V06-009

## Test scenarios

| ID | Scenario | Expected |
|---|---|---|
| TEST-V06-005 | Maintainer enables hook packs advisory | Hooks report findings; no silent block |
| TEST-V06-006 | Hook false positive | Docs explain disable / bypass / remediation |
| TEST-V06-012 | Default contributor runs verify after release | No mandatory opt-in behavior change |

## Definition of Done (v0.7)

- [ ] Moved to v0.7 milestone
- [ ] T-V06-008 hook contracts landed
- [ ] T-V06-009 advisory example hooks for ≥ 3 packs
- [ ] Disable + bypass procedures documented per pack
- [ ] No mandatory change to default contributor path
- [ ] Stage 7 entry in `implementation-log.md`
- [ ] `npm run verify` green
- [ ] PR title `feat(v07): ...` (rename on retarget)

## Coordination

- No file overlap with other Wave 1 PRs.
- T-V06-012 (positioning) **omits** hook-pack claims for v0.6.

## Workflow refs

- [AGENTS.md](https://github.com/Luis85/agentic-workflow/blob/develop/AGENTS.md)
- [docs/specorator.md](https://github.com/Luis85/agentic-workflow/blob/develop/docs/specorator.md)
- [docs/verify-gate.md](https://github.com/Luis85/agentic-workflow/blob/develop/docs/verify-gate.md)
- [docs/branching.md](https://github.com/Luis85/agentic-workflow/blob/develop/docs/branching.md)
- [docs/worktrees.md](https://github.com/Luis85/agentic-workflow/blob/develop/docs/worktrees.md)
- [.claude/settings.json](https://github.com/Luis85/agentic-workflow/blob/develop/.claude/settings.json)
