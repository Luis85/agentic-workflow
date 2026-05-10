---
number: 127
kind: pull-request
type: pull-request
type_locked: false
title: "chore(tokens): trim cli-todo example + archive full version"
aliases:
  - "chore(tokens): trim cli-todo example + archive full version"
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/127
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-05-01T11:55:13Z
updated_at: 2026-05-01T12:19:17Z
closed_at: 2026-05-01T12:19:15Z
comments_count: 2
events_count: 7
locked: false
feature_slug: null
stage: null
roadmap_status: cancelled
draft: false
merged: true
merged_at: 2026-05-01T12:19:15Z
merge_commit_sha: 7d4a7b32c4b55e94612df90e48a001d9a75c903c
base_ref: main
head_ref: chore/examples-trim
review_count: 2
review_comments_count: 2
commit_count: 2
changed_files: 31
additions: 2964
deletions: 2853
tags:
  - kind/pull-request
  - type/pull-request
  - status/cancelled
---

# chore(tokens): trim cli-todo example + archive full version

Source: https://github.com/Luis85/agentic-workflow/pull/127

## Body

## Summary
- Move all 14 cli-todo artifacts to \`examples/cli-todo/full/\`.
- Replace each top-level file with a one-page excerpt that points to the unabridged archive.
- Top-level mirror remains a complete validatable workflow (own \`workflow-state.md\`, IDs intact); the \`full/\` archive is pure human-reference content (own \`README.md\`, no \`workflow-state.md\`).
- Update \`examples/README.md\` and \`docs/sink.md\` to document the trimmed-mirror + archive pattern.

## Net savings
| | Before | After |
|---|---|---|
| \`examples/cli-todo/\` top-level (.md) | ~178 KB | ~13 KB |
| Per-file maximum | 51 KB (\`spec.md\`) | ≤ 2 KB |
| Full archive at \`cli-todo/full/\` | — | ~178 KB (preserved) |

Acceptance criterion ≤ 5 KB per top-level \`*.md\` met (largest is \`workflow-state.md\` at 1.8 KB).

## Plan reference
Chunk 4 of \`docs/superpowers/plans/2026-05-01-token-budget-cleanup.md\`.

## Test plan
- [x] \`npm run verify\` green locally.
- [x] \`check:traceability\` passes — trimmed top-level files still register their definition IDs in frontmatter; no body headings/tables to trigger reference validation.
- [x] \`check:specs\` passes — single \`workflow-state.md\` per example sub-tree top-level (the archive deliberately has no workflow-state).
- [ ] Confirm \`sites/index.html\` excerpts (\`examples/cli-todo/idea.md\`, \`requirements.md\`, \`tasks.md\`) still render correctly post-merge — paths preserved, content shortened.

🤖 Generated with [Claude Code](https://claude.com/claude-code)

## Comments

### Comment 4359227129

- Author: Luis85
- Created: 2026-05-01T12:18:29Z
- Updated: 2026-05-01T12:18:29Z
- URL: https://github.com/Luis85/agentic-workflow/pull/127#issuecomment-4359227129

@codex review

### Comment 4359227870

- Author: chatgpt-codex-connector[bot]
- Created: 2026-05-01T12:18:42Z
- Updated: 2026-05-01T12:18:42Z
- URL: https://github.com/Luis85/agentic-workflow/pull/127#issuecomment-4359227870

You have reached your Codex usage limits for code reviews. You can see your limits in the [Codex usage dashboard](https://chatgpt.com/codex/cloud/settings/usage).
To continue using code reviews, you can upgrade your account or add credits to your account and enable them for code reviews in your [settings](https://chatgpt.com/codex/cloud/settings/code-review).

## Issue Events

```json
[
  {
    "id": 25069613241,
    "node_id": "REFE_lADOSNUxQM8AAAABBCEVPM8AAAAF1kPwuQ",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25069613241",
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
    "commit_id": "fceec1d3f8bb64d64835119ae54c643fa8c4b765",
    "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/fceec1d3f8bb64d64835119ae54c643fa8c4b765",
    "created_at": "2026-05-01T12:20:16Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/127",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/127/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/127/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/127/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/127",
      "id": 4364244284,
      "node_id": "PR_kwDOSNUxQM7XaRgo",
      "number": 127,
      "title": "chore(tokens): trim cli-todo example + archive full version",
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
      "created_at": "2026-05-01T11:55:13Z",
      "updated_at": "2026-05-01T12:19:17Z",
      "closed_at": "2026-05-01T12:19:15Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/127",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/127",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/127.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/127.patch",
        "merged_at": "2026-05-01T12:19:15Z"
      },
      "body": "## Summary\n- Move all 14 cli-todo artifacts to \\`examples/cli-todo/full/\\`.\n- Replace each top-level file with a one-page excerpt that points to the unabridged archive.\n- Top-level mirror remains a complete validatable workflow (own \\`workflow-state.md\\`, IDs intact); the \\`full/\\` archive is pure human-reference content (own \\`README.md\\`, no \\`workflow-state.md\\`).\n- Update \\`examples/README.md\\` and \\`docs/sink.md\\` to document the trimmed-mirror + archive pattern.\n\n## Net savings\n| | Before | After |\n|---|---|---|\n| \\`examples/cli-todo/\\` top-level (.md) | ~178 KB | ~13 KB |\n| Per-file maximum | 51 KB (\\`spec.md\\`) | ≤ 2 KB |\n| Full archive at \\`cli-todo/full/\\` | — | ~178 KB (preserved) |\n\nAcceptance criterion ≤ 5 KB per top-level \\`*.md\\` met (largest is \\`workflow-state.md\\` at 1.8 KB).\n\n## Plan reference\nChunk 4 of \\`docs/superpowers/plans/2026-05-01-token-budget-cleanup.md\\`.\n\n## Test plan\n- [x] \\`npm run verify\\` green locally.\n- [x] \\`check:traceability\\` passes — trimmed top-level files still register their definition IDs in frontmatter; no body headings/tables to trigger reference validation.\n- [x] \\`check:specs\\` passes — single \\`workflow-state.md\\` per example sub-tree top-level (the archive deliberately has no workflow-state).\n- [ ] Confirm \\`sites/index.html\\` excerpts (\\`examples/cli-todo/idea.md\\`, \\`requirements.md\\`, \\`tasks.md\\`) still render correctly post-merge — paths preserved, content shortened.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/127/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/127/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25069594726,
    "node_id": "HRDE_lADOSNUxQM8AAAABBCEVPM8AAAAF1kOoZg",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25069594726",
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
    "created_at": "2026-05-01T12:19:17Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/127",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/127/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/127/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/127/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/127",
      "id": 4364244284,
      "node_id": "PR_kwDOSNUxQM7XaRgo",
      "number": 127,
      "title": "chore(tokens): trim cli-todo example + archive full version",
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
      "created_at": "2026-05-01T11:55:13Z",
      "updated_at": "2026-05-01T12:19:17Z",
      "closed_at": "2026-05-01T12:19:15Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/127",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/127",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/127.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/127.patch",
        "merged_at": "2026-05-01T12:19:15Z"
      },
      "body": "## Summary\n- Move all 14 cli-todo artifacts to \\`examples/cli-todo/full/\\`.\n- Replace each top-level file with a one-page excerpt that points to the unabridged archive.\n- Top-level mirror remains a complete validatable workflow (own \\`workflow-state.md\\`, IDs intact); the \\`full/\\` archive is pure human-reference content (own \\`README.md\\`, no \\`workflow-state.md\\`).\n- Update \\`examples/README.md\\` and \\`docs/sink.md\\` to document the trimmed-mirror + archive pattern.\n\n## Net savings\n| | Before | After |\n|---|---|---|\n| \\`examples/cli-todo/\\` top-level (.md) | ~178 KB | ~13 KB |\n| Per-file maximum | 51 KB (\\`spec.md\\`) | ≤ 2 KB |\n| Full archive at \\`cli-todo/full/\\` | — | ~178 KB (preserved) |\n\nAcceptance criterion ≤ 5 KB per top-level \\`*.md\\` met (largest is \\`workflow-state.md\\` at 1.8 KB).\n\n## Plan reference\nChunk 4 of \\`docs/superpowers/plans/2026-05-01-token-budget-cleanup.md\\`.\n\n## Test plan\n- [x] \\`npm run verify\\` green locally.\n- [x] \\`check:traceability\\` passes — trimmed top-level files still register their definition IDs in frontmatter; no body headings/tables to trigger reference validation.\n- [x] \\`check:specs\\` passes — single \\`workflow-state.md\\` per example sub-tree top-level (the archive deliberately has no workflow-state).\n- [ ] Confirm \\`sites/index.html\\` excerpts (\\`examples/cli-todo/idea.md\\`, \\`requirements.md\\`, \\`tasks.md\\`) still render correctly post-merge — paths preserved, content shortened.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/127/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/127/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25069593988,
    "node_id": "CE_lADOSNUxQM8AAAABBCEVPM8AAAAF1kOlhA",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25069593988",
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
    "created_at": "2026-05-01T12:19:15Z",
    "state_reason": null,
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/127",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/127/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/127/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/127/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/127",
      "id": 4364244284,
      "node_id": "PR_kwDOSNUxQM7XaRgo",
      "number": 127,
      "title": "chore(tokens): trim cli-todo example + archive full version",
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
      "created_at": "2026-05-01T11:55:13Z",
      "updated_at": "2026-05-01T12:19:17Z",
      "closed_at": "2026-05-01T12:19:15Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/127",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/127",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/127.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/127.patch",
        "merged_at": "2026-05-01T12:19:15Z"
      },
      "body": "## Summary\n- Move all 14 cli-todo artifacts to \\`examples/cli-todo/full/\\`.\n- Replace each top-level file with a one-page excerpt that points to the unabridged archive.\n- Top-level mirror remains a complete validatable workflow (own \\`workflow-state.md\\`, IDs intact); the \\`full/\\` archive is pure human-reference content (own \\`README.md\\`, no \\`workflow-state.md\\`).\n- Update \\`examples/README.md\\` and \\`docs/sink.md\\` to document the trimmed-mirror + archive pattern.\n\n## Net savings\n| | Before | After |\n|---|---|---|\n| \\`examples/cli-todo/\\` top-level (.md) | ~178 KB | ~13 KB |\n| Per-file maximum | 51 KB (\\`spec.md\\`) | ≤ 2 KB |\n| Full archive at \\`cli-todo/full/\\` | — | ~178 KB (preserved) |\n\nAcceptance criterion ≤ 5 KB per top-level \\`*.md\\` met (largest is \\`workflow-state.md\\` at 1.8 KB).\n\n## Plan reference\nChunk 4 of \\`docs/superpowers/plans/2026-05-01-token-budget-cleanup.md\\`.\n\n## Test plan\n- [x] \\`npm run verify\\` green locally.\n- [x] \\`check:traceability\\` passes — trimmed top-level files still register their definition IDs in frontmatter; no body headings/tables to trigger reference validation.\n- [x] \\`check:specs\\` passes — single \\`workflow-state.md\\` per example sub-tree top-level (the archive deliberately has no workflow-state).\n- [ ] Confirm \\`sites/index.html\\` excerpts (\\`examples/cli-todo/idea.md\\`, \\`requirements.md\\`, \\`tasks.md\\`) still render correctly post-merge — paths preserved, content shortened.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/127/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/127/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25069593953,
    "node_id": "ME_lADOSNUxQM8AAAABBCEVPM8AAAAF1kOlYQ",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25069593953",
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
    "commit_id": "7d4a7b32c4b55e94612df90e48a001d9a75c903c",
    "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/7d4a7b32c4b55e94612df90e48a001d9a75c903c",
    "created_at": "2026-05-01T12:19:15Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/127",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/127/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/127/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/127/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/127",
      "id": 4364244284,
      "node_id": "PR_kwDOSNUxQM7XaRgo",
      "number": 127,
      "title": "chore(tokens): trim cli-todo example + archive full version",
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
      "created_at": "2026-05-01T11:55:13Z",
      "updated_at": "2026-05-01T12:19:17Z",
      "closed_at": "2026-05-01T12:19:15Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/127",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/127",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/127.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/127.patch",
        "merged_at": "2026-05-01T12:19:15Z"
      },
      "body": "## Summary\n- Move all 14 cli-todo artifacts to \\`examples/cli-todo/full/\\`.\n- Replace each top-level file with a one-page excerpt that points to the unabridged archive.\n- Top-level mirror remains a complete validatable workflow (own \\`workflow-state.md\\`, IDs intact); the \\`full/\\` archive is pure human-reference content (own \\`README.md\\`, no \\`workflow-state.md\\`).\n- Update \\`examples/README.md\\` and \\`docs/sink.md\\` to document the trimmed-mirror + archive pattern.\n\n## Net savings\n| | Before | After |\n|---|---|---|\n| \\`examples/cli-todo/\\` top-level (.md) | ~178 KB | ~13 KB |\n| Per-file maximum | 51 KB (\\`spec.md\\`) | ≤ 2 KB |\n| Full archive at \\`cli-todo/full/\\` | — | ~178 KB (preserved) |\n\nAcceptance criterion ≤ 5 KB per top-level \\`*.md\\` met (largest is \\`workflow-state.md\\` at 1.8 KB).\n\n## Plan reference\nChunk 4 of \\`docs/superpowers/plans/2026-05-01-token-budget-cleanup.md\\`.\n\n## Test plan\n- [x] \\`npm run verify\\` green locally.\n- [x] \\`check:traceability\\` passes — trimmed top-level files still register their definition IDs in frontmatter; no body headings/tables to trigger reference validation.\n- [x] \\`check:specs\\` passes — single \\`workflow-state.md\\` per example sub-tree top-level (the archive deliberately has no workflow-state).\n- [ ] Confirm \\`sites/index.html\\` excerpts (\\`examples/cli-todo/idea.md\\`, \\`requirements.md\\`, \\`tasks.md\\`) still render correctly post-merge — paths preserved, content shortened.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/127/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/127/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25069579689,
    "node_id": "SE_lADOSNUxQM8AAAABBCEVPM8AAAAF1kNtqQ",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25069579689",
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
    "created_at": "2026-05-01T12:18:30Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/127",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/127/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/127/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/127/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/127",
      "id": 4364244284,
      "node_id": "PR_kwDOSNUxQM7XaRgo",
      "number": 127,
      "title": "chore(tokens): trim cli-todo example + archive full version",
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
      "created_at": "2026-05-01T11:55:13Z",
      "updated_at": "2026-05-01T12:19:17Z",
      "closed_at": "2026-05-01T12:19:15Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/127",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/127",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/127.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/127.patch",
        "merged_at": "2026-05-01T12:19:15Z"
      },
      "body": "## Summary\n- Move all 14 cli-todo artifacts to \\`examples/cli-todo/full/\\`.\n- Replace each top-level file with a one-page excerpt that points to the unabridged archive.\n- Top-level mirror remains a complete validatable workflow (own \\`workflow-state.md\\`, IDs intact); the \\`full/\\` archive is pure human-reference content (own \\`README.md\\`, no \\`workflow-state.md\\`).\n- Update \\`examples/README.md\\` and \\`docs/sink.md\\` to document the trimmed-mirror + archive pattern.\n\n## Net savings\n| | Before | After |\n|---|---|---|\n| \\`examples/cli-todo/\\` top-level (.md) | ~178 KB | ~13 KB |\n| Per-file maximum | 51 KB (\\`spec.md\\`) | ≤ 2 KB |\n| Full archive at \\`cli-todo/full/\\` | — | ~178 KB (preserved) |\n\nAcceptance criterion ≤ 5 KB per top-level \\`*.md\\` met (largest is \\`workflow-state.md\\` at 1.8 KB).\n\n## Plan reference\nChunk 4 of \\`docs/superpowers/plans/2026-05-01-token-budget-cleanup.md\\`.\n\n## Test plan\n- [x] \\`npm run verify\\` green locally.\n- [x] \\`check:traceability\\` passes — trimmed top-level files still register their definition IDs in frontmatter; no body headings/tables to trigger reference validation.\n- [x] \\`check:specs\\` passes — single \\`workflow-state.md\\` per example sub-tree top-level (the archive deliberately has no workflow-state).\n- [ ] Confirm \\`sites/index.html\\` excerpts (\\`examples/cli-todo/idea.md\\`, \\`requirements.md\\`, \\`tasks.md\\`) still render correctly post-merge — paths preserved, content shortened.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/127/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/127/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25069579657,
    "node_id": "MEE_lADOSNUxQM8AAAABBCEVPM8AAAAF1kNtiQ",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25069579657",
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
    "created_at": "2026-05-01T12:18:30Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/127",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/127/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/127/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/127/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/127",
      "id": 4364244284,
      "node_id": "PR_kwDOSNUxQM7XaRgo",
      "number": 127,
      "title": "chore(tokens): trim cli-todo example + archive full version",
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
      "created_at": "2026-05-01T11:55:13Z",
      "updated_at": "2026-05-01T12:19:17Z",
      "closed_at": "2026-05-01T12:19:15Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/127",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/127",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/127.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/127.patch",
        "merged_at": "2026-05-01T12:19:15Z"
      },
      "body": "## Summary\n- Move all 14 cli-todo artifacts to \\`examples/cli-todo/full/\\`.\n- Replace each top-level file with a one-page excerpt that points to the unabridged archive.\n- Top-level mirror remains a complete validatable workflow (own \\`workflow-state.md\\`, IDs intact); the \\`full/\\` archive is pure human-reference content (own \\`README.md\\`, no \\`workflow-state.md\\`).\n- Update \\`examples/README.md\\` and \\`docs/sink.md\\` to document the trimmed-mirror + archive pattern.\n\n## Net savings\n| | Before | After |\n|---|---|---|\n| \\`examples/cli-todo/\\` top-level (.md) | ~178 KB | ~13 KB |\n| Per-file maximum | 51 KB (\\`spec.md\\`) | ≤ 2 KB |\n| Full archive at \\`cli-todo/full/\\` | — | ~178 KB (preserved) |\n\nAcceptance criterion ≤ 5 KB per top-level \\`*.md\\` met (largest is \\`workflow-state.md\\` at 1.8 KB).\n\n## Plan reference\nChunk 4 of \\`docs/superpowers/plans/2026-05-01-token-budget-cleanup.md\\`.\n\n## Test plan\n- [x] \\`npm run verify\\` green locally.\n- [x] \\`check:traceability\\` passes — trimmed top-level files still register their definition IDs in frontmatter; no body headings/tables to trigger reference validation.\n- [x] \\`check:specs\\` passes — single \\`workflow-state.md\\` per example sub-tree top-level (the archive deliberately has no workflow-state).\n- [ ] Confirm \\`sites/index.html\\` excerpts (\\`examples/cli-todo/idea.md\\`, \\`requirements.md\\`, \\`tasks.md\\`) still render correctly post-merge — paths preserved, content shortened.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/127/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/127/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25069576964,
    "node_id": "REFE_lADOSNUxQM8AAAABBCEVPM8AAAAF1kNjBA",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25069576964",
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
    "commit_id": "a2bb8cb4ed906a8c3890a666ee6d270f53c5ea6a",
    "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/a2bb8cb4ed906a8c3890a666ee6d270f53c5ea6a",
    "created_at": "2026-05-01T12:18:22Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/127",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/127/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/127/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/127/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/127",
      "id": 4364244284,
      "node_id": "PR_kwDOSNUxQM7XaRgo",
      "number": 127,
      "title": "chore(tokens): trim cli-todo example + archive full version",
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
      "created_at": "2026-05-01T11:55:13Z",
      "updated_at": "2026-05-01T12:19:17Z",
      "closed_at": "2026-05-01T12:19:15Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/127",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/127",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/127.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/127.patch",
        "merged_at": "2026-05-01T12:19:15Z"
      },
      "body": "## Summary\n- Move all 14 cli-todo artifacts to \\`examples/cli-todo/full/\\`.\n- Replace each top-level file with a one-page excerpt that points to the unabridged archive.\n- Top-level mirror remains a complete validatable workflow (own \\`workflow-state.md\\`, IDs intact); the \\`full/\\` archive is pure human-reference content (own \\`README.md\\`, no \\`workflow-state.md\\`).\n- Update \\`examples/README.md\\` and \\`docs/sink.md\\` to document the trimmed-mirror + archive pattern.\n\n## Net savings\n| | Before | After |\n|---|---|---|\n| \\`examples/cli-todo/\\` top-level (.md) | ~178 KB | ~13 KB |\n| Per-file maximum | 51 KB (\\`spec.md\\`) | ≤ 2 KB |\n| Full archive at \\`cli-todo/full/\\` | — | ~178 KB (preserved) |\n\nAcceptance criterion ≤ 5 KB per top-level \\`*.md\\` met (largest is \\`workflow-state.md\\` at 1.8 KB).\n\n## Plan reference\nChunk 4 of \\`docs/superpowers/plans/2026-05-01-token-budget-cleanup.md\\`.\n\n## Test plan\n- [x] \\`npm run verify\\` green locally.\n- [x] \\`check:traceability\\` passes — trimmed top-level files still register their definition IDs in frontmatter; no body headings/tables to trigger reference validation.\n- [x] \\`check:specs\\` passes — single \\`workflow-state.md\\` per example sub-tree top-level (the archive deliberately has no workflow-state).\n- [ ] Confirm \\`sites/index.html\\` excerpts (\\`examples/cli-todo/idea.md\\`, \\`requirements.md\\`, \\`tasks.md\\`) still render correctly post-merge — paths preserved, content shortened.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/127/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/127/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  }
]
```

## Reviews

### Review 4211038323

- Author: chatgpt-codex-connector[bot]
- State: COMMENTED
- Commit: de85cb12e89fb8a94a8c26c8ddf9f3fcab117133
- Submitted: 2026-05-01T11:57:38Z
- URL: https://github.com/Luis85/agentic-workflow/pull/127#pullrequestreview-4211038323


### 💡 Codex Review

Here are some automated review suggestions for this pull request.

**Reviewed commit:** `de85cb12e8`
    

<details> <summary>ℹ️ About Codex in GitHub</summary>
<br/>

[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you
- Open a pull request for review
- Mark a draft as ready
- Comment "@codex review".

If Codex has suggestions, it will comment; otherwise it will react with 👍.




Codex can also answer questions or update the PR. Try commenting "@codex address that feedback".
            
</details>

### Review 4211091587

- Author: Luis85
- State: COMMENTED
- Commit: a2bb8cb4ed906a8c3890a666ee6d270f53c5ea6a
- Submitted: 2026-05-01T12:18:27Z
- URL: https://github.com/Luis85/agentic-workflow/pull/127#pullrequestreview-4211091587

_No body._

## Review Comments

### Review Comment 3173076399

- Author: chatgpt-codex-connector[bot]
- Path: docs/sink.md
- Line: 361
- Commit: de85cb12e89fb8a94a8c26c8ddf9f3fcab117133
- Created: 2026-05-01T11:57:38Z
- Updated: 2026-05-01T11:57:39Z
- URL: https://github.com/Luis85/agentic-workflow/pull/127#discussion_r3173076399

```diff
@@ -358,12 +358,14 @@ A portfolio is bootstrapped with `/portfolio:start <slug>`. The three cycle comm
 - **Simulates an adopting project.** Each `examples/<slug>/` mirrors the shape of `specs/<slug>/` exactly, so a reader can see every artifact a real feature produces without running the workflow themselves.
 - **Project-local ADRs.** Each example has its own `examples/<slug>/adr/` directory. The numbering (`ADR-CLI-0001`, `ADR-AUTH-0001`, …) is independent of `docs/adr/` and uses the example's `<AREA>` prefix. This deliberately models what ADR naming looks like inside an adopting project, where the template's global `ADR-0001…0005` would not be inherited.
 - **Read-only for agents.** Agents may read example artifacts for reference (e.g. "what does a complete design.md look like?") but must never write to `examples/` as part of a workflow run.
