---
number: 367
kind: pull-request
type: pull-request
type_locked: false
title: "fix(security): avoid regex comment stripping for #366"
aliases:
  - "fix(security): avoid regex comment stripping for #366"
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/367
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-05-08T10:45:49Z
updated_at: 2026-05-08T10:49:33Z
closed_at: 2026-05-08T10:49:31Z
comments_count: 0
events_count: 3
locked: false
feature_slug: null
stage: null
roadmap_status: cancelled
draft: false
merged: true
merged_at: 2026-05-08T10:49:31Z
merge_commit_sha: 720014488c9c1adb7db60c975dcb69b20d60d928
base_ref: main
head_ref: fix/security-pr-366
review_count: 0
review_comments_count: 0
commit_count: 1
changed_files: 1
additions: 63
deletions: 6
tags:
  - kind/pull-request
  - type/pull-request
  - status/cancelled
---

# fix(security): avoid regex comment stripping for #366

Source: https://github.com/Luis85/agentic-workflow/pull/367

## Body

## Summary

Addresses the CodeQL security review surfaced on #366 without pushing directly to `main`.

- replaces the HTML/CSS comment-stripping regex path in `tests/scripts/sites-no-hex-literals.test.ts` with delimiter scanning that preserves newlines
- tightens the JS/TS line-comment regex so it does not consume newline characters
- adds focused coverage for comment stripping and malformed nested HTML comment input

After this merges into `main`, PR #366 (`main -> demo`) will include the fix on its head branch.

## Verification

- `npm run test:scripts -- tests/scripts/sites-no-hex-literals.test.ts`
- `npm run typecheck:scripts`
- `npm run verify`

## Related

- Security review thread on #366: CodeQL / Incomplete multi-character sanitization

## Comments
_No comments._

## Issue Events

```json
[
  {
    "id": 25302218733,
    "node_id": "HRDE_lADOSNUxQM8AAAABBprd788AAAAF5CE37Q",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25302218733",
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
    "created_at": "2026-05-08T10:49:33Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/367",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/367/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/367/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/367/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/367",
      "id": 4405779951,
      "node_id": "PR_kwDOSNUxQM7Zf9h2",
      "number": 367,
      "title": "fix(security): avoid regex comment stripping for #366",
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
      "created_at": "2026-05-08T10:45:49Z",
      "updated_at": "2026-05-08T10:49:33Z",
      "closed_at": "2026-05-08T10:49:31Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/367",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/367",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/367.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/367.patch",
        "merged_at": "2026-05-08T10:49:31Z"
      },
      "body": "## Summary\n\nAddresses the CodeQL security review surfaced on #366 without pushing directly to `main`.\n\n- replaces the HTML/CSS comment-stripping regex path in `tests/scripts/sites-no-hex-literals.test.ts` with delimiter scanning that preserves newlines\n- tightens the JS/TS line-comment regex so it does not consume newline characters\n- adds focused coverage for comment stripping and malformed nested HTML comment input\n\nAfter this merges into `main`, PR #366 (`main -> demo`) will include the fix on its head branch.\n\n## Verification\n\n- `npm run test:scripts -- tests/scripts/sites-no-hex-literals.test.ts`\n- `npm run typecheck:scripts`\n- `npm run verify`\n\n## Related\n\n- Security review thread on #366: CodeQL / Incomplete multi-character sanitization",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/367/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/367/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25302217725,
    "node_id": "CE_lADOSNUxQM8AAAABBprd788AAAAF5CEz_Q",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25302217725",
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
    "created_at": "2026-05-08T10:49:31Z",
    "state_reason": null,
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/367",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/367/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/367/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/367/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/367",
      "id": 4405779951,
      "node_id": "PR_kwDOSNUxQM7Zf9h2",
      "number": 367,
      "title": "fix(security): avoid regex comment stripping for #366",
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
      "created_at": "2026-05-08T10:45:49Z",
      "updated_at": "2026-05-08T10:49:33Z",
      "closed_at": "2026-05-08T10:49:31Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/367",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/367",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/367.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/367.patch",
        "merged_at": "2026-05-08T10:49:31Z"
      },
      "body": "## Summary\n\nAddresses the CodeQL security review surfaced on #366 without pushing directly to `main`.\n\n- replaces the HTML/CSS comment-stripping regex path in `tests/scripts/sites-no-hex-literals.test.ts` with delimiter scanning that preserves newlines\n- tightens the JS/TS line-comment regex so it does not consume newline characters\n- adds focused coverage for comment stripping and malformed nested HTML comment input\n\nAfter this merges into `main`, PR #366 (`main -> demo`) will include the fix on its head branch.\n\n## Verification\n\n- `npm run test:scripts -- tests/scripts/sites-no-hex-literals.test.ts`\n- `npm run typecheck:scripts`\n- `npm run verify`\n\n## Related\n\n- Security review thread on #366: CodeQL / Incomplete multi-character sanitization",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/367/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/367/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25302217701,
    "node_id": "ME_lADOSNUxQM8AAAABBprd788AAAAF5CEz5Q",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25302217701",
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
    "commit_id": "720014488c9c1adb7db60c975dcb69b20d60d928",
    "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/720014488c9c1adb7db60c975dcb69b20d60d928",
    "created_at": "2026-05-08T10:49:31Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/367",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/367/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/367/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/367/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/367",
      "id": 4405779951,
      "node_id": "PR_kwDOSNUxQM7Zf9h2",
      "number": 367,
      "title": "fix(security): avoid regex comment stripping for #366",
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
      "created_at": "2026-05-08T10:45:49Z",
      "updated_at": "2026-05-08T10:49:33Z",
      "closed_at": "2026-05-08T10:49:31Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/367",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/367",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/367.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/367.patch",
        "merged_at": "2026-05-08T10:49:31Z"
      },
      "body": "## Summary\n\nAddresses the CodeQL security review surfaced on #366 without pushing directly to `main`.\n\n- replaces the HTML/CSS comment-stripping regex path in `tests/scripts/sites-no-hex-literals.test.ts` with delimiter scanning that preserves newlines\n- tightens the JS/TS line-comment regex so it does not consume newline characters\n- adds focused coverage for comment stripping and malformed nested HTML comment input\n\nAfter this merges into `main`, PR #366 (`main -> demo`) will include the fix on its head branch.\n\n## Verification\n\n- `npm run test:scripts -- tests/scripts/sites-no-hex-literals.test.ts`\n- `npm run typecheck:scripts`\n- `npm run verify`\n\n## Related\n\n- Security review thread on #366: CodeQL / Incomplete multi-character sanitization",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/367/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/367/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  }
]
```

