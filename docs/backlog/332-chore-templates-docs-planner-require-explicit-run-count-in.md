---
number: 332
kind: pull-request
type: pull-request
type_locked: false
title: "chore(templates,docs,planner): require explicit run-count in stability-loop task DoD (closes #326)"
aliases:
  - "chore(templates,docs,planner): require explicit run-count in stability-loop task DoD (closes #326)"
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/332
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-05-06T19:05:06Z
updated_at: 2026-05-06T23:11:09Z
closed_at: 2026-05-06T23:11:07Z
comments_count: 3
events_count: 10
locked: false
feature_slug: null
stage: null
roadmap_status: cancelled
draft: false
merged: true
merged_at: 2026-05-06T23:11:07Z
merge_commit_sha: 26aa9640a427a0ccda85837aaa772b4937f0c96a
base_ref: develop
head_ref: chore/issue-326-stability-loop
review_count: 2
review_comments_count: 2
commit_count: 5
changed_files: 3
additions: 16
deletions: 0
tags:
  - kind/pull-request
  - type/pull-request
  - status/cancelled
---

# chore(templates,docs,planner): require explicit run-count in stability-loop task DoD (closes #326)

Source: https://github.com/Luis85/agentic-workflow/pull/332

## Body

## Summary

Closes #326. When an NFR specifies "0 flakes across N consecutive runs" (or similar countable stability target), the corresponding task must encode N verbatim in both title and DoD. Without this, the loop gets cut short — R-VITEST-001 (adopt-vitest) only captured 5/10 runs before stage handoff.

- `templates/tasks-template.md` — worked stability-loop task example (title + DoD shape, escalation rule for unspecified N).
- `docs/specorator.md` — Stage 6 stability-loop rule, links to the template example.
- `.claude/agents/planner.md` — one-line addendum under Quality bar reminding planner to preserve N.

3 files, 16 lines added, no reorderings.

## Test plan

- [x] `npm run check:specs` — exit 0
- [x] `npm run check:frontmatter` — exit 0
- [x] `npm run check:links` — exit 0
- [x] `npm run verify` — exit 0 (19.0s, 317/317 tests)

