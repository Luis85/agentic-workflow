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

# feat(branch): adopt Shape B branching model — develop/main/demo (partial)

Source: https://github.com/Luis85/agentic-workflow/pull/291

## Body

Closes #255.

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
- Remaining failure: `check:traceability` reports 53 pre-existing traceability diagnostics in `specs/shape-b-branching-adoption/` (duplicate NFR/TEST IDs and missing traceability fields). This needs a dedicated traceability cleanup before #291 can be considered green.

## Comments
_No comments._

## Issue Events

```json
[
  {
    "id": 25113755669,
    "node_id": "HRDE_lADOSNUxQM8AAAABBKiYzc8AAAAF2OWAFQ",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25113755669",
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
    "event": "head_ref_deleted",
    "commit_id": null,
    "commit_url": null,
    "created_at": "2026-05-03T23:01:53Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/291",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/291/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/291/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/291/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/291",
      "id": 4373125325,
      "node_id": "PR_kwDOSNUxQM7X1Tt4",
      "number": 291,
      "title": "feat(branch): adopt Shape B branching model — develop/main/demo (partial)",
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
      "labels": [],
      "state": "closed",
      "locked": false,
      "assignees": [],
      "milestone": null,
      "comments": 0,
      "created_at": "2026-05-03T22:11:15Z",
      "updated_at": "2026-05-03T23:01:53Z",
      "closed_at": "2026-05-03T23:01:51Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/291",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/291",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/291.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/291.patch",
        "merged_at": "2026-05-03T23:01:51Z"
      },
      "body": "Closes #255.\n\n## Current branch context\n\n- Base retargeted to `develop` on 2026-05-04 after Shape B became the repository default.\n- Merged `origin/develop` into head branch `feat/shape-b-branching-stage5` and pushed `c301ff1` during this refresh.\n- Observable repository state now has `develop` as default, with `main`, `develop`, and `demo` present.\n\n## What this PR does\n\nImplements all file changes for the Shape B branching adoption (ADR-0027). Spec and tasks are in `specs/shape-b-branching-adoption/`.\n\n### Changes included\n- `.claude/settings.json`: adds `demo` to push-deny list (7 new entries); removes `release/*` push-allow\n- `.github/workflows/pages.yml`: flips Pages trigger from `main` to `demo` (`demo` now exists; confirm the Pages environment allow-list before merge)\n- `.github/dependabot.yml`: adds `target-branch: develop` to both update blocks\n- `AGENTS.md` + `CLAUDE.md`: name `develop` as integration branch (topic PRs target `develop`)\n- `agents/operational/docs-review-bot/PROMPT.md`: `main` → `develop` reference\n- `docs/branching.md`: activates Shape B; retains Shape A as adopter option; references ADR-0027\n- `docs/worktrees.md`: cut-from example uses `origin/develop`\n- `docs/adr/0027`: status `proposed` → `Accepted`; ADR index updated\n- `docs/ci-automation.md` + `docs/security-ci.md`: anchor + prose follow-up\n\n### Human / repo-admin checks before merging\n\nObserved complete on 2026-05-04:\n\n1. `develop` branch exists.\n2. `demo` branch exists.\n3. Repository default branch is `develop`.\n4. Open PRs have been retargeted to `develop`.\n\nStill confirm before merge:\n\n1. GitHub Pages environment allow-list includes `demo`.\n2. GitHub Ruleset covers `develop` + `demo` (see `specs/shape-b-branching-adoption/spec.md` IF-11 for the exact PATCH payload).\n\nAfter this PR merges, the Pages workflow will deploy from `demo`, the deny list will protect all three branches, and `develop` remains the standard integration target.\n\n### Verify gate\n\nLatest local verification on `1f0dde6`:\n\n- `npm ci` passed in `.worktrees/shape-b-stage5`.\n- `npm run verify:changed` progressed through script typecheck/tests, automation registry, agents, links, ADR index, generated script docs, workflow docs, product page, frontmatter, Obsidian, and spec-state checks.\n- Remaining failure: `check:traceability` reports 53 pre-existing traceability diagnostics in `specs/shape-b-branching-adoption/` (duplicate NFR/TEST IDs and missing traceability fields). This needs a dedicated traceability cleanup before #291 can be considered green.",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/291/reactions",
        "total_count": 1,
        "+1": 1,
        "-1": 0,
        "laugh": 0,
        "hooray": 0,
        "confused": 0,
        "heart": 0,
        "rocket": 0,
        "eyes": 0
      },
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/291/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25113755449,
    "node_id": "CE_lADOSNUxQM8AAAABBKiYzc8AAAAF2OV_OQ",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25113755449",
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
    "created_at": "2026-05-03T23:01:51Z",
    "state_reason": null,
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/291",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/291/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/291/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/291/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/291",
      "id": 4373125325,
      "node_id": "PR_kwDOSNUxQM7X1Tt4",
      "number": 291,
      "title": "feat(branch): adopt Shape B branching model — develop/main/demo (partial)",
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
      "labels": [],
      "state": "closed",
      "locked": false,
      "assignees": [],
      "milestone": null,
      "comments": 0,
      "created_at": "2026-05-03T22:11:15Z",
      "updated_at": "2026-05-03T23:01:53Z",
      "closed_at": "2026-05-03T23:01:51Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/291",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/291",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/291.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/291.patch",
        "merged_at": "2026-05-03T23:01:51Z"
      },
      "body": "Closes #255.\n\n## Current branch context\n\n- Base retargeted to `develop` on 2026-05-04 after Shape B became the repository default.\n- Merged `origin/develop` into head branch `feat/shape-b-branching-stage5` and pushed `c301ff1` during this refresh.\n- Observable repository state now has `develop` as default, with `main`, `develop`, and `demo` present.\n\n## What this PR does\n\nImplements all file changes for the Shape B branching adoption (ADR-0027). Spec and tasks are in `specs/shape-b-branching-adoption/`.\n\n### Changes included\n- `.claude/settings.json`: adds `demo` to push-deny list (7 new entries); removes `release/*` push-allow\n- `.github/workflows/pages.yml`: flips Pages trigger from `main` to `demo` (`demo` now exists; confirm the Pages environment allow-list before merge)\n- `.github/dependabot.yml`: adds `target-branch: develop` to both update blocks\n- `AGENTS.md` + `CLAUDE.md`: name `develop` as integration branch (topic PRs target `develop`)\n- `agents/operational/docs-review-bot/PROMPT.md`: `main` → `develop` reference\n- `docs/branching.md`: activates Shape B; retains Shape A as adopter option; references ADR-0027\n- `docs/worktrees.md`: cut-from example uses `origin/develop`\n- `docs/adr/0027`: status `proposed` → `Accepted`; ADR index updated\n- `docs/ci-automation.md` + `docs/security-ci.md`: anchor + prose follow-up\n\n### Human / repo-admin checks before merging\n\nObserved complete on 2026-05-04:\n\n1. `develop` branch exists.\n2. `demo` branch exists.\n3. Repository default branch is `develop`.\n4. Open PRs have been retargeted to `develop`.\n\nStill confirm before merge:\n\n1. GitHub Pages environment allow-list includes `demo`.\n2. GitHub Ruleset covers `develop` + `demo` (see `specs/shape-b-branching-adoption/spec.md` IF-11 for the exact PATCH payload).\n\nAfter this PR merges, the Pages workflow will deploy from `demo`, the deny list will protect all three branches, and `develop` remains the standard integration target.\n\n### Verify gate\n\nLatest local verification on `1f0dde6`:\n\n- `npm ci` passed in `.worktrees/shape-b-stage5`.\n- `npm run verify:changed` progressed through script typecheck/tests, automation registry, agents, links, ADR index, generated script docs, workflow docs, product page, frontmatter, Obsidian, and spec-state checks.\n- Remaining failure: `check:traceability` reports 53 pre-existing traceability diagnostics in `specs/shape-b-branching-adoption/` (duplicate NFR/TEST IDs and missing traceability fields). This needs a dedicated traceability cleanup before #291 can be considered green.",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/291/reactions",
        "total_count": 1,
        "+1": 1,
        "-1": 0,
        "laugh": 0,
        "hooray": 0,
        "confused": 0,
        "heart": 0,
        "rocket": 0,
        "eyes": 0
      },
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/291/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25113755435,
    "node_id": "ME_lADOSNUxQM8AAAABBKiYzc8AAAAF2OV_Kw",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25113755435",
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
    "event": "merged",
    "commit_id": "47404db5575e9d26090740e9c6b8732ef642d856",
    "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/47404db5575e9d26090740e9c6b8732ef642d856",
    "created_at": "2026-05-03T23:01:51Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/291",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/291/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/291/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/291/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/291",
      "id": 4373125325,
      "node_id": "PR_kwDOSNUxQM7X1Tt4",
      "number": 291,
      "title": "feat(branch): adopt Shape B branching model — develop/main/demo (partial)",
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
      "labels": [],
      "state": "closed",
      "locked": false,
      "assignees": [],
      "milestone": null,
      "comments": 0,
      "created_at": "2026-05-03T22:11:15Z",
      "updated_at": "2026-05-03T23:01:53Z",
      "closed_at": "2026-05-03T23:01:51Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/291",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/291",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/291.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/291.patch",
        "merged_at": "2026-05-03T23:01:51Z"
      },
      "body": "Closes #255.\n\n## Current branch context\n\n- Base retargeted to `develop` on 2026-05-04 after Shape B became the repository default.\n- Merged `origin/develop` into head branch `feat/shape-b-branching-stage5` and pushed `c301ff1` during this refresh.\n- Observable repository state now has `develop` as default, with `main`, `develop`, and `demo` present.\n\n## What this PR does\n\nImplements all file changes for the Shape B branching adoption (ADR-0027). Spec and tasks are in `specs/shape-b-branching-adoption/`.\n\n### Changes included\n- `.claude/settings.json`: adds `demo` to push-deny list (7 new entries); removes `release/*` push-allow\n- `.github/workflows/pages.yml`: flips Pages trigger from `main` to `demo` (`demo` now exists; confirm the Pages environment allow-list before merge)\n- `.github/dependabot.yml`: adds `target-branch: develop` to both update blocks\n- `AGENTS.md` + `CLAUDE.md`: name `develop` as integration branch (topic PRs target `develop`)\n- `agents/operational/docs-review-bot/PROMPT.md`: `main` → `develop` reference\n- `docs/branching.md`: activates Shape B; retains Shape A as adopter option; references ADR-0027\n- `docs/worktrees.md`: cut-from example uses `origin/develop`\n- `docs/adr/0027`: status `proposed` → `Accepted`; ADR index updated\n- `docs/ci-automation.md` + `docs/security-ci.md`: anchor + prose follow-up\n\n### Human / repo-admin checks before merging\n\nObserved complete on 2026-05-04:\n\n1. `develop` branch exists.\n2. `demo` branch exists.\n3. Repository default branch is `develop`.\n4. Open PRs have been retargeted to `develop`.\n\nStill confirm before merge:\n\n1. GitHub Pages environment allow-list includes `demo`.\n2. GitHub Ruleset covers `develop` + `demo` (see `specs/shape-b-branching-adoption/spec.md` IF-11 for the exact PATCH payload).\n\nAfter this PR merges, the Pages workflow will deploy from `demo`, the deny list will protect all three branches, and `develop` remains the standard integration target.\n\n### Verify gate\n\nLatest local verification on `1f0dde6`:\n\n- `npm ci` passed in `.worktrees/shape-b-stage5`.\n- `npm run verify:changed` progressed through script typecheck/tests, automation registry, agents, links, ADR index, generated script docs, workflow docs, product page, frontmatter, Obsidian, and spec-state checks.\n- Remaining failure: `check:traceability` reports 53 pre-existing traceability diagnostics in `specs/shape-b-branching-adoption/` (duplicate NFR/TEST IDs and missing traceability fields). This needs a dedicated traceability cleanup before #291 can be considered green.",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/291/reactions",
        "total_count": 1,
        "+1": 1,
        "-1": 0,
        "laugh": 0,
        "hooray": 0,
        "confused": 0,
        "heart": 0,
        "rocket": 0,
        "eyes": 0
      },
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/291/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25113481349,
    "node_id": "BRCE_lADOSNUxQM8AAAABBKiYzc8AAAAF2OFQhQ",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25113481349",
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
    "event": "base_ref_changed",
    "commit_id": null,
    "commit_url": null,
    "created_at": "2026-05-03T22:33:09Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/291",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/291/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/291/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/291/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/291",
      "id": 4373125325,
      "node_id": "PR_kwDOSNUxQM7X1Tt4",
      "number": 291,
      "title": "feat(branch): adopt Shape B branching model — develop/main/demo (partial)",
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
      "labels": [],
      "state": "closed",
      "locked": false,
      "assignees": [],
      "milestone": null,
      "comments": 0,
      "created_at": "2026-05-03T22:11:15Z",
      "updated_at": "2026-05-03T23:01:53Z",
      "closed_at": "2026-05-03T23:01:51Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/291",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/291",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/291.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/291.patch",
        "merged_at": "2026-05-03T23:01:51Z"
      },
      "body": "Closes #255.\n\n## Current branch context\n\n- Base retargeted to `develop` on 2026-05-04 after Shape B became the repository default.\n- Merged `origin/develop` into head branch `feat/shape-b-branching-stage5` and pushed `c301ff1` during this refresh.\n- Observable repository state now has `develop` as default, with `main`, `develop`, and `demo` present.\n\n## What this PR does\n\nImplements all file changes for the Shape B branching adoption (ADR-0027). Spec and tasks are in `specs/shape-b-branching-adoption/`.\n\n### Changes included\n- `.claude/settings.json`: adds `demo` to push-deny list (7 new entries); removes `release/*` push-allow\n- `.github/workflows/pages.yml`: flips Pages trigger from `main` to `demo` (`demo` now exists; confirm the Pages environment allow-list before merge)\n- `.github/dependabot.yml`: adds `target-branch: develop` to both update blocks\n- `AGENTS.md` + `CLAUDE.md`: name `develop` as integration branch (topic PRs target `develop`)\n- `agents/operational/docs-review-bot/PROMPT.md`: `main` → `develop` reference\n- `docs/branching.md`: activates Shape B; retains Shape A as adopter option; references ADR-0027\n- `docs/worktrees.md`: cut-from example uses `origin/develop`\n- `docs/adr/0027`: status `proposed` → `Accepted`; ADR index updated\n- `docs/ci-automation.md` + `docs/security-ci.md`: anchor + prose follow-up\n\n### Human / repo-admin checks before merging\n\nObserved complete on 2026-05-04:\n\n1. `develop` branch exists.\n2. `demo` branch exists.\n3. Repository default branch is `develop`.\n4. Open PRs have been retargeted to `develop`.\n\nStill confirm before merge:\n\n1. GitHub Pages environment allow-list includes `demo`.\n2. GitHub Ruleset covers `develop` + `demo` (see `specs/shape-b-branching-adoption/spec.md` IF-11 for the exact PATCH payload).\n\nAfter this PR merges, the Pages workflow will deploy from `demo`, the deny list will protect all three branches, and `develop` remains the standard integration target.\n\n### Verify gate\n\nLatest local verification on `1f0dde6`:\n\n- `npm ci` passed in `.worktrees/shape-b-stage5`.\n- `npm run verify:changed` progressed through script typecheck/tests, automation registry, agents, links, ADR index, generated script docs, workflow docs, product page, frontmatter, Obsidian, and spec-state checks.\n- Remaining failure: `check:traceability` reports 53 pre-existing traceability diagnostics in `specs/shape-b-branching-adoption/` (duplicate NFR/TEST IDs and missing traceability fields). This needs a dedicated traceability cleanup before #291 can be considered green.",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/291/reactions",
        "total_count": 1,
        "+1": 1,
        "-1": 0,
        "laugh": 0,
        "hooray": 0,
        "confused": 0,
        "heart": 0,
        "rocket": 0,
        "eyes": 0
      },
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/291/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  }
]
```

## Reviews

### Review 4216910023

- Author: chatgpt-codex-connector[bot]
- State: COMMENTED
- Commit: 8687386fa73e7ba21de4336bab8dbf922d2bae95
- Submitted: 2026-05-03T22:13:24Z
- URL: https://github.com/Luis85/agentic-workflow/pull/291#pullrequestreview-4216910023


### 💡 Codex Review

Here are some automated review suggestions for this pull request.

**Reviewed commit:** `8687386fa7`
    

<details> <summary>ℹ️ About Codex in GitHub</summary>
<br/>

[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you
- Open a pull request for review
- Mark a draft as ready
- Comment "@codex review".

If Codex has suggestions, it will comment; otherwise it will react with 👍.




Codex can also answer questions or update the PR. Try commenting "@codex address that feedback".
            
</details>

### Review 4216937550

- Author: chatgpt-codex-connector[bot]
- State: COMMENTED
- Commit: 1f0dde635140ca7ffa002c3f4b391ff1e6309563
- Submitted: 2026-05-03T22:45:06Z
- URL: https://github.com/Luis85/agentic-workflow/pull/291#pullrequestreview-4216937550


### 💡 Codex Review

Here are some automated review suggestions for this pull request.

**Reviewed commit:** `1f0dde6351`
    

<details> <summary>ℹ️ About Codex in GitHub</summary>
<br/>

[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you
- Open a pull request for review
- Mark a draft as ready
- Comment "@codex review".

If Codex has suggestions, it will comment; otherwise it will react with 👍.




Codex can also answer questions or update the PR. Try commenting "@codex address that feedback".
            
</details>

## Review Comments

### Review Comment 3178848732

- Author: chatgpt-codex-connector[bot]
- Path: docs/branching.md
- Line: 40
- Commit: 465f618f382e14bb98fa52c9ca133884167fe2fb
- Created: 2026-05-03T22:13:25Z
- Updated: 2026-05-03T22:13:25Z
- URL: https://github.com/Luis85/agentic-workflow/pull/291#discussion_r3178848732

```diff
@@ -33,7 +37,7 @@ The default `.claude/settings.json` shipped with this template denies pushes to
 | `refactor/` | Internal change, no behaviour change. |
 | `chore/` | Dependencies, tooling, CI, repo maintenance. |
 | `docs/` | Documentation only. |
-| `release/` | Versioned release prep — see [Release branches](#release-branches-releasevxyz). |
+| `release/` | *(Shape A only)* Versioned release prep — see [Release path under Shape B](#release-path-under-shape-b) for the active flow and the Shape A historical callout. Not used under Shape B; promotion replaces the dedicated release branch. |
```

**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Align release branch support with permission allowlist**

This update keeps `release/` documented as a valid topic prefix for Shape A, but the same commit removes `git push ... release/*` from `.claude/settings.json` allow rules. In Claude Code’s default permission flow, that means release-branch pushes will no longer be pre-approved as documented, so the stated “both shapes are supported” contract is inconsistent and can block or interrupt Shape A release flows unless users manually override permissions.

Useful? React with 👍 / 👎.

### Review Comment 3178884184

- Author: chatgpt-codex-connector[bot]
- Path: docs/security-ci.md
- Line: 96
- Commit: 28a4206968f232b600fab202633e3bb46f6c5aaa
- Created: 2026-05-03T22:45:06Z
- Updated: 2026-05-03T22:45:06Z
- URL: https://github.com/Luis85/agentic-workflow/pull/291#discussion_r3178884184

```diff
@@ -93,15 +93,15 @@ Use this checklist after creating a downstream repository or auditing this upstr
 
 | Setting | Required posture | Source |
 | --- | --- | --- |
-| Integration-branch ruleset | Protect `main` for Shape A, or `develop` for Shape B; block deletion and non-fast-forward updates; require PRs; require up-to-date branches; require resolved review threads. | [`branching.md#required-main-ruleset`](branching.md#required-main-ruleset) |
+| Integration-branch ruleset | Protect `main` for Shape A, or `develop` (and `demo`) for Shape B; block deletion and non-fast-forward updates; require PRs; require up-to-date branches; require resolved review threads. | [`branching.md#required-ruleset-for-develop-main-demo`](branching.md#required-ruleset-for-develop-main-demo) |
```

**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Include `main` in Shape B ruleset checklist**

The updated repository-settings checklist now tells Shape B adopters to protect `develop` and `demo` but omits `main`, even though this commit’s branching model and release flow treat `main` as a protected promotion branch. Following this checklist as written can leave `main` without PR/non-FF protections, which weakens release integrity and contradicts the linked `branching.md` ruleset section.

Useful? React with 👍 / 👎.

## Raw API Payload

<details>
<summary>JSON snapshot</summary>

```json
{
  "type": "pull_request",
  "item": {
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/291",
    "id": 3621075832,
    "node_id": "PR_kwDOSNUxQM7X1Tt4",
    "html_url": "https://github.com/Luis85/agentic-workflow/pull/291",
    "diff_url": "https://github.com/Luis85/agentic-workflow/pull/291.diff",
    "patch_url": "https://github.com/Luis85/agentic-workflow/pull/291.patch",
    "issue_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/291",
    "number": 291,
    "state": "closed",
    "locked": false,
    "title": "feat(branch): adopt Shape B branching model — develop/main/demo (partial)",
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
    "body": "Closes #255.\n\n## Current branch context\n\n- Base retargeted to `develop` on 2026-05-04 after Shape B became the repository default.\n- Merged `origin/develop` into head branch `feat/shape-b-branching-stage5` and pushed `c301ff1` during this refresh.\n- Observable repository state now has `develop` as default, with `main`, `develop`, and `demo` present.\n\n## What this PR does\n\nImplements all file changes for the Shape B branching adoption (ADR-0027). Spec and tasks are in `specs/shape-b-branching-adoption/`.\n\n### Changes included\n- `.claude/settings.json`: adds `demo` to push-deny list (7 new entries); removes `release/*` push-allow\n- `.github/workflows/pages.yml`: flips Pages trigger from `main` to `demo` (`demo` now exists; confirm the Pages environment allow-list before merge)\n- `.github/dependabot.yml`: adds `target-branch: develop` to both update blocks\n- `AGENTS.md` + `CLAUDE.md`: name `develop` as integration branch (topic PRs target `develop`)\n- `agents/operational/docs-review-bot/PROMPT.md`: `main` → `develop` reference\n- `docs/branching.md`: activates Shape B; retains Shape A as adopter option; references ADR-0027\n- `docs/worktrees.md`: cut-from example uses `origin/develop`\n- `docs/adr/0027`: status `proposed` → `Accepted`; ADR index updated\n- `docs/ci-automation.md` + `docs/security-ci.md`: anchor + prose follow-up\n\n### Human / repo-admin checks before merging\n\nObserved complete on 2026-05-04:\n\n1. `develop` branch exists.\n2. `demo` branch exists.\n3. Repository default branch is `develop`.\n4. Open PRs have been retargeted to `develop`.\n\nStill confirm before merge:\n\n1. GitHub Pages environment allow-list includes `demo`.\n2. GitHub Ruleset covers `develop` + `demo` (see `specs/shape-b-branching-adoption/spec.md` IF-11 for the exact PATCH payload).\n\nAfter this PR merges, the Pages workflow will deploy from `demo`, the deny list will protect all three branches, and `develop` remains the standard integration target.\n\n### Verify gate\n\nLatest local verification on `1f0dde6`:\n\n- `npm ci` passed in `.worktrees/shape-b-stage5`.\n- `npm run verify:changed` progressed through script typecheck/tests, automation registry, agents, links, ADR index, generated script docs, workflow docs, product page, frontmatter, Obsidian, and spec-state checks.\n- Remaining failure: `check:traceability` reports 53 pre-existing traceability diagnostics in `specs/shape-b-branching-adoption/` (duplicate NFR/TEST IDs and missing traceability fields). This needs a dedicated traceability cleanup before #291 can be considered green.",
    "created_at": "2026-05-03T22:11:15Z",
    "updated_at": "2026-05-03T23:01:53Z",
    "closed_at": "2026-05-03T23:01:51Z",
    "merged_at": "2026-05-03T23:01:51Z",
    "merge_commit_sha": "47404db5575e9d26090740e9c6b8732ef642d856",
    "assignees": [],
    "requested_reviewers": [],
    "requested_teams": [],
    "labels": [],
    "milestone": null,
    "draft": false,
    "commits_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/291/commits",
    "review_comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/291/comments",
    "review_comment_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments{/number}",
    "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/291/comments",
    "statuses_url": "https://api.github.com/repos/Luis85/agentic-workflow/statuses/465f618f382e14bb98fa52c9ca133884167fe2fb",
    "head": {
      "label": "Luis85:feat/shape-b-branching-stage5",
      "ref": "feat/shape-b-branching-stage5",
      "sha": "465f618f382e14bb98fa52c9ca133884167fe2fb",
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
      "repo": {
        "id": 1221931328,
        "node_id": "R_kgDOSNUxQA",
        "name": "agentic-workflow",
        "full_name": "Luis85/agentic-workflow",
        "private": false,
        "owner": {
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
        "html_url": "https://github.com/Luis85/agentic-workflow",
        "description": "Specorator Workflow - spec-driven, agentic development workflow template for Claude Code. Specs first, code second.",
        "fork": false,
        "url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "forks_url": "https://api.github.com/repos/Luis85/agentic-workflow/forks",
        "keys_url": "https://api.github.com/repos/Luis85/agentic-workflow/keys{/key_id}",
        "collaborators_url": "https://api.github.com/repos/Luis85/agentic-workflow/collaborators{/collaborator}",
        "teams_url": "https://api.github.com/repos/Luis85/agentic-workflow/teams",
        "hooks_url": "https://api.github.com/repos/Luis85/agentic-workflow/hooks",
        "issue_events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events{/number}",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/events",
        "assignees_url": "https://api.github.com/repos/Luis85/agentic-workflow/assignees{/user}",
        "branches_url": "https://api.github.com/repos/Luis85/agentic-workflow/branches{/branch}",
        "tags_url": "https://api.github.com/repos/Luis85/agentic-workflow/tags",
        "blobs_url": "https://api.github.com/repos/Luis85/agentic-workflow/git/blobs{/sha}",
        "git_tags_url": "https://api.github.com/repos/Luis85/agentic-workflow/git/tags{/sha}",
        "git_refs_url": "https://api.github.com/repos/Luis85/agentic-workflow/git/refs{/sha}",
        "trees_url": "https://api.github.com/repos/Luis85/agentic-workflow/git/trees{/sha}",
        "statuses_url": "https://api.github.com/repos/Luis85/agentic-workflow/statuses/{sha}",
        "languages_url": "https://api.github.com/repos/Luis85/agentic-workflow/languages",
        "stargazers_url": "https://api.github.com/repos/Luis85/agentic-workflow/stargazers",
        "contributors_url": "https://api.github.com/repos/Luis85/agentic-workflow/contributors",
        "subscribers_url": "https://api.github.com/repos/Luis85/agentic-workflow/subscribers",
        "subscription_url": "https://api.github.com/repos/Luis85/agentic-workflow/subscription",
        "commits_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits{/sha}",
        "git_commits_url": "https://api.github.com/repos/Luis85/agentic-workflow/git/commits{/sha}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/comments{/number}",
        "issue_comment_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/comments{/number}",
        "contents_url": "https://api.github.com/repos/Luis85/agentic-workflow/contents/{+path}",
        "compare_url": "https://api.github.com/repos/Luis85/agentic-workflow/compare/{base}...{head}",
        "merges_url": "https://api.github.com/repos/Luis85/agentic-workflow/merges",
        "archive_url": "https://api.github.com/repos/Luis85/agentic-workflow/{archive_format}{/ref}",
        "downloads_url": "https://api.github.com/repos/Luis85/agentic-workflow/downloads",
        "issues_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues{/number}",
        "pulls_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls{/number}",
        "milestones_url": "https://api.github.com/repos/Luis85/agentic-workflow/milestones{/number}",
        "notifications_url": "https://api.github.com/repos/Luis85/agentic-workflow/notifications{?since,all,participating}",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/labels{/name}",
        "releases_url": "https://api.github.com/repos/Luis85/agentic-workflow/releases{/id}",
        "deployments_url": "https://api.github.com/repos/Luis85/agentic-workflow/deployments",
        "created_at": "2026-04-26T21:29:00Z",
        "updated_at": "2026-05-08T12:38:10Z",
        "pushed_at": "2026-05-08T12:49:38Z",
        "git_url": "git://github.com/Luis85/agentic-workflow.git",
        "ssh_url": "git@github.com:Luis85/agentic-workflow.git",
        "clone_url": "https://github.com/Luis85/agentic-workflow.git",
        "svn_url": "https://github.com/Luis85/agentic-workflow",
        "homepage": "https://luis85.github.io/agentic-workflow/",
        "size": 4439,
        "stargazers_count": 0,
        "watchers_count": 0,
        "language": "TypeScript",
        "has_issues": true,
        "has_projects": false,
        "has_downloads": true,
        "has_wiki": false,
        "has_pages": true,
        "has_discussions": false,
        "forks_count": 0,
        "mirror_url": null,
        "archived": false,
        "disabled": false,
        "open_issues_count": 33,
        "license": {
          "key": "mit",
          "name": "MIT License",
          "spdx_id": "MIT",
          "url": "https://api.github.com/licenses/mit",
          "node_id": "MDc6TGljZW5zZTEz"
        },
        "allow_forking": true,
        "is_template": false,
        "web_commit_signoff_required": false,
        "has_pull_requests": true,
        "pull_request_creation_policy": "all",
        "topics": [
          "agentic-development",
          "ai-workflow",
          "claude-ai",
          "spec-driven-development",
          "workflow-template"
        ],
        "visibility": "public",
        "forks": 0,
        "open_issues": 33,
        "watchers": 0,
        "default_branch": "develop"
      }
    },
    "base": {
      "label": "Luis85:develop",
      "ref": "develop",
      "sha": "ea24ca8f561722203f0976d2b36cee7e09f4a98c",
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
      "repo": {
        "id": 1221931328,
        "node_id": "R_kgDOSNUxQA",
        "name": "agentic-workflow",
        "full_name": "Luis85/agentic-workflow",
        "private": false,
        "owner": {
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
        "html_url": "https://github.com/Luis85/agentic-workflow",
        "description": "Specorator Workflow - spec-driven, agentic development workflow template for Claude Code. Specs first, code second.",
        "fork": false,
        "url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "forks_url": "https://api.github.com/repos/Luis85/agentic-workflow/forks",
        "keys_url": "https://api.github.com/repos/Luis85/agentic-workflow/keys{/key_id}",
        "collaborators_url": "https://api.github.com/repos/Luis85/agentic-workflow/collaborators{/collaborator}",
        "teams_url": "https://api.github.com/repos/Luis85/agentic-workflow/teams",
        "hooks_url": "https://api.github.com/repos/Luis85/agentic-workflow/hooks",
        "issue_events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events{/number}",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/events",
        "assignees_url": "https://api.github.com/repos/Luis85/agentic-workflow/assignees{/user}",
        "branches_url": "https://api.github.com/repos/Luis85/agentic-workflow/branches{/branch}",
        "tags_url": "https://api.github.com/repos/Luis85/agentic-workflow/tags",
        "blobs_url": "https://api.github.com/repos/Luis85/agentic-workflow/git/blobs{/sha}",
        "git_tags_url": "https://api.github.com/repos/Luis85/agentic-workflow/git/tags{/sha}",
        "git_refs_url": "https://api.github.com/repos/Luis85/agentic-workflow/git/refs{/sha}",
        "trees_url": "https://api.github.com/repos/Luis85/agentic-workflow/git/trees{/sha}",
        "statuses_url": "https://api.github.com/repos/Luis85/agentic-workflow/statuses/{sha}",
        "languages_url": "https://api.github.com/repos/Luis85/agentic-workflow/languages",
        "stargazers_url": "https://api.github.com/repos/Luis85/agentic-workflow/stargazers",
        "contributors_url": "https://api.github.com/repos/Luis85/agentic-workflow/contributors",
        "subscribers_url": "https://api.github.com/repos/Luis85/agentic-workflow/subscribers",
        "subscription_url": "https://api.github.com/repos/Luis85/agentic-workflow/subscription",
        "commits_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits{/sha}",
        "git_commits_url": "https://api.github.com/repos/Luis85/agentic-workflow/git/commits{/sha}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/comments{/number}",
        "issue_comment_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/comments{/number}",
        "contents_url": "https://api.github.com/repos/Luis85/agentic-workflow/contents/{+path}",
        "compare_url": "https://api.github.com/repos/Luis85/agentic-workflow/compare/{base}...{head}",
        "merges_url": "https://api.github.com/repos/Luis85/agentic-workflow/merges",
        "archive_url": "https://api.github.com/repos/Luis85/agentic-workflow/{archive_format}{/ref}",
        "downloads_url": "https://api.github.com/repos/Luis85/agentic-workflow/downloads",
        "issues_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues{/number}",
        "pulls_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls{/number}",
        "milestones_url": "https://api.github.com/repos/Luis85/agentic-workflow/milestones{/number}",
        "notifications_url": "https://api.github.com/repos/Luis85/agentic-workflow/notifications{?since,all,participating}",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/labels{/name}",
        "releases_url": "https://api.github.com/repos/Luis85/agentic-workflow/releases{/id}",
        "deployments_url": "https://api.github.com/repos/Luis85/agentic-workflow/deployments",
        "created_at": "2026-04-26T21:29:00Z",
        "updated_at": "2026-05-08T12:38:10Z",
        "pushed_at": "2026-05-08T12:49:38Z",
        "git_url": "git://github.com/Luis85/agentic-workflow.git",
        "ssh_url": "git@github.com:Luis85/agentic-workflow.git",
        "clone_url": "https://github.com/Luis85/agentic-workflow.git",
        "svn_url": "https://github.com/Luis85/agentic-workflow",
        "homepage": "https://luis85.github.io/agentic-workflow/",
        "size": 4439,
        "stargazers_count": 0,
        "watchers_count": 0,
        "language": "TypeScript",
        "has_issues": true,
        "has_projects": false,
        "has_downloads": true,
        "has_wiki": false,
        "has_pages": true,
        "has_discussions": false,
        "forks_count": 0,
        "mirror_url": null,
        "archived": false,
        "disabled": false,
        "open_issues_count": 33,
        "license": {
          "key": "mit",
          "name": "MIT License",
          "spdx_id": "MIT",
          "url": "https://api.github.com/licenses/mit",
          "node_id": "MDc6TGljZW5zZTEz"
        },
        "allow_forking": true,
        "is_template": false,
        "web_commit_signoff_required": false,
        "has_pull_requests": true,
        "pull_request_creation_policy": "all",
        "topics": [
          "agentic-development",
          "ai-workflow",
          "claude-ai",
          "spec-driven-development",
          "workflow-template"
        ],
        "visibility": "public",
        "forks": 0,
        "open_issues": 33,
        "watchers": 0,
        "default_branch": "develop"
      }
    },
    "_links": {
      "self": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/291"
      },
      "html": {
        "href": "https://github.com/Luis85/agentic-workflow/pull/291"
      },
      "issue": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/issues/291"
      },
      "comments": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/issues/291/comments"
      },
      "review_comments": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/291/comments"
      },
      "review_comment": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments{/number}"
      },
      "commits": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/291/commits"
      },
      "statuses": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/statuses/465f618f382e14bb98fa52c9ca133884167fe2fb"
      }
    },
    "author_association": "OWNER",
    "auto_merge": null,
    "assignee": null,
    "active_lock_reason": null,
    "commits": 11,
    "changed_files": 22,
    "additions": 3883,
    "deletions": 94
  },
  "comments": [],
  "events": [
    {
      "id": 25113755669,
      "node_id": "HRDE_lADOSNUxQM8AAAABBKiYzc8AAAAF2OWAFQ",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25113755669",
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
      "event": "head_ref_deleted",
      "commit_id": null,
      "commit_url": null,
      "created_at": "2026-05-03T23:01:53Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/291",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/291/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/291/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/291/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/291",
        "id": 4373125325,
        "node_id": "PR_kwDOSNUxQM7X1Tt4",
        "number": 291,
        "title": "feat(branch): adopt Shape B branching model — develop/main/demo (partial)",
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
        "labels": [],
        "state": "closed",
        "locked": false,
        "assignees": [],
        "milestone": null,
        "comments": 0,
        "created_at": "2026-05-03T22:11:15Z",
        "updated_at": "2026-05-03T23:01:53Z",
        "closed_at": "2026-05-03T23:01:51Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/291",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/291",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/291.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/291.patch",
          "merged_at": "2026-05-03T23:01:51Z"
        },
        "body": "Closes #255.\n\n## Current branch context\n\n- Base retargeted to `develop` on 2026-05-04 after Shape B became the repository default.\n- Merged `origin/develop` into head branch `feat/shape-b-branching-stage5` and pushed `c301ff1` during this refresh.\n- Observable repository state now has `develop` as default, with `main`, `develop`, and `demo` present.\n\n## What this PR does\n\nImplements all file changes for the Shape B branching adoption (ADR-0027). Spec and tasks are in `specs/shape-b-branching-adoption/`.\n\n### Changes included\n- `.claude/settings.json`: adds `demo` to push-deny list (7 new entries); removes `release/*` push-allow\n- `.github/workflows/pages.yml`: flips Pages trigger from `main` to `demo` (`demo` now exists; confirm the Pages environment allow-list before merge)\n- `.github/dependabot.yml`: adds `target-branch: develop` to both update blocks\n- `AGENTS.md` + `CLAUDE.md`: name `develop` as integration branch (topic PRs target `develop`)\n- `agents/operational/docs-review-bot/PROMPT.md`: `main` → `develop` reference\n- `docs/branching.md`: activates Shape B; retains Shape A as adopter option; references ADR-0027\n- `docs/worktrees.md`: cut-from example uses `origin/develop`\n- `docs/adr/0027`: status `proposed` → `Accepted`; ADR index updated\n- `docs/ci-automation.md` + `docs/security-ci.md`: anchor + prose follow-up\n\n### Human / repo-admin checks before merging\n\nObserved complete on 2026-05-04:\n\n1. `develop` branch exists.\n2. `demo` branch exists.\n3. Repository default branch is `develop`.\n4. Open PRs have been retargeted to `develop`.\n\nStill confirm before merge:\n\n1. GitHub Pages environment allow-list includes `demo`.\n2. GitHub Ruleset covers `develop` + `demo` (see `specs/shape-b-branching-adoption/spec.md` IF-11 for the exact PATCH payload).\n\nAfter this PR merges, the Pages workflow will deploy from `demo`, the deny list will protect all three branches, and `develop` remains the standard integration target.\n\n### Verify gate\n\nLatest local verification on `1f0dde6`:\n\n- `npm ci` passed in `.worktrees/shape-b-stage5`.\n- `npm run verify:changed` progressed through script typecheck/tests, automation registry, agents, links, ADR index, generated script docs, workflow docs, product page, frontmatter, Obsidian, and spec-state checks.\n- Remaining failure: `check:traceability` reports 53 pre-existing traceability diagnostics in `specs/shape-b-branching-adoption/` (duplicate NFR/TEST IDs and missing traceability fields). This needs a dedicated traceability cleanup before #291 can be considered green.",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/291/reactions",
          "total_count": 1,
          "+1": 1,
          "-1": 0,
          "laugh": 0,
          "hooray": 0,
          "confused": 0,
          "heart": 0,
          "rocket": 0,
          "eyes": 0
        },
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/291/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25113755449,
      "node_id": "CE_lADOSNUxQM8AAAABBKiYzc8AAAAF2OV_OQ",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25113755449",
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
      "created_at": "2026-05-03T23:01:51Z",
      "state_reason": null,
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/291",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/291/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/291/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/291/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/291",
        "id": 4373125325,
        "node_id": "PR_kwDOSNUxQM7X1Tt4",
        "number": 291,
        "title": "feat(branch): adopt Shape B branching model — develop/main/demo (partial)",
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
        "labels": [],
        "state": "closed",
        "locked": false,
        "assignees": [],
        "milestone": null,
        "comments": 0,
        "created_at": "2026-05-03T22:11:15Z",
        "updated_at": "2026-05-03T23:01:53Z",
        "closed_at": "2026-05-03T23:01:51Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/291",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/291",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/291.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/291.patch",
          "merged_at": "2026-05-03T23:01:51Z"
        },
        "body": "Closes #255.\n\n## Current branch context\n\n- Base retargeted to `develop` on 2026-05-04 after Shape B became the repository default.\n- Merged `origin/develop` into head branch `feat/shape-b-branching-stage5` and pushed `c301ff1` during this refresh.\n- Observable repository state now has `develop` as default, with `main`, `develop`, and `demo` present.\n\n## What this PR does\n\nImplements all file changes for the Shape B branching adoption (ADR-0027). Spec and tasks are in `specs/shape-b-branching-adoption/`.\n\n### Changes included\n- `.claude/settings.json`: adds `demo` to push-deny list (7 new entries); removes `release/*` push-allow\n- `.github/workflows/pages.yml`: flips Pages trigger from `main` to `demo` (`demo` now exists; confirm the Pages environment allow-list before merge)\n- `.github/dependabot.yml`: adds `target-branch: develop` to both update blocks\n- `AGENTS.md` + `CLAUDE.md`: name `develop` as integration branch (topic PRs target `develop`)\n- `agents/operational/docs-review-bot/PROMPT.md`: `main` → `develop` reference\n- `docs/branching.md`: activates Shape B; retains Shape A as adopter option; references ADR-0027\n- `docs/worktrees.md`: cut-from example uses `origin/develop`\n- `docs/adr/0027`: status `proposed` → `Accepted`; ADR index updated\n- `docs/ci-automation.md` + `docs/security-ci.md`: anchor + prose follow-up\n\n### Human / repo-admin checks before merging\n\nObserved complete on 2026-05-04:\n\n1. `develop` branch exists.\n2. `demo` branch exists.\n3. Repository default branch is `develop`.\n4. Open PRs have been retargeted to `develop`.\n\nStill confirm before merge:\n\n1. GitHub Pages environment allow-list includes `demo`.\n2. GitHub Ruleset covers `develop` + `demo` (see `specs/shape-b-branching-adoption/spec.md` IF-11 for the exact PATCH payload).\n\nAfter this PR merges, the Pages workflow will deploy from `demo`, the deny list will protect all three branches, and `develop` remains the standard integration target.\n\n### Verify gate\n\nLatest local verification on `1f0dde6`:\n\n- `npm ci` passed in `.worktrees/shape-b-stage5`.\n- `npm run verify:changed` progressed through script typecheck/tests, automation registry, agents, links, ADR index, generated script docs, workflow docs, product page, frontmatter, Obsidian, and spec-state checks.\n- Remaining failure: `check:traceability` reports 53 pre-existing traceability diagnostics in `specs/shape-b-branching-adoption/` (duplicate NFR/TEST IDs and missing traceability fields). This needs a dedicated traceability cleanup before #291 can be considered green.",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/291/reactions",
          "total_count": 1,
          "+1": 1,
          "-1": 0,
          "laugh": 0,
          "hooray": 0,
          "confused": 0,
          "heart": 0,
          "rocket": 0,
          "eyes": 0
        },
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/291/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25113755435,
      "node_id": "ME_lADOSNUxQM8AAAABBKiYzc8AAAAF2OV_Kw",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25113755435",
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
      "event": "merged",
      "commit_id": "47404db5575e9d26090740e9c6b8732ef642d856",
      "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/47404db5575e9d26090740e9c6b8732ef642d856",
      "created_at": "2026-05-03T23:01:51Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/291",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/291/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/291/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/291/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/291",
        "id": 4373125325,
        "node_id": "PR_kwDOSNUxQM7X1Tt4",
        "number": 291,
        "title": "feat(branch): adopt Shape B branching model — develop/main/demo (partial)",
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
        "labels": [],
        "state": "closed",
        "locked": false,
        "assignees": [],
        "milestone": null,
        "comments": 0,
        "created_at": "2026-05-03T22:11:15Z",
        "updated_at": "2026-05-03T23:01:53Z",
        "closed_at": "2026-05-03T23:01:51Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/291",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/291",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/291.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/291.patch",
          "merged_at": "2026-05-03T23:01:51Z"
        },
        "body": "Closes #255.\n\n## Current branch context\n\n- Base retargeted to `develop` on 2026-05-04 after Shape B became the repository default.\n- Merged `origin/develop` into head branch `feat/shape-b-branching-stage5` and pushed `c301ff1` during this refresh.\n- Observable repository state now has `develop` as default, with `main`, `develop`, and `demo` present.\n\n## What this PR does\n\nImplements all file changes for the Shape B branching adoption (ADR-0027). Spec and tasks are in `specs/shape-b-branching-adoption/`.\n\n### Changes included\n- `.claude/settings.json`: adds `demo` to push-deny list (7 new entries); removes `release/*` push-allow\n- `.github/workflows/pages.yml`: flips Pages trigger from `main` to `demo` (`demo` now exists; confirm the Pages environment allow-list before merge)\n- `.github/dependabot.yml`: adds `target-branch: develop` to both update blocks\n- `AGENTS.md` + `CLAUDE.md`: name `develop` as integration branch (topic PRs target `develop`)\n- `agents/operational/docs-review-bot/PROMPT.md`: `main` → `develop` reference\n- `docs/branching.md`: activates Shape B; retains Shape A as adopter option; references ADR-0027\n- `docs/worktrees.md`: cut-from example uses `origin/develop`\n- `docs/adr/0027`: status `proposed` → `Accepted`; ADR index updated\n- `docs/ci-automation.md` + `docs/security-ci.md`: anchor + prose follow-up\n\n### Human / repo-admin checks before merging\n\nObserved complete on 2026-05-04:\n\n1. `develop` branch exists.\n2. `demo` branch exists.\n3. Repository default branch is `develop`.\n4. Open PRs have been retargeted to `develop`.\n\nStill confirm before merge:\n\n1. GitHub Pages environment allow-list includes `demo`.\n2. GitHub Ruleset covers `develop` + `demo` (see `specs/shape-b-branching-adoption/spec.md` IF-11 for the exact PATCH payload).\n\nAfter this PR merges, the Pages workflow will deploy from `demo`, the deny list will protect all three branches, and `develop` remains the standard integration target.\n\n### Verify gate\n\nLatest local verification on `1f0dde6`:\n\n- `npm ci` passed in `.worktrees/shape-b-stage5`.\n- `npm run verify:changed` progressed through script typecheck/tests, automation registry, agents, links, ADR index, generated script docs, workflow docs, product page, frontmatter, Obsidian, and spec-state checks.\n- Remaining failure: `check:traceability` reports 53 pre-existing traceability diagnostics in `specs/shape-b-branching-adoption/` (duplicate NFR/TEST IDs and missing traceability fields). This needs a dedicated traceability cleanup before #291 can be considered green.",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/291/reactions",
          "total_count": 1,
          "+1": 1,
          "-1": 0,
          "laugh": 0,
          "hooray": 0,
          "confused": 0,
          "heart": 0,
          "rocket": 0,
          "eyes": 0
        },
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/291/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25113481349,
      "node_id": "BRCE_lADOSNUxQM8AAAABBKiYzc8AAAAF2OFQhQ",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25113481349",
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
      "event": "base_ref_changed",
      "commit_id": null,
      "commit_url": null,
      "created_at": "2026-05-03T22:33:09Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/291",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/291/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/291/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/291/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/291",
        "id": 4373125325,
        "node_id": "PR_kwDOSNUxQM7X1Tt4",
        "number": 291,
        "title": "feat(branch): adopt Shape B branching model — develop/main/demo (partial)",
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
        "labels": [],
        "state": "closed",
        "locked": false,
        "assignees": [],
        "milestone": null,
        "comments": 0,
        "created_at": "2026-05-03T22:11:15Z",
        "updated_at": "2026-05-03T23:01:53Z",
        "closed_at": "2026-05-03T23:01:51Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/291",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/291",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/291.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/291.patch",
          "merged_at": "2026-05-03T23:01:51Z"
        },
        "body": "Closes #255.\n\n## Current branch context\n\n- Base retargeted to `develop` on 2026-05-04 after Shape B became the repository default.\n- Merged `origin/develop` into head branch `feat/shape-b-branching-stage5` and pushed `c301ff1` during this refresh.\n- Observable repository state now has `develop` as default, with `main`, `develop`, and `demo` present.\n\n## What this PR does\n\nImplements all file changes for the Shape B branching adoption (ADR-0027). Spec and tasks are in `specs/shape-b-branching-adoption/`.\n\n### Changes included\n- `.claude/settings.json`: adds `demo` to push-deny list (7 new entries); removes `release/*` push-allow\n- `.github/workflows/pages.yml`: flips Pages trigger from `main` to `demo` (`demo` now exists; confirm the Pages environment allow-list before merge)\n- `.github/dependabot.yml`: adds `target-branch: develop` to both update blocks\n- `AGENTS.md` + `CLAUDE.md`: name `develop` as integration branch (topic PRs target `develop`)\n- `agents/operational/docs-review-bot/PROMPT.md`: `main` → `develop` reference\n- `docs/branching.md`: activates Shape B; retains Shape A as adopter option; references ADR-0027\n- `docs/worktrees.md`: cut-from example uses `origin/develop`\n- `docs/adr/0027`: status `proposed` → `Accepted`; ADR index updated\n- `docs/ci-automation.md` + `docs/security-ci.md`: anchor + prose follow-up\n\n### Human / repo-admin checks before merging\n\nObserved complete on 2026-05-04:\n\n1. `develop` branch exists.\n2. `demo` branch exists.\n3. Repository default branch is `develop`.\n4. Open PRs have been retargeted to `develop`.\n\nStill confirm before merge:\n\n1. GitHub Pages environment allow-list includes `demo`.\n2. GitHub Ruleset covers `develop` + `demo` (see `specs/shape-b-branching-adoption/spec.md` IF-11 for the exact PATCH payload).\n\nAfter this PR merges, the Pages workflow will deploy from `demo`, the deny list will protect all three branches, and `develop` remains the standard integration target.\n\n### Verify gate\n\nLatest local verification on `1f0dde6`:\n\n- `npm ci` passed in `.worktrees/shape-b-stage5`.\n- `npm run verify:changed` progressed through script typecheck/tests, automation registry, agents, links, ADR index, generated script docs, workflow docs, product page, frontmatter, Obsidian, and spec-state checks.\n- Remaining failure: `check:traceability` reports 53 pre-existing traceability diagnostics in `specs/shape-b-branching-adoption/` (duplicate NFR/TEST IDs and missing traceability fields). This needs a dedicated traceability cleanup before #291 can be considered green.",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/291/reactions",
          "total_count": 1,
          "+1": 1,
          "-1": 0,
          "laugh": 0,
          "hooray": 0,
          "confused": 0,
          "heart": 0,
          "rocket": 0,
          "eyes": 0
        },
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/291/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    }
  ],
  "reviews": [
    {
      "id": 4216910023,
      "node_id": "PRR_kwDOSNUxQM77WPDH",
      "user": {
        "login": "chatgpt-codex-connector[bot]",
        "id": 199175422,
        "node_id": "BOT_kgDOC98s_g",
        "avatar_url": "https://avatars.githubusercontent.com/in/1144995?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D",
        "html_url": "https://github.com/apps/chatgpt-codex-connector",
        "followers_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/followers",
        "following_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/following{/other_user}",
        "gists_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/starred{/owner}{/repo}",
        "subscriptions_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/subscriptions",
        "organizations_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/orgs",
        "repos_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/repos",
        "events_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/events{/privacy}",
        "received_events_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/received_events",
        "type": "Bot",
        "user_view_type": "public",
        "site_admin": false
      },
      "body": "\n### 💡 Codex Review\n\nHere are some automated review suggestions for this pull request.\n\n**Reviewed commit:** `8687386fa7`\n    \n\n<details> <summary>ℹ️ About Codex in GitHub</summary>\n<br/>\n\n[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you\n- Open a pull request for review\n- Mark a draft as ready\n- Comment \"@codex review\".\n\nIf Codex has suggestions, it will comment; otherwise it will react with 👍.\n\n\n\n\nCodex can also answer questions or update the PR. Try commenting \"@codex address that feedback\".\n            \n</details>",
      "state": "COMMENTED",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/291#pullrequestreview-4216910023",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/291",
      "author_association": "NONE",
      "_links": {
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/291#pullrequestreview-4216910023"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/291"
        }
      },
      "submitted_at": "2026-05-03T22:13:24Z",
      "commit_id": "8687386fa73e7ba21de4336bab8dbf922d2bae95"
    },
    {
      "id": 4216937550,
      "node_id": "PRR_kwDOSNUxQM77WVxO",
      "user": {
        "login": "chatgpt-codex-connector[bot]",
        "id": 199175422,
        "node_id": "BOT_kgDOC98s_g",
        "avatar_url": "https://avatars.githubusercontent.com/in/1144995?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D",
        "html_url": "https://github.com/apps/chatgpt-codex-connector",
        "followers_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/followers",
        "following_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/following{/other_user}",
        "gists_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/starred{/owner}{/repo}",
        "subscriptions_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/subscriptions",
        "organizations_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/orgs",
        "repos_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/repos",
        "events_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/events{/privacy}",
        "received_events_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/received_events",
        "type": "Bot",
        "user_view_type": "public",
        "site_admin": false
      },
      "body": "\n### 💡 Codex Review\n\nHere are some automated review suggestions for this pull request.\n\n**Reviewed commit:** `1f0dde6351`\n    \n\n<details> <summary>ℹ️ About Codex in GitHub</summary>\n<br/>\n\n[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you\n- Open a pull request for review\n- Mark a draft as ready\n- Comment \"@codex review\".\n\nIf Codex has suggestions, it will comment; otherwise it will react with 👍.\n\n\n\n\nCodex can also answer questions or update the PR. Try commenting \"@codex address that feedback\".\n            \n</details>",
      "state": "COMMENTED",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/291#pullrequestreview-4216937550",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/291",
      "author_association": "NONE",
      "_links": {
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/291#pullrequestreview-4216937550"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/291"
        }
      },
      "submitted_at": "2026-05-03T22:45:06Z",
      "commit_id": "1f0dde635140ca7ffa002c3f4b391ff1e6309563"
    }
  ],
  "reviewComments": [
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3178848732",
      "pull_request_review_id": 4216910023,
      "id": 3178848732,
      "node_id": "PRRC_kwDOSNUxQM69eWHc",
      "diff_hunk": "@@ -33,7 +37,7 @@ The default `.claude/settings.json` shipped with this template denies pushes to\n | `refactor/` | Internal change, no behaviour change. |\n | `chore/` | Dependencies, tooling, CI, repo maintenance. |\n | `docs/` | Documentation only. |\n-| `release/` | Versioned release prep — see [Release branches](#release-branches-releasevxyz). |\n+| `release/` | *(Shape A only)* Versioned release prep — see [Release path under Shape B](#release-path-under-shape-b) for the active flow and the Shape A historical callout. Not used under Shape B; promotion replaces the dedicated release branch. |",
      "path": "docs/branching.md",
      "commit_id": "465f618f382e14bb98fa52c9ca133884167fe2fb",
      "original_commit_id": "8687386fa73e7ba21de4336bab8dbf922d2bae95",
      "user": {
        "login": "chatgpt-codex-connector[bot]",
        "id": 199175422,
        "node_id": "BOT_kgDOC98s_g",
        "avatar_url": "https://avatars.githubusercontent.com/in/1144995?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D",
        "html_url": "https://github.com/apps/chatgpt-codex-connector",
        "followers_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/followers",
        "following_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/following{/other_user}",
        "gists_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/starred{/owner}{/repo}",
        "subscriptions_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/subscriptions",
        "organizations_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/orgs",
        "repos_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/repos",
        "events_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/events{/privacy}",
        "received_events_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/received_events",
        "type": "Bot",
        "user_view_type": "public",
        "site_admin": false
      },
      "body": "**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Align release branch support with permission allowlist**\n\nThis update keeps `release/` documented as a valid topic prefix for Shape A, but the same commit removes `git push ... release/*` from `.claude/settings.json` allow rules. In Claude Code’s default permission flow, that means release-branch pushes will no longer be pre-approved as documented, so the stated “both shapes are supported” contract is inconsistent and can block or interrupt Shape A release flows unless users manually override permissions.\n\nUseful? React with 👍 / 👎.",
      "created_at": "2026-05-03T22:13:25Z",
      "updated_at": "2026-05-03T22:13:25Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/291#discussion_r3178848732",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/291",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3178848732"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/291#discussion_r3178848732"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/291"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3178848732/reactions",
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
      "start_line": null,
      "original_start_line": null,
      "start_side": null,
      "line": 40,
      "original_line": 40,
      "side": "RIGHT",
      "author_association": "NONE",
      "original_position": 44,
      "position": 44,
      "subject_type": "line"
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3178884184",
      "pull_request_review_id": 4216937550,
      "id": 3178884184,
      "node_id": "PRRC_kwDOSNUxQM69eexY",
      "diff_hunk": "@@ -93,15 +93,15 @@ Use this checklist after creating a downstream repository or auditing this upstr\n \n | Setting | Required posture | Source |\n | --- | --- | --- |\n-| Integration-branch ruleset | Protect `main` for Shape A, or `develop` for Shape B; block deletion and non-fast-forward updates; require PRs; require up-to-date branches; require resolved review threads. | [`branching.md#required-main-ruleset`](branching.md#required-main-ruleset) |\n+| Integration-branch ruleset | Protect `main` for Shape A, or `develop` (and `demo`) for Shape B; block deletion and non-fast-forward updates; require PRs; require up-to-date branches; require resolved review threads. | [`branching.md#required-ruleset-for-develop-main-demo`](branching.md#required-ruleset-for-develop-main-demo) |",
      "path": "docs/security-ci.md",
      "commit_id": "28a4206968f232b600fab202633e3bb46f6c5aaa",
      "original_commit_id": "1f0dde635140ca7ffa002c3f4b391ff1e6309563",
      "user": {
        "login": "chatgpt-codex-connector[bot]",
        "id": 199175422,
        "node_id": "BOT_kgDOC98s_g",
        "avatar_url": "https://avatars.githubusercontent.com/in/1144995?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D",
        "html_url": "https://github.com/apps/chatgpt-codex-connector",
        "followers_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/followers",
        "following_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/following{/other_user}",
        "gists_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/starred{/owner}{/repo}",
        "subscriptions_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/subscriptions",
        "organizations_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/orgs",
        "repos_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/repos",
        "events_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/events{/privacy}",
        "received_events_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/received_events",
        "type": "Bot",
        "user_view_type": "public",
        "site_admin": false
      },
      "body": "**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Include `main` in Shape B ruleset checklist**\n\nThe updated repository-settings checklist now tells Shape B adopters to protect `develop` and `demo` but omits `main`, even though this commit’s branching model and release flow treat `main` as a protected promotion branch. Following this checklist as written can leave `main` without PR/non-FF protections, which weakens release integrity and contradicts the linked `branching.md` ruleset section.\n\nUseful? React with 👍 / 👎.",
      "created_at": "2026-05-03T22:45:06Z",
      "updated_at": "2026-05-03T22:45:06Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/291#discussion_r3178884184",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/291",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3178884184"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/291#discussion_r3178884184"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/291"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3178884184/reactions",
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
      "start_line": null,
      "original_start_line": null,
      "start_side": null,
      "line": null,
      "original_line": 96,
      "side": "RIGHT",
      "author_association": "NONE",
      "original_position": 5,
      "position": 1,
      "subject_type": "line"
    }
  ]
}
```

</details>
