---
number: 298
kind: issue
type: issue
type_locked: false
title: "fix(scripts): check:links should skip fenced code blocks and inline code spans"
aliases:
  - "fix(scripts): check:links should skip fenced code blocks and inline code spans"
state: closed
state_reason: completed
url: https://github.com/Luis85/agentic-workflow/issues/298
author: Luis85
labels:
  - area:scripts
  - P2
milestone: null
assignees: []
created_at: 2026-05-03T23:15:27Z
updated_at: 2026-05-04T22:07:48Z
closed_at: 2026-05-04T22:07:48Z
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
  - area:scripts
  - P2
  - kind/issue
  - type/issue
  - status/cancelled
---

# fix(scripts): check:links should skip fenced code blocks and inline code spans

Source: https://github.com/Luis85/agentic-workflow/issues/298

## Body

## Context

Retrospective action item A-BRANCH-001 from the shape-b-branching-adoption feature (retro: `specs/shape-b-branching-adoption/retrospective.md`).

## Problem

`check:links` (F-007) flagged a false-positive broken-link error in `specs/shape-b-branching-adoption/test-report.md:154`: a bare path inside a quoted ADR README fragment (`0027-adopt-shape-b-branching-model.md`) was resolved relative to `specs/shape-b-branching-adoption/` and treated as a broken file link. The link checker does not skip content inside fenced code blocks or inline code spans, so any quoted example containing a path-like string is a false-positive risk.

The same class of false positive appeared in `spec.md:285` (a quoted `CLAUDE.md` example containing a relative path).

## Proposed change

Evaluate whether `scripts/check-markdown-links.ts` (or the underlying `check-markdown-links.js`) should use a pre-processor to strip fenced code blocks and inline code spans before scanning for Markdown link patterns. This would eliminate the class of false-positive that flagged `test-report.md:154` and `spec.md:285`.

## Acceptance criteria

- `check:links` does not flag bare paths inside fenced code blocks or inline code spans.
- A unit test covers "bare path inside a code fence is not flagged as a broken link".
- All existing passing link checks continue to pass.

## Notes

Workaround currently in use: escape both `[` and `(` in the example text (i.e. `\[text\]\(path\)`) to prevent the link-pattern regex from matching. This is fragile and requires authors to know the escape sequence.

## Comments
_No comments._

## Issue Events