🤖 Generated with [Claude Code](https://claude.com/claude-code)

## Comments

### Comment 4392492750

- Author: Luis85
- Created: 2026-05-06T21:57:01Z
- Updated: 2026-05-06T21:57:01Z
- URL: https://github.com/Luis85/agentic-workflow/pull/332#issuecomment-4392492750

@codex review

### Comment 4392864509

- Author: Luis85
- Created: 2026-05-06T23:07:51Z
- Updated: 2026-05-06T23:07:51Z
- URL: https://github.com/Luis85/agentic-workflow/pull/332#issuecomment-4392864509

@codex review — addressed P1+P2 findings: stability-loop DoD command now uses `|| exit 1` to fail-fast on any iteration failure, fixing the bash-for-returns-last-status footgun.

### Comment 4392868365

- Author: chatgpt-codex-connector[bot]
- Created: 2026-05-06T23:08:49Z
- Updated: 2026-05-06T23:08:49Z
- URL: https://github.com/Luis85/agentic-workflow/pull/332#issuecomment-4392868365

Codex Review: Didn't find any major issues. Swish!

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
    "id": 25239891717,
    "node_id": "HRDE_lADOSNUxQM8AAAABBeLUN88AAAAF4GovBQ",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25239891717",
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
    "created_at": "2026-05-06T23:11:09Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/332",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/332/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/332/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/332/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/332",
      "id": 4393718839,
      "node_id": "PR_kwDOSNUxQM7Y4u96",
      "number": 332,
      "title": "chore(templates,docs,planner): require explicit run-count in stability-loop task DoD (closes #326)",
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
      "comments": 3,
      "created_at": "2026-05-06T19:05:06Z",
      "updated_at": "2026-05-06T23:11:09Z",
      "closed_at": "2026-05-06T23:11:07Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/332",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/332",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/332.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/332.patch",
        "merged_at": "2026-05-06T23:11:07Z"
      },
      "body": "## Summary\n\nCloses #326. When an NFR specifies \"0 flakes across N consecutive runs\" (or similar countable stability target), the corresponding task must encode N verbatim in both title and DoD. Without this, the loop gets cut short — R-VITEST-001 (adopt-vitest) only captured 5/10 runs before stage handoff.\n\n- `templates/tasks-template.md` — worked stability-loop task example (title + DoD shape, escalation rule for unspecified N).\n- `docs/specorator.md` — Stage 6 stability-loop rule, links to the template example.\n- `.claude/agents/planner.md` — one-line addendum under Quality bar reminding planner to preserve N.\n\n3 files, 16 lines added, no reorderings.\n\n## Test plan\n\n- [x] `npm run check:specs` — exit 0\n- [x] `npm run check:frontmatter` — exit 0\n- [x] `npm run check:links` — exit 0\n- [x] `npm run verify` — exit 0 (19.0s, 317/317 tests)\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/332/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/332/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25239890870,
    "node_id": "CE_lADOSNUxQM8AAAABBeLUN88AAAAF4Gortg",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25239890870",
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
    "created_at": "2026-05-06T23:11:07Z",
    "state_reason": null,
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/332",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/332/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/332/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/332/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/332",
      "id": 4393718839,
      "node_id": "PR_kwDOSNUxQM7Y4u96",
      "number": 332,
      "title": "chore(templates,docs,planner): require explicit run-count in stability-loop task DoD (closes #326)",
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
      "comments": 3,
      "created_at": "2026-05-06T19:05:06Z",
      "updated_at": "2026-05-06T23:11:09Z",
      "closed_at": "2026-05-06T23:11:07Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/332",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/332",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/332.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/332.patch",
        "merged_at": "2026-05-06T23:11:07Z"
      },
      "body": "## Summary\n\nCloses #326. When an NFR specifies \"0 flakes across N consecutive runs\" (or similar countable stability target), the corresponding task must encode N verbatim in both title and DoD. Without this, the loop gets cut short — R-VITEST-001 (adopt-vitest) only captured 5/10 runs before stage handoff.\n\n- `templates/tasks-template.md` — worked stability-loop task example (title + DoD shape, escalation rule for unspecified N).\n- `docs/specorator.md` — Stage 6 stability-loop rule, links to the template example.\n- `.claude/agents/planner.md` — one-line addendum under Quality bar reminding planner to preserve N.\n\n3 files, 16 lines added, no reorderings.\n\n## Test plan\n\n- [x] `npm run check:specs` — exit 0\n- [x] `npm run check:frontmatter` — exit 0\n- [x] `npm run check:links` — exit 0\n- [x] `npm run verify` — exit 0 (19.0s, 317/317 tests)\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/332/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/332/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25239890849,
    "node_id": "ME_lADOSNUxQM8AAAABBeLUN88AAAAF4GoroQ",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25239890849",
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
    "commit_id": "26aa9640a427a0ccda85837aaa772b4937f0c96a",
    "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/26aa9640a427a0ccda85837aaa772b4937f0c96a",
    "created_at": "2026-05-06T23:11:07Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/332",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/332/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/332/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/332/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/332",
      "id": 4393718839,
      "node_id": "PR_kwDOSNUxQM7Y4u96",
      "number": 332,
      "title": "chore(templates,docs,planner): require explicit run-count in stability-loop task DoD (closes #326)",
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
      "comments": 3,
      "created_at": "2026-05-06T19:05:06Z",
      "updated_at": "2026-05-06T23:11:09Z",
      "closed_at": "2026-05-06T23:11:07Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/332",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/332",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/332.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/332.patch",
        "merged_at": "2026-05-06T23:11:07Z"
      },
      "body": "## Summary\n\nCloses #326. When an NFR specifies \"0 flakes across N consecutive runs\" (or similar countable stability target), the corresponding task must encode N verbatim in both title and DoD. Without this, the loop gets cut short — R-VITEST-001 (adopt-vitest) only captured 5/10 runs before stage handoff.\n\n- `templates/tasks-template.md` — worked stability-loop task example (title + DoD shape, escalation rule for unspecified N).\n- `docs/specorator.md` — Stage 6 stability-loop rule, links to the template example.\n- `.claude/agents/planner.md` — one-line addendum under Quality bar reminding planner to preserve N.\n\n3 files, 16 lines added, no reorderings.\n\n## Test plan\n\n- [x] `npm run check:specs` — exit 0\n- [x] `npm run check:frontmatter` — exit 0\n- [x] `npm run check:links` — exit 0\n- [x] `npm run verify` — exit 0 (19.0s, 317/317 tests)\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/332/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/332/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25239838062,
    "node_id": "SE_lADOSNUxQM8AAAABBeLUN88AAAAF4Gldbg",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25239838062",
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
    "created_at": "2026-05-06T23:08:50Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/332",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/332/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/332/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/332/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/332",
      "id": 4393718839,
      "node_id": "PR_kwDOSNUxQM7Y4u96",
      "number": 332,
      "title": "chore(templates,docs,planner): require explicit run-count in stability-loop task DoD (closes #326)",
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
      "comments": 3,
      "created_at": "2026-05-06T19:05:06Z",
      "updated_at": "2026-05-06T23:11:09Z",
      "closed_at": "2026-05-06T23:11:07Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/332",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/332",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/332.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/332.patch",
        "merged_at": "2026-05-06T23:11:07Z"
      },
      "body": "## Summary\n\nCloses #326. When an NFR specifies \"0 flakes across N consecutive runs\" (or similar countable stability target), the corresponding task must encode N verbatim in both title and DoD. Without this, the loop gets cut short — R-VITEST-001 (adopt-vitest) only captured 5/10 runs before stage handoff.\n\n- `templates/tasks-template.md` — worked stability-loop task example (title + DoD shape, escalation rule for unspecified N).\n- `docs/specorator.md` — Stage 6 stability-loop rule, links to the template example.\n- `.claude/agents/planner.md` — one-line addendum under Quality bar reminding planner to preserve N.\n\n3 files, 16 lines added, no reorderings.\n\n## Test plan\n\n- [x] `npm run check:specs` — exit 0\n- [x] `npm run check:frontmatter` — exit 0\n- [x] `npm run check:links` — exit 0\n- [x] `npm run verify` — exit 0 (19.0s, 317/317 tests)\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/332/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/332/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25239838040,
    "node_id": "MEE_lADOSNUxQM8AAAABBeLUN88AAAAF4GldWA",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25239838040",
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
    "created_at": "2026-05-06T23:08:50Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/332",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/332/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/332/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/332/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/332",
      "id": 4393718839,
      "node_id": "PR_kwDOSNUxQM7Y4u96",
      "number": 332,
      "title": "chore(templates,docs,planner): require explicit run-count in stability-loop task DoD (closes #326)",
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
      "comments": 3,
      "created_at": "2026-05-06T19:05:06Z",
      "updated_at": "2026-05-06T23:11:09Z",
      "closed_at": "2026-05-06T23:11:07Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/332",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/332",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/332.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/332.patch",
        "merged_at": "2026-05-06T23:11:07Z"
      },
      "body": "## Summary\n\nCloses #326. When an NFR specifies \"0 flakes across N consecutive runs\" (or similar countable stability target), the corresponding task must encode N verbatim in both title and DoD. Without this, the loop gets cut short — R-VITEST-001 (adopt-vitest) only captured 5/10 runs before stage handoff.\n\n- `templates/tasks-template.md` — worked stability-loop task example (title + DoD shape, escalation rule for unspecified N).\n- `docs/specorator.md` — Stage 6 stability-loop rule, links to the template example.\n- `.claude/agents/planner.md` — one-line addendum under Quality bar reminding planner to preserve N.\n\n3 files, 16 lines added, no reorderings.\n\n## Test plan\n\n- [x] `npm run check:specs` — exit 0\n- [x] `npm run check:frontmatter` — exit 0\n- [x] `npm run check:links` — exit 0\n- [x] `npm run verify` — exit 0 (19.0s, 317/317 tests)\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/332/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/332/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25239816208,
    "node_id": "SE_lADOSNUxQM8AAAABBeLUN88AAAAF4GkIEA",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25239816208",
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
    "created_at": "2026-05-06T23:07:52Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/332",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/332/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/332/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/332/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/332",
      "id": 4393718839,
      "node_id": "PR_kwDOSNUxQM7Y4u96",
      "number": 332,
      "title": "chore(templates,docs,planner): require explicit run-count in stability-loop task DoD (closes #326)",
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
      "comments": 3,
      "created_at": "2026-05-06T19:05:06Z",
      "updated_at": "2026-05-06T23:11:09Z",
      "closed_at": "2026-05-06T23:11:07Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/332",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/332",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/332.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/332.patch",
        "merged_at": "2026-05-06T23:11:07Z"
      },
      "body": "## Summary\n\nCloses #326. When an NFR specifies \"0 flakes across N consecutive runs\" (or similar countable stability target), the corresponding task must encode N verbatim in both title and DoD. Without this, the loop gets cut short — R-VITEST-001 (adopt-vitest) only captured 5/10 runs before stage handoff.\n\n- `templates/tasks-template.md` — worked stability-loop task example (title + DoD shape, escalation rule for unspecified N).\n- `docs/specorator.md` — Stage 6 stability-loop rule, links to the template example.\n- `.claude/agents/planner.md` — one-line addendum under Quality bar reminding planner to preserve N.\n\n3 files, 16 lines added, no reorderings.\n\n## Test plan\n\n- [x] `npm run check:specs` — exit 0\n- [x] `npm run check:frontmatter` — exit 0\n- [x] `npm run check:links` — exit 0\n- [x] `npm run verify` — exit 0 (19.0s, 317/317 tests)\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/332/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/332/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25239816186,
    "node_id": "MEE_lADOSNUxQM8AAAABBeLUN88AAAAF4GkH-g",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25239816186",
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
    "created_at": "2026-05-06T23:07:52Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/332",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/332/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/332/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/332/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/332",
      "id": 4393718839,
      "node_id": "PR_kwDOSNUxQM7Y4u96",
      "number": 332,
      "title": "chore(templates,docs,planner): require explicit run-count in stability-loop task DoD (closes #326)",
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
      "comments": 3,
      "created_at": "2026-05-06T19:05:06Z",
      "updated_at": "2026-05-06T23:11:09Z",
      "closed_at": "2026-05-06T23:11:07Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/332",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/332",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/332.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/332.patch",
        "merged_at": "2026-05-06T23:11:07Z"
      },
      "body": "## Summary\n\nCloses #326. When an NFR specifies \"0 flakes across N consecutive runs\" (or similar countable stability target), the corresponding task must encode N verbatim in both title and DoD. Without this, the loop gets cut short — R-VITEST-001 (adopt-vitest) only captured 5/10 runs before stage handoff.\n\n- `templates/tasks-template.md` — worked stability-loop task example (title + DoD shape, escalation rule for unspecified N).\n- `docs/specorator.md` — Stage 6 stability-loop rule, links to the template example.\n- `.claude/agents/planner.md` — one-line addendum under Quality bar reminding planner to preserve N.\n\n3 files, 16 lines added, no reorderings.\n\n## Test plan\n\n- [x] `npm run check:specs` — exit 0\n- [x] `npm run check:frontmatter` — exit 0\n- [x] `npm run check:links` — exit 0\n- [x] `npm run verify` — exit 0 (19.0s, 317/317 tests)\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/332/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/332/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25239813114,
    "node_id": "REFE_lADOSNUxQM8AAAABBeLUN88AAAAF4Gj7-g",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25239813114",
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
    "commit_id": "73939c1fe55436039d3a01a259c6cb341595c68d",
    "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/73939c1fe55436039d3a01a259c6cb341595c68d",
    "created_at": "2026-05-06T23:07:44Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/332",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/332/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/332/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/332/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/332",
      "id": 4393718839,
      "node_id": "PR_kwDOSNUxQM7Y4u96",
      "number": 332,
      "title": "chore(templates,docs,planner): require explicit run-count in stability-loop task DoD (closes #326)",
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
      "comments": 3,
      "created_at": "2026-05-06T19:05:06Z",
      "updated_at": "2026-05-06T23:11:09Z",
      "closed_at": "2026-05-06T23:11:07Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/332",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/332",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/332.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/332.patch",
        "merged_at": "2026-05-06T23:11:07Z"
      },
      "body": "## Summary\n\nCloses #326. When an NFR specifies \"0 flakes across N consecutive runs\" (or similar countable stability target), the corresponding task must encode N verbatim in both title and DoD. Without this, the loop gets cut short — R-VITEST-001 (adopt-vitest) only captured 5/10 runs before stage handoff.\n\n- `templates/tasks-template.md` — worked stability-loop task example (title + DoD shape, escalation rule for unspecified N).\n- `docs/specorator.md` — Stage 6 stability-loop rule, links to the template example.\n- `.claude/agents/planner.md` — one-line addendum under Quality bar reminding planner to preserve N.\n\n3 files, 16 lines added, no reorderings.\n\n## Test plan\n\n- [x] `npm run check:specs` — exit 0\n- [x] `npm run check:frontmatter` — exit 0\n- [x] `npm run check:links` — exit 0\n- [x] `npm run verify` — exit 0 (19.0s, 317/317 tests)\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/332/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/332/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25237796523,
    "node_id": "SE_lADOSNUxQM8AAAABBeLUN88AAAAF4Eo2qw",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25237796523",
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
    "created_at": "2026-05-06T21:57:03Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/332",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/332/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/332/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/332/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/332",
      "id": 4393718839,
      "node_id": "PR_kwDOSNUxQM7Y4u96",
      "number": 332,
      "title": "chore(templates,docs,planner): require explicit run-count in stability-loop task DoD (closes #326)",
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
      "comments": 3,
      "created_at": "2026-05-06T19:05:06Z",
      "updated_at": "2026-05-06T23:11:09Z",
      "closed_at": "2026-05-06T23:11:07Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/332",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/332",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/332.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/332.patch",
        "merged_at": "2026-05-06T23:11:07Z"
      },
      "body": "## Summary\n\nCloses #326. When an NFR specifies \"0 flakes across N consecutive runs\" (or similar countable stability target), the corresponding task must encode N verbatim in both title and DoD. Without this, the loop gets cut short — R-VITEST-001 (adopt-vitest) only captured 5/10 runs before stage handoff.\n\n- `templates/tasks-template.md` — worked stability-loop task example (title + DoD shape, escalation rule for unspecified N).\n- `docs/specorator.md` — Stage 6 stability-loop rule, links to the template example.\n- `.claude/agents/planner.md` — one-line addendum under Quality bar reminding planner to preserve N.\n\n3 files, 16 lines added, no reorderings.\n\n## Test plan\n\n- [x] `npm run check:specs` — exit 0\n- [x] `npm run check:frontmatter` — exit 0\n- [x] `npm run check:links` — exit 0\n- [x] `npm run verify` — exit 0 (19.0s, 317/317 tests)\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/332/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/332/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25237796494,
    "node_id": "MEE_lADOSNUxQM8AAAABBeLUN88AAAAF4Eo2jg",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25237796494",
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
    "created_at": "2026-05-06T21:57:03Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/332",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/332/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/332/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/332/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/332",
      "id": 4393718839,
      "node_id": "PR_kwDOSNUxQM7Y4u96",
      "number": 332,
      "title": "chore(templates,docs,planner): require explicit run-count in stability-loop task DoD (closes #326)",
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
      "comments": 3,
      "created_at": "2026-05-06T19:05:06Z",
      "updated_at": "2026-05-06T23:11:09Z",
      "closed_at": "2026-05-06T23:11:07Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/332",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/332",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/332.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/332.patch",
        "merged_at": "2026-05-06T23:11:07Z"
      },
      "body": "## Summary\n\nCloses #326. When an NFR specifies \"0 flakes across N consecutive runs\" (or similar countable stability target), the corresponding task must encode N verbatim in both title and DoD. Without this, the loop gets cut short — R-VITEST-001 (adopt-vitest) only captured 5/10 runs before stage handoff.\n\n- `templates/tasks-template.md` — worked stability-loop task example (title + DoD shape, escalation rule for unspecified N).\n- `docs/specorator.md` — Stage 6 stability-loop rule, links to the template example.\n- `.claude/agents/planner.md` — one-line addendum under Quality bar reminding planner to preserve N.\n\n3 files, 16 lines added, no reorderings.\n\n## Test plan\n\n- [x] `npm run check:specs` — exit 0\n- [x] `npm run check:frontmatter` — exit 0\n- [x] `npm run check:links` — exit 0\n- [x] `npm run verify` — exit 0 (19.0s, 317/317 tests)\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/332/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/332/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  }
]
```

## Reviews

### Review 4238732729

- Author: chatgpt-codex-connector[bot]
- State: COMMENTED
- Commit: dc866352ae31964d2322dc6be046634b66255a18
- Submitted: 2026-05-06T19:06:31Z
- URL: https://github.com/Luis85/agentic-workflow/pull/332#pullrequestreview-4238732729


### 💡 Codex Review

Here are some automated review suggestions for this pull request.

**Reviewed commit:** `dc866352ae`
    

<details> <summary>ℹ️ About Codex in GitHub</summary>
<br/>

[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you
- Open a pull request for review
- Mark a draft as ready
- Comment "@codex review".

If Codex has suggestions, it will comment; otherwise it will react with 👍.




Codex can also answer questions or update the PR. Try commenting "@codex address that feedback".
            
</details>

### Review 4239864990

- Author: chatgpt-codex-connector[bot]
- State: COMMENTED
- Commit: 60e723de171c6f64f023d479c82d8011825c4121
- Submitted: 2026-05-06T21:58:11Z
- URL: https://github.com/Luis85/agentic-workflow/pull/332#pullrequestreview-4239864990


### 💡 Codex Review

Here are some automated review suggestions for this pull request.

**Reviewed commit:** `60e723de17`
    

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

### Review Comment 3196811090

- Author: chatgpt-codex-connector[bot]
- Path: templates/tasks-template.md
- Line: 78
- Commit: 60e723de171c6f64f023d479c82d8011825c4121
- Created: 2026-05-06T19:06:31Z
- Updated: 2026-05-06T19:06:31Z
- URL: https://github.com/Luis85/agentic-workflow/pull/332#discussion_r3196811090

```diff
@@ -65,6 +65,20 @@ Each task ≤ ~½ day, has a stable ID, references ≥ 1 requirement, and has a
   - [ ] Lint + type checks green.
   - [ ] Implementation log entry added.
 
