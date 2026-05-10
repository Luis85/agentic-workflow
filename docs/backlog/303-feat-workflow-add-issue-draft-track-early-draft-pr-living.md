---
number: 303
kind: pull-request
type: pull-request
type_locked: false
title: "feat(workflow): add issue-draft track — early draft PR + living PRD from /spec:idea"
aliases:
  - "feat(workflow): add issue-draft track — early draft PR + living PRD from /spec:idea"
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/303
author: Luis85
labels:
  - roadmap:issue-draft-track
milestone: null
assignees: []
created_at: 2026-05-03T23:20:55Z
updated_at: 2026-05-05T21:04:09Z
closed_at: 2026-05-05T21:04:07Z
comments_count: 3
events_count: 11
locked: false
feature_slug: null
stage: null
roadmap_status: cancelled
draft: false
merged: true
merged_at: 2026-05-05T21:04:07Z
merge_commit_sha: e11209df2a69f0c9bbddeb32f73a9a75e07fe4e8
base_ref: develop
head_ref: feat/issue-draft-track
review_count: 7
review_comments_count: 10
commit_count: 22
changed_files: 29
additions: 2436
deletions: 22
tags:
  - roadmap:issue-draft-track
  - kind/pull-request
  - type/pull-request
  - status/cancelled
---

# feat(workflow): add issue-draft track — early draft PR + living PRD from /spec:idea

Source: https://github.com/Luis85/agentic-workflow/pull/303

## Body

<!-- BEGIN issue-draft-pr:issue-draft-track -->
## Draft: issue-draft track — early draft PR + living PRD

Refs #302

**Current stage:** `idea`

## Spec lineage

- Idea / Design: `docs/superpowers/specs/2026-05-04-issue-draft-track-design.md`
- Research: *(pending)*
- Requirements: *(pending)*
- Design: *(pending)*
- Spec: *(pending)*
- Tasks: *(pending)*
<!-- END issue-draft-pr:issue-draft-track -->

---

## Open questions / feedback welcome

*(free-form — this section is never overwritten by automation)*

---

## Summary

Adds the **issue-draft track**: a new opt-in Specorator track that opens a draft PR immediately after `/spec:idea` completes and keeps both the issue body (as a living PRD) and the draft PR body in sync as each subsequent stage completes.

New surfaces:
- `/issue:draft <n>` conductor + slash command + specialist agent
- `issue-pr-sync` shared skill (first skill-invoked-by-skills pattern in this repo)
- PRD and draft PR body templates
- Methodology doc + ADR

Additive changes to existing surfaces:
- Stage conductors 2–6 (`spec:research` → `spec:tasks`) each get one non-fatal final step
- `/issue:breakdown` gets one additive final step (after Step 9.5)

Design spec: `docs/superpowers/specs/2026-05-04-issue-draft-track-design.md`

## Comments

### Comment 4367543726

- Author: Luis85
- Created: 2026-05-04T00:20:13Z
- Updated: 2026-05-04T00:20:13Z
- URL: https://github.com/Luis85/agentic-workflow/pull/303#issuecomment-4367543726

@codex review

### Comment 4382996375

- Author: Luis85
- Created: 2026-05-05T20:58:55Z
- Updated: 2026-05-05T20:58:55Z
- URL: https://github.com/Luis85/agentic-workflow/pull/303#issuecomment-4382996375

@codex review

### Comment 4383012435

- Author: chatgpt-codex-connector[bot]
- Created: 2026-05-05T21:01:42Z
- Updated: 2026-05-05T21:01:42Z
- URL: https://github.com/Luis85/agentic-workflow/pull/303#issuecomment-4383012435

Codex Review: Didn't find any major issues. Can't wait for the next one!

<details> <summary>ℹ️ About Codex in GitHub</summary>
<br/>

