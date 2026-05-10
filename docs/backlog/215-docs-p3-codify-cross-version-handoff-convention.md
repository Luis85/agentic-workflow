---
number: 215
kind: issue
type: issue
type_locked: false
title: "docs(P3): codify cross-version handoff convention"
aliases:
  - "docs(P3): codify cross-version handoff convention"
state: closed
state_reason: completed
url: https://github.com/Luis85/agentic-workflow/issues/215
author: Luis85
labels:
  - documentation
  - P3
milestone: null
assignees: []
created_at: 2026-05-02T14:00:05Z
updated_at: 2026-05-02T15:01:38Z
closed_at: 2026-05-02T15:01:38Z
comments_count: 1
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
  - documentation
  - P3
  - kind/issue
  - type/issue
  - status/cancelled
---

# docs(P3): codify cross-version handoff convention

Source: https://github.com/Luis85/agentic-workflow/issues/215

## Body

**Severity:** P3 — cross-version handoff convention exists by precedent but is not documented.

## Source

`specs/version-0-4-plan/retrospective.md` records the convention that a release-quality signal consumed by the next cycle belongs in the consuming cycle's specs folder, cross-linked from the producing cycle's release notes.

## Proposed action

- Document the convention in `docs/specorator.md` or a focused `docs/cross-version-handoff.md`.
- Include location, naming, and cross-linking rules.
- Reference the v0.4-to-v0.5 handoff as the precedent.

## Acceptance

- [x] Cross-version handoff convention is documented. Completed by PR #227 in `docs/cross-version-handoff.md` and `docs/specorator.md`.
- [x] Example links point at the v0.4/v0.5 handoff precedent.
- [x] v0.4 retrospective action links to this issue. See `specs/version-0-4-plan/retrospective.md`.

Relates to #198.

## Comments

### Comment 4364085620

- Author: Luis85
- Created: 2026-05-02T15:01:21Z
- Updated: 2026-05-02T15:01:21Z
- URL: https://github.com/Luis85/agentic-workflow/issues/215#issuecomment-4364085620

Completed in PR #227, merged at 2026-05-02T14:59:16Z.

What landed:
- Added `docs/cross-version-handoff.md` with location, naming, and cross-linking rules.
- Wired the convention into `docs/specorator.md`, `docs/README.md`, and `docs/repo-map.md`.
- Used the v0.4 to v0.5 handoff as the worked precedent.

Verification on the branch:
- `npm run check:content`
- `npm run verify`

## Issue Events