+### T-<AREA>-NNN 🧪 — Stability loop — N runs of `<command>`
+
+> **Worked example: stability-loop NFR.** When an NFR specifies "0 flakes across N consecutive runs" (or similar countable stability target), generate a 1:1 task that encodes N verbatim in both the title and the Definition of Done. N comes from the originating NFR; if N is unspecified, the task is invalid — escalate to `/spec:clarify` rather than guess. The loop is what is being measured; under-running it (e.g. 5/10) is a defect, not a partial pass.
+
+- **Description:** Run `<command>` N consecutive times to exercise NFR-<AREA>-NNN's flake-free target.
+- **Satisfies:** NFR-<AREA>-NNN
+- **Owner:** qa
+- **Depends on:** <implementation task that closes the requirement>
+- **Estimate:** S
+- **Definition of done:**
+  - [ ] `for i in $(seq 1 N); do <command>; done` exits 0 on every iteration (no early exit, no skipped runs).
```

**<sub><sub>![P1 Badge](https://img.shields.io/badge/P1-orange?style=flat)</sub></sub>  Make stability loop fail on any iteration failure**

The DoD command here can report success even when a run flakes: in Bash, a `for` loop returns the status of the **last** iteration, so if iteration 2 fails and iteration N succeeds, `for i in $(seq 1 N); do <command>; done` still exits 0. That allows a task to be marked done despite violating the "0 flakes across N runs" NFR, which is exactly the failure mode this change is trying to prevent.

Useful? React with 👍 / 👎.

### Review Comment 3197753547

- Author: chatgpt-codex-connector[bot]
- Path: templates/tasks-template.md
- Line: 78
- Commit: 60e723de171c6f64f023d479c82d8011825c4121
- Created: 2026-05-06T21:58:11Z
- Updated: 2026-05-06T21:58:11Z
- URL: https://github.com/Luis85/agentic-workflow/pull/332#discussion_r3197753547

```diff
@@ -65,6 +65,20 @@ Each task ≤ ~½ day, has a stable ID, references ≥ 1 requirement, and has a
   - [ ] Lint + type checks green.
   - [ ] Implementation log entry added.
 
