---
number: 77
kind: pull-request
type: pull-request
type_locked: false
title: "docs(memory): codify no direct commits on main as policy"
aliases:
  - "docs(memory): codify no direct commits on main as policy"
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/77
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-04-28T23:21:16Z
updated_at: 2026-04-29T06:19:45Z
closed_at: 2026-04-29T06:19:43Z
comments_count: 0
events_count: 4
locked: false
feature_slug: null
stage: null
roadmap_status: cancelled
draft: false
merged: true
merged_at: 2026-04-29T06:19:43Z
merge_commit_sha: e13a72b65db6a363998ae7bb288f08f45d41aad4
base_ref: main
head_ref: docs/branch-policy
review_count: 2
review_comments_count: 2
commit_count: 2
changed_files: 4
additions: 61
deletions: 7
tags:
  - kind/pull-request
  - type/pull-request
  - status/cancelled
---

# docs(memory): codify no direct commits on main as policy

Source: https://github.com/Luis85/agentic-workflow/pull/77

## Body

## Summary

Codify "no direct commits on \`main\` / \`develop\`" as repo-wide policy across all three governance surfaces. Triggered by accidentally landing 4 local commits on \`main\` during the Obsidian UI layer brainstorm and having to extract them onto a topic branch.

## What changed

- **New** \`.claude/memory/feedback_no_main_commits.md\` — feedback memory: rule, why (push deny is a backstop not the gate; bots key off integration branch; reviewer line anchors break when work moves later), how to apply, and the recovery path if work accidentally lands on \`main\`.
- \`.claude/memory/MEMORY.md\` — new bullet under Workflow rules pointing at the new feedback file.
- \`docs/branching.md\` — promoted the rule to **#1** in the rules list, ahead of "one concern per branch".
- \`AGENTS.md\` — operating-rules block leads with the no-main-commits rule, then the existing branch-per-concern + verify-before-push rule.

## Test plan

- [ ] \`npm run check:frontmatter\` exits 0 (no frontmatter changes).
- [ ] \`.claude/settings.json\` push deny on \`main\` / \`develop\` remains in place — this PR strengthens documentation, not enforcement.
- [ ] Memory edit ships alone, per the \`feedback_memory_edits.md\` "memory edits are docs-only" rule.

🤖 Generated with [Claude Code](https://claude.com/claude-code)

## Comments
_No comments._

## Issue Events

```json
[
  {
    "id": 24977219673,
    "node_id": "HRDE_lADOSNUxQM8AAAABAxfvEM8AAAAF0MIgWQ",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/24977219673",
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
    "created_at": "2026-04-29T06:19:45Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/77",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/77/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/77/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/77/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/77",
      "id": 4346867472,
      "node_id": "PR_kwDOSNUxQM7Whf1i",
      "number": 77,
      "title": "docs(memory): codify no direct commits on main as policy",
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
      "created_at": "2026-04-28T23:21:16Z",
      "updated_at": "2026-04-29T06:19:45Z",
      "closed_at": "2026-04-29T06:19:43Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/77",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/77",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/77.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/77.patch",
        "merged_at": "2026-04-29T06:19:43Z"
      },
      "body": "## Summary\n\nCodify \"no direct commits on \\`main\\` / \\`develop\\`\" as repo-wide policy across all three governance surfaces. Triggered by accidentally landing 4 local commits on \\`main\\` during the Obsidian UI layer brainstorm and having to extract them onto a topic branch.\n\n## What changed\n\n- **New** \\`.claude/memory/feedback_no_main_commits.md\\` — feedback memory: rule, why (push deny is a backstop not the gate; bots key off integration branch; reviewer line anchors break when work moves later), how to apply, and the recovery path if work accidentally lands on \\`main\\`.\n- \\`.claude/memory/MEMORY.md\\` — new bullet under Workflow rules pointing at the new feedback file.\n- \\`docs/branching.md\\` — promoted the rule to **#1** in the rules list, ahead of \"one concern per branch\".\n- \\`AGENTS.md\\` — operating-rules block leads with the no-main-commits rule, then the existing branch-per-concern + verify-before-push rule.\n\n## Test plan\n\n- [ ] \\`npm run check:frontmatter\\` exits 0 (no frontmatter changes).\n- [ ] \\`.claude/settings.json\\` push deny on \\`main\\` / \\`develop\\` remains in place — this PR strengthens documentation, not enforcement.\n- [ ] Memory edit ships alone, per the \\`feedback_memory_edits.md\\` \"memory edits are docs-only\" rule.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/77/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/77/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 24977218848,
    "node_id": "CE_lADOSNUxQM8AAAABAxfvEM8AAAAF0MIdIA",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/24977218848",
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
    "created_at": "2026-04-29T06:19:43Z",
    "state_reason": null,
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/77",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/77/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/77/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/77/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/77",
      "id": 4346867472,
      "node_id": "PR_kwDOSNUxQM7Whf1i",
      "number": 77,
      "title": "docs(memory): codify no direct commits on main as policy",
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
      "created_at": "2026-04-28T23:21:16Z",
      "updated_at": "2026-04-29T06:19:45Z",
      "closed_at": "2026-04-29T06:19:43Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/77",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/77",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/77.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/77.patch",
        "merged_at": "2026-04-29T06:19:43Z"
      },
      "body": "## Summary\n\nCodify \"no direct commits on \\`main\\` / \\`develop\\`\" as repo-wide policy across all three governance surfaces. Triggered by accidentally landing 4 local commits on \\`main\\` during the Obsidian UI layer brainstorm and having to extract them onto a topic branch.\n\n## What changed\n\n- **New** \\`.claude/memory/feedback_no_main_commits.md\\` — feedback memory: rule, why (push deny is a backstop not the gate; bots key off integration branch; reviewer line anchors break when work moves later), how to apply, and the recovery path if work accidentally lands on \\`main\\`.\n- \\`.claude/memory/MEMORY.md\\` — new bullet under Workflow rules pointing at the new feedback file.\n- \\`docs/branching.md\\` — promoted the rule to **#1** in the rules list, ahead of \"one concern per branch\".\n- \\`AGENTS.md\\` — operating-rules block leads with the no-main-commits rule, then the existing branch-per-concern + verify-before-push rule.\n\n## Test plan\n\n- [ ] \\`npm run check:frontmatter\\` exits 0 (no frontmatter changes).\n- [ ] \\`.claude/settings.json\\` push deny on \\`main\\` / \\`develop\\` remains in place — this PR strengthens documentation, not enforcement.\n- [ ] Memory edit ships alone, per the \\`feedback_memory_edits.md\\` \"memory edits are docs-only\" rule.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/77/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/77/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 24977218809,
    "node_id": "ME_lADOSNUxQM8AAAABAxfvEM8AAAAF0MIc-Q",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/24977218809",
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
    "commit_id": "e13a72b65db6a363998ae7bb288f08f45d41aad4",
    "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/e13a72b65db6a363998ae7bb288f08f45d41aad4",
    "created_at": "2026-04-29T06:19:43Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/77",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/77/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/77/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/77/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/77",
      "id": 4346867472,
      "node_id": "PR_kwDOSNUxQM7Whf1i",
      "number": 77,
      "title": "docs(memory): codify no direct commits on main as policy",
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
      "created_at": "2026-04-28T23:21:16Z",
      "updated_at": "2026-04-29T06:19:45Z",
      "closed_at": "2026-04-29T06:19:43Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/77",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/77",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/77.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/77.patch",
        "merged_at": "2026-04-29T06:19:43Z"
      },
      "body": "## Summary\n\nCodify \"no direct commits on \\`main\\` / \\`develop\\`\" as repo-wide policy across all three governance surfaces. Triggered by accidentally landing 4 local commits on \\`main\\` during the Obsidian UI layer brainstorm and having to extract them onto a topic branch.\n\n## What changed\n\n- **New** \\`.claude/memory/feedback_no_main_commits.md\\` — feedback memory: rule, why (push deny is a backstop not the gate; bots key off integration branch; reviewer line anchors break when work moves later), how to apply, and the recovery path if work accidentally lands on \\`main\\`.\n- \\`.claude/memory/MEMORY.md\\` — new bullet under Workflow rules pointing at the new feedback file.\n- \\`docs/branching.md\\` — promoted the rule to **#1** in the rules list, ahead of \"one concern per branch\".\n- \\`AGENTS.md\\` — operating-rules block leads with the no-main-commits rule, then the existing branch-per-concern + verify-before-push rule.\n\n## Test plan\n\n- [ ] \\`npm run check:frontmatter\\` exits 0 (no frontmatter changes).\n- [ ] \\`.claude/settings.json\\` push deny on \\`main\\` / \\`develop\\` remains in place — this PR strengthens documentation, not enforcement.\n- [ ] Memory edit ships alone, per the \\`feedback_memory_edits.md\\` \"memory edits are docs-only\" rule.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/77/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/77/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 24969391715,
    "node_id": "REFE_lADOSNUxQM8AAAABAxfvEM8AAAAF0EquYw",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/24969391715",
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
    "commit_id": "cf90a28119788e0d1a5bab98ab68f23c98b06458",
    "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/cf90a28119788e0d1a5bab98ab68f23c98b06458",
    "created_at": "2026-04-28T23:26:47Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/77",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/77/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/77/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/77/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/77",
      "id": 4346867472,
      "node_id": "PR_kwDOSNUxQM7Whf1i",
      "number": 77,
      "title": "docs(memory): codify no direct commits on main as policy",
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
      "created_at": "2026-04-28T23:21:16Z",
      "updated_at": "2026-04-29T06:19:45Z",
      "closed_at": "2026-04-29T06:19:43Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/77",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/77",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/77.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/77.patch",
        "merged_at": "2026-04-29T06:19:43Z"
      },
      "body": "## Summary\n\nCodify \"no direct commits on \\`main\\` / \\`develop\\`\" as repo-wide policy across all three governance surfaces. Triggered by accidentally landing 4 local commits on \\`main\\` during the Obsidian UI layer brainstorm and having to extract them onto a topic branch.\n\n## What changed\n\n- **New** \\`.claude/memory/feedback_no_main_commits.md\\` — feedback memory: rule, why (push deny is a backstop not the gate; bots key off integration branch; reviewer line anchors break when work moves later), how to apply, and the recovery path if work accidentally lands on \\`main\\`.\n- \\`.claude/memory/MEMORY.md\\` — new bullet under Workflow rules pointing at the new feedback file.\n- \\`docs/branching.md\\` — promoted the rule to **#1** in the rules list, ahead of \"one concern per branch\".\n- \\`AGENTS.md\\` — operating-rules block leads with the no-main-commits rule, then the existing branch-per-concern + verify-before-push rule.\n\n## Test plan\n\n- [ ] \\`npm run check:frontmatter\\` exits 0 (no frontmatter changes).\n- [ ] \\`.claude/settings.json\\` push deny on \\`main\\` / \\`develop\\` remains in place — this PR strengthens documentation, not enforcement.\n- [ ] Memory edit ships alone, per the \\`feedback_memory_edits.md\\` \"memory edits are docs-only\" rule.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/77/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/77/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  }
]
```

## Reviews

### Review 4193147378

- Author: chatgpt-codex-connector[bot]
- State: COMMENTED
- Commit: ee83733810e8ece99fdf957b85df3d4555efe60c
- Submitted: 2026-04-28T23:22:22Z
- URL: https://github.com/Luis85/agentic-workflow/pull/77#pullrequestreview-4193147378


### 💡 Codex Review

Here are some automated review suggestions for this pull request.

**Reviewed commit:** `ee83733810`
    

<details> <summary>ℹ️ About Codex in GitHub</summary>
<br/>

[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you
- Open a pull request for review
- Mark a draft as ready
- Comment "@codex review".

If Codex has suggestions, it will comment; otherwise it will react with 👍.




Codex can also answer questions or update the PR. Try commenting "@codex address that feedback".
            
</details>

### Review 4193162677

- Author: Luis85
- State: COMMENTED
- Commit: ee83733810e8ece99fdf957b85df3d4555efe60c
- Submitted: 2026-04-28T23:26:47Z
- URL: https://github.com/Luis85/agentic-workflow/pull/77#pullrequestreview-4193162677

_No body._

## Review Comments

### Review Comment 3157788658

- Author: chatgpt-codex-connector[bot]
- Path: .claude/memory/feedback_no_main_commits.md
- Line: 43
- Commit: ee83733810e8ece99fdf957b85df3d4555efe60c
- Created: 2026-04-28T23:22:22Z
- Updated: 2026-04-28T23:22:22Z
- URL: https://github.com/Luis85/agentic-workflow/pull/77#discussion_r3157788658

```diff
@@ -0,0 +1,48 @@
+---
+name: No direct commits on main / develop
+description: Every change — code, docs, memory, or otherwise — lands via a topic branch and a merged PR. Never commit straight to main or develop, even locally.
+type: feedback
+---
+
+# No direct commits on main / develop
+
+## Rule
+
+**Every change to this repo lands via a topic branch and a merged pull request. Never commit directly to `main` (or `develop` in Shape B), even locally.**
+
+This applies to all change types:
+- Source code, scripts, configuration.
+- Documentation (`docs/`, `README.md`, `AGENTS.md`, `CLAUDE.md`).
+- Memory edits under `.claude/memory/` (their own dedicated PR — see [`feedback_memory_edits.md`](./feedback_memory_edits.md)).
+- ADRs, glossary entries, sink updates.
+- Brainstorm output under `docs/superpowers/specs/` and any planning artifact.
+- Generated docs that the verify gate refreshes.
+
+There is **no** "small enough to land directly on `main`" exception. Typo fixes, version bumps, README touch-ups — all go through a branch.
+
+## Why
+
+- **`.claude/settings.json` denies pushes to `main` and `develop`** as the last line of defence. Local commits on the integration branch are *only* caught when push fails — which is the wrong moment to discover the rule, because by then the branch has already drifted and extracting the work into a topic branch costs time. Treat the deny rule as a backstop, not a gate.
+- **Operational bots key off the integration branch.** Half-shipped commits on `main` confuse `review-bot`, `plan-recon-bot`, and the others, and may produce reports against an unreviewed commit.
+- **Reviewer line anchors live on the topic branch's commits.** When work lives on `main` and is later cherry-picked or moved, every PR review thread loses its anchor.
+- **History stays clean.** A merged PR carries one merge commit per concern; a `main` linear history of "fix typo" / "actually fix typo" / "fix the fix" makes bisects and reverts harder.
+
+## How to apply
+
+Before *any* change to a file under version control:
+
+1. From the integration branch, run `git switch <integration-branch> && git pull --ff-only`.
+2. Cut a topic branch with one of the allowed prefixes — `feat/`, `fix/`, `refactor/`, `chore/`, `docs/`, `claude/`. See [`docs/branching.md`](../../docs/branching.md).
+3. Make changes inside that branch, ideally inside a worktree under `.worktrees/<slug>/` per [`feedback_worktrees_required.md`](./feedback_worktrees_required.md).
+4. Verify, push the branch, open a PR.
+5. The maintainer (or the autonomous-merge rule per [`feedback_autonomous_merge.md`](./feedback_autonomous_merge.md)) merges — never the author from inside the same change.
+
+If you discover that work has accidentally landed on `main` locally:
+
+1. Create a topic branch at HEAD: `git branch <prefix>/<slug>`.
+2. Reset `main` back to the upstream tip: `git fetch origin && git reset --hard origin/main`. This is the *only* sanctioned use of `git reset --hard` against `main` and only because the work is preserved on the new branch.
```

**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Cover `develop` in accidental-commit recovery steps**

This recovery section only describes how to unwind accidental commits on `main` (`git reset --hard origin/main`), but the same document states the rule also applies to `develop` in Shape B. In a Shape B repo, someone following this guidance after committing on `develop` may reset the wrong branch and leave disallowed commits on `develop`, so the remediation procedure should be parameterized to the active integration branch instead of hard-coding `main`.

Useful? React with 👍 / 👎.

### Review Comment 3157802239

- Author: Luis85
- Path: .claude/memory/feedback_no_main_commits.md
- Line: 43
- Commit: ee83733810e8ece99fdf957b85df3d4555efe60c
- Created: 2026-04-28T23:26:47Z
- Updated: 2026-04-28T23:26:47Z
- URL: https://github.com/Luis85/agentic-workflow/pull/77#discussion_r3157802239

```diff
@@ -0,0 +1,48 @@
+---
+name: No direct commits on main / develop
+description: Every change — code, docs, memory, or otherwise — lands via a topic branch and a merged PR. Never commit straight to main or develop, even locally.
+type: feedback
+---
+
+# No direct commits on main / develop
+
+## Rule
+
+**Every change to this repo lands via a topic branch and a merged pull request. Never commit directly to `main` (or `develop` in Shape B), even locally.**
+
+This applies to all change types:
+- Source code, scripts, configuration.
+- Documentation (`docs/`, `README.md`, `AGENTS.md`, `CLAUDE.md`).
+- Memory edits under `.claude/memory/` (their own dedicated PR — see [`feedback_memory_edits.md`](./feedback_memory_edits.md)).
+- ADRs, glossary entries, sink updates.
+- Brainstorm output under `docs/superpowers/specs/` and any planning artifact.
+- Generated docs that the verify gate refreshes.
+
+There is **no** "small enough to land directly on `main`" exception. Typo fixes, version bumps, README touch-ups — all go through a branch.
+
+## Why
+
+- **`.claude/settings.json` denies pushes to `main` and `develop`** as the last line of defence. Local commits on the integration branch are *only* caught when push fails — which is the wrong moment to discover the rule, because by then the branch has already drifted and extracting the work into a topic branch costs time. Treat the deny rule as a backstop, not a gate.
+- **Operational bots key off the integration branch.** Half-shipped commits on `main` confuse `review-bot`, `plan-recon-bot`, and the others, and may produce reports against an unreviewed commit.
+- **Reviewer line anchors live on the topic branch's commits.** When work lives on `main` and is later cherry-picked or moved, every PR review thread loses its anchor.
+- **History stays clean.** A merged PR carries one merge commit per concern; a `main` linear history of "fix typo" / "actually fix typo" / "fix the fix" makes bisects and reverts harder.
+
+## How to apply
+
+Before *any* change to a file under version control:
+
+1. From the integration branch, run `git switch <integration-branch> && git pull --ff-only`.
+2. Cut a topic branch with one of the allowed prefixes — `feat/`, `fix/`, `refactor/`, `chore/`, `docs/`, `claude/`. See [`docs/branching.md`](../../docs/branching.md).
+3. Make changes inside that branch, ideally inside a worktree under `.worktrees/<slug>/` per [`feedback_worktrees_required.md`](./feedback_worktrees_required.md).
+4. Verify, push the branch, open a PR.
+5. The maintainer (or the autonomous-merge rule per [`feedback_autonomous_merge.md`](./feedback_autonomous_merge.md)) merges — never the author from inside the same change.
+
+If you discover that work has accidentally landed on `main` locally:
+
+1. Create a topic branch at HEAD: `git branch <prefix>/<slug>`.
+2. Reset `main` back to the upstream tip: `git fetch origin && git reset --hard origin/main`. This is the *only* sanctioned use of `git reset --hard` against `main` and only because the work is preserved on the new branch.
```

Addressed in cf90a28. Recovery steps now parameterize <integration-branch> with an explicit Shape A vs Shape B identification step before any reset, plus a warning against reflexively resetting main in Shape B repos.

## Raw API Payload

<details>
<summary>JSON snapshot</summary>

```json
{
  "type": "pull_request",
  "item": {
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/77",
    "id": 3599105378,
    "node_id": "PR_kwDOSNUxQM7Whf1i",
    "html_url": "https://github.com/Luis85/agentic-workflow/pull/77",
    "diff_url": "https://github.com/Luis85/agentic-workflow/pull/77.diff",
    "patch_url": "https://github.com/Luis85/agentic-workflow/pull/77.patch",
    "issue_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/77",
    "number": 77,
    "state": "closed",
    "locked": false,
    "title": "docs(memory): codify no direct commits on main as policy",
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
    "body": "## Summary\n\nCodify \"no direct commits on \\`main\\` / \\`develop\\`\" as repo-wide policy across all three governance surfaces. Triggered by accidentally landing 4 local commits on \\`main\\` during the Obsidian UI layer brainstorm and having to extract them onto a topic branch.\n\n## What changed\n\n- **New** \\`.claude/memory/feedback_no_main_commits.md\\` — feedback memory: rule, why (push deny is a backstop not the gate; bots key off integration branch; reviewer line anchors break when work moves later), how to apply, and the recovery path if work accidentally lands on \\`main\\`.\n- \\`.claude/memory/MEMORY.md\\` — new bullet under Workflow rules pointing at the new feedback file.\n- \\`docs/branching.md\\` — promoted the rule to **#1** in the rules list, ahead of \"one concern per branch\".\n- \\`AGENTS.md\\` — operating-rules block leads with the no-main-commits rule, then the existing branch-per-concern + verify-before-push rule.\n\n## Test plan\n\n- [ ] \\`npm run check:frontmatter\\` exits 0 (no frontmatter changes).\n- [ ] \\`.claude/settings.json\\` push deny on \\`main\\` / \\`develop\\` remains in place — this PR strengthens documentation, not enforcement.\n- [ ] Memory edit ships alone, per the \\`feedback_memory_edits.md\\` \"memory edits are docs-only\" rule.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
    "created_at": "2026-04-28T23:21:16Z",
    "updated_at": "2026-04-29T06:19:45Z",
    "closed_at": "2026-04-29T06:19:43Z",
    "merged_at": "2026-04-29T06:19:43Z",
    "merge_commit_sha": "e13a72b65db6a363998ae7bb288f08f45d41aad4",
    "assignees": [],
    "requested_reviewers": [],
    "requested_teams": [],
    "labels": [],
    "milestone": null,
    "draft": false,
    "commits_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/77/commits",
    "review_comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/77/comments",
    "review_comment_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments{/number}",
    "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/77/comments",
    "statuses_url": "https://api.github.com/repos/Luis85/agentic-workflow/statuses/cf90a28119788e0d1a5bab98ab68f23c98b06458",
    "head": {
      "label": "Luis85:docs/branch-policy",
      "ref": "docs/branch-policy",
      "sha": "cf90a28119788e0d1a5bab98ab68f23c98b06458",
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
      "sha": "49ff222e927bfe27ed588706c1d9d75b2e8aa07a",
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
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/77"
      },
      "html": {
        "href": "https://github.com/Luis85/agentic-workflow/pull/77"
      },
      "issue": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/issues/77"
      },
      "comments": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/issues/77/comments"
      },
      "review_comments": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/77/comments"
      },
      "review_comment": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments{/number}"
      },
      "commits": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/77/commits"
      },
      "statuses": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/statuses/cf90a28119788e0d1a5bab98ab68f23c98b06458"
      }
    },
    "author_association": "OWNER",
    "auto_merge": null,
    "assignee": null,
    "active_lock_reason": null,
    "commits": 2,
    "changed_files": 4,
    "additions": 61,
    "deletions": 7
  },
  "comments": [],
  "events": [
    {
      "id": 24977219673,
      "node_id": "HRDE_lADOSNUxQM8AAAABAxfvEM8AAAAF0MIgWQ",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/24977219673",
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
      "created_at": "2026-04-29T06:19:45Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/77",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/77/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/77/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/77/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/77",
        "id": 4346867472,
        "node_id": "PR_kwDOSNUxQM7Whf1i",
        "number": 77,
        "title": "docs(memory): codify no direct commits on main as policy",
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
        "created_at": "2026-04-28T23:21:16Z",
        "updated_at": "2026-04-29T06:19:45Z",
        "closed_at": "2026-04-29T06:19:43Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/77",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/77",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/77.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/77.patch",
          "merged_at": "2026-04-29T06:19:43Z"
        },
        "body": "## Summary\n\nCodify \"no direct commits on \\`main\\` / \\`develop\\`\" as repo-wide policy across all three governance surfaces. Triggered by accidentally landing 4 local commits on \\`main\\` during the Obsidian UI layer brainstorm and having to extract them onto a topic branch.\n\n## What changed\n\n- **New** \\`.claude/memory/feedback_no_main_commits.md\\` — feedback memory: rule, why (push deny is a backstop not the gate; bots key off integration branch; reviewer line anchors break when work moves later), how to apply, and the recovery path if work accidentally lands on \\`main\\`.\n- \\`.claude/memory/MEMORY.md\\` — new bullet under Workflow rules pointing at the new feedback file.\n- \\`docs/branching.md\\` — promoted the rule to **#1** in the rules list, ahead of \"one concern per branch\".\n- \\`AGENTS.md\\` — operating-rules block leads with the no-main-commits rule, then the existing branch-per-concern + verify-before-push rule.\n\n## Test plan\n\n- [ ] \\`npm run check:frontmatter\\` exits 0 (no frontmatter changes).\n- [ ] \\`.claude/settings.json\\` push deny on \\`main\\` / \\`develop\\` remains in place — this PR strengthens documentation, not enforcement.\n- [ ] Memory edit ships alone, per the \\`feedback_memory_edits.md\\` \"memory edits are docs-only\" rule.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/77/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/77/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 24977218848,
      "node_id": "CE_lADOSNUxQM8AAAABAxfvEM8AAAAF0MIdIA",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/24977218848",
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
      "created_at": "2026-04-29T06:19:43Z",
      "state_reason": null,
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/77",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/77/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/77/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/77/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/77",
        "id": 4346867472,
        "node_id": "PR_kwDOSNUxQM7Whf1i",
        "number": 77,
        "title": "docs(memory): codify no direct commits on main as policy",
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
        "created_at": "2026-04-28T23:21:16Z",
        "updated_at": "2026-04-29T06:19:45Z",
        "closed_at": "2026-04-29T06:19:43Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/77",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/77",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/77.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/77.patch",
          "merged_at": "2026-04-29T06:19:43Z"
        },
        "body": "## Summary\n\nCodify \"no direct commits on \\`main\\` / \\`develop\\`\" as repo-wide policy across all three governance surfaces. Triggered by accidentally landing 4 local commits on \\`main\\` during the Obsidian UI layer brainstorm and having to extract them onto a topic branch.\n\n## What changed\n\n- **New** \\`.claude/memory/feedback_no_main_commits.md\\` — feedback memory: rule, why (push deny is a backstop not the gate; bots key off integration branch; reviewer line anchors break when work moves later), how to apply, and the recovery path if work accidentally lands on \\`main\\`.\n- \\`.claude/memory/MEMORY.md\\` — new bullet under Workflow rules pointing at the new feedback file.\n- \\`docs/branching.md\\` — promoted the rule to **#1** in the rules list, ahead of \"one concern per branch\".\n- \\`AGENTS.md\\` — operating-rules block leads with the no-main-commits rule, then the existing branch-per-concern + verify-before-push rule.\n\n## Test plan\n\n- [ ] \\`npm run check:frontmatter\\` exits 0 (no frontmatter changes).\n- [ ] \\`.claude/settings.json\\` push deny on \\`main\\` / \\`develop\\` remains in place — this PR strengthens documentation, not enforcement.\n- [ ] Memory edit ships alone, per the \\`feedback_memory_edits.md\\` \"memory edits are docs-only\" rule.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/77/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/77/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 24977218809,
      "node_id": "ME_lADOSNUxQM8AAAABAxfvEM8AAAAF0MIc-Q",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/24977218809",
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
      "commit_id": "e13a72b65db6a363998ae7bb288f08f45d41aad4",
      "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/e13a72b65db6a363998ae7bb288f08f45d41aad4",
      "created_at": "2026-04-29T06:19:43Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/77",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/77/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/77/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/77/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/77",
        "id": 4346867472,
        "node_id": "PR_kwDOSNUxQM7Whf1i",
        "number": 77,
        "title": "docs(memory): codify no direct commits on main as policy",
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
        "created_at": "2026-04-28T23:21:16Z",
        "updated_at": "2026-04-29T06:19:45Z",
        "closed_at": "2026-04-29T06:19:43Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/77",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/77",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/77.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/77.patch",
          "merged_at": "2026-04-29T06:19:43Z"
        },
        "body": "## Summary\n\nCodify \"no direct commits on \\`main\\` / \\`develop\\`\" as repo-wide policy across all three governance surfaces. Triggered by accidentally landing 4 local commits on \\`main\\` during the Obsidian UI layer brainstorm and having to extract them onto a topic branch.\n\n## What changed\n\n- **New** \\`.claude/memory/feedback_no_main_commits.md\\` — feedback memory: rule, why (push deny is a backstop not the gate; bots key off integration branch; reviewer line anchors break when work moves later), how to apply, and the recovery path if work accidentally lands on \\`main\\`.\n- \\`.claude/memory/MEMORY.md\\` — new bullet under Workflow rules pointing at the new feedback file.\n- \\`docs/branching.md\\` — promoted the rule to **#1** in the rules list, ahead of \"one concern per branch\".\n- \\`AGENTS.md\\` — operating-rules block leads with the no-main-commits rule, then the existing branch-per-concern + verify-before-push rule.\n\n## Test plan\n\n- [ ] \\`npm run check:frontmatter\\` exits 0 (no frontmatter changes).\n- [ ] \\`.claude/settings.json\\` push deny on \\`main\\` / \\`develop\\` remains in place — this PR strengthens documentation, not enforcement.\n- [ ] Memory edit ships alone, per the \\`feedback_memory_edits.md\\` \"memory edits are docs-only\" rule.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/77/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/77/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 24969391715,
      "node_id": "REFE_lADOSNUxQM8AAAABAxfvEM8AAAAF0EquYw",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/24969391715",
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
      "commit_id": "cf90a28119788e0d1a5bab98ab68f23c98b06458",
      "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/cf90a28119788e0d1a5bab98ab68f23c98b06458",
      "created_at": "2026-04-28T23:26:47Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/77",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/77/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/77/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/77/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/77",
        "id": 4346867472,
        "node_id": "PR_kwDOSNUxQM7Whf1i",
        "number": 77,
        "title": "docs(memory): codify no direct commits on main as policy",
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
        "created_at": "2026-04-28T23:21:16Z",
        "updated_at": "2026-04-29T06:19:45Z",
        "closed_at": "2026-04-29T06:19:43Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/77",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/77",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/77.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/77.patch",
          "merged_at": "2026-04-29T06:19:43Z"
        },
        "body": "## Summary\n\nCodify \"no direct commits on \\`main\\` / \\`develop\\`\" as repo-wide policy across all three governance surfaces. Triggered by accidentally landing 4 local commits on \\`main\\` during the Obsidian UI layer brainstorm and having to extract them onto a topic branch.\n\n## What changed\n\n- **New** \\`.claude/memory/feedback_no_main_commits.md\\` — feedback memory: rule, why (push deny is a backstop not the gate; bots key off integration branch; reviewer line anchors break when work moves later), how to apply, and the recovery path if work accidentally lands on \\`main\\`.\n- \\`.claude/memory/MEMORY.md\\` — new bullet under Workflow rules pointing at the new feedback file.\n- \\`docs/branching.md\\` — promoted the rule to **#1** in the rules list, ahead of \"one concern per branch\".\n- \\`AGENTS.md\\` — operating-rules block leads with the no-main-commits rule, then the existing branch-per-concern + verify-before-push rule.\n\n## Test plan\n\n- [ ] \\`npm run check:frontmatter\\` exits 0 (no frontmatter changes).\n- [ ] \\`.claude/settings.json\\` push deny on \\`main\\` / \\`develop\\` remains in place — this PR strengthens documentation, not enforcement.\n- [ ] Memory edit ships alone, per the \\`feedback_memory_edits.md\\` \"memory edits are docs-only\" rule.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/77/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/77/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    }
  ],
  "reviews": [
    {
      "id": 4193147378,
      "node_id": "PRR_kwDOSNUxQM757lny",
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
      "body": "\n### 💡 Codex Review\n\nHere are some automated review suggestions for this pull request.\n\n**Reviewed commit:** `ee83733810`\n    \n\n<details> <summary>ℹ️ About Codex in GitHub</summary>\n<br/>\n\n[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you\n- Open a pull request for review\n- Mark a draft as ready\n- Comment \"@codex review\".\n\nIf Codex has suggestions, it will comment; otherwise it will react with 👍.\n\n\n\n\nCodex can also answer questions or update the PR. Try commenting \"@codex address that feedback\".\n            \n</details>",
      "state": "COMMENTED",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/77#pullrequestreview-4193147378",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/77",
      "author_association": "NONE",
      "_links": {
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/77#pullrequestreview-4193147378"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/77"
        }
      },
      "submitted_at": "2026-04-28T23:22:22Z",
      "commit_id": "ee83733810e8ece99fdf957b85df3d4555efe60c"
    },
    {
      "id": 4193162677,
      "node_id": "PRR_kwDOSNUxQM757pW1",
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
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/77#pullrequestreview-4193162677",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/77",
      "author_association": "OWNER",
      "_links": {
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/77#pullrequestreview-4193162677"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/77"
        }
      },
      "submitted_at": "2026-04-28T23:26:47Z",
      "commit_id": "ee83733810e8ece99fdf957b85df3d4555efe60c"
    }
  ],
  "reviewComments": [
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3157788658",
      "pull_request_review_id": 4193147378,
      "id": 3157788658,
      "node_id": "PRRC_kwDOSNUxQM68OAfy",
      "diff_hunk": "@@ -0,0 +1,48 @@\n+---\n+name: No direct commits on main / develop\n+description: Every change — code, docs, memory, or otherwise — lands via a topic branch and a merged PR. Never commit straight to main or develop, even locally.\n+type: feedback\n+---\n+\n+# No direct commits on main / develop\n+\n+## Rule\n+\n+**Every change to this repo lands via a topic branch and a merged pull request. Never commit directly to `main` (or `develop` in Shape B), even locally.**\n+\n+This applies to all change types:\n+- Source code, scripts, configuration.\n+- Documentation (`docs/`, `README.md`, `AGENTS.md`, `CLAUDE.md`).\n+- Memory edits under `.claude/memory/` (their own dedicated PR — see [`feedback_memory_edits.md`](./feedback_memory_edits.md)).\n+- ADRs, glossary entries, sink updates.\n+- Brainstorm output under `docs/superpowers/specs/` and any planning artifact.\n+- Generated docs that the verify gate refreshes.\n+\n+There is **no** \"small enough to land directly on `main`\" exception. Typo fixes, version bumps, README touch-ups — all go through a branch.\n+\n+## Why\n+\n+- **`.claude/settings.json` denies pushes to `main` and `develop`** as the last line of defence. Local commits on the integration branch are *only* caught when push fails — which is the wrong moment to discover the rule, because by then the branch has already drifted and extracting the work into a topic branch costs time. Treat the deny rule as a backstop, not a gate.\n+- **Operational bots key off the integration branch.** Half-shipped commits on `main` confuse `review-bot`, `plan-recon-bot`, and the others, and may produce reports against an unreviewed commit.\n+- **Reviewer line anchors live on the topic branch's commits.** When work lives on `main` and is later cherry-picked or moved, every PR review thread loses its anchor.\n+- **History stays clean.** A merged PR carries one merge commit per concern; a `main` linear history of \"fix typo\" / \"actually fix typo\" / \"fix the fix\" makes bisects and reverts harder.\n+\n+## How to apply\n+\n+Before *any* change to a file under version control:\n+\n+1. From the integration branch, run `git switch <integration-branch> && git pull --ff-only`.\n+2. Cut a topic branch with one of the allowed prefixes — `feat/`, `fix/`, `refactor/`, `chore/`, `docs/`, `claude/`. See [`docs/branching.md`](../../docs/branching.md).\n+3. Make changes inside that branch, ideally inside a worktree under `.worktrees/<slug>/` per [`feedback_worktrees_required.md`](./feedback_worktrees_required.md).\n+4. Verify, push the branch, open a PR.\n+5. The maintainer (or the autonomous-merge rule per [`feedback_autonomous_merge.md`](./feedback_autonomous_merge.md)) merges — never the author from inside the same change.\n+\n+If you discover that work has accidentally landed on `main` locally:\n+\n+1. Create a topic branch at HEAD: `git branch <prefix>/<slug>`.\n+2. Reset `main` back to the upstream tip: `git fetch origin && git reset --hard origin/main`. This is the *only* sanctioned use of `git reset --hard` against `main` and only because the work is preserved on the new branch.",
      "path": ".claude/memory/feedback_no_main_commits.md",
      "commit_id": "ee83733810e8ece99fdf957b85df3d4555efe60c",
      "original_commit_id": "ee83733810e8ece99fdf957b85df3d4555efe60c",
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
      "body": "**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Cover `develop` in accidental-commit recovery steps**\n\nThis recovery section only describes how to unwind accidental commits on `main` (`git reset --hard origin/main`), but the same document states the rule also applies to `develop` in Shape B. In a Shape B repo, someone following this guidance after committing on `develop` may reset the wrong branch and leave disallowed commits on `develop`, so the remediation procedure should be parameterized to the active integration branch instead of hard-coding `main`.\n\nUseful? React with 👍 / 👎.",
      "created_at": "2026-04-28T23:22:22Z",
      "updated_at": "2026-04-28T23:22:22Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/77#discussion_r3157788658",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/77",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3157788658"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/77#discussion_r3157788658"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/77"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3157788658/reactions",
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
      "original_start_line": 40,
      "start_side": "RIGHT",
      "line": null,
      "original_line": 43,
      "side": "RIGHT",
      "author_association": "NONE",
      "original_position": 43,
      "position": 1,
      "subject_type": "line"
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3157802239",
      "pull_request_review_id": 4193162677,
      "id": 3157802239,
      "node_id": "PRRC_kwDOSNUxQM68ODz_",
      "diff_hunk": "@@ -0,0 +1,48 @@\n+---\n+name: No direct commits on main / develop\n+description: Every change — code, docs, memory, or otherwise — lands via a topic branch and a merged PR. Never commit straight to main or develop, even locally.\n+type: feedback\n+---\n+\n+# No direct commits on main / develop\n+\n+## Rule\n+\n+**Every change to this repo lands via a topic branch and a merged pull request. Never commit directly to `main` (or `develop` in Shape B), even locally.**\n+\n+This applies to all change types:\n+- Source code, scripts, configuration.\n+- Documentation (`docs/`, `README.md`, `AGENTS.md`, `CLAUDE.md`).\n+- Memory edits under `.claude/memory/` (their own dedicated PR — see [`feedback_memory_edits.md`](./feedback_memory_edits.md)).\n+- ADRs, glossary entries, sink updates.\n+- Brainstorm output under `docs/superpowers/specs/` and any planning artifact.\n+- Generated docs that the verify gate refreshes.\n+\n+There is **no** \"small enough to land directly on `main`\" exception. Typo fixes, version bumps, README touch-ups — all go through a branch.\n+\n+## Why\n+\n+- **`.claude/settings.json` denies pushes to `main` and `develop`** as the last line of defence. Local commits on the integration branch are *only* caught when push fails — which is the wrong moment to discover the rule, because by then the branch has already drifted and extracting the work into a topic branch costs time. Treat the deny rule as a backstop, not a gate.\n+- **Operational bots key off the integration branch.** Half-shipped commits on `main` confuse `review-bot`, `plan-recon-bot`, and the others, and may produce reports against an unreviewed commit.\n+- **Reviewer line anchors live on the topic branch's commits.** When work lives on `main` and is later cherry-picked or moved, every PR review thread loses its anchor.\n+- **History stays clean.** A merged PR carries one merge commit per concern; a `main` linear history of \"fix typo\" / \"actually fix typo\" / \"fix the fix\" makes bisects and reverts harder.\n+\n+## How to apply\n+\n+Before *any* change to a file under version control:\n+\n+1. From the integration branch, run `git switch <integration-branch> && git pull --ff-only`.\n+2. Cut a topic branch with one of the allowed prefixes — `feat/`, `fix/`, `refactor/`, `chore/`, `docs/`, `claude/`. See [`docs/branching.md`](../../docs/branching.md).\n+3. Make changes inside that branch, ideally inside a worktree under `.worktrees/<slug>/` per [`feedback_worktrees_required.md`](./feedback_worktrees_required.md).\n+4. Verify, push the branch, open a PR.\n+5. The maintainer (or the autonomous-merge rule per [`feedback_autonomous_merge.md`](./feedback_autonomous_merge.md)) merges — never the author from inside the same change.\n+\n+If you discover that work has accidentally landed on `main` locally:\n+\n+1. Create a topic branch at HEAD: `git branch <prefix>/<slug>`.\n+2. Reset `main` back to the upstream tip: `git fetch origin && git reset --hard origin/main`. This is the *only* sanctioned use of `git reset --hard` against `main` and only because the work is preserved on the new branch.",
      "path": ".claude/memory/feedback_no_main_commits.md",
      "commit_id": "ee83733810e8ece99fdf957b85df3d4555efe60c",
      "original_commit_id": "ee83733810e8ece99fdf957b85df3d4555efe60c",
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
      "body": "Addressed in cf90a28. Recovery steps now parameterize <integration-branch> with an explicit Shape A vs Shape B identification step before any reset, plus a warning against reflexively resetting main in Shape B repos.",
      "created_at": "2026-04-28T23:26:47Z",
      "updated_at": "2026-04-28T23:26:47Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/77#discussion_r3157802239",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/77",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3157802239"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/77#discussion_r3157802239"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/77"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3157802239/reactions",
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
      "original_start_line": 40,
      "start_side": "RIGHT",
      "line": null,
      "original_line": 43,
      "side": "RIGHT",
      "in_reply_to_id": 3157788658,
      "author_association": "OWNER",
      "original_position": 43,
      "position": 1,
      "subject_type": "line"
    }
  ]
}
```

</details>