+- **Trimmed top-level + full mirror.** Within an `examples/<slug>/` folder, the top-level artifact files are trimmed one-page excerpts so agents that scan the directory load tens of KB, not hundreds. The unabridged versions live in `examples/<slug>/full/` for human reference and remain a complete validatable workflow (own `workflow-state.md`, own ADR sequence). Agents should prefer the trimmed top-level files; the `full/` siblings are human-only reference.
```

**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Remove incorrect workflow-state claim for full archives**

This new guidance says `examples/<slug>/full/` is a “complete validatable workflow” with its own `workflow-state.md`, but the same commit establishes the opposite contract (`examples/cli-todo/full/README.md` explicitly says the full archive intentionally has no `workflow-state.md` and uses the parent as canonical). Leaving this contradiction in the canonical sink doc can cause maintainers to add extra state files under `full/`, which breaks the documented single-canonical-state model for trimmed examples.

Useful? React with 👍 / 👎.

### Review Comment 3173133608

- Author: Luis85
- Path: docs/sink.md
- Line: 361
- Commit: de85cb12e89fb8a94a8c26c8ddf9f3fcab117133
- Created: 2026-05-01T12:18:27Z
- Updated: 2026-05-01T12:18:27Z
- URL: https://github.com/Luis85/agentic-workflow/pull/127#discussion_r3173133608

```diff
@@ -358,12 +358,14 @@ A portfolio is bootstrapped with `/portfolio:start <slug>`. The three cycle comm
 - **Simulates an adopting project.** Each `examples/<slug>/` mirrors the shape of `specs/<slug>/` exactly, so a reader can see every artifact a real feature produces without running the workflow themselves.
 - **Project-local ADRs.** Each example has its own `examples/<slug>/adr/` directory. The numbering (`ADR-CLI-0001`, `ADR-AUTH-0001`, …) is independent of `docs/adr/` and uses the example's `<AREA>` prefix. This deliberately models what ADR naming looks like inside an adopting project, where the template's global `ADR-0001…0005` would not be inherited.
 - **Read-only for agents.** Agents may read example artifacts for reference (e.g. "what does a complete design.md look like?") but must never write to `examples/` as part of a workflow run.
