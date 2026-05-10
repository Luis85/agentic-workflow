---
number: 293
kind: issue
type: issue
type_locked: false
title: "Project review 2026-05: repository health, risks, and improvement backlog"
aliases:
  - "Project review 2026-05: repository health, risks, and improvement backlog"
state: closed
state_reason: completed
url: https://github.com/Luis85/agentic-workflow/issues/293
author: Luis85
labels:
  - area:scripts
  - P2
  - area:docs
  - roadmap:quality-debt-cleanup
milestone: null
assignees: []
created_at: 2026-05-03T22:48:31Z
updated_at: 2026-05-07T20:46:04Z
closed_at: 2026-05-07T20:46:04Z
comments_count: 2
events_count: 5
locked: false
feature_slug: null
stage: null
roadmap_status: cancelled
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
  - area:scripts
  - P2
  - area:docs
  - roadmap:quality-debt-cleanup
  - kind/issue
  - type/issue
  - status/cancelled
---

# Project review 2026-05: repository health, risks, and improvement backlog

Source: https://github.com/Luis85/agentic-workflow/issues/293

## Body

## Project review

Scope: repository-wide review of `agentic-workflow` / Specorator as of 2026-05-04, covering governance, workflow state, git/GitHub history, CI/security posture, docs, release process, agentic controls, product positioning, and external benchmarks.

The durable review artifact shipped in PR #294. This umbrella issue is resolved by splitting the remaining improvement backlog into focused follow-up issues and mapping already-addressed items to their existing owners.

## Resolution index

- Durable project review artifact: PR #294 (merged).
- Verify pass-after-fail investigation: #338.
- WIP/blocker burn-down and clean quality baseline: #292.
- Repository settings evidence / `check-rbac` checklist: #339.
- Release provenance posture: #345.
- Shape B release flow clarification: PR #291 (merged 2026-05-04).
- Proposed ADR status sweep: #340.
- `parseSimpleYaml` / parser boundary hardening: #209.
- First-time adopter documentation walkthrough: #341.
- Agentic control-plane threat model: #342.
- Operational bot dry-run and drift checks: #343.
- Issue mirror sync/drift evidence for project reviews: #344.
- SBOM posture: #346.
- Specorator product ladder: #347.
- Proof-shaped promotion assets: #348.
- Runtime and plugin packaging boundaries: #349, with related implementation planning in #316 and #317.

## Verification

No repository files were changed for this resolution step. GitHub issue management performed:

- Confirmed PR #294 is merged.
- Confirmed #291 already resolved the Shape B release-flow item.
- Reused existing issues where the review backlog already had an owner.
- Created child issues #338-#349 for the remaining actionable proposals.

Closed as completed on 2026-05-07.

## Comments

### Comment 4367418420

- Author: Luis85
- Created: 2026-05-03T23:15:11Z
- Updated: 2026-05-03T23:15:11Z
- URL: https://github.com/Luis85/agentic-workflow/issues/293#issuecomment-4367418420

**Shape B release flow clarified — PR #291 (merged 2026-05-04)**

The improvement proposal "Clarify Shape B release flow" is now addressed. PR #291 shipped the full Shape B branching adoption, which includes:

- `docs/branching.md` §"Release path under Shape B" — `develop → main` promotion PR as the release path; `chore/promote-demo` PR for Pages-source promotion; no dedicated `release/vX.Y.Z` branch under Shape B.
- `docs/branching.md` §"Required ruleset for `develop`, `main`, `demo`" — ruleset coverage and bypass-list documented.
- Shape A `release/` callout retained as a historical note for adopters.

The remote ops (ruleset PATCH, default-branch flip to `develop`, Pages env allow-list, branch seeding) are also complete and verified. This proposal can be struck from the improvement list or marked resolved.

### Comment 4367494114

- Author: Luis85
- Created: 2026-05-03T23:56:57Z
- Updated: 2026-05-03T23:56:57Z
- URL: https://github.com/Luis85/agentic-workflow/issues/293#issuecomment-4367494114

**Status update (2026-05-04):** PR #294 (docs(quality): add 2026-05 project review) merged on 2026-05-03. The project review artifact shipped. This issue now tracks the improvement backlog only. Individual improvement proposals can be filed as separate issues against the items listed above.

## Issue Events