```json
[
  {
    "id": 25095105235,
    "node_id": "CE_lADOSNUxQM8AAAABBGsnFs8AAAAF18jq0w",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25095105235",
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
    "created_at": "2026-05-02T15:01:38Z",
    "state_reason": null,
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/215",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/215/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/215/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/215/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/issues/215",
      "id": 4369098518,
      "node_id": "I_kwDOSNUxQM8AAAABBGsnFg",
      "number": 215,
      "title": "docs(P3): codify cross-version handoff convention",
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
          "id": 10796282324,
          "node_id": "LA_kwDOSNUxQM8AAAACg4Ix1A",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/documentation",
          "name": "documentation",
          "color": "0075ca",
          "default": true,
          "description": "Improvements or additions to documentation"
        },
        {
          "id": 10845759385,
          "node_id": "LA_kwDOSNUxQM8AAAAChnUnmQ",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/P3",
          "name": "P3",
          "color": "fbca04",
          "default": false,
          "description": "Medium / planned, can wait"
        }
      ],
      "state": "closed",
      "locked": false,
      "assignees": [],
      "milestone": null,
      "comments": 1,
      "created_at": "2026-05-02T14:00:05Z",
      "updated_at": "2026-05-02T15:01:38Z",
      "closed_at": "2026-05-02T15:01:38Z",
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
      "body": "**Severity:** P3 — cross-version handoff convention exists by precedent but is not documented.\n\n## Source\n\n`specs/version-0-4-plan/retrospective.md` records the convention that a release-quality signal consumed by the next cycle belongs in the consuming cycle's specs folder, cross-linked from the producing cycle's release notes.\n\n## Proposed action\n\n- Document the convention in `docs/specorator.md` or a focused `docs/cross-version-handoff.md`.\n- Include location, naming, and cross-linking rules.\n- Reference the v0.4-to-v0.5 handoff as the precedent.\n\n## Acceptance\n\n- [x] Cross-version handoff convention is documented. Completed by PR #227 in `docs/cross-version-handoff.md` and `docs/specorator.md`.\n- [x] Example links point at the v0.4/v0.5 handoff precedent.\n- [x] v0.4 retrospective action links to this issue. See `specs/version-0-4-plan/retrospective.md`.\n\nRelates to #198.",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/215/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/215/timeline",
      "performed_via_github_app": null,
      "state_reason": "completed",
      "pinned_comment": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25094512686,
    "node_id": "LE_lADOSNUxQM8AAAABBGsnFs8AAAAF17_gLg",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25094512686",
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
    "created_at": "2026-05-02T14:00:07Z",
    "label": {
      "name": "P3",
      "color": "fbca04"
    },
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/215",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/215/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/215/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/215/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/issues/215",
      "id": 4369098518,
      "node_id": "I_kwDOSNUxQM8AAAABBGsnFg",
      "number": 215,
      "title": "docs(P3): codify cross-version handoff convention",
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
          "id": 10796282324,
          "node_id": "LA_kwDOSNUxQM8AAAACg4Ix1A",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/documentation",
          "name": "documentation",
          "color": "0075ca",
          "default": true,
          "description": "Improvements or additions to documentation"
        },
        {
          "id": 10845759385,
          "node_id": "LA_kwDOSNUxQM8AAAAChnUnmQ",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/P3",
          "name": "P3",
          "color": "fbca04",
          "default": false,
          "description": "Medium / planned, can wait"
        }
      ],
      "state": "closed",
      "locked": false,
      "assignees": [],
      "milestone": null,
      "comments": 1,
      "created_at": "2026-05-02T14:00:05Z",
      "updated_at": "2026-05-02T15:01:38Z",
      "closed_at": "2026-05-02T15:01:38Z",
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
      "body": "**Severity:** P3 — cross-version handoff convention exists by precedent but is not documented.\n\n## Source\n\n`specs/version-0-4-plan/retrospective.md` records the convention that a release-quality signal consumed by the next cycle belongs in the consuming cycle's specs folder, cross-linked from the producing cycle's release notes.\n\n## Proposed action\n\n- Document the convention in `docs/specorator.md` or a focused `docs/cross-version-handoff.md`.\n- Include location, naming, and cross-linking rules.\n- Reference the v0.4-to-v0.5 handoff as the precedent.\n\n## Acceptance\n\n- [x] Cross-version handoff convention is documented. Completed by PR #227 in `docs/cross-version-handoff.md` and `docs/specorator.md`.\n- [x] Example links point at the v0.4/v0.5 handoff precedent.\n- [x] v0.4 retrospective action links to this issue. See `specs/version-0-4-plan/retrospective.md`.\n\nRelates to #198.",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/215/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/215/timeline",
      "performed_via_github_app": null,
      "state_reason": "completed",
      "pinned_comment": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25094512671,
    "node_id": "LE_lADOSNUxQM8AAAABBGsnFs8AAAAF17_gHw",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25094512671",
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
    "created_at": "2026-05-02T14:00:06Z",
    "label": {
      "name": "documentation",
      "color": "0075ca"
    },
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/215",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/215/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/215/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/215/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/issues/215",
      "id": 4369098518,
      "node_id": "I_kwDOSNUxQM8AAAABBGsnFg",
      "number": 215,
      "title": "docs(P3): codify cross-version handoff convention",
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
          "id": 10796282324,
          "node_id": "LA_kwDOSNUxQM8AAAACg4Ix1A",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/documentation",
          "name": "documentation",
          "color": "0075ca",
          "default": true,
          "description": "Improvements or additions to documentation"
        },
        {
          "id": 10845759385,
          "node_id": "LA_kwDOSNUxQM8AAAAChnUnmQ",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/P3",
          "name": "P3",
          "color": "fbca04",
          "default": false,
          "description": "Medium / planned, can wait"
        }
      ],
      "state": "closed",
      "locked": false,
      "assignees": [],
      "milestone": null,
      "comments": 1,
      "created_at": "2026-05-02T14:00:05Z",
      "updated_at": "2026-05-02T15:01:38Z",
      "closed_at": "2026-05-02T15:01:38Z",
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
      "body": "**Severity:** P3 — cross-version handoff convention exists by precedent but is not documented.\n\n## Source\n\n`specs/version-0-4-plan/retrospective.md` records the convention that a release-quality signal consumed by the next cycle belongs in the consuming cycle's specs folder, cross-linked from the producing cycle's release notes.\n\n## Proposed action\n\n- Document the convention in `docs/specorator.md` or a focused `docs/cross-version-handoff.md`.\n- Include location, naming, and cross-linking rules.\n- Reference the v0.4-to-v0.5 handoff as the precedent.\n\n## Acceptance\n\n- [x] Cross-version handoff convention is documented. Completed by PR #227 in `docs/cross-version-handoff.md` and `docs/specorator.md`.\n- [x] Example links point at the v0.4/v0.5 handoff precedent.\n- [x] v0.4 retrospective action links to this issue. See `specs/version-0-4-plan/retrospective.md`.\n\nRelates to #198.",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/215/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/215/timeline",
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
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/215",
    "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
    "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/215/labels{/name}",
    "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/215/comments",
    "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/215/events",
    "html_url": "https://github.com/Luis85/agentic-workflow/issues/215",
    "id": 4369098518,
    "node_id": "I_kwDOSNUxQM8AAAABBGsnFg",
    "number": 215,
    "title": "docs(P3): codify cross-version handoff convention",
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
        "id": 10796282324,
        "node_id": "LA_kwDOSNUxQM8AAAACg4Ix1A",
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/documentation",
        "name": "documentation",
        "color": "0075ca",
        "default": true,
        "description": "Improvements or additions to documentation"
      },
      {
        "id": 10845759385,
        "node_id": "LA_kwDOSNUxQM8AAAAChnUnmQ",
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/P3",
        "name": "P3",
        "color": "fbca04",
        "default": false,
        "description": "Medium / planned, can wait"
      }
    ],
    "state": "closed",
    "locked": false,
    "assignees": [],
    "milestone": null,
    "comments": 1,
    "created_at": "2026-05-02T14:00:05Z",
    "updated_at": "2026-05-02T15:01:38Z",
    "closed_at": "2026-05-02T15:01:38Z",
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
    "body": "**Severity:** P3 — cross-version handoff convention exists by precedent but is not documented.\n\n## Source\n\n`specs/version-0-4-plan/retrospective.md` records the convention that a release-quality signal consumed by the next cycle belongs in the consuming cycle's specs folder, cross-linked from the producing cycle's release notes.\n\n## Proposed action\n\n- Document the convention in `docs/specorator.md` or a focused `docs/cross-version-handoff.md`.\n- Include location, naming, and cross-linking rules.\n- Reference the v0.4-to-v0.5 handoff as the precedent.\n\n## Acceptance\n\n- [x] Cross-version handoff convention is documented. Completed by PR #227 in `docs/cross-version-handoff.md` and `docs/specorator.md`.\n- [x] Example links point at the v0.4/v0.5 handoff precedent.\n- [x] v0.4 retrospective action links to this issue. See `specs/version-0-4-plan/retrospective.md`.\n\nRelates to #198.",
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
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/215/reactions",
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
    "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/215/timeline",
    "performed_via_github_app": null,
    "state_reason": "completed",
    "pinned_comment": null
  },
  "comments": [
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/comments/4364085620",
      "html_url": "https://github.com/Luis85/agentic-workflow/issues/215#issuecomment-4364085620",
      "issue_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/215",
      "id": 4364085620,
      "node_id": "IC_kwDOSNUxQM8AAAABBB6pdA",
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
      "created_at": "2026-05-02T15:01:21Z",
      "updated_at": "2026-05-02T15:01:21Z",
      "body": "Completed in PR #227, merged at 2026-05-02T14:59:16Z.\n\nWhat landed:\n- Added `docs/cross-version-handoff.md` with location, naming, and cross-linking rules.\n- Wired the convention into `docs/specorator.md`, `docs/README.md`, and `docs/repo-map.md`.\n- Used the v0.4 to v0.5 handoff as the worked precedent.\n\nVerification on the branch:\n- `npm run check:content`\n- `npm run verify`",
      "author_association": "OWNER",
      "pin": null,
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/comments/4364085620/reactions",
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
      "id": 25095105235,
      "node_id": "CE_lADOSNUxQM8AAAABBGsnFs8AAAAF18jq0w",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25095105235",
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
      "created_at": "2026-05-02T15:01:38Z",
      "state_reason": null,
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/215",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/215/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/215/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/215/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/issues/215",
        "id": 4369098518,
        "node_id": "I_kwDOSNUxQM8AAAABBGsnFg",
        "number": 215,
        "title": "docs(P3): codify cross-version handoff convention",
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
            "id": 10796282324,
            "node_id": "LA_kwDOSNUxQM8AAAACg4Ix1A",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/documentation",
            "name": "documentation",
            "color": "0075ca",
            "default": true,
            "description": "Improvements or additions to documentation"
          },
          {
            "id": 10845759385,
            "node_id": "LA_kwDOSNUxQM8AAAAChnUnmQ",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/P3",
            "name": "P3",
            "color": "fbca04",
            "default": false,
            "description": "Medium / planned, can wait"
          }
        ],
        "state": "closed",
        "locked": false,
        "assignees": [],
        "milestone": null,
        "comments": 1,
        "created_at": "2026-05-02T14:00:05Z",
        "updated_at": "2026-05-02T15:01:38Z",
        "closed_at": "2026-05-02T15:01:38Z",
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
        "body": "**Severity:** P3 — cross-version handoff convention exists by precedent but is not documented.\n\n## Source\n\n`specs/version-0-4-plan/retrospective.md` records the convention that a release-quality signal consumed by the next cycle belongs in the consuming cycle's specs folder, cross-linked from the producing cycle's release notes.\n\n## Proposed action\n\n- Document the convention in `docs/specorator.md` or a focused `docs/cross-version-handoff.md`.\n- Include location, naming, and cross-linking rules.\n- Reference the v0.4-to-v0.5 handoff as the precedent.\n\n## Acceptance\n\n- [x] Cross-version handoff convention is documented. Completed by PR #227 in `docs/cross-version-handoff.md` and `docs/specorator.md`.\n- [x] Example links point at the v0.4/v0.5 handoff precedent.\n- [x] v0.4 retrospective action links to this issue. See `specs/version-0-4-plan/retrospective.md`.\n\nRelates to #198.",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/215/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/215/timeline",
        "performed_via_github_app": null,
        "state_reason": "completed",
        "pinned_comment": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25094512686,
      "node_id": "LE_lADOSNUxQM8AAAABBGsnFs8AAAAF17_gLg",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25094512686",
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
      "created_at": "2026-05-02T14:00:07Z",
      "label": {
        "name": "P3",
        "color": "fbca04"
      },
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/215",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/215/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/215/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/215/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/issues/215",
        "id": 4369098518,
        "node_id": "I_kwDOSNUxQM8AAAABBGsnFg",
        "number": 215,
        "title": "docs(P3): codify cross-version handoff convention",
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
            "id": 10796282324,
            "node_id": "LA_kwDOSNUxQM8AAAACg4Ix1A",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/documentation",
            "name": "documentation",
            "color": "0075ca",
            "default": true,
            "description": "Improvements or additions to documentation"
          },
          {
            "id": 10845759385,
            "node_id": "LA_kwDOSNUxQM8AAAAChnUnmQ",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/P3",
            "name": "P3",
            "color": "fbca04",
            "default": false,
            "description": "Medium / planned, can wait"
          }
        ],
        "state": "closed",
        "locked": false,
        "assignees": [],
        "milestone": null,
        "comments": 1,
        "created_at": "2026-05-02T14:00:05Z",
        "updated_at": "2026-05-02T15:01:38Z",
        "closed_at": "2026-05-02T15:01:38Z",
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
        "body": "**Severity:** P3 — cross-version handoff convention exists by precedent but is not documented.\n\n## Source\n\n`specs/version-0-4-plan/retrospective.md` records the convention that a release-quality signal consumed by the next cycle belongs in the consuming cycle's specs folder, cross-linked from the producing cycle's release notes.\n\n## Proposed action\n\n- Document the convention in `docs/specorator.md` or a focused `docs/cross-version-handoff.md`.\n- Include location, naming, and cross-linking rules.\n- Reference the v0.4-to-v0.5 handoff as the precedent.\n\n## Acceptance\n\n- [x] Cross-version handoff convention is documented. Completed by PR #227 in `docs/cross-version-handoff.md` and `docs/specorator.md`.\n- [x] Example links point at the v0.4/v0.5 handoff precedent.\n- [x] v0.4 retrospective action links to this issue. See `specs/version-0-4-plan/retrospective.md`.\n\nRelates to #198.",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/215/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/215/timeline",
        "performed_via_github_app": null,
        "state_reason": "completed",
        "pinned_comment": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25094512671,
      "node_id": "LE_lADOSNUxQM8AAAABBGsnFs8AAAAF17_gHw",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25094512671",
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
      "created_at": "2026-05-02T14:00:06Z",
      "label": {
        "name": "documentation",
        "color": "0075ca"
      },
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/215",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/215/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/215/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/215/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/issues/215",
        "id": 4369098518,
        "node_id": "I_kwDOSNUxQM8AAAABBGsnFg",
        "number": 215,
        "title": "docs(P3): codify cross-version handoff convention",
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
            "id": 10796282324,
            "node_id": "LA_kwDOSNUxQM8AAAACg4Ix1A",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/documentation",
            "name": "documentation",
            "color": "0075ca",
            "default": true,
            "description": "Improvements or additions to documentation"
          },
          {
            "id": 10845759385,
            "node_id": "LA_kwDOSNUxQM8AAAAChnUnmQ",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/P3",
            "name": "P3",
            "color": "fbca04",
            "default": false,
            "description": "Medium / planned, can wait"
          }
        ],
        "state": "closed",
        "locked": false,
        "assignees": [],
        "milestone": null,
        "comments": 1,
        "created_at": "2026-05-02T14:00:05Z",
        "updated_at": "2026-05-02T15:01:38Z",
        "closed_at": "2026-05-02T15:01:38Z",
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
        "body": "**Severity:** P3 — cross-version handoff convention exists by precedent but is not documented.\n\n## Source\n\n`specs/version-0-4-plan/retrospective.md` records the convention that a release-quality signal consumed by the next cycle belongs in the consuming cycle's specs folder, cross-linked from the producing cycle's release notes.\n\n## Proposed action\n\n- Document the convention in `docs/specorator.md` or a focused `docs/cross-version-handoff.md`.\n- Include location, naming, and cross-linking rules.\n- Reference the v0.4-to-v0.5 handoff as the precedent.\n\n## Acceptance\n\n- [x] Cross-version handoff convention is documented. Completed by PR #227 in `docs/cross-version-handoff.md` and `docs/specorator.md`.\n- [x] Example links point at the v0.4/v0.5 handoff precedent.\n- [x] v0.4 retrospective action links to this issue. See `specs/version-0-4-plan/retrospective.md`.\n\nRelates to #198.",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/215/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/215/timeline",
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
