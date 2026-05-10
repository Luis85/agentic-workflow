---
number: 324
kind: issue
type: issue
type_locked: false
title: "chore(templates): remind spec-template that test-plan/test-report cross-reference, not redefine, TEST IDs"
aliases:
  - "chore(templates): remind spec-template that test-plan/test-report cross-reference, not redefine, TEST IDs"
state: closed
state_reason: completed
url: https://github.com/Luis85/agentic-workflow/issues/324
author: Luis85
labels:
  - enhancement
  - P3
  - track:specorator-improvement
milestone: null
assignees: []
created_at: 2026-05-06T18:35:42Z
updated_at: 2026-05-06T21:56:40Z
closed_at: 2026-05-06T21:56:40Z
comments_count: 0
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
  - P3
  - track:specorator-improvement
  - kind/issue
  - type/issue
  - status/cancelled
---

# chore(templates): remind spec-template that test-plan/test-report cross-reference, not redefine, TEST IDs

Source: https://github.com/Luis85/agentic-workflow/issues/324

## Body

## Context

Companion to #323. While #323 fixes the symptom in `test-plan-template.md` / `test-report-template.md`, the root convention belongs in `templates/spec-template.md` — the canonical source for TEST-* IDs. Authors who start in spec.md should learn there that downstream test artifacts only reference these IDs.

## Goal

Document the canonical-definition rule once, in the right place.

## Acceptance

- `templates/spec-template.md` "Test scenarios" (or equivalent) section includes a one-line note: "TEST-* IDs are defined here only. `test-plan.md` and `test-report.md` reference them — never re-define them in a leading-cell table column."
- Cross-link to `docs/traceability.md` and to #323's column-placement convention.
- No content removed; only a clarifying note added.

## Source

Specorator-improvement proposal A4 from `specs/adopt-vitest/retrospective.md`.

## References

- #313, #315, #323.
- `templates/spec-template.md`
- `docs/traceability.md`

## Comments
_No comments._

## Issue Events