```json
[
  {
    "id": 25279400525,
    "node_id": "CE_lADOSNUxQM8AAAABBKm1P88AAAAF4sUKTQ",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25279400525",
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
    "created_at": "2026-05-07T20:46:04Z",
    "state_reason": null,
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/293",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/293/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/293/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/293/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/issues/293",
      "id": 4373198143,
      "node_id": "I_kwDOSNUxQM8AAAABBKm1Pw",
      "number": 293,
      "title": "Project review 2026-05: repository health, risks, and improvement backlog",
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
          "id": 10815538356,
          "node_id": "LA_kwDOSNUxQM8AAAAChKgEtA",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/area:scripts",
          "name": "area:scripts",
          "color": "5319e7",
          "default": false,
          "description": "Script tooling and verification"
        },
        {
          "id": 10845759289,
          "node_id": "LA_kwDOSNUxQM8AAAAChnUnOQ",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/P2",
          "name": "P2",
          "color": "d93f0b",
          "default": false,
          "description": "High / next-up, important but not blocking"
        },
        {
          "id": 10855322727,
          "node_id": "LA_kwDOSNUxQM8AAAAChwcUZw",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/area:docs",
          "name": "area:docs",
          "color": "ededed",
          "default": false,
          "description": null
        },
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
      "comments": 2,
      "created_at": "2026-05-03T22:48:31Z",
      "updated_at": "2026-05-07T20:46:04Z",
      "closed_at": "2026-05-07T20:46:04Z",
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
      "body": "## Project review\n\nScope: repository-wide review of `agentic-workflow` / Specorator as of 2026-05-04, covering governance, workflow state, git/GitHub history, CI/security posture, docs, release process, agentic controls, product positioning, and external benchmarks.\n\nThe durable review artifact shipped in PR #294. This umbrella issue is resolved by splitting the remaining improvement backlog into focused follow-up issues and mapping already-addressed items to their existing owners.\n\n## Resolution index\n\n- Durable project review artifact: PR #294 (merged).\n- Verify pass-after-fail investigation: #338.\n- WIP/blocker burn-down and clean quality baseline: #292.\n- Repository settings evidence / `check-rbac` checklist: #339.\n- Release provenance posture: #345.\n- Shape B release flow clarification: PR #291 (merged 2026-05-04).\n- Proposed ADR status sweep: #340.\n- `parseSimpleYaml` / parser boundary hardening: #209.\n- First-time adopter documentation walkthrough: #341.\n- Agentic control-plane threat model: #342.\n- Operational bot dry-run and drift checks: #343.\n- Issue mirror sync/drift evidence for project reviews: #344.\n- SBOM posture: #346.\n- Specorator product ladder: #347.\n- Proof-shaped promotion assets: #348.\n- Runtime and plugin packaging boundaries: #349, with related implementation planning in #316 and #317.\n\n## Verification\n\nNo repository files were changed for this resolution step. GitHub issue management performed:\n\n- Confirmed PR #294 is merged.\n- Confirmed #291 already resolved the Shape B release-flow item.\n- Reused existing issues where the review backlog already had an owner.\n- Created child issues #338-#349 for the remaining actionable proposals.\n\nClosed as completed on 2026-05-07.",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/293/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/293/timeline",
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
      },
      "state_reason": "completed",
      "pinned_comment": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25189828667,
    "node_id": "LE_lADOSNUxQM8AAAABBKm1P88AAAAF3W5IOw",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25189828667",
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
    "created_at": "2026-05-05T18:49:04Z",
    "label": {
      "name": "roadmap:quality-debt-cleanup",
      "color": "22d3ee"
    },
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/293",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/293/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/293/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/293/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/issues/293",
      "id": 4373198143,
      "node_id": "I_kwDOSNUxQM8AAAABBKm1Pw",
      "number": 293,
      "title": "Project review 2026-05: repository health, risks, and improvement backlog",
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
          "id": 10815538356,
          "node_id": "LA_kwDOSNUxQM8AAAAChKgEtA",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/area:scripts",
          "name": "area:scripts",
          "color": "5319e7",
          "default": false,
          "description": "Script tooling and verification"
        },
        {
          "id": 10845759289,
          "node_id": "LA_kwDOSNUxQM8AAAAChnUnOQ",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/P2",
          "name": "P2",
          "color": "d93f0b",
          "default": false,
          "description": "High / next-up, important but not blocking"
        },
        {
          "id": 10855322727,
          "node_id": "LA_kwDOSNUxQM8AAAAChwcUZw",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/area:docs",
          "name": "area:docs",
          "color": "ededed",
          "default": false,
          "description": null
        },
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
      "comments": 2,
      "created_at": "2026-05-03T22:48:31Z",
      "updated_at": "2026-05-07T20:46:04Z",
      "closed_at": "2026-05-07T20:46:04Z",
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
      "body": "## Project review\n\nScope: repository-wide review of `agentic-workflow` / Specorator as of 2026-05-04, covering governance, workflow state, git/GitHub history, CI/security posture, docs, release process, agentic controls, product positioning, and external benchmarks.\n\nThe durable review artifact shipped in PR #294. This umbrella issue is resolved by splitting the remaining improvement backlog into focused follow-up issues and mapping already-addressed items to their existing owners.\n\n## Resolution index\n\n- Durable project review artifact: PR #294 (merged).\n- Verify pass-after-fail investigation: #338.\n- WIP/blocker burn-down and clean quality baseline: #292.\n- Repository settings evidence / `check-rbac` checklist: #339.\n- Release provenance posture: #345.\n- Shape B release flow clarification: PR #291 (merged 2026-05-04).\n- Proposed ADR status sweep: #340.\n- `parseSimpleYaml` / parser boundary hardening: #209.\n- First-time adopter documentation walkthrough: #341.\n- Agentic control-plane threat model: #342.\n- Operational bot dry-run and drift checks: #343.\n- Issue mirror sync/drift evidence for project reviews: #344.\n- SBOM posture: #346.\n- Specorator product ladder: #347.\n- Proof-shaped promotion assets: #348.\n- Runtime and plugin packaging boundaries: #349, with related implementation planning in #316 and #317.\n\n## Verification\n\nNo repository files were changed for this resolution step. GitHub issue management performed:\n\n- Confirmed PR #294 is merged.\n- Confirmed #291 already resolved the Shape B release-flow item.\n- Reused existing issues where the review backlog already had an owner.\n- Created child issues #338-#349 for the remaining actionable proposals.\n\nClosed as completed on 2026-05-07.",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/293/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/293/timeline",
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
      },
      "state_reason": "completed",
      "pinned_comment": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25113631730,
    "node_id": "LE_lADOSNUxQM8AAAABBKm1P88AAAAF2OOb8g",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25113631730",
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
    "created_at": "2026-05-03T22:48:33Z",
    "label": {
      "name": "area:docs",
      "color": "ededed"
    },
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/293",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/293/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/293/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/293/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/issues/293",
      "id": 4373198143,
      "node_id": "I_kwDOSNUxQM8AAAABBKm1Pw",
      "number": 293,
      "title": "Project review 2026-05: repository health, risks, and improvement backlog",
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
          "id": 10815538356,
          "node_id": "LA_kwDOSNUxQM8AAAAChKgEtA",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/area:scripts",
          "name": "area:scripts",
          "color": "5319e7",
          "default": false,
          "description": "Script tooling and verification"
        },
        {
          "id": 10845759289,
          "node_id": "LA_kwDOSNUxQM8AAAAChnUnOQ",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/P2",
          "name": "P2",
          "color": "d93f0b",
          "default": false,
          "description": "High / next-up, important but not blocking"
        },
        {
          "id": 10855322727,
          "node_id": "LA_kwDOSNUxQM8AAAAChwcUZw",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/area:docs",
          "name": "area:docs",
          "color": "ededed",
          "default": false,
          "description": null
        },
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
      "comments": 2,
      "created_at": "2026-05-03T22:48:31Z",
      "updated_at": "2026-05-07T20:46:04Z",
      "closed_at": "2026-05-07T20:46:04Z",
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
      "body": "## Project review\n\nScope: repository-wide review of `agentic-workflow` / Specorator as of 2026-05-04, covering governance, workflow state, git/GitHub history, CI/security posture, docs, release process, agentic controls, product positioning, and external benchmarks.\n\nThe durable review artifact shipped in PR #294. This umbrella issue is resolved by splitting the remaining improvement backlog into focused follow-up issues and mapping already-addressed items to their existing owners.\n\n## Resolution index\n\n- Durable project review artifact: PR #294 (merged).\n- Verify pass-after-fail investigation: #338.\n- WIP/blocker burn-down and clean quality baseline: #292.\n- Repository settings evidence / `check-rbac` checklist: #339.\n- Release provenance posture: #345.\n- Shape B release flow clarification: PR #291 (merged 2026-05-04).\n- Proposed ADR status sweep: #340.\n- `parseSimpleYaml` / parser boundary hardening: #209.\n- First-time adopter documentation walkthrough: #341.\n- Agentic control-plane threat model: #342.\n- Operational bot dry-run and drift checks: #343.\n- Issue mirror sync/drift evidence for project reviews: #344.\n- SBOM posture: #346.\n- Specorator product ladder: #347.\n- Proof-shaped promotion assets: #348.\n- Runtime and plugin packaging boundaries: #349, with related implementation planning in #316 and #317.\n\n## Verification\n\nNo repository files were changed for this resolution step. GitHub issue management performed:\n\n- Confirmed PR #294 is merged.\n- Confirmed #291 already resolved the Shape B release-flow item.\n- Reused existing issues where the review backlog already had an owner.\n- Created child issues #338-#349 for the remaining actionable proposals.\n\nClosed as completed on 2026-05-07.",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/293/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/293/timeline",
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
      },
      "state_reason": "completed",
      "pinned_comment": null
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
  },
  {
    "id": 25113631712,
    "node_id": "LE_lADOSNUxQM8AAAABBKm1P88AAAAF2OOb4A",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25113631712",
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
    "created_at": "2026-05-03T22:48:33Z",
    "label": {
      "name": "P2",
      "color": "d93f0b"
    },
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/293",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/293/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/293/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/293/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/issues/293",
      "id": 4373198143,
      "node_id": "I_kwDOSNUxQM8AAAABBKm1Pw",
      "number": 293,
      "title": "Project review 2026-05: repository health, risks, and improvement backlog",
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
          "id": 10815538356,
          "node_id": "LA_kwDOSNUxQM8AAAAChKgEtA",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/area:scripts",
          "name": "area:scripts",
          "color": "5319e7",
          "default": false,
          "description": "Script tooling and verification"
        },
        {
          "id": 10845759289,
          "node_id": "LA_kwDOSNUxQM8AAAAChnUnOQ",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/P2",
          "name": "P2",
          "color": "d93f0b",
          "default": false,
          "description": "High / next-up, important but not blocking"
        },
        {
          "id": 10855322727,
          "node_id": "LA_kwDOSNUxQM8AAAAChwcUZw",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/area:docs",
          "name": "area:docs",
          "color": "ededed",
          "default": false,
          "description": null
        },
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
      "comments": 2,
      "created_at": "2026-05-03T22:48:31Z",
      "updated_at": "2026-05-07T20:46:04Z",
      "closed_at": "2026-05-07T20:46:04Z",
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
      "body": "## Project review\n\nScope: repository-wide review of `agentic-workflow` / Specorator as of 2026-05-04, covering governance, workflow state, git/GitHub history, CI/security posture, docs, release process, agentic controls, product positioning, and external benchmarks.\n\nThe durable review artifact shipped in PR #294. This umbrella issue is resolved by splitting the remaining improvement backlog into focused follow-up issues and mapping already-addressed items to their existing owners.\n\n## Resolution index\n\n- Durable project review artifact: PR #294 (merged).\n- Verify pass-after-fail investigation: #338.\n- WIP/blocker burn-down and clean quality baseline: #292.\n- Repository settings evidence / `check-rbac` checklist: #339.\n- Release provenance posture: #345.\n- Shape B release flow clarification: PR #291 (merged 2026-05-04).\n- Proposed ADR status sweep: #340.\n- `parseSimpleYaml` / parser boundary hardening: #209.\n- First-time adopter documentation walkthrough: #341.\n- Agentic control-plane threat model: #342.\n- Operational bot dry-run and drift checks: #343.\n- Issue mirror sync/drift evidence for project reviews: #344.\n- SBOM posture: #346.\n- Specorator product ladder: #347.\n- Proof-shaped promotion assets: #348.\n- Runtime and plugin packaging boundaries: #349, with related implementation planning in #316 and #317.\n\n## Verification\n\nNo repository files were changed for this resolution step. GitHub issue management performed:\n\n- Confirmed PR #294 is merged.\n- Confirmed #291 already resolved the Shape B release-flow item.\n- Reused existing issues where the review backlog already had an owner.\n- Created child issues #338-#349 for the remaining actionable proposals.\n\nClosed as completed on 2026-05-07.",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/293/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/293/timeline",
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
      },
      "state_reason": "completed",
      "pinned_comment": null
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
  },
  {
    "id": 25113631688,
    "node_id": "LE_lADOSNUxQM8AAAABBKm1P88AAAAF2OObyA",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25113631688",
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
    "created_at": "2026-05-03T22:48:33Z",
    "label": {
      "name": "area:scripts",
      "color": "5319e7"
    },
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/293",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/293/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/293/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/293/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/issues/293",
      "id": 4373198143,
      "node_id": "I_kwDOSNUxQM8AAAABBKm1Pw",
      "number": 293,
      "title": "Project review 2026-05: repository health, risks, and improvement backlog",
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
          "id": 10815538356,
          "node_id": "LA_kwDOSNUxQM8AAAAChKgEtA",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/area:scripts",
          "name": "area:scripts",
          "color": "5319e7",
          "default": false,
          "description": "Script tooling and verification"
        },
        {
          "id": 10845759289,
          "node_id": "LA_kwDOSNUxQM8AAAAChnUnOQ",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/P2",
          "name": "P2",
          "color": "d93f0b",
          "default": false,
          "description": "High / next-up, important but not blocking"
        },
        {
          "id": 10855322727,
          "node_id": "LA_kwDOSNUxQM8AAAAChwcUZw",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/area:docs",
          "name": "area:docs",
          "color": "ededed",
          "default": false,
          "description": null
        },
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
      "comments": 2,
      "created_at": "2026-05-03T22:48:31Z",
      "updated_at": "2026-05-07T20:46:04Z",
      "closed_at": "2026-05-07T20:46:04Z",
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
      "body": "## Project review\n\nScope: repository-wide review of `agentic-workflow` / Specorator as of 2026-05-04, covering governance, workflow state, git/GitHub history, CI/security posture, docs, release process, agentic controls, product positioning, and external benchmarks.\n\nThe durable review artifact shipped in PR #294. This umbrella issue is resolved by splitting the remaining improvement backlog into focused follow-up issues and mapping already-addressed items to their existing owners.\n\n## Resolution index\n\n- Durable project review artifact: PR #294 (merged).\n- Verify pass-after-fail investigation: #338.\n- WIP/blocker burn-down and clean quality baseline: #292.\n- Repository settings evidence / `check-rbac` checklist: #339.\n- Release provenance posture: #345.\n- Shape B release flow clarification: PR #291 (merged 2026-05-04).\n- Proposed ADR status sweep: #340.\n- `parseSimpleYaml` / parser boundary hardening: #209.\n- First-time adopter documentation walkthrough: #341.\n- Agentic control-plane threat model: #342.\n- Operational bot dry-run and drift checks: #343.\n- Issue mirror sync/drift evidence for project reviews: #344.\n- SBOM posture: #346.\n- Specorator product ladder: #347.\n- Proof-shaped promotion assets: #348.\n- Runtime and plugin packaging boundaries: #349, with related implementation planning in #316 and #317.\n\n## Verification\n\nNo repository files were changed for this resolution step. GitHub issue management performed:\n\n- Confirmed PR #294 is merged.\n- Confirmed #291 already resolved the Shape B release-flow item.\n- Reused existing issues where the review backlog already had an owner.\n- Created child issues #338-#349 for the remaining actionable proposals.\n\nClosed as completed on 2026-05-07.",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/293/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/293/timeline",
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
      },
      "state_reason": "completed",
      "pinned_comment": null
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
]
```

