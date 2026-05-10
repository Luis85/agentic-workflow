---
number: 187
kind: issue
type: issue
type_locked: false
title: "bug(P1): ADR-0019 slot collision blocks v0.8.1 product-box plan"
aliases:
  - "bug(P1): ADR-0019 slot collision blocks v0.8.1 product-box plan"
state: closed
state_reason: completed
url: https://github.com/Luis85/agentic-workflow/issues/187
author: Luis85
labels:
  - bug
  - v0.8.1
milestone: null
assignees: []
created_at: 2026-05-02T11:39:09Z
updated_at: 2026-05-02T13:35:08Z
closed_at: 2026-05-02T13:35:08Z
comments_count: 0
events_count: 3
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
  - bug
  - v0.8.1
  - kind/issue
  - type/issue
  - status/cancelled
---

# bug(P1): ADR-0019 slot collision blocks v0.8.1 product-box plan

Source: https://github.com/Luis85/agentic-workflow/issues/187

## Body

**Severity:** P1 — blocks v0.8.1 product-box plan execution (#145).

## Problem

`docs/superpowers/plans/2026-05-01-product-box.md` Chunk 1 reserves `ADR-0019` for the product-box ADR. Slot is taken:

- `docs/adr/0019-add-design-track.md` exists on `main`.
- ADR-0020 = release branch strategy (PR #156).
- ADR-0021 = fresh-surface release package (PR #157).
- ADR-0022 already reserved by #183 issue-breakdown plan.

## Impact

Plan Chunk 1 Task `1.3` will fail when the product-box implementer tries to create `docs/adr/0019-add-product-box-feature.md`. Same risk for the issue-breakdown plan if both proceed in parallel without an allocation contract.

## Root cause

ADR slots are reserved in long-lived plan documents but not registered anywhere central. Two parallel plans can both reserve the same number; collisions are detected only at implementation time.

## Acceptance

- [ ] Re-allocate product-box ADR to next free slot (≥ 0023 at time of execution).
- [ ] Update plan + design spec + #145 issue body cross-refs.
- [ ] Decide on a soft contract for ADR-slot allocation:
  - Option A — `record-decision` skill writes the slot to a registry file (`tools/adr-registry.yml`?) at *plan-time*, not execution-time.
  - Option B — Plans use placeholder `ADR-NEXT` and the implementing PR gets the next free number.
  - Option C — Status quo + manual collision-check at PR open.
- [ ] If A or B: file follow-up implementation issue.
- [ ] If C: add a short note in `docs/adr/README.md` reminding plan authors to verify free slot at PR-open.

## Pointers

- [`docs/superpowers/plans/2026-05-01-product-box.md`](https://github.com/Luis85/agentic-workflow/blob/main/docs/superpowers/plans/2026-05-01-product-box.md)
- [`docs/adr/`](https://github.com/Luis85/agentic-workflow/tree/main/docs/adr) — slots 0019–0022 occupied/reserved
- Issue #145 — product-box tracker (now flagged blocked)

Blocks #145.

## Comments
_No comments._

## Issue Events

```json
[
  {
    "id": 25094265481,
    "node_id": "CE_lADOSNUxQM8AAAABBGaFAc8AAAAF17waiQ",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25094265481",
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
    "created_at": "2026-05-02T13:35:08Z",
    "state_reason": null,
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/187",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/187/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/187/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/187/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/issues/187",
      "id": 4368794881,
      "node_id": "I_kwDOSNUxQM8AAAABBGaFAQ",
      "number": 187,
      "title": "bug(P1): ADR-0019 slot collision blocks v0.8.1 product-box plan",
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
          "id": 10796282314,
          "node_id": "LA_kwDOSNUxQM8AAAACg4Ixyg",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/bug",
          "name": "bug",
          "color": "d73a4a",
          "default": true,
          "description": "Something isn't working"
        },
        {
          "id": 10841685271,
          "node_id": "LA_kwDOSNUxQM8AAAAChjb9Fw",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/v0.8.1",
          "name": "v0.8.1",
          "color": "ededed",
          "default": false,
          "description": "v0.8.1 patch release"
        }
      ],
      "state": "closed",
      "locked": false,
      "assignees": [],
      "milestone": null,
      "comments": 0,
      "created_at": "2026-05-02T11:39:09Z",
      "updated_at": "2026-05-02T13:35:08Z",
      "closed_at": "2026-05-02T13:35:08Z",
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
      "body": "**Severity:** P1 — blocks v0.8.1 product-box plan execution (#145).\n\n## Problem\n\n`docs/superpowers/plans/2026-05-01-product-box.md` Chunk 1 reserves `ADR-0019` for the product-box ADR. Slot is taken:\n\n- `docs/adr/0019-add-design-track.md` exists on `main`.\n- ADR-0020 = release branch strategy (PR #156).\n- ADR-0021 = fresh-surface release package (PR #157).\n- ADR-0022 already reserved by #183 issue-breakdown plan.\n\n## Impact\n\nPlan Chunk 1 Task `1.3` will fail when the product-box implementer tries to create `docs/adr/0019-add-product-box-feature.md`. Same risk for the issue-breakdown plan if both proceed in parallel without an allocation contract.\n\n## Root cause\n\nADR slots are reserved in long-lived plan documents but not registered anywhere central. Two parallel plans can both reserve the same number; collisions are detected only at implementation time.\n\n## Acceptance\n\n- [ ] Re-allocate product-box ADR to next free slot (≥ 0023 at time of execution).\n- [ ] Update plan + design spec + #145 issue body cross-refs.\n- [ ] Decide on a soft contract for ADR-slot allocation:\n  - Option A — `record-decision` skill writes the slot to a registry file (`tools/adr-registry.yml`?) at *plan-time*, not execution-time.\n  - Option B — Plans use placeholder `ADR-NEXT` and the implementing PR gets the next free number.\n  - Option C — Status quo + manual collision-check at PR open.\n- [ ] If A or B: file follow-up implementation issue.\n- [ ] If C: add a short note in `docs/adr/README.md` reminding plan authors to verify free slot at PR-open.\n\n## Pointers\n\n- [`docs/superpowers/plans/2026-05-01-product-box.md`](https://github.com/Luis85/agentic-workflow/blob/main/docs/superpowers/plans/2026-05-01-product-box.md)\n- [`docs/adr/`](https://github.com/Luis85/agentic-workflow/tree/main/docs/adr) — slots 0019–0022 occupied/reserved\n- Issue #145 — product-box tracker (now flagged blocked)\n\nBlocks #145.\n",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/187/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/187/timeline",
      "performed_via_github_app": null,
      "state_reason": "completed",
      "pinned_comment": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25093233937,
    "node_id": "LE_lADOSNUxQM8AAAABBGaFAc8AAAAF16xdEQ",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25093233937",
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
      "name": "v0.8.1",
      "color": "ededed"
    },
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/187",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/187/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/187/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/187/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/issues/187",
      "id": 4368794881,
      "node_id": "I_kwDOSNUxQM8AAAABBGaFAQ",
      "number": 187,
      "title": "bug(P1): ADR-0019 slot collision blocks v0.8.1 product-box plan",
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
          "id": 10796282314,
          "node_id": "LA_kwDOSNUxQM8AAAACg4Ixyg",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/bug",
          "name": "bug",
          "color": "d73a4a",
          "default": true,
          "description": "Something isn't working"
        },
        {
          "id": 10841685271,
          "node_id": "LA_kwDOSNUxQM8AAAAChjb9Fw",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/v0.8.1",
          "name": "v0.8.1",
          "color": "ededed",
          "default": false,
          "description": "v0.8.1 patch release"
        }
      ],
      "state": "closed",
      "locked": false,
      "assignees": [],
      "milestone": null,
      "comments": 0,
      "created_at": "2026-05-02T11:39:09Z",
      "updated_at": "2026-05-02T13:35:08Z",
      "closed_at": "2026-05-02T13:35:08Z",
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
      "body": "**Severity:** P1 — blocks v0.8.1 product-box plan execution (#145).\n\n## Problem\n\n`docs/superpowers/plans/2026-05-01-product-box.md` Chunk 1 reserves `ADR-0019` for the product-box ADR. Slot is taken:\n\n- `docs/adr/0019-add-design-track.md` exists on `main`.\n- ADR-0020 = release branch strategy (PR #156).\n- ADR-0021 = fresh-surface release package (PR #157).\n- ADR-0022 already reserved by #183 issue-breakdown plan.\n\n## Impact\n\nPlan Chunk 1 Task `1.3` will fail when the product-box implementer tries to create `docs/adr/0019-add-product-box-feature.md`. Same risk for the issue-breakdown plan if both proceed in parallel without an allocation contract.\n\n## Root cause\n\nADR slots are reserved in long-lived plan documents but not registered anywhere central. Two parallel plans can both reserve the same number; collisions are detected only at implementation time.\n\n## Acceptance\n\n- [ ] Re-allocate product-box ADR to next free slot (≥ 0023 at time of execution).\n- [ ] Update plan + design spec + #145 issue body cross-refs.\n- [ ] Decide on a soft contract for ADR-slot allocation:\n  - Option A — `record-decision` skill writes the slot to a registry file (`tools/adr-registry.yml`?) at *plan-time*, not execution-time.\n  - Option B — Plans use placeholder `ADR-NEXT` and the implementing PR gets the next free number.\n  - Option C — Status quo + manual collision-check at PR open.\n- [ ] If A or B: file follow-up implementation issue.\n- [ ] If C: add a short note in `docs/adr/README.md` reminding plan authors to verify free slot at PR-open.\n\n## Pointers\n\n- [`docs/superpowers/plans/2026-05-01-product-box.md`](https://github.com/Luis85/agentic-workflow/blob/main/docs/superpowers/plans/2026-05-01-product-box.md)\n- [`docs/adr/`](https://github.com/Luis85/agentic-workflow/tree/main/docs/adr) — slots 0019–0022 occupied/reserved\n- Issue #145 — product-box tracker (now flagged blocked)\n\nBlocks #145.\n",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/187/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/187/timeline",
      "performed_via_github_app": null,
      "state_reason": "completed",
      "pinned_comment": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25093233918,
    "node_id": "LE_lADOSNUxQM8AAAABBGaFAc8AAAAF16xc_g",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25093233918",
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
      "name": "bug",
      "color": "d73a4a"
    },
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/187",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/187/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/187/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/187/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/issues/187",
      "id": 4368794881,
      "node_id": "I_kwDOSNUxQM8AAAABBGaFAQ",
      "number": 187,
      "title": "bug(P1): ADR-0019 slot collision blocks v0.8.1 product-box plan",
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
          "id": 10796282314,
          "node_id": "LA_kwDOSNUxQM8AAAACg4Ixyg",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/bug",
          "name": "bug",
          "color": "d73a4a",
          "default": true,
          "description": "Something isn't working"
        },
        {
          "id": 10841685271,
          "node_id": "LA_kwDOSNUxQM8AAAAChjb9Fw",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/v0.8.1",
          "name": "v0.8.1",
          "color": "ededed",
          "default": false,
          "description": "v0.8.1 patch release"
        }
      ],
      "state": "closed",
      "locked": false,
      "assignees": [],
      "milestone": null,
      "comments": 0,
      "created_at": "2026-05-02T11:39:09Z",
      "updated_at": "2026-05-02T13:35:08Z",
      "closed_at": "2026-05-02T13:35:08Z",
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
      "body": "**Severity:** P1 — blocks v0.8.1 product-box plan execution (#145).\n\n## Problem\n\n`docs/superpowers/plans/2026-05-01-product-box.md` Chunk 1 reserves `ADR-0019` for the product-box ADR. Slot is taken:\n\n- `docs/adr/0019-add-design-track.md` exists on `main`.\n- ADR-0020 = release branch strategy (PR #156).\n- ADR-0021 = fresh-surface release package (PR #157).\n- ADR-0022 already reserved by #183 issue-breakdown plan.\n\n## Impact\n\nPlan Chunk 1 Task `1.3` will fail when the product-box implementer tries to create `docs/adr/0019-add-product-box-feature.md`. Same risk for the issue-breakdown plan if both proceed in parallel without an allocation contract.\n\n## Root cause\n\nADR slots are reserved in long-lived plan documents but not registered anywhere central. Two parallel plans can both reserve the same number; collisions are detected only at implementation time.\n\n## Acceptance\n\n- [ ] Re-allocate product-box ADR to next free slot (≥ 0023 at time of execution).\n- [ ] Update plan + design spec + #145 issue body cross-refs.\n- [ ] Decide on a soft contract for ADR-slot allocation:\n  - Option A — `record-decision` skill writes the slot to a registry file (`tools/adr-registry.yml`?) at *plan-time*, not execution-time.\n  - Option B — Plans use placeholder `ADR-NEXT` and the implementing PR gets the next free number.\n  - Option C — Status quo + manual collision-check at PR open.\n- [ ] If A or B: file follow-up implementation issue.\n- [ ] If C: add a short note in `docs/adr/README.md` reminding plan authors to verify free slot at PR-open.\n\n## Pointers\n\n- [`docs/superpowers/plans/2026-05-01-product-box.md`](https://github.com/Luis85/agentic-workflow/blob/main/docs/superpowers/plans/2026-05-01-product-box.md)\n- [`docs/adr/`](https://github.com/Luis85/agentic-workflow/tree/main/docs/adr) — slots 0019–0022 occupied/reserved\n- Issue #145 — product-box tracker (now flagged blocked)\n\nBlocks #145.\n",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/187/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/187/timeline",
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
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/187",
    "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
    "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/187/labels{/name}",
    "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/187/comments",
    "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/187/events",
    "html_url": "https://github.com/Luis85/agentic-workflow/issues/187",
    "id": 4368794881,
    "node_id": "I_kwDOSNUxQM8AAAABBGaFAQ",
    "number": 187,
    "title": "bug(P1): ADR-0019 slot collision blocks v0.8.1 product-box plan",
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
        "id": 10796282314,
        "node_id": "LA_kwDOSNUxQM8AAAACg4Ixyg",
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/bug",
        "name": "bug",
        "color": "d73a4a",
        "default": true,
        "description": "Something isn't working"
      },
      {
        "id": 10841685271,
        "node_id": "LA_kwDOSNUxQM8AAAAChjb9Fw",
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/v0.8.1",
        "name": "v0.8.1",
        "color": "ededed",
        "default": false,
        "description": "v0.8.1 patch release"
      }
    ],
    "state": "closed",
    "locked": false,
    "assignees": [],
    "milestone": null,
    "comments": 0,
    "created_at": "2026-05-02T11:39:09Z",
    "updated_at": "2026-05-02T13:35:08Z",
    "closed_at": "2026-05-02T13:35:08Z",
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
    "body": "**Severity:** P1 — blocks v0.8.1 product-box plan execution (#145).\n\n## Problem\n\n`docs/superpowers/plans/2026-05-01-product-box.md` Chunk 1 reserves `ADR-0019` for the product-box ADR. Slot is taken:\n\n- `docs/adr/0019-add-design-track.md` exists on `main`.\n- ADR-0020 = release branch strategy (PR #156).\n- ADR-0021 = fresh-surface release package (PR #157).\n- ADR-0022 already reserved by #183 issue-breakdown plan.\n\n## Impact\n\nPlan Chunk 1 Task `1.3` will fail when the product-box implementer tries to create `docs/adr/0019-add-product-box-feature.md`. Same risk for the issue-breakdown plan if both proceed in parallel without an allocation contract.\n\n## Root cause\n\nADR slots are reserved in long-lived plan documents but not registered anywhere central. Two parallel plans can both reserve the same number; collisions are detected only at implementation time.\n\n## Acceptance\n\n- [ ] Re-allocate product-box ADR to next free slot (≥ 0023 at time of execution).\n- [ ] Update plan + design spec + #145 issue body cross-refs.\n- [ ] Decide on a soft contract for ADR-slot allocation:\n  - Option A — `record-decision` skill writes the slot to a registry file (`tools/adr-registry.yml`?) at *plan-time*, not execution-time.\n  - Option B — Plans use placeholder `ADR-NEXT` and the implementing PR gets the next free number.\n  - Option C — Status quo + manual collision-check at PR open.\n- [ ] If A or B: file follow-up implementation issue.\n- [ ] If C: add a short note in `docs/adr/README.md` reminding plan authors to verify free slot at PR-open.\n\n## Pointers\n\n- [`docs/superpowers/plans/2026-05-01-product-box.md`](https://github.com/Luis85/agentic-workflow/blob/main/docs/superpowers/plans/2026-05-01-product-box.md)\n- [`docs/adr/`](https://github.com/Luis85/agentic-workflow/tree/main/docs/adr) — slots 0019–0022 occupied/reserved\n- Issue #145 — product-box tracker (now flagged blocked)\n\nBlocks #145.\n",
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
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/187/reactions",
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
    "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/187/timeline",
    "performed_via_github_app": null,
    "state_reason": "completed",
    "pinned_comment": null
  },
  "comments": [],
  "events": [
    {
      "id": 25094265481,
      "node_id": "CE_lADOSNUxQM8AAAABBGaFAc8AAAAF17waiQ",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25094265481",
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
      "created_at": "2026-05-02T13:35:08Z",
      "state_reason": null,
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/187",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/187/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/187/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/187/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/issues/187",
        "id": 4368794881,
        "node_id": "I_kwDOSNUxQM8AAAABBGaFAQ",
        "number": 187,
        "title": "bug(P1): ADR-0019 slot collision blocks v0.8.1 product-box plan",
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
            "id": 10796282314,
            "node_id": "LA_kwDOSNUxQM8AAAACg4Ixyg",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/bug",
            "name": "bug",
            "color": "d73a4a",
            "default": true,
            "description": "Something isn't working"
          },
          {
            "id": 10841685271,
            "node_id": "LA_kwDOSNUxQM8AAAAChjb9Fw",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/v0.8.1",
            "name": "v0.8.1",
            "color": "ededed",
            "default": false,
            "description": "v0.8.1 patch release"
          }
        ],
        "state": "closed",
        "locked": false,
        "assignees": [],
        "milestone": null,
        "comments": 0,
        "created_at": "2026-05-02T11:39:09Z",
        "updated_at": "2026-05-02T13:35:08Z",
        "closed_at": "2026-05-02T13:35:08Z",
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
        "body": "**Severity:** P1 — blocks v0.8.1 product-box plan execution (#145).\n\n## Problem\n\n`docs/superpowers/plans/2026-05-01-product-box.md` Chunk 1 reserves `ADR-0019` for the product-box ADR. Slot is taken:\n\n- `docs/adr/0019-add-design-track.md` exists on `main`.\n- ADR-0020 = release branch strategy (PR #156).\n- ADR-0021 = fresh-surface release package (PR #157).\n- ADR-0022 already reserved by #183 issue-breakdown plan.\n\n## Impact\n\nPlan Chunk 1 Task `1.3` will fail when the product-box implementer tries to create `docs/adr/0019-add-product-box-feature.md`. Same risk for the issue-breakdown plan if both proceed in parallel without an allocation contract.\n\n## Root cause\n\nADR slots are reserved in long-lived plan documents but not registered anywhere central. Two parallel plans can both reserve the same number; collisions are detected only at implementation time.\n\n## Acceptance\n\n- [ ] Re-allocate product-box ADR to next free slot (≥ 0023 at time of execution).\n- [ ] Update plan + design spec + #145 issue body cross-refs.\n- [ ] Decide on a soft contract for ADR-slot allocation:\n  - Option A — `record-decision` skill writes the slot to a registry file (`tools/adr-registry.yml`?) at *plan-time*, not execution-time.\n  - Option B — Plans use placeholder `ADR-NEXT` and the implementing PR gets the next free number.\n  - Option C — Status quo + manual collision-check at PR open.\n- [ ] If A or B: file follow-up implementation issue.\n- [ ] If C: add a short note in `docs/adr/README.md` reminding plan authors to verify free slot at PR-open.\n\n## Pointers\n\n- [`docs/superpowers/plans/2026-05-01-product-box.md`](https://github.com/Luis85/agentic-workflow/blob/main/docs/superpowers/plans/2026-05-01-product-box.md)\n- [`docs/adr/`](https://github.com/Luis85/agentic-workflow/tree/main/docs/adr) — slots 0019–0022 occupied/reserved\n- Issue #145 — product-box tracker (now flagged blocked)\n\nBlocks #145.\n",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/187/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/187/timeline",
        "performed_via_github_app": null,
        "state_reason": "completed",
        "pinned_comment": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25093233937,
      "node_id": "LE_lADOSNUxQM8AAAABBGaFAc8AAAAF16xdEQ",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25093233937",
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
        "name": "v0.8.1",
        "color": "ededed"
      },
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/187",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/187/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/187/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/187/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/issues/187",
        "id": 4368794881,
        "node_id": "I_kwDOSNUxQM8AAAABBGaFAQ",
        "number": 187,
        "title": "bug(P1): ADR-0019 slot collision blocks v0.8.1 product-box plan",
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
            "id": 10796282314,
            "node_id": "LA_kwDOSNUxQM8AAAACg4Ixyg",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/bug",
            "name": "bug",
            "color": "d73a4a",
            "default": true,
            "description": "Something isn't working"
          },
          {
            "id": 10841685271,
            "node_id": "LA_kwDOSNUxQM8AAAAChjb9Fw",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/v0.8.1",
            "name": "v0.8.1",
            "color": "ededed",
            "default": false,
            "description": "v0.8.1 patch release"
          }
        ],
        "state": "closed",
        "locked": false,
        "assignees": [],
        "milestone": null,
        "comments": 0,
        "created_at": "2026-05-02T11:39:09Z",
        "updated_at": "2026-05-02T13:35:08Z",
        "closed_at": "2026-05-02T13:35:08Z",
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
        "body": "**Severity:** P1 — blocks v0.8.1 product-box plan execution (#145).\n\n## Problem\n\n`docs/superpowers/plans/2026-05-01-product-box.md` Chunk 1 reserves `ADR-0019` for the product-box ADR. Slot is taken:\n\n- `docs/adr/0019-add-design-track.md` exists on `main`.\n- ADR-0020 = release branch strategy (PR #156).\n- ADR-0021 = fresh-surface release package (PR #157).\n- ADR-0022 already reserved by #183 issue-breakdown plan.\n\n## Impact\n\nPlan Chunk 1 Task `1.3` will fail when the product-box implementer tries to create `docs/adr/0019-add-product-box-feature.md`. Same risk for the issue-breakdown plan if both proceed in parallel without an allocation contract.\n\n## Root cause\n\nADR slots are reserved in long-lived plan documents but not registered anywhere central. Two parallel plans can both reserve the same number; collisions are detected only at implementation time.\n\n## Acceptance\n\n- [ ] Re-allocate product-box ADR to next free slot (≥ 0023 at time of execution).\n- [ ] Update plan + design spec + #145 issue body cross-refs.\n- [ ] Decide on a soft contract for ADR-slot allocation:\n  - Option A — `record-decision` skill writes the slot to a registry file (`tools/adr-registry.yml`?) at *plan-time*, not execution-time.\n  - Option B — Plans use placeholder `ADR-NEXT` and the implementing PR gets the next free number.\n  - Option C — Status quo + manual collision-check at PR open.\n- [ ] If A or B: file follow-up implementation issue.\n- [ ] If C: add a short note in `docs/adr/README.md` reminding plan authors to verify free slot at PR-open.\n\n## Pointers\n\n- [`docs/superpowers/plans/2026-05-01-product-box.md`](https://github.com/Luis85/agentic-workflow/blob/main/docs/superpowers/plans/2026-05-01-product-box.md)\n- [`docs/adr/`](https://github.com/Luis85/agentic-workflow/tree/main/docs/adr) — slots 0019–0022 occupied/reserved\n- Issue #145 — product-box tracker (now flagged blocked)\n\nBlocks #145.\n",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/187/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/187/timeline",
        "performed_via_github_app": null,
        "state_reason": "completed",
        "pinned_comment": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25093233918,
      "node_id": "LE_lADOSNUxQM8AAAABBGaFAc8AAAAF16xc_g",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25093233918",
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
        "name": "bug",
        "color": "d73a4a"
      },
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/187",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/187/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/187/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/187/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/issues/187",
        "id": 4368794881,
        "node_id": "I_kwDOSNUxQM8AAAABBGaFAQ",
        "number": 187,
        "title": "bug(P1): ADR-0019 slot collision blocks v0.8.1 product-box plan",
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
            "id": 10796282314,
            "node_id": "LA_kwDOSNUxQM8AAAACg4Ixyg",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/bug",
            "name": "bug",
            "color": "d73a4a",
            "default": true,
            "description": "Something isn't working"
          },
          {
            "id": 10841685271,
            "node_id": "LA_kwDOSNUxQM8AAAAChjb9Fw",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/v0.8.1",
            "name": "v0.8.1",
            "color": "ededed",
            "default": false,
            "description": "v0.8.1 patch release"
          }
        ],
        "state": "closed",
        "locked": false,
        "assignees": [],
        "milestone": null,
        "comments": 0,
        "created_at": "2026-05-02T11:39:09Z",
        "updated_at": "2026-05-02T13:35:08Z",
        "closed_at": "2026-05-02T13:35:08Z",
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
        "body": "**Severity:** P1 — blocks v0.8.1 product-box plan execution (#145).\n\n## Problem\n\n`docs/superpowers/plans/2026-05-01-product-box.md` Chunk 1 reserves `ADR-0019` for the product-box ADR. Slot is taken:\n\n- `docs/adr/0019-add-design-track.md` exists on `main`.\n- ADR-0020 = release branch strategy (PR #156).\n- ADR-0021 = fresh-surface release package (PR #157).\n- ADR-0022 already reserved by #183 issue-breakdown plan.\n\n## Impact\n\nPlan Chunk 1 Task `1.3` will fail when the product-box implementer tries to create `docs/adr/0019-add-product-box-feature.md`. Same risk for the issue-breakdown plan if both proceed in parallel without an allocation contract.\n\n## Root cause\n\nADR slots are reserved in long-lived plan documents but not registered anywhere central. Two parallel plans can both reserve the same number; collisions are detected only at implementation time.\n\n## Acceptance\n\n- [ ] Re-allocate product-box ADR to next free slot (≥ 0023 at time of execution).\n- [ ] Update plan + design spec + #145 issue body cross-refs.\n- [ ] Decide on a soft contract for ADR-slot allocation:\n  - Option A — `record-decision` skill writes the slot to a registry file (`tools/adr-registry.yml`?) at *plan-time*, not execution-time.\n  - Option B — Plans use placeholder `ADR-NEXT` and the implementing PR gets the next free number.\n  - Option C — Status quo + manual collision-check at PR open.\n- [ ] If A or B: file follow-up implementation issue.\n- [ ] If C: add a short note in `docs/adr/README.md` reminding plan authors to verify free slot at PR-open.\n\n## Pointers\n\n- [`docs/superpowers/plans/2026-05-01-product-box.md`](https://github.com/Luis85/agentic-workflow/blob/main/docs/superpowers/plans/2026-05-01-product-box.md)\n- [`docs/adr/`](https://github.com/Luis85/agentic-workflow/tree/main/docs/adr) — slots 0019–0022 occupied/reserved\n- Issue #145 — product-box tracker (now flagged blocked)\n\nBlocks #145.\n",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/187/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/187/timeline",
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
