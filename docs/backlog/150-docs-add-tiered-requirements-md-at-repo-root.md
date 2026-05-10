---
number: 150
kind: pull-request
type: pull-request
type_locked: false
title: "docs: add tiered REQUIREMENTS.md at repo root"
aliases:
  - "docs: add tiered REQUIREMENTS.md at repo root"
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/150
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-05-01T16:13:16Z
updated_at: 2026-05-01T16:30:53Z
closed_at: 2026-05-01T16:30:52Z
comments_count: 3
events_count: 11
locked: false
feature_slug: null
stage: null
roadmap_status: cancelled
draft: false
merged: true
merged_at: 2026-05-01T16:30:52Z
merge_commit_sha: 0698ad35e22731b5824392458f15f22434df4eaa
base_ref: main
head_ref: docs/requirements-doc
review_count: 2
review_comments_count: 2
commit_count: 3
changed_files: 1
additions: 158
deletions: 0
tags:
  - kind/pull-request
  - type/pull-request
  - status/cancelled
---

# docs: add tiered REQUIREMENTS.md at repo root

Source: https://github.com/Luis85/agentic-workflow/pull/150

## Body

## Summary

- Adds `REQUIREMENTS.md` at repo root explaining what users need to run the template, organised by capability tier.
- **T0 (read-only)**: browser/editor + optional git.
- **T1 (minimum, drive workflow)**: git + AI agent (Claude Code first-class; Cursor/Aider/Copilot/Codex/Gemini also supported) + Markdown editor.
- **T2 (recommended, local verify gate)**: T1 + Node >= 20 + npm; unlocks `verify`, `doctor`, `self-check`, all `check:*` / `fix:*` scripts.
- **T3 (full capacity)**: T2 + GitHub account + Actions + Pages + `gh` CLI; unlocks CI mirror, security workflows (gitleaks, typos, actionlint, zizmor), product page deploy, operational bots.
- Capability matrix table; platform notes for Windows/macOS/Linux/CI; explicit "what this template does NOT require" (no Python/Ruby/Go/Rust, no DB, no paid tools).
- ADR-gating note for adding new runtime/language deps.

## Why

Adopters currently have to reverse-engineer requirements from `package.json#engines`, `README.md`'s "What you need" snippet, scattered docs, and CI workflows. A single root-level `REQUIREMENTS.md` makes the minimum install footprint explicit and lets users pick the smallest tier that covers their use case.

## Test plan

- [x] `npm run verify` green in worktree (16s, all checks passed including `check:links`, `check:frontmatter`, `check:product-page`)
- [x] Branch follows `docs/` prefix convention (allowlisted by `.claude/settings.json`)
- [x] Topic branch lives in `.worktrees/requirements-doc/` per worktree policy
- [x] Single concern; no other files touched
- [x] No frontmatter required (root-level file, exempt per `check:frontmatter`)