```json
[
  {
    "id": 25152682365,
    "node_id": "REFE_lADOSNUxQM8AAAABBKp--M8AAAAF2zd5fQ",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25152682365",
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
    "commit_id": "9d13d63fb920ab5c0a984e8d466a78dbb3b03fb6",
    "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/9d13d63fb920ab5c0a984e8d466a78dbb3b03fb6",
    "created_at": "2026-05-04T22:07:49Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/298",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/298/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/298/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/298/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/issues/298",
      "id": 4373249784,
      "node_id": "I_kwDOSNUxQM8AAAABBKp--A",
      "number": 298,
      "title": "fix(scripts): check:links should skip fenced code blocks and inline code spans",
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
          "id": 10815538356,
          "node_id": "LA_kwDOSNUxQM8AAAAChKgEtA",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/area:scripts",
          "name": "area:scripts",
          "color": "5319e7",
          "default": false,
          "description": "Script tooling and verification"
        },
        {
          "id": 10845759289,
          "node_id": "LA_kwDOSNUxQM8AAAAChnUnOQ",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/P2",
          "name": "P2",
          "color": "d93f0b",
          "default": false,
          "description": "High / next-up, important but not blocking"
        }
      ],
      "state": "closed",
      "locked": false,
      "assignees": [],
      "milestone": null,
      "comments": 0,
      "created_at": "2026-05-03T23:15:27Z",
      "updated_at": "2026-05-04T22:07:48Z",
      "closed_at": "2026-05-04T22:07:48Z",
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
      "body": "## Context\n\nRetrospective action item A-BRANCH-001 from the shape-b-branching-adoption feature (retro: `specs/shape-b-branching-adoption/retrospective.md`).\n\n## Problem\n\n`check:links` (F-007) flagged a false-positive broken-link error in `specs/shape-b-branching-adoption/test-report.md:154`: a bare path inside a quoted ADR README fragment (`0027-adopt-shape-b-branching-model.md`) was resolved relative to `specs/shape-b-branching-adoption/` and treated as a broken file link. The link checker does not skip content inside fenced code blocks or inline code spans, so any quoted example containing a path-like string is a false-positive risk.\n\nThe same class of false positive appeared in `spec.md:285` (a quoted `CLAUDE.md` example containing a relative path).\n\n## Proposed change\n\nEvaluate whether `scripts/check-markdown-links.ts` (or the underlying `check-markdown-links.js`) should use a pre-processor to strip fenced code blocks and inline code spans before scanning for Markdown link patterns. This would eliminate the class of false-positive that flagged `test-report.md:154` and `spec.md:285`.\n\n## Acceptance criteria\n\n- `check:links` does not flag bare paths inside fenced code blocks or inline code spans.\n- A unit test covers \"bare path inside a code fence is not flagged as a broken link\".\n- All existing passing link checks continue to pass.\n\n## Notes\n\nWorkaround currently in use: escape both `[` and `(` in the example text (i.e. `\\[text\\]\\(path\\)`) to prevent the link-pattern regex from matching. This is fragile and requires authors to know the escape sequence.",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/298/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/298/timeline",
      "performed_via_github_app": null,
      "state_reason": "completed",
      "pinned_comment": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25152682241,
    "node_id": "CE_lADOSNUxQM8AAAABBKp--M8AAAAF2zd5AQ",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25152682241",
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
    "created_at": "2026-05-04T22:07:48Z",
    "state_reason": null,
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/298",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/298/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/298/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/298/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/issues/298",
      "id": 4373249784,
      "node_id": "I_kwDOSNUxQM8AAAABBKp--A",
      "number": 298,
      "title": "fix(scripts): check:links should skip fenced code blocks and inline code spans",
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
          "id": 10815538356,
          "node_id": "LA_kwDOSNUxQM8AAAAChKgEtA",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/area:scripts",
          "name": "area:scripts",
          "color": "5319e7",
          "default": false,
          "description": "Script tooling and verification"
        },
        {
          "id": 10845759289,
          "node_id": "LA_kwDOSNUxQM8AAAAChnUnOQ",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/P2",
          "name": "P2",
          "color": "d93f0b",
          "default": false,
          "description": "High / next-up, important but not blocking"
        }
      ],
      "state": "closed",
      "locked": false,
      "assignees": [],
      "milestone": null,
      "comments": 0,
      "created_at": "2026-05-03T23:15:27Z",
      "updated_at": "2026-05-04T22:07:48Z",
      "closed_at": "2026-05-04T22:07:48Z",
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
      "body": "## Context\n\nRetrospective action item A-BRANCH-001 from the shape-b-branching-adoption feature (retro: `specs/shape-b-branching-adoption/retrospective.md`).\n\n## Problem\n\n`check:links` (F-007) flagged a false-positive broken-link error in `specs/shape-b-branching-adoption/test-report.md:154`: a bare path inside a quoted ADR README fragment (`0027-adopt-shape-b-branching-model.md`) was resolved relative to `specs/shape-b-branching-adoption/` and treated as a broken file link. The link checker does not skip content inside fenced code blocks or inline code spans, so any quoted example containing a path-like string is a false-positive risk.\n\nThe same class of false positive appeared in `spec.md:285` (a quoted `CLAUDE.md` example containing a relative path).\n\n## Proposed change\n\nEvaluate whether `scripts/check-markdown-links.ts` (or the underlying `check-markdown-links.js`) should use a pre-processor to strip fenced code blocks and inline code spans before scanning for Markdown link patterns. This would eliminate the class of false-positive that flagged `test-report.md:154` and `spec.md:285`.\n\n## Acceptance criteria\n\n- `check:links` does not flag bare paths inside fenced code blocks or inline code spans.\n- A unit test covers \"bare path inside a code fence is not flagged as a broken link\".\n- All existing passing link checks continue to pass.\n\n## Notes\n\nWorkaround currently in use: escape both `[` and `(` in the example text (i.e. `\\[text\\]\\(path\\)`) to prevent the link-pattern regex from matching. This is fragile and requires authors to know the escape sequence.",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/298/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/298/timeline",
      "performed_via_github_app": null,
      "state_reason": "completed",
      "pinned_comment": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25113887676,
    "node_id": "LE_lADOSNUxQM8AAAABBKp--M8AAAAF2OeDvA",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25113887676",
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
    "created_at": "2026-05-03T23:15:28Z",
    "label": {
      "name": "P2",
      "color": "d93f0b"
    },
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/298",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/298/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/298/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/298/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/issues/298",
      "id": 4373249784,
      "node_id": "I_kwDOSNUxQM8AAAABBKp--A",
      "number": 298,
      "title": "fix(scripts): check:links should skip fenced code blocks and inline code spans",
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
          "id": 10815538356,
          "node_id": "LA_kwDOSNUxQM8AAAAChKgEtA",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/area:scripts",
          "name": "area:scripts",
          "color": "5319e7",
          "default": false,
          "description": "Script tooling and verification"
        },
        {
          "id": 10845759289,
          "node_id": "LA_kwDOSNUxQM8AAAAChnUnOQ",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/P2",
          "name": "P2",
          "color": "d93f0b",
          "default": false,
          "description": "High / next-up, important but not blocking"
        }
      ],
      "state": "closed",
      "locked": false,
      "assignees": [],
      "milestone": null,
      "comments": 0,
      "created_at": "2026-05-03T23:15:27Z",
      "updated_at": "2026-05-04T22:07:48Z",
      "closed_at": "2026-05-04T22:07:48Z",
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
      "body": "## Context\n\nRetrospective action item A-BRANCH-001 from the shape-b-branching-adoption feature (retro: `specs/shape-b-branching-adoption/retrospective.md`).\n\n## Problem\n\n`check:links` (F-007) flagged a false-positive broken-link error in `specs/shape-b-branching-adoption/test-report.md:154`: a bare path inside a quoted ADR README fragment (`0027-adopt-shape-b-branching-model.md`) was resolved relative to `specs/shape-b-branching-adoption/` and treated as a broken file link. The link checker does not skip content inside fenced code blocks or inline code spans, so any quoted example containing a path-like string is a false-positive risk.\n\nThe same class of false positive appeared in `spec.md:285` (a quoted `CLAUDE.md` example containing a relative path).\n\n## Proposed change\n\nEvaluate whether `scripts/check-markdown-links.ts` (or the underlying `check-markdown-links.js`) should use a pre-processor to strip fenced code blocks and inline code spans before scanning for Markdown link patterns. This would eliminate the class of false-positive that flagged `test-report.md:154` and `spec.md:285`.\n\n## Acceptance criteria\n\n- `check:links` does not flag bare paths inside fenced code blocks or inline code spans.\n- A unit test covers \"bare path inside a code fence is not flagged as a broken link\".\n- All existing passing link checks continue to pass.\n\n## Notes\n\nWorkaround currently in use: escape both `[` and `(` in the example text (i.e. `\\[text\\]\\(path\\)`) to prevent the link-pattern regex from matching. This is fragile and requires authors to know the escape sequence.",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/298/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/298/timeline",
      "performed_via_github_app": null,
      "state_reason": "completed",
      "pinned_comment": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25113887656,
    "node_id": "LE_lADOSNUxQM8AAAABBKp--M8AAAAF2OeDqA",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25113887656",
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
    "created_at": "2026-05-03T23:15:28Z",
    "label": {
      "name": "area:scripts",
      "color": "5319e7"
    },
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/298",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/298/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/298/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/298/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/issues/298",
      "id": 4373249784,
      "node_id": "I_kwDOSNUxQM8AAAABBKp--A",
      "number": 298,
      "title": "fix(scripts): check:links should skip fenced code blocks and inline code spans",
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
          "id": 10815538356,
          "node_id": "LA_kwDOSNUxQM8AAAAChKgEtA",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/area:scripts",
          "name": "area:scripts",
          "color": "5319e7",
          "default": false,
          "description": "Script tooling and verification"
        },
        {
          "id": 10845759289,
          "node_id": "LA_kwDOSNUxQM8AAAAChnUnOQ",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/P2",
          "name": "P2",
          "color": "d93f0b",
          "default": false,
          "description": "High / next-up, important but not blocking"
        }
      ],
      "state": "closed",
      "locked": false,
      "assignees": [],
      "milestone": null,
      "comments": 0,
      "created_at": "2026-05-03T23:15:27Z",
      "updated_at": "2026-05-04T22:07:48Z",
      "closed_at": "2026-05-04T22:07:48Z",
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
      "body": "## Context\n\nRetrospective action item A-BRANCH-001 from the shape-b-branching-adoption feature (retro: `specs/shape-b-branching-adoption/retrospective.md`).\n\n## Problem\n\n`check:links` (F-007) flagged a false-positive broken-link error in `specs/shape-b-branching-adoption/test-report.md:154`: a bare path inside a quoted ADR README fragment (`0027-adopt-shape-b-branching-model.md`) was resolved relative to `specs/shape-b-branching-adoption/` and treated as a broken file link. The link checker does not skip content inside fenced code blocks or inline code spans, so any quoted example containing a path-like string is a false-positive risk.\n\nThe same class of false positive appeared in `spec.md:285` (a quoted `CLAUDE.md` example containing a relative path).\n\n## Proposed change\n\nEvaluate whether `scripts/check-markdown-links.ts` (or the underlying `check-markdown-links.js`) should use a pre-processor to strip fenced code blocks and inline code spans before scanning for Markdown link patterns. This would eliminate the class of false-positive that flagged `test-report.md:154` and `spec.md:285`.\n\n## Acceptance criteria\n\n- `check:links` does not flag bare paths inside fenced code blocks or inline code spans.\n- A unit test covers \"bare path inside a code fence is not flagged as a broken link\".\n- All existing passing link checks continue to pass.\n\n## Notes\n\nWorkaround currently in use: escape both `[` and `(` in the example text (i.e. `\\[text\\]\\(path\\)`) to prevent the link-pattern regex from matching. This is fragile and requires authors to know the escape sequence.",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/298/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/298/timeline",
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
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/298",
    "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
    "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/298/labels{/name}",
    "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/298/comments",
    "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/298/events",
    "html_url": "https://github.com/Luis85/agentic-workflow/issues/298",
    "id": 4373249784,
    "node_id": "I_kwDOSNUxQM8AAAABBKp--A",
    "number": 298,
    "title": "fix(scripts): check:links should skip fenced code blocks and inline code spans",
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
        "id": 10815538356,
        "node_id": "LA_kwDOSNUxQM8AAAAChKgEtA",
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/area:scripts",
        "name": "area:scripts",
        "color": "5319e7",
        "default": false,
        "description": "Script tooling and verification"
      },
      {
        "id": 10845759289,
        "node_id": "LA_kwDOSNUxQM8AAAAChnUnOQ",
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/P2",
        "name": "P2",
        "color": "d93f0b",
        "default": false,
        "description": "High / next-up, important but not blocking"
      }
    ],
    "state": "closed",
    "locked": false,
    "assignees": [],
    "milestone": null,
    "comments": 0,
    "created_at": "2026-05-03T23:15:27Z",
    "updated_at": "2026-05-04T22:07:48Z",
    "closed_at": "2026-05-04T22:07:48Z",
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
    "body": "## Context\n\nRetrospective action item A-BRANCH-001 from the shape-b-branching-adoption feature (retro: `specs/shape-b-branching-adoption/retrospective.md`).\n\n## Problem\n\n`check:links` (F-007) flagged a false-positive broken-link error in `specs/shape-b-branching-adoption/test-report.md:154`: a bare path inside a quoted ADR README fragment (`0027-adopt-shape-b-branching-model.md`) was resolved relative to `specs/shape-b-branching-adoption/` and treated as a broken file link. The link checker does not skip content inside fenced code blocks or inline code spans, so any quoted example containing a path-like string is a false-positive risk.\n\nThe same class of false positive appeared in `spec.md:285` (a quoted `CLAUDE.md` example containing a relative path).\n\n## Proposed change\n\nEvaluate whether `scripts/check-markdown-links.ts` (or the underlying `check-markdown-links.js`) should use a pre-processor to strip fenced code blocks and inline code spans before scanning for Markdown link patterns. This would eliminate the class of false-positive that flagged `test-report.md:154` and `spec.md:285`.\n\n## Acceptance criteria\n\n- `check:links` does not flag bare paths inside fenced code blocks or inline code spans.\n- A unit test covers \"bare path inside a code fence is not flagged as a broken link\".\n- All existing passing link checks continue to pass.\n\n## Notes\n\nWorkaround currently in use: escape both `[` and `(` in the example text (i.e. `\\[text\\]\\(path\\)`) to prevent the link-pattern regex from matching. This is fragile and requires authors to know the escape sequence.",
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
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/298/reactions",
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
    "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/298/timeline",
    "performed_via_github_app": null,
    "state_reason": "completed",
    "pinned_comment": null
  },
  "comments": [],
  "events": [
    {
      "id": 25152682365,
      "node_id": "REFE_lADOSNUxQM8AAAABBKp--M8AAAAF2zd5fQ",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25152682365",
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
      "commit_id": "9d13d63fb920ab5c0a984e8d466a78dbb3b03fb6",
      "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/9d13d63fb920ab5c0a984e8d466a78dbb3b03fb6",
      "created_at": "2026-05-04T22:07:49Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/298",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/298/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/298/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/298/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/issues/298",
        "id": 4373249784,
        "node_id": "I_kwDOSNUxQM8AAAABBKp--A",
        "number": 298,
        "title": "fix(scripts): check:links should skip fenced code blocks and inline code spans",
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
            "id": 10815538356,
            "node_id": "LA_kwDOSNUxQM8AAAAChKgEtA",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/area:scripts",
            "name": "area:scripts",
            "color": "5319e7",
            "default": false,
            "description": "Script tooling and verification"
          },
          {
            "id": 10845759289,
            "node_id": "LA_kwDOSNUxQM8AAAAChnUnOQ",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/P2",
            "name": "P2",
            "color": "d93f0b",
            "default": false,
            "description": "High / next-up, important but not blocking"
          }
        ],
        "state": "closed",
        "locked": false,
        "assignees": [],
        "milestone": null,
        "comments": 0,
        "created_at": "2026-05-03T23:15:27Z",
        "updated_at": "2026-05-04T22:07:48Z",
        "closed_at": "2026-05-04T22:07:48Z",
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
        "body": "## Context\n\nRetrospective action item A-BRANCH-001 from the shape-b-branching-adoption feature (retro: `specs/shape-b-branching-adoption/retrospective.md`).\n\n## Problem\n\n`check:links` (F-007) flagged a false-positive broken-link error in `specs/shape-b-branching-adoption/test-report.md:154`: a bare path inside a quoted ADR README fragment (`0027-adopt-shape-b-branching-model.md`) was resolved relative to `specs/shape-b-branching-adoption/` and treated as a broken file link. The link checker does not skip content inside fenced code blocks or inline code spans, so any quoted example containing a path-like string is a false-positive risk.\n\nThe same class of false positive appeared in `spec.md:285` (a quoted `CLAUDE.md` example containing a relative path).\n\n## Proposed change\n\nEvaluate whether `scripts/check-markdown-links.ts` (or the underlying `check-markdown-links.js`) should use a pre-processor to strip fenced code blocks and inline code spans before scanning for Markdown link patterns. This would eliminate the class of false-positive that flagged `test-report.md:154` and `spec.md:285`.\n\n## Acceptance criteria\n\n- `check:links` does not flag bare paths inside fenced code blocks or inline code spans.\n- A unit test covers \"bare path inside a code fence is not flagged as a broken link\".\n- All existing passing link checks continue to pass.\n\n## Notes\n\nWorkaround currently in use: escape both `[` and `(` in the example text (i.e. `\\[text\\]\\(path\\)`) to prevent the link-pattern regex from matching. This is fragile and requires authors to know the escape sequence.",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/298/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/298/timeline",
        "performed_via_github_app": null,
        "state_reason": "completed",
        "pinned_comment": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25152682241,
      "node_id": "CE_lADOSNUxQM8AAAABBKp--M8AAAAF2zd5AQ",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25152682241",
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
      "created_at": "2026-05-04T22:07:48Z",
      "state_reason": null,
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/298",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/298/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/298/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/298/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/issues/298",
        "id": 4373249784,
        "node_id": "I_kwDOSNUxQM8AAAABBKp--A",
        "number": 298,
        "title": "fix(scripts): check:links should skip fenced code blocks and inline code spans",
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
            "id": 10815538356,
            "node_id": "LA_kwDOSNUxQM8AAAAChKgEtA",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/area:scripts",
            "name": "area:scripts",
            "color": "5319e7",
            "default": false,
            "description": "Script tooling and verification"
          },
          {
            "id": 10845759289,
            "node_id": "LA_kwDOSNUxQM8AAAAChnUnOQ",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/P2",
            "name": "P2",
            "color": "d93f0b",
            "default": false,
            "description": "High / next-up, important but not blocking"
          }
        ],
        "state": "closed",
        "locked": false,
        "assignees": [],
        "milestone": null,
        "comments": 0,
        "created_at": "2026-05-03T23:15:27Z",
        "updated_at": "2026-05-04T22:07:48Z",
        "closed_at": "2026-05-04T22:07:48Z",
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
        "body": "## Context\n\nRetrospective action item A-BRANCH-001 from the shape-b-branching-adoption feature (retro: `specs/shape-b-branching-adoption/retrospective.md`).\n\n## Problem\n\n`check:links` (F-007) flagged a false-positive broken-link error in `specs/shape-b-branching-adoption/test-report.md:154`: a bare path inside a quoted ADR README fragment (`0027-adopt-shape-b-branching-model.md`) was resolved relative to `specs/shape-b-branching-adoption/` and treated as a broken file link. The link checker does not skip content inside fenced code blocks or inline code spans, so any quoted example containing a path-like string is a false-positive risk.\n\nThe same class of false positive appeared in `spec.md:285` (a quoted `CLAUDE.md` example containing a relative path).\n\n## Proposed change\n\nEvaluate whether `scripts/check-markdown-links.ts` (or the underlying `check-markdown-links.js`) should use a pre-processor to strip fenced code blocks and inline code spans before scanning for Markdown link patterns. This would eliminate the class of false-positive that flagged `test-report.md:154` and `spec.md:285`.\n\n## Acceptance criteria\n\n- `check:links` does not flag bare paths inside fenced code blocks or inline code spans.\n- A unit test covers \"bare path inside a code fence is not flagged as a broken link\".\n- All existing passing link checks continue to pass.\n\n## Notes\n\nWorkaround currently in use: escape both `[` and `(` in the example text (i.e. `\\[text\\]\\(path\\)`) to prevent the link-pattern regex from matching. This is fragile and requires authors to know the escape sequence.",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/298/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/298/timeline",
        "performed_via_github_app": null,
        "state_reason": "completed",
        "pinned_comment": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25113887676,
      "node_id": "LE_lADOSNUxQM8AAAABBKp--M8AAAAF2OeDvA",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25113887676",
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
      "created_at": "2026-05-03T23:15:28Z",
      "label": {
        "name": "P2",
        "color": "d93f0b"
      },
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/298",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/298/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/298/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/298/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/issues/298",
        "id": 4373249784,
        "node_id": "I_kwDOSNUxQM8AAAABBKp--A",
        "number": 298,
        "title": "fix(scripts): check:links should skip fenced code blocks and inline code spans",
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
            "id": 10815538356,
            "node_id": "LA_kwDOSNUxQM8AAAAChKgEtA",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/area:scripts",
            "name": "area:scripts",
            "color": "5319e7",
            "default": false,
            "description": "Script tooling and verification"
          },
          {
            "id": 10845759289,
            "node_id": "LA_kwDOSNUxQM8AAAAChnUnOQ",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/P2",
            "name": "P2",
            "color": "d93f0b",
            "default": false,
            "description": "High / next-up, important but not blocking"
          }
        ],
        "state": "closed",
        "locked": false,
        "assignees": [],
        "milestone": null,
        "comments": 0,
        "created_at": "2026-05-03T23:15:27Z",
        "updated_at": "2026-05-04T22:07:48Z",
        "closed_at": "2026-05-04T22:07:48Z",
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
        "body": "## Context\n\nRetrospective action item A-BRANCH-001 from the shape-b-branching-adoption feature (retro: `specs/shape-b-branching-adoption/retrospective.md`).\n\n## Problem\n\n`check:links` (F-007) flagged a false-positive broken-link error in `specs/shape-b-branching-adoption/test-report.md:154`: a bare path inside a quoted ADR README fragment (`0027-adopt-shape-b-branching-model.md`) was resolved relative to `specs/shape-b-branching-adoption/` and treated as a broken file link. The link checker does not skip content inside fenced code blocks or inline code spans, so any quoted example containing a path-like string is a false-positive risk.\n\nThe same class of false positive appeared in `spec.md:285` (a quoted `CLAUDE.md` example containing a relative path).\n\n## Proposed change\n\nEvaluate whether `scripts/check-markdown-links.ts` (or the underlying `check-markdown-links.js`) should use a pre-processor to strip fenced code blocks and inline code spans before scanning for Markdown link patterns. This would eliminate the class of false-positive that flagged `test-report.md:154` and `spec.md:285`.\n\n## Acceptance criteria\n\n- `check:links` does not flag bare paths inside fenced code blocks or inline code spans.\n- A unit test covers \"bare path inside a code fence is not flagged as a broken link\".\n- All existing passing link checks continue to pass.\n\n## Notes\n\nWorkaround currently in use: escape both `[` and `(` in the example text (i.e. `\\[text\\]\\(path\\)`) to prevent the link-pattern regex from matching. This is fragile and requires authors to know the escape sequence.",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/298/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/298/timeline",
        "performed_via_github_app": null,
        "state_reason": "completed",
        "pinned_comment": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25113887656,
      "node_id": "LE_lADOSNUxQM8AAAABBKp--M8AAAAF2OeDqA",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25113887656",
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
      "created_at": "2026-05-03T23:15:28Z",
      "label": {
        "name": "area:scripts",
        "color": "5319e7"
      },
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/298",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/298/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/298/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/298/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/issues/298",
        "id": 4373249784,
        "node_id": "I_kwDOSNUxQM8AAAABBKp--A",
        "number": 298,
        "title": "fix(scripts): check:links should skip fenced code blocks and inline code spans",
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
            "id": 10815538356,
            "node_id": "LA_kwDOSNUxQM8AAAAChKgEtA",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/area:scripts",
            "name": "area:scripts",
            "color": "5319e7",
            "default": false,
            "description": "Script tooling and verification"
          },
          {
            "id": 10845759289,
            "node_id": "LA_kwDOSNUxQM8AAAAChnUnOQ",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/P2",
            "name": "P2",
            "color": "d93f0b",
            "default": false,
            "description": "High / next-up, important but not blocking"
          }
        ],
        "state": "closed",
        "locked": false,
        "assignees": [],
        "milestone": null,
        "comments": 0,
        "created_at": "2026-05-03T23:15:27Z",
        "updated_at": "2026-05-04T22:07:48Z",
        "closed_at": "2026-05-04T22:07:48Z",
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
        "body": "## Context\n\nRetrospective action item A-BRANCH-001 from the shape-b-branching-adoption feature (retro: `specs/shape-b-branching-adoption/retrospective.md`).\n\n## Problem\n\n`check:links` (F-007) flagged a false-positive broken-link error in `specs/shape-b-branching-adoption/test-report.md:154`: a bare path inside a quoted ADR README fragment (`0027-adopt-shape-b-branching-model.md`) was resolved relative to `specs/shape-b-branching-adoption/` and treated as a broken file link. The link checker does not skip content inside fenced code blocks or inline code spans, so any quoted example containing a path-like string is a false-positive risk.\n\nThe same class of false positive appeared in `spec.md:285` (a quoted `CLAUDE.md` example containing a relative path).\n\n## Proposed change\n\nEvaluate whether `scripts/check-markdown-links.ts` (or the underlying `check-markdown-links.js`) should use a pre-processor to strip fenced code blocks and inline code spans before scanning for Markdown link patterns. This would eliminate the class of false-positive that flagged `test-report.md:154` and `spec.md:285`.\n\n## Acceptance criteria\n\n- `check:links` does not flag bare paths inside fenced code blocks or inline code spans.\n- A unit test covers \"bare path inside a code fence is not flagged as a broken link\".\n- All existing passing link checks continue to pass.\n\n## Notes\n\nWorkaround currently in use: escape both `[` and `(` in the example text (i.e. `\\[text\\]\\(path\\)`) to prevent the link-pattern regex from matching. This is fragile and requires authors to know the escape sequence.",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/298/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/298/timeline",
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
