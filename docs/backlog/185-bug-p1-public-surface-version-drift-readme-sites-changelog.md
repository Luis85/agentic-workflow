---
number: 185
kind: issue
type: issue
type_locked: false
title: "bug(P1): Public-surface version drift — README/sites/CHANGELOG/specorator.md show v0.2 while package.json is 0.5.0"
aliases:
  - "bug(P1): Public-surface version drift — README/sites/CHANGELOG/specorator.md show v0.2 while package.json is 0.5.0"
state: closed
state_reason: completed
url: https://github.com/Luis85/agentic-workflow/issues/185
author: Luis85
labels:
  - bug
  - documentation
  - P1
milestone: null
assignees: []
created_at: 2026-05-02T11:39:07Z
updated_at: 2026-05-02T13:56:55Z
closed_at: 2026-05-02T13:53:25Z
comments_count: 0
events_count: 4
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
  - bug
  - documentation
  - P1
  - kind/issue
  - type/issue
  - status/cancelled
---

# bug(P1): Public-surface version drift — README/sites/CHANGELOG/specorator.md show v0.2 while package.json is 0.5.0

Source: https://github.com/Luis85/agentic-workflow/issues/185

## Body

**Severity:** P1 — adopter-facing public surfaces contradict shipped state.

## Resolution

Resolved by PR #208 (merge commit `0f7da6a`) on 2026-05-02.

## Symptom

