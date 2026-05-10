---
number: 59
kind: pull-request
type: pull-request
type_locked: false
title: Add roadmap management track
aliases:
  - Add roadmap management track
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/59
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-04-28T21:43:14Z
updated_at: 2026-04-28T21:56:17Z
closed_at: 2026-04-28T21:56:15Z
comments_count: 0
events_count: 3
locked: false
feature_slug: null
stage: null
roadmap_status: cancelled
draft: false
merged: true
merged_at: 2026-04-28T21:56:15Z
merge_commit_sha: 7841a64e9485cbcd41c4d85823cff808446d1ea8
base_ref: main
head_ref: feat/roadmap-management
review_count: 2
review_comments_count: 2
commit_count: 3
changed_files: 26
additions: 1017
deletions: 3
tags:
  - kind/pull-request
  - type/pull-request
  - status/cancelled
---

# Add roadmap management track

Source: https://github.com/Luis85/agentic-workflow/pull/59

## Body

## Summary
- Add ADR-0012 and `docs/roadmap-management-track.md` for an opt-in roadmap workflow serving product management, project management, stakeholder alignment, and team communication.
- Add the `roadmap-manager` agent, `roadmap-management` conductor skill, and `/roadmap:*` commands for start, shape, align, communicate, and review.
- Add roadmap templates for state, strategy, Now/Next/Later board, delivery plan, stakeholder map, communication log, and decision log; update generated command and ADR indexes plus sink/specorator/README references.

## Verification
- `npm run verify`

## Notes
- The methodology doc includes follow-up automation candidates: `check:roadmaps`, evidence collection, communication digests, staleness review, and roadmap export.
- This PR intentionally keeps automation as documented follow-up rather than mixing new scripts into the initial workflow-track addition.

## Comments
_No comments._

## Issue Events

