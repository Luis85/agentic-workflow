---
number: 333
kind: issue
type: issue
type_locked: false
title: "feat: improve publishing and review workflow — local-first, GitHub-compatible issue/PR lifecycle"
aliases:
  - "feat: improve publishing and review workflow — local-first, GitHub-compatible issue/PR lifecycle"
state: open
state_reason: null
url: https://github.com/Luis85/agentic-workflow/issues/333
author: Luis85
labels:
  - enhancement
milestone: null
assignees: []
created_at: 2026-05-07T09:57:11Z
updated_at: 2026-05-07T09:57:11Z
closed_at: null
comments_count: 0
events_count: 1
locked: false
feature_slug: null
stage: null
roadmap_status: planned
draft: null
merged: null
merged_at: null
merge_commit_sha: null
base_ref: null
head_ref: null
review_count: null
review_comments_count: null
commit_count: null
changed_files: null
additions: null
deletions: null
tags:
  - enhancement
  - kind/issue
  - type/issue
  - status/planned
---

# feat: improve publishing and review workflow — local-first, GitHub-compatible issue/PR lifecycle

Source: https://github.com/Luis85/agentic-workflow/issues/333

## Body

## Problem

AI-assisted development produces large volumes of content — code, documentation, specs, ADRs, changelogs — at a pace and scale that quickly outstrips human review capacity. Without a strong, traceable, and seamless publishing workflow, this content either accumulates unreviewed or gets merged without meaningful oversight.

The current process lacks a structured lifecycle that:
- Gates content behind explicit review steps before it becomes canonical
- Traces each piece of content back to a concrete intention (issue → PR → merge)
- Keeps all workflow state as inspectable, diffable markdown files
- Stays compatible with GitHub Flow so contributors familiar with GitHub, Jira, or Azure DevOps immediately recognise the conventions

## Goal

Define and implement a **local-first, GitHub-compatible issue/PR lifecycle** that runs entirely as markdown files with structured frontmatter, mirrors the conventions of GitHub Flow, and enables future sync to hosted tools (GitHub Issues, Jira, ADO) without requiring changes to the artifacts.

## Proposed Workflow

```
New idea / problem arises
        │
        ▼
┌─────────────────────┐
│  Issue created      │  status: open
│  (markdown + FM)    │  → describes what needs doing
└────────┬────────────┘
         │  label: ready
         ▼
┌─────────────────────┐
│  Draft PR(s)        │  status: draft
│  created against    │  → clear solution description
│  the issue          │  → implementation checklist in body
└────────┬────────────┘
         │  content added, checklist ticked
         ▼
┌─────────────────────┐
│  PR marked          │  status: open / ready-for-review
│  ready for review   │
└────────┬────────────┘
         │
         ▼
┌─────────────────────┐
│  Review runs        │  → inline comments, approval/changes-requested
└────────┬────────────┘
         │
    ┌────┴──────────────┐
    ▼                   ▼
 Iterate             Merge / Close
```

## Requirements

### Issues
- Every issue is a markdown file under `issues/<id>-<slug>.md` with YAML frontmatter covering at minimum: `id`, `title`, `status` (`open` | `ready` | `closed`), `labels`, `created_at`, `updated_at`, `assignees`.
- Status `ready` is the gate that permits draft PRs to be opened against an issue.
- Closing an issue records `closed_at` and `closed_reason` (`completed` | `not_planned` | `duplicate`).

### Pull Requests
- Every PR is a markdown file under `pull-requests/<id>-<slug>.md` with YAML frontmatter: `id`, `title`, `status` (`draft` | `open` | `merged` | `closed`), `issue_ref`, `branch`, `created_at`, `updated_at`, `reviewers`, `checklist` summary.
- PR body must contain a **solution description** and an **implementation checklist** (GitHub-flavoured `- [ ]` tasks).
- Status transitions: `draft` → `open` (ready for review) → `merged` | `closed`.
- A draft PR may not transition to `open` unless its linked issue carries `status: ready`.

### Review Comments
- Review passes are recorded as markdown files under `pull-requests/reviews/<pr-id>-<round>.md`.
- Each review file captures: reviewer, verdict (`approved` | `changes-requested` | `commented`), findings list, timestamp.

### Frontmatter Contract
- All frontmatter keys must map 1:1 to GitHub API fields so a future sync script can push/pull without transformation loss.
- Dates use ISO 8601. IDs are integers (matching GitHub issue/PR numbers when synced).

### Tooling
- A `/issue:new` skill (or command) scaffolds a new issue file from a template.
- A `/pr:new` skill scaffolds a new PR file, validates the issue ref exists and carries `status: ready`, and pre-populates the checklist stub.
- A verify-gate check (`npm run verify`) validates frontmatter schema for all files under `issues/` and `pull-requests/`.

### GitHub Compatibility
- Folder structure and frontmatter must round-trip cleanly with the GitHub REST API (`/issues`, `/pulls`, `/reviews` endpoints).
- Labels defined locally must be a subset of labels registerable on GitHub.
- No proprietary extensions that would require transformation before sync.

## Out of Scope (this issue)

