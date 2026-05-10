---
number: 108
kind: pull-request
type: pull-request
type_locked: false
title: "feat(sites): switch product page example to cli-todo (T-V03-007)"
aliases:
  - "feat(sites): switch product page example to cli-todo (T-V03-007)"
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/108
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-05-01T09:55:47Z
updated_at: 2026-05-01T10:06:51Z
closed_at: 2026-05-01T10:06:49Z
comments_count: 0
events_count: 4
locked: false
feature_slug: null
stage: null
roadmap_status: cancelled
draft: false
merged: true
merged_at: 2026-05-01T10:06:49Z
merge_commit_sha: 63a0670f0ae030f1b1571b9e22886b686f08c559
base_ref: main
head_ref: feat/v03-product-page
review_count: 2
review_comments_count: 2
commit_count: 2
changed_files: 1
additions: 32
deletions: 27
tags:
  - kind/pull-request
  - type/pull-request
  - status/cancelled
---

# feat(sites): switch product page example to cli-todo (T-V03-007)

Source: https://github.com/Luis85/agentic-workflow/pull/108

## Body

## Summary

Updates the "From a one-line brief to working code" section of `sites/index.html` to reference the real worked example (`examples/cli-todo/`) shipping with v0.3 instead of the fictional `specs/password-reset/` snippets.

- Section kicker rewritten to point at cli-todo.
- Stage 1 / Stage 3 / Stage 6 cards swapped:
  - Idea: cli-todo brief (capture / list / complete; under two minutes)
  - Requirements: REQ-CLI-001 (Add a task), REQ-CLI-002 (List open tasks) — actual EARS pulled from `examples/cli-todo/requirements.md`
  - Tasks: T-CLI-001..003 (dispatcher tests, dispatcher impl, storage tests) — actual entries pulled from `examples/cli-todo/tasks.md`
- Footer link relabelled "Real example feature" → "Browse every cli-todo artifact" (same target, clearer now that the snippets match).
- Path prefix `examples/cli-todo/` everywhere (cli-todo lives under `examples/`, not `specs/`).

No CSS, structure, or styling changes — only string content and `<code class="artifact-path">` values inside the existing markup.

## Trace

- Refs: `specs/version-0-3-plan/tasks.md` (T-V03-007), `specs/version-0-3-plan/requirements.md` (REQ-V03-006)
- Resolves: issue #88 progress item T-V03-007.

## Test plan

- [x] `grep -n "password-reset\|REQ-AUTH\|T-AUTH\|TEST-AUTH" sites/index.html` returns nothing — no stale refs left.
- [x] `npm run verify` green locally (link check, frontmatter check, product-page check, etc.).
- [ ] Visual eyeball of GitHub Pages once deploy lands; the three artifact cards should render at the same height as before.

