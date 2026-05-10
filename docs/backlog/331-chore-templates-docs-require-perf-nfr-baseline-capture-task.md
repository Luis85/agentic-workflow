---
number: 331
kind: pull-request
type: pull-request
type_locked: false
title: "chore(templates,docs): require perf-NFR baseline-capture task before impl (closes #325)"
aliases:
  - "chore(templates,docs): require perf-NFR baseline-capture task before impl (closes #325)"
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/331
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-05-06T19:01:55Z
updated_at: 2026-05-06T23:14:54Z
closed_at: 2026-05-06T23:14:53Z
comments_count: 3
events_count: 10
locked: false
feature_slug: null
stage: null
roadmap_status: cancelled
draft: false
merged: true
merged_at: 2026-05-06T23:14:53Z
merge_commit_sha: e714929ab3dab40374c52e6d1b230d7d28106ec8
base_ref: develop
head_ref: chore/issue-325-perf-baseline
review_count: 3
review_comments_count: 3
commit_count: 6
changed_files: 3
additions: 6
deletions: 0
tags:
  - kind/pull-request
  - type/pull-request
  - status/cancelled
---

# chore(templates,docs): require perf-NFR baseline-capture task before impl (closes #325)

Source: https://github.com/Luis85/agentic-workflow/pull/331

## Body

## Summary

Closes #325. When an NFR target is relative to "current performance" (≤ baseline + X%), the planner must sequence a baseline-capture task on the integration branch BEFORE implementation tasks. Codifies the rule across PRD/tasks templates and Stage 6/8 docs so the gap that produced R-VITEST-003 (adopt-vitest) doesn't recur.

- `templates/prd-template.md` — NFR section gains a "Baseline-relative targets" callout.
- `templates/tasks-template.md` — task-list intro gains a "Baseline-capture before implementation" callout.
- `docs/specorator.md` — §3.6 (Tasks) and §3.8 (Testing) each get a baseline-capture rule citing R-VITEST-003.

No new `baseline.md` template — `test-plan.md` is the canonical sink.

## Test plan

- [x] `npm run check:specs` — exit 0
- [x] `npm run check:frontmatter` — exit 0
- [x] `npm run check:links` — exit 0
- [x] `npm run verify` — exit 0