- Live sync to GitHub / Jira / ADO (deferred to a follow-up).
- CI/CD automation triggered by PR status changes.
- Automated review bots (covered by `agents/operational/`).

## Acceptance Criteria

- [ ] `issues/` folder with at least one example issue file demonstrating the full status lifecycle.
- [ ] `pull-requests/` folder with at least one example PR file linked to that issue.
- [ ] `templates/issue.md` and `templates/pull-request.md` frontmatter templates.
- [ ] `/issue:new` and `/pr:new` skills scaffold files from those templates.
- [ ] Verify-gate validates frontmatter schema (required fields, allowed enum values).
- [ ] `docs/publishing-workflow.md` documents the lifecycle, status transitions, and GitHub-sync contract.
- [ ] All new markdown artifacts are listed in `docs/sink.md`.
- [ ] ADR recorded if the folder layout or frontmatter schema constitutes an architecturally load-bearing decision.

## References

- [`docs/branching.md`](docs/branching.md) — branch-per-concern rule
- [`docs/verify-gate.md`](docs/verify-gate.md) — existing verify gate
- [`docs/sink.md`](docs/sink.md) — canonical artifact locations
- [`docs/inputs-ingestion.md`](docs/inputs-ingestion.md) — inputs intake convention
- [ADR-0026](docs/adr/0026-freeze-v1-workflow-track-taxonomy.md) — track taxonomy freeze

## Comments
_No comments._

## Issue Events