+- **Trimmed top-level + full mirror.** Within an `examples/<slug>/` folder, the top-level artifact files are trimmed one-page excerpts so agents that scan the directory load tens of KB, not hundreds. The unabridged versions live in `examples/<slug>/full/` for human reference and remain a complete validatable workflow (own `workflow-state.md`, own ADR sequence). Agents should prefer the trimmed top-level files; the `full/` siblings are human-only reference.
```

Fixed in a2bb8cb — rewrote the bullet so the parent's `workflow-state.md` is the single canonical workflow record and `full/` only owns its project-local ADR sequence. Aligned with `examples/cli-todo/full/README.md`.

## Raw API Payload

<details>
<summary>JSON snapshot</summary>

```json
{
  "type": "pull_request",
  "item": {
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/127",
    "id": 3613988904,
    "node_id": "PR_kwDOSNUxQM7XaRgo",
    "html_url": "https://github.com/Luis85/agentic-workflow/pull/127",
    "diff_url": "https://github.com/Luis85/agentic-workflow/pull/127.diff",
    "patch_url": "https://github.com/Luis85/agentic-workflow/pull/127.patch",
    "issue_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/127",
    "number": 127,
    "state": "closed",
    "locked": false,
    "title": "chore(tokens): trim cli-todo example + archive full version",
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
    "body": "## Summary\n- Move all 14 cli-todo artifacts to \\`examples/cli-todo/full/\\`.\n- Replace each top-level file with a one-page excerpt that points to the unabridged archive.\n- Top-level mirror remains a complete validatable workflow (own \\`workflow-state.md\\`, IDs intact); the \\`full/\\` archive is pure human-reference content (own \\`README.md\\`, no \\`workflow-state.md\\`).\n- Update \\`examples/README.md\\` and \\`docs/sink.md\\` to document the trimmed-mirror + archive pattern.\n\n## Net savings\n| | Before | After |\n|---|---|---|\n| \\`examples/cli-todo/\\` top-level (.md) | ~178 KB | ~13 KB |\n| Per-file maximum | 51 KB (\\`spec.md\\`) | ≤ 2 KB |\n| Full archive at \\`cli-todo/full/\\` | — | ~178 KB (preserved) |\n\nAcceptance criterion ≤ 5 KB per top-level \\`*.md\\` met (largest is \\`workflow-state.md\\` at 1.8 KB).\n\n## Plan reference\nChunk 4 of \\`docs/superpowers/plans/2026-05-01-token-budget-cleanup.md\\`.\n\n## Test plan\n- [x] \\`npm run verify\\` green locally.\n- [x] \\`check:traceability\\` passes — trimmed top-level files still register their definition IDs in frontmatter; no body headings/tables to trigger reference validation.\n- [x] \\`check:specs\\` passes — single \\`workflow-state.md\\` per example sub-tree top-level (the archive deliberately has no workflow-state).\n- [ ] Confirm \\`sites/index.html\\` excerpts (\\`examples/cli-todo/idea.md\\`, \\`requirements.md\\`, \\`tasks.md\\`) still render correctly post-merge — paths preserved, content shortened.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
    "created_at": "2026-05-01T11:55:13Z",
    "updated_at": "2026-05-01T12:19:17Z",
    "closed_at": "2026-05-01T12:19:15Z",
    "merged_at": "2026-05-01T12:19:15Z",
    "merge_commit_sha": "7d4a7b32c4b55e94612df90e48a001d9a75c903c",
    "assignees": [],
    "requested_reviewers": [],
    "requested_teams": [],
    "labels": [],
    "milestone": null,
    "draft": false,
    "commits_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/127/commits",
    "review_comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/127/comments",
    "review_comment_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments{/number}",
    "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/127/comments",
    "statuses_url": "https://api.github.com/repos/Luis85/agentic-workflow/statuses/a2bb8cb4ed906a8c3890a666ee6d270f53c5ea6a",
    "head": {
      "label": "Luis85:chore/examples-trim",
      "ref": "chore/examples-trim",
      "sha": "a2bb8cb4ed906a8c3890a666ee6d270f53c5ea6a",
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
      "sha": "c89dfb33772674f6c06b963e4d6a580b41e3648b",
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
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/127"
      },
      "html": {
        "href": "https://github.com/Luis85/agentic-workflow/pull/127"
      },
      "issue": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/issues/127"
      },
      "comments": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/issues/127/comments"
      },
      "review_comments": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/127/comments"
      },
      "review_comment": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments{/number}"
      },
      "commits": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/127/commits"
      },
      "statuses": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/statuses/a2bb8cb4ed906a8c3890a666ee6d270f53c5ea6a"
      }
    },
    "author_association": "OWNER",
    "auto_merge": null,
    "assignee": null,
    "active_lock_reason": null,
    "commits": 2,
    "changed_files": 31,
    "additions": 2964,
    "deletions": 2853
  },
  "comments": [
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/comments/4359227129",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/127#issuecomment-4359227129",
      "issue_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/127",
      "id": 4359227129,
      "node_id": "IC_kwDOSNUxQM8AAAABA9SG-Q",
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
      "created_at": "2026-05-01T12:18:29Z",
      "updated_at": "2026-05-01T12:18:29Z",
      "body": "@codex review",
      "author_association": "OWNER",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/comments/4359227129/reactions",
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
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/comments/4359227870",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/127#issuecomment-4359227870",
      "issue_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/127",
      "id": 4359227870,
      "node_id": "IC_kwDOSNUxQM8AAAABA9SJ3g",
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
      "created_at": "2026-05-01T12:18:42Z",
      "updated_at": "2026-05-01T12:18:42Z",
      "body": "You have reached your Codex usage limits for code reviews. You can see your limits in the [Codex usage dashboard](https://chatgpt.com/codex/cloud/settings/usage).\nTo continue using code reviews, you can upgrade your account or add credits to your account and enable them for code reviews in your [settings](https://chatgpt.com/codex/cloud/settings/code-review).",
      "author_association": "NONE",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/comments/4359227870/reactions",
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
      "id": 25069613241,
      "node_id": "REFE_lADOSNUxQM8AAAABBCEVPM8AAAAF1kPwuQ",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25069613241",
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
      "commit_id": "fceec1d3f8bb64d64835119ae54c643fa8c4b765",
      "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/fceec1d3f8bb64d64835119ae54c643fa8c4b765",
      "created_at": "2026-05-01T12:20:16Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/127",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/127/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/127/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/127/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/127",
        "id": 4364244284,
        "node_id": "PR_kwDOSNUxQM7XaRgo",
        "number": 127,
        "title": "chore(tokens): trim cli-todo example + archive full version",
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
        "created_at": "2026-05-01T11:55:13Z",
        "updated_at": "2026-05-01T12:19:17Z",
        "closed_at": "2026-05-01T12:19:15Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/127",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/127",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/127.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/127.patch",
          "merged_at": "2026-05-01T12:19:15Z"
        },
        "body": "## Summary\n- Move all 14 cli-todo artifacts to \\`examples/cli-todo/full/\\`.\n- Replace each top-level file with a one-page excerpt that points to the unabridged archive.\n- Top-level mirror remains a complete validatable workflow (own \\`workflow-state.md\\`, IDs intact); the \\`full/\\` archive is pure human-reference content (own \\`README.md\\`, no \\`workflow-state.md\\`).\n- Update \\`examples/README.md\\` and \\`docs/sink.md\\` to document the trimmed-mirror + archive pattern.\n\n## Net savings\n| | Before | After |\n|---|---|---|\n| \\`examples/cli-todo/\\` top-level (.md) | ~178 KB | ~13 KB |\n| Per-file maximum | 51 KB (\\`spec.md\\`) | ≤ 2 KB |\n| Full archive at \\`cli-todo/full/\\` | — | ~178 KB (preserved) |\n\nAcceptance criterion ≤ 5 KB per top-level \\`*.md\\` met (largest is \\`workflow-state.md\\` at 1.8 KB).\n\n## Plan reference\nChunk 4 of \\`docs/superpowers/plans/2026-05-01-token-budget-cleanup.md\\`.\n\n## Test plan\n- [x] \\`npm run verify\\` green locally.\n- [x] \\`check:traceability\\` passes — trimmed top-level files still register their definition IDs in frontmatter; no body headings/tables to trigger reference validation.\n- [x] \\`check:specs\\` passes — single \\`workflow-state.md\\` per example sub-tree top-level (the archive deliberately has no workflow-state).\n- [ ] Confirm \\`sites/index.html\\` excerpts (\\`examples/cli-todo/idea.md\\`, \\`requirements.md\\`, \\`tasks.md\\`) still render correctly post-merge — paths preserved, content shortened.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/127/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/127/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25069594726,
      "node_id": "HRDE_lADOSNUxQM8AAAABBCEVPM8AAAAF1kOoZg",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25069594726",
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
      "created_at": "2026-05-01T12:19:17Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/127",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/127/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/127/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/127/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/127",
        "id": 4364244284,
        "node_id": "PR_kwDOSNUxQM7XaRgo",
        "number": 127,
        "title": "chore(tokens): trim cli-todo example + archive full version",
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
        "created_at": "2026-05-01T11:55:13Z",
        "updated_at": "2026-05-01T12:19:17Z",
        "closed_at": "2026-05-01T12:19:15Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/127",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/127",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/127.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/127.patch",
          "merged_at": "2026-05-01T12:19:15Z"
        },
        "body": "## Summary\n- Move all 14 cli-todo artifacts to \\`examples/cli-todo/full/\\`.\n- Replace each top-level file with a one-page excerpt that points to the unabridged archive.\n- Top-level mirror remains a complete validatable workflow (own \\`workflow-state.md\\`, IDs intact); the \\`full/\\` archive is pure human-reference content (own \\`README.md\\`, no \\`workflow-state.md\\`).\n- Update \\`examples/README.md\\` and \\`docs/sink.md\\` to document the trimmed-mirror + archive pattern.\n\n## Net savings\n| | Before | After |\n|---|---|---|\n| \\`examples/cli-todo/\\` top-level (.md) | ~178 KB | ~13 KB |\n| Per-file maximum | 51 KB (\\`spec.md\\`) | ≤ 2 KB |\n| Full archive at \\`cli-todo/full/\\` | — | ~178 KB (preserved) |\n\nAcceptance criterion ≤ 5 KB per top-level \\`*.md\\` met (largest is \\`workflow-state.md\\` at 1.8 KB).\n\n## Plan reference\nChunk 4 of \\`docs/superpowers/plans/2026-05-01-token-budget-cleanup.md\\`.\n\n## Test plan\n- [x] \\`npm run verify\\` green locally.\n- [x] \\`check:traceability\\` passes — trimmed top-level files still register their definition IDs in frontmatter; no body headings/tables to trigger reference validation.\n- [x] \\`check:specs\\` passes — single \\`workflow-state.md\\` per example sub-tree top-level (the archive deliberately has no workflow-state).\n- [ ] Confirm \\`sites/index.html\\` excerpts (\\`examples/cli-todo/idea.md\\`, \\`requirements.md\\`, \\`tasks.md\\`) still render correctly post-merge — paths preserved, content shortened.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/127/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/127/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25069593988,
      "node_id": "CE_lADOSNUxQM8AAAABBCEVPM8AAAAF1kOlhA",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25069593988",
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
      "created_at": "2026-05-01T12:19:15Z",
      "state_reason": null,
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/127",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/127/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/127/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/127/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/127",
        "id": 4364244284,
        "node_id": "PR_kwDOSNUxQM7XaRgo",
        "number": 127,
        "title": "chore(tokens): trim cli-todo example + archive full version",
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
        "created_at": "2026-05-01T11:55:13Z",
        "updated_at": "2026-05-01T12:19:17Z",
        "closed_at": "2026-05-01T12:19:15Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/127",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/127",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/127.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/127.patch",
          "merged_at": "2026-05-01T12:19:15Z"
        },
        "body": "## Summary\n- Move all 14 cli-todo artifacts to \\`examples/cli-todo/full/\\`.\n- Replace each top-level file with a one-page excerpt that points to the unabridged archive.\n- Top-level mirror remains a complete validatable workflow (own \\`workflow-state.md\\`, IDs intact); the \\`full/\\` archive is pure human-reference content (own \\`README.md\\`, no \\`workflow-state.md\\`).\n- Update \\`examples/README.md\\` and \\`docs/sink.md\\` to document the trimmed-mirror + archive pattern.\n\n## Net savings\n| | Before | After |\n|---|---|---|\n| \\`examples/cli-todo/\\` top-level (.md) | ~178 KB | ~13 KB |\n| Per-file maximum | 51 KB (\\`spec.md\\`) | ≤ 2 KB |\n| Full archive at \\`cli-todo/full/\\` | — | ~178 KB (preserved) |\n\nAcceptance criterion ≤ 5 KB per top-level \\`*.md\\` met (largest is \\`workflow-state.md\\` at 1.8 KB).\n\n## Plan reference\nChunk 4 of \\`docs/superpowers/plans/2026-05-01-token-budget-cleanup.md\\`.\n\n## Test plan\n- [x] \\`npm run verify\\` green locally.\n- [x] \\`check:traceability\\` passes — trimmed top-level files still register their definition IDs in frontmatter; no body headings/tables to trigger reference validation.\n- [x] \\`check:specs\\` passes — single \\`workflow-state.md\\` per example sub-tree top-level (the archive deliberately has no workflow-state).\n- [ ] Confirm \\`sites/index.html\\` excerpts (\\`examples/cli-todo/idea.md\\`, \\`requirements.md\\`, \\`tasks.md\\`) still render correctly post-merge — paths preserved, content shortened.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/127/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/127/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25069593953,
      "node_id": "ME_lADOSNUxQM8AAAABBCEVPM8AAAAF1kOlYQ",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25069593953",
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
      "commit_id": "7d4a7b32c4b55e94612df90e48a001d9a75c903c",
      "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/7d4a7b32c4b55e94612df90e48a001d9a75c903c",
      "created_at": "2026-05-01T12:19:15Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/127",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/127/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/127/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/127/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/127",
        "id": 4364244284,
        "node_id": "PR_kwDOSNUxQM7XaRgo",
        "number": 127,
        "title": "chore(tokens): trim cli-todo example + archive full version",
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
        "created_at": "2026-05-01T11:55:13Z",
        "updated_at": "2026-05-01T12:19:17Z",
        "closed_at": "2026-05-01T12:19:15Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/127",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/127",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/127.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/127.patch",
          "merged_at": "2026-05-01T12:19:15Z"
        },
        "body": "## Summary\n- Move all 14 cli-todo artifacts to \\`examples/cli-todo/full/\\`.\n- Replace each top-level file with a one-page excerpt that points to the unabridged archive.\n- Top-level mirror remains a complete validatable workflow (own \\`workflow-state.md\\`, IDs intact); the \\`full/\\` archive is pure human-reference content (own \\`README.md\\`, no \\`workflow-state.md\\`).\n- Update \\`examples/README.md\\` and \\`docs/sink.md\\` to document the trimmed-mirror + archive pattern.\n\n## Net savings\n| | Before | After |\n|---|---|---|\n| \\`examples/cli-todo/\\` top-level (.md) | ~178 KB | ~13 KB |\n| Per-file maximum | 51 KB (\\`spec.md\\`) | ≤ 2 KB |\n| Full archive at \\`cli-todo/full/\\` | — | ~178 KB (preserved) |\n\nAcceptance criterion ≤ 5 KB per top-level \\`*.md\\` met (largest is \\`workflow-state.md\\` at 1.8 KB).\n\n## Plan reference\nChunk 4 of \\`docs/superpowers/plans/2026-05-01-token-budget-cleanup.md\\`.\n\n## Test plan\n- [x] \\`npm run verify\\` green locally.\n- [x] \\`check:traceability\\` passes — trimmed top-level files still register their definition IDs in frontmatter; no body headings/tables to trigger reference validation.\n- [x] \\`check:specs\\` passes — single \\`workflow-state.md\\` per example sub-tree top-level (the archive deliberately has no workflow-state).\n- [ ] Confirm \\`sites/index.html\\` excerpts (\\`examples/cli-todo/idea.md\\`, \\`requirements.md\\`, \\`tasks.md\\`) still render correctly post-merge — paths preserved, content shortened.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/127/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/127/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25069579689,
      "node_id": "SE_lADOSNUxQM8AAAABBCEVPM8AAAAF1kNtqQ",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25069579689",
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
      "created_at": "2026-05-01T12:18:30Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/127",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/127/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/127/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/127/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/127",
        "id": 4364244284,
        "node_id": "PR_kwDOSNUxQM7XaRgo",
        "number": 127,
        "title": "chore(tokens): trim cli-todo example + archive full version",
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
        "created_at": "2026-05-01T11:55:13Z",
        "updated_at": "2026-05-01T12:19:17Z",
        "closed_at": "2026-05-01T12:19:15Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/127",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/127",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/127.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/127.patch",
          "merged_at": "2026-05-01T12:19:15Z"
        },
        "body": "## Summary\n- Move all 14 cli-todo artifacts to \\`examples/cli-todo/full/\\`.\n- Replace each top-level file with a one-page excerpt that points to the unabridged archive.\n- Top-level mirror remains a complete validatable workflow (own \\`workflow-state.md\\`, IDs intact); the \\`full/\\` archive is pure human-reference content (own \\`README.md\\`, no \\`workflow-state.md\\`).\n- Update \\`examples/README.md\\` and \\`docs/sink.md\\` to document the trimmed-mirror + archive pattern.\n\n## Net savings\n| | Before | After |\n|---|---|---|\n| \\`examples/cli-todo/\\` top-level (.md) | ~178 KB | ~13 KB |\n| Per-file maximum | 51 KB (\\`spec.md\\`) | ≤ 2 KB |\n| Full archive at \\`cli-todo/full/\\` | — | ~178 KB (preserved) |\n\nAcceptance criterion ≤ 5 KB per top-level \\`*.md\\` met (largest is \\`workflow-state.md\\` at 1.8 KB).\n\n## Plan reference\nChunk 4 of \\`docs/superpowers/plans/2026-05-01-token-budget-cleanup.md\\`.\n\n## Test plan\n- [x] \\`npm run verify\\` green locally.\n- [x] \\`check:traceability\\` passes — trimmed top-level files still register their definition IDs in frontmatter; no body headings/tables to trigger reference validation.\n- [x] \\`check:specs\\` passes — single \\`workflow-state.md\\` per example sub-tree top-level (the archive deliberately has no workflow-state).\n- [ ] Confirm \\`sites/index.html\\` excerpts (\\`examples/cli-todo/idea.md\\`, \\`requirements.md\\`, \\`tasks.md\\`) still render correctly post-merge — paths preserved, content shortened.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/127/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/127/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25069579657,
      "node_id": "MEE_lADOSNUxQM8AAAABBCEVPM8AAAAF1kNtiQ",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25069579657",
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
      "created_at": "2026-05-01T12:18:30Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/127",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/127/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/127/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/127/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/127",
        "id": 4364244284,
        "node_id": "PR_kwDOSNUxQM7XaRgo",
        "number": 127,
        "title": "chore(tokens): trim cli-todo example + archive full version",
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
        "created_at": "2026-05-01T11:55:13Z",
        "updated_at": "2026-05-01T12:19:17Z",
        "closed_at": "2026-05-01T12:19:15Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/127",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/127",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/127.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/127.patch",
          "merged_at": "2026-05-01T12:19:15Z"
        },
        "body": "## Summary\n- Move all 14 cli-todo artifacts to \\`examples/cli-todo/full/\\`.\n- Replace each top-level file with a one-page excerpt that points to the unabridged archive.\n- Top-level mirror remains a complete validatable workflow (own \\`workflow-state.md\\`, IDs intact); the \\`full/\\` archive is pure human-reference content (own \\`README.md\\`, no \\`workflow-state.md\\`).\n- Update \\`examples/README.md\\` and \\`docs/sink.md\\` to document the trimmed-mirror + archive pattern.\n\n## Net savings\n| | Before | After |\n|---|---|---|\n| \\`examples/cli-todo/\\` top-level (.md) | ~178 KB | ~13 KB |\n| Per-file maximum | 51 KB (\\`spec.md\\`) | ≤ 2 KB |\n| Full archive at \\`cli-todo/full/\\` | — | ~178 KB (preserved) |\n\nAcceptance criterion ≤ 5 KB per top-level \\`*.md\\` met (largest is \\`workflow-state.md\\` at 1.8 KB).\n\n## Plan reference\nChunk 4 of \\`docs/superpowers/plans/2026-05-01-token-budget-cleanup.md\\`.\n\n## Test plan\n- [x] \\`npm run verify\\` green locally.\n- [x] \\`check:traceability\\` passes — trimmed top-level files still register their definition IDs in frontmatter; no body headings/tables to trigger reference validation.\n- [x] \\`check:specs\\` passes — single \\`workflow-state.md\\` per example sub-tree top-level (the archive deliberately has no workflow-state).\n- [ ] Confirm \\`sites/index.html\\` excerpts (\\`examples/cli-todo/idea.md\\`, \\`requirements.md\\`, \\`tasks.md\\`) still render correctly post-merge — paths preserved, content shortened.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/127/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/127/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25069576964,
      "node_id": "REFE_lADOSNUxQM8AAAABBCEVPM8AAAAF1kNjBA",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25069576964",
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
      "commit_id": "a2bb8cb4ed906a8c3890a666ee6d270f53c5ea6a",
      "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/a2bb8cb4ed906a8c3890a666ee6d270f53c5ea6a",
      "created_at": "2026-05-01T12:18:22Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/127",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/127/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/127/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/127/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/127",
        "id": 4364244284,
        "node_id": "PR_kwDOSNUxQM7XaRgo",
        "number": 127,
        "title": "chore(tokens): trim cli-todo example + archive full version",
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
        "created_at": "2026-05-01T11:55:13Z",
        "updated_at": "2026-05-01T12:19:17Z",
        "closed_at": "2026-05-01T12:19:15Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/127",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/127",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/127.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/127.patch",
          "merged_at": "2026-05-01T12:19:15Z"
        },
        "body": "## Summary\n- Move all 14 cli-todo artifacts to \\`examples/cli-todo/full/\\`.\n- Replace each top-level file with a one-page excerpt that points to the unabridged archive.\n- Top-level mirror remains a complete validatable workflow (own \\`workflow-state.md\\`, IDs intact); the \\`full/\\` archive is pure human-reference content (own \\`README.md\\`, no \\`workflow-state.md\\`).\n- Update \\`examples/README.md\\` and \\`docs/sink.md\\` to document the trimmed-mirror + archive pattern.\n\n## Net savings\n| | Before | After |\n|---|---|---|\n| \\`examples/cli-todo/\\` top-level (.md) | ~178 KB | ~13 KB |\n| Per-file maximum | 51 KB (\\`spec.md\\`) | ≤ 2 KB |\n| Full archive at \\`cli-todo/full/\\` | — | ~178 KB (preserved) |\n\nAcceptance criterion ≤ 5 KB per top-level \\`*.md\\` met (largest is \\`workflow-state.md\\` at 1.8 KB).\n\n## Plan reference\nChunk 4 of \\`docs/superpowers/plans/2026-05-01-token-budget-cleanup.md\\`.\n\n## Test plan\n- [x] \\`npm run verify\\` green locally.\n- [x] \\`check:traceability\\` passes — trimmed top-level files still register their definition IDs in frontmatter; no body headings/tables to trigger reference validation.\n- [x] \\`check:specs\\` passes — single \\`workflow-state.md\\` per example sub-tree top-level (the archive deliberately has no workflow-state).\n- [ ] Confirm \\`sites/index.html\\` excerpts (\\`examples/cli-todo/idea.md\\`, \\`requirements.md\\`, \\`tasks.md\\`) still render correctly post-merge — paths preserved, content shortened.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/127/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/127/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    }
  ],
  "reviews": [
    {
      "id": 4211038323,
      "node_id": "PRR_kwDOSNUxQM76_1hz",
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
      "body": "\n### 💡 Codex Review\n\nHere are some automated review suggestions for this pull request.\n\n**Reviewed commit:** `de85cb12e8`\n    \n\n<details> <summary>ℹ️ About Codex in GitHub</summary>\n<br/>\n\n[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you\n- Open a pull request for review\n- Mark a draft as ready\n- Comment \"@codex review\".\n\nIf Codex has suggestions, it will comment; otherwise it will react with 👍.\n\n\n\n\nCodex can also answer questions or update the PR. Try commenting \"@codex address that feedback\".\n            \n</details>",
      "state": "COMMENTED",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/127#pullrequestreview-4211038323",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/127",
      "author_association": "NONE",
      "_links": {
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/127#pullrequestreview-4211038323"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/127"
        }
      },
      "submitted_at": "2026-05-01T11:57:38Z",
      "commit_id": "de85cb12e89fb8a94a8c26c8ddf9f3fcab117133"
    },
    {
      "id": 4211091587,
      "node_id": "PRR_kwDOSNUxQM77ACiD",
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
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/127#pullrequestreview-4211091587",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/127",
      "author_association": "OWNER",
      "_links": {
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/127#pullrequestreview-4211091587"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/127"
        }
      },
      "submitted_at": "2026-05-01T12:18:27Z",
      "commit_id": "a2bb8cb4ed906a8c3890a666ee6d270f53c5ea6a"
    }
  ],
  "reviewComments": [
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3173076399",
      "pull_request_review_id": 4211038323,
      "id": 3173076399,
      "node_id": "PRRC_kwDOSNUxQM69IU2v",
      "diff_hunk": "@@ -358,12 +358,14 @@ A portfolio is bootstrapped with `/portfolio:start <slug>`. The three cycle comm\n - **Simulates an adopting project.** Each `examples/<slug>/` mirrors the shape of `specs/<slug>/` exactly, so a reader can see every artifact a real feature produces without running the workflow themselves.\n - **Project-local ADRs.** Each example has its own `examples/<slug>/adr/` directory. The numbering (`ADR-CLI-0001`, `ADR-AUTH-0001`, …) is independent of `docs/adr/` and uses the example's `<AREA>` prefix. This deliberately models what ADR naming looks like inside an adopting project, where the template's global `ADR-0001…0005` would not be inherited.\n - **Read-only for agents.** Agents may read example artifacts for reference (e.g. \"what does a complete design.md look like?\") but must never write to `examples/` as part of a workflow run.\n+- **Trimmed top-level + full mirror.** Within an `examples/<slug>/` folder, the top-level artifact files are trimmed one-page excerpts so agents that scan the directory load tens of KB, not hundreds. The unabridged versions live in `examples/<slug>/full/` for human reference and remain a complete validatable workflow (own `workflow-state.md`, own ADR sequence). Agents should prefer the trimmed top-level files; the `full/` siblings are human-only reference.",
      "path": "docs/sink.md",
      "commit_id": "de85cb12e89fb8a94a8c26c8ddf9f3fcab117133",
      "original_commit_id": "de85cb12e89fb8a94a8c26c8ddf9f3fcab117133",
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
      "body": "**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Remove incorrect workflow-state claim for full archives**\n\nThis new guidance says `examples/<slug>/full/` is a “complete validatable workflow” with its own `workflow-state.md`, but the same commit establishes the opposite contract (`examples/cli-todo/full/README.md` explicitly says the full archive intentionally has no `workflow-state.md` and uses the parent as canonical). Leaving this contradiction in the canonical sink doc can cause maintainers to add extra state files under `full/`, which breaks the documented single-canonical-state model for trimmed examples.\n\nUseful? React with 👍 / 👎.",
      "created_at": "2026-05-01T11:57:38Z",
      "updated_at": "2026-05-01T11:57:39Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/127#discussion_r3173076399",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/127",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3173076399"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/127#discussion_r3173076399"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/127"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3173076399/reactions",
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
      "original_line": 361,
      "side": "RIGHT",
      "author_association": "NONE",
      "original_position": 4,
      "position": 1,
      "subject_type": "line"
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3173133608",
      "pull_request_review_id": 4211091587,
      "id": 3173133608,
      "node_id": "PRRC_kwDOSNUxQM69Ii0o",
      "diff_hunk": "@@ -358,12 +358,14 @@ A portfolio is bootstrapped with `/portfolio:start <slug>`. The three cycle comm\n - **Simulates an adopting project.** Each `examples/<slug>/` mirrors the shape of `specs/<slug>/` exactly, so a reader can see every artifact a real feature produces without running the workflow themselves.\n - **Project-local ADRs.** Each example has its own `examples/<slug>/adr/` directory. The numbering (`ADR-CLI-0001`, `ADR-AUTH-0001`, …) is independent of `docs/adr/` and uses the example's `<AREA>` prefix. This deliberately models what ADR naming looks like inside an adopting project, where the template's global `ADR-0001…0005` would not be inherited.\n - **Read-only for agents.** Agents may read example artifacts for reference (e.g. \"what does a complete design.md look like?\") but must never write to `examples/` as part of a workflow run.\n+- **Trimmed top-level + full mirror.** Within an `examples/<slug>/` folder, the top-level artifact files are trimmed one-page excerpts so agents that scan the directory load tens of KB, not hundreds. The unabridged versions live in `examples/<slug>/full/` for human reference and remain a complete validatable workflow (own `workflow-state.md`, own ADR sequence). Agents should prefer the trimmed top-level files; the `full/` siblings are human-only reference.",
      "path": "docs/sink.md",
      "commit_id": "de85cb12e89fb8a94a8c26c8ddf9f3fcab117133",
      "original_commit_id": "de85cb12e89fb8a94a8c26c8ddf9f3fcab117133",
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
      "body": "Fixed in a2bb8cb — rewrote the bullet so the parent's `workflow-state.md` is the single canonical workflow record and `full/` only owns its project-local ADR sequence. Aligned with `examples/cli-todo/full/README.md`.",
      "created_at": "2026-05-01T12:18:27Z",
      "updated_at": "2026-05-01T12:18:27Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/127#discussion_r3173133608",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/127",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3173133608"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/127#discussion_r3173133608"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/127"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3173133608/reactions",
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
      "original_line": 361,
      "side": "RIGHT",
      "in_reply_to_id": 3173076399,
      "author_association": "OWNER",
      "original_position": 4,
      "position": 1,
      "subject_type": "line"
    }
  ]
}
```

</details>
