---
number: 267
kind: pull-request
type: pull-request
type_locked: false
title: "docs(project-review): add PRV workflow"
aliases:
  - "docs(project-review): add PRV workflow"
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/267
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-05-03T14:41:01Z
updated_at: 2026-05-03T16:58:37Z
closed_at: 2026-05-03T16:58:35Z
comments_count: 2
events_count: 8
locked: false
feature_slug: null
stage: null
roadmap_status: cancelled
draft: false
merged: true
merged_at: 2026-05-03T16:58:35Z
merge_commit_sha: 27075fcd3923e1c6e7cea77ad5b1c8ce80ca33cf
base_ref: main
head_ref: docs/project-review-workflow
review_count: 2
review_comments_count: 2
commit_count: 2
changed_files: 28
additions: 1041
deletions: 15
tags:
  - kind/pull-request
  - type/pull-request
  - status/cancelled
---

# docs(project-review): add PRV workflow

Source: https://github.com/Luis85/agentic-workflow/pull/267

## Body

## Summary

- Adds the Project-review workflow for reviewing project artifacts, git history, PR/issue/CI signals, capturing learnings, proposing improvements, and handing off into an issue plus first draft PR.
- Adds `project-reviewer`, the `project-review` skill, `/project-review:*` commands, and templates for state, plan, history review, findings, and proposals.
- Updates Specorator docs, sink docs, command inventories, automation registry, traceability artifacts, and public site roster/counts.

## Verification

- `npm run fix:commands`
- `npm run check:commands`
- `npm run check:frontmatter`
- `npm run check:workflow-docs`
- `npm run check:content`
- `npm run check:public-surfaces`
- `npm run check:specs`
- `npm run check:traceability`
- `npm run verify`

## Traceability

- Issue: Closes #266
- Owning artifacts: `specs/project-review-workflow/`
- Requirements: `REQ-PRV-001` through `REQ-PRV-006`
- Tasks: `T-PRV-001` through `T-PRV-005`

## Risks / limitations

- This first PR documents and wires the workflow; it does not yet add deterministic GitHub history summarization automation.
- The workflow intentionally reuses `quality/<slug>/` instead of adding a new top-level intake folder, so no release-package intake enumeration change is included.

## Comments

### Comment 4366658822

- Author: Luis85
- Created: 2026-05-03T16:43:25Z
- Updated: 2026-05-03T16:43:25Z
- URL: https://github.com/Luis85/agentic-workflow/pull/267#issuecomment-4366658822

@codex review

### Comment 4366664724

- Author: chatgpt-codex-connector[bot]
- Created: 2026-05-03T16:46:26Z
- Updated: 2026-05-03T16:46:26Z
- URL: https://github.com/Luis85/agentic-workflow/pull/267#issuecomment-4366664724

