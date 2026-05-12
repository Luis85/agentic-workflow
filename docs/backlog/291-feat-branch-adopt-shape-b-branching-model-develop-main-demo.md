---
number: 291
kind: pull-request
type: pull-request
type_locked: false
title: "feat(branch): adopt Shape B branching model — develop/main/demo (partial)"
aliases:
  - "feat(branch): adopt Shape B branching model — develop/main/demo (partial)"
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/291
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-05-03T22:11:15Z
updated_at: 2026-05-03T23:01:53Z
closed_at: 2026-05-03T23:01:51Z
comments_count: 0
events_count: 4
locked: false
feature_slug: null
stage: null
roadmap_status: cancelled
draft: false
merged: true
merged_at: 2026-05-03T23:01:51Z
merge_commit_sha: 47404db5575e9d26090740e9c6b8732ef642d856
base_ref: develop
head_ref: feat/shape-b-branching-stage5
review_count: 2
review_comments_count: 2
commit_count: 11
changed_files: 22
additions: 3883
deletions: 94
tags:
  - kind/pull-request
  - type/pull-request
  - status/cancelled
---

Source: https://github.com/Luis85/agentic-workflow/pull/291

Closes [[255-feat-branch-adopt-shape-b-branching-model-develop-main-demo]].

## Current branch context

- Base retargeted to `develop` on 2026-05-04 after Shape B became the repository default.
- Merged `origin/develop` into head branch `feat/shape-b-branching-stage5` and pushed `c301ff1` during this refresh.
- Observable repository state now has `develop` as default, with `main`, `develop`, and `demo` present.

## What this PR does

Implements all file changes for the Shape B branching adoption (ADR-0027). Spec and tasks are in `specs/shape-b-branching-adoption/`.

### Changes included
- `.claude/settings.json`: adds `demo` to push-deny list (7 new entries); removes `release/*` push-allow
- `.github/workflows/pages.yml`: flips Pages trigger from `main` to `demo` (`demo` now exists; confirm the Pages environment allow-list before merge)
- `.github/dependabot.yml`: adds `target-branch: develop` to both update blocks
- `AGENTS.md` + `CLAUDE.md`: name `develop` as integration branch (topic PRs target `develop`)
- `agents/operational/docs-review-bot/PROMPT.md`: `main` → `develop` reference
- `docs/branching.md`: activates Shape B; retains Shape A as adopter option; references ADR-0027
- `docs/worktrees.md`: cut-from example uses `origin/develop`
- `docs/adr/0027`: status `proposed` → `Accepted`; ADR index updated
- `docs/ci-automation.md` + `docs/security-ci.md`: anchor + prose follow-up

### Human / repo-admin checks before merging

Observed complete on 2026-05-04:

1. `develop` branch exists.
2. `demo` branch exists.
3. Repository default branch is `develop`.
4. Open PRs have been retargeted to `develop`.

Still confirm before merge:

1. GitHub Pages environment allow-list includes `demo`.
2. GitHub Ruleset covers `develop` + `demo` (see `specs/shape-b-branching-adoption/spec.md` IF-11 for the exact PATCH payload).

After this PR merges, the Pages workflow will deploy from `demo`, the deny list will protect all three branches, and `develop` remains the standard integration target.

### Verify gate

Latest local verification on `1f0dde6`:

- `npm ci` passed in `.worktrees/shape-b-stage5`.
- `npm run verify:changed` progressed through script typecheck/tests, automation registry, agents, links, ADR index, generated script docs, workflow docs, product page, frontmatter, Obsidian, and spec-state checks.
- Remaining failure: `check:traceability` reports 53 pre-existing traceability diagnostics in `specs/shape-b-branching-adoption/` (duplicate NFR/TEST IDs and missing traceability fields). This needs a dedicated traceability cleanup before [[291-feat-branch-adopt-shape-b-branching-model-develop-main-demo]] can be considered green.
