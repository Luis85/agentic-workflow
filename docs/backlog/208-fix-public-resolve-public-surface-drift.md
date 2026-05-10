---
number: 208
kind: pull-request
type: pull-request
type_locked: false
title: "fix(public): resolve public surface drift"
aliases:
  - "fix(public): resolve public surface drift"
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/208
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-05-02T13:45:42Z
updated_at: 2026-05-02T13:53:26Z
closed_at: 2026-05-02T13:53:24Z
comments_count: 0
events_count: 3
locked: false
feature_slug: null
stage: null
roadmap_status: cancelled
draft: false
merged: true
merged_at: 2026-05-02T13:53:24Z
merge_commit_sha: 0f7da6aed8cab7c3c13398c1500fb26ee8f5a262
base_ref: main
head_ref: fix/public-surface-drift
review_count: 0
review_comments_count: 0
commit_count: 1
changed_files: 22
additions: 663
deletions: 20
tags:
  - kind/pull-request
  - type/pull-request
  - status/cancelled
---

# fix(public): resolve public surface drift

Source: https://github.com/Luis85/agentic-workflow/pull/208

## Body

## Summary

- Locks the Specorator / `agentic-workflow` naming contract in ADR-0024, glossary entries, README, product steering, and site copy.
- Syncs adopter-facing version surfaces to `package.json` v0.5.0, adds curated v0.3.0-v0.5.0 changelog sections, and expands README roadmap rows through v2.0 with canonical issue links.
- Corrects the public product page to the current 33-agent roster and 32-skill inventory, including `brand-reviewer`, `design-lead`, and `issue-breakdown`.
- Adds `check:public-surfaces` with tests and automation-registry/script-doc wiring so version, changelog, and roster drift fail deterministically.

Closes #185.
Closes #186.
Closes #193.

## Verification

- `npm ci`
- `npm run typecheck:scripts`
- `npm run test:scripts`
- `npm run check:public-surfaces`
- `npm run check:adr-index`
- `npm run check:automation-registry`
- `npm run check:content`
- `npm run check:product-page`
- `npm run check:links`
- `npm run verify:changed`
- `npm run verify`

## Known limitations

- This PR intentionally does not address the separate README IA rewrite in #197 or retro carry-forward filing in #198.
- ADR-0023 remains intentionally unfiled for the product-box workstream; this naming ADR uses ADR-0024 to avoid that reserved plan slot.

## Comments
_No comments._

## Issue Events