🤖 Generated with [Claude Code](https://claude.com/claude-code)

## Comments
_No comments._

## Issue Events

```json
[
  {
    "id": 25067332762,
    "node_id": "HRDE_lADOSNUxQM8AAAABBBsKsc8AAAAF1iEkmg",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25067332762",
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
    "created_at": "2026-05-01T10:06:51Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/108",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/108/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/108/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/108/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/108",
      "id": 4363848369,
      "node_id": "PR_kwDOSNUxQM7XZBtX",
      "number": 108,
      "title": "feat(sites): switch product page example to cli-todo (T-V03-007)",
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
      "created_at": "2026-05-01T09:55:47Z",
      "updated_at": "2026-05-01T10:06:51Z",
      "closed_at": "2026-05-01T10:06:49Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/108",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/108",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/108.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/108.patch",
        "merged_at": "2026-05-01T10:06:49Z"
      },
      "body": "## Summary\n\nUpdates the \"From a one-line brief to working code\" section of `sites/index.html` to reference the real worked example (`examples/cli-todo/`) shipping with v0.3 instead of the fictional `specs/password-reset/` snippets.\n\n- Section kicker rewritten to point at cli-todo.\n- Stage 1 / Stage 3 / Stage 6 cards swapped:\n  - Idea: cli-todo brief (capture / list / complete; under two minutes)\n  - Requirements: REQ-CLI-001 (Add a task), REQ-CLI-002 (List open tasks) — actual EARS pulled from `examples/cli-todo/requirements.md`\n  - Tasks: T-CLI-001..003 (dispatcher tests, dispatcher impl, storage tests) — actual entries pulled from `examples/cli-todo/tasks.md`\n- Footer link relabelled \"Real example feature\" → \"Browse every cli-todo artifact\" (same target, clearer now that the snippets match).\n- Path prefix `examples/cli-todo/` everywhere (cli-todo lives under `examples/`, not `specs/`).\n\nNo CSS, structure, or styling changes — only string content and `<code class=\"artifact-path\">` values inside the existing markup.\n\n## Trace\n\n- Refs: `specs/version-0-3-plan/tasks.md` (T-V03-007), `specs/version-0-3-plan/requirements.md` (REQ-V03-006)\n- Resolves: issue #88 progress item T-V03-007.\n\n## Test plan\n\n- [x] `grep -n \"password-reset\\|REQ-AUTH\\|T-AUTH\\|TEST-AUTH\" sites/index.html` returns nothing — no stale refs left.\n- [x] `npm run verify` green locally (link check, frontmatter check, product-page check, etc.).\n- [ ] Visual eyeball of GitHub Pages once deploy lands; the three artifact cards should render at the same height as before.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/108/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/108/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25067332426,
    "node_id": "CE_lADOSNUxQM8AAAABBBsKsc8AAAAF1iEjSg",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25067332426",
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
    "created_at": "2026-05-01T10:06:50Z",
    "state_reason": null,
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/108",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/108/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/108/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/108/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/108",
      "id": 4363848369,
      "node_id": "PR_kwDOSNUxQM7XZBtX",
      "number": 108,
      "title": "feat(sites): switch product page example to cli-todo (T-V03-007)",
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
      "created_at": "2026-05-01T09:55:47Z",
      "updated_at": "2026-05-01T10:06:51Z",
      "closed_at": "2026-05-01T10:06:49Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/108",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/108",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/108.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/108.patch",
        "merged_at": "2026-05-01T10:06:49Z"
      },
      "body": "## Summary\n\nUpdates the \"From a one-line brief to working code\" section of `sites/index.html` to reference the real worked example (`examples/cli-todo/`) shipping with v0.3 instead of the fictional `specs/password-reset/` snippets.\n\n- Section kicker rewritten to point at cli-todo.\n- Stage 1 / Stage 3 / Stage 6 cards swapped:\n  - Idea: cli-todo brief (capture / list / complete; under two minutes)\n  - Requirements: REQ-CLI-001 (Add a task), REQ-CLI-002 (List open tasks) — actual EARS pulled from `examples/cli-todo/requirements.md`\n  - Tasks: T-CLI-001..003 (dispatcher tests, dispatcher impl, storage tests) — actual entries pulled from `examples/cli-todo/tasks.md`\n- Footer link relabelled \"Real example feature\" → \"Browse every cli-todo artifact\" (same target, clearer now that the snippets match).\n- Path prefix `examples/cli-todo/` everywhere (cli-todo lives under `examples/`, not `specs/`).\n\nNo CSS, structure, or styling changes — only string content and `<code class=\"artifact-path\">` values inside the existing markup.\n\n## Trace\n\n- Refs: `specs/version-0-3-plan/tasks.md` (T-V03-007), `specs/version-0-3-plan/requirements.md` (REQ-V03-006)\n- Resolves: issue #88 progress item T-V03-007.\n\n## Test plan\n\n- [x] `grep -n \"password-reset\\|REQ-AUTH\\|T-AUTH\\|TEST-AUTH\" sites/index.html` returns nothing — no stale refs left.\n- [x] `npm run verify` green locally (link check, frontmatter check, product-page check, etc.).\n- [ ] Visual eyeball of GitHub Pages once deploy lands; the three artifact cards should render at the same height as before.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/108/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/108/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25067332407,
    "node_id": "ME_lADOSNUxQM8AAAABBBsKsc8AAAAF1iEjNw",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25067332407",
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
    "commit_id": "63a0670f0ae030f1b1571b9e22886b686f08c559",
    "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/63a0670f0ae030f1b1571b9e22886b686f08c559",
    "created_at": "2026-05-01T10:06:49Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/108",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/108/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/108/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/108/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/108",
      "id": 4363848369,
      "node_id": "PR_kwDOSNUxQM7XZBtX",
      "number": 108,
      "title": "feat(sites): switch product page example to cli-todo (T-V03-007)",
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
      "created_at": "2026-05-01T09:55:47Z",
      "updated_at": "2026-05-01T10:06:51Z",
      "closed_at": "2026-05-01T10:06:49Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/108",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/108",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/108.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/108.patch",
        "merged_at": "2026-05-01T10:06:49Z"
      },
      "body": "## Summary\n\nUpdates the \"From a one-line brief to working code\" section of `sites/index.html` to reference the real worked example (`examples/cli-todo/`) shipping with v0.3 instead of the fictional `specs/password-reset/` snippets.\n\n- Section kicker rewritten to point at cli-todo.\n- Stage 1 / Stage 3 / Stage 6 cards swapped:\n  - Idea: cli-todo brief (capture / list / complete; under two minutes)\n  - Requirements: REQ-CLI-001 (Add a task), REQ-CLI-002 (List open tasks) — actual EARS pulled from `examples/cli-todo/requirements.md`\n  - Tasks: T-CLI-001..003 (dispatcher tests, dispatcher impl, storage tests) — actual entries pulled from `examples/cli-todo/tasks.md`\n- Footer link relabelled \"Real example feature\" → \"Browse every cli-todo artifact\" (same target, clearer now that the snippets match).\n- Path prefix `examples/cli-todo/` everywhere (cli-todo lives under `examples/`, not `specs/`).\n\nNo CSS, structure, or styling changes — only string content and `<code class=\"artifact-path\">` values inside the existing markup.\n\n## Trace\n\n- Refs: `specs/version-0-3-plan/tasks.md` (T-V03-007), `specs/version-0-3-plan/requirements.md` (REQ-V03-006)\n- Resolves: issue #88 progress item T-V03-007.\n\n## Test plan\n\n- [x] `grep -n \"password-reset\\|REQ-AUTH\\|T-AUTH\\|TEST-AUTH\" sites/index.html` returns nothing — no stale refs left.\n- [x] `npm run verify` green locally (link check, frontmatter check, product-page check, etc.).\n- [ ] Visual eyeball of GitHub Pages once deploy lands; the three artifact cards should render at the same height as before.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/108/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/108/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25067241670,
    "node_id": "REFE_lADOSNUxQM8AAAABBBsKsc8AAAAF1h_Axg",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25067241670",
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
    "commit_id": "68ea00014551983c043f47598d21e93ed877091b",
    "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/68ea00014551983c043f47598d21e93ed877091b",
    "created_at": "2026-05-01T10:01:20Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/108",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/108/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/108/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/108/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/108",
      "id": 4363848369,
      "node_id": "PR_kwDOSNUxQM7XZBtX",
      "number": 108,
      "title": "feat(sites): switch product page example to cli-todo (T-V03-007)",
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
      "created_at": "2026-05-01T09:55:47Z",
      "updated_at": "2026-05-01T10:06:51Z",
      "closed_at": "2026-05-01T10:06:49Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/108",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/108",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/108.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/108.patch",
        "merged_at": "2026-05-01T10:06:49Z"
      },
      "body": "## Summary\n\nUpdates the \"From a one-line brief to working code\" section of `sites/index.html` to reference the real worked example (`examples/cli-todo/`) shipping with v0.3 instead of the fictional `specs/password-reset/` snippets.\n\n- Section kicker rewritten to point at cli-todo.\n- Stage 1 / Stage 3 / Stage 6 cards swapped:\n  - Idea: cli-todo brief (capture / list / complete; under two minutes)\n  - Requirements: REQ-CLI-001 (Add a task), REQ-CLI-002 (List open tasks) — actual EARS pulled from `examples/cli-todo/requirements.md`\n  - Tasks: T-CLI-001..003 (dispatcher tests, dispatcher impl, storage tests) — actual entries pulled from `examples/cli-todo/tasks.md`\n- Footer link relabelled \"Real example feature\" → \"Browse every cli-todo artifact\" (same target, clearer now that the snippets match).\n- Path prefix `examples/cli-todo/` everywhere (cli-todo lives under `examples/`, not `specs/`).\n\nNo CSS, structure, or styling changes — only string content and `<code class=\"artifact-path\">` values inside the existing markup.\n\n## Trace\n\n- Refs: `specs/version-0-3-plan/tasks.md` (T-V03-007), `specs/version-0-3-plan/requirements.md` (REQ-V03-006)\n- Resolves: issue #88 progress item T-V03-007.\n\n## Test plan\n\n- [x] `grep -n \"password-reset\\|REQ-AUTH\\|T-AUTH\\|TEST-AUTH\" sites/index.html` returns nothing — no stale refs left.\n- [x] `npm run verify` green locally (link check, frontmatter check, product-page check, etc.).\n- [ ] Visual eyeball of GitHub Pages once deploy lands; the three artifact cards should render at the same height as before.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/108/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/108/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  }
]
```

## Reviews

### Review 4210774939

- Author: chatgpt-codex-connector[bot]
- State: COMMENTED
- Commit: 1d67e7db24b6218669ec41d7473a276fa5b83773
- Submitted: 2026-05-01T09:57:39Z
- URL: https://github.com/Luis85/agentic-workflow/pull/108#pullrequestreview-4210774939


### 💡 Codex Review

Here are some automated review suggestions for this pull request.

**Reviewed commit:** `1d67e7db24`
    

<details> <summary>ℹ️ About Codex in GitHub</summary>
<br/>

[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you
- Open a pull request for review
- Mark a draft as ready
- Comment "@codex review".

If Codex has suggestions, it will comment; otherwise it will react with 👍.




Codex can also answer questions or update the PR. Try commenting "@codex address that feedback".
            
</details>

### Review 4210782860

- Author: Luis85
- State: COMMENTED
- Commit: 68ea00014551983c043f47598d21e93ed877091b
- Submitted: 2026-05-01T10:01:26Z
- URL: https://github.com/Luis85/agentic-workflow/pull/108#pullrequestreview-4210782860

_No body._

## Review Comments

### Review Comment 3172811762

- Author: chatgpt-codex-connector[bot]
- Path: sites/index.html
- Line: 607
- Commit: 1d67e7db24b6218669ec41d7473a276fa5b83773
- Created: 2026-05-01T09:57:39Z
- Updated: 2026-05-01T09:57:39Z
- URL: https://github.com/Luis85/agentic-workflow/pull/108#discussion_r3172811762

```diff
@@ -553,65 +553,70 @@ <h2 id="repo-title">What you get in the repository.</h2>
       <section class="section example-section" id="example" aria-labelledby="example-title">
         <div class="section-header">
           <h2 id="example-title">From a one-line brief to working code.</h2>