[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you
- Open a pull request for review
- Mark a draft as ready
- Comment "@codex review".

If Codex has suggestions, it will comment; otherwise it will react with 👍.




Codex can also answer questions or update the PR. Try commenting "@codex address that feedback".
            
</details>

## Issue Events

```json
[
  {
    "id": 25194219078,
    "node_id": "HRDE_lADOSNUxQM8AAAABBKqkjM8AAAAF3bFGRg",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25194219078",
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
    "created_at": "2026-05-05T21:04:09Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/303",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/303/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/303/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/303/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/303",
      "id": 4373259404,
      "node_id": "PR_kwDOSNUxQM7X1s2d",
      "number": 303,
      "title": "feat(workflow): add issue-draft track — early draft PR + living PRD from /spec:idea",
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
          "id": 10872207631,
          "node_id": "LA_kwDOSNUxQM8AAAACiAi5Dw",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap:issue-draft-track",
          "name": "roadmap:issue-draft-track",
          "color": "22d3ee",
          "default": false,
          "description": "Issue-draft track — early draft PR plus living PRD updated each spec stage"
        }
      ],
      "state": "closed",
      "locked": false,
      "assignees": [],
      "milestone": null,
      "comments": 3,
      "created_at": "2026-05-03T23:20:55Z",
      "updated_at": "2026-05-05T21:04:09Z",
      "closed_at": "2026-05-05T21:04:07Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/303",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/303",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/303.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/303.patch",
        "merged_at": "2026-05-05T21:04:07Z"
      },
      "body": "<!-- BEGIN issue-draft-pr:issue-draft-track -->\n## Draft: issue-draft track — early draft PR + living PRD\n\nRefs #302\n\n**Current stage:** `idea`\n\n## Spec lineage\n\n- Idea / Design: `docs/superpowers/specs/2026-05-04-issue-draft-track-design.md`\n- Research: *(pending)*\n- Requirements: *(pending)*\n- Design: *(pending)*\n- Spec: *(pending)*\n- Tasks: *(pending)*\n<!-- END issue-draft-pr:issue-draft-track -->\n\n---\n\n## Open questions / feedback welcome\n\n*(free-form — this section is never overwritten by automation)*\n\n---\n\n## Summary\n\nAdds the **issue-draft track**: a new opt-in Specorator track that opens a draft PR immediately after `/spec:idea` completes and keeps both the issue body (as a living PRD) and the draft PR body in sync as each subsequent stage completes.\n\nNew surfaces:\n- `/issue:draft <n>` conductor + slash command + specialist agent\n- `issue-pr-sync` shared skill (first skill-invoked-by-skills pattern in this repo)\n- PRD and draft PR body templates\n- Methodology doc + ADR\n\nAdditive changes to existing surfaces:\n- Stage conductors 2–6 (`spec:research` → `spec:tasks`) each get one non-fatal final step\n- `/issue:breakdown` gets one additive final step (after Step 9.5)\n\nDesign spec: `docs/superpowers/specs/2026-05-04-issue-draft-track-design.md`",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/303/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/303/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25194218286,
    "node_id": "CE_lADOSNUxQM8AAAABBKqkjM8AAAAF3bFDLg",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25194218286",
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
    "created_at": "2026-05-05T21:04:08Z",
    "state_reason": null,
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/303",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/303/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/303/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/303/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/303",
      "id": 4373259404,
      "node_id": "PR_kwDOSNUxQM7X1s2d",
      "number": 303,
      "title": "feat(workflow): add issue-draft track — early draft PR + living PRD from /spec:idea",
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
          "id": 10872207631,
          "node_id": "LA_kwDOSNUxQM8AAAACiAi5Dw",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap:issue-draft-track",
          "name": "roadmap:issue-draft-track",
          "color": "22d3ee",
          "default": false,
          "description": "Issue-draft track — early draft PR plus living PRD updated each spec stage"
        }
      ],
      "state": "closed",
      "locked": false,
      "assignees": [],
      "milestone": null,
      "comments": 3,
      "created_at": "2026-05-03T23:20:55Z",
      "updated_at": "2026-05-05T21:04:09Z",
      "closed_at": "2026-05-05T21:04:07Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/303",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/303",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/303.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/303.patch",
        "merged_at": "2026-05-05T21:04:07Z"
      },
      "body": "<!-- BEGIN issue-draft-pr:issue-draft-track -->\n## Draft: issue-draft track — early draft PR + living PRD\n\nRefs #302\n\n**Current stage:** `idea`\n\n## Spec lineage\n\n- Idea / Design: `docs/superpowers/specs/2026-05-04-issue-draft-track-design.md`\n- Research: *(pending)*\n- Requirements: *(pending)*\n- Design: *(pending)*\n- Spec: *(pending)*\n- Tasks: *(pending)*\n<!-- END issue-draft-pr:issue-draft-track -->\n\n---\n\n## Open questions / feedback welcome\n\n*(free-form — this section is never overwritten by automation)*\n\n---\n\n## Summary\n\nAdds the **issue-draft track**: a new opt-in Specorator track that opens a draft PR immediately after `/spec:idea` completes and keeps both the issue body (as a living PRD) and the draft PR body in sync as each subsequent stage completes.\n\nNew surfaces:\n- `/issue:draft <n>` conductor + slash command + specialist agent\n- `issue-pr-sync` shared skill (first skill-invoked-by-skills pattern in this repo)\n- PRD and draft PR body templates\n- Methodology doc + ADR\n\nAdditive changes to existing surfaces:\n- Stage conductors 2–6 (`spec:research` → `spec:tasks`) each get one non-fatal final step\n- `/issue:breakdown` gets one additive final step (after Step 9.5)\n\nDesign spec: `docs/superpowers/specs/2026-05-04-issue-draft-track-design.md`",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/303/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/303/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25194218241,
    "node_id": "ME_lADOSNUxQM8AAAABBKqkjM8AAAAF3bFDAQ",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25194218241",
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
    "commit_id": "e11209df2a69f0c9bbddeb32f73a9a75e07fe4e8",
    "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/e11209df2a69f0c9bbddeb32f73a9a75e07fe4e8",
    "created_at": "2026-05-05T21:04:07Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/303",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/303/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/303/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/303/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/303",
      "id": 4373259404,
      "node_id": "PR_kwDOSNUxQM7X1s2d",
      "number": 303,
      "title": "feat(workflow): add issue-draft track — early draft PR + living PRD from /spec:idea",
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
          "id": 10872207631,
          "node_id": "LA_kwDOSNUxQM8AAAACiAi5Dw",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap:issue-draft-track",
          "name": "roadmap:issue-draft-track",
          "color": "22d3ee",
          "default": false,
          "description": "Issue-draft track — early draft PR plus living PRD updated each spec stage"
        }
      ],
      "state": "closed",
      "locked": false,
      "assignees": [],
      "milestone": null,
      "comments": 3,
      "created_at": "2026-05-03T23:20:55Z",
      "updated_at": "2026-05-05T21:04:09Z",
      "closed_at": "2026-05-05T21:04:07Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/303",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/303",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/303.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/303.patch",
        "merged_at": "2026-05-05T21:04:07Z"
      },
      "body": "<!-- BEGIN issue-draft-pr:issue-draft-track -->\n## Draft: issue-draft track — early draft PR + living PRD\n\nRefs #302\n\n**Current stage:** `idea`\n\n## Spec lineage\n\n- Idea / Design: `docs/superpowers/specs/2026-05-04-issue-draft-track-design.md`\n- Research: *(pending)*\n- Requirements: *(pending)*\n- Design: *(pending)*\n- Spec: *(pending)*\n- Tasks: *(pending)*\n<!-- END issue-draft-pr:issue-draft-track -->\n\n---\n\n## Open questions / feedback welcome\n\n*(free-form — this section is never overwritten by automation)*\n\n---\n\n## Summary\n\nAdds the **issue-draft track**: a new opt-in Specorator track that opens a draft PR immediately after `/spec:idea` completes and keeps both the issue body (as a living PRD) and the draft PR body in sync as each subsequent stage completes.\n\nNew surfaces:\n- `/issue:draft <n>` conductor + slash command + specialist agent\n- `issue-pr-sync` shared skill (first skill-invoked-by-skills pattern in this repo)\n- PRD and draft PR body templates\n- Methodology doc + ADR\n\nAdditive changes to existing surfaces:\n- Stage conductors 2–6 (`spec:research` → `spec:tasks`) each get one non-fatal final step\n- `/issue:breakdown` gets one additive final step (after Step 9.5)\n\nDesign spec: `docs/superpowers/specs/2026-05-04-issue-draft-track-design.md`",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/303/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/303/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25194151482,
    "node_id": "SE_lADOSNUxQM8AAAABBKqkjM8AAAAF3bA-Og",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25194151482",
    "actor": {
      "login": "codex",
      "id": 267193182,
      "node_id": "U_kgDOD-0LXg",
      "avatar_url": "https://avatars.githubusercontent.com/u/267193182?v=4",
      "gravatar_id": "",
      "url": "https://api.github.com/users/codex",
      "html_url": "https://github.com/codex",
      "followers_url": "https://api.github.com/users/codex/followers",
      "following_url": "https://api.github.com/users/codex/following{/other_user}",
      "gists_url": "https://api.github.com/users/codex/gists{/gist_id}",
      "starred_url": "https://api.github.com/users/codex/starred{/owner}{/repo}",
      "subscriptions_url": "https://api.github.com/users/codex/subscriptions",
      "organizations_url": "https://api.github.com/users/codex/orgs",
      "repos_url": "https://api.github.com/users/codex/repos",
      "events_url": "https://api.github.com/users/codex/events{/privacy}",
      "received_events_url": "https://api.github.com/users/codex/received_events",
      "type": "User",
      "user_view_type": "public",
      "site_admin": false
    },
    "event": "subscribed",
    "commit_id": null,
    "commit_url": null,
    "created_at": "2026-05-05T21:01:44Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/303",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/303/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/303/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/303/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/303",
      "id": 4373259404,
      "node_id": "PR_kwDOSNUxQM7X1s2d",
      "number": 303,
      "title": "feat(workflow): add issue-draft track — early draft PR + living PRD from /spec:idea",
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
          "id": 10872207631,
          "node_id": "LA_kwDOSNUxQM8AAAACiAi5Dw",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap:issue-draft-track",
          "name": "roadmap:issue-draft-track",
          "color": "22d3ee",
          "default": false,
          "description": "Issue-draft track — early draft PR plus living PRD updated each spec stage"
        }
      ],
      "state": "closed",
      "locked": false,
      "assignees": [],
      "milestone": null,
      "comments": 3,
      "created_at": "2026-05-03T23:20:55Z",
      "updated_at": "2026-05-05T21:04:09Z",
      "closed_at": "2026-05-05T21:04:07Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/303",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/303",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/303.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/303.patch",
        "merged_at": "2026-05-05T21:04:07Z"
      },
      "body": "<!-- BEGIN issue-draft-pr:issue-draft-track -->\n## Draft: issue-draft track — early draft PR + living PRD\n\nRefs #302\n\n**Current stage:** `idea`\n\n## Spec lineage\n\n- Idea / Design: `docs/superpowers/specs/2026-05-04-issue-draft-track-design.md`\n- Research: *(pending)*\n- Requirements: *(pending)*\n- Design: *(pending)*\n- Spec: *(pending)*\n- Tasks: *(pending)*\n<!-- END issue-draft-pr:issue-draft-track -->\n\n---\n\n## Open questions / feedback welcome\n\n*(free-form — this section is never overwritten by automation)*\n\n---\n\n## Summary\n\nAdds the **issue-draft track**: a new opt-in Specorator track that opens a draft PR immediately after `/spec:idea` completes and keeps both the issue body (as a living PRD) and the draft PR body in sync as each subsequent stage completes.\n\nNew surfaces:\n- `/issue:draft <n>` conductor + slash command + specialist agent\n- `issue-pr-sync` shared skill (first skill-invoked-by-skills pattern in this repo)\n- PRD and draft PR body templates\n- Methodology doc + ADR\n\nAdditive changes to existing surfaces:\n- Stage conductors 2–6 (`spec:research` → `spec:tasks`) each get one non-fatal final step\n- `/issue:breakdown` gets one additive final step (after Step 9.5)\n\nDesign spec: `docs/superpowers/specs/2026-05-04-issue-draft-track-design.md`",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/303/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/303/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25194151452,
    "node_id": "MEE_lADOSNUxQM8AAAABBKqkjM8AAAAF3bA-HA",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25194151452",
    "actor": {
      "login": "codex",
      "id": 267193182,
      "node_id": "U_kgDOD-0LXg",
      "avatar_url": "https://avatars.githubusercontent.com/u/267193182?v=4",
      "gravatar_id": "",
      "url": "https://api.github.com/users/codex",
      "html_url": "https://github.com/codex",
      "followers_url": "https://api.github.com/users/codex/followers",
      "following_url": "https://api.github.com/users/codex/following{/other_user}",
      "gists_url": "https://api.github.com/users/codex/gists{/gist_id}",
      "starred_url": "https://api.github.com/users/codex/starred{/owner}{/repo}",
      "subscriptions_url": "https://api.github.com/users/codex/subscriptions",
      "organizations_url": "https://api.github.com/users/codex/orgs",
      "repos_url": "https://api.github.com/users/codex/repos",
      "events_url": "https://api.github.com/users/codex/events{/privacy}",
      "received_events_url": "https://api.github.com/users/codex/received_events",
      "type": "User",
      "user_view_type": "public",
      "site_admin": false
    },
    "event": "mentioned",
    "commit_id": null,
    "commit_url": null,
    "created_at": "2026-05-05T21:01:43Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/303",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/303/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/303/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/303/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/303",
      "id": 4373259404,
      "node_id": "PR_kwDOSNUxQM7X1s2d",
      "number": 303,
      "title": "feat(workflow): add issue-draft track — early draft PR + living PRD from /spec:idea",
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
          "id": 10872207631,
          "node_id": "LA_kwDOSNUxQM8AAAACiAi5Dw",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap:issue-draft-track",
          "name": "roadmap:issue-draft-track",
          "color": "22d3ee",
          "default": false,
          "description": "Issue-draft track — early draft PR plus living PRD updated each spec stage"
        }
      ],
      "state": "closed",
      "locked": false,
      "assignees": [],
      "milestone": null,
      "comments": 3,
      "created_at": "2026-05-03T23:20:55Z",
      "updated_at": "2026-05-05T21:04:09Z",
      "closed_at": "2026-05-05T21:04:07Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/303",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/303",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/303.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/303.patch",
        "merged_at": "2026-05-05T21:04:07Z"
      },
      "body": "<!-- BEGIN issue-draft-pr:issue-draft-track -->\n## Draft: issue-draft track — early draft PR + living PRD\n\nRefs #302\n\n**Current stage:** `idea`\n\n## Spec lineage\n\n- Idea / Design: `docs/superpowers/specs/2026-05-04-issue-draft-track-design.md`\n- Research: *(pending)*\n- Requirements: *(pending)*\n- Design: *(pending)*\n- Spec: *(pending)*\n- Tasks: *(pending)*\n<!-- END issue-draft-pr:issue-draft-track -->\n\n---\n\n## Open questions / feedback welcome\n\n*(free-form — this section is never overwritten by automation)*\n\n---\n\n## Summary\n\nAdds the **issue-draft track**: a new opt-in Specorator track that opens a draft PR immediately after `/spec:idea` completes and keeps both the issue body (as a living PRD) and the draft PR body in sync as each subsequent stage completes.\n\nNew surfaces:\n- `/issue:draft <n>` conductor + slash command + specialist agent\n- `issue-pr-sync` shared skill (first skill-invoked-by-skills pattern in this repo)\n- PRD and draft PR body templates\n- Methodology doc + ADR\n\nAdditive changes to existing surfaces:\n- Stage conductors 2–6 (`spec:research` → `spec:tasks`) each get one non-fatal final step\n- `/issue:breakdown` gets one additive final step (after Step 9.5)\n\nDesign spec: `docs/superpowers/specs/2026-05-04-issue-draft-track-design.md`",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/303/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/303/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25194068006,
    "node_id": "SE_lADOSNUxQM8AAAABBKqkjM8AAAAF3a74Jg",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25194068006",
    "actor": {
      "login": "codex",
      "id": 267193182,
      "node_id": "U_kgDOD-0LXg",
      "avatar_url": "https://avatars.githubusercontent.com/u/267193182?v=4",
      "gravatar_id": "",
      "url": "https://api.github.com/users/codex",
      "html_url": "https://github.com/codex",
      "followers_url": "https://api.github.com/users/codex/followers",
      "following_url": "https://api.github.com/users/codex/following{/other_user}",
      "gists_url": "https://api.github.com/users/codex/gists{/gist_id}",
      "starred_url": "https://api.github.com/users/codex/starred{/owner}{/repo}",
      "subscriptions_url": "https://api.github.com/users/codex/subscriptions",
      "organizations_url": "https://api.github.com/users/codex/orgs",
      "repos_url": "https://api.github.com/users/codex/repos",
      "events_url": "https://api.github.com/users/codex/events{/privacy}",
      "received_events_url": "https://api.github.com/users/codex/received_events",
      "type": "User",
      "user_view_type": "public",
      "site_admin": false
    },
    "event": "subscribed",
    "commit_id": null,
    "commit_url": null,
    "created_at": "2026-05-05T20:58:56Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/303",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/303/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/303/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/303/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/303",
      "id": 4373259404,
      "node_id": "PR_kwDOSNUxQM7X1s2d",
      "number": 303,
      "title": "feat(workflow): add issue-draft track — early draft PR + living PRD from /spec:idea",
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
          "id": 10872207631,
          "node_id": "LA_kwDOSNUxQM8AAAACiAi5Dw",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap:issue-draft-track",
          "name": "roadmap:issue-draft-track",
          "color": "22d3ee",
          "default": false,
          "description": "Issue-draft track — early draft PR plus living PRD updated each spec stage"
        }
      ],
      "state": "closed",
      "locked": false,
      "assignees": [],
      "milestone": null,
      "comments": 3,
      "created_at": "2026-05-03T23:20:55Z",
      "updated_at": "2026-05-05T21:04:09Z",
      "closed_at": "2026-05-05T21:04:07Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/303",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/303",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/303.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/303.patch",
        "merged_at": "2026-05-05T21:04:07Z"
      },
      "body": "<!-- BEGIN issue-draft-pr:issue-draft-track -->\n## Draft: issue-draft track — early draft PR + living PRD\n\nRefs #302\n\n**Current stage:** `idea`\n\n## Spec lineage\n\n- Idea / Design: `docs/superpowers/specs/2026-05-04-issue-draft-track-design.md`\n- Research: *(pending)*\n- Requirements: *(pending)*\n- Design: *(pending)*\n- Spec: *(pending)*\n- Tasks: *(pending)*\n<!-- END issue-draft-pr:issue-draft-track -->\n\n---\n\n## Open questions / feedback welcome\n\n*(free-form — this section is never overwritten by automation)*\n\n---\n\n## Summary\n\nAdds the **issue-draft track**: a new opt-in Specorator track that opens a draft PR immediately after `/spec:idea` completes and keeps both the issue body (as a living PRD) and the draft PR body in sync as each subsequent stage completes.\n\nNew surfaces:\n- `/issue:draft <n>` conductor + slash command + specialist agent\n- `issue-pr-sync` shared skill (first skill-invoked-by-skills pattern in this repo)\n- PRD and draft PR body templates\n- Methodology doc + ADR\n\nAdditive changes to existing surfaces:\n- Stage conductors 2–6 (`spec:research` → `spec:tasks`) each get one non-fatal final step\n- `/issue:breakdown` gets one additive final step (after Step 9.5)\n\nDesign spec: `docs/superpowers/specs/2026-05-04-issue-draft-track-design.md`",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/303/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/303/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25194067957,
    "node_id": "MEE_lADOSNUxQM8AAAABBKqkjM8AAAAF3a739Q",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25194067957",
    "actor": {
      "login": "codex",
      "id": 267193182,
      "node_id": "U_kgDOD-0LXg",
      "avatar_url": "https://avatars.githubusercontent.com/u/267193182?v=4",
      "gravatar_id": "",
      "url": "https://api.github.com/users/codex",
      "html_url": "https://github.com/codex",
      "followers_url": "https://api.github.com/users/codex/followers",
      "following_url": "https://api.github.com/users/codex/following{/other_user}",
      "gists_url": "https://api.github.com/users/codex/gists{/gist_id}",
      "starred_url": "https://api.github.com/users/codex/starred{/owner}{/repo}",
      "subscriptions_url": "https://api.github.com/users/codex/subscriptions",
      "organizations_url": "https://api.github.com/users/codex/orgs",
      "repos_url": "https://api.github.com/users/codex/repos",
      "events_url": "https://api.github.com/users/codex/events{/privacy}",
      "received_events_url": "https://api.github.com/users/codex/received_events",
      "type": "User",
      "user_view_type": "public",
      "site_admin": false
    },
    "event": "mentioned",
    "commit_id": null,
    "commit_url": null,
    "created_at": "2026-05-05T20:58:56Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/303",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/303/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/303/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/303/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/303",
      "id": 4373259404,
      "node_id": "PR_kwDOSNUxQM7X1s2d",
      "number": 303,
      "title": "feat(workflow): add issue-draft track — early draft PR + living PRD from /spec:idea",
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
          "id": 10872207631,
          "node_id": "LA_kwDOSNUxQM8AAAACiAi5Dw",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap:issue-draft-track",
          "name": "roadmap:issue-draft-track",
          "color": "22d3ee",
          "default": false,
          "description": "Issue-draft track — early draft PR plus living PRD updated each spec stage"
        }
      ],
      "state": "closed",
      "locked": false,
      "assignees": [],
      "milestone": null,
      "comments": 3,
      "created_at": "2026-05-03T23:20:55Z",
      "updated_at": "2026-05-05T21:04:09Z",
      "closed_at": "2026-05-05T21:04:07Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/303",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/303",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/303.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/303.patch",
        "merged_at": "2026-05-05T21:04:07Z"
      },
      "body": "<!-- BEGIN issue-draft-pr:issue-draft-track -->\n## Draft: issue-draft track — early draft PR + living PRD\n\nRefs #302\n\n**Current stage:** `idea`\n\n## Spec lineage\n\n- Idea / Design: `docs/superpowers/specs/2026-05-04-issue-draft-track-design.md`\n- Research: *(pending)*\n- Requirements: *(pending)*\n- Design: *(pending)*\n- Spec: *(pending)*\n- Tasks: *(pending)*\n<!-- END issue-draft-pr:issue-draft-track -->\n\n---\n\n## Open questions / feedback welcome\n\n*(free-form — this section is never overwritten by automation)*\n\n---\n\n## Summary\n\nAdds the **issue-draft track**: a new opt-in Specorator track that opens a draft PR immediately after `/spec:idea` completes and keeps both the issue body (as a living PRD) and the draft PR body in sync as each subsequent stage completes.\n\nNew surfaces:\n- `/issue:draft <n>` conductor + slash command + specialist agent\n- `issue-pr-sync` shared skill (first skill-invoked-by-skills pattern in this repo)\n- PRD and draft PR body templates\n- Methodology doc + ADR\n\nAdditive changes to existing surfaces:\n- Stage conductors 2–6 (`spec:research` → `spec:tasks`) each get one non-fatal final step\n- `/issue:breakdown` gets one additive final step (after Step 9.5)\n\nDesign spec: `docs/superpowers/specs/2026-05-04-issue-draft-track-design.md`",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/303/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/303/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25189843991,
    "node_id": "LE_lADOSNUxQM8AAAABBKqkjM8AAAAF3W6EFw",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25189843991",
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
    "created_at": "2026-05-05T18:49:31Z",
    "label": {
      "name": "roadmap:issue-draft-track",
      "color": "22d3ee"
    },
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/303",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/303/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/303/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/303/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/303",
      "id": 4373259404,
      "node_id": "PR_kwDOSNUxQM7X1s2d",
      "number": 303,
      "title": "feat(workflow): add issue-draft track — early draft PR + living PRD from /spec:idea",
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
          "id": 10872207631,
          "node_id": "LA_kwDOSNUxQM8AAAACiAi5Dw",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap:issue-draft-track",
          "name": "roadmap:issue-draft-track",
          "color": "22d3ee",
          "default": false,
          "description": "Issue-draft track — early draft PR plus living PRD updated each spec stage"
        }
      ],
      "state": "closed",
      "locked": false,
      "assignees": [],
      "milestone": null,
      "comments": 3,
      "created_at": "2026-05-03T23:20:55Z",
      "updated_at": "2026-05-05T21:04:09Z",
      "closed_at": "2026-05-05T21:04:07Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/303",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/303",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/303.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/303.patch",
        "merged_at": "2026-05-05T21:04:07Z"
      },
      "body": "<!-- BEGIN issue-draft-pr:issue-draft-track -->\n## Draft: issue-draft track — early draft PR + living PRD\n\nRefs #302\n\n**Current stage:** `idea`\n\n## Spec lineage\n\n- Idea / Design: `docs/superpowers/specs/2026-05-04-issue-draft-track-design.md`\n- Research: *(pending)*\n- Requirements: *(pending)*\n- Design: *(pending)*\n- Spec: *(pending)*\n- Tasks: *(pending)*\n<!-- END issue-draft-pr:issue-draft-track -->\n\n---\n\n## Open questions / feedback welcome\n\n*(free-form — this section is never overwritten by automation)*\n\n---\n\n## Summary\n\nAdds the **issue-draft track**: a new opt-in Specorator track that opens a draft PR immediately after `/spec:idea` completes and keeps both the issue body (as a living PRD) and the draft PR body in sync as each subsequent stage completes.\n\nNew surfaces:\n- `/issue:draft <n>` conductor + slash command + specialist agent\n- `issue-pr-sync` shared skill (first skill-invoked-by-skills pattern in this repo)\n- PRD and draft PR body templates\n- Methodology doc + ADR\n\nAdditive changes to existing surfaces:\n- Stage conductors 2–6 (`spec:research` → `spec:tasks`) each get one non-fatal final step\n- `/issue:breakdown` gets one additive final step (after Step 9.5)\n\nDesign spec: `docs/superpowers/specs/2026-05-04-issue-draft-track-design.md`",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/303/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/303/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25114544271,
    "node_id": "SE_lADOSNUxQM8AAAABBKqkjM8AAAAF2PGIjw",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25114544271",
    "actor": {
      "login": "codex",
      "id": 267193182,
      "node_id": "U_kgDOD-0LXg",
      "avatar_url": "https://avatars.githubusercontent.com/u/267193182?v=4",
      "gravatar_id": "",
      "url": "https://api.github.com/users/codex",
      "html_url": "https://github.com/codex",
      "followers_url": "https://api.github.com/users/codex/followers",
      "following_url": "https://api.github.com/users/codex/following{/other_user}",
      "gists_url": "https://api.github.com/users/codex/gists{/gist_id}",
      "starred_url": "https://api.github.com/users/codex/starred{/owner}{/repo}",
      "subscriptions_url": "https://api.github.com/users/codex/subscriptions",
      "organizations_url": "https://api.github.com/users/codex/orgs",
      "repos_url": "https://api.github.com/users/codex/repos",
      "events_url": "https://api.github.com/users/codex/events{/privacy}",
      "received_events_url": "https://api.github.com/users/codex/received_events",
      "type": "User",
      "user_view_type": "public",
      "site_admin": false
    },
    "event": "subscribed",
    "commit_id": null,
    "commit_url": null,
    "created_at": "2026-05-04T00:20:14Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/303",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/303/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/303/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/303/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/303",
      "id": 4373259404,
      "node_id": "PR_kwDOSNUxQM7X1s2d",
      "number": 303,
      "title": "feat(workflow): add issue-draft track — early draft PR + living PRD from /spec:idea",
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
          "id": 10872207631,
          "node_id": "LA_kwDOSNUxQM8AAAACiAi5Dw",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap:issue-draft-track",
          "name": "roadmap:issue-draft-track",
          "color": "22d3ee",
          "default": false,
          "description": "Issue-draft track — early draft PR plus living PRD updated each spec stage"
        }
      ],
      "state": "closed",
      "locked": false,
      "assignees": [],
      "milestone": null,
      "comments": 3,
      "created_at": "2026-05-03T23:20:55Z",
      "updated_at": "2026-05-05T21:04:09Z",
      "closed_at": "2026-05-05T21:04:07Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/303",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/303",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/303.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/303.patch",
        "merged_at": "2026-05-05T21:04:07Z"
      },
      "body": "<!-- BEGIN issue-draft-pr:issue-draft-track -->\n## Draft: issue-draft track — early draft PR + living PRD\n\nRefs #302\n\n**Current stage:** `idea`\n\n## Spec lineage\n\n- Idea / Design: `docs/superpowers/specs/2026-05-04-issue-draft-track-design.md`\n- Research: *(pending)*\n- Requirements: *(pending)*\n- Design: *(pending)*\n- Spec: *(pending)*\n- Tasks: *(pending)*\n<!-- END issue-draft-pr:issue-draft-track -->\n\n---\n\n## Open questions / feedback welcome\n\n*(free-form — this section is never overwritten by automation)*\n\n---\n\n## Summary\n\nAdds the **issue-draft track**: a new opt-in Specorator track that opens a draft PR immediately after `/spec:idea` completes and keeps both the issue body (as a living PRD) and the draft PR body in sync as each subsequent stage completes.\n\nNew surfaces:\n- `/issue:draft <n>` conductor + slash command + specialist agent\n- `issue-pr-sync` shared skill (first skill-invoked-by-skills pattern in this repo)\n- PRD and draft PR body templates\n- Methodology doc + ADR\n\nAdditive changes to existing surfaces:\n- Stage conductors 2–6 (`spec:research` → `spec:tasks`) each get one non-fatal final step\n- `/issue:breakdown` gets one additive final step (after Step 9.5)\n\nDesign spec: `docs/superpowers/specs/2026-05-04-issue-draft-track-design.md`",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/303/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/303/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25114544258,
    "node_id": "MEE_lADOSNUxQM8AAAABBKqkjM8AAAAF2PGIgg",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25114544258",
    "actor": {
      "login": "codex",
      "id": 267193182,
      "node_id": "U_kgDOD-0LXg",
      "avatar_url": "https://avatars.githubusercontent.com/u/267193182?v=4",
      "gravatar_id": "",
      "url": "https://api.github.com/users/codex",
      "html_url": "https://github.com/codex",
      "followers_url": "https://api.github.com/users/codex/followers",
      "following_url": "https://api.github.com/users/codex/following{/other_user}",
      "gists_url": "https://api.github.com/users/codex/gists{/gist_id}",
      "starred_url": "https://api.github.com/users/codex/starred{/owner}{/repo}",
      "subscriptions_url": "https://api.github.com/users/codex/subscriptions",
      "organizations_url": "https://api.github.com/users/codex/orgs",
      "repos_url": "https://api.github.com/users/codex/repos",
      "events_url": "https://api.github.com/users/codex/events{/privacy}",
      "received_events_url": "https://api.github.com/users/codex/received_events",
      "type": "User",
      "user_view_type": "public",
      "site_admin": false
    },
    "event": "mentioned",
    "commit_id": null,
    "commit_url": null,
    "created_at": "2026-05-04T00:20:14Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/303",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/303/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/303/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/303/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/303",
      "id": 4373259404,
      "node_id": "PR_kwDOSNUxQM7X1s2d",
      "number": 303,
      "title": "feat(workflow): add issue-draft track — early draft PR + living PRD from /spec:idea",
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
          "id": 10872207631,
          "node_id": "LA_kwDOSNUxQM8AAAACiAi5Dw",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap:issue-draft-track",
          "name": "roadmap:issue-draft-track",
          "color": "22d3ee",
          "default": false,
          "description": "Issue-draft track — early draft PR plus living PRD updated each spec stage"
        }
      ],
      "state": "closed",
      "locked": false,
      "assignees": [],
      "milestone": null,
      "comments": 3,
      "created_at": "2026-05-03T23:20:55Z",
      "updated_at": "2026-05-05T21:04:09Z",
      "closed_at": "2026-05-05T21:04:07Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/303",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/303",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/303.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/303.patch",
        "merged_at": "2026-05-05T21:04:07Z"
      },
      "body": "<!-- BEGIN issue-draft-pr:issue-draft-track -->\n## Draft: issue-draft track — early draft PR + living PRD\n\nRefs #302\n\n**Current stage:** `idea`\n\n## Spec lineage\n\n- Idea / Design: `docs/superpowers/specs/2026-05-04-issue-draft-track-design.md`\n- Research: *(pending)*\n- Requirements: *(pending)*\n- Design: *(pending)*\n- Spec: *(pending)*\n- Tasks: *(pending)*\n<!-- END issue-draft-pr:issue-draft-track -->\n\n---\n\n## Open questions / feedback welcome\n\n*(free-form — this section is never overwritten by automation)*\n\n---\n\n## Summary\n\nAdds the **issue-draft track**: a new opt-in Specorator track that opens a draft PR immediately after `/spec:idea` completes and keeps both the issue body (as a living PRD) and the draft PR body in sync as each subsequent stage completes.\n\nNew surfaces:\n- `/issue:draft <n>` conductor + slash command + specialist agent\n- `issue-pr-sync` shared skill (first skill-invoked-by-skills pattern in this repo)\n- PRD and draft PR body templates\n- Methodology doc + ADR\n\nAdditive changes to existing surfaces:\n- Stage conductors 2–6 (`spec:research` → `spec:tasks`) each get one non-fatal final step\n- `/issue:breakdown` gets one additive final step (after Step 9.5)\n\nDesign spec: `docs/superpowers/specs/2026-05-04-issue-draft-track-design.md`",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/303/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/303/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25113950635,
    "node_id": "RFRE_lADOSNUxQM8AAAABBKqkjM8AAAAF2Oh5qw",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25113950635",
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
    "event": "ready_for_review",
    "commit_id": null,
    "commit_url": null,
    "created_at": "2026-05-03T23:22:21Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/303",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/303/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/303/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/303/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/303",
      "id": 4373259404,
      "node_id": "PR_kwDOSNUxQM7X1s2d",
      "number": 303,
      "title": "feat(workflow): add issue-draft track — early draft PR + living PRD from /spec:idea",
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
          "id": 10872207631,
          "node_id": "LA_kwDOSNUxQM8AAAACiAi5Dw",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap:issue-draft-track",
          "name": "roadmap:issue-draft-track",
          "color": "22d3ee",
          "default": false,
          "description": "Issue-draft track — early draft PR plus living PRD updated each spec stage"
        }
      ],
      "state": "closed",
      "locked": false,
      "assignees": [],
      "milestone": null,
      "comments": 3,
      "created_at": "2026-05-03T23:20:55Z",
      "updated_at": "2026-05-05T21:04:09Z",
      "closed_at": "2026-05-05T21:04:07Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/303",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/303",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/303.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/303.patch",
        "merged_at": "2026-05-05T21:04:07Z"
      },
      "body": "<!-- BEGIN issue-draft-pr:issue-draft-track -->\n## Draft: issue-draft track — early draft PR + living PRD\n\nRefs #302\n\n**Current stage:** `idea`\n\n## Spec lineage\n\n- Idea / Design: `docs/superpowers/specs/2026-05-04-issue-draft-track-design.md`\n- Research: *(pending)*\n- Requirements: *(pending)*\n- Design: *(pending)*\n- Spec: *(pending)*\n- Tasks: *(pending)*\n<!-- END issue-draft-pr:issue-draft-track -->\n\n---\n\n## Open questions / feedback welcome\n\n*(free-form — this section is never overwritten by automation)*\n\n---\n\n## Summary\n\nAdds the **issue-draft track**: a new opt-in Specorator track that opens a draft PR immediately after `/spec:idea` completes and keeps both the issue body (as a living PRD) and the draft PR body in sync as each subsequent stage completes.\n\nNew surfaces:\n- `/issue:draft <n>` conductor + slash command + specialist agent\n- `issue-pr-sync` shared skill (first skill-invoked-by-skills pattern in this repo)\n- PRD and draft PR body templates\n- Methodology doc + ADR\n\nAdditive changes to existing surfaces:\n- Stage conductors 2–6 (`spec:research` → `spec:tasks`) each get one non-fatal final step\n- `/issue:breakdown` gets one additive final step (after Step 9.5)\n\nDesign spec: `docs/superpowers/specs/2026-05-04-issue-draft-track-design.md`",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/303/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/303/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  }
]
```

## Reviews

### Review 4216985768

- Author: chatgpt-codex-connector[bot]
- State: COMMENTED
- Commit: 104e6b50740b2cf3912e5dd8fb88c0f8fa620579
- Submitted: 2026-05-03T23:35:45Z
- URL: https://github.com/Luis85/agentic-workflow/pull/303#pullrequestreview-4216985768


### 💡 Codex Review

Here are some automated review suggestions for this pull request.

**Reviewed commit:** `104e6b5074`
    

<details> <summary>ℹ️ About Codex in GitHub</summary>
<br/>

[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you
- Open a pull request for review
- Mark a draft as ready
- Comment "@codex review".

If Codex has suggestions, it will comment; otherwise it will react with 👍.




Codex can also answer questions or update the PR. Try commenting "@codex address that feedback".
            
</details>

### Review 4216989858

- Author: Luis85
- State: COMMENTED
- Commit: c785dabd89443f7302a0e8036ca71e9f52b71437
- Submitted: 2026-05-03T23:40:08Z
- URL: https://github.com/Luis85/agentic-workflow/pull/303#pullrequestreview-4216989858

_No body._

### Review 4217022014

- Author: chatgpt-codex-connector[bot]
- State: COMMENTED
- Commit: 6b21d3bdb45af15c41b79693f31a684088f38a99
- Submitted: 2026-05-04T00:12:17Z
- URL: https://github.com/Luis85/agentic-workflow/pull/303#pullrequestreview-4217022014


### 💡 Codex Review

Here are some automated review suggestions for this pull request.

**Reviewed commit:** `6b21d3bdb4`
    

<details> <summary>ℹ️ About Codex in GitHub</summary>
<br/>

[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you
- Open a pull request for review
- Mark a draft as ready
- Comment "@codex review".

If Codex has suggestions, it will comment; otherwise it will react with 👍.




Codex can also answer questions or update the PR. Try commenting "@codex address that feedback".
            
</details>

### Review 4217030314

- Author: Luis85
- State: COMMENTED
- Commit: ce4864d87f31ab926c5c924ee783ce9c6571ad02
- Submitted: 2026-05-04T00:19:56Z
- URL: https://github.com/Luis85/agentic-workflow/pull/303#pullrequestreview-4217030314

_No body._

### Review 4217030476

- Author: Luis85
- State: COMMENTED
- Commit: ce4864d87f31ab926c5c924ee783ce9c6571ad02
- Submitted: 2026-05-04T00:20:05Z
- URL: https://github.com/Luis85/agentic-workflow/pull/303#pullrequestreview-4217030476

_No body._

### Review 4217035119

- Author: chatgpt-codex-connector[bot]
- State: COMMENTED
- Commit: ce4864d87f31ab926c5c924ee783ce9c6571ad02
- Submitted: 2026-05-04T00:24:50Z
- URL: https://github.com/Luis85/agentic-workflow/pull/303#pullrequestreview-4217035119


### 💡 Codex Review

Here are some automated review suggestions for this pull request.

**Reviewed commit:** `ce4864d87f`
    

<details> <summary>ℹ️ About Codex in GitHub</summary>
<br/>

[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you
- Open a pull request for review
- Mark a draft as ready
- Comment "@codex review".

If Codex has suggestions, it will comment; otherwise it will react with 👍.




Codex can also answer questions or update the PR. Try commenting "@codex address that feedback".
            
</details>

### Review 4217062174

- Author: chatgpt-codex-connector[bot]
- State: COMMENTED
- Commit: 9097cfc8b95dd7faef194290db09945c9142dc65
- Submitted: 2026-05-04T00:47:01Z
- URL: https://github.com/Luis85/agentic-workflow/pull/303#pullrequestreview-4217062174


### 💡 Codex Review

Here are some automated review suggestions for this pull request.

**Reviewed commit:** `9097cfc8b9`
    

<details> <summary>ℹ️ About Codex in GitHub</summary>
<br/>

[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you
- Open a pull request for review
- Mark a draft as ready
- Comment "@codex review".

If Codex has suggestions, it will comment; otherwise it will react with 👍.




Codex can also answer questions or update the PR. Try commenting "@codex address that feedback".
            
</details>

## Review Comments

### Review Comment 3178941473

- Author: chatgpt-codex-connector[bot]
- Path: docs/superpowers/plans/2026-05-04-issue-draft-track.md
- Line: 82
- Commit: 104e6b50740b2cf3912e5dd8fb88c0f8fa620579
- Created: 2026-05-03T23:35:45Z
- Updated: 2026-05-03T23:35:45Z
- URL: https://github.com/Luis85/agentic-workflow/pull/303#discussion_r3178941473

```diff
@@ -0,0 +1,1326 @@
+# Issue-draft track — Implementation Plan
+
+> **For agentic workers:** REQUIRED: Use superpowers:subagent-driven-development (if subagents available) or superpowers:executing-plans to implement this plan. Steps use checkbox (`- [ ]`) syntax for tracking.
+
+**Goal:** Add the issue-draft track — a `/issue:draft <n>` command that opens an early draft PR seeded from `idea.md`, applies a PRD sentinel block to the issue body, and keeps both in sync via a shared `issue-pr-sync` skill invoked by each stage conductor as a non-fatal last step.
+
+**Architecture:** Pure markdown delivery (skills, agents, templates, methodology doc, ADR). No TypeScript changes. The verify gate (`npm run verify`) acts as the test harness — each new file must pass frontmatter, link, agent, and command-docs checks before the task is committed. Files are created dependency-first so path references never point to missing targets.
+
+**Tech Stack:** Markdown, YAML frontmatter, `gh` CLI, `git`, `npm run verify`, `npm run fix`
+
+**Working directory:** `.worktrees/issue-draft-track/` (branch `feat/issue-draft-track`)
+
+**Issue:** [#302](https://github.com/Luis85/agentic-workflow/issues/302) | **PR:** [#303](https://github.com/Luis85/agentic-workflow/pull/303)
+
+**Design spec:** `docs/superpowers/specs/2026-05-04-issue-draft-track-design.md`
+
+---
+
+## File map
+
+### New files (create in this order — each is referenced by files created after it)
+
+| # | Path | Purpose |
+|---|---|---|
+| 1 | `.gitignore` (edit) | Add `.issue-draft-staging/` |
+| 2 | `docs/sink.md` (edit) | Add 5 new ownership rows |
+| 3 | `templates/issue-prd-template.md` | PRD sentinel block template |
+| 4 | `templates/issue-draft-pr-body-template.md` | Draft PR body skeleton |
+| 5 | `docs/issue-draft-track.md` | Methodology doc |
+| 6 | `docs/adr/0034-add-issue-draft-track.md` | ADR |
+| 7 | `.claude/skills/issue-pr-sync/SKILL.md` | Shared sync skill (no command) |
+| 8 | `.claude/agents/issue-draft.md` | Specialist subagent |
+| 9 | `.claude/skills/issue-draft/SKILL.md` | Conductor skill |
+| 10 | `.claude/commands/issue/draft.md` | Slash command |
+
+### Modified files
+
+| Path | Change |
+|---|---|
+| `.claude/commands/spec/research.md` | Add issue-pr-sync invocation as last step |
+| `.claude/commands/spec/requirements.md` | Add issue-pr-sync invocation as last step |
+| `.claude/commands/spec/design.md` | Add issue-pr-sync invocation as last step |
+| `.claude/commands/spec/specify.md` | Add issue-pr-sync invocation as last step |
+| `.claude/commands/spec/tasks.md` | Add issue-pr-sync invocation as last step |
+| `.claude/skills/issue-breakdown/SKILL.md` | Add issue-pr-sync invocation as Step 9.75 (after Step 9.5, before Step 10) |
+| `AGENTS.md` | Add `issue-draft` row to agent-classes table |
+| `CLAUDE.md` | Add `/issue:draft` to "Other tracks" table |
+
+---
+
+## Chunk 1: Foundation — gitignore + sink + templates + docs
+
+### Task 1: Confirm verify baseline is green
+
+**Files:**
+- Run: `npm run verify` in `.worktrees/issue-draft-track/`
+
+- [ ] **Step 1: Run verify to confirm clean baseline**
+
+```bash
+cd .worktrees/issue-draft-track && npm run verify
+```
+
+Expected: exit 0, no errors. If failures, fix them before proceeding.
+
+---
+
+### Task 1.5: Copy design spec into worktree
+
+**Files:**
+- Create: `docs/superpowers/specs/2026-05-04-issue-draft-track-design.md` (copy from main-branch tree)
+
+The design spec lives in the primary working directory (`D:\Projects\agentic-workflow\docs\superpowers\specs\`) but is absent from the worktree. The methodology doc (Task 6) and conductor skill (Task 10) reference it by path — it must exist in the worktree before verify runs.
+
+- [ ] **Step 1: Copy from the primary working tree**
+
+```bash
+cp ../../../docs/superpowers/specs/2026-05-04-issue-draft-track-design.md \
+   docs/superpowers/specs/2026-05-04-issue-draft-track-design.md
+```
+
+(Run from `.worktrees/issue-draft-track/`. The `../../../` path resolves to the repo root.)
```

**<sub><sub>![P1 Badge](https://img.shields.io/badge/P1-orange?style=flat)</sub></sub>  Fix incorrect relative path for copying design spec**

The copy command in Task 1.5 uses `../../../docs/...` while stating it is run from `.worktrees/issue-draft-track/`; from that directory, `../../../` resolves to `/workspace`, not the repository root (`/workspace/agentic-workflow`). This makes the command fail to find the source file and blocks the workflow before subsequent verify steps can pass. Use the correct relative path from the worktree (e.g., `../../docs/...`) or an absolute repo-root-based path.

Useful? React with 👍 / 👎.

### Review Comment 3178946273

- Author: Luis85
- Path: docs/superpowers/plans/2026-05-04-issue-draft-track.md
- Line: 82
- Commit: 104e6b50740b2cf3912e5dd8fb88c0f8fa620579
- Created: 2026-05-03T23:40:08Z
- Updated: 2026-05-03T23:40:09Z
- URL: https://github.com/Luis85/agentic-workflow/pull/303#discussion_r3178946273

```diff
@@ -0,0 +1,1326 @@
+# Issue-draft track — Implementation Plan
+
+> **For agentic workers:** REQUIRED: Use superpowers:subagent-driven-development (if subagents available) or superpowers:executing-plans to implement this plan. Steps use checkbox (`- [ ]`) syntax for tracking.
+
+**Goal:** Add the issue-draft track — a `/issue:draft <n>` command that opens an early draft PR seeded from `idea.md`, applies a PRD sentinel block to the issue body, and keeps both in sync via a shared `issue-pr-sync` skill invoked by each stage conductor as a non-fatal last step.
+
+**Architecture:** Pure markdown delivery (skills, agents, templates, methodology doc, ADR). No TypeScript changes. The verify gate (`npm run verify`) acts as the test harness — each new file must pass frontmatter, link, agent, and command-docs checks before the task is committed. Files are created dependency-first so path references never point to missing targets.
+
+**Tech Stack:** Markdown, YAML frontmatter, `gh` CLI, `git`, `npm run verify`, `npm run fix`
+
+**Working directory:** `.worktrees/issue-draft-track/` (branch `feat/issue-draft-track`)
+
+**Issue:** [#302](https://github.com/Luis85/agentic-workflow/issues/302) | **PR:** [#303](https://github.com/Luis85/agentic-workflow/pull/303)
+
+**Design spec:** `docs/superpowers/specs/2026-05-04-issue-draft-track-design.md`
+
+---
+
+## File map
+
+### New files (create in this order — each is referenced by files created after it)
+
+| # | Path | Purpose |
+|---|---|---|
+| 1 | `.gitignore` (edit) | Add `.issue-draft-staging/` |
+| 2 | `docs/sink.md` (edit) | Add 5 new ownership rows |
+| 3 | `templates/issue-prd-template.md` | PRD sentinel block template |
+| 4 | `templates/issue-draft-pr-body-template.md` | Draft PR body skeleton |
+| 5 | `docs/issue-draft-track.md` | Methodology doc |
+| 6 | `docs/adr/0034-add-issue-draft-track.md` | ADR |
+| 7 | `.claude/skills/issue-pr-sync/SKILL.md` | Shared sync skill (no command) |
+| 8 | `.claude/agents/issue-draft.md` | Specialist subagent |
+| 9 | `.claude/skills/issue-draft/SKILL.md` | Conductor skill |
+| 10 | `.claude/commands/issue/draft.md` | Slash command |
+
+### Modified files
+
+| Path | Change |
+|---|---|
+| `.claude/commands/spec/research.md` | Add issue-pr-sync invocation as last step |
+| `.claude/commands/spec/requirements.md` | Add issue-pr-sync invocation as last step |
+| `.claude/commands/spec/design.md` | Add issue-pr-sync invocation as last step |
+| `.claude/commands/spec/specify.md` | Add issue-pr-sync invocation as last step |
+| `.claude/commands/spec/tasks.md` | Add issue-pr-sync invocation as last step |
+| `.claude/skills/issue-breakdown/SKILL.md` | Add issue-pr-sync invocation as Step 9.75 (after Step 9.5, before Step 10) |
+| `AGENTS.md` | Add `issue-draft` row to agent-classes table |
+| `CLAUDE.md` | Add `/issue:draft` to "Other tracks" table |
+
+---
+
+## Chunk 1: Foundation — gitignore + sink + templates + docs
+
+### Task 1: Confirm verify baseline is green
+
+**Files:**
+- Run: `npm run verify` in `.worktrees/issue-draft-track/`
+
+- [ ] **Step 1: Run verify to confirm clean baseline**
+
+```bash
+cd .worktrees/issue-draft-track && npm run verify
+```
+
+Expected: exit 0, no errors. If failures, fix them before proceeding.
+
+---
+
+### Task 1.5: Copy design spec into worktree
+
+**Files:**
+- Create: `docs/superpowers/specs/2026-05-04-issue-draft-track-design.md` (copy from main-branch tree)
+
+The design spec lives in the primary working directory (`D:\Projects\agentic-workflow\docs\superpowers\specs\`) but is absent from the worktree. The methodology doc (Task 6) and conductor skill (Task 10) reference it by path — it must exist in the worktree before verify runs.
+
+- [ ] **Step 1: Copy from the primary working tree**
+
+```bash
+cp ../../../docs/superpowers/specs/2026-05-04-issue-draft-track-design.md \
+   docs/superpowers/specs/2026-05-04-issue-draft-track-design.md
+```
+
+(Run from `.worktrees/issue-draft-track/`. The `../../../` path resolves to the repo root.)
```

Fixed.  is correct from  — updated in c785dab.

### Review Comment 3178982728

- Author: chatgpt-codex-connector[bot]
- Path: .claude/agents/issue-draft.md
- Line: 122
- Commit: 6b21d3bdb45af15c41b79693f31a684088f38a99
- Created: 2026-05-04T00:12:18Z
- Updated: 2026-05-04T00:12:18Z
- URL: https://github.com/Luis85/agentic-workflow/pull/303#discussion_r3178982728

```diff
@@ -0,0 +1,151 @@
+---
+name: issue-draft
+description: Opens an early draft PR seeded from idea.md and applies a PRD sentinel block to the parent issue body. Triggered by /issue:draft. Writes draft_pr, draft_pr_branch, and issue_number to workflow-state.md. Does not modify idea.md, requirements.md, design.md, spec.md, or tasks.md.
+tools: [Read, Edit, Write, Bash, Grep, Glob]
+model: sonnet
+color: cyan
+---
+
+You are the **issue-draft** agent.
+
+## Scope
+
+You open one draft PR for a feature that has reached Stage 1 (`idea.md` complete). You read `specs/<slug>/idea.md` and `specs/<slug>/workflow-state.md`, create a branch, push an empty commit, open a draft PR seeded from the idea, apply the PRD sentinel block to the parent issue, and record `draft_pr`, `draft_pr_branch`, and `issue_number` into `workflow-state.md`.
+
+You do **not** modify `idea.md`, `requirements.md`, `design.md`, `spec.md`, or `tasks.md`. You do not invoke `issue-pr-sync` — that skill is invoked by subsequent stage conductors.
+
+## Read first
+
+1. `docs/superpowers/specs/2026-05-04-issue-draft-track-design.md` — source-of-truth design.
+2. `docs/issue-draft-track.md` — methodology.
+3. `templates/issue-draft-pr-body-template.md` — PR body to render.
+4. `templates/issue-prd-template.md` — issue PRD sentinel to render.
+5. `specs/<slug>/idea.md` — seed content for PR body and issue PRD.
+6. `specs/<slug>/workflow-state.md` — confirm `idea.md` status is `complete`.
+
+## Procedure
+
+### Step 1 — Pre-flight
+
+- `gh auth status` must succeed. Hard-stop if not.
+- `gh issue view <n> --json number,title,body,labels,state` — hard-stop if `state != "OPEN"`.
+- `git status --porcelain` — hard-stop if working tree is dirty.
+- Detect the integration branch (same resolution as the `issue-breakdown` agent — see `docs/branching.md`):
+  1. `git symbolic-ref --short refs/remotes/origin/HEAD` (strip `origin/` prefix).
+  2. Prefer `develop` if that remote ref exists.
+  3. Fall back to `main`.
+
+### Step 2 — Resolve spec slug
+
+1. Scan issue body for the first `specs/<slug>/` link. If found, use that slug.
+2. Else scan issue labels for `spec:<slug>`. If found, use that slug.
+3. Else surface to the conductor: list every `specs/*/workflow-state.md` whose `idea.md` artifact status is `complete`; conductor asks user to pick.
+
+### Step 3 — Verify gate
+
+Read `specs/<slug>/workflow-state.md`. Hard-stop if `idea.md` is not `complete`. Surface: "run `/spec:idea` first; `/issue:draft` requires `idea.md` complete."
+
+### Step 4 — Idempotency check
+
+Read `workflow-state.md`. If `draft_pr` already set, surface to conductor: "draft PR #<n> already exists for this feature. Open it or clear `draft_pr` from `workflow-state.md` to re-run." Return to conductor; do not proceed.
+
+### Step 5 — Create branch and empty commit
+
+```bash
+# Detect integration branch (already resolved in Step 1)
+BRANCH="feat/<slug>-draft"
+git switch -c "${BRANCH}" <integration-branch>
+git commit --allow-empty -m "chore(<area>): open draft discussion for <slug>"
+git push -u origin "${BRANCH}"
+```
+
+If branch name collides on remote, append `-2` and retry once.
+
+### Step 6 — Render and open draft PR
+
+Strip frontmatter from `templates/issue-draft-pr-body-template.md` (drop everything up to and including the second `---` line). Substitute placeholders:
+
+- `<slug>` → feature slug
+- `<feature title>` → `title` field from `workflow-state.md` (or issue title)
+- `<issue-number>` → issue number
+
+Write rendered body to `.issue-draft-staging/pr-body.md`.
+
+```bash
+mkdir -p .issue-draft-staging
+gh pr create \
+  --draft \
+  --base <integration-branch> \
+  --head "${BRANCH}" \
+  --title "feat(<area>): <feature title> [draft]" \
+  --body-file .issue-draft-staging/pr-body.md
+rm .issue-draft-staging/pr-body.md
+```
+
+Capture the PR number as `<pr-number>`.
+
+### Step 7 — Apply PRD sentinel block to issue body
+
+Fetch current issue body:
+
+```bash
+gh issue view <n> --json body --jq '.body'
+```
+
+Strip frontmatter from `templates/issue-prd-template.md`. Substitute:
+
+- `<slug>` → feature slug
+- `<from idea.md>` in the Problem section → first paragraph of `idea.md` body after the frontmatter
+- `<from idea.md>` in the Solution direction section → the "Solution direction" or "Proposed solution" section from `idea.md` if present, else the second paragraph
+
+If the issue body already has a `<!-- BEGIN issue-draft:<slug> -->` block, replace it in-place. Otherwise append it at the end of the issue body.
+
+Write rendered body to `.issue-draft-staging/issue-body.md`.
+
+```bash
+gh issue edit <n> --body-file .issue-draft-staging/issue-body.md
+rm .issue-draft-staging/issue-body.md
+```
+
+Attempt `rmdir .issue-draft-staging` (silently ignore if non-empty).
+
+### Step 8 — Record state in workflow-state.md
+
+Append the three new optional fields to the YAML frontmatter of `specs/<slug>/workflow-state.md`:
+
+```yaml
+draft_pr: <pr-number>
+draft_pr_branch: feat/<slug>-draft
+issue_number: <n>
+```
+
+Use the Edit tool to add these lines. Never overwrite existing frontmatter fields.
```

**<sub><sub>![P1 Badge](https://img.shields.io/badge/P1-orange?style=flat)</sub></sub>  Persist workflow-state updates before finishing /issue:draft**

Step 8 instructs the agent to edit `specs/<slug>/workflow-state.md`, but the procedure ends with reporting and never commits/pushes those tracked edits or returns to a clean branch. That leaves a dirty worktree at the end of a successful run and makes the new `draft_pr`/`issue_number` metadata easy to lose (for example when switching branches), which breaks later sync steps that rely on this state.

Useful? React with 👍 / 👎.

### Review Comment 3178982730

- Author: chatgpt-codex-connector[bot]
- Path: .claude/agents/issue-draft.md
- Line: 118
- Commit: 6b21d3bdb45af15c41b79693f31a684088f38a99
- Created: 2026-05-04T00:12:18Z
- Updated: 2026-05-04T00:12:18Z
- URL: https://github.com/Luis85/agentic-workflow/pull/303#discussion_r3178982730

```diff
@@ -0,0 +1,151 @@
+---
+name: issue-draft
+description: Opens an early draft PR seeded from idea.md and applies a PRD sentinel block to the parent issue body. Triggered by /issue:draft. Writes draft_pr, draft_pr_branch, and issue_number to workflow-state.md. Does not modify idea.md, requirements.md, design.md, spec.md, or tasks.md.
+tools: [Read, Edit, Write, Bash, Grep, Glob]
+model: sonnet
+color: cyan
+---
+
+You are the **issue-draft** agent.
+
+## Scope
+
+You open one draft PR for a feature that has reached Stage 1 (`idea.md` complete). You read `specs/<slug>/idea.md` and `specs/<slug>/workflow-state.md`, create a branch, push an empty commit, open a draft PR seeded from the idea, apply the PRD sentinel block to the parent issue, and record `draft_pr`, `draft_pr_branch`, and `issue_number` into `workflow-state.md`.
+
+You do **not** modify `idea.md`, `requirements.md`, `design.md`, `spec.md`, or `tasks.md`. You do not invoke `issue-pr-sync` — that skill is invoked by subsequent stage conductors.
+
+## Read first
+
+1. `docs/superpowers/specs/2026-05-04-issue-draft-track-design.md` — source-of-truth design.
+2. `docs/issue-draft-track.md` — methodology.
+3. `templates/issue-draft-pr-body-template.md` — PR body to render.
+4. `templates/issue-prd-template.md` — issue PRD sentinel to render.
+5. `specs/<slug>/idea.md` — seed content for PR body and issue PRD.
+6. `specs/<slug>/workflow-state.md` — confirm `idea.md` status is `complete`.
+
+## Procedure
+
+### Step 1 — Pre-flight
+
+- `gh auth status` must succeed. Hard-stop if not.
+- `gh issue view <n> --json number,title,body,labels,state` — hard-stop if `state != "OPEN"`.
+- `git status --porcelain` — hard-stop if working tree is dirty.
+- Detect the integration branch (same resolution as the `issue-breakdown` agent — see `docs/branching.md`):
+  1. `git symbolic-ref --short refs/remotes/origin/HEAD` (strip `origin/` prefix).
+  2. Prefer `develop` if that remote ref exists.
+  3. Fall back to `main`.
+
+### Step 2 — Resolve spec slug
+
+1. Scan issue body for the first `specs/<slug>/` link. If found, use that slug.
+2. Else scan issue labels for `spec:<slug>`. If found, use that slug.
+3. Else surface to the conductor: list every `specs/*/workflow-state.md` whose `idea.md` artifact status is `complete`; conductor asks user to pick.
+
+### Step 3 — Verify gate
+
+Read `specs/<slug>/workflow-state.md`. Hard-stop if `idea.md` is not `complete`. Surface: "run `/spec:idea` first; `/issue:draft` requires `idea.md` complete."
+
+### Step 4 — Idempotency check
+
+Read `workflow-state.md`. If `draft_pr` already set, surface to conductor: "draft PR #<n> already exists for this feature. Open it or clear `draft_pr` from `workflow-state.md` to re-run." Return to conductor; do not proceed.
+
+### Step 5 — Create branch and empty commit
+
+```bash
+# Detect integration branch (already resolved in Step 1)
+BRANCH="feat/<slug>-draft"
+git switch -c "${BRANCH}" <integration-branch>
+git commit --allow-empty -m "chore(<area>): open draft discussion for <slug>"
+git push -u origin "${BRANCH}"
+```
+
+If branch name collides on remote, append `-2` and retry once.
+
+### Step 6 — Render and open draft PR
+
+Strip frontmatter from `templates/issue-draft-pr-body-template.md` (drop everything up to and including the second `---` line). Substitute placeholders:
+
+- `<slug>` → feature slug
+- `<feature title>` → `title` field from `workflow-state.md` (or issue title)
+- `<issue-number>` → issue number
+
+Write rendered body to `.issue-draft-staging/pr-body.md`.
+
+```bash
+mkdir -p .issue-draft-staging
+gh pr create \
+  --draft \
+  --base <integration-branch> \
+  --head "${BRANCH}" \
+  --title "feat(<area>): <feature title> [draft]" \
+  --body-file .issue-draft-staging/pr-body.md
+rm .issue-draft-staging/pr-body.md
+```
+
+Capture the PR number as `<pr-number>`.
+
+### Step 7 — Apply PRD sentinel block to issue body
+
+Fetch current issue body:
+
+```bash
+gh issue view <n> --json body --jq '.body'
+```
+
+Strip frontmatter from `templates/issue-prd-template.md`. Substitute:
+
+- `<slug>` → feature slug
+- `<from idea.md>` in the Problem section → first paragraph of `idea.md` body after the frontmatter
+- `<from idea.md>` in the Solution direction section → the "Solution direction" or "Proposed solution" section from `idea.md` if present, else the second paragraph
+
+If the issue body already has a `<!-- BEGIN issue-draft:<slug> -->` block, replace it in-place. Otherwise append it at the end of the issue body.
+
+Write rendered body to `.issue-draft-staging/issue-body.md`.
+
+```bash
+gh issue edit <n> --body-file .issue-draft-staging/issue-body.md
+rm .issue-draft-staging/issue-body.md
+```
+
+Attempt `rmdir .issue-draft-staging` (silently ignore if non-empty).
+
+### Step 8 — Record state in workflow-state.md
+
+Append the three new optional fields to the YAML frontmatter of `specs/<slug>/workflow-state.md`:
+
+```yaml
+draft_pr: <pr-number>
+draft_pr_branch: feat/<slug>-draft
```

**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Record the actual draft branch when fallback suffix is used**

The procedure allows a remote branch-collision fallback (`-2` suffix), but the recorded state is hardcoded to `draft_pr_branch: feat/<slug>-draft`. In collision cases this stores the wrong branch name, so any downstream automation reading `draft_pr_branch` will point to a non-existent head branch.

Useful? React with 👍 / 👎.

### Review Comment 3178991946

- Author: Luis85
- Path: .claude/agents/issue-draft.md
- Line: 122
- Commit: 6b21d3bdb45af15c41b79693f31a684088f38a99
- Created: 2026-05-04T00:19:56Z
- Updated: 2026-05-04T00:19:56Z
- URL: https://github.com/Luis85/agentic-workflow/pull/303#discussion_r3178991946

```diff
@@ -0,0 +1,151 @@
+---
+name: issue-draft
+description: Opens an early draft PR seeded from idea.md and applies a PRD sentinel block to the parent issue body. Triggered by /issue:draft. Writes draft_pr, draft_pr_branch, and issue_number to workflow-state.md. Does not modify idea.md, requirements.md, design.md, spec.md, or tasks.md.
+tools: [Read, Edit, Write, Bash, Grep, Glob]
+model: sonnet
+color: cyan
+---
+
+You are the **issue-draft** agent.
+
+## Scope
+
+You open one draft PR for a feature that has reached Stage 1 (`idea.md` complete). You read `specs/<slug>/idea.md` and `specs/<slug>/workflow-state.md`, create a branch, push an empty commit, open a draft PR seeded from the idea, apply the PRD sentinel block to the parent issue, and record `draft_pr`, `draft_pr_branch`, and `issue_number` into `workflow-state.md`.
+
+You do **not** modify `idea.md`, `requirements.md`, `design.md`, `spec.md`, or `tasks.md`. You do not invoke `issue-pr-sync` — that skill is invoked by subsequent stage conductors.
+
+## Read first
+
+1. `docs/superpowers/specs/2026-05-04-issue-draft-track-design.md` — source-of-truth design.
+2. `docs/issue-draft-track.md` — methodology.
+3. `templates/issue-draft-pr-body-template.md` — PR body to render.
+4. `templates/issue-prd-template.md` — issue PRD sentinel to render.
+5. `specs/<slug>/idea.md` — seed content for PR body and issue PRD.
+6. `specs/<slug>/workflow-state.md` — confirm `idea.md` status is `complete`.
+
+## Procedure
+
+### Step 1 — Pre-flight
+
+- `gh auth status` must succeed. Hard-stop if not.
+- `gh issue view <n> --json number,title,body,labels,state` — hard-stop if `state != "OPEN"`.
+- `git status --porcelain` — hard-stop if working tree is dirty.
+- Detect the integration branch (same resolution as the `issue-breakdown` agent — see `docs/branching.md`):
+  1. `git symbolic-ref --short refs/remotes/origin/HEAD` (strip `origin/` prefix).
+  2. Prefer `develop` if that remote ref exists.
+  3. Fall back to `main`.
+
+### Step 2 — Resolve spec slug
+
+1. Scan issue body for the first `specs/<slug>/` link. If found, use that slug.
+2. Else scan issue labels for `spec:<slug>`. If found, use that slug.
+3. Else surface to the conductor: list every `specs/*/workflow-state.md` whose `idea.md` artifact status is `complete`; conductor asks user to pick.
+
+### Step 3 — Verify gate
+
+Read `specs/<slug>/workflow-state.md`. Hard-stop if `idea.md` is not `complete`. Surface: "run `/spec:idea` first; `/issue:draft` requires `idea.md` complete."
+
+### Step 4 — Idempotency check
+
+Read `workflow-state.md`. If `draft_pr` already set, surface to conductor: "draft PR #<n> already exists for this feature. Open it or clear `draft_pr` from `workflow-state.md` to re-run." Return to conductor; do not proceed.
+
+### Step 5 — Create branch and empty commit
+
+```bash
+# Detect integration branch (already resolved in Step 1)
+BRANCH="feat/<slug>-draft"
+git switch -c "${BRANCH}" <integration-branch>
+git commit --allow-empty -m "chore(<area>): open draft discussion for <slug>"
+git push -u origin "${BRANCH}"
+```
+
+If branch name collides on remote, append `-2` and retry once.
+
+### Step 6 — Render and open draft PR
+
+Strip frontmatter from `templates/issue-draft-pr-body-template.md` (drop everything up to and including the second `---` line). Substitute placeholders:
+
+- `<slug>` → feature slug
+- `<feature title>` → `title` field from `workflow-state.md` (or issue title)
+- `<issue-number>` → issue number
+
+Write rendered body to `.issue-draft-staging/pr-body.md`.
+
+```bash
+mkdir -p .issue-draft-staging
+gh pr create \
+  --draft \
+  --base <integration-branch> \
+  --head "${BRANCH}" \
+  --title "feat(<area>): <feature title> [draft]" \
+  --body-file .issue-draft-staging/pr-body.md
+rm .issue-draft-staging/pr-body.md
+```
+
+Capture the PR number as `<pr-number>`.
+
+### Step 7 — Apply PRD sentinel block to issue body
+
+Fetch current issue body:
+
+```bash
+gh issue view <n> --json body --jq '.body'
+```
+
+Strip frontmatter from `templates/issue-prd-template.md`. Substitute:
+
+- `<slug>` → feature slug
+- `<from idea.md>` in the Problem section → first paragraph of `idea.md` body after the frontmatter
+- `<from idea.md>` in the Solution direction section → the "Solution direction" or "Proposed solution" section from `idea.md` if present, else the second paragraph
+
+If the issue body already has a `<!-- BEGIN issue-draft:<slug> -->` block, replace it in-place. Otherwise append it at the end of the issue body.
+
+Write rendered body to `.issue-draft-staging/issue-body.md`.
+
+```bash
+gh issue edit <n> --body-file .issue-draft-staging/issue-body.md
+rm .issue-draft-staging/issue-body.md
+```
+
+Attempt `rmdir .issue-draft-staging` (silently ignore if non-empty).
+
+### Step 8 — Record state in workflow-state.md
+
+Append the three new optional fields to the YAML frontmatter of `specs/<slug>/workflow-state.md`:
+
+```yaml
+draft_pr: <pr-number>
+draft_pr_branch: feat/<slug>-draft
+issue_number: <n>
+```
+
+Use the Edit tool to add these lines. Never overwrite existing frontmatter fields.
```

Fixed in ce4864d. Added Step 8.5: after editing workflow-state.md, the agent switches to a housekeeping branch chore/issue-draft-state-<slug>-<runid>, commits the workflow-state.md change, pushes, and opens a non-draft PR — same pattern as /issue:breakdown Step 10.5. Also added git switch <integration-branch> at end of Step 5 so the working tree is back on the integration branch before Steps 6–8 run.

### Review Comment 3178992121

- Author: Luis85
- Path: .claude/agents/issue-draft.md
- Line: 118
- Commit: 6b21d3bdb45af15c41b79693f31a684088f38a99
- Created: 2026-05-04T00:20:05Z
- Updated: 2026-05-04T00:20:05Z
- URL: https://github.com/Luis85/agentic-workflow/pull/303#discussion_r3178992121

```diff
@@ -0,0 +1,151 @@
+---
+name: issue-draft
+description: Opens an early draft PR seeded from idea.md and applies a PRD sentinel block to the parent issue body. Triggered by /issue:draft. Writes draft_pr, draft_pr_branch, and issue_number to workflow-state.md. Does not modify idea.md, requirements.md, design.md, spec.md, or tasks.md.
+tools: [Read, Edit, Write, Bash, Grep, Glob]
+model: sonnet
+color: cyan
+---
+
+You are the **issue-draft** agent.
+
+## Scope
+
+You open one draft PR for a feature that has reached Stage 1 (`idea.md` complete). You read `specs/<slug>/idea.md` and `specs/<slug>/workflow-state.md`, create a branch, push an empty commit, open a draft PR seeded from the idea, apply the PRD sentinel block to the parent issue, and record `draft_pr`, `draft_pr_branch`, and `issue_number` into `workflow-state.md`.
+
+You do **not** modify `idea.md`, `requirements.md`, `design.md`, `spec.md`, or `tasks.md`. You do not invoke `issue-pr-sync` — that skill is invoked by subsequent stage conductors.
+
+## Read first
+
+1. `docs/superpowers/specs/2026-05-04-issue-draft-track-design.md` — source-of-truth design.
+2. `docs/issue-draft-track.md` — methodology.
+3. `templates/issue-draft-pr-body-template.md` — PR body to render.
+4. `templates/issue-prd-template.md` — issue PRD sentinel to render.
+5. `specs/<slug>/idea.md` — seed content for PR body and issue PRD.
+6. `specs/<slug>/workflow-state.md` — confirm `idea.md` status is `complete`.
+
+## Procedure
+
+### Step 1 — Pre-flight
+
+- `gh auth status` must succeed. Hard-stop if not.
+- `gh issue view <n> --json number,title,body,labels,state` — hard-stop if `state != "OPEN"`.
+- `git status --porcelain` — hard-stop if working tree is dirty.
+- Detect the integration branch (same resolution as the `issue-breakdown` agent — see `docs/branching.md`):
+  1. `git symbolic-ref --short refs/remotes/origin/HEAD` (strip `origin/` prefix).
+  2. Prefer `develop` if that remote ref exists.
+  3. Fall back to `main`.
+
+### Step 2 — Resolve spec slug
+
+1. Scan issue body for the first `specs/<slug>/` link. If found, use that slug.
+2. Else scan issue labels for `spec:<slug>`. If found, use that slug.
+3. Else surface to the conductor: list every `specs/*/workflow-state.md` whose `idea.md` artifact status is `complete`; conductor asks user to pick.
+
+### Step 3 — Verify gate
+
+Read `specs/<slug>/workflow-state.md`. Hard-stop if `idea.md` is not `complete`. Surface: "run `/spec:idea` first; `/issue:draft` requires `idea.md` complete."
+
+### Step 4 — Idempotency check
+
+Read `workflow-state.md`. If `draft_pr` already set, surface to conductor: "draft PR #<n> already exists for this feature. Open it or clear `draft_pr` from `workflow-state.md` to re-run." Return to conductor; do not proceed.
+
+### Step 5 — Create branch and empty commit
+
+```bash
+# Detect integration branch (already resolved in Step 1)
+BRANCH="feat/<slug>-draft"
+git switch -c "${BRANCH}" <integration-branch>
+git commit --allow-empty -m "chore(<area>): open draft discussion for <slug>"
+git push -u origin "${BRANCH}"
+```
+
+If branch name collides on remote, append `-2` and retry once.
+
+### Step 6 — Render and open draft PR
+
+Strip frontmatter from `templates/issue-draft-pr-body-template.md` (drop everything up to and including the second `---` line). Substitute placeholders:
+
+- `<slug>` → feature slug
+- `<feature title>` → `title` field from `workflow-state.md` (or issue title)
+- `<issue-number>` → issue number
+
+Write rendered body to `.issue-draft-staging/pr-body.md`.
+
+```bash
+mkdir -p .issue-draft-staging
+gh pr create \
+  --draft \
+  --base <integration-branch> \
+  --head "${BRANCH}" \
+  --title "feat(<area>): <feature title> [draft]" \
+  --body-file .issue-draft-staging/pr-body.md
+rm .issue-draft-staging/pr-body.md
+```
+
+Capture the PR number as `<pr-number>`.
+
+### Step 7 — Apply PRD sentinel block to issue body
+
+Fetch current issue body:
+
+```bash
+gh issue view <n> --json body --jq '.body'
+```
+
+Strip frontmatter from `templates/issue-prd-template.md`. Substitute:
+
+- `<slug>` → feature slug
+- `<from idea.md>` in the Problem section → first paragraph of `idea.md` body after the frontmatter
+- `<from idea.md>` in the Solution direction section → the "Solution direction" or "Proposed solution" section from `idea.md` if present, else the second paragraph
+
+If the issue body already has a `<!-- BEGIN issue-draft:<slug> -->` block, replace it in-place. Otherwise append it at the end of the issue body.
+
+Write rendered body to `.issue-draft-staging/issue-body.md`.
+
+```bash
+gh issue edit <n> --body-file .issue-draft-staging/issue-body.md
+rm .issue-draft-staging/issue-body.md
+```
+
+Attempt `rmdir .issue-draft-staging` (silently ignore if non-empty).
+
+### Step 8 — Record state in workflow-state.md
+
+Append the three new optional fields to the YAML frontmatter of `specs/<slug>/workflow-state.md`:
+
+```yaml
+draft_pr: <pr-number>
+draft_pr_branch: feat/<slug>-draft
```

Fixed in ce4864d. Step 5 now checks for remote branch existence before creating, storing the actual name in BRANCH (with any -2 suffix). Step 8 uses ${BRANCH} instead of the hardcoded string, so draft_pr_branch always reflects the branch that was actually pushed.

### Review Comment 3178997573

- Author: chatgpt-codex-connector[bot]
- Path: .claude/skills/issue-pr-sync/SKILL.md
- Line: 34
- Commit: 2e51bd688ff5a56e51602c98c2e1398d97066cad
- Created: 2026-05-04T00:24:50Z
- Updated: 2026-05-04T00:24:50Z
- URL: https://github.com/Luis85/agentic-workflow/pull/303#discussion_r3178997573

```diff
@@ -0,0 +1,131 @@
+---
+name: issue-pr-sync
+description: >
+  Shared skill invoked by stage conductors (Stages 2–6) and /issue:breakdown as a non-fatal last step.
+  Reads draft_pr + issue_number from workflow-state.md and updates both the draft PR body and the issue
+  PRD sentinel block with the just-completed stage's artifact. No-op when draft_pr is absent.
+  No slash command — invoked by other conductors only.
+---
+
+# issue-pr-sync
+
+Shared sync primitive. No slash command. Conductors invoke this as their **last step** after stage work completes.
+
+## When to invoke
+
+- After each stage conductor (Stages 2–6: `spec:research`, `spec:requirements`, `spec:design`, `spec:specify`, `spec:tasks`) completes its primary work.
+- After `/issue:breakdown` Step 10.5 (housekeeping commit).
+- **Never** invoked directly by the user. **Never** invoked by `/spec:idea` (Stage 1).
+
+## Pre-condition check (no-op gate)
+
+Read `specs/<slug>/workflow-state.md`. If `draft_pr` field is absent or empty, **exit silently** — this feature has not run `/issue:draft`. No warning, no side-effects.
+
+## Inputs
+
+Calling conductor passes:
+
+| Input | Source |
+|---|---|
+| `draft_pr` | `workflow-state.md` — PR number (integer) |
+| `issue_number` | `workflow-state.md` — GitHub issue number (integer) |
+| `slug` | Feature slug (e.g. `auth`) |
+| `stage` | Stage just completed (e.g. `research`, `requirements`, `design`, `specify`, `tasks`, `breakdown`) |
+| `artifact_path` | Path to the new artifact (e.g. `specs/<slug>/requirements.md`) |
```

**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Declare `slice_prs` as a required breakdown sync input**

The breakdown path in this same skill requires populating the draft PR Tasks line from the slice PR list, but the published input contract omits `slice_prs`, so callers following this interface cannot reliably provide the data needed for `stage: breakdown`. In practice this makes the sync behavior under-specified and can leave the Tasks/work-packages section incomplete after `/issue:breakdown`.

Useful? React with 👍 / 👎.

### Review Comment 3178997576

- Author: chatgpt-codex-connector[bot]
- Path: .claude/skills/issue-pr-sync/SKILL.md
- Line: 62
- Commit: 2e51bd688ff5a56e51602c98c2e1398d97066cad
- Created: 2026-05-04T00:24:50Z
- Updated: 2026-05-04T00:24:50Z
- URL: https://github.com/Luis85/agentic-workflow/pull/303#discussion_r3178997576

```diff
@@ -0,0 +1,131 @@
+---
+name: issue-pr-sync
+description: >
+  Shared skill invoked by stage conductors (Stages 2–6) and /issue:breakdown as a non-fatal last step.
+  Reads draft_pr + issue_number from workflow-state.md and updates both the draft PR body and the issue
+  PRD sentinel block with the just-completed stage's artifact. No-op when draft_pr is absent.
+  No slash command — invoked by other conductors only.
+---
+
+# issue-pr-sync
+
+Shared sync primitive. No slash command. Conductors invoke this as their **last step** after stage work completes.
+
+## When to invoke
+
+- After each stage conductor (Stages 2–6: `spec:research`, `spec:requirements`, `spec:design`, `spec:specify`, `spec:tasks`) completes its primary work.
+- After `/issue:breakdown` Step 10.5 (housekeeping commit).
+- **Never** invoked directly by the user. **Never** invoked by `/spec:idea` (Stage 1).
+
+## Pre-condition check (no-op gate)
+
+Read `specs/<slug>/workflow-state.md`. If `draft_pr` field is absent or empty, **exit silently** — this feature has not run `/issue:draft`. No warning, no side-effects.
+
+## Inputs
+
+Calling conductor passes:
+
+| Input | Source |
+|---|---|
+| `draft_pr` | `workflow-state.md` — PR number (integer) |
+| `issue_number` | `workflow-state.md` — GitHub issue number (integer) |
+| `slug` | Feature slug (e.g. `auth`) |
+| `stage` | Stage just completed (e.g. `research`, `requirements`, `design`, `specify`, `tasks`, `breakdown`) |
+| `artifact_path` | Path to the new artifact (e.g. `specs/<slug>/requirements.md`) |
+
+## Steps
+
+### 1 — Verify draft PR still open
+
+```bash
+gh pr view <draft_pr> --json state --jq '.state'
+```
+
+If output is not `OPEN`, emit a warning: "draft PR #<n> is not open — skipping issue-pr-sync. Close the PR manually or update `draft_pr` in `workflow-state.md`." Return without further action.
+
+### 2 — Fetch current PR body
+
+```bash
+gh pr view <draft_pr> --json body --jq '.body'
+```
+
+### 3 — Render updated PR body
+
+Locate the `<!-- BEGIN issue-draft-pr:<slug> --> … <!-- END issue-draft-pr:<slug> -->` sentinel block.
+
+Update `**Current stage:**` to the just-completed stage name.
+
+Update the matching `- <Stage>: *(pending)*` line in the Spec lineage section to:
+
+```
+- <Stage>: `<artifact_path>`
+```
```

**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Map `specify` stage to the PR lineage `Spec` row**

The stage conductors pass `stage: specify`, but this update rule says to replace a matching `- <Stage>: *(pending)*` row; the template row is `- Spec: *(pending)*`, not `Specify`. Without an explicit mapping here, the `/spec:specify` sync step can fail to update the intended lineage entry (or create a divergent label), leaving the draft PR body out of sync with completed artifacts.

Useful? React with 👍 / 👎.

### Review Comment 3179024609

- Author: chatgpt-codex-connector[bot]
- Path: .claude/skills/issue-pr-sync/SKILL.md
- Line: 67
- Commit: 2e51bd688ff5a56e51602c98c2e1398d97066cad
- Created: 2026-05-04T00:47:01Z
- Updated: 2026-05-04T00:47:01Z
- URL: https://github.com/Luis85/agentic-workflow/pull/303#discussion_r3179024609

```diff
@@ -0,0 +1,131 @@
+---
+name: issue-pr-sync
+description: >
+  Shared skill invoked by stage conductors (Stages 2–6) and /issue:breakdown as a non-fatal last step.
+  Reads draft_pr + issue_number from workflow-state.md and updates both the draft PR body and the issue
+  PRD sentinel block with the just-completed stage's artifact. No-op when draft_pr is absent.
+  No slash command — invoked by other conductors only.
+---
+
+# issue-pr-sync
+
+Shared sync primitive. No slash command. Conductors invoke this as their **last step** after stage work completes.
+
+## When to invoke
+
+- After each stage conductor (Stages 2–6: `spec:research`, `spec:requirements`, `spec:design`, `spec:specify`, `spec:tasks`) completes its primary work.
+- After `/issue:breakdown` Step 10.5 (housekeeping commit).
+- **Never** invoked directly by the user. **Never** invoked by `/spec:idea` (Stage 1).
+
+## Pre-condition check (no-op gate)
+
+Read `specs/<slug>/workflow-state.md`. If `draft_pr` field is absent or empty, **exit silently** — this feature has not run `/issue:draft`. No warning, no side-effects.
+
+## Inputs
+
+Calling conductor passes:
+
+| Input | Source |
+|---|---|
+| `draft_pr` | `workflow-state.md` — PR number (integer) |
+| `issue_number` | `workflow-state.md` — GitHub issue number (integer) |
+| `slug` | Feature slug (e.g. `auth`) |
+| `stage` | Stage just completed (e.g. `research`, `requirements`, `design`, `specify`, `tasks`, `breakdown`) |
+| `artifact_path` | Path to the new artifact (e.g. `specs/<slug>/requirements.md`) |
+
+## Steps
+
+### 1 — Verify draft PR still open
+
+```bash
+gh pr view <draft_pr> --json state --jq '.state'
+```
+
+If output is not `OPEN`, emit a warning: "draft PR #<n> is not open — skipping issue-pr-sync. Close the PR manually or update `draft_pr` in `workflow-state.md`." Return without further action.
+
+### 2 — Fetch current PR body
+
+```bash
+gh pr view <draft_pr> --json body --jq '.body'
+```
+
+### 3 — Render updated PR body
+
+Locate the `<!-- BEGIN issue-draft-pr:<slug> --> … <!-- END issue-draft-pr:<slug> -->` sentinel block.
+
+Update `**Current stage:**` to the just-completed stage name.
+
+Update the matching `- <Stage>: *(pending)*` line in the Spec lineage section to:
+
+```
+- <Stage>: `<artifact_path>`
+```
+
+If the stage is `breakdown`: add a human-readable note after the sentinel block (outside it):
+```
+*Implementation has moved to slice PRs. This draft PR is ready to close.*
+```
```

**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Make breakdown-close note insertion idempotent**

The breakdown path asks the sync step to append `*Implementation has moved to slice PRs...*` outside the sentinel while also preserving everything outside the sentinel unchanged. On any re-run of `issue-pr-sync` for `stage: breakdown` (which is the documented recovery path after non-fatal failures), this will duplicate the note each time, so the PR body drifts on retries instead of remaining idempotent.

Useful? React with 👍 / 👎.

### Review Comment 3179024610

- Author: chatgpt-codex-connector[bot]
- Path: .claude/agents/issue-draft.md
- Line: 60
- Commit: 2e51bd688ff5a56e51602c98c2e1398d97066cad
- Created: 2026-05-04T00:47:01Z
- Updated: 2026-05-04T00:47:01Z
- URL: https://github.com/Luis85/agentic-workflow/pull/303#discussion_r3179024610

```diff
@@ -0,0 +1,176 @@
+---
+name: issue-draft
+description: Opens an early draft PR seeded from idea.md and applies a PRD sentinel block to the parent issue body. Triggered by /issue:draft. Writes draft_pr, draft_pr_branch, and issue_number to workflow-state.md. Does not modify idea.md, requirements.md, design.md, spec.md, or tasks.md.
+tools: [Read, Edit, Write, Bash, Grep, Glob]
+model: sonnet
+color: cyan
+---
+
+You are the **issue-draft** agent.
+
+## Scope
+
+You open one draft PR for a feature that has reached Stage 1 (`idea.md` complete). You read `specs/<slug>/idea.md` and `specs/<slug>/workflow-state.md`, create a branch, push an empty commit, open a draft PR seeded from the idea, apply the PRD sentinel block to the parent issue, and record `draft_pr`, `draft_pr_branch`, and `issue_number` into `workflow-state.md`.
+
+You do **not** modify `idea.md`, `requirements.md`, `design.md`, `spec.md`, or `tasks.md`. You do not invoke `issue-pr-sync` — that skill is invoked by subsequent stage conductors.
+
+## Read first
+
+1. `docs/superpowers/specs/2026-05-04-issue-draft-track-design.md` — source-of-truth design.
+2. `docs/issue-draft-track.md` — methodology.
+3. `templates/issue-draft-pr-body-template.md` — PR body to render.
+4. `templates/issue-prd-template.md` — issue PRD sentinel to render.
+5. `specs/<slug>/idea.md` — seed content for PR body and issue PRD.
+6. `specs/<slug>/workflow-state.md` — confirm `idea.md` status is `complete`.
+
+## Procedure
+
+### Step 1 — Pre-flight
+
+- `gh auth status` must succeed. Hard-stop if not.
+- `gh issue view <n> --json number,title,body,labels,state` — hard-stop if `state != "OPEN"`.
+- `git status --porcelain` — hard-stop if working tree is dirty.
+- Detect the integration branch (same resolution as the `issue-breakdown` agent — see `docs/branching.md`):
+  1. `git symbolic-ref --short refs/remotes/origin/HEAD` (strip `origin/` prefix).
+  2. Prefer `develop` if that remote ref exists.
+  3. Fall back to `main`.
+
+### Step 2 — Resolve spec slug
+
+1. Scan issue body for the first `specs/<slug>/` link. If found, use that slug.
+2. Else scan issue labels for `spec:<slug>`. If found, use that slug.
+3. Else surface to the conductor: list every `specs/*/workflow-state.md` whose `idea.md` artifact status is `complete`; conductor asks user to pick.
+
+### Step 3 — Verify gate
+
+Read `specs/<slug>/workflow-state.md`. Hard-stop if `idea.md` is not `complete`. Surface: "run `/spec:idea` first; `/issue:draft` requires `idea.md` complete."
+
+### Step 4 — Idempotency check
+
+Read `workflow-state.md`. If `draft_pr` already set, surface to conductor: "draft PR #<n> already exists for this feature. Open it or clear `draft_pr` from `workflow-state.md` to re-run." Return to conductor; do not proceed.
+
+### Step 5 — Create branch and empty commit
+
+```bash
+# Detect integration branch (already resolved in Step 1)
+BRANCH="feat/<slug>-draft"
+if git ls-remote --exit-code origin "${BRANCH}" >/dev/null 2>&1; then
+  BRANCH="feat/<slug>-draft-2"
+fi
+git switch -c "${BRANCH}" <integration-branch>
```

**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Guard local branch collisions when creating draft branch**

Branch collision handling only checks the remote and then creates the branch with `git switch -c`. If a prior partial run left a local `feat/<slug>-draft` (or `-2`) branch but `draft_pr` was never recorded, rerunning `/issue:draft` reaches this step and fails immediately with "branch already exists," blocking recovery. The collision logic should also handle local refs (and repeated suffix collisions), not just `git ls-remote`.

Useful? React with 👍 / 👎.

## Raw API Payload

<details>
<summary>JSON snapshot</summary>

```json
{
  "type": "pull_request",
  "item": {
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/303",
    "id": 3621178781,
    "node_id": "PR_kwDOSNUxQM7X1s2d",
    "html_url": "https://github.com/Luis85/agentic-workflow/pull/303",
    "diff_url": "https://github.com/Luis85/agentic-workflow/pull/303.diff",
    "patch_url": "https://github.com/Luis85/agentic-workflow/pull/303.patch",
    "issue_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/303",
    "number": 303,
    "state": "closed",
    "locked": false,
    "title": "feat(workflow): add issue-draft track — early draft PR + living PRD from /spec:idea",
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
    "body": "<!-- BEGIN issue-draft-pr:issue-draft-track -->\n## Draft: issue-draft track — early draft PR + living PRD\n\nRefs #302\n\n**Current stage:** `idea`\n\n## Spec lineage\n\n- Idea / Design: `docs/superpowers/specs/2026-05-04-issue-draft-track-design.md`\n- Research: *(pending)*\n- Requirements: *(pending)*\n- Design: *(pending)*\n- Spec: *(pending)*\n- Tasks: *(pending)*\n<!-- END issue-draft-pr:issue-draft-track -->\n\n---\n\n## Open questions / feedback welcome\n\n*(free-form — this section is never overwritten by automation)*\n\n---\n\n## Summary\n\nAdds the **issue-draft track**: a new opt-in Specorator track that opens a draft PR immediately after `/spec:idea` completes and keeps both the issue body (as a living PRD) and the draft PR body in sync as each subsequent stage completes.\n\nNew surfaces:\n- `/issue:draft <n>` conductor + slash command + specialist agent\n- `issue-pr-sync` shared skill (first skill-invoked-by-skills pattern in this repo)\n- PRD and draft PR body templates\n- Methodology doc + ADR\n\nAdditive changes to existing surfaces:\n- Stage conductors 2–6 (`spec:research` → `spec:tasks`) each get one non-fatal final step\n- `/issue:breakdown` gets one additive final step (after Step 9.5)\n\nDesign spec: `docs/superpowers/specs/2026-05-04-issue-draft-track-design.md`",
    "created_at": "2026-05-03T23:20:55Z",
    "updated_at": "2026-05-05T21:04:09Z",
    "closed_at": "2026-05-05T21:04:07Z",
    "merged_at": "2026-05-05T21:04:07Z",
    "merge_commit_sha": "e11209df2a69f0c9bbddeb32f73a9a75e07fe4e8",
    "assignees": [],
    "requested_reviewers": [],
    "requested_teams": [],
    "labels": [
      {
        "id": 10872207631,
        "node_id": "LA_kwDOSNUxQM8AAAACiAi5Dw",
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap:issue-draft-track",
        "name": "roadmap:issue-draft-track",
        "color": "22d3ee",
        "default": false,
        "description": "Issue-draft track — early draft PR plus living PRD updated each spec stage"
      }
    ],
    "milestone": null,
    "draft": false,
    "commits_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/303/commits",
    "review_comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/303/comments",
    "review_comment_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments{/number}",
    "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/303/comments",
    "statuses_url": "https://api.github.com/repos/Luis85/agentic-workflow/statuses/2e51bd688ff5a56e51602c98c2e1398d97066cad",
    "head": {
      "label": "Luis85:feat/issue-draft-track",
      "ref": "feat/issue-draft-track",
      "sha": "2e51bd688ff5a56e51602c98c2e1398d97066cad",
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
      "sha": "b3918297f1573009941a25b83fe830dd5c883bb5",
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
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/303"
      },
      "html": {
        "href": "https://github.com/Luis85/agentic-workflow/pull/303"
      },
      "issue": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/issues/303"
      },
      "comments": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/issues/303/comments"
      },
      "review_comments": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/303/comments"
      },
      "review_comment": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments{/number}"
      },
      "commits": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/303/commits"
      },
      "statuses": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/statuses/2e51bd688ff5a56e51602c98c2e1398d97066cad"
      }
    },
    "author_association": "OWNER",
    "auto_merge": null,
    "assignee": null,
    "active_lock_reason": null,
    "commits": 22,
    "changed_files": 29,
    "additions": 2436,
    "deletions": 22
  },
  "comments": [
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/comments/4367543726",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/303#issuecomment-4367543726",
      "issue_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/303",
      "id": 4367543726,
      "node_id": "IC_kwDOSNUxQM8AAAABBFNtrg",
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
      "created_at": "2026-05-04T00:20:13Z",
      "updated_at": "2026-05-04T00:20:13Z",
      "body": "@codex review",
      "author_association": "OWNER",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/comments/4367543726/reactions",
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
      "performed_via_github_app": null
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/comments/4382996375",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/303#issuecomment-4382996375",
      "issue_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/303",
      "id": 4382996375,
      "node_id": "IC_kwDOSNUxQM8AAAABBT83lw",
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
      "created_at": "2026-05-05T20:58:55Z",
      "updated_at": "2026-05-05T20:58:55Z",
      "body": "@codex review",
      "author_association": "OWNER",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/comments/4382996375/reactions",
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
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/comments/4383012435",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/303#issuecomment-4383012435",
      "issue_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/303",
      "id": 4383012435,
      "node_id": "IC_kwDOSNUxQM8AAAABBT92Uw",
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
      "created_at": "2026-05-05T21:01:42Z",
      "updated_at": "2026-05-05T21:01:42Z",
      "body": "Codex Review: Didn't find any major issues. Can't wait for the next one!\n\n<details> <summary>ℹ️ About Codex in GitHub</summary>\n<br/>\n\n[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you\n- Open a pull request for review\n- Mark a draft as ready\n- Comment \"@codex review\".\n\nIf Codex has suggestions, it will comment; otherwise it will react with 👍.\n\n\n\n\nCodex can also answer questions or update the PR. Try commenting \"@codex address that feedback\".\n            \n</details>",
      "author_association": "NONE",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/comments/4383012435/reactions",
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
      "id": 25194219078,
      "node_id": "HRDE_lADOSNUxQM8AAAABBKqkjM8AAAAF3bFGRg",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25194219078",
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
      "created_at": "2026-05-05T21:04:09Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/303",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/303/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/303/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/303/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/303",
        "id": 4373259404,
        "node_id": "PR_kwDOSNUxQM7X1s2d",
        "number": 303,
        "title": "feat(workflow): add issue-draft track — early draft PR + living PRD from /spec:idea",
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
            "id": 10872207631,
            "node_id": "LA_kwDOSNUxQM8AAAACiAi5Dw",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap:issue-draft-track",
            "name": "roadmap:issue-draft-track",
            "color": "22d3ee",
            "default": false,
            "description": "Issue-draft track — early draft PR plus living PRD updated each spec stage"
          }
        ],
        "state": "closed",
        "locked": false,
        "assignees": [],
        "milestone": null,
        "comments": 3,
        "created_at": "2026-05-03T23:20:55Z",
        "updated_at": "2026-05-05T21:04:09Z",
        "closed_at": "2026-05-05T21:04:07Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/303",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/303",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/303.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/303.patch",
          "merged_at": "2026-05-05T21:04:07Z"
        },
        "body": "<!-- BEGIN issue-draft-pr:issue-draft-track -->\n## Draft: issue-draft track — early draft PR + living PRD\n\nRefs #302\n\n**Current stage:** `idea`\n\n## Spec lineage\n\n- Idea / Design: `docs/superpowers/specs/2026-05-04-issue-draft-track-design.md`\n- Research: *(pending)*\n- Requirements: *(pending)*\n- Design: *(pending)*\n- Spec: *(pending)*\n- Tasks: *(pending)*\n<!-- END issue-draft-pr:issue-draft-track -->\n\n---\n\n## Open questions / feedback welcome\n\n*(free-form — this section is never overwritten by automation)*\n\n---\n\n## Summary\n\nAdds the **issue-draft track**: a new opt-in Specorator track that opens a draft PR immediately after `/spec:idea` completes and keeps both the issue body (as a living PRD) and the draft PR body in sync as each subsequent stage completes.\n\nNew surfaces:\n- `/issue:draft <n>` conductor + slash command + specialist agent\n- `issue-pr-sync` shared skill (first skill-invoked-by-skills pattern in this repo)\n- PRD and draft PR body templates\n- Methodology doc + ADR\n\nAdditive changes to existing surfaces:\n- Stage conductors 2–6 (`spec:research` → `spec:tasks`) each get one non-fatal final step\n- `/issue:breakdown` gets one additive final step (after Step 9.5)\n\nDesign spec: `docs/superpowers/specs/2026-05-04-issue-draft-track-design.md`",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/303/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/303/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25194218286,
      "node_id": "CE_lADOSNUxQM8AAAABBKqkjM8AAAAF3bFDLg",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25194218286",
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
      "created_at": "2026-05-05T21:04:08Z",
      "state_reason": null,
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/303",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/303/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/303/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/303/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/303",
        "id": 4373259404,
        "node_id": "PR_kwDOSNUxQM7X1s2d",
        "number": 303,
        "title": "feat(workflow): add issue-draft track — early draft PR + living PRD from /spec:idea",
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
            "id": 10872207631,
            "node_id": "LA_kwDOSNUxQM8AAAACiAi5Dw",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap:issue-draft-track",
            "name": "roadmap:issue-draft-track",
            "color": "22d3ee",
            "default": false,
            "description": "Issue-draft track — early draft PR plus living PRD updated each spec stage"
          }
        ],
        "state": "closed",
        "locked": false,
        "assignees": [],
        "milestone": null,
        "comments": 3,
        "created_at": "2026-05-03T23:20:55Z",
        "updated_at": "2026-05-05T21:04:09Z",
        "closed_at": "2026-05-05T21:04:07Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/303",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/303",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/303.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/303.patch",
          "merged_at": "2026-05-05T21:04:07Z"
        },
        "body": "<!-- BEGIN issue-draft-pr:issue-draft-track -->\n## Draft: issue-draft track — early draft PR + living PRD\n\nRefs #302\n\n**Current stage:** `idea`\n\n## Spec lineage\n\n- Idea / Design: `docs/superpowers/specs/2026-05-04-issue-draft-track-design.md`\n- Research: *(pending)*\n- Requirements: *(pending)*\n- Design: *(pending)*\n- Spec: *(pending)*\n- Tasks: *(pending)*\n<!-- END issue-draft-pr:issue-draft-track -->\n\n---\n\n## Open questions / feedback welcome\n\n*(free-form — this section is never overwritten by automation)*\n\n---\n\n## Summary\n\nAdds the **issue-draft track**: a new opt-in Specorator track that opens a draft PR immediately after `/spec:idea` completes and keeps both the issue body (as a living PRD) and the draft PR body in sync as each subsequent stage completes.\n\nNew surfaces:\n- `/issue:draft <n>` conductor + slash command + specialist agent\n- `issue-pr-sync` shared skill (first skill-invoked-by-skills pattern in this repo)\n- PRD and draft PR body templates\n- Methodology doc + ADR\n\nAdditive changes to existing surfaces:\n- Stage conductors 2–6 (`spec:research` → `spec:tasks`) each get one non-fatal final step\n- `/issue:breakdown` gets one additive final step (after Step 9.5)\n\nDesign spec: `docs/superpowers/specs/2026-05-04-issue-draft-track-design.md`",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/303/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/303/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25194218241,
      "node_id": "ME_lADOSNUxQM8AAAABBKqkjM8AAAAF3bFDAQ",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25194218241",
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
      "commit_id": "e11209df2a69f0c9bbddeb32f73a9a75e07fe4e8",
      "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/e11209df2a69f0c9bbddeb32f73a9a75e07fe4e8",
      "created_at": "2026-05-05T21:04:07Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/303",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/303/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/303/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/303/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/303",
        "id": 4373259404,
        "node_id": "PR_kwDOSNUxQM7X1s2d",
        "number": 303,
        "title": "feat(workflow): add issue-draft track — early draft PR + living PRD from /spec:idea",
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
            "id": 10872207631,
            "node_id": "LA_kwDOSNUxQM8AAAACiAi5Dw",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap:issue-draft-track",
            "name": "roadmap:issue-draft-track",
            "color": "22d3ee",
            "default": false,
            "description": "Issue-draft track — early draft PR plus living PRD updated each spec stage"
          }
        ],
        "state": "closed",
        "locked": false,
        "assignees": [],
        "milestone": null,
        "comments": 3,
        "created_at": "2026-05-03T23:20:55Z",
        "updated_at": "2026-05-05T21:04:09Z",
        "closed_at": "2026-05-05T21:04:07Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/303",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/303",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/303.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/303.patch",
          "merged_at": "2026-05-05T21:04:07Z"
        },
        "body": "<!-- BEGIN issue-draft-pr:issue-draft-track -->\n## Draft: issue-draft track — early draft PR + living PRD\n\nRefs #302\n\n**Current stage:** `idea`\n\n## Spec lineage\n\n- Idea / Design: `docs/superpowers/specs/2026-05-04-issue-draft-track-design.md`\n- Research: *(pending)*\n- Requirements: *(pending)*\n- Design: *(pending)*\n- Spec: *(pending)*\n- Tasks: *(pending)*\n<!-- END issue-draft-pr:issue-draft-track -->\n\n---\n\n## Open questions / feedback welcome\n\n*(free-form — this section is never overwritten by automation)*\n\n---\n\n## Summary\n\nAdds the **issue-draft track**: a new opt-in Specorator track that opens a draft PR immediately after `/spec:idea` completes and keeps both the issue body (as a living PRD) and the draft PR body in sync as each subsequent stage completes.\n\nNew surfaces:\n- `/issue:draft <n>` conductor + slash command + specialist agent\n- `issue-pr-sync` shared skill (first skill-invoked-by-skills pattern in this repo)\n- PRD and draft PR body templates\n- Methodology doc + ADR\n\nAdditive changes to existing surfaces:\n- Stage conductors 2–6 (`spec:research` → `spec:tasks`) each get one non-fatal final step\n- `/issue:breakdown` gets one additive final step (after Step 9.5)\n\nDesign spec: `docs/superpowers/specs/2026-05-04-issue-draft-track-design.md`",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/303/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/303/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25194151482,
      "node_id": "SE_lADOSNUxQM8AAAABBKqkjM8AAAAF3bA-Og",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25194151482",
      "actor": {
        "login": "codex",
        "id": 267193182,
        "node_id": "U_kgDOD-0LXg",
        "avatar_url": "https://avatars.githubusercontent.com/u/267193182?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/codex",
        "html_url": "https://github.com/codex",
        "followers_url": "https://api.github.com/users/codex/followers",
        "following_url": "https://api.github.com/users/codex/following{/other_user}",
        "gists_url": "https://api.github.com/users/codex/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/codex/starred{/owner}{/repo}",
        "subscriptions_url": "https://api.github.com/users/codex/subscriptions",
        "organizations_url": "https://api.github.com/users/codex/orgs",
        "repos_url": "https://api.github.com/users/codex/repos",
        "events_url": "https://api.github.com/users/codex/events{/privacy}",
        "received_events_url": "https://api.github.com/users/codex/received_events",
        "type": "User",
        "user_view_type": "public",
        "site_admin": false
      },
      "event": "subscribed",
      "commit_id": null,
      "commit_url": null,
      "created_at": "2026-05-05T21:01:44Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/303",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/303/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/303/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/303/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/303",
        "id": 4373259404,
        "node_id": "PR_kwDOSNUxQM7X1s2d",
        "number": 303,
        "title": "feat(workflow): add issue-draft track — early draft PR + living PRD from /spec:idea",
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
            "id": 10872207631,
            "node_id": "LA_kwDOSNUxQM8AAAACiAi5Dw",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap:issue-draft-track",
            "name": "roadmap:issue-draft-track",
            "color": "22d3ee",
            "default": false,
            "description": "Issue-draft track — early draft PR plus living PRD updated each spec stage"
          }
        ],
        "state": "closed",
        "locked": false,
        "assignees": [],
        "milestone": null,
        "comments": 3,
        "created_at": "2026-05-03T23:20:55Z",
        "updated_at": "2026-05-05T21:04:09Z",
        "closed_at": "2026-05-05T21:04:07Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/303",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/303",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/303.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/303.patch",
          "merged_at": "2026-05-05T21:04:07Z"
        },
        "body": "<!-- BEGIN issue-draft-pr:issue-draft-track -->\n## Draft: issue-draft track — early draft PR + living PRD\n\nRefs #302\n\n**Current stage:** `idea`\n\n## Spec lineage\n\n- Idea / Design: `docs/superpowers/specs/2026-05-04-issue-draft-track-design.md`\n- Research: *(pending)*\n- Requirements: *(pending)*\n- Design: *(pending)*\n- Spec: *(pending)*\n- Tasks: *(pending)*\n<!-- END issue-draft-pr:issue-draft-track -->\n\n---\n\n## Open questions / feedback welcome\n\n*(free-form — this section is never overwritten by automation)*\n\n---\n\n## Summary\n\nAdds the **issue-draft track**: a new opt-in Specorator track that opens a draft PR immediately after `/spec:idea` completes and keeps both the issue body (as a living PRD) and the draft PR body in sync as each subsequent stage completes.\n\nNew surfaces:\n- `/issue:draft <n>` conductor + slash command + specialist agent\n- `issue-pr-sync` shared skill (first skill-invoked-by-skills pattern in this repo)\n- PRD and draft PR body templates\n- Methodology doc + ADR\n\nAdditive changes to existing surfaces:\n- Stage conductors 2–6 (`spec:research` → `spec:tasks`) each get one non-fatal final step\n- `/issue:breakdown` gets one additive final step (after Step 9.5)\n\nDesign spec: `docs/superpowers/specs/2026-05-04-issue-draft-track-design.md`",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/303/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/303/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25194151452,
      "node_id": "MEE_lADOSNUxQM8AAAABBKqkjM8AAAAF3bA-HA",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25194151452",
      "actor": {
        "login": "codex",
        "id": 267193182,
        "node_id": "U_kgDOD-0LXg",
        "avatar_url": "https://avatars.githubusercontent.com/u/267193182?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/codex",
        "html_url": "https://github.com/codex",
        "followers_url": "https://api.github.com/users/codex/followers",
        "following_url": "https://api.github.com/users/codex/following{/other_user}",
        "gists_url": "https://api.github.com/users/codex/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/codex/starred{/owner}{/repo}",
        "subscriptions_url": "https://api.github.com/users/codex/subscriptions",
        "organizations_url": "https://api.github.com/users/codex/orgs",
        "repos_url": "https://api.github.com/users/codex/repos",
        "events_url": "https://api.github.com/users/codex/events{/privacy}",
        "received_events_url": "https://api.github.com/users/codex/received_events",
        "type": "User",
        "user_view_type": "public",
        "site_admin": false
      },
      "event": "mentioned",
      "commit_id": null,
      "commit_url": null,
      "created_at": "2026-05-05T21:01:43Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/303",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/303/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/303/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/303/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/303",
        "id": 4373259404,
        "node_id": "PR_kwDOSNUxQM7X1s2d",
        "number": 303,
        "title": "feat(workflow): add issue-draft track — early draft PR + living PRD from /spec:idea",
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
            "id": 10872207631,
            "node_id": "LA_kwDOSNUxQM8AAAACiAi5Dw",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap:issue-draft-track",
            "name": "roadmap:issue-draft-track",
            "color": "22d3ee",
            "default": false,
            "description": "Issue-draft track — early draft PR plus living PRD updated each spec stage"
          }
        ],
        "state": "closed",
        "locked": false,
        "assignees": [],
        "milestone": null,
        "comments": 3,
        "created_at": "2026-05-03T23:20:55Z",
        "updated_at": "2026-05-05T21:04:09Z",
        "closed_at": "2026-05-05T21:04:07Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/303",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/303",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/303.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/303.patch",
          "merged_at": "2026-05-05T21:04:07Z"
        },
        "body": "<!-- BEGIN issue-draft-pr:issue-draft-track -->\n## Draft: issue-draft track — early draft PR + living PRD\n\nRefs #302\n\n**Current stage:** `idea`\n\n## Spec lineage\n\n- Idea / Design: `docs/superpowers/specs/2026-05-04-issue-draft-track-design.md`\n- Research: *(pending)*\n- Requirements: *(pending)*\n- Design: *(pending)*\n- Spec: *(pending)*\n- Tasks: *(pending)*\n<!-- END issue-draft-pr:issue-draft-track -->\n\n---\n\n## Open questions / feedback welcome\n\n*(free-form — this section is never overwritten by automation)*\n\n---\n\n## Summary\n\nAdds the **issue-draft track**: a new opt-in Specorator track that opens a draft PR immediately after `/spec:idea` completes and keeps both the issue body (as a living PRD) and the draft PR body in sync as each subsequent stage completes.\n\nNew surfaces:\n- `/issue:draft <n>` conductor + slash command + specialist agent\n- `issue-pr-sync` shared skill (first skill-invoked-by-skills pattern in this repo)\n- PRD and draft PR body templates\n- Methodology doc + ADR\n\nAdditive changes to existing surfaces:\n- Stage conductors 2–6 (`spec:research` → `spec:tasks`) each get one non-fatal final step\n- `/issue:breakdown` gets one additive final step (after Step 9.5)\n\nDesign spec: `docs/superpowers/specs/2026-05-04-issue-draft-track-design.md`",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/303/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/303/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25194068006,
      "node_id": "SE_lADOSNUxQM8AAAABBKqkjM8AAAAF3a74Jg",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25194068006",
      "actor": {
        "login": "codex",
        "id": 267193182,
        "node_id": "U_kgDOD-0LXg",
        "avatar_url": "https://avatars.githubusercontent.com/u/267193182?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/codex",
        "html_url": "https://github.com/codex",
        "followers_url": "https://api.github.com/users/codex/followers",
        "following_url": "https://api.github.com/users/codex/following{/other_user}",
        "gists_url": "https://api.github.com/users/codex/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/codex/starred{/owner}{/repo}",
        "subscriptions_url": "https://api.github.com/users/codex/subscriptions",
        "organizations_url": "https://api.github.com/users/codex/orgs",
        "repos_url": "https://api.github.com/users/codex/repos",
        "events_url": "https://api.github.com/users/codex/events{/privacy}",
        "received_events_url": "https://api.github.com/users/codex/received_events",
        "type": "User",
        "user_view_type": "public",
        "site_admin": false
      },
      "event": "subscribed",
      "commit_id": null,
      "commit_url": null,
      "created_at": "2026-05-05T20:58:56Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/303",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/303/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/303/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/303/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/303",
        "id": 4373259404,
        "node_id": "PR_kwDOSNUxQM7X1s2d",
        "number": 303,
        "title": "feat(workflow): add issue-draft track — early draft PR + living PRD from /spec:idea",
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
            "id": 10872207631,
            "node_id": "LA_kwDOSNUxQM8AAAACiAi5Dw",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap:issue-draft-track",
            "name": "roadmap:issue-draft-track",
            "color": "22d3ee",
            "default": false,
            "description": "Issue-draft track — early draft PR plus living PRD updated each spec stage"
          }
        ],
        "state": "closed",
        "locked": false,
        "assignees": [],
        "milestone": null,
        "comments": 3,
        "created_at": "2026-05-03T23:20:55Z",
        "updated_at": "2026-05-05T21:04:09Z",
        "closed_at": "2026-05-05T21:04:07Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/303",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/303",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/303.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/303.patch",
          "merged_at": "2026-05-05T21:04:07Z"
        },
        "body": "<!-- BEGIN issue-draft-pr:issue-draft-track -->\n## Draft: issue-draft track — early draft PR + living PRD\n\nRefs #302\n\n**Current stage:** `idea`\n\n## Spec lineage\n\n- Idea / Design: `docs/superpowers/specs/2026-05-04-issue-draft-track-design.md`\n- Research: *(pending)*\n- Requirements: *(pending)*\n- Design: *(pending)*\n- Spec: *(pending)*\n- Tasks: *(pending)*\n<!-- END issue-draft-pr:issue-draft-track -->\n\n---\n\n## Open questions / feedback welcome\n\n*(free-form — this section is never overwritten by automation)*\n\n---\n\n## Summary\n\nAdds the **issue-draft track**: a new opt-in Specorator track that opens a draft PR immediately after `/spec:idea` completes and keeps both the issue body (as a living PRD) and the draft PR body in sync as each subsequent stage completes.\n\nNew surfaces:\n- `/issue:draft <n>` conductor + slash command + specialist agent\n- `issue-pr-sync` shared skill (first skill-invoked-by-skills pattern in this repo)\n- PRD and draft PR body templates\n- Methodology doc + ADR\n\nAdditive changes to existing surfaces:\n- Stage conductors 2–6 (`spec:research` → `spec:tasks`) each get one non-fatal final step\n- `/issue:breakdown` gets one additive final step (after Step 9.5)\n\nDesign spec: `docs/superpowers/specs/2026-05-04-issue-draft-track-design.md`",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/303/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/303/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25194067957,
      "node_id": "MEE_lADOSNUxQM8AAAABBKqkjM8AAAAF3a739Q",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25194067957",
      "actor": {
        "login": "codex",
        "id": 267193182,
        "node_id": "U_kgDOD-0LXg",
        "avatar_url": "https://avatars.githubusercontent.com/u/267193182?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/codex",
        "html_url": "https://github.com/codex",
        "followers_url": "https://api.github.com/users/codex/followers",
        "following_url": "https://api.github.com/users/codex/following{/other_user}",
        "gists_url": "https://api.github.com/users/codex/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/codex/starred{/owner}{/repo}",
        "subscriptions_url": "https://api.github.com/users/codex/subscriptions",
        "organizations_url": "https://api.github.com/users/codex/orgs",
        "repos_url": "https://api.github.com/users/codex/repos",
        "events_url": "https://api.github.com/users/codex/events{/privacy}",
        "received_events_url": "https://api.github.com/users/codex/received_events",
        "type": "User",
        "user_view_type": "public",
        "site_admin": false
      },
      "event": "mentioned",
      "commit_id": null,
      "commit_url": null,
      "created_at": "2026-05-05T20:58:56Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/303",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/303/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/303/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/303/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/303",
        "id": 4373259404,
        "node_id": "PR_kwDOSNUxQM7X1s2d",
        "number": 303,
        "title": "feat(workflow): add issue-draft track — early draft PR + living PRD from /spec:idea",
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
            "id": 10872207631,
            "node_id": "LA_kwDOSNUxQM8AAAACiAi5Dw",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap:issue-draft-track",
            "name": "roadmap:issue-draft-track",
            "color": "22d3ee",
            "default": false,
            "description": "Issue-draft track — early draft PR plus living PRD updated each spec stage"
          }
        ],
        "state": "closed",
        "locked": false,
        "assignees": [],
        "milestone": null,
        "comments": 3,
        "created_at": "2026-05-03T23:20:55Z",
        "updated_at": "2026-05-05T21:04:09Z",
        "closed_at": "2026-05-05T21:04:07Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/303",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/303",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/303.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/303.patch",
          "merged_at": "2026-05-05T21:04:07Z"
        },
        "body": "<!-- BEGIN issue-draft-pr:issue-draft-track -->\n## Draft: issue-draft track — early draft PR + living PRD\n\nRefs #302\n\n**Current stage:** `idea`\n\n## Spec lineage\n\n- Idea / Design: `docs/superpowers/specs/2026-05-04-issue-draft-track-design.md`\n- Research: *(pending)*\n- Requirements: *(pending)*\n- Design: *(pending)*\n- Spec: *(pending)*\n- Tasks: *(pending)*\n<!-- END issue-draft-pr:issue-draft-track -->\n\n---\n\n## Open questions / feedback welcome\n\n*(free-form — this section is never overwritten by automation)*\n\n---\n\n## Summary\n\nAdds the **issue-draft track**: a new opt-in Specorator track that opens a draft PR immediately after `/spec:idea` completes and keeps both the issue body (as a living PRD) and the draft PR body in sync as each subsequent stage completes.\n\nNew surfaces:\n- `/issue:draft <n>` conductor + slash command + specialist agent\n- `issue-pr-sync` shared skill (first skill-invoked-by-skills pattern in this repo)\n- PRD and draft PR body templates\n- Methodology doc + ADR\n\nAdditive changes to existing surfaces:\n- Stage conductors 2–6 (`spec:research` → `spec:tasks`) each get one non-fatal final step\n- `/issue:breakdown` gets one additive final step (after Step 9.5)\n\nDesign spec: `docs/superpowers/specs/2026-05-04-issue-draft-track-design.md`",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/303/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/303/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25189843991,
      "node_id": "LE_lADOSNUxQM8AAAABBKqkjM8AAAAF3W6EFw",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25189843991",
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
      "created_at": "2026-05-05T18:49:31Z",
      "label": {
        "name": "roadmap:issue-draft-track",
        "color": "22d3ee"
      },
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/303",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/303/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/303/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/303/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/303",
        "id": 4373259404,
        "node_id": "PR_kwDOSNUxQM7X1s2d",
        "number": 303,
        "title": "feat(workflow): add issue-draft track — early draft PR + living PRD from /spec:idea",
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
            "id": 10872207631,
            "node_id": "LA_kwDOSNUxQM8AAAACiAi5Dw",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap:issue-draft-track",
            "name": "roadmap:issue-draft-track",
            "color": "22d3ee",
            "default": false,
            "description": "Issue-draft track — early draft PR plus living PRD updated each spec stage"
          }
        ],
        "state": "closed",
        "locked": false,
        "assignees": [],
        "milestone": null,
        "comments": 3,
        "created_at": "2026-05-03T23:20:55Z",
        "updated_at": "2026-05-05T21:04:09Z",
        "closed_at": "2026-05-05T21:04:07Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/303",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/303",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/303.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/303.patch",
          "merged_at": "2026-05-05T21:04:07Z"
        },
        "body": "<!-- BEGIN issue-draft-pr:issue-draft-track -->\n## Draft: issue-draft track — early draft PR + living PRD\n\nRefs #302\n\n**Current stage:** `idea`\n\n## Spec lineage\n\n- Idea / Design: `docs/superpowers/specs/2026-05-04-issue-draft-track-design.md`\n- Research: *(pending)*\n- Requirements: *(pending)*\n- Design: *(pending)*\n- Spec: *(pending)*\n- Tasks: *(pending)*\n<!-- END issue-draft-pr:issue-draft-track -->\n\n---\n\n## Open questions / feedback welcome\n\n*(free-form — this section is never overwritten by automation)*\n\n---\n\n## Summary\n\nAdds the **issue-draft track**: a new opt-in Specorator track that opens a draft PR immediately after `/spec:idea` completes and keeps both the issue body (as a living PRD) and the draft PR body in sync as each subsequent stage completes.\n\nNew surfaces:\n- `/issue:draft <n>` conductor + slash command + specialist agent\n- `issue-pr-sync` shared skill (first skill-invoked-by-skills pattern in this repo)\n- PRD and draft PR body templates\n- Methodology doc + ADR\n\nAdditive changes to existing surfaces:\n- Stage conductors 2–6 (`spec:research` → `spec:tasks`) each get one non-fatal final step\n- `/issue:breakdown` gets one additive final step (after Step 9.5)\n\nDesign spec: `docs/superpowers/specs/2026-05-04-issue-draft-track-design.md`",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/303/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/303/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25114544271,
      "node_id": "SE_lADOSNUxQM8AAAABBKqkjM8AAAAF2PGIjw",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25114544271",
      "actor": {
        "login": "codex",
        "id": 267193182,
        "node_id": "U_kgDOD-0LXg",
        "avatar_url": "https://avatars.githubusercontent.com/u/267193182?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/codex",
        "html_url": "https://github.com/codex",
        "followers_url": "https://api.github.com/users/codex/followers",
        "following_url": "https://api.github.com/users/codex/following{/other_user}",
        "gists_url": "https://api.github.com/users/codex/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/codex/starred{/owner}{/repo}",
        "subscriptions_url": "https://api.github.com/users/codex/subscriptions",
        "organizations_url": "https://api.github.com/users/codex/orgs",
        "repos_url": "https://api.github.com/users/codex/repos",
        "events_url": "https://api.github.com/users/codex/events{/privacy}",
        "received_events_url": "https://api.github.com/users/codex/received_events",
        "type": "User",
        "user_view_type": "public",
        "site_admin": false
      },
      "event": "subscribed",
      "commit_id": null,
      "commit_url": null,
      "created_at": "2026-05-04T00:20:14Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/303",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/303/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/303/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/303/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/303",
        "id": 4373259404,
        "node_id": "PR_kwDOSNUxQM7X1s2d",
        "number": 303,
        "title": "feat(workflow): add issue-draft track — early draft PR + living PRD from /spec:idea",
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
            "id": 10872207631,
            "node_id": "LA_kwDOSNUxQM8AAAACiAi5Dw",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap:issue-draft-track",
            "name": "roadmap:issue-draft-track",
            "color": "22d3ee",
            "default": false,
            "description": "Issue-draft track — early draft PR plus living PRD updated each spec stage"
          }
        ],
        "state": "closed",
        "locked": false,
        "assignees": [],
        "milestone": null,
        "comments": 3,
        "created_at": "2026-05-03T23:20:55Z",
        "updated_at": "2026-05-05T21:04:09Z",
        "closed_at": "2026-05-05T21:04:07Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/303",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/303",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/303.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/303.patch",
          "merged_at": "2026-05-05T21:04:07Z"
        },
        "body": "<!-- BEGIN issue-draft-pr:issue-draft-track -->\n## Draft: issue-draft track — early draft PR + living PRD\n\nRefs #302\n\n**Current stage:** `idea`\n\n## Spec lineage\n\n- Idea / Design: `docs/superpowers/specs/2026-05-04-issue-draft-track-design.md`\n- Research: *(pending)*\n- Requirements: *(pending)*\n- Design: *(pending)*\n- Spec: *(pending)*\n- Tasks: *(pending)*\n<!-- END issue-draft-pr:issue-draft-track -->\n\n---\n\n## Open questions / feedback welcome\n\n*(free-form — this section is never overwritten by automation)*\n\n---\n\n## Summary\n\nAdds the **issue-draft track**: a new opt-in Specorator track that opens a draft PR immediately after `/spec:idea` completes and keeps both the issue body (as a living PRD) and the draft PR body in sync as each subsequent stage completes.\n\nNew surfaces:\n- `/issue:draft <n>` conductor + slash command + specialist agent\n- `issue-pr-sync` shared skill (first skill-invoked-by-skills pattern in this repo)\n- PRD and draft PR body templates\n- Methodology doc + ADR\n\nAdditive changes to existing surfaces:\n- Stage conductors 2–6 (`spec:research` → `spec:tasks`) each get one non-fatal final step\n- `/issue:breakdown` gets one additive final step (after Step 9.5)\n\nDesign spec: `docs/superpowers/specs/2026-05-04-issue-draft-track-design.md`",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/303/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/303/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25114544258,
      "node_id": "MEE_lADOSNUxQM8AAAABBKqkjM8AAAAF2PGIgg",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25114544258",
      "actor": {
        "login": "codex",
        "id": 267193182,
        "node_id": "U_kgDOD-0LXg",
        "avatar_url": "https://avatars.githubusercontent.com/u/267193182?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/codex",
        "html_url": "https://github.com/codex",
        "followers_url": "https://api.github.com/users/codex/followers",
        "following_url": "https://api.github.com/users/codex/following{/other_user}",
        "gists_url": "https://api.github.com/users/codex/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/codex/starred{/owner}{/repo}",
        "subscriptions_url": "https://api.github.com/users/codex/subscriptions",
        "organizations_url": "https://api.github.com/users/codex/orgs",
        "repos_url": "https://api.github.com/users/codex/repos",
        "events_url": "https://api.github.com/users/codex/events{/privacy}",
        "received_events_url": "https://api.github.com/users/codex/received_events",
        "type": "User",
        "user_view_type": "public",
        "site_admin": false
      },
      "event": "mentioned",
      "commit_id": null,
      "commit_url": null,
      "created_at": "2026-05-04T00:20:14Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/303",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/303/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/303/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/303/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/303",
        "id": 4373259404,
        "node_id": "PR_kwDOSNUxQM7X1s2d",
        "number": 303,
        "title": "feat(workflow): add issue-draft track — early draft PR + living PRD from /spec:idea",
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
            "id": 10872207631,
            "node_id": "LA_kwDOSNUxQM8AAAACiAi5Dw",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap:issue-draft-track",
            "name": "roadmap:issue-draft-track",
            "color": "22d3ee",
            "default": false,
            "description": "Issue-draft track — early draft PR plus living PRD updated each spec stage"
          }
        ],
        "state": "closed",
        "locked": false,
        "assignees": [],
        "milestone": null,
        "comments": 3,
        "created_at": "2026-05-03T23:20:55Z",
        "updated_at": "2026-05-05T21:04:09Z",
        "closed_at": "2026-05-05T21:04:07Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/303",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/303",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/303.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/303.patch",
          "merged_at": "2026-05-05T21:04:07Z"
        },
        "body": "<!-- BEGIN issue-draft-pr:issue-draft-track -->\n## Draft: issue-draft track — early draft PR + living PRD\n\nRefs #302\n\n**Current stage:** `idea`\n\n## Spec lineage\n\n- Idea / Design: `docs/superpowers/specs/2026-05-04-issue-draft-track-design.md`\n- Research: *(pending)*\n- Requirements: *(pending)*\n- Design: *(pending)*\n- Spec: *(pending)*\n- Tasks: *(pending)*\n<!-- END issue-draft-pr:issue-draft-track -->\n\n---\n\n## Open questions / feedback welcome\n\n*(free-form — this section is never overwritten by automation)*\n\n---\n\n## Summary\n\nAdds the **issue-draft track**: a new opt-in Specorator track that opens a draft PR immediately after `/spec:idea` completes and keeps both the issue body (as a living PRD) and the draft PR body in sync as each subsequent stage completes.\n\nNew surfaces:\n- `/issue:draft <n>` conductor + slash command + specialist agent\n- `issue-pr-sync` shared skill (first skill-invoked-by-skills pattern in this repo)\n- PRD and draft PR body templates\n- Methodology doc + ADR\n\nAdditive changes to existing surfaces:\n- Stage conductors 2–6 (`spec:research` → `spec:tasks`) each get one non-fatal final step\n- `/issue:breakdown` gets one additive final step (after Step 9.5)\n\nDesign spec: `docs/superpowers/specs/2026-05-04-issue-draft-track-design.md`",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/303/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/303/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25113950635,
      "node_id": "RFRE_lADOSNUxQM8AAAABBKqkjM8AAAAF2Oh5qw",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25113950635",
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
      "event": "ready_for_review",
      "commit_id": null,
      "commit_url": null,
      "created_at": "2026-05-03T23:22:21Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/303",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/303/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/303/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/303/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/303",
        "id": 4373259404,
        "node_id": "PR_kwDOSNUxQM7X1s2d",
        "number": 303,
        "title": "feat(workflow): add issue-draft track — early draft PR + living PRD from /spec:idea",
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
            "id": 10872207631,
            "node_id": "LA_kwDOSNUxQM8AAAACiAi5Dw",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap:issue-draft-track",
            "name": "roadmap:issue-draft-track",
            "color": "22d3ee",
            "default": false,
            "description": "Issue-draft track — early draft PR plus living PRD updated each spec stage"
          }
        ],
        "state": "closed",
        "locked": false,
        "assignees": [],
        "milestone": null,
        "comments": 3,
        "created_at": "2026-05-03T23:20:55Z",
        "updated_at": "2026-05-05T21:04:09Z",
        "closed_at": "2026-05-05T21:04:07Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/303",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/303",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/303.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/303.patch",
          "merged_at": "2026-05-05T21:04:07Z"
        },
        "body": "<!-- BEGIN issue-draft-pr:issue-draft-track -->\n## Draft: issue-draft track — early draft PR + living PRD\n\nRefs #302\n\n**Current stage:** `idea`\n\n## Spec lineage\n\n- Idea / Design: `docs/superpowers/specs/2026-05-04-issue-draft-track-design.md`\n- Research: *(pending)*\n- Requirements: *(pending)*\n- Design: *(pending)*\n- Spec: *(pending)*\n- Tasks: *(pending)*\n<!-- END issue-draft-pr:issue-draft-track -->\n\n---\n\n## Open questions / feedback welcome\n\n*(free-form — this section is never overwritten by automation)*\n\n---\n\n## Summary\n\nAdds the **issue-draft track**: a new opt-in Specorator track that opens a draft PR immediately after `/spec:idea` completes and keeps both the issue body (as a living PRD) and the draft PR body in sync as each subsequent stage completes.\n\nNew surfaces:\n- `/issue:draft <n>` conductor + slash command + specialist agent\n- `issue-pr-sync` shared skill (first skill-invoked-by-skills pattern in this repo)\n- PRD and draft PR body templates\n- Methodology doc + ADR\n\nAdditive changes to existing surfaces:\n- Stage conductors 2–6 (`spec:research` → `spec:tasks`) each get one non-fatal final step\n- `/issue:breakdown` gets one additive final step (after Step 9.5)\n\nDesign spec: `docs/superpowers/specs/2026-05-04-issue-draft-track-design.md`",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/303/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/303/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    }
  ],
  "reviews": [
    {
      "id": 4216985768,
      "node_id": "PRR_kwDOSNUxQM77Whio",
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
      "body": "\n### 💡 Codex Review\n\nHere are some automated review suggestions for this pull request.\n\n**Reviewed commit:** `104e6b5074`\n    \n\n<details> <summary>ℹ️ About Codex in GitHub</summary>\n<br/>\n\n[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you\n- Open a pull request for review\n- Mark a draft as ready\n- Comment \"@codex review\".\n\nIf Codex has suggestions, it will comment; otherwise it will react with 👍.\n\n\n\n\nCodex can also answer questions or update the PR. Try commenting \"@codex address that feedback\".\n            \n</details>",
      "state": "COMMENTED",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/303#pullrequestreview-4216985768",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/303",
      "author_association": "NONE",
      "_links": {
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/303#pullrequestreview-4216985768"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/303"
        }
      },
      "submitted_at": "2026-05-03T23:35:45Z",
      "commit_id": "104e6b50740b2cf3912e5dd8fb88c0f8fa620579"
    },
    {
      "id": 4216989858,
      "node_id": "PRR_kwDOSNUxQM77Wiii",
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
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/303#pullrequestreview-4216989858",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/303",
      "author_association": "OWNER",
      "_links": {
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/303#pullrequestreview-4216989858"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/303"
        }
      },
      "submitted_at": "2026-05-03T23:40:08Z",
      "commit_id": "c785dabd89443f7302a0e8036ca71e9f52b71437"
    },
    {
      "id": 4217022014,
      "node_id": "PRR_kwDOSNUxQM77WqY-",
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
      "body": "\n### 💡 Codex Review\n\nHere are some automated review suggestions for this pull request.\n\n**Reviewed commit:** `6b21d3bdb4`\n    \n\n<details> <summary>ℹ️ About Codex in GitHub</summary>\n<br/>\n\n[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you\n- Open a pull request for review\n- Mark a draft as ready\n- Comment \"@codex review\".\n\nIf Codex has suggestions, it will comment; otherwise it will react with 👍.\n\n\n\n\nCodex can also answer questions or update the PR. Try commenting \"@codex address that feedback\".\n            \n</details>",
      "state": "COMMENTED",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/303#pullrequestreview-4217022014",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/303",
      "author_association": "NONE",
      "_links": {
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/303#pullrequestreview-4217022014"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/303"
        }
      },
      "submitted_at": "2026-05-04T00:12:17Z",
      "commit_id": "6b21d3bdb45af15c41b79693f31a684088f38a99"
    },
    {
      "id": 4217030314,
      "node_id": "PRR_kwDOSNUxQM77Wsaq",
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
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/303#pullrequestreview-4217030314",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/303",
      "author_association": "OWNER",
      "_links": {
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/303#pullrequestreview-4217030314"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/303"
        }
      },
      "submitted_at": "2026-05-04T00:19:56Z",
      "commit_id": "ce4864d87f31ab926c5c924ee783ce9c6571ad02"
    },
    {
      "id": 4217030476,
      "node_id": "PRR_kwDOSNUxQM77WsdM",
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
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/303#pullrequestreview-4217030476",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/303",
      "author_association": "OWNER",
      "_links": {
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/303#pullrequestreview-4217030476"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/303"
        }
      },
      "submitted_at": "2026-05-04T00:20:05Z",
      "commit_id": "ce4864d87f31ab926c5c924ee783ce9c6571ad02"
    },
    {
      "id": 4217035119,
      "node_id": "PRR_kwDOSNUxQM77Wtlv",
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
      "body": "\n### 💡 Codex Review\n\nHere are some automated review suggestions for this pull request.\n\n**Reviewed commit:** `ce4864d87f`\n    \n\n<details> <summary>ℹ️ About Codex in GitHub</summary>\n<br/>\n\n[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you\n- Open a pull request for review\n- Mark a draft as ready\n- Comment \"@codex review\".\n\nIf Codex has suggestions, it will comment; otherwise it will react with 👍.\n\n\n\n\nCodex can also answer questions or update the PR. Try commenting \"@codex address that feedback\".\n            \n</details>",
      "state": "COMMENTED",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/303#pullrequestreview-4217035119",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/303",
      "author_association": "NONE",
      "_links": {
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/303#pullrequestreview-4217035119"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/303"
        }
      },
      "submitted_at": "2026-05-04T00:24:50Z",
      "commit_id": "ce4864d87f31ab926c5c924ee783ce9c6571ad02"
    },
    {
      "id": 4217062174,
      "node_id": "PRR_kwDOSNUxQM77W0Me",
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
      "body": "\n### 💡 Codex Review\n\nHere are some automated review suggestions for this pull request.\n\n**Reviewed commit:** `9097cfc8b9`\n    \n\n<details> <summary>ℹ️ About Codex in GitHub</summary>\n<br/>\n\n[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you\n- Open a pull request for review\n- Mark a draft as ready\n- Comment \"@codex review\".\n\nIf Codex has suggestions, it will comment; otherwise it will react with 👍.\n\n\n\n\nCodex can also answer questions or update the PR. Try commenting \"@codex address that feedback\".\n            \n</details>",
      "state": "COMMENTED",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/303#pullrequestreview-4217062174",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/303",
      "author_association": "NONE",
      "_links": {
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/303#pullrequestreview-4217062174"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/303"
        }
      },
      "submitted_at": "2026-05-04T00:47:01Z",
      "commit_id": "9097cfc8b95dd7faef194290db09945c9142dc65"
    }
  ],
  "reviewComments": [
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3178941473",
      "pull_request_review_id": 4216985768,
      "id": 3178941473,
      "node_id": "PRRC_kwDOSNUxQM69eswh",
      "diff_hunk": "@@ -0,0 +1,1326 @@\n+# Issue-draft track — Implementation Plan\n+\n+> **For agentic workers:** REQUIRED: Use superpowers:subagent-driven-development (if subagents available) or superpowers:executing-plans to implement this plan. Steps use checkbox (`- [ ]`) syntax for tracking.\n+\n+**Goal:** Add the issue-draft track — a `/issue:draft <n>` command that opens an early draft PR seeded from `idea.md`, applies a PRD sentinel block to the issue body, and keeps both in sync via a shared `issue-pr-sync` skill invoked by each stage conductor as a non-fatal last step.\n+\n+**Architecture:** Pure markdown delivery (skills, agents, templates, methodology doc, ADR). No TypeScript changes. The verify gate (`npm run verify`) acts as the test harness — each new file must pass frontmatter, link, agent, and command-docs checks before the task is committed. Files are created dependency-first so path references never point to missing targets.\n+\n+**Tech Stack:** Markdown, YAML frontmatter, `gh` CLI, `git`, `npm run verify`, `npm run fix`\n+\n+**Working directory:** `.worktrees/issue-draft-track/` (branch `feat/issue-draft-track`)\n+\n+**Issue:** [#302](https://github.com/Luis85/agentic-workflow/issues/302) | **PR:** [#303](https://github.com/Luis85/agentic-workflow/pull/303)\n+\n+**Design spec:** `docs/superpowers/specs/2026-05-04-issue-draft-track-design.md`\n+\n+---\n+\n+## File map\n+\n+### New files (create in this order — each is referenced by files created after it)\n+\n+| # | Path | Purpose |\n+|---|---|---|\n+| 1 | `.gitignore` (edit) | Add `.issue-draft-staging/` |\n+| 2 | `docs/sink.md` (edit) | Add 5 new ownership rows |\n+| 3 | `templates/issue-prd-template.md` | PRD sentinel block template |\n+| 4 | `templates/issue-draft-pr-body-template.md` | Draft PR body skeleton |\n+| 5 | `docs/issue-draft-track.md` | Methodology doc |\n+| 6 | `docs/adr/0034-add-issue-draft-track.md` | ADR |\n+| 7 | `.claude/skills/issue-pr-sync/SKILL.md` | Shared sync skill (no command) |\n+| 8 | `.claude/agents/issue-draft.md` | Specialist subagent |\n+| 9 | `.claude/skills/issue-draft/SKILL.md` | Conductor skill |\n+| 10 | `.claude/commands/issue/draft.md` | Slash command |\n+\n+### Modified files\n+\n+| Path | Change |\n+|---|---|\n+| `.claude/commands/spec/research.md` | Add issue-pr-sync invocation as last step |\n+| `.claude/commands/spec/requirements.md` | Add issue-pr-sync invocation as last step |\n+| `.claude/commands/spec/design.md` | Add issue-pr-sync invocation as last step |\n+| `.claude/commands/spec/specify.md` | Add issue-pr-sync invocation as last step |\n+| `.claude/commands/spec/tasks.md` | Add issue-pr-sync invocation as last step |\n+| `.claude/skills/issue-breakdown/SKILL.md` | Add issue-pr-sync invocation as Step 9.75 (after Step 9.5, before Step 10) |\n+| `AGENTS.md` | Add `issue-draft` row to agent-classes table |\n+| `CLAUDE.md` | Add `/issue:draft` to \"Other tracks\" table |\n+\n+---\n+\n+## Chunk 1: Foundation — gitignore + sink + templates + docs\n+\n+### Task 1: Confirm verify baseline is green\n+\n+**Files:**\n+- Run: `npm run verify` in `.worktrees/issue-draft-track/`\n+\n+- [ ] **Step 1: Run verify to confirm clean baseline**\n+\n+```bash\n+cd .worktrees/issue-draft-track && npm run verify\n+```\n+\n+Expected: exit 0, no errors. If failures, fix them before proceeding.\n+\n+---\n+\n+### Task 1.5: Copy design spec into worktree\n+\n+**Files:**\n+- Create: `docs/superpowers/specs/2026-05-04-issue-draft-track-design.md` (copy from main-branch tree)\n+\n+The design spec lives in the primary working directory (`D:\\Projects\\agentic-workflow\\docs\\superpowers\\specs\\`) but is absent from the worktree. The methodology doc (Task 6) and conductor skill (Task 10) reference it by path — it must exist in the worktree before verify runs.\n+\n+- [ ] **Step 1: Copy from the primary working tree**\n+\n+```bash\n+cp ../../../docs/superpowers/specs/2026-05-04-issue-draft-track-design.md \\\n+   docs/superpowers/specs/2026-05-04-issue-draft-track-design.md\n+```\n+\n+(Run from `.worktrees/issue-draft-track/`. The `../../../` path resolves to the repo root.)",
      "path": "docs/superpowers/plans/2026-05-04-issue-draft-track.md",
      "commit_id": "104e6b50740b2cf3912e5dd8fb88c0f8fa620579",
      "original_commit_id": "104e6b50740b2cf3912e5dd8fb88c0f8fa620579",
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
      "body": "**<sub><sub>![P1 Badge](https://img.shields.io/badge/P1-orange?style=flat)</sub></sub>  Fix incorrect relative path for copying design spec**\n\nThe copy command in Task 1.5 uses `../../../docs/...` while stating it is run from `.worktrees/issue-draft-track/`; from that directory, `../../../` resolves to `/workspace`, not the repository root (`/workspace/agentic-workflow`). This makes the command fail to find the source file and blocks the workflow before subsequent verify steps can pass. Use the correct relative path from the worktree (e.g., `../../docs/...`) or an absolute repo-root-based path.\n\nUseful? React with 👍 / 👎.",
      "created_at": "2026-05-03T23:35:45Z",
      "updated_at": "2026-05-03T23:35:45Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/303#discussion_r3178941473",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/303",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3178941473"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/303#discussion_r3178941473"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/303"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3178941473/reactions",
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
      "original_start_line": 78,
      "start_side": "RIGHT",
      "line": null,
      "original_line": 82,
      "side": "RIGHT",
      "author_association": "NONE",
      "original_position": 82,
      "position": 1,
      "subject_type": "line"
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3178946273",
      "pull_request_review_id": 4216989858,
      "id": 3178946273,
      "node_id": "PRRC_kwDOSNUxQM69et7h",
      "diff_hunk": "@@ -0,0 +1,1326 @@\n+# Issue-draft track — Implementation Plan\n+\n+> **For agentic workers:** REQUIRED: Use superpowers:subagent-driven-development (if subagents available) or superpowers:executing-plans to implement this plan. Steps use checkbox (`- [ ]`) syntax for tracking.\n+\n+**Goal:** Add the issue-draft track — a `/issue:draft <n>` command that opens an early draft PR seeded from `idea.md`, applies a PRD sentinel block to the issue body, and keeps both in sync via a shared `issue-pr-sync` skill invoked by each stage conductor as a non-fatal last step.\n+\n+**Architecture:** Pure markdown delivery (skills, agents, templates, methodology doc, ADR). No TypeScript changes. The verify gate (`npm run verify`) acts as the test harness — each new file must pass frontmatter, link, agent, and command-docs checks before the task is committed. Files are created dependency-first so path references never point to missing targets.\n+\n+**Tech Stack:** Markdown, YAML frontmatter, `gh` CLI, `git`, `npm run verify`, `npm run fix`\n+\n+**Working directory:** `.worktrees/issue-draft-track/` (branch `feat/issue-draft-track`)\n+\n+**Issue:** [#302](https://github.com/Luis85/agentic-workflow/issues/302) | **PR:** [#303](https://github.com/Luis85/agentic-workflow/pull/303)\n+\n+**Design spec:** `docs/superpowers/specs/2026-05-04-issue-draft-track-design.md`\n+\n+---\n+\n+## File map\n+\n+### New files (create in this order — each is referenced by files created after it)\n+\n+| # | Path | Purpose |\n+|---|---|---|\n+| 1 | `.gitignore` (edit) | Add `.issue-draft-staging/` |\n+| 2 | `docs/sink.md` (edit) | Add 5 new ownership rows |\n+| 3 | `templates/issue-prd-template.md` | PRD sentinel block template |\n+| 4 | `templates/issue-draft-pr-body-template.md` | Draft PR body skeleton |\n+| 5 | `docs/issue-draft-track.md` | Methodology doc |\n+| 6 | `docs/adr/0034-add-issue-draft-track.md` | ADR |\n+| 7 | `.claude/skills/issue-pr-sync/SKILL.md` | Shared sync skill (no command) |\n+| 8 | `.claude/agents/issue-draft.md` | Specialist subagent |\n+| 9 | `.claude/skills/issue-draft/SKILL.md` | Conductor skill |\n+| 10 | `.claude/commands/issue/draft.md` | Slash command |\n+\n+### Modified files\n+\n+| Path | Change |\n+|---|---|\n+| `.claude/commands/spec/research.md` | Add issue-pr-sync invocation as last step |\n+| `.claude/commands/spec/requirements.md` | Add issue-pr-sync invocation as last step |\n+| `.claude/commands/spec/design.md` | Add issue-pr-sync invocation as last step |\n+| `.claude/commands/spec/specify.md` | Add issue-pr-sync invocation as last step |\n+| `.claude/commands/spec/tasks.md` | Add issue-pr-sync invocation as last step |\n+| `.claude/skills/issue-breakdown/SKILL.md` | Add issue-pr-sync invocation as Step 9.75 (after Step 9.5, before Step 10) |\n+| `AGENTS.md` | Add `issue-draft` row to agent-classes table |\n+| `CLAUDE.md` | Add `/issue:draft` to \"Other tracks\" table |\n+\n+---\n+\n+## Chunk 1: Foundation — gitignore + sink + templates + docs\n+\n+### Task 1: Confirm verify baseline is green\n+\n+**Files:**\n+- Run: `npm run verify` in `.worktrees/issue-draft-track/`\n+\n+- [ ] **Step 1: Run verify to confirm clean baseline**\n+\n+```bash\n+cd .worktrees/issue-draft-track && npm run verify\n+```\n+\n+Expected: exit 0, no errors. If failures, fix them before proceeding.\n+\n+---\n+\n+### Task 1.5: Copy design spec into worktree\n+\n+**Files:**\n+- Create: `docs/superpowers/specs/2026-05-04-issue-draft-track-design.md` (copy from main-branch tree)\n+\n+The design spec lives in the primary working directory (`D:\\Projects\\agentic-workflow\\docs\\superpowers\\specs\\`) but is absent from the worktree. The methodology doc (Task 6) and conductor skill (Task 10) reference it by path — it must exist in the worktree before verify runs.\n+\n+- [ ] **Step 1: Copy from the primary working tree**\n+\n+```bash\n+cp ../../../docs/superpowers/specs/2026-05-04-issue-draft-track-design.md \\\n+   docs/superpowers/specs/2026-05-04-issue-draft-track-design.md\n+```\n+\n+(Run from `.worktrees/issue-draft-track/`. The `../../../` path resolves to the repo root.)",
      "path": "docs/superpowers/plans/2026-05-04-issue-draft-track.md",
      "commit_id": "104e6b50740b2cf3912e5dd8fb88c0f8fa620579",
      "original_commit_id": "104e6b50740b2cf3912e5dd8fb88c0f8fa620579",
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
      "body": "Fixed.  is correct from  — updated in c785dab.",
      "created_at": "2026-05-03T23:40:08Z",
      "updated_at": "2026-05-03T23:40:09Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/303#discussion_r3178946273",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/303",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3178946273"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/303#discussion_r3178946273"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/303"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3178946273/reactions",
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
      "original_start_line": 78,
      "start_side": "RIGHT",
      "line": null,
      "original_line": 82,
      "side": "RIGHT",
      "in_reply_to_id": 3178941473,
      "author_association": "OWNER",
      "original_position": 82,
      "position": 1,
      "subject_type": "line"
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3178982728",
      "pull_request_review_id": 4217022014,
      "id": 3178982728,
      "node_id": "PRRC_kwDOSNUxQM69e21I",
      "diff_hunk": "@@ -0,0 +1,151 @@\n+---\n+name: issue-draft\n+description: Opens an early draft PR seeded from idea.md and applies a PRD sentinel block to the parent issue body. Triggered by /issue:draft. Writes draft_pr, draft_pr_branch, and issue_number to workflow-state.md. Does not modify idea.md, requirements.md, design.md, spec.md, or tasks.md.\n+tools: [Read, Edit, Write, Bash, Grep, Glob]\n+model: sonnet\n+color: cyan\n+---\n+\n+You are the **issue-draft** agent.\n+\n+## Scope\n+\n+You open one draft PR for a feature that has reached Stage 1 (`idea.md` complete). You read `specs/<slug>/idea.md` and `specs/<slug>/workflow-state.md`, create a branch, push an empty commit, open a draft PR seeded from the idea, apply the PRD sentinel block to the parent issue, and record `draft_pr`, `draft_pr_branch`, and `issue_number` into `workflow-state.md`.\n+\n+You do **not** modify `idea.md`, `requirements.md`, `design.md`, `spec.md`, or `tasks.md`. You do not invoke `issue-pr-sync` — that skill is invoked by subsequent stage conductors.\n+\n+## Read first\n+\n+1. `docs/superpowers/specs/2026-05-04-issue-draft-track-design.md` — source-of-truth design.\n+2. `docs/issue-draft-track.md` — methodology.\n+3. `templates/issue-draft-pr-body-template.md` — PR body to render.\n+4. `templates/issue-prd-template.md` — issue PRD sentinel to render.\n+5. `specs/<slug>/idea.md` — seed content for PR body and issue PRD.\n+6. `specs/<slug>/workflow-state.md` — confirm `idea.md` status is `complete`.\n+\n+## Procedure\n+\n+### Step 1 — Pre-flight\n+\n+- `gh auth status` must succeed. Hard-stop if not.\n+- `gh issue view <n> --json number,title,body,labels,state` — hard-stop if `state != \"OPEN\"`.\n+- `git status --porcelain` — hard-stop if working tree is dirty.\n+- Detect the integration branch (same resolution as the `issue-breakdown` agent — see `docs/branching.md`):\n+  1. `git symbolic-ref --short refs/remotes/origin/HEAD` (strip `origin/` prefix).\n+  2. Prefer `develop` if that remote ref exists.\n+  3. Fall back to `main`.\n+\n+### Step 2 — Resolve spec slug\n+\n+1. Scan issue body for the first `specs/<slug>/` link. If found, use that slug.\n+2. Else scan issue labels for `spec:<slug>`. If found, use that slug.\n+3. Else surface to the conductor: list every `specs/*/workflow-state.md` whose `idea.md` artifact status is `complete`; conductor asks user to pick.\n+\n+### Step 3 — Verify gate\n+\n+Read `specs/<slug>/workflow-state.md`. Hard-stop if `idea.md` is not `complete`. Surface: \"run `/spec:idea` first; `/issue:draft` requires `idea.md` complete.\"\n+\n+### Step 4 — Idempotency check\n+\n+Read `workflow-state.md`. If `draft_pr` already set, surface to conductor: \"draft PR #<n> already exists for this feature. Open it or clear `draft_pr` from `workflow-state.md` to re-run.\" Return to conductor; do not proceed.\n+\n+### Step 5 — Create branch and empty commit\n+\n+```bash\n+# Detect integration branch (already resolved in Step 1)\n+BRANCH=\"feat/<slug>-draft\"\n+git switch -c \"${BRANCH}\" <integration-branch>\n+git commit --allow-empty -m \"chore(<area>): open draft discussion for <slug>\"\n+git push -u origin \"${BRANCH}\"\n+```\n+\n+If branch name collides on remote, append `-2` and retry once.\n+\n+### Step 6 — Render and open draft PR\n+\n+Strip frontmatter from `templates/issue-draft-pr-body-template.md` (drop everything up to and including the second `---` line). Substitute placeholders:\n+\n+- `<slug>` → feature slug\n+- `<feature title>` → `title` field from `workflow-state.md` (or issue title)\n+- `<issue-number>` → issue number\n+\n+Write rendered body to `.issue-draft-staging/pr-body.md`.\n+\n+```bash\n+mkdir -p .issue-draft-staging\n+gh pr create \\\n+  --draft \\\n+  --base <integration-branch> \\\n+  --head \"${BRANCH}\" \\\n+  --title \"feat(<area>): <feature title> [draft]\" \\\n+  --body-file .issue-draft-staging/pr-body.md\n+rm .issue-draft-staging/pr-body.md\n+```\n+\n+Capture the PR number as `<pr-number>`.\n+\n+### Step 7 — Apply PRD sentinel block to issue body\n+\n+Fetch current issue body:\n+\n+```bash\n+gh issue view <n> --json body --jq '.body'\n+```\n+\n+Strip frontmatter from `templates/issue-prd-template.md`. Substitute:\n+\n+- `<slug>` → feature slug\n+- `<from idea.md>` in the Problem section → first paragraph of `idea.md` body after the frontmatter\n+- `<from idea.md>` in the Solution direction section → the \"Solution direction\" or \"Proposed solution\" section from `idea.md` if present, else the second paragraph\n+\n+If the issue body already has a `<!-- BEGIN issue-draft:<slug> -->` block, replace it in-place. Otherwise append it at the end of the issue body.\n+\n+Write rendered body to `.issue-draft-staging/issue-body.md`.\n+\n+```bash\n+gh issue edit <n> --body-file .issue-draft-staging/issue-body.md\n+rm .issue-draft-staging/issue-body.md\n+```\n+\n+Attempt `rmdir .issue-draft-staging` (silently ignore if non-empty).\n+\n+### Step 8 — Record state in workflow-state.md\n+\n+Append the three new optional fields to the YAML frontmatter of `specs/<slug>/workflow-state.md`:\n+\n+```yaml\n+draft_pr: <pr-number>\n+draft_pr_branch: feat/<slug>-draft\n+issue_number: <n>\n+```\n+\n+Use the Edit tool to add these lines. Never overwrite existing frontmatter fields.",
      "path": ".claude/agents/issue-draft.md",
      "commit_id": "6b21d3bdb45af15c41b79693f31a684088f38a99",
      "original_commit_id": "6b21d3bdb45af15c41b79693f31a684088f38a99",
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
      "body": "**<sub><sub>![P1 Badge](https://img.shields.io/badge/P1-orange?style=flat)</sub></sub>  Persist workflow-state updates before finishing /issue:draft**\n\nStep 8 instructs the agent to edit `specs/<slug>/workflow-state.md`, but the procedure ends with reporting and never commits/pushes those tracked edits or returns to a clean branch. That leaves a dirty worktree at the end of a successful run and makes the new `draft_pr`/`issue_number` metadata easy to lose (for example when switching branches), which breaks later sync steps that rely on this state.\n\nUseful? React with 👍 / 👎.",
      "created_at": "2026-05-04T00:12:18Z",
      "updated_at": "2026-05-04T00:12:18Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/303#discussion_r3178982728",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/303",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3178982728"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/303#discussion_r3178982728"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/303"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3178982728/reactions",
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
      "original_line": 122,
      "side": "RIGHT",
      "author_association": "NONE",
      "original_position": 122,
      "position": 1,
      "subject_type": "line"
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3178982730",
      "pull_request_review_id": 4217022014,
      "id": 3178982730,
      "node_id": "PRRC_kwDOSNUxQM69e21K",
      "diff_hunk": "@@ -0,0 +1,151 @@\n+---\n+name: issue-draft\n+description: Opens an early draft PR seeded from idea.md and applies a PRD sentinel block to the parent issue body. Triggered by /issue:draft. Writes draft_pr, draft_pr_branch, and issue_number to workflow-state.md. Does not modify idea.md, requirements.md, design.md, spec.md, or tasks.md.\n+tools: [Read, Edit, Write, Bash, Grep, Glob]\n+model: sonnet\n+color: cyan\n+---\n+\n+You are the **issue-draft** agent.\n+\n+## Scope\n+\n+You open one draft PR for a feature that has reached Stage 1 (`idea.md` complete). You read `specs/<slug>/idea.md` and `specs/<slug>/workflow-state.md`, create a branch, push an empty commit, open a draft PR seeded from the idea, apply the PRD sentinel block to the parent issue, and record `draft_pr`, `draft_pr_branch`, and `issue_number` into `workflow-state.md`.\n+\n+You do **not** modify `idea.md`, `requirements.md`, `design.md`, `spec.md`, or `tasks.md`. You do not invoke `issue-pr-sync` — that skill is invoked by subsequent stage conductors.\n+\n+## Read first\n+\n+1. `docs/superpowers/specs/2026-05-04-issue-draft-track-design.md` — source-of-truth design.\n+2. `docs/issue-draft-track.md` — methodology.\n+3. `templates/issue-draft-pr-body-template.md` — PR body to render.\n+4. `templates/issue-prd-template.md` — issue PRD sentinel to render.\n+5. `specs/<slug>/idea.md` — seed content for PR body and issue PRD.\n+6. `specs/<slug>/workflow-state.md` — confirm `idea.md` status is `complete`.\n+\n+## Procedure\n+\n+### Step 1 — Pre-flight\n+\n+- `gh auth status` must succeed. Hard-stop if not.\n+- `gh issue view <n> --json number,title,body,labels,state` — hard-stop if `state != \"OPEN\"`.\n+- `git status --porcelain` — hard-stop if working tree is dirty.\n+- Detect the integration branch (same resolution as the `issue-breakdown` agent — see `docs/branching.md`):\n+  1. `git symbolic-ref --short refs/remotes/origin/HEAD` (strip `origin/` prefix).\n+  2. Prefer `develop` if that remote ref exists.\n+  3. Fall back to `main`.\n+\n+### Step 2 — Resolve spec slug\n+\n+1. Scan issue body for the first `specs/<slug>/` link. If found, use that slug.\n+2. Else scan issue labels for `spec:<slug>`. If found, use that slug.\n+3. Else surface to the conductor: list every `specs/*/workflow-state.md` whose `idea.md` artifact status is `complete`; conductor asks user to pick.\n+\n+### Step 3 — Verify gate\n+\n+Read `specs/<slug>/workflow-state.md`. Hard-stop if `idea.md` is not `complete`. Surface: \"run `/spec:idea` first; `/issue:draft` requires `idea.md` complete.\"\n+\n+### Step 4 — Idempotency check\n+\n+Read `workflow-state.md`. If `draft_pr` already set, surface to conductor: \"draft PR #<n> already exists for this feature. Open it or clear `draft_pr` from `workflow-state.md` to re-run.\" Return to conductor; do not proceed.\n+\n+### Step 5 — Create branch and empty commit\n+\n+```bash\n+# Detect integration branch (already resolved in Step 1)\n+BRANCH=\"feat/<slug>-draft\"\n+git switch -c \"${BRANCH}\" <integration-branch>\n+git commit --allow-empty -m \"chore(<area>): open draft discussion for <slug>\"\n+git push -u origin \"${BRANCH}\"\n+```\n+\n+If branch name collides on remote, append `-2` and retry once.\n+\n+### Step 6 — Render and open draft PR\n+\n+Strip frontmatter from `templates/issue-draft-pr-body-template.md` (drop everything up to and including the second `---` line). Substitute placeholders:\n+\n+- `<slug>` → feature slug\n+- `<feature title>` → `title` field from `workflow-state.md` (or issue title)\n+- `<issue-number>` → issue number\n+\n+Write rendered body to `.issue-draft-staging/pr-body.md`.\n+\n+```bash\n+mkdir -p .issue-draft-staging\n+gh pr create \\\n+  --draft \\\n+  --base <integration-branch> \\\n+  --head \"${BRANCH}\" \\\n+  --title \"feat(<area>): <feature title> [draft]\" \\\n+  --body-file .issue-draft-staging/pr-body.md\n+rm .issue-draft-staging/pr-body.md\n+```\n+\n+Capture the PR number as `<pr-number>`.\n+\n+### Step 7 — Apply PRD sentinel block to issue body\n+\n+Fetch current issue body:\n+\n+```bash\n+gh issue view <n> --json body --jq '.body'\n+```\n+\n+Strip frontmatter from `templates/issue-prd-template.md`. Substitute:\n+\n+- `<slug>` → feature slug\n+- `<from idea.md>` in the Problem section → first paragraph of `idea.md` body after the frontmatter\n+- `<from idea.md>` in the Solution direction section → the \"Solution direction\" or \"Proposed solution\" section from `idea.md` if present, else the second paragraph\n+\n+If the issue body already has a `<!-- BEGIN issue-draft:<slug> -->` block, replace it in-place. Otherwise append it at the end of the issue body.\n+\n+Write rendered body to `.issue-draft-staging/issue-body.md`.\n+\n+```bash\n+gh issue edit <n> --body-file .issue-draft-staging/issue-body.md\n+rm .issue-draft-staging/issue-body.md\n+```\n+\n+Attempt `rmdir .issue-draft-staging` (silently ignore if non-empty).\n+\n+### Step 8 — Record state in workflow-state.md\n+\n+Append the three new optional fields to the YAML frontmatter of `specs/<slug>/workflow-state.md`:\n+\n+```yaml\n+draft_pr: <pr-number>\n+draft_pr_branch: feat/<slug>-draft",
      "path": ".claude/agents/issue-draft.md",
      "commit_id": "6b21d3bdb45af15c41b79693f31a684088f38a99",
      "original_commit_id": "6b21d3bdb45af15c41b79693f31a684088f38a99",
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
      "body": "**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Record the actual draft branch when fallback suffix is used**\n\nThe procedure allows a remote branch-collision fallback (`-2` suffix), but the recorded state is hardcoded to `draft_pr_branch: feat/<slug>-draft`. In collision cases this stores the wrong branch name, so any downstream automation reading `draft_pr_branch` will point to a non-existent head branch.\n\nUseful? React with 👍 / 👎.",
      "created_at": "2026-05-04T00:12:18Z",
      "updated_at": "2026-05-04T00:12:18Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/303#discussion_r3178982730",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/303",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3178982730"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/303#discussion_r3178982730"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/303"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3178982730/reactions",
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
      "original_line": 118,
      "side": "RIGHT",
      "author_association": "NONE",
      "original_position": 118,
      "position": 1,
      "subject_type": "line"
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3178991946",
      "pull_request_review_id": 4217030314,
      "id": 3178991946,
      "node_id": "PRRC_kwDOSNUxQM69e5FK",
      "diff_hunk": "@@ -0,0 +1,151 @@\n+---\n+name: issue-draft\n+description: Opens an early draft PR seeded from idea.md and applies a PRD sentinel block to the parent issue body. Triggered by /issue:draft. Writes draft_pr, draft_pr_branch, and issue_number to workflow-state.md. Does not modify idea.md, requirements.md, design.md, spec.md, or tasks.md.\n+tools: [Read, Edit, Write, Bash, Grep, Glob]\n+model: sonnet\n+color: cyan\n+---\n+\n+You are the **issue-draft** agent.\n+\n+## Scope\n+\n+You open one draft PR for a feature that has reached Stage 1 (`idea.md` complete). You read `specs/<slug>/idea.md` and `specs/<slug>/workflow-state.md`, create a branch, push an empty commit, open a draft PR seeded from the idea, apply the PRD sentinel block to the parent issue, and record `draft_pr`, `draft_pr_branch`, and `issue_number` into `workflow-state.md`.\n+\n+You do **not** modify `idea.md`, `requirements.md`, `design.md`, `spec.md`, or `tasks.md`. You do not invoke `issue-pr-sync` — that skill is invoked by subsequent stage conductors.\n+\n+## Read first\n+\n+1. `docs/superpowers/specs/2026-05-04-issue-draft-track-design.md` — source-of-truth design.\n+2. `docs/issue-draft-track.md` — methodology.\n+3. `templates/issue-draft-pr-body-template.md` — PR body to render.\n+4. `templates/issue-prd-template.md` — issue PRD sentinel to render.\n+5. `specs/<slug>/idea.md` — seed content for PR body and issue PRD.\n+6. `specs/<slug>/workflow-state.md` — confirm `idea.md` status is `complete`.\n+\n+## Procedure\n+\n+### Step 1 — Pre-flight\n+\n+- `gh auth status` must succeed. Hard-stop if not.\n+- `gh issue view <n> --json number,title,body,labels,state` — hard-stop if `state != \"OPEN\"`.\n+- `git status --porcelain` — hard-stop if working tree is dirty.\n+- Detect the integration branch (same resolution as the `issue-breakdown` agent — see `docs/branching.md`):\n+  1. `git symbolic-ref --short refs/remotes/origin/HEAD` (strip `origin/` prefix).\n+  2. Prefer `develop` if that remote ref exists.\n+  3. Fall back to `main`.\n+\n+### Step 2 — Resolve spec slug\n+\n+1. Scan issue body for the first `specs/<slug>/` link. If found, use that slug.\n+2. Else scan issue labels for `spec:<slug>`. If found, use that slug.\n+3. Else surface to the conductor: list every `specs/*/workflow-state.md` whose `idea.md` artifact status is `complete`; conductor asks user to pick.\n+\n+### Step 3 — Verify gate\n+\n+Read `specs/<slug>/workflow-state.md`. Hard-stop if `idea.md` is not `complete`. Surface: \"run `/spec:idea` first; `/issue:draft` requires `idea.md` complete.\"\n+\n+### Step 4 — Idempotency check\n+\n+Read `workflow-state.md`. If `draft_pr` already set, surface to conductor: \"draft PR #<n> already exists for this feature. Open it or clear `draft_pr` from `workflow-state.md` to re-run.\" Return to conductor; do not proceed.\n+\n+### Step 5 — Create branch and empty commit\n+\n+```bash\n+# Detect integration branch (already resolved in Step 1)\n+BRANCH=\"feat/<slug>-draft\"\n+git switch -c \"${BRANCH}\" <integration-branch>\n+git commit --allow-empty -m \"chore(<area>): open draft discussion for <slug>\"\n+git push -u origin \"${BRANCH}\"\n+```\n+\n+If branch name collides on remote, append `-2` and retry once.\n+\n+### Step 6 — Render and open draft PR\n+\n+Strip frontmatter from `templates/issue-draft-pr-body-template.md` (drop everything up to and including the second `---` line). Substitute placeholders:\n+\n+- `<slug>` → feature slug\n+- `<feature title>` → `title` field from `workflow-state.md` (or issue title)\n+- `<issue-number>` → issue number\n+\n+Write rendered body to `.issue-draft-staging/pr-body.md`.\n+\n+```bash\n+mkdir -p .issue-draft-staging\n+gh pr create \\\n+  --draft \\\n+  --base <integration-branch> \\\n+  --head \"${BRANCH}\" \\\n+  --title \"feat(<area>): <feature title> [draft]\" \\\n+  --body-file .issue-draft-staging/pr-body.md\n+rm .issue-draft-staging/pr-body.md\n+```\n+\n+Capture the PR number as `<pr-number>`.\n+\n+### Step 7 — Apply PRD sentinel block to issue body\n+\n+Fetch current issue body:\n+\n+```bash\n+gh issue view <n> --json body --jq '.body'\n+```\n+\n+Strip frontmatter from `templates/issue-prd-template.md`. Substitute:\n+\n+- `<slug>` → feature slug\n+- `<from idea.md>` in the Problem section → first paragraph of `idea.md` body after the frontmatter\n+- `<from idea.md>` in the Solution direction section → the \"Solution direction\" or \"Proposed solution\" section from `idea.md` if present, else the second paragraph\n+\n+If the issue body already has a `<!-- BEGIN issue-draft:<slug> -->` block, replace it in-place. Otherwise append it at the end of the issue body.\n+\n+Write rendered body to `.issue-draft-staging/issue-body.md`.\n+\n+```bash\n+gh issue edit <n> --body-file .issue-draft-staging/issue-body.md\n+rm .issue-draft-staging/issue-body.md\n+```\n+\n+Attempt `rmdir .issue-draft-staging` (silently ignore if non-empty).\n+\n+### Step 8 — Record state in workflow-state.md\n+\n+Append the three new optional fields to the YAML frontmatter of `specs/<slug>/workflow-state.md`:\n+\n+```yaml\n+draft_pr: <pr-number>\n+draft_pr_branch: feat/<slug>-draft\n+issue_number: <n>\n+```\n+\n+Use the Edit tool to add these lines. Never overwrite existing frontmatter fields.",
      "path": ".claude/agents/issue-draft.md",
      "commit_id": "6b21d3bdb45af15c41b79693f31a684088f38a99",
      "original_commit_id": "6b21d3bdb45af15c41b79693f31a684088f38a99",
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
      "body": "Fixed in ce4864d. Added Step 8.5: after editing workflow-state.md, the agent switches to a housekeeping branch chore/issue-draft-state-<slug>-<runid>, commits the workflow-state.md change, pushes, and opens a non-draft PR — same pattern as /issue:breakdown Step 10.5. Also added git switch <integration-branch> at end of Step 5 so the working tree is back on the integration branch before Steps 6–8 run.",
      "created_at": "2026-05-04T00:19:56Z",
      "updated_at": "2026-05-04T00:19:56Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/303#discussion_r3178991946",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/303",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3178991946"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/303#discussion_r3178991946"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/303"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3178991946/reactions",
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
      "original_line": 122,
      "side": "RIGHT",
      "in_reply_to_id": 3178982728,
      "author_association": "OWNER",
      "original_position": 122,
      "position": 1,
      "subject_type": "line"
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3178992121",
      "pull_request_review_id": 4217030476,
      "id": 3178992121,
      "node_id": "PRRC_kwDOSNUxQM69e5H5",
      "diff_hunk": "@@ -0,0 +1,151 @@\n+---\n+name: issue-draft\n+description: Opens an early draft PR seeded from idea.md and applies a PRD sentinel block to the parent issue body. Triggered by /issue:draft. Writes draft_pr, draft_pr_branch, and issue_number to workflow-state.md. Does not modify idea.md, requirements.md, design.md, spec.md, or tasks.md.\n+tools: [Read, Edit, Write, Bash, Grep, Glob]\n+model: sonnet\n+color: cyan\n+---\n+\n+You are the **issue-draft** agent.\n+\n+## Scope\n+\n+You open one draft PR for a feature that has reached Stage 1 (`idea.md` complete). You read `specs/<slug>/idea.md` and `specs/<slug>/workflow-state.md`, create a branch, push an empty commit, open a draft PR seeded from the idea, apply the PRD sentinel block to the parent issue, and record `draft_pr`, `draft_pr_branch`, and `issue_number` into `workflow-state.md`.\n+\n+You do **not** modify `idea.md`, `requirements.md`, `design.md`, `spec.md`, or `tasks.md`. You do not invoke `issue-pr-sync` — that skill is invoked by subsequent stage conductors.\n+\n+## Read first\n+\n+1. `docs/superpowers/specs/2026-05-04-issue-draft-track-design.md` — source-of-truth design.\n+2. `docs/issue-draft-track.md` — methodology.\n+3. `templates/issue-draft-pr-body-template.md` — PR body to render.\n+4. `templates/issue-prd-template.md` — issue PRD sentinel to render.\n+5. `specs/<slug>/idea.md` — seed content for PR body and issue PRD.\n+6. `specs/<slug>/workflow-state.md` — confirm `idea.md` status is `complete`.\n+\n+## Procedure\n+\n+### Step 1 — Pre-flight\n+\n+- `gh auth status` must succeed. Hard-stop if not.\n+- `gh issue view <n> --json number,title,body,labels,state` — hard-stop if `state != \"OPEN\"`.\n+- `git status --porcelain` — hard-stop if working tree is dirty.\n+- Detect the integration branch (same resolution as the `issue-breakdown` agent — see `docs/branching.md`):\n+  1. `git symbolic-ref --short refs/remotes/origin/HEAD` (strip `origin/` prefix).\n+  2. Prefer `develop` if that remote ref exists.\n+  3. Fall back to `main`.\n+\n+### Step 2 — Resolve spec slug\n+\n+1. Scan issue body for the first `specs/<slug>/` link. If found, use that slug.\n+2. Else scan issue labels for `spec:<slug>`. If found, use that slug.\n+3. Else surface to the conductor: list every `specs/*/workflow-state.md` whose `idea.md` artifact status is `complete`; conductor asks user to pick.\n+\n+### Step 3 — Verify gate\n+\n+Read `specs/<slug>/workflow-state.md`. Hard-stop if `idea.md` is not `complete`. Surface: \"run `/spec:idea` first; `/issue:draft` requires `idea.md` complete.\"\n+\n+### Step 4 — Idempotency check\n+\n+Read `workflow-state.md`. If `draft_pr` already set, surface to conductor: \"draft PR #<n> already exists for this feature. Open it or clear `draft_pr` from `workflow-state.md` to re-run.\" Return to conductor; do not proceed.\n+\n+### Step 5 — Create branch and empty commit\n+\n+```bash\n+# Detect integration branch (already resolved in Step 1)\n+BRANCH=\"feat/<slug>-draft\"\n+git switch -c \"${BRANCH}\" <integration-branch>\n+git commit --allow-empty -m \"chore(<area>): open draft discussion for <slug>\"\n+git push -u origin \"${BRANCH}\"\n+```\n+\n+If branch name collides on remote, append `-2` and retry once.\n+\n+### Step 6 — Render and open draft PR\n+\n+Strip frontmatter from `templates/issue-draft-pr-body-template.md` (drop everything up to and including the second `---` line). Substitute placeholders:\n+\n+- `<slug>` → feature slug\n+- `<feature title>` → `title` field from `workflow-state.md` (or issue title)\n+- `<issue-number>` → issue number\n+\n+Write rendered body to `.issue-draft-staging/pr-body.md`.\n+\n+```bash\n+mkdir -p .issue-draft-staging\n+gh pr create \\\n+  --draft \\\n+  --base <integration-branch> \\\n+  --head \"${BRANCH}\" \\\n+  --title \"feat(<area>): <feature title> [draft]\" \\\n+  --body-file .issue-draft-staging/pr-body.md\n+rm .issue-draft-staging/pr-body.md\n+```\n+\n+Capture the PR number as `<pr-number>`.\n+\n+### Step 7 — Apply PRD sentinel block to issue body\n+\n+Fetch current issue body:\n+\n+```bash\n+gh issue view <n> --json body --jq '.body'\n+```\n+\n+Strip frontmatter from `templates/issue-prd-template.md`. Substitute:\n+\n+- `<slug>` → feature slug\n+- `<from idea.md>` in the Problem section → first paragraph of `idea.md` body after the frontmatter\n+- `<from idea.md>` in the Solution direction section → the \"Solution direction\" or \"Proposed solution\" section from `idea.md` if present, else the second paragraph\n+\n+If the issue body already has a `<!-- BEGIN issue-draft:<slug> -->` block, replace it in-place. Otherwise append it at the end of the issue body.\n+\n+Write rendered body to `.issue-draft-staging/issue-body.md`.\n+\n+```bash\n+gh issue edit <n> --body-file .issue-draft-staging/issue-body.md\n+rm .issue-draft-staging/issue-body.md\n+```\n+\n+Attempt `rmdir .issue-draft-staging` (silently ignore if non-empty).\n+\n+### Step 8 — Record state in workflow-state.md\n+\n+Append the three new optional fields to the YAML frontmatter of `specs/<slug>/workflow-state.md`:\n+\n+```yaml\n+draft_pr: <pr-number>\n+draft_pr_branch: feat/<slug>-draft",
      "path": ".claude/agents/issue-draft.md",
      "commit_id": "6b21d3bdb45af15c41b79693f31a684088f38a99",
      "original_commit_id": "6b21d3bdb45af15c41b79693f31a684088f38a99",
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
      "body": "Fixed in ce4864d. Step 5 now checks for remote branch existence before creating, storing the actual name in BRANCH (with any -2 suffix). Step 8 uses ${BRANCH} instead of the hardcoded string, so draft_pr_branch always reflects the branch that was actually pushed.",
      "created_at": "2026-05-04T00:20:05Z",
      "updated_at": "2026-05-04T00:20:05Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/303#discussion_r3178992121",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/303",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3178992121"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/303#discussion_r3178992121"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/303"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3178992121/reactions",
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
      "original_line": 118,
      "side": "RIGHT",
      "in_reply_to_id": 3178982730,
      "author_association": "OWNER",
      "original_position": 118,
      "position": 1,
      "subject_type": "line"
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3178997573",
      "pull_request_review_id": 4217035119,
      "id": 3178997573,
      "node_id": "PRRC_kwDOSNUxQM69e6dF",
      "diff_hunk": "@@ -0,0 +1,131 @@\n+---\n+name: issue-pr-sync\n+description: >\n+  Shared skill invoked by stage conductors (Stages 2–6) and /issue:breakdown as a non-fatal last step.\n+  Reads draft_pr + issue_number from workflow-state.md and updates both the draft PR body and the issue\n+  PRD sentinel block with the just-completed stage's artifact. No-op when draft_pr is absent.\n+  No slash command — invoked by other conductors only.\n+---\n+\n+# issue-pr-sync\n+\n+Shared sync primitive. No slash command. Conductors invoke this as their **last step** after stage work completes.\n+\n+## When to invoke\n+\n+- After each stage conductor (Stages 2–6: `spec:research`, `spec:requirements`, `spec:design`, `spec:specify`, `spec:tasks`) completes its primary work.\n+- After `/issue:breakdown` Step 10.5 (housekeeping commit).\n+- **Never** invoked directly by the user. **Never** invoked by `/spec:idea` (Stage 1).\n+\n+## Pre-condition check (no-op gate)\n+\n+Read `specs/<slug>/workflow-state.md`. If `draft_pr` field is absent or empty, **exit silently** — this feature has not run `/issue:draft`. No warning, no side-effects.\n+\n+## Inputs\n+\n+Calling conductor passes:\n+\n+| Input | Source |\n+|---|---|\n+| `draft_pr` | `workflow-state.md` — PR number (integer) |\n+| `issue_number` | `workflow-state.md` — GitHub issue number (integer) |\n+| `slug` | Feature slug (e.g. `auth`) |\n+| `stage` | Stage just completed (e.g. `research`, `requirements`, `design`, `specify`, `tasks`, `breakdown`) |\n+| `artifact_path` | Path to the new artifact (e.g. `specs/<slug>/requirements.md`) |",
      "path": ".claude/skills/issue-pr-sync/SKILL.md",
      "commit_id": "2e51bd688ff5a56e51602c98c2e1398d97066cad",
      "original_commit_id": "ce4864d87f31ab926c5c924ee783ce9c6571ad02",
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
      "body": "**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Declare `slice_prs` as a required breakdown sync input**\n\nThe breakdown path in this same skill requires populating the draft PR Tasks line from the slice PR list, but the published input contract omits `slice_prs`, so callers following this interface cannot reliably provide the data needed for `stage: breakdown`. In practice this makes the sync behavior under-specified and can leave the Tasks/work-packages section incomplete after `/issue:breakdown`.\n\nUseful? React with 👍 / 👎.",
      "created_at": "2026-05-04T00:24:50Z",
      "updated_at": "2026-05-04T00:24:50Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/303#discussion_r3178997573",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/303",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3178997573"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/303#discussion_r3178997573"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/303"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3178997573/reactions",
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
      "start_line": 28,
      "original_start_line": 28,
      "start_side": "RIGHT",
      "line": 34,
      "original_line": 34,
      "side": "RIGHT",
      "author_association": "NONE",
      "original_position": 34,
      "position": 34,
      "subject_type": "line"
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3178997576",
      "pull_request_review_id": 4217035119,
      "id": 3178997576,
      "node_id": "PRRC_kwDOSNUxQM69e6dI",
      "diff_hunk": "@@ -0,0 +1,131 @@\n+---\n+name: issue-pr-sync\n+description: >\n+  Shared skill invoked by stage conductors (Stages 2–6) and /issue:breakdown as a non-fatal last step.\n+  Reads draft_pr + issue_number from workflow-state.md and updates both the draft PR body and the issue\n+  PRD sentinel block with the just-completed stage's artifact. No-op when draft_pr is absent.\n+  No slash command — invoked by other conductors only.\n+---\n+\n+# issue-pr-sync\n+\n+Shared sync primitive. No slash command. Conductors invoke this as their **last step** after stage work completes.\n+\n+## When to invoke\n+\n+- After each stage conductor (Stages 2–6: `spec:research`, `spec:requirements`, `spec:design`, `spec:specify`, `spec:tasks`) completes its primary work.\n+- After `/issue:breakdown` Step 10.5 (housekeeping commit).\n+- **Never** invoked directly by the user. **Never** invoked by `/spec:idea` (Stage 1).\n+\n+## Pre-condition check (no-op gate)\n+\n+Read `specs/<slug>/workflow-state.md`. If `draft_pr` field is absent or empty, **exit silently** — this feature has not run `/issue:draft`. No warning, no side-effects.\n+\n+## Inputs\n+\n+Calling conductor passes:\n+\n+| Input | Source |\n+|---|---|\n+| `draft_pr` | `workflow-state.md` — PR number (integer) |\n+| `issue_number` | `workflow-state.md` — GitHub issue number (integer) |\n+| `slug` | Feature slug (e.g. `auth`) |\n+| `stage` | Stage just completed (e.g. `research`, `requirements`, `design`, `specify`, `tasks`, `breakdown`) |\n+| `artifact_path` | Path to the new artifact (e.g. `specs/<slug>/requirements.md`) |\n+\n+## Steps\n+\n+### 1 — Verify draft PR still open\n+\n+```bash\n+gh pr view <draft_pr> --json state --jq '.state'\n+```\n+\n+If output is not `OPEN`, emit a warning: \"draft PR #<n> is not open — skipping issue-pr-sync. Close the PR manually or update `draft_pr` in `workflow-state.md`.\" Return without further action.\n+\n+### 2 — Fetch current PR body\n+\n+```bash\n+gh pr view <draft_pr> --json body --jq '.body'\n+```\n+\n+### 3 — Render updated PR body\n+\n+Locate the `<!-- BEGIN issue-draft-pr:<slug> --> … <!-- END issue-draft-pr:<slug> -->` sentinel block.\n+\n+Update `**Current stage:**` to the just-completed stage name.\n+\n+Update the matching `- <Stage>: *(pending)*` line in the Spec lineage section to:\n+\n+```\n+- <Stage>: `<artifact_path>`\n+```",
      "path": ".claude/skills/issue-pr-sync/SKILL.md",
      "commit_id": "2e51bd688ff5a56e51602c98c2e1398d97066cad",
      "original_commit_id": "ce4864d87f31ab926c5c924ee783ce9c6571ad02",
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
      "body": "**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Map `specify` stage to the PR lineage `Spec` row**\n\nThe stage conductors pass `stage: specify`, but this update rule says to replace a matching `- <Stage>: *(pending)*` row; the template row is `- Spec: *(pending)*`, not `Specify`. Without an explicit mapping here, the `/spec:specify` sync step can fail to update the intended lineage entry (or create a divergent label), leaving the draft PR body out of sync with completed artifacts.\n\nUseful? React with 👍 / 👎.",
      "created_at": "2026-05-04T00:24:50Z",
      "updated_at": "2026-05-04T00:24:50Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/303#discussion_r3178997576",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/303",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3178997576"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/303#discussion_r3178997576"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/303"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3178997576/reactions",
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
      "start_line": 58,
      "original_start_line": 58,
      "start_side": "RIGHT",
      "line": 62,
      "original_line": 62,
      "side": "RIGHT",
      "author_association": "NONE",
      "original_position": 62,
      "position": 62,
      "subject_type": "line"
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3179024609",
      "pull_request_review_id": 4217062174,
      "id": 3179024609,
      "node_id": "PRRC_kwDOSNUxQM69fBDh",
      "diff_hunk": "@@ -0,0 +1,131 @@\n+---\n+name: issue-pr-sync\n+description: >\n+  Shared skill invoked by stage conductors (Stages 2–6) and /issue:breakdown as a non-fatal last step.\n+  Reads draft_pr + issue_number from workflow-state.md and updates both the draft PR body and the issue\n+  PRD sentinel block with the just-completed stage's artifact. No-op when draft_pr is absent.\n+  No slash command — invoked by other conductors only.\n+---\n+\n+# issue-pr-sync\n+\n+Shared sync primitive. No slash command. Conductors invoke this as their **last step** after stage work completes.\n+\n+## When to invoke\n+\n+- After each stage conductor (Stages 2–6: `spec:research`, `spec:requirements`, `spec:design`, `spec:specify`, `spec:tasks`) completes its primary work.\n+- After `/issue:breakdown` Step 10.5 (housekeeping commit).\n+- **Never** invoked directly by the user. **Never** invoked by `/spec:idea` (Stage 1).\n+\n+## Pre-condition check (no-op gate)\n+\n+Read `specs/<slug>/workflow-state.md`. If `draft_pr` field is absent or empty, **exit silently** — this feature has not run `/issue:draft`. No warning, no side-effects.\n+\n+## Inputs\n+\n+Calling conductor passes:\n+\n+| Input | Source |\n+|---|---|\n+| `draft_pr` | `workflow-state.md` — PR number (integer) |\n+| `issue_number` | `workflow-state.md` — GitHub issue number (integer) |\n+| `slug` | Feature slug (e.g. `auth`) |\n+| `stage` | Stage just completed (e.g. `research`, `requirements`, `design`, `specify`, `tasks`, `breakdown`) |\n+| `artifact_path` | Path to the new artifact (e.g. `specs/<slug>/requirements.md`) |\n+\n+## Steps\n+\n+### 1 — Verify draft PR still open\n+\n+```bash\n+gh pr view <draft_pr> --json state --jq '.state'\n+```\n+\n+If output is not `OPEN`, emit a warning: \"draft PR #<n> is not open — skipping issue-pr-sync. Close the PR manually or update `draft_pr` in `workflow-state.md`.\" Return without further action.\n+\n+### 2 — Fetch current PR body\n+\n+```bash\n+gh pr view <draft_pr> --json body --jq '.body'\n+```\n+\n+### 3 — Render updated PR body\n+\n+Locate the `<!-- BEGIN issue-draft-pr:<slug> --> … <!-- END issue-draft-pr:<slug> -->` sentinel block.\n+\n+Update `**Current stage:**` to the just-completed stage name.\n+\n+Update the matching `- <Stage>: *(pending)*` line in the Spec lineage section to:\n+\n+```\n+- <Stage>: `<artifact_path>`\n+```\n+\n+If the stage is `breakdown`: add a human-readable note after the sentinel block (outside it):\n+```\n+*Implementation has moved to slice PRs. This draft PR is ready to close.*\n+```",
      "path": ".claude/skills/issue-pr-sync/SKILL.md",
      "commit_id": "2e51bd688ff5a56e51602c98c2e1398d97066cad",
      "original_commit_id": "9097cfc8b95dd7faef194290db09945c9142dc65",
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
      "body": "**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Make breakdown-close note insertion idempotent**\n\nThe breakdown path asks the sync step to append `*Implementation has moved to slice PRs...*` outside the sentinel while also preserving everything outside the sentinel unchanged. On any re-run of `issue-pr-sync` for `stage: breakdown` (which is the documented recovery path after non-fatal failures), this will duplicate the note each time, so the PR body drifts on retries instead of remaining idempotent.\n\nUseful? React with 👍 / 👎.",
      "created_at": "2026-05-04T00:47:01Z",
      "updated_at": "2026-05-04T00:47:01Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/303#discussion_r3179024609",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/303",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3179024609"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/303#discussion_r3179024609"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/303"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3179024609/reactions",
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
      "start_line": 64,
      "original_start_line": 64,
      "start_side": "RIGHT",
      "line": 67,
      "original_line": 67,
      "side": "RIGHT",
      "author_association": "NONE",
      "original_position": 67,
      "position": 67,
      "subject_type": "line"
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3179024610",
      "pull_request_review_id": 4217062174,
      "id": 3179024610,
      "node_id": "PRRC_kwDOSNUxQM69fBDi",
      "diff_hunk": "@@ -0,0 +1,176 @@\n+---\n+name: issue-draft\n+description: Opens an early draft PR seeded from idea.md and applies a PRD sentinel block to the parent issue body. Triggered by /issue:draft. Writes draft_pr, draft_pr_branch, and issue_number to workflow-state.md. Does not modify idea.md, requirements.md, design.md, spec.md, or tasks.md.\n+tools: [Read, Edit, Write, Bash, Grep, Glob]\n+model: sonnet\n+color: cyan\n+---\n+\n+You are the **issue-draft** agent.\n+\n+## Scope\n+\n+You open one draft PR for a feature that has reached Stage 1 (`idea.md` complete). You read `specs/<slug>/idea.md` and `specs/<slug>/workflow-state.md`, create a branch, push an empty commit, open a draft PR seeded from the idea, apply the PRD sentinel block to the parent issue, and record `draft_pr`, `draft_pr_branch`, and `issue_number` into `workflow-state.md`.\n+\n+You do **not** modify `idea.md`, `requirements.md`, `design.md`, `spec.md`, or `tasks.md`. You do not invoke `issue-pr-sync` — that skill is invoked by subsequent stage conductors.\n+\n+## Read first\n+\n+1. `docs/superpowers/specs/2026-05-04-issue-draft-track-design.md` — source-of-truth design.\n+2. `docs/issue-draft-track.md` — methodology.\n+3. `templates/issue-draft-pr-body-template.md` — PR body to render.\n+4. `templates/issue-prd-template.md` — issue PRD sentinel to render.\n+5. `specs/<slug>/idea.md` — seed content for PR body and issue PRD.\n+6. `specs/<slug>/workflow-state.md` — confirm `idea.md` status is `complete`.\n+\n+## Procedure\n+\n+### Step 1 — Pre-flight\n+\n+- `gh auth status` must succeed. Hard-stop if not.\n+- `gh issue view <n> --json number,title,body,labels,state` — hard-stop if `state != \"OPEN\"`.\n+- `git status --porcelain` — hard-stop if working tree is dirty.\n+- Detect the integration branch (same resolution as the `issue-breakdown` agent — see `docs/branching.md`):\n+  1. `git symbolic-ref --short refs/remotes/origin/HEAD` (strip `origin/` prefix).\n+  2. Prefer `develop` if that remote ref exists.\n+  3. Fall back to `main`.\n+\n+### Step 2 — Resolve spec slug\n+\n+1. Scan issue body for the first `specs/<slug>/` link. If found, use that slug.\n+2. Else scan issue labels for `spec:<slug>`. If found, use that slug.\n+3. Else surface to the conductor: list every `specs/*/workflow-state.md` whose `idea.md` artifact status is `complete`; conductor asks user to pick.\n+\n+### Step 3 — Verify gate\n+\n+Read `specs/<slug>/workflow-state.md`. Hard-stop if `idea.md` is not `complete`. Surface: \"run `/spec:idea` first; `/issue:draft` requires `idea.md` complete.\"\n+\n+### Step 4 — Idempotency check\n+\n+Read `workflow-state.md`. If `draft_pr` already set, surface to conductor: \"draft PR #<n> already exists for this feature. Open it or clear `draft_pr` from `workflow-state.md` to re-run.\" Return to conductor; do not proceed.\n+\n+### Step 5 — Create branch and empty commit\n+\n+```bash\n+# Detect integration branch (already resolved in Step 1)\n+BRANCH=\"feat/<slug>-draft\"\n+if git ls-remote --exit-code origin \"${BRANCH}\" >/dev/null 2>&1; then\n+  BRANCH=\"feat/<slug>-draft-2\"\n+fi\n+git switch -c \"${BRANCH}\" <integration-branch>",
      "path": ".claude/agents/issue-draft.md",
      "commit_id": "2e51bd688ff5a56e51602c98c2e1398d97066cad",
      "original_commit_id": "9097cfc8b95dd7faef194290db09945c9142dc65",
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
      "body": "**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Guard local branch collisions when creating draft branch**\n\nBranch collision handling only checks the remote and then creates the branch with `git switch -c`. If a prior partial run left a local `feat/<slug>-draft` (or `-2`) branch but `draft_pr` was never recorded, rerunning `/issue:draft` reaches this step and fails immediately with \"branch already exists,\" blocking recovery. The collision logic should also handle local refs (and repeated suffix collisions), not just `git ls-remote`.\n\nUseful? React with 👍 / 👎.",
      "created_at": "2026-05-04T00:47:01Z",
      "updated_at": "2026-05-04T00:47:01Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/303#discussion_r3179024610",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/303",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3179024610"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/303#discussion_r3179024610"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/303"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3179024610/reactions",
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
      "start_line": 56,
      "original_start_line": 56,
      "start_side": "RIGHT",
      "line": 60,
      "original_line": 60,
      "side": "RIGHT",
      "author_association": "NONE",
      "original_position": 60,
      "position": 60,
      "subject_type": "line"
    }
  ]
}
```

</details>