```json
[
  {
    "id": 25094453491,
    "node_id": "HRDE_lADOSNUxQM8AAAABBGqJM88AAAAF17748w",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25094453491",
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
    "created_at": "2026-05-02T13:53:26Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/208",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/208/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/208/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/208/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/208",
      "id": 4369058099,
      "node_id": "PR_kwDOSNUxQM7XpXHr",
      "number": 208,
      "title": "fix(public): resolve public surface drift",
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
      "created_at": "2026-05-02T13:45:42Z",
      "updated_at": "2026-05-02T13:53:26Z",
      "closed_at": "2026-05-02T13:53:24Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/208",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/208",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/208.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/208.patch",
        "merged_at": "2026-05-02T13:53:24Z"
      },
      "body": "## Summary\n\n- Locks the Specorator / `agentic-workflow` naming contract in ADR-0024, glossary entries, README, product steering, and site copy.\n- Syncs adopter-facing version surfaces to `package.json` v0.5.0, adds curated v0.3.0-v0.5.0 changelog sections, and expands README roadmap rows through v2.0 with canonical issue links.\n- Corrects the public product page to the current 33-agent roster and 32-skill inventory, including `brand-reviewer`, `design-lead`, and `issue-breakdown`.\n- Adds `check:public-surfaces` with tests and automation-registry/script-doc wiring so version, changelog, and roster drift fail deterministically.\n\nCloses #185.\nCloses #186.\nCloses #193.\n\n## Verification\n\n- `npm ci`\n- `npm run typecheck:scripts`\n- `npm run test:scripts`\n- `npm run check:public-surfaces`\n- `npm run check:adr-index`\n- `npm run check:automation-registry`\n- `npm run check:content`\n- `npm run check:product-page`\n- `npm run check:links`\n- `npm run verify:changed`\n- `npm run verify`\n\n## Known limitations\n\n- This PR intentionally does not address the separate README IA rewrite in #197 or retro carry-forward filing in #198.\n- ADR-0023 remains intentionally unfiled for the product-box workstream; this naming ADR uses ADR-0024 to avoid that reserved plan slot.",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/208/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/208/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25094453001,
    "node_id": "CE_lADOSNUxQM8AAAABBGqJM88AAAAF1773CQ",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25094453001",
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
    "created_at": "2026-05-02T13:53:24Z",
    "state_reason": null,
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/208",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/208/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/208/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/208/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/208",
      "id": 4369058099,
      "node_id": "PR_kwDOSNUxQM7XpXHr",
      "number": 208,
      "title": "fix(public): resolve public surface drift",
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
      "created_at": "2026-05-02T13:45:42Z",
      "updated_at": "2026-05-02T13:53:26Z",
      "closed_at": "2026-05-02T13:53:24Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/208",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/208",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/208.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/208.patch",
        "merged_at": "2026-05-02T13:53:24Z"
      },
      "body": "## Summary\n\n- Locks the Specorator / `agentic-workflow` naming contract in ADR-0024, glossary entries, README, product steering, and site copy.\n- Syncs adopter-facing version surfaces to `package.json` v0.5.0, adds curated v0.3.0-v0.5.0 changelog sections, and expands README roadmap rows through v2.0 with canonical issue links.\n- Corrects the public product page to the current 33-agent roster and 32-skill inventory, including `brand-reviewer`, `design-lead`, and `issue-breakdown`.\n- Adds `check:public-surfaces` with tests and automation-registry/script-doc wiring so version, changelog, and roster drift fail deterministically.\n\nCloses #185.\nCloses #186.\nCloses #193.\n\n## Verification\n\n- `npm ci`\n- `npm run typecheck:scripts`\n- `npm run test:scripts`\n- `npm run check:public-surfaces`\n- `npm run check:adr-index`\n- `npm run check:automation-registry`\n- `npm run check:content`\n- `npm run check:product-page`\n- `npm run check:links`\n- `npm run verify:changed`\n- `npm run verify`\n\n## Known limitations\n\n- This PR intentionally does not address the separate README IA rewrite in #197 or retro carry-forward filing in #198.\n- ADR-0023 remains intentionally unfiled for the product-box workstream; this naming ADR uses ADR-0024 to avoid that reserved plan slot.",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/208/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/208/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25094452987,
    "node_id": "ME_lADOSNUxQM8AAAABBGqJM88AAAAF1772-w",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25094452987",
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
    "commit_id": "0f7da6aed8cab7c3c13398c1500fb26ee8f5a262",
    "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/0f7da6aed8cab7c3c13398c1500fb26ee8f5a262",
    "created_at": "2026-05-02T13:53:24Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/208",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/208/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/208/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/208/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/208",
      "id": 4369058099,
      "node_id": "PR_kwDOSNUxQM7XpXHr",
      "number": 208,
      "title": "fix(public): resolve public surface drift",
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
      "created_at": "2026-05-02T13:45:42Z",
      "updated_at": "2026-05-02T13:53:26Z",
      "closed_at": "2026-05-02T13:53:24Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/208",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/208",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/208.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/208.patch",
        "merged_at": "2026-05-02T13:53:24Z"
      },
      "body": "## Summary\n\n- Locks the Specorator / `agentic-workflow` naming contract in ADR-0024, glossary entries, README, product steering, and site copy.\n- Syncs adopter-facing version surfaces to `package.json` v0.5.0, adds curated v0.3.0-v0.5.0 changelog sections, and expands README roadmap rows through v2.0 with canonical issue links.\n- Corrects the public product page to the current 33-agent roster and 32-skill inventory, including `brand-reviewer`, `design-lead`, and `issue-breakdown`.\n- Adds `check:public-surfaces` with tests and automation-registry/script-doc wiring so version, changelog, and roster drift fail deterministically.\n\nCloses #185.\nCloses #186.\nCloses #193.\n\n## Verification\n\n- `npm ci`\n- `npm run typecheck:scripts`\n- `npm run test:scripts`\n- `npm run check:public-surfaces`\n- `npm run check:adr-index`\n- `npm run check:automation-registry`\n- `npm run check:content`\n- `npm run check:product-page`\n- `npm run check:links`\n- `npm run verify:changed`\n- `npm run verify`\n\n## Known limitations\n\n- This PR intentionally does not address the separate README IA rewrite in #197 or retro carry-forward filing in #198.\n- ADR-0023 remains intentionally unfiled for the product-box workstream; this naming ADR uses ADR-0024 to avoid that reserved plan slot.",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/208/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/208/timeline",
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
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/208",
    "id": 3617944043,
    "node_id": "PR_kwDOSNUxQM7XpXHr",
    "html_url": "https://github.com/Luis85/agentic-workflow/pull/208",
    "diff_url": "https://github.com/Luis85/agentic-workflow/pull/208.diff",
    "patch_url": "https://github.com/Luis85/agentic-workflow/pull/208.patch",
    "issue_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/208",
    "number": 208,
    "state": "closed",
    "locked": false,
    "title": "fix(public): resolve public surface drift",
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
    "body": "## Summary\n\n- Locks the Specorator / `agentic-workflow` naming contract in ADR-0024, glossary entries, README, product steering, and site copy.\n- Syncs adopter-facing version surfaces to `package.json` v0.5.0, adds curated v0.3.0-v0.5.0 changelog sections, and expands README roadmap rows through v2.0 with canonical issue links.\n- Corrects the public product page to the current 33-agent roster and 32-skill inventory, including `brand-reviewer`, `design-lead`, and `issue-breakdown`.\n- Adds `check:public-surfaces` with tests and automation-registry/script-doc wiring so version, changelog, and roster drift fail deterministically.\n\nCloses #185.\nCloses #186.\nCloses #193.\n\n## Verification\n\n- `npm ci`\n- `npm run typecheck:scripts`\n- `npm run test:scripts`\n- `npm run check:public-surfaces`\n- `npm run check:adr-index`\n- `npm run check:automation-registry`\n- `npm run check:content`\n- `npm run check:product-page`\n- `npm run check:links`\n- `npm run verify:changed`\n- `npm run verify`\n\n## Known limitations\n\n- This PR intentionally does not address the separate README IA rewrite in #197 or retro carry-forward filing in #198.\n- ADR-0023 remains intentionally unfiled for the product-box workstream; this naming ADR uses ADR-0024 to avoid that reserved plan slot.",
    "created_at": "2026-05-02T13:45:42Z",
    "updated_at": "2026-05-02T13:53:26Z",
    "closed_at": "2026-05-02T13:53:24Z",
    "merged_at": "2026-05-02T13:53:24Z",
    "merge_commit_sha": "0f7da6aed8cab7c3c13398c1500fb26ee8f5a262",
    "assignees": [],
    "requested_reviewers": [],
    "requested_teams": [],
    "labels": [],
    "milestone": null,
    "draft": false,
    "commits_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/208/commits",
    "review_comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/208/comments",
    "review_comment_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments{/number}",
    "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/208/comments",
    "statuses_url": "https://api.github.com/repos/Luis85/agentic-workflow/statuses/399553657cbeb8b80de85494ffe1ec61d1885c04",
    "head": {
      "label": "Luis85:fix/public-surface-drift",
      "ref": "fix/public-surface-drift",
      "sha": "399553657cbeb8b80de85494ffe1ec61d1885c04",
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
      "sha": "912657ebfa8cc86d8af2cc94b094cc2e25117c53",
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
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/208"
      },
      "html": {
        "href": "https://github.com/Luis85/agentic-workflow/pull/208"
      },
      "issue": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/issues/208"
      },
      "comments": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/issues/208/comments"
      },
      "review_comments": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/208/comments"
      },
      "review_comment": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments{/number}"
      },
      "commits": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/208/commits"
      },
      "statuses": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/statuses/399553657cbeb8b80de85494ffe1ec61d1885c04"
      }
    },
    "author_association": "OWNER",
    "auto_merge": null,
    "assignee": null,
    "active_lock_reason": null,
    "commits": 1,
    "changed_files": 22,
    "additions": 663,
    "deletions": 20
  },
  "comments": [],
  "events": [
    {
      "id": 25094453491,
      "node_id": "HRDE_lADOSNUxQM8AAAABBGqJM88AAAAF17748w",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25094453491",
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
      "created_at": "2026-05-02T13:53:26Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/208",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/208/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/208/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/208/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/208",
        "id": 4369058099,
        "node_id": "PR_kwDOSNUxQM7XpXHr",
        "number": 208,
        "title": "fix(public): resolve public surface drift",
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
        "created_at": "2026-05-02T13:45:42Z",
        "updated_at": "2026-05-02T13:53:26Z",
        "closed_at": "2026-05-02T13:53:24Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/208",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/208",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/208.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/208.patch",
          "merged_at": "2026-05-02T13:53:24Z"
        },
        "body": "## Summary\n\n- Locks the Specorator / `agentic-workflow` naming contract in ADR-0024, glossary entries, README, product steering, and site copy.\n- Syncs adopter-facing version surfaces to `package.json` v0.5.0, adds curated v0.3.0-v0.5.0 changelog sections, and expands README roadmap rows through v2.0 with canonical issue links.\n- Corrects the public product page to the current 33-agent roster and 32-skill inventory, including `brand-reviewer`, `design-lead`, and `issue-breakdown`.\n- Adds `check:public-surfaces` with tests and automation-registry/script-doc wiring so version, changelog, and roster drift fail deterministically.\n\nCloses #185.\nCloses #186.\nCloses #193.\n\n## Verification\n\n- `npm ci`\n- `npm run typecheck:scripts`\n- `npm run test:scripts`\n- `npm run check:public-surfaces`\n- `npm run check:adr-index`\n- `npm run check:automation-registry`\n- `npm run check:content`\n- `npm run check:product-page`\n- `npm run check:links`\n- `npm run verify:changed`\n- `npm run verify`\n\n## Known limitations\n\n- This PR intentionally does not address the separate README IA rewrite in #197 or retro carry-forward filing in #198.\n- ADR-0023 remains intentionally unfiled for the product-box workstream; this naming ADR uses ADR-0024 to avoid that reserved plan slot.",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/208/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/208/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25094453001,
      "node_id": "CE_lADOSNUxQM8AAAABBGqJM88AAAAF1773CQ",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25094453001",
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
      "created_at": "2026-05-02T13:53:24Z",
      "state_reason": null,
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/208",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/208/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/208/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/208/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/208",
        "id": 4369058099,
        "node_id": "PR_kwDOSNUxQM7XpXHr",
        "number": 208,
        "title": "fix(public): resolve public surface drift",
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
        "created_at": "2026-05-02T13:45:42Z",
        "updated_at": "2026-05-02T13:53:26Z",
        "closed_at": "2026-05-02T13:53:24Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/208",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/208",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/208.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/208.patch",
          "merged_at": "2026-05-02T13:53:24Z"
        },
        "body": "## Summary\n\n- Locks the Specorator / `agentic-workflow` naming contract in ADR-0024, glossary entries, README, product steering, and site copy.\n- Syncs adopter-facing version surfaces to `package.json` v0.5.0, adds curated v0.3.0-v0.5.0 changelog sections, and expands README roadmap rows through v2.0 with canonical issue links.\n- Corrects the public product page to the current 33-agent roster and 32-skill inventory, including `brand-reviewer`, `design-lead`, and `issue-breakdown`.\n- Adds `check:public-surfaces` with tests and automation-registry/script-doc wiring so version, changelog, and roster drift fail deterministically.\n\nCloses #185.\nCloses #186.\nCloses #193.\n\n## Verification\n\n- `npm ci`\n- `npm run typecheck:scripts`\n- `npm run test:scripts`\n- `npm run check:public-surfaces`\n- `npm run check:adr-index`\n- `npm run check:automation-registry`\n- `npm run check:content`\n- `npm run check:product-page`\n- `npm run check:links`\n- `npm run verify:changed`\n- `npm run verify`\n\n## Known limitations\n\n- This PR intentionally does not address the separate README IA rewrite in #197 or retro carry-forward filing in #198.\n- ADR-0023 remains intentionally unfiled for the product-box workstream; this naming ADR uses ADR-0024 to avoid that reserved plan slot.",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/208/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/208/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25094452987,
      "node_id": "ME_lADOSNUxQM8AAAABBGqJM88AAAAF1772-w",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25094452987",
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
      "commit_id": "0f7da6aed8cab7c3c13398c1500fb26ee8f5a262",
      "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/0f7da6aed8cab7c3c13398c1500fb26ee8f5a262",
      "created_at": "2026-05-02T13:53:24Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/208",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/208/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/208/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/208/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/208",
        "id": 4369058099,
        "node_id": "PR_kwDOSNUxQM7XpXHr",
        "number": 208,
        "title": "fix(public): resolve public surface drift",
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
        "created_at": "2026-05-02T13:45:42Z",
        "updated_at": "2026-05-02T13:53:26Z",
        "closed_at": "2026-05-02T13:53:24Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/208",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/208",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/208.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/208.patch",
          "merged_at": "2026-05-02T13:53:24Z"
        },
        "body": "## Summary\n\n- Locks the Specorator / `agentic-workflow` naming contract in ADR-0024, glossary entries, README, product steering, and site copy.\n- Syncs adopter-facing version surfaces to `package.json` v0.5.0, adds curated v0.3.0-v0.5.0 changelog sections, and expands README roadmap rows through v2.0 with canonical issue links.\n- Corrects the public product page to the current 33-agent roster and 32-skill inventory, including `brand-reviewer`, `design-lead`, and `issue-breakdown`.\n- Adds `check:public-surfaces` with tests and automation-registry/script-doc wiring so version, changelog, and roster drift fail deterministically.\n\nCloses #185.\nCloses #186.\nCloses #193.\n\n## Verification\n\n- `npm ci`\n- `npm run typecheck:scripts`\n- `npm run test:scripts`\n- `npm run check:public-surfaces`\n- `npm run check:adr-index`\n- `npm run check:automation-registry`\n- `npm run check:content`\n- `npm run check:product-page`\n- `npm run check:links`\n- `npm run verify:changed`\n- `npm run verify`\n\n## Known limitations\n\n- This PR intentionally does not address the separate README IA rewrite in #197 or retro carry-forward filing in #198.\n- ADR-0023 remains intentionally unfiled for the product-box workstream; this naming ADR uses ADR-0024 to avoid that reserved plan slot.",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/208/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/208/timeline",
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