🤖 Generated with [Claude Code](https://claude.com/claude-code)

## Comments

### Comment 4360313717

- Author: Luis85
- Created: 2026-05-01T16:21:07Z
- Updated: 2026-05-01T16:21:07Z
- URL: https://github.com/Luis85/agentic-workflow/pull/150#issuecomment-4360313717

@codex review

Addressed P2 finding on  line 78:

- Tier 3 intro now distinguishes universal scans (verify, gitleaks, typos, pr-title — every PR) from path-scoped scans (actionlint, zizmor — only when `.github/workflows/**` or `.github/actions/**` change).
- Workflow table gained a **Trigger** column with the exact `on:` conditions per workflow, plus the weekly crons for gitleaks and zizmor.

Pushed as `19a1b0d`. `npm run verify` green locally (13.9s).

### Comment 4360337737

- Author: Luis85
- Created: 2026-05-01T16:25:44Z
- Updated: 2026-05-01T16:25:44Z
- URL: https://github.com/Luis85/agentic-workflow/pull/150#issuecomment-4360337737

@codex review

Addressed P2 finding on REQUIREMENTS.md line 105 (Trigger column completeness):

- gitleaks, typos, actionlint, zizmor — added push-to-main events
- pages — added manual workflow_dispatch
- pr-title — listed the four pull_request types
- Path-scoped jobs (actionlint, zizmor) now state both the events AND the path filter

Pushed as 46c0b00. npm run verify green locally (14.4s).

### Comment 4360350195

- Author: chatgpt-codex-connector[bot]
- Created: 2026-05-01T16:28:04Z
- Updated: 2026-05-01T16:28:04Z
- URL: https://github.com/Luis85/agentic-workflow/pull/150#issuecomment-4360350195

Codex Review: Didn't find any major issues. You're on a roll.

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
    "id": 25075873194,
    "node_id": "HRDE_lADOSNUxQM8AAAABBDKSUc8AAAAF1qN1qg",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25075873194",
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
    "created_at": "2026-05-01T16:30:53Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/150",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/150/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/150/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/150/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/150",
      "id": 4365390417,
      "node_id": "PR_kwDOSNUxQM7Xd7gI",
      "number": 150,
      "title": "docs: add tiered REQUIREMENTS.md at repo root",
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
      "created_at": "2026-05-01T16:13:16Z",
      "updated_at": "2026-05-01T16:30:53Z",
      "closed_at": "2026-05-01T16:30:52Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/150",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/150",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/150.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/150.patch",
        "merged_at": "2026-05-01T16:30:52Z"
      },
      "body": "## Summary\n\n- Adds `REQUIREMENTS.md` at repo root explaining what users need to run the template, organised by capability tier.\n- **T0 (read-only)**: browser/editor + optional git.\n- **T1 (minimum, drive workflow)**: git + AI agent (Claude Code first-class; Cursor/Aider/Copilot/Codex/Gemini also supported) + Markdown editor.\n- **T2 (recommended, local verify gate)**: T1 + Node >= 20 + npm; unlocks `verify`, `doctor`, `self-check`, all `check:*` / `fix:*` scripts.\n- **T3 (full capacity)**: T2 + GitHub account + Actions + Pages + `gh` CLI; unlocks CI mirror, security workflows (gitleaks, typos, actionlint, zizmor), product page deploy, operational bots.\n- Capability matrix table; platform notes for Windows/macOS/Linux/CI; explicit \"what this template does NOT require\" (no Python/Ruby/Go/Rust, no DB, no paid tools).\n- ADR-gating note for adding new runtime/language deps.\n\n## Why\n\nAdopters currently have to reverse-engineer requirements from `package.json#engines`, `README.md`'s \"What you need\" snippet, scattered docs, and CI workflows. A single root-level `REQUIREMENTS.md` makes the minimum install footprint explicit and lets users pick the smallest tier that covers their use case.\n\n## Test plan\n\n- [x] `npm run verify` green in worktree (16s, all checks passed including `check:links`, `check:frontmatter`, `check:product-page`)\n- [x] Branch follows `docs/` prefix convention (allowlisted by `.claude/settings.json`)\n- [x] Topic branch lives in `.worktrees/requirements-doc/` per worktree policy\n- [x] Single concern; no other files touched\n- [x] No frontmatter required (root-level file, exempt per `check:frontmatter`)\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/150/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/150/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25075872597,
    "node_id": "CE_lADOSNUxQM8AAAABBDKSUc8AAAAF1qNzVQ",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25075872597",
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
    "created_at": "2026-05-01T16:30:52Z",
    "state_reason": null,
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/150",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/150/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/150/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/150/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/150",
      "id": 4365390417,
      "node_id": "PR_kwDOSNUxQM7Xd7gI",
      "number": 150,
      "title": "docs: add tiered REQUIREMENTS.md at repo root",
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
      "created_at": "2026-05-01T16:13:16Z",
      "updated_at": "2026-05-01T16:30:53Z",
      "closed_at": "2026-05-01T16:30:52Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/150",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/150",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/150.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/150.patch",
        "merged_at": "2026-05-01T16:30:52Z"
      },
      "body": "## Summary\n\n- Adds `REQUIREMENTS.md` at repo root explaining what users need to run the template, organised by capability tier.\n- **T0 (read-only)**: browser/editor + optional git.\n- **T1 (minimum, drive workflow)**: git + AI agent (Claude Code first-class; Cursor/Aider/Copilot/Codex/Gemini also supported) + Markdown editor.\n- **T2 (recommended, local verify gate)**: T1 + Node >= 20 + npm; unlocks `verify`, `doctor`, `self-check`, all `check:*` / `fix:*` scripts.\n- **T3 (full capacity)**: T2 + GitHub account + Actions + Pages + `gh` CLI; unlocks CI mirror, security workflows (gitleaks, typos, actionlint, zizmor), product page deploy, operational bots.\n- Capability matrix table; platform notes for Windows/macOS/Linux/CI; explicit \"what this template does NOT require\" (no Python/Ruby/Go/Rust, no DB, no paid tools).\n- ADR-gating note for adding new runtime/language deps.\n\n## Why\n\nAdopters currently have to reverse-engineer requirements from `package.json#engines`, `README.md`'s \"What you need\" snippet, scattered docs, and CI workflows. A single root-level `REQUIREMENTS.md` makes the minimum install footprint explicit and lets users pick the smallest tier that covers their use case.\n\n## Test plan\n\n- [x] `npm run verify` green in worktree (16s, all checks passed including `check:links`, `check:frontmatter`, `check:product-page`)\n- [x] Branch follows `docs/` prefix convention (allowlisted by `.claude/settings.json`)\n- [x] Topic branch lives in `.worktrees/requirements-doc/` per worktree policy\n- [x] Single concern; no other files touched\n- [x] No frontmatter required (root-level file, exempt per `check:frontmatter`)\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/150/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/150/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25075872542,
    "node_id": "ME_lADOSNUxQM8AAAABBDKSUc8AAAAF1qNzHg",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25075872542",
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
    "commit_id": "0698ad35e22731b5824392458f15f22434df4eaa",
    "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/0698ad35e22731b5824392458f15f22434df4eaa",
    "created_at": "2026-05-01T16:30:52Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/150",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/150/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/150/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/150/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/150",
      "id": 4365390417,
      "node_id": "PR_kwDOSNUxQM7Xd7gI",
      "number": 150,
      "title": "docs: add tiered REQUIREMENTS.md at repo root",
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
      "created_at": "2026-05-01T16:13:16Z",
      "updated_at": "2026-05-01T16:30:53Z",
      "closed_at": "2026-05-01T16:30:52Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/150",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/150",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/150.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/150.patch",
        "merged_at": "2026-05-01T16:30:52Z"
      },
      "body": "## Summary\n\n- Adds `REQUIREMENTS.md` at repo root explaining what users need to run the template, organised by capability tier.\n- **T0 (read-only)**: browser/editor + optional git.\n- **T1 (minimum, drive workflow)**: git + AI agent (Claude Code first-class; Cursor/Aider/Copilot/Codex/Gemini also supported) + Markdown editor.\n- **T2 (recommended, local verify gate)**: T1 + Node >= 20 + npm; unlocks `verify`, `doctor`, `self-check`, all `check:*` / `fix:*` scripts.\n- **T3 (full capacity)**: T2 + GitHub account + Actions + Pages + `gh` CLI; unlocks CI mirror, security workflows (gitleaks, typos, actionlint, zizmor), product page deploy, operational bots.\n- Capability matrix table; platform notes for Windows/macOS/Linux/CI; explicit \"what this template does NOT require\" (no Python/Ruby/Go/Rust, no DB, no paid tools).\n- ADR-gating note for adding new runtime/language deps.\n\n## Why\n\nAdopters currently have to reverse-engineer requirements from `package.json#engines`, `README.md`'s \"What you need\" snippet, scattered docs, and CI workflows. A single root-level `REQUIREMENTS.md` makes the minimum install footprint explicit and lets users pick the smallest tier that covers their use case.\n\n## Test plan\n\n- [x] `npm run verify` green in worktree (16s, all checks passed including `check:links`, `check:frontmatter`, `check:product-page`)\n- [x] Branch follows `docs/` prefix convention (allowlisted by `.claude/settings.json`)\n- [x] Topic branch lives in `.worktrees/requirements-doc/` per worktree policy\n- [x] Single concern; no other files touched\n- [x] No frontmatter required (root-level file, exempt per `check:frontmatter`)\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/150/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/150/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25075786303,
    "node_id": "SE_lADOSNUxQM8AAAABBDKSUc8AAAAF1qIiPw",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25075786303",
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
    "created_at": "2026-05-01T16:28:05Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/150",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/150/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/150/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/150/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/150",
      "id": 4365390417,
      "node_id": "PR_kwDOSNUxQM7Xd7gI",
      "number": 150,
      "title": "docs: add tiered REQUIREMENTS.md at repo root",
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
      "created_at": "2026-05-01T16:13:16Z",
      "updated_at": "2026-05-01T16:30:53Z",
      "closed_at": "2026-05-01T16:30:52Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/150",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/150",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/150.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/150.patch",
        "merged_at": "2026-05-01T16:30:52Z"
      },
      "body": "## Summary\n\n- Adds `REQUIREMENTS.md` at repo root explaining what users need to run the template, organised by capability tier.\n- **T0 (read-only)**: browser/editor + optional git.\n- **T1 (minimum, drive workflow)**: git + AI agent (Claude Code first-class; Cursor/Aider/Copilot/Codex/Gemini also supported) + Markdown editor.\n- **T2 (recommended, local verify gate)**: T1 + Node >= 20 + npm; unlocks `verify`, `doctor`, `self-check`, all `check:*` / `fix:*` scripts.\n- **T3 (full capacity)**: T2 + GitHub account + Actions + Pages + `gh` CLI; unlocks CI mirror, security workflows (gitleaks, typos, actionlint, zizmor), product page deploy, operational bots.\n- Capability matrix table; platform notes for Windows/macOS/Linux/CI; explicit \"what this template does NOT require\" (no Python/Ruby/Go/Rust, no DB, no paid tools).\n- ADR-gating note for adding new runtime/language deps.\n\n## Why\n\nAdopters currently have to reverse-engineer requirements from `package.json#engines`, `README.md`'s \"What you need\" snippet, scattered docs, and CI workflows. A single root-level `REQUIREMENTS.md` makes the minimum install footprint explicit and lets users pick the smallest tier that covers their use case.\n\n## Test plan\n\n- [x] `npm run verify` green in worktree (16s, all checks passed including `check:links`, `check:frontmatter`, `check:product-page`)\n- [x] Branch follows `docs/` prefix convention (allowlisted by `.claude/settings.json`)\n- [x] Topic branch lives in `.worktrees/requirements-doc/` per worktree policy\n- [x] Single concern; no other files touched\n- [x] No frontmatter required (root-level file, exempt per `check:frontmatter`)\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/150/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/150/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25075786272,
    "node_id": "MEE_lADOSNUxQM8AAAABBDKSUc8AAAAF1qIiIA",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25075786272",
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
    "created_at": "2026-05-01T16:28:05Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/150",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/150/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/150/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/150/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/150",
      "id": 4365390417,
      "node_id": "PR_kwDOSNUxQM7Xd7gI",
      "number": 150,
      "title": "docs: add tiered REQUIREMENTS.md at repo root",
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
      "created_at": "2026-05-01T16:13:16Z",
      "updated_at": "2026-05-01T16:30:53Z",
      "closed_at": "2026-05-01T16:30:52Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/150",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/150",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/150.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/150.patch",
        "merged_at": "2026-05-01T16:30:52Z"
      },
      "body": "## Summary\n\n- Adds `REQUIREMENTS.md` at repo root explaining what users need to run the template, organised by capability tier.\n- **T0 (read-only)**: browser/editor + optional git.\n- **T1 (minimum, drive workflow)**: git + AI agent (Claude Code first-class; Cursor/Aider/Copilot/Codex/Gemini also supported) + Markdown editor.\n- **T2 (recommended, local verify gate)**: T1 + Node >= 20 + npm; unlocks `verify`, `doctor`, `self-check`, all `check:*` / `fix:*` scripts.\n- **T3 (full capacity)**: T2 + GitHub account + Actions + Pages + `gh` CLI; unlocks CI mirror, security workflows (gitleaks, typos, actionlint, zizmor), product page deploy, operational bots.\n- Capability matrix table; platform notes for Windows/macOS/Linux/CI; explicit \"what this template does NOT require\" (no Python/Ruby/Go/Rust, no DB, no paid tools).\n- ADR-gating note for adding new runtime/language deps.\n\n## Why\n\nAdopters currently have to reverse-engineer requirements from `package.json#engines`, `README.md`'s \"What you need\" snippet, scattered docs, and CI workflows. A single root-level `REQUIREMENTS.md` makes the minimum install footprint explicit and lets users pick the smallest tier that covers their use case.\n\n## Test plan\n\n- [x] `npm run verify` green in worktree (16s, all checks passed including `check:links`, `check:frontmatter`, `check:product-page`)\n- [x] Branch follows `docs/` prefix convention (allowlisted by `.claude/settings.json`)\n- [x] Topic branch lives in `.worktrees/requirements-doc/` per worktree policy\n- [x] Single concern; no other files touched\n- [x] No frontmatter required (root-level file, exempt per `check:frontmatter`)\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/150/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/150/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25075700981,
    "node_id": "SE_lADOSNUxQM8AAAABBDKSUc8AAAAF1qDU9Q",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25075700981",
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
    "created_at": "2026-05-01T16:25:45Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/150",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/150/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/150/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/150/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/150",
      "id": 4365390417,
      "node_id": "PR_kwDOSNUxQM7Xd7gI",
      "number": 150,
      "title": "docs: add tiered REQUIREMENTS.md at repo root",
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
      "created_at": "2026-05-01T16:13:16Z",
      "updated_at": "2026-05-01T16:30:53Z",
      "closed_at": "2026-05-01T16:30:52Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/150",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/150",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/150.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/150.patch",
        "merged_at": "2026-05-01T16:30:52Z"
      },
      "body": "## Summary\n\n- Adds `REQUIREMENTS.md` at repo root explaining what users need to run the template, organised by capability tier.\n- **T0 (read-only)**: browser/editor + optional git.\n- **T1 (minimum, drive workflow)**: git + AI agent (Claude Code first-class; Cursor/Aider/Copilot/Codex/Gemini also supported) + Markdown editor.\n- **T2 (recommended, local verify gate)**: T1 + Node >= 20 + npm; unlocks `verify`, `doctor`, `self-check`, all `check:*` / `fix:*` scripts.\n- **T3 (full capacity)**: T2 + GitHub account + Actions + Pages + `gh` CLI; unlocks CI mirror, security workflows (gitleaks, typos, actionlint, zizmor), product page deploy, operational bots.\n- Capability matrix table; platform notes for Windows/macOS/Linux/CI; explicit \"what this template does NOT require\" (no Python/Ruby/Go/Rust, no DB, no paid tools).\n- ADR-gating note for adding new runtime/language deps.\n\n## Why\n\nAdopters currently have to reverse-engineer requirements from `package.json#engines`, `README.md`'s \"What you need\" snippet, scattered docs, and CI workflows. A single root-level `REQUIREMENTS.md` makes the minimum install footprint explicit and lets users pick the smallest tier that covers their use case.\n\n## Test plan\n\n- [x] `npm run verify` green in worktree (16s, all checks passed including `check:links`, `check:frontmatter`, `check:product-page`)\n- [x] Branch follows `docs/` prefix convention (allowlisted by `.claude/settings.json`)\n- [x] Topic branch lives in `.worktrees/requirements-doc/` per worktree policy\n- [x] Single concern; no other files touched\n- [x] No frontmatter required (root-level file, exempt per `check:frontmatter`)\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/150/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/150/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25075700924,
    "node_id": "MEE_lADOSNUxQM8AAAABBDKSUc8AAAAF1qDUvA",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25075700924",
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
    "created_at": "2026-05-01T16:25:45Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/150",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/150/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/150/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/150/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/150",
      "id": 4365390417,
      "node_id": "PR_kwDOSNUxQM7Xd7gI",
      "number": 150,
      "title": "docs: add tiered REQUIREMENTS.md at repo root",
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
      "created_at": "2026-05-01T16:13:16Z",
      "updated_at": "2026-05-01T16:30:53Z",
      "closed_at": "2026-05-01T16:30:52Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/150",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/150",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/150.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/150.patch",
        "merged_at": "2026-05-01T16:30:52Z"
      },
      "body": "## Summary\n\n- Adds `REQUIREMENTS.md` at repo root explaining what users need to run the template, organised by capability tier.\n- **T0 (read-only)**: browser/editor + optional git.\n- **T1 (minimum, drive workflow)**: git + AI agent (Claude Code first-class; Cursor/Aider/Copilot/Codex/Gemini also supported) + Markdown editor.\n- **T2 (recommended, local verify gate)**: T1 + Node >= 20 + npm; unlocks `verify`, `doctor`, `self-check`, all `check:*` / `fix:*` scripts.\n- **T3 (full capacity)**: T2 + GitHub account + Actions + Pages + `gh` CLI; unlocks CI mirror, security workflows (gitleaks, typos, actionlint, zizmor), product page deploy, operational bots.\n- Capability matrix table; platform notes for Windows/macOS/Linux/CI; explicit \"what this template does NOT require\" (no Python/Ruby/Go/Rust, no DB, no paid tools).\n- ADR-gating note for adding new runtime/language deps.\n\n## Why\n\nAdopters currently have to reverse-engineer requirements from `package.json#engines`, `README.md`'s \"What you need\" snippet, scattered docs, and CI workflows. A single root-level `REQUIREMENTS.md` makes the minimum install footprint explicit and lets users pick the smallest tier that covers their use case.\n\n## Test plan\n\n- [x] `npm run verify` green in worktree (16s, all checks passed including `check:links`, `check:frontmatter`, `check:product-page`)\n- [x] Branch follows `docs/` prefix convention (allowlisted by `.claude/settings.json`)\n- [x] Topic branch lives in `.worktrees/requirements-doc/` per worktree policy\n- [x] Single concern; no other files touched\n- [x] No frontmatter required (root-level file, exempt per `check:frontmatter`)\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/150/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/150/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25075698158,
    "node_id": "REFE_lADOSNUxQM8AAAABBDKSUc8AAAAF1qDJ7g",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25075698158",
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
    "commit_id": "46c0b00183dc5c279f6feddbbf6f43a5764e2e25",
    "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/46c0b00183dc5c279f6feddbbf6f43a5764e2e25",
    "created_at": "2026-05-01T16:25:39Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/150",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/150/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/150/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/150/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/150",
      "id": 4365390417,
      "node_id": "PR_kwDOSNUxQM7Xd7gI",
      "number": 150,
      "title": "docs: add tiered REQUIREMENTS.md at repo root",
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
      "created_at": "2026-05-01T16:13:16Z",
      "updated_at": "2026-05-01T16:30:53Z",
      "closed_at": "2026-05-01T16:30:52Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/150",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/150",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/150.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/150.patch",
        "merged_at": "2026-05-01T16:30:52Z"
      },
      "body": "## Summary\n\n- Adds `REQUIREMENTS.md` at repo root explaining what users need to run the template, organised by capability tier.\n- **T0 (read-only)**: browser/editor + optional git.\n- **T1 (minimum, drive workflow)**: git + AI agent (Claude Code first-class; Cursor/Aider/Copilot/Codex/Gemini also supported) + Markdown editor.\n- **T2 (recommended, local verify gate)**: T1 + Node >= 20 + npm; unlocks `verify`, `doctor`, `self-check`, all `check:*` / `fix:*` scripts.\n- **T3 (full capacity)**: T2 + GitHub account + Actions + Pages + `gh` CLI; unlocks CI mirror, security workflows (gitleaks, typos, actionlint, zizmor), product page deploy, operational bots.\n- Capability matrix table; platform notes for Windows/macOS/Linux/CI; explicit \"what this template does NOT require\" (no Python/Ruby/Go/Rust, no DB, no paid tools).\n- ADR-gating note for adding new runtime/language deps.\n\n## Why\n\nAdopters currently have to reverse-engineer requirements from `package.json#engines`, `README.md`'s \"What you need\" snippet, scattered docs, and CI workflows. A single root-level `REQUIREMENTS.md` makes the minimum install footprint explicit and lets users pick the smallest tier that covers their use case.\n\n## Test plan\n\n- [x] `npm run verify` green in worktree (16s, all checks passed including `check:links`, `check:frontmatter`, `check:product-page`)\n- [x] Branch follows `docs/` prefix convention (allowlisted by `.claude/settings.json`)\n- [x] Topic branch lives in `.worktrees/requirements-doc/` per worktree policy\n- [x] Single concern; no other files touched\n- [x] No frontmatter required (root-level file, exempt per `check:frontmatter`)\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/150/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/150/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25075570856,
    "node_id": "SE_lADOSNUxQM8AAAABBDKSUc8AAAAF1p7YqA",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25075570856",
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
    "created_at": "2026-05-01T16:21:09Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/150",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/150/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/150/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/150/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/150",
      "id": 4365390417,
      "node_id": "PR_kwDOSNUxQM7Xd7gI",
      "number": 150,
      "title": "docs: add tiered REQUIREMENTS.md at repo root",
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
      "created_at": "2026-05-01T16:13:16Z",
      "updated_at": "2026-05-01T16:30:53Z",
      "closed_at": "2026-05-01T16:30:52Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/150",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/150",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/150.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/150.patch",
        "merged_at": "2026-05-01T16:30:52Z"
      },
      "body": "## Summary\n\n- Adds `REQUIREMENTS.md` at repo root explaining what users need to run the template, organised by capability tier.\n- **T0 (read-only)**: browser/editor + optional git.\n- **T1 (minimum, drive workflow)**: git + AI agent (Claude Code first-class; Cursor/Aider/Copilot/Codex/Gemini also supported) + Markdown editor.\n- **T2 (recommended, local verify gate)**: T1 + Node >= 20 + npm; unlocks `verify`, `doctor`, `self-check`, all `check:*` / `fix:*` scripts.\n- **T3 (full capacity)**: T2 + GitHub account + Actions + Pages + `gh` CLI; unlocks CI mirror, security workflows (gitleaks, typos, actionlint, zizmor), product page deploy, operational bots.\n- Capability matrix table; platform notes for Windows/macOS/Linux/CI; explicit \"what this template does NOT require\" (no Python/Ruby/Go/Rust, no DB, no paid tools).\n- ADR-gating note for adding new runtime/language deps.\n\n## Why\n\nAdopters currently have to reverse-engineer requirements from `package.json#engines`, `README.md`'s \"What you need\" snippet, scattered docs, and CI workflows. A single root-level `REQUIREMENTS.md` makes the minimum install footprint explicit and lets users pick the smallest tier that covers their use case.\n\n## Test plan\n\n- [x] `npm run verify` green in worktree (16s, all checks passed including `check:links`, `check:frontmatter`, `check:product-page`)\n- [x] Branch follows `docs/` prefix convention (allowlisted by `.claude/settings.json`)\n- [x] Topic branch lives in `.worktrees/requirements-doc/` per worktree policy\n- [x] Single concern; no other files touched\n- [x] No frontmatter required (root-level file, exempt per `check:frontmatter`)\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/150/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/150/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25075570834,
    "node_id": "MEE_lADOSNUxQM8AAAABBDKSUc8AAAAF1p7Ykg",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25075570834",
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
    "created_at": "2026-05-01T16:21:09Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/150",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/150/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/150/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/150/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/150",
      "id": 4365390417,
      "node_id": "PR_kwDOSNUxQM7Xd7gI",
      "number": 150,
      "title": "docs: add tiered REQUIREMENTS.md at repo root",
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
      "created_at": "2026-05-01T16:13:16Z",
      "updated_at": "2026-05-01T16:30:53Z",
      "closed_at": "2026-05-01T16:30:52Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/150",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/150",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/150.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/150.patch",
        "merged_at": "2026-05-01T16:30:52Z"
      },
      "body": "## Summary\n\n- Adds `REQUIREMENTS.md` at repo root explaining what users need to run the template, organised by capability tier.\n- **T0 (read-only)**: browser/editor + optional git.\n- **T1 (minimum, drive workflow)**: git + AI agent (Claude Code first-class; Cursor/Aider/Copilot/Codex/Gemini also supported) + Markdown editor.\n- **T2 (recommended, local verify gate)**: T1 + Node >= 20 + npm; unlocks `verify`, `doctor`, `self-check`, all `check:*` / `fix:*` scripts.\n- **T3 (full capacity)**: T2 + GitHub account + Actions + Pages + `gh` CLI; unlocks CI mirror, security workflows (gitleaks, typos, actionlint, zizmor), product page deploy, operational bots.\n- Capability matrix table; platform notes for Windows/macOS/Linux/CI; explicit \"what this template does NOT require\" (no Python/Ruby/Go/Rust, no DB, no paid tools).\n- ADR-gating note for adding new runtime/language deps.\n\n## Why\n\nAdopters currently have to reverse-engineer requirements from `package.json#engines`, `README.md`'s \"What you need\" snippet, scattered docs, and CI workflows. A single root-level `REQUIREMENTS.md` makes the minimum install footprint explicit and lets users pick the smallest tier that covers their use case.\n\n## Test plan\n\n- [x] `npm run verify` green in worktree (16s, all checks passed including `check:links`, `check:frontmatter`, `check:product-page`)\n- [x] Branch follows `docs/` prefix convention (allowlisted by `.claude/settings.json`)\n- [x] Topic branch lives in `.worktrees/requirements-doc/` per worktree policy\n- [x] Single concern; no other files touched\n- [x] No frontmatter required (root-level file, exempt per `check:frontmatter`)\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/150/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/150/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25075566277,
    "node_id": "REFE_lADOSNUxQM8AAAABBDKSUc8AAAAF1p7GxQ",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25075566277",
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
    "commit_id": "19a1b0d16dd2f7129b104cbf419ef8128988151e",
    "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/19a1b0d16dd2f7129b104cbf419ef8128988151e",
    "created_at": "2026-05-01T16:20:59Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/150",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/150/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/150/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/150/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/150",
      "id": 4365390417,
      "node_id": "PR_kwDOSNUxQM7Xd7gI",
      "number": 150,
      "title": "docs: add tiered REQUIREMENTS.md at repo root",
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
      "created_at": "2026-05-01T16:13:16Z",
      "updated_at": "2026-05-01T16:30:53Z",
      "closed_at": "2026-05-01T16:30:52Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/150",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/150",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/150.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/150.patch",
        "merged_at": "2026-05-01T16:30:52Z"
      },
      "body": "## Summary\n\n- Adds `REQUIREMENTS.md` at repo root explaining what users need to run the template, organised by capability tier.\n- **T0 (read-only)**: browser/editor + optional git.\n- **T1 (minimum, drive workflow)**: git + AI agent (Claude Code first-class; Cursor/Aider/Copilot/Codex/Gemini also supported) + Markdown editor.\n- **T2 (recommended, local verify gate)**: T1 + Node >= 20 + npm; unlocks `verify`, `doctor`, `self-check`, all `check:*` / `fix:*` scripts.\n- **T3 (full capacity)**: T2 + GitHub account + Actions + Pages + `gh` CLI; unlocks CI mirror, security workflows (gitleaks, typos, actionlint, zizmor), product page deploy, operational bots.\n- Capability matrix table; platform notes for Windows/macOS/Linux/CI; explicit \"what this template does NOT require\" (no Python/Ruby/Go/Rust, no DB, no paid tools).\n- ADR-gating note for adding new runtime/language deps.\n\n## Why\n\nAdopters currently have to reverse-engineer requirements from `package.json#engines`, `README.md`'s \"What you need\" snippet, scattered docs, and CI workflows. A single root-level `REQUIREMENTS.md` makes the minimum install footprint explicit and lets users pick the smallest tier that covers their use case.\n\n## Test plan\n\n- [x] `npm run verify` green in worktree (16s, all checks passed including `check:links`, `check:frontmatter`, `check:product-page`)\n- [x] Branch follows `docs/` prefix convention (allowlisted by `.claude/settings.json`)\n- [x] Topic branch lives in `.worktrees/requirements-doc/` per worktree policy\n- [x] Single concern; no other files touched\n- [x] No frontmatter required (root-level file, exempt per `check:frontmatter`)\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/150/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/150/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  }
]
```

## Reviews

### Review 4212051628

- Author: chatgpt-codex-connector[bot]
- State: COMMENTED
- Commit: 7fac8fc2ab84fd8efe0592de7b7033982ea720e7
- Submitted: 2026-05-01T16:14:36Z
- URL: https://github.com/Luis85/agentic-workflow/pull/150#pullrequestreview-4212051628


### 💡 Codex Review

Here are some automated review suggestions for this pull request.

**Reviewed commit:** `7fac8fc2ab`
    

<details> <summary>ℹ️ About Codex in GitHub</summary>
<br/>

[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you
- Open a pull request for review
- Mark a draft as ready
- Comment "@codex review".

If Codex has suggestions, it will comment; otherwise it will react with 👍.




Codex can also answer questions or update the PR. Try commenting "@codex address that feedback".
            
</details>

### Review 4212089968

- Author: chatgpt-codex-connector[bot]
- State: COMMENTED
- Commit: 19a1b0d16dd2f7129b104cbf419ef8128988151e
- Submitted: 2026-05-01T16:23:13Z
- URL: https://github.com/Luis85/agentic-workflow/pull/150#pullrequestreview-4212089968


### 💡 Codex Review

Here are some automated review suggestions for this pull request.

**Reviewed commit:** `19a1b0d16d`
    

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

### Review Comment 3174015822

- Author: chatgpt-codex-connector[bot]
- Path: REQUIREMENTS.md
- Line: 78
- Commit: 7fac8fc2ab84fd8efe0592de7b7033982ea720e7
- Created: 2026-05-01T16:14:36Z
- Updated: 2026-05-01T16:14:36Z
- URL: https://github.com/Luis85/agentic-workflow/pull/150#discussion_r3174015822

```diff
@@ -0,0 +1,158 @@
+# Requirements
+
+What you need to run this template, by capability tier. Pick the smallest tier that covers your use case.
+
+The template is a **folder of Markdown conventions**, not a runtime. Most users only need Tier 1. Tier 2 unlocks the local verify gate; Tier 3 unlocks CI, automation, and the public product page.
+
+> Quick links: [`README.md`](README.md) · [`AGENTS.md`](AGENTS.md) · [`docs/verify-gate.md`](docs/verify-gate.md) · [`docs/branching.md`](docs/branching.md) · [`docs/worktrees.md`](docs/worktrees.md)
+
+---
+
+## Tier 0 — Read-only
+
+You only want to read the template (browse the workflow, copy patterns, evaluate fit).
+
+| Need | Version | Why |
+|---|---|---|
+| Web browser **or** Markdown-aware editor | any | Render the docs and templates |
+| Git *(optional)* | 2.30+ | Clone instead of browsing on github.com |
+
+**Install:** nothing. Browse [github.com/Luis85/agentic-workflow](https://github.com/Luis85/agentic-workflow) or `git clone` and open the folder.
+
+---
+
+## Tier 1 — Minimum (drive the workflow)
+
+You want to actually use the workflow — open Claude Code, talk through stages, produce specs and ADRs.
+
+| Need | Version | Why |
+|---|---|---|
+| **Git** | 2.30+ | Branch-per-concern, worktrees, history (see [`docs/branching.md`](docs/branching.md)) |
+| **AI coding agent** *(one of)* | latest | Drive stages, run skills, dispatch specialist agents |
+| &nbsp;&nbsp;• [Claude Code](https://claude.ai/code) — **first-class**, free tier works | — | Skills, slash commands, hooks all natively supported |
+| &nbsp;&nbsp;• Cursor / Aider / Copilot / Codex / Gemini CLI — supported | — | Read [`AGENTS.md`](AGENTS.md) as root context; slash commands won't auto-run |
+| Plain-text editor | any | Edit Markdown artifacts |
+
+**Install:**
+
+```bash
+git clone https://github.com/Luis85/agentic-workflow.git my-project
+cd my-project
+claude   # or your preferred AI tool
+```
+
+**What you get at Tier 1:** every stage (Idea → Retrospective), every track (Discovery, Stock-taking, Sales, Project Manager, Roadmap, Portfolio, Quality Assurance), every artifact template, every ADR. No automated checks.
+
+**What you can't do yet:** run `npm run verify` (no local quality gate), regenerate the ADR / command / script-doc indexes, run `doctor` or `self-check`.
+
+---
+
+## Tier 2 — Recommended (local verify gate + integrity scripts)
+
+You want the verify gate, generated-doc repair helpers, and pre-PR integrity checks running on your machine.
+
+| Need | Version | Why |
+|---|---|---|
+| Everything in Tier 1 | — | — |
+| **Node.js** | **>= 20** (LTS) | `package.json#engines.node` requires it; `tsx` runtime |
+| **npm** | bundled with Node | Install dev deps + run scripts |
+
+**Install:**
+
+```bash
+npm install
+npm run doctor    # environment + repo health (read-only)
+npm run verify    # full pre-PR gate (read-only)
+```
+
+**What you get at Tier 2:** `verify`, `verify:changed`, `verify:json`, `doctor`, `self-check`, `check:*` (frontmatter, links, ADR index, agents, traceability, workflow docs, command docs, script docs, Obsidian metadata, product page, token budget, …), `fix:*` (regenerate ADR index, command docs, script docs, sites tokens, Obsidian).
+
+**What you still can't do:** open PRs from the CLI, run CI, deploy the product page, run the security workflows locally.
+
+> Project owners adopting the template: see [`docs/verify-gate.md`](docs/verify-gate.md) for the verify contract.
+
+---
+
+## Tier 3 — Full capacity (CI, automation, product page)
+
+You want the whole template firing — CI mirrors local verify, security scans run on every PR, the product page deploys, operational bots can run.
```

**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Describe PR security-scan scope accurately**

This sentence overstates coverage: after checking `.github/workflows/actionlint.yml` and `.github/workflows/zizmor.yml`, both jobs only run on `pull_request` when files under `.github/workflows/**` or `.github/actions/**` change, so security scans do **not** run on every PR. This can give teams a false sense of protection for non-workflow changes unless the wording clarifies that only some scans run universally (`gitleaks`/`typos`) while others are path-scoped.

Useful? React with 👍 / 👎.

### Review Comment 3174048832

- Author: chatgpt-codex-connector[bot]
- Path: REQUIREMENTS.md
- Line: 105
- Commit: 19a1b0d16dd2f7129b104cbf419ef8128988151e
- Created: 2026-05-01T16:23:13Z
- Updated: 2026-05-01T16:23:13Z
- URL: https://github.com/Luis85/agentic-workflow/pull/150#discussion_r3174048832

```diff
@@ -0,0 +1,158 @@
+# Requirements
+
+What you need to run this template, by capability tier. Pick the smallest tier that covers your use case.
+
+The template is a **folder of Markdown conventions**, not a runtime. Most users only need Tier 1. Tier 2 unlocks the local verify gate; Tier 3 unlocks CI, automation, and the public product page.
+
+> Quick links: [`README.md`](README.md) · [`AGENTS.md`](AGENTS.md) · [`docs/verify-gate.md`](docs/verify-gate.md) · [`docs/branching.md`](docs/branching.md) · [`docs/worktrees.md`](docs/worktrees.md)
+
+---
+
+## Tier 0 — Read-only
+
+You only want to read the template (browse the workflow, copy patterns, evaluate fit).
+
+| Need | Version | Why |
+|---|---|---|
+| Web browser **or** Markdown-aware editor | any | Render the docs and templates |
+| Git *(optional)* | 2.30+ | Clone instead of browsing on github.com |
+
+**Install:** nothing. Browse [github.com/Luis85/agentic-workflow](https://github.com/Luis85/agentic-workflow) or `git clone` and open the folder.
+
+---
+
+## Tier 1 — Minimum (drive the workflow)
+
+You want to actually use the workflow — open Claude Code, talk through stages, produce specs and ADRs.
+
+| Need | Version | Why |
+|---|---|---|
+| **Git** | 2.30+ | Branch-per-concern, worktrees, history (see [`docs/branching.md`](docs/branching.md)) |
+| **AI coding agent** *(one of)* | latest | Drive stages, run skills, dispatch specialist agents |
+| &nbsp;&nbsp;• [Claude Code](https://claude.ai/code) — **first-class**, free tier works | — | Skills, slash commands, hooks all natively supported |
+| &nbsp;&nbsp;• Cursor / Aider / Copilot / Codex / Gemini CLI — supported | — | Read [`AGENTS.md`](AGENTS.md) as root context; slash commands won't auto-run |
+| Plain-text editor | any | Edit Markdown artifacts |
+
+**Install:**
+
+```bash
+git clone https://github.com/Luis85/agentic-workflow.git my-project
+cd my-project
+claude   # or your preferred AI tool
+```
+
+**What you get at Tier 1:** every stage (Idea → Retrospective), every track (Discovery, Stock-taking, Sales, Project Manager, Roadmap, Portfolio, Quality Assurance), every artifact template, every ADR. No automated checks.
+
+**What you can't do yet:** run `npm run verify` (no local quality gate), regenerate the ADR / command / script-doc indexes, run `doctor` or `self-check`.
+
+---
+
+## Tier 2 — Recommended (local verify gate + integrity scripts)
+
+You want the verify gate, generated-doc repair helpers, and pre-PR integrity checks running on your machine.
+
+| Need | Version | Why |
+|---|---|---|
+| Everything in Tier 1 | — | — |
+| **Node.js** | **>= 20** (LTS) | `package.json#engines.node` requires it; `tsx` runtime |
+| **npm** | bundled with Node | Install dev deps + run scripts |
+
+**Install:**
+
+```bash
+npm install
+npm run doctor    # environment + repo health (read-only)
+npm run verify    # full pre-PR gate (read-only)
+```
+
+**What you get at Tier 2:** `verify`, `verify:changed`, `verify:json`, `doctor`, `self-check`, `check:*` (frontmatter, links, ADR index, agents, traceability, workflow docs, command docs, script docs, Obsidian metadata, product page, token budget, …), `fix:*` (regenerate ADR index, command docs, script docs, sites tokens, Obsidian).
+
+**What you still can't do:** open PRs from the CLI, run CI, deploy the product page, run the security workflows locally.
+
+> Project owners adopting the template: see [`docs/verify-gate.md`](docs/verify-gate.md) for the verify contract.
+
+---
+
+## Tier 3 — Full capacity (CI, automation, product page)
+
+You want the whole template firing — CI mirrors local verify on every PR, secret + spell scans run on every PR, workflow-file security scans run when `.github/` changes, the product page deploys, operational bots can run.
+
+| Need | Version | Why |
+|---|---|---|
+| Everything in Tier 2 | — | — |
+| **GitHub account** + repo (own or fork) | — | Host the project, run Actions, host Pages |
+| **GitHub Actions** enabled | — | Verify mirror, security scans, Pages deploy ([`.github/workflows/`](.github/workflows/)) |
+| **GitHub Pages** enabled (deploy from `sites/`) | — | Public product page (see [`docs/sink.md`](docs/sink.md)) |
+| **GitHub CLI** (`gh`) | 2.40+ | PR / issue / release automation, project scaffolding (`npm run project:setup:github`), review-loop scripts |
+
+**Install:**
+
+```bash
+# GitHub CLI — pick your platform
+winget install GitHub.cli                # Windows
+brew install gh                          # macOS
+sudo apt install gh                      # Debian/Ubuntu (after adding GH apt source)
+gh auth login
+```
+
+**CI workflows you get for free** (no local install — they run in Actions):
+
+| Workflow | Tool | Trigger | Purpose |
+|---|---|---|---|
+| [`verify.yml`](.github/workflows/verify.yml) | Node + npm | every PR + push to `main` | Mirrors `npm run verify` |
+| [`pr-title.yml`](.github/workflows/pr-title.yml) | — | every PR | Enforces Conventional Commits in PR titles |
+| [`pages.yml`](.github/workflows/pages.yml) | — | push to `main` | Deploys [`sites/`](sites/) to GitHub Pages |
+| [`gitleaks.yml`](.github/workflows/gitleaks.yml) | gitleaks | every PR + weekly cron | Secret scanning |
```

**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Correct incomplete CI trigger descriptions**

The Trigger column under-documents several workflows compared to their actual `on:` blocks: `gitleaks.yml`, `typos.yml`, `actionlint.yml`, and `zizmor.yml` also run on `push` to `main`, and `pages.yml` also supports `workflow_dispatch`. Because this section presents per-workflow triggers, readers can infer that pushes/manual dispatch are unsupported and misdiagnose why jobs run (or fail) outside PRs.

Useful? React with 👍 / 👎.

## Raw API Payload

<details>
<summary>JSON snapshot</summary>

```json
{
  "type": "pull_request",
  "item": {
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/150",
    "id": 3614947336,
    "node_id": "PR_kwDOSNUxQM7Xd7gI",
    "html_url": "https://github.com/Luis85/agentic-workflow/pull/150",
    "diff_url": "https://github.com/Luis85/agentic-workflow/pull/150.diff",
    "patch_url": "https://github.com/Luis85/agentic-workflow/pull/150.patch",
    "issue_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/150",
    "number": 150,
    "state": "closed",
    "locked": false,
    "title": "docs: add tiered REQUIREMENTS.md at repo root",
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
    "body": "## Summary\n\n- Adds `REQUIREMENTS.md` at repo root explaining what users need to run the template, organised by capability tier.\n- **T0 (read-only)**: browser/editor + optional git.\n- **T1 (minimum, drive workflow)**: git + AI agent (Claude Code first-class; Cursor/Aider/Copilot/Codex/Gemini also supported) + Markdown editor.\n- **T2 (recommended, local verify gate)**: T1 + Node >= 20 + npm; unlocks `verify`, `doctor`, `self-check`, all `check:*` / `fix:*` scripts.\n- **T3 (full capacity)**: T2 + GitHub account + Actions + Pages + `gh` CLI; unlocks CI mirror, security workflows (gitleaks, typos, actionlint, zizmor), product page deploy, operational bots.\n- Capability matrix table; platform notes for Windows/macOS/Linux/CI; explicit \"what this template does NOT require\" (no Python/Ruby/Go/Rust, no DB, no paid tools).\n- ADR-gating note for adding new runtime/language deps.\n\n## Why\n\nAdopters currently have to reverse-engineer requirements from `package.json#engines`, `README.md`'s \"What you need\" snippet, scattered docs, and CI workflows. A single root-level `REQUIREMENTS.md` makes the minimum install footprint explicit and lets users pick the smallest tier that covers their use case.\n\n## Test plan\n\n- [x] `npm run verify` green in worktree (16s, all checks passed including `check:links`, `check:frontmatter`, `check:product-page`)\n- [x] Branch follows `docs/` prefix convention (allowlisted by `.claude/settings.json`)\n- [x] Topic branch lives in `.worktrees/requirements-doc/` per worktree policy\n- [x] Single concern; no other files touched\n- [x] No frontmatter required (root-level file, exempt per `check:frontmatter`)\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
    "created_at": "2026-05-01T16:13:16Z",
    "updated_at": "2026-05-01T16:30:53Z",
    "closed_at": "2026-05-01T16:30:52Z",
    "merged_at": "2026-05-01T16:30:52Z",
    "merge_commit_sha": "0698ad35e22731b5824392458f15f22434df4eaa",
    "assignees": [],
    "requested_reviewers": [],
    "requested_teams": [],
    "labels": [],
    "milestone": null,
    "draft": false,
    "commits_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/150/commits",
    "review_comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/150/comments",
    "review_comment_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments{/number}",
    "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/150/comments",
    "statuses_url": "https://api.github.com/repos/Luis85/agentic-workflow/statuses/46c0b00183dc5c279f6feddbbf6f43a5764e2e25",
    "head": {
      "label": "Luis85:docs/requirements-doc",
      "ref": "docs/requirements-doc",
      "sha": "46c0b00183dc5c279f6feddbbf6f43a5764e2e25",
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
      "sha": "5fc3dc68f33ecc9249fa94295ed79606c3e73844",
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
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/150"
      },
      "html": {
        "href": "https://github.com/Luis85/agentic-workflow/pull/150"
      },
      "issue": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/issues/150"
      },
      "comments": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/issues/150/comments"
      },
      "review_comments": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/150/comments"
      },
      "review_comment": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments{/number}"
      },
      "commits": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/150/commits"
      },
      "statuses": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/statuses/46c0b00183dc5c279f6feddbbf6f43a5764e2e25"
      }
    },
    "author_association": "OWNER",
    "auto_merge": null,
    "assignee": null,
    "active_lock_reason": null,
    "commits": 3,
    "changed_files": 1,
    "additions": 158,
    "deletions": 0
  },
  "comments": [
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/comments/4360313717",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/150#issuecomment-4360313717",
      "issue_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/150",
      "id": 4360313717,
      "node_id": "IC_kwDOSNUxQM8AAAABA-UbdQ",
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
      "created_at": "2026-05-01T16:21:07Z",
      "updated_at": "2026-05-01T16:21:07Z",
      "body": "@codex review\n\nAddressed P2 finding on  line 78:\n\n- Tier 3 intro now distinguishes universal scans (verify, gitleaks, typos, pr-title — every PR) from path-scoped scans (actionlint, zizmor — only when `.github/workflows/**` or `.github/actions/**` change).\n- Workflow table gained a **Trigger** column with the exact `on:` conditions per workflow, plus the weekly crons for gitleaks and zizmor.\n\nPushed as `19a1b0d`. `npm run verify` green locally (13.9s).",
      "author_association": "OWNER",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/comments/4360313717/reactions",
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
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/comments/4360337737",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/150#issuecomment-4360337737",
      "issue_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/150",
      "id": 4360337737,
      "node_id": "IC_kwDOSNUxQM8AAAABA-V5SQ",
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
      "created_at": "2026-05-01T16:25:44Z",
      "updated_at": "2026-05-01T16:25:44Z",
      "body": "@codex review\n\nAddressed P2 finding on REQUIREMENTS.md line 105 (Trigger column completeness):\n\n- gitleaks, typos, actionlint, zizmor — added push-to-main events\n- pages — added manual workflow_dispatch\n- pr-title — listed the four pull_request types\n- Path-scoped jobs (actionlint, zizmor) now state both the events AND the path filter\n\nPushed as 46c0b00. npm run verify green locally (14.4s).",
      "author_association": "OWNER",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/comments/4360337737/reactions",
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
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/comments/4360350195",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/150#issuecomment-4360350195",
      "issue_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/150",
      "id": 4360350195,
      "node_id": "IC_kwDOSNUxQM8AAAABA-Wp8w",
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
      "created_at": "2026-05-01T16:28:04Z",
      "updated_at": "2026-05-01T16:28:04Z",
      "body": "Codex Review: Didn't find any major issues. You're on a roll.\n\n<details> <summary>ℹ️ About Codex in GitHub</summary>\n<br/>\n\n[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you\n- Open a pull request for review\n- Mark a draft as ready\n- Comment \"@codex review\".\n\nIf Codex has suggestions, it will comment; otherwise it will react with 👍.\n\n\n\n\nCodex can also answer questions or update the PR. Try commenting \"@codex address that feedback\".\n            \n</details>",
      "author_association": "NONE",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/comments/4360350195/reactions",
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
      "id": 25075873194,
      "node_id": "HRDE_lADOSNUxQM8AAAABBDKSUc8AAAAF1qN1qg",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25075873194",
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
      "created_at": "2026-05-01T16:30:53Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/150",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/150/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/150/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/150/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/150",
        "id": 4365390417,
        "node_id": "PR_kwDOSNUxQM7Xd7gI",
        "number": 150,
        "title": "docs: add tiered REQUIREMENTS.md at repo root",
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
        "created_at": "2026-05-01T16:13:16Z",
        "updated_at": "2026-05-01T16:30:53Z",
        "closed_at": "2026-05-01T16:30:52Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/150",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/150",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/150.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/150.patch",
          "merged_at": "2026-05-01T16:30:52Z"
        },
        "body": "## Summary\n\n- Adds `REQUIREMENTS.md` at repo root explaining what users need to run the template, organised by capability tier.\n- **T0 (read-only)**: browser/editor + optional git.\n- **T1 (minimum, drive workflow)**: git + AI agent (Claude Code first-class; Cursor/Aider/Copilot/Codex/Gemini also supported) + Markdown editor.\n- **T2 (recommended, local verify gate)**: T1 + Node >= 20 + npm; unlocks `verify`, `doctor`, `self-check`, all `check:*` / `fix:*` scripts.\n- **T3 (full capacity)**: T2 + GitHub account + Actions + Pages + `gh` CLI; unlocks CI mirror, security workflows (gitleaks, typos, actionlint, zizmor), product page deploy, operational bots.\n- Capability matrix table; platform notes for Windows/macOS/Linux/CI; explicit \"what this template does NOT require\" (no Python/Ruby/Go/Rust, no DB, no paid tools).\n- ADR-gating note for adding new runtime/language deps.\n\n## Why\n\nAdopters currently have to reverse-engineer requirements from `package.json#engines`, `README.md`'s \"What you need\" snippet, scattered docs, and CI workflows. A single root-level `REQUIREMENTS.md` makes the minimum install footprint explicit and lets users pick the smallest tier that covers their use case.\n\n## Test plan\n\n- [x] `npm run verify` green in worktree (16s, all checks passed including `check:links`, `check:frontmatter`, `check:product-page`)\n- [x] Branch follows `docs/` prefix convention (allowlisted by `.claude/settings.json`)\n- [x] Topic branch lives in `.worktrees/requirements-doc/` per worktree policy\n- [x] Single concern; no other files touched\n- [x] No frontmatter required (root-level file, exempt per `check:frontmatter`)\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/150/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/150/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25075872597,
      "node_id": "CE_lADOSNUxQM8AAAABBDKSUc8AAAAF1qNzVQ",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25075872597",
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
      "created_at": "2026-05-01T16:30:52Z",
      "state_reason": null,
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/150",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/150/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/150/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/150/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/150",
        "id": 4365390417,
        "node_id": "PR_kwDOSNUxQM7Xd7gI",
        "number": 150,
        "title": "docs: add tiered REQUIREMENTS.md at repo root",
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
        "created_at": "2026-05-01T16:13:16Z",
        "updated_at": "2026-05-01T16:30:53Z",
        "closed_at": "2026-05-01T16:30:52Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/150",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/150",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/150.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/150.patch",
          "merged_at": "2026-05-01T16:30:52Z"
        },
        "body": "## Summary\n\n- Adds `REQUIREMENTS.md` at repo root explaining what users need to run the template, organised by capability tier.\n- **T0 (read-only)**: browser/editor + optional git.\n- **T1 (minimum, drive workflow)**: git + AI agent (Claude Code first-class; Cursor/Aider/Copilot/Codex/Gemini also supported) + Markdown editor.\n- **T2 (recommended, local verify gate)**: T1 + Node >= 20 + npm; unlocks `verify`, `doctor`, `self-check`, all `check:*` / `fix:*` scripts.\n- **T3 (full capacity)**: T2 + GitHub account + Actions + Pages + `gh` CLI; unlocks CI mirror, security workflows (gitleaks, typos, actionlint, zizmor), product page deploy, operational bots.\n- Capability matrix table; platform notes for Windows/macOS/Linux/CI; explicit \"what this template does NOT require\" (no Python/Ruby/Go/Rust, no DB, no paid tools).\n- ADR-gating note for adding new runtime/language deps.\n\n## Why\n\nAdopters currently have to reverse-engineer requirements from `package.json#engines`, `README.md`'s \"What you need\" snippet, scattered docs, and CI workflows. A single root-level `REQUIREMENTS.md` makes the minimum install footprint explicit and lets users pick the smallest tier that covers their use case.\n\n## Test plan\n\n- [x] `npm run verify` green in worktree (16s, all checks passed including `check:links`, `check:frontmatter`, `check:product-page`)\n- [x] Branch follows `docs/` prefix convention (allowlisted by `.claude/settings.json`)\n- [x] Topic branch lives in `.worktrees/requirements-doc/` per worktree policy\n- [x] Single concern; no other files touched\n- [x] No frontmatter required (root-level file, exempt per `check:frontmatter`)\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/150/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/150/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25075872542,
      "node_id": "ME_lADOSNUxQM8AAAABBDKSUc8AAAAF1qNzHg",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25075872542",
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
      "commit_id": "0698ad35e22731b5824392458f15f22434df4eaa",
      "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/0698ad35e22731b5824392458f15f22434df4eaa",
      "created_at": "2026-05-01T16:30:52Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/150",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/150/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/150/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/150/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/150",
        "id": 4365390417,
        "node_id": "PR_kwDOSNUxQM7Xd7gI",
        "number": 150,
        "title": "docs: add tiered REQUIREMENTS.md at repo root",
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
        "created_at": "2026-05-01T16:13:16Z",
        "updated_at": "2026-05-01T16:30:53Z",
        "closed_at": "2026-05-01T16:30:52Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/150",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/150",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/150.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/150.patch",
          "merged_at": "2026-05-01T16:30:52Z"
        },
        "body": "## Summary\n\n- Adds `REQUIREMENTS.md` at repo root explaining what users need to run the template, organised by capability tier.\n- **T0 (read-only)**: browser/editor + optional git.\n- **T1 (minimum, drive workflow)**: git + AI agent (Claude Code first-class; Cursor/Aider/Copilot/Codex/Gemini also supported) + Markdown editor.\n- **T2 (recommended, local verify gate)**: T1 + Node >= 20 + npm; unlocks `verify`, `doctor`, `self-check`, all `check:*` / `fix:*` scripts.\n- **T3 (full capacity)**: T2 + GitHub account + Actions + Pages + `gh` CLI; unlocks CI mirror, security workflows (gitleaks, typos, actionlint, zizmor), product page deploy, operational bots.\n- Capability matrix table; platform notes for Windows/macOS/Linux/CI; explicit \"what this template does NOT require\" (no Python/Ruby/Go/Rust, no DB, no paid tools).\n- ADR-gating note for adding new runtime/language deps.\n\n## Why\n\nAdopters currently have to reverse-engineer requirements from `package.json#engines`, `README.md`'s \"What you need\" snippet, scattered docs, and CI workflows. A single root-level `REQUIREMENTS.md` makes the minimum install footprint explicit and lets users pick the smallest tier that covers their use case.\n\n## Test plan\n\n- [x] `npm run verify` green in worktree (16s, all checks passed including `check:links`, `check:frontmatter`, `check:product-page`)\n- [x] Branch follows `docs/` prefix convention (allowlisted by `.claude/settings.json`)\n- [x] Topic branch lives in `.worktrees/requirements-doc/` per worktree policy\n- [x] Single concern; no other files touched\n- [x] No frontmatter required (root-level file, exempt per `check:frontmatter`)\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/150/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/150/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25075786303,
      "node_id": "SE_lADOSNUxQM8AAAABBDKSUc8AAAAF1qIiPw",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25075786303",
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
      "created_at": "2026-05-01T16:28:05Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/150",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/150/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/150/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/150/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/150",
        "id": 4365390417,
        "node_id": "PR_kwDOSNUxQM7Xd7gI",
        "number": 150,
        "title": "docs: add tiered REQUIREMENTS.md at repo root",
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
        "created_at": "2026-05-01T16:13:16Z",
        "updated_at": "2026-05-01T16:30:53Z",
        "closed_at": "2026-05-01T16:30:52Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/150",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/150",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/150.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/150.patch",
          "merged_at": "2026-05-01T16:30:52Z"
        },
        "body": "## Summary\n\n- Adds `REQUIREMENTS.md` at repo root explaining what users need to run the template, organised by capability tier.\n- **T0 (read-only)**: browser/editor + optional git.\n- **T1 (minimum, drive workflow)**: git + AI agent (Claude Code first-class; Cursor/Aider/Copilot/Codex/Gemini also supported) + Markdown editor.\n- **T2 (recommended, local verify gate)**: T1 + Node >= 20 + npm; unlocks `verify`, `doctor`, `self-check`, all `check:*` / `fix:*` scripts.\n- **T3 (full capacity)**: T2 + GitHub account + Actions + Pages + `gh` CLI; unlocks CI mirror, security workflows (gitleaks, typos, actionlint, zizmor), product page deploy, operational bots.\n- Capability matrix table; platform notes for Windows/macOS/Linux/CI; explicit \"what this template does NOT require\" (no Python/Ruby/Go/Rust, no DB, no paid tools).\n- ADR-gating note for adding new runtime/language deps.\n\n## Why\n\nAdopters currently have to reverse-engineer requirements from `package.json#engines`, `README.md`'s \"What you need\" snippet, scattered docs, and CI workflows. A single root-level `REQUIREMENTS.md` makes the minimum install footprint explicit and lets users pick the smallest tier that covers their use case.\n\n## Test plan\n\n- [x] `npm run verify` green in worktree (16s, all checks passed including `check:links`, `check:frontmatter`, `check:product-page`)\n- [x] Branch follows `docs/` prefix convention (allowlisted by `.claude/settings.json`)\n- [x] Topic branch lives in `.worktrees/requirements-doc/` per worktree policy\n- [x] Single concern; no other files touched\n- [x] No frontmatter required (root-level file, exempt per `check:frontmatter`)\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/150/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/150/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25075786272,
      "node_id": "MEE_lADOSNUxQM8AAAABBDKSUc8AAAAF1qIiIA",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25075786272",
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
      "created_at": "2026-05-01T16:28:05Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/150",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/150/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/150/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/150/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/150",
        "id": 4365390417,
        "node_id": "PR_kwDOSNUxQM7Xd7gI",
        "number": 150,
        "title": "docs: add tiered REQUIREMENTS.md at repo root",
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
        "created_at": "2026-05-01T16:13:16Z",
        "updated_at": "2026-05-01T16:30:53Z",
        "closed_at": "2026-05-01T16:30:52Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/150",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/150",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/150.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/150.patch",
          "merged_at": "2026-05-01T16:30:52Z"
        },
        "body": "## Summary\n\n- Adds `REQUIREMENTS.md` at repo root explaining what users need to run the template, organised by capability tier.\n- **T0 (read-only)**: browser/editor + optional git.\n- **T1 (minimum, drive workflow)**: git + AI agent (Claude Code first-class; Cursor/Aider/Copilot/Codex/Gemini also supported) + Markdown editor.\n- **T2 (recommended, local verify gate)**: T1 + Node >= 20 + npm; unlocks `verify`, `doctor`, `self-check`, all `check:*` / `fix:*` scripts.\n- **T3 (full capacity)**: T2 + GitHub account + Actions + Pages + `gh` CLI; unlocks CI mirror, security workflows (gitleaks, typos, actionlint, zizmor), product page deploy, operational bots.\n- Capability matrix table; platform notes for Windows/macOS/Linux/CI; explicit \"what this template does NOT require\" (no Python/Ruby/Go/Rust, no DB, no paid tools).\n- ADR-gating note for adding new runtime/language deps.\n\n## Why\n\nAdopters currently have to reverse-engineer requirements from `package.json#engines`, `README.md`'s \"What you need\" snippet, scattered docs, and CI workflows. A single root-level `REQUIREMENTS.md` makes the minimum install footprint explicit and lets users pick the smallest tier that covers their use case.\n\n## Test plan\n\n- [x] `npm run verify` green in worktree (16s, all checks passed including `check:links`, `check:frontmatter`, `check:product-page`)\n- [x] Branch follows `docs/` prefix convention (allowlisted by `.claude/settings.json`)\n- [x] Topic branch lives in `.worktrees/requirements-doc/` per worktree policy\n- [x] Single concern; no other files touched\n- [x] No frontmatter required (root-level file, exempt per `check:frontmatter`)\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/150/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/150/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25075700981,
      "node_id": "SE_lADOSNUxQM8AAAABBDKSUc8AAAAF1qDU9Q",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25075700981",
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
      "created_at": "2026-05-01T16:25:45Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/150",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/150/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/150/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/150/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/150",
        "id": 4365390417,
        "node_id": "PR_kwDOSNUxQM7Xd7gI",
        "number": 150,
        "title": "docs: add tiered REQUIREMENTS.md at repo root",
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
        "created_at": "2026-05-01T16:13:16Z",
        "updated_at": "2026-05-01T16:30:53Z",
        "closed_at": "2026-05-01T16:30:52Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/150",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/150",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/150.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/150.patch",
          "merged_at": "2026-05-01T16:30:52Z"
        },
        "body": "## Summary\n\n- Adds `REQUIREMENTS.md` at repo root explaining what users need to run the template, organised by capability tier.\n- **T0 (read-only)**: browser/editor + optional git.\n- **T1 (minimum, drive workflow)**: git + AI agent (Claude Code first-class; Cursor/Aider/Copilot/Codex/Gemini also supported) + Markdown editor.\n- **T2 (recommended, local verify gate)**: T1 + Node >= 20 + npm; unlocks `verify`, `doctor`, `self-check`, all `check:*` / `fix:*` scripts.\n- **T3 (full capacity)**: T2 + GitHub account + Actions + Pages + `gh` CLI; unlocks CI mirror, security workflows (gitleaks, typos, actionlint, zizmor), product page deploy, operational bots.\n- Capability matrix table; platform notes for Windows/macOS/Linux/CI; explicit \"what this template does NOT require\" (no Python/Ruby/Go/Rust, no DB, no paid tools).\n- ADR-gating note for adding new runtime/language deps.\n\n## Why\n\nAdopters currently have to reverse-engineer requirements from `package.json#engines`, `README.md`'s \"What you need\" snippet, scattered docs, and CI workflows. A single root-level `REQUIREMENTS.md` makes the minimum install footprint explicit and lets users pick the smallest tier that covers their use case.\n\n## Test plan\n\n- [x] `npm run verify` green in worktree (16s, all checks passed including `check:links`, `check:frontmatter`, `check:product-page`)\n- [x] Branch follows `docs/` prefix convention (allowlisted by `.claude/settings.json`)\n- [x] Topic branch lives in `.worktrees/requirements-doc/` per worktree policy\n- [x] Single concern; no other files touched\n- [x] No frontmatter required (root-level file, exempt per `check:frontmatter`)\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/150/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/150/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25075700924,
      "node_id": "MEE_lADOSNUxQM8AAAABBDKSUc8AAAAF1qDUvA",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25075700924",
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
      "created_at": "2026-05-01T16:25:45Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/150",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/150/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/150/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/150/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/150",
        "id": 4365390417,
        "node_id": "PR_kwDOSNUxQM7Xd7gI",
        "number": 150,
        "title": "docs: add tiered REQUIREMENTS.md at repo root",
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
        "created_at": "2026-05-01T16:13:16Z",
        "updated_at": "2026-05-01T16:30:53Z",
        "closed_at": "2026-05-01T16:30:52Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/150",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/150",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/150.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/150.patch",
          "merged_at": "2026-05-01T16:30:52Z"
        },
        "body": "## Summary\n\n- Adds `REQUIREMENTS.md` at repo root explaining what users need to run the template, organised by capability tier.\n- **T0 (read-only)**: browser/editor + optional git.\n- **T1 (minimum, drive workflow)**: git + AI agent (Claude Code first-class; Cursor/Aider/Copilot/Codex/Gemini also supported) + Markdown editor.\n- **T2 (recommended, local verify gate)**: T1 + Node >= 20 + npm; unlocks `verify`, `doctor`, `self-check`, all `check:*` / `fix:*` scripts.\n- **T3 (full capacity)**: T2 + GitHub account + Actions + Pages + `gh` CLI; unlocks CI mirror, security workflows (gitleaks, typos, actionlint, zizmor), product page deploy, operational bots.\n- Capability matrix table; platform notes for Windows/macOS/Linux/CI; explicit \"what this template does NOT require\" (no Python/Ruby/Go/Rust, no DB, no paid tools).\n- ADR-gating note for adding new runtime/language deps.\n\n## Why\n\nAdopters currently have to reverse-engineer requirements from `package.json#engines`, `README.md`'s \"What you need\" snippet, scattered docs, and CI workflows. A single root-level `REQUIREMENTS.md` makes the minimum install footprint explicit and lets users pick the smallest tier that covers their use case.\n\n## Test plan\n\n- [x] `npm run verify` green in worktree (16s, all checks passed including `check:links`, `check:frontmatter`, `check:product-page`)\n- [x] Branch follows `docs/` prefix convention (allowlisted by `.claude/settings.json`)\n- [x] Topic branch lives in `.worktrees/requirements-doc/` per worktree policy\n- [x] Single concern; no other files touched\n- [x] No frontmatter required (root-level file, exempt per `check:frontmatter`)\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/150/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/150/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25075698158,
      "node_id": "REFE_lADOSNUxQM8AAAABBDKSUc8AAAAF1qDJ7g",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25075698158",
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
      "commit_id": "46c0b00183dc5c279f6feddbbf6f43a5764e2e25",
      "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/46c0b00183dc5c279f6feddbbf6f43a5764e2e25",
      "created_at": "2026-05-01T16:25:39Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/150",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/150/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/150/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/150/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/150",
        "id": 4365390417,
        "node_id": "PR_kwDOSNUxQM7Xd7gI",
        "number": 150,
        "title": "docs: add tiered REQUIREMENTS.md at repo root",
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
        "created_at": "2026-05-01T16:13:16Z",
        "updated_at": "2026-05-01T16:30:53Z",
        "closed_at": "2026-05-01T16:30:52Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/150",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/150",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/150.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/150.patch",
          "merged_at": "2026-05-01T16:30:52Z"
        },
        "body": "## Summary\n\n- Adds `REQUIREMENTS.md` at repo root explaining what users need to run the template, organised by capability tier.\n- **T0 (read-only)**: browser/editor + optional git.\n- **T1 (minimum, drive workflow)**: git + AI agent (Claude Code first-class; Cursor/Aider/Copilot/Codex/Gemini also supported) + Markdown editor.\n- **T2 (recommended, local verify gate)**: T1 + Node >= 20 + npm; unlocks `verify`, `doctor`, `self-check`, all `check:*` / `fix:*` scripts.\n- **T3 (full capacity)**: T2 + GitHub account + Actions + Pages + `gh` CLI; unlocks CI mirror, security workflows (gitleaks, typos, actionlint, zizmor), product page deploy, operational bots.\n- Capability matrix table; platform notes for Windows/macOS/Linux/CI; explicit \"what this template does NOT require\" (no Python/Ruby/Go/Rust, no DB, no paid tools).\n- ADR-gating note for adding new runtime/language deps.\n\n## Why\n\nAdopters currently have to reverse-engineer requirements from `package.json#engines`, `README.md`'s \"What you need\" snippet, scattered docs, and CI workflows. A single root-level `REQUIREMENTS.md` makes the minimum install footprint explicit and lets users pick the smallest tier that covers their use case.\n\n## Test plan\n\n- [x] `npm run verify` green in worktree (16s, all checks passed including `check:links`, `check:frontmatter`, `check:product-page`)\n- [x] Branch follows `docs/` prefix convention (allowlisted by `.claude/settings.json`)\n- [x] Topic branch lives in `.worktrees/requirements-doc/` per worktree policy\n- [x] Single concern; no other files touched\n- [x] No frontmatter required (root-level file, exempt per `check:frontmatter`)\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/150/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/150/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25075570856,
      "node_id": "SE_lADOSNUxQM8AAAABBDKSUc8AAAAF1p7YqA",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25075570856",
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
      "created_at": "2026-05-01T16:21:09Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/150",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/150/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/150/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/150/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/150",
        "id": 4365390417,
        "node_id": "PR_kwDOSNUxQM7Xd7gI",
        "number": 150,
        "title": "docs: add tiered REQUIREMENTS.md at repo root",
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
        "created_at": "2026-05-01T16:13:16Z",
        "updated_at": "2026-05-01T16:30:53Z",
        "closed_at": "2026-05-01T16:30:52Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/150",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/150",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/150.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/150.patch",
          "merged_at": "2026-05-01T16:30:52Z"
        },
        "body": "## Summary\n\n- Adds `REQUIREMENTS.md` at repo root explaining what users need to run the template, organised by capability tier.\n- **T0 (read-only)**: browser/editor + optional git.\n- **T1 (minimum, drive workflow)**: git + AI agent (Claude Code first-class; Cursor/Aider/Copilot/Codex/Gemini also supported) + Markdown editor.\n- **T2 (recommended, local verify gate)**: T1 + Node >= 20 + npm; unlocks `verify`, `doctor`, `self-check`, all `check:*` / `fix:*` scripts.\n- **T3 (full capacity)**: T2 + GitHub account + Actions + Pages + `gh` CLI; unlocks CI mirror, security workflows (gitleaks, typos, actionlint, zizmor), product page deploy, operational bots.\n- Capability matrix table; platform notes for Windows/macOS/Linux/CI; explicit \"what this template does NOT require\" (no Python/Ruby/Go/Rust, no DB, no paid tools).\n- ADR-gating note for adding new runtime/language deps.\n\n## Why\n\nAdopters currently have to reverse-engineer requirements from `package.json#engines`, `README.md`'s \"What you need\" snippet, scattered docs, and CI workflows. A single root-level `REQUIREMENTS.md` makes the minimum install footprint explicit and lets users pick the smallest tier that covers their use case.\n\n## Test plan\n\n- [x] `npm run verify` green in worktree (16s, all checks passed including `check:links`, `check:frontmatter`, `check:product-page`)\n- [x] Branch follows `docs/` prefix convention (allowlisted by `.claude/settings.json`)\n- [x] Topic branch lives in `.worktrees/requirements-doc/` per worktree policy\n- [x] Single concern; no other files touched\n- [x] No frontmatter required (root-level file, exempt per `check:frontmatter`)\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/150/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/150/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25075570834,
      "node_id": "MEE_lADOSNUxQM8AAAABBDKSUc8AAAAF1p7Ykg",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25075570834",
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
      "created_at": "2026-05-01T16:21:09Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/150",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/150/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/150/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/150/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/150",
        "id": 4365390417,
        "node_id": "PR_kwDOSNUxQM7Xd7gI",
        "number": 150,
        "title": "docs: add tiered REQUIREMENTS.md at repo root",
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
        "created_at": "2026-05-01T16:13:16Z",
        "updated_at": "2026-05-01T16:30:53Z",
        "closed_at": "2026-05-01T16:30:52Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/150",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/150",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/150.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/150.patch",
          "merged_at": "2026-05-01T16:30:52Z"
        },
        "body": "## Summary\n\n- Adds `REQUIREMENTS.md` at repo root explaining what users need to run the template, organised by capability tier.\n- **T0 (read-only)**: browser/editor + optional git.\n- **T1 (minimum, drive workflow)**: git + AI agent (Claude Code first-class; Cursor/Aider/Copilot/Codex/Gemini also supported) + Markdown editor.\n- **T2 (recommended, local verify gate)**: T1 + Node >= 20 + npm; unlocks `verify`, `doctor`, `self-check`, all `check:*` / `fix:*` scripts.\n- **T3 (full capacity)**: T2 + GitHub account + Actions + Pages + `gh` CLI; unlocks CI mirror, security workflows (gitleaks, typos, actionlint, zizmor), product page deploy, operational bots.\n- Capability matrix table; platform notes for Windows/macOS/Linux/CI; explicit \"what this template does NOT require\" (no Python/Ruby/Go/Rust, no DB, no paid tools).\n- ADR-gating note for adding new runtime/language deps.\n\n## Why\n\nAdopters currently have to reverse-engineer requirements from `package.json#engines`, `README.md`'s \"What you need\" snippet, scattered docs, and CI workflows. A single root-level `REQUIREMENTS.md` makes the minimum install footprint explicit and lets users pick the smallest tier that covers their use case.\n\n## Test plan\n\n- [x] `npm run verify` green in worktree (16s, all checks passed including `check:links`, `check:frontmatter`, `check:product-page`)\n- [x] Branch follows `docs/` prefix convention (allowlisted by `.claude/settings.json`)\n- [x] Topic branch lives in `.worktrees/requirements-doc/` per worktree policy\n- [x] Single concern; no other files touched\n- [x] No frontmatter required (root-level file, exempt per `check:frontmatter`)\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/150/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/150/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25075566277,
      "node_id": "REFE_lADOSNUxQM8AAAABBDKSUc8AAAAF1p7GxQ",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25075566277",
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
      "commit_id": "19a1b0d16dd2f7129b104cbf419ef8128988151e",
      "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/19a1b0d16dd2f7129b104cbf419ef8128988151e",
      "created_at": "2026-05-01T16:20:59Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/150",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/150/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/150/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/150/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/150",
        "id": 4365390417,
        "node_id": "PR_kwDOSNUxQM7Xd7gI",
        "number": 150,
        "title": "docs: add tiered REQUIREMENTS.md at repo root",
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
        "created_at": "2026-05-01T16:13:16Z",
        "updated_at": "2026-05-01T16:30:53Z",
        "closed_at": "2026-05-01T16:30:52Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/150",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/150",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/150.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/150.patch",
          "merged_at": "2026-05-01T16:30:52Z"
        },
        "body": "## Summary\n\n- Adds `REQUIREMENTS.md` at repo root explaining what users need to run the template, organised by capability tier.\n- **T0 (read-only)**: browser/editor + optional git.\n- **T1 (minimum, drive workflow)**: git + AI agent (Claude Code first-class; Cursor/Aider/Copilot/Codex/Gemini also supported) + Markdown editor.\n- **T2 (recommended, local verify gate)**: T1 + Node >= 20 + npm; unlocks `verify`, `doctor`, `self-check`, all `check:*` / `fix:*` scripts.\n- **T3 (full capacity)**: T2 + GitHub account + Actions + Pages + `gh` CLI; unlocks CI mirror, security workflows (gitleaks, typos, actionlint, zizmor), product page deploy, operational bots.\n- Capability matrix table; platform notes for Windows/macOS/Linux/CI; explicit \"what this template does NOT require\" (no Python/Ruby/Go/Rust, no DB, no paid tools).\n- ADR-gating note for adding new runtime/language deps.\n\n## Why\n\nAdopters currently have to reverse-engineer requirements from `package.json#engines`, `README.md`'s \"What you need\" snippet, scattered docs, and CI workflows. A single root-level `REQUIREMENTS.md` makes the minimum install footprint explicit and lets users pick the smallest tier that covers their use case.\n\n## Test plan\n\n- [x] `npm run verify` green in worktree (16s, all checks passed including `check:links`, `check:frontmatter`, `check:product-page`)\n- [x] Branch follows `docs/` prefix convention (allowlisted by `.claude/settings.json`)\n- [x] Topic branch lives in `.worktrees/requirements-doc/` per worktree policy\n- [x] Single concern; no other files touched\n- [x] No frontmatter required (root-level file, exempt per `check:frontmatter`)\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/150/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/150/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    }
  ],
  "reviews": [
    {
      "id": 4212051628,
      "node_id": "PRR_kwDOSNUxQM77Ds6s",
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
      "body": "\n### 💡 Codex Review\n\nHere are some automated review suggestions for this pull request.\n\n**Reviewed commit:** `7fac8fc2ab`\n    \n\n<details> <summary>ℹ️ About Codex in GitHub</summary>\n<br/>\n\n[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you\n- Open a pull request for review\n- Mark a draft as ready\n- Comment \"@codex review\".\n\nIf Codex has suggestions, it will comment; otherwise it will react with 👍.\n\n\n\n\nCodex can also answer questions or update the PR. Try commenting \"@codex address that feedback\".\n            \n</details>",
      "state": "COMMENTED",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/150#pullrequestreview-4212051628",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/150",
      "author_association": "NONE",
      "_links": {
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/150#pullrequestreview-4212051628"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/150"
        }
      },
      "submitted_at": "2026-05-01T16:14:36Z",
      "commit_id": "7fac8fc2ab84fd8efe0592de7b7033982ea720e7"
    },
    {
      "id": 4212089968,
      "node_id": "PRR_kwDOSNUxQM77D2Rw",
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
      "body": "\n### 💡 Codex Review\n\nHere are some automated review suggestions for this pull request.\n\n**Reviewed commit:** `19a1b0d16d`\n    \n\n<details> <summary>ℹ️ About Codex in GitHub</summary>\n<br/>\n\n[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you\n- Open a pull request for review\n- Mark a draft as ready\n- Comment \"@codex review\".\n\nIf Codex has suggestions, it will comment; otherwise it will react with 👍.\n\n\n\n\nCodex can also answer questions or update the PR. Try commenting \"@codex address that feedback\".\n            \n</details>",
      "state": "COMMENTED",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/150#pullrequestreview-4212089968",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/150",
      "author_association": "NONE",
      "_links": {
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/150#pullrequestreview-4212089968"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/150"
        }
      },
      "submitted_at": "2026-05-01T16:23:13Z",
      "commit_id": "19a1b0d16dd2f7129b104cbf419ef8128988151e"
    }
  ],
  "reviewComments": [
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3174015822",
      "pull_request_review_id": 4212051628,
      "id": 3174015822,
      "node_id": "PRRC_kwDOSNUxQM69L6NO",
      "diff_hunk": "@@ -0,0 +1,158 @@\n+# Requirements\n+\n+What you need to run this template, by capability tier. Pick the smallest tier that covers your use case.\n+\n+The template is a **folder of Markdown conventions**, not a runtime. Most users only need Tier 1. Tier 2 unlocks the local verify gate; Tier 3 unlocks CI, automation, and the public product page.\n+\n+> Quick links: [`README.md`](README.md) · [`AGENTS.md`](AGENTS.md) · [`docs/verify-gate.md`](docs/verify-gate.md) · [`docs/branching.md`](docs/branching.md) · [`docs/worktrees.md`](docs/worktrees.md)\n+\n+---\n+\n+## Tier 0 — Read-only\n+\n+You only want to read the template (browse the workflow, copy patterns, evaluate fit).\n+\n+| Need | Version | Why |\n+|---|---|---|\n+| Web browser **or** Markdown-aware editor | any | Render the docs and templates |\n+| Git *(optional)* | 2.30+ | Clone instead of browsing on github.com |\n+\n+**Install:** nothing. Browse [github.com/Luis85/agentic-workflow](https://github.com/Luis85/agentic-workflow) or `git clone` and open the folder.\n+\n+---\n+\n+## Tier 1 — Minimum (drive the workflow)\n+\n+You want to actually use the workflow — open Claude Code, talk through stages, produce specs and ADRs.\n+\n+| Need | Version | Why |\n+|---|---|---|\n+| **Git** | 2.30+ | Branch-per-concern, worktrees, history (see [`docs/branching.md`](docs/branching.md)) |\n+| **AI coding agent** *(one of)* | latest | Drive stages, run skills, dispatch specialist agents |\n+| &nbsp;&nbsp;• [Claude Code](https://claude.ai/code) — **first-class**, free tier works | — | Skills, slash commands, hooks all natively supported |\n+| &nbsp;&nbsp;• Cursor / Aider / Copilot / Codex / Gemini CLI — supported | — | Read [`AGENTS.md`](AGENTS.md) as root context; slash commands won't auto-run |\n+| Plain-text editor | any | Edit Markdown artifacts |\n+\n+**Install:**\n+\n+```bash\n+git clone https://github.com/Luis85/agentic-workflow.git my-project\n+cd my-project\n+claude   # or your preferred AI tool\n+```\n+\n+**What you get at Tier 1:** every stage (Idea → Retrospective), every track (Discovery, Stock-taking, Sales, Project Manager, Roadmap, Portfolio, Quality Assurance), every artifact template, every ADR. No automated checks.\n+\n+**What you can't do yet:** run `npm run verify` (no local quality gate), regenerate the ADR / command / script-doc indexes, run `doctor` or `self-check`.\n+\n+---\n+\n+## Tier 2 — Recommended (local verify gate + integrity scripts)\n+\n+You want the verify gate, generated-doc repair helpers, and pre-PR integrity checks running on your machine.\n+\n+| Need | Version | Why |\n+|---|---|---|\n+| Everything in Tier 1 | — | — |\n+| **Node.js** | **>= 20** (LTS) | `package.json#engines.node` requires it; `tsx` runtime |\n+| **npm** | bundled with Node | Install dev deps + run scripts |\n+\n+**Install:**\n+\n+```bash\n+npm install\n+npm run doctor    # environment + repo health (read-only)\n+npm run verify    # full pre-PR gate (read-only)\n+```\n+\n+**What you get at Tier 2:** `verify`, `verify:changed`, `verify:json`, `doctor`, `self-check`, `check:*` (frontmatter, links, ADR index, agents, traceability, workflow docs, command docs, script docs, Obsidian metadata, product page, token budget, …), `fix:*` (regenerate ADR index, command docs, script docs, sites tokens, Obsidian).\n+\n+**What you still can't do:** open PRs from the CLI, run CI, deploy the product page, run the security workflows locally.\n+\n+> Project owners adopting the template: see [`docs/verify-gate.md`](docs/verify-gate.md) for the verify contract.\n+\n+---\n+\n+## Tier 3 — Full capacity (CI, automation, product page)\n+\n+You want the whole template firing — CI mirrors local verify, security scans run on every PR, the product page deploys, operational bots can run.",
      "path": "REQUIREMENTS.md",
      "commit_id": "7fac8fc2ab84fd8efe0592de7b7033982ea720e7",
      "original_commit_id": "7fac8fc2ab84fd8efe0592de7b7033982ea720e7",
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
      "body": "**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Describe PR security-scan scope accurately**\n\nThis sentence overstates coverage: after checking `.github/workflows/actionlint.yml` and `.github/workflows/zizmor.yml`, both jobs only run on `pull_request` when files under `.github/workflows/**` or `.github/actions/**` change, so security scans do **not** run on every PR. This can give teams a false sense of protection for non-workflow changes unless the wording clarifies that only some scans run universally (`gitleaks`/`typos`) while others are path-scoped.\n\nUseful? React with 👍 / 👎.",
      "created_at": "2026-05-01T16:14:36Z",
      "updated_at": "2026-05-01T16:14:36Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/150#discussion_r3174015822",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/150",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3174015822"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/150#discussion_r3174015822"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/150"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3174015822/reactions",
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
      "original_position": 78,
      "position": 1,
      "subject_type": "line"
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3174048832",
      "pull_request_review_id": 4212089968,
      "id": 3174048832,
      "node_id": "PRRC_kwDOSNUxQM69MCRA",
      "diff_hunk": "@@ -0,0 +1,158 @@\n+# Requirements\n+\n+What you need to run this template, by capability tier. Pick the smallest tier that covers your use case.\n+\n+The template is a **folder of Markdown conventions**, not a runtime. Most users only need Tier 1. Tier 2 unlocks the local verify gate; Tier 3 unlocks CI, automation, and the public product page.\n+\n+> Quick links: [`README.md`](README.md) · [`AGENTS.md`](AGENTS.md) · [`docs/verify-gate.md`](docs/verify-gate.md) · [`docs/branching.md`](docs/branching.md) · [`docs/worktrees.md`](docs/worktrees.md)\n+\n+---\n+\n+## Tier 0 — Read-only\n+\n+You only want to read the template (browse the workflow, copy patterns, evaluate fit).\n+\n+| Need | Version | Why |\n+|---|---|---|\n+| Web browser **or** Markdown-aware editor | any | Render the docs and templates |\n+| Git *(optional)* | 2.30+ | Clone instead of browsing on github.com |\n+\n+**Install:** nothing. Browse [github.com/Luis85/agentic-workflow](https://github.com/Luis85/agentic-workflow) or `git clone` and open the folder.\n+\n+---\n+\n+## Tier 1 — Minimum (drive the workflow)\n+\n+You want to actually use the workflow — open Claude Code, talk through stages, produce specs and ADRs.\n+\n+| Need | Version | Why |\n+|---|---|---|\n+| **Git** | 2.30+ | Branch-per-concern, worktrees, history (see [`docs/branching.md`](docs/branching.md)) |\n+| **AI coding agent** *(one of)* | latest | Drive stages, run skills, dispatch specialist agents |\n+| &nbsp;&nbsp;• [Claude Code](https://claude.ai/code) — **first-class**, free tier works | — | Skills, slash commands, hooks all natively supported |\n+| &nbsp;&nbsp;• Cursor / Aider / Copilot / Codex / Gemini CLI — supported | — | Read [`AGENTS.md`](AGENTS.md) as root context; slash commands won't auto-run |\n+| Plain-text editor | any | Edit Markdown artifacts |\n+\n+**Install:**\n+\n+```bash\n+git clone https://github.com/Luis85/agentic-workflow.git my-project\n+cd my-project\n+claude   # or your preferred AI tool\n+```\n+\n+**What you get at Tier 1:** every stage (Idea → Retrospective), every track (Discovery, Stock-taking, Sales, Project Manager, Roadmap, Portfolio, Quality Assurance), every artifact template, every ADR. No automated checks.\n+\n+**What you can't do yet:** run `npm run verify` (no local quality gate), regenerate the ADR / command / script-doc indexes, run `doctor` or `self-check`.\n+\n+---\n+\n+## Tier 2 — Recommended (local verify gate + integrity scripts)\n+\n+You want the verify gate, generated-doc repair helpers, and pre-PR integrity checks running on your machine.\n+\n+| Need | Version | Why |\n+|---|---|---|\n+| Everything in Tier 1 | — | — |\n+| **Node.js** | **>= 20** (LTS) | `package.json#engines.node` requires it; `tsx` runtime |\n+| **npm** | bundled with Node | Install dev deps + run scripts |\n+\n+**Install:**\n+\n+```bash\n+npm install\n+npm run doctor    # environment + repo health (read-only)\n+npm run verify    # full pre-PR gate (read-only)\n+```\n+\n+**What you get at Tier 2:** `verify`, `verify:changed`, `verify:json`, `doctor`, `self-check`, `check:*` (frontmatter, links, ADR index, agents, traceability, workflow docs, command docs, script docs, Obsidian metadata, product page, token budget, …), `fix:*` (regenerate ADR index, command docs, script docs, sites tokens, Obsidian).\n+\n+**What you still can't do:** open PRs from the CLI, run CI, deploy the product page, run the security workflows locally.\n+\n+> Project owners adopting the template: see [`docs/verify-gate.md`](docs/verify-gate.md) for the verify contract.\n+\n+---\n+\n+## Tier 3 — Full capacity (CI, automation, product page)\n+\n+You want the whole template firing — CI mirrors local verify on every PR, secret + spell scans run on every PR, workflow-file security scans run when `.github/` changes, the product page deploys, operational bots can run.\n+\n+| Need | Version | Why |\n+|---|---|---|\n+| Everything in Tier 2 | — | — |\n+| **GitHub account** + repo (own or fork) | — | Host the project, run Actions, host Pages |\n+| **GitHub Actions** enabled | — | Verify mirror, security scans, Pages deploy ([`.github/workflows/`](.github/workflows/)) |\n+| **GitHub Pages** enabled (deploy from `sites/`) | — | Public product page (see [`docs/sink.md`](docs/sink.md)) |\n+| **GitHub CLI** (`gh`) | 2.40+ | PR / issue / release automation, project scaffolding (`npm run project:setup:github`), review-loop scripts |\n+\n+**Install:**\n+\n+```bash\n+# GitHub CLI — pick your platform\n+winget install GitHub.cli                # Windows\n+brew install gh                          # macOS\n+sudo apt install gh                      # Debian/Ubuntu (after adding GH apt source)\n+gh auth login\n+```\n+\n+**CI workflows you get for free** (no local install — they run in Actions):\n+\n+| Workflow | Tool | Trigger | Purpose |\n+|---|---|---|---|\n+| [`verify.yml`](.github/workflows/verify.yml) | Node + npm | every PR + push to `main` | Mirrors `npm run verify` |\n+| [`pr-title.yml`](.github/workflows/pr-title.yml) | — | every PR | Enforces Conventional Commits in PR titles |\n+| [`pages.yml`](.github/workflows/pages.yml) | — | push to `main` | Deploys [`sites/`](sites/) to GitHub Pages |\n+| [`gitleaks.yml`](.github/workflows/gitleaks.yml) | gitleaks | every PR + weekly cron | Secret scanning |",
      "path": "REQUIREMENTS.md",
      "commit_id": "19a1b0d16dd2f7129b104cbf419ef8128988151e",
      "original_commit_id": "19a1b0d16dd2f7129b104cbf419ef8128988151e",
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
      "body": "**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Correct incomplete CI trigger descriptions**\n\nThe Trigger column under-documents several workflows compared to their actual `on:` blocks: `gitleaks.yml`, `typos.yml`, `actionlint.yml`, and `zizmor.yml` also run on `push` to `main`, and `pages.yml` also supports `workflow_dispatch`. Because this section presents per-workflow triggers, readers can infer that pushes/manual dispatch are unsupported and misdiagnose why jobs run (or fail) outside PRs.\n\nUseful? React with 👍 / 👎.",
      "created_at": "2026-05-01T16:23:13Z",
      "updated_at": "2026-05-01T16:23:13Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/150#discussion_r3174048832",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/150",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3174048832"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/150#discussion_r3174048832"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/150"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3174048832/reactions",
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
      "original_line": 105,
      "side": "RIGHT",
      "author_association": "NONE",
      "original_position": 105,
      "position": 1,
      "subject_type": "line"
    }
  ]
}
```

</details>
