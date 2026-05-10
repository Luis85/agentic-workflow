---
number: 180
kind: pull-request
type: pull-request
type_locked: false
title: "feat: adoption profiles"
aliases:
  - "feat: adoption profiles"
  - "feat(v06): PR-F adoption profiles (T-V06-011)"
state: open
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/180
author: Luis85
labels:
  - roadmap:standalone-positioning
milestone: null
assignees: []
created_at: 2026-05-02T09:40:07Z
updated_at: 2026-05-09T22:33:55Z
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

## Current branch context

- Base retargeted to `develop` on 2026-05-04 after Shape B became the repository default.
- Merged `origin/develop` into head branch `feat/v06-adoption-profiles` and pushed `8d3ac77` during this refresh.
- PR remains draft until its scope-specific CLAR and Definition of Done items are complete.

## Refs

- Tracking issue: [[91-v0-6-productization-cross-tool-adapters-live-proof-hooks]]
- Milestone: v0.6
- Tasks: **T-V06-011**
- Plan: [`specs/version-0-6-plan/pr-plan-f-adoption-profiles.md`](https://github.com/Luis85/agentic-workflow/blob/feat/v06-adoption-profiles/specs/version-0-6-plan/pr-plan-f-adoption-profiles.md)

## Scope

Map common users to the smallest useful Specorator surface. Profiles = short maps to existing surfaces, no duplicate manuals. Each profile specifies the recommended product layer (0–2) and install path for that persona.

| Task | Owner role | Description |
|---|---|---|
| T-V06-011 | pm | Five persona profiles linking to existing docs |

## Spec references

- [requirements.md](https://github.com/Luis85/agentic-workflow/blob/develop/specs/version-0-6-plan/requirements.md) — REQ-V06-009
- [design.md](https://github.com/Luis85/agentic-workflow/blob/develop/specs/version-0-6-plan/design.md) — *Adoption profile model*
- [spec.md](https://github.com/Luis85/agentic-workflow/blob/develop/specs/version-0-6-plan/spec.md) — SPEC-V06-006
- [tasks.md](https://github.com/Luis85/agentic-workflow/blob/develop/specs/version-0-6-plan/tasks.md) — T-V06-011

## Requirements satisfied

- **REQ-V06-009** — Add adoption profiles (should)
- **NFR-V06-001** — First-run adoption legible without reading the whole repo
- **SPEC-V06-006** — Adoption profiles

## Test scenario

| ID | Scenario | Expected |
|---|---|---|
| TEST-V06-009 | Solo builder or enterprise evaluator chooses a profile | Profile routes to a minimal, concrete starting path |

## Profiles (per design.md)

| Profile | Layer | Minimal path |
|---|---|---|
| Solo builder | Layer 1+2 (Claude Code) or Layer 0 (other tools) | Layer 2: install plugin + `specorator init`, run `orchestrate` for one feature. Layer 0: clone, AGENTS.md, orchestrate manually. |
| Product team | Layer 1+2 | Plugin install → Discovery → requirements → design → roadmap → review gates |
| Agency / client delivery | Layer 1+2 | Plugin install → Sales → project manager track → lifecycle → QA review → release notes |
| Enterprise governance | Layer 0+1 or Layer 1+2 | Quality metrics, agentic security, hooks, ADRs, CI, release workflow |
| Brownfield migration | Layer 0 or Layer 1+2 | Project scaffolding → stock-taking → discovery → first tracer-bullet feature |

## Files of interest

- New `docs/adoption-profiles/README.md` (folder entry_point)
- New `docs/adoption-profiles/{solo-builder,product-team,agency-delivery,enterprise-governance,brownfield-migration}.md`
- `README.md` — add adoption-profiles link near *How to work here*
- `sites/index.html` — defer to PR-H

## Definition of Done

- [ ] All 5 profiles landed
- [ ] Each profile links to existing surfaces; no duplicated content
- [ ] Folder README includes `entry_point: true` frontmatter
- [ ] Root README links the index
- [ ] `npm run verify` green
- [ ] PR title matches `feat(v06): ...`

## CLAR resolution

None required.

## Coordination

- No file overlap with other Wave 1 PRs.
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
