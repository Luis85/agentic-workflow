---
number: 354
kind: pull-request
type: pull-request
type_locked: false
title: "docs(adr): sweep proposed decision statuses"
aliases:
  - "docs(adr): sweep proposed decision statuses"
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/354
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-05-07T20:59:01Z
updated_at: 2026-05-08T09:11:18Z
closed_at: 2026-05-08T09:11:16Z
comments_count: 0
events_count: 3
locked: false
feature_slug: null
stage: null
roadmap_status: cancelled
draft: false
merged: true
merged_at: 2026-05-08T09:11:16Z
merge_commit_sha: ec2234d9bce615e9800e95fcb042cbcc02832464
base_ref: develop
head_ref: docs/issue-340-adr-status-sweep
review_count: 2
review_comments_count: 2
commit_count: 4
changed_files: 4
additions: 19
deletions: 9
tags:
  - kind/pull-request
  - type/pull-request
  - status/cancelled
---

# docs(adr): sweep proposed decision statuses

Source: https://github.com/Luis85/agentic-workflow/pull/354

## Body

## Summary

- Promotes implemented ADRs to accepted: ADR-0013 Obsidian UI layer, ADR-0022 issue-breakdown track, and ADR-0035 issue-draft track.
- Corrects ADR-0026's note now that issue-breakdown is accepted.
- Adds an ADR index disposition table for the intentionally still-proposed ADRs: ADR-0014, ADR-0025, and ADR-0030.
- Files follow-up #353 for a possible stale-proposed ADR warning/check.

## Verification

- `npm ci`
- `npm run check:adr-index`
- `npm run check:frontmatter`
- `npm run check:links`
- `npm run verify:changed`

## Linked issue

Closes #340

## Known limitations

- This PR does not accept ADR-0014, ADR-0025, or ADR-0030 because their acceptance conditions are not met.
- Automation for stale proposed ADR warnings is deferred to #353.

## Comments
_No comments._

## Issue Events

