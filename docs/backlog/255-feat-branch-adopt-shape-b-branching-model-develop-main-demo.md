---
number: 255
kind: issue
type: issue
type_locked: false
title: "feat(branch): adopt Shape B branching model (develop/main/demo)"
aliases:
  - "feat(branch): adopt Shape B branching model (develop/main/demo)"
state: closed
state_reason: completed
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

# feat(branch): adopt Shape B branching model (develop/main/demo)

Source: https://github.com/Luis85/agentic-workflow/issues/255

## Body

## Summary

Selectively adopt the [specorator](https://github.com/Luis85/specorator) branching model into the agentic-workflow template (Shape B topology). Stages 1–4 are complete and merged via PR #256. This issue tracks implementation (Stages 5–11).

## Grill-resolved scope decisions

| Axis | Decision |
|---|---|
| Shape B (`develop`/`main`/`demo`) | **In** — supersede ADR-0020 |
| `release/vX.Y.Z` branch | **Drop** — `develop`→`main` PR is the promotion |
| Prefix rename `feat/` → `feature/` | **Out** — keep `feat/` |
| Squash merge default | **Out** — keep merge commits + parallel-PR rule |
| Tag scheme `vX.Y.Z` → `X.Y.Z` | **Deferred** — after #233 closes |
| PR target flip → `develop` | **In** (bundled with Shape B) |
| Pages source flip → `demo` | **In** (bundled with Shape B) |

## Spec artifacts (on `main` via PR #256)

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

- [x] #233 (v0.5 immutable-release recovery) closed
- [x] Spec PR #256 (`docs/shape-b-branching-adoption`) merged
- [ ] `/spec:specify` run (spec.md + implementation-ready interfaces)
- [ ] `/spec:tasks` run (TDD-ordered task list)
- [ ] Implementation (Stages 7–11)

## Comments

### Comment 4367347602

- Author: Luis85
- Created: 2026-05-03T22:37:47Z
- Updated: 2026-05-03T22:37:47Z
- URL: https://github.com/Luis85/agentic-workflow/issues/255#issuecomment-4367347602

Status refresh (2026-05-03):

- Repository default branch is now `develop`.
- Remote branches `main`, `develop`, and `demo` exist at `ea24ca8`.
- Open PRs have been retargeted to `develop`.
- Implementation PR is #291 against `develop`; it contains Stage 5-11 artifacts and file changes.
- #291 is currently blocked by CI: `Verify` failed on head `c301ff1`; other checks shown in the rollup are green.
- Human/admin confirmations still called out by #291 before merge: Pages environment allow-list includes `demo`, and the GitHub Ruleset covers `develop` + `demo`.

## Issue Events

```json
[
  {
    "id": 25113755607,
    "node_id": "CE_lADOSNUxQM8AAAABBJG0Xc8AAAAF2OV_1w",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25113755607",
    "actor": {
      "login": "Luis85",
      "id": 3923861,
      "node_id": "MDQ6VXNlcjM5MjM4NjE=",
      "avatar_url": "https://avatars.githubusercontent.com/u/3923861?v=4",
      "gravatar_id": "",
      "url": "https://api.github.com/users/Luis85",
      "html_url": "https://github.com/Luis85",
      "followers_url": "https://api.github.com/users/Luis85/followers",
      "following_url": "https://api.github.com/users/Luis85/following{/other_user}",
      "gists_url": "https://api.github.com/users/Luis85/gists{/gist_id}",
      "starred_url": "https://api.github.com/users/Luis85/starred{/owner}{/repo}",
      "subscriptions_url": "https://api.github.com/users/Luis85/subscriptions",
      "organizations_url": "https://api.github.com/users/Luis85/orgs",
      "repos_url": "https://api.github.com/users/Luis85/repos",
      "events_url": "https://api.github.com/users/Luis85/events{/privacy}",
      "received_events_url": "https://api.github.com/users/Luis85/received_events",
      "type": "User",
      "user_view_type": "public",
      "site_admin": false
    },
    "event": "closed",
    "commit_id": null,
    "commit_url": null,
    "created_at": "2026-05-03T23:01:53Z",
    "state_reason": null,
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/255",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/255/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/255/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/255/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/issues/255",
      "id": 4371625053,
      "node_id": "I_kwDOSNUxQM8AAAABBJG0XQ",
      "number": 255,
      "title": "feat(branch): adopt Shape B branching model (develop/main/demo)",
      "user": {
        "login": "Luis85",
        "id": 3923861,
        "node_id": "MDQ6VXNlcjM5MjM4NjE=",
        "avatar_url": "https://avatars.githubusercontent.com/u/3923861?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/Luis85",
        "html_url": "https://github.com/Luis85",
        "followers_url": "https://api.github.com/users/Luis85/followers",
        "following_url": "https://api.github.com/users/Luis85/following{/other_user}",
        "gists_url": "https://api.github.com/users/Luis85/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/Luis85/starred{/owner}{/repo}",
        "subscriptions_url": "https://api.github.com/users/Luis85/subscriptions",
        "organizations_url": "https://api.github.com/users/Luis85/orgs",
        "repos_url": "https://api.github.com/users/Luis85/repos",
        "events_url": "https://api.github.com/users/Luis85/events{/privacy}",
        "received_events_url": "https://api.github.com/users/Luis85/received_events",
        "type": "User",
        "user_view_type": "public",
        "site_admin": false
      },
      "labels": [
        {
          "id": 10796282344,
          "node_id": "LA_kwDOSNUxQM8AAAACg4Ix6A",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/enhancement",
          "name": "enhancement",
          "color": "a2eeef",
          "default": true,
          "description": "New feature or request"
        },
        {
          "id": 10832181916,
          "node_id": "LA_kwDOSNUxQM8AAAAChaX6nA",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap",
          "name": "roadmap",
          "color": "5319e7",
          "default": false,
          "description": "Roadmap epic / version-tracking issue"
        },
        {
          "id": 10845759248,
          "node_id": "LA_kwDOSNUxQM8AAAAChnUnEA",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/P1",
          "name": "P1",
          "color": "b60205",
          "default": false,
          "description": "Critical / blocks current release"
        },
        {
          "id": 10853948731,
          "node_id": "LA_kwDOSNUxQM8AAAAChvIdOw",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/track:specorator-improvement",
          "name": "track:specorator-improvement",
          "color": "0E8A16",
          "default": false,
          "description": "Improvement to the Specorator template itself"
        }
      ],
      "state": "closed",
      "locked": false,
      "assignees": [],
      "milestone": null,
      "comments": 1,
      "created_at": "2026-05-03T11:26:16Z",
      "updated_at": "2026-05-03T23:01:52Z",
      "closed_at": "2026-05-03T23:01:52Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "sub_issues_summary": {
        "total": 0,
        "completed": 0,
        "percent_completed": 0
      },
      "issue_dependencies_summary": {
        "blocked_by": 0,
        "total_blocked_by": 0,
        "blocking": 0,
        "total_blocking": 0
      },
      "body": "## Summary\n\nSelectively adopt the [specorator](https://github.com/Luis85/specorator) branching model into the agentic-workflow template (Shape B topology). Stages 1–4 are complete and merged via PR #256. This issue tracks implementation (Stages 5–11).\n\n## Grill-resolved scope decisions\n\n| Axis | Decision |\n|---|---|\n| Shape B (`develop`/`main`/`demo`) | **In** — supersede ADR-0020 |\n| `release/vX.Y.Z` branch | **Drop** — `develop`→`main` PR is the promotion |\n| Prefix rename `feat/` → `feature/` | **Out** — keep `feat/` |\n| Squash merge default | **Out** — keep merge commits + parallel-PR rule |\n| Tag scheme `vX.Y.Z` → `X.Y.Z` | **Deferred** — after #233 closes |\n| PR target flip → `develop` | **In** (bundled with Shape B) |\n| Pages source flip → `demo` | **In** (bundled with Shape B) |\n\n## Spec artifacts (on `main` via PR #256)\n\n- [`specs/shape-b-branching-adoption/idea.md`](../../blob/main/specs/shape-b-branching-adoption/idea.md)\n- [`specs/shape-b-branching-adoption/research.md`](../../blob/main/specs/shape-b-branching-adoption/research.md)\n- [`specs/shape-b-branching-adoption/requirements.md`](../../blob/main/specs/shape-b-branching-adoption/requirements.md)\n- [`specs/shape-b-branching-adoption/design.md`](../../blob/main/specs/shape-b-branching-adoption/design.md)\n- [`docs/adr/0027-adopt-shape-b-branching-model.md`](../../blob/main/docs/adr/0027-adopt-shape-b-branching-model.md) — supersedes ADR-0020\n\n## Architecture decisions (ADR-0027)\n\n- **`demo` promotion**: manual `chore/promote-demo` PR per release (no CI auto-trigger — single-maintainer, avoids credential surface on protected branch)\n- **Branch protection mechanism**: GitHub Rulesets (not legacy rules) — one ruleset covering `main`+`develop`+`demo`, available on free-tier public repos\n\n## Implementation rollout sequence (Stages 5–11)\n\nOrdered; each step non-destructive:\n\n1. Pre-condition: verify `release/v0.5.0` absent on remote (`git ls-remote --heads origin release/v0.5.0`)\n2. Create `develop` from `main` HEAD: `git push origin <main-SHA>:refs/heads/develop`\n3. Create `demo` from `main` HEAD: `git push origin <main-SHA>:refs/heads/demo`\n4. Update `.claude/settings.json` — add `demo` push-deny; remove `release/*` push-allow\n5. Update `docs/branching.md` — Shape B active; Shape A retained as adopter option\n6. Update `docs/worktrees.md`, `AGENTS.md`, `CLAUDE.md` — name `develop` as cut-from branch\n7. Update `agents/operational/docs-review-bot/PROMPT.md` — 1-line `develop` reference fix\n8. Update bot scheduler configs (review-bot, plan-recon-bot, dep-triage-bot, actions-bump-bot) — pass `develop` as integration-branch arg\n9. Update GitHub Pages environment (Settings UI) — add `demo` to allow-list before workflow flip\n10. Update `.github/workflows/pages.yml` — trigger on `demo` not `main`\n11. Create GitHub Ruleset — one ruleset for `main`+`develop`+`demo`, restrict direct push, maintainer bypass\n12. Verify gate (`npm run verify`) green on all changed files\n\n## Requirements (15 must/should)\n\n`REQ-BRANCH-001`–`REQ-BRANCH-015`. Full EARS clauses in `requirements.md`.\n\n**Must:** 001 (PR target), 002 (`develop` deny), 003 (`demo` deny), 004 (pages.yml flip), 005 (`release/*` drop from docs), 006 (`develop` seed), 007 (branching.md Shape B active), 008 (docs-review-bot PROMPT), 009 (bot schedulers), 010 (ADR-0027), 014 (`demo` seed)\n\n**Should:** 011 (`release/*` allow removed from settings), 012 (worktrees.md), 013 (`release/v0.5.0` cleanup), 015 (AGENTS.md + CLAUDE.md)\n\n## NFRs\n\n- NFR-BRANCH-001/002: non-destructive branch seeding (zero commits rewritten)\n- NFR-BRANCH-003: all files consistent with Shape B on merge\n- NFR-BRANCH-004: ADR-0020 `status: Superseded` in same PR as ADR-0027\n- NFR-BRANCH-005: deny-list surface not shorter post-change\n- NFR-BRANCH-006: Pages continuity — `demo` branch + GitHub Pages env allow-list updated before `pages.yml` flips\n\n## Gates\n\n- [x] #233 (v0.5 immutable-release recovery) closed\n- [x] Spec PR #256 (`docs/shape-b-branching-adoption`) merged\n- [ ] `/spec:specify` run (spec.md + implementation-ready interfaces)\n- [ ] `/spec:tasks` run (TDD-ordered task list)\n- [ ] Implementation (Stages 7–11)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/255/reactions",
        "total_count": 0,
        "+1": 0,
        "-1": 0,
        "laugh": 0,
        "hooray": 0,
        "confused": 0,
        "heart": 0,
        "rocket": 0,
        "eyes": 0
      },
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/255/timeline",
      "performed_via_github_app": null,
      "state_reason": "completed",
      "pinned_comment": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25113521103,
    "node_id": "LE_lADOSNUxQM8AAAABBJG0Xc8AAAAF2OHrzw",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25113521103",
    "actor": {
      "login": "Luis85",
      "id": 3923861,
      "node_id": "MDQ6VXNlcjM5MjM4NjE=",
      "avatar_url": "https://avatars.githubusercontent.com/u/3923861?v=4",
      "gravatar_id": "",
      "url": "https://api.github.com/users/Luis85",
      "html_url": "https://github.com/Luis85",
      "followers_url": "https://api.github.com/users/Luis85/followers",
      "following_url": "https://api.github.com/users/Luis85/following{/other_user}",
      "gists_url": "https://api.github.com/users/Luis85/gists{/gist_id}",
      "starred_url": "https://api.github.com/users/Luis85/starred{/owner}{/repo}",
      "subscriptions_url": "https://api.github.com/users/Luis85/subscriptions",
      "organizations_url": "https://api.github.com/users/Luis85/orgs",
      "repos_url": "https://api.github.com/users/Luis85/repos",
      "events_url": "https://api.github.com/users/Luis85/events{/privacy}",
      "received_events_url": "https://api.github.com/users/Luis85/received_events",
      "type": "User",
      "user_view_type": "public",
      "site_admin": false
    },
    "event": "labeled",
    "commit_id": null,
    "commit_url": null,
    "created_at": "2026-05-03T22:37:26Z",
    "label": {
      "name": "track:specorator-improvement",
      "color": "0E8A16"
    },
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/255",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/255/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/255/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/255/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/issues/255",
      "id": 4371625053,
      "node_id": "I_kwDOSNUxQM8AAAABBJG0XQ",
      "number": 255,
      "title": "feat(branch): adopt Shape B branching model (develop/main/demo)",
      "user": {
        "login": "Luis85",
        "id": 3923861,
        "node_id": "MDQ6VXNlcjM5MjM4NjE=",
        "avatar_url": "https://avatars.githubusercontent.com/u/3923861?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/Luis85",
        "html_url": "https://github.com/Luis85",
        "followers_url": "https://api.github.com/users/Luis85/followers",
        "following_url": "https://api.github.com/users/Luis85/following{/other_user}",
        "gists_url": "https://api.github.com/users/Luis85/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/Luis85/starred{/owner}{/repo}",
        "subscriptions_url": "https://api.github.com/users/Luis85/subscriptions",
        "organizations_url": "https://api.github.com/users/Luis85/orgs",
        "repos_url": "https://api.github.com/users/Luis85/repos",
        "events_url": "https://api.github.com/users/Luis85/events{/privacy}",
        "received_events_url": "https://api.github.com/users/Luis85/received_events",
        "type": "User",
        "user_view_type": "public",
        "site_admin": false
      },
      "labels": [
        {
          "id": 10796282344,
          "node_id": "LA_kwDOSNUxQM8AAAACg4Ix6A",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/enhancement",
          "name": "enhancement",
          "color": "a2eeef",
          "default": true,
          "description": "New feature or request"
        },
        {
          "id": 10832181916,
          "node_id": "LA_kwDOSNUxQM8AAAAChaX6nA",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap",
          "name": "roadmap",
          "color": "5319e7",
          "default": false,
          "description": "Roadmap epic / version-tracking issue"
        },
        {
          "id": 10845759248,
          "node_id": "LA_kwDOSNUxQM8AAAAChnUnEA",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/P1",
          "name": "P1",
          "color": "b60205",
          "default": false,
          "description": "Critical / blocks current release"
        },
        {
          "id": 10853948731,
          "node_id": "LA_kwDOSNUxQM8AAAAChvIdOw",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/track:specorator-improvement",
          "name": "track:specorator-improvement",
          "color": "0E8A16",
          "default": false,
          "description": "Improvement to the Specorator template itself"
        }
      ],
      "state": "closed",
      "locked": false,
      "assignees": [],
      "milestone": null,
      "comments": 1,
      "created_at": "2026-05-03T11:26:16Z",
      "updated_at": "2026-05-03T23:01:52Z",
      "closed_at": "2026-05-03T23:01:52Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "sub_issues_summary": {
        "total": 0,
        "completed": 0,
        "percent_completed": 0
      },
      "issue_dependencies_summary": {
        "blocked_by": 0,
        "total_blocked_by": 0,
        "blocking": 0,
        "total_blocking": 0
      },
      "body": "## Summary\n\nSelectively adopt the [specorator](https://github.com/Luis85/specorator) branching model into the agentic-workflow template (Shape B topology). Stages 1–4 are complete and merged via PR #256. This issue tracks implementation (Stages 5–11).\n\n## Grill-resolved scope decisions\n\n| Axis | Decision |\n|---|---|\n| Shape B (`develop`/`main`/`demo`) | **In** — supersede ADR-0020 |\n| `release/vX.Y.Z` branch | **Drop** — `develop`→`main` PR is the promotion |\n| Prefix rename `feat/` → `feature/` | **Out** — keep `feat/` |\n| Squash merge default | **Out** — keep merge commits + parallel-PR rule |\n| Tag scheme `vX.Y.Z` → `X.Y.Z` | **Deferred** — after #233 closes |\n| PR target flip → `develop` | **In** (bundled with Shape B) |\n| Pages source flip → `demo` | **In** (bundled with Shape B) |\n\n## Spec artifacts (on `main` via PR #256)\n\n- [`specs/shape-b-branching-adoption/idea.md`](../../blob/main/specs/shape-b-branching-adoption/idea.md)\n- [`specs/shape-b-branching-adoption/research.md`](../../blob/main/specs/shape-b-branching-adoption/research.md)\n- [`specs/shape-b-branching-adoption/requirements.md`](../../blob/main/specs/shape-b-branching-adoption/requirements.md)\n- [`specs/shape-b-branching-adoption/design.md`](../../blob/main/specs/shape-b-branching-adoption/design.md)\n- [`docs/adr/0027-adopt-shape-b-branching-model.md`](../../blob/main/docs/adr/0027-adopt-shape-b-branching-model.md) — supersedes ADR-0020\n\n## Architecture decisions (ADR-0027)\n\n- **`demo` promotion**: manual `chore/promote-demo` PR per release (no CI auto-trigger — single-maintainer, avoids credential surface on protected branch)\n- **Branch protection mechanism**: GitHub Rulesets (not legacy rules) — one ruleset covering `main`+`develop`+`demo`, available on free-tier public repos\n\n## Implementation rollout sequence (Stages 5–11)\n\nOrdered; each step non-destructive:\n\n1. Pre-condition: verify `release/v0.5.0` absent on remote (`git ls-remote --heads origin release/v0.5.0`)\n2. Create `develop` from `main` HEAD: `git push origin <main-SHA>:refs/heads/develop`\n3. Create `demo` from `main` HEAD: `git push origin <main-SHA>:refs/heads/demo`\n4. Update `.claude/settings.json` — add `demo` push-deny; remove `release/*` push-allow\n5. Update `docs/branching.md` — Shape B active; Shape A retained as adopter option\n6. Update `docs/worktrees.md`, `AGENTS.md`, `CLAUDE.md` — name `develop` as cut-from branch\n7. Update `agents/operational/docs-review-bot/PROMPT.md` — 1-line `develop` reference fix\n8. Update bot scheduler configs (review-bot, plan-recon-bot, dep-triage-bot, actions-bump-bot) — pass `develop` as integration-branch arg\n9. Update GitHub Pages environment (Settings UI) — add `demo` to allow-list before workflow flip\n10. Update `.github/workflows/pages.yml` — trigger on `demo` not `main`\n11. Create GitHub Ruleset — one ruleset for `main`+`develop`+`demo`, restrict direct push, maintainer bypass\n12. Verify gate (`npm run verify`) green on all changed files\n\n## Requirements (15 must/should)\n\n`REQ-BRANCH-001`–`REQ-BRANCH-015`. Full EARS clauses in `requirements.md`.\n\n**Must:** 001 (PR target), 002 (`develop` deny), 003 (`demo` deny), 004 (pages.yml flip), 005 (`release/*` drop from docs), 006 (`develop` seed), 007 (branching.md Shape B active), 008 (docs-review-bot PROMPT), 009 (bot schedulers), 010 (ADR-0027), 014 (`demo` seed)\n\n**Should:** 011 (`release/*` allow removed from settings), 012 (worktrees.md), 013 (`release/v0.5.0` cleanup), 015 (AGENTS.md + CLAUDE.md)\n\n## NFRs\n\n- NFR-BRANCH-001/002: non-destructive branch seeding (zero commits rewritten)\n- NFR-BRANCH-003: all files consistent with Shape B on merge\n- NFR-BRANCH-004: ADR-0020 `status: Superseded` in same PR as ADR-0027\n- NFR-BRANCH-005: deny-list surface not shorter post-change\n- NFR-BRANCH-006: Pages continuity — `demo` branch + GitHub Pages env allow-list updated before `pages.yml` flips\n\n## Gates\n\n- [x] #233 (v0.5 immutable-release recovery) closed\n- [x] Spec PR #256 (`docs/shape-b-branching-adoption`) merged\n- [ ] `/spec:specify` run (spec.md + implementation-ready interfaces)\n- [ ] `/spec:tasks` run (TDD-ordered task list)\n- [ ] Implementation (Stages 7–11)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/255/reactions",
        "total_count": 0,
        "+1": 0,
        "-1": 0,
        "laugh": 0,
        "hooray": 0,
        "confused": 0,
        "heart": 0,
        "rocket": 0,
        "eyes": 0
      },
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/255/timeline",
      "performed_via_github_app": null,
      "state_reason": "completed",
      "pinned_comment": null
    },
    "performed_via_github_app": {
      "id": 1144995,
      "client_id": "Iv23liVemv8A9if9v0F2",
      "slug": "chatgpt-codex-connector",
      "node_id": "A_kwHOAOQ6Gs4AEXij",
      "owner": {
        "login": "openai",
        "id": 14957082,
        "node_id": "MDEyOk9yZ2FuaXphdGlvbjE0OTU3MDgy",
        "avatar_url": "https://avatars.githubusercontent.com/u/14957082?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/openai",
        "html_url": "https://github.com/openai",
        "followers_url": "https://api.github.com/users/openai/followers",
        "following_url": "https://api.github.com/users/openai/following{/other_user}",
        "gists_url": "https://api.github.com/users/openai/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/openai/starred{/owner}{/repo}",
        "subscriptions_url": "https://api.github.com/users/openai/subscriptions",
        "organizations_url": "https://api.github.com/users/openai/orgs",
        "repos_url": "https://api.github.com/users/openai/repos",
        "events_url": "https://api.github.com/users/openai/events{/privacy}",
        "received_events_url": "https://api.github.com/users/openai/received_events",
        "type": "Organization",
        "user_view_type": "public",
        "site_admin": false
      },
      "name": "ChatGPT Codex Connector",
      "description": "Bring ChatGPT and Codex to your GitHub repositories.",
      "external_url": "https://www.chatgpt.com",
      "html_url": "https://github.com/apps/chatgpt-codex-connector",
      "created_at": "2025-02-14T01:37:05Z",
      "updated_at": "2026-04-20T16:37:15Z",
      "permissions": {
        "actions": "write",
        "checks": "read",
        "contents": "write",
        "emails": "read",
        "issues": "write",
        "metadata": "read",
        "pull_requests": "write",
        "statuses": "read",
        "workflows": "write"
      },
      "events": [
        "check_run",
        "check_suite",
        "commit_comment",
        "issues",
        "issue_comment",
        "pull_request",
        "pull_request_review",
        "pull_request_review_comment",
        "pull_request_review_thread",
        "repository",
        "status",
        "sub_issues"
      ]
    }
  },
  {
    "id": 25113521098,
    "node_id": "LE_lADOSNUxQM8AAAABBJG0Xc8AAAAF2OHryg",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25113521098",
    "actor": {
      "login": "Luis85",
      "id": 3923861,
      "node_id": "MDQ6VXNlcjM5MjM4NjE=",
      "avatar_url": "https://avatars.githubusercontent.com/u/3923861?v=4",
      "gravatar_id": "",
      "url": "https://api.github.com/users/Luis85",
      "html_url": "https://github.com/Luis85",
      "followers_url": "https://api.github.com/users/Luis85/followers",
      "following_url": "https://api.github.com/users/Luis85/following{/other_user}",
      "gists_url": "https://api.github.com/users/Luis85/gists{/gist_id}",
      "starred_url": "https://api.github.com/users/Luis85/starred{/owner}{/repo}",
      "subscriptions_url": "https://api.github.com/users/Luis85/subscriptions",
      "organizations_url": "https://api.github.com/users/Luis85/orgs",
      "repos_url": "https://api.github.com/users/Luis85/repos",
      "events_url": "https://api.github.com/users/Luis85/events{/privacy}",
      "received_events_url": "https://api.github.com/users/Luis85/received_events",
      "type": "User",
      "user_view_type": "public",
      "site_admin": false
    },
    "event": "labeled",
    "commit_id": null,
    "commit_url": null,
    "created_at": "2026-05-03T22:37:26Z",
    "label": {
      "name": "roadmap",
      "color": "5319e7"
    },
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/255",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/255/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/255/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/255/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/issues/255",
      "id": 4371625053,
      "node_id": "I_kwDOSNUxQM8AAAABBJG0XQ",
      "number": 255,
      "title": "feat(branch): adopt Shape B branching model (develop/main/demo)",
      "user": {
        "login": "Luis85",
        "id": 3923861,
        "node_id": "MDQ6VXNlcjM5MjM4NjE=",
        "avatar_url": "https://avatars.githubusercontent.com/u/3923861?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/Luis85",
        "html_url": "https://github.com/Luis85",
        "followers_url": "https://api.github.com/users/Luis85/followers",
        "following_url": "https://api.github.com/users/Luis85/following{/other_user}",
        "gists_url": "https://api.github.com/users/Luis85/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/Luis85/starred{/owner}{/repo}",
        "subscriptions_url": "https://api.github.com/users/Luis85/subscriptions",
        "organizations_url": "https://api.github.com/users/Luis85/orgs",
        "repos_url": "https://api.github.com/users/Luis85/repos",
        "events_url": "https://api.github.com/users/Luis85/events{/privacy}",
        "received_events_url": "https://api.github.com/users/Luis85/received_events",
        "type": "User",
        "user_view_type": "public",
        "site_admin": false
      },
      "labels": [
        {
          "id": 10796282344,
          "node_id": "LA_kwDOSNUxQM8AAAACg4Ix6A",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/enhancement",
          "name": "enhancement",
          "color": "a2eeef",
          "default": true,
          "description": "New feature or request"
        },
        {
          "id": 10832181916,
          "node_id": "LA_kwDOSNUxQM8AAAAChaX6nA",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap",
          "name": "roadmap",
          "color": "5319e7",
          "default": false,
          "description": "Roadmap epic / version-tracking issue"
        },
        {
          "id": 10845759248,
          "node_id": "LA_kwDOSNUxQM8AAAAChnUnEA",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/P1",
          "name": "P1",
          "color": "b60205",
          "default": false,
          "description": "Critical / blocks current release"
        },
        {
          "id": 10853948731,
          "node_id": "LA_kwDOSNUxQM8AAAAChvIdOw",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/track:specorator-improvement",
          "name": "track:specorator-improvement",
          "color": "0E8A16",
          "default": false,
          "description": "Improvement to the Specorator template itself"
        }
      ],
      "state": "closed",
      "locked": false,
      "assignees": [],
      "milestone": null,
      "comments": 1,
      "created_at": "2026-05-03T11:26:16Z",
      "updated_at": "2026-05-03T23:01:52Z",
      "closed_at": "2026-05-03T23:01:52Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "sub_issues_summary": {
        "total": 0,
        "completed": 0,
        "percent_completed": 0
      },
      "issue_dependencies_summary": {
        "blocked_by": 0,
        "total_blocked_by": 0,
        "blocking": 0,
        "total_blocking": 0
      },
      "body": "## Summary\n\nSelectively adopt the [specorator](https://github.com/Luis85/specorator) branching model into the agentic-workflow template (Shape B topology). Stages 1–4 are complete and merged via PR #256. This issue tracks implementation (Stages 5–11).\n\n## Grill-resolved scope decisions\n\n| Axis | Decision |\n|---|---|\n| Shape B (`develop`/`main`/`demo`) | **In** — supersede ADR-0020 |\n| `release/vX.Y.Z` branch | **Drop** — `develop`→`main` PR is the promotion |\n| Prefix rename `feat/` → `feature/` | **Out** — keep `feat/` |\n| Squash merge default | **Out** — keep merge commits + parallel-PR rule |\n| Tag scheme `vX.Y.Z` → `X.Y.Z` | **Deferred** — after #233 closes |\n| PR target flip → `develop` | **In** (bundled with Shape B) |\n| Pages source flip → `demo` | **In** (bundled with Shape B) |\n\n## Spec artifacts (on `main` via PR #256)\n\n- [`specs/shape-b-branching-adoption/idea.md`](../../blob/main/specs/shape-b-branching-adoption/idea.md)\n- [`specs/shape-b-branching-adoption/research.md`](../../blob/main/specs/shape-b-branching-adoption/research.md)\n- [`specs/shape-b-branching-adoption/requirements.md`](../../blob/main/specs/shape-b-branching-adoption/requirements.md)\n- [`specs/shape-b-branching-adoption/design.md`](../../blob/main/specs/shape-b-branching-adoption/design.md)\n- [`docs/adr/0027-adopt-shape-b-branching-model.md`](../../blob/main/docs/adr/0027-adopt-shape-b-branching-model.md) — supersedes ADR-0020\n\n## Architecture decisions (ADR-0027)\n\n- **`demo` promotion**: manual `chore/promote-demo` PR per release (no CI auto-trigger — single-maintainer, avoids credential surface on protected branch)\n- **Branch protection mechanism**: GitHub Rulesets (not legacy rules) — one ruleset covering `main`+`develop`+`demo`, available on free-tier public repos\n\n## Implementation rollout sequence (Stages 5–11)\n\nOrdered; each step non-destructive:\n\n1. Pre-condition: verify `release/v0.5.0` absent on remote (`git ls-remote --heads origin release/v0.5.0`)\n2. Create `develop` from `main` HEAD: `git push origin <main-SHA>:refs/heads/develop`\n3. Create `demo` from `main` HEAD: `git push origin <main-SHA>:refs/heads/demo`\n4. Update `.claude/settings.json` — add `demo` push-deny; remove `release/*` push-allow\n5. Update `docs/branching.md` — Shape B active; Shape A retained as adopter option\n6. Update `docs/worktrees.md`, `AGENTS.md`, `CLAUDE.md` — name `develop` as cut-from branch\n7. Update `agents/operational/docs-review-bot/PROMPT.md` — 1-line `develop` reference fix\n8. Update bot scheduler configs (review-bot, plan-recon-bot, dep-triage-bot, actions-bump-bot) — pass `develop` as integration-branch arg\n9. Update GitHub Pages environment (Settings UI) — add `demo` to allow-list before workflow flip\n10. Update `.github/workflows/pages.yml` — trigger on `demo` not `main`\n11. Create GitHub Ruleset — one ruleset for `main`+`develop`+`demo`, restrict direct push, maintainer bypass\n12. Verify gate (`npm run verify`) green on all changed files\n\n## Requirements (15 must/should)\n\n`REQ-BRANCH-001`–`REQ-BRANCH-015`. Full EARS clauses in `requirements.md`.\n\n**Must:** 001 (PR target), 002 (`develop` deny), 003 (`demo` deny), 004 (pages.yml flip), 005 (`release/*` drop from docs), 006 (`develop` seed), 007 (branching.md Shape B active), 008 (docs-review-bot PROMPT), 009 (bot schedulers), 010 (ADR-0027), 014 (`demo` seed)\n\n**Should:** 011 (`release/*` allow removed from settings), 012 (worktrees.md), 013 (`release/v0.5.0` cleanup), 015 (AGENTS.md + CLAUDE.md)\n\n## NFRs\n\n- NFR-BRANCH-001/002: non-destructive branch seeding (zero commits rewritten)\n- NFR-BRANCH-003: all files consistent with Shape B on merge\n- NFR-BRANCH-004: ADR-0020 `status: Superseded` in same PR as ADR-0027\n- NFR-BRANCH-005: deny-list surface not shorter post-change\n- NFR-BRANCH-006: Pages continuity — `demo` branch + GitHub Pages env allow-list updated before `pages.yml` flips\n\n## Gates\n\n- [x] #233 (v0.5 immutable-release recovery) closed\n- [x] Spec PR #256 (`docs/shape-b-branching-adoption`) merged\n- [ ] `/spec:specify` run (spec.md + implementation-ready interfaces)\n- [ ] `/spec:tasks` run (TDD-ordered task list)\n- [ ] Implementation (Stages 7–11)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/255/reactions",
        "total_count": 0,
        "+1": 0,
        "-1": 0,
        "laugh": 0,
        "hooray": 0,
        "confused": 0,
        "heart": 0,
        "rocket": 0,
        "eyes": 0
      },
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/255/timeline",
      "performed_via_github_app": null,
      "state_reason": "completed",
      "pinned_comment": null
    },
    "performed_via_github_app": {
      "id": 1144995,
      "client_id": "Iv23liVemv8A9if9v0F2",
      "slug": "chatgpt-codex-connector",
      "node_id": "A_kwHOAOQ6Gs4AEXij",
      "owner": {
        "login": "openai",
        "id": 14957082,
        "node_id": "MDEyOk9yZ2FuaXphdGlvbjE0OTU3MDgy",
        "avatar_url": "https://avatars.githubusercontent.com/u/14957082?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/openai",
        "html_url": "https://github.com/openai",
        "followers_url": "https://api.github.com/users/openai/followers",
        "following_url": "https://api.github.com/users/openai/following{/other_user}",
        "gists_url": "https://api.github.com/users/openai/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/openai/starred{/owner}{/repo}",
        "subscriptions_url": "https://api.github.com/users/openai/subscriptions",
        "organizations_url": "https://api.github.com/users/openai/orgs",
        "repos_url": "https://api.github.com/users/openai/repos",
        "events_url": "https://api.github.com/users/openai/events{/privacy}",
        "received_events_url": "https://api.github.com/users/openai/received_events",
        "type": "Organization",
        "user_view_type": "public",
        "site_admin": false
      },
      "name": "ChatGPT Codex Connector",
      "description": "Bring ChatGPT and Codex to your GitHub repositories.",
      "external_url": "https://www.chatgpt.com",
      "html_url": "https://github.com/apps/chatgpt-codex-connector",
      "created_at": "2025-02-14T01:37:05Z",
      "updated_at": "2026-04-20T16:37:15Z",
      "permissions": {
        "actions": "write",
        "checks": "read",
        "contents": "write",
        "emails": "read",
        "issues": "write",
        "metadata": "read",
        "pull_requests": "write",
        "statuses": "read",
        "workflows": "write"
      },
      "events": [
        "check_run",
        "check_suite",
        "commit_comment",
        "issues",
        "issue_comment",
        "pull_request",
        "pull_request_review",
        "pull_request_review_comment",
        "pull_request_review_thread",
        "repository",
        "status",
        "sub_issues"
      ]
    }
  },
  {
    "id": 25113521091,
    "node_id": "LE_lADOSNUxQM8AAAABBJG0Xc8AAAAF2OHrww",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25113521091",
    "actor": {
      "login": "Luis85",
      "id": 3923861,
      "node_id": "MDQ6VXNlcjM5MjM4NjE=",
      "avatar_url": "https://avatars.githubusercontent.com/u/3923861?v=4",
      "gravatar_id": "",
      "url": "https://api.github.com/users/Luis85",
      "html_url": "https://github.com/Luis85",
      "followers_url": "https://api.github.com/users/Luis85/followers",
      "following_url": "https://api.github.com/users/Luis85/following{/other_user}",
      "gists_url": "https://api.github.com/users/Luis85/gists{/gist_id}",
      "starred_url": "https://api.github.com/users/Luis85/starred{/owner}{/repo}",
      "subscriptions_url": "https://api.github.com/users/Luis85/subscriptions",
      "organizations_url": "https://api.github.com/users/Luis85/orgs",
      "repos_url": "https://api.github.com/users/Luis85/repos",
      "events_url": "https://api.github.com/users/Luis85/events{/privacy}",
      "received_events_url": "https://api.github.com/users/Luis85/received_events",
      "type": "User",
      "user_view_type": "public",
      "site_admin": false
    },
    "event": "labeled",
    "commit_id": null,
    "commit_url": null,
    "created_at": "2026-05-03T22:37:26Z",
    "label": {
      "name": "P1",
      "color": "b60205"
    },
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/255",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/255/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/255/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/255/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/issues/255",
      "id": 4371625053,
      "node_id": "I_kwDOSNUxQM8AAAABBJG0XQ",
      "number": 255,
      "title": "feat(branch): adopt Shape B branching model (develop/main/demo)",
      "user": {
        "login": "Luis85",
        "id": 3923861,
        "node_id": "MDQ6VXNlcjM5MjM4NjE=",
        "avatar_url": "https://avatars.githubusercontent.com/u/3923861?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/Luis85",
        "html_url": "https://github.com/Luis85",
        "followers_url": "https://api.github.com/users/Luis85/followers",
        "following_url": "https://api.github.com/users/Luis85/following{/other_user}",
        "gists_url": "https://api.github.com/users/Luis85/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/Luis85/starred{/owner}{/repo}",
        "subscriptions_url": "https://api.github.com/users/Luis85/subscriptions",
        "organizations_url": "https://api.github.com/users/Luis85/orgs",
        "repos_url": "https://api.github.com/users/Luis85/repos",
        "events_url": "https://api.github.com/users/Luis85/events{/privacy}",
        "received_events_url": "https://api.github.com/users/Luis85/received_events",
        "type": "User",
        "user_view_type": "public",
        "site_admin": false
      },
      "labels": [
        {
          "id": 10796282344,
          "node_id": "LA_kwDOSNUxQM8AAAACg4Ix6A",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/enhancement",
          "name": "enhancement",
          "color": "a2eeef",
          "default": true,
          "description": "New feature or request"
        },
        {
          "id": 10832181916,
          "node_id": "LA_kwDOSNUxQM8AAAAChaX6nA",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap",
          "name": "roadmap",
          "color": "5319e7",
          "default": false,
          "description": "Roadmap epic / version-tracking issue"
        },
        {
          "id": 10845759248,
          "node_id": "LA_kwDOSNUxQM8AAAAChnUnEA",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/P1",
          "name": "P1",
          "color": "b60205",
          "default": false,
          "description": "Critical / blocks current release"
        },
        {
          "id": 10853948731,
          "node_id": "LA_kwDOSNUxQM8AAAAChvIdOw",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/track:specorator-improvement",
          "name": "track:specorator-improvement",
          "color": "0E8A16",
          "default": false,
          "description": "Improvement to the Specorator template itself"
        }
      ],
      "state": "closed",
      "locked": false,
      "assignees": [],
      "milestone": null,
      "comments": 1,
      "created_at": "2026-05-03T11:26:16Z",
      "updated_at": "2026-05-03T23:01:52Z",
      "closed_at": "2026-05-03T23:01:52Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "sub_issues_summary": {
        "total": 0,
        "completed": 0,
        "percent_completed": 0
      },
      "issue_dependencies_summary": {
        "blocked_by": 0,
        "total_blocked_by": 0,
        "blocking": 0,
        "total_blocking": 0
      },
      "body": "## Summary\n\nSelectively adopt the [specorator](https://github.com/Luis85/specorator) branching model into the agentic-workflow template (Shape B topology). Stages 1–4 are complete and merged via PR #256. This issue tracks implementation (Stages 5–11).\n\n## Grill-resolved scope decisions\n\n| Axis | Decision |\n|---|---|\n| Shape B (`develop`/`main`/`demo`) | **In** — supersede ADR-0020 |\n| `release/vX.Y.Z` branch | **Drop** — `develop`→`main` PR is the promotion |\n| Prefix rename `feat/` → `feature/` | **Out** — keep `feat/` |\n| Squash merge default | **Out** — keep merge commits + parallel-PR rule |\n| Tag scheme `vX.Y.Z` → `X.Y.Z` | **Deferred** — after #233 closes |\n| PR target flip → `develop` | **In** (bundled with Shape B) |\n| Pages source flip → `demo` | **In** (bundled with Shape B) |\n\n## Spec artifacts (on `main` via PR #256)\n\n- [`specs/shape-b-branching-adoption/idea.md`](../../blob/main/specs/shape-b-branching-adoption/idea.md)\n- [`specs/shape-b-branching-adoption/research.md`](../../blob/main/specs/shape-b-branching-adoption/research.md)\n- [`specs/shape-b-branching-adoption/requirements.md`](../../blob/main/specs/shape-b-branching-adoption/requirements.md)\n- [`specs/shape-b-branching-adoption/design.md`](../../blob/main/specs/shape-b-branching-adoption/design.md)\n- [`docs/adr/0027-adopt-shape-b-branching-model.md`](../../blob/main/docs/adr/0027-adopt-shape-b-branching-model.md) — supersedes ADR-0020\n\n## Architecture decisions (ADR-0027)\n\n- **`demo` promotion**: manual `chore/promote-demo` PR per release (no CI auto-trigger — single-maintainer, avoids credential surface on protected branch)\n- **Branch protection mechanism**: GitHub Rulesets (not legacy rules) — one ruleset covering `main`+`develop`+`demo`, available on free-tier public repos\n\n## Implementation rollout sequence (Stages 5–11)\n\nOrdered; each step non-destructive:\n\n1. Pre-condition: verify `release/v0.5.0` absent on remote (`git ls-remote --heads origin release/v0.5.0`)\n2. Create `develop` from `main` HEAD: `git push origin <main-SHA>:refs/heads/develop`\n3. Create `demo` from `main` HEAD: `git push origin <main-SHA>:refs/heads/demo`\n4. Update `.claude/settings.json` — add `demo` push-deny; remove `release/*` push-allow\n5. Update `docs/branching.md` — Shape B active; Shape A retained as adopter option\n6. Update `docs/worktrees.md`, `AGENTS.md`, `CLAUDE.md` — name `develop` as cut-from branch\n7. Update `agents/operational/docs-review-bot/PROMPT.md` — 1-line `develop` reference fix\n8. Update bot scheduler configs (review-bot, plan-recon-bot, dep-triage-bot, actions-bump-bot) — pass `develop` as integration-branch arg\n9. Update GitHub Pages environment (Settings UI) — add `demo` to allow-list before workflow flip\n10. Update `.github/workflows/pages.yml` — trigger on `demo` not `main`\n11. Create GitHub Ruleset — one ruleset for `main`+`develop`+`demo`, restrict direct push, maintainer bypass\n12. Verify gate (`npm run verify`) green on all changed files\n\n## Requirements (15 must/should)\n\n`REQ-BRANCH-001`–`REQ-BRANCH-015`. Full EARS clauses in `requirements.md`.\n\n**Must:** 001 (PR target), 002 (`develop` deny), 003 (`demo` deny), 004 (pages.yml flip), 005 (`release/*` drop from docs), 006 (`develop` seed), 007 (branching.md Shape B active), 008 (docs-review-bot PROMPT), 009 (bot schedulers), 010 (ADR-0027), 014 (`demo` seed)\n\n**Should:** 011 (`release/*` allow removed from settings), 012 (worktrees.md), 013 (`release/v0.5.0` cleanup), 015 (AGENTS.md + CLAUDE.md)\n\n## NFRs\n\n- NFR-BRANCH-001/002: non-destructive branch seeding (zero commits rewritten)\n- NFR-BRANCH-003: all files consistent with Shape B on merge\n- NFR-BRANCH-004: ADR-0020 `status: Superseded` in same PR as ADR-0027\n- NFR-BRANCH-005: deny-list surface not shorter post-change\n- NFR-BRANCH-006: Pages continuity — `demo` branch + GitHub Pages env allow-list updated before `pages.yml` flips\n\n## Gates\n\n- [x] #233 (v0.5 immutable-release recovery) closed\n- [x] Spec PR #256 (`docs/shape-b-branching-adoption`) merged\n- [ ] `/spec:specify` run (spec.md + implementation-ready interfaces)\n- [ ] `/spec:tasks` run (TDD-ordered task list)\n- [ ] Implementation (Stages 7–11)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/255/reactions",
        "total_count": 0,
        "+1": 0,
        "-1": 0,
        "laugh": 0,
        "hooray": 0,
        "confused": 0,
        "heart": 0,
        "rocket": 0,
        "eyes": 0
      },
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/255/timeline",
      "performed_via_github_app": null,
      "state_reason": "completed",
      "pinned_comment": null
    },
    "performed_via_github_app": {
      "id": 1144995,
      "client_id": "Iv23liVemv8A9if9v0F2",
      "slug": "chatgpt-codex-connector",
      "node_id": "A_kwHOAOQ6Gs4AEXij",
      "owner": {
        "login": "openai",
        "id": 14957082,
        "node_id": "MDEyOk9yZ2FuaXphdGlvbjE0OTU3MDgy",
        "avatar_url": "https://avatars.githubusercontent.com/u/14957082?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/openai",
        "html_url": "https://github.com/openai",
        "followers_url": "https://api.github.com/users/openai/followers",
        "following_url": "https://api.github.com/users/openai/following{/other_user}",
        "gists_url": "https://api.github.com/users/openai/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/openai/starred{/owner}{/repo}",
        "subscriptions_url": "https://api.github.com/users/openai/subscriptions",
        "organizations_url": "https://api.github.com/users/openai/orgs",
        "repos_url": "https://api.github.com/users/openai/repos",
        "events_url": "https://api.github.com/users/openai/events{/privacy}",
        "received_events_url": "https://api.github.com/users/openai/received_events",
        "type": "Organization",
        "user_view_type": "public",
        "site_admin": false
      },
      "name": "ChatGPT Codex Connector",
      "description": "Bring ChatGPT and Codex to your GitHub repositories.",
      "external_url": "https://www.chatgpt.com",
      "html_url": "https://github.com/apps/chatgpt-codex-connector",
      "created_at": "2025-02-14T01:37:05Z",
      "updated_at": "2026-04-20T16:37:15Z",
      "permissions": {
        "actions": "write",
        "checks": "read",
        "contents": "write",
        "emails": "read",
        "issues": "write",
        "metadata": "read",
        "pull_requests": "write",
        "statuses": "read",
        "workflows": "write"
      },
      "events": [
        "check_run",
        "check_suite",
        "commit_comment",
        "issues",
        "issue_comment",
        "pull_request",
        "pull_request_review",
        "pull_request_review_comment",
        "pull_request_review_thread",
        "repository",
        "status",
        "sub_issues"
      ]
    }
  },
  {
    "id": 25113521082,
    "node_id": "LE_lADOSNUxQM8AAAABBJG0Xc8AAAAF2OHrug",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25113521082",
    "actor": {
      "login": "Luis85",
      "id": 3923861,
      "node_id": "MDQ6VXNlcjM5MjM4NjE=",
      "avatar_url": "https://avatars.githubusercontent.com/u/3923861?v=4",
      "gravatar_id": "",
      "url": "https://api.github.com/users/Luis85",
      "html_url": "https://github.com/Luis85",
      "followers_url": "https://api.github.com/users/Luis85/followers",
      "following_url": "https://api.github.com/users/Luis85/following{/other_user}",
      "gists_url": "https://api.github.com/users/Luis85/gists{/gist_id}",
      "starred_url": "https://api.github.com/users/Luis85/starred{/owner}{/repo}",
      "subscriptions_url": "https://api.github.com/users/Luis85/subscriptions",
      "organizations_url": "https://api.github.com/users/Luis85/orgs",
      "repos_url": "https://api.github.com/users/Luis85/repos",
      "events_url": "https://api.github.com/users/Luis85/events{/privacy}",
      "received_events_url": "https://api.github.com/users/Luis85/received_events",
      "type": "User",
      "user_view_type": "public",
      "site_admin": false
    },
    "event": "labeled",
    "commit_id": null,
    "commit_url": null,
    "created_at": "2026-05-03T22:37:26Z",
    "label": {
      "name": "enhancement",
      "color": "a2eeef"
    },
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/255",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/255/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/255/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/255/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/issues/255",
      "id": 4371625053,
      "node_id": "I_kwDOSNUxQM8AAAABBJG0XQ",
      "number": 255,
      "title": "feat(branch): adopt Shape B branching model (develop/main/demo)",
      "user": {
        "login": "Luis85",
        "id": 3923861,
        "node_id": "MDQ6VXNlcjM5MjM4NjE=",
        "avatar_url": "https://avatars.githubusercontent.com/u/3923861?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/Luis85",
        "html_url": "https://github.com/Luis85",
        "followers_url": "https://api.github.com/users/Luis85/followers",
        "following_url": "https://api.github.com/users/Luis85/following{/other_user}",
        "gists_url": "https://api.github.com/users/Luis85/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/Luis85/starred{/owner}{/repo}",
        "subscriptions_url": "https://api.github.com/users/Luis85/subscriptions",
        "organizations_url": "https://api.github.com/users/Luis85/orgs",
        "repos_url": "https://api.github.com/users/Luis85/repos",
        "events_url": "https://api.github.com/users/Luis85/events{/privacy}",
        "received_events_url": "https://api.github.com/users/Luis85/received_events",
        "type": "User",
        "user_view_type": "public",
        "site_admin": false
      },
      "labels": [
        {
          "id": 10796282344,
          "node_id": "LA_kwDOSNUxQM8AAAACg4Ix6A",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/enhancement",
          "name": "enhancement",
          "color": "a2eeef",
          "default": true,
          "description": "New feature or request"
        },
        {
          "id": 10832181916,
          "node_id": "LA_kwDOSNUxQM8AAAAChaX6nA",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap",
          "name": "roadmap",
          "color": "5319e7",
          "default": false,
          "description": "Roadmap epic / version-tracking issue"
        },
        {
          "id": 10845759248,
          "node_id": "LA_kwDOSNUxQM8AAAAChnUnEA",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/P1",
          "name": "P1",
          "color": "b60205",
          "default": false,
          "description": "Critical / blocks current release"
        },
        {
          "id": 10853948731,
          "node_id": "LA_kwDOSNUxQM8AAAAChvIdOw",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/track:specorator-improvement",
          "name": "track:specorator-improvement",
          "color": "0E8A16",
          "default": false,
          "description": "Improvement to the Specorator template itself"
        }
      ],
      "state": "closed",
      "locked": false,
      "assignees": [],
      "milestone": null,
      "comments": 1,
      "created_at": "2026-05-03T11:26:16Z",
      "updated_at": "2026-05-03T23:01:52Z",
      "closed_at": "2026-05-03T23:01:52Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "sub_issues_summary": {
        "total": 0,
        "completed": 0,
        "percent_completed": 0
      },
      "issue_dependencies_summary": {
        "blocked_by": 0,
        "total_blocked_by": 0,
        "blocking": 0,
        "total_blocking": 0
      },
      "body": "## Summary\n\nSelectively adopt the [specorator](https://github.com/Luis85/specorator) branching model into the agentic-workflow template (Shape B topology). Stages 1–4 are complete and merged via PR #256. This issue tracks implementation (Stages 5–11).\n\n## Grill-resolved scope decisions\n\n| Axis | Decision |\n|---|---|\n| Shape B (`develop`/`main`/`demo`) | **In** — supersede ADR-0020 |\n| `release/vX.Y.Z` branch | **Drop** — `develop`→`main` PR is the promotion |\n| Prefix rename `feat/` → `feature/` | **Out** — keep `feat/` |\n| Squash merge default | **Out** — keep merge commits + parallel-PR rule |\n| Tag scheme `vX.Y.Z` → `X.Y.Z` | **Deferred** — after #233 closes |\n| PR target flip → `develop` | **In** (bundled with Shape B) |\n| Pages source flip → `demo` | **In** (bundled with Shape B) |\n\n## Spec artifacts (on `main` via PR #256)\n\n- [`specs/shape-b-branching-adoption/idea.md`](../../blob/main/specs/shape-b-branching-adoption/idea.md)\n- [`specs/shape-b-branching-adoption/research.md`](../../blob/main/specs/shape-b-branching-adoption/research.md)\n- [`specs/shape-b-branching-adoption/requirements.md`](../../blob/main/specs/shape-b-branching-adoption/requirements.md)\n- [`specs/shape-b-branching-adoption/design.md`](../../blob/main/specs/shape-b-branching-adoption/design.md)\n- [`docs/adr/0027-adopt-shape-b-branching-model.md`](../../blob/main/docs/adr/0027-adopt-shape-b-branching-model.md) — supersedes ADR-0020\n\n## Architecture decisions (ADR-0027)\n\n- **`demo` promotion**: manual `chore/promote-demo` PR per release (no CI auto-trigger — single-maintainer, avoids credential surface on protected branch)\n- **Branch protection mechanism**: GitHub Rulesets (not legacy rules) — one ruleset covering `main`+`develop`+`demo`, available on free-tier public repos\n\n## Implementation rollout sequence (Stages 5–11)\n\nOrdered; each step non-destructive:\n\n1. Pre-condition: verify `release/v0.5.0` absent on remote (`git ls-remote --heads origin release/v0.5.0`)\n2. Create `develop` from `main` HEAD: `git push origin <main-SHA>:refs/heads/develop`\n3. Create `demo` from `main` HEAD: `git push origin <main-SHA>:refs/heads/demo`\n4. Update `.claude/settings.json` — add `demo` push-deny; remove `release/*` push-allow\n5. Update `docs/branching.md` — Shape B active; Shape A retained as adopter option\n6. Update `docs/worktrees.md`, `AGENTS.md`, `CLAUDE.md` — name `develop` as cut-from branch\n7. Update `agents/operational/docs-review-bot/PROMPT.md` — 1-line `develop` reference fix\n8. Update bot scheduler configs (review-bot, plan-recon-bot, dep-triage-bot, actions-bump-bot) — pass `develop` as integration-branch arg\n9. Update GitHub Pages environment (Settings UI) — add `demo` to allow-list before workflow flip\n10. Update `.github/workflows/pages.yml` — trigger on `demo` not `main`\n11. Create GitHub Ruleset — one ruleset for `main`+`develop`+`demo`, restrict direct push, maintainer bypass\n12. Verify gate (`npm run verify`) green on all changed files\n\n## Requirements (15 must/should)\n\n`REQ-BRANCH-001`–`REQ-BRANCH-015`. Full EARS clauses in `requirements.md`.\n\n**Must:** 001 (PR target), 002 (`develop` deny), 003 (`demo` deny), 004 (pages.yml flip), 005 (`release/*` drop from docs), 006 (`develop` seed), 007 (branching.md Shape B active), 008 (docs-review-bot PROMPT), 009 (bot schedulers), 010 (ADR-0027), 014 (`demo` seed)\n\n**Should:** 011 (`release/*` allow removed from settings), 012 (worktrees.md), 013 (`release/v0.5.0` cleanup), 015 (AGENTS.md + CLAUDE.md)\n\n## NFRs\n\n- NFR-BRANCH-001/002: non-destructive branch seeding (zero commits rewritten)\n- NFR-BRANCH-003: all files consistent with Shape B on merge\n- NFR-BRANCH-004: ADR-0020 `status: Superseded` in same PR as ADR-0027\n- NFR-BRANCH-005: deny-list surface not shorter post-change\n- NFR-BRANCH-006: Pages continuity — `demo` branch + GitHub Pages env allow-list updated before `pages.yml` flips\n\n## Gates\n\n- [x] #233 (v0.5 immutable-release recovery) closed\n- [x] Spec PR #256 (`docs/shape-b-branching-adoption`) merged\n- [ ] `/spec:specify` run (spec.md + implementation-ready interfaces)\n- [ ] `/spec:tasks` run (TDD-ordered task list)\n- [ ] Implementation (Stages 7–11)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/255/reactions",
        "total_count": 0,
        "+1": 0,
        "-1": 0,
        "laugh": 0,
        "hooray": 0,
        "confused": 0,
        "heart": 0,
        "rocket": 0,
        "eyes": 0
      },
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/255/timeline",
      "performed_via_github_app": null,
      "state_reason": "completed",
      "pinned_comment": null
    },
    "performed_via_github_app": {
      "id": 1144995,
      "client_id": "Iv23liVemv8A9if9v0F2",
      "slug": "chatgpt-codex-connector",
      "node_id": "A_kwHOAOQ6Gs4AEXij",
      "owner": {
        "login": "openai",
        "id": 14957082,
        "node_id": "MDEyOk9yZ2FuaXphdGlvbjE0OTU3MDgy",
        "avatar_url": "https://avatars.githubusercontent.com/u/14957082?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/openai",
        "html_url": "https://github.com/openai",
        "followers_url": "https://api.github.com/users/openai/followers",
        "following_url": "https://api.github.com/users/openai/following{/other_user}",
        "gists_url": "https://api.github.com/users/openai/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/openai/starred{/owner}{/repo}",
        "subscriptions_url": "https://api.github.com/users/openai/subscriptions",
        "organizations_url": "https://api.github.com/users/openai/orgs",
        "repos_url": "https://api.github.com/users/openai/repos",
        "events_url": "https://api.github.com/users/openai/events{/privacy}",
        "received_events_url": "https://api.github.com/users/openai/received_events",
        "type": "Organization",
        "user_view_type": "public",
        "site_admin": false
      },
      "name": "ChatGPT Codex Connector",
      "description": "Bring ChatGPT and Codex to your GitHub repositories.",
      "external_url": "https://www.chatgpt.com",
      "html_url": "https://github.com/apps/chatgpt-codex-connector",
      "created_at": "2025-02-14T01:37:05Z",
      "updated_at": "2026-04-20T16:37:15Z",
      "permissions": {
        "actions": "write",
        "checks": "read",
        "contents": "write",
        "emails": "read",
        "issues": "write",
        "metadata": "read",
        "pull_requests": "write",
        "statuses": "read",
        "workflows": "write"
      },
      "events": [
        "check_run",
        "check_suite",
        "commit_comment",
        "issues",
        "issue_comment",
        "pull_request",
        "pull_request_review",
        "pull_request_review_comment",
        "pull_request_review_thread",
        "repository",
        "status",
        "sub_issues"
      ]
    }
  }
]
```

## Raw API Payload

<details>
<summary>JSON snapshot</summary>

```json
{
  "type": "issue",
  "item": {
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/255",
    "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
    "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/255/labels{/name}",
    "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/255/comments",
    "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/255/events",
    "html_url": "https://github.com/Luis85/agentic-workflow/issues/255",
    "id": 4371625053,
    "node_id": "I_kwDOSNUxQM8AAAABBJG0XQ",
    "number": 255,
    "title": "feat(branch): adopt Shape B branching model (develop/main/demo)",
    "user": {
      "login": "Luis85",
      "id": 3923861,
      "node_id": "MDQ6VXNlcjM5MjM4NjE=",
      "avatar_url": "https://avatars.githubusercontent.com/u/3923861?v=4",
      "gravatar_id": "",
      "url": "https://api.github.com/users/Luis85",
      "html_url": "https://github.com/Luis85",
      "followers_url": "https://api.github.com/users/Luis85/followers",
      "following_url": "https://api.github.com/users/Luis85/following{/other_user}",
      "gists_url": "https://api.github.com/users/Luis85/gists{/gist_id}",
      "starred_url": "https://api.github.com/users/Luis85/starred{/owner}{/repo}",
      "subscriptions_url": "https://api.github.com/users/Luis85/subscriptions",
      "organizations_url": "https://api.github.com/users/Luis85/orgs",
      "repos_url": "https://api.github.com/users/Luis85/repos",
      "events_url": "https://api.github.com/users/Luis85/events{/privacy}",
      "received_events_url": "https://api.github.com/users/Luis85/received_events",
      "type": "User",
      "user_view_type": "public",
      "site_admin": false
    },
    "labels": [
      {
        "id": 10796282344,
        "node_id": "LA_kwDOSNUxQM8AAAACg4Ix6A",
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/enhancement",
        "name": "enhancement",
        "color": "a2eeef",
        "default": true,
        "description": "New feature or request"
      },
      {
        "id": 10832181916,
        "node_id": "LA_kwDOSNUxQM8AAAAChaX6nA",
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap",
        "name": "roadmap",
        "color": "5319e7",
        "default": false,
        "description": "Roadmap epic / version-tracking issue"
      },
      {
        "id": 10845759248,
        "node_id": "LA_kwDOSNUxQM8AAAAChnUnEA",
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/P1",
        "name": "P1",
        "color": "b60205",
        "default": false,
        "description": "Critical / blocks current release"
      },
      {
        "id": 10853948731,
        "node_id": "LA_kwDOSNUxQM8AAAAChvIdOw",
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/track:specorator-improvement",
        "name": "track:specorator-improvement",
        "color": "0E8A16",
        "default": false,
        "description": "Improvement to the Specorator template itself"
      }
    ],
    "state": "closed",
    "locked": false,
    "assignees": [],
    "milestone": null,
    "comments": 1,
    "created_at": "2026-05-03T11:26:16Z",
    "updated_at": "2026-05-03T23:01:52Z",
    "closed_at": "2026-05-03T23:01:52Z",
    "assignee": null,
    "author_association": "OWNER",
    "active_lock_reason": null,
    "sub_issues_summary": {
      "total": 0,
      "completed": 0,
      "percent_completed": 0
    },
    "issue_dependencies_summary": {
      "blocked_by": 0,
      "total_blocked_by": 0,
      "blocking": 0,
      "total_blocking": 0
    },
    "body": "## Summary\n\nSelectively adopt the [specorator](https://github.com/Luis85/specorator) branching model into the agentic-workflow template (Shape B topology). Stages 1–4 are complete and merged via PR #256. This issue tracks implementation (Stages 5–11).\n\n## Grill-resolved scope decisions\n\n| Axis | Decision |\n|---|---|\n| Shape B (`develop`/`main`/`demo`) | **In** — supersede ADR-0020 |\n| `release/vX.Y.Z` branch | **Drop** — `develop`→`main` PR is the promotion |\n| Prefix rename `feat/` → `feature/` | **Out** — keep `feat/` |\n| Squash merge default | **Out** — keep merge commits + parallel-PR rule |\n| Tag scheme `vX.Y.Z` → `X.Y.Z` | **Deferred** — after #233 closes |\n| PR target flip → `develop` | **In** (bundled with Shape B) |\n| Pages source flip → `demo` | **In** (bundled with Shape B) |\n\n## Spec artifacts (on `main` via PR #256)\n\n- [`specs/shape-b-branching-adoption/idea.md`](../../blob/main/specs/shape-b-branching-adoption/idea.md)\n- [`specs/shape-b-branching-adoption/research.md`](../../blob/main/specs/shape-b-branching-adoption/research.md)\n- [`specs/shape-b-branching-adoption/requirements.md`](../../blob/main/specs/shape-b-branching-adoption/requirements.md)\n- [`specs/shape-b-branching-adoption/design.md`](../../blob/main/specs/shape-b-branching-adoption/design.md)\n- [`docs/adr/0027-adopt-shape-b-branching-model.md`](../../blob/main/docs/adr/0027-adopt-shape-b-branching-model.md) — supersedes ADR-0020\n\n## Architecture decisions (ADR-0027)\n\n- **`demo` promotion**: manual `chore/promote-demo` PR per release (no CI auto-trigger — single-maintainer, avoids credential surface on protected branch)\n- **Branch protection mechanism**: GitHub Rulesets (not legacy rules) — one ruleset covering `main`+`develop`+`demo`, available on free-tier public repos\n\n## Implementation rollout sequence (Stages 5–11)\n\nOrdered; each step non-destructive:\n\n1. Pre-condition: verify `release/v0.5.0` absent on remote (`git ls-remote --heads origin release/v0.5.0`)\n2. Create `develop` from `main` HEAD: `git push origin <main-SHA>:refs/heads/develop`\n3. Create `demo` from `main` HEAD: `git push origin <main-SHA>:refs/heads/demo`\n4. Update `.claude/settings.json` — add `demo` push-deny; remove `release/*` push-allow\n5. Update `docs/branching.md` — Shape B active; Shape A retained as adopter option\n6. Update `docs/worktrees.md`, `AGENTS.md`, `CLAUDE.md` — name `develop` as cut-from branch\n7. Update `agents/operational/docs-review-bot/PROMPT.md` — 1-line `develop` reference fix\n8. Update bot scheduler configs (review-bot, plan-recon-bot, dep-triage-bot, actions-bump-bot) — pass `develop` as integration-branch arg\n9. Update GitHub Pages environment (Settings UI) — add `demo` to allow-list before workflow flip\n10. Update `.github/workflows/pages.yml` — trigger on `demo` not `main`\n11. Create GitHub Ruleset — one ruleset for `main`+`develop`+`demo`, restrict direct push, maintainer bypass\n12. Verify gate (`npm run verify`) green on all changed files\n\n## Requirements (15 must/should)\n\n`REQ-BRANCH-001`–`REQ-BRANCH-015`. Full EARS clauses in `requirements.md`.\n\n**Must:** 001 (PR target), 002 (`develop` deny), 003 (`demo` deny), 004 (pages.yml flip), 005 (`release/*` drop from docs), 006 (`develop` seed), 007 (branching.md Shape B active), 008 (docs-review-bot PROMPT), 009 (bot schedulers), 010 (ADR-0027), 014 (`demo` seed)\n\n**Should:** 011 (`release/*` allow removed from settings), 012 (worktrees.md), 013 (`release/v0.5.0` cleanup), 015 (AGENTS.md + CLAUDE.md)\n\n## NFRs\n\n- NFR-BRANCH-001/002: non-destructive branch seeding (zero commits rewritten)\n- NFR-BRANCH-003: all files consistent with Shape B on merge\n- NFR-BRANCH-004: ADR-0020 `status: Superseded` in same PR as ADR-0027\n- NFR-BRANCH-005: deny-list surface not shorter post-change\n- NFR-BRANCH-006: Pages continuity — `demo` branch + GitHub Pages env allow-list updated before `pages.yml` flips\n\n## Gates\n\n- [x] #233 (v0.5 immutable-release recovery) closed\n- [x] Spec PR #256 (`docs/shape-b-branching-adoption`) merged\n- [ ] `/spec:specify` run (spec.md + implementation-ready interfaces)\n- [ ] `/spec:tasks` run (TDD-ordered task list)\n- [ ] Implementation (Stages 7–11)",
    "closed_by": {
      "login": "Luis85",
      "id": 3923861,
      "node_id": "MDQ6VXNlcjM5MjM4NjE=",
      "avatar_url": "https://avatars.githubusercontent.com/u/3923861?v=4",
      "gravatar_id": "",
      "url": "https://api.github.com/users/Luis85",
      "html_url": "https://github.com/Luis85",
      "followers_url": "https://api.github.com/users/Luis85/followers",
      "following_url": "https://api.github.com/users/Luis85/following{/other_user}",
      "gists_url": "https://api.github.com/users/Luis85/gists{/gist_id}",
      "starred_url": "https://api.github.com/users/Luis85/starred{/owner}{/repo}",
      "subscriptions_url": "https://api.github.com/users/Luis85/subscriptions",
      "organizations_url": "https://api.github.com/users/Luis85/orgs",
      "repos_url": "https://api.github.com/users/Luis85/repos",
      "events_url": "https://api.github.com/users/Luis85/events{/privacy}",
      "received_events_url": "https://api.github.com/users/Luis85/received_events",
      "type": "User",
      "user_view_type": "public",
      "site_admin": false
    },
    "reactions": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/255/reactions",
      "total_count": 0,
      "+1": 0,
      "-1": 0,
      "laugh": 0,
      "hooray": 0,
      "confused": 0,
      "heart": 0,
      "rocket": 0,
      "eyes": 0
    },
    "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/255/timeline",
    "performed_via_github_app": null,
    "state_reason": "completed",
    "pinned_comment": null
  },
  "comments": [
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/comments/4367347602",
      "html_url": "https://github.com/Luis85/agentic-workflow/issues/255#issuecomment-4367347602",
      "issue_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/255",
      "id": 4367347602,
      "node_id": "IC_kwDOSNUxQM8AAAABBFBvkg",
      "user": {
        "login": "Luis85",
        "id": 3923861,
        "node_id": "MDQ6VXNlcjM5MjM4NjE=",
        "avatar_url": "https://avatars.githubusercontent.com/u/3923861?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/Luis85",
        "html_url": "https://github.com/Luis85",
        "followers_url": "https://api.github.com/users/Luis85/followers",
        "following_url": "https://api.github.com/users/Luis85/following{/other_user}",
        "gists_url": "https://api.github.com/users/Luis85/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/Luis85/starred{/owner}{/repo}",
        "subscriptions_url": "https://api.github.com/users/Luis85/subscriptions",
        "organizations_url": "https://api.github.com/users/Luis85/orgs",
        "repos_url": "https://api.github.com/users/Luis85/repos",
        "events_url": "https://api.github.com/users/Luis85/events{/privacy}",
        "received_events_url": "https://api.github.com/users/Luis85/received_events",
        "type": "User",
        "user_view_type": "public",
        "site_admin": false
      },
      "created_at": "2026-05-03T22:37:47Z",
      "updated_at": "2026-05-03T22:37:47Z",
      "body": "Status refresh (2026-05-03):\n\n- Repository default branch is now `develop`.\n- Remote branches `main`, `develop`, and `demo` exist at `ea24ca8`.\n- Open PRs have been retargeted to `develop`.\n- Implementation PR is #291 against `develop`; it contains Stage 5-11 artifacts and file changes.\n- #291 is currently blocked by CI: `Verify` failed on head `c301ff1`; other checks shown in the rollup are green.\n- Human/admin confirmations still called out by #291 before merge: Pages environment allow-list includes `demo`, and the GitHub Ruleset covers `develop` + `demo`.",
      "author_association": "OWNER",
      "pin": null,
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/comments/4367347602/reactions",
        "total_count": 0,
        "+1": 0,
        "-1": 0,
        "laugh": 0,
        "hooray": 0,
        "confused": 0,
        "heart": 0,
        "rocket": 0,
        "eyes": 0
      },
      "performed_via_github_app": {
        "id": 1144995,
        "client_id": "Iv23liVemv8A9if9v0F2",
        "slug": "chatgpt-codex-connector",
        "node_id": "A_kwHOAOQ6Gs4AEXij",
        "owner": {
          "login": "openai",
          "id": 14957082,
          "node_id": "MDEyOk9yZ2FuaXphdGlvbjE0OTU3MDgy",
          "avatar_url": "https://avatars.githubusercontent.com/u/14957082?v=4",
          "gravatar_id": "",
          "url": "https://api.github.com/users/openai",
          "html_url": "https://github.com/openai",
          "followers_url": "https://api.github.com/users/openai/followers",
          "following_url": "https://api.github.com/users/openai/following{/other_user}",
          "gists_url": "https://api.github.com/users/openai/gists{/gist_id}",
          "starred_url": "https://api.github.com/users/openai/starred{/owner}{/repo}",
          "subscriptions_url": "https://api.github.com/users/openai/subscriptions",
          "organizations_url": "https://api.github.com/users/openai/orgs",
          "repos_url": "https://api.github.com/users/openai/repos",
          "events_url": "https://api.github.com/users/openai/events{/privacy}",
          "received_events_url": "https://api.github.com/users/openai/received_events",
          "type": "Organization",
          "user_view_type": "public",
          "site_admin": false
        },
        "name": "ChatGPT Codex Connector",
        "description": "Bring ChatGPT and Codex to your GitHub repositories.",
        "external_url": "https://www.chatgpt.com",
        "html_url": "https://github.com/apps/chatgpt-codex-connector",
        "created_at": "2025-02-14T01:37:05Z",
        "updated_at": "2026-04-20T16:37:15Z",
        "permissions": {
          "actions": "write",
          "checks": "read",
          "contents": "write",
          "emails": "read",
          "issues": "write",
          "metadata": "read",
          "pull_requests": "write",
          "statuses": "read",
          "workflows": "write"
        },
        "events": [
          "check_run",
          "check_suite",
          "commit_comment",
          "issues",
          "issue_comment",
          "pull_request",
          "pull_request_review",
          "pull_request_review_comment",
          "pull_request_review_thread",
          "repository",
          "status",
          "sub_issues"
        ]
      }
    }
  ],
  "events": [
    {
      "id": 25113755607,
      "node_id": "CE_lADOSNUxQM8AAAABBJG0Xc8AAAAF2OV_1w",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25113755607",
      "actor": {
        "login": "Luis85",
        "id": 3923861,
        "node_id": "MDQ6VXNlcjM5MjM4NjE=",
        "avatar_url": "https://avatars.githubusercontent.com/u/3923861?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/Luis85",
        "html_url": "https://github.com/Luis85",
        "followers_url": "https://api.github.com/users/Luis85/followers",
        "following_url": "https://api.github.com/users/Luis85/following{/other_user}",
        "gists_url": "https://api.github.com/users/Luis85/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/Luis85/starred{/owner}{/repo}",
        "subscriptions_url": "https://api.github.com/users/Luis85/subscriptions",
        "organizations_url": "https://api.github.com/users/Luis85/orgs",
        "repos_url": "https://api.github.com/users/Luis85/repos",
        "events_url": "https://api.github.com/users/Luis85/events{/privacy}",
        "received_events_url": "https://api.github.com/users/Luis85/received_events",
        "type": "User",
        "user_view_type": "public",
        "site_admin": false
      },
      "event": "closed",
      "commit_id": null,
      "commit_url": null,
      "created_at": "2026-05-03T23:01:53Z",
      "state_reason": null,
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/255",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/255/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/255/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/255/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/issues/255",
        "id": 4371625053,
        "node_id": "I_kwDOSNUxQM8AAAABBJG0XQ",
        "number": 255,
        "title": "feat(branch): adopt Shape B branching model (develop/main/demo)",
        "user": {
          "login": "Luis85",
          "id": 3923861,
          "node_id": "MDQ6VXNlcjM5MjM4NjE=",
          "avatar_url": "https://avatars.githubusercontent.com/u/3923861?v=4",
          "gravatar_id": "",
          "url": "https://api.github.com/users/Luis85",
          "html_url": "https://github.com/Luis85",
          "followers_url": "https://api.github.com/users/Luis85/followers",
          "following_url": "https://api.github.com/users/Luis85/following{/other_user}",
          "gists_url": "https://api.github.com/users/Luis85/gists{/gist_id}",
          "starred_url": "https://api.github.com/users/Luis85/starred{/owner}{/repo}",
          "subscriptions_url": "https://api.github.com/users/Luis85/subscriptions",
          "organizations_url": "https://api.github.com/users/Luis85/orgs",
          "repos_url": "https://api.github.com/users/Luis85/repos",
          "events_url": "https://api.github.com/users/Luis85/events{/privacy}",
          "received_events_url": "https://api.github.com/users/Luis85/received_events",
          "type": "User",
          "user_view_type": "public",
          "site_admin": false
        },
        "labels": [
          {
            "id": 10796282344,
            "node_id": "LA_kwDOSNUxQM8AAAACg4Ix6A",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/enhancement",
            "name": "enhancement",
            "color": "a2eeef",
            "default": true,
            "description": "New feature or request"
          },
          {
            "id": 10832181916,
            "node_id": "LA_kwDOSNUxQM8AAAAChaX6nA",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap",
            "name": "roadmap",
            "color": "5319e7",
            "default": false,
            "description": "Roadmap epic / version-tracking issue"
          },
          {
            "id": 10845759248,
            "node_id": "LA_kwDOSNUxQM8AAAAChnUnEA",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/P1",
            "name": "P1",
            "color": "b60205",
            "default": false,
            "description": "Critical / blocks current release"
          },
          {
            "id": 10853948731,
            "node_id": "LA_kwDOSNUxQM8AAAAChvIdOw",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/track:specorator-improvement",
            "name": "track:specorator-improvement",
            "color": "0E8A16",
            "default": false,
            "description": "Improvement to the Specorator template itself"
          }
        ],
        "state": "closed",
        "locked": false,
        "assignees": [],
        "milestone": null,
        "comments": 1,
        "created_at": "2026-05-03T11:26:16Z",
        "updated_at": "2026-05-03T23:01:52Z",
        "closed_at": "2026-05-03T23:01:52Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "sub_issues_summary": {
          "total": 0,
          "completed": 0,
          "percent_completed": 0
        },
        "issue_dependencies_summary": {
          "blocked_by": 0,
          "total_blocked_by": 0,
          "blocking": 0,
          "total_blocking": 0
        },
        "body": "## Summary\n\nSelectively adopt the [specorator](https://github.com/Luis85/specorator) branching model into the agentic-workflow template (Shape B topology). Stages 1–4 are complete and merged via PR #256. This issue tracks implementation (Stages 5–11).\n\n## Grill-resolved scope decisions\n\n| Axis | Decision |\n|---|---|\n| Shape B (`develop`/`main`/`demo`) | **In** — supersede ADR-0020 |\n| `release/vX.Y.Z` branch | **Drop** — `develop`→`main` PR is the promotion |\n| Prefix rename `feat/` → `feature/` | **Out** — keep `feat/` |\n| Squash merge default | **Out** — keep merge commits + parallel-PR rule |\n| Tag scheme `vX.Y.Z` → `X.Y.Z` | **Deferred** — after #233 closes |\n| PR target flip → `develop` | **In** (bundled with Shape B) |\n| Pages source flip → `demo` | **In** (bundled with Shape B) |\n\n## Spec artifacts (on `main` via PR #256)\n\n- [`specs/shape-b-branching-adoption/idea.md`](../../blob/main/specs/shape-b-branching-adoption/idea.md)\n- [`specs/shape-b-branching-adoption/research.md`](../../blob/main/specs/shape-b-branching-adoption/research.md)\n- [`specs/shape-b-branching-adoption/requirements.md`](../../blob/main/specs/shape-b-branching-adoption/requirements.md)\n- [`specs/shape-b-branching-adoption/design.md`](../../blob/main/specs/shape-b-branching-adoption/design.md)\n- [`docs/adr/0027-adopt-shape-b-branching-model.md`](../../blob/main/docs/adr/0027-adopt-shape-b-branching-model.md) — supersedes ADR-0020\n\n## Architecture decisions (ADR-0027)\n\n- **`demo` promotion**: manual `chore/promote-demo` PR per release (no CI auto-trigger — single-maintainer, avoids credential surface on protected branch)\n- **Branch protection mechanism**: GitHub Rulesets (not legacy rules) — one ruleset covering `main`+`develop`+`demo`, available on free-tier public repos\n\n## Implementation rollout sequence (Stages 5–11)\n\nOrdered; each step non-destructive:\n\n1. Pre-condition: verify `release/v0.5.0` absent on remote (`git ls-remote --heads origin release/v0.5.0`)\n2. Create `develop` from `main` HEAD: `git push origin <main-SHA>:refs/heads/develop`\n3. Create `demo` from `main` HEAD: `git push origin <main-SHA>:refs/heads/demo`\n4. Update `.claude/settings.json` — add `demo` push-deny; remove `release/*` push-allow\n5. Update `docs/branching.md` — Shape B active; Shape A retained as adopter option\n6. Update `docs/worktrees.md`, `AGENTS.md`, `CLAUDE.md` — name `develop` as cut-from branch\n7. Update `agents/operational/docs-review-bot/PROMPT.md` — 1-line `develop` reference fix\n8. Update bot scheduler configs (review-bot, plan-recon-bot, dep-triage-bot, actions-bump-bot) — pass `develop` as integration-branch arg\n9. Update GitHub Pages environment (Settings UI) — add `demo` to allow-list before workflow flip\n10. Update `.github/workflows/pages.yml` — trigger on `demo` not `main`\n11. Create GitHub Ruleset — one ruleset for `main`+`develop`+`demo`, restrict direct push, maintainer bypass\n12. Verify gate (`npm run verify`) green on all changed files\n\n## Requirements (15 must/should)\n\n`REQ-BRANCH-001`–`REQ-BRANCH-015`. Full EARS clauses in `requirements.md`.\n\n**Must:** 001 (PR target), 002 (`develop` deny), 003 (`demo` deny), 004 (pages.yml flip), 005 (`release/*` drop from docs), 006 (`develop` seed), 007 (branching.md Shape B active), 008 (docs-review-bot PROMPT), 009 (bot schedulers), 010 (ADR-0027), 014 (`demo` seed)\n\n**Should:** 011 (`release/*` allow removed from settings), 012 (worktrees.md), 013 (`release/v0.5.0` cleanup), 015 (AGENTS.md + CLAUDE.md)\n\n## NFRs\n\n- NFR-BRANCH-001/002: non-destructive branch seeding (zero commits rewritten)\n- NFR-BRANCH-003: all files consistent with Shape B on merge\n- NFR-BRANCH-004: ADR-0020 `status: Superseded` in same PR as ADR-0027\n- NFR-BRANCH-005: deny-list surface not shorter post-change\n- NFR-BRANCH-006: Pages continuity — `demo` branch + GitHub Pages env allow-list updated before `pages.yml` flips\n\n## Gates\n\n- [x] #233 (v0.5 immutable-release recovery) closed\n- [x] Spec PR #256 (`docs/shape-b-branching-adoption`) merged\n- [ ] `/spec:specify` run (spec.md + implementation-ready interfaces)\n- [ ] `/spec:tasks` run (TDD-ordered task list)\n- [ ] Implementation (Stages 7–11)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/255/reactions",
          "total_count": 0,
          "+1": 0,
          "-1": 0,
          "laugh": 0,
          "hooray": 0,
          "confused": 0,
          "heart": 0,
          "rocket": 0,
          "eyes": 0
        },
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/255/timeline",
        "performed_via_github_app": null,
        "state_reason": "completed",
        "pinned_comment": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25113521103,
      "node_id": "LE_lADOSNUxQM8AAAABBJG0Xc8AAAAF2OHrzw",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25113521103",
      "actor": {
        "login": "Luis85",
        "id": 3923861,
        "node_id": "MDQ6VXNlcjM5MjM4NjE=",
        "avatar_url": "https://avatars.githubusercontent.com/u/3923861?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/Luis85",
        "html_url": "https://github.com/Luis85",
        "followers_url": "https://api.github.com/users/Luis85/followers",
        "following_url": "https://api.github.com/users/Luis85/following{/other_user}",
        "gists_url": "https://api.github.com/users/Luis85/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/Luis85/starred{/owner}{/repo}",
        "subscriptions_url": "https://api.github.com/users/Luis85/subscriptions",
        "organizations_url": "https://api.github.com/users/Luis85/orgs",
        "repos_url": "https://api.github.com/users/Luis85/repos",
        "events_url": "https://api.github.com/users/Luis85/events{/privacy}",
        "received_events_url": "https://api.github.com/users/Luis85/received_events",
        "type": "User",
        "user_view_type": "public",
        "site_admin": false
      },
      "event": "labeled",
      "commit_id": null,
      "commit_url": null,
      "created_at": "2026-05-03T22:37:26Z",
      "label": {
        "name": "track:specorator-improvement",
        "color": "0E8A16"
      },
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/255",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/255/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/255/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/255/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/issues/255",
        "id": 4371625053,
        "node_id": "I_kwDOSNUxQM8AAAABBJG0XQ",
        "number": 255,
        "title": "feat(branch): adopt Shape B branching model (develop/main/demo)",
        "user": {
          "login": "Luis85",
          "id": 3923861,
          "node_id": "MDQ6VXNlcjM5MjM4NjE=",
          "avatar_url": "https://avatars.githubusercontent.com/u/3923861?v=4",
          "gravatar_id": "",
          "url": "https://api.github.com/users/Luis85",
          "html_url": "https://github.com/Luis85",
          "followers_url": "https://api.github.com/users/Luis85/followers",
          "following_url": "https://api.github.com/users/Luis85/following{/other_user}",
          "gists_url": "https://api.github.com/users/Luis85/gists{/gist_id}",
          "starred_url": "https://api.github.com/users/Luis85/starred{/owner}{/repo}",
          "subscriptions_url": "https://api.github.com/users/Luis85/subscriptions",
          "organizations_url": "https://api.github.com/users/Luis85/orgs",
          "repos_url": "https://api.github.com/users/Luis85/repos",
          "events_url": "https://api.github.com/users/Luis85/events{/privacy}",
          "received_events_url": "https://api.github.com/users/Luis85/received_events",
          "type": "User",
          "user_view_type": "public",
          "site_admin": false
        },
        "labels": [
          {
            "id": 10796282344,
            "node_id": "LA_kwDOSNUxQM8AAAACg4Ix6A",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/enhancement",
            "name": "enhancement",
            "color": "a2eeef",
            "default": true,
            "description": "New feature or request"
          },
          {
            "id": 10832181916,
            "node_id": "LA_kwDOSNUxQM8AAAAChaX6nA",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap",
            "name": "roadmap",
            "color": "5319e7",
            "default": false,
            "description": "Roadmap epic / version-tracking issue"
          },
          {
            "id": 10845759248,
            "node_id": "LA_kwDOSNUxQM8AAAAChnUnEA",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/P1",
            "name": "P1",
            "color": "b60205",
            "default": false,
            "description": "Critical / blocks current release"
          },
          {
            "id": 10853948731,
            "node_id": "LA_kwDOSNUxQM8AAAAChvIdOw",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/track:specorator-improvement",
            "name": "track:specorator-improvement",
            "color": "0E8A16",
            "default": false,
            "description": "Improvement to the Specorator template itself"
          }
        ],
        "state": "closed",
        "locked": false,
        "assignees": [],
        "milestone": null,
        "comments": 1,
        "created_at": "2026-05-03T11:26:16Z",
        "updated_at": "2026-05-03T23:01:52Z",
        "closed_at": "2026-05-03T23:01:52Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "sub_issues_summary": {
          "total": 0,
          "completed": 0,
          "percent_completed": 0
        },
        "issue_dependencies_summary": {
          "blocked_by": 0,
          "total_blocked_by": 0,
          "blocking": 0,
          "total_blocking": 0
        },
        "body": "## Summary\n\nSelectively adopt the [specorator](https://github.com/Luis85/specorator) branching model into the agentic-workflow template (Shape B topology). Stages 1–4 are complete and merged via PR #256. This issue tracks implementation (Stages 5–11).\n\n## Grill-resolved scope decisions\n\n| Axis | Decision |\n|---|---|\n| Shape B (`develop`/`main`/`demo`) | **In** — supersede ADR-0020 |\n| `release/vX.Y.Z` branch | **Drop** — `develop`→`main` PR is the promotion |\n| Prefix rename `feat/` → `feature/` | **Out** — keep `feat/` |\n| Squash merge default | **Out** — keep merge commits + parallel-PR rule |\n| Tag scheme `vX.Y.Z` → `X.Y.Z` | **Deferred** — after #233 closes |\n| PR target flip → `develop` | **In** (bundled with Shape B) |\n| Pages source flip → `demo` | **In** (bundled with Shape B) |\n\n## Spec artifacts (on `main` via PR #256)\n\n- [`specs/shape-b-branching-adoption/idea.md`](../../blob/main/specs/shape-b-branching-adoption/idea.md)\n- [`specs/shape-b-branching-adoption/research.md`](../../blob/main/specs/shape-b-branching-adoption/research.md)\n- [`specs/shape-b-branching-adoption/requirements.md`](../../blob/main/specs/shape-b-branching-adoption/requirements.md)\n- [`specs/shape-b-branching-adoption/design.md`](../../blob/main/specs/shape-b-branching-adoption/design.md)\n- [`docs/adr/0027-adopt-shape-b-branching-model.md`](../../blob/main/docs/adr/0027-adopt-shape-b-branching-model.md) — supersedes ADR-0020\n\n## Architecture decisions (ADR-0027)\n\n- **`demo` promotion**: manual `chore/promote-demo` PR per release (no CI auto-trigger — single-maintainer, avoids credential surface on protected branch)\n- **Branch protection mechanism**: GitHub Rulesets (not legacy rules) — one ruleset covering `main`+`develop`+`demo`, available on free-tier public repos\n\n## Implementation rollout sequence (Stages 5–11)\n\nOrdered; each step non-destructive:\n\n1. Pre-condition: verify `release/v0.5.0` absent on remote (`git ls-remote --heads origin release/v0.5.0`)\n2. Create `develop` from `main` HEAD: `git push origin <main-SHA>:refs/heads/develop`\n3. Create `demo` from `main` HEAD: `git push origin <main-SHA>:refs/heads/demo`\n4. Update `.claude/settings.json` — add `demo` push-deny; remove `release/*` push-allow\n5. Update `docs/branching.md` — Shape B active; Shape A retained as adopter option\n6. Update `docs/worktrees.md`, `AGENTS.md`, `CLAUDE.md` — name `develop` as cut-from branch\n7. Update `agents/operational/docs-review-bot/PROMPT.md` — 1-line `develop` reference fix\n8. Update bot scheduler configs (review-bot, plan-recon-bot, dep-triage-bot, actions-bump-bot) — pass `develop` as integration-branch arg\n9. Update GitHub Pages environment (Settings UI) — add `demo` to allow-list before workflow flip\n10. Update `.github/workflows/pages.yml` — trigger on `demo` not `main`\n11. Create GitHub Ruleset — one ruleset for `main`+`develop`+`demo`, restrict direct push, maintainer bypass\n12. Verify gate (`npm run verify`) green on all changed files\n\n## Requirements (15 must/should)\n\n`REQ-BRANCH-001`–`REQ-BRANCH-015`. Full EARS clauses in `requirements.md`.\n\n**Must:** 001 (PR target), 002 (`develop` deny), 003 (`demo` deny), 004 (pages.yml flip), 005 (`release/*` drop from docs), 006 (`develop` seed), 007 (branching.md Shape B active), 008 (docs-review-bot PROMPT), 009 (bot schedulers), 010 (ADR-0027), 014 (`demo` seed)\n\n**Should:** 011 (`release/*` allow removed from settings), 012 (worktrees.md), 013 (`release/v0.5.0` cleanup), 015 (AGENTS.md + CLAUDE.md)\n\n## NFRs\n\n- NFR-BRANCH-001/002: non-destructive branch seeding (zero commits rewritten)\n- NFR-BRANCH-003: all files consistent with Shape B on merge\n- NFR-BRANCH-004: ADR-0020 `status: Superseded` in same PR as ADR-0027\n- NFR-BRANCH-005: deny-list surface not shorter post-change\n- NFR-BRANCH-006: Pages continuity — `demo` branch + GitHub Pages env allow-list updated before `pages.yml` flips\n\n## Gates\n\n- [x] #233 (v0.5 immutable-release recovery) closed\n- [x] Spec PR #256 (`docs/shape-b-branching-adoption`) merged\n- [ ] `/spec:specify` run (spec.md + implementation-ready interfaces)\n- [ ] `/spec:tasks` run (TDD-ordered task list)\n- [ ] Implementation (Stages 7–11)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/255/reactions",
          "total_count": 0,
          "+1": 0,
          "-1": 0,
          "laugh": 0,
          "hooray": 0,
          "confused": 0,
          "heart": 0,
          "rocket": 0,
          "eyes": 0
        },
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/255/timeline",
        "performed_via_github_app": null,
        "state_reason": "completed",
        "pinned_comment": null
      },
      "performed_via_github_app": {
        "id": 1144995,
        "client_id": "Iv23liVemv8A9if9v0F2",
        "slug": "chatgpt-codex-connector",
        "node_id": "A_kwHOAOQ6Gs4AEXij",
        "owner": {
          "login": "openai",
          "id": 14957082,
          "node_id": "MDEyOk9yZ2FuaXphdGlvbjE0OTU3MDgy",
          "avatar_url": "https://avatars.githubusercontent.com/u/14957082?v=4",
          "gravatar_id": "",
          "url": "https://api.github.com/users/openai",
          "html_url": "https://github.com/openai",
          "followers_url": "https://api.github.com/users/openai/followers",
          "following_url": "https://api.github.com/users/openai/following{/other_user}",
          "gists_url": "https://api.github.com/users/openai/gists{/gist_id}",
          "starred_url": "https://api.github.com/users/openai/starred{/owner}{/repo}",
          "subscriptions_url": "https://api.github.com/users/openai/subscriptions",
          "organizations_url": "https://api.github.com/users/openai/orgs",
          "repos_url": "https://api.github.com/users/openai/repos",
          "events_url": "https://api.github.com/users/openai/events{/privacy}",
          "received_events_url": "https://api.github.com/users/openai/received_events",
          "type": "Organization",
          "user_view_type": "public",
          "site_admin": false
        },
        "name": "ChatGPT Codex Connector",
        "description": "Bring ChatGPT and Codex to your GitHub repositories.",
        "external_url": "https://www.chatgpt.com",
        "html_url": "https://github.com/apps/chatgpt-codex-connector",
        "created_at": "2025-02-14T01:37:05Z",
        "updated_at": "2026-04-20T16:37:15Z",
        "permissions": {
          "actions": "write",
          "checks": "read",
          "contents": "write",
          "emails": "read",
          "issues": "write",
          "metadata": "read",
          "pull_requests": "write",
          "statuses": "read",
          "workflows": "write"
        },
        "events": [
          "check_run",
          "check_suite",
          "commit_comment",
          "issues",
          "issue_comment",
          "pull_request",
          "pull_request_review",
          "pull_request_review_comment",
          "pull_request_review_thread",
          "repository",
          "status",
          "sub_issues"
        ]
      }
    },
    {
      "id": 25113521098,
      "node_id": "LE_lADOSNUxQM8AAAABBJG0Xc8AAAAF2OHryg",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25113521098",
      "actor": {
        "login": "Luis85",
        "id": 3923861,
        "node_id": "MDQ6VXNlcjM5MjM4NjE=",
        "avatar_url": "https://avatars.githubusercontent.com/u/3923861?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/Luis85",
        "html_url": "https://github.com/Luis85",
        "followers_url": "https://api.github.com/users/Luis85/followers",
        "following_url": "https://api.github.com/users/Luis85/following{/other_user}",
        "gists_url": "https://api.github.com/users/Luis85/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/Luis85/starred{/owner}{/repo}",
        "subscriptions_url": "https://api.github.com/users/Luis85/subscriptions",
        "organizations_url": "https://api.github.com/users/Luis85/orgs",
        "repos_url": "https://api.github.com/users/Luis85/repos",
        "events_url": "https://api.github.com/users/Luis85/events{/privacy}",
        "received_events_url": "https://api.github.com/users/Luis85/received_events",
        "type": "User",
        "user_view_type": "public",
        "site_admin": false
      },
      "event": "labeled",
      "commit_id": null,
      "commit_url": null,
      "created_at": "2026-05-03T22:37:26Z",
      "label": {
        "name": "roadmap",
        "color": "5319e7"
      },
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/255",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/255/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/255/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/255/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/issues/255",
        "id": 4371625053,
        "node_id": "I_kwDOSNUxQM8AAAABBJG0XQ",
        "number": 255,
        "title": "feat(branch): adopt Shape B branching model (develop/main/demo)",
        "user": {
          "login": "Luis85",
          "id": 3923861,
          "node_id": "MDQ6VXNlcjM5MjM4NjE=",
          "avatar_url": "https://avatars.githubusercontent.com/u/3923861?v=4",
          "gravatar_id": "",
          "url": "https://api.github.com/users/Luis85",
          "html_url": "https://github.com/Luis85",
          "followers_url": "https://api.github.com/users/Luis85/followers",
          "following_url": "https://api.github.com/users/Luis85/following{/other_user}",
          "gists_url": "https://api.github.com/users/Luis85/gists{/gist_id}",
          "starred_url": "https://api.github.com/users/Luis85/starred{/owner}{/repo}",
          "subscriptions_url": "https://api.github.com/users/Luis85/subscriptions",
          "organizations_url": "https://api.github.com/users/Luis85/orgs",
          "repos_url": "https://api.github.com/users/Luis85/repos",
          "events_url": "https://api.github.com/users/Luis85/events{/privacy}",
          "received_events_url": "https://api.github.com/users/Luis85/received_events",
          "type": "User",
          "user_view_type": "public",
          "site_admin": false
        },
        "labels": [
          {
            "id": 10796282344,
            "node_id": "LA_kwDOSNUxQM8AAAACg4Ix6A",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/enhancement",
            "name": "enhancement",
            "color": "a2eeef",
            "default": true,
            "description": "New feature or request"
          },
          {
            "id": 10832181916,
            "node_id": "LA_kwDOSNUxQM8AAAAChaX6nA",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap",
            "name": "roadmap",
            "color": "5319e7",
            "default": false,
            "description": "Roadmap epic / version-tracking issue"
          },
          {
            "id": 10845759248,
            "node_id": "LA_kwDOSNUxQM8AAAAChnUnEA",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/P1",
            "name": "P1",
            "color": "b60205",
            "default": false,
            "description": "Critical / blocks current release"
          },
          {
            "id": 10853948731,
            "node_id": "LA_kwDOSNUxQM8AAAAChvIdOw",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/track:specorator-improvement",
            "name": "track:specorator-improvement",
            "color": "0E8A16",
            "default": false,
            "description": "Improvement to the Specorator template itself"
          }
        ],
        "state": "closed",
        "locked": false,
        "assignees": [],
        "milestone": null,
        "comments": 1,
        "created_at": "2026-05-03T11:26:16Z",
        "updated_at": "2026-05-03T23:01:52Z",
        "closed_at": "2026-05-03T23:01:52Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "sub_issues_summary": {
          "total": 0,
          "completed": 0,
          "percent_completed": 0
        },
        "issue_dependencies_summary": {
          "blocked_by": 0,
          "total_blocked_by": 0,
          "blocking": 0,
          "total_blocking": 0
        },
        "body": "## Summary\n\nSelectively adopt the [specorator](https://github.com/Luis85/specorator) branching model into the agentic-workflow template (Shape B topology). Stages 1–4 are complete and merged via PR #256. This issue tracks implementation (Stages 5–11).\n\n## Grill-resolved scope decisions\n\n| Axis | Decision |\n|---|---|\n| Shape B (`develop`/`main`/`demo`) | **In** — supersede ADR-0020 |\n| `release/vX.Y.Z` branch | **Drop** — `develop`→`main` PR is the promotion |\n| Prefix rename `feat/` → `feature/` | **Out** — keep `feat/` |\n| Squash merge default | **Out** — keep merge commits + parallel-PR rule |\n| Tag scheme `vX.Y.Z` → `X.Y.Z` | **Deferred** — after #233 closes |\n| PR target flip → `develop` | **In** (bundled with Shape B) |\n| Pages source flip → `demo` | **In** (bundled with Shape B) |\n\n## Spec artifacts (on `main` via PR #256)\n\n- [`specs/shape-b-branching-adoption/idea.md`](../../blob/main/specs/shape-b-branching-adoption/idea.md)\n- [`specs/shape-b-branching-adoption/research.md`](../../blob/main/specs/shape-b-branching-adoption/research.md)\n- [`specs/shape-b-branching-adoption/requirements.md`](../../blob/main/specs/shape-b-branching-adoption/requirements.md)\n- [`specs/shape-b-branching-adoption/design.md`](../../blob/main/specs/shape-b-branching-adoption/design.md)\n- [`docs/adr/0027-adopt-shape-b-branching-model.md`](../../blob/main/docs/adr/0027-adopt-shape-b-branching-model.md) — supersedes ADR-0020\n\n## Architecture decisions (ADR-0027)\n\n- **`demo` promotion**: manual `chore/promote-demo` PR per release (no CI auto-trigger — single-maintainer, avoids credential surface on protected branch)\n- **Branch protection mechanism**: GitHub Rulesets (not legacy rules) — one ruleset covering `main`+`develop`+`demo`, available on free-tier public repos\n\n## Implementation rollout sequence (Stages 5–11)\n\nOrdered; each step non-destructive:\n\n1. Pre-condition: verify `release/v0.5.0` absent on remote (`git ls-remote --heads origin release/v0.5.0`)\n2. Create `develop` from `main` HEAD: `git push origin <main-SHA>:refs/heads/develop`\n3. Create `demo` from `main` HEAD: `git push origin <main-SHA>:refs/heads/demo`\n4. Update `.claude/settings.json` — add `demo` push-deny; remove `release/*` push-allow\n5. Update `docs/branching.md` — Shape B active; Shape A retained as adopter option\n6. Update `docs/worktrees.md`, `AGENTS.md`, `CLAUDE.md` — name `develop` as cut-from branch\n7. Update `agents/operational/docs-review-bot/PROMPT.md` — 1-line `develop` reference fix\n8. Update bot scheduler configs (review-bot, plan-recon-bot, dep-triage-bot, actions-bump-bot) — pass `develop` as integration-branch arg\n9. Update GitHub Pages environment (Settings UI) — add `demo` to allow-list before workflow flip\n10. Update `.github/workflows/pages.yml` — trigger on `demo` not `main`\n11. Create GitHub Ruleset — one ruleset for `main`+`develop`+`demo`, restrict direct push, maintainer bypass\n12. Verify gate (`npm run verify`) green on all changed files\n\n## Requirements (15 must/should)\n\n`REQ-BRANCH-001`–`REQ-BRANCH-015`. Full EARS clauses in `requirements.md`.\n\n**Must:** 001 (PR target), 002 (`develop` deny), 003 (`demo` deny), 004 (pages.yml flip), 005 (`release/*` drop from docs), 006 (`develop` seed), 007 (branching.md Shape B active), 008 (docs-review-bot PROMPT), 009 (bot schedulers), 010 (ADR-0027), 014 (`demo` seed)\n\n**Should:** 011 (`release/*` allow removed from settings), 012 (worktrees.md), 013 (`release/v0.5.0` cleanup), 015 (AGENTS.md + CLAUDE.md)\n\n## NFRs\n\n- NFR-BRANCH-001/002: non-destructive branch seeding (zero commits rewritten)\n- NFR-BRANCH-003: all files consistent with Shape B on merge\n- NFR-BRANCH-004: ADR-0020 `status: Superseded` in same PR as ADR-0027\n- NFR-BRANCH-005: deny-list surface not shorter post-change\n- NFR-BRANCH-006: Pages continuity — `demo` branch + GitHub Pages env allow-list updated before `pages.yml` flips\n\n## Gates\n\n- [x] #233 (v0.5 immutable-release recovery) closed\n- [x] Spec PR #256 (`docs/shape-b-branching-adoption`) merged\n- [ ] `/spec:specify` run (spec.md + implementation-ready interfaces)\n- [ ] `/spec:tasks` run (TDD-ordered task list)\n- [ ] Implementation (Stages 7–11)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/255/reactions",
          "total_count": 0,
          "+1": 0,
          "-1": 0,
          "laugh": 0,
          "hooray": 0,
          "confused": 0,
          "heart": 0,
          "rocket": 0,
          "eyes": 0
        },
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/255/timeline",
        "performed_via_github_app": null,
        "state_reason": "completed",
        "pinned_comment": null
      },
      "performed_via_github_app": {
        "id": 1144995,
        "client_id": "Iv23liVemv8A9if9v0F2",
        "slug": "chatgpt-codex-connector",
        "node_id": "A_kwHOAOQ6Gs4AEXij",
        "owner": {
          "login": "openai",
          "id": 14957082,
          "node_id": "MDEyOk9yZ2FuaXphdGlvbjE0OTU3MDgy",
          "avatar_url": "https://avatars.githubusercontent.com/u/14957082?v=4",
          "gravatar_id": "",
          "url": "https://api.github.com/users/openai",
          "html_url": "https://github.com/openai",
          "followers_url": "https://api.github.com/users/openai/followers",
          "following_url": "https://api.github.com/users/openai/following{/other_user}",
          "gists_url": "https://api.github.com/users/openai/gists{/gist_id}",
          "starred_url": "https://api.github.com/users/openai/starred{/owner}{/repo}",
          "subscriptions_url": "https://api.github.com/users/openai/subscriptions",
          "organizations_url": "https://api.github.com/users/openai/orgs",
          "repos_url": "https://api.github.com/users/openai/repos",
          "events_url": "https://api.github.com/users/openai/events{/privacy}",
          "received_events_url": "https://api.github.com/users/openai/received_events",
          "type": "Organization",
          "user_view_type": "public",
          "site_admin": false
        },
        "name": "ChatGPT Codex Connector",
        "description": "Bring ChatGPT and Codex to your GitHub repositories.",
        "external_url": "https://www.chatgpt.com",
        "html_url": "https://github.com/apps/chatgpt-codex-connector",
        "created_at": "2025-02-14T01:37:05Z",
        "updated_at": "2026-04-20T16:37:15Z",
        "permissions": {
          "actions": "write",
          "checks": "read",
          "contents": "write",
          "emails": "read",
          "issues": "write",
          "metadata": "read",
          "pull_requests": "write",
          "statuses": "read",
          "workflows": "write"
        },
        "events": [
          "check_run",
          "check_suite",
          "commit_comment",
          "issues",
          "issue_comment",
          "pull_request",
          "pull_request_review",
          "pull_request_review_comment",
          "pull_request_review_thread",
          "repository",
          "status",
          "sub_issues"
        ]
      }
    },
    {
      "id": 25113521091,
      "node_id": "LE_lADOSNUxQM8AAAABBJG0Xc8AAAAF2OHrww",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25113521091",
      "actor": {
        "login": "Luis85",
        "id": 3923861,
        "node_id": "MDQ6VXNlcjM5MjM4NjE=",
        "avatar_url": "https://avatars.githubusercontent.com/u/3923861?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/Luis85",
        "html_url": "https://github.com/Luis85",
        "followers_url": "https://api.github.com/users/Luis85/followers",
        "following_url": "https://api.github.com/users/Luis85/following{/other_user}",
        "gists_url": "https://api.github.com/users/Luis85/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/Luis85/starred{/owner}{/repo}",
        "subscriptions_url": "https://api.github.com/users/Luis85/subscriptions",
        "organizations_url": "https://api.github.com/users/Luis85/orgs",
        "repos_url": "https://api.github.com/users/Luis85/repos",
        "events_url": "https://api.github.com/users/Luis85/events{/privacy}",
        "received_events_url": "https://api.github.com/users/Luis85/received_events",
        "type": "User",
        "user_view_type": "public",
        "site_admin": false
      },
      "event": "labeled",
      "commit_id": null,
      "commit_url": null,
      "created_at": "2026-05-03T22:37:26Z",
      "label": {
        "name": "P1",
        "color": "b60205"
      },
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/255",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/255/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/255/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/255/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/issues/255",
        "id": 4371625053,
        "node_id": "I_kwDOSNUxQM8AAAABBJG0XQ",
        "number": 255,
        "title": "feat(branch): adopt Shape B branching model (develop/main/demo)",
        "user": {
          "login": "Luis85",
          "id": 3923861,
          "node_id": "MDQ6VXNlcjM5MjM4NjE=",
          "avatar_url": "https://avatars.githubusercontent.com/u/3923861?v=4",
          "gravatar_id": "",
          "url": "https://api.github.com/users/Luis85",
          "html_url": "https://github.com/Luis85",
          "followers_url": "https://api.github.com/users/Luis85/followers",
          "following_url": "https://api.github.com/users/Luis85/following{/other_user}",
          "gists_url": "https://api.github.com/users/Luis85/gists{/gist_id}",
          "starred_url": "https://api.github.com/users/Luis85/starred{/owner}{/repo}",
          "subscriptions_url": "https://api.github.com/users/Luis85/subscriptions",
          "organizations_url": "https://api.github.com/users/Luis85/orgs",
          "repos_url": "https://api.github.com/users/Luis85/repos",
          "events_url": "https://api.github.com/users/Luis85/events{/privacy}",
          "received_events_url": "https://api.github.com/users/Luis85/received_events",
          "type": "User",
          "user_view_type": "public",
          "site_admin": false
        },
        "labels": [
          {
            "id": 10796282344,
            "node_id": "LA_kwDOSNUxQM8AAAACg4Ix6A",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/enhancement",
            "name": "enhancement",
            "color": "a2eeef",
            "default": true,
            "description": "New feature or request"
          },
          {
            "id": 10832181916,
            "node_id": "LA_kwDOSNUxQM8AAAAChaX6nA",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap",
            "name": "roadmap",
            "color": "5319e7",
            "default": false,
            "description": "Roadmap epic / version-tracking issue"
          },
          {
            "id": 10845759248,
            "node_id": "LA_kwDOSNUxQM8AAAAChnUnEA",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/P1",
            "name": "P1",
            "color": "b60205",
            "default": false,
            "description": "Critical / blocks current release"
          },
          {
            "id": 10853948731,
            "node_id": "LA_kwDOSNUxQM8AAAAChvIdOw",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/track:specorator-improvement",
            "name": "track:specorator-improvement",
            "color": "0E8A16",
            "default": false,
            "description": "Improvement to the Specorator template itself"
          }
        ],
        "state": "closed",
        "locked": false,
        "assignees": [],
        "milestone": null,
        "comments": 1,
        "created_at": "2026-05-03T11:26:16Z",
        "updated_at": "2026-05-03T23:01:52Z",
        "closed_at": "2026-05-03T23:01:52Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "sub_issues_summary": {
          "total": 0,
          "completed": 0,
          "percent_completed": 0
        },
        "issue_dependencies_summary": {
          "blocked_by": 0,
          "total_blocked_by": 0,
          "blocking": 0,
          "total_blocking": 0
        },
        "body": "## Summary\n\nSelectively adopt the [specorator](https://github.com/Luis85/specorator) branching model into the agentic-workflow template (Shape B topology). Stages 1–4 are complete and merged via PR #256. This issue tracks implementation (Stages 5–11).\n\n## Grill-resolved scope decisions\n\n| Axis | Decision |\n|---|---|\n| Shape B (`develop`/`main`/`demo`) | **In** — supersede ADR-0020 |\n| `release/vX.Y.Z` branch | **Drop** — `develop`→`main` PR is the promotion |\n| Prefix rename `feat/` → `feature/` | **Out** — keep `feat/` |\n| Squash merge default | **Out** — keep merge commits + parallel-PR rule |\n| Tag scheme `vX.Y.Z` → `X.Y.Z` | **Deferred** — after #233 closes |\n| PR target flip → `develop` | **In** (bundled with Shape B) |\n| Pages source flip → `demo` | **In** (bundled with Shape B) |\n\n## Spec artifacts (on `main` via PR #256)\n\n- [`specs/shape-b-branching-adoption/idea.md`](../../blob/main/specs/shape-b-branching-adoption/idea.md)\n- [`specs/shape-b-branching-adoption/research.md`](../../blob/main/specs/shape-b-branching-adoption/research.md)\n- [`specs/shape-b-branching-adoption/requirements.md`](../../blob/main/specs/shape-b-branching-adoption/requirements.md)\n- [`specs/shape-b-branching-adoption/design.md`](../../blob/main/specs/shape-b-branching-adoption/design.md)\n- [`docs/adr/0027-adopt-shape-b-branching-model.md`](../../blob/main/docs/adr/0027-adopt-shape-b-branching-model.md) — supersedes ADR-0020\n\n## Architecture decisions (ADR-0027)\n\n- **`demo` promotion**: manual `chore/promote-demo` PR per release (no CI auto-trigger — single-maintainer, avoids credential surface on protected branch)\n- **Branch protection mechanism**: GitHub Rulesets (not legacy rules) — one ruleset covering `main`+`develop`+`demo`, available on free-tier public repos\n\n## Implementation rollout sequence (Stages 5–11)\n\nOrdered; each step non-destructive:\n\n1. Pre-condition: verify `release/v0.5.0` absent on remote (`git ls-remote --heads origin release/v0.5.0`)\n2. Create `develop` from `main` HEAD: `git push origin <main-SHA>:refs/heads/develop`\n3. Create `demo` from `main` HEAD: `git push origin <main-SHA>:refs/heads/demo`\n4. Update `.claude/settings.json` — add `demo` push-deny; remove `release/*` push-allow\n5. Update `docs/branching.md` — Shape B active; Shape A retained as adopter option\n6. Update `docs/worktrees.md`, `AGENTS.md`, `CLAUDE.md` — name `develop` as cut-from branch\n7. Update `agents/operational/docs-review-bot/PROMPT.md` — 1-line `develop` reference fix\n8. Update bot scheduler configs (review-bot, plan-recon-bot, dep-triage-bot, actions-bump-bot) — pass `develop` as integration-branch arg\n9. Update GitHub Pages environment (Settings UI) — add `demo` to allow-list before workflow flip\n10. Update `.github/workflows/pages.yml` — trigger on `demo` not `main`\n11. Create GitHub Ruleset — one ruleset for `main`+`develop`+`demo`, restrict direct push, maintainer bypass\n12. Verify gate (`npm run verify`) green on all changed files\n\n## Requirements (15 must/should)\n\n`REQ-BRANCH-001`–`REQ-BRANCH-015`. Full EARS clauses in `requirements.md`.\n\n**Must:** 001 (PR target), 002 (`develop` deny), 003 (`demo` deny), 004 (pages.yml flip), 005 (`release/*` drop from docs), 006 (`develop` seed), 007 (branching.md Shape B active), 008 (docs-review-bot PROMPT), 009 (bot schedulers), 010 (ADR-0027), 014 (`demo` seed)\n\n**Should:** 011 (`release/*` allow removed from settings), 012 (worktrees.md), 013 (`release/v0.5.0` cleanup), 015 (AGENTS.md + CLAUDE.md)\n\n## NFRs\n\n- NFR-BRANCH-001/002: non-destructive branch seeding (zero commits rewritten)\n- NFR-BRANCH-003: all files consistent with Shape B on merge\n- NFR-BRANCH-004: ADR-0020 `status: Superseded` in same PR as ADR-0027\n- NFR-BRANCH-005: deny-list surface not shorter post-change\n- NFR-BRANCH-006: Pages continuity — `demo` branch + GitHub Pages env allow-list updated before `pages.yml` flips\n\n## Gates\n\n- [x] #233 (v0.5 immutable-release recovery) closed\n- [x] Spec PR #256 (`docs/shape-b-branching-adoption`) merged\n- [ ] `/spec:specify` run (spec.md + implementation-ready interfaces)\n- [ ] `/spec:tasks` run (TDD-ordered task list)\n- [ ] Implementation (Stages 7–11)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/255/reactions",
          "total_count": 0,
          "+1": 0,
          "-1": 0,
          "laugh": 0,
          "hooray": 0,
          "confused": 0,
          "heart": 0,
          "rocket": 0,
          "eyes": 0
        },
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/255/timeline",
        "performed_via_github_app": null,
        "state_reason": "completed",
        "pinned_comment": null
      },
      "performed_via_github_app": {
        "id": 1144995,
        "client_id": "Iv23liVemv8A9if9v0F2",
        "slug": "chatgpt-codex-connector",
        "node_id": "A_kwHOAOQ6Gs4AEXij",
        "owner": {
          "login": "openai",
          "id": 14957082,
          "node_id": "MDEyOk9yZ2FuaXphdGlvbjE0OTU3MDgy",
          "avatar_url": "https://avatars.githubusercontent.com/u/14957082?v=4",
          "gravatar_id": "",
          "url": "https://api.github.com/users/openai",
          "html_url": "https://github.com/openai",
          "followers_url": "https://api.github.com/users/openai/followers",
          "following_url": "https://api.github.com/users/openai/following{/other_user}",
          "gists_url": "https://api.github.com/users/openai/gists{/gist_id}",
          "starred_url": "https://api.github.com/users/openai/starred{/owner}{/repo}",
          "subscriptions_url": "https://api.github.com/users/openai/subscriptions",
          "organizations_url": "https://api.github.com/users/openai/orgs",
          "repos_url": "https://api.github.com/users/openai/repos",
          "events_url": "https://api.github.com/users/openai/events{/privacy}",
          "received_events_url": "https://api.github.com/users/openai/received_events",
          "type": "Organization",
          "user_view_type": "public",
          "site_admin": false
        },
        "name": "ChatGPT Codex Connector",
        "description": "Bring ChatGPT and Codex to your GitHub repositories.",
        "external_url": "https://www.chatgpt.com",
        "html_url": "https://github.com/apps/chatgpt-codex-connector",
        "created_at": "2025-02-14T01:37:05Z",
        "updated_at": "2026-04-20T16:37:15Z",
        "permissions": {
          "actions": "write",
          "checks": "read",
          "contents": "write",
          "emails": "read",
          "issues": "write",
          "metadata": "read",
          "pull_requests": "write",
          "statuses": "read",
          "workflows": "write"
        },
        "events": [
          "check_run",
          "check_suite",
          "commit_comment",
          "issues",
          "issue_comment",
          "pull_request",
          "pull_request_review",
          "pull_request_review_comment",
          "pull_request_review_thread",
          "repository",
          "status",
          "sub_issues"
        ]
      }
    },
    {
      "id": 25113521082,
      "node_id": "LE_lADOSNUxQM8AAAABBJG0Xc8AAAAF2OHrug",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25113521082",
      "actor": {
        "login": "Luis85",
        "id": 3923861,
        "node_id": "MDQ6VXNlcjM5MjM4NjE=",
        "avatar_url": "https://avatars.githubusercontent.com/u/3923861?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/Luis85",
        "html_url": "https://github.com/Luis85",
        "followers_url": "https://api.github.com/users/Luis85/followers",
        "following_url": "https://api.github.com/users/Luis85/following{/other_user}",
        "gists_url": "https://api.github.com/users/Luis85/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/Luis85/starred{/owner}{/repo}",
        "subscriptions_url": "https://api.github.com/users/Luis85/subscriptions",
        "organizations_url": "https://api.github.com/users/Luis85/orgs",
        "repos_url": "https://api.github.com/users/Luis85/repos",
        "events_url": "https://api.github.com/users/Luis85/events{/privacy}",
        "received_events_url": "https://api.github.com/users/Luis85/received_events",
        "type": "User",
        "user_view_type": "public",
        "site_admin": false
      },
      "event": "labeled",
      "commit_id": null,
      "commit_url": null,
      "created_at": "2026-05-03T22:37:26Z",
      "label": {
        "name": "enhancement",
        "color": "a2eeef"
      },
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/255",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/255/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/255/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/255/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/issues/255",
        "id": 4371625053,
        "node_id": "I_kwDOSNUxQM8AAAABBJG0XQ",
        "number": 255,
        "title": "feat(branch): adopt Shape B branching model (develop/main/demo)",
        "user": {
          "login": "Luis85",
          "id": 3923861,
          "node_id": "MDQ6VXNlcjM5MjM4NjE=",
          "avatar_url": "https://avatars.githubusercontent.com/u/3923861?v=4",
          "gravatar_id": "",
          "url": "https://api.github.com/users/Luis85",
          "html_url": "https://github.com/Luis85",
          "followers_url": "https://api.github.com/users/Luis85/followers",
          "following_url": "https://api.github.com/users/Luis85/following{/other_user}",
          "gists_url": "https://api.github.com/users/Luis85/gists{/gist_id}",
          "starred_url": "https://api.github.com/users/Luis85/starred{/owner}{/repo}",
          "subscriptions_url": "https://api.github.com/users/Luis85/subscriptions",
          "organizations_url": "https://api.github.com/users/Luis85/orgs",
          "repos_url": "https://api.github.com/users/Luis85/repos",
          "events_url": "https://api.github.com/users/Luis85/events{/privacy}",
          "received_events_url": "https://api.github.com/users/Luis85/received_events",
          "type": "User",
          "user_view_type": "public",
          "site_admin": false
        },
        "labels": [
          {
            "id": 10796282344,
            "node_id": "LA_kwDOSNUxQM8AAAACg4Ix6A",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/enhancement",
            "name": "enhancement",
            "color": "a2eeef",
            "default": true,
            "description": "New feature or request"
          },
          {
            "id": 10832181916,
            "node_id": "LA_kwDOSNUxQM8AAAAChaX6nA",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap",
            "name": "roadmap",
            "color": "5319e7",
            "default": false,
            "description": "Roadmap epic / version-tracking issue"
          },
          {
            "id": 10845759248,
            "node_id": "LA_kwDOSNUxQM8AAAAChnUnEA",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/P1",
            "name": "P1",
            "color": "b60205",
            "default": false,
            "description": "Critical / blocks current release"
          },
          {
            "id": 10853948731,
            "node_id": "LA_kwDOSNUxQM8AAAAChvIdOw",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/track:specorator-improvement",
            "name": "track:specorator-improvement",
            "color": "0E8A16",
            "default": false,
            "description": "Improvement to the Specorator template itself"
          }
        ],
        "state": "closed",
        "locked": false,
        "assignees": [],
        "milestone": null,
        "comments": 1,
        "created_at": "2026-05-03T11:26:16Z",
        "updated_at": "2026-05-03T23:01:52Z",
        "closed_at": "2026-05-03T23:01:52Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "sub_issues_summary": {
          "total": 0,
          "completed": 0,
          "percent_completed": 0
        },
        "issue_dependencies_summary": {
          "blocked_by": 0,
          "total_blocked_by": 0,
          "blocking": 0,
          "total_blocking": 0
        },
        "body": "## Summary\n\nSelectively adopt the [specorator](https://github.com/Luis85/specorator) branching model into the agentic-workflow template (Shape B topology). Stages 1–4 are complete and merged via PR #256. This issue tracks implementation (Stages 5–11).\n\n## Grill-resolved scope decisions\n\n| Axis | Decision |\n|---|---|\n| Shape B (`develop`/`main`/`demo`) | **In** — supersede ADR-0020 |\n| `release/vX.Y.Z` branch | **Drop** — `develop`→`main` PR is the promotion |\n| Prefix rename `feat/` → `feature/` | **Out** — keep `feat/` |\n| Squash merge default | **Out** — keep merge commits + parallel-PR rule |\n| Tag scheme `vX.Y.Z` → `X.Y.Z` | **Deferred** — after #233 closes |\n| PR target flip → `develop` | **In** (bundled with Shape B) |\n| Pages source flip → `demo` | **In** (bundled with Shape B) |\n\n## Spec artifacts (on `main` via PR #256)\n\n- [`specs/shape-b-branching-adoption/idea.md`](../../blob/main/specs/shape-b-branching-adoption/idea.md)\n- [`specs/shape-b-branching-adoption/research.md`](../../blob/main/specs/shape-b-branching-adoption/research.md)\n- [`specs/shape-b-branching-adoption/requirements.md`](../../blob/main/specs/shape-b-branching-adoption/requirements.md)\n- [`specs/shape-b-branching-adoption/design.md`](../../blob/main/specs/shape-b-branching-adoption/design.md)\n- [`docs/adr/0027-adopt-shape-b-branching-model.md`](../../blob/main/docs/adr/0027-adopt-shape-b-branching-model.md) — supersedes ADR-0020\n\n## Architecture decisions (ADR-0027)\n\n- **`demo` promotion**: manual `chore/promote-demo` PR per release (no CI auto-trigger — single-maintainer, avoids credential surface on protected branch)\n- **Branch protection mechanism**: GitHub Rulesets (not legacy rules) — one ruleset covering `main`+`develop`+`demo`, available on free-tier public repos\n\n## Implementation rollout sequence (Stages 5–11)\n\nOrdered; each step non-destructive:\n\n1. Pre-condition: verify `release/v0.5.0` absent on remote (`git ls-remote --heads origin release/v0.5.0`)\n2. Create `develop` from `main` HEAD: `git push origin <main-SHA>:refs/heads/develop`\n3. Create `demo` from `main` HEAD: `git push origin <main-SHA>:refs/heads/demo`\n4. Update `.claude/settings.json` — add `demo` push-deny; remove `release/*` push-allow\n5. Update `docs/branching.md` — Shape B active; Shape A retained as adopter option\n6. Update `docs/worktrees.md`, `AGENTS.md`, `CLAUDE.md` — name `develop` as cut-from branch\n7. Update `agents/operational/docs-review-bot/PROMPT.md` — 1-line `develop` reference fix\n8. Update bot scheduler configs (review-bot, plan-recon-bot, dep-triage-bot, actions-bump-bot) — pass `develop` as integration-branch arg\n9. Update GitHub Pages environment (Settings UI) — add `demo` to allow-list before workflow flip\n10. Update `.github/workflows/pages.yml` — trigger on `demo` not `main`\n11. Create GitHub Ruleset — one ruleset for `main`+`develop`+`demo`, restrict direct push, maintainer bypass\n12. Verify gate (`npm run verify`) green on all changed files\n\n## Requirements (15 must/should)\n\n`REQ-BRANCH-001`–`REQ-BRANCH-015`. Full EARS clauses in `requirements.md`.\n\n**Must:** 001 (PR target), 002 (`develop` deny), 003 (`demo` deny), 004 (pages.yml flip), 005 (`release/*` drop from docs), 006 (`develop` seed), 007 (branching.md Shape B active), 008 (docs-review-bot PROMPT), 009 (bot schedulers), 010 (ADR-0027), 014 (`demo` seed)\n\n**Should:** 011 (`release/*` allow removed from settings), 012 (worktrees.md), 013 (`release/v0.5.0` cleanup), 015 (AGENTS.md + CLAUDE.md)\n\n## NFRs\n\n- NFR-BRANCH-001/002: non-destructive branch seeding (zero commits rewritten)\n- NFR-BRANCH-003: all files consistent with Shape B on merge\n- NFR-BRANCH-004: ADR-0020 `status: Superseded` in same PR as ADR-0027\n- NFR-BRANCH-005: deny-list surface not shorter post-change\n- NFR-BRANCH-006: Pages continuity — `demo` branch + GitHub Pages env allow-list updated before `pages.yml` flips\n\n## Gates\n\n- [x] #233 (v0.5 immutable-release recovery) closed\n- [x] Spec PR #256 (`docs/shape-b-branching-adoption`) merged\n- [ ] `/spec:specify` run (spec.md + implementation-ready interfaces)\n- [ ] `/spec:tasks` run (TDD-ordered task list)\n- [ ] Implementation (Stages 7–11)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/255/reactions",
          "total_count": 0,
          "+1": 0,
          "-1": 0,
          "laugh": 0,
          "hooray": 0,
          "confused": 0,
          "heart": 0,
          "rocket": 0,
          "eyes": 0
        },
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/255/timeline",
        "performed_via_github_app": null,
        "state_reason": "completed",
        "pinned_comment": null
      },
      "performed_via_github_app": {
        "id": 1144995,
        "client_id": "Iv23liVemv8A9if9v0F2",
        "slug": "chatgpt-codex-connector",
        "node_id": "A_kwHOAOQ6Gs4AEXij",
        "owner": {
          "login": "openai",
          "id": 14957082,
          "node_id": "MDEyOk9yZ2FuaXphdGlvbjE0OTU3MDgy",
          "avatar_url": "https://avatars.githubusercontent.com/u/14957082?v=4",
          "gravatar_id": "",
          "url": "https://api.github.com/users/openai",
          "html_url": "https://github.com/openai",
          "followers_url": "https://api.github.com/users/openai/followers",
          "following_url": "https://api.github.com/users/openai/following{/other_user}",
          "gists_url": "https://api.github.com/users/openai/gists{/gist_id}",
          "starred_url": "https://api.github.com/users/openai/starred{/owner}{/repo}",
          "subscriptions_url": "https://api.github.com/users/openai/subscriptions",
          "organizations_url": "https://api.github.com/users/openai/orgs",
          "repos_url": "https://api.github.com/users/openai/repos",
          "events_url": "https://api.github.com/users/openai/events{/privacy}",
          "received_events_url": "https://api.github.com/users/openai/received_events",
          "type": "Organization",
          "user_view_type": "public",
          "site_admin": false
        },
        "name": "ChatGPT Codex Connector",
        "description": "Bring ChatGPT and Codex to your GitHub repositories.",
        "external_url": "https://www.chatgpt.com",
        "html_url": "https://github.com/apps/chatgpt-codex-connector",
        "created_at": "2025-02-14T01:37:05Z",
        "updated_at": "2026-04-20T16:37:15Z",
        "permissions": {
          "actions": "write",
          "checks": "read",
          "contents": "write",
          "emails": "read",
          "issues": "write",
          "metadata": "read",
          "pull_requests": "write",
          "statuses": "read",
          "workflows": "write"
        },
        "events": [
          "check_run",
          "check_suite",
          "commit_comment",
          "issues",
          "issue_comment",
          "pull_request",
          "pull_request_review",
          "pull_request_review_comment",
          "pull_request_review_thread",
          "repository",
          "status",
          "sub_issues"
        ]
      }
    }
  ]
}
```

</details>