+### T-<AREA>-NNN 🧪 — Stability loop — N runs of `<command>`
+
+> **Worked example: stability-loop NFR.** When an NFR specifies "0 flakes across N consecutive runs" (or similar countable stability target), generate a 1:1 task that encodes N verbatim in both the title and the Definition of Done. N comes from the originating NFR; if N is unspecified, the task is invalid — escalate to `/spec:clarify` rather than guess. The loop is what is being measured; under-running it (e.g. 5/10) is a defect, not a partial pass.
+
+- **Description:** Run `<command>` N consecutive times to exercise NFR-<AREA>-NNN's flake-free target.
+- **Satisfies:** NFR-<AREA>-NNN
+- **Owner:** qa
+- **Depends on:** <implementation task that closes the requirement>
+- **Estimate:** S
+- **Definition of done:**
+  - [ ] `for i in $(seq 1 N); do <command>; done` exits 0 on every iteration (no early exit, no skipped runs).
```

**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Fail stability loop when any iteration fails**

The DoD command can report success even when earlier iterations fail, which undermines the new anti-flake requirement. In Bash, a `for` loop returns the status of the **last** command executed (`help for`: “Returns the status of the last command executed”), so `for i in $(seq 1 N); do <command>; done` exits 0 if the final run passes after an earlier failure. In a flake scenario (e.g., run 3 fails, run 10 passes), this would incorrectly allow the task to be marked done.

Useful? React with 👍 / 👎.

## Raw API Payload

<details>
<summary>JSON snapshot</summary>

```json
{
  "type": "pull_request",
  "item": {
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/332",
    "id": 3638751098,
    "node_id": "PR_kwDOSNUxQM7Y4u96",
    "html_url": "https://github.com/Luis85/agentic-workflow/pull/332",
    "diff_url": "https://github.com/Luis85/agentic-workflow/pull/332.diff",
    "patch_url": "https://github.com/Luis85/agentic-workflow/pull/332.patch",
    "issue_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/332",
    "number": 332,
    "state": "closed",
    "locked": false,
    "title": "chore(templates,docs,planner): require explicit run-count in stability-loop task DoD (closes #326)",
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
    "body": "## Summary\n\nCloses #326. When an NFR specifies \"0 flakes across N consecutive runs\" (or similar countable stability target), the corresponding task must encode N verbatim in both title and DoD. Without this, the loop gets cut short — R-VITEST-001 (adopt-vitest) only captured 5/10 runs before stage handoff.\n\n- `templates/tasks-template.md` — worked stability-loop task example (title + DoD shape, escalation rule for unspecified N).\n- `docs/specorator.md` — Stage 6 stability-loop rule, links to the template example.\n- `.claude/agents/planner.md` — one-line addendum under Quality bar reminding planner to preserve N.\n\n3 files, 16 lines added, no reorderings.\n\n## Test plan\n\n- [x] `npm run check:specs` — exit 0\n- [x] `npm run check:frontmatter` — exit 0\n- [x] `npm run check:links` — exit 0\n- [x] `npm run verify` — exit 0 (19.0s, 317/317 tests)\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
    "created_at": "2026-05-06T19:05:06Z",
    "updated_at": "2026-05-06T23:11:09Z",
    "closed_at": "2026-05-06T23:11:07Z",
    "merged_at": "2026-05-06T23:11:07Z",
    "merge_commit_sha": "26aa9640a427a0ccda85837aaa772b4937f0c96a",
    "assignees": [],
    "requested_reviewers": [],
    "requested_teams": [],
    "labels": [],
    "milestone": null,
    "draft": false,
    "commits_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/332/commits",
    "review_comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/332/comments",
    "review_comment_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments{/number}",
    "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/332/comments",
    "statuses_url": "https://api.github.com/repos/Luis85/agentic-workflow/statuses/0ef141b169f5a577ffc48b4510629414fb90a61f",
    "head": {
      "label": "Luis85:chore/issue-326-stability-loop",
      "ref": "chore/issue-326-stability-loop",
      "sha": "0ef141b169f5a577ffc48b4510629414fb90a61f",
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
      "sha": "4c487c4406bbf94ed246445a52a2899c15f543ed",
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
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/332"
      },
      "html": {
        "href": "https://github.com/Luis85/agentic-workflow/pull/332"
      },
      "issue": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/issues/332"
      },
      "comments": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/issues/332/comments"
      },
      "review_comments": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/332/comments"
      },
      "review_comment": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments{/number}"
      },
      "commits": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/332/commits"
      },
      "statuses": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/statuses/0ef141b169f5a577ffc48b4510629414fb90a61f"
      }
    },
    "author_association": "OWNER",
    "auto_merge": null,
    "assignee": null,
    "active_lock_reason": null,
    "commits": 5,
    "changed_files": 3,
    "additions": 16,
    "deletions": 0
  },
  "comments": [
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/comments/4392492750",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/332#issuecomment-4392492750",
      "issue_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/332",
      "id": 4392492750,
      "node_id": "IC_kwDOSNUxQM8AAAABBdAezg",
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
      "created_at": "2026-05-06T21:57:01Z",
      "updated_at": "2026-05-06T21:57:01Z",
      "body": "@codex review",
      "author_association": "OWNER",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/comments/4392492750/reactions",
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
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/comments/4392864509",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/332#issuecomment-4392864509",
      "issue_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/332",
      "id": 4392864509,
      "node_id": "IC_kwDOSNUxQM8AAAABBdXK_Q",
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
      "created_at": "2026-05-06T23:07:51Z",
      "updated_at": "2026-05-06T23:07:51Z",
      "body": "@codex review — addressed P1+P2 findings: stability-loop DoD command now uses `|| exit 1` to fail-fast on any iteration failure, fixing the bash-for-returns-last-status footgun.",
      "author_association": "OWNER",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/comments/4392864509/reactions",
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
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/comments/4392868365",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/332#issuecomment-4392868365",
      "issue_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/332",
      "id": 4392868365,
      "node_id": "IC_kwDOSNUxQM8AAAABBdXaDQ",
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
      "created_at": "2026-05-06T23:08:49Z",
      "updated_at": "2026-05-06T23:08:49Z",
      "body": "Codex Review: Didn't find any major issues. Swish!\n\n<details> <summary>ℹ️ About Codex in GitHub</summary>\n<br/>\n\n[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you\n- Open a pull request for review\n- Mark a draft as ready\n- Comment \"@codex review\".\n\nIf Codex has suggestions, it will comment; otherwise it will react with 👍.\n\n\n\n\nCodex can also answer questions or update the PR. Try commenting \"@codex address that feedback\".\n            \n</details>",
      "author_association": "NONE",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/comments/4392868365/reactions",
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
      "id": 25239891717,
      "node_id": "HRDE_lADOSNUxQM8AAAABBeLUN88AAAAF4GovBQ",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25239891717",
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
      "created_at": "2026-05-06T23:11:09Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/332",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/332/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/332/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/332/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/332",
        "id": 4393718839,
        "node_id": "PR_kwDOSNUxQM7Y4u96",
        "number": 332,
        "title": "chore(templates,docs,planner): require explicit run-count in stability-loop task DoD (closes #326)",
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
        "comments": 3,
        "created_at": "2026-05-06T19:05:06Z",
        "updated_at": "2026-05-06T23:11:09Z",
        "closed_at": "2026-05-06T23:11:07Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/332",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/332",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/332.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/332.patch",
          "merged_at": "2026-05-06T23:11:07Z"
        },
        "body": "## Summary\n\nCloses #326. When an NFR specifies \"0 flakes across N consecutive runs\" (or similar countable stability target), the corresponding task must encode N verbatim in both title and DoD. Without this, the loop gets cut short — R-VITEST-001 (adopt-vitest) only captured 5/10 runs before stage handoff.\n\n- `templates/tasks-template.md` — worked stability-loop task example (title + DoD shape, escalation rule for unspecified N).\n- `docs/specorator.md` — Stage 6 stability-loop rule, links to the template example.\n- `.claude/agents/planner.md` — one-line addendum under Quality bar reminding planner to preserve N.\n\n3 files, 16 lines added, no reorderings.\n\n## Test plan\n\n- [x] `npm run check:specs` — exit 0\n- [x] `npm run check:frontmatter` — exit 0\n- [x] `npm run check:links` — exit 0\n- [x] `npm run verify` — exit 0 (19.0s, 317/317 tests)\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/332/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/332/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25239890870,
      "node_id": "CE_lADOSNUxQM8AAAABBeLUN88AAAAF4Gortg",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25239890870",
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
      "created_at": "2026-05-06T23:11:07Z",
      "state_reason": null,
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/332",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/332/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/332/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/332/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/332",
        "id": 4393718839,
        "node_id": "PR_kwDOSNUxQM7Y4u96",
        "number": 332,
        "title": "chore(templates,docs,planner): require explicit run-count in stability-loop task DoD (closes #326)",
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
        "comments": 3,
        "created_at": "2026-05-06T19:05:06Z",
        "updated_at": "2026-05-06T23:11:09Z",
        "closed_at": "2026-05-06T23:11:07Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/332",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/332",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/332.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/332.patch",
          "merged_at": "2026-05-06T23:11:07Z"
        },
        "body": "## Summary\n\nCloses #326. When an NFR specifies \"0 flakes across N consecutive runs\" (or similar countable stability target), the corresponding task must encode N verbatim in both title and DoD. Without this, the loop gets cut short — R-VITEST-001 (adopt-vitest) only captured 5/10 runs before stage handoff.\n\n- `templates/tasks-template.md` — worked stability-loop task example (title + DoD shape, escalation rule for unspecified N).\n- `docs/specorator.md` — Stage 6 stability-loop rule, links to the template example.\n- `.claude/agents/planner.md` — one-line addendum under Quality bar reminding planner to preserve N.\n\n3 files, 16 lines added, no reorderings.\n\n## Test plan\n\n- [x] `npm run check:specs` — exit 0\n- [x] `npm run check:frontmatter` — exit 0\n- [x] `npm run check:links` — exit 0\n- [x] `npm run verify` — exit 0 (19.0s, 317/317 tests)\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/332/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/332/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25239890849,
      "node_id": "ME_lADOSNUxQM8AAAABBeLUN88AAAAF4GoroQ",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25239890849",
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
      "commit_id": "26aa9640a427a0ccda85837aaa772b4937f0c96a",
      "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/26aa9640a427a0ccda85837aaa772b4937f0c96a",
      "created_at": "2026-05-06T23:11:07Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/332",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/332/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/332/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/332/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/332",
        "id": 4393718839,
        "node_id": "PR_kwDOSNUxQM7Y4u96",
        "number": 332,
        "title": "chore(templates,docs,planner): require explicit run-count in stability-loop task DoD (closes #326)",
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
        "comments": 3,
        "created_at": "2026-05-06T19:05:06Z",
        "updated_at": "2026-05-06T23:11:09Z",
        "closed_at": "2026-05-06T23:11:07Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/332",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/332",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/332.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/332.patch",
          "merged_at": "2026-05-06T23:11:07Z"
        },
        "body": "## Summary\n\nCloses #326. When an NFR specifies \"0 flakes across N consecutive runs\" (or similar countable stability target), the corresponding task must encode N verbatim in both title and DoD. Without this, the loop gets cut short — R-VITEST-001 (adopt-vitest) only captured 5/10 runs before stage handoff.\n\n- `templates/tasks-template.md` — worked stability-loop task example (title + DoD shape, escalation rule for unspecified N).\n- `docs/specorator.md` — Stage 6 stability-loop rule, links to the template example.\n- `.claude/agents/planner.md` — one-line addendum under Quality bar reminding planner to preserve N.\n\n3 files, 16 lines added, no reorderings.\n\n## Test plan\n\n- [x] `npm run check:specs` — exit 0\n- [x] `npm run check:frontmatter` — exit 0\n- [x] `npm run check:links` — exit 0\n- [x] `npm run verify` — exit 0 (19.0s, 317/317 tests)\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/332/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/332/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25239838062,
      "node_id": "SE_lADOSNUxQM8AAAABBeLUN88AAAAF4Gldbg",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25239838062",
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
      "created_at": "2026-05-06T23:08:50Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/332",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/332/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/332/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/332/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/332",
        "id": 4393718839,
        "node_id": "PR_kwDOSNUxQM7Y4u96",
        "number": 332,
        "title": "chore(templates,docs,planner): require explicit run-count in stability-loop task DoD (closes #326)",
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
        "comments": 3,
        "created_at": "2026-05-06T19:05:06Z",
        "updated_at": "2026-05-06T23:11:09Z",
        "closed_at": "2026-05-06T23:11:07Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/332",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/332",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/332.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/332.patch",
          "merged_at": "2026-05-06T23:11:07Z"
        },
        "body": "## Summary\n\nCloses #326. When an NFR specifies \"0 flakes across N consecutive runs\" (or similar countable stability target), the corresponding task must encode N verbatim in both title and DoD. Without this, the loop gets cut short — R-VITEST-001 (adopt-vitest) only captured 5/10 runs before stage handoff.\n\n- `templates/tasks-template.md` — worked stability-loop task example (title + DoD shape, escalation rule for unspecified N).\n- `docs/specorator.md` — Stage 6 stability-loop rule, links to the template example.\n- `.claude/agents/planner.md` — one-line addendum under Quality bar reminding planner to preserve N.\n\n3 files, 16 lines added, no reorderings.\n\n## Test plan\n\n- [x] `npm run check:specs` — exit 0\n- [x] `npm run check:frontmatter` — exit 0\n- [x] `npm run check:links` — exit 0\n- [x] `npm run verify` — exit 0 (19.0s, 317/317 tests)\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/332/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/332/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25239838040,
      "node_id": "MEE_lADOSNUxQM8AAAABBeLUN88AAAAF4GldWA",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25239838040",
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
      "created_at": "2026-05-06T23:08:50Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/332",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/332/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/332/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/332/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/332",
        "id": 4393718839,
        "node_id": "PR_kwDOSNUxQM7Y4u96",
        "number": 332,
        "title": "chore(templates,docs,planner): require explicit run-count in stability-loop task DoD (closes #326)",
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
        "comments": 3,
        "created_at": "2026-05-06T19:05:06Z",
        "updated_at": "2026-05-06T23:11:09Z",
        "closed_at": "2026-05-06T23:11:07Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/332",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/332",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/332.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/332.patch",
          "merged_at": "2026-05-06T23:11:07Z"
        },
        "body": "## Summary\n\nCloses #326. When an NFR specifies \"0 flakes across N consecutive runs\" (or similar countable stability target), the corresponding task must encode N verbatim in both title and DoD. Without this, the loop gets cut short — R-VITEST-001 (adopt-vitest) only captured 5/10 runs before stage handoff.\n\n- `templates/tasks-template.md` — worked stability-loop task example (title + DoD shape, escalation rule for unspecified N).\n- `docs/specorator.md` — Stage 6 stability-loop rule, links to the template example.\n- `.claude/agents/planner.md` — one-line addendum under Quality bar reminding planner to preserve N.\n\n3 files, 16 lines added, no reorderings.\n\n## Test plan\n\n- [x] `npm run check:specs` — exit 0\n- [x] `npm run check:frontmatter` — exit 0\n- [x] `npm run check:links` — exit 0\n- [x] `npm run verify` — exit 0 (19.0s, 317/317 tests)\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/332/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/332/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25239816208,
      "node_id": "SE_lADOSNUxQM8AAAABBeLUN88AAAAF4GkIEA",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25239816208",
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
      "created_at": "2026-05-06T23:07:52Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/332",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/332/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/332/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/332/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/332",
        "id": 4393718839,
        "node_id": "PR_kwDOSNUxQM7Y4u96",
        "number": 332,
        "title": "chore(templates,docs,planner): require explicit run-count in stability-loop task DoD (closes #326)",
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
        "comments": 3,
        "created_at": "2026-05-06T19:05:06Z",
        "updated_at": "2026-05-06T23:11:09Z",
        "closed_at": "2026-05-06T23:11:07Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/332",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/332",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/332.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/332.patch",
          "merged_at": "2026-05-06T23:11:07Z"
        },
        "body": "## Summary\n\nCloses #326. When an NFR specifies \"0 flakes across N consecutive runs\" (or similar countable stability target), the corresponding task must encode N verbatim in both title and DoD. Without this, the loop gets cut short — R-VITEST-001 (adopt-vitest) only captured 5/10 runs before stage handoff.\n\n- `templates/tasks-template.md` — worked stability-loop task example (title + DoD shape, escalation rule for unspecified N).\n- `docs/specorator.md` — Stage 6 stability-loop rule, links to the template example.\n- `.claude/agents/planner.md` — one-line addendum under Quality bar reminding planner to preserve N.\n\n3 files, 16 lines added, no reorderings.\n\n## Test plan\n\n- [x] `npm run check:specs` — exit 0\n- [x] `npm run check:frontmatter` — exit 0\n- [x] `npm run check:links` — exit 0\n- [x] `npm run verify` — exit 0 (19.0s, 317/317 tests)\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/332/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/332/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25239816186,
      "node_id": "MEE_lADOSNUxQM8AAAABBeLUN88AAAAF4GkH-g",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25239816186",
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
      "created_at": "2026-05-06T23:07:52Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/332",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/332/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/332/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/332/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/332",
        "id": 4393718839,
        "node_id": "PR_kwDOSNUxQM7Y4u96",
        "number": 332,
        "title": "chore(templates,docs,planner): require explicit run-count in stability-loop task DoD (closes #326)",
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
        "comments": 3,
        "created_at": "2026-05-06T19:05:06Z",
        "updated_at": "2026-05-06T23:11:09Z",
        "closed_at": "2026-05-06T23:11:07Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/332",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/332",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/332.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/332.patch",
          "merged_at": "2026-05-06T23:11:07Z"
        },
        "body": "## Summary\n\nCloses #326. When an NFR specifies \"0 flakes across N consecutive runs\" (or similar countable stability target), the corresponding task must encode N verbatim in both title and DoD. Without this, the loop gets cut short — R-VITEST-001 (adopt-vitest) only captured 5/10 runs before stage handoff.\n\n- `templates/tasks-template.md` — worked stability-loop task example (title + DoD shape, escalation rule for unspecified N).\n- `docs/specorator.md` — Stage 6 stability-loop rule, links to the template example.\n- `.claude/agents/planner.md` — one-line addendum under Quality bar reminding planner to preserve N.\n\n3 files, 16 lines added, no reorderings.\n\n## Test plan\n\n- [x] `npm run check:specs` — exit 0\n- [x] `npm run check:frontmatter` — exit 0\n- [x] `npm run check:links` — exit 0\n- [x] `npm run verify` — exit 0 (19.0s, 317/317 tests)\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/332/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/332/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25239813114,
      "node_id": "REFE_lADOSNUxQM8AAAABBeLUN88AAAAF4Gj7-g",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25239813114",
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
      "commit_id": "73939c1fe55436039d3a01a259c6cb341595c68d",
      "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/73939c1fe55436039d3a01a259c6cb341595c68d",
      "created_at": "2026-05-06T23:07:44Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/332",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/332/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/332/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/332/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/332",
        "id": 4393718839,
        "node_id": "PR_kwDOSNUxQM7Y4u96",
        "number": 332,
        "title": "chore(templates,docs,planner): require explicit run-count in stability-loop task DoD (closes #326)",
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
        "comments": 3,
        "created_at": "2026-05-06T19:05:06Z",
        "updated_at": "2026-05-06T23:11:09Z",
        "closed_at": "2026-05-06T23:11:07Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/332",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/332",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/332.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/332.patch",
          "merged_at": "2026-05-06T23:11:07Z"
        },
        "body": "## Summary\n\nCloses #326. When an NFR specifies \"0 flakes across N consecutive runs\" (or similar countable stability target), the corresponding task must encode N verbatim in both title and DoD. Without this, the loop gets cut short — R-VITEST-001 (adopt-vitest) only captured 5/10 runs before stage handoff.\n\n- `templates/tasks-template.md` — worked stability-loop task example (title + DoD shape, escalation rule for unspecified N).\n- `docs/specorator.md` — Stage 6 stability-loop rule, links to the template example.\n- `.claude/agents/planner.md` — one-line addendum under Quality bar reminding planner to preserve N.\n\n3 files, 16 lines added, no reorderings.\n\n## Test plan\n\n- [x] `npm run check:specs` — exit 0\n- [x] `npm run check:frontmatter` — exit 0\n- [x] `npm run check:links` — exit 0\n- [x] `npm run verify` — exit 0 (19.0s, 317/317 tests)\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/332/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/332/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25237796523,
      "node_id": "SE_lADOSNUxQM8AAAABBeLUN88AAAAF4Eo2qw",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25237796523",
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
      "created_at": "2026-05-06T21:57:03Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/332",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/332/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/332/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/332/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/332",
        "id": 4393718839,
        "node_id": "PR_kwDOSNUxQM7Y4u96",
        "number": 332,
        "title": "chore(templates,docs,planner): require explicit run-count in stability-loop task DoD (closes #326)",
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
        "comments": 3,
        "created_at": "2026-05-06T19:05:06Z",
        "updated_at": "2026-05-06T23:11:09Z",
        "closed_at": "2026-05-06T23:11:07Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/332",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/332",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/332.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/332.patch",
          "merged_at": "2026-05-06T23:11:07Z"
        },
        "body": "## Summary\n\nCloses #326. When an NFR specifies \"0 flakes across N consecutive runs\" (or similar countable stability target), the corresponding task must encode N verbatim in both title and DoD. Without this, the loop gets cut short — R-VITEST-001 (adopt-vitest) only captured 5/10 runs before stage handoff.\n\n- `templates/tasks-template.md` — worked stability-loop task example (title + DoD shape, escalation rule for unspecified N).\n- `docs/specorator.md` — Stage 6 stability-loop rule, links to the template example.\n- `.claude/agents/planner.md` — one-line addendum under Quality bar reminding planner to preserve N.\n\n3 files, 16 lines added, no reorderings.\n\n## Test plan\n\n- [x] `npm run check:specs` — exit 0\n- [x] `npm run check:frontmatter` — exit 0\n- [x] `npm run check:links` — exit 0\n- [x] `npm run verify` — exit 0 (19.0s, 317/317 tests)\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/332/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/332/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25237796494,
      "node_id": "MEE_lADOSNUxQM8AAAABBeLUN88AAAAF4Eo2jg",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25237796494",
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
      "created_at": "2026-05-06T21:57:03Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/332",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/332/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/332/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/332/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/332",
        "id": 4393718839,
        "node_id": "PR_kwDOSNUxQM7Y4u96",
        "number": 332,
        "title": "chore(templates,docs,planner): require explicit run-count in stability-loop task DoD (closes #326)",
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
        "comments": 3,
        "created_at": "2026-05-06T19:05:06Z",
        "updated_at": "2026-05-06T23:11:09Z",
        "closed_at": "2026-05-06T23:11:07Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/332",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/332",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/332.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/332.patch",
          "merged_at": "2026-05-06T23:11:07Z"
        },
        "body": "## Summary\n\nCloses #326. When an NFR specifies \"0 flakes across N consecutive runs\" (or similar countable stability target), the corresponding task must encode N verbatim in both title and DoD. Without this, the loop gets cut short — R-VITEST-001 (adopt-vitest) only captured 5/10 runs before stage handoff.\n\n- `templates/tasks-template.md` — worked stability-loop task example (title + DoD shape, escalation rule for unspecified N).\n- `docs/specorator.md` — Stage 6 stability-loop rule, links to the template example.\n- `.claude/agents/planner.md` — one-line addendum under Quality bar reminding planner to preserve N.\n\n3 files, 16 lines added, no reorderings.\n\n## Test plan\n\n- [x] `npm run check:specs` — exit 0\n- [x] `npm run check:frontmatter` — exit 0\n- [x] `npm run check:links` — exit 0\n- [x] `npm run verify` — exit 0 (19.0s, 317/317 tests)\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/332/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/332/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    }
  ],
  "reviews": [
    {
      "id": 4238732729,
      "node_id": "PRR_kwDOSNUxQM78pe25",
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
      "body": "\n### 💡 Codex Review\n\nHere are some automated review suggestions for this pull request.\n\n**Reviewed commit:** `dc866352ae`\n    \n\n<details> <summary>ℹ️ About Codex in GitHub</summary>\n<br/>\n\n[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you\n- Open a pull request for review\n- Mark a draft as ready\n- Comment \"@codex review\".\n\nIf Codex has suggestions, it will comment; otherwise it will react with 👍.\n\n\n\n\nCodex can also answer questions or update the PR. Try commenting \"@codex address that feedback\".\n            \n</details>",
      "state": "COMMENTED",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/332#pullrequestreview-4238732729",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/332",
      "author_association": "NONE",
      "_links": {
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/332#pullrequestreview-4238732729"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/332"
        }
      },
      "submitted_at": "2026-05-06T19:06:31Z",
      "commit_id": "dc866352ae31964d2322dc6be046634b66255a18"
    },
    {
      "id": 4239864990,
      "node_id": "PRR_kwDOSNUxQM78tzSe",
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
      "body": "\n### 💡 Codex Review\n\nHere are some automated review suggestions for this pull request.\n\n**Reviewed commit:** `60e723de17`\n    \n\n<details> <summary>ℹ️ About Codex in GitHub</summary>\n<br/>\n\n[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you\n- Open a pull request for review\n- Mark a draft as ready\n- Comment \"@codex review\".\n\nIf Codex has suggestions, it will comment; otherwise it will react with 👍.\n\n\n\n\nCodex can also answer questions or update the PR. Try commenting \"@codex address that feedback\".\n            \n</details>",
      "state": "COMMENTED",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/332#pullrequestreview-4239864990",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/332",
      "author_association": "NONE",
      "_links": {
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/332#pullrequestreview-4239864990"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/332"
        }
      },
      "submitted_at": "2026-05-06T21:58:11Z",
      "commit_id": "60e723de171c6f64f023d479c82d8011825c4121"
    }
  ],
  "reviewComments": [
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3196811090",
      "pull_request_review_id": 4238732729,
      "id": 3196811090,
      "node_id": "PRRC_kwDOSNUxQM6-i3dS",
      "diff_hunk": "@@ -65,6 +65,20 @@ Each task ≤ ~½ day, has a stable ID, references ≥ 1 requirement, and has a\n   - [ ] Lint + type checks green.\n   - [ ] Implementation log entry added.\n \n+### T-<AREA>-NNN 🧪 — Stability loop — N runs of `<command>`\n+\n+> **Worked example: stability-loop NFR.** When an NFR specifies \"0 flakes across N consecutive runs\" (or similar countable stability target), generate a 1:1 task that encodes N verbatim in both the title and the Definition of Done. N comes from the originating NFR; if N is unspecified, the task is invalid — escalate to `/spec:clarify` rather than guess. The loop is what is being measured; under-running it (e.g. 5/10) is a defect, not a partial pass.\n+\n+- **Description:** Run `<command>` N consecutive times to exercise NFR-<AREA>-NNN's flake-free target.\n+- **Satisfies:** NFR-<AREA>-NNN\n+- **Owner:** qa\n+- **Depends on:** <implementation task that closes the requirement>\n+- **Estimate:** S\n+- **Definition of done:**\n+  - [ ] `for i in $(seq 1 N); do <command>; done` exits 0 on every iteration (no early exit, no skipped runs).",
      "path": "templates/tasks-template.md",
      "commit_id": "60e723de171c6f64f023d479c82d8011825c4121",
      "original_commit_id": "dc866352ae31964d2322dc6be046634b66255a18",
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
      "body": "**<sub><sub>![P1 Badge](https://img.shields.io/badge/P1-orange?style=flat)</sub></sub>  Make stability loop fail on any iteration failure**\n\nThe DoD command here can report success even when a run flakes: in Bash, a `for` loop returns the status of the **last** iteration, so if iteration 2 fails and iteration N succeeds, `for i in $(seq 1 N); do <command>; done` still exits 0. That allows a task to be marked done despite violating the \"0 flakes across N runs\" NFR, which is exactly the failure mode this change is trying to prevent.\n\nUseful? React with 👍 / 👎.",
      "created_at": "2026-05-06T19:06:31Z",
      "updated_at": "2026-05-06T19:06:31Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/332#discussion_r3196811090",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/332",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3196811090"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/332#discussion_r3196811090"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/332"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3196811090/reactions",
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
      "original_line": 78,
      "side": "RIGHT",
      "author_association": "NONE",
      "original_position": 14,
      "position": 1,
      "subject_type": "line"
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3197753547",
      "pull_request_review_id": 4239864990,
      "id": 3197753547,
      "node_id": "PRRC_kwDOSNUxQM6-mdjL",
      "diff_hunk": "@@ -65,6 +65,20 @@ Each task ≤ ~½ day, has a stable ID, references ≥ 1 requirement, and has a\n   - [ ] Lint + type checks green.\n   - [ ] Implementation log entry added.\n \n+### T-<AREA>-NNN 🧪 — Stability loop — N runs of `<command>`\n+\n+> **Worked example: stability-loop NFR.** When an NFR specifies \"0 flakes across N consecutive runs\" (or similar countable stability target), generate a 1:1 task that encodes N verbatim in both the title and the Definition of Done. N comes from the originating NFR; if N is unspecified, the task is invalid — escalate to `/spec:clarify` rather than guess. The loop is what is being measured; under-running it (e.g. 5/10) is a defect, not a partial pass.\n+\n+- **Description:** Run `<command>` N consecutive times to exercise NFR-<AREA>-NNN's flake-free target.\n+- **Satisfies:** NFR-<AREA>-NNN\n+- **Owner:** qa\n+- **Depends on:** <implementation task that closes the requirement>\n+- **Estimate:** S\n+- **Definition of done:**\n+  - [ ] `for i in $(seq 1 N); do <command>; done` exits 0 on every iteration (no early exit, no skipped runs).",
      "path": "templates/tasks-template.md",
      "commit_id": "60e723de171c6f64f023d479c82d8011825c4121",
      "original_commit_id": "60e723de171c6f64f023d479c82d8011825c4121",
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
      "body": "**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Fail stability loop when any iteration fails**\n\nThe DoD command can report success even when earlier iterations fail, which undermines the new anti-flake requirement. In Bash, a `for` loop returns the status of the **last** command executed (`help for`: “Returns the status of the last command executed”), so `for i in $(seq 1 N); do <command>; done` exits 0 if the final run passes after an earlier failure. In a flake scenario (e.g., run 3 fails, run 10 passes), this would incorrectly allow the task to be marked done.\n\nUseful? React with 👍 / 👎.",
      "created_at": "2026-05-06T21:58:11Z",
      "updated_at": "2026-05-06T21:58:11Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/332#discussion_r3197753547",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/332",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3197753547"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/332#discussion_r3197753547"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/332"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3197753547/reactions",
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
      "original_line": 78,
      "side": "RIGHT",
      "author_association": "NONE",
      "original_position": 14,
      "position": 1,
      "subject_type": "line"
    }
  ]
}
```

</details>