```json
[
  {
    "id": 25298923876,
    "node_id": "HRDE_lADOSNUxQM8AAAABBmDKb88AAAAF4-7xZA",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25298923876",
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
    "created_at": "2026-05-08T09:11:18Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/354",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/354/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/354/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/354/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/354",
      "id": 4401973871,
      "node_id": "PR_kwDOSNUxQM7ZTo0f",
      "number": 354,
      "title": "docs(adr): sweep proposed decision statuses",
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
      "created_at": "2026-05-07T20:59:01Z",
      "updated_at": "2026-05-08T09:11:18Z",
      "closed_at": "2026-05-08T09:11:16Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/354",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/354",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/354.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/354.patch",
        "merged_at": "2026-05-08T09:11:16Z"
      },
      "body": "## Summary\n\n- Promotes implemented ADRs to accepted: ADR-0013 Obsidian UI layer, ADR-0022 issue-breakdown track, and ADR-0035 issue-draft track.\n- Corrects ADR-0026's note now that issue-breakdown is accepted.\n- Adds an ADR index disposition table for the intentionally still-proposed ADRs: ADR-0014, ADR-0025, and ADR-0030.\n- Files follow-up #353 for a possible stale-proposed ADR warning/check.\n\n## Verification\n\n- `npm ci`\n- `npm run check:adr-index`\n- `npm run check:frontmatter`\n- `npm run check:links`\n- `npm run verify:changed`\n\n## Linked issue\n\nCloses #340\n\n## Known limitations\n\n- This PR does not accept ADR-0014, ADR-0025, or ADR-0030 because their acceptance conditions are not met.\n- Automation for stale proposed ADR warnings is deferred to #353.",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/354/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/354/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25298922514,
    "node_id": "CE_lADOSNUxQM8AAAABBmDKb88AAAAF4-7sEg",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25298922514",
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
    "created_at": "2026-05-08T09:11:16Z",
    "state_reason": null,
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/354",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/354/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/354/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/354/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/354",
      "id": 4401973871,
      "node_id": "PR_kwDOSNUxQM7ZTo0f",
      "number": 354,
      "title": "docs(adr): sweep proposed decision statuses",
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
      "created_at": "2026-05-07T20:59:01Z",
      "updated_at": "2026-05-08T09:11:18Z",
      "closed_at": "2026-05-08T09:11:16Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/354",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/354",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/354.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/354.patch",
        "merged_at": "2026-05-08T09:11:16Z"
      },
      "body": "## Summary\n\n- Promotes implemented ADRs to accepted: ADR-0013 Obsidian UI layer, ADR-0022 issue-breakdown track, and ADR-0035 issue-draft track.\n- Corrects ADR-0026's note now that issue-breakdown is accepted.\n- Adds an ADR index disposition table for the intentionally still-proposed ADRs: ADR-0014, ADR-0025, and ADR-0030.\n- Files follow-up #353 for a possible stale-proposed ADR warning/check.\n\n## Verification\n\n- `npm ci`\n- `npm run check:adr-index`\n- `npm run check:frontmatter`\n- `npm run check:links`\n- `npm run verify:changed`\n\n## Linked issue\n\nCloses #340\n\n## Known limitations\n\n- This PR does not accept ADR-0014, ADR-0025, or ADR-0030 because their acceptance conditions are not met.\n- Automation for stale proposed ADR warnings is deferred to #353.",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/354/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/354/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25298922460,
    "node_id": "ME_lADOSNUxQM8AAAABBmDKb88AAAAF4-7r3A",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25298922460",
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
    "commit_id": "ec2234d9bce615e9800e95fcb042cbcc02832464",
    "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/ec2234d9bce615e9800e95fcb042cbcc02832464",
    "created_at": "2026-05-08T09:11:16Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/354",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/354/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/354/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/354/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/354",
      "id": 4401973871,
      "node_id": "PR_kwDOSNUxQM7ZTo0f",
      "number": 354,
      "title": "docs(adr): sweep proposed decision statuses",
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
      "created_at": "2026-05-07T20:59:01Z",
      "updated_at": "2026-05-08T09:11:18Z",
      "closed_at": "2026-05-08T09:11:16Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/354",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/354",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/354.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/354.patch",
        "merged_at": "2026-05-08T09:11:16Z"
      },
      "body": "## Summary\n\n- Promotes implemented ADRs to accepted: ADR-0013 Obsidian UI layer, ADR-0022 issue-breakdown track, and ADR-0035 issue-draft track.\n- Corrects ADR-0026's note now that issue-breakdown is accepted.\n- Adds an ADR index disposition table for the intentionally still-proposed ADRs: ADR-0014, ADR-0025, and ADR-0030.\n- Files follow-up #353 for a possible stale-proposed ADR warning/check.\n\n## Verification\n\n- `npm ci`\n- `npm run check:adr-index`\n- `npm run check:frontmatter`\n- `npm run check:links`\n- `npm run verify:changed`\n\n## Linked issue\n\nCloses #340\n\n## Known limitations\n\n- This PR does not accept ADR-0014, ADR-0025, or ADR-0030 because their acceptance conditions are not met.\n- Automation for stale proposed ADR warnings is deferred to #353.",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/354/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/354/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  }
]
```

## Reviews

### Review 4247698628

- Author: chatgpt-codex-connector[bot]
- State: COMMENTED
- Commit: d68c51ec5186e570e6fa5ebac9fb1180580ba968
- Submitted: 2026-05-07T21:00:17Z
- URL: https://github.com/Luis85/agentic-workflow/pull/354#pullrequestreview-4247698628


### 💡 Codex Review

Here are some automated review suggestions for this pull request.

**Reviewed commit:** `d68c51ec51`
    

<details> <summary>ℹ️ About Codex in GitHub</summary>
<br/>

