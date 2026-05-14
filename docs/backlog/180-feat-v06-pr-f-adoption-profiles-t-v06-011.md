---
number: 180
kind: pull-request
type: pull-request
type_locked: false
title: "feat: adoption profiles"
aliases:
  - "feat: adoption profiles"
  - "feat(v06): PR-F adoption profiles (T-V06-011)"
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/180
author: Luis85
labels:
  - roadmap:standalone-positioning
milestone: null
assignees: []
created_at: 2026-05-02T09:40:07Z
updated_at: 2026-05-13T22:25:58Z
closed_at: 2026-05-13T22:25:56Z
comments_count: 0
events_count: 2
locked: false
feature_slug: null
stage: null
roadmap_status: planned
draft: false
merged: true
merged_at: 2026-05-13T22:25:56Z
merge_commit_sha: 51acb6c53363ecba4d045af553c449ed2aeab757
base_ref: develop
head_ref: feat/v06-adoption-profiles
review_count: 0
review_comments_count: 0
commit_count: 6
changed_files: 1
additions: 89
deletions: 0
tags:
  - roadmap:standalone-positioning
  - kind/pull-request
  - type/pull-request
  - status/planned
---

Source: https://github.com/Luis85/agentic-workflow/pull/180

## Status — READY FOR PICKUP

- **Slice:** PR-F adoption profiles (v0.6)
- **Tracking issue:** [[91-v0-6-productization-cross-tool-adapters-live-proof-hooks]] · **Milestone:** v0.6
- **Tasks:** T-V06-011 (pm)
- **Plan file:** [`specs/version-0-6-plan/pr-plan-f-adoption-profiles.md`](https://github.com/Luis85/agentic-workflow/blob/feat/v06-adoption-profiles/specs/version-0-6-plan/pr-plan-f-adoption-profiles.md)
- **Scope-cut verdict (workflow-state.md):** Ships in v0.6 — lightweight persona routing to existing surfaces. No duplicate manuals.
- **CLARs:** none required.

## Scope

Five concise persona profiles. Each = short map to existing surfaces + the recommended product layer (0–2) + minimal install path for that persona. No duplicated method content.

## Tasks

| Task | Owner | Description |
|---|---|---|
| T-V06-011 | pm | Five persona profiles linking to existing docs |

## Profiles (per design.md)

| Profile | Layer | Minimal path |
|---|---|---|
| Solo builder | L1+2 (Claude Code) or L0 (other tools) | L2: plugin install + `specorator init`, run `orchestrate` for one feature. L0: clone, AGENTS.md, orchestrate manually. |
| Product team | L1+2 | Plugin install → Discovery → requirements → design → roadmap → review gates |
| Agency / client delivery | L1+2 | Plugin install → Sales → project manager track → lifecycle → QA review → release notes |
| Enterprise governance | L0+1 or L1+2 | Quality metrics, agentic security, hooks, ADRs, CI, release workflow |
| Brownfield migration | L0 or L1+2 | Project scaffolding → stock-taking → discovery → first tracer-bullet feature |

## Implementation outline (pickup order)

1. **Folder** — create `docs/adoption-profiles/` with `README.md` (folder index, `entry_point: true` frontmatter).
2. **Five profile files** — `solo-builder.md`, `product-team.md`, `agency-delivery.md`, `enterprise-governance.md`, `brownfield-migration.md`. Each ≤ 1 page, frontmatter, links to existing docs (Discovery, Sales, Project, Portfolio, Scaffolding, Stock-taking, Quality), specifies product layer + install path. **No duplicated manual content.**
3. **Root README** — add adoption-profiles link near *How to work here*.
4. **Cross-link** — `docs/specorator-product/product.md` references the profiles.
5. **Defer public-page link** to PR-H (positioning).
6. **Stage 7 logging** — append to `specs/version-0-6-plan/implementation-log.md`.

## Files of interest

- New `docs/adoption-profiles/README.md`
- New `docs/adoption-profiles/{solo-builder,product-team,agency-delivery,enterprise-governance,brownfield-migration}.md`
- `README.md` — add link
- `docs/specorator-product/product.md` — reference profiles
- `sites/...` — **defer to PR-H**

## Spec references

- [requirements.md](https://github.com/Luis85/agentic-workflow/blob/develop/specs/version-0-6-plan/requirements.md) — REQ-V06-009, NFR-V06-001
- [design.md](https://github.com/Luis85/agentic-workflow/blob/develop/specs/version-0-6-plan/design.md) — *Adoption profile model*
- [spec.md](https://github.com/Luis85/agentic-workflow/blob/develop/specs/version-0-6-plan/spec.md) — SPEC-V06-006
- [tasks.md](https://github.com/Luis85/agentic-workflow/blob/develop/specs/version-0-6-plan/tasks.md) — T-V06-011

## Test scenario

| ID | Scenario | Expected |
|---|---|---|
| TEST-V06-009 | Solo builder or enterprise evaluator chooses a profile | Profile routes to minimal, concrete starting path |

## Definition of Done

- [ ] All 5 profiles landed
- [ ] Each profile links to existing surfaces; no duplicated content
- [ ] Folder README has `entry_point: true` frontmatter
- [ ] Root README links the index
- [ ] Each profile names a product layer + install path
- [ ] Stage 7 entry in `implementation-log.md`
- [ ] `npm run verify` green
- [ ] PR title `feat(v06): ...`

## Coordination

- No file overlap with other Wave 1 PRs.
- `README.md` collision with PR-H (positioning, Wave 2). PR-F lands first; PR-H reuses the index link.
- T-V06-012 (positioning) links these profiles from public surfaces after merge.

## Workflow refs

- [AGENTS.md](https://github.com/Luis85/agentic-workflow/blob/develop/AGENTS.md)
- [docs/specorator.md](https://github.com/Luis85/agentic-workflow/blob/develop/docs/specorator.md)
- [docs/discovery-track.md](https://github.com/Luis85/agentic-workflow/blob/develop/docs/discovery-track.md)
- [docs/sales-cycle.md](https://github.com/Luis85/agentic-workflow/blob/develop/docs/sales-cycle.md)
- [docs/project-track.md](https://github.com/Luis85/agentic-workflow/blob/develop/docs/project-track.md)
- [docs/portfolio-track.md](https://github.com/Luis85/agentic-workflow/blob/develop/docs/portfolio-track.md)
- [docs/project-scaffolding-track.md](https://github.com/Luis85/agentic-workflow/blob/develop/docs/project-scaffolding-track.md)
- [docs/stock-taking-track.md](https://github.com/Luis85/agentic-workflow/blob/develop/docs/stock-taking-track.md)
- [docs/specorator-product/product.md](https://github.com/Luis85/agentic-workflow/blob/develop/docs/specorator-product/product.md)