## Raw API Payload

<details>
<summary>JSON snapshot</summary>

```json
{
  "type": "issue",
  "item": {
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/293",
    "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
    "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/293/labels{/name}",
    "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/293/comments",
    "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/293/events",
    "html_url": "https://github.com/Luis85/agentic-workflow/issues/293",
    "id": 4373198143,
    "node_id": "I_kwDOSNUxQM8AAAABBKm1Pw",
    "number": 293,
    "title": "Project review 2026-05: repository health, risks, and improvement backlog",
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
        "id": 10815538356,
        "node_id": "LA_kwDOSNUxQM8AAAAChKgEtA",
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/area:scripts",
        "name": "area:scripts",
        "color": "5319e7",
        "default": false,
        "description": "Script tooling and verification"
      },
      {
        "id": 10845759289,
        "node_id": "LA_kwDOSNUxQM8AAAAChnUnOQ",
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/P2",
        "name": "P2",
        "color": "d93f0b",
        "default": false,
        "description": "High / next-up, important but not blocking"
      },
      {
        "id": 10855322727,
        "node_id": "LA_kwDOSNUxQM8AAAAChwcUZw",
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/area:docs",
        "name": "area:docs",
        "color": "ededed",
        "default": false,
        "description": null
      },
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
    "comments": 2,
    "created_at": "2026-05-03T22:48:31Z",
    "updated_at": "2026-05-07T20:46:04Z",
    "closed_at": "2026-05-07T20:46:04Z",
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
    "body": "## Project review\n\nScope: repository-wide review of `agentic-workflow` / Specorator as of 2026-05-04, covering governance, workflow state, git/GitHub history, CI/security posture, docs, release process, agentic controls, product positioning, and external benchmarks.\n\nThe durable review artifact shipped in PR #294. This umbrella issue is resolved by splitting the remaining improvement backlog into focused follow-up issues and mapping already-addressed items to their existing owners.\n\n## Resolution index\n\n- Durable project review artifact: PR #294 (merged).\n- Verify pass-after-fail investigation: #338.\n- WIP/blocker burn-down and clean quality baseline: #292.\n- Repository settings evidence / `check-rbac` checklist: #339.\n- Release provenance posture: #345.\n- Shape B release flow clarification: PR #291 (merged 2026-05-04).\n- Proposed ADR status sweep: #340.\n- `parseSimpleYaml` / parser boundary hardening: #209.\n- First-time adopter documentation walkthrough: #341.\n- Agentic control-plane threat model: #342.\n- Operational bot dry-run and drift checks: #343.\n- Issue mirror sync/drift evidence for project reviews: #344.\n- SBOM posture: #346.\n- Specorator product ladder: #347.\n- Proof-shaped promotion assets: #348.\n- Runtime and plugin packaging boundaries: #349, with related implementation planning in #316 and #317.\n\n## Verification\n\nNo repository files were changed for this resolution step. GitHub issue management performed:\n\n- Confirmed PR #294 is merged.\n- Confirmed #291 already resolved the Shape B release-flow item.\n- Reused existing issues where the review backlog already had an owner.\n- Created child issues #338-#349 for the remaining actionable proposals.\n\nClosed as completed on 2026-05-07.",
    "closed_by": {
      "login": "Luis85",
      "id": 3923861,
      "node_id": "MDQ6VXNlcjM5MjM4NjE=",
      "avatar_url": "https://avatars.githubusercontent.com/u/3923861?v=4",
      "gravatar_id": "",
      "url": "https://api.github.com/users/Luis85",
      "html_url": "https://github.com/Luis85",
      "followers_url": "https://api.github.com/users/Luis85/followers",
      "following_url": "https://api.github.com/users/Luis85/following{/other_user}",
      "gists_url": "https://api.github.com/users/Luis85/gists{/gist_id}",
      "starred_url": "https://api.github.com/users/Luis85/starred{/owner}{/repo}",
      "subscriptions_url": "https://api.github.com/users/Luis85/subscriptions",
      "organizations_url": "https://api.github.com/users/Luis85/orgs",
      "repos_url": "https://api.github.com/users/Luis85/repos",
      "events_url": "https://api.github.com/users/Luis85/events{/privacy}",
      "received_events_url": "https://api.github.com/users/Luis85/received_events",
      "type": "User",
      "user_view_type": "public",
      "site_admin": false
    },
    "reactions": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/293/reactions",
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
    "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/293/timeline",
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
    },
    "state_reason": "completed",
    "pinned_comment": null
  },
  "comments": [
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/comments/4367418420",
      "html_url": "https://github.com/Luis85/agentic-workflow/issues/293#issuecomment-4367418420",
      "issue_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/293",
      "id": 4367418420,
      "node_id": "IC_kwDOSNUxQM8AAAABBFGENA",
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
      "created_at": "2026-05-03T23:15:11Z",
      "updated_at": "2026-05-03T23:15:11Z",
      "body": "**Shape B release flow clarified — PR #291 (merged 2026-05-04)**\n\nThe improvement proposal \"Clarify Shape B release flow\" is now addressed. PR #291 shipped the full Shape B branching adoption, which includes:\n\n- `docs/branching.md` §\"Release path under Shape B\" — `develop → main` promotion PR as the release path; `chore/promote-demo` PR for Pages-source promotion; no dedicated `release/vX.Y.Z` branch under Shape B.\n- `docs/branching.md` §\"Required ruleset for `develop`, `main`, `demo`\" — ruleset coverage and bypass-list documented.\n- Shape A `release/` callout retained as a historical note for adopters.\n\nThe remote ops (ruleset PATCH, default-branch flip to `develop`, Pages env allow-list, branch seeding) are also complete and verified. This proposal can be struck from the improvement list or marked resolved.",
      "author_association": "OWNER",
      "pin": null,
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/comments/4367418420/reactions",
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
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/comments/4367494114",
      "html_url": "https://github.com/Luis85/agentic-workflow/issues/293#issuecomment-4367494114",
      "issue_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/293",
      "id": 4367494114,
      "node_id": "IC_kwDOSNUxQM8AAAABBFKr4g",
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
      "created_at": "2026-05-03T23:56:57Z",
      "updated_at": "2026-05-03T23:56:57Z",
      "body": "**Status update (2026-05-04):** PR #294 (docs(quality): add 2026-05 project review) merged on 2026-05-03. The project review artifact shipped. This issue now tracks the improvement backlog only. Individual improvement proposals can be filed as separate issues against the items listed above.",
      "author_association": "OWNER",
      "pin": null,
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/comments/4367494114/reactions",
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
    }
  ],
  "events": [
    {
      "id": 25279400525,
      "node_id": "CE_lADOSNUxQM8AAAABBKm1P88AAAAF4sUKTQ",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25279400525",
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
      "created_at": "2026-05-07T20:46:04Z",
      "state_reason": null,
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/293",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/293/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/293/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/293/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/issues/293",
        "id": 4373198143,
        "node_id": "I_kwDOSNUxQM8AAAABBKm1Pw",
        "number": 293,
        "title": "Project review 2026-05: repository health, risks, and improvement backlog",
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
            "id": 10815538356,
            "node_id": "LA_kwDOSNUxQM8AAAAChKgEtA",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/area:scripts",
            "name": "area:scripts",
            "color": "5319e7",
            "default": false,
            "description": "Script tooling and verification"
          },
          {
            "id": 10845759289,
            "node_id": "LA_kwDOSNUxQM8AAAAChnUnOQ",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/P2",
            "name": "P2",
            "color": "d93f0b",
            "default": false,
            "description": "High / next-up, important but not blocking"
          },
          {
            "id": 10855322727,
            "node_id": "LA_kwDOSNUxQM8AAAAChwcUZw",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/area:docs",
            "name": "area:docs",
            "color": "ededed",
            "default": false,
            "description": null
          },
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
        "comments": 2,
        "created_at": "2026-05-03T22:48:31Z",
        "updated_at": "2026-05-07T20:46:04Z",
        "closed_at": "2026-05-07T20:46:04Z",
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
        "body": "## Project review\n\nScope: repository-wide review of `agentic-workflow` / Specorator as of 2026-05-04, covering governance, workflow state, git/GitHub history, CI/security posture, docs, release process, agentic controls, product positioning, and external benchmarks.\n\nThe durable review artifact shipped in PR #294. This umbrella issue is resolved by splitting the remaining improvement backlog into focused follow-up issues and mapping already-addressed items to their existing owners.\n\n## Resolution index\n\n- Durable project review artifact: PR #294 (merged).\n- Verify pass-after-fail investigation: #338.\n- WIP/blocker burn-down and clean quality baseline: #292.\n- Repository settings evidence / `check-rbac` checklist: #339.\n- Release provenance posture: #345.\n- Shape B release flow clarification: PR #291 (merged 2026-05-04).\n- Proposed ADR status sweep: #340.\n- `parseSimpleYaml` / parser boundary hardening: #209.\n- First-time adopter documentation walkthrough: #341.\n- Agentic control-plane threat model: #342.\n- Operational bot dry-run and drift checks: #343.\n- Issue mirror sync/drift evidence for project reviews: #344.\n- SBOM posture: #346.\n- Specorator product ladder: #347.\n- Proof-shaped promotion assets: #348.\n- Runtime and plugin packaging boundaries: #349, with related implementation planning in #316 and #317.\n\n## Verification\n\nNo repository files were changed for this resolution step. GitHub issue management performed:\n\n- Confirmed PR #294 is merged.\n- Confirmed #291 already resolved the Shape B release-flow item.\n- Reused existing issues where the review backlog already had an owner.\n- Created child issues #338-#349 for the remaining actionable proposals.\n\nClosed as completed on 2026-05-07.",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/293/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/293/timeline",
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
        },
        "state_reason": "completed",
        "pinned_comment": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25189828667,
      "node_id": "LE_lADOSNUxQM8AAAABBKm1P88AAAAF3W5IOw",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25189828667",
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
      "created_at": "2026-05-05T18:49:04Z",
      "label": {
        "name": "roadmap:quality-debt-cleanup",
        "color": "22d3ee"
      },
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/293",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/293/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/293/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/293/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/issues/293",
        "id": 4373198143,
        "node_id": "I_kwDOSNUxQM8AAAABBKm1Pw",
        "number": 293,
        "title": "Project review 2026-05: repository health, risks, and improvement backlog",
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
            "id": 10815538356,
            "node_id": "LA_kwDOSNUxQM8AAAAChKgEtA",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/area:scripts",
            "name": "area:scripts",
            "color": "5319e7",
            "default": false,
            "description": "Script tooling and verification"
          },
          {
            "id": 10845759289,
            "node_id": "LA_kwDOSNUxQM8AAAAChnUnOQ",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/P2",
            "name": "P2",
            "color": "d93f0b",
            "default": false,
            "description": "High / next-up, important but not blocking"
          },
          {
            "id": 10855322727,
            "node_id": "LA_kwDOSNUxQM8AAAAChwcUZw",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/area:docs",
            "name": "area:docs",
            "color": "ededed",
            "default": false,
            "description": null
          },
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
        "comments": 2,
        "created_at": "2026-05-03T22:48:31Z",
        "updated_at": "2026-05-07T20:46:04Z",
        "closed_at": "2026-05-07T20:46:04Z",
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
        "body": "## Project review\n\nScope: repository-wide review of `agentic-workflow` / Specorator as of 2026-05-04, covering governance, workflow state, git/GitHub history, CI/security posture, docs, release process, agentic controls, product positioning, and external benchmarks.\n\nThe durable review artifact shipped in PR #294. This umbrella issue is resolved by splitting the remaining improvement backlog into focused follow-up issues and mapping already-addressed items to their existing owners.\n\n## Resolution index\n\n- Durable project review artifact: PR #294 (merged).\n- Verify pass-after-fail investigation: #338.\n- WIP/blocker burn-down and clean quality baseline: #292.\n- Repository settings evidence / `check-rbac` checklist: #339.\n- Release provenance posture: #345.\n- Shape B release flow clarification: PR #291 (merged 2026-05-04).\n- Proposed ADR status sweep: #340.\n- `parseSimpleYaml` / parser boundary hardening: #209.\n- First-time adopter documentation walkthrough: #341.\n- Agentic control-plane threat model: #342.\n- Operational bot dry-run and drift checks: #343.\n- Issue mirror sync/drift evidence for project reviews: #344.\n- SBOM posture: #346.\n- Specorator product ladder: #347.\n- Proof-shaped promotion assets: #348.\n- Runtime and plugin packaging boundaries: #349, with related implementation planning in #316 and #317.\n\n## Verification\n\nNo repository files were changed for this resolution step. GitHub issue management performed:\n\n- Confirmed PR #294 is merged.\n- Confirmed #291 already resolved the Shape B release-flow item.\n- Reused existing issues where the review backlog already had an owner.\n- Created child issues #338-#349 for the remaining actionable proposals.\n\nClosed as completed on 2026-05-07.",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/293/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/293/timeline",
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
        },
        "state_reason": "completed",
        "pinned_comment": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25113631730,
      "node_id": "LE_lADOSNUxQM8AAAABBKm1P88AAAAF2OOb8g",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25113631730",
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
      "created_at": "2026-05-03T22:48:33Z",
      "label": {
        "name": "area:docs",
        "color": "ededed"
      },
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/293",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/293/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/293/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/293/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/issues/293",
        "id": 4373198143,
        "node_id": "I_kwDOSNUxQM8AAAABBKm1Pw",
        "number": 293,
        "title": "Project review 2026-05: repository health, risks, and improvement backlog",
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
            "id": 10815538356,
            "node_id": "LA_kwDOSNUxQM8AAAAChKgEtA",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/area:scripts",
            "name": "area:scripts",
            "color": "5319e7",
            "default": false,
            "description": "Script tooling and verification"
          },
          {
            "id": 10845759289,
            "node_id": "LA_kwDOSNUxQM8AAAAChnUnOQ",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/P2",
            "name": "P2",
            "color": "d93f0b",
            "default": false,
            "description": "High / next-up, important but not blocking"
          },
          {
            "id": 10855322727,
            "node_id": "LA_kwDOSNUxQM8AAAAChwcUZw",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/area:docs",
            "name": "area:docs",
            "color": "ededed",
            "default": false,
            "description": null
          },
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
        "comments": 2,
        "created_at": "2026-05-03T22:48:31Z",
        "updated_at": "2026-05-07T20:46:04Z",
        "closed_at": "2026-05-07T20:46:04Z",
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
        "body": "## Project review\n\nScope: repository-wide review of `agentic-workflow` / Specorator as of 2026-05-04, covering governance, workflow state, git/GitHub history, CI/security posture, docs, release process, agentic controls, product positioning, and external benchmarks.\n\nThe durable review artifact shipped in PR #294. This umbrella issue is resolved by splitting the remaining improvement backlog into focused follow-up issues and mapping already-addressed items to their existing owners.\n\n## Resolution index\n\n- Durable project review artifact: PR #294 (merged).\n- Verify pass-after-fail investigation: #338.\n- WIP/blocker burn-down and clean quality baseline: #292.\n- Repository settings evidence / `check-rbac` checklist: #339.\n- Release provenance posture: #345.\n- Shape B release flow clarification: PR #291 (merged 2026-05-04).\n- Proposed ADR status sweep: #340.\n- `parseSimpleYaml` / parser boundary hardening: #209.\n- First-time adopter documentation walkthrough: #341.\n- Agentic control-plane threat model: #342.\n- Operational bot dry-run and drift checks: #343.\n- Issue mirror sync/drift evidence for project reviews: #344.\n- SBOM posture: #346.\n- Specorator product ladder: #347.\n- Proof-shaped promotion assets: #348.\n- Runtime and plugin packaging boundaries: #349, with related implementation planning in #316 and #317.\n\n## Verification\n\nNo repository files were changed for this resolution step. GitHub issue management performed:\n\n- Confirmed PR #294 is merged.\n- Confirmed #291 already resolved the Shape B release-flow item.\n- Reused existing issues where the review backlog already had an owner.\n- Created child issues #338-#349 for the remaining actionable proposals.\n\nClosed as completed on 2026-05-07.",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/293/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/293/timeline",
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
        },
        "state_reason": "completed",
        "pinned_comment": null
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
    },
    {
      "id": 25113631712,
      "node_id": "LE_lADOSNUxQM8AAAABBKm1P88AAAAF2OOb4A",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25113631712",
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
      "created_at": "2026-05-03T22:48:33Z",
      "label": {
        "name": "P2",
        "color": "d93f0b"
      },
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/293",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/293/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/293/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/293/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/issues/293",
        "id": 4373198143,
        "node_id": "I_kwDOSNUxQM8AAAABBKm1Pw",
        "number": 293,
        "title": "Project review 2026-05: repository health, risks, and improvement backlog",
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
            "id": 10815538356,
            "node_id": "LA_kwDOSNUxQM8AAAAChKgEtA",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/area:scripts",
            "name": "area:scripts",
            "color": "5319e7",
            "default": false,
            "description": "Script tooling and verification"
          },
          {
            "id": 10845759289,
            "node_id": "LA_kwDOSNUxQM8AAAAChnUnOQ",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/P2",
            "name": "P2",
            "color": "d93f0b",
            "default": false,
            "description": "High / next-up, important but not blocking"
          },
          {
            "id": 10855322727,
            "node_id": "LA_kwDOSNUxQM8AAAAChwcUZw",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/area:docs",
            "name": "area:docs",
            "color": "ededed",
            "default": false,
            "description": null
          },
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
        "comments": 2,
        "created_at": "2026-05-03T22:48:31Z",
        "updated_at": "2026-05-07T20:46:04Z",
        "closed_at": "2026-05-07T20:46:04Z",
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
        "body": "## Project review\n\nScope: repository-wide review of `agentic-workflow` / Specorator as of 2026-05-04, covering governance, workflow state, git/GitHub history, CI/security posture, docs, release process, agentic controls, product positioning, and external benchmarks.\n\nThe durable review artifact shipped in PR #294. This umbrella issue is resolved by splitting the remaining improvement backlog into focused follow-up issues and mapping already-addressed items to their existing owners.\n\n## Resolution index\n\n- Durable project review artifact: PR #294 (merged).\n- Verify pass-after-fail investigation: #338.\n- WIP/blocker burn-down and clean quality baseline: #292.\n- Repository settings evidence / `check-rbac` checklist: #339.\n- Release provenance posture: #345.\n- Shape B release flow clarification: PR #291 (merged 2026-05-04).\n- Proposed ADR status sweep: #340.\n- `parseSimpleYaml` / parser boundary hardening: #209.\n- First-time adopter documentation walkthrough: #341.\n- Agentic control-plane threat model: #342.\n- Operational bot dry-run and drift checks: #343.\n- Issue mirror sync/drift evidence for project reviews: #344.\n- SBOM posture: #346.\n- Specorator product ladder: #347.\n- Proof-shaped promotion assets: #348.\n- Runtime and plugin packaging boundaries: #349, with related implementation planning in #316 and #317.\n\n## Verification\n\nNo repository files were changed for this resolution step. GitHub issue management performed:\n\n- Confirmed PR #294 is merged.\n- Confirmed #291 already resolved the Shape B release-flow item.\n- Reused existing issues where the review backlog already had an owner.\n- Created child issues #338-#349 for the remaining actionable proposals.\n\nClosed as completed on 2026-05-07.",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/293/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/293/timeline",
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
        },
        "state_reason": "completed",
        "pinned_comment": null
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
    },
    {
      "id": 25113631688,
      "node_id": "LE_lADOSNUxQM8AAAABBKm1P88AAAAF2OObyA",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25113631688",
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
      "created_at": "2026-05-03T22:48:33Z",
      "label": {
        "name": "area:scripts",
        "color": "5319e7"
      },
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/293",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/293/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/293/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/293/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/issues/293",
        "id": 4373198143,
        "node_id": "I_kwDOSNUxQM8AAAABBKm1Pw",
        "number": 293,
        "title": "Project review 2026-05: repository health, risks, and improvement backlog",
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
            "id": 10815538356,
            "node_id": "LA_kwDOSNUxQM8AAAAChKgEtA",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/area:scripts",
            "name": "area:scripts",
            "color": "5319e7",
            "default": false,
            "description": "Script tooling and verification"
          },
          {
            "id": 10845759289,
            "node_id": "LA_kwDOSNUxQM8AAAAChnUnOQ",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/P2",
            "name": "P2",
            "color": "d93f0b",
            "default": false,
            "description": "High / next-up, important but not blocking"
          },
          {
            "id": 10855322727,
            "node_id": "LA_kwDOSNUxQM8AAAAChwcUZw",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/area:docs",
            "name": "area:docs",
            "color": "ededed",
            "default": false,
            "description": null
          },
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
        "comments": 2,
        "created_at": "2026-05-03T22:48:31Z",
        "updated_at": "2026-05-07T20:46:04Z",
        "closed_at": "2026-05-07T20:46:04Z",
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
        "body": "## Project review\n\nScope: repository-wide review of `agentic-workflow` / Specorator as of 2026-05-04, covering governance, workflow state, git/GitHub history, CI/security posture, docs, release process, agentic controls, product positioning, and external benchmarks.\n\nThe durable review artifact shipped in PR #294. This umbrella issue is resolved by splitting the remaining improvement backlog into focused follow-up issues and mapping already-addressed items to their existing owners.\n\n## Resolution index\n\n- Durable project review artifact: PR #294 (merged).\n- Verify pass-after-fail investigation: #338.\n- WIP/blocker burn-down and clean quality baseline: #292.\n- Repository settings evidence / `check-rbac` checklist: #339.\n- Release provenance posture: #345.\n- Shape B release flow clarification: PR #291 (merged 2026-05-04).\n- Proposed ADR status sweep: #340.\n- `parseSimpleYaml` / parser boundary hardening: #209.\n- First-time adopter documentation walkthrough: #341.\n- Agentic control-plane threat model: #342.\n- Operational bot dry-run and drift checks: #343.\n- Issue mirror sync/drift evidence for project reviews: #344.\n- SBOM posture: #346.\n- Specorator product ladder: #347.\n- Proof-shaped promotion assets: #348.\n- Runtime and plugin packaging boundaries: #349, with related implementation planning in #316 and #317.\n\n## Verification\n\nNo repository files were changed for this resolution step. GitHub issue management performed:\n\n- Confirmed PR #294 is merged.\n- Confirmed #291 already resolved the Shape B release-flow item.\n- Reused existing issues where the review backlog already had an owner.\n- Created child issues #338-#349 for the remaining actionable proposals.\n\nClosed as completed on 2026-05-07.",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/293/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/293/timeline",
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
        },
        "state_reason": "completed",
        "pinned_comment": null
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
  ]
}
```

</details>