```json
[
  {
    "id": 25237785265,
    "node_id": "REFE_lADOSNUxQM8AAAABBeCOk88AAAAF4EoKsQ",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25237785265",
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
    "event": "referenced",
    "commit_id": "4c487c4406bbf94ed246445a52a2899c15f543ed",
    "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/4c487c4406bbf94ed246445a52a2899c15f543ed",
    "created_at": "2026-05-06T21:56:40Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/324",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/324/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/324/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/324/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/issues/324",
      "id": 4393569939,
      "node_id": "I_kwDOSNUxQM8AAAABBeCOkw",
      "number": 324,
      "title": "chore(templates): remind spec-template that test-plan/test-report cross-reference, not redefine, TEST IDs",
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
          "id": 10845759385,
          "node_id": "LA_kwDOSNUxQM8AAAAChnUnmQ",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/P3",
          "name": "P3",
          "color": "fbca04",
          "default": false,
          "description": "Medium / planned, can wait"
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
      "comments": 0,
      "created_at": "2026-05-06T18:35:42Z",
      "updated_at": "2026-05-06T21:56:40Z",
      "closed_at": "2026-05-06T21:56:40Z",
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
      "body": "## Context\n\nCompanion to #323. While #323 fixes the symptom in `test-plan-template.md` / `test-report-template.md`, the root convention belongs in `templates/spec-template.md` — the canonical source for TEST-* IDs. Authors who start in spec.md should learn there that downstream test artifacts only reference these IDs.\n\n## Goal\n\nDocument the canonical-definition rule once, in the right place.\n\n## Acceptance\n\n- `templates/spec-template.md` \"Test scenarios\" (or equivalent) section includes a one-line note: \"TEST-* IDs are defined here only. `test-plan.md` and `test-report.md` reference them — never re-define them in a leading-cell table column.\"\n- Cross-link to `docs/traceability.md` and to #323's column-placement convention.\n- No content removed; only a clarifying note added.\n\n## Source\n\nSpecorator-improvement proposal A4 from `specs/adopt-vitest/retrospective.md`.\n\n## References\n\n- #313, #315, #323.\n- `templates/spec-template.md`\n- `docs/traceability.md`",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/324/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/324/timeline",
      "performed_via_github_app": null,
      "state_reason": "completed",
      "pinned_comment": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25237785216,
    "node_id": "CE_lADOSNUxQM8AAAABBeCOk88AAAAF4EoKgA",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25237785216",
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
    "created_at": "2026-05-06T21:56:40Z",
    "state_reason": null,
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/324",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/324/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/324/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/324/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/issues/324",
      "id": 4393569939,
      "node_id": "I_kwDOSNUxQM8AAAABBeCOkw",
      "number": 324,
      "title": "chore(templates): remind spec-template that test-plan/test-report cross-reference, not redefine, TEST IDs",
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
          "id": 10845759385,
          "node_id": "LA_kwDOSNUxQM8AAAAChnUnmQ",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/P3",
          "name": "P3",
          "color": "fbca04",
          "default": false,
          "description": "Medium / planned, can wait"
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
      "comments": 0,
      "created_at": "2026-05-06T18:35:42Z",
      "updated_at": "2026-05-06T21:56:40Z",
      "closed_at": "2026-05-06T21:56:40Z",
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
      "body": "## Context\n\nCompanion to #323. While #323 fixes the symptom in `test-plan-template.md` / `test-report-template.md`, the root convention belongs in `templates/spec-template.md` — the canonical source for TEST-* IDs. Authors who start in spec.md should learn there that downstream test artifacts only reference these IDs.\n\n## Goal\n\nDocument the canonical-definition rule once, in the right place.\n\n## Acceptance\n\n- `templates/spec-template.md` \"Test scenarios\" (or equivalent) section includes a one-line note: \"TEST-* IDs are defined here only. `test-plan.md` and `test-report.md` reference them — never re-define them in a leading-cell table column.\"\n- Cross-link to `docs/traceability.md` and to #323's column-placement convention.\n- No content removed; only a clarifying note added.\n\n## Source\n\nSpecorator-improvement proposal A4 from `specs/adopt-vitest/retrospective.md`.\n\n## References\n\n- #313, #315, #323.\n- `templates/spec-template.md`\n- `docs/traceability.md`",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/324/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/324/timeline",
      "performed_via_github_app": null,
      "state_reason": "completed",
      "pinned_comment": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25231440542,
    "node_id": "LE_lADOSNUxQM8AAAABBeCOk88AAAAF3-k6ng",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25231440542",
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
    "created_at": "2026-05-06T18:35:44Z",
    "label": {
      "name": "track:specorator-improvement",
      "color": "0E8A16"
    },
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/324",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/324/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/324/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/324/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/issues/324",
      "id": 4393569939,
      "node_id": "I_kwDOSNUxQM8AAAABBeCOkw",
      "number": 324,
      "title": "chore(templates): remind spec-template that test-plan/test-report cross-reference, not redefine, TEST IDs",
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
          "id": 10845759385,
          "node_id": "LA_kwDOSNUxQM8AAAAChnUnmQ",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/P3",
          "name": "P3",
          "color": "fbca04",
          "default": false,
          "description": "Medium / planned, can wait"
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
      "comments": 0,
      "created_at": "2026-05-06T18:35:42Z",
      "updated_at": "2026-05-06T21:56:40Z",
      "closed_at": "2026-05-06T21:56:40Z",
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
      "body": "## Context\n\nCompanion to #323. While #323 fixes the symptom in `test-plan-template.md` / `test-report-template.md`, the root convention belongs in `templates/spec-template.md` — the canonical source for TEST-* IDs. Authors who start in spec.md should learn there that downstream test artifacts only reference these IDs.\n\n## Goal\n\nDocument the canonical-definition rule once, in the right place.\n\n## Acceptance\n\n- `templates/spec-template.md` \"Test scenarios\" (or equivalent) section includes a one-line note: \"TEST-* IDs are defined here only. `test-plan.md` and `test-report.md` reference them — never re-define them in a leading-cell table column.\"\n- Cross-link to `docs/traceability.md` and to #323's column-placement convention.\n- No content removed; only a clarifying note added.\n\n## Source\n\nSpecorator-improvement proposal A4 from `specs/adopt-vitest/retrospective.md`.\n\n## References\n\n- #313, #315, #323.\n- `templates/spec-template.md`\n- `docs/traceability.md`",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/324/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/324/timeline",
      "performed_via_github_app": null,
      "state_reason": "completed",
      "pinned_comment": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25231440441,
    "node_id": "LE_lADOSNUxQM8AAAABBeCOk88AAAAF3-k6OQ",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25231440441",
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
    "created_at": "2026-05-06T18:35:43Z",
    "label": {
      "name": "P3",
      "color": "fbca04"
    },
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/324",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/324/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/324/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/324/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/issues/324",
      "id": 4393569939,
      "node_id": "I_kwDOSNUxQM8AAAABBeCOkw",
      "number": 324,
      "title": "chore(templates): remind spec-template that test-plan/test-report cross-reference, not redefine, TEST IDs",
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
          "id": 10845759385,
          "node_id": "LA_kwDOSNUxQM8AAAAChnUnmQ",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/P3",
          "name": "P3",
          "color": "fbca04",
          "default": false,
          "description": "Medium / planned, can wait"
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
      "comments": 0,
      "created_at": "2026-05-06T18:35:42Z",
      "updated_at": "2026-05-06T21:56:40Z",
      "closed_at": "2026-05-06T21:56:40Z",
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
      "body": "## Context\n\nCompanion to #323. While #323 fixes the symptom in `test-plan-template.md` / `test-report-template.md`, the root convention belongs in `templates/spec-template.md` — the canonical source for TEST-* IDs. Authors who start in spec.md should learn there that downstream test artifacts only reference these IDs.\n\n## Goal\n\nDocument the canonical-definition rule once, in the right place.\n\n## Acceptance\n\n- `templates/spec-template.md` \"Test scenarios\" (or equivalent) section includes a one-line note: \"TEST-* IDs are defined here only. `test-plan.md` and `test-report.md` reference them — never re-define them in a leading-cell table column.\"\n- Cross-link to `docs/traceability.md` and to #323's column-placement convention.\n- No content removed; only a clarifying note added.\n\n## Source\n\nSpecorator-improvement proposal A4 from `specs/adopt-vitest/retrospective.md`.\n\n## References\n\n- #313, #315, #323.\n- `templates/spec-template.md`\n- `docs/traceability.md`",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/324/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/324/timeline",
      "performed_via_github_app": null,
      "state_reason": "completed",
      "pinned_comment": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25231440326,
    "node_id": "LE_lADOSNUxQM8AAAABBeCOk88AAAAF3-k5xg",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25231440326",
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
    "created_at": "2026-05-06T18:35:43Z",
    "label": {
      "name": "enhancement",
      "color": "a2eeef"
    },
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/324",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/324/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/324/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/324/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/issues/324",
      "id": 4393569939,
      "node_id": "I_kwDOSNUxQM8AAAABBeCOkw",
      "number": 324,
      "title": "chore(templates): remind spec-template that test-plan/test-report cross-reference, not redefine, TEST IDs",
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
          "id": 10845759385,
          "node_id": "LA_kwDOSNUxQM8AAAAChnUnmQ",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/P3",
          "name": "P3",
          "color": "fbca04",
          "default": false,
          "description": "Medium / planned, can wait"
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
      "comments": 0,
      "created_at": "2026-05-06T18:35:42Z",
      "updated_at": "2026-05-06T21:56:40Z",
      "closed_at": "2026-05-06T21:56:40Z",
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
      "body": "## Context\n\nCompanion to #323. While #323 fixes the symptom in `test-plan-template.md` / `test-report-template.md`, the root convention belongs in `templates/spec-template.md` — the canonical source for TEST-* IDs. Authors who start in spec.md should learn there that downstream test artifacts only reference these IDs.\n\n## Goal\n\nDocument the canonical-definition rule once, in the right place.\n\n## Acceptance\n\n- `templates/spec-template.md` \"Test scenarios\" (or equivalent) section includes a one-line note: \"TEST-* IDs are defined here only. `test-plan.md` and `test-report.md` reference them — never re-define them in a leading-cell table column.\"\n- Cross-link to `docs/traceability.md` and to #323's column-placement convention.\n- No content removed; only a clarifying note added.\n\n## Source\n\nSpecorator-improvement proposal A4 from `specs/adopt-vitest/retrospective.md`.\n\n## References\n\n- #313, #315, #323.\n- `templates/spec-template.md`\n- `docs/traceability.md`",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/324/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/324/timeline",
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
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/324",
    "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
    "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/324/labels{/name}",
    "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/324/comments",
    "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/324/events",
    "html_url": "https://github.com/Luis85/agentic-workflow/issues/324",
    "id": 4393569939,
    "node_id": "I_kwDOSNUxQM8AAAABBeCOkw",
    "number": 324,
    "title": "chore(templates): remind spec-template that test-plan/test-report cross-reference, not redefine, TEST IDs",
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
        "id": 10845759385,
        "node_id": "LA_kwDOSNUxQM8AAAAChnUnmQ",
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/P3",
        "name": "P3",
        "color": "fbca04",
        "default": false,
        "description": "Medium / planned, can wait"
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
    "comments": 0,
    "created_at": "2026-05-06T18:35:42Z",
    "updated_at": "2026-05-06T21:56:40Z",
    "closed_at": "2026-05-06T21:56:40Z",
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
    "body": "## Context\n\nCompanion to #323. While #323 fixes the symptom in `test-plan-template.md` / `test-report-template.md`, the root convention belongs in `templates/spec-template.md` — the canonical source for TEST-* IDs. Authors who start in spec.md should learn there that downstream test artifacts only reference these IDs.\n\n## Goal\n\nDocument the canonical-definition rule once, in the right place.\n\n## Acceptance\n\n- `templates/spec-template.md` \"Test scenarios\" (or equivalent) section includes a one-line note: \"TEST-* IDs are defined here only. `test-plan.md` and `test-report.md` reference them — never re-define them in a leading-cell table column.\"\n- Cross-link to `docs/traceability.md` and to #323's column-placement convention.\n- No content removed; only a clarifying note added.\n\n## Source\n\nSpecorator-improvement proposal A4 from `specs/adopt-vitest/retrospective.md`.\n\n## References\n\n- #313, #315, #323.\n- `templates/spec-template.md`\n- `docs/traceability.md`",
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
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/324/reactions",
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
    "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/324/timeline",
    "performed_via_github_app": null,
    "state_reason": "completed",
    "pinned_comment": null
  },
  "comments": [],
  "events": [
    {
      "id": 25237785265,
      "node_id": "REFE_lADOSNUxQM8AAAABBeCOk88AAAAF4EoKsQ",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25237785265",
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
      "event": "referenced",
      "commit_id": "4c487c4406bbf94ed246445a52a2899c15f543ed",
      "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/4c487c4406bbf94ed246445a52a2899c15f543ed",
      "created_at": "2026-05-06T21:56:40Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/324",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/324/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/324/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/324/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/issues/324",
        "id": 4393569939,
        "node_id": "I_kwDOSNUxQM8AAAABBeCOkw",
        "number": 324,
        "title": "chore(templates): remind spec-template that test-plan/test-report cross-reference, not redefine, TEST IDs",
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
            "id": 10845759385,
            "node_id": "LA_kwDOSNUxQM8AAAAChnUnmQ",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/P3",
            "name": "P3",
            "color": "fbca04",
            "default": false,
            "description": "Medium / planned, can wait"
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
        "comments": 0,
        "created_at": "2026-05-06T18:35:42Z",
        "updated_at": "2026-05-06T21:56:40Z",
        "closed_at": "2026-05-06T21:56:40Z",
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
        "body": "## Context\n\nCompanion to #323. While #323 fixes the symptom in `test-plan-template.md` / `test-report-template.md`, the root convention belongs in `templates/spec-template.md` — the canonical source for TEST-* IDs. Authors who start in spec.md should learn there that downstream test artifacts only reference these IDs.\n\n## Goal\n\nDocument the canonical-definition rule once, in the right place.\n\n## Acceptance\n\n- `templates/spec-template.md` \"Test scenarios\" (or equivalent) section includes a one-line note: \"TEST-* IDs are defined here only. `test-plan.md` and `test-report.md` reference them — never re-define them in a leading-cell table column.\"\n- Cross-link to `docs/traceability.md` and to #323's column-placement convention.\n- No content removed; only a clarifying note added.\n\n## Source\n\nSpecorator-improvement proposal A4 from `specs/adopt-vitest/retrospective.md`.\n\n## References\n\n- #313, #315, #323.\n- `templates/spec-template.md`\n- `docs/traceability.md`",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/324/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/324/timeline",
        "performed_via_github_app": null,
        "state_reason": "completed",
        "pinned_comment": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25237785216,
      "node_id": "CE_lADOSNUxQM8AAAABBeCOk88AAAAF4EoKgA",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25237785216",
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
      "created_at": "2026-05-06T21:56:40Z",
      "state_reason": null,
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/324",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/324/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/324/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/324/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/issues/324",
        "id": 4393569939,
        "node_id": "I_kwDOSNUxQM8AAAABBeCOkw",
        "number": 324,
        "title": "chore(templates): remind spec-template that test-plan/test-report cross-reference, not redefine, TEST IDs",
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
            "id": 10845759385,
            "node_id": "LA_kwDOSNUxQM8AAAAChnUnmQ",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/P3",
            "name": "P3",
            "color": "fbca04",
            "default": false,
            "description": "Medium / planned, can wait"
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
        "comments": 0,
        "created_at": "2026-05-06T18:35:42Z",
        "updated_at": "2026-05-06T21:56:40Z",
        "closed_at": "2026-05-06T21:56:40Z",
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
        "body": "## Context\n\nCompanion to #323. While #323 fixes the symptom in `test-plan-template.md` / `test-report-template.md`, the root convention belongs in `templates/spec-template.md` — the canonical source for TEST-* IDs. Authors who start in spec.md should learn there that downstream test artifacts only reference these IDs.\n\n## Goal\n\nDocument the canonical-definition rule once, in the right place.\n\n## Acceptance\n\n- `templates/spec-template.md` \"Test scenarios\" (or equivalent) section includes a one-line note: \"TEST-* IDs are defined here only. `test-plan.md` and `test-report.md` reference them — never re-define them in a leading-cell table column.\"\n- Cross-link to `docs/traceability.md` and to #323's column-placement convention.\n- No content removed; only a clarifying note added.\n\n## Source\n\nSpecorator-improvement proposal A4 from `specs/adopt-vitest/retrospective.md`.\n\n## References\n\n- #313, #315, #323.\n- `templates/spec-template.md`\n- `docs/traceability.md`",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/324/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/324/timeline",
        "performed_via_github_app": null,
        "state_reason": "completed",
        "pinned_comment": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25231440542,
      "node_id": "LE_lADOSNUxQM8AAAABBeCOk88AAAAF3-k6ng",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25231440542",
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
      "created_at": "2026-05-06T18:35:44Z",
      "label": {
        "name": "track:specorator-improvement",
        "color": "0E8A16"
      },
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/324",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/324/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/324/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/324/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/issues/324",
        "id": 4393569939,
        "node_id": "I_kwDOSNUxQM8AAAABBeCOkw",
        "number": 324,
        "title": "chore(templates): remind spec-template that test-plan/test-report cross-reference, not redefine, TEST IDs",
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
            "id": 10845759385,
            "node_id": "LA_kwDOSNUxQM8AAAAChnUnmQ",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/P3",
            "name": "P3",
            "color": "fbca04",
            "default": false,
            "description": "Medium / planned, can wait"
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
        "comments": 0,
        "created_at": "2026-05-06T18:35:42Z",
        "updated_at": "2026-05-06T21:56:40Z",
        "closed_at": "2026-05-06T21:56:40Z",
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
        "body": "## Context\n\nCompanion to #323. While #323 fixes the symptom in `test-plan-template.md` / `test-report-template.md`, the root convention belongs in `templates/spec-template.md` — the canonical source for TEST-* IDs. Authors who start in spec.md should learn there that downstream test artifacts only reference these IDs.\n\n## Goal\n\nDocument the canonical-definition rule once, in the right place.\n\n## Acceptance\n\n- `templates/spec-template.md` \"Test scenarios\" (or equivalent) section includes a one-line note: \"TEST-* IDs are defined here only. `test-plan.md` and `test-report.md` reference them — never re-define them in a leading-cell table column.\"\n- Cross-link to `docs/traceability.md` and to #323's column-placement convention.\n- No content removed; only a clarifying note added.\n\n## Source\n\nSpecorator-improvement proposal A4 from `specs/adopt-vitest/retrospective.md`.\n\n## References\n\n- #313, #315, #323.\n- `templates/spec-template.md`\n- `docs/traceability.md`",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/324/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/324/timeline",
        "performed_via_github_app": null,
        "state_reason": "completed",
        "pinned_comment": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25231440441,
      "node_id": "LE_lADOSNUxQM8AAAABBeCOk88AAAAF3-k6OQ",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25231440441",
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
      "created_at": "2026-05-06T18:35:43Z",
      "label": {
        "name": "P3",
        "color": "fbca04"
      },
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/324",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/324/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/324/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/324/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/issues/324",
        "id": 4393569939,
        "node_id": "I_kwDOSNUxQM8AAAABBeCOkw",
        "number": 324,
        "title": "chore(templates): remind spec-template that test-plan/test-report cross-reference, not redefine, TEST IDs",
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
            "id": 10845759385,
            "node_id": "LA_kwDOSNUxQM8AAAAChnUnmQ",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/P3",
            "name": "P3",
            "color": "fbca04",
            "default": false,
            "description": "Medium / planned, can wait"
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
        "comments": 0,
        "created_at": "2026-05-06T18:35:42Z",
        "updated_at": "2026-05-06T21:56:40Z",
        "closed_at": "2026-05-06T21:56:40Z",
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
        "body": "## Context\n\nCompanion to #323. While #323 fixes the symptom in `test-plan-template.md` / `test-report-template.md`, the root convention belongs in `templates/spec-template.md` — the canonical source for TEST-* IDs. Authors who start in spec.md should learn there that downstream test artifacts only reference these IDs.\n\n## Goal\n\nDocument the canonical-definition rule once, in the right place.\n\n## Acceptance\n\n- `templates/spec-template.md` \"Test scenarios\" (or equivalent) section includes a one-line note: \"TEST-* IDs are defined here only. `test-plan.md` and `test-report.md` reference them — never re-define them in a leading-cell table column.\"\n- Cross-link to `docs/traceability.md` and to #323's column-placement convention.\n- No content removed; only a clarifying note added.\n\n## Source\n\nSpecorator-improvement proposal A4 from `specs/adopt-vitest/retrospective.md`.\n\n## References\n\n- #313, #315, #323.\n- `templates/spec-template.md`\n- `docs/traceability.md`",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/324/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/324/timeline",
        "performed_via_github_app": null,
        "state_reason": "completed",
        "pinned_comment": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25231440326,
      "node_id": "LE_lADOSNUxQM8AAAABBeCOk88AAAAF3-k5xg",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25231440326",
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
      "created_at": "2026-05-06T18:35:43Z",
      "label": {
        "name": "enhancement",
        "color": "a2eeef"
      },
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/324",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/324/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/324/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/324/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/issues/324",
        "id": 4393569939,
        "node_id": "I_kwDOSNUxQM8AAAABBeCOkw",
        "number": 324,
        "title": "chore(templates): remind spec-template that test-plan/test-report cross-reference, not redefine, TEST IDs",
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
            "id": 10845759385,
            "node_id": "LA_kwDOSNUxQM8AAAAChnUnmQ",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/P3",
            "name": "P3",
            "color": "fbca04",
            "default": false,
            "description": "Medium / planned, can wait"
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
        "comments": 0,
        "created_at": "2026-05-06T18:35:42Z",
        "updated_at": "2026-05-06T21:56:40Z",
        "closed_at": "2026-05-06T21:56:40Z",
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
        "body": "## Context\n\nCompanion to #323. While #323 fixes the symptom in `test-plan-template.md` / `test-report-template.md`, the root convention belongs in `templates/spec-template.md` — the canonical source for TEST-* IDs. Authors who start in spec.md should learn there that downstream test artifacts only reference these IDs.\n\n## Goal\n\nDocument the canonical-definition rule once, in the right place.\n\n## Acceptance\n\n- `templates/spec-template.md` \"Test scenarios\" (or equivalent) section includes a one-line note: \"TEST-* IDs are defined here only. `test-plan.md` and `test-report.md` reference them — never re-define them in a leading-cell table column.\"\n- Cross-link to `docs/traceability.md` and to #323's column-placement convention.\n- No content removed; only a clarifying note added.\n\n## Source\n\nSpecorator-improvement proposal A4 from `specs/adopt-vitest/retrospective.md`.\n\n## References\n\n- #313, #315, #323.\n- `templates/spec-template.md`\n- `docs/traceability.md`",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/324/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/324/timeline",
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