[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you
- Open a pull request for review
- Mark a draft as ready
- Comment "@codex review".

If Codex has suggestions, it will comment; otherwise it will react with 👍.




Codex can also answer questions or update the PR. Try commenting "@codex address that feedback".
            
</details>

### Review 4247832157

- Author: Luis85
- State: COMMENTED
- Commit: 5d925f59b37bd263fa6645e9bd6294c497384092
- Submitted: 2026-05-07T21:23:52Z
- URL: https://github.com/Luis85/agentic-workflow/pull/354#pullrequestreview-4247832157

_No body._

## Review Comments

### Review Comment 3204662827

- Author: chatgpt-codex-connector[bot]
- Path: docs/adr/0026-freeze-v1-workflow-track-taxonomy.md
- Line: 96
- Commit: d68c51ec5186e570e6fa5ebac9fb1180580ba968
- Created: 2026-05-07T21:00:17Z
- Updated: 2026-05-07T21:00:17Z
- URL: https://github.com/Luis85/agentic-workflow/pull/354#discussion_r3204662827

```diff
@@ -93,7 +93,7 @@ This ADR is the canonical source for track count and classification. Other docs
 
 ### Neutral
 
-- Issue Breakdown remains proposed under ADR-0022 but is still counted because it has already shipped as a first-party opt-in track surface.
+- Issue Breakdown is accepted under ADR-0022 and counted because it has already shipped as a first-party opt-in track surface.
```

**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Keep ADR-0026 body immutable**

This line edits the narrative text of an already accepted ADR, but the repository’s ADR policy states that ADR bodies are immutable and only status/superseded pointers may be updated after acceptance. Changing historical rationale in-place weakens traceability for references that rely on ADR-0026 as the canonical taxonomy decision; this should be recorded via a new/superseding ADR or in external index metadata instead of modifying the ADR body.

Useful? React with 👍 / 👎.

### Review Comment 3204786961

- Author: Luis85
- Path: docs/adr/0026-freeze-v1-workflow-track-taxonomy.md
- Line: 96
- Commit: d68c51ec5186e570e6fa5ebac9fb1180580ba968
- Created: 2026-05-07T21:23:52Z
- Updated: 2026-05-07T21:23:52Z
- URL: https://github.com/Luis85/agentic-workflow/pull/354#discussion_r3204786961

```diff
@@ -93,7 +93,7 @@ This ADR is the canonical source for track count and classification. Other docs
 
 ### Neutral
 
-- Issue Breakdown remains proposed under ADR-0022 but is still counted because it has already shipped as a first-party opt-in track surface.
+- Issue Breakdown is accepted under ADR-0022 and counted because it has already shipped as a first-party opt-in track surface.
```

Fixed in `5d925f59b37bd263fa6645e9bd6294c497384092`. I restored the ADR-0026 body text so the accepted ADR remains immutable; the current ADR-0022 disposition remains recorded in the generated ADR index and proposed-disposition table instead. Verified with `npm run check:adr-index`, `npm run check:links`, and `npm run verify:changed`.

## Raw API Payload

<details>
<summary>JSON snapshot</summary>

```json
{
  "type": "pull_request",
  "item": {
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/354",
    "id": 3645803807,
    "node_id": "PR_kwDOSNUxQM7ZTo0f",
    "html_url": "https://github.com/Luis85/agentic-workflow/pull/354",
    "diff_url": "https://github.com/Luis85/agentic-workflow/pull/354.diff",
    "patch_url": "https://github.com/Luis85/agentic-workflow/pull/354.patch",
    "issue_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/354",
    "number": 354,
    "state": "closed",
    "locked": false,
    "title": "docs(adr): sweep proposed decision statuses",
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
    "body": "## Summary\n\n- Promotes implemented ADRs to accepted: ADR-0013 Obsidian UI layer, ADR-0022 issue-breakdown track, and ADR-0035 issue-draft track.\n- Corrects ADR-0026's note now that issue-breakdown is accepted.\n- Adds an ADR index disposition table for the intentionally still-proposed ADRs: ADR-0014, ADR-0025, and ADR-0030.\n- Files follow-up #353 for a possible stale-proposed ADR warning/check.\n\n## Verification\n\n- `npm ci`\n- `npm run check:adr-index`\n- `npm run check:frontmatter`\n- `npm run check:links`\n- `npm run verify:changed`\n\n## Linked issue\n\nCloses #340\n\n## Known limitations\n\n- This PR does not accept ADR-0014, ADR-0025, or ADR-0030 because their acceptance conditions are not met.\n- Automation for stale proposed ADR warnings is deferred to #353.",
    "created_at": "2026-05-07T20:59:01Z",
    "updated_at": "2026-05-08T09:11:18Z",
    "closed_at": "2026-05-08T09:11:16Z",
    "merged_at": "2026-05-08T09:11:16Z",
    "merge_commit_sha": "ec2234d9bce615e9800e95fcb042cbcc02832464",
    "assignees": [],
    "requested_reviewers": [],
    "requested_teams": [],
    "labels": [],
    "milestone": null,
    "draft": false,
    "commits_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/354/commits",
    "review_comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/354/comments",
    "review_comment_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments{/number}",
    "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/354/comments",
    "statuses_url": "https://api.github.com/repos/Luis85/agentic-workflow/statuses/5e6984b30b412dd46e09a34451acf40c97005503",
    "head": {
      "label": "Luis85:docs/issue-340-adr-status-sweep",
      "ref": "docs/issue-340-adr-status-sweep",
      "sha": "5e6984b30b412dd46e09a34451acf40c97005503",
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
      "sha": "37356d576fb4f247180d5383859565d2e0b97c37",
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
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/354"
      },
      "html": {
        "href": "https://github.com/Luis85/agentic-workflow/pull/354"
      },
      "issue": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/issues/354"
      },
      "comments": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/issues/354/comments"
      },
      "review_comments": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/354/comments"
      },
      "review_comment": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments{/number}"
      },
      "commits": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/354/commits"
      },
      "statuses": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/statuses/5e6984b30b412dd46e09a34451acf40c97005503"
      }
    },
    "author_association": "OWNER",
    "auto_merge": null,
    "assignee": null,
    "active_lock_reason": null,
    "commits": 4,
    "changed_files": 4,
    "additions": 19,
    "deletions": 9
  },
  "comments": [],
  "events": [
    {
      "id": 25298923876,
      "node_id": "HRDE_lADOSNUxQM8AAAABBmDKb88AAAAF4-7xZA",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25298923876",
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
      "created_at": "2026-05-08T09:11:18Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/354",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/354/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/354/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/354/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/354",
        "id": 4401973871,
        "node_id": "PR_kwDOSNUxQM7ZTo0f",
        "number": 354,
        "title": "docs(adr): sweep proposed decision statuses",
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
        "created_at": "2026-05-07T20:59:01Z",
        "updated_at": "2026-05-08T09:11:18Z",
        "closed_at": "2026-05-08T09:11:16Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/354",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/354",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/354.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/354.patch",
          "merged_at": "2026-05-08T09:11:16Z"
        },
        "body": "## Summary\n\n- Promotes implemented ADRs to accepted: ADR-0013 Obsidian UI layer, ADR-0022 issue-breakdown track, and ADR-0035 issue-draft track.\n- Corrects ADR-0026's note now that issue-breakdown is accepted.\n- Adds an ADR index disposition table for the intentionally still-proposed ADRs: ADR-0014, ADR-0025, and ADR-0030.\n- Files follow-up #353 for a possible stale-proposed ADR warning/check.\n\n## Verification\n\n- `npm ci`\n- `npm run check:adr-index`\n- `npm run check:frontmatter`\n- `npm run check:links`\n- `npm run verify:changed`\n\n## Linked issue\n\nCloses #340\n\n## Known limitations\n\n- This PR does not accept ADR-0014, ADR-0025, or ADR-0030 because their acceptance conditions are not met.\n- Automation for stale proposed ADR warnings is deferred to #353.",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/354/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/354/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25298922514,
      "node_id": "CE_lADOSNUxQM8AAAABBmDKb88AAAAF4-7sEg",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25298922514",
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
      "created_at": "2026-05-08T09:11:16Z",
      "state_reason": null,
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/354",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/354/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/354/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/354/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/354",
        "id": 4401973871,
        "node_id": "PR_kwDOSNUxQM7ZTo0f",
        "number": 354,
        "title": "docs(adr): sweep proposed decision statuses",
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
        "created_at": "2026-05-07T20:59:01Z",
        "updated_at": "2026-05-08T09:11:18Z",
        "closed_at": "2026-05-08T09:11:16Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/354",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/354",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/354.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/354.patch",
          "merged_at": "2026-05-08T09:11:16Z"
        },
        "body": "## Summary\n\n- Promotes implemented ADRs to accepted: ADR-0013 Obsidian UI layer, ADR-0022 issue-breakdown track, and ADR-0035 issue-draft track.\n- Corrects ADR-0026's note now that issue-breakdown is accepted.\n- Adds an ADR index disposition table for the intentionally still-proposed ADRs: ADR-0014, ADR-0025, and ADR-0030.\n- Files follow-up #353 for a possible stale-proposed ADR warning/check.\n\n## Verification\n\n- `npm ci`\n- `npm run check:adr-index`\n- `npm run check:frontmatter`\n- `npm run check:links`\n- `npm run verify:changed`\n\n## Linked issue\n\nCloses #340\n\n## Known limitations\n\n- This PR does not accept ADR-0014, ADR-0025, or ADR-0030 because their acceptance conditions are not met.\n- Automation for stale proposed ADR warnings is deferred to #353.",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/354/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/354/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25298922460,
      "node_id": "ME_lADOSNUxQM8AAAABBmDKb88AAAAF4-7r3A",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25298922460",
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
      "commit_id": "ec2234d9bce615e9800e95fcb042cbcc02832464",
      "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/ec2234d9bce615e9800e95fcb042cbcc02832464",
      "created_at": "2026-05-08T09:11:16Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/354",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/354/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/354/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/354/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/354",
        "id": 4401973871,
        "node_id": "PR_kwDOSNUxQM7ZTo0f",
        "number": 354,
        "title": "docs(adr): sweep proposed decision statuses",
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
        "created_at": "2026-05-07T20:59:01Z",
        "updated_at": "2026-05-08T09:11:18Z",
        "closed_at": "2026-05-08T09:11:16Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/354",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/354",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/354.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/354.patch",
          "merged_at": "2026-05-08T09:11:16Z"
        },
        "body": "## Summary\n\n- Promotes implemented ADRs to accepted: ADR-0013 Obsidian UI layer, ADR-0022 issue-breakdown track, and ADR-0035 issue-draft track.\n- Corrects ADR-0026's note now that issue-breakdown is accepted.\n- Adds an ADR index disposition table for the intentionally still-proposed ADRs: ADR-0014, ADR-0025, and ADR-0030.\n- Files follow-up #353 for a possible stale-proposed ADR warning/check.\n\n## Verification\n\n- `npm ci`\n- `npm run check:adr-index`\n- `npm run check:frontmatter`\n- `npm run check:links`\n- `npm run verify:changed`\n\n## Linked issue\n\nCloses #340\n\n## Known limitations\n\n- This PR does not accept ADR-0014, ADR-0025, or ADR-0030 because their acceptance conditions are not met.\n- Automation for stale proposed ADR warnings is deferred to #353.",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/354/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/354/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    }
  ],
  "reviews": [
    {
      "id": 4247698628,
      "node_id": "PRR_kwDOSNUxQM79LrzE",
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
      "body": "\n### 💡 Codex Review\n\nHere are some automated review suggestions for this pull request.\n\n**Reviewed commit:** `d68c51ec51`\n    \n\n<details> <summary>ℹ️ About Codex in GitHub</summary>\n<br/>\n\n[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you\n- Open a pull request for review\n- Mark a draft as ready\n- Comment \"@codex review\".\n\nIf Codex has suggestions, it will comment; otherwise it will react with 👍.\n\n\n\n\nCodex can also answer questions or update the PR. Try commenting \"@codex address that feedback\".\n            \n</details>",
      "state": "COMMENTED",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/354#pullrequestreview-4247698628",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/354",
      "author_association": "NONE",
      "_links": {
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/354#pullrequestreview-4247698628"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/354"
        }
      },
      "submitted_at": "2026-05-07T21:00:17Z",
      "commit_id": "d68c51ec5186e570e6fa5ebac9fb1180580ba968"
    },
    {
      "id": 4247832157,
      "node_id": "PRR_kwDOSNUxQM79MMZd",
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
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/354#pullrequestreview-4247832157",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/354",
      "author_association": "OWNER",
      "_links": {
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/354#pullrequestreview-4247832157"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/354"
        }
      },
      "submitted_at": "2026-05-07T21:23:52Z",
      "commit_id": "5d925f59b37bd263fa6645e9bd6294c497384092"
    }
  ],
  "reviewComments": [
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3204662827",
      "pull_request_review_id": 4247698628,
      "id": 3204662827,
      "node_id": "PRRC_kwDOSNUxQM6_A0Yr",
      "diff_hunk": "@@ -93,7 +93,7 @@ This ADR is the canonical source for track count and classification. Other docs\n \n ### Neutral\n \n-- Issue Breakdown remains proposed under ADR-0022 but is still counted because it has already shipped as a first-party opt-in track surface.\n+- Issue Breakdown is accepted under ADR-0022 and counted because it has already shipped as a first-party opt-in track surface.",
      "path": "docs/adr/0026-freeze-v1-workflow-track-taxonomy.md",
      "commit_id": "d68c51ec5186e570e6fa5ebac9fb1180580ba968",
      "original_commit_id": "d68c51ec5186e570e6fa5ebac9fb1180580ba968",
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
      "body": "**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Keep ADR-0026 body immutable**\n\nThis line edits the narrative text of an already accepted ADR, but the repository’s ADR policy states that ADR bodies are immutable and only status/superseded pointers may be updated after acceptance. Changing historical rationale in-place weakens traceability for references that rely on ADR-0026 as the canonical taxonomy decision; this should be recorded via a new/superseding ADR or in external index metadata instead of modifying the ADR body.\n\nUseful? React with 👍 / 👎.",
      "created_at": "2026-05-07T21:00:17Z",
      "updated_at": "2026-05-07T21:00:17Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/354#discussion_r3204662827",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/354",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3204662827"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/354#discussion_r3204662827"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/354"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3204662827/reactions",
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
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3204786961",
      "pull_request_review_id": 4247832157,
      "id": 3204786961,
      "node_id": "PRRC_kwDOSNUxQM6_BSsR",
      "diff_hunk": "@@ -93,7 +93,7 @@ This ADR is the canonical source for track count and classification. Other docs\n \n ### Neutral\n \n-- Issue Breakdown remains proposed under ADR-0022 but is still counted because it has already shipped as a first-party opt-in track surface.\n+- Issue Breakdown is accepted under ADR-0022 and counted because it has already shipped as a first-party opt-in track surface.",
      "path": "docs/adr/0026-freeze-v1-workflow-track-taxonomy.md",
      "commit_id": "d68c51ec5186e570e6fa5ebac9fb1180580ba968",
      "original_commit_id": "d68c51ec5186e570e6fa5ebac9fb1180580ba968",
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
      "body": "Fixed in `5d925f59b37bd263fa6645e9bd6294c497384092`. I restored the ADR-0026 body text so the accepted ADR remains immutable; the current ADR-0022 disposition remains recorded in the generated ADR index and proposed-disposition table instead. Verified with `npm run check:adr-index`, `npm run check:links`, and `npm run verify:changed`.",
      "created_at": "2026-05-07T21:23:52Z",
      "updated_at": "2026-05-07T21:23:52Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/354#discussion_r3204786961",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/354",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3204786961"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/354#discussion_r3204786961"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/354"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3204786961/reactions",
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
      "in_reply_to_id": 3204662827,
      "author_association": "OWNER",
      "original_position": 5,
      "position": 1,
      "subject_type": "line"
    }
  ]
}
```

</details>
