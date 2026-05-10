---
number: 186
kind: issue
type: issue
type_locked: false
title: "chore(P1): File ADR for Specorator vs agentic-workflow naming contract"
aliases:
  - "chore(P1): File ADR for Specorator vs agentic-workflow naming contract"
state: closed
state_reason: completed
url: https://github.com/Luis85/agentic-workflow/issues/186
author: Luis85
labels:
  - documentation
  - enhancement
  - P1
milestone: null
assignees: []
created_at: 2026-05-02T11:39:08Z
updated_at: 2026-05-02T13:57:17Z
closed_at: 2026-05-02T13:53:25Z
comments_count: 0
events_count: 4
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
  - documentation
  - enhancement
  - P1
  - kind/issue
  - type/issue
  - status/cancelled
---

# chore(P1): File ADR for Specorator vs agentic-workflow naming contract

Source: https://github.com/Luis85/agentic-workflow/issues/186

## Body

**Severity:** P1 — brand contract unclear; pre-req for v1.0 freeze (#92).

## Resolution

Resolved by PR #208 (merge commit `0f7da6a`) on 2026-05-02. The accepted decision is [ADR-0024 — Lock the Specorator and agentic-workflow naming contract](https://github.com/Luis85/agentic-workflow/blob/main/docs/adr/0024-lock-specorator-agentic-workflow-naming-contract.md): Specorator is the product/workflow method; `agentic-workflow` remains the repository and package identity.

## Problem

The product is named **Specorator**. The repo is named **agentic-workflow**. The npm package is `@luis85/agentic-workflow`. Public surfaces are inconsistent:

- `README.md` title: "Specorator — Agentic Development Workflow"
- `package.json#name`: `@luis85/agentic-workflow`
- GitHub URL: `Luis85/agentic-workflow`
- `sites/index.html:42`: "the `agentic-workflow` repo"
- `docs/specorator-product/` exists (calling the product Specorator)
- `docs/steering/` exists (downstream-project steering templates)
- No ADR locks the dual-name contract.

## Why it matters

- Adopters search "Specorator" on npm/GitHub and find nothing.
- v1.0 is meant to be the **stable** release adopters depend on. Brand renaming after v1.0 is breaking.
- ADR-0011 (project-scaffolding) implies adopters install Specorator into their own projects — they need a single name to reference.

## Options weighed in the ADR

1. **Rename repo to `Specorator`**, repoint `package.json#name` to `@luis85/specorator`, add redirect in old repo. Highest disruption but cleanest brand.
2. **Lock dual-name contract**: Specorator = product, `agentic-workflow` = repo + package. Chosen in ADR-0024.
3. **Drop "Specorator"** — simplify to just "Agentic Workflow". Loses positioning work in `docs/specorator-product/`.

## Acceptance

- [x] File ADR (record-decision) capturing the chosen naming contract.
- [x] Update affected surfaces in one PR: README hero, `sites/index.html`, package metadata, `docs/specorator-product/`, glossary.
- [x] Decision logged in `memory/constitution.md` if it changes the project identity. Not required: ADR-0024 preserves the existing product/package split rather than changing constitutional principles.

## Pointers

- [`README.md`](https://github.com/Luis85/agentic-workflow/blob/main/README.md)
- [`package.json`](https://github.com/Luis85/agentic-workflow/blob/main/package.json)
- [`docs/specorator-product/README.md`](https://github.com/Luis85/agentic-workflow/blob/main/docs/specorator-product/README.md)
- [`sites/index.html`](https://github.com/Luis85/agentic-workflow/blob/main/sites/index.html)

Hard prerequisite for #92 (v1.0 stability commitments).

## Comments
_No comments._

## Issue Events

```json
[
  {
    "id": 25094453426,
    "node_id": "CE_lADOSNUxQM8AAAABBGaE1c8AAAAF1774sg",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25094453426",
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
    "created_at": "2026-05-02T13:53:25Z",
    "state_reason": null,
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/186",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/186/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/186/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/186/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/issues/186",
      "id": 4368794837,
      "node_id": "I_kwDOSNUxQM8AAAABBGaE1Q",
      "number": 186,
      "title": "chore(P1): File ADR for Specorator vs agentic-workflow naming contract",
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
          "id": 10796282324,
          "node_id": "LA_kwDOSNUxQM8AAAACg4Ix1A",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/documentation",
          "name": "documentation",
          "color": "0075ca",
          "default": true,
          "description": "Improvements or additions to documentation"
        },
        {
          "id": 10796282344,
          "node_id": "LA_kwDOSNUxQM8AAAACg4Ix6A",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/enhancement",
          "name": "enhancement",
          "color": "a2eeef",
          "default": true,
          "description": "New feature or request"
        },
        {
          "id": 10845759248,
          "node_id": "LA_kwDOSNUxQM8AAAAChnUnEA",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/P1",
          "name": "P1",
          "color": "b60205",
          "default": false,
          "description": "Critical / blocks current release"
        }
      ],
      "state": "closed",
      "locked": false,
      "assignees": [],
      "milestone": null,
      "comments": 0,
      "created_at": "2026-05-02T11:39:08Z",
      "updated_at": "2026-05-02T13:57:17Z",
      "closed_at": "2026-05-02T13:53:25Z",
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
      "body": "**Severity:** P1 — brand contract unclear; pre-req for v1.0 freeze (#92).\n\n## Resolution\n\nResolved by PR #208 (merge commit `0f7da6a`) on 2026-05-02. The accepted decision is [ADR-0024 — Lock the Specorator and agentic-workflow naming contract](https://github.com/Luis85/agentic-workflow/blob/main/docs/adr/0024-lock-specorator-agentic-workflow-naming-contract.md): Specorator is the product/workflow method; `agentic-workflow` remains the repository and package identity.\n\n## Problem\n\nThe product is named **Specorator**. The repo is named **agentic-workflow**. The npm package is `@luis85/agentic-workflow`. Public surfaces are inconsistent:\n\n- `README.md` title: \"Specorator — Agentic Development Workflow\"\n- `package.json#name`: `@luis85/agentic-workflow`\n- GitHub URL: `Luis85/agentic-workflow`\n- `sites/index.html:42`: \"the `agentic-workflow` repo\"\n- `docs/specorator-product/` exists (calling the product Specorator)\n- `docs/steering/` exists (downstream-project steering templates)\n- No ADR locks the dual-name contract.\n\n## Why it matters\n\n- Adopters search \"Specorator\" on npm/GitHub and find nothing.\n- v1.0 is meant to be the **stable** release adopters depend on. Brand renaming after v1.0 is breaking.\n- ADR-0011 (project-scaffolding) implies adopters install Specorator into their own projects — they need a single name to reference.\n\n## Options weighed in the ADR\n\n1. **Rename repo to `Specorator`**, repoint `package.json#name` to `@luis85/specorator`, add redirect in old repo. Highest disruption but cleanest brand.\n2. **Lock dual-name contract**: Specorator = product, `agentic-workflow` = repo + package. Chosen in ADR-0024.\n3. **Drop \"Specorator\"** — simplify to just \"Agentic Workflow\". Loses positioning work in `docs/specorator-product/`.\n\n## Acceptance\n\n- [x] File ADR (record-decision) capturing the chosen naming contract.\n- [x] Update affected surfaces in one PR: README hero, `sites/index.html`, package metadata, `docs/specorator-product/`, glossary.\n- [x] Decision logged in `memory/constitution.md` if it changes the project identity. Not required: ADR-0024 preserves the existing product/package split rather than changing constitutional principles.\n\n## Pointers\n\n- [`README.md`](https://github.com/Luis85/agentic-workflow/blob/main/README.md)\n- [`package.json`](https://github.com/Luis85/agentic-workflow/blob/main/package.json)\n- [`docs/specorator-product/README.md`](https://github.com/Luis85/agentic-workflow/blob/main/docs/specorator-product/README.md)\n- [`sites/index.html`](https://github.com/Luis85/agentic-workflow/blob/main/sites/index.html)\n\nHard prerequisite for #92 (v1.0 stability commitments).",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/186/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/186/timeline",
      "performed_via_github_app": null,
      "state_reason": "completed",
      "pinned_comment": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25094319004,
    "node_id": "LE_lADOSNUxQM8AAAABBGaE1c8AAAAF17zrnA",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25094319004",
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
    "created_at": "2026-05-02T13:41:23Z",
    "label": {
      "name": "P1",
      "color": "b60205"
    },
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/186",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/186/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/186/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/186/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/issues/186",
      "id": 4368794837,
      "node_id": "I_kwDOSNUxQM8AAAABBGaE1Q",
      "number": 186,
      "title": "chore(P1): File ADR for Specorator vs agentic-workflow naming contract",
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
          "id": 10796282324,
          "node_id": "LA_kwDOSNUxQM8AAAACg4Ix1A",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/documentation",
          "name": "documentation",
          "color": "0075ca",
          "default": true,
          "description": "Improvements or additions to documentation"
        },
        {
          "id": 10796282344,
          "node_id": "LA_kwDOSNUxQM8AAAACg4Ix6A",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/enhancement",
          "name": "enhancement",
          "color": "a2eeef",
          "default": true,
          "description": "New feature or request"
        },
        {
          "id": 10845759248,
          "node_id": "LA_kwDOSNUxQM8AAAAChnUnEA",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/P1",
          "name": "P1",
          "color": "b60205",
          "default": false,
          "description": "Critical / blocks current release"
        }
      ],
      "state": "closed",
      "locked": false,
      "assignees": [],
      "milestone": null,
      "comments": 0,
      "created_at": "2026-05-02T11:39:08Z",
      "updated_at": "2026-05-02T13:57:17Z",
      "closed_at": "2026-05-02T13:53:25Z",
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
      "body": "**Severity:** P1 — brand contract unclear; pre-req for v1.0 freeze (#92).\n\n## Resolution\n\nResolved by PR #208 (merge commit `0f7da6a`) on 2026-05-02. The accepted decision is [ADR-0024 — Lock the Specorator and agentic-workflow naming contract](https://github.com/Luis85/agentic-workflow/blob/main/docs/adr/0024-lock-specorator-agentic-workflow-naming-contract.md): Specorator is the product/workflow method; `agentic-workflow` remains the repository and package identity.\n\n## Problem\n\nThe product is named **Specorator**. The repo is named **agentic-workflow**. The npm package is `@luis85/agentic-workflow`. Public surfaces are inconsistent:\n\n- `README.md` title: \"Specorator — Agentic Development Workflow\"\n- `package.json#name`: `@luis85/agentic-workflow`\n- GitHub URL: `Luis85/agentic-workflow`\n- `sites/index.html:42`: \"the `agentic-workflow` repo\"\n- `docs/specorator-product/` exists (calling the product Specorator)\n- `docs/steering/` exists (downstream-project steering templates)\n- No ADR locks the dual-name contract.\n\n## Why it matters\n\n- Adopters search \"Specorator\" on npm/GitHub and find nothing.\n- v1.0 is meant to be the **stable** release adopters depend on. Brand renaming after v1.0 is breaking.\n- ADR-0011 (project-scaffolding) implies adopters install Specorator into their own projects — they need a single name to reference.\n\n## Options weighed in the ADR\n\n1. **Rename repo to `Specorator`**, repoint `package.json#name` to `@luis85/specorator`, add redirect in old repo. Highest disruption but cleanest brand.\n2. **Lock dual-name contract**: Specorator = product, `agentic-workflow` = repo + package. Chosen in ADR-0024.\n3. **Drop \"Specorator\"** — simplify to just \"Agentic Workflow\". Loses positioning work in `docs/specorator-product/`.\n\n## Acceptance\n\n- [x] File ADR (record-decision) capturing the chosen naming contract.\n- [x] Update affected surfaces in one PR: README hero, `sites/index.html`, package metadata, `docs/specorator-product/`, glossary.\n- [x] Decision logged in `memory/constitution.md` if it changes the project identity. Not required: ADR-0024 preserves the existing product/package split rather than changing constitutional principles.\n\n## Pointers\n\n- [`README.md`](https://github.com/Luis85/agentic-workflow/blob/main/README.md)\n- [`package.json`](https://github.com/Luis85/agentic-workflow/blob/main/package.json)\n- [`docs/specorator-product/README.md`](https://github.com/Luis85/agentic-workflow/blob/main/docs/specorator-product/README.md)\n- [`sites/index.html`](https://github.com/Luis85/agentic-workflow/blob/main/sites/index.html)\n\nHard prerequisite for #92 (v1.0 stability commitments).",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/186/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/186/timeline",
      "performed_via_github_app": null,
      "state_reason": "completed",
      "pinned_comment": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25093233857,
    "node_id": "LE_lADOSNUxQM8AAAABBGaE1c8AAAAF16xcwQ",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25093233857",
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
    "created_at": "2026-05-02T11:39:10Z",
    "label": {
      "name": "enhancement",
      "color": "a2eeef"
    },
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/186",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/186/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/186/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/186/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/issues/186",
      "id": 4368794837,
      "node_id": "I_kwDOSNUxQM8AAAABBGaE1Q",
      "number": 186,
      "title": "chore(P1): File ADR for Specorator vs agentic-workflow naming contract",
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
          "id": 10796282324,
          "node_id": "LA_kwDOSNUxQM8AAAACg4Ix1A",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/documentation",
          "name": "documentation",
          "color": "0075ca",
          "default": true,
          "description": "Improvements or additions to documentation"
        },
        {
          "id": 10796282344,
          "node_id": "LA_kwDOSNUxQM8AAAACg4Ix6A",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/enhancement",
          "name": "enhancement",
          "color": "a2eeef",
          "default": true,
          "description": "New feature or request"
        },
        {
          "id": 10845759248,
          "node_id": "LA_kwDOSNUxQM8AAAAChnUnEA",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/P1",
          "name": "P1",
          "color": "b60205",
          "default": false,
          "description": "Critical / blocks current release"
        }
      ],
      "state": "closed",
      "locked": false,
      "assignees": [],
      "milestone": null,
      "comments": 0,
      "created_at": "2026-05-02T11:39:08Z",
      "updated_at": "2026-05-02T13:57:17Z",
      "closed_at": "2026-05-02T13:53:25Z",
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
      "body": "**Severity:** P1 — brand contract unclear; pre-req for v1.0 freeze (#92).\n\n## Resolution\n\nResolved by PR #208 (merge commit `0f7da6a`) on 2026-05-02. The accepted decision is [ADR-0024 — Lock the Specorator and agentic-workflow naming contract](https://github.com/Luis85/agentic-workflow/blob/main/docs/adr/0024-lock-specorator-agentic-workflow-naming-contract.md): Specorator is the product/workflow method; `agentic-workflow` remains the repository and package identity.\n\n## Problem\n\nThe product is named **Specorator**. The repo is named **agentic-workflow**. The npm package is `@luis85/agentic-workflow`. Public surfaces are inconsistent:\n\n- `README.md` title: \"Specorator — Agentic Development Workflow\"\n- `package.json#name`: `@luis85/agentic-workflow`\n- GitHub URL: `Luis85/agentic-workflow`\n- `sites/index.html:42`: \"the `agentic-workflow` repo\"\n- `docs/specorator-product/` exists (calling the product Specorator)\n- `docs/steering/` exists (downstream-project steering templates)\n- No ADR locks the dual-name contract.\n\n## Why it matters\n\n- Adopters search \"Specorator\" on npm/GitHub and find nothing.\n- v1.0 is meant to be the **stable** release adopters depend on. Brand renaming after v1.0 is breaking.\n- ADR-0011 (project-scaffolding) implies adopters install Specorator into their own projects — they need a single name to reference.\n\n## Options weighed in the ADR\n\n1. **Rename repo to `Specorator`**, repoint `package.json#name` to `@luis85/specorator`, add redirect in old repo. Highest disruption but cleanest brand.\n2. **Lock dual-name contract**: Specorator = product, `agentic-workflow` = repo + package. Chosen in ADR-0024.\n3. **Drop \"Specorator\"** — simplify to just \"Agentic Workflow\". Loses positioning work in `docs/specorator-product/`.\n\n## Acceptance\n\n- [x] File ADR (record-decision) capturing the chosen naming contract.\n- [x] Update affected surfaces in one PR: README hero, `sites/index.html`, package metadata, `docs/specorator-product/`, glossary.\n- [x] Decision logged in `memory/constitution.md` if it changes the project identity. Not required: ADR-0024 preserves the existing product/package split rather than changing constitutional principles.\n\n## Pointers\n\n- [`README.md`](https://github.com/Luis85/agentic-workflow/blob/main/README.md)\n- [`package.json`](https://github.com/Luis85/agentic-workflow/blob/main/package.json)\n- [`docs/specorator-product/README.md`](https://github.com/Luis85/agentic-workflow/blob/main/docs/specorator-product/README.md)\n- [`sites/index.html`](https://github.com/Luis85/agentic-workflow/blob/main/sites/index.html)\n\nHard prerequisite for #92 (v1.0 stability commitments).",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/186/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/186/timeline",
      "performed_via_github_app": null,
      "state_reason": "completed",
      "pinned_comment": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25093233844,
    "node_id": "LE_lADOSNUxQM8AAAABBGaE1c8AAAAF16xctA",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25093233844",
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
    "created_at": "2026-05-02T11:39:09Z",
    "label": {
      "name": "documentation",
      "color": "0075ca"
    },
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/186",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/186/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/186/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/186/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/issues/186",
      "id": 4368794837,
      "node_id": "I_kwDOSNUxQM8AAAABBGaE1Q",
      "number": 186,
      "title": "chore(P1): File ADR for Specorator vs agentic-workflow naming contract",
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
          "id": 10796282324,
          "node_id": "LA_kwDOSNUxQM8AAAACg4Ix1A",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/documentation",
          "name": "documentation",
          "color": "0075ca",
          "default": true,
          "description": "Improvements or additions to documentation"
        },
        {
          "id": 10796282344,
          "node_id": "LA_kwDOSNUxQM8AAAACg4Ix6A",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/enhancement",
          "name": "enhancement",
          "color": "a2eeef",
          "default": true,
          "description": "New feature or request"
        },
        {
          "id": 10845759248,
          "node_id": "LA_kwDOSNUxQM8AAAAChnUnEA",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/P1",
          "name": "P1",
          "color": "b60205",
          "default": false,
          "description": "Critical / blocks current release"
        }
      ],
      "state": "closed",
      "locked": false,
      "assignees": [],
      "milestone": null,
      "comments": 0,
      "created_at": "2026-05-02T11:39:08Z",
      "updated_at": "2026-05-02T13:57:17Z",
      "closed_at": "2026-05-02T13:53:25Z",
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
      "body": "**Severity:** P1 — brand contract unclear; pre-req for v1.0 freeze (#92).\n\n## Resolution\n\nResolved by PR #208 (merge commit `0f7da6a`) on 2026-05-02. The accepted decision is [ADR-0024 — Lock the Specorator and agentic-workflow naming contract](https://github.com/Luis85/agentic-workflow/blob/main/docs/adr/0024-lock-specorator-agentic-workflow-naming-contract.md): Specorator is the product/workflow method; `agentic-workflow` remains the repository and package identity.\n\n## Problem\n\nThe product is named **Specorator**. The repo is named **agentic-workflow**. The npm package is `@luis85/agentic-workflow`. Public surfaces are inconsistent:\n\n- `README.md` title: \"Specorator — Agentic Development Workflow\"\n- `package.json#name`: `@luis85/agentic-workflow`\n- GitHub URL: `Luis85/agentic-workflow`\n- `sites/index.html:42`: \"the `agentic-workflow` repo\"\n- `docs/specorator-product/` exists (calling the product Specorator)\n- `docs/steering/` exists (downstream-project steering templates)\n- No ADR locks the dual-name contract.\n\n## Why it matters\n\n- Adopters search \"Specorator\" on npm/GitHub and find nothing.\n- v1.0 is meant to be the **stable** release adopters depend on. Brand renaming after v1.0 is breaking.\n- ADR-0011 (project-scaffolding) implies adopters install Specorator into their own projects — they need a single name to reference.\n\n## Options weighed in the ADR\n\n1. **Rename repo to `Specorator`**, repoint `package.json#name` to `@luis85/specorator`, add redirect in old repo. Highest disruption but cleanest brand.\n2. **Lock dual-name contract**: Specorator = product, `agentic-workflow` = repo + package. Chosen in ADR-0024.\n3. **Drop \"Specorator\"** — simplify to just \"Agentic Workflow\". Loses positioning work in `docs/specorator-product/`.\n\n## Acceptance\n\n- [x] File ADR (record-decision) capturing the chosen naming contract.\n- [x] Update affected surfaces in one PR: README hero, `sites/index.html`, package metadata, `docs/specorator-product/`, glossary.\n- [x] Decision logged in `memory/constitution.md` if it changes the project identity. Not required: ADR-0024 preserves the existing product/package split rather than changing constitutional principles.\n\n## Pointers\n\n- [`README.md`](https://github.com/Luis85/agentic-workflow/blob/main/README.md)\n- [`package.json`](https://github.com/Luis85/agentic-workflow/blob/main/package.json)\n- [`docs/specorator-product/README.md`](https://github.com/Luis85/agentic-workflow/blob/main/docs/specorator-product/README.md)\n- [`sites/index.html`](https://github.com/Luis85/agentic-workflow/blob/main/sites/index.html)\n\nHard prerequisite for #92 (v1.0 stability commitments).",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/186/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/186/timeline",
      "performed_via_github_app": null,
      "state_reason": "completed",
      "pinned_comment": null
    },
    "performed_via_github_app": null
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
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/186",
    "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
    "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/186/labels{/name}",
    "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/186/comments",
    "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/186/events",
    "html_url": "https://github.com/Luis85/agentic-workflow/issues/186",
    "id": 4368794837,
    "node_id": "I_kwDOSNUxQM8AAAABBGaE1Q",
    "number": 186,
    "title": "chore(P1): File ADR for Specorator vs agentic-workflow naming contract",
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
        "id": 10796282324,
        "node_id": "LA_kwDOSNUxQM8AAAACg4Ix1A",
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/documentation",
        "name": "documentation",
        "color": "0075ca",
        "default": true,
        "description": "Improvements or additions to documentation"
      },
      {
        "id": 10796282344,
        "node_id": "LA_kwDOSNUxQM8AAAACg4Ix6A",
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/enhancement",
        "name": "enhancement",
        "color": "a2eeef",
        "default": true,
        "description": "New feature or request"
      },
      {
        "id": 10845759248,
        "node_id": "LA_kwDOSNUxQM8AAAAChnUnEA",
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/P1",
        "name": "P1",
        "color": "b60205",
        "default": false,
        "description": "Critical / blocks current release"
      }
    ],
    "state": "closed",
    "locked": false,
    "assignees": [],
    "milestone": null,
    "comments": 0,
    "created_at": "2026-05-02T11:39:08Z",
    "updated_at": "2026-05-02T13:57:17Z",
    "closed_at": "2026-05-02T13:53:25Z",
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
    "body": "**Severity:** P1 — brand contract unclear; pre-req for v1.0 freeze (#92).\n\n## Resolution\n\nResolved by PR #208 (merge commit `0f7da6a`) on 2026-05-02. The accepted decision is [ADR-0024 — Lock the Specorator and agentic-workflow naming contract](https://github.com/Luis85/agentic-workflow/blob/main/docs/adr/0024-lock-specorator-agentic-workflow-naming-contract.md): Specorator is the product/workflow method; `agentic-workflow` remains the repository and package identity.\n\n## Problem\n\nThe product is named **Specorator**. The repo is named **agentic-workflow**. The npm package is `@luis85/agentic-workflow`. Public surfaces are inconsistent:\n\n- `README.md` title: \"Specorator — Agentic Development Workflow\"\n- `package.json#name`: `@luis85/agentic-workflow`\n- GitHub URL: `Luis85/agentic-workflow`\n- `sites/index.html:42`: \"the `agentic-workflow` repo\"\n- `docs/specorator-product/` exists (calling the product Specorator)\n- `docs/steering/` exists (downstream-project steering templates)\n- No ADR locks the dual-name contract.\n\n## Why it matters\n\n- Adopters search \"Specorator\" on npm/GitHub and find nothing.\n- v1.0 is meant to be the **stable** release adopters depend on. Brand renaming after v1.0 is breaking.\n- ADR-0011 (project-scaffolding) implies adopters install Specorator into their own projects — they need a single name to reference.\n\n## Options weighed in the ADR\n\n1. **Rename repo to `Specorator`**, repoint `package.json#name` to `@luis85/specorator`, add redirect in old repo. Highest disruption but cleanest brand.\n2. **Lock dual-name contract**: Specorator = product, `agentic-workflow` = repo + package. Chosen in ADR-0024.\n3. **Drop \"Specorator\"** — simplify to just \"Agentic Workflow\". Loses positioning work in `docs/specorator-product/`.\n\n## Acceptance\n\n- [x] File ADR (record-decision) capturing the chosen naming contract.\n- [x] Update affected surfaces in one PR: README hero, `sites/index.html`, package metadata, `docs/specorator-product/`, glossary.\n- [x] Decision logged in `memory/constitution.md` if it changes the project identity. Not required: ADR-0024 preserves the existing product/package split rather than changing constitutional principles.\n\n## Pointers\n\n- [`README.md`](https://github.com/Luis85/agentic-workflow/blob/main/README.md)\n- [`package.json`](https://github.com/Luis85/agentic-workflow/blob/main/package.json)\n- [`docs/specorator-product/README.md`](https://github.com/Luis85/agentic-workflow/blob/main/docs/specorator-product/README.md)\n- [`sites/index.html`](https://github.com/Luis85/agentic-workflow/blob/main/sites/index.html)\n\nHard prerequisite for #92 (v1.0 stability commitments).",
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
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/186/reactions",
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
    "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/186/timeline",
    "performed_via_github_app": null,
    "state_reason": "completed",
    "pinned_comment": null
  },
  "comments": [],
  "events": [
    {
      "id": 25094453426,
      "node_id": "CE_lADOSNUxQM8AAAABBGaE1c8AAAAF1774sg",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25094453426",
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
      "created_at": "2026-05-02T13:53:25Z",
      "state_reason": null,
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/186",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/186/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/186/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/186/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/issues/186",
        "id": 4368794837,
        "node_id": "I_kwDOSNUxQM8AAAABBGaE1Q",
        "number": 186,
        "title": "chore(P1): File ADR for Specorator vs agentic-workflow naming contract",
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
            "id": 10796282324,
            "node_id": "LA_kwDOSNUxQM8AAAACg4Ix1A",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/documentation",
            "name": "documentation",
            "color": "0075ca",
            "default": true,
            "description": "Improvements or additions to documentation"
          },
          {
            "id": 10796282344,
            "node_id": "LA_kwDOSNUxQM8AAAACg4Ix6A",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/enhancement",
            "name": "enhancement",
            "color": "a2eeef",
            "default": true,
            "description": "New feature or request"
          },
          {
            "id": 10845759248,
            "node_id": "LA_kwDOSNUxQM8AAAAChnUnEA",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/P1",
            "name": "P1",
            "color": "b60205",
            "default": false,
            "description": "Critical / blocks current release"
          }
        ],
        "state": "closed",
        "locked": false,
        "assignees": [],
        "milestone": null,
        "comments": 0,
        "created_at": "2026-05-02T11:39:08Z",
        "updated_at": "2026-05-02T13:57:17Z",
        "closed_at": "2026-05-02T13:53:25Z",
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
        "body": "**Severity:** P1 — brand contract unclear; pre-req for v1.0 freeze (#92).\n\n## Resolution\n\nResolved by PR #208 (merge commit `0f7da6a`) on 2026-05-02. The accepted decision is [ADR-0024 — Lock the Specorator and agentic-workflow naming contract](https://github.com/Luis85/agentic-workflow/blob/main/docs/adr/0024-lock-specorator-agentic-workflow-naming-contract.md): Specorator is the product/workflow method; `agentic-workflow` remains the repository and package identity.\n\n## Problem\n\nThe product is named **Specorator**. The repo is named **agentic-workflow**. The npm package is `@luis85/agentic-workflow`. Public surfaces are inconsistent:\n\n- `README.md` title: \"Specorator — Agentic Development Workflow\"\n- `package.json#name`: `@luis85/agentic-workflow`\n- GitHub URL: `Luis85/agentic-workflow`\n- `sites/index.html:42`: \"the `agentic-workflow` repo\"\n- `docs/specorator-product/` exists (calling the product Specorator)\n- `docs/steering/` exists (downstream-project steering templates)\n- No ADR locks the dual-name contract.\n\n## Why it matters\n\n- Adopters search \"Specorator\" on npm/GitHub and find nothing.\n- v1.0 is meant to be the **stable** release adopters depend on. Brand renaming after v1.0 is breaking.\n- ADR-0011 (project-scaffolding) implies adopters install Specorator into their own projects — they need a single name to reference.\n\n## Options weighed in the ADR\n\n1. **Rename repo to `Specorator`**, repoint `package.json#name` to `@luis85/specorator`, add redirect in old repo. Highest disruption but cleanest brand.\n2. **Lock dual-name contract**: Specorator = product, `agentic-workflow` = repo + package. Chosen in ADR-0024.\n3. **Drop \"Specorator\"** — simplify to just \"Agentic Workflow\". Loses positioning work in `docs/specorator-product/`.\n\n## Acceptance\n\n- [x] File ADR (record-decision) capturing the chosen naming contract.\n- [x] Update affected surfaces in one PR: README hero, `sites/index.html`, package metadata, `docs/specorator-product/`, glossary.\n- [x] Decision logged in `memory/constitution.md` if it changes the project identity. Not required: ADR-0024 preserves the existing product/package split rather than changing constitutional principles.\n\n## Pointers\n\n- [`README.md`](https://github.com/Luis85/agentic-workflow/blob/main/README.md)\n- [`package.json`](https://github.com/Luis85/agentic-workflow/blob/main/package.json)\n- [`docs/specorator-product/README.md`](https://github.com/Luis85/agentic-workflow/blob/main/docs/specorator-product/README.md)\n- [`sites/index.html`](https://github.com/Luis85/agentic-workflow/blob/main/sites/index.html)\n\nHard prerequisite for #92 (v1.0 stability commitments).",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/186/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/186/timeline",
        "performed_via_github_app": null,
        "state_reason": "completed",
        "pinned_comment": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25094319004,
      "node_id": "LE_lADOSNUxQM8AAAABBGaE1c8AAAAF17zrnA",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25094319004",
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
      "created_at": "2026-05-02T13:41:23Z",
      "label": {
        "name": "P1",
        "color": "b60205"
      },
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/186",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/186/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/186/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/186/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/issues/186",
        "id": 4368794837,
        "node_id": "I_kwDOSNUxQM8AAAABBGaE1Q",
        "number": 186,
        "title": "chore(P1): File ADR for Specorator vs agentic-workflow naming contract",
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
            "id": 10796282324,
            "node_id": "LA_kwDOSNUxQM8AAAACg4Ix1A",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/documentation",
            "name": "documentation",
            "color": "0075ca",
            "default": true,
            "description": "Improvements or additions to documentation"
          },
          {
            "id": 10796282344,
            "node_id": "LA_kwDOSNUxQM8AAAACg4Ix6A",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/enhancement",
            "name": "enhancement",
            "color": "a2eeef",
            "default": true,
            "description": "New feature or request"
          },
          {
            "id": 10845759248,
            "node_id": "LA_kwDOSNUxQM8AAAAChnUnEA",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/P1",
            "name": "P1",
            "color": "b60205",
            "default": false,
            "description": "Critical / blocks current release"
          }
        ],
        "state": "closed",
        "locked": false,
        "assignees": [],
        "milestone": null,
        "comments": 0,
        "created_at": "2026-05-02T11:39:08Z",
        "updated_at": "2026-05-02T13:57:17Z",
        "closed_at": "2026-05-02T13:53:25Z",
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
        "body": "**Severity:** P1 — brand contract unclear; pre-req for v1.0 freeze (#92).\n\n## Resolution\n\nResolved by PR #208 (merge commit `0f7da6a`) on 2026-05-02. The accepted decision is [ADR-0024 — Lock the Specorator and agentic-workflow naming contract](https://github.com/Luis85/agentic-workflow/blob/main/docs/adr/0024-lock-specorator-agentic-workflow-naming-contract.md): Specorator is the product/workflow method; `agentic-workflow` remains the repository and package identity.\n\n## Problem\n\nThe product is named **Specorator**. The repo is named **agentic-workflow**. The npm package is `@luis85/agentic-workflow`. Public surfaces are inconsistent:\n\n- `README.md` title: \"Specorator — Agentic Development Workflow\"\n- `package.json#name`: `@luis85/agentic-workflow`\n- GitHub URL: `Luis85/agentic-workflow`\n- `sites/index.html:42`: \"the `agentic-workflow` repo\"\n- `docs/specorator-product/` exists (calling the product Specorator)\n- `docs/steering/` exists (downstream-project steering templates)\n- No ADR locks the dual-name contract.\n\n## Why it matters\n\n- Adopters search \"Specorator\" on npm/GitHub and find nothing.\n- v1.0 is meant to be the **stable** release adopters depend on. Brand renaming after v1.0 is breaking.\n- ADR-0011 (project-scaffolding) implies adopters install Specorator into their own projects — they need a single name to reference.\n\n## Options weighed in the ADR\n\n1. **Rename repo to `Specorator`**, repoint `package.json#name` to `@luis85/specorator`, add redirect in old repo. Highest disruption but cleanest brand.\n2. **Lock dual-name contract**: Specorator = product, `agentic-workflow` = repo + package. Chosen in ADR-0024.\n3. **Drop \"Specorator\"** — simplify to just \"Agentic Workflow\". Loses positioning work in `docs/specorator-product/`.\n\n## Acceptance\n\n- [x] File ADR (record-decision) capturing the chosen naming contract.\n- [x] Update affected surfaces in one PR: README hero, `sites/index.html`, package metadata, `docs/specorator-product/`, glossary.\n- [x] Decision logged in `memory/constitution.md` if it changes the project identity. Not required: ADR-0024 preserves the existing product/package split rather than changing constitutional principles.\n\n## Pointers\n\n- [`README.md`](https://github.com/Luis85/agentic-workflow/blob/main/README.md)\n- [`package.json`](https://github.com/Luis85/agentic-workflow/blob/main/package.json)\n- [`docs/specorator-product/README.md`](https://github.com/Luis85/agentic-workflow/blob/main/docs/specorator-product/README.md)\n- [`sites/index.html`](https://github.com/Luis85/agentic-workflow/blob/main/sites/index.html)\n\nHard prerequisite for #92 (v1.0 stability commitments).",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/186/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/186/timeline",
        "performed_via_github_app": null,
        "state_reason": "completed",
        "pinned_comment": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25093233857,
      "node_id": "LE_lADOSNUxQM8AAAABBGaE1c8AAAAF16xcwQ",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25093233857",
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
      "created_at": "2026-05-02T11:39:10Z",
      "label": {
        "name": "enhancement",
        "color": "a2eeef"
      },
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/186",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/186/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/186/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/186/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/issues/186",
        "id": 4368794837,
        "node_id": "I_kwDOSNUxQM8AAAABBGaE1Q",
        "number": 186,
        "title": "chore(P1): File ADR for Specorator vs agentic-workflow naming contract",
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
            "id": 10796282324,
            "node_id": "LA_kwDOSNUxQM8AAAACg4Ix1A",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/documentation",
            "name": "documentation",
            "color": "0075ca",
            "default": true,
            "description": "Improvements or additions to documentation"
          },
          {
            "id": 10796282344,
            "node_id": "LA_kwDOSNUxQM8AAAACg4Ix6A",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/enhancement",
            "name": "enhancement",
            "color": "a2eeef",
            "default": true,
            "description": "New feature or request"
          },
          {
            "id": 10845759248,
            "node_id": "LA_kwDOSNUxQM8AAAAChnUnEA",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/P1",
            "name": "P1",
            "color": "b60205",
            "default": false,
            "description": "Critical / blocks current release"
          }
        ],
        "state": "closed",
        "locked": false,
        "assignees": [],
        "milestone": null,
        "comments": 0,
        "created_at": "2026-05-02T11:39:08Z",
        "updated_at": "2026-05-02T13:57:17Z",
        "closed_at": "2026-05-02T13:53:25Z",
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
        "body": "**Severity:** P1 — brand contract unclear; pre-req for v1.0 freeze (#92).\n\n## Resolution\n\nResolved by PR #208 (merge commit `0f7da6a`) on 2026-05-02. The accepted decision is [ADR-0024 — Lock the Specorator and agentic-workflow naming contract](https://github.com/Luis85/agentic-workflow/blob/main/docs/adr/0024-lock-specorator-agentic-workflow-naming-contract.md): Specorator is the product/workflow method; `agentic-workflow` remains the repository and package identity.\n\n## Problem\n\nThe product is named **Specorator**. The repo is named **agentic-workflow**. The npm package is `@luis85/agentic-workflow`. Public surfaces are inconsistent:\n\n- `README.md` title: \"Specorator — Agentic Development Workflow\"\n- `package.json#name`: `@luis85/agentic-workflow`\n- GitHub URL: `Luis85/agentic-workflow`\n- `sites/index.html:42`: \"the `agentic-workflow` repo\"\n- `docs/specorator-product/` exists (calling the product Specorator)\n- `docs/steering/` exists (downstream-project steering templates)\n- No ADR locks the dual-name contract.\n\n## Why it matters\n\n- Adopters search \"Specorator\" on npm/GitHub and find nothing.\n- v1.0 is meant to be the **stable** release adopters depend on. Brand renaming after v1.0 is breaking.\n- ADR-0011 (project-scaffolding) implies adopters install Specorator into their own projects — they need a single name to reference.\n\n## Options weighed in the ADR\n\n1. **Rename repo to `Specorator`**, repoint `package.json#name` to `@luis85/specorator`, add redirect in old repo. Highest disruption but cleanest brand.\n2. **Lock dual-name contract**: Specorator = product, `agentic-workflow` = repo + package. Chosen in ADR-0024.\n3. **Drop \"Specorator\"** — simplify to just \"Agentic Workflow\". Loses positioning work in `docs/specorator-product/`.\n\n## Acceptance\n\n- [x] File ADR (record-decision) capturing the chosen naming contract.\n- [x] Update affected surfaces in one PR: README hero, `sites/index.html`, package metadata, `docs/specorator-product/`, glossary.\n- [x] Decision logged in `memory/constitution.md` if it changes the project identity. Not required: ADR-0024 preserves the existing product/package split rather than changing constitutional principles.\n\n## Pointers\n\n- [`README.md`](https://github.com/Luis85/agentic-workflow/blob/main/README.md)\n- [`package.json`](https://github.com/Luis85/agentic-workflow/blob/main/package.json)\n- [`docs/specorator-product/README.md`](https://github.com/Luis85/agentic-workflow/blob/main/docs/specorator-product/README.md)\n- [`sites/index.html`](https://github.com/Luis85/agentic-workflow/blob/main/sites/index.html)\n\nHard prerequisite for #92 (v1.0 stability commitments).",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/186/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/186/timeline",
        "performed_via_github_app": null,
        "state_reason": "completed",
        "pinned_comment": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25093233844,
      "node_id": "LE_lADOSNUxQM8AAAABBGaE1c8AAAAF16xctA",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25093233844",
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
      "created_at": "2026-05-02T11:39:09Z",
      "label": {
        "name": "documentation",
        "color": "0075ca"
      },
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/186",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/186/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/186/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/186/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/issues/186",
        "id": 4368794837,
        "node_id": "I_kwDOSNUxQM8AAAABBGaE1Q",
        "number": 186,
        "title": "chore(P1): File ADR for Specorator vs agentic-workflow naming contract",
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
            "id": 10796282324,
            "node_id": "LA_kwDOSNUxQM8AAAACg4Ix1A",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/documentation",
            "name": "documentation",
            "color": "0075ca",
            "default": true,
            "description": "Improvements or additions to documentation"
          },
          {
            "id": 10796282344,
            "node_id": "LA_kwDOSNUxQM8AAAACg4Ix6A",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/enhancement",
            "name": "enhancement",
            "color": "a2eeef",
            "default": true,
            "description": "New feature or request"
          },
          {
            "id": 10845759248,
            "node_id": "LA_kwDOSNUxQM8AAAAChnUnEA",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/P1",
            "name": "P1",
            "color": "b60205",
            "default": false,
            "description": "Critical / blocks current release"
          }
        ],
        "state": "closed",
        "locked": false,
        "assignees": [],
        "milestone": null,
        "comments": 0,
        "created_at": "2026-05-02T11:39:08Z",
        "updated_at": "2026-05-02T13:57:17Z",
        "closed_at": "2026-05-02T13:53:25Z",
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
        "body": "**Severity:** P1 — brand contract unclear; pre-req for v1.0 freeze (#92).\n\n## Resolution\n\nResolved by PR #208 (merge commit `0f7da6a`) on 2026-05-02. The accepted decision is [ADR-0024 — Lock the Specorator and agentic-workflow naming contract](https://github.com/Luis85/agentic-workflow/blob/main/docs/adr/0024-lock-specorator-agentic-workflow-naming-contract.md): Specorator is the product/workflow method; `agentic-workflow` remains the repository and package identity.\n\n## Problem\n\nThe product is named **Specorator**. The repo is named **agentic-workflow**. The npm package is `@luis85/agentic-workflow`. Public surfaces are inconsistent:\n\n- `README.md` title: \"Specorator — Agentic Development Workflow\"\n- `package.json#name`: `@luis85/agentic-workflow`\n- GitHub URL: `Luis85/agentic-workflow`\n- `sites/index.html:42`: \"the `agentic-workflow` repo\"\n- `docs/specorator-product/` exists (calling the product Specorator)\n- `docs/steering/` exists (downstream-project steering templates)\n- No ADR locks the dual-name contract.\n\n## Why it matters\n\n- Adopters search \"Specorator\" on npm/GitHub and find nothing.\n- v1.0 is meant to be the **stable** release adopters depend on. Brand renaming after v1.0 is breaking.\n- ADR-0011 (project-scaffolding) implies adopters install Specorator into their own projects — they need a single name to reference.\n\n## Options weighed in the ADR\n\n1. **Rename repo to `Specorator`**, repoint `package.json#name` to `@luis85/specorator`, add redirect in old repo. Highest disruption but cleanest brand.\n2. **Lock dual-name contract**: Specorator = product, `agentic-workflow` = repo + package. Chosen in ADR-0024.\n3. **Drop \"Specorator\"** — simplify to just \"Agentic Workflow\". Loses positioning work in `docs/specorator-product/`.\n\n## Acceptance\n\n- [x] File ADR (record-decision) capturing the chosen naming contract.\n- [x] Update affected surfaces in one PR: README hero, `sites/index.html`, package metadata, `docs/specorator-product/`, glossary.\n- [x] Decision logged in `memory/constitution.md` if it changes the project identity. Not required: ADR-0024 preserves the existing product/package split rather than changing constitutional principles.\n\n## Pointers\n\n- [`README.md`](https://github.com/Luis85/agentic-workflow/blob/main/README.md)\n- [`package.json`](https://github.com/Luis85/agentic-workflow/blob/main/package.json)\n- [`docs/specorator-product/README.md`](https://github.com/Luis85/agentic-workflow/blob/main/docs/specorator-product/README.md)\n- [`sites/index.html`](https://github.com/Luis85/agentic-workflow/blob/main/sites/index.html)\n\nHard prerequisite for #92 (v1.0 stability commitments).",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/186/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/186/timeline",
        "performed_via_github_app": null,
        "state_reason": "completed",
        "pinned_comment": null
      },
      "performed_via_github_app": null
    }
  ]
}
```

</details>