🤖 Generated with [Claude Code](https://claude.com/claude-code)

## Comments

### Comment 4392492649

- Author: Luis85
- Created: 2026-05-06T21:56:59Z
- Updated: 2026-05-06T21:56:59Z
- URL: https://github.com/Luis85/agentic-workflow/pull/331#issuecomment-4392492649

@codex review

### Comment 4392864433

- Author: Luis85
- Created: 2026-05-06T23:07:50Z
- Updated: 2026-05-06T23:07:50Z
- URL: https://github.com/Luis85/agentic-workflow/pull/331#issuecomment-4392864433

@codex review — addressed P2 findings: dropped `baseline.md` alternative; `test-plan.md` is now the canonical baseline sink, matching docs/specorator.md §§3.6 and 3.8.

### Comment 4392869719

- Author: chatgpt-codex-connector[bot]
- Created: 2026-05-06T23:09:08Z
- Updated: 2026-05-06T23:09:08Z
- URL: https://github.com/Luis85/agentic-workflow/pull/331#issuecomment-4392869719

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
    "id": 25239978638,
    "node_id": "HRDE_lADOSNUxQM8AAAABBeKX7M8AAAAF4GuCjg",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25239978638",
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
    "created_at": "2026-05-06T23:14:54Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/331",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/331/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/331/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/331/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/331",
      "id": 4393703404,
      "node_id": "PR_kwDOSNUxQM7Y4rzy",
      "number": 331,
      "title": "chore(templates,docs): require perf-NFR baseline-capture task before impl (closes #325)",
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
      "created_at": "2026-05-06T19:01:55Z",
      "updated_at": "2026-05-06T23:14:54Z",
      "closed_at": "2026-05-06T23:14:53Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/331",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/331",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/331.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/331.patch",
        "merged_at": "2026-05-06T23:14:53Z"
      },
      "body": "## Summary\n\nCloses #325. When an NFR target is relative to \"current performance\" (≤ baseline + X%), the planner must sequence a baseline-capture task on the integration branch BEFORE implementation tasks. Codifies the rule across PRD/tasks templates and Stage 6/8 docs so the gap that produced R-VITEST-003 (adopt-vitest) doesn't recur.\n\n- `templates/prd-template.md` — NFR section gains a \"Baseline-relative targets\" callout.\n- `templates/tasks-template.md` — task-list intro gains a \"Baseline-capture before implementation\" callout.\n- `docs/specorator.md` — §3.6 (Tasks) and §3.8 (Testing) each get a baseline-capture rule citing R-VITEST-003.\n\nNo new `baseline.md` template — `test-plan.md` is the canonical sink.\n\n## Test plan\n\n- [x] `npm run check:specs` — exit 0\n- [x] `npm run check:frontmatter` — exit 0\n- [x] `npm run check:links` — exit 0\n- [x] `npm run verify` — exit 0\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/331/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/331/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25239977989,
    "node_id": "CE_lADOSNUxQM8AAAABBeKX7M8AAAAF4GuABQ",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25239977989",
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
    "created_at": "2026-05-06T23:14:53Z",
    "state_reason": null,
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/331",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/331/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/331/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/331/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/331",
      "id": 4393703404,
      "node_id": "PR_kwDOSNUxQM7Y4rzy",
      "number": 331,
      "title": "chore(templates,docs): require perf-NFR baseline-capture task before impl (closes #325)",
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
      "created_at": "2026-05-06T19:01:55Z",
      "updated_at": "2026-05-06T23:14:54Z",
      "closed_at": "2026-05-06T23:14:53Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/331",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/331",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/331.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/331.patch",
        "merged_at": "2026-05-06T23:14:53Z"
      },
      "body": "## Summary\n\nCloses #325. When an NFR target is relative to \"current performance\" (≤ baseline + X%), the planner must sequence a baseline-capture task on the integration branch BEFORE implementation tasks. Codifies the rule across PRD/tasks templates and Stage 6/8 docs so the gap that produced R-VITEST-003 (adopt-vitest) doesn't recur.\n\n- `templates/prd-template.md` — NFR section gains a \"Baseline-relative targets\" callout.\n- `templates/tasks-template.md` — task-list intro gains a \"Baseline-capture before implementation\" callout.\n- `docs/specorator.md` — §3.6 (Tasks) and §3.8 (Testing) each get a baseline-capture rule citing R-VITEST-003.\n\nNo new `baseline.md` template — `test-plan.md` is the canonical sink.\n\n## Test plan\n\n- [x] `npm run check:specs` — exit 0\n- [x] `npm run check:frontmatter` — exit 0\n- [x] `npm run check:links` — exit 0\n- [x] `npm run verify` — exit 0\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/331/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/331/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25239977957,
    "node_id": "ME_lADOSNUxQM8AAAABBeKX7M8AAAAF4Gt_5Q",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25239977957",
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
    "commit_id": "e714929ab3dab40374c52e6d1b230d7d28106ec8",
    "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/e714929ab3dab40374c52e6d1b230d7d28106ec8",
    "created_at": "2026-05-06T23:14:53Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/331",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/331/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/331/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/331/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/331",
      "id": 4393703404,
      "node_id": "PR_kwDOSNUxQM7Y4rzy",
      "number": 331,
      "title": "chore(templates,docs): require perf-NFR baseline-capture task before impl (closes #325)",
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
      "created_at": "2026-05-06T19:01:55Z",
      "updated_at": "2026-05-06T23:14:54Z",
      "closed_at": "2026-05-06T23:14:53Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/331",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/331",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/331.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/331.patch",
        "merged_at": "2026-05-06T23:14:53Z"
      },
      "body": "## Summary\n\nCloses #325. When an NFR target is relative to \"current performance\" (≤ baseline + X%), the planner must sequence a baseline-capture task on the integration branch BEFORE implementation tasks. Codifies the rule across PRD/tasks templates and Stage 6/8 docs so the gap that produced R-VITEST-003 (adopt-vitest) doesn't recur.\n\n- `templates/prd-template.md` — NFR section gains a \"Baseline-relative targets\" callout.\n- `templates/tasks-template.md` — task-list intro gains a \"Baseline-capture before implementation\" callout.\n- `docs/specorator.md` — §3.6 (Tasks) and §3.8 (Testing) each get a baseline-capture rule citing R-VITEST-003.\n\nNo new `baseline.md` template — `test-plan.md` is the canonical sink.\n\n## Test plan\n\n- [x] `npm run check:specs` — exit 0\n- [x] `npm run check:frontmatter` — exit 0\n- [x] `npm run check:links` — exit 0\n- [x] `npm run verify` — exit 0\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/331/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/331/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25239845493,
    "node_id": "SE_lADOSNUxQM8AAAABBeKX7M8AAAAF4Gl6dQ",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25239845493",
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
    "created_at": "2026-05-06T23:09:09Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/331",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/331/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/331/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/331/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/331",
      "id": 4393703404,
      "node_id": "PR_kwDOSNUxQM7Y4rzy",
      "number": 331,
      "title": "chore(templates,docs): require perf-NFR baseline-capture task before impl (closes #325)",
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
      "created_at": "2026-05-06T19:01:55Z",
      "updated_at": "2026-05-06T23:14:54Z",
      "closed_at": "2026-05-06T23:14:53Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/331",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/331",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/331.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/331.patch",
        "merged_at": "2026-05-06T23:14:53Z"
      },
      "body": "## Summary\n\nCloses #325. When an NFR target is relative to \"current performance\" (≤ baseline + X%), the planner must sequence a baseline-capture task on the integration branch BEFORE implementation tasks. Codifies the rule across PRD/tasks templates and Stage 6/8 docs so the gap that produced R-VITEST-003 (adopt-vitest) doesn't recur.\n\n- `templates/prd-template.md` — NFR section gains a \"Baseline-relative targets\" callout.\n- `templates/tasks-template.md` — task-list intro gains a \"Baseline-capture before implementation\" callout.\n- `docs/specorator.md` — §3.6 (Tasks) and §3.8 (Testing) each get a baseline-capture rule citing R-VITEST-003.\n\nNo new `baseline.md` template — `test-plan.md` is the canonical sink.\n\n## Test plan\n\n- [x] `npm run check:specs` — exit 0\n- [x] `npm run check:frontmatter` — exit 0\n- [x] `npm run check:links` — exit 0\n- [x] `npm run verify` — exit 0\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/331/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/331/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25239845429,
    "node_id": "MEE_lADOSNUxQM8AAAABBeKX7M8AAAAF4Gl6NQ",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25239845429",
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
    "created_at": "2026-05-06T23:09:09Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/331",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/331/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/331/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/331/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/331",
      "id": 4393703404,
      "node_id": "PR_kwDOSNUxQM7Y4rzy",
      "number": 331,
      "title": "chore(templates,docs): require perf-NFR baseline-capture task before impl (closes #325)",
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
      "created_at": "2026-05-06T19:01:55Z",
      "updated_at": "2026-05-06T23:14:54Z",
      "closed_at": "2026-05-06T23:14:53Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/331",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/331",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/331.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/331.patch",
        "merged_at": "2026-05-06T23:14:53Z"
      },
      "body": "## Summary\n\nCloses #325. When an NFR target is relative to \"current performance\" (≤ baseline + X%), the planner must sequence a baseline-capture task on the integration branch BEFORE implementation tasks. Codifies the rule across PRD/tasks templates and Stage 6/8 docs so the gap that produced R-VITEST-003 (adopt-vitest) doesn't recur.\n\n- `templates/prd-template.md` — NFR section gains a \"Baseline-relative targets\" callout.\n- `templates/tasks-template.md` — task-list intro gains a \"Baseline-capture before implementation\" callout.\n- `docs/specorator.md` — §3.6 (Tasks) and §3.8 (Testing) each get a baseline-capture rule citing R-VITEST-003.\n\nNo new `baseline.md` template — `test-plan.md` is the canonical sink.\n\n## Test plan\n\n- [x] `npm run check:specs` — exit 0\n- [x] `npm run check:frontmatter` — exit 0\n- [x] `npm run check:links` — exit 0\n- [x] `npm run verify` — exit 0\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/331/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/331/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25239816069,
    "node_id": "SE_lADOSNUxQM8AAAABBeKX7M8AAAAF4GkHhQ",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25239816069",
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
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/331",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/331/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/331/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/331/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/331",
      "id": 4393703404,
      "node_id": "PR_kwDOSNUxQM7Y4rzy",
      "number": 331,
      "title": "chore(templates,docs): require perf-NFR baseline-capture task before impl (closes #325)",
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
      "created_at": "2026-05-06T19:01:55Z",
      "updated_at": "2026-05-06T23:14:54Z",
      "closed_at": "2026-05-06T23:14:53Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/331",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/331",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/331.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/331.patch",
        "merged_at": "2026-05-06T23:14:53Z"
      },
      "body": "## Summary\n\nCloses #325. When an NFR target is relative to \"current performance\" (≤ baseline + X%), the planner must sequence a baseline-capture task on the integration branch BEFORE implementation tasks. Codifies the rule across PRD/tasks templates and Stage 6/8 docs so the gap that produced R-VITEST-003 (adopt-vitest) doesn't recur.\n\n- `templates/prd-template.md` — NFR section gains a \"Baseline-relative targets\" callout.\n- `templates/tasks-template.md` — task-list intro gains a \"Baseline-capture before implementation\" callout.\n- `docs/specorator.md` — §3.6 (Tasks) and §3.8 (Testing) each get a baseline-capture rule citing R-VITEST-003.\n\nNo new `baseline.md` template — `test-plan.md` is the canonical sink.\n\n## Test plan\n\n- [x] `npm run check:specs` — exit 0\n- [x] `npm run check:frontmatter` — exit 0\n- [x] `npm run check:links` — exit 0\n- [x] `npm run verify` — exit 0\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/331/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/331/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25239816049,
    "node_id": "MEE_lADOSNUxQM8AAAABBeKX7M8AAAAF4GkHcQ",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25239816049",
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
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/331",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/331/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/331/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/331/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/331",
      "id": 4393703404,
      "node_id": "PR_kwDOSNUxQM7Y4rzy",
      "number": 331,
      "title": "chore(templates,docs): require perf-NFR baseline-capture task before impl (closes #325)",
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
      "created_at": "2026-05-06T19:01:55Z",
      "updated_at": "2026-05-06T23:14:54Z",
      "closed_at": "2026-05-06T23:14:53Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/331",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/331",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/331.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/331.patch",
        "merged_at": "2026-05-06T23:14:53Z"
      },
      "body": "## Summary\n\nCloses #325. When an NFR target is relative to \"current performance\" (≤ baseline + X%), the planner must sequence a baseline-capture task on the integration branch BEFORE implementation tasks. Codifies the rule across PRD/tasks templates and Stage 6/8 docs so the gap that produced R-VITEST-003 (adopt-vitest) doesn't recur.\n\n- `templates/prd-template.md` — NFR section gains a \"Baseline-relative targets\" callout.\n- `templates/tasks-template.md` — task-list intro gains a \"Baseline-capture before implementation\" callout.\n- `docs/specorator.md` — §3.6 (Tasks) and §3.8 (Testing) each get a baseline-capture rule citing R-VITEST-003.\n\nNo new `baseline.md` template — `test-plan.md` is the canonical sink.\n\n## Test plan\n\n- [x] `npm run check:specs` — exit 0\n- [x] `npm run check:frontmatter` — exit 0\n- [x] `npm run check:links` — exit 0\n- [x] `npm run verify` — exit 0\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/331/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/331/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25239793337,
    "node_id": "REFE_lADOSNUxQM8AAAABBeKX7M8AAAAF4GiuuQ",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25239793337",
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
    "commit_id": "7140d877dedeb3445ce4e1cb4d20f2592e869ee9",
    "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/7140d877dedeb3445ce4e1cb4d20f2592e869ee9",
    "created_at": "2026-05-06T23:06:49Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/331",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/331/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/331/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/331/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/331",
      "id": 4393703404,
      "node_id": "PR_kwDOSNUxQM7Y4rzy",
      "number": 331,
      "title": "chore(templates,docs): require perf-NFR baseline-capture task before impl (closes #325)",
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
      "created_at": "2026-05-06T19:01:55Z",
      "updated_at": "2026-05-06T23:14:54Z",
      "closed_at": "2026-05-06T23:14:53Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/331",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/331",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/331.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/331.patch",
        "merged_at": "2026-05-06T23:14:53Z"
      },
      "body": "## Summary\n\nCloses #325. When an NFR target is relative to \"current performance\" (≤ baseline + X%), the planner must sequence a baseline-capture task on the integration branch BEFORE implementation tasks. Codifies the rule across PRD/tasks templates and Stage 6/8 docs so the gap that produced R-VITEST-003 (adopt-vitest) doesn't recur.\n\n- `templates/prd-template.md` — NFR section gains a \"Baseline-relative targets\" callout.\n- `templates/tasks-template.md` — task-list intro gains a \"Baseline-capture before implementation\" callout.\n- `docs/specorator.md` — §3.6 (Tasks) and §3.8 (Testing) each get a baseline-capture rule citing R-VITEST-003.\n\nNo new `baseline.md` template — `test-plan.md` is the canonical sink.\n\n## Test plan\n\n- [x] `npm run check:specs` — exit 0\n- [x] `npm run check:frontmatter` — exit 0\n- [x] `npm run check:links` — exit 0\n- [x] `npm run verify` — exit 0\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/331/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/331/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25237794997,
    "node_id": "SE_lADOSNUxQM8AAAABBeKX7M8AAAAF4EowtQ",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25237794997",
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
    "created_at": "2026-05-06T21:57:01Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/331",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/331/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/331/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/331/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/331",
      "id": 4393703404,
      "node_id": "PR_kwDOSNUxQM7Y4rzy",
      "number": 331,
      "title": "chore(templates,docs): require perf-NFR baseline-capture task before impl (closes #325)",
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
      "created_at": "2026-05-06T19:01:55Z",
      "updated_at": "2026-05-06T23:14:54Z",
      "closed_at": "2026-05-06T23:14:53Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/331",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/331",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/331.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/331.patch",
        "merged_at": "2026-05-06T23:14:53Z"
      },
      "body": "## Summary\n\nCloses #325. When an NFR target is relative to \"current performance\" (≤ baseline + X%), the planner must sequence a baseline-capture task on the integration branch BEFORE implementation tasks. Codifies the rule across PRD/tasks templates and Stage 6/8 docs so the gap that produced R-VITEST-003 (adopt-vitest) doesn't recur.\n\n- `templates/prd-template.md` — NFR section gains a \"Baseline-relative targets\" callout.\n- `templates/tasks-template.md` — task-list intro gains a \"Baseline-capture before implementation\" callout.\n- `docs/specorator.md` — §3.6 (Tasks) and §3.8 (Testing) each get a baseline-capture rule citing R-VITEST-003.\n\nNo new `baseline.md` template — `test-plan.md` is the canonical sink.\n\n## Test plan\n\n- [x] `npm run check:specs` — exit 0\n- [x] `npm run check:frontmatter` — exit 0\n- [x] `npm run check:links` — exit 0\n- [x] `npm run verify` — exit 0\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/331/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/331/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25237794960,
    "node_id": "MEE_lADOSNUxQM8AAAABBeKX7M8AAAAF4EowkA",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25237794960",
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
    "created_at": "2026-05-06T21:57:00Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/331",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/331/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/331/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/331/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/331",
      "id": 4393703404,
      "node_id": "PR_kwDOSNUxQM7Y4rzy",
      "number": 331,
      "title": "chore(templates,docs): require perf-NFR baseline-capture task before impl (closes #325)",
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
      "created_at": "2026-05-06T19:01:55Z",
      "updated_at": "2026-05-06T23:14:54Z",
      "closed_at": "2026-05-06T23:14:53Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/331",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/331",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/331.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/331.patch",
        "merged_at": "2026-05-06T23:14:53Z"
      },
      "body": "## Summary\n\nCloses #325. When an NFR target is relative to \"current performance\" (≤ baseline + X%), the planner must sequence a baseline-capture task on the integration branch BEFORE implementation tasks. Codifies the rule across PRD/tasks templates and Stage 6/8 docs so the gap that produced R-VITEST-003 (adopt-vitest) doesn't recur.\n\n- `templates/prd-template.md` — NFR section gains a \"Baseline-relative targets\" callout.\n- `templates/tasks-template.md` — task-list intro gains a \"Baseline-capture before implementation\" callout.\n- `docs/specorator.md` — §3.6 (Tasks) and §3.8 (Testing) each get a baseline-capture rule citing R-VITEST-003.\n\nNo new `baseline.md` template — `test-plan.md` is the canonical sink.\n\n## Test plan\n\n- [x] `npm run check:specs` — exit 0\n- [x] `npm run check:frontmatter` — exit 0\n- [x] `npm run check:links` — exit 0\n- [x] `npm run verify` — exit 0\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/331/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/331/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  }
]
```

## Reviews

### Review 4238718165

- Author: chatgpt-codex-connector[bot]
- State: COMMENTED
- Commit: de83149dbb5cd73cdfceffdb7fe4f6b7e930f610
- Submitted: 2026-05-06T19:03:32Z
- URL: https://github.com/Luis85/agentic-workflow/pull/331#pullrequestreview-4238718165


### 💡 Codex Review

Here are some automated review suggestions for this pull request.

**Reviewed commit:** `de83149dbb`
    

<details> <summary>ℹ️ About Codex in GitHub</summary>
<br/>

[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you
- Open a pull request for review
- Mark a draft as ready
- Comment "@codex review".

If Codex has suggestions, it will comment; otherwise it will react with 👍.




Codex can also answer questions or update the PR. Try commenting "@codex address that feedback".
            
</details>

### Review 4239068332

- Author: chatgpt-codex-connector[bot]
- State: COMMENTED
- Commit: 0460cd648a768b44019273b28037e8ce117c4be1
- Submitted: 2026-05-06T19:56:43Z
- URL: https://github.com/Luis85/agentic-workflow/pull/331#pullrequestreview-4239068332


### 💡 Codex Review

Here are some automated review suggestions for this pull request.

**Reviewed commit:** `0460cd648a`
    

<details> <summary>ℹ️ About Codex in GitHub</summary>
<br/>

[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you
- Open a pull request for review
- Mark a draft as ready
- Comment "@codex review".

If Codex has suggestions, it will comment; otherwise it will react with 👍.




Codex can also answer questions or update the PR. Try commenting "@codex address that feedback".
            
</details>

### Review 4239865033

- Author: chatgpt-codex-connector[bot]
- State: COMMENTED
- Commit: 0460cd648a768b44019273b28037e8ce117c4be1
- Submitted: 2026-05-06T21:58:11Z
- URL: https://github.com/Luis85/agentic-workflow/pull/331#pullrequestreview-4239865033


### 💡 Codex Review

Here are some automated review suggestions for this pull request.

**Reviewed commit:** `0460cd648a`
    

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

### Review Comment 3196795917

- Author: chatgpt-codex-connector[bot]
- Path: templates/tasks-template.md
- Line: 34
- Commit: 0460cd648a768b44019273b28037e8ce117c4be1
- Created: 2026-05-06T19:03:32Z
- Updated: 2026-05-06T19:03:32Z
- URL: https://github.com/Luis85/agentic-workflow/pull/331#discussion_r3196795917

```diff
@@ -31,6 +31,8 @@ Each task ≤ ~½ day, has a stable ID, references ≥ 1 requirement, and has a
 
 ## Task list
 
