---
number: 307
kind: pull-request
type: pull-request
type_locked: false
title: "fix(scripts): skip fenced code blocks and inline code spans in check:links"
aliases:
  - "fix(scripts): skip fenced code blocks and inline code spans in check:links"
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/307
author: Luis85
labels:
  - roadmap:quality-debt-cleanup
milestone: null
assignees: []
created_at: 2026-05-04T00:36:57Z
updated_at: 2026-05-05T20:18:19Z
closed_at: 2026-05-05T20:18:18Z
comments_count: 0
events_count: 4
locked: false
feature_slug: null
stage: null
roadmap_status: cancelled
draft: false
merged: true
merged_at: 2026-05-05T20:18:18Z
merge_commit_sha: b3918297f1573009941a25b83fe830dd5c883bb5
base_ref: develop
head_ref: fix/check-links-skip-code-blocks
review_count: 2
review_comments_count: 3
commit_count: 2
changed_files: 6
additions: 90
deletions: 2
tags:
  - roadmap:quality-debt-cleanup
  - kind/pull-request
  - type/pull-request
  - status/cancelled
---

# fix(scripts): skip fenced code blocks and inline code spans in check:links

Source: https://github.com/Luis85/agentic-workflow/pull/307

## Body

## Summary

- `check:links` now tracks fenced code block state (`inFence` toggle on ` ``` ` / `~~~` delimiters) and skips link-pattern matching inside fences
- Inline code spans are stripped from each line before the link pattern is applied (`stripInlineCode`)
- Two new exported helpers added to `scripts/lib/markdown-links.ts`: `isCodeFenceDelimiter` and `stripInlineCode`
- 3 new unit tests cover both helpers and the end-to-end fence-skip behaviour
- Generated script docs regenerated (`fix:script-docs`)

Closes #298 — retrospective action item A-BRANCH-001.

## Test plan

- [ ] `npm run test:scripts` — 294 pass (was 291)
- [ ] `npm run verify` — all checks green
- [ ] Confirm `check:links` no longer flags bare paths inside fenced code blocks or inline code spans

🤖 Generated with [Claude Code](https://claude.com/claude-code)

## Comments
_No comments._

## Issue Events

```json
[
  {
    "id": 25192872142,
    "node_id": "HRDE_lADOSNUxQM8AAAABBK0Pjs8AAAAF3Zy4zg",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25192872142",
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
    "created_at": "2026-05-05T20:18:19Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/307",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/307/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/307/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/307/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/307",
      "id": 4373417870,
      "node_id": "PR_kwDOSNUxQM7X2Lqr",
      "number": 307,
      "title": "fix(scripts): skip fenced code blocks and inline code spans in check:links",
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
          "id": 10872208125,
          "node_id": "LA_kwDOSNUxQM8AAAACiAi6_Q",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap:quality-debt-cleanup",
          "name": "roadmap:quality-debt-cleanup",
          "color": "22d3ee",
          "default": false,
          "description": "Burn down quality debt — verify gate green, Vitest, project-review carry-forwards"
        }
      ],
      "state": "closed",
      "locked": false,
      "assignees": [],
      "milestone": null,
      "comments": 0,
      "created_at": "2026-05-04T00:36:57Z",
      "updated_at": "2026-05-05T20:18:19Z",
      "closed_at": "2026-05-05T20:18:18Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/307",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/307",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/307.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/307.patch",
        "merged_at": "2026-05-05T20:18:18Z"
      },
      "body": "## Summary\n\n- `check:links` now tracks fenced code block state (`inFence` toggle on ` ``` ` / `~~~` delimiters) and skips link-pattern matching inside fences\n- Inline code spans are stripped from each line before the link pattern is applied (`stripInlineCode`)\n- Two new exported helpers added to `scripts/lib/markdown-links.ts`: `isCodeFenceDelimiter` and `stripInlineCode`\n- 3 new unit tests cover both helpers and the end-to-end fence-skip behaviour\n- Generated script docs regenerated (`fix:script-docs`)\n\nCloses #298 — retrospective action item A-BRANCH-001.\n\n## Test plan\n\n- [ ] `npm run test:scripts` — 294 pass (was 291)\n- [ ] `npm run verify` — all checks green\n- [ ] Confirm `check:links` no longer flags bare paths inside fenced code blocks or inline code spans\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/307/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/307/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25192871425,
    "node_id": "CE_lADOSNUxQM8AAAABBK0Pjs8AAAAF3Zy2AQ",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25192871425",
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
    "commit_id": "b3918297f1573009941a25b83fe830dd5c883bb5",
    "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/b3918297f1573009941a25b83fe830dd5c883bb5",
    "created_at": "2026-05-05T20:18:18Z",
    "state_reason": null,
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/307",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/307/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/307/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/307/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/307",
      "id": 4373417870,
      "node_id": "PR_kwDOSNUxQM7X2Lqr",
      "number": 307,
      "title": "fix(scripts): skip fenced code blocks and inline code spans in check:links",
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
          "id": 10872208125,
          "node_id": "LA_kwDOSNUxQM8AAAACiAi6_Q",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap:quality-debt-cleanup",
          "name": "roadmap:quality-debt-cleanup",
          "color": "22d3ee",
          "default": false,
          "description": "Burn down quality debt — verify gate green, Vitest, project-review carry-forwards"
        }
      ],
      "state": "closed",
      "locked": false,
      "assignees": [],
      "milestone": null,
      "comments": 0,
      "created_at": "2026-05-04T00:36:57Z",
      "updated_at": "2026-05-05T20:18:19Z",
      "closed_at": "2026-05-05T20:18:18Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/307",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/307",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/307.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/307.patch",
        "merged_at": "2026-05-05T20:18:18Z"
      },
      "body": "## Summary\n\n- `check:links` now tracks fenced code block state (`inFence` toggle on ` ``` ` / `~~~` delimiters) and skips link-pattern matching inside fences\n- Inline code spans are stripped from each line before the link pattern is applied (`stripInlineCode`)\n- Two new exported helpers added to `scripts/lib/markdown-links.ts`: `isCodeFenceDelimiter` and `stripInlineCode`\n- 3 new unit tests cover both helpers and the end-to-end fence-skip behaviour\n- Generated script docs regenerated (`fix:script-docs`)\n\nCloses #298 — retrospective action item A-BRANCH-001.\n\n## Test plan\n\n- [ ] `npm run test:scripts` — 294 pass (was 291)\n- [ ] `npm run verify` — all checks green\n- [ ] Confirm `check:links` no longer flags bare paths inside fenced code blocks or inline code spans\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/307/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/307/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25190647436,
    "node_id": "REFE_lADOSNUxQM8AAAABBK0Pjs8AAAAF3XrGjA",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25190647436",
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
    "commit_id": "5323ae951d269cbea40696846e3c3089b9fda227",
    "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/5323ae951d269cbea40696846e3c3089b9fda227",
    "created_at": "2026-05-05T19:13:10Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/307",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/307/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/307/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/307/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/307",
      "id": 4373417870,
      "node_id": "PR_kwDOSNUxQM7X2Lqr",
      "number": 307,
      "title": "fix(scripts): skip fenced code blocks and inline code spans in check:links",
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
          "id": 10872208125,
          "node_id": "LA_kwDOSNUxQM8AAAACiAi6_Q",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap:quality-debt-cleanup",
          "name": "roadmap:quality-debt-cleanup",
          "color": "22d3ee",
          "default": false,
          "description": "Burn down quality debt — verify gate green, Vitest, project-review carry-forwards"
        }
      ],
      "state": "closed",
      "locked": false,
      "assignees": [],
      "milestone": null,
      "comments": 0,
      "created_at": "2026-05-04T00:36:57Z",
      "updated_at": "2026-05-05T20:18:19Z",
      "closed_at": "2026-05-05T20:18:18Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/307",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/307",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/307.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/307.patch",
        "merged_at": "2026-05-05T20:18:18Z"
      },
      "body": "## Summary\n\n- `check:links` now tracks fenced code block state (`inFence` toggle on ` ``` ` / `~~~` delimiters) and skips link-pattern matching inside fences\n- Inline code spans are stripped from each line before the link pattern is applied (`stripInlineCode`)\n- Two new exported helpers added to `scripts/lib/markdown-links.ts`: `isCodeFenceDelimiter` and `stripInlineCode`\n- 3 new unit tests cover both helpers and the end-to-end fence-skip behaviour\n- Generated script docs regenerated (`fix:script-docs`)\n\nCloses #298 — retrospective action item A-BRANCH-001.\n\n## Test plan\n\n- [ ] `npm run test:scripts` — 294 pass (was 291)\n- [ ] `npm run verify` — all checks green\n- [ ] Confirm `check:links` no longer flags bare paths inside fenced code blocks or inline code spans\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/307/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/307/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25189844956,
    "node_id": "LE_lADOSNUxQM8AAAABBK0Pjs8AAAAF3W6H3A",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25189844956",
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
    "created_at": "2026-05-05T18:49:33Z",
    "label": {
      "name": "roadmap:quality-debt-cleanup",
      "color": "22d3ee"
    },
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/307",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/307/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/307/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/307/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/307",
      "id": 4373417870,
      "node_id": "PR_kwDOSNUxQM7X2Lqr",
      "number": 307,
      "title": "fix(scripts): skip fenced code blocks and inline code spans in check:links",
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
          "id": 10872208125,
          "node_id": "LA_kwDOSNUxQM8AAAACiAi6_Q",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap:quality-debt-cleanup",
          "name": "roadmap:quality-debt-cleanup",
          "color": "22d3ee",
          "default": false,
          "description": "Burn down quality debt — verify gate green, Vitest, project-review carry-forwards"
        }
      ],
      "state": "closed",
      "locked": false,
      "assignees": [],
      "milestone": null,
      "comments": 0,
      "created_at": "2026-05-04T00:36:57Z",
      "updated_at": "2026-05-05T20:18:19Z",
      "closed_at": "2026-05-05T20:18:18Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/307",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/307",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/307.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/307.patch",
        "merged_at": "2026-05-05T20:18:18Z"
      },
      "body": "## Summary\n\n- `check:links` now tracks fenced code block state (`inFence` toggle on ` ``` ` / `~~~` delimiters) and skips link-pattern matching inside fences\n- Inline code spans are stripped from each line before the link pattern is applied (`stripInlineCode`)\n- Two new exported helpers added to `scripts/lib/markdown-links.ts`: `isCodeFenceDelimiter` and `stripInlineCode`\n- 3 new unit tests cover both helpers and the end-to-end fence-skip behaviour\n- Generated script docs regenerated (`fix:script-docs`)\n\nCloses #298 — retrospective action item A-BRANCH-001.\n\n## Test plan\n\n- [ ] `npm run test:scripts` — 294 pass (was 291)\n- [ ] `npm run verify` — all checks green\n- [ ] Confirm `check:links` no longer flags bare paths inside fenced code blocks or inline code spans\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/307/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/307/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  }
]
```

## Reviews

### Review 4217051294

- Author: chatgpt-codex-connector[bot]
- State: COMMENTED
- Commit: 7837322c96af22b36793bd37fe646bb04b4f962f
- Submitted: 2026-05-04T00:38:14Z
- URL: https://github.com/Luis85/agentic-workflow/pull/307#pullrequestreview-4217051294


### 💡 Codex Review

Here are some automated review suggestions for this pull request.

**Reviewed commit:** `7837322c96`
    

<details> <summary>ℹ️ About Codex in GitHub</summary>
<br/>

[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you
- Open a pull request for review
- Mark a draft as ready
- Comment "@codex review".

If Codex has suggestions, it will comment; otherwise it will react with 👍.




Codex can also answer questions or update the PR. Try commenting "@codex address that feedback".
            
</details>

### Review 4217062180

- Author: chatgpt-codex-connector[bot]
- State: COMMENTED
- Commit: 4710ca83627fbd4c8959b0a1846a9a6c95d57bb2
- Submitted: 2026-05-04T00:47:01Z
- URL: https://github.com/Luis85/agentic-workflow/pull/307#pullrequestreview-4217062180


### 💡 Codex Review

Here are some automated review suggestions for this pull request.

**Reviewed commit:** `4710ca8362`
    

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

### Review Comment 3179013078

- Author: chatgpt-codex-connector[bot]
- Path: scripts/lib/markdown-links.ts
- Line: 91
- Commit: 4710ca83627fbd4c8959b0a1846a9a6c95d57bb2
- Created: 2026-05-04T00:38:14Z
- Updated: 2026-05-04T00:38:14Z
- URL: https://github.com/Luis85/agentic-workflow/pull/307#discussion_r3179013078

```diff
@@ -86,3 +86,11 @@ export function githubSlug(value: string): string {
     .trim()
     .replace(/\s/gu, "-");
 }