```json
[
  {
    "id": 24967059147,
    "node_id": "HRDE_lADOSNUxQM8AAAABAxEb9s8AAAAF0CcWyw",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/24967059147",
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
    "created_at": "2026-04-28T21:56:17Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/59",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/59/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/59/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/59/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/59",
      "id": 4346420214,
      "node_id": "PR_kwDOSNUxQM7WgBOd",
      "number": 59,
      "title": "Add roadmap management track",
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
      "created_at": "2026-04-28T21:43:14Z",
      "updated_at": "2026-04-28T21:56:17Z",
      "closed_at": "2026-04-28T21:56:15Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/59",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/59",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/59.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/59.patch",
        "merged_at": "2026-04-28T21:56:15Z"
      },
      "body": "## Summary\n- Add ADR-0012 and `docs/roadmap-management-track.md` for an opt-in roadmap workflow serving product management, project management, stakeholder alignment, and team communication.\n- Add the `roadmap-manager` agent, `roadmap-management` conductor skill, and `/roadmap:*` commands for start, shape, align, communicate, and review.\n- Add roadmap templates for state, strategy, Now/Next/Later board, delivery plan, stakeholder map, communication log, and decision log; update generated command and ADR indexes plus sink/specorator/README references.\n\n## Verification\n- `npm run verify`\n\n## Notes\n- The methodology doc includes follow-up automation candidates: `check:roadmaps`, evidence collection, communication digests, staleness review, and roadmap export.\n- This PR intentionally keeps automation as documented follow-up rather than mixing new scripts into the initial workflow-track addition.",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/59/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/59/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 24967058439,
    "node_id": "CE_lADOSNUxQM8AAAABAxEb9s8AAAAF0CcUBw",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/24967058439",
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
    "created_at": "2026-04-28T21:56:15Z",
    "state_reason": null,
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/59",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/59/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/59/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/59/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/59",
      "id": 4346420214,
      "node_id": "PR_kwDOSNUxQM7WgBOd",
      "number": 59,
      "title": "Add roadmap management track",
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
      "created_at": "2026-04-28T21:43:14Z",
      "updated_at": "2026-04-28T21:56:17Z",
      "closed_at": "2026-04-28T21:56:15Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/59",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/59",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/59.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/59.patch",
        "merged_at": "2026-04-28T21:56:15Z"
      },
      "body": "## Summary\n- Add ADR-0012 and `docs/roadmap-management-track.md` for an opt-in roadmap workflow serving product management, project management, stakeholder alignment, and team communication.\n- Add the `roadmap-manager` agent, `roadmap-management` conductor skill, and `/roadmap:*` commands for start, shape, align, communicate, and review.\n- Add roadmap templates for state, strategy, Now/Next/Later board, delivery plan, stakeholder map, communication log, and decision log; update generated command and ADR indexes plus sink/specorator/README references.\n\n## Verification\n- `npm run verify`\n\n## Notes\n- The methodology doc includes follow-up automation candidates: `check:roadmaps`, evidence collection, communication digests, staleness review, and roadmap export.\n- This PR intentionally keeps automation as documented follow-up rather than mixing new scripts into the initial workflow-track addition.",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/59/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/59/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 24967058397,
    "node_id": "ME_lADOSNUxQM8AAAABAxEb9s8AAAAF0CcT3Q",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/24967058397",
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
    "commit_id": "7841a64e9485cbcd41c4d85823cff808446d1ea8",
    "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/7841a64e9485cbcd41c4d85823cff808446d1ea8",
    "created_at": "2026-04-28T21:56:15Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/59",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/59/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/59/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/59/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/59",
      "id": 4346420214,
      "node_id": "PR_kwDOSNUxQM7WgBOd",
      "number": 59,
      "title": "Add roadmap management track",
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
      "created_at": "2026-04-28T21:43:14Z",
      "updated_at": "2026-04-28T21:56:17Z",
      "closed_at": "2026-04-28T21:56:15Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/59",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/59",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/59.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/59.patch",
        "merged_at": "2026-04-28T21:56:15Z"
      },
      "body": "## Summary\n- Add ADR-0012 and `docs/roadmap-management-track.md` for an opt-in roadmap workflow serving product management, project management, stakeholder alignment, and team communication.\n- Add the `roadmap-manager` agent, `roadmap-management` conductor skill, and `/roadmap:*` commands for start, shape, align, communicate, and review.\n- Add roadmap templates for state, strategy, Now/Next/Later board, delivery plan, stakeholder map, communication log, and decision log; update generated command and ADR indexes plus sink/specorator/README references.\n\n## Verification\n- `npm run verify`\n\n## Notes\n- The methodology doc includes follow-up automation candidates: `check:roadmaps`, evidence collection, communication digests, staleness review, and roadmap export.\n- This PR intentionally keeps automation as documented follow-up rather than mixing new scripts into the initial workflow-track addition.",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/59/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/59/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  }
]
```

## Reviews

### Review 4192690909

- Author: chatgpt-codex-connector[bot]
- State: COMMENTED
- Commit: d7e230c989e9cbaaadd50966bbfe839a0e695be9
- Submitted: 2026-04-28T21:47:33Z
- URL: https://github.com/Luis85/agentic-workflow/pull/59#pullrequestreview-4192690909


### 💡 Codex Review

Here are some automated review suggestions for this pull request.

**Reviewed commit:** `d7e230c989`
    

<details> <summary>ℹ️ About Codex in GitHub</summary>
<br/>