+> **Baseline-capture before implementation:** If any NFR references a "current performance" baseline, sequence a baseline-capture task on the integration branch BEFORE implementation tasks. Record the captured number in `test-plan.md` (or a sibling `baseline.md`). Without this, the baseline becomes irrecoverable post-migration.
```

**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Require test-plan.md as the only baseline storage location**

This new guidance allows recording the captured baseline in a sibling `baseline.md`, but the workflow rules added in `docs/specorator.md` §§3.6 and 3.8 now require the baseline to already exist in `test-plan.md` before testing. If planners follow this template literally and store the value only in `baseline.md`, QA/test handoff can fail the Stage 8 gate (or require manual reconciliation) because the canonical artifact check is looking in `test-plan.md`.

Useful? React with 👍 / 👎.

### Review Comment 3197094234

- Author: chatgpt-codex-connector[bot]
- Path: templates/tasks-template.md
- Line: 34
- Commit: 0460cd648a768b44019273b28037e8ce117c4be1
- Created: 2026-05-06T19:56:43Z
- Updated: 2026-05-06T19:56:43Z
- URL: https://github.com/Luis85/agentic-workflow/pull/331#discussion_r3197094234

```diff
@@ -31,6 +31,8 @@ Each task ≤ ~½ day, has a stable ID, references ≥ 1 requirement, and has a
 
 ## Task list
 
