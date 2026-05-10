---
number: 199
kind: issue
type: issue
type_locked: false
title: "chore(P3): Doctor stale worktrees + worktree-prune suggested-action"
aliases:
  - "chore(P3): Doctor stale worktrees + worktree-prune suggested-action"
state: closed
state_reason: completed
url: https://github.com/Luis85/agentic-workflow/issues/199
author: Luis85
labels:
  - enhancement
  - area:scripts
milestone: null
assignees: []
created_at: 2026-05-02T11:42:09Z
updated_at: 2026-05-02T13:34:33Z
closed_at: 2026-05-02T13:34:33Z
comments_count: 0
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
  - area:scripts
  - kind/issue
  - type/issue
  - status/cancelled
---

# chore(P3): Doctor stale worktrees + worktree-prune suggested-action

Source: https://github.com/Luis85/agentic-workflow/issues/199

## Body

**Severity:** P3 — hygiene / pre-release checklist drift.

## Symptom

`npm run doctor` warns on **12 stale worktrees** under `.worktrees/`. Each one represents a topic branch whose work has merged or been abandoned but whose worktree never got pruned.

## Proposed action

- Wire a one-liner suggested action into `npm run doctor` output: "Run `git worktree prune` to remove `<N>` orphaned worktrees".
- Add `worktree-prune` to the pre-release checklist in `templates/release-notes-template.md` (carries forward from v0.4 retro).
- Optional: an interactive `npm run doctor:fix` that prunes only branches with `merged` upstream.

## Acceptance

- [ ] Doctor output names each stale worktree with its branch name + merge state.
- [ ] Suggested-action one-liner present.
- [ ] Pre-release checklist updated.
- [ ] Repository cleared of the current 12 stale worktrees (manual pass before the check tightens).

## Pointers