[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you
- Open a pull request for review
- Mark a draft as ready
- Comment "@codex review".

If Codex has suggestions, it will comment; otherwise it will react with 👍.




Codex can also answer questions or update the PR. Try commenting "@codex address that feedback".
            
</details>

### Review 4192726046

- Author: Luis85
- State: COMMENTED
- Commit: ad3676bb26bbe94c7cbc60a49e0c6eb2a3409a7a
- Submitted: 2026-04-28T21:52:53Z
- URL: https://github.com/Luis85/agentic-workflow/pull/59#pullrequestreview-4192726046

_No body._

## Review Comments

### Review Comment 3157420081

- Author: chatgpt-codex-connector[bot]
- Path: templates/roadmap-state-template.md
- Line: 6
- Commit: d7e230c989e9cbaaadd50966bbfe839a0e695be9
- Created: 2026-04-28T21:47:33Z
- Updated: 2026-04-28T21:47:33Z
- URL: https://github.com/Luis85/agentic-workflow/pull/59#discussion_r3157420081

```diff
@@ -0,0 +1,44 @@
+---
+roadmap: ~                # kebab-case slug
+status: active            # active | paused | done
+scope_type: mixed         # product | project | program | mixed
+last_review: ~            # ISO date of last roadmap review
+next_review: ~            # ISO date or cadence note
```

**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Restrict `next_review` to a parseable date**

Make `next_review` consistently ISO-formatted instead of allowing free-form cadence text, because both `/roadmap:review` and the `roadmap-management` skill rely on date comparisons (e.g., “in the future” / “today or earlier”) to decide whether to prompt or run a review. With values like `weekly Monday`, those guards become non-deterministic and can skip due reviews or prompt at the wrong time.

Useful? React with 👍 / 👎.

### Review Comment 3157444783

- Author: Luis85
- Path: templates/roadmap-state-template.md
- Line: 6
- Commit: d7e230c989e9cbaaadd50966bbfe839a0e695be9
- Created: 2026-04-28T21:52:53Z
- Updated: 2026-04-28T21:52:53Z
- URL: https://github.com/Luis85/agentic-workflow/pull/59#discussion_r3157444783

```diff
@@ -0,0 +1,44 @@
+---
+roadmap: ~                # kebab-case slug
+status: active            # active | paused | done
+scope_type: mixed         # product | project | program | mixed
+last_review: ~            # ISO date of last roadmap review
+next_review: ~            # ISO date or cadence note
```

Addressed in `ad3676bb26bbe94c7cbc60a49e0c6eb2a3409a7a`.

Changes made:
- `templates/roadmap-state-template.md` now requires `next_review` to be the ISO date of the next planned roadmap review.
- `/roadmap:review`, `roadmap-manager`, and the methodology doc now state that `last_review` and `next_review` must be parseable `YYYY-MM-DD` dates, with cadence stored in `roadmap-strategy.md` instead of state frontmatter.

Verification: `npm run verify` passed locally.

## Raw API Payload

<details>
<summary>JSON snapshot</summary>

```json
{
  "type": "pull_request",
  "item": {
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/59",
    "id": 3598717853,
    "node_id": "PR_kwDOSNUxQM7WgBOd",
    "html_url": "https://github.com/Luis85/agentic-workflow/pull/59",
    "diff_url": "https://github.com/Luis85/agentic-workflow/pull/59.diff",
    "patch_url": "https://github.com/Luis85/agentic-workflow/pull/59.patch",
    "issue_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/59",
    "number": 59,
    "state": "closed",
    "locked": false,
    "title": "Add roadmap management track",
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
    "body": "## Summary\n- Add ADR-0012 and `docs/roadmap-management-track.md` for an opt-in roadmap workflow serving product management, project management, stakeholder alignment, and team communication.\n- Add the `roadmap-manager` agent, `roadmap-management` conductor skill, and `/roadmap:*` commands for start, shape, align, communicate, and review.\n- Add roadmap templates for state, strategy, Now/Next/Later board, delivery plan, stakeholder map, communication log, and decision log; update generated command and ADR indexes plus sink/specorator/README references.\n\n## Verification\n- `npm run verify`\n\n## Notes\n- The methodology doc includes follow-up automation candidates: `check:roadmaps`, evidence collection, communication digests, staleness review, and roadmap export.\n- This PR intentionally keeps automation as documented follow-up rather than mixing new scripts into the initial workflow-track addition.",
    "created_at": "2026-04-28T21:43:14Z",
    "updated_at": "2026-04-28T21:56:17Z",
    "closed_at": "2026-04-28T21:56:15Z",
    "merged_at": "2026-04-28T21:56:15Z",
    "merge_commit_sha": "7841a64e9485cbcd41c4d85823cff808446d1ea8",
    "assignees": [],
    "requested_reviewers": [],
    "requested_teams": [],
    "labels": [],
    "milestone": null,
    "draft": false,
    "commits_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/59/commits",
    "review_comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/59/comments",
    "review_comment_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments{/number}",
    "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/59/comments",
    "statuses_url": "https://api.github.com/repos/Luis85/agentic-workflow/statuses/ad3676bb26bbe94c7cbc60a49e0c6eb2a3409a7a",
    "head": {
      "label": "Luis85:feat/roadmap-management",
      "ref": "feat/roadmap-management",
      "sha": "ad3676bb26bbe94c7cbc60a49e0c6eb2a3409a7a",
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
      "sha": "03e09470e5cc7601914b8e296ac212325d212052",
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
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/59"
      },
      "html": {
        "href": "https://github.com/Luis85/agentic-workflow/pull/59"
      },
      "issue": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/issues/59"
      },
      "comments": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/issues/59/comments"
      },
      "review_comments": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/59/comments"
      },
      "review_comment": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments{/number}"
      },
      "commits": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/59/commits"
      },
      "statuses": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/statuses/ad3676bb26bbe94c7cbc60a49e0c6eb2a3409a7a"
      }
    },
    "author_association": "OWNER",
    "auto_merge": null,
    "assignee": null,
    "active_lock_reason": null,
    "commits": 3,
    "changed_files": 26,
    "additions": 1017,
    "deletions": 3
  },
  "comments": [],
  "events": [
    {
      "id": 24967059147,
      "node_id": "HRDE_lADOSNUxQM8AAAABAxEb9s8AAAAF0CcWyw",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/24967059147",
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
      "created_at": "2026-04-28T21:56:17Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/59",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/59/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/59/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/59/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/59",
        "id": 4346420214,
        "node_id": "PR_kwDOSNUxQM7WgBOd",
        "number": 59,
        "title": "Add roadmap management track",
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
        "created_at": "2026-04-28T21:43:14Z",
        "updated_at": "2026-04-28T21:56:17Z",
        "closed_at": "2026-04-28T21:56:15Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/59",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/59",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/59.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/59.patch",
          "merged_at": "2026-04-28T21:56:15Z"
        },
        "body": "## Summary\n- Add ADR-0012 and `docs/roadmap-management-track.md` for an opt-in roadmap workflow serving product management, project management, stakeholder alignment, and team communication.\n- Add the `roadmap-manager` agent, `roadmap-management` conductor skill, and `/roadmap:*` commands for start, shape, align, communicate, and review.\n- Add roadmap templates for state, strategy, Now/Next/Later board, delivery plan, stakeholder map, communication log, and decision log; update generated command and ADR indexes plus sink/specorator/README references.\n\n## Verification\n- `npm run verify`\n\n## Notes\n- The methodology doc includes follow-up automation candidates: `check:roadmaps`, evidence collection, communication digests, staleness review, and roadmap export.\n- This PR intentionally keeps automation as documented follow-up rather than mixing new scripts into the initial workflow-track addition.",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/59/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/59/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 24967058439,
      "node_id": "CE_lADOSNUxQM8AAAABAxEb9s8AAAAF0CcUBw",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/24967058439",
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
      "created_at": "2026-04-28T21:56:15Z",
      "state_reason": null,
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/59",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/59/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/59/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/59/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/59",
        "id": 4346420214,
        "node_id": "PR_kwDOSNUxQM7WgBOd",
        "number": 59,
        "title": "Add roadmap management track",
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
        "created_at": "2026-04-28T21:43:14Z",
        "updated_at": "2026-04-28T21:56:17Z",
        "closed_at": "2026-04-28T21:56:15Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/59",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/59",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/59.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/59.patch",
          "merged_at": "2026-04-28T21:56:15Z"
        },
        "body": "## Summary\n- Add ADR-0012 and `docs/roadmap-management-track.md` for an opt-in roadmap workflow serving product management, project management, stakeholder alignment, and team communication.\n- Add the `roadmap-manager` agent, `roadmap-management` conductor skill, and `/roadmap:*` commands for start, shape, align, communicate, and review.\n- Add roadmap templates for state, strategy, Now/Next/Later board, delivery plan, stakeholder map, communication log, and decision log; update generated command and ADR indexes plus sink/specorator/README references.\n\n## Verification\n- `npm run verify`\n\n## Notes\n- The methodology doc includes follow-up automation candidates: `check:roadmaps`, evidence collection, communication digests, staleness review, and roadmap export.\n- This PR intentionally keeps automation as documented follow-up rather than mixing new scripts into the initial workflow-track addition.",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/59/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/59/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 24967058397,
      "node_id": "ME_lADOSNUxQM8AAAABAxEb9s8AAAAF0CcT3Q",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/24967058397",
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
      "commit_id": "7841a64e9485cbcd41c4d85823cff808446d1ea8",
      "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/7841a64e9485cbcd41c4d85823cff808446d1ea8",
      "created_at": "2026-04-28T21:56:15Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/59",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/59/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/59/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/59/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/59",
        "id": 4346420214,
        "node_id": "PR_kwDOSNUxQM7WgBOd",
        "number": 59,
        "title": "Add roadmap management track",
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
        "created_at": "2026-04-28T21:43:14Z",
        "updated_at": "2026-04-28T21:56:17Z",
        "closed_at": "2026-04-28T21:56:15Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/59",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/59",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/59.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/59.patch",
          "merged_at": "2026-04-28T21:56:15Z"
        },
        "body": "## Summary\n- Add ADR-0012 and `docs/roadmap-management-track.md` for an opt-in roadmap workflow serving product management, project management, stakeholder alignment, and team communication.\n- Add the `roadmap-manager` agent, `roadmap-management` conductor skill, and `/roadmap:*` commands for start, shape, align, communicate, and review.\n- Add roadmap templates for state, strategy, Now/Next/Later board, delivery plan, stakeholder map, communication log, and decision log; update generated command and ADR indexes plus sink/specorator/README references.\n\n## Verification\n- `npm run verify`\n\n## Notes\n- The methodology doc includes follow-up automation candidates: `check:roadmaps`, evidence collection, communication digests, staleness review, and roadmap export.\n- This PR intentionally keeps automation as documented follow-up rather than mixing new scripts into the initial workflow-track addition.",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/59/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/59/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    }
  ],
  "reviews": [
    {
      "id": 4192690909,
      "node_id": "PRR_kwDOSNUxQM7552Ld",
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
      "body": "\n### 💡 Codex Review\n\nHere are some automated review suggestions for this pull request.\n\n**Reviewed commit:** `d7e230c989`\n    \n\n<details> <summary>ℹ️ About Codex in GitHub</summary>\n<br/>\n\n[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you\n- Open a pull request for review\n- Mark a draft as ready\n- Comment \"@codex review\".\n\nIf Codex has suggestions, it will comment; otherwise it will react with 👍.\n\n\n\n\nCodex can also answer questions or update the PR. Try commenting \"@codex address that feedback\".\n            \n</details>",
      "state": "COMMENTED",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/59#pullrequestreview-4192690909",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/59",
      "author_association": "NONE",
      "_links": {
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/59#pullrequestreview-4192690909"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/59"
        }
      },
      "submitted_at": "2026-04-28T21:47:33Z",
      "commit_id": "d7e230c989e9cbaaadd50966bbfe839a0e695be9"
    },
    {
      "id": 4192726046,
      "node_id": "PRR_kwDOSNUxQM755-we",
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
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/59#pullrequestreview-4192726046",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/59",
      "author_association": "OWNER",
      "_links": {
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/59#pullrequestreview-4192726046"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/59"
        }
      },
      "submitted_at": "2026-04-28T21:52:53Z",
      "commit_id": "ad3676bb26bbe94c7cbc60a49e0c6eb2a3409a7a"
    }
  ],
  "reviewComments": [
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3157420081",
      "pull_request_review_id": 4192690909,
      "id": 3157420081,
      "node_id": "PRRC_kwDOSNUxQM68Mmgx",
      "diff_hunk": "@@ -0,0 +1,44 @@\n+---\n+roadmap: ~                # kebab-case slug\n+status: active            # active | paused | done\n+scope_type: mixed         # product | project | program | mixed\n+last_review: ~            # ISO date of last roadmap review\n+next_review: ~            # ISO date or cadence note",
      "path": "templates/roadmap-state-template.md",
      "commit_id": "d7e230c989e9cbaaadd50966bbfe839a0e695be9",
      "original_commit_id": "d7e230c989e9cbaaadd50966bbfe839a0e695be9",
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
      "body": "**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Restrict `next_review` to a parseable date**\n\nMake `next_review` consistently ISO-formatted instead of allowing free-form cadence text, because both `/roadmap:review` and the `roadmap-management` skill rely on date comparisons (e.g., “in the future” / “today or earlier”) to decide whether to prompt or run a review. With values like `weekly Monday`, those guards become non-deterministic and can skip due reviews or prompt at the wrong time.\n\nUseful? React with 👍 / 👎.",
      "created_at": "2026-04-28T21:47:33Z",
      "updated_at": "2026-04-28T21:47:33Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/59#discussion_r3157420081",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/59",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3157420081"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/59#discussion_r3157420081"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/59"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3157420081/reactions",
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
      "original_line": 6,
      "side": "RIGHT",
      "author_association": "NONE",
      "original_position": 6,
      "position": 1,
      "subject_type": "line"
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3157444783",
      "pull_request_review_id": 4192726046,
      "id": 3157444783,
      "node_id": "PRRC_kwDOSNUxQM68Msiv",
      "diff_hunk": "@@ -0,0 +1,44 @@\n+---\n+roadmap: ~                # kebab-case slug\n+status: active            # active | paused | done\n+scope_type: mixed         # product | project | program | mixed\n+last_review: ~            # ISO date of last roadmap review\n+next_review: ~            # ISO date or cadence note",
      "path": "templates/roadmap-state-template.md",
      "commit_id": "d7e230c989e9cbaaadd50966bbfe839a0e695be9",
      "original_commit_id": "d7e230c989e9cbaaadd50966bbfe839a0e695be9",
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
      "body": "Addressed in `ad3676bb26bbe94c7cbc60a49e0c6eb2a3409a7a`.\n\nChanges made:\n- `templates/roadmap-state-template.md` now requires `next_review` to be the ISO date of the next planned roadmap review.\n- `/roadmap:review`, `roadmap-manager`, and the methodology doc now state that `last_review` and `next_review` must be parseable `YYYY-MM-DD` dates, with cadence stored in `roadmap-strategy.md` instead of state frontmatter.\n\nVerification: `npm run verify` passed locally.",
      "created_at": "2026-04-28T21:52:53Z",
      "updated_at": "2026-04-28T21:52:53Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/59#discussion_r3157444783",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/59",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3157444783"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/59#discussion_r3157444783"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/59"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3157444783/reactions",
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
      "original_line": 6,
      "side": "RIGHT",
      "in_reply_to_id": 3157420081,
      "author_association": "OWNER",
      "original_position": 6,
      "position": 1,
      "subject_type": "line"
    }
  ]
}
```

</details>