Codex Review: Didn't find any major issues. Already looking forward to the next diff.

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
    "id": 25109922528,
    "node_id": "HRDE_lADOSNUxQM8AAAABBJiwJ88AAAAF2KsC4A",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25109922528",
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
    "created_at": "2026-05-03T16:58:37Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/267",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/267/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/267/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/267/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/267",
      "id": 4372082727,
      "node_id": "PR_kwDOSNUxQM7XyPIX",
      "number": 267,
      "title": "docs(project-review): add PRV workflow",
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
      "comments": 2,
      "created_at": "2026-05-03T14:41:01Z",
      "updated_at": "2026-05-03T16:58:37Z",
      "closed_at": "2026-05-03T16:58:35Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/267",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/267",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/267.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/267.patch",
        "merged_at": "2026-05-03T16:58:35Z"
      },
      "body": "## Summary\n\n- Adds the Project-review workflow for reviewing project artifacts, git history, PR/issue/CI signals, capturing learnings, proposing improvements, and handing off into an issue plus first draft PR.\n- Adds `project-reviewer`, the `project-review` skill, `/project-review:*` commands, and templates for state, plan, history review, findings, and proposals.\n- Updates Specorator docs, sink docs, command inventories, automation registry, traceability artifacts, and public site roster/counts.\n\n## Verification\n\n- `npm run fix:commands`\n- `npm run check:commands`\n- `npm run check:frontmatter`\n- `npm run check:workflow-docs`\n- `npm run check:content`\n- `npm run check:public-surfaces`\n- `npm run check:specs`\n- `npm run check:traceability`\n- `npm run verify`\n\n## Traceability\n\n- Issue: Closes #266\n- Owning artifacts: `specs/project-review-workflow/`\n- Requirements: `REQ-PRV-001` through `REQ-PRV-006`\n- Tasks: `T-PRV-001` through `T-PRV-005`\n\n## Risks / limitations\n\n- This first PR documents and wires the workflow; it does not yet add deterministic GitHub history summarization automation.\n- The workflow intentionally reuses `quality/<slug>/` instead of adding a new top-level intake folder, so no release-package intake enumeration change is included.",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/267/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/267/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25109922190,
    "node_id": "CE_lADOSNUxQM8AAAABBJiwJ88AAAAF2KsBjg",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25109922190",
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
    "created_at": "2026-05-03T16:58:35Z",
    "state_reason": null,
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/267",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/267/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/267/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/267/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/267",
      "id": 4372082727,
      "node_id": "PR_kwDOSNUxQM7XyPIX",
      "number": 267,
      "title": "docs(project-review): add PRV workflow",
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
      "comments": 2,
      "created_at": "2026-05-03T14:41:01Z",
      "updated_at": "2026-05-03T16:58:37Z",
      "closed_at": "2026-05-03T16:58:35Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/267",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/267",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/267.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/267.patch",
        "merged_at": "2026-05-03T16:58:35Z"
      },
      "body": "## Summary\n\n- Adds the Project-review workflow for reviewing project artifacts, git history, PR/issue/CI signals, capturing learnings, proposing improvements, and handing off into an issue plus first draft PR.\n- Adds `project-reviewer`, the `project-review` skill, `/project-review:*` commands, and templates for state, plan, history review, findings, and proposals.\n- Updates Specorator docs, sink docs, command inventories, automation registry, traceability artifacts, and public site roster/counts.\n\n## Verification\n\n- `npm run fix:commands`\n- `npm run check:commands`\n- `npm run check:frontmatter`\n- `npm run check:workflow-docs`\n- `npm run check:content`\n- `npm run check:public-surfaces`\n- `npm run check:specs`\n- `npm run check:traceability`\n- `npm run verify`\n\n## Traceability\n\n- Issue: Closes #266\n- Owning artifacts: `specs/project-review-workflow/`\n- Requirements: `REQ-PRV-001` through `REQ-PRV-006`\n- Tasks: `T-PRV-001` through `T-PRV-005`\n\n## Risks / limitations\n\n- This first PR documents and wires the workflow; it does not yet add deterministic GitHub history summarization automation.\n- The workflow intentionally reuses `quality/<slug>/` instead of adding a new top-level intake folder, so no release-package intake enumeration change is included.",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/267/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/267/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25109922171,
    "node_id": "ME_lADOSNUxQM8AAAABBJiwJ88AAAAF2KsBew",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25109922171",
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
    "commit_id": "27075fcd3923e1c6e7cea77ad5b1c8ce80ca33cf",
    "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/27075fcd3923e1c6e7cea77ad5b1c8ce80ca33cf",
    "created_at": "2026-05-03T16:58:35Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/267",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/267/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/267/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/267/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/267",
      "id": 4372082727,
      "node_id": "PR_kwDOSNUxQM7XyPIX",
      "number": 267,
      "title": "docs(project-review): add PRV workflow",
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
      "comments": 2,
      "created_at": "2026-05-03T14:41:01Z",
      "updated_at": "2026-05-03T16:58:37Z",
      "closed_at": "2026-05-03T16:58:35Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/267",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/267",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/267.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/267.patch",
        "merged_at": "2026-05-03T16:58:35Z"
      },
      "body": "## Summary\n\n- Adds the Project-review workflow for reviewing project artifacts, git history, PR/issue/CI signals, capturing learnings, proposing improvements, and handing off into an issue plus first draft PR.\n- Adds `project-reviewer`, the `project-review` skill, `/project-review:*` commands, and templates for state, plan, history review, findings, and proposals.\n- Updates Specorator docs, sink docs, command inventories, automation registry, traceability artifacts, and public site roster/counts.\n\n## Verification\n\n- `npm run fix:commands`\n- `npm run check:commands`\n- `npm run check:frontmatter`\n- `npm run check:workflow-docs`\n- `npm run check:content`\n- `npm run check:public-surfaces`\n- `npm run check:specs`\n- `npm run check:traceability`\n- `npm run verify`\n\n## Traceability\n\n- Issue: Closes #266\n- Owning artifacts: `specs/project-review-workflow/`\n- Requirements: `REQ-PRV-001` through `REQ-PRV-006`\n- Tasks: `T-PRV-001` through `T-PRV-005`\n\n## Risks / limitations\n\n- This first PR documents and wires the workflow; it does not yet add deterministic GitHub history summarization automation.\n- The workflow intentionally reuses `quality/<slug>/` instead of adding a new top-level intake folder, so no release-package intake enumeration change is included.",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/267/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/267/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25109787846,
    "node_id": "SE_lADOSNUxQM8AAAABBJiwJ88AAAAF2Kj0xg",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25109787846",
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
    "created_at": "2026-05-03T16:46:28Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/267",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/267/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/267/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/267/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/267",
      "id": 4372082727,
      "node_id": "PR_kwDOSNUxQM7XyPIX",
      "number": 267,
      "title": "docs(project-review): add PRV workflow",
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
      "comments": 2,
      "created_at": "2026-05-03T14:41:01Z",
      "updated_at": "2026-05-03T16:58:37Z",
      "closed_at": "2026-05-03T16:58:35Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/267",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/267",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/267.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/267.patch",
        "merged_at": "2026-05-03T16:58:35Z"
      },
      "body": "## Summary\n\n- Adds the Project-review workflow for reviewing project artifacts, git history, PR/issue/CI signals, capturing learnings, proposing improvements, and handing off into an issue plus first draft PR.\n- Adds `project-reviewer`, the `project-review` skill, `/project-review:*` commands, and templates for state, plan, history review, findings, and proposals.\n- Updates Specorator docs, sink docs, command inventories, automation registry, traceability artifacts, and public site roster/counts.\n\n## Verification\n\n- `npm run fix:commands`\n- `npm run check:commands`\n- `npm run check:frontmatter`\n- `npm run check:workflow-docs`\n- `npm run check:content`\n- `npm run check:public-surfaces`\n- `npm run check:specs`\n- `npm run check:traceability`\n- `npm run verify`\n\n## Traceability\n\n- Issue: Closes #266\n- Owning artifacts: `specs/project-review-workflow/`\n- Requirements: `REQ-PRV-001` through `REQ-PRV-006`\n- Tasks: `T-PRV-001` through `T-PRV-005`\n\n## Risks / limitations\n\n- This first PR documents and wires the workflow; it does not yet add deterministic GitHub history summarization automation.\n- The workflow intentionally reuses `quality/<slug>/` instead of adding a new top-level intake folder, so no release-package intake enumeration change is included.",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/267/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/267/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25109787832,
    "node_id": "MEE_lADOSNUxQM8AAAABBJiwJ88AAAAF2Kj0uA",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25109787832",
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
    "created_at": "2026-05-03T16:46:28Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/267",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/267/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/267/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/267/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/267",
      "id": 4372082727,
      "node_id": "PR_kwDOSNUxQM7XyPIX",
      "number": 267,
      "title": "docs(project-review): add PRV workflow",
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
      "comments": 2,
      "created_at": "2026-05-03T14:41:01Z",
      "updated_at": "2026-05-03T16:58:37Z",
      "closed_at": "2026-05-03T16:58:35Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/267",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/267",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/267.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/267.patch",
        "merged_at": "2026-05-03T16:58:35Z"
      },
      "body": "## Summary\n\n- Adds the Project-review workflow for reviewing project artifacts, git history, PR/issue/CI signals, capturing learnings, proposing improvements, and handing off into an issue plus first draft PR.\n- Adds `project-reviewer`, the `project-review` skill, `/project-review:*` commands, and templates for state, plan, history review, findings, and proposals.\n- Updates Specorator docs, sink docs, command inventories, automation registry, traceability artifacts, and public site roster/counts.\n\n## Verification\n\n- `npm run fix:commands`\n- `npm run check:commands`\n- `npm run check:frontmatter`\n- `npm run check:workflow-docs`\n- `npm run check:content`\n- `npm run check:public-surfaces`\n- `npm run check:specs`\n- `npm run check:traceability`\n- `npm run verify`\n\n## Traceability\n\n- Issue: Closes #266\n- Owning artifacts: `specs/project-review-workflow/`\n- Requirements: `REQ-PRV-001` through `REQ-PRV-006`\n- Tasks: `T-PRV-001` through `T-PRV-005`\n\n## Risks / limitations\n\n- This first PR documents and wires the workflow; it does not yet add deterministic GitHub history summarization automation.\n- The workflow intentionally reuses `quality/<slug>/` instead of adding a new top-level intake folder, so no release-package intake enumeration change is included.",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/267/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/267/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25109755854,
    "node_id": "SE_lADOSNUxQM8AAAABBJiwJ88AAAAF2Kh3zg",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25109755854",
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
    "created_at": "2026-05-03T16:43:26Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/267",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/267/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/267/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/267/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/267",
      "id": 4372082727,
      "node_id": "PR_kwDOSNUxQM7XyPIX",
      "number": 267,
      "title": "docs(project-review): add PRV workflow",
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
      "comments": 2,
      "created_at": "2026-05-03T14:41:01Z",
      "updated_at": "2026-05-03T16:58:37Z",
      "closed_at": "2026-05-03T16:58:35Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/267",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/267",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/267.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/267.patch",
        "merged_at": "2026-05-03T16:58:35Z"
      },
      "body": "## Summary\n\n- Adds the Project-review workflow for reviewing project artifacts, git history, PR/issue/CI signals, capturing learnings, proposing improvements, and handing off into an issue plus first draft PR.\n- Adds `project-reviewer`, the `project-review` skill, `/project-review:*` commands, and templates for state, plan, history review, findings, and proposals.\n- Updates Specorator docs, sink docs, command inventories, automation registry, traceability artifacts, and public site roster/counts.\n\n## Verification\n\n- `npm run fix:commands`\n- `npm run check:commands`\n- `npm run check:frontmatter`\n- `npm run check:workflow-docs`\n- `npm run check:content`\n- `npm run check:public-surfaces`\n- `npm run check:specs`\n- `npm run check:traceability`\n- `npm run verify`\n\n## Traceability\n\n- Issue: Closes #266\n- Owning artifacts: `specs/project-review-workflow/`\n- Requirements: `REQ-PRV-001` through `REQ-PRV-006`\n- Tasks: `T-PRV-001` through `T-PRV-005`\n\n## Risks / limitations\n\n- This first PR documents and wires the workflow; it does not yet add deterministic GitHub history summarization automation.\n- The workflow intentionally reuses `quality/<slug>/` instead of adding a new top-level intake folder, so no release-package intake enumeration change is included.",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/267/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/267/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25109755839,
    "node_id": "MEE_lADOSNUxQM8AAAABBJiwJ88AAAAF2Kh3vw",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25109755839",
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
    "created_at": "2026-05-03T16:43:25Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/267",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/267/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/267/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/267/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/267",
      "id": 4372082727,
      "node_id": "PR_kwDOSNUxQM7XyPIX",
      "number": 267,
      "title": "docs(project-review): add PRV workflow",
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
      "comments": 2,
      "created_at": "2026-05-03T14:41:01Z",
      "updated_at": "2026-05-03T16:58:37Z",
      "closed_at": "2026-05-03T16:58:35Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/267",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/267",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/267.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/267.patch",
        "merged_at": "2026-05-03T16:58:35Z"
      },
      "body": "## Summary\n\n- Adds the Project-review workflow for reviewing project artifacts, git history, PR/issue/CI signals, capturing learnings, proposing improvements, and handing off into an issue plus first draft PR.\n- Adds `project-reviewer`, the `project-review` skill, `/project-review:*` commands, and templates for state, plan, history review, findings, and proposals.\n- Updates Specorator docs, sink docs, command inventories, automation registry, traceability artifacts, and public site roster/counts.\n\n## Verification\n\n- `npm run fix:commands`\n- `npm run check:commands`\n- `npm run check:frontmatter`\n- `npm run check:workflow-docs`\n- `npm run check:content`\n- `npm run check:public-surfaces`\n- `npm run check:specs`\n- `npm run check:traceability`\n- `npm run verify`\n\n## Traceability\n\n- Issue: Closes #266\n- Owning artifacts: `specs/project-review-workflow/`\n- Requirements: `REQ-PRV-001` through `REQ-PRV-006`\n- Tasks: `T-PRV-001` through `T-PRV-005`\n\n## Risks / limitations\n\n- This first PR documents and wires the workflow; it does not yet add deterministic GitHub history summarization automation.\n- The workflow intentionally reuses `quality/<slug>/` instead of adding a new top-level intake folder, so no release-package intake enumeration change is included.",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/267/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/267/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25109456015,
    "node_id": "RFRE_lADOSNUxQM8AAAABBJiwJ88AAAAF2KPkjw",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25109456015",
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
    "created_at": "2026-05-03T16:14:43Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/267",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/267/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/267/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/267/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/267",
      "id": 4372082727,
      "node_id": "PR_kwDOSNUxQM7XyPIX",
      "number": 267,
      "title": "docs(project-review): add PRV workflow",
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
      "comments": 2,
      "created_at": "2026-05-03T14:41:01Z",
      "updated_at": "2026-05-03T16:58:37Z",
      "closed_at": "2026-05-03T16:58:35Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/267",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/267",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/267.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/267.patch",
        "merged_at": "2026-05-03T16:58:35Z"
      },
      "body": "## Summary\n\n- Adds the Project-review workflow for reviewing project artifacts, git history, PR/issue/CI signals, capturing learnings, proposing improvements, and handing off into an issue plus first draft PR.\n- Adds `project-reviewer`, the `project-review` skill, `/project-review:*` commands, and templates for state, plan, history review, findings, and proposals.\n- Updates Specorator docs, sink docs, command inventories, automation registry, traceability artifacts, and public site roster/counts.\n\n## Verification\n\n- `npm run fix:commands`\n- `npm run check:commands`\n- `npm run check:frontmatter`\n- `npm run check:workflow-docs`\n- `npm run check:content`\n- `npm run check:public-surfaces`\n- `npm run check:specs`\n- `npm run check:traceability`\n- `npm run verify`\n\n## Traceability\n\n- Issue: Closes #266\n- Owning artifacts: `specs/project-review-workflow/`\n- Requirements: `REQ-PRV-001` through `REQ-PRV-006`\n- Tasks: `T-PRV-001` through `T-PRV-005`\n\n## Risks / limitations\n\n- This first PR documents and wires the workflow; it does not yet add deterministic GitHub history summarization automation.\n- The workflow intentionally reuses `quality/<slug>/` instead of adding a new top-level intake folder, so no release-package intake enumeration change is included.",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/267/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/267/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  }
]
```

## Reviews

### Review 4216530851

- Author: chatgpt-codex-connector[bot]
- State: COMMENTED
- Commit: 58293134857645757fd19bd06313c0e76e84a1f1
- Submitted: 2026-05-03T16:17:00Z
- URL: https://github.com/Luis85/agentic-workflow/pull/267#pullrequestreview-4216530851


### 💡 Codex Review

Here are some automated review suggestions for this pull request.

**Reviewed commit:** `5829313485`
    

<details> <summary>ℹ️ About Codex in GitHub</summary>
<br/>

[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you
- Open a pull request for review
- Mark a draft as ready
- Comment "@codex review".

If Codex has suggestions, it will comment; otherwise it will react with 👍.




Codex can also answer questions or update the PR. Try commenting "@codex address that feedback".
            
</details>

### Review 4216553958

- Author: Luis85
- State: COMMENTED
- Commit: 9fa2292a9aac842ec58b504ccffa18996befad47
- Submitted: 2026-05-03T16:43:31Z
- URL: https://github.com/Luis85/agentic-workflow/pull/267#pullrequestreview-4216553958

_No body._

## Review Comments

### Review Comment 3178395747

- Author: chatgpt-codex-connector[bot]
- Path: docs/project-review-workflow.md
- Line: 52
- Commit: 58293134857645757fd19bd06313c0e76e84a1f1
- Created: 2026-05-03T16:17:01Z
- Updated: 2026-05-03T16:17:01Z
- URL: https://github.com/Luis85/agentic-workflow/pull/267#discussion_r3178395747

```diff
@@ -0,0 +1,177 @@
+---
+title: Project-review workflow
+folder: docs
+description: Evidence-backed workflow for reviewing a project, its git history, lessons, and improvement proposals.
+entry_point: false
+---
+
+# Project-review workflow
+
+Opt-in workflow for reviewing an active or completed project as a whole. It reads the project artifacts, git history, merged PRs, issues, retrospectives, and verification evidence; captures learnings; proposes improvements; documents findings; opens a tracking issue; and creates a first draft PR from its own worktree.
+
+This workflow is a Quality Assurance companion path, not a new mandatory lifecycle stage. It uses the existing `quality/<review-slug>/` sink so reviews can sit beside ISO-style readiness reviews without adding another top-level intake folder.
+
+## When to use
+
+- A project or feature has accumulated enough delivery history that local retrospectives are too narrow.
+- A maintainer wants to learn from git history, PR review feedback, CI failures, issue churn, or workflow friction.
+- A release, client engagement, or portfolio review needs concrete improvement proposals before the next cycle.
+- The team wants a draft PR with the first improvement proposal instead of a report that stops at recommendations.
+
+Not for:
+
+- Replacing `/spec:retro` for a single feature. Run the retrospective first.
+- Formal certification or compliance audit. Use `/quality:*` for ISO-aligned evidence review.
+- Making product priority decisions. The workflow surfaces options; humans accept, reject, or sequence them.
+
+## Inputs
+
+- Review slug: `kebab-case`.
+- Scope statement: project, feature, release, portfolio slice, or client engagement being reviewed.
+- Local git repository with fetchable history.
+- Relevant artifacts under `specs/`, `projects/`, `portfolio/`, `roadmaps/`, `quality/`, `docs/`, and `.github/`.
+- Optional linked GitHub issues, PRs, CI runs, and review comments when GitHub access is available.
+- Optional source packages from `inputs/`, surfaced through the canonical intake gate.
+
+## Outputs
+
+All durable review artifacts live under `quality/<review-slug>/`:
+
+```
+quality/<review-slug>/
+├── project-review-state.md
+├── review-plan.md
+├── history-review.md
+├── findings.md
+└── improvement-proposals.md
+```
+
+Delivery outputs:
+
+- A GitHub issue that summarizes the review scope, key learnings, proposed improvements, and the draft PR link when available.
+- A dedicated worktree under `.worktrees/<review-slug>/` for the first accepted proposal.
```

**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Align worktree slug naming across handoff instructions**

The workflow defines two different worktree paths for the same handoff step: this section says `.worktrees/<review-slug>/`, while the Handoff phase in the same file and `/project-review:handoff` use `<proposal-slug>`. In practice this can send operators to create the wrong worktree directory, making follow-up steps (state updates, branch naming, and reproducible handoff) inconsistent for the same review run.

Useful? React with 👍 / 👎.

### Review Comment 3178427210

- Author: Luis85
- Path: docs/project-review-workflow.md
- Line: 52
- Commit: 58293134857645757fd19bd06313c0e76e84a1f1
- Created: 2026-05-03T16:43:31Z
- Updated: 2026-05-03T16:43:31Z
- URL: https://github.com/Luis85/agentic-workflow/pull/267#discussion_r3178427210

```diff
@@ -0,0 +1,177 @@
+---
+title: Project-review workflow
+folder: docs
+description: Evidence-backed workflow for reviewing a project, its git history, lessons, and improvement proposals.
+entry_point: false
+---
+
+# Project-review workflow
+
+Opt-in workflow for reviewing an active or completed project as a whole. It reads the project artifacts, git history, merged PRs, issues, retrospectives, and verification evidence; captures learnings; proposes improvements; documents findings; opens a tracking issue; and creates a first draft PR from its own worktree.
+
+This workflow is a Quality Assurance companion path, not a new mandatory lifecycle stage. It uses the existing `quality/<review-slug>/` sink so reviews can sit beside ISO-style readiness reviews without adding another top-level intake folder.
+
+## When to use
+
+- A project or feature has accumulated enough delivery history that local retrospectives are too narrow.
+- A maintainer wants to learn from git history, PR review feedback, CI failures, issue churn, or workflow friction.
+- A release, client engagement, or portfolio review needs concrete improvement proposals before the next cycle.
+- The team wants a draft PR with the first improvement proposal instead of a report that stops at recommendations.
+
+Not for:
+
+- Replacing `/spec:retro` for a single feature. Run the retrospective first.
+- Formal certification or compliance audit. Use `/quality:*` for ISO-aligned evidence review.
+- Making product priority decisions. The workflow surfaces options; humans accept, reject, or sequence them.
+
+## Inputs
+
+- Review slug: `kebab-case`.
+- Scope statement: project, feature, release, portfolio slice, or client engagement being reviewed.
+- Local git repository with fetchable history.
+- Relevant artifacts under `specs/`, `projects/`, `portfolio/`, `roadmaps/`, `quality/`, `docs/`, and `.github/`.
+- Optional linked GitHub issues, PRs, CI runs, and review comments when GitHub access is available.
+- Optional source packages from `inputs/`, surfaced through the canonical intake gate.
+
+## Outputs
+
+All durable review artifacts live under `quality/<review-slug>/`:
+
+```
+quality/<review-slug>/
+├── project-review-state.md
+├── review-plan.md
+├── history-review.md
+├── findings.md
+└── improvement-proposals.md
+```
+
+Delivery outputs:
+
+- A GitHub issue that summarizes the review scope, key learnings, proposed improvements, and the draft PR link when available.
+- A dedicated worktree under `.worktrees/<review-slug>/` for the first accepted proposal.
```

Fixed in `9fa2292`. I changed `docs/project-review-workflow.md` so the delivery-output worktree slug matches the handoff instructions, and verified with `npm run verify`.

## Raw API Payload

<details>
<summary>JSON snapshot</summary>

```json
{
  "type": "pull_request",
  "item": {
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/267",
    "id": 3620270615,
    "node_id": "PR_kwDOSNUxQM7XyPIX",
    "html_url": "https://github.com/Luis85/agentic-workflow/pull/267",
    "diff_url": "https://github.com/Luis85/agentic-workflow/pull/267.diff",
    "patch_url": "https://github.com/Luis85/agentic-workflow/pull/267.patch",
    "issue_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/267",
    "number": 267,
    "state": "closed",
    "locked": false,
    "title": "docs(project-review): add PRV workflow",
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
    "body": "## Summary\n\n- Adds the Project-review workflow for reviewing project artifacts, git history, PR/issue/CI signals, capturing learnings, proposing improvements, and handing off into an issue plus first draft PR.\n- Adds `project-reviewer`, the `project-review` skill, `/project-review:*` commands, and templates for state, plan, history review, findings, and proposals.\n- Updates Specorator docs, sink docs, command inventories, automation registry, traceability artifacts, and public site roster/counts.\n\n## Verification\n\n- `npm run fix:commands`\n- `npm run check:commands`\n- `npm run check:frontmatter`\n- `npm run check:workflow-docs`\n- `npm run check:content`\n- `npm run check:public-surfaces`\n- `npm run check:specs`\n- `npm run check:traceability`\n- `npm run verify`\n\n## Traceability\n\n- Issue: Closes #266\n- Owning artifacts: `specs/project-review-workflow/`\n- Requirements: `REQ-PRV-001` through `REQ-PRV-006`\n- Tasks: `T-PRV-001` through `T-PRV-005`\n\n## Risks / limitations\n\n- This first PR documents and wires the workflow; it does not yet add deterministic GitHub history summarization automation.\n- The workflow intentionally reuses `quality/<slug>/` instead of adding a new top-level intake folder, so no release-package intake enumeration change is included.",
    "created_at": "2026-05-03T14:41:01Z",
    "updated_at": "2026-05-03T16:58:37Z",
    "closed_at": "2026-05-03T16:58:35Z",
    "merged_at": "2026-05-03T16:58:35Z",
    "merge_commit_sha": "27075fcd3923e1c6e7cea77ad5b1c8ce80ca33cf",
    "assignees": [],
    "requested_reviewers": [],
    "requested_teams": [],
    "labels": [],
    "milestone": null,
    "draft": false,
    "commits_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/267/commits",
    "review_comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/267/comments",
    "review_comment_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments{/number}",
    "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/267/comments",
    "statuses_url": "https://api.github.com/repos/Luis85/agentic-workflow/statuses/9fa2292a9aac842ec58b504ccffa18996befad47",
    "head": {
      "label": "Luis85:docs/project-review-workflow",
      "ref": "docs/project-review-workflow",
      "sha": "9fa2292a9aac842ec58b504ccffa18996befad47",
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
      "sha": "35c6f93cb25c93b94d2fc33c369e6d66a9693f04",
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
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/267"
      },
      "html": {
        "href": "https://github.com/Luis85/agentic-workflow/pull/267"
      },
      "issue": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/issues/267"
      },
      "comments": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/issues/267/comments"
      },
      "review_comments": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/267/comments"
      },
      "review_comment": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments{/number}"
      },
      "commits": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/267/commits"
      },
      "statuses": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/statuses/9fa2292a9aac842ec58b504ccffa18996befad47"
      }
    },
    "author_association": "OWNER",
    "auto_merge": null,
    "assignee": null,
    "active_lock_reason": null,
    "commits": 2,
    "changed_files": 28,
    "additions": 1041,
    "deletions": 15
  },
  "comments": [
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/comments/4366658822",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/267#issuecomment-4366658822",
      "issue_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/267",
      "id": 4366658822,
      "node_id": "IC_kwDOSNUxQM8AAAABBEXtBg",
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
      "created_at": "2026-05-03T16:43:25Z",
      "updated_at": "2026-05-03T16:43:25Z",
      "body": "@codex review",
      "author_association": "OWNER",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/comments/4366658822/reactions",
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
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/comments/4366664724",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/267#issuecomment-4366664724",
      "issue_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/267",
      "id": 4366664724,
      "node_id": "IC_kwDOSNUxQM8AAAABBEYEFA",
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
      "created_at": "2026-05-03T16:46:26Z",
      "updated_at": "2026-05-03T16:46:26Z",
      "body": "Codex Review: Didn't find any major issues. Already looking forward to the next diff.\n\n<details> <summary>ℹ️ About Codex in GitHub</summary>\n<br/>\n\n[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you\n- Open a pull request for review\n- Mark a draft as ready\n- Comment \"@codex review\".\n\nIf Codex has suggestions, it will comment; otherwise it will react with 👍.\n\n\n\n\nCodex can also answer questions or update the PR. Try commenting \"@codex address that feedback\".\n            \n</details>",
      "author_association": "NONE",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/comments/4366664724/reactions",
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
      "id": 25109922528,
      "node_id": "HRDE_lADOSNUxQM8AAAABBJiwJ88AAAAF2KsC4A",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25109922528",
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
      "created_at": "2026-05-03T16:58:37Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/267",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/267/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/267/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/267/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/267",
        "id": 4372082727,
        "node_id": "PR_kwDOSNUxQM7XyPIX",
        "number": 267,
        "title": "docs(project-review): add PRV workflow",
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
        "comments": 2,
        "created_at": "2026-05-03T14:41:01Z",
        "updated_at": "2026-05-03T16:58:37Z",
        "closed_at": "2026-05-03T16:58:35Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/267",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/267",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/267.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/267.patch",
          "merged_at": "2026-05-03T16:58:35Z"
        },
        "body": "## Summary\n\n- Adds the Project-review workflow for reviewing project artifacts, git history, PR/issue/CI signals, capturing learnings, proposing improvements, and handing off into an issue plus first draft PR.\n- Adds `project-reviewer`, the `project-review` skill, `/project-review:*` commands, and templates for state, plan, history review, findings, and proposals.\n- Updates Specorator docs, sink docs, command inventories, automation registry, traceability artifacts, and public site roster/counts.\n\n## Verification\n\n- `npm run fix:commands`\n- `npm run check:commands`\n- `npm run check:frontmatter`\n- `npm run check:workflow-docs`\n- `npm run check:content`\n- `npm run check:public-surfaces`\n- `npm run check:specs`\n- `npm run check:traceability`\n- `npm run verify`\n\n## Traceability\n\n- Issue: Closes #266\n- Owning artifacts: `specs/project-review-workflow/`\n- Requirements: `REQ-PRV-001` through `REQ-PRV-006`\n- Tasks: `T-PRV-001` through `T-PRV-005`\n\n## Risks / limitations\n\n- This first PR documents and wires the workflow; it does not yet add deterministic GitHub history summarization automation.\n- The workflow intentionally reuses `quality/<slug>/` instead of adding a new top-level intake folder, so no release-package intake enumeration change is included.",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/267/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/267/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25109922190,
      "node_id": "CE_lADOSNUxQM8AAAABBJiwJ88AAAAF2KsBjg",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25109922190",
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
      "created_at": "2026-05-03T16:58:35Z",
      "state_reason": null,
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/267",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/267/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/267/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/267/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/267",
        "id": 4372082727,
        "node_id": "PR_kwDOSNUxQM7XyPIX",
        "number": 267,
        "title": "docs(project-review): add PRV workflow",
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
        "comments": 2,
        "created_at": "2026-05-03T14:41:01Z",
        "updated_at": "2026-05-03T16:58:37Z",
        "closed_at": "2026-05-03T16:58:35Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/267",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/267",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/267.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/267.patch",
          "merged_at": "2026-05-03T16:58:35Z"
        },
        "body": "## Summary\n\n- Adds the Project-review workflow for reviewing project artifacts, git history, PR/issue/CI signals, capturing learnings, proposing improvements, and handing off into an issue plus first draft PR.\n- Adds `project-reviewer`, the `project-review` skill, `/project-review:*` commands, and templates for state, plan, history review, findings, and proposals.\n- Updates Specorator docs, sink docs, command inventories, automation registry, traceability artifacts, and public site roster/counts.\n\n## Verification\n\n- `npm run fix:commands`\n- `npm run check:commands`\n- `npm run check:frontmatter`\n- `npm run check:workflow-docs`\n- `npm run check:content`\n- `npm run check:public-surfaces`\n- `npm run check:specs`\n- `npm run check:traceability`\n- `npm run verify`\n\n## Traceability\n\n- Issue: Closes #266\n- Owning artifacts: `specs/project-review-workflow/`\n- Requirements: `REQ-PRV-001` through `REQ-PRV-006`\n- Tasks: `T-PRV-001` through `T-PRV-005`\n\n## Risks / limitations\n\n- This first PR documents and wires the workflow; it does not yet add deterministic GitHub history summarization automation.\n- The workflow intentionally reuses `quality/<slug>/` instead of adding a new top-level intake folder, so no release-package intake enumeration change is included.",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/267/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/267/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25109922171,
      "node_id": "ME_lADOSNUxQM8AAAABBJiwJ88AAAAF2KsBew",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25109922171",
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
      "commit_id": "27075fcd3923e1c6e7cea77ad5b1c8ce80ca33cf",
      "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/27075fcd3923e1c6e7cea77ad5b1c8ce80ca33cf",
      "created_at": "2026-05-03T16:58:35Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/267",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/267/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/267/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/267/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/267",
        "id": 4372082727,
        "node_id": "PR_kwDOSNUxQM7XyPIX",
        "number": 267,
        "title": "docs(project-review): add PRV workflow",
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
        "comments": 2,
        "created_at": "2026-05-03T14:41:01Z",
        "updated_at": "2026-05-03T16:58:37Z",
        "closed_at": "2026-05-03T16:58:35Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/267",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/267",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/267.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/267.patch",
          "merged_at": "2026-05-03T16:58:35Z"
        },
        "body": "## Summary\n\n- Adds the Project-review workflow for reviewing project artifacts, git history, PR/issue/CI signals, capturing learnings, proposing improvements, and handing off into an issue plus first draft PR.\n- Adds `project-reviewer`, the `project-review` skill, `/project-review:*` commands, and templates for state, plan, history review, findings, and proposals.\n- Updates Specorator docs, sink docs, command inventories, automation registry, traceability artifacts, and public site roster/counts.\n\n## Verification\n\n- `npm run fix:commands`\n- `npm run check:commands`\n- `npm run check:frontmatter`\n- `npm run check:workflow-docs`\n- `npm run check:content`\n- `npm run check:public-surfaces`\n- `npm run check:specs`\n- `npm run check:traceability`\n- `npm run verify`\n\n## Traceability\n\n- Issue: Closes #266\n- Owning artifacts: `specs/project-review-workflow/`\n- Requirements: `REQ-PRV-001` through `REQ-PRV-006`\n- Tasks: `T-PRV-001` through `T-PRV-005`\n\n## Risks / limitations\n\n- This first PR documents and wires the workflow; it does not yet add deterministic GitHub history summarization automation.\n- The workflow intentionally reuses `quality/<slug>/` instead of adding a new top-level intake folder, so no release-package intake enumeration change is included.",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/267/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/267/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25109787846,
      "node_id": "SE_lADOSNUxQM8AAAABBJiwJ88AAAAF2Kj0xg",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25109787846",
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
      "created_at": "2026-05-03T16:46:28Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/267",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/267/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/267/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/267/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/267",
        "id": 4372082727,
        "node_id": "PR_kwDOSNUxQM7XyPIX",
        "number": 267,
        "title": "docs(project-review): add PRV workflow",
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
        "comments": 2,
        "created_at": "2026-05-03T14:41:01Z",
        "updated_at": "2026-05-03T16:58:37Z",
        "closed_at": "2026-05-03T16:58:35Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/267",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/267",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/267.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/267.patch",
          "merged_at": "2026-05-03T16:58:35Z"
        },
        "body": "## Summary\n\n- Adds the Project-review workflow for reviewing project artifacts, git history, PR/issue/CI signals, capturing learnings, proposing improvements, and handing off into an issue plus first draft PR.\n- Adds `project-reviewer`, the `project-review` skill, `/project-review:*` commands, and templates for state, plan, history review, findings, and proposals.\n- Updates Specorator docs, sink docs, command inventories, automation registry, traceability artifacts, and public site roster/counts.\n\n## Verification\n\n- `npm run fix:commands`\n- `npm run check:commands`\n- `npm run check:frontmatter`\n- `npm run check:workflow-docs`\n- `npm run check:content`\n- `npm run check:public-surfaces`\n- `npm run check:specs`\n- `npm run check:traceability`\n- `npm run verify`\n\n## Traceability\n\n- Issue: Closes #266\n- Owning artifacts: `specs/project-review-workflow/`\n- Requirements: `REQ-PRV-001` through `REQ-PRV-006`\n- Tasks: `T-PRV-001` through `T-PRV-005`\n\n## Risks / limitations\n\n- This first PR documents and wires the workflow; it does not yet add deterministic GitHub history summarization automation.\n- The workflow intentionally reuses `quality/<slug>/` instead of adding a new top-level intake folder, so no release-package intake enumeration change is included.",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/267/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/267/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25109787832,
      "node_id": "MEE_lADOSNUxQM8AAAABBJiwJ88AAAAF2Kj0uA",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25109787832",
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
      "created_at": "2026-05-03T16:46:28Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/267",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/267/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/267/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/267/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/267",
        "id": 4372082727,
        "node_id": "PR_kwDOSNUxQM7XyPIX",
        "number": 267,
        "title": "docs(project-review): add PRV workflow",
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
        "comments": 2,
        "created_at": "2026-05-03T14:41:01Z",
        "updated_at": "2026-05-03T16:58:37Z",
        "closed_at": "2026-05-03T16:58:35Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/267",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/267",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/267.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/267.patch",
          "merged_at": "2026-05-03T16:58:35Z"
        },
        "body": "## Summary\n\n- Adds the Project-review workflow for reviewing project artifacts, git history, PR/issue/CI signals, capturing learnings, proposing improvements, and handing off into an issue plus first draft PR.\n- Adds `project-reviewer`, the `project-review` skill, `/project-review:*` commands, and templates for state, plan, history review, findings, and proposals.\n- Updates Specorator docs, sink docs, command inventories, automation registry, traceability artifacts, and public site roster/counts.\n\n## Verification\n\n- `npm run fix:commands`\n- `npm run check:commands`\n- `npm run check:frontmatter`\n- `npm run check:workflow-docs`\n- `npm run check:content`\n- `npm run check:public-surfaces`\n- `npm run check:specs`\n- `npm run check:traceability`\n- `npm run verify`\n\n## Traceability\n\n- Issue: Closes #266\n- Owning artifacts: `specs/project-review-workflow/`\n- Requirements: `REQ-PRV-001` through `REQ-PRV-006`\n- Tasks: `T-PRV-001` through `T-PRV-005`\n\n## Risks / limitations\n\n- This first PR documents and wires the workflow; it does not yet add deterministic GitHub history summarization automation.\n- The workflow intentionally reuses `quality/<slug>/` instead of adding a new top-level intake folder, so no release-package intake enumeration change is included.",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/267/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/267/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25109755854,
      "node_id": "SE_lADOSNUxQM8AAAABBJiwJ88AAAAF2Kh3zg",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25109755854",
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
      "created_at": "2026-05-03T16:43:26Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/267",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/267/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/267/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/267/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/267",
        "id": 4372082727,
        "node_id": "PR_kwDOSNUxQM7XyPIX",
        "number": 267,
        "title": "docs(project-review): add PRV workflow",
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
        "comments": 2,
        "created_at": "2026-05-03T14:41:01Z",
        "updated_at": "2026-05-03T16:58:37Z",
        "closed_at": "2026-05-03T16:58:35Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/267",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/267",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/267.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/267.patch",
          "merged_at": "2026-05-03T16:58:35Z"
        },
        "body": "## Summary\n\n- Adds the Project-review workflow for reviewing project artifacts, git history, PR/issue/CI signals, capturing learnings, proposing improvements, and handing off into an issue plus first draft PR.\n- Adds `project-reviewer`, the `project-review` skill, `/project-review:*` commands, and templates for state, plan, history review, findings, and proposals.\n- Updates Specorator docs, sink docs, command inventories, automation registry, traceability artifacts, and public site roster/counts.\n\n## Verification\n\n- `npm run fix:commands`\n- `npm run check:commands`\n- `npm run check:frontmatter`\n- `npm run check:workflow-docs`\n- `npm run check:content`\n- `npm run check:public-surfaces`\n- `npm run check:specs`\n- `npm run check:traceability`\n- `npm run verify`\n\n## Traceability\n\n- Issue: Closes #266\n- Owning artifacts: `specs/project-review-workflow/`\n- Requirements: `REQ-PRV-001` through `REQ-PRV-006`\n- Tasks: `T-PRV-001` through `T-PRV-005`\n\n## Risks / limitations\n\n- This first PR documents and wires the workflow; it does not yet add deterministic GitHub history summarization automation.\n- The workflow intentionally reuses `quality/<slug>/` instead of adding a new top-level intake folder, so no release-package intake enumeration change is included.",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/267/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/267/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25109755839,
      "node_id": "MEE_lADOSNUxQM8AAAABBJiwJ88AAAAF2Kh3vw",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25109755839",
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
      "created_at": "2026-05-03T16:43:25Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/267",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/267/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/267/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/267/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/267",
        "id": 4372082727,
        "node_id": "PR_kwDOSNUxQM7XyPIX",
        "number": 267,
        "title": "docs(project-review): add PRV workflow",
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
        "comments": 2,
        "created_at": "2026-05-03T14:41:01Z",
        "updated_at": "2026-05-03T16:58:37Z",
        "closed_at": "2026-05-03T16:58:35Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/267",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/267",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/267.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/267.patch",
          "merged_at": "2026-05-03T16:58:35Z"
        },
        "body": "## Summary\n\n- Adds the Project-review workflow for reviewing project artifacts, git history, PR/issue/CI signals, capturing learnings, proposing improvements, and handing off into an issue plus first draft PR.\n- Adds `project-reviewer`, the `project-review` skill, `/project-review:*` commands, and templates for state, plan, history review, findings, and proposals.\n- Updates Specorator docs, sink docs, command inventories, automation registry, traceability artifacts, and public site roster/counts.\n\n## Verification\n\n- `npm run fix:commands`\n- `npm run check:commands`\n- `npm run check:frontmatter`\n- `npm run check:workflow-docs`\n- `npm run check:content`\n- `npm run check:public-surfaces`\n- `npm run check:specs`\n- `npm run check:traceability`\n- `npm run verify`\n\n## Traceability\n\n- Issue: Closes #266\n- Owning artifacts: `specs/project-review-workflow/`\n- Requirements: `REQ-PRV-001` through `REQ-PRV-006`\n- Tasks: `T-PRV-001` through `T-PRV-005`\n\n## Risks / limitations\n\n- This first PR documents and wires the workflow; it does not yet add deterministic GitHub history summarization automation.\n- The workflow intentionally reuses `quality/<slug>/` instead of adding a new top-level intake folder, so no release-package intake enumeration change is included.",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/267/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/267/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25109456015,
      "node_id": "RFRE_lADOSNUxQM8AAAABBJiwJ88AAAAF2KPkjw",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25109456015",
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
      "created_at": "2026-05-03T16:14:43Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/267",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/267/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/267/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/267/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/267",
        "id": 4372082727,
        "node_id": "PR_kwDOSNUxQM7XyPIX",
        "number": 267,
        "title": "docs(project-review): add PRV workflow",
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
        "comments": 2,
        "created_at": "2026-05-03T14:41:01Z",
        "updated_at": "2026-05-03T16:58:37Z",
        "closed_at": "2026-05-03T16:58:35Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/267",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/267",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/267.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/267.patch",
          "merged_at": "2026-05-03T16:58:35Z"
        },
        "body": "## Summary\n\n- Adds the Project-review workflow for reviewing project artifacts, git history, PR/issue/CI signals, capturing learnings, proposing improvements, and handing off into an issue plus first draft PR.\n- Adds `project-reviewer`, the `project-review` skill, `/project-review:*` commands, and templates for state, plan, history review, findings, and proposals.\n- Updates Specorator docs, sink docs, command inventories, automation registry, traceability artifacts, and public site roster/counts.\n\n## Verification\n\n- `npm run fix:commands`\n- `npm run check:commands`\n- `npm run check:frontmatter`\n- `npm run check:workflow-docs`\n- `npm run check:content`\n- `npm run check:public-surfaces`\n- `npm run check:specs`\n- `npm run check:traceability`\n- `npm run verify`\n\n## Traceability\n\n- Issue: Closes #266\n- Owning artifacts: `specs/project-review-workflow/`\n- Requirements: `REQ-PRV-001` through `REQ-PRV-006`\n- Tasks: `T-PRV-001` through `T-PRV-005`\n\n## Risks / limitations\n\n- This first PR documents and wires the workflow; it does not yet add deterministic GitHub history summarization automation.\n- The workflow intentionally reuses `quality/<slug>/` instead of adding a new top-level intake folder, so no release-package intake enumeration change is included.",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/267/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/267/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    }
  ],
  "reviews": [
    {
      "id": 4216530851,
      "node_id": "PRR_kwDOSNUxQM77Uyej",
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
      "body": "\n### 💡 Codex Review\n\nHere are some automated review suggestions for this pull request.\n\n**Reviewed commit:** `5829313485`\n    \n\n<details> <summary>ℹ️ About Codex in GitHub</summary>\n<br/>\n\n[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you\n- Open a pull request for review\n- Mark a draft as ready\n- Comment \"@codex review\".\n\nIf Codex has suggestions, it will comment; otherwise it will react with 👍.\n\n\n\n\nCodex can also answer questions or update the PR. Try commenting \"@codex address that feedback\".\n            \n</details>",
      "state": "COMMENTED",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/267#pullrequestreview-4216530851",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/267",
      "author_association": "NONE",
      "_links": {
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/267#pullrequestreview-4216530851"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/267"
        }
      },
      "submitted_at": "2026-05-03T16:17:00Z",
      "commit_id": "58293134857645757fd19bd06313c0e76e84a1f1"
    },
    {
      "id": 4216553958,
      "node_id": "PRR_kwDOSNUxQM77U4Hm",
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
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/267#pullrequestreview-4216553958",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/267",
      "author_association": "OWNER",
      "_links": {
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/267#pullrequestreview-4216553958"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/267"
        }
      },
      "submitted_at": "2026-05-03T16:43:31Z",
      "commit_id": "9fa2292a9aac842ec58b504ccffa18996befad47"
    }
  ],
  "reviewComments": [
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3178395747",
      "pull_request_review_id": 4216530851,
      "id": 3178395747,
      "node_id": "PRRC_kwDOSNUxQM69cnhj",
      "diff_hunk": "@@ -0,0 +1,177 @@\n+---\n+title: Project-review workflow\n+folder: docs\n+description: Evidence-backed workflow for reviewing a project, its git history, lessons, and improvement proposals.\n+entry_point: false\n+---\n+\n+# Project-review workflow\n+\n+Opt-in workflow for reviewing an active or completed project as a whole. It reads the project artifacts, git history, merged PRs, issues, retrospectives, and verification evidence; captures learnings; proposes improvements; documents findings; opens a tracking issue; and creates a first draft PR from its own worktree.\n+\n+This workflow is a Quality Assurance companion path, not a new mandatory lifecycle stage. It uses the existing `quality/<review-slug>/` sink so reviews can sit beside ISO-style readiness reviews without adding another top-level intake folder.\n+\n+## When to use\n+\n+- A project or feature has accumulated enough delivery history that local retrospectives are too narrow.\n+- A maintainer wants to learn from git history, PR review feedback, CI failures, issue churn, or workflow friction.\n+- A release, client engagement, or portfolio review needs concrete improvement proposals before the next cycle.\n+- The team wants a draft PR with the first improvement proposal instead of a report that stops at recommendations.\n+\n+Not for:\n+\n+- Replacing `/spec:retro` for a single feature. Run the retrospective first.\n+- Formal certification or compliance audit. Use `/quality:*` for ISO-aligned evidence review.\n+- Making product priority decisions. The workflow surfaces options; humans accept, reject, or sequence them.\n+\n+## Inputs\n+\n+- Review slug: `kebab-case`.\n+- Scope statement: project, feature, release, portfolio slice, or client engagement being reviewed.\n+- Local git repository with fetchable history.\n+- Relevant artifacts under `specs/`, `projects/`, `portfolio/`, `roadmaps/`, `quality/`, `docs/`, and `.github/`.\n+- Optional linked GitHub issues, PRs, CI runs, and review comments when GitHub access is available.\n+- Optional source packages from `inputs/`, surfaced through the canonical intake gate.\n+\n+## Outputs\n+\n+All durable review artifacts live under `quality/<review-slug>/`:\n+\n+```\n+quality/<review-slug>/\n+├── project-review-state.md\n+├── review-plan.md\n+├── history-review.md\n+├── findings.md\n+└── improvement-proposals.md\n+```\n+\n+Delivery outputs:\n+\n+- A GitHub issue that summarizes the review scope, key learnings, proposed improvements, and the draft PR link when available.\n+- A dedicated worktree under `.worktrees/<review-slug>/` for the first accepted proposal.",
      "path": "docs/project-review-workflow.md",
      "commit_id": "58293134857645757fd19bd06313c0e76e84a1f1",
      "original_commit_id": "58293134857645757fd19bd06313c0e76e84a1f1",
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
      "body": "**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Align worktree slug naming across handoff instructions**\n\nThe workflow defines two different worktree paths for the same handoff step: this section says `.worktrees/<review-slug>/`, while the Handoff phase in the same file and `/project-review:handoff` use `<proposal-slug>`. In practice this can send operators to create the wrong worktree directory, making follow-up steps (state updates, branch naming, and reproducible handoff) inconsistent for the same review run.\n\nUseful? React with 👍 / 👎.",
      "created_at": "2026-05-03T16:17:01Z",
      "updated_at": "2026-05-03T16:17:01Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/267#discussion_r3178395747",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/267",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3178395747"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/267#discussion_r3178395747"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/267"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3178395747/reactions",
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
      "original_line": 52,
      "side": "RIGHT",
      "author_association": "NONE",
      "original_position": 52,
      "position": 1,
      "subject_type": "line"
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3178427210",
      "pull_request_review_id": 4216553958,
      "id": 3178427210,
      "node_id": "PRRC_kwDOSNUxQM69cvNK",
      "diff_hunk": "@@ -0,0 +1,177 @@\n+---\n+title: Project-review workflow\n+folder: docs\n+description: Evidence-backed workflow for reviewing a project, its git history, lessons, and improvement proposals.\n+entry_point: false\n+---\n+\n+# Project-review workflow\n+\n+Opt-in workflow for reviewing an active or completed project as a whole. It reads the project artifacts, git history, merged PRs, issues, retrospectives, and verification evidence; captures learnings; proposes improvements; documents findings; opens a tracking issue; and creates a first draft PR from its own worktree.\n+\n+This workflow is a Quality Assurance companion path, not a new mandatory lifecycle stage. It uses the existing `quality/<review-slug>/` sink so reviews can sit beside ISO-style readiness reviews without adding another top-level intake folder.\n+\n+## When to use\n+\n+- A project or feature has accumulated enough delivery history that local retrospectives are too narrow.\n+- A maintainer wants to learn from git history, PR review feedback, CI failures, issue churn, or workflow friction.\n+- A release, client engagement, or portfolio review needs concrete improvement proposals before the next cycle.\n+- The team wants a draft PR with the first improvement proposal instead of a report that stops at recommendations.\n+\n+Not for:\n+\n+- Replacing `/spec:retro` for a single feature. Run the retrospective first.\n+- Formal certification or compliance audit. Use `/quality:*` for ISO-aligned evidence review.\n+- Making product priority decisions. The workflow surfaces options; humans accept, reject, or sequence them.\n+\n+## Inputs\n+\n+- Review slug: `kebab-case`.\n+- Scope statement: project, feature, release, portfolio slice, or client engagement being reviewed.\n+- Local git repository with fetchable history.\n+- Relevant artifacts under `specs/`, `projects/`, `portfolio/`, `roadmaps/`, `quality/`, `docs/`, and `.github/`.\n+- Optional linked GitHub issues, PRs, CI runs, and review comments when GitHub access is available.\n+- Optional source packages from `inputs/`, surfaced through the canonical intake gate.\n+\n+## Outputs\n+\n+All durable review artifacts live under `quality/<review-slug>/`:\n+\n+```\n+quality/<review-slug>/\n+├── project-review-state.md\n+├── review-plan.md\n+├── history-review.md\n+├── findings.md\n+└── improvement-proposals.md\n+```\n+\n+Delivery outputs:\n+\n+- A GitHub issue that summarizes the review scope, key learnings, proposed improvements, and the draft PR link when available.\n+- A dedicated worktree under `.worktrees/<review-slug>/` for the first accepted proposal.",
      "path": "docs/project-review-workflow.md",
      "commit_id": "58293134857645757fd19bd06313c0e76e84a1f1",
      "original_commit_id": "58293134857645757fd19bd06313c0e76e84a1f1",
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
      "body": "Fixed in `9fa2292`. I changed `docs/project-review-workflow.md` so the delivery-output worktree slug matches the handoff instructions, and verified with `npm run verify`.",
      "created_at": "2026-05-03T16:43:31Z",
      "updated_at": "2026-05-03T16:43:31Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/267#discussion_r3178427210",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/267",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3178427210"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/267#discussion_r3178427210"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/267"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3178427210/reactions",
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
      "original_line": 52,
      "side": "RIGHT",
      "in_reply_to_id": 3178395747,
      "author_association": "OWNER",
      "original_position": 52,
      "position": 1,
      "subject_type": "line"
    }
  ]
}
```

</details>