+
+export function isCodeFenceDelimiter(line: string): boolean {
+  return /^(`{3,}|~{3,})/.test(line);
```

**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Accept up to 3 leading spaces on fence delimiters**

`isCodeFenceDelimiter` only matches fences starting at column 0, but Markdown/CommonMark allows fenced code block delimiters with up to three leading spaces. As a result, `check-markdown-links` will still parse links inside indented fenced blocks and can emit false broken-link errors in real docs (this repo has many `  ```...` fences under lists). The fence guard should treat `^ {0,3}(```|~~~)` as a delimiter so indented fenced content is skipped consistently.

Useful? React with 👍 / 👎.

### Review Comment 3179024613

- Author: chatgpt-codex-connector[bot]
- Path: scripts/lib/markdown-links.ts
- Line: 91
- Commit: 4710ca83627fbd4c8959b0a1846a9a6c95d57bb2
- Created: 2026-05-04T00:47:01Z
- Updated: 2026-05-04T00:47:01Z
- URL: https://github.com/Luis85/agentic-workflow/pull/307#discussion_r3179024613

```diff
@@ -86,3 +86,11 @@ export function githubSlug(value: string): string {
     .trim()
     .replace(/\s/gu, "-");
 }
+
+export function isCodeFenceDelimiter(line: string): boolean {
+  return /^(`{3,}|~{3,})/.test(line);
```

**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Track fence opener before toggling fenced-block state**

`isCodeFenceDelimiter` treats any line starting with 3+ backticks/tildes as a delimiter, and `check-markdown-links` toggles `inFence` on every match. This closes fences on lines that are valid code content (for example a `~~~` block containing a line starting with ``` or a line like ```ts, which is not a valid closing fence), so subsequent lines inside the code block are scanned for links and can produce false broken-link diagnostics.

Useful? React with 👍 / 👎.

### Review Comment 3179024614

- Author: chatgpt-codex-connector[bot]
- Path: scripts/lib/markdown-links.ts
- Line: 95
- Commit: 4710ca83627fbd4c8959b0a1846a9a6c95d57bb2
- Created: 2026-05-04T00:47:01Z
- Updated: 2026-05-04T00:47:01Z
- URL: https://github.com/Luis85/agentic-workflow/pull/307#discussion_r3179024614

```diff
@@ -86,3 +86,11 @@ export function githubSlug(value: string): string {
     .trim()
     .replace(/\s/gu, "-");
 }
+
+export function isCodeFenceDelimiter(line: string): boolean {
+  return /^(`{3,}|~{3,})/.test(line);
+}
+
+export function stripInlineCode(line: string): string {
+  return line.replace(/`+[^`\n]*`+/g, "");
```

**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Handle matching backtick runs when stripping inline code**

`stripInlineCode` removes any backtick run pair without requiring matching delimiter rules, so multi-backtick spans that contain inner backticks can be split into two removals and leave the inner text behind. In cases like `` `[broken](nope.md)` `` the helper leaves `[broken](nope.md)`, causing `check:links` to validate a link that is actually inside inline code and should be ignored.

Useful? React with 👍 / 👎.

## Raw API Payload

<details>
<summary>JSON snapshot</summary>

```json
{
  "type": "pull_request",
  "item": {
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/307",
    "id": 3621305003,
    "node_id": "PR_kwDOSNUxQM7X2Lqr",
    "html_url": "https://github.com/Luis85/agentic-workflow/pull/307",
    "diff_url": "https://github.com/Luis85/agentic-workflow/pull/307.diff",
    "patch_url": "https://github.com/Luis85/agentic-workflow/pull/307.patch",
    "issue_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/307",
    "number": 307,
    "state": "closed",
    "locked": false,
    "title": "fix(scripts): skip fenced code blocks and inline code spans in check:links",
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
    "body": "## Summary\n\n- `check:links` now tracks fenced code block state (`inFence` toggle on ` ``` ` / `~~~` delimiters) and skips link-pattern matching inside fences\n- Inline code spans are stripped from each line before the link pattern is applied (`stripInlineCode`)\n- Two new exported helpers added to `scripts/lib/markdown-links.ts`: `isCodeFenceDelimiter` and `stripInlineCode`\n- 3 new unit tests cover both helpers and the end-to-end fence-skip behaviour\n- Generated script docs regenerated (`fix:script-docs`)\n\nCloses #298 — retrospective action item A-BRANCH-001.\n\n## Test plan\n\n- [ ] `npm run test:scripts` — 294 pass (was 291)\n- [ ] `npm run verify` — all checks green\n- [ ] Confirm `check:links` no longer flags bare paths inside fenced code blocks or inline code spans\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
    "created_at": "2026-05-04T00:36:57Z",
    "updated_at": "2026-05-05T20:18:19Z",
    "closed_at": "2026-05-05T20:18:18Z",
    "merged_at": "2026-05-05T20:18:18Z",
    "merge_commit_sha": "b3918297f1573009941a25b83fe830dd5c883bb5",
    "assignees": [],
    "requested_reviewers": [],
    "requested_teams": [],
    "labels": [
      {
        "id": 10872208125,
        "node_id": "LA_kwDOSNUxQM8AAAACiAi6_Q",
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap:quality-debt-cleanup",
        "name": "roadmap:quality-debt-cleanup",
        "color": "22d3ee",
        "default": false,
        "description": "Burn down quality debt — verify gate green, Vitest, project-review carry-forwards"
      }
    ],
    "milestone": null,
    "draft": false,
    "commits_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/307/commits",
    "review_comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/307/comments",
    "review_comment_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments{/number}",
    "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/307/comments",
    "statuses_url": "https://api.github.com/repos/Luis85/agentic-workflow/statuses/4710ca83627fbd4c8959b0a1846a9a6c95d57bb2",
    "head": {
      "label": "Luis85:fix/check-links-skip-code-blocks",
      "ref": "fix/check-links-skip-code-blocks",
      "sha": "4710ca83627fbd4c8959b0a1846a9a6c95d57bb2",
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
      "sha": "5f2bfa7b7d6ca0fcbff4c7a1d1244c469f82b469",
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
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/307"
      },
      "html": {
        "href": "https://github.com/Luis85/agentic-workflow/pull/307"
      },
      "issue": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/issues/307"
      },
      "comments": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/issues/307/comments"
      },
      "review_comments": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/307/comments"
      },
      "review_comment": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments{/number}"
      },
      "commits": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/307/commits"
      },
      "statuses": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/statuses/4710ca83627fbd4c8959b0a1846a9a6c95d57bb2"
      }
    },
    "author_association": "OWNER",
    "auto_merge": null,
    "assignee": null,
    "active_lock_reason": null,
    "commits": 2,
    "changed_files": 6,
    "additions": 90,
    "deletions": 2
  },
  "comments": [],
  "events": [
    {
      "id": 25192872142,
      "node_id": "HRDE_lADOSNUxQM8AAAABBK0Pjs8AAAAF3Zy4zg",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25192872142",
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
      "created_at": "2026-05-05T20:18:19Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/307",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/307/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/307/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/307/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/307",
        "id": 4373417870,
        "node_id": "PR_kwDOSNUxQM7X2Lqr",
        "number": 307,
        "title": "fix(scripts): skip fenced code blocks and inline code spans in check:links",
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
            "id": 10872208125,
            "node_id": "LA_kwDOSNUxQM8AAAACiAi6_Q",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap:quality-debt-cleanup",
            "name": "roadmap:quality-debt-cleanup",
            "color": "22d3ee",
            "default": false,
            "description": "Burn down quality debt — verify gate green, Vitest, project-review carry-forwards"
          }
        ],
        "state": "closed",
        "locked": false,
        "assignees": [],
        "milestone": null,
        "comments": 0,
        "created_at": "2026-05-04T00:36:57Z",
        "updated_at": "2026-05-05T20:18:19Z",
        "closed_at": "2026-05-05T20:18:18Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/307",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/307",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/307.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/307.patch",
          "merged_at": "2026-05-05T20:18:18Z"
        },
        "body": "## Summary\n\n- `check:links` now tracks fenced code block state (`inFence` toggle on ` ``` ` / `~~~` delimiters) and skips link-pattern matching inside fences\n- Inline code spans are stripped from each line before the link pattern is applied (`stripInlineCode`)\n- Two new exported helpers added to `scripts/lib/markdown-links.ts`: `isCodeFenceDelimiter` and `stripInlineCode`\n- 3 new unit tests cover both helpers and the end-to-end fence-skip behaviour\n- Generated script docs regenerated (`fix:script-docs`)\n\nCloses #298 — retrospective action item A-BRANCH-001.\n\n## Test plan\n\n- [ ] `npm run test:scripts` — 294 pass (was 291)\n- [ ] `npm run verify` — all checks green\n- [ ] Confirm `check:links` no longer flags bare paths inside fenced code blocks or inline code spans\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/307/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/307/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25192871425,
      "node_id": "CE_lADOSNUxQM8AAAABBK0Pjs8AAAAF3Zy2AQ",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25192871425",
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
      "commit_id": "b3918297f1573009941a25b83fe830dd5c883bb5",
      "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/b3918297f1573009941a25b83fe830dd5c883bb5",
      "created_at": "2026-05-05T20:18:18Z",
      "state_reason": null,
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/307",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/307/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/307/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/307/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/307",
        "id": 4373417870,
        "node_id": "PR_kwDOSNUxQM7X2Lqr",
        "number": 307,
        "title": "fix(scripts): skip fenced code blocks and inline code spans in check:links",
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
            "id": 10872208125,
            "node_id": "LA_kwDOSNUxQM8AAAACiAi6_Q",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap:quality-debt-cleanup",
            "name": "roadmap:quality-debt-cleanup",
            "color": "22d3ee",
            "default": false,
            "description": "Burn down quality debt — verify gate green, Vitest, project-review carry-forwards"
          }
        ],
        "state": "closed",
        "locked": false,
        "assignees": [],
        "milestone": null,
        "comments": 0,
        "created_at": "2026-05-04T00:36:57Z",
        "updated_at": "2026-05-05T20:18:19Z",
        "closed_at": "2026-05-05T20:18:18Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/307",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/307",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/307.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/307.patch",
          "merged_at": "2026-05-05T20:18:18Z"
        },
        "body": "## Summary\n\n- `check:links` now tracks fenced code block state (`inFence` toggle on ` ``` ` / `~~~` delimiters) and skips link-pattern matching inside fences\n- Inline code spans are stripped from each line before the link pattern is applied (`stripInlineCode`)\n- Two new exported helpers added to `scripts/lib/markdown-links.ts`: `isCodeFenceDelimiter` and `stripInlineCode`\n- 3 new unit tests cover both helpers and the end-to-end fence-skip behaviour\n- Generated script docs regenerated (`fix:script-docs`)\n\nCloses #298 — retrospective action item A-BRANCH-001.\n\n## Test plan\n\n- [ ] `npm run test:scripts` — 294 pass (was 291)\n- [ ] `npm run verify` — all checks green\n- [ ] Confirm `check:links` no longer flags bare paths inside fenced code blocks or inline code spans\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/307/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/307/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25190647436,
      "node_id": "REFE_lADOSNUxQM8AAAABBK0Pjs8AAAAF3XrGjA",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25190647436",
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
      "commit_id": "5323ae951d269cbea40696846e3c3089b9fda227",
      "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/5323ae951d269cbea40696846e3c3089b9fda227",
      "created_at": "2026-05-05T19:13:10Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/307",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/307/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/307/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/307/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/307",
        "id": 4373417870,
        "node_id": "PR_kwDOSNUxQM7X2Lqr",
        "number": 307,
        "title": "fix(scripts): skip fenced code blocks and inline code spans in check:links",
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
            "id": 10872208125,
            "node_id": "LA_kwDOSNUxQM8AAAACiAi6_Q",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap:quality-debt-cleanup",
            "name": "roadmap:quality-debt-cleanup",
            "color": "22d3ee",
            "default": false,
            "description": "Burn down quality debt — verify gate green, Vitest, project-review carry-forwards"
          }
        ],
        "state": "closed",
        "locked": false,
        "assignees": [],
        "milestone": null,
        "comments": 0,
        "created_at": "2026-05-04T00:36:57Z",
        "updated_at": "2026-05-05T20:18:19Z",
        "closed_at": "2026-05-05T20:18:18Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/307",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/307",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/307.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/307.patch",
          "merged_at": "2026-05-05T20:18:18Z"
        },
        "body": "## Summary\n\n- `check:links` now tracks fenced code block state (`inFence` toggle on ` ``` ` / `~~~` delimiters) and skips link-pattern matching inside fences\n- Inline code spans are stripped from each line before the link pattern is applied (`stripInlineCode`)\n- Two new exported helpers added to `scripts/lib/markdown-links.ts`: `isCodeFenceDelimiter` and `stripInlineCode`\n- 3 new unit tests cover both helpers and the end-to-end fence-skip behaviour\n- Generated script docs regenerated (`fix:script-docs`)\n\nCloses #298 — retrospective action item A-BRANCH-001.\n\n## Test plan\n\n- [ ] `npm run test:scripts` — 294 pass (was 291)\n- [ ] `npm run verify` — all checks green\n- [ ] Confirm `check:links` no longer flags bare paths inside fenced code blocks or inline code spans\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/307/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/307/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25189844956,
      "node_id": "LE_lADOSNUxQM8AAAABBK0Pjs8AAAAF3W6H3A",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25189844956",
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
      "created_at": "2026-05-05T18:49:33Z",
      "label": {
        "name": "roadmap:quality-debt-cleanup",
        "color": "22d3ee"
      },
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/307",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/307/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/307/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/307/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/307",
        "id": 4373417870,
        "node_id": "PR_kwDOSNUxQM7X2Lqr",
        "number": 307,
        "title": "fix(scripts): skip fenced code blocks and inline code spans in check:links",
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
            "id": 10872208125,
            "node_id": "LA_kwDOSNUxQM8AAAACiAi6_Q",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap:quality-debt-cleanup",
            "name": "roadmap:quality-debt-cleanup",
            "color": "22d3ee",
            "default": false,
            "description": "Burn down quality debt — verify gate green, Vitest, project-review carry-forwards"
          }
        ],
        "state": "closed",
        "locked": false,
        "assignees": [],
        "milestone": null,
        "comments": 0,
        "created_at": "2026-05-04T00:36:57Z",
        "updated_at": "2026-05-05T20:18:19Z",
        "closed_at": "2026-05-05T20:18:18Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/307",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/307",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/307.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/307.patch",
          "merged_at": "2026-05-05T20:18:18Z"
        },
        "body": "## Summary\n\n- `check:links` now tracks fenced code block state (`inFence` toggle on ` ``` ` / `~~~` delimiters) and skips link-pattern matching inside fences\n- Inline code spans are stripped from each line before the link pattern is applied (`stripInlineCode`)\n- Two new exported helpers added to `scripts/lib/markdown-links.ts`: `isCodeFenceDelimiter` and `stripInlineCode`\n- 3 new unit tests cover both helpers and the end-to-end fence-skip behaviour\n- Generated script docs regenerated (`fix:script-docs`)\n\nCloses #298 — retrospective action item A-BRANCH-001.\n\n## Test plan\n\n- [ ] `npm run test:scripts` — 294 pass (was 291)\n- [ ] `npm run verify` — all checks green\n- [ ] Confirm `check:links` no longer flags bare paths inside fenced code blocks or inline code spans\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/307/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/307/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    }
  ],
  "reviews": [
    {
      "id": 4217051294,
      "node_id": "PRR_kwDOSNUxQM77Wxie",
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
      "body": "\n### 💡 Codex Review\n\nHere are some automated review suggestions for this pull request.\n\n**Reviewed commit:** `7837322c96`\n    \n\n<details> <summary>ℹ️ About Codex in GitHub</summary>\n<br/>\n\n[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you\n- Open a pull request for review\n- Mark a draft as ready\n- Comment \"@codex review\".\n\nIf Codex has suggestions, it will comment; otherwise it will react with 👍.\n\n\n\n\nCodex can also answer questions or update the PR. Try commenting \"@codex address that feedback\".\n            \n</details>",
      "state": "COMMENTED",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/307#pullrequestreview-4217051294",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/307",
      "author_association": "NONE",
      "_links": {
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/307#pullrequestreview-4217051294"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/307"
        }
      },
      "submitted_at": "2026-05-04T00:38:14Z",
      "commit_id": "7837322c96af22b36793bd37fe646bb04b4f962f"
    },
    {
      "id": 4217062180,
      "node_id": "PRR_kwDOSNUxQM77W0Mk",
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
      "body": "\n### 💡 Codex Review\n\nHere are some automated review suggestions for this pull request.\n\n**Reviewed commit:** `4710ca8362`\n    \n\n<details> <summary>ℹ️ About Codex in GitHub</summary>\n<br/>\n\n[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you\n- Open a pull request for review\n- Mark a draft as ready\n- Comment \"@codex review\".\n\nIf Codex has suggestions, it will comment; otherwise it will react with 👍.\n\n\n\n\nCodex can also answer questions or update the PR. Try commenting \"@codex address that feedback\".\n            \n</details>",
      "state": "COMMENTED",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/307#pullrequestreview-4217062180",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/307",
      "author_association": "NONE",
      "_links": {
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/307#pullrequestreview-4217062180"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/307"
        }
      },
      "submitted_at": "2026-05-04T00:47:01Z",
      "commit_id": "4710ca83627fbd4c8959b0a1846a9a6c95d57bb2"
    }
  ],
  "reviewComments": [
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3179013078",
      "pull_request_review_id": 4217051294,
      "id": 3179013078,
      "node_id": "PRRC_kwDOSNUxQM69e-PW",
      "diff_hunk": "@@ -86,3 +86,11 @@ export function githubSlug(value: string): string {\n     .trim()\n     .replace(/\\s/gu, \"-\");\n }\n+\n+export function isCodeFenceDelimiter(line: string): boolean {\n+  return /^(`{3,}|~{3,})/.test(line);",
      "path": "scripts/lib/markdown-links.ts",
      "commit_id": "4710ca83627fbd4c8959b0a1846a9a6c95d57bb2",
      "original_commit_id": "7837322c96af22b36793bd37fe646bb04b4f962f",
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
      "body": "**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Accept up to 3 leading spaces on fence delimiters**\n\n`isCodeFenceDelimiter` only matches fences starting at column 0, but Markdown/CommonMark allows fenced code block delimiters with up to three leading spaces. As a result, `check-markdown-links` will still parse links inside indented fenced blocks and can emit false broken-link errors in real docs (this repo has many `  ```...` fences under lists). The fence guard should treat `^ {0,3}(```|~~~)` as a delimiter so indented fenced content is skipped consistently.\n\nUseful? React with 👍 / 👎.",
      "created_at": "2026-05-04T00:38:14Z",
      "updated_at": "2026-05-04T00:38:14Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/307#discussion_r3179013078",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/307",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3179013078"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/307#discussion_r3179013078"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/307"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3179013078/reactions",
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
      "line": 91,
      "original_line": 91,
      "side": "RIGHT",
      "author_association": "NONE",
      "original_position": 6,
      "position": 6,
      "subject_type": "line"
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3179024613",
      "pull_request_review_id": 4217062180,
      "id": 3179024613,
      "node_id": "PRRC_kwDOSNUxQM69fBDl",
      "diff_hunk": "@@ -86,3 +86,11 @@ export function githubSlug(value: string): string {\n     .trim()\n     .replace(/\\s/gu, \"-\");\n }\n+\n+export function isCodeFenceDelimiter(line: string): boolean {\n+  return /^(`{3,}|~{3,})/.test(line);",
      "path": "scripts/lib/markdown-links.ts",
      "commit_id": "4710ca83627fbd4c8959b0a1846a9a6c95d57bb2",
      "original_commit_id": "4710ca83627fbd4c8959b0a1846a9a6c95d57bb2",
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
      "body": "**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Track fence opener before toggling fenced-block state**\n\n`isCodeFenceDelimiter` treats any line starting with 3+ backticks/tildes as a delimiter, and `check-markdown-links` toggles `inFence` on every match. This closes fences on lines that are valid code content (for example a `~~~` block containing a line starting with ``` or a line like ```ts, which is not a valid closing fence), so subsequent lines inside the code block are scanned for links and can produce false broken-link diagnostics.\n\nUseful? React with 👍 / 👎.",
      "created_at": "2026-05-04T00:47:01Z",
      "updated_at": "2026-05-04T00:47:01Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/307#discussion_r3179024613",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/307",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3179024613"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/307#discussion_r3179024613"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/307"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3179024613/reactions",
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
      "line": 91,
      "original_line": 91,
      "side": "RIGHT",
      "author_association": "NONE",
      "original_position": 6,
      "position": 6,
      "subject_type": "line"
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3179024614",
      "pull_request_review_id": 4217062180,
      "id": 3179024614,
      "node_id": "PRRC_kwDOSNUxQM69fBDm",
      "diff_hunk": "@@ -86,3 +86,11 @@ export function githubSlug(value: string): string {\n     .trim()\n     .replace(/\\s/gu, \"-\");\n }\n+\n+export function isCodeFenceDelimiter(line: string): boolean {\n+  return /^(`{3,}|~{3,})/.test(line);\n+}\n+\n+export function stripInlineCode(line: string): string {\n+  return line.replace(/`+[^`\\n]*`+/g, \"\");",
      "path": "scripts/lib/markdown-links.ts",
      "commit_id": "4710ca83627fbd4c8959b0a1846a9a6c95d57bb2",
      "original_commit_id": "4710ca83627fbd4c8959b0a1846a9a6c95d57bb2",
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
      "body": "**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Handle matching backtick runs when stripping inline code**\n\n`stripInlineCode` removes any backtick run pair without requiring matching delimiter rules, so multi-backtick spans that contain inner backticks can be split into two removals and leave the inner text behind. In cases like `` `[broken](nope.md)` `` the helper leaves `[broken](nope.md)`, causing `check:links` to validate a link that is actually inside inline code and should be ignored.\n\nUseful? React with 👍 / 👎.",
      "created_at": "2026-05-04T00:47:01Z",
      "updated_at": "2026-05-04T00:47:01Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/307#discussion_r3179024614",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/307",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3179024614"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/307#discussion_r3179024614"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/307"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3179024614/reactions",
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
      "line": 95,
      "original_line": 95,
      "side": "RIGHT",
      "author_association": "NONE",
      "original_position": 10,
      "position": 10,
      "subject_type": "line"
    }
  ]
}
```

</details>