-          <p class="section-kicker">A walk-through of one fabricated feature &mdash; password reset by email. Each stage produces a Markdown artifact with stable IDs that flow forward to the next.</p>
+          <p class="section-kicker">A walk-through of the worked CLI todo example &mdash; the smallest realistic feature you can read end to end. Each stage produces a Markdown artifact with stable IDs that flow forward to the next.</p>
         </div>
         <div class="artifact-chain" aria-label="Three example artifacts produced in sequence">
           <figure class="artifact-card">
             <header class="artifact-card-head">
               <span class="artifact-step">Stage 1 &middot; Idea</span>
-              <code class="artifact-path">specs/password-reset/idea.md</code>
+              <code class="artifact-path">examples/cli-todo/idea.md</code>
             </header>
-<pre class="artifact-source"><span class="md-h1"># Idea: Password reset</span>
+<pre class="artifact-source"><span class="md-h1"># Idea: CLI todo app</span>
 
 <span class="md-h2">## Brief</span>
-Users who forget their password should
-recover access without a support ticket.
+Solo engineers want to capture, list,
+and complete short-lived tasks without
+leaving the shell.
 
 <span class="md-h2">## User</span>
-Existing account holders, locked out.
+Terminal-native engineers; contributors
+reading this kit's worked example.
 
 <span class="md-h2">## Outcome</span>
-Self-service via a one-time link expiring
-in 30 minutes.</pre>
+A `todo` binary with add, list, done,
+rm. First add &rarr; list &rarr; done in
+under two minutes.</pre>
           </figure>
           <figure class="artifact-card">
             <header class="artifact-card-head">
               <span class="artifact-step">Stage 3 &middot; Requirements</span>
-              <code class="artifact-path">specs/password-reset/requirements.md</code>
+              <code class="artifact-path">examples/cli-todo/requirements.md</code>
             </header>
-<pre class="artifact-source"><span class="md-h1"># Requirements: Password reset</span>
+<pre class="artifact-source"><span class="md-h1"># Requirements: CLI todo app</span>
 
-<span class="md-id">REQ-AUTH-001</span>
-<span class="md-em">While</span> the user is signed out,
-<span class="md-em">when</span> they tap &ldquo;Forgot password,&rdquo;
-<span class="md-em">the system shall</span> open the email form.
+<span class="md-id">REQ-CLI-001</span>
+<span class="md-em">When</span> the user invokes `todo add`
+with a non-empty text argument,
+<span class="md-em">the CLI shall</span> create a new task
+with a unique sequential ID and persist
+it for later `todo list` calls.
 
-<span class="md-id">REQ-AUTH-002</span>
-<span class="md-em">When</span> an email matching a known account
-is submitted, <span class="md-em">the system shall</span>
-send a one-time link valid for 30 minutes.</pre>
+<span class="md-id">REQ-CLI-002</span>
+<span class="md-em">When</span> the user invokes `todo list`,
+<span class="md-em">the CLI shall</span> display every open
+task on its own line.</pre>
           </figure>
           <figure class="artifact-card">
             <header class="artifact-card-head">
               <span class="artifact-step">Stage 6 &middot; Tasks</span>
-              <code class="artifact-path">specs/password-reset/tasks.md</code>
+              <code class="artifact-path">examples/cli-todo/tasks.md</code>
             </header>
-<pre class="artifact-source"><span class="md-h1"># Tasks: Password reset</span>
+<pre class="artifact-source"><span class="md-h1"># Tasks: CLI todo app</span>
 
-<span class="md-id">T-AUTH-014</span>  Email-entry form
-  owner: dev   &rarr; <span class="md-id">REQ-AUTH-001</span>
+<span class="md-id">T-CLI-001</span>  Dispatcher and help tests
+  owner: qa    &rarr; <span class="md-id">REQ-CLI-006</span>, <span class="md-id">REQ-CLI-012</span>
```

**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Keep requirement IDs consistent across example cards**

The updated Stage 6 task snippet references `REQ-CLI-006`/`REQ-CLI-012` (and later `REQ-CLI-007`/`REQ-CLI-009`), while the Stage 3 requirements card in the same example shows only `REQ-CLI-001` and `REQ-CLI-002`. Because this section explicitly teaches traceability (“REQ to T to TEST”), the mismatch breaks the demonstrated chain and makes the walkthrough internally inconsistent for readers trying to follow IDs across stages.

Useful? React with 👍 / 👎.

### Review Comment 3172820004

- Author: Luis85
- Path: sites/index.html
- Line: 607
- Commit: 1d67e7db24b6218669ec41d7473a276fa5b83773
- Created: 2026-05-01T10:01:26Z
- Updated: 2026-05-01T10:01:26Z
- URL: https://github.com/Luis85/agentic-workflow/pull/108#discussion_r3172820004

```diff
@@ -553,65 +553,70 @@ <h2 id="repo-title">What you get in the repository.</h2>
       <section class="section example-section" id="example" aria-labelledby="example-title">
         <div class="section-header">
           <h2 id="example-title">From a one-line brief to working code.</h2>
