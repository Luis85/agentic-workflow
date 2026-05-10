---
number: 21
kind: pull-request
type: pull-request
type_locked: false
title: Fix 2026-04-27 documentation review issues
aliases:
  - Fix 2026-04-27 documentation review issues
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/21
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-04-27T22:09:51Z
updated_at: 2026-04-27T22:19:48Z
closed_at: 2026-04-27T22:19:46Z
comments_count: 0
events_count: 3
locked: false
feature_slug: null
stage: null
roadmap_status: cancelled
draft: false
merged: true
merged_at: 2026-04-27T22:19:46Z
merge_commit_sha: 8066af1a3cc68d7169eb3c3b088a25a86582a726
base_ref: main
head_ref: fix/doc-review-issues
review_count: 2
review_comments_count: 2
commit_count: 2
changed_files: 17
additions: 52
deletions: 32
tags:
  - kind/pull-request
  - type/pull-request
  - status/cancelled
---

# Fix 2026-04-27 documentation review issues

Source: https://github.com/Luis85/agentic-workflow/pull/21

## Body

## Summary
- Fix broken static Markdown links and convert placeholder example paths to code spans
- Preserve destination-relative template links where generated artifacts need different relative paths
- Align ADR references, project initiation deliverable count, and Specorator v0.2 status text
- Update daily review issue frontmatter contract and mark the six local issue records resolved

## Verification
- Changed static-file local Markdown links resolve
- Generated `discovery/<slug>/frame.md` method link resolves from its generated location
- ADR label/path consistency scan: no mismatches found

Refs docs/issues/2026-04-27-001 through 006.

## Comments
_No comments._

## Issue Events

```json
[
  {
    "id": 24925103216,
    "node_id": "HRDE_lADOSNUxQM8AAAABAqJ6hc8AAAAFzabkcA",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/24925103216",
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
    "created_at": "2026-04-27T22:19:48Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/21",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/21/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/21/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/21/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/21",
      "id": 4339169925,
      "node_id": "PR_kwDOSNUxQM7WIVjS",
      "number": 21,
      "title": "Fix 2026-04-27 documentation review issues",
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
      "created_at": "2026-04-27T22:09:51Z",
      "updated_at": "2026-04-27T22:19:48Z",
      "closed_at": "2026-04-27T22:19:46Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/21",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/21",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/21.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/21.patch",
        "merged_at": "2026-04-27T22:19:46Z"
      },
      "body": "## Summary\n- Fix broken static Markdown links and convert placeholder example paths to code spans\n- Preserve destination-relative template links where generated artifacts need different relative paths\n- Align ADR references, project initiation deliverable count, and Specorator v0.2 status text\n- Update daily review issue frontmatter contract and mark the six local issue records resolved\n\n## Verification\n- Changed static-file local Markdown links resolve\n- Generated `discovery/<slug>/frame.md` method link resolves from its generated location\n- ADR label/path consistency scan: no mismatches found\n\nRefs docs/issues/2026-04-27-001 through 006.",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/21/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/21/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 24925102428,
    "node_id": "CE_lADOSNUxQM8AAAABAqJ6hc8AAAAFzabhXA",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/24925102428",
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
    "created_at": "2026-04-27T22:19:46Z",
    "state_reason": null,
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/21",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/21/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/21/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/21/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/21",
      "id": 4339169925,
      "node_id": "PR_kwDOSNUxQM7WIVjS",
      "number": 21,
      "title": "Fix 2026-04-27 documentation review issues",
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
      "created_at": "2026-04-27T22:09:51Z",
      "updated_at": "2026-04-27T22:19:48Z",
      "closed_at": "2026-04-27T22:19:46Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/21",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/21",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/21.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/21.patch",
        "merged_at": "2026-04-27T22:19:46Z"
      },
      "body": "## Summary\n- Fix broken static Markdown links and convert placeholder example paths to code spans\n- Preserve destination-relative template links where generated artifacts need different relative paths\n- Align ADR references, project initiation deliverable count, and Specorator v0.2 status text\n- Update daily review issue frontmatter contract and mark the six local issue records resolved\n\n## Verification\n- Changed static-file local Markdown links resolve\n- Generated `discovery/<slug>/frame.md` method link resolves from its generated location\n- ADR label/path consistency scan: no mismatches found\n\nRefs docs/issues/2026-04-27-001 through 006.",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/21/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/21/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 24925102410,
    "node_id": "ME_lADOSNUxQM8AAAABAqJ6hc8AAAAFzabhSg",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/24925102410",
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
    "commit_id": "8066af1a3cc68d7169eb3c3b088a25a86582a726",
    "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/8066af1a3cc68d7169eb3c3b088a25a86582a726",
    "created_at": "2026-04-27T22:19:46Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/21",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/21/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/21/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/21/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/21",
      "id": 4339169925,
      "node_id": "PR_kwDOSNUxQM7WIVjS",
      "number": 21,
      "title": "Fix 2026-04-27 documentation review issues",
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
      "created_at": "2026-04-27T22:09:51Z",
      "updated_at": "2026-04-27T22:19:48Z",
      "closed_at": "2026-04-27T22:19:46Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/21",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/21",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/21.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/21.patch",
        "merged_at": "2026-04-27T22:19:46Z"
      },
      "body": "## Summary\n- Fix broken static Markdown links and convert placeholder example paths to code spans\n- Preserve destination-relative template links where generated artifacts need different relative paths\n- Align ADR references, project initiation deliverable count, and Specorator v0.2 status text\n- Update daily review issue frontmatter contract and mark the six local issue records resolved\n\n## Verification\n- Changed static-file local Markdown links resolve\n- Generated `discovery/<slug>/frame.md` method link resolves from its generated location\n- ADR label/path consistency scan: no mismatches found\n\nRefs docs/issues/2026-04-27-001 through 006.",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/21/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/21/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  }
]
```