+> **Baseline-capture before implementation:** If any NFR references a "current performance" baseline, sequence a baseline-capture task on the integration branch BEFORE implementation tasks. Record the captured number in `test-plan.md` (or a sibling `baseline.md`). Without this, the baseline becomes irrecoverable post-migration.
```

**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Remove `baseline.md` as an allowed baseline sink**

This guidance now conflicts with the Stage 6/8 rules introduced in `docs/specorator.md` (which require the captured baseline to be in `test-plan.md`), so allowing `baseline.md` here creates a split source of truth and can cause Stage 8 validation/handoff failures when teams store the baseline only in the sibling file. To keep the workflow enforceable, this template should require `test-plan.md` as the canonical storage location.

Useful? React with 👍 / 👎.

### Review Comment 3197753593

- Author: chatgpt-codex-connector[bot]
- Path: templates/tasks-template.md
- Line: 34
- Commit: 0460cd648a768b44019273b28037e8ce117c4be1
- Created: 2026-05-06T21:58:11Z
- Updated: 2026-05-06T21:58:11Z
- URL: https://github.com/Luis85/agentic-workflow/pull/331#discussion_r3197753593

```diff
@@ -31,6 +31,8 @@ Each task ≤ ~½ day, has a stable ID, references ≥ 1 requirement, and has a
 
 ## Task list
 