-          <p class="section-kicker">A walk-through of one fabricated feature &mdash; password reset by email. Each stage produces a Markdown artifact with stable IDs that flow forward to the next.</p>
+          <p class="section-kicker">A walk-through of the worked CLI todo example &mdash; the smallest realistic feature you can read end to end. Each stage produces a Markdown artifact with stable IDs that flow forward to the next.</p>
         </div>
         <div class="artifact-chain" aria-label="Three example artifacts produced in sequence">
           <figure class="artifact-card">
             <header class="artifact-card-head">
               <span class="artifact-step">Stage 1 &middot; Idea</span>
-              <code class="artifact-path">specs/password-reset/idea.md</code>
+              <code class="artifact-path">examples/cli-todo/idea.md</code>
             </header>
-<pre class="artifact-source"><span class="md-h1"># Idea: Password reset</span>
+<pre class="artifact-source"><span class="md-h1"># Idea: CLI todo app</span>
 
 <span class="md-h2">## Brief</span>
-Users who forget their password should
-recover access without a support ticket.
+Solo engineers want to capture, list,
+and complete short-lived tasks without
+leaving the shell.
 
 <span class="md-h2">## User</span>
-Existing account holders, locked out.
+Terminal-native engineers; contributors
+reading this kit's worked example.
 
 <span class="md-h2">## Outcome</span>
-Self-service via a one-time link expiring
-in 30 minutes.</pre>
+A `todo` binary with add, list, done,
+rm. First add &rarr; list &rarr; done in
+under two minutes.</pre>
           </figure>
           <figure class="artifact-card">
             <header class="artifact-card-head">
               <span class="artifact-step">Stage 3 &middot; Requirements</span>
-              <code class="artifact-path">specs/password-reset/requirements.md</code>
+              <code class="artifact-path">examples/cli-todo/requirements.md</code>
             </header>
-<pre class="artifact-source"><span class="md-h1"># Requirements: Password reset</span>
+<pre class="artifact-source"><span class="md-h1"># Requirements: CLI todo app</span>
 
-<span class="md-id">REQ-AUTH-001</span>
-<span class="md-em">While</span> the user is signed out,
-<span class="md-em">when</span> they tap &ldquo;Forgot password,&rdquo;
-<span class="md-em">the system shall</span> open the email form.
+<span class="md-id">REQ-CLI-001</span>
+<span class="md-em">When</span> the user invokes `todo add`
+with a non-empty text argument,
+<span class="md-em">the CLI shall</span> create a new task
+with a unique sequential ID and persist
+it for later `todo list` calls.
 
-<span class="md-id">REQ-AUTH-002</span>
-<span class="md-em">When</span> an email matching a known account
-is submitted, <span class="md-em">the system shall</span>
-send a one-time link valid for 30 minutes.</pre>
+<span class="md-id">REQ-CLI-002</span>
+<span class="md-em">When</span> the user invokes `todo list`,
+<span class="md-em">the CLI shall</span> display every open
+task on its own line.</pre>
           </figure>
           <figure class="artifact-card">
             <header class="artifact-card-head">
               <span class="artifact-step">Stage 6 &middot; Tasks</span>
-              <code class="artifact-path">specs/password-reset/tasks.md</code>
+              <code class="artifact-path">examples/cli-todo/tasks.md</code>
             </header>
-<pre class="artifact-source"><span class="md-h1"># Tasks: Password reset</span>
+<pre class="artifact-source"><span class="md-h1"># Tasks: CLI todo app</span>
 