## Reviews
_No reviews._

## Review Comments
_No review comments._

## Raw API Payload

<details>
<summary>JSON snapshot</summary>

```json
{
  "type": "pull_request",
  "item": {
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/367",
    "id": 3649034358,
    "node_id": "PR_kwDOSNUxQM7Zf9h2",
    "html_url": "https://github.com/Luis85/agentic-workflow/pull/367",
    "diff_url": "https://github.com/Luis85/agentic-workflow/pull/367.diff",
    "patch_url": "https://github.com/Luis85/agentic-workflow/pull/367.patch",
    "issue_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/367",
    "number": 367,
    "state": "closed",
    "locked": false,
    "title": "fix(security): avoid regex comment stripping for #366",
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
    "body": "## Summary\n\nAddresses the CodeQL security review surfaced on #366 without pushing directly to `main`.\n\n- replaces the HTML/CSS comment-stripping regex path in `tests/scripts/sites-no-hex-literals.test.ts` with delimiter scanning that preserves newlines\n- tightens the JS/TS line-comment regex so it does not consume newline characters\n- adds focused coverage for comment stripping and malformed nested HTML comment input\n\nAfter this merges into `main`, PR #366 (`main -> demo`) will include the fix on its head branch.\n\n## Verification\n\n- `npm run test:scripts -- tests/scripts/sites-no-hex-literals.test.ts`\n- `npm run typecheck:scripts`\n- `npm run verify`\n\n## Related\n\n- Security review thread on #366: CodeQL / Incomplete multi-character sanitization",
    "created_at": "2026-05-08T10:45:49Z",
    "updated_at": "2026-05-08T10:49:33Z",
    "closed_at": "2026-05-08T10:49:31Z",
    "merged_at": "2026-05-08T10:49:31Z",
    "merge_commit_sha": "720014488c9c1adb7db60c975dcb69b20d60d928",
    "assignees": [],
    "requested_reviewers": [],
    "requested_teams": [],
    "labels": [],
    "milestone": null,
    "draft": false,
    "commits_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/367/commits",
    "review_comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/367/comments",
    "review_comment_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments{/number}",
    "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/367/comments",
    "statuses_url": "https://api.github.com/repos/Luis85/agentic-workflow/statuses/a029f9001f53e7629ff318fd3e3d2222142628f7",
    "head": {
      "label": "Luis85:fix/security-pr-366",
      "ref": "fix/security-pr-366",
      "sha": "a029f9001f53e7629ff318fd3e3d2222142628f7",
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
      "label": "Luis85:main",
      "ref": "main",
      "sha": "afd5cb728895d4e62fa80a6a315ff893d72f7d8c",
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
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/367"
      },
      "html": {
        "href": "https://github.com/Luis85/agentic-workflow/pull/367"
      },
      "issue": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/issues/367"
      },
      "comments": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/issues/367/comments"
      },
      "review_comments": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/367/comments"
      },
      "review_comment": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments{/number}"
      },
      "commits": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/367/commits"
      },
      "statuses": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/statuses/a029f9001f53e7629ff318fd3e3d2222142628f7"
      }
    },
    "author_association": "OWNER",
    "auto_merge": null,
    "assignee": null,
    "active_lock_reason": null,
    "commits": 1,
    "changed_files": 1,
    "additions": 63,
    "deletions": 6
  },
  "comments": [],
  "events": [
    {
      "id": 25302218733,
      "node_id": "HRDE_lADOSNUxQM8AAAABBprd788AAAAF5CE37Q",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25302218733",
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
      "created_at": "2026-05-08T10:49:33Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/367",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/367/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/367/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/367/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/367",
        "id": 4405779951,
        "node_id": "PR_kwDOSNUxQM7Zf9h2",
        "number": 367,
        "title": "fix(security): avoid regex comment stripping for #366",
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
        "created_at": "2026-05-08T10:45:49Z",
        "updated_at": "2026-05-08T10:49:33Z",
        "closed_at": "2026-05-08T10:49:31Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/367",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/367",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/367.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/367.patch",
          "merged_at": "2026-05-08T10:49:31Z"
        },
        "body": "## Summary\n\nAddresses the CodeQL security review surfaced on #366 without pushing directly to `main`.\n\n- replaces the HTML/CSS comment-stripping regex path in `tests/scripts/sites-no-hex-literals.test.ts` with delimiter scanning that preserves newlines\n- tightens the JS/TS line-comment regex so it does not consume newline characters\n- adds focused coverage for comment stripping and malformed nested HTML comment input\n\nAfter this merges into `main`, PR #366 (`main -> demo`) will include the fix on its head branch.\n\n## Verification\n\n- `npm run test:scripts -- tests/scripts/sites-no-hex-literals.test.ts`\n- `npm run typecheck:scripts`\n- `npm run verify`\n\n## Related\n\n- Security review thread on #366: CodeQL / Incomplete multi-character sanitization",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/367/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/367/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25302217725,
      "node_id": "CE_lADOSNUxQM8AAAABBprd788AAAAF5CEz_Q",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25302217725",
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
      "created_at": "2026-05-08T10:49:31Z",
      "state_reason": null,
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/367",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/367/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/367/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/367/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/367",
        "id": 4405779951,
        "node_id": "PR_kwDOSNUxQM7Zf9h2",
        "number": 367,
        "title": "fix(security): avoid regex comment stripping for #366",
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
        "created_at": "2026-05-08T10:45:49Z",
        "updated_at": "2026-05-08T10:49:33Z",
        "closed_at": "2026-05-08T10:49:31Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/367",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/367",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/367.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/367.patch",
          "merged_at": "2026-05-08T10:49:31Z"
        },
        "body": "## Summary\n\nAddresses the CodeQL security review surfaced on #366 without pushing directly to `main`.\n\n- replaces the HTML/CSS comment-stripping regex path in `tests/scripts/sites-no-hex-literals.test.ts` with delimiter scanning that preserves newlines\n- tightens the JS/TS line-comment regex so it does not consume newline characters\n- adds focused coverage for comment stripping and malformed nested HTML comment input\n\nAfter this merges into `main`, PR #366 (`main -> demo`) will include the fix on its head branch.\n\n## Verification\n\n- `npm run test:scripts -- tests/scripts/sites-no-hex-literals.test.ts`\n- `npm run typecheck:scripts`\n- `npm run verify`\n\n## Related\n\n- Security review thread on #366: CodeQL / Incomplete multi-character sanitization",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/367/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/367/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25302217701,
      "node_id": "ME_lADOSNUxQM8AAAABBprd788AAAAF5CEz5Q",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25302217701",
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
      "commit_id": "720014488c9c1adb7db60c975dcb69b20d60d928",
      "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/720014488c9c1adb7db60c975dcb69b20d60d928",
      "created_at": "2026-05-08T10:49:31Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/367",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/367/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/367/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/367/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/367",
        "id": 4405779951,
        "node_id": "PR_kwDOSNUxQM7Zf9h2",
        "number": 367,
        "title": "fix(security): avoid regex comment stripping for #366",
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
        "created_at": "2026-05-08T10:45:49Z",
        "updated_at": "2026-05-08T10:49:33Z",
        "closed_at": "2026-05-08T10:49:31Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/367",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/367",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/367.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/367.patch",
          "merged_at": "2026-05-08T10:49:31Z"
        },
        "body": "## Summary\n\nAddresses the CodeQL security review surfaced on #366 without pushing directly to `main`.\n\n- replaces the HTML/CSS comment-stripping regex path in `tests/scripts/sites-no-hex-literals.test.ts` with delimiter scanning that preserves newlines\n- tightens the JS/TS line-comment regex so it does not consume newline characters\n- adds focused coverage for comment stripping and malformed nested HTML comment input\n\nAfter this merges into `main`, PR #366 (`main -> demo`) will include the fix on its head branch.\n\n## Verification\n\n- `npm run test:scripts -- tests/scripts/sites-no-hex-literals.test.ts`\n- `npm run typecheck:scripts`\n- `npm run verify`\n\n## Related\n\n- Security review thread on #366: CodeQL / Incomplete multi-character sanitization",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/367/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/367/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    }
  ],
  "reviews": [],
  "reviewComments": []
}
```

</details>