```json
[
  {
    "id": 25255694026,
    "node_id": "LE_lADOSNUxQM8AAAABBiGpAs8AAAAF4VtOyg",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25255694026",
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
    "created_at": "2026-05-07T09:57:13Z",
    "label": {
      "name": "enhancement",
      "color": "a2eeef"
    },
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/333",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/333/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/333/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/333/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/issues/333",
      "id": 4397836546,
      "node_id": "I_kwDOSNUxQM8AAAABBiGpAg",
      "number": 333,
      "title": "feat: improve publishing and review workflow — local-first, GitHub-compatible issue/PR lifecycle",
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
          "id": 10796282344,
          "node_id": "LA_kwDOSNUxQM8AAAACg4Ix6A",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/enhancement",
          "name": "enhancement",
          "color": "a2eeef",
          "default": true,
          "description": "New feature or request"
        }
      ],
      "state": "open",
      "locked": false,
      "assignees": [],
      "milestone": null,
      "comments": 0,
      "created_at": "2026-05-07T09:57:11Z",
      "updated_at": "2026-05-07T09:57:11Z",
      "closed_at": null,
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "sub_issues_summary": {
        "total": 0,
        "completed": 0,
        "percent_completed": 0
      },
      "issue_dependencies_summary": {
        "blocked_by": 0,
        "total_blocked_by": 0,
        "blocking": 0,
        "total_blocking": 0
      },
      "body": "## Problem\n\nAI-assisted development produces large volumes of content — code, documentation, specs, ADRs, changelogs — at a pace and scale that quickly outstrips human review capacity. Without a strong, traceable, and seamless publishing workflow, this content either accumulates unreviewed or gets merged without meaningful oversight.\n\nThe current process lacks a structured lifecycle that:\n- Gates content behind explicit review steps before it becomes canonical\n- Traces each piece of content back to a concrete intention (issue → PR → merge)\n- Keeps all workflow state as inspectable, diffable markdown files\n- Stays compatible with GitHub Flow so contributors familiar with GitHub, Jira, or Azure DevOps immediately recognise the conventions\n\n## Goal\n\nDefine and implement a **local-first, GitHub-compatible issue/PR lifecycle** that runs entirely as markdown files with structured frontmatter, mirrors the conventions of GitHub Flow, and enables future sync to hosted tools (GitHub Issues, Jira, ADO) without requiring changes to the artifacts.\n\n## Proposed Workflow\n\n```\nNew idea / problem arises\n        │\n        ▼\n┌─────────────────────┐\n│  Issue created      │  status: open\n│  (markdown + FM)    │  → describes what needs doing\n└────────┬────────────┘\n         │  label: ready\n         ▼\n┌─────────────────────┐\n│  Draft PR(s)        │  status: draft\n│  created against    │  → clear solution description\n│  the issue          │  → implementation checklist in body\n└────────┬────────────┘\n         │  content added, checklist ticked\n         ▼\n┌─────────────────────┐\n│  PR marked          │  status: open / ready-for-review\n│  ready for review   │\n└────────┬────────────┘\n         │\n         ▼\n┌─────────────────────┐\n│  Review runs        │  → inline comments, approval/changes-requested\n└────────┬────────────┘\n         │\n    ┌────┴──────────────┐\n    ▼                   ▼\n Iterate             Merge / Close\n```\n\n## Requirements\n\n### Issues\n- Every issue is a markdown file under `issues/<id>-<slug>.md` with YAML frontmatter covering at minimum: `id`, `title`, `status` (`open` | `ready` | `closed`), `labels`, `created_at`, `updated_at`, `assignees`.\n- Status `ready` is the gate that permits draft PRs to be opened against an issue.\n- Closing an issue records `closed_at` and `closed_reason` (`completed` | `not_planned` | `duplicate`).\n\n### Pull Requests\n- Every PR is a markdown file under `pull-requests/<id>-<slug>.md` with YAML frontmatter: `id`, `title`, `status` (`draft` | `open` | `merged` | `closed`), `issue_ref`, `branch`, `created_at`, `updated_at`, `reviewers`, `checklist` summary.\n- PR body must contain a **solution description** and an **implementation checklist** (GitHub-flavoured `- [ ]` tasks).\n- Status transitions: `draft` → `open` (ready for review) → `merged` | `closed`.\n- A draft PR may not transition to `open` unless its linked issue carries `status: ready`.\n\n### Review Comments\n- Review passes are recorded as markdown files under `pull-requests/reviews/<pr-id>-<round>.md`.\n- Each review file captures: reviewer, verdict (`approved` | `changes-requested` | `commented`), findings list, timestamp.\n\n### Frontmatter Contract\n- All frontmatter keys must map 1:1 to GitHub API fields so a future sync script can push/pull without transformation loss.\n- Dates use ISO 8601. IDs are integers (matching GitHub issue/PR numbers when synced).\n\n### Tooling\n- A `/issue:new` skill (or command) scaffolds a new issue file from a template.\n- A `/pr:new` skill scaffolds a new PR file, validates the issue ref exists and carries `status: ready`, and pre-populates the checklist stub.\n- A verify-gate check (`npm run verify`) validates frontmatter schema for all files under `issues/` and `pull-requests/`.\n\n### GitHub Compatibility\n- Folder structure and frontmatter must round-trip cleanly with the GitHub REST API (`/issues`, `/pulls`, `/reviews` endpoints).\n- Labels defined locally must be a subset of labels registerable on GitHub.\n- No proprietary extensions that would require transformation before sync.\n\n## Out of Scope (this issue)\n\n- Live sync to GitHub / Jira / ADO (deferred to a follow-up).\n- CI/CD automation triggered by PR status changes.\n- Automated review bots (covered by `agents/operational/`).\n\n## Acceptance Criteria\n\n- [ ] `issues/` folder with at least one example issue file demonstrating the full status lifecycle.\n- [ ] `pull-requests/` folder with at least one example PR file linked to that issue.\n- [ ] `templates/issue.md` and `templates/pull-request.md` frontmatter templates.\n- [ ] `/issue:new` and `/pr:new` skills scaffold files from those templates.\n- [ ] Verify-gate validates frontmatter schema (required fields, allowed enum values).\n- [ ] `docs/publishing-workflow.md` documents the lifecycle, status transitions, and GitHub-sync contract.\n- [ ] All new markdown artifacts are listed in `docs/sink.md`.\n- [ ] ADR recorded if the folder layout or frontmatter schema constitutes an architecturally load-bearing decision.\n\n## References\n\n- [`docs/branching.md`](docs/branching.md) — branch-per-concern rule\n- [`docs/verify-gate.md`](docs/verify-gate.md) — existing verify gate\n- [`docs/sink.md`](docs/sink.md) — canonical artifact locations\n- [`docs/inputs-ingestion.md`](docs/inputs-ingestion.md) — inputs intake convention\n- [ADR-0026](docs/adr/0026-freeze-v1-workflow-track-taxonomy.md) — track taxonomy freeze\n",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/333/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/333/timeline",
      "performed_via_github_app": {
        "id": 1236702,
        "client_id": "Iv23liqTIFEtdIu6Vn1r",
        "slug": "claude",
        "node_id": "A_kwHOBIuudM4AEt7e",
        "owner": {
          "login": "anthropics",
          "id": 76263028,
          "node_id": "MDEyOk9yZ2FuaXphdGlvbjc2MjYzMDI4",
          "avatar_url": "https://avatars.githubusercontent.com/u/76263028?v=4",
          "gravatar_id": "",
          "url": "https://api.github.com/users/anthropics",
          "html_url": "https://github.com/anthropics",
          "followers_url": "https://api.github.com/users/anthropics/followers",
          "following_url": "https://api.github.com/users/anthropics/following{/other_user}",
          "gists_url": "https://api.github.com/users/anthropics/gists{/gist_id}",
          "starred_url": "https://api.github.com/users/anthropics/starred{/owner}{/repo}",
          "subscriptions_url": "https://api.github.com/users/anthropics/subscriptions",
          "organizations_url": "https://api.github.com/users/anthropics/orgs",
          "repos_url": "https://api.github.com/users/anthropics/repos",
          "events_url": "https://api.github.com/users/anthropics/events{/privacy}",
          "received_events_url": "https://api.github.com/users/anthropics/received_events",
          "type": "Organization",
          "user_view_type": "public",
          "site_admin": false
        },
        "name": "Claude",
        "description": "Run Claude Code from your GitHub Pull Requests and Issues to respond to reviewer feedback, fix CI errors, or modify code, turning it into a virtual teammate that works alongside your development pipelines.\r\n\r\nThis is built on the publicly available Claude Code SDK.",
        "external_url": "https://anthropic.com/claude-code",
        "html_url": "https://github.com/apps/claude",
        "created_at": "2025-04-30T17:54:24Z",
        "updated_at": "2026-04-20T23:41:22Z",
        "permissions": {
          "actions": "read",
          "checks": "write",
          "contents": "write",
          "discussions": "write",
          "issues": "write",
          "metadata": "read",
          "pull_requests": "write",
          "repository_hooks": "write",
          "workflows": "write"
        },
        "events": [
          "check_run",
          "check_suite",
          "commit_comment",
          "discussion",
          "discussion_comment",
          "issues",
          "issue_comment",
          "merge_queue_entry",
          "pull_request",
          "pull_request_review",
          "pull_request_review_comment",
          "push",
          "release",
          "repository_dispatch",
          "sub_issues",
          "workflow_dispatch",
          "workflow_job",
          "workflow_run"
        ]
      },
      "state_reason": null,
      "pinned_comment": null
    },
    "performed_via_github_app": {
      "id": 1236702,
      "client_id": "Iv23liqTIFEtdIu6Vn1r",
      "slug": "claude",
      "node_id": "A_kwHOBIuudM4AEt7e",
      "owner": {
        "login": "anthropics",
        "id": 76263028,
        "node_id": "MDEyOk9yZ2FuaXphdGlvbjc2MjYzMDI4",
        "avatar_url": "https://avatars.githubusercontent.com/u/76263028?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/anthropics",
        "html_url": "https://github.com/anthropics",
        "followers_url": "https://api.github.com/users/anthropics/followers",
        "following_url": "https://api.github.com/users/anthropics/following{/other_user}",
        "gists_url": "https://api.github.com/users/anthropics/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/anthropics/starred{/owner}{/repo}",
        "subscriptions_url": "https://api.github.com/users/anthropics/subscriptions",
        "organizations_url": "https://api.github.com/users/anthropics/orgs",
        "repos_url": "https://api.github.com/users/anthropics/repos",
        "events_url": "https://api.github.com/users/anthropics/events{/privacy}",
        "received_events_url": "https://api.github.com/users/anthropics/received_events",
        "type": "Organization",
        "user_view_type": "public",
        "site_admin": false
      },
      "name": "Claude",
      "description": "Run Claude Code from your GitHub Pull Requests and Issues to respond to reviewer feedback, fix CI errors, or modify code, turning it into a virtual teammate that works alongside your development pipelines.\r\n\r\nThis is built on the publicly available Claude Code SDK.",
      "external_url": "https://anthropic.com/claude-code",
      "html_url": "https://github.com/apps/claude",
      "created_at": "2025-04-30T17:54:24Z",
      "updated_at": "2026-04-20T23:41:22Z",
      "permissions": {
        "actions": "read",
        "checks": "write",
        "contents": "write",
        "discussions": "write",
        "issues": "write",
        "metadata": "read",
        "pull_requests": "write",
        "repository_hooks": "write",
        "workflows": "write"
      },
      "events": [
        "check_run",
        "check_suite",
        "commit_comment",
        "discussion",
        "discussion_comment",
        "issues",
        "issue_comment",
        "merge_queue_entry",
        "pull_request",
        "pull_request_review",
        "pull_request_review_comment",
        "push",
        "release",
        "repository_dispatch",
        "sub_issues",
        "workflow_dispatch",
        "workflow_job",
        "workflow_run"
      ]
    }
  }
]
```