+> **Baseline-capture before implementation:** If any NFR references a "current performance" baseline, sequence a baseline-capture task on the integration branch BEFORE implementation tasks. Record the captured number in `test-plan.md` (or a sibling `baseline.md`). Without this, the baseline becomes irrecoverable post-migration.
```

**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Require test-plan.md as the sole baseline sink**

This new guidance conflicts with the Stage 6/8 rules added in `docs/specorator.md`, which explicitly require the captured baseline to be stored in `test-plan.md`; allowing an alternative `baseline.md` here creates two valid storage locations for the same datum and can cause Stage 8 checks to fail when teams follow the template literally but keep the baseline outside `test-plan.md`. Given this commit’s stated intent to make `test-plan.md` canonical, this branch in the template reintroduces the ambiguity the change is trying to eliminate.

Useful? React with 👍 / 👎.

## Raw API Payload

<details>
<summary>JSON snapshot</summary>

```json
{
  "type": "pull_request",
  "item": {
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/331",
    "id": 3638738162,
    "node_id": "PR_kwDOSNUxQM7Y4rzy",
    "html_url": "https://github.com/Luis85/agentic-workflow/pull/331",
    "diff_url": "https://github.com/Luis85/agentic-workflow/pull/331.diff",
    "patch_url": "https://github.com/Luis85/agentic-workflow/pull/331.patch",
    "issue_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/331",
    "number": 331,
    "state": "closed",
    "locked": false,
    "title": "chore(templates,docs): require perf-NFR baseline-capture task before impl (closes #325)",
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
    "body": "## Summary\n\nCloses #325. When an NFR target is relative to \"current performance\" (≤ baseline + X%), the planner must sequence a baseline-capture task on the integration branch BEFORE implementation tasks. Codifies the rule across PRD/tasks templates and Stage 6/8 docs so the gap that produced R-VITEST-003 (adopt-vitest) doesn't recur.\n\n- `templates/prd-template.md` — NFR section gains a \"Baseline-relative targets\" callout.\n- `templates/tasks-template.md` — task-list intro gains a \"Baseline-capture before implementation\" callout.\n- `docs/specorator.md` — §3.6 (Tasks) and §3.8 (Testing) each get a baseline-capture rule citing R-VITEST-003.\n\nNo new `baseline.md` template — `test-plan.md` is the canonical sink.\n\n## Test plan\n\n- [x] `npm run check:specs` — exit 0\n- [x] `npm run check:frontmatter` — exit 0\n- [x] `npm run check:links` — exit 0\n- [x] `npm run verify` — exit 0\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
    "created_at": "2026-05-06T19:01:55Z",
    "updated_at": "2026-05-06T23:14:54Z",
    "closed_at": "2026-05-06T23:14:53Z",
    "merged_at": "2026-05-06T23:14:53Z",
    "merge_commit_sha": "e714929ab3dab40374c52e6d1b230d7d28106ec8",
    "assignees": [],
    "requested_reviewers": [],
    "requested_teams": [],
    "labels": [],
    "milestone": null,
    "draft": false,
    "commits_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/331/commits",
    "review_comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/331/comments",
    "review_comment_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments{/number}",
    "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/331/comments",
    "statuses_url": "https://api.github.com/repos/Luis85/agentic-workflow/statuses/e82d7dde914828dfc3c995b9c2f073e47a2fd098",
    "head": {
      "label": "Luis85:chore/issue-325-perf-baseline",
      "ref": "chore/issue-325-perf-baseline",
      "sha": "e82d7dde914828dfc3c995b9c2f073e47a2fd098",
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
      "sha": "26aa9640a427a0ccda85837aaa772b4937f0c96a",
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
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/331"
      },
      "html": {
        "href": "https://github.com/Luis85/agentic-workflow/pull/331"
      },
      "issue": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/issues/331"
      },
      "comments": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/issues/331/comments"
      },
      "review_comments": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/331/comments"
      },
      "review_comment": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments{/number}"
      },
      "commits": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/331/commits"
      },
      "statuses": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/statuses/e82d7dde914828dfc3c995b9c2f073e47a2fd098"
      }
    },
    "author_association": "OWNER",
    "auto_merge": null,
    "assignee": null,
    "active_lock_reason": null,
    "commits": 6,
    "changed_files": 3,
    "additions": 6,
    "deletions": 0
  },
  "comments": [
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/comments/4392492649",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/331#issuecomment-4392492649",
      "issue_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/331",
      "id": 4392492649,
      "node_id": "IC_kwDOSNUxQM8AAAABBdAeaQ",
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
      "created_at": "2026-05-06T21:56:59Z",
      "updated_at": "2026-05-06T21:56:59Z",
      "body": "@codex review",
      "author_association": "OWNER",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/comments/4392492649/reactions",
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
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/comments/4392864433",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/331#issuecomment-4392864433",
      "issue_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/331",
      "id": 4392864433,
      "node_id": "IC_kwDOSNUxQM8AAAABBdXKsQ",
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
      "created_at": "2026-05-06T23:07:50Z",
      "updated_at": "2026-05-06T23:07:50Z",
      "body": "@codex review — addressed P2 findings: dropped `baseline.md` alternative; `test-plan.md` is now the canonical baseline sink, matching docs/specorator.md §§3.6 and 3.8.",
      "author_association": "OWNER",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/comments/4392864433/reactions",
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
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/comments/4392869719",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/331#issuecomment-4392869719",
      "issue_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/331",
      "id": 4392869719,
      "node_id": "IC_kwDOSNUxQM8AAAABBdXfVw",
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
      "created_at": "2026-05-06T23:09:08Z",
      "updated_at": "2026-05-06T23:09:08Z",
      "body": "Codex Review: Didn't find any major issues. Can't wait for the next one!\n\n<details> <summary>ℹ️ About Codex in GitHub</summary>\n<br/>\n\n[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you\n- Open a pull request for review\n- Mark a draft as ready\n- Comment \"@codex review\".\n\nIf Codex has suggestions, it will comment; otherwise it will react with 👍.\n\n\n\n\nCodex can also answer questions or update the PR. Try commenting \"@codex address that feedback\".\n            \n</details>",
      "author_association": "NONE",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/comments/4392869719/reactions",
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
      "id": 25239978638,
      "node_id": "HRDE_lADOSNUxQM8AAAABBeKX7M8AAAAF4GuCjg",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25239978638",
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
      "created_at": "2026-05-06T23:14:54Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/331",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/331/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/331/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/331/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/331",
        "id": 4393703404,
        "node_id": "PR_kwDOSNUxQM7Y4rzy",
        "number": 331,
        "title": "chore(templates,docs): require perf-NFR baseline-capture task before impl (closes #325)",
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
        "created_at": "2026-05-06T19:01:55Z",
        "updated_at": "2026-05-06T23:14:54Z",
        "closed_at": "2026-05-06T23:14:53Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/331",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/331",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/331.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/331.patch",
          "merged_at": "2026-05-06T23:14:53Z"
        },
        "body": "## Summary\n\nCloses #325. When an NFR target is relative to \"current performance\" (≤ baseline + X%), the planner must sequence a baseline-capture task on the integration branch BEFORE implementation tasks. Codifies the rule across PRD/tasks templates and Stage 6/8 docs so the gap that produced R-VITEST-003 (adopt-vitest) doesn't recur.\n\n- `templates/prd-template.md` — NFR section gains a \"Baseline-relative targets\" callout.\n- `templates/tasks-template.md` — task-list intro gains a \"Baseline-capture before implementation\" callout.\n- `docs/specorator.md` — §3.6 (Tasks) and §3.8 (Testing) each get a baseline-capture rule citing R-VITEST-003.\n\nNo new `baseline.md` template — `test-plan.md` is the canonical sink.\n\n## Test plan\n\n- [x] `npm run check:specs` — exit 0\n- [x] `npm run check:frontmatter` — exit 0\n- [x] `npm run check:links` — exit 0\n- [x] `npm run verify` — exit 0\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/331/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/331/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25239977989,
      "node_id": "CE_lADOSNUxQM8AAAABBeKX7M8AAAAF4GuABQ",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25239977989",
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
      "created_at": "2026-05-06T23:14:53Z",
      "state_reason": null,
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/331",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/331/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/331/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/331/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/331",
        "id": 4393703404,
        "node_id": "PR_kwDOSNUxQM7Y4rzy",
        "number": 331,
        "title": "chore(templates,docs): require perf-NFR baseline-capture task before impl (closes #325)",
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
        "created_at": "2026-05-06T19:01:55Z",
        "updated_at": "2026-05-06T23:14:54Z",
        "closed_at": "2026-05-06T23:14:53Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/331",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/331",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/331.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/331.patch",
          "merged_at": "2026-05-06T23:14:53Z"
        },
        "body": "## Summary\n\nCloses #325. When an NFR target is relative to \"current performance\" (≤ baseline + X%), the planner must sequence a baseline-capture task on the integration branch BEFORE implementation tasks. Codifies the rule across PRD/tasks templates and Stage 6/8 docs so the gap that produced R-VITEST-003 (adopt-vitest) doesn't recur.\n\n- `templates/prd-template.md` — NFR section gains a \"Baseline-relative targets\" callout.\n- `templates/tasks-template.md` — task-list intro gains a \"Baseline-capture before implementation\" callout.\n- `docs/specorator.md` — §3.6 (Tasks) and §3.8 (Testing) each get a baseline-capture rule citing R-VITEST-003.\n\nNo new `baseline.md` template — `test-plan.md` is the canonical sink.\n\n## Test plan\n\n- [x] `npm run check:specs` — exit 0\n- [x] `npm run check:frontmatter` — exit 0\n- [x] `npm run check:links` — exit 0\n- [x] `npm run verify` — exit 0\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/331/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/331/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25239977957,
      "node_id": "ME_lADOSNUxQM8AAAABBeKX7M8AAAAF4Gt_5Q",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25239977957",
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
      "commit_id": "e714929ab3dab40374c52e6d1b230d7d28106ec8",
      "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/e714929ab3dab40374c52e6d1b230d7d28106ec8",
      "created_at": "2026-05-06T23:14:53Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/331",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/331/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/331/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/331/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/331",
        "id": 4393703404,
        "node_id": "PR_kwDOSNUxQM7Y4rzy",
        "number": 331,
        "title": "chore(templates,docs): require perf-NFR baseline-capture task before impl (closes #325)",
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
        "created_at": "2026-05-06T19:01:55Z",
        "updated_at": "2026-05-06T23:14:54Z",
        "closed_at": "2026-05-06T23:14:53Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/331",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/331",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/331.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/331.patch",
          "merged_at": "2026-05-06T23:14:53Z"
        },
        "body": "## Summary\n\nCloses #325. When an NFR target is relative to \"current performance\" (≤ baseline + X%), the planner must sequence a baseline-capture task on the integration branch BEFORE implementation tasks. Codifies the rule across PRD/tasks templates and Stage 6/8 docs so the gap that produced R-VITEST-003 (adopt-vitest) doesn't recur.\n\n- `templates/prd-template.md` — NFR section gains a \"Baseline-relative targets\" callout.\n- `templates/tasks-template.md` — task-list intro gains a \"Baseline-capture before implementation\" callout.\n- `docs/specorator.md` — §3.6 (Tasks) and §3.8 (Testing) each get a baseline-capture rule citing R-VITEST-003.\n\nNo new `baseline.md` template — `test-plan.md` is the canonical sink.\n\n## Test plan\n\n- [x] `npm run check:specs` — exit 0\n- [x] `npm run check:frontmatter` — exit 0\n- [x] `npm run check:links` — exit 0\n- [x] `npm run verify` — exit 0\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/331/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/331/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25239845493,
      "node_id": "SE_lADOSNUxQM8AAAABBeKX7M8AAAAF4Gl6dQ",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25239845493",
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
      "created_at": "2026-05-06T23:09:09Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/331",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/331/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/331/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/331/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/331",
        "id": 4393703404,
        "node_id": "PR_kwDOSNUxQM7Y4rzy",
        "number": 331,
        "title": "chore(templates,docs): require perf-NFR baseline-capture task before impl (closes #325)",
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
        "created_at": "2026-05-06T19:01:55Z",
        "updated_at": "2026-05-06T23:14:54Z",
        "closed_at": "2026-05-06T23:14:53Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/331",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/331",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/331.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/331.patch",
          "merged_at": "2026-05-06T23:14:53Z"
        },
        "body": "## Summary\n\nCloses #325. When an NFR target is relative to \"current performance\" (≤ baseline + X%), the planner must sequence a baseline-capture task on the integration branch BEFORE implementation tasks. Codifies the rule across PRD/tasks templates and Stage 6/8 docs so the gap that produced R-VITEST-003 (adopt-vitest) doesn't recur.\n\n- `templates/prd-template.md` — NFR section gains a \"Baseline-relative targets\" callout.\n- `templates/tasks-template.md` — task-list intro gains a \"Baseline-capture before implementation\" callout.\n- `docs/specorator.md` — §3.6 (Tasks) and §3.8 (Testing) each get a baseline-capture rule citing R-VITEST-003.\n\nNo new `baseline.md` template — `test-plan.md` is the canonical sink.\n\n## Test plan\n\n- [x] `npm run check:specs` — exit 0\n- [x] `npm run check:frontmatter` — exit 0\n- [x] `npm run check:links` — exit 0\n- [x] `npm run verify` — exit 0\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/331/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/331/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25239845429,
      "node_id": "MEE_lADOSNUxQM8AAAABBeKX7M8AAAAF4Gl6NQ",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25239845429",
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
      "created_at": "2026-05-06T23:09:09Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/331",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/331/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/331/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/331/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/331",
        "id": 4393703404,
        "node_id": "PR_kwDOSNUxQM7Y4rzy",
        "number": 331,
        "title": "chore(templates,docs): require perf-NFR baseline-capture task before impl (closes #325)",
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
        "created_at": "2026-05-06T19:01:55Z",
        "updated_at": "2026-05-06T23:14:54Z",
        "closed_at": "2026-05-06T23:14:53Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/331",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/331",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/331.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/331.patch",
          "merged_at": "2026-05-06T23:14:53Z"
        },
        "body": "## Summary\n\nCloses #325. When an NFR target is relative to \"current performance\" (≤ baseline + X%), the planner must sequence a baseline-capture task on the integration branch BEFORE implementation tasks. Codifies the rule across PRD/tasks templates and Stage 6/8 docs so the gap that produced R-VITEST-003 (adopt-vitest) doesn't recur.\n\n- `templates/prd-template.md` — NFR section gains a \"Baseline-relative targets\" callout.\n- `templates/tasks-template.md` — task-list intro gains a \"Baseline-capture before implementation\" callout.\n- `docs/specorator.md` — §3.6 (Tasks) and §3.8 (Testing) each get a baseline-capture rule citing R-VITEST-003.\n\nNo new `baseline.md` template — `test-plan.md` is the canonical sink.\n\n## Test plan\n\n- [x] `npm run check:specs` — exit 0\n- [x] `npm run check:frontmatter` — exit 0\n- [x] `npm run check:links` — exit 0\n- [x] `npm run verify` — exit 0\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/331/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/331/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25239816069,
      "node_id": "SE_lADOSNUxQM8AAAABBeKX7M8AAAAF4GkHhQ",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25239816069",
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
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/331",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/331/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/331/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/331/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/331",
        "id": 4393703404,
        "node_id": "PR_kwDOSNUxQM7Y4rzy",
        "number": 331,
        "title": "chore(templates,docs): require perf-NFR baseline-capture task before impl (closes #325)",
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
        "created_at": "2026-05-06T19:01:55Z",
        "updated_at": "2026-05-06T23:14:54Z",
        "closed_at": "2026-05-06T23:14:53Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/331",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/331",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/331.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/331.patch",
          "merged_at": "2026-05-06T23:14:53Z"
        },
        "body": "## Summary\n\nCloses #325. When an NFR target is relative to \"current performance\" (≤ baseline + X%), the planner must sequence a baseline-capture task on the integration branch BEFORE implementation tasks. Codifies the rule across PRD/tasks templates and Stage 6/8 docs so the gap that produced R-VITEST-003 (adopt-vitest) doesn't recur.\n\n- `templates/prd-template.md` — NFR section gains a \"Baseline-relative targets\" callout.\n- `templates/tasks-template.md` — task-list intro gains a \"Baseline-capture before implementation\" callout.\n- `docs/specorator.md` — §3.6 (Tasks) and §3.8 (Testing) each get a baseline-capture rule citing R-VITEST-003.\n\nNo new `baseline.md` template — `test-plan.md` is the canonical sink.\n\n## Test plan\n\n- [x] `npm run check:specs` — exit 0\n- [x] `npm run check:frontmatter` — exit 0\n- [x] `npm run check:links` — exit 0\n- [x] `npm run verify` — exit 0\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/331/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/331/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25239816049,
      "node_id": "MEE_lADOSNUxQM8AAAABBeKX7M8AAAAF4GkHcQ",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25239816049",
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
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/331",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/331/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/331/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/331/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/331",
        "id": 4393703404,
        "node_id": "PR_kwDOSNUxQM7Y4rzy",
        "number": 331,
        "title": "chore(templates,docs): require perf-NFR baseline-capture task before impl (closes #325)",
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
        "created_at": "2026-05-06T19:01:55Z",
        "updated_at": "2026-05-06T23:14:54Z",
        "closed_at": "2026-05-06T23:14:53Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/331",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/331",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/331.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/331.patch",
          "merged_at": "2026-05-06T23:14:53Z"
        },
        "body": "## Summary\n\nCloses #325. When an NFR target is relative to \"current performance\" (≤ baseline + X%), the planner must sequence a baseline-capture task on the integration branch BEFORE implementation tasks. Codifies the rule across PRD/tasks templates and Stage 6/8 docs so the gap that produced R-VITEST-003 (adopt-vitest) doesn't recur.\n\n- `templates/prd-template.md` — NFR section gains a \"Baseline-relative targets\" callout.\n- `templates/tasks-template.md` — task-list intro gains a \"Baseline-capture before implementation\" callout.\n- `docs/specorator.md` — §3.6 (Tasks) and §3.8 (Testing) each get a baseline-capture rule citing R-VITEST-003.\n\nNo new `baseline.md` template — `test-plan.md` is the canonical sink.\n\n## Test plan\n\n- [x] `npm run check:specs` — exit 0\n- [x] `npm run check:frontmatter` — exit 0\n- [x] `npm run check:links` — exit 0\n- [x] `npm run verify` — exit 0\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/331/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/331/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25239793337,
      "node_id": "REFE_lADOSNUxQM8AAAABBeKX7M8AAAAF4GiuuQ",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25239793337",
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
      "commit_id": "7140d877dedeb3445ce4e1cb4d20f2592e869ee9",
      "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/7140d877dedeb3445ce4e1cb4d20f2592e869ee9",
      "created_at": "2026-05-06T23:06:49Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/331",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/331/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/331/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/331/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/331",
        "id": 4393703404,
        "node_id": "PR_kwDOSNUxQM7Y4rzy",
        "number": 331,
        "title": "chore(templates,docs): require perf-NFR baseline-capture task before impl (closes #325)",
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
        "created_at": "2026-05-06T19:01:55Z",
        "updated_at": "2026-05-06T23:14:54Z",
        "closed_at": "2026-05-06T23:14:53Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/331",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/331",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/331.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/331.patch",
          "merged_at": "2026-05-06T23:14:53Z"
        },
        "body": "## Summary\n\nCloses #325. When an NFR target is relative to \"current performance\" (≤ baseline + X%), the planner must sequence a baseline-capture task on the integration branch BEFORE implementation tasks. Codifies the rule across PRD/tasks templates and Stage 6/8 docs so the gap that produced R-VITEST-003 (adopt-vitest) doesn't recur.\n\n- `templates/prd-template.md` — NFR section gains a \"Baseline-relative targets\" callout.\n- `templates/tasks-template.md` — task-list intro gains a \"Baseline-capture before implementation\" callout.\n- `docs/specorator.md` — §3.6 (Tasks) and §3.8 (Testing) each get a baseline-capture rule citing R-VITEST-003.\n\nNo new `baseline.md` template — `test-plan.md` is the canonical sink.\n\n## Test plan\n\n- [x] `npm run check:specs` — exit 0\n- [x] `npm run check:frontmatter` — exit 0\n- [x] `npm run check:links` — exit 0\n- [x] `npm run verify` — exit 0\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/331/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/331/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25237794997,
      "node_id": "SE_lADOSNUxQM8AAAABBeKX7M8AAAAF4EowtQ",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25237794997",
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
      "created_at": "2026-05-06T21:57:01Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/331",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/331/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/331/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/331/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/331",
        "id": 4393703404,
        "node_id": "PR_kwDOSNUxQM7Y4rzy",
        "number": 331,
        "title": "chore(templates,docs): require perf-NFR baseline-capture task before impl (closes #325)",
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
        "created_at": "2026-05-06T19:01:55Z",
        "updated_at": "2026-05-06T23:14:54Z",
        "closed_at": "2026-05-06T23:14:53Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/331",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/331",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/331.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/331.patch",
          "merged_at": "2026-05-06T23:14:53Z"
        },
        "body": "## Summary\n\nCloses #325. When an NFR target is relative to \"current performance\" (≤ baseline + X%), the planner must sequence a baseline-capture task on the integration branch BEFORE implementation tasks. Codifies the rule across PRD/tasks templates and Stage 6/8 docs so the gap that produced R-VITEST-003 (adopt-vitest) doesn't recur.\n\n- `templates/prd-template.md` — NFR section gains a \"Baseline-relative targets\" callout.\n- `templates/tasks-template.md` — task-list intro gains a \"Baseline-capture before implementation\" callout.\n- `docs/specorator.md` — §3.6 (Tasks) and §3.8 (Testing) each get a baseline-capture rule citing R-VITEST-003.\n\nNo new `baseline.md` template — `test-plan.md` is the canonical sink.\n\n## Test plan\n\n- [x] `npm run check:specs` — exit 0\n- [x] `npm run check:frontmatter` — exit 0\n- [x] `npm run check:links` — exit 0\n- [x] `npm run verify` — exit 0\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/331/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/331/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25237794960,
      "node_id": "MEE_lADOSNUxQM8AAAABBeKX7M8AAAAF4EowkA",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25237794960",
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
      "created_at": "2026-05-06T21:57:00Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/331",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/331/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/331/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/331/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/331",
        "id": 4393703404,
        "node_id": "PR_kwDOSNUxQM7Y4rzy",
        "number": 331,
        "title": "chore(templates,docs): require perf-NFR baseline-capture task before impl (closes #325)",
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
        "created_at": "2026-05-06T19:01:55Z",
        "updated_at": "2026-05-06T23:14:54Z",
        "closed_at": "2026-05-06T23:14:53Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/331",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/331",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/331.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/331.patch",
          "merged_at": "2026-05-06T23:14:53Z"
        },
        "body": "## Summary\n\nCloses #325. When an NFR target is relative to \"current performance\" (≤ baseline + X%), the planner must sequence a baseline-capture task on the integration branch BEFORE implementation tasks. Codifies the rule across PRD/tasks templates and Stage 6/8 docs so the gap that produced R-VITEST-003 (adopt-vitest) doesn't recur.\n\n- `templates/prd-template.md` — NFR section gains a \"Baseline-relative targets\" callout.\n- `templates/tasks-template.md` — task-list intro gains a \"Baseline-capture before implementation\" callout.\n- `docs/specorator.md` — §3.6 (Tasks) and §3.8 (Testing) each get a baseline-capture rule citing R-VITEST-003.\n\nNo new `baseline.md` template — `test-plan.md` is the canonical sink.\n\n## Test plan\n\n- [x] `npm run check:specs` — exit 0\n- [x] `npm run check:frontmatter` — exit 0\n- [x] `npm run check:links` — exit 0\n- [x] `npm run verify` — exit 0\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/331/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/331/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    }
  ],
  "reviews": [
    {
      "id": 4238718165,
      "node_id": "PRR_kwDOSNUxQM78pbTV",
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
      "body": "\n### 💡 Codex Review\n\nHere are some automated review suggestions for this pull request.\n\n**Reviewed commit:** `de83149dbb`\n    \n\n<details> <summary>ℹ️ About Codex in GitHub</summary>\n<br/>\n\n[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you\n- Open a pull request for review\n- Mark a draft as ready\n- Comment \"@codex review\".\n\nIf Codex has suggestions, it will comment; otherwise it will react with 👍.\n\n\n\n\nCodex can also answer questions or update the PR. Try commenting \"@codex address that feedback\".\n            \n</details>",
      "state": "COMMENTED",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/331#pullrequestreview-4238718165",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/331",
      "author_association": "NONE",
      "_links": {
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/331#pullrequestreview-4238718165"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/331"
        }
      },
      "submitted_at": "2026-05-06T19:03:32Z",
      "commit_id": "de83149dbb5cd73cdfceffdb7fe4f6b7e930f610"
    },
    {
      "id": 4239068332,
      "node_id": "PRR_kwDOSNUxQM78qwys",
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
      "body": "\n### 💡 Codex Review\n\nHere are some automated review suggestions for this pull request.\n\n**Reviewed commit:** `0460cd648a`\n    \n\n<details> <summary>ℹ️ About Codex in GitHub</summary>\n<br/>\n\n[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you\n- Open a pull request for review\n- Mark a draft as ready\n- Comment \"@codex review\".\n\nIf Codex has suggestions, it will comment; otherwise it will react with 👍.\n\n\n\n\nCodex can also answer questions or update the PR. Try commenting \"@codex address that feedback\".\n            \n</details>",
      "state": "COMMENTED",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/331#pullrequestreview-4239068332",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/331",
      "author_association": "NONE",
      "_links": {
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/331#pullrequestreview-4239068332"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/331"
        }
      },
      "submitted_at": "2026-05-06T19:56:43Z",
      "commit_id": "0460cd648a768b44019273b28037e8ce117c4be1"
    },
    {
      "id": 4239865033,
      "node_id": "PRR_kwDOSNUxQM78tzTJ",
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
      "body": "\n### 💡 Codex Review\n\nHere are some automated review suggestions for this pull request.\n\n**Reviewed commit:** `0460cd648a`\n    \n\n<details> <summary>ℹ️ About Codex in GitHub</summary>\n<br/>\n\n[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you\n- Open a pull request for review\n- Mark a draft as ready\n- Comment \"@codex review\".\n\nIf Codex has suggestions, it will comment; otherwise it will react with 👍.\n\n\n\n\nCodex can also answer questions or update the PR. Try commenting \"@codex address that feedback\".\n            \n</details>",
      "state": "COMMENTED",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/331#pullrequestreview-4239865033",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/331",
      "author_association": "NONE",
      "_links": {
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/331#pullrequestreview-4239865033"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/331"
        }
      },
      "submitted_at": "2026-05-06T21:58:11Z",
      "commit_id": "0460cd648a768b44019273b28037e8ce117c4be1"
    }
  ],
  "reviewComments": [
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3196795917",
      "pull_request_review_id": 4238718165,
      "id": 3196795917,
      "node_id": "PRRC_kwDOSNUxQM6-izwN",
      "diff_hunk": "@@ -31,6 +31,8 @@ Each task ≤ ~½ day, has a stable ID, references ≥ 1 requirement, and has a\n \n ## Task list\n \n+> **Baseline-capture before implementation:** If any NFR references a \"current performance\" baseline, sequence a baseline-capture task on the integration branch BEFORE implementation tasks. Record the captured number in `test-plan.md` (or a sibling `baseline.md`). Without this, the baseline becomes irrecoverable post-migration.",
      "path": "templates/tasks-template.md",
      "commit_id": "0460cd648a768b44019273b28037e8ce117c4be1",
      "original_commit_id": "de83149dbb5cd73cdfceffdb7fe4f6b7e930f610",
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
      "body": "**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Require test-plan.md as the only baseline storage location**\n\nThis new guidance allows recording the captured baseline in a sibling `baseline.md`, but the workflow rules added in `docs/specorator.md` §§3.6 and 3.8 now require the baseline to already exist in `test-plan.md` before testing. If planners follow this template literally and store the value only in `baseline.md`, QA/test handoff can fail the Stage 8 gate (or require manual reconciliation) because the canonical artifact check is looking in `test-plan.md`.\n\nUseful? React with 👍 / 👎.",
      "created_at": "2026-05-06T19:03:32Z",
      "updated_at": "2026-05-06T19:03:32Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/331#discussion_r3196795917",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/331",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3196795917"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/331#discussion_r3196795917"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/331"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3196795917/reactions",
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
      "original_line": 34,
      "side": "RIGHT",
      "author_association": "NONE",
      "original_position": 4,
      "position": 1,
      "subject_type": "line"
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3197094234",
      "pull_request_review_id": 4239068332,
      "id": 3197094234,
      "node_id": "PRRC_kwDOSNUxQM6-j8la",
      "diff_hunk": "@@ -31,6 +31,8 @@ Each task ≤ ~½ day, has a stable ID, references ≥ 1 requirement, and has a\n \n ## Task list\n \n+> **Baseline-capture before implementation:** If any NFR references a \"current performance\" baseline, sequence a baseline-capture task on the integration branch BEFORE implementation tasks. Record the captured number in `test-plan.md` (or a sibling `baseline.md`). Without this, the baseline becomes irrecoverable post-migration.",
      "path": "templates/tasks-template.md",
      "commit_id": "0460cd648a768b44019273b28037e8ce117c4be1",
      "original_commit_id": "0460cd648a768b44019273b28037e8ce117c4be1",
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
      "body": "**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Remove `baseline.md` as an allowed baseline sink**\n\nThis guidance now conflicts with the Stage 6/8 rules introduced in `docs/specorator.md` (which require the captured baseline to be in `test-plan.md`), so allowing `baseline.md` here creates a split source of truth and can cause Stage 8 validation/handoff failures when teams store the baseline only in the sibling file. To keep the workflow enforceable, this template should require `test-plan.md` as the canonical storage location.\n\nUseful? React with 👍 / 👎.",
      "created_at": "2026-05-06T19:56:43Z",
      "updated_at": "2026-05-06T19:56:43Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/331#discussion_r3197094234",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/331",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3197094234"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/331#discussion_r3197094234"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/331"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3197094234/reactions",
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
      "original_line": 34,
      "side": "RIGHT",
      "author_association": "NONE",
      "original_position": 4,
      "position": 1,
      "subject_type": "line"
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3197753593",
      "pull_request_review_id": 4239865033,
      "id": 3197753593,
      "node_id": "PRRC_kwDOSNUxQM6-mdj5",
      "diff_hunk": "@@ -31,6 +31,8 @@ Each task ≤ ~½ day, has a stable ID, references ≥ 1 requirement, and has a\n \n ## Task list\n \n+> **Baseline-capture before implementation:** If any NFR references a \"current performance\" baseline, sequence a baseline-capture task on the integration branch BEFORE implementation tasks. Record the captured number in `test-plan.md` (or a sibling `baseline.md`). Without this, the baseline becomes irrecoverable post-migration.",
      "path": "templates/tasks-template.md",
      "commit_id": "0460cd648a768b44019273b28037e8ce117c4be1",
      "original_commit_id": "0460cd648a768b44019273b28037e8ce117c4be1",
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
      "body": "**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Require test-plan.md as the sole baseline sink**\n\nThis new guidance conflicts with the Stage 6/8 rules added in `docs/specorator.md`, which explicitly require the captured baseline to be stored in `test-plan.md`; allowing an alternative `baseline.md` here creates two valid storage locations for the same datum and can cause Stage 8 checks to fail when teams follow the template literally but keep the baseline outside `test-plan.md`. Given this commit’s stated intent to make `test-plan.md` canonical, this branch in the template reintroduces the ambiguity the change is trying to eliminate.\n\nUseful? React with 👍 / 👎.",
      "created_at": "2026-05-06T21:58:11Z",
      "updated_at": "2026-05-06T21:58:11Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/331#discussion_r3197753593",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/331",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3197753593"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/331#discussion_r3197753593"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/331"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3197753593/reactions",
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
      "original_line": 34,
      "side": "RIGHT",
      "author_association": "NONE",
      "original_position": 4,
      "position": 1,
      "subject_type": "line"
    }
  ]
}
```

</details>