-<span class="md-id">T-AUTH-014</span>  Email-entry form
-  owner: dev   &rarr; <span class="md-id">REQ-AUTH-001</span>
+<span class="md-id">T-CLI-001</span>  Dispatcher and help tests
+  owner: qa    &rarr; <span class="md-id">REQ-CLI-006</span>, <span class="md-id">REQ-CLI-012</span>
```

Fixed in 68ea000. Stage 6 task card now uses T-CLI-007 / T-CLI-008 / T-CLI-009 — three real cli-todo tasks whose Satisfies fields all include REQ-CLI-001 and REQ-CLI-002. Stage 3 requirements card and Stage 6 tasks card now share IDs, so the REQ → T → TEST chain the section teaches is internally consistent.

## Raw API Payload

<details>
<summary>JSON snapshot</summary>

```json
{
  "type": "pull_request",
  "item": {
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/108",
    "id": 3613662039,
    "node_id": "PR_kwDOSNUxQM7XZBtX",
    "html_url": "https://github.com/Luis85/agentic-workflow/pull/108",
    "diff_url": "https://github.com/Luis85/agentic-workflow/pull/108.diff",
    "patch_url": "https://github.com/Luis85/agentic-workflow/pull/108.patch",
    "issue_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/108",
    "number": 108,
    "state": "closed",
    "locked": false,
    "title": "feat(sites): switch product page example to cli-todo (T-V03-007)",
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
    "body": "## Summary\n\nUpdates the \"From a one-line brief to working code\" section of `sites/index.html` to reference the real worked example (`examples/cli-todo/`) shipping with v0.3 instead of the fictional `specs/password-reset/` snippets.\n\n- Section kicker rewritten to point at cli-todo.\n- Stage 1 / Stage 3 / Stage 6 cards swapped:\n  - Idea: cli-todo brief (capture / list / complete; under two minutes)\n  - Requirements: REQ-CLI-001 (Add a task), REQ-CLI-002 (List open tasks) — actual EARS pulled from `examples/cli-todo/requirements.md`\n  - Tasks: T-CLI-001..003 (dispatcher tests, dispatcher impl, storage tests) — actual entries pulled from `examples/cli-todo/tasks.md`\n- Footer link relabelled \"Real example feature\" → \"Browse every cli-todo artifact\" (same target, clearer now that the snippets match).\n- Path prefix `examples/cli-todo/` everywhere (cli-todo lives under `examples/`, not `specs/`).\n\nNo CSS, structure, or styling changes — only string content and `<code class=\"artifact-path\">` values inside the existing markup.\n\n## Trace\n\n- Refs: `specs/version-0-3-plan/tasks.md` (T-V03-007), `specs/version-0-3-plan/requirements.md` (REQ-V03-006)\n- Resolves: issue #88 progress item T-V03-007.\n\n## Test plan\n\n- [x] `grep -n \"password-reset\\|REQ-AUTH\\|T-AUTH\\|TEST-AUTH\" sites/index.html` returns nothing — no stale refs left.\n- [x] `npm run verify` green locally (link check, frontmatter check, product-page check, etc.).\n- [ ] Visual eyeball of GitHub Pages once deploy lands; the three artifact cards should render at the same height as before.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
    "created_at": "2026-05-01T09:55:47Z",
    "updated_at": "2026-05-01T10:06:51Z",
    "closed_at": "2026-05-01T10:06:49Z",
    "merged_at": "2026-05-01T10:06:49Z",
    "merge_commit_sha": "63a0670f0ae030f1b1571b9e22886b686f08c559",
    "assignees": [],
    "requested_reviewers": [],
    "requested_teams": [],
    "labels": [],
    "milestone": null,
    "draft": false,
    "commits_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/108/commits",
    "review_comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/108/comments",
    "review_comment_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments{/number}",
    "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/108/comments",
    "statuses_url": "https://api.github.com/repos/Luis85/agentic-workflow/statuses/68ea00014551983c043f47598d21e93ed877091b",
    "head": {
      "label": "Luis85:feat/v03-product-page",
      "ref": "feat/v03-product-page",
      "sha": "68ea00014551983c043f47598d21e93ed877091b",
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
      "sha": "9b94f067de4045f147555b3491fcb5424aeb0127",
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
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/108"
      },
      "html": {
        "href": "https://github.com/Luis85/agentic-workflow/pull/108"
      },
      "issue": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/issues/108"
      },
      "comments": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/issues/108/comments"
      },
      "review_comments": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/108/comments"
      },
      "review_comment": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments{/number}"
      },
      "commits": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/108/commits"
      },
      "statuses": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/statuses/68ea00014551983c043f47598d21e93ed877091b"
      }
    },
    "author_association": "OWNER",
    "auto_merge": null,
    "assignee": null,
    "active_lock_reason": null,
    "commits": 2,
    "changed_files": 1,
    "additions": 32,
    "deletions": 27
  },
  "comments": [],
  "events": [
    {
      "id": 25067332762,
      "node_id": "HRDE_lADOSNUxQM8AAAABBBsKsc8AAAAF1iEkmg",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25067332762",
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
      "created_at": "2026-05-01T10:06:51Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/108",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/108/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/108/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/108/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/108",
        "id": 4363848369,
        "node_id": "PR_kwDOSNUxQM7XZBtX",
        "number": 108,
        "title": "feat(sites): switch product page example to cli-todo (T-V03-007)",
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
        "created_at": "2026-05-01T09:55:47Z",
        "updated_at": "2026-05-01T10:06:51Z",
        "closed_at": "2026-05-01T10:06:49Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/108",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/108",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/108.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/108.patch",
          "merged_at": "2026-05-01T10:06:49Z"
        },
        "body": "## Summary\n\nUpdates the \"From a one-line brief to working code\" section of `sites/index.html` to reference the real worked example (`examples/cli-todo/`) shipping with v0.3 instead of the fictional `specs/password-reset/` snippets.\n\n- Section kicker rewritten to point at cli-todo.\n- Stage 1 / Stage 3 / Stage 6 cards swapped:\n  - Idea: cli-todo brief (capture / list / complete; under two minutes)\n  - Requirements: REQ-CLI-001 (Add a task), REQ-CLI-002 (List open tasks) — actual EARS pulled from `examples/cli-todo/requirements.md`\n  - Tasks: T-CLI-001..003 (dispatcher tests, dispatcher impl, storage tests) — actual entries pulled from `examples/cli-todo/tasks.md`\n- Footer link relabelled \"Real example feature\" → \"Browse every cli-todo artifact\" (same target, clearer now that the snippets match).\n- Path prefix `examples/cli-todo/` everywhere (cli-todo lives under `examples/`, not `specs/`).\n\nNo CSS, structure, or styling changes — only string content and `<code class=\"artifact-path\">` values inside the existing markup.\n\n## Trace\n\n- Refs: `specs/version-0-3-plan/tasks.md` (T-V03-007), `specs/version-0-3-plan/requirements.md` (REQ-V03-006)\n- Resolves: issue #88 progress item T-V03-007.\n\n## Test plan\n\n- [x] `grep -n \"password-reset\\|REQ-AUTH\\|T-AUTH\\|TEST-AUTH\" sites/index.html` returns nothing — no stale refs left.\n- [x] `npm run verify` green locally (link check, frontmatter check, product-page check, etc.).\n- [ ] Visual eyeball of GitHub Pages once deploy lands; the three artifact cards should render at the same height as before.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/108/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/108/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25067332426,
      "node_id": "CE_lADOSNUxQM8AAAABBBsKsc8AAAAF1iEjSg",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25067332426",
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
      "created_at": "2026-05-01T10:06:50Z",
      "state_reason": null,
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/108",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/108/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/108/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/108/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/108",
        "id": 4363848369,
        "node_id": "PR_kwDOSNUxQM7XZBtX",
        "number": 108,
        "title": "feat(sites): switch product page example to cli-todo (T-V03-007)",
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
        "created_at": "2026-05-01T09:55:47Z",
        "updated_at": "2026-05-01T10:06:51Z",
        "closed_at": "2026-05-01T10:06:49Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/108",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/108",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/108.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/108.patch",
          "merged_at": "2026-05-01T10:06:49Z"
        },
        "body": "## Summary\n\nUpdates the \"From a one-line brief to working code\" section of `sites/index.html` to reference the real worked example (`examples/cli-todo/`) shipping with v0.3 instead of the fictional `specs/password-reset/` snippets.\n\n- Section kicker rewritten to point at cli-todo.\n- Stage 1 / Stage 3 / Stage 6 cards swapped:\n  - Idea: cli-todo brief (capture / list / complete; under two minutes)\n  - Requirements: REQ-CLI-001 (Add a task), REQ-CLI-002 (List open tasks) — actual EARS pulled from `examples/cli-todo/requirements.md`\n  - Tasks: T-CLI-001..003 (dispatcher tests, dispatcher impl, storage tests) — actual entries pulled from `examples/cli-todo/tasks.md`\n- Footer link relabelled \"Real example feature\" → \"Browse every cli-todo artifact\" (same target, clearer now that the snippets match).\n- Path prefix `examples/cli-todo/` everywhere (cli-todo lives under `examples/`, not `specs/`).\n\nNo CSS, structure, or styling changes — only string content and `<code class=\"artifact-path\">` values inside the existing markup.\n\n## Trace\n\n- Refs: `specs/version-0-3-plan/tasks.md` (T-V03-007), `specs/version-0-3-plan/requirements.md` (REQ-V03-006)\n- Resolves: issue #88 progress item T-V03-007.\n\n## Test plan\n\n- [x] `grep -n \"password-reset\\|REQ-AUTH\\|T-AUTH\\|TEST-AUTH\" sites/index.html` returns nothing — no stale refs left.\n- [x] `npm run verify` green locally (link check, frontmatter check, product-page check, etc.).\n- [ ] Visual eyeball of GitHub Pages once deploy lands; the three artifact cards should render at the same height as before.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/108/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/108/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25067332407,
      "node_id": "ME_lADOSNUxQM8AAAABBBsKsc8AAAAF1iEjNw",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25067332407",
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
      "commit_id": "63a0670f0ae030f1b1571b9e22886b686f08c559",
      "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/63a0670f0ae030f1b1571b9e22886b686f08c559",
      "created_at": "2026-05-01T10:06:49Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/108",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/108/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/108/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/108/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/108",
        "id": 4363848369,
        "node_id": "PR_kwDOSNUxQM7XZBtX",
        "number": 108,
        "title": "feat(sites): switch product page example to cli-todo (T-V03-007)",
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
        "created_at": "2026-05-01T09:55:47Z",
        "updated_at": "2026-05-01T10:06:51Z",
        "closed_at": "2026-05-01T10:06:49Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/108",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/108",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/108.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/108.patch",
          "merged_at": "2026-05-01T10:06:49Z"
        },
        "body": "## Summary\n\nUpdates the \"From a one-line brief to working code\" section of `sites/index.html` to reference the real worked example (`examples/cli-todo/`) shipping with v0.3 instead of the fictional `specs/password-reset/` snippets.\n\n- Section kicker rewritten to point at cli-todo.\n- Stage 1 / Stage 3 / Stage 6 cards swapped:\n  - Idea: cli-todo brief (capture / list / complete; under two minutes)\n  - Requirements: REQ-CLI-001 (Add a task), REQ-CLI-002 (List open tasks) — actual EARS pulled from `examples/cli-todo/requirements.md`\n  - Tasks: T-CLI-001..003 (dispatcher tests, dispatcher impl, storage tests) — actual entries pulled from `examples/cli-todo/tasks.md`\n- Footer link relabelled \"Real example feature\" → \"Browse every cli-todo artifact\" (same target, clearer now that the snippets match).\n- Path prefix `examples/cli-todo/` everywhere (cli-todo lives under `examples/`, not `specs/`).\n\nNo CSS, structure, or styling changes — only string content and `<code class=\"artifact-path\">` values inside the existing markup.\n\n## Trace\n\n- Refs: `specs/version-0-3-plan/tasks.md` (T-V03-007), `specs/version-0-3-plan/requirements.md` (REQ-V03-006)\n- Resolves: issue #88 progress item T-V03-007.\n\n## Test plan\n\n- [x] `grep -n \"password-reset\\|REQ-AUTH\\|T-AUTH\\|TEST-AUTH\" sites/index.html` returns nothing — no stale refs left.\n- [x] `npm run verify` green locally (link check, frontmatter check, product-page check, etc.).\n- [ ] Visual eyeball of GitHub Pages once deploy lands; the three artifact cards should render at the same height as before.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/108/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/108/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25067241670,
      "node_id": "REFE_lADOSNUxQM8AAAABBBsKsc8AAAAF1h_Axg",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25067241670",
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
      "commit_id": "68ea00014551983c043f47598d21e93ed877091b",
      "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/68ea00014551983c043f47598d21e93ed877091b",
      "created_at": "2026-05-01T10:01:20Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/108",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/108/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/108/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/108/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/108",
        "id": 4363848369,
        "node_id": "PR_kwDOSNUxQM7XZBtX",
        "number": 108,
        "title": "feat(sites): switch product page example to cli-todo (T-V03-007)",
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
        "created_at": "2026-05-01T09:55:47Z",
        "updated_at": "2026-05-01T10:06:51Z",
        "closed_at": "2026-05-01T10:06:49Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/108",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/108",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/108.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/108.patch",
          "merged_at": "2026-05-01T10:06:49Z"
        },
        "body": "## Summary\n\nUpdates the \"From a one-line brief to working code\" section of `sites/index.html` to reference the real worked example (`examples/cli-todo/`) shipping with v0.3 instead of the fictional `specs/password-reset/` snippets.\n\n- Section kicker rewritten to point at cli-todo.\n- Stage 1 / Stage 3 / Stage 6 cards swapped:\n  - Idea: cli-todo brief (capture / list / complete; under two minutes)\n  - Requirements: REQ-CLI-001 (Add a task), REQ-CLI-002 (List open tasks) — actual EARS pulled from `examples/cli-todo/requirements.md`\n  - Tasks: T-CLI-001..003 (dispatcher tests, dispatcher impl, storage tests) — actual entries pulled from `examples/cli-todo/tasks.md`\n- Footer link relabelled \"Real example feature\" → \"Browse every cli-todo artifact\" (same target, clearer now that the snippets match).\n- Path prefix `examples/cli-todo/` everywhere (cli-todo lives under `examples/`, not `specs/`).\n\nNo CSS, structure, or styling changes — only string content and `<code class=\"artifact-path\">` values inside the existing markup.\n\n## Trace\n\n- Refs: `specs/version-0-3-plan/tasks.md` (T-V03-007), `specs/version-0-3-plan/requirements.md` (REQ-V03-006)\n- Resolves: issue #88 progress item T-V03-007.\n\n## Test plan\n\n- [x] `grep -n \"password-reset\\|REQ-AUTH\\|T-AUTH\\|TEST-AUTH\" sites/index.html` returns nothing — no stale refs left.\n- [x] `npm run verify` green locally (link check, frontmatter check, product-page check, etc.).\n- [ ] Visual eyeball of GitHub Pages once deploy lands; the three artifact cards should render at the same height as before.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/108/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/108/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    }
  ],
  "reviews": [
    {
      "id": 4210774939,
      "node_id": "PRR_kwDOSNUxQM76-1Ob",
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
      "body": "\n### 💡 Codex Review\n\nHere are some automated review suggestions for this pull request.\n\n**Reviewed commit:** `1d67e7db24`\n    \n\n<details> <summary>ℹ️ About Codex in GitHub</summary>\n<br/>\n\n[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you\n- Open a pull request for review\n- Mark a draft as ready\n- Comment \"@codex review\".\n\nIf Codex has suggestions, it will comment; otherwise it will react with 👍.\n\n\n\n\nCodex can also answer questions or update the PR. Try commenting \"@codex address that feedback\".\n            \n</details>",
      "state": "COMMENTED",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/108#pullrequestreview-4210774939",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/108",
      "author_association": "NONE",
      "_links": {
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/108#pullrequestreview-4210774939"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/108"
        }
      },
      "submitted_at": "2026-05-01T09:57:39Z",
      "commit_id": "1d67e7db24b6218669ec41d7473a276fa5b83773"
    },
    {
      "id": 4210782860,
      "node_id": "PRR_kwDOSNUxQM76-3KM",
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
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/108#pullrequestreview-4210782860",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/108",
      "author_association": "OWNER",
      "_links": {
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/108#pullrequestreview-4210782860"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/108"
        }
      },
      "submitted_at": "2026-05-01T10:01:26Z",
      "commit_id": "68ea00014551983c043f47598d21e93ed877091b"
    }
  ],
  "reviewComments": [
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3172811762",
      "pull_request_review_id": 4210774939,
      "id": 3172811762,
      "node_id": "PRRC_kwDOSNUxQM69HUPy",
      "diff_hunk": "@@ -553,65 +553,70 @@ <h2 id=\"repo-title\">What you get in the repository.</h2>\n       <section class=\"section example-section\" id=\"example\" aria-labelledby=\"example-title\">\n         <div class=\"section-header\">\n           <h2 id=\"example-title\">From a one-line brief to working code.</h2>\n-          <p class=\"section-kicker\">A walk-through of one fabricated feature &mdash; password reset by email. Each stage produces a Markdown artifact with stable IDs that flow forward to the next.</p>\n+          <p class=\"section-kicker\">A walk-through of the worked CLI todo example &mdash; the smallest realistic feature you can read end to end. Each stage produces a Markdown artifact with stable IDs that flow forward to the next.</p>\n         </div>\n         <div class=\"artifact-chain\" aria-label=\"Three example artifacts produced in sequence\">\n           <figure class=\"artifact-card\">\n             <header class=\"artifact-card-head\">\n               <span class=\"artifact-step\">Stage 1 &middot; Idea</span>\n-              <code class=\"artifact-path\">specs/password-reset/idea.md</code>\n+              <code class=\"artifact-path\">examples/cli-todo/idea.md</code>\n             </header>\n-<pre class=\"artifact-source\"><span class=\"md-h1\"># Idea: Password reset</span>\n+<pre class=\"artifact-source\"><span class=\"md-h1\"># Idea: CLI todo app</span>\n \n <span class=\"md-h2\">## Brief</span>\n-Users who forget their password should\n-recover access without a support ticket.\n+Solo engineers want to capture, list,\n+and complete short-lived tasks without\n+leaving the shell.\n \n <span class=\"md-h2\">## User</span>\n-Existing account holders, locked out.\n+Terminal-native engineers; contributors\n+reading this kit's worked example.\n \n <span class=\"md-h2\">## Outcome</span>\n-Self-service via a one-time link expiring\n-in 30 minutes.</pre>\n+A `todo` binary with add, list, done,\n+rm. First add &rarr; list &rarr; done in\n+under two minutes.</pre>\n           </figure>\n           <figure class=\"artifact-card\">\n             <header class=\"artifact-card-head\">\n               <span class=\"artifact-step\">Stage 3 &middot; Requirements</span>\n-              <code class=\"artifact-path\">specs/password-reset/requirements.md</code>\n+              <code class=\"artifact-path\">examples/cli-todo/requirements.md</code>\n             </header>\n-<pre class=\"artifact-source\"><span class=\"md-h1\"># Requirements: Password reset</span>\n+<pre class=\"artifact-source\"><span class=\"md-h1\"># Requirements: CLI todo app</span>\n \n-<span class=\"md-id\">REQ-AUTH-001</span>\n-<span class=\"md-em\">While</span> the user is signed out,\n-<span class=\"md-em\">when</span> they tap &ldquo;Forgot password,&rdquo;\n-<span class=\"md-em\">the system shall</span> open the email form.\n+<span class=\"md-id\">REQ-CLI-001</span>\n+<span class=\"md-em\">When</span> the user invokes `todo add`\n+with a non-empty text argument,\n+<span class=\"md-em\">the CLI shall</span> create a new task\n+with a unique sequential ID and persist\n+it for later `todo list` calls.\n \n-<span class=\"md-id\">REQ-AUTH-002</span>\n-<span class=\"md-em\">When</span> an email matching a known account\n-is submitted, <span class=\"md-em\">the system shall</span>\n-send a one-time link valid for 30 minutes.</pre>\n+<span class=\"md-id\">REQ-CLI-002</span>\n+<span class=\"md-em\">When</span> the user invokes `todo list`,\n+<span class=\"md-em\">the CLI shall</span> display every open\n+task on its own line.</pre>\n           </figure>\n           <figure class=\"artifact-card\">\n             <header class=\"artifact-card-head\">\n               <span class=\"artifact-step\">Stage 6 &middot; Tasks</span>\n-              <code class=\"artifact-path\">specs/password-reset/tasks.md</code>\n+              <code class=\"artifact-path\">examples/cli-todo/tasks.md</code>\n             </header>\n-<pre class=\"artifact-source\"><span class=\"md-h1\"># Tasks: Password reset</span>\n+<pre class=\"artifact-source\"><span class=\"md-h1\"># Tasks: CLI todo app</span>\n \n-<span class=\"md-id\">T-AUTH-014</span>  Email-entry form\n-  owner: dev   &rarr; <span class=\"md-id\">REQ-AUTH-001</span>\n+<span class=\"md-id\">T-CLI-001</span>  Dispatcher and help tests\n+  owner: qa    &rarr; <span class=\"md-id\">REQ-CLI-006</span>, <span class=\"md-id\">REQ-CLI-012</span>",
      "path": "sites/index.html",
      "commit_id": "1d67e7db24b6218669ec41d7473a276fa5b83773",
      "original_commit_id": "1d67e7db24b6218669ec41d7473a276fa5b83773",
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
      "body": "**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Keep requirement IDs consistent across example cards**\n\nThe updated Stage 6 task snippet references `REQ-CLI-006`/`REQ-CLI-012` (and later `REQ-CLI-007`/`REQ-CLI-009`), while the Stage 3 requirements card in the same example shows only `REQ-CLI-001` and `REQ-CLI-002`. Because this section explicitly teaches traceability (“REQ to T to TEST”), the mismatch breaks the demonstrated chain and makes the walkthrough internally inconsistent for readers trying to follow IDs across stages.\n\nUseful? React with 👍 / 👎.",
      "created_at": "2026-05-01T09:57:39Z",
      "updated_at": "2026-05-01T09:57:39Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/108#discussion_r3172811762",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/108",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3172811762"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/108#discussion_r3172811762"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/108"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3172811762/reactions",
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
      "original_line": 607,
      "side": "RIGHT",
      "author_association": "NONE",
      "original_position": 77,
      "position": 1,
      "subject_type": "line"
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3172820004",
      "pull_request_review_id": 4210782860,
      "id": 3172820004,
      "node_id": "PRRC_kwDOSNUxQM69HWQk",
      "diff_hunk": "@@ -553,65 +553,70 @@ <h2 id=\"repo-title\">What you get in the repository.</h2>\n       <section class=\"section example-section\" id=\"example\" aria-labelledby=\"example-title\">\n         <div class=\"section-header\">\n           <h2 id=\"example-title\">From a one-line brief to working code.</h2>\n-          <p class=\"section-kicker\">A walk-through of one fabricated feature &mdash; password reset by email. Each stage produces a Markdown artifact with stable IDs that flow forward to the next.</p>\n+          <p class=\"section-kicker\">A walk-through of the worked CLI todo example &mdash; the smallest realistic feature you can read end to end. Each stage produces a Markdown artifact with stable IDs that flow forward to the next.</p>\n         </div>\n         <div class=\"artifact-chain\" aria-label=\"Three example artifacts produced in sequence\">\n           <figure class=\"artifact-card\">\n             <header class=\"artifact-card-head\">\n               <span class=\"artifact-step\">Stage 1 &middot; Idea</span>\n-              <code class=\"artifact-path\">specs/password-reset/idea.md</code>\n+              <code class=\"artifact-path\">examples/cli-todo/idea.md</code>\n             </header>\n-<pre class=\"artifact-source\"><span class=\"md-h1\"># Idea: Password reset</span>\n+<pre class=\"artifact-source\"><span class=\"md-h1\"># Idea: CLI todo app</span>\n \n <span class=\"md-h2\">## Brief</span>\n-Users who forget their password should\n-recover access without a support ticket.\n+Solo engineers want to capture, list,\n+and complete short-lived tasks without\n+leaving the shell.\n \n <span class=\"md-h2\">## User</span>\n-Existing account holders, locked out.\n+Terminal-native engineers; contributors\n+reading this kit's worked example.\n \n <span class=\"md-h2\">## Outcome</span>\n-Self-service via a one-time link expiring\n-in 30 minutes.</pre>\n+A `todo` binary with add, list, done,\n+rm. First add &rarr; list &rarr; done in\n+under two minutes.</pre>\n           </figure>\n           <figure class=\"artifact-card\">\n             <header class=\"artifact-card-head\">\n               <span class=\"artifact-step\">Stage 3 &middot; Requirements</span>\n-              <code class=\"artifact-path\">specs/password-reset/requirements.md</code>\n+              <code class=\"artifact-path\">examples/cli-todo/requirements.md</code>\n             </header>\n-<pre class=\"artifact-source\"><span class=\"md-h1\"># Requirements: Password reset</span>\n+<pre class=\"artifact-source\"><span class=\"md-h1\"># Requirements: CLI todo app</span>\n \n-<span class=\"md-id\">REQ-AUTH-001</span>\n-<span class=\"md-em\">While</span> the user is signed out,\n-<span class=\"md-em\">when</span> they tap &ldquo;Forgot password,&rdquo;\n-<span class=\"md-em\">the system shall</span> open the email form.\n+<span class=\"md-id\">REQ-CLI-001</span>\n+<span class=\"md-em\">When</span> the user invokes `todo add`\n+with a non-empty text argument,\n+<span class=\"md-em\">the CLI shall</span> create a new task\n+with a unique sequential ID and persist\n+it for later `todo list` calls.\n \n-<span class=\"md-id\">REQ-AUTH-002</span>\n-<span class=\"md-em\">When</span> an email matching a known account\n-is submitted, <span class=\"md-em\">the system shall</span>\n-send a one-time link valid for 30 minutes.</pre>\n+<span class=\"md-id\">REQ-CLI-002</span>\n+<span class=\"md-em\">When</span> the user invokes `todo list`,\n+<span class=\"md-em\">the CLI shall</span> display every open\n+task on its own line.</pre>\n           </figure>\n           <figure class=\"artifact-card\">\n             <header class=\"artifact-card-head\">\n               <span class=\"artifact-step\">Stage 6 &middot; Tasks</span>\n-              <code class=\"artifact-path\">specs/password-reset/tasks.md</code>\n+              <code class=\"artifact-path\">examples/cli-todo/tasks.md</code>\n             </header>\n-<pre class=\"artifact-source\"><span class=\"md-h1\"># Tasks: Password reset</span>\n+<pre class=\"artifact-source\"><span class=\"md-h1\"># Tasks: CLI todo app</span>\n \n-<span class=\"md-id\">T-AUTH-014</span>  Email-entry form\n-  owner: dev   &rarr; <span class=\"md-id\">REQ-AUTH-001</span>\n+<span class=\"md-id\">T-CLI-001</span>  Dispatcher and help tests\n+  owner: qa    &rarr; <span class=\"md-id\">REQ-CLI-006</span>, <span class=\"md-id\">REQ-CLI-012</span>",
      "path": "sites/index.html",
      "commit_id": "1d67e7db24b6218669ec41d7473a276fa5b83773",
      "original_commit_id": "1d67e7db24b6218669ec41d7473a276fa5b83773",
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
      "body": "Fixed in 68ea000. Stage 6 task card now uses T-CLI-007 / T-CLI-008 / T-CLI-009 — three real cli-todo tasks whose Satisfies fields all include REQ-CLI-001 and REQ-CLI-002. Stage 3 requirements card and Stage 6 tasks card now share IDs, so the REQ → T → TEST chain the section teaches is internally consistent.",
      "created_at": "2026-05-01T10:01:26Z",
      "updated_at": "2026-05-01T10:01:26Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/108#discussion_r3172820004",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/108",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3172820004"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/108#discussion_r3172820004"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/108"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3172820004/reactions",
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
      "original_line": 607,
      "side": "RIGHT",
      "in_reply_to_id": 3172811762,
      "author_association": "OWNER",
      "original_position": 77,
      "position": 1,
      "subject_type": "line"
    }
  ]
}
```

</details>
