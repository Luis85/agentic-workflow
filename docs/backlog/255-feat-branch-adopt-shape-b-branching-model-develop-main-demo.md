---
number: 255
kind: issue
type: issue
type_locked: false
title: "feat(branch): adopt Shape B branching model (develop/main/demo)"
aliases:
  - "feat(branch): adopt Shape B branching model (develop/main/demo)"
state: closed
state_reason: COMPLETED
url: https://github.com/Luis85/agentic-workflow/issues/255
author: Luis85
labels:
  - enhancement
  - roadmap
  - P1
  - track:specorator-improvement
milestone: null
assignees: []
created_at: 2026-05-03T11:26:16Z
updated_at: 2026-05-03T23:01:52Z
closed_at: 2026-05-03T23:01:52Z
comments_count: 1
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
  - enhancement
  - roadmap
  - P1
  - track:specorator-improvement
  - kind/issue
  - type/issue
  - status/cancelled
---

Source: https://github.com/Luis85/agentic-workflow/issues/255

## Summary

Selectively adopt the [specorator](https://github.com/Luis85/specorator) branching model into the agentic-workflow template (Shape B topology). Stages 1–4 are complete and merged via PR [[256-docs-branch-add-shape-b-adoption-spec-adr-0027]]. This issue tracks implementation (Stages 5–11).

## Grill-resolved scope decisions

| Axis | Decision |
|---|---|
| Shape B (`develop`/`main`/`demo`) | **In** — supersede ADR-0020 |
| `release/vX.Y.Z` branch | **Drop** — `develop`→`main` PR is the promotion |
| Prefix rename `feat/` → `feature/` | **Out** — keep `feat/` |
| Squash merge default | **Out** — keep merge commits + parallel-PR rule |
| Tag scheme `vX.Y.Z` → `X.Y.Z` | **Deferred** — after [[233-fix-v05-1-ship-proper-github-release-for-v0-5-immutable]] closes |
| PR target flip → `develop` | **In** (bundled with Shape B) |
| Pages source flip → `demo` | **In** (bundled with Shape B) |

## Spec artifacts (on `main` via PR [[256-docs-branch-add-shape-b-adoption-spec-adr-0027]])

- [`specs/shape-b-branching-adoption/idea.md`](../../blob/main/specs/shape-b-branching-adoption/idea.md)
- [`specs/shape-b-branching-adoption/research.md`](../../blob/main/specs/shape-b-branching-adoption/research.md)
- [`specs/shape-b-branching-adoption/requirements.md`](../../blob/main/specs/shape-b-branching-adoption/requirements.md)
- [`specs/shape-b-branching-adoption/design.md`](../../blob/main/specs/shape-b-branching-adoption/design.md)
- [`docs/adr/0027-adopt-shape-b-branching-model.md`](../../blob/main/docs/adr/0027-adopt-shape-b-branching-model.md) — supersedes ADR-0020

## Architecture decisions (ADR-0027)

- **`demo` promotion**: manual `chore/promote-demo` PR per release (no CI auto-trigger — single-maintainer, avoids credential surface on protected branch)
- **Branch protection mechanism**: GitHub Rulesets (not legacy rules) — one ruleset covering `main`+`develop`+`demo`, available on free-tier public repos

## Implementation rollout sequence (Stages 5–11)

Ordered; each step non-destructive:

1. Pre-condition: verify `release/v0.5.0` absent on remote (`git ls-remote --heads origin release/v0.5.0`)
2. Create `develop` from `main` HEAD: `git push origin <main-SHA>:refs/heads/develop`
3. Create `demo` from `main` HEAD: `git push origin <main-SHA>:refs/heads/demo`
4. Update `.claude/settings.json` — add `demo` push-deny; remove `release/*` push-allow
5. Update `docs/branching.md` — Shape B active; Shape A retained as adopter option
6. Update `docs/worktrees.md`, `AGENTS.md`, `CLAUDE.md` — name `develop` as cut-from branch
7. Update `agents/operational/docs-review-bot/PROMPT.md` — 1-line `develop` reference fix
8. Update bot scheduler configs (review-bot, plan-recon-bot, dep-triage-bot, actions-bump-bot) — pass `develop` as integration-branch arg
9. Update GitHub Pages environment (Settings UI) — add `demo` to allow-list before workflow flip
10. Update `.github/workflows/pages.yml` — trigger on `demo` not `main`
11. Create GitHub Ruleset — one ruleset for `main`+`develop`+`demo`, restrict direct push, maintainer bypass
12. Verify gate (`npm run verify`) green on all changed files

## Requirements (15 must/should)

`REQ-BRANCH-001`–`REQ-BRANCH-015`. Full EARS clauses in `requirements.md`.

**Must:** 001 (PR target), 002 (`develop` deny), 003 (`demo` deny), 004 (pages.yml flip), 005 (`release/*` drop from docs), 006 (`develop` seed), 007 (branching.md Shape B active), 008 (docs-review-bot PROMPT), 009 (bot schedulers), 010 (ADR-0027), 014 (`demo` seed)

**Should:** 011 (`release/*` allow removed from settings), 012 (worktrees.md), 013 (`release/v0.5.0` cleanup), 015 (AGENTS.md + CLAUDE.md)

## NFRs

- NFR-BRANCH-001/002: non-destructive branch seeding (zero commits rewritten)
- NFR-BRANCH-003: all files consistent with Shape B on merge
- NFR-BRANCH-004: ADR-0020 `status: Superseded` in same PR as ADR-0027
- NFR-BRANCH-005: deny-list surface not shorter post-change
- NFR-BRANCH-006: Pages continuity — `demo` branch + GitHub Pages env allow-list updated before `pages.yml` flips

## Gates

- [x] [[233-fix-v05-1-ship-proper-github-release-for-v0-5-immutable]] (v0.5 immutable-release recovery) closed
- [x] Spec PR [[256-docs-branch-add-shape-b-adoption-spec-adr-0027]] (`docs/shape-b-branching-adoption`) merged
- [ ] `/spec:specify` run (spec.md + implementation-ready interfaces)
- [ ] `/spec:tasks` run (TDD-ordered task list)
- [ ] Implementation (Stages 7–11)