## Reviews

### Review 4184492304

- Author: chatgpt-codex-connector[bot]
- State: COMMENTED
- Commit: a8bf7889acb01fad8a7833e474114359ccc24a17
- Submitted: 2026-04-27T22:12:31Z
- URL: https://github.com/Luis85/agentic-workflow/pull/21#pullrequestreview-4184492304


### 💡 Codex Review

Here are some automated review suggestions for this pull request.

**Reviewed commit:** `a8bf7889ac`
    

<details> <summary>ℹ️ About Codex in GitHub</summary>
<br/>

[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you
- Open a pull request for review
- Mark a draft as ready
- Comment "@codex review".

If Codex has suggestions, it will comment; otherwise it will react with 👍.




Codex can also answer questions or update the PR. Try commenting "@codex address that feedback".
            
</details>

### Review 4184513395

- Author: Luis85
- State: COMMENTED
- Commit: 6e0456e380255e1f0edc57349ad219a72f4f053a
- Submitted: 2026-04-27T22:17:38Z
- URL: https://github.com/Luis85/agentic-workflow/pull/21#pullrequestreview-4184513395

_No body._

## Review Comments

### Review Comment 3150462444

- Author: chatgpt-codex-connector[bot]
- Path: templates/discovery-frame-template.md
- Line: 18
- Commit: a8bf7889acb01fad8a7833e474114359ccc24a17
- Created: 2026-04-27T22:12:31Z
- Updated: 2026-04-27T22:12:31Z
- URL: https://github.com/Luis85/agentic-workflow/pull/21#discussion_r3150462444

```diff
@@ -15,7 +15,7 @@ updated: YYYY-MM-DD
 # Frame — <Sprint title>
 
 > Phase 1 — *Discover + Define.* Turn an outcome into testable opportunity statements.
-> Methods used here are described in [`docs/discovery-track.md`](../../docs/discovery-track.md#5-method-library).
+> Methods used here are described in [`docs/discovery-track.md`](../docs/discovery-track.md#5-method-library).
```

**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Keep frame template method link destination-relative**

Changing the link to `../docs/discovery-track.md` makes it resolve only from `templates/`, but this template is used to generate `discovery/<slug>/frame.md` (see `.claude/commands/discovery/frame.md:16`), where the same relative link points to `discovery/docs/discovery-track.md` and breaks. This introduces a broken guidance link in newly generated discovery frames; the template should keep a path that is correct from the generated file location (e.g., `../../docs/...`).

Useful? React with 👍 / 👎.

### Review Comment 3150481005

- Author: Luis85
- Path: templates/discovery-frame-template.md
- Line: 18
- Commit: a8bf7889acb01fad8a7833e474114359ccc24a17
- Created: 2026-04-27T22:17:38Z
- Updated: 2026-04-27T22:17:38Z
- URL: https://github.com/Luis85/agentic-workflow/pull/21#discussion_r3150481005

```diff
@@ -15,7 +15,7 @@ updated: YYYY-MM-DD
 # Frame — <Sprint title>
 
 > Phase 1 — *Discover + Define.* Turn an outcome into testable opportunity statements.
-> Methods used here are described in [`docs/discovery-track.md`](../../docs/discovery-track.md#5-method-library).
+> Methods used here are described in [`docs/discovery-track.md`](../docs/discovery-track.md#5-method-library).
```

Fixed in `6e0456e`. I restored this template link to `../../docs/discovery-track.md` so it resolves from the generated `discovery/<slug>/frame.md` location, and updated the issue note/PR verification to call out destination-relative template links.

## Raw API Payload

<details>
<summary>JSON snapshot</summary>

```json
{
  "type": "pull_request",
  "item": {
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/21",
    "id": 3592509650,
    "node_id": "PR_kwDOSNUxQM7WIVjS",
    "html_url": "https://github.com/Luis85/agentic-workflow/pull/21",
    "diff_url": "https://github.com/Luis85/agentic-workflow/pull/21.diff",
    "patch_url": "https://github.com/Luis85/agentic-workflow/pull/21.patch",
    "issue_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/21",
    "number": 21,
    "state": "closed",
    "locked": false,
    "title": "Fix 2026-04-27 documentation review issues",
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
    "body": "## Summary\n- Fix broken static Markdown links and convert placeholder example paths to code spans\n- Preserve destination-relative template links where generated artifacts need different relative paths\n- Align ADR references, project initiation deliverable count, and Specorator v0.2 status text\n- Update daily review issue frontmatter contract and mark the six local issue records resolved\n\n## Verification\n- Changed static-file local Markdown links resolve\n- Generated `discovery/<slug>/frame.md` method link resolves from its generated location\n- ADR label/path consistency scan: no mismatches found\n\nRefs docs/issues/2026-04-27-001 through 006.",
    "created_at": "2026-04-27T22:09:51Z",
    "updated_at": "2026-04-27T22:19:48Z",
    "closed_at": "2026-04-27T22:19:46Z",
    "merged_at": "2026-04-27T22:19:46Z",
    "merge_commit_sha": "8066af1a3cc68d7169eb3c3b088a25a86582a726",
    "assignees": [],
    "requested_reviewers": [],
    "requested_teams": [],
    "labels": [],
    "milestone": null,
    "draft": false,
    "commits_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/21/commits",
    "review_comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/21/comments",
    "review_comment_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments{/number}",
    "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/21/comments",
    "statuses_url": "https://api.github.com/repos/Luis85/agentic-workflow/statuses/6e0456e380255e1f0edc57349ad219a72f4f053a",
    "head": {
      "label": "Luis85:fix/doc-review-issues",
      "ref": "fix/doc-review-issues",
      "sha": "6e0456e380255e1f0edc57349ad219a72f4f053a",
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
      "sha": "b68542fe66083bffa036cd5fff278ae5dc546735",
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
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/21"
      },
      "html": {
        "href": "https://github.com/Luis85/agentic-workflow/pull/21"
      },
      "issue": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/issues/21"
      },
      "comments": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/issues/21/comments"
      },
      "review_comments": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/21/comments"
      },
      "review_comment": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments{/number}"
      },
      "commits": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/21/commits"
      },
      "statuses": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/statuses/6e0456e380255e1f0edc57349ad219a72f4f053a"
      }
    },
    "author_association": "OWNER",
    "auto_merge": null,
    "assignee": null,
    "active_lock_reason": null,
    "commits": 2,
    "changed_files": 17,
    "additions": 52,
    "deletions": 32
  },
  "comments": [],
  "events": [
    {
      "id": 24925103216,
      "node_id": "HRDE_lADOSNUxQM8AAAABAqJ6hc8AAAAFzabkcA",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/24925103216",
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
      "created_at": "2026-04-27T22:19:48Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/21",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/21/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/21/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/21/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/21",
        "id": 4339169925,
        "node_id": "PR_kwDOSNUxQM7WIVjS",
        "number": 21,
        "title": "Fix 2026-04-27 documentation review issues",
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
        "created_at": "2026-04-27T22:09:51Z",
        "updated_at": "2026-04-27T22:19:48Z",
        "closed_at": "2026-04-27T22:19:46Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/21",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/21",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/21.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/21.patch",
          "merged_at": "2026-04-27T22:19:46Z"
        },
        "body": "## Summary\n- Fix broken static Markdown links and convert placeholder example paths to code spans\n- Preserve destination-relative template links where generated artifacts need different relative paths\n- Align ADR references, project initiation deliverable count, and Specorator v0.2 status text\n- Update daily review issue frontmatter contract and mark the six local issue records resolved\n\n## Verification\n- Changed static-file local Markdown links resolve\n- Generated `discovery/<slug>/frame.md` method link resolves from its generated location\n- ADR label/path consistency scan: no mismatches found\n\nRefs docs/issues/2026-04-27-001 through 006.",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/21/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/21/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 24925102428,
      "node_id": "CE_lADOSNUxQM8AAAABAqJ6hc8AAAAFzabhXA",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/24925102428",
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
      "created_at": "2026-04-27T22:19:46Z",
      "state_reason": null,
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/21",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/21/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/21/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/21/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/21",
        "id": 4339169925,
        "node_id": "PR_kwDOSNUxQM7WIVjS",
        "number": 21,
        "title": "Fix 2026-04-27 documentation review issues",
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
        "created_at": "2026-04-27T22:09:51Z",
        "updated_at": "2026-04-27T22:19:48Z",
        "closed_at": "2026-04-27T22:19:46Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/21",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/21",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/21.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/21.patch",
          "merged_at": "2026-04-27T22:19:46Z"
        },
        "body": "## Summary\n- Fix broken static Markdown links and convert placeholder example paths to code spans\n- Preserve destination-relative template links where generated artifacts need different relative paths\n- Align ADR references, project initiation deliverable count, and Specorator v0.2 status text\n- Update daily review issue frontmatter contract and mark the six local issue records resolved\n\n## Verification\n- Changed static-file local Markdown links resolve\n- Generated `discovery/<slug>/frame.md` method link resolves from its generated location\n- ADR label/path consistency scan: no mismatches found\n\nRefs docs/issues/2026-04-27-001 through 006.",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/21/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/21/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 24925102410,
      "node_id": "ME_lADOSNUxQM8AAAABAqJ6hc8AAAAFzabhSg",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/24925102410",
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
      "commit_id": "8066af1a3cc68d7169eb3c3b088a25a86582a726",
      "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/8066af1a3cc68d7169eb3c3b088a25a86582a726",
      "created_at": "2026-04-27T22:19:46Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/21",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/21/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/21/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/21/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/21",
        "id": 4339169925,
        "node_id": "PR_kwDOSNUxQM7WIVjS",
        "number": 21,
        "title": "Fix 2026-04-27 documentation review issues",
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
        "created_at": "2026-04-27T22:09:51Z",
        "updated_at": "2026-04-27T22:19:48Z",
        "closed_at": "2026-04-27T22:19:46Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/21",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/21",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/21.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/21.patch",
          "merged_at": "2026-04-27T22:19:46Z"
        },
        "body": "## Summary\n- Fix broken static Markdown links and convert placeholder example paths to code spans\n- Preserve destination-relative template links where generated artifacts need different relative paths\n- Align ADR references, project initiation deliverable count, and Specorator v0.2 status text\n- Update daily review issue frontmatter contract and mark the six local issue records resolved\n\n## Verification\n- Changed static-file local Markdown links resolve\n- Generated `discovery/<slug>/frame.md` method link resolves from its generated location\n- ADR label/path consistency scan: no mismatches found\n\nRefs docs/issues/2026-04-27-001 through 006.",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/21/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/21/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    }
  ],
  "reviews": [
    {
      "id": 4184492304,
      "node_id": "PRR_kwDOSNUxQM75akkQ",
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
      "body": "\n### 💡 Codex Review\n\nHere are some automated review suggestions for this pull request.\n\n**Reviewed commit:** `a8bf7889ac`\n    \n\n<details> <summary>ℹ️ About Codex in GitHub</summary>\n<br/>\n\n[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you\n- Open a pull request for review\n- Mark a draft as ready\n- Comment \"@codex review\".\n\nIf Codex has suggestions, it will comment; otherwise it will react with 👍.\n\n\n\n\nCodex can also answer questions or update the PR. Try commenting \"@codex address that feedback\".\n            \n</details>",
      "state": "COMMENTED",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/21#pullrequestreview-4184492304",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/21",
      "author_association": "NONE",
      "_links": {
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/21#pullrequestreview-4184492304"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/21"
        }
      },
      "submitted_at": "2026-04-27T22:12:31Z",
      "commit_id": "a8bf7889acb01fad8a7833e474114359ccc24a17"
    },
    {
      "id": 4184513395,
      "node_id": "PRR_kwDOSNUxQM75aptz",
      "user": {
        "login": "Luis85",
        "id": 3923861,
        "node_id": "MDQ6VXNlcjM5MjM4NjE=",
        "avatar_url": "https://avatars.githubusercontent.com/u/3923861?u=9599694aa1ec73a4621b906356073e3fd02d27e4&v=4",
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
      "body": "",
      "state": "COMMENTED",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/21#pullrequestreview-4184513395",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/21",
      "author_association": "OWNER",
      "_links": {
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/21#pullrequestreview-4184513395"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/21"
        }
      },
      "submitted_at": "2026-04-27T22:17:38Z",
      "commit_id": "6e0456e380255e1f0edc57349ad219a72f4f053a"
    }
  ],
  "reviewComments": [
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3150462444",
      "pull_request_review_id": 4184492304,
      "id": 3150462444,
      "node_id": "PRRC_kwDOSNUxQM67yD3s",
      "diff_hunk": "@@ -15,7 +15,7 @@ updated: YYYY-MM-DD\n # Frame — <Sprint title>\n \n > Phase 1 — *Discover + Define.* Turn an outcome into testable opportunity statements.\n-> Methods used here are described in [`docs/discovery-track.md`](../../docs/discovery-track.md#5-method-library).\n+> Methods used here are described in [`docs/discovery-track.md`](../docs/discovery-track.md#5-method-library).",
      "path": "templates/discovery-frame-template.md",
      "commit_id": "a8bf7889acb01fad8a7833e474114359ccc24a17",
      "original_commit_id": "a8bf7889acb01fad8a7833e474114359ccc24a17",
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
      "body": "**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Keep frame template method link destination-relative**\n\nChanging the link to `../docs/discovery-track.md` makes it resolve only from `templates/`, but this template is used to generate `discovery/<slug>/frame.md` (see `.claude/commands/discovery/frame.md:16`), where the same relative link points to `discovery/docs/discovery-track.md` and breaks. This introduces a broken guidance link in newly generated discovery frames; the template should keep a path that is correct from the generated file location (e.g., `../../docs/...`).\n\nUseful? React with 👍 / 👎.",
      "created_at": "2026-04-27T22:12:31Z",
      "updated_at": "2026-04-27T22:12:31Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/21#discussion_r3150462444",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/21",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3150462444"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/21#discussion_r3150462444"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/21"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3150462444/reactions",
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
      "original_line": 18,
      "side": "RIGHT",
      "author_association": "NONE",
      "original_position": 5,
      "position": 1,
      "subject_type": "line"
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3150481005",
      "pull_request_review_id": 4184513395,
      "id": 3150481005,
      "node_id": "PRRC_kwDOSNUxQM67yIZt",
      "diff_hunk": "@@ -15,7 +15,7 @@ updated: YYYY-MM-DD\n # Frame — <Sprint title>\n \n > Phase 1 — *Discover + Define.* Turn an outcome into testable opportunity statements.\n-> Methods used here are described in [`docs/discovery-track.md`](../../docs/discovery-track.md#5-method-library).\n+> Methods used here are described in [`docs/discovery-track.md`](../docs/discovery-track.md#5-method-library).",
      "path": "templates/discovery-frame-template.md",
      "commit_id": "a8bf7889acb01fad8a7833e474114359ccc24a17",
      "original_commit_id": "a8bf7889acb01fad8a7833e474114359ccc24a17",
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
      "body": "Fixed in `6e0456e`. I restored this template link to `../../docs/discovery-track.md` so it resolves from the generated `discovery/<slug>/frame.md` location, and updated the issue note/PR verification to call out destination-relative template links.",
      "created_at": "2026-04-27T22:17:38Z",
      "updated_at": "2026-04-27T22:17:38Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/21#discussion_r3150481005",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/21",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3150481005"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/21#discussion_r3150481005"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/21"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3150481005/reactions",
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
      "original_line": 18,
      "side": "RIGHT",
      "in_reply_to_id": 3150462444,
      "author_association": "OWNER",
      "original_position": 5,
      "position": 1,
      "subject_type": "line"
    }
  ]
}
```

</details>