## Raw API Payload

<details>
<summary>JSON snapshot</summary>

```json
{
  "type": "issue",
  "item": {
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/333",
    "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
    "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/333/labels{/name}",
    "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/333/comments",
    "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/333/events",
    "html_url": "https://github.com/Luis85/agentic-workflow/issues/333",
    "id": 4397836546,
    "node_id": "I_kwDOSNUxQM8AAAABBiGpAg",
    "number": 333,
    "title": "feat: improve publishing and review workflow — local-first, GitHub-compatible issue/PR lifecycle",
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
        "id": 10796282344,
        "node_id": "LA_kwDOSNUxQM8AAAACg4Ix6A",
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/enhancement",
        "name": "enhancement",
        "color": "a2eeef",
        "default": true,
        "description": "New feature or request"
      }
    ],
    "state": "open",
    "locked": false,
    "assignees": [],
    "milestone": null,
    "comments": 0,
    "created_at": "2026-05-07T09:57:11Z",
    "updated_at": "2026-05-07T09:57:11Z",
    "closed_at": null,
    "assignee": null,
    "author_association": "OWNER",
    "active_lock_reason": null,
    "sub_issues_summary": {
      "total": 0,
      "completed": 0,
      "percent_completed": 0
    },
    "issue_dependencies_summary": {
      "blocked_by": 0,
      "total_blocked_by": 0,
      "blocking": 0,
      "total_blocking": 0
    },
    "body": "## Problem\n\nAI-assisted development produces large volumes of content — code, documentation, specs, ADRs, changelogs — at a pace and scale that quickly outstrips human review capacity. Without a strong, traceable, and seamless publishing workflow, this content either accumulates unreviewed or gets merged without meaningful oversight.\n\nThe current process lacks a structured lifecycle that:\n- Gates content behind explicit review steps before it becomes canonical\n- Traces each piece of content back to a concrete intention (issue → PR → merge)\n- Keeps all workflow state as inspectable, diffable markdown files\n- Stays compatible with GitHub Flow so contributors familiar with GitHub, Jira, or Azure DevOps immediately recognise the conventions\n\n## Goal\n\nDefine and implement a **local-first, GitHub-compatible issue/PR lifecycle** that runs entirely as markdown files with structured frontmatter, mirrors the conventions of GitHub Flow, and enables future sync to hosted tools (GitHub Issues, Jira, ADO) without requiring changes to the artifacts.\n\n## Proposed Workflow\n\n```\nNew idea / problem arises\n        │\n        ▼\n┌─────────────────────┐\n│  Issue created      │  status: open\n│  (markdown + FM)    │  → describes what needs doing\n└────────┬────────────┘\n         │  label: ready\n         ▼\n┌─────────────────────┐\n│  Draft PR(s)        │  status: draft\n│  created against    │  → clear solution description\n│  the issue          │  → implementation checklist in body\n└────────┬────────────┘\n         │  content added, checklist ticked\n         ▼\n┌─────────────────────┐\n│  PR marked          │  status: open / ready-for-review\n│  ready for review   │\n└────────┬────────────┘\n         │\n         ▼\n┌─────────────────────┐\n│  Review runs        │  → inline comments, approval/changes-requested\n└────────┬────────────┘\n         │\n    ┌────┴──────────────┐\n    ▼                   ▼\n Iterate             Merge / Close\n```\n\n## Requirements\n\n### Issues\n- Every issue is a markdown file under `issues/<id>-<slug>.md` with YAML frontmatter covering at minimum: `id`, `title`, `status` (`open` | `ready` | `closed`), `labels`, `created_at`, `updated_at`, `assignees`.\n- Status `ready` is the gate that permits draft PRs to be opened against an issue.\n- Closing an issue records `closed_at` and `closed_reason` (`completed` | `not_planned` | `duplicate`).\n\n### Pull Requests\n- Every PR is a markdown file under `pull-requests/<id>-<slug>.md` with YAML frontmatter: `id`, `title`, `status` (`draft` | `open` | `merged` | `closed`), `issue_ref`, `branch`, `created_at`, `updated_at`, `reviewers`, `checklist` summary.\n- PR body must contain a **solution description** and an **implementation checklist** (GitHub-flavoured `- [ ]` tasks).\n- Status transitions: `draft` → `open` (ready for review) → `merged` | `closed`.\n- A draft PR may not transition to `open` unless its linked issue carries `status: ready`.\n\n### Review Comments\n- Review passes are recorded as markdown files under `pull-requests/reviews/<pr-id>-<round>.md`.\n- Each review file captures: reviewer, verdict (`approved` | `changes-requested` | `commented`), findings list, timestamp.\n\n### Frontmatter Contract\n- All frontmatter keys must map 1:1 to GitHub API fields so a future sync script can push/pull without transformation loss.\n- Dates use ISO 8601. IDs are integers (matching GitHub issue/PR numbers when synced).\n\n### Tooling\n- A `/issue:new` skill (or command) scaffolds a new issue file from a template.\n- A `/pr:new` skill scaffolds a new PR file, validates the issue ref exists and carries `status: ready`, and pre-populates the checklist stub.\n- A verify-gate check (`npm run verify`) validates frontmatter schema for all files under `issues/` and `pull-requests/`.\n\n### GitHub Compatibility\n- Folder structure and frontmatter must round-trip cleanly with the GitHub REST API (`/issues`, `/pulls`, `/reviews` endpoints).\n- Labels defined locally must be a subset of labels registerable on GitHub.\n- No proprietary extensions that would require transformation before sync.\n\n## Out of Scope (this issue)\n\n- Live sync to GitHub / Jira / ADO (deferred to a follow-up).\n- CI/CD automation triggered by PR status changes.\n- Automated review bots (covered by `agents/operational/`).\n\n## Acceptance Criteria\n\n- [ ] `issues/` folder with at least one example issue file demonstrating the full status lifecycle.\n- [ ] `pull-requests/` folder with at least one example PR file linked to that issue.\n- [ ] `templates/issue.md` and `templates/pull-request.md` frontmatter templates.\n- [ ] `/issue:new` and `/pr:new` skills scaffold files from those templates.\n- [ ] Verify-gate validates frontmatter schema (required fields, allowed enum values).\n- [ ] `docs/publishing-workflow.md` documents the lifecycle, status transitions, and GitHub-sync contract.\n- [ ] All new markdown artifacts are listed in `docs/sink.md`.\n- [ ] ADR recorded if the folder layout or frontmatter schema constitutes an architecturally load-bearing decision.\n\n## References\n\n- [`docs/branching.md`](docs/branching.md) — branch-per-concern rule\n- [`docs/verify-gate.md`](docs/verify-gate.md) — existing verify gate\n- [`docs/sink.md`](docs/sink.md) — canonical artifact locations\n- [`docs/inputs-ingestion.md`](docs/inputs-ingestion.md) — inputs intake convention\n- [ADR-0026](docs/adr/0026-freeze-v1-workflow-track-taxonomy.md) — track taxonomy freeze\n",
    "closed_by": null,
    "reactions": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/333/reactions",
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
    "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/333/timeline",
    "performed_via_github_app": {
      "id": 1236702,
      "client_id": "Iv23liqTIFEtdIu6Vn1r",
      "slug": "claude",
      "node_id": "A_kwHOBIuudM4AEt7e",
      "owner": {
        "login": "anthropics",
        "id": 76263028,
        "node_id": "MDEyOk9yZ2FuaXphdGlvbjc2MjYzMDI4",
        "avatar_url": "https://avatars.githubusercontent.com/u/76263028?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/anthropics",
        "html_url": "https://github.com/anthropics",
        "followers_url": "https://api.github.com/users/anthropics/followers",
        "following_url": "https://api.github.com/users/anthropics/following{/other_user}",
        "gists_url": "https://api.github.com/users/anthropics/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/anthropics/starred{/owner}{/repo}",
        "subscriptions_url": "https://api.github.com/users/anthropics/subscriptions",
        "organizations_url": "https://api.github.com/users/anthropics/orgs",
        "repos_url": "https://api.github.com/users/anthropics/repos",
        "events_url": "https://api.github.com/users/anthropics/events{/privacy}",
        "received_events_url": "https://api.github.com/users/anthropics/received_events",
        "type": "Organization",
        "user_view_type": "public",
        "site_admin": false
      },
      "name": "Claude",
      "description": "Run Claude Code from your GitHub Pull Requests and Issues to respond to reviewer feedback, fix CI errors, or modify code, turning it into a virtual teammate that works alongside your development pipelines.\r\n\r\nThis is built on the publicly available Claude Code SDK.",
      "external_url": "https://anthropic.com/claude-code",
      "html_url": "https://github.com/apps/claude",
      "created_at": "2025-04-30T17:54:24Z",
      "updated_at": "2026-04-20T23:41:22Z",
      "permissions": {
        "actions": "read",
        "checks": "write",
        "contents": "write",
        "discussions": "write",
        "issues": "write",
        "metadata": "read",
        "pull_requests": "write",
        "repository_hooks": "write",
        "workflows": "write"
      },
      "events": [
        "check_run",
        "check_suite",
        "commit_comment",
        "discussion",
        "discussion_comment",
        "issues",
        "issue_comment",
        "merge_queue_entry",
        "pull_request",
        "pull_request_review",
        "pull_request_review_comment",
        "push",
        "release",
        "repository_dispatch",
        "sub_issues",
        "workflow_dispatch",
        "workflow_job",
        "workflow_run"
      ]
    },
    "state_reason": null,
    "pinned_comment": null
  },
  "comments": [],
  "events": [
    {
      "id": 25255694026,
      "node_id": "LE_lADOSNUxQM8AAAABBiGpAs8AAAAF4VtOyg",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25255694026",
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
      "created_at": "2026-05-07T09:57:13Z",
      "label": {
        "name": "enhancement",
        "color": "a2eeef"
      },
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/333",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/333/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/333/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/333/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/issues/333",
        "id": 4397836546,
        "node_id": "I_kwDOSNUxQM8AAAABBiGpAg",
        "number": 333,
        "title": "feat: improve publishing and review workflow — local-first, GitHub-compatible issue/PR lifecycle",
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
            "id": 10796282344,
            "node_id": "LA_kwDOSNUxQM8AAAACg4Ix6A",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/enhancement",
            "name": "enhancement",
            "color": "a2eeef",
            "default": true,
            "description": "New feature or request"
          }
        ],
        "state": "open",
        "locked": false,
        "assignees": [],
        "milestone": null,
        "comments": 0,
        "created_at": "2026-05-07T09:57:11Z",
        "updated_at": "2026-05-07T09:57:11Z",
        "closed_at": null,
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "sub_issues_summary": {
          "total": 0,
          "completed": 0,
          "percent_completed": 0
        },
        "issue_dependencies_summary": {
          "blocked_by": 0,
          "total_blocked_by": 0,
          "blocking": 0,
          "total_blocking": 0
        },
        "body": "## Problem\n\nAI-assisted development produces large volumes of content — code, documentation, specs, ADRs, changelogs — at a pace and scale that quickly outstrips human review capacity. Without a strong, traceable, and seamless publishing workflow, this content either accumulates unreviewed or gets merged without meaningful oversight.\n\nThe current process lacks a structured lifecycle that:\n- Gates content behind explicit review steps before it becomes canonical\n- Traces each piece of content back to a concrete intention (issue → PR → merge)\n- Keeps all workflow state as inspectable, diffable markdown files\n- Stays compatible with GitHub Flow so contributors familiar with GitHub, Jira, or Azure DevOps immediately recognise the conventions\n\n## Goal\n\nDefine and implement a **local-first, GitHub-compatible issue/PR lifecycle** that runs entirely as markdown files with structured frontmatter, mirrors the conventions of GitHub Flow, and enables future sync to hosted tools (GitHub Issues, Jira, ADO) without requiring changes to the artifacts.\n\n## Proposed Workflow\n\n```\nNew idea / problem arises\n        │\n        ▼\n┌─────────────────────┐\n│  Issue created      │  status: open\n│  (markdown + FM)    │  → describes what needs doing\n└────────┬────────────┘\n         │  label: ready\n         ▼\n┌─────────────────────┐\n│  Draft PR(s)        │  status: draft\n│  created against    │  → clear solution description\n│  the issue          │  → implementation checklist in body\n└────────┬────────────┘\n         │  content added, checklist ticked\n         ▼\n┌─────────────────────┐\n│  PR marked          │  status: open / ready-for-review\n│  ready for review   │\n└────────┬────────────┘\n         │\n         ▼\n┌─────────────────────┐\n│  Review runs        │  → inline comments, approval/changes-requested\n└────────┬────────────┘\n         │\n    ┌────┴──────────────┐\n    ▼                   ▼\n Iterate             Merge / Close\n```\n\n## Requirements\n\n### Issues\n- Every issue is a markdown file under `issues/<id>-<slug>.md` with YAML frontmatter covering at minimum: `id`, `title`, `status` (`open` | `ready` | `closed`), `labels`, `created_at`, `updated_at`, `assignees`.\n- Status `ready` is the gate that permits draft PRs to be opened against an issue.\n- Closing an issue records `closed_at` and `closed_reason` (`completed` | `not_planned` | `duplicate`).\n\n### Pull Requests\n- Every PR is a markdown file under `pull-requests/<id>-<slug>.md` with YAML frontmatter: `id`, `title`, `status` (`draft` | `open` | `merged` | `closed`), `issue_ref`, `branch`, `created_at`, `updated_at`, `reviewers`, `checklist` summary.\n- PR body must contain a **solution description** and an **implementation checklist** (GitHub-flavoured `- [ ]` tasks).\n- Status transitions: `draft` → `open` (ready for review) → `merged` | `closed`.\n- A draft PR may not transition to `open` unless its linked issue carries `status: ready`.\n\n### Review Comments\n- Review passes are recorded as markdown files under `pull-requests/reviews/<pr-id>-<round>.md`.\n- Each review file captures: reviewer, verdict (`approved` | `changes-requested` | `commented`), findings list, timestamp.\n\n### Frontmatter Contract\n- All frontmatter keys must map 1:1 to GitHub API fields so a future sync script can push/pull without transformation loss.\n- Dates use ISO 8601. IDs are integers (matching GitHub issue/PR numbers when synced).\n\n### Tooling\n- A `/issue:new` skill (or command) scaffolds a new issue file from a template.\n- A `/pr:new` skill scaffolds a new PR file, validates the issue ref exists and carries `status: ready`, and pre-populates the checklist stub.\n- A verify-gate check (`npm run verify`) validates frontmatter schema for all files under `issues/` and `pull-requests/`.\n\n### GitHub Compatibility\n- Folder structure and frontmatter must round-trip cleanly with the GitHub REST API (`/issues`, `/pulls`, `/reviews` endpoints).\n- Labels defined locally must be a subset of labels registerable on GitHub.\n- No proprietary extensions that would require transformation before sync.\n\n## Out of Scope (this issue)\n\n- Live sync to GitHub / Jira / ADO (deferred to a follow-up).\n- CI/CD automation triggered by PR status changes.\n- Automated review bots (covered by `agents/operational/`).\n\n## Acceptance Criteria\n\n- [ ] `issues/` folder with at least one example issue file demonstrating the full status lifecycle.\n- [ ] `pull-requests/` folder with at least one example PR file linked to that issue.\n- [ ] `templates/issue.md` and `templates/pull-request.md` frontmatter templates.\n- [ ] `/issue:new` and `/pr:new` skills scaffold files from those templates.\n- [ ] Verify-gate validates frontmatter schema (required fields, allowed enum values).\n- [ ] `docs/publishing-workflow.md` documents the lifecycle, status transitions, and GitHub-sync contract.\n- [ ] All new markdown artifacts are listed in `docs/sink.md`.\n- [ ] ADR recorded if the folder layout or frontmatter schema constitutes an architecturally load-bearing decision.\n\n## References\n\n- [`docs/branching.md`](docs/branching.md) — branch-per-concern rule\n- [`docs/verify-gate.md`](docs/verify-gate.md) — existing verify gate\n- [`docs/sink.md`](docs/sink.md) — canonical artifact locations\n- [`docs/inputs-ingestion.md`](docs/inputs-ingestion.md) — inputs intake convention\n- [ADR-0026](docs/adr/0026-freeze-v1-workflow-track-taxonomy.md) — track taxonomy freeze\n",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/333/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/333/timeline",
        "performed_via_github_app": {
          "id": 1236702,
          "client_id": "Iv23liqTIFEtdIu6Vn1r",
          "slug": "claude",
          "node_id": "A_kwHOBIuudM4AEt7e",
          "owner": {
            "login": "anthropics",
            "id": 76263028,
            "node_id": "MDEyOk9yZ2FuaXphdGlvbjc2MjYzMDI4",
            "avatar_url": "https://avatars.githubusercontent.com/u/76263028?v=4",
            "gravatar_id": "",
            "url": "https://api.github.com/users/anthropics",
            "html_url": "https://github.com/anthropics",
            "followers_url": "https://api.github.com/users/anthropics/followers",
            "following_url": "https://api.github.com/users/anthropics/following{/other_user}",
            "gists_url": "https://api.github.com/users/anthropics/gists{/gist_id}",
            "starred_url": "https://api.github.com/users/anthropics/starred{/owner}{/repo}",
            "subscriptions_url": "https://api.github.com/users/anthropics/subscriptions",
            "organizations_url": "https://api.github.com/users/anthropics/orgs",
            "repos_url": "https://api.github.com/users/anthropics/repos",
            "events_url": "https://api.github.com/users/anthropics/events{/privacy}",
            "received_events_url": "https://api.github.com/users/anthropics/received_events",
            "type": "Organization",
            "user_view_type": "public",
            "site_admin": false
          },
          "name": "Claude",
          "description": "Run Claude Code from your GitHub Pull Requests and Issues to respond to reviewer feedback, fix CI errors, or modify code, turning it into a virtual teammate that works alongside your development pipelines.\r\n\r\nThis is built on the publicly available Claude Code SDK.",
          "external_url": "https://anthropic.com/claude-code",
          "html_url": "https://github.com/apps/claude",
          "created_at": "2025-04-30T17:54:24Z",
          "updated_at": "2026-04-20T23:41:22Z",
          "permissions": {
            "actions": "read",
            "checks": "write",
            "contents": "write",
            "discussions": "write",
            "issues": "write",
            "metadata": "read",
            "pull_requests": "write",
            "repository_hooks": "write",
            "workflows": "write"
          },
          "events": [
            "check_run",
            "check_suite",
            "commit_comment",
            "discussion",
            "discussion_comment",
            "issues",
            "issue_comment",
            "merge_queue_entry",
            "pull_request",
            "pull_request_review",
            "pull_request_review_comment",
            "push",
            "release",
            "repository_dispatch",
            "sub_issues",
            "workflow_dispatch",
            "workflow_job",
            "workflow_run"
          ]
        },
        "state_reason": null,
        "pinned_comment": null
      },
      "performed_via_github_app": {
        "id": 1236702,
        "client_id": "Iv23liqTIFEtdIu6Vn1r",
        "slug": "claude",
        "node_id": "A_kwHOBIuudM4AEt7e",
        "owner": {
          "login": "anthropics",
          "id": 76263028,
          "node_id": "MDEyOk9yZ2FuaXphdGlvbjc2MjYzMDI4",
          "avatar_url": "https://avatars.githubusercontent.com/u/76263028?v=4",
          "gravatar_id": "",
          "url": "https://api.github.com/users/anthropics",
          "html_url": "https://github.com/anthropics",
          "followers_url": "https://api.github.com/users/anthropics/followers",
          "following_url": "https://api.github.com/users/anthropics/following{/other_user}",
          "gists_url": "https://api.github.com/users/anthropics/gists{/gist_id}",
          "starred_url": "https://api.github.com/users/anthropics/starred{/owner}{/repo}",
          "subscriptions_url": "https://api.github.com/users/anthropics/subscriptions",
          "organizations_url": "https://api.github.com/users/anthropics/orgs",
          "repos_url": "https://api.github.com/users/anthropics/repos",
          "events_url": "https://api.github.com/users/anthropics/events{/privacy}",
          "received_events_url": "https://api.github.com/users/anthropics/received_events",
          "type": "Organization",
          "user_view_type": "public",
          "site_admin": false
        },
        "name": "Claude",
        "description": "Run Claude Code from your GitHub Pull Requests and Issues to respond to reviewer feedback, fix CI errors, or modify code, turning it into a virtual teammate that works alongside your development pipelines.\r\n\r\nThis is built on the publicly available Claude Code SDK.",
        "external_url": "https://anthropic.com/claude-code",
        "html_url": "https://github.com/apps/claude",
        "created_at": "2025-04-30T17:54:24Z",
        "updated_at": "2026-04-20T23:41:22Z",
        "permissions": {
          "actions": "read",
          "checks": "write",
          "contents": "write",
          "discussions": "write",
          "issues": "write",
          "metadata": "read",
          "pull_requests": "write",
          "repository_hooks": "write",
          "workflows": "write"
        },
        "events": [
          "check_run",
          "check_suite",
          "commit_comment",
          "discussion",
          "discussion_comment",
          "issues",
          "issue_comment",
          "merge_queue_entry",
          "pull_request",
          "pull_request_review",
          "pull_request_review_comment",
          "push",
          "release",
          "repository_dispatch",
          "sub_issues",
          "workflow_dispatch",
          "workflow_job",
          "workflow_run"
        ]
      }
    }
  ]
}
```

</details>