Six public surfaces show different versions, all stale relative to `package.json` (`0.5.0` since PR #160, 2026-05-02):

| Surface | Current claim | Reality |
|---|---|---|
| `README.md:3` (badge) | `v0.2` | `0.5.0` |
| `README.md:9` (status line) | `v0.2 — Foundation + Skills layer` | v0.5 — release infrastructure shipped |
| `README.md:461-471` (§Roadmap) | v0.3 / v0.4 done, v0.5 Planned | v0.5 release infra shipped + #161 (operator guide) merged 2026-05-02 |
| `docs/specorator.md:3` | `Version: 0.2` | n/a — should reflect lifecycle version |
| `CHANGELOG.md` | last entry: v0.2 | missing v0.3, v0.4, v0.5 sections |
| `sites/index.html` (hero) | mixed; some v0.5 distribution claims | partly correct — needs sync |

## Why it matters

A new adopter landing on the README sees "v0.2 Foundation" and assumes the project is early-stage and unstable. Internally we've shipped four versions further (v0.3, v0.4, v0.5 release line). Public-facing trust gap — and a v1.0 freeze blocker (#92 documentation polish requires this be coherent).

## Acceptance

- [x] `README.md` version badge bumped to current `package.json` version (or wired to read from it via a generated block).
- [x] `README.md:9` status line reflects current lifecycle stage.
- [x] §Roadmap table includes rows for v0.3 / v0.4 / v0.5 / v0.5.1 / v0.6 / v0.7 / v0.8 / v0.8.1 / v0.9 / v1.0 / v2.0 — link to the canonical issue per row, status from a single source.
- [x] `docs/specorator.md` version pointer updated or made dynamic.
- [x] `CHANGELOG.md` curated v0.3 / v0.4 / v0.5 sections (re-use release-notes-template).
- [x] `sites/index.html` review pass — hero copy + nav reflect v0.5 reality.
- [x] Add a `check:public-surfaces` advisory check (cheap regex) so this drift can't recur silently.

## Pointers

- [README.md](https://github.com/Luis85/agentic-workflow/blob/main/README.md)
- [docs/specorator.md](https://github.com/Luis85/agentic-workflow/blob/main/docs/specorator.md)
- [CHANGELOG.md](https://github.com/Luis85/agentic-workflow/blob/main/CHANGELOG.md)
- [sites/index.html](https://github.com/Luis85/agentic-workflow/blob/main/sites/index.html)

Pre-req for #92 (v1.0 docs polish).

## Comments
_No comments._

## Issue Events

```json
[
  {
    "id": 25094453359,
    "node_id": "CE_lADOSNUxQM8AAAABBGaErM8AAAAF1774bw",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25094453359",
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
    "created_at": "2026-05-02T13:53:25Z",
    "state_reason": null,
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/185",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/185/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/185/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/185/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/issues/185",
      "id": 4368794796,
      "node_id": "I_kwDOSNUxQM8AAAABBGaErA",
      "number": 185,
      "title": "bug(P1): Public-surface version drift — README/sites/CHANGELOG/specorator.md show v0.2 while package.json is 0.5.0",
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
          "id": 10796282314,
          "node_id": "LA_kwDOSNUxQM8AAAACg4Ixyg",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/bug",
          "name": "bug",
          "color": "d73a4a",
          "default": true,
          "description": "Something isn't working"
        },
        {
          "id": 10796282324,
          "node_id": "LA_kwDOSNUxQM8AAAACg4Ix1A",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/documentation",
          "name": "documentation",
          "color": "0075ca",
          "default": true,
          "description": "Improvements or additions to documentation"
        },
        {
          "id": 10845759248,
          "node_id": "LA_kwDOSNUxQM8AAAAChnUnEA",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/P1",
          "name": "P1",
          "color": "b60205",
          "default": false,
          "description": "Critical / blocks current release"
        }
      ],
      "state": "closed",
      "locked": false,
      "assignees": [],
      "milestone": null,
      "comments": 0,
      "created_at": "2026-05-02T11:39:07Z",
      "updated_at": "2026-05-02T13:56:55Z",
      "closed_at": "2026-05-02T13:53:25Z",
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
      "body": "**Severity:** P1 — adopter-facing public surfaces contradict shipped state.\n\n## Resolution\n\nResolved by PR #208 (merge commit `0f7da6a`) on 2026-05-02.\n\n## Symptom\n\nSix public surfaces show different versions, all stale relative to `package.json` (`0.5.0` since PR #160, 2026-05-02):\n\n| Surface | Current claim | Reality |\n|---|---|---|\n| `README.md:3` (badge) | `v0.2` | `0.5.0` |\n| `README.md:9` (status line) | `v0.2 — Foundation + Skills layer` | v0.5 — release infrastructure shipped |\n| `README.md:461-471` (§Roadmap) | v0.3 / v0.4 done, v0.5 Planned | v0.5 release infra shipped + #161 (operator guide) merged 2026-05-02 |\n| `docs/specorator.md:3` | `Version: 0.2` | n/a — should reflect lifecycle version |\n| `CHANGELOG.md` | last entry: v0.2 | missing v0.3, v0.4, v0.5 sections |\n| `sites/index.html` (hero) | mixed; some v0.5 distribution claims | partly correct — needs sync |\n\n## Why it matters\n\nA new adopter landing on the README sees \"v0.2 Foundation\" and assumes the project is early-stage and unstable. Internally we've shipped four versions further (v0.3, v0.4, v0.5 release line). Public-facing trust gap — and a v1.0 freeze blocker (#92 documentation polish requires this be coherent).\n\n## Acceptance\n\n- [x] `README.md` version badge bumped to current `package.json` version (or wired to read from it via a generated block).\n- [x] `README.md:9` status line reflects current lifecycle stage.\n- [x] §Roadmap table includes rows for v0.3 / v0.4 / v0.5 / v0.5.1 / v0.6 / v0.7 / v0.8 / v0.8.1 / v0.9 / v1.0 / v2.0 — link to the canonical issue per row, status from a single source.\n- [x] `docs/specorator.md` version pointer updated or made dynamic.\n- [x] `CHANGELOG.md` curated v0.3 / v0.4 / v0.5 sections (re-use release-notes-template).\n- [x] `sites/index.html` review pass — hero copy + nav reflect v0.5 reality.\n- [x] Add a `check:public-surfaces` advisory check (cheap regex) so this drift can't recur silently.\n\n## Pointers\n\n- [README.md](https://github.com/Luis85/agentic-workflow/blob/main/README.md)\n- [docs/specorator.md](https://github.com/Luis85/agentic-workflow/blob/main/docs/specorator.md)\n- [CHANGELOG.md](https://github.com/Luis85/agentic-workflow/blob/main/CHANGELOG.md)\n- [sites/index.html](https://github.com/Luis85/agentic-workflow/blob/main/sites/index.html)\n\nPre-req for #92 (v1.0 docs polish).",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/185/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/185/timeline",
      "performed_via_github_app": null,
      "state_reason": "completed",
      "pinned_comment": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25094318642,
    "node_id": "LE_lADOSNUxQM8AAAABBGaErM8AAAAF17zqMg",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25094318642",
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
    "created_at": "2026-05-02T13:41:21Z",
    "label": {
      "name": "P1",
      "color": "b60205"
    },
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/185",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/185/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/185/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/185/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/issues/185",
      "id": 4368794796,
      "node_id": "I_kwDOSNUxQM8AAAABBGaErA",
      "number": 185,
      "title": "bug(P1): Public-surface version drift — README/sites/CHANGELOG/specorator.md show v0.2 while package.json is 0.5.0",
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
          "id": 10796282314,
          "node_id": "LA_kwDOSNUxQM8AAAACg4Ixyg",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/bug",
          "name": "bug",
          "color": "d73a4a",
          "default": true,
          "description": "Something isn't working"
        },
        {
          "id": 10796282324,
          "node_id": "LA_kwDOSNUxQM8AAAACg4Ix1A",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/documentation",
          "name": "documentation",
          "color": "0075ca",
          "default": true,
          "description": "Improvements or additions to documentation"
        },
        {
          "id": 10845759248,
          "node_id": "LA_kwDOSNUxQM8AAAAChnUnEA",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/P1",
          "name": "P1",
          "color": "b60205",
          "default": false,
          "description": "Critical / blocks current release"
        }
      ],
      "state": "closed",
      "locked": false,
      "assignees": [],
      "milestone": null,
      "comments": 0,
      "created_at": "2026-05-02T11:39:07Z",
      "updated_at": "2026-05-02T13:56:55Z",
      "closed_at": "2026-05-02T13:53:25Z",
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
      "body": "**Severity:** P1 — adopter-facing public surfaces contradict shipped state.\n\n## Resolution\n\nResolved by PR #208 (merge commit `0f7da6a`) on 2026-05-02.\n\n## Symptom\n\nSix public surfaces show different versions, all stale relative to `package.json` (`0.5.0` since PR #160, 2026-05-02):\n\n| Surface | Current claim | Reality |\n|---|---|---|\n| `README.md:3` (badge) | `v0.2` | `0.5.0` |\n| `README.md:9` (status line) | `v0.2 — Foundation + Skills layer` | v0.5 — release infrastructure shipped |\n| `README.md:461-471` (§Roadmap) | v0.3 / v0.4 done, v0.5 Planned | v0.5 release infra shipped + #161 (operator guide) merged 2026-05-02 |\n| `docs/specorator.md:3` | `Version: 0.2` | n/a — should reflect lifecycle version |\n| `CHANGELOG.md` | last entry: v0.2 | missing v0.3, v0.4, v0.5 sections |\n| `sites/index.html` (hero) | mixed; some v0.5 distribution claims | partly correct — needs sync |\n\n## Why it matters\n\nA new adopter landing on the README sees \"v0.2 Foundation\" and assumes the project is early-stage and unstable. Internally we've shipped four versions further (v0.3, v0.4, v0.5 release line). Public-facing trust gap — and a v1.0 freeze blocker (#92 documentation polish requires this be coherent).\n\n## Acceptance\n\n- [x] `README.md` version badge bumped to current `package.json` version (or wired to read from it via a generated block).\n- [x] `README.md:9` status line reflects current lifecycle stage.\n- [x] §Roadmap table includes rows for v0.3 / v0.4 / v0.5 / v0.5.1 / v0.6 / v0.7 / v0.8 / v0.8.1 / v0.9 / v1.0 / v2.0 — link to the canonical issue per row, status from a single source.\n- [x] `docs/specorator.md` version pointer updated or made dynamic.\n- [x] `CHANGELOG.md` curated v0.3 / v0.4 / v0.5 sections (re-use release-notes-template).\n- [x] `sites/index.html` review pass — hero copy + nav reflect v0.5 reality.\n- [x] Add a `check:public-surfaces` advisory check (cheap regex) so this drift can't recur silently.\n\n## Pointers\n\n- [README.md](https://github.com/Luis85/agentic-workflow/blob/main/README.md)\n- [docs/specorator.md](https://github.com/Luis85/agentic-workflow/blob/main/docs/specorator.md)\n- [CHANGELOG.md](https://github.com/Luis85/agentic-workflow/blob/main/CHANGELOG.md)\n- [sites/index.html](https://github.com/Luis85/agentic-workflow/blob/main/sites/index.html)\n\nPre-req for #92 (v1.0 docs polish).",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/185/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/185/timeline",
      "performed_via_github_app": null,
      "state_reason": "completed",
      "pinned_comment": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25093233617,
    "node_id": "LE_lADOSNUxQM8AAAABBGaErM8AAAAF16xb0Q",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25093233617",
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
    "created_at": "2026-05-02T11:39:08Z",
    "label": {
      "name": "documentation",
      "color": "0075ca"
    },
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/185",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/185/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/185/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/185/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/issues/185",
      "id": 4368794796,
      "node_id": "I_kwDOSNUxQM8AAAABBGaErA",
      "number": 185,
      "title": "bug(P1): Public-surface version drift — README/sites/CHANGELOG/specorator.md show v0.2 while package.json is 0.5.0",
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
          "id": 10796282314,
          "node_id": "LA_kwDOSNUxQM8AAAACg4Ixyg",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/bug",
          "name": "bug",
          "color": "d73a4a",
          "default": true,
          "description": "Something isn't working"
        },
        {
          "id": 10796282324,
          "node_id": "LA_kwDOSNUxQM8AAAACg4Ix1A",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/documentation",
          "name": "documentation",
          "color": "0075ca",
          "default": true,
          "description": "Improvements or additions to documentation"
        },
        {
          "id": 10845759248,
          "node_id": "LA_kwDOSNUxQM8AAAAChnUnEA",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/P1",
          "name": "P1",
          "color": "b60205",
          "default": false,
          "description": "Critical / blocks current release"
        }
      ],
      "state": "closed",
      "locked": false,
      "assignees": [],
      "milestone": null,
      "comments": 0,
      "created_at": "2026-05-02T11:39:07Z",
      "updated_at": "2026-05-02T13:56:55Z",
      "closed_at": "2026-05-02T13:53:25Z",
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
      "body": "**Severity:** P1 — adopter-facing public surfaces contradict shipped state.\n\n## Resolution\n\nResolved by PR #208 (merge commit `0f7da6a`) on 2026-05-02.\n\n## Symptom\n\nSix public surfaces show different versions, all stale relative to `package.json` (`0.5.0` since PR #160, 2026-05-02):\n\n| Surface | Current claim | Reality |\n|---|---|---|\n| `README.md:3` (badge) | `v0.2` | `0.5.0` |\n| `README.md:9` (status line) | `v0.2 — Foundation + Skills layer` | v0.5 — release infrastructure shipped |\n| `README.md:461-471` (§Roadmap) | v0.3 / v0.4 done, v0.5 Planned | v0.5 release infra shipped + #161 (operator guide) merged 2026-05-02 |\n| `docs/specorator.md:3` | `Version: 0.2` | n/a — should reflect lifecycle version |\n| `CHANGELOG.md` | last entry: v0.2 | missing v0.3, v0.4, v0.5 sections |\n| `sites/index.html` (hero) | mixed; some v0.5 distribution claims | partly correct — needs sync |\n\n## Why it matters\n\nA new adopter landing on the README sees \"v0.2 Foundation\" and assumes the project is early-stage and unstable. Internally we've shipped four versions further (v0.3, v0.4, v0.5 release line). Public-facing trust gap — and a v1.0 freeze blocker (#92 documentation polish requires this be coherent).\n\n## Acceptance\n\n- [x] `README.md` version badge bumped to current `package.json` version (or wired to read from it via a generated block).\n- [x] `README.md:9` status line reflects current lifecycle stage.\n- [x] §Roadmap table includes rows for v0.3 / v0.4 / v0.5 / v0.5.1 / v0.6 / v0.7 / v0.8 / v0.8.1 / v0.9 / v1.0 / v2.0 — link to the canonical issue per row, status from a single source.\n- [x] `docs/specorator.md` version pointer updated or made dynamic.\n- [x] `CHANGELOG.md` curated v0.3 / v0.4 / v0.5 sections (re-use release-notes-template).\n- [x] `sites/index.html` review pass — hero copy + nav reflect v0.5 reality.\n- [x] Add a `check:public-surfaces` advisory check (cheap regex) so this drift can't recur silently.\n\n## Pointers\n\n- [README.md](https://github.com/Luis85/agentic-workflow/blob/main/README.md)\n- [docs/specorator.md](https://github.com/Luis85/agentic-workflow/blob/main/docs/specorator.md)\n- [CHANGELOG.md](https://github.com/Luis85/agentic-workflow/blob/main/CHANGELOG.md)\n- [sites/index.html](https://github.com/Luis85/agentic-workflow/blob/main/sites/index.html)\n\nPre-req for #92 (v1.0 docs polish).",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/185/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/185/timeline",
      "performed_via_github_app": null,
      "state_reason": "completed",
      "pinned_comment": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25093233598,
    "node_id": "LE_lADOSNUxQM8AAAABBGaErM8AAAAF16xbvg",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25093233598",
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
    "created_at": "2026-05-02T11:39:08Z",
    "label": {
      "name": "bug",
      "color": "d73a4a"
    },
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/185",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/185/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/185/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/185/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/issues/185",
      "id": 4368794796,
      "node_id": "I_kwDOSNUxQM8AAAABBGaErA",
      "number": 185,
      "title": "bug(P1): Public-surface version drift — README/sites/CHANGELOG/specorator.md show v0.2 while package.json is 0.5.0",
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
          "id": 10796282314,
          "node_id": "LA_kwDOSNUxQM8AAAACg4Ixyg",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/bug",
          "name": "bug",
          "color": "d73a4a",
          "default": true,
          "description": "Something isn't working"
        },
        {
          "id": 10796282324,
          "node_id": "LA_kwDOSNUxQM8AAAACg4Ix1A",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/documentation",
          "name": "documentation",
          "color": "0075ca",
          "default": true,
          "description": "Improvements or additions to documentation"
        },
        {
          "id": 10845759248,
          "node_id": "LA_kwDOSNUxQM8AAAAChnUnEA",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/P1",
          "name": "P1",
          "color": "b60205",
          "default": false,
          "description": "Critical / blocks current release"
        }
      ],
      "state": "closed",
      "locked": false,
      "assignees": [],
      "milestone": null,
      "comments": 0,
      "created_at": "2026-05-02T11:39:07Z",
      "updated_at": "2026-05-02T13:56:55Z",
      "closed_at": "2026-05-02T13:53:25Z",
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
      "body": "**Severity:** P1 — adopter-facing public surfaces contradict shipped state.\n\n## Resolution\n\nResolved by PR #208 (merge commit `0f7da6a`) on 2026-05-02.\n\n## Symptom\n\nSix public surfaces show different versions, all stale relative to `package.json` (`0.5.0` since PR #160, 2026-05-02):\n\n| Surface | Current claim | Reality |\n|---|---|---|\n| `README.md:3` (badge) | `v0.2` | `0.5.0` |\n| `README.md:9` (status line) | `v0.2 — Foundation + Skills layer` | v0.5 — release infrastructure shipped |\n| `README.md:461-471` (§Roadmap) | v0.3 / v0.4 done, v0.5 Planned | v0.5 release infra shipped + #161 (operator guide) merged 2026-05-02 |\n| `docs/specorator.md:3` | `Version: 0.2` | n/a — should reflect lifecycle version |\n| `CHANGELOG.md` | last entry: v0.2 | missing v0.3, v0.4, v0.5 sections |\n| `sites/index.html` (hero) | mixed; some v0.5 distribution claims | partly correct — needs sync |\n\n## Why it matters\n\nA new adopter landing on the README sees \"v0.2 Foundation\" and assumes the project is early-stage and unstable. Internally we've shipped four versions further (v0.3, v0.4, v0.5 release line). Public-facing trust gap — and a v1.0 freeze blocker (#92 documentation polish requires this be coherent).\n\n## Acceptance\n\n- [x] `README.md` version badge bumped to current `package.json` version (or wired to read from it via a generated block).\n- [x] `README.md:9` status line reflects current lifecycle stage.\n- [x] §Roadmap table includes rows for v0.3 / v0.4 / v0.5 / v0.5.1 / v0.6 / v0.7 / v0.8 / v0.8.1 / v0.9 / v1.0 / v2.0 — link to the canonical issue per row, status from a single source.\n- [x] `docs/specorator.md` version pointer updated or made dynamic.\n- [x] `CHANGELOG.md` curated v0.3 / v0.4 / v0.5 sections (re-use release-notes-template).\n- [x] `sites/index.html` review pass — hero copy + nav reflect v0.5 reality.\n- [x] Add a `check:public-surfaces` advisory check (cheap regex) so this drift can't recur silently.\n\n## Pointers\n\n- [README.md](https://github.com/Luis85/agentic-workflow/blob/main/README.md)\n- [docs/specorator.md](https://github.com/Luis85/agentic-workflow/blob/main/docs/specorator.md)\n- [CHANGELOG.md](https://github.com/Luis85/agentic-workflow/blob/main/CHANGELOG.md)\n- [sites/index.html](https://github.com/Luis85/agentic-workflow/blob/main/sites/index.html)\n\nPre-req for #92 (v1.0 docs polish).",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/185/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/185/timeline",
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
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/185",
    "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
    "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/185/labels{/name}",
    "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/185/comments",
    "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/185/events",
    "html_url": "https://github.com/Luis85/agentic-workflow/issues/185",
    "id": 4368794796,
    "node_id": "I_kwDOSNUxQM8AAAABBGaErA",
    "number": 185,
    "title": "bug(P1): Public-surface version drift — README/sites/CHANGELOG/specorator.md show v0.2 while package.json is 0.5.0",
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
        "id": 10796282314,
        "node_id": "LA_kwDOSNUxQM8AAAACg4Ixyg",
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/bug",
        "name": "bug",
        "color": "d73a4a",
        "default": true,
        "description": "Something isn't working"
      },
      {
        "id": 10796282324,
        "node_id": "LA_kwDOSNUxQM8AAAACg4Ix1A",
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/documentation",
        "name": "documentation",
        "color": "0075ca",
        "default": true,
        "description": "Improvements or additions to documentation"
      },
      {
        "id": 10845759248,
        "node_id": "LA_kwDOSNUxQM8AAAAChnUnEA",
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/P1",
        "name": "P1",
        "color": "b60205",
        "default": false,
        "description": "Critical / blocks current release"
      }
    ],
    "state": "closed",
    "locked": false,
    "assignees": [],
    "milestone": null,
    "comments": 0,
    "created_at": "2026-05-02T11:39:07Z",
    "updated_at": "2026-05-02T13:56:55Z",
    "closed_at": "2026-05-02T13:53:25Z",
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
    "body": "**Severity:** P1 — adopter-facing public surfaces contradict shipped state.\n\n## Resolution\n\nResolved by PR #208 (merge commit `0f7da6a`) on 2026-05-02.\n\n## Symptom\n\nSix public surfaces show different versions, all stale relative to `package.json` (`0.5.0` since PR #160, 2026-05-02):\n\n| Surface | Current claim | Reality |\n|---|---|---|\n| `README.md:3` (badge) | `v0.2` | `0.5.0` |\n| `README.md:9` (status line) | `v0.2 — Foundation + Skills layer` | v0.5 — release infrastructure shipped |\n| `README.md:461-471` (§Roadmap) | v0.3 / v0.4 done, v0.5 Planned | v0.5 release infra shipped + #161 (operator guide) merged 2026-05-02 |\n| `docs/specorator.md:3` | `Version: 0.2` | n/a — should reflect lifecycle version |\n| `CHANGELOG.md` | last entry: v0.2 | missing v0.3, v0.4, v0.5 sections |\n| `sites/index.html` (hero) | mixed; some v0.5 distribution claims | partly correct — needs sync |\n\n## Why it matters\n\nA new adopter landing on the README sees \"v0.2 Foundation\" and assumes the project is early-stage and unstable. Internally we've shipped four versions further (v0.3, v0.4, v0.5 release line). Public-facing trust gap — and a v1.0 freeze blocker (#92 documentation polish requires this be coherent).\n\n## Acceptance\n\n- [x] `README.md` version badge bumped to current `package.json` version (or wired to read from it via a generated block).\n- [x] `README.md:9` status line reflects current lifecycle stage.\n- [x] §Roadmap table includes rows for v0.3 / v0.4 / v0.5 / v0.5.1 / v0.6 / v0.7 / v0.8 / v0.8.1 / v0.9 / v1.0 / v2.0 — link to the canonical issue per row, status from a single source.\n- [x] `docs/specorator.md` version pointer updated or made dynamic.\n- [x] `CHANGELOG.md` curated v0.3 / v0.4 / v0.5 sections (re-use release-notes-template).\n- [x] `sites/index.html` review pass — hero copy + nav reflect v0.5 reality.\n- [x] Add a `check:public-surfaces` advisory check (cheap regex) so this drift can't recur silently.\n\n## Pointers\n\n- [README.md](https://github.com/Luis85/agentic-workflow/blob/main/README.md)\n- [docs/specorator.md](https://github.com/Luis85/agentic-workflow/blob/main/docs/specorator.md)\n- [CHANGELOG.md](https://github.com/Luis85/agentic-workflow/blob/main/CHANGELOG.md)\n- [sites/index.html](https://github.com/Luis85/agentic-workflow/blob/main/sites/index.html)\n\nPre-req for #92 (v1.0 docs polish).",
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
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/185/reactions",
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
    "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/185/timeline",
    "performed_via_github_app": null,
    "state_reason": "completed",
    "pinned_comment": null
  },
  "comments": [],
  "events": [
    {
      "id": 25094453359,
      "node_id": "CE_lADOSNUxQM8AAAABBGaErM8AAAAF1774bw",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25094453359",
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
      "created_at": "2026-05-02T13:53:25Z",
      "state_reason": null,
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/185",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/185/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/185/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/185/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/issues/185",
        "id": 4368794796,
        "node_id": "I_kwDOSNUxQM8AAAABBGaErA",
        "number": 185,
        "title": "bug(P1): Public-surface version drift — README/sites/CHANGELOG/specorator.md show v0.2 while package.json is 0.5.0",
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
            "id": 10796282314,
            "node_id": "LA_kwDOSNUxQM8AAAACg4Ixyg",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/bug",
            "name": "bug",
            "color": "d73a4a",
            "default": true,
            "description": "Something isn't working"
          },
          {
            "id": 10796282324,
            "node_id": "LA_kwDOSNUxQM8AAAACg4Ix1A",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/documentation",
            "name": "documentation",
            "color": "0075ca",
            "default": true,
            "description": "Improvements or additions to documentation"
          },
          {
            "id": 10845759248,
            "node_id": "LA_kwDOSNUxQM8AAAAChnUnEA",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/P1",
            "name": "P1",
            "color": "b60205",
            "default": false,
            "description": "Critical / blocks current release"
          }
        ],
        "state": "closed",
        "locked": false,
        "assignees": [],
        "milestone": null,
        "comments": 0,
        "created_at": "2026-05-02T11:39:07Z",
        "updated_at": "2026-05-02T13:56:55Z",
        "closed_at": "2026-05-02T13:53:25Z",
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
        "body": "**Severity:** P1 — adopter-facing public surfaces contradict shipped state.\n\n## Resolution\n\nResolved by PR #208 (merge commit `0f7da6a`) on 2026-05-02.\n\n## Symptom\n\nSix public surfaces show different versions, all stale relative to `package.json` (`0.5.0` since PR #160, 2026-05-02):\n\n| Surface | Current claim | Reality |\n|---|---|---|\n| `README.md:3` (badge) | `v0.2` | `0.5.0` |\n| `README.md:9` (status line) | `v0.2 — Foundation + Skills layer` | v0.5 — release infrastructure shipped |\n| `README.md:461-471` (§Roadmap) | v0.3 / v0.4 done, v0.5 Planned | v0.5 release infra shipped + #161 (operator guide) merged 2026-05-02 |\n| `docs/specorator.md:3` | `Version: 0.2` | n/a — should reflect lifecycle version |\n| `CHANGELOG.md` | last entry: v0.2 | missing v0.3, v0.4, v0.5 sections |\n| `sites/index.html` (hero) | mixed; some v0.5 distribution claims | partly correct — needs sync |\n\n## Why it matters\n\nA new adopter landing on the README sees \"v0.2 Foundation\" and assumes the project is early-stage and unstable. Internally we've shipped four versions further (v0.3, v0.4, v0.5 release line). Public-facing trust gap — and a v1.0 freeze blocker (#92 documentation polish requires this be coherent).\n\n## Acceptance\n\n- [x] `README.md` version badge bumped to current `package.json` version (or wired to read from it via a generated block).\n- [x] `README.md:9` status line reflects current lifecycle stage.\n- [x] §Roadmap table includes rows for v0.3 / v0.4 / v0.5 / v0.5.1 / v0.6 / v0.7 / v0.8 / v0.8.1 / v0.9 / v1.0 / v2.0 — link to the canonical issue per row, status from a single source.\n- [x] `docs/specorator.md` version pointer updated or made dynamic.\n- [x] `CHANGELOG.md` curated v0.3 / v0.4 / v0.5 sections (re-use release-notes-template).\n- [x] `sites/index.html` review pass — hero copy + nav reflect v0.5 reality.\n- [x] Add a `check:public-surfaces` advisory check (cheap regex) so this drift can't recur silently.\n\n## Pointers\n\n- [README.md](https://github.com/Luis85/agentic-workflow/blob/main/README.md)\n- [docs/specorator.md](https://github.com/Luis85/agentic-workflow/blob/main/docs/specorator.md)\n- [CHANGELOG.md](https://github.com/Luis85/agentic-workflow/blob/main/CHANGELOG.md)\n- [sites/index.html](https://github.com/Luis85/agentic-workflow/blob/main/sites/index.html)\n\nPre-req for #92 (v1.0 docs polish).",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/185/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/185/timeline",
        "performed_via_github_app": null,
        "state_reason": "completed",
        "pinned_comment": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25094318642,
      "node_id": "LE_lADOSNUxQM8AAAABBGaErM8AAAAF17zqMg",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25094318642",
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
      "created_at": "2026-05-02T13:41:21Z",
      "label": {
        "name": "P1",
        "color": "b60205"
      },
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/185",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/185/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/185/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/185/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/issues/185",
        "id": 4368794796,
        "node_id": "I_kwDOSNUxQM8AAAABBGaErA",
        "number": 185,
        "title": "bug(P1): Public-surface version drift — README/sites/CHANGELOG/specorator.md show v0.2 while package.json is 0.5.0",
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
            "id": 10796282314,
            "node_id": "LA_kwDOSNUxQM8AAAACg4Ixyg",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/bug",
            "name": "bug",
            "color": "d73a4a",
            "default": true,
            "description": "Something isn't working"
          },
          {
            "id": 10796282324,
            "node_id": "LA_kwDOSNUxQM8AAAACg4Ix1A",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/documentation",
            "name": "documentation",
            "color": "0075ca",
            "default": true,
            "description": "Improvements or additions to documentation"
          },
          {
            "id": 10845759248,
            "node_id": "LA_kwDOSNUxQM8AAAAChnUnEA",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/P1",
            "name": "P1",
            "color": "b60205",
            "default": false,
            "description": "Critical / blocks current release"
          }
        ],
        "state": "closed",
        "locked": false,
        "assignees": [],
        "milestone": null,
        "comments": 0,
        "created_at": "2026-05-02T11:39:07Z",
        "updated_at": "2026-05-02T13:56:55Z",
        "closed_at": "2026-05-02T13:53:25Z",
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
        "body": "**Severity:** P1 — adopter-facing public surfaces contradict shipped state.\n\n## Resolution\n\nResolved by PR #208 (merge commit `0f7da6a`) on 2026-05-02.\n\n## Symptom\n\nSix public surfaces show different versions, all stale relative to `package.json` (`0.5.0` since PR #160, 2026-05-02):\n\n| Surface | Current claim | Reality |\n|---|---|---|\n| `README.md:3` (badge) | `v0.2` | `0.5.0` |\n| `README.md:9` (status line) | `v0.2 — Foundation + Skills layer` | v0.5 — release infrastructure shipped |\n| `README.md:461-471` (§Roadmap) | v0.3 / v0.4 done, v0.5 Planned | v0.5 release infra shipped + #161 (operator guide) merged 2026-05-02 |\n| `docs/specorator.md:3` | `Version: 0.2` | n/a — should reflect lifecycle version |\n| `CHANGELOG.md` | last entry: v0.2 | missing v0.3, v0.4, v0.5 sections |\n| `sites/index.html` (hero) | mixed; some v0.5 distribution claims | partly correct — needs sync |\n\n## Why it matters\n\nA new adopter landing on the README sees \"v0.2 Foundation\" and assumes the project is early-stage and unstable. Internally we've shipped four versions further (v0.3, v0.4, v0.5 release line). Public-facing trust gap — and a v1.0 freeze blocker (#92 documentation polish requires this be coherent).\n\n## Acceptance\n\n- [x] `README.md` version badge bumped to current `package.json` version (or wired to read from it via a generated block).\n- [x] `README.md:9` status line reflects current lifecycle stage.\n- [x] §Roadmap table includes rows for v0.3 / v0.4 / v0.5 / v0.5.1 / v0.6 / v0.7 / v0.8 / v0.8.1 / v0.9 / v1.0 / v2.0 — link to the canonical issue per row, status from a single source.\n- [x] `docs/specorator.md` version pointer updated or made dynamic.\n- [x] `CHANGELOG.md` curated v0.3 / v0.4 / v0.5 sections (re-use release-notes-template).\n- [x] `sites/index.html` review pass — hero copy + nav reflect v0.5 reality.\n- [x] Add a `check:public-surfaces` advisory check (cheap regex) so this drift can't recur silently.\n\n## Pointers\n\n- [README.md](https://github.com/Luis85/agentic-workflow/blob/main/README.md)\n- [docs/specorator.md](https://github.com/Luis85/agentic-workflow/blob/main/docs/specorator.md)\n- [CHANGELOG.md](https://github.com/Luis85/agentic-workflow/blob/main/CHANGELOG.md)\n- [sites/index.html](https://github.com/Luis85/agentic-workflow/blob/main/sites/index.html)\n\nPre-req for #92 (v1.0 docs polish).",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/185/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/185/timeline",
        "performed_via_github_app": null,
        "state_reason": "completed",
        "pinned_comment": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25093233617,
      "node_id": "LE_lADOSNUxQM8AAAABBGaErM8AAAAF16xb0Q",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25093233617",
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
      "created_at": "2026-05-02T11:39:08Z",
      "label": {
        "name": "documentation",
        "color": "0075ca"
      },
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/185",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/185/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/185/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/185/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/issues/185",
        "id": 4368794796,
        "node_id": "I_kwDOSNUxQM8AAAABBGaErA",
        "number": 185,
        "title": "bug(P1): Public-surface version drift — README/sites/CHANGELOG/specorator.md show v0.2 while package.json is 0.5.0",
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
            "id": 10796282314,
            "node_id": "LA_kwDOSNUxQM8AAAACg4Ixyg",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/bug",
            "name": "bug",
            "color": "d73a4a",
            "default": true,
            "description": "Something isn't working"
          },
          {
            "id": 10796282324,
            "node_id": "LA_kwDOSNUxQM8AAAACg4Ix1A",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/documentation",
            "name": "documentation",
            "color": "0075ca",
            "default": true,
            "description": "Improvements or additions to documentation"
          },
          {
            "id": 10845759248,
            "node_id": "LA_kwDOSNUxQM8AAAAChnUnEA",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/P1",
            "name": "P1",
            "color": "b60205",
            "default": false,
            "description": "Critical / blocks current release"
          }
        ],
        "state": "closed",
        "locked": false,
        "assignees": [],
        "milestone": null,
        "comments": 0,
        "created_at": "2026-05-02T11:39:07Z",
        "updated_at": "2026-05-02T13:56:55Z",
        "closed_at": "2026-05-02T13:53:25Z",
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
        "body": "**Severity:** P1 — adopter-facing public surfaces contradict shipped state.\n\n## Resolution\n\nResolved by PR #208 (merge commit `0f7da6a`) on 2026-05-02.\n\n## Symptom\n\nSix public surfaces show different versions, all stale relative to `package.json` (`0.5.0` since PR #160, 2026-05-02):\n\n| Surface | Current claim | Reality |\n|---|---|---|\n| `README.md:3` (badge) | `v0.2` | `0.5.0` |\n| `README.md:9` (status line) | `v0.2 — Foundation + Skills layer` | v0.5 — release infrastructure shipped |\n| `README.md:461-471` (§Roadmap) | v0.3 / v0.4 done, v0.5 Planned | v0.5 release infra shipped + #161 (operator guide) merged 2026-05-02 |\n| `docs/specorator.md:3` | `Version: 0.2` | n/a — should reflect lifecycle version |\n| `CHANGELOG.md` | last entry: v0.2 | missing v0.3, v0.4, v0.5 sections |\n| `sites/index.html` (hero) | mixed; some v0.5 distribution claims | partly correct — needs sync |\n\n## Why it matters\n\nA new adopter landing on the README sees \"v0.2 Foundation\" and assumes the project is early-stage and unstable. Internally we've shipped four versions further (v0.3, v0.4, v0.5 release line). Public-facing trust gap — and a v1.0 freeze blocker (#92 documentation polish requires this be coherent).\n\n## Acceptance\n\n- [x] `README.md` version badge bumped to current `package.json` version (or wired to read from it via a generated block).\n- [x] `README.md:9` status line reflects current lifecycle stage.\n- [x] §Roadmap table includes rows for v0.3 / v0.4 / v0.5 / v0.5.1 / v0.6 / v0.7 / v0.8 / v0.8.1 / v0.9 / v1.0 / v2.0 — link to the canonical issue per row, status from a single source.\n- [x] `docs/specorator.md` version pointer updated or made dynamic.\n- [x] `CHANGELOG.md` curated v0.3 / v0.4 / v0.5 sections (re-use release-notes-template).\n- [x] `sites/index.html` review pass — hero copy + nav reflect v0.5 reality.\n- [x] Add a `check:public-surfaces` advisory check (cheap regex) so this drift can't recur silently.\n\n## Pointers\n\n- [README.md](https://github.com/Luis85/agentic-workflow/blob/main/README.md)\n- [docs/specorator.md](https://github.com/Luis85/agentic-workflow/blob/main/docs/specorator.md)\n- [CHANGELOG.md](https://github.com/Luis85/agentic-workflow/blob/main/CHANGELOG.md)\n- [sites/index.html](https://github.com/Luis85/agentic-workflow/blob/main/sites/index.html)\n\nPre-req for #92 (v1.0 docs polish).",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/185/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/185/timeline",
        "performed_via_github_app": null,
        "state_reason": "completed",
        "pinned_comment": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25093233598,
      "node_id": "LE_lADOSNUxQM8AAAABBGaErM8AAAAF16xbvg",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25093233598",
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
      "created_at": "2026-05-02T11:39:08Z",
      "label": {
        "name": "bug",
        "color": "d73a4a"
      },
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/185",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/185/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/185/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/185/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/issues/185",
        "id": 4368794796,
        "node_id": "I_kwDOSNUxQM8AAAABBGaErA",
        "number": 185,
        "title": "bug(P1): Public-surface version drift — README/sites/CHANGELOG/specorator.md show v0.2 while package.json is 0.5.0",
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
            "id": 10796282314,
            "node_id": "LA_kwDOSNUxQM8AAAACg4Ixyg",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/bug",
            "name": "bug",
            "color": "d73a4a",
            "default": true,
            "description": "Something isn't working"
          },
          {
            "id": 10796282324,
            "node_id": "LA_kwDOSNUxQM8AAAACg4Ix1A",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/documentation",
            "name": "documentation",
            "color": "0075ca",
            "default": true,
            "description": "Improvements or additions to documentation"
          },
          {
            "id": 10845759248,
            "node_id": "LA_kwDOSNUxQM8AAAAChnUnEA",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/P1",
            "name": "P1",
            "color": "b60205",
            "default": false,
            "description": "Critical / blocks current release"
          }
        ],
        "state": "closed",
        "locked": false,
        "assignees": [],
        "milestone": null,
        "comments": 0,
        "created_at": "2026-05-02T11:39:07Z",
        "updated_at": "2026-05-02T13:56:55Z",
        "closed_at": "2026-05-02T13:53:25Z",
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
        "body": "**Severity:** P1 — adopter-facing public surfaces contradict shipped state.\n\n## Resolution\n\nResolved by PR #208 (merge commit `0f7da6a`) on 2026-05-02.\n\n## Symptom\n\nSix public surfaces show different versions, all stale relative to `package.json` (`0.5.0` since PR #160, 2026-05-02):\n\n| Surface | Current claim | Reality |\n|---|---|---|\n| `README.md:3` (badge) | `v0.2` | `0.5.0` |\n| `README.md:9` (status line) | `v0.2 — Foundation + Skills layer` | v0.5 — release infrastructure shipped |\n| `README.md:461-471` (§Roadmap) | v0.3 / v0.4 done, v0.5 Planned | v0.5 release infra shipped + #161 (operator guide) merged 2026-05-02 |\n| `docs/specorator.md:3` | `Version: 0.2` | n/a — should reflect lifecycle version |\n| `CHANGELOG.md` | last entry: v0.2 | missing v0.3, v0.4, v0.5 sections |\n| `sites/index.html` (hero) | mixed; some v0.5 distribution claims | partly correct — needs sync |\n\n## Why it matters\n\nA new adopter landing on the README sees \"v0.2 Foundation\" and assumes the project is early-stage and unstable. Internally we've shipped four versions further (v0.3, v0.4, v0.5 release line). Public-facing trust gap — and a v1.0 freeze blocker (#92 documentation polish requires this be coherent).\n\n## Acceptance\n\n- [x] `README.md` version badge bumped to current `package.json` version (or wired to read from it via a generated block).\n- [x] `README.md:9` status line reflects current lifecycle stage.\n- [x] §Roadmap table includes rows for v0.3 / v0.4 / v0.5 / v0.5.1 / v0.6 / v0.7 / v0.8 / v0.8.1 / v0.9 / v1.0 / v2.0 — link to the canonical issue per row, status from a single source.\n- [x] `docs/specorator.md` version pointer updated or made dynamic.\n- [x] `CHANGELOG.md` curated v0.3 / v0.4 / v0.5 sections (re-use release-notes-template).\n- [x] `sites/index.html` review pass — hero copy + nav reflect v0.5 reality.\n- [x] Add a `check:public-surfaces` advisory check (cheap regex) so this drift can't recur silently.\n\n## Pointers\n\n- [README.md](https://github.com/Luis85/agentic-workflow/blob/main/README.md)\n- [docs/specorator.md](https://github.com/Luis85/agentic-workflow/blob/main/docs/specorator.md)\n- [CHANGELOG.md](https://github.com/Luis85/agentic-workflow/blob/main/CHANGELOG.md)\n- [sites/index.html](https://github.com/Luis85/agentic-workflow/blob/main/sites/index.html)\n\nPre-req for #92 (v1.0 docs polish).",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/185/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/185/timeline",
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