- [`scripts/doctor.ts`](https://github.com/Luis85/agentic-workflow/blob/main/scripts/doctor.ts) (or wherever `doctor` lives)
- [`templates/release-notes-template.md`](https://github.com/Luis85/agentic-workflow/blob/main/templates/release-notes-template.md)
- [`docs/worktrees.md`](https://github.com/Luis85/agentic-workflow/blob/main/docs/worktrees.md)
- [`specs/version-0-4-plan/retrospective.md`](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-4-plan/retrospective.md) — v0.4 retro action

## Comments
_No comments._

## Issue Events

```json
[
  {
    "id": 25094261004,
    "node_id": "CE_lADOSNUxQM8AAAABBGaZYs8AAAAF17wJDA",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25094261004",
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
    "created_at": "2026-05-02T13:34:33Z",
    "state_reason": null,
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/199",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/199/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/199/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/199/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/issues/199",
      "id": 4368800098,
      "node_id": "I_kwDOSNUxQM8AAAABBGaZYg",
      "number": 199,
      "title": "chore(P3): Doctor stale worktrees + worktree-prune suggested-action",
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
          "id": 10815538356,
          "node_id": "LA_kwDOSNUxQM8AAAAChKgEtA",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/area:scripts",
          "name": "area:scripts",
          "color": "5319e7",
          "default": false,
          "description": "Script tooling and verification"
        }
      ],
      "state": "closed",
      "locked": false,
      "assignees": [],
      "milestone": null,
      "comments": 0,
      "created_at": "2026-05-02T11:42:09Z",
      "updated_at": "2026-05-02T13:34:33Z",
      "closed_at": "2026-05-02T13:34:33Z",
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
      "body": "**Severity:** P3 — hygiene / pre-release checklist drift.\n\n## Symptom\n\n`npm run doctor` warns on **12 stale worktrees** under `.worktrees/`. Each one represents a topic branch whose work has merged or been abandoned but whose worktree never got pruned.\n\n## Proposed action\n\n- Wire a one-liner suggested action into `npm run doctor` output: \"Run `git worktree prune` to remove `<N>` orphaned worktrees\".\n- Add `worktree-prune` to the pre-release checklist in `templates/release-notes-template.md` (carries forward from v0.4 retro).\n- Optional: an interactive `npm run doctor:fix` that prunes only branches with `merged` upstream.\n\n## Acceptance\n\n- [ ] Doctor output names each stale worktree with its branch name + merge state.\n- [ ] Suggested-action one-liner present.\n- [ ] Pre-release checklist updated.\n- [ ] Repository cleared of the current 12 stale worktrees (manual pass before the check tightens).\n\n## Pointers\n\n- [`scripts/doctor.ts`](https://github.com/Luis85/agentic-workflow/blob/main/scripts/doctor.ts) (or wherever `doctor` lives)\n- [`templates/release-notes-template.md`](https://github.com/Luis85/agentic-workflow/blob/main/templates/release-notes-template.md)\n- [`docs/worktrees.md`](https://github.com/Luis85/agentic-workflow/blob/main/docs/worktrees.md)\n- [`specs/version-0-4-plan/retrospective.md`](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-4-plan/retrospective.md) — v0.4 retro action\n",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/199/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/199/timeline",
      "performed_via_github_app": null,
      "state_reason": "completed",
      "pinned_comment": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25093259242,
    "node_id": "LE_lADOSNUxQM8AAAABBGaZYs8AAAAF16y_6g",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25093259242",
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
    "created_at": "2026-05-02T11:42:10Z",
    "label": {
      "name": "area:scripts",
      "color": "5319e7"
    },
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/199",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/199/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/199/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/199/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/issues/199",
      "id": 4368800098,
      "node_id": "I_kwDOSNUxQM8AAAABBGaZYg",
      "number": 199,
      "title": "chore(P3): Doctor stale worktrees + worktree-prune suggested-action",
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
          "id": 10815538356,
          "node_id": "LA_kwDOSNUxQM8AAAAChKgEtA",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/area:scripts",
          "name": "area:scripts",
          "color": "5319e7",
          "default": false,
          "description": "Script tooling and verification"
        }
      ],
      "state": "closed",
      "locked": false,
      "assignees": [],
      "milestone": null,
      "comments": 0,
      "created_at": "2026-05-02T11:42:09Z",
      "updated_at": "2026-05-02T13:34:33Z",
      "closed_at": "2026-05-02T13:34:33Z",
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
      "body": "**Severity:** P3 — hygiene / pre-release checklist drift.\n\n## Symptom\n\n`npm run doctor` warns on **12 stale worktrees** under `.worktrees/`. Each one represents a topic branch whose work has merged or been abandoned but whose worktree never got pruned.\n\n## Proposed action\n\n- Wire a one-liner suggested action into `npm run doctor` output: \"Run `git worktree prune` to remove `<N>` orphaned worktrees\".\n- Add `worktree-prune` to the pre-release checklist in `templates/release-notes-template.md` (carries forward from v0.4 retro).\n- Optional: an interactive `npm run doctor:fix` that prunes only branches with `merged` upstream.\n\n## Acceptance\n\n- [ ] Doctor output names each stale worktree with its branch name + merge state.\n- [ ] Suggested-action one-liner present.\n- [ ] Pre-release checklist updated.\n- [ ] Repository cleared of the current 12 stale worktrees (manual pass before the check tightens).\n\n## Pointers\n\n- [`scripts/doctor.ts`](https://github.com/Luis85/agentic-workflow/blob/main/scripts/doctor.ts) (or wherever `doctor` lives)\n- [`templates/release-notes-template.md`](https://github.com/Luis85/agentic-workflow/blob/main/templates/release-notes-template.md)\n- [`docs/worktrees.md`](https://github.com/Luis85/agentic-workflow/blob/main/docs/worktrees.md)\n- [`specs/version-0-4-plan/retrospective.md`](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-4-plan/retrospective.md) — v0.4 retro action\n",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/199/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/199/timeline",
      "performed_via_github_app": null,
      "state_reason": "completed",
      "pinned_comment": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25093259225,
    "node_id": "LE_lADOSNUxQM8AAAABBGaZYs8AAAAF16y_2Q",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25093259225",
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
    "created_at": "2026-05-02T11:42:10Z",
    "label": {
      "name": "enhancement",
      "color": "a2eeef"
    },
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/199",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/199/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/199/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/199/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/issues/199",
      "id": 4368800098,
      "node_id": "I_kwDOSNUxQM8AAAABBGaZYg",
      "number": 199,
      "title": "chore(P3): Doctor stale worktrees + worktree-prune suggested-action",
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
          "id": 10815538356,
          "node_id": "LA_kwDOSNUxQM8AAAAChKgEtA",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/area:scripts",
          "name": "area:scripts",
          "color": "5319e7",
          "default": false,
          "description": "Script tooling and verification"
        }
      ],
      "state": "closed",
      "locked": false,
      "assignees": [],
      "milestone": null,
      "comments": 0,
      "created_at": "2026-05-02T11:42:09Z",
      "updated_at": "2026-05-02T13:34:33Z",
      "closed_at": "2026-05-02T13:34:33Z",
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
      "body": "**Severity:** P3 — hygiene / pre-release checklist drift.\n\n## Symptom\n\n`npm run doctor` warns on **12 stale worktrees** under `.worktrees/`. Each one represents a topic branch whose work has merged or been abandoned but whose worktree never got pruned.\n\n## Proposed action\n\n- Wire a one-liner suggested action into `npm run doctor` output: \"Run `git worktree prune` to remove `<N>` orphaned worktrees\".\n- Add `worktree-prune` to the pre-release checklist in `templates/release-notes-template.md` (carries forward from v0.4 retro).\n- Optional: an interactive `npm run doctor:fix` that prunes only branches with `merged` upstream.\n\n## Acceptance\n\n- [ ] Doctor output names each stale worktree with its branch name + merge state.\n- [ ] Suggested-action one-liner present.\n- [ ] Pre-release checklist updated.\n- [ ] Repository cleared of the current 12 stale worktrees (manual pass before the check tightens).\n\n## Pointers\n\n- [`scripts/doctor.ts`](https://github.com/Luis85/agentic-workflow/blob/main/scripts/doctor.ts) (or wherever `doctor` lives)\n- [`templates/release-notes-template.md`](https://github.com/Luis85/agentic-workflow/blob/main/templates/release-notes-template.md)\n- [`docs/worktrees.md`](https://github.com/Luis85/agentic-workflow/blob/main/docs/worktrees.md)\n- [`specs/version-0-4-plan/retrospective.md`](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-4-plan/retrospective.md) — v0.4 retro action\n",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/199/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/199/timeline",
      "performed_via_github_app": null,
      "state_reason": "completed",
      "pinned_comment": null
    },
    "performed_via_github_app": null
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
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/199",
    "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
    "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/199/labels{/name}",
    "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/199/comments",
    "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/199/events",
    "html_url": "https://github.com/Luis85/agentic-workflow/issues/199",
    "id": 4368800098,
    "node_id": "I_kwDOSNUxQM8AAAABBGaZYg",
    "number": 199,
    "title": "chore(P3): Doctor stale worktrees + worktree-prune suggested-action",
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
        "id": 10815538356,
        "node_id": "LA_kwDOSNUxQM8AAAAChKgEtA",
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/area:scripts",
        "name": "area:scripts",
        "color": "5319e7",
        "default": false,
        "description": "Script tooling and verification"
      }
    ],
    "state": "closed",
    "locked": false,
    "assignees": [],
    "milestone": null,
    "comments": 0,
    "created_at": "2026-05-02T11:42:09Z",
    "updated_at": "2026-05-02T13:34:33Z",
    "closed_at": "2026-05-02T13:34:33Z",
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
    "body": "**Severity:** P3 — hygiene / pre-release checklist drift.\n\n## Symptom\n\n`npm run doctor` warns on **12 stale worktrees** under `.worktrees/`. Each one represents a topic branch whose work has merged or been abandoned but whose worktree never got pruned.\n\n## Proposed action\n\n- Wire a one-liner suggested action into `npm run doctor` output: \"Run `git worktree prune` to remove `<N>` orphaned worktrees\".\n- Add `worktree-prune` to the pre-release checklist in `templates/release-notes-template.md` (carries forward from v0.4 retro).\n- Optional: an interactive `npm run doctor:fix` that prunes only branches with `merged` upstream.\n\n## Acceptance\n\n- [ ] Doctor output names each stale worktree with its branch name + merge state.\n- [ ] Suggested-action one-liner present.\n- [ ] Pre-release checklist updated.\n- [ ] Repository cleared of the current 12 stale worktrees (manual pass before the check tightens).\n\n## Pointers\n\n- [`scripts/doctor.ts`](https://github.com/Luis85/agentic-workflow/blob/main/scripts/doctor.ts) (or wherever `doctor` lives)\n- [`templates/release-notes-template.md`](https://github.com/Luis85/agentic-workflow/blob/main/templates/release-notes-template.md)\n- [`docs/worktrees.md`](https://github.com/Luis85/agentic-workflow/blob/main/docs/worktrees.md)\n- [`specs/version-0-4-plan/retrospective.md`](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-4-plan/retrospective.md) — v0.4 retro action\n",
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
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/199/reactions",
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
    "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/199/timeline",
    "performed_via_github_app": null,
    "state_reason": "completed",
    "pinned_comment": null
  },
  "comments": [],
  "events": [
    {
      "id": 25094261004,
      "node_id": "CE_lADOSNUxQM8AAAABBGaZYs8AAAAF17wJDA",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25094261004",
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
      "created_at": "2026-05-02T13:34:33Z",
      "state_reason": null,
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/199",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/199/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/199/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/199/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/issues/199",
        "id": 4368800098,
        "node_id": "I_kwDOSNUxQM8AAAABBGaZYg",
        "number": 199,
        "title": "chore(P3): Doctor stale worktrees + worktree-prune suggested-action",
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
            "id": 10815538356,
            "node_id": "LA_kwDOSNUxQM8AAAAChKgEtA",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/area:scripts",
            "name": "area:scripts",
            "color": "5319e7",
            "default": false,
            "description": "Script tooling and verification"
          }
        ],
        "state": "closed",
        "locked": false,
        "assignees": [],
        "milestone": null,
        "comments": 0,
        "created_at": "2026-05-02T11:42:09Z",
        "updated_at": "2026-05-02T13:34:33Z",
        "closed_at": "2026-05-02T13:34:33Z",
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
        "body": "**Severity:** P3 — hygiene / pre-release checklist drift.\n\n## Symptom\n\n`npm run doctor` warns on **12 stale worktrees** under `.worktrees/`. Each one represents a topic branch whose work has merged or been abandoned but whose worktree never got pruned.\n\n## Proposed action\n\n- Wire a one-liner suggested action into `npm run doctor` output: \"Run `git worktree prune` to remove `<N>` orphaned worktrees\".\n- Add `worktree-prune` to the pre-release checklist in `templates/release-notes-template.md` (carries forward from v0.4 retro).\n- Optional: an interactive `npm run doctor:fix` that prunes only branches with `merged` upstream.\n\n## Acceptance\n\n- [ ] Doctor output names each stale worktree with its branch name + merge state.\n- [ ] Suggested-action one-liner present.\n- [ ] Pre-release checklist updated.\n- [ ] Repository cleared of the current 12 stale worktrees (manual pass before the check tightens).\n\n## Pointers\n\n- [`scripts/doctor.ts`](https://github.com/Luis85/agentic-workflow/blob/main/scripts/doctor.ts) (or wherever `doctor` lives)\n- [`templates/release-notes-template.md`](https://github.com/Luis85/agentic-workflow/blob/main/templates/release-notes-template.md)\n- [`docs/worktrees.md`](https://github.com/Luis85/agentic-workflow/blob/main/docs/worktrees.md)\n- [`specs/version-0-4-plan/retrospective.md`](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-4-plan/retrospective.md) — v0.4 retro action\n",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/199/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/199/timeline",
        "performed_via_github_app": null,
        "state_reason": "completed",
        "pinned_comment": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25093259242,
      "node_id": "LE_lADOSNUxQM8AAAABBGaZYs8AAAAF16y_6g",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25093259242",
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
      "created_at": "2026-05-02T11:42:10Z",
      "label": {
        "name": "area:scripts",
        "color": "5319e7"
      },
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/199",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/199/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/199/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/199/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/issues/199",
        "id": 4368800098,
        "node_id": "I_kwDOSNUxQM8AAAABBGaZYg",
        "number": 199,
        "title": "chore(P3): Doctor stale worktrees + worktree-prune suggested-action",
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
            "id": 10815538356,
            "node_id": "LA_kwDOSNUxQM8AAAAChKgEtA",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/area:scripts",
            "name": "area:scripts",
            "color": "5319e7",
            "default": false,
            "description": "Script tooling and verification"
          }
        ],
        "state": "closed",
        "locked": false,
        "assignees": [],
        "milestone": null,
        "comments": 0,
        "created_at": "2026-05-02T11:42:09Z",
        "updated_at": "2026-05-02T13:34:33Z",
        "closed_at": "2026-05-02T13:34:33Z",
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
        "body": "**Severity:** P3 — hygiene / pre-release checklist drift.\n\n## Symptom\n\n`npm run doctor` warns on **12 stale worktrees** under `.worktrees/`. Each one represents a topic branch whose work has merged or been abandoned but whose worktree never got pruned.\n\n## Proposed action\n\n- Wire a one-liner suggested action into `npm run doctor` output: \"Run `git worktree prune` to remove `<N>` orphaned worktrees\".\n- Add `worktree-prune` to the pre-release checklist in `templates/release-notes-template.md` (carries forward from v0.4 retro).\n- Optional: an interactive `npm run doctor:fix` that prunes only branches with `merged` upstream.\n\n## Acceptance\n\n- [ ] Doctor output names each stale worktree with its branch name + merge state.\n- [ ] Suggested-action one-liner present.\n- [ ] Pre-release checklist updated.\n- [ ] Repository cleared of the current 12 stale worktrees (manual pass before the check tightens).\n\n## Pointers\n\n- [`scripts/doctor.ts`](https://github.com/Luis85/agentic-workflow/blob/main/scripts/doctor.ts) (or wherever `doctor` lives)\n- [`templates/release-notes-template.md`](https://github.com/Luis85/agentic-workflow/blob/main/templates/release-notes-template.md)\n- [`docs/worktrees.md`](https://github.com/Luis85/agentic-workflow/blob/main/docs/worktrees.md)\n- [`specs/version-0-4-plan/retrospective.md`](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-4-plan/retrospective.md) — v0.4 retro action\n",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/199/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/199/timeline",
        "performed_via_github_app": null,
        "state_reason": "completed",
        "pinned_comment": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25093259225,
      "node_id": "LE_lADOSNUxQM8AAAABBGaZYs8AAAAF16y_2Q",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25093259225",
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
      "created_at": "2026-05-02T11:42:10Z",
      "label": {
        "name": "enhancement",
        "color": "a2eeef"
      },
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/199",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/199/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/199/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/199/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/issues/199",
        "id": 4368800098,
        "node_id": "I_kwDOSNUxQM8AAAABBGaZYg",
        "number": 199,
        "title": "chore(P3): Doctor stale worktrees + worktree-prune suggested-action",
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
            "id": 10815538356,
            "node_id": "LA_kwDOSNUxQM8AAAAChKgEtA",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/area:scripts",
            "name": "area:scripts",
            "color": "5319e7",
            "default": false,
            "description": "Script tooling and verification"
          }
        ],
        "state": "closed",
        "locked": false,
        "assignees": [],
        "milestone": null,
        "comments": 0,
        "created_at": "2026-05-02T11:42:09Z",
        "updated_at": "2026-05-02T13:34:33Z",
        "closed_at": "2026-05-02T13:34:33Z",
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
        "body": "**Severity:** P3 — hygiene / pre-release checklist drift.\n\n## Symptom\n\n`npm run doctor` warns on **12 stale worktrees** under `.worktrees/`. Each one represents a topic branch whose work has merged or been abandoned but whose worktree never got pruned.\n\n## Proposed action\n\n- Wire a one-liner suggested action into `npm run doctor` output: \"Run `git worktree prune` to remove `<N>` orphaned worktrees\".\n- Add `worktree-prune` to the pre-release checklist in `templates/release-notes-template.md` (carries forward from v0.4 retro).\n- Optional: an interactive `npm run doctor:fix` that prunes only branches with `merged` upstream.\n\n## Acceptance\n\n- [ ] Doctor output names each stale worktree with its branch name + merge state.\n- [ ] Suggested-action one-liner present.\n- [ ] Pre-release checklist updated.\n- [ ] Repository cleared of the current 12 stale worktrees (manual pass before the check tightens).\n\n## Pointers\n\n- [`scripts/doctor.ts`](https://github.com/Luis85/agentic-workflow/blob/main/scripts/doctor.ts) (or wherever `doctor` lives)\n- [`templates/release-notes-template.md`](https://github.com/Luis85/agentic-workflow/blob/main/templates/release-notes-template.md)\n- [`docs/worktrees.md`](https://github.com/Luis85/agentic-workflow/blob/main/docs/worktrees.md)\n- [`specs/version-0-4-plan/retrospective.md`](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-4-plan/retrospective.md) — v0.4 retro action\n",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/199/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/199/timeline",
        "performed_via_github_app": null,
        "state_reason": "completed",
        "pinned_comment": null
      },
      "performed_via_github_app": null
    }
  ]
}
```

</details>
