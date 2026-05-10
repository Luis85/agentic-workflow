---
number: 133
kind: pull-request
type: pull-request
type_locked: false
title: "chore(tokens): add token-budget verify gate (merge LAST)"
aliases:
  - "chore(tokens): add token-budget verify gate (merge LAST)"
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/133
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-05-01T12:09:42Z
updated_at: 2026-05-01T12:11:32Z
closed_at: 2026-05-01T12:11:30Z
comments_count: 1
events_count: 3
locked: false
feature_slug: null
stage: null
roadmap_status: cancelled
draft: false
merged: true
merged_at: 2026-05-01T12:11:30Z
merge_commit_sha: c02ef80a4c3c9c3b7bfea810e5a1cb338fd183b2
base_ref: main
head_ref: chore/token-budget-gate
review_count: 0
review_comments_count: 0
commit_count: 2
changed_files: 7
additions: 134
deletions: 0
tags:
  - kind/pull-request
  - type/pull-request
  - status/cancelled
---

# chore(tokens): add token-budget verify gate (merge LAST)

Source: https://github.com/Luis85/agentic-workflow/pull/133

## Body

## Summary
\`scripts/check-token-budget.ts\` enforces three caps on every \`npm run verify\`:

| Surface | Cap | Current | Headroom |
|---|---|---|---|
| Always-loaded chain combined | 20 480 bytes | 19 180 | 1.3 KB |
| Per-skill \`SKILL.md\` body | 14 336 bytes | 12 338 (orchestrate) | 2 KB |
| Skill \`description\` frontmatter | 700 chars | 650 (arc42-baseline) | 50 chars |

Caps are calibrated to current state. **Locks in** the savings from earlier chunks (always-loaded 28 KB → 19 KB; conductor skill bodies trimmed via Chunk 3 factor). Bumping a cap requires an ADR, not a silent edit.

## Skills exempt from frontmatter check
\`verify\`, \`project-run\`, \`new-adr\`, \`review-fix\` lack YAML frontmatter — pre-date the convention; the gate skips them rather than retroactively flagging them. Out of scope for this PR.

## Plan reference
Chunk 9 of \`docs/superpowers/plans/2026-05-01-token-budget-cleanup.md\`. **Merge LAST** after Chunks 4 (PR #127), 6 (PR #131), 7 (PR #132) land — otherwise the gate flips red on those PRs.

## Test plan
- [x] \`npm run check:token-budget\` green locally.
- [x] Full \`npm run verify\` green.
- [x] Wired into \`scripts/lib/tasks.ts\`, \`package.json\`, \`tools/automation-registry.yml\`.
- [x] Generated docs regenerated (\`docs/scripts/check-token-budget/\`).
- [x] Policy doc at \`docs/token-budget.md\`.

🤖 Generated with [Claude Code](https://claude.com/claude-code)

## Comments

### Comment 4359198637

- Author: chatgpt-codex-connector[bot]
- Created: 2026-05-01T12:09:48Z
- Updated: 2026-05-01T12:09:48Z
- URL: https://github.com/Luis85/agentic-workflow/pull/133#issuecomment-4359198637

You have reached your Codex usage limits for code reviews. You can see your limits in the [Codex usage dashboard](https://chatgpt.com/codex/cloud/settings/usage).
To continue using code reviews, you can upgrade your account or add credits to your account and enable them for code reviews in your [settings](https://chatgpt.com/codex/cloud/settings/code-review).

## Issue Events

```json
[
  {
    "id": 25069431782,
    "node_id": "HRDE_lADOSNUxQM8AAAABBCHaws8AAAAF1kEr5g",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25069431782",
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
    "created_at": "2026-05-01T12:11:32Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/133",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/133/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/133/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/133/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/133",
      "id": 4364294850,
      "node_id": "PR_kwDOSNUxQM7XabiV",
      "number": 133,
      "title": "chore(tokens): add token-budget verify gate (merge LAST)",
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
      "comments": 1,
      "created_at": "2026-05-01T12:09:42Z",
      "updated_at": "2026-05-01T12:11:32Z",
      "closed_at": "2026-05-01T12:11:30Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/133",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/133",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/133.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/133.patch",
        "merged_at": "2026-05-01T12:11:30Z"
      },
      "body": "## Summary\n\\`scripts/check-token-budget.ts\\` enforces three caps on every \\`npm run verify\\`:\n\n| Surface | Cap | Current | Headroom |\n|---|---|---|---|\n| Always-loaded chain combined | 20 480 bytes | 19 180 | 1.3 KB |\n| Per-skill \\`SKILL.md\\` body | 14 336 bytes | 12 338 (orchestrate) | 2 KB |\n| Skill \\`description\\` frontmatter | 700 chars | 650 (arc42-baseline) | 50 chars |\n\nCaps are calibrated to current state. **Locks in** the savings from earlier chunks (always-loaded 28 KB → 19 KB; conductor skill bodies trimmed via Chunk 3 factor). Bumping a cap requires an ADR, not a silent edit.\n\n## Skills exempt from frontmatter check\n\\`verify\\`, \\`project-run\\`, \\`new-adr\\`, \\`review-fix\\` lack YAML frontmatter — pre-date the convention; the gate skips them rather than retroactively flagging them. Out of scope for this PR.\n\n## Plan reference\nChunk 9 of \\`docs/superpowers/plans/2026-05-01-token-budget-cleanup.md\\`. **Merge LAST** after Chunks 4 (PR #127), 6 (PR #131), 7 (PR #132) land — otherwise the gate flips red on those PRs.\n\n## Test plan\n- [x] \\`npm run check:token-budget\\` green locally.\n- [x] Full \\`npm run verify\\` green.\n- [x] Wired into \\`scripts/lib/tasks.ts\\`, \\`package.json\\`, \\`tools/automation-registry.yml\\`.\n- [x] Generated docs regenerated (\\`docs/scripts/check-token-budget/\\`).\n- [x] Policy doc at \\`docs/token-budget.md\\`.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/133/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/133/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25069430730,
    "node_id": "CE_lADOSNUxQM8AAAABBCHaws8AAAAF1kEnyg",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25069430730",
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
    "created_at": "2026-05-01T12:11:30Z",
    "state_reason": null,
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/133",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/133/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/133/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/133/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/133",
      "id": 4364294850,
      "node_id": "PR_kwDOSNUxQM7XabiV",
      "number": 133,
      "title": "chore(tokens): add token-budget verify gate (merge LAST)",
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
      "comments": 1,
      "created_at": "2026-05-01T12:09:42Z",
      "updated_at": "2026-05-01T12:11:32Z",
      "closed_at": "2026-05-01T12:11:30Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/133",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/133",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/133.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/133.patch",
        "merged_at": "2026-05-01T12:11:30Z"
      },
      "body": "## Summary\n\\`scripts/check-token-budget.ts\\` enforces three caps on every \\`npm run verify\\`:\n\n| Surface | Cap | Current | Headroom |\n|---|---|---|---|\n| Always-loaded chain combined | 20 480 bytes | 19 180 | 1.3 KB |\n| Per-skill \\`SKILL.md\\` body | 14 336 bytes | 12 338 (orchestrate) | 2 KB |\n| Skill \\`description\\` frontmatter | 700 chars | 650 (arc42-baseline) | 50 chars |\n\nCaps are calibrated to current state. **Locks in** the savings from earlier chunks (always-loaded 28 KB → 19 KB; conductor skill bodies trimmed via Chunk 3 factor). Bumping a cap requires an ADR, not a silent edit.\n\n## Skills exempt from frontmatter check\n\\`verify\\`, \\`project-run\\`, \\`new-adr\\`, \\`review-fix\\` lack YAML frontmatter — pre-date the convention; the gate skips them rather than retroactively flagging them. Out of scope for this PR.\n\n## Plan reference\nChunk 9 of \\`docs/superpowers/plans/2026-05-01-token-budget-cleanup.md\\`. **Merge LAST** after Chunks 4 (PR #127), 6 (PR #131), 7 (PR #132) land — otherwise the gate flips red on those PRs.\n\n## Test plan\n- [x] \\`npm run check:token-budget\\` green locally.\n- [x] Full \\`npm run verify\\` green.\n- [x] Wired into \\`scripts/lib/tasks.ts\\`, \\`package.json\\`, \\`tools/automation-registry.yml\\`.\n- [x] Generated docs regenerated (\\`docs/scripts/check-token-budget/\\`).\n- [x] Policy doc at \\`docs/token-budget.md\\`.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/133/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/133/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25069430678,
    "node_id": "ME_lADOSNUxQM8AAAABBCHaws8AAAAF1kEnlg",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25069430678",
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
    "commit_id": "c02ef80a4c3c9c3b7bfea810e5a1cb338fd183b2",
    "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/c02ef80a4c3c9c3b7bfea810e5a1cb338fd183b2",
    "created_at": "2026-05-01T12:11:30Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/133",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/133/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/133/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/133/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/133",
      "id": 4364294850,
      "node_id": "PR_kwDOSNUxQM7XabiV",
      "number": 133,
      "title": "chore(tokens): add token-budget verify gate (merge LAST)",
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
      "comments": 1,
      "created_at": "2026-05-01T12:09:42Z",
      "updated_at": "2026-05-01T12:11:32Z",
      "closed_at": "2026-05-01T12:11:30Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/133",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/133",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/133.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/133.patch",
        "merged_at": "2026-05-01T12:11:30Z"
      },
      "body": "## Summary\n\\`scripts/check-token-budget.ts\\` enforces three caps on every \\`npm run verify\\`:\n\n| Surface | Cap | Current | Headroom |\n|---|---|---|---|\n| Always-loaded chain combined | 20 480 bytes | 19 180 | 1.3 KB |\n| Per-skill \\`SKILL.md\\` body | 14 336 bytes | 12 338 (orchestrate) | 2 KB |\n| Skill \\`description\\` frontmatter | 700 chars | 650 (arc42-baseline) | 50 chars |\n\nCaps are calibrated to current state. **Locks in** the savings from earlier chunks (always-loaded 28 KB → 19 KB; conductor skill bodies trimmed via Chunk 3 factor). Bumping a cap requires an ADR, not a silent edit.\n\n## Skills exempt from frontmatter check\n\\`verify\\`, \\`project-run\\`, \\`new-adr\\`, \\`review-fix\\` lack YAML frontmatter — pre-date the convention; the gate skips them rather than retroactively flagging them. Out of scope for this PR.\n\n## Plan reference\nChunk 9 of \\`docs/superpowers/plans/2026-05-01-token-budget-cleanup.md\\`. **Merge LAST** after Chunks 4 (PR #127), 6 (PR #131), 7 (PR #132) land — otherwise the gate flips red on those PRs.\n\n## Test plan\n- [x] \\`npm run check:token-budget\\` green locally.\n- [x] Full \\`npm run verify\\` green.\n- [x] Wired into \\`scripts/lib/tasks.ts\\`, \\`package.json\\`, \\`tools/automation-registry.yml\\`.\n- [x] Generated docs regenerated (\\`docs/scripts/check-token-budget/\\`).\n- [x] Policy doc at \\`docs/token-budget.md\\`.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/133/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/133/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  }
]
```

## Reviews
_No reviews._

## Review Comments
_No review comments._

## Raw API Payload

<details>
<summary>JSON snapshot</summary>

```json
{
  "type": "pull_request",
  "item": {
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/133",
    "id": 3614029973,
    "node_id": "PR_kwDOSNUxQM7XabiV",
    "html_url": "https://github.com/Luis85/agentic-workflow/pull/133",
    "diff_url": "https://github.com/Luis85/agentic-workflow/pull/133.diff",
    "patch_url": "https://github.com/Luis85/agentic-workflow/pull/133.patch",
    "issue_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/133",
    "number": 133,
    "state": "closed",
    "locked": false,
    "title": "chore(tokens): add token-budget verify gate (merge LAST)",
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
    "body": "## Summary\n\\`scripts/check-token-budget.ts\\` enforces three caps on every \\`npm run verify\\`:\n\n| Surface | Cap | Current | Headroom |\n|---|---|---|---|\n| Always-loaded chain combined | 20 480 bytes | 19 180 | 1.3 KB |\n| Per-skill \\`SKILL.md\\` body | 14 336 bytes | 12 338 (orchestrate) | 2 KB |\n| Skill \\`description\\` frontmatter | 700 chars | 650 (arc42-baseline) | 50 chars |\n\nCaps are calibrated to current state. **Locks in** the savings from earlier chunks (always-loaded 28 KB → 19 KB; conductor skill bodies trimmed via Chunk 3 factor). Bumping a cap requires an ADR, not a silent edit.\n\n## Skills exempt from frontmatter check\n\\`verify\\`, \\`project-run\\`, \\`new-adr\\`, \\`review-fix\\` lack YAML frontmatter — pre-date the convention; the gate skips them rather than retroactively flagging them. Out of scope for this PR.\n\n## Plan reference\nChunk 9 of \\`docs/superpowers/plans/2026-05-01-token-budget-cleanup.md\\`. **Merge LAST** after Chunks 4 (PR #127), 6 (PR #131), 7 (PR #132) land — otherwise the gate flips red on those PRs.\n\n## Test plan\n- [x] \\`npm run check:token-budget\\` green locally.\n- [x] Full \\`npm run verify\\` green.\n- [x] Wired into \\`scripts/lib/tasks.ts\\`, \\`package.json\\`, \\`tools/automation-registry.yml\\`.\n- [x] Generated docs regenerated (\\`docs/scripts/check-token-budget/\\`).\n- [x] Policy doc at \\`docs/token-budget.md\\`.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
    "created_at": "2026-05-01T12:09:42Z",
    "updated_at": "2026-05-01T12:11:32Z",
    "closed_at": "2026-05-01T12:11:30Z",
    "merged_at": "2026-05-01T12:11:30Z",
    "merge_commit_sha": "c02ef80a4c3c9c3b7bfea810e5a1cb338fd183b2",
    "assignees": [],
    "requested_reviewers": [],
    "requested_teams": [],
    "labels": [],
    "milestone": null,
    "draft": false,
    "commits_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/133/commits",
    "review_comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/133/comments",
    "review_comment_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments{/number}",
    "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/133/comments",
    "statuses_url": "https://api.github.com/repos/Luis85/agentic-workflow/statuses/aec18813ac7ac574ef8dfeb5aa57b2a56c608eb5",
    "head": {
      "label": "Luis85:chore/token-budget-gate",
      "ref": "chore/token-budget-gate",
      "sha": "aec18813ac7ac574ef8dfeb5aa57b2a56c608eb5",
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
      "sha": "4e687454b07ae54db67c2a8e5c751ce5ade81fd9",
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
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/133"
      },
      "html": {
        "href": "https://github.com/Luis85/agentic-workflow/pull/133"
      },
      "issue": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/issues/133"
      },
      "comments": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/issues/133/comments"
      },
      "review_comments": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/133/comments"
      },
      "review_comment": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments{/number}"
      },
      "commits": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/133/commits"
      },
      "statuses": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/statuses/aec18813ac7ac574ef8dfeb5aa57b2a56c608eb5"
      }
    },
    "author_association": "OWNER",
    "auto_merge": null,
    "assignee": null,
    "active_lock_reason": null,
    "commits": 2,
    "changed_files": 7,
    "additions": 134,
    "deletions": 0
  },
  "comments": [
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/comments/4359198637",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/133#issuecomment-4359198637",
      "issue_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/133",
      "id": 4359198637,
      "node_id": "IC_kwDOSNUxQM8AAAABA9QXrQ",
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
      "created_at": "2026-05-01T12:09:48Z",
      "updated_at": "2026-05-01T12:09:48Z",
      "body": "You have reached your Codex usage limits for code reviews. You can see your limits in the [Codex usage dashboard](https://chatgpt.com/codex/cloud/settings/usage).\nTo continue using code reviews, you can upgrade your account or add credits to your account and enable them for code reviews in your [settings](https://chatgpt.com/codex/cloud/settings/code-review).",
      "author_association": "NONE",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/comments/4359198637/reactions",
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
      "id": 25069431782,
      "node_id": "HRDE_lADOSNUxQM8AAAABBCHaws8AAAAF1kEr5g",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25069431782",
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
      "created_at": "2026-05-01T12:11:32Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/133",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/133/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/133/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/133/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/133",
        "id": 4364294850,
        "node_id": "PR_kwDOSNUxQM7XabiV",
        "number": 133,
        "title": "chore(tokens): add token-budget verify gate (merge LAST)",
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
        "comments": 1,
        "created_at": "2026-05-01T12:09:42Z",
        "updated_at": "2026-05-01T12:11:32Z",
        "closed_at": "2026-05-01T12:11:30Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/133",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/133",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/133.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/133.patch",
          "merged_at": "2026-05-01T12:11:30Z"
        },
        "body": "## Summary\n\\`scripts/check-token-budget.ts\\` enforces three caps on every \\`npm run verify\\`:\n\n| Surface | Cap | Current | Headroom |\n|---|---|---|---|\n| Always-loaded chain combined | 20 480 bytes | 19 180 | 1.3 KB |\n| Per-skill \\`SKILL.md\\` body | 14 336 bytes | 12 338 (orchestrate) | 2 KB |\n| Skill \\`description\\` frontmatter | 700 chars | 650 (arc42-baseline) | 50 chars |\n\nCaps are calibrated to current state. **Locks in** the savings from earlier chunks (always-loaded 28 KB → 19 KB; conductor skill bodies trimmed via Chunk 3 factor). Bumping a cap requires an ADR, not a silent edit.\n\n## Skills exempt from frontmatter check\n\\`verify\\`, \\`project-run\\`, \\`new-adr\\`, \\`review-fix\\` lack YAML frontmatter — pre-date the convention; the gate skips them rather than retroactively flagging them. Out of scope for this PR.\n\n## Plan reference\nChunk 9 of \\`docs/superpowers/plans/2026-05-01-token-budget-cleanup.md\\`. **Merge LAST** after Chunks 4 (PR #127), 6 (PR #131), 7 (PR #132) land — otherwise the gate flips red on those PRs.\n\n## Test plan\n- [x] \\`npm run check:token-budget\\` green locally.\n- [x] Full \\`npm run verify\\` green.\n- [x] Wired into \\`scripts/lib/tasks.ts\\`, \\`package.json\\`, \\`tools/automation-registry.yml\\`.\n- [x] Generated docs regenerated (\\`docs/scripts/check-token-budget/\\`).\n- [x] Policy doc at \\`docs/token-budget.md\\`.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/133/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/133/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25069430730,
      "node_id": "CE_lADOSNUxQM8AAAABBCHaws8AAAAF1kEnyg",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25069430730",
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
      "created_at": "2026-05-01T12:11:30Z",
      "state_reason": null,
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/133",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/133/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/133/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/133/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/133",
        "id": 4364294850,
        "node_id": "PR_kwDOSNUxQM7XabiV",
        "number": 133,
        "title": "chore(tokens): add token-budget verify gate (merge LAST)",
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
        "comments": 1,
        "created_at": "2026-05-01T12:09:42Z",
        "updated_at": "2026-05-01T12:11:32Z",
        "closed_at": "2026-05-01T12:11:30Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/133",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/133",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/133.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/133.patch",
          "merged_at": "2026-05-01T12:11:30Z"
        },
        "body": "## Summary\n\\`scripts/check-token-budget.ts\\` enforces three caps on every \\`npm run verify\\`:\n\n| Surface | Cap | Current | Headroom |\n|---|---|---|---|\n| Always-loaded chain combined | 20 480 bytes | 19 180 | 1.3 KB |\n| Per-skill \\`SKILL.md\\` body | 14 336 bytes | 12 338 (orchestrate) | 2 KB |\n| Skill \\`description\\` frontmatter | 700 chars | 650 (arc42-baseline) | 50 chars |\n\nCaps are calibrated to current state. **Locks in** the savings from earlier chunks (always-loaded 28 KB → 19 KB; conductor skill bodies trimmed via Chunk 3 factor). Bumping a cap requires an ADR, not a silent edit.\n\n## Skills exempt from frontmatter check\n\\`verify\\`, \\`project-run\\`, \\`new-adr\\`, \\`review-fix\\` lack YAML frontmatter — pre-date the convention; the gate skips them rather than retroactively flagging them. Out of scope for this PR.\n\n## Plan reference\nChunk 9 of \\`docs/superpowers/plans/2026-05-01-token-budget-cleanup.md\\`. **Merge LAST** after Chunks 4 (PR #127), 6 (PR #131), 7 (PR #132) land — otherwise the gate flips red on those PRs.\n\n## Test plan\n- [x] \\`npm run check:token-budget\\` green locally.\n- [x] Full \\`npm run verify\\` green.\n- [x] Wired into \\`scripts/lib/tasks.ts\\`, \\`package.json\\`, \\`tools/automation-registry.yml\\`.\n- [x] Generated docs regenerated (\\`docs/scripts/check-token-budget/\\`).\n- [x] Policy doc at \\`docs/token-budget.md\\`.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/133/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/133/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25069430678,
      "node_id": "ME_lADOSNUxQM8AAAABBCHaws8AAAAF1kEnlg",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25069430678",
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
      "commit_id": "c02ef80a4c3c9c3b7bfea810e5a1cb338fd183b2",
      "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/c02ef80a4c3c9c3b7bfea810e5a1cb338fd183b2",
      "created_at": "2026-05-01T12:11:30Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/133",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/133/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/133/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/133/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/133",
        "id": 4364294850,
        "node_id": "PR_kwDOSNUxQM7XabiV",
        "number": 133,
        "title": "chore(tokens): add token-budget verify gate (merge LAST)",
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
        "comments": 1,
        "created_at": "2026-05-01T12:09:42Z",
        "updated_at": "2026-05-01T12:11:32Z",
        "closed_at": "2026-05-01T12:11:30Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/133",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/133",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/133.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/133.patch",
          "merged_at": "2026-05-01T12:11:30Z"
        },
        "body": "## Summary\n\\`scripts/check-token-budget.ts\\` enforces three caps on every \\`npm run verify\\`:\n\n| Surface | Cap | Current | Headroom |\n|---|---|---|---|\n| Always-loaded chain combined | 20 480 bytes | 19 180 | 1.3 KB |\n| Per-skill \\`SKILL.md\\` body | 14 336 bytes | 12 338 (orchestrate) | 2 KB |\n| Skill \\`description\\` frontmatter | 700 chars | 650 (arc42-baseline) | 50 chars |\n\nCaps are calibrated to current state. **Locks in** the savings from earlier chunks (always-loaded 28 KB → 19 KB; conductor skill bodies trimmed via Chunk 3 factor). Bumping a cap requires an ADR, not a silent edit.\n\n## Skills exempt from frontmatter check\n\\`verify\\`, \\`project-run\\`, \\`new-adr\\`, \\`review-fix\\` lack YAML frontmatter — pre-date the convention; the gate skips them rather than retroactively flagging them. Out of scope for this PR.\n\n## Plan reference\nChunk 9 of \\`docs/superpowers/plans/2026-05-01-token-budget-cleanup.md\\`. **Merge LAST** after Chunks 4 (PR #127), 6 (PR #131), 7 (PR #132) land — otherwise the gate flips red on those PRs.\n\n## Test plan\n- [x] \\`npm run check:token-budget\\` green locally.\n- [x] Full \\`npm run verify\\` green.\n- [x] Wired into \\`scripts/lib/tasks.ts\\`, \\`package.json\\`, \\`tools/automation-registry.yml\\`.\n- [x] Generated docs regenerated (\\`docs/scripts/check-token-budget/\\`).\n- [x] Policy doc at \\`docs/token-budget.md\\`.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/133/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/133/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    }
  ],
  "reviews": [],
  "reviewComments": []
}
```

</details>
