---
number: 325
kind: issue
type: issue
type_locked: false
title: "chore(templates/specorator): require baseline-capture task before impl tasks for perf-NFR migrations"
aliases:
  - "chore(templates/specorator): require baseline-capture task before impl tasks for perf-NFR migrations"
state: closed
state_reason: completed
url: https://github.com/Luis85/agentic-workflow/issues/325
author: Luis85
labels:
  - enhancement
  - P3
  - track:specorator-improvement
milestone: null
assignees: []
created_at: 2026-05-06T18:35:56Z
updated_at: 2026-05-06T23:14:54Z
closed_at: 2026-05-06T23:14:54Z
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
  - enhancement
  - P3
  - track:specorator-improvement
  - kind/issue
  - type/issue
  - status/cancelled
---

# chore(templates/specorator): require baseline-capture task before impl tasks for perf-NFR migrations

Source: https://github.com/Luis85/agentic-workflow/issues/325

## Body

## Context

Surfaced as R-VITEST-003 during `adopt-vitest` (PR #313, #315 retrospective). NFR-VITEST-001 set "wall time ≤ pre-migration baseline + 25%" but the pre-migration baseline could not be reproduced from the migration branch — the migration commits had already landed. The number was treated as observational only.

For any feature whose NFRs reference a "current performance" baseline (wall time, memory, throughput, latency), the planner should size an explicit **baseline-capture** task that runs BEFORE implementation tasks and records the number in `test-plan.md` (or a dedicated baseline.md).

## Goal

Make perf-baseline capture a templated, hard-to-skip step.

## Acceptance

- `templates/tasks-template.md` includes a comment about NFR-baseline capture.
- `docs/specorator.md` Stage 6 (Tasks) and Stage 8 (Testing) guidance reflect: "If any NFR references a 'current performance' baseline, sequence a baseline-capture task on the integration branch (NOT the topic branch) before implementation tasks."
- `templates/prd-template.md` NFR table guidance reminds authors: "If the target is relative (≤ baseline + X%), specify *when* and *where* the baseline is captured."

## Source

Specorator-improvement proposal A5 from `specs/adopt-vitest/retrospective.md`.

## References

- PR #313, PR #315.
- `templates/tasks-template.md`, `templates/prd-template.md`
- `docs/specorator.md` (Stages 6 and 8)

## Comments
_No comments._

## Issue Events

```json
[
  {
    "id": 25239978379,
    "node_id": "CE_lADOSNUxQM8AAAABBeCTLM8AAAAF4GuBiw",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25239978379",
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
    "created_at": "2026-05-06T23:14:54Z",
    "state_reason": null,
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/325",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/325/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/325/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/325/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/issues/325",
      "id": 4393571116,
      "node_id": "I_kwDOSNUxQM8AAAABBeCTLA",
      "number": 325,
      "title": "chore(templates/specorator): require baseline-capture task before impl tasks for perf-NFR migrations",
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
        },
        {
          "id": 10845759385,
          "node_id": "LA_kwDOSNUxQM8AAAAChnUnmQ",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/P3",
          "name": "P3",
          "color": "fbca04",
          "default": false,
          "description": "Medium / planned, can wait"
        },
        {
          "id": 10853948731,
          "node_id": "LA_kwDOSNUxQM8AAAAChvIdOw",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/track:specorator-improvement",
          "name": "track:specorator-improvement",
          "color": "0E8A16",
          "default": false,
          "description": "Improvement to the Specorator template itself"
        }
      ],
      "state": "closed",
      "locked": false,
      "assignees": [],
      "milestone": null,
      "comments": 0,
      "created_at": "2026-05-06T18:35:56Z",
      "updated_at": "2026-05-06T23:14:54Z",
      "closed_at": "2026-05-06T23:14:54Z",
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
      "body": "## Context\n\nSurfaced as R-VITEST-003 during `adopt-vitest` (PR #313, #315 retrospective). NFR-VITEST-001 set \"wall time ≤ pre-migration baseline + 25%\" but the pre-migration baseline could not be reproduced from the migration branch — the migration commits had already landed. The number was treated as observational only.\n\nFor any feature whose NFRs reference a \"current performance\" baseline (wall time, memory, throughput, latency), the planner should size an explicit **baseline-capture** task that runs BEFORE implementation tasks and records the number in `test-plan.md` (or a dedicated baseline.md).\n\n## Goal\n\nMake perf-baseline capture a templated, hard-to-skip step.\n\n## Acceptance\n\n- `templates/tasks-template.md` includes a comment about NFR-baseline capture.\n- `docs/specorator.md` Stage 6 (Tasks) and Stage 8 (Testing) guidance reflect: \"If any NFR references a 'current performance' baseline, sequence a baseline-capture task on the integration branch (NOT the topic branch) before implementation tasks.\"\n- `templates/prd-template.md` NFR table guidance reminds authors: \"If the target is relative (≤ baseline + X%), specify *when* and *where* the baseline is captured.\"\n\n## Source\n\nSpecorator-improvement proposal A5 from `specs/adopt-vitest/retrospective.md`.\n\n## References\n\n- PR #313, PR #315.\n- `templates/tasks-template.md`, `templates/prd-template.md`\n- `docs/specorator.md` (Stages 6 and 8)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/325/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/325/timeline",
      "performed_via_github_app": null,
      "state_reason": "completed",
      "pinned_comment": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25231448698,
    "node_id": "LE_lADOSNUxQM8AAAABBeCTLM8AAAAF3-laeg",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25231448698",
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
    "created_at": "2026-05-06T18:35:59Z",
    "label": {
      "name": "track:specorator-improvement",
      "color": "0E8A16"
    },
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/325",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/325/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/325/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/325/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/issues/325",
      "id": 4393571116,
      "node_id": "I_kwDOSNUxQM8AAAABBeCTLA",
      "number": 325,
      "title": "chore(templates/specorator): require baseline-capture task before impl tasks for perf-NFR migrations",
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
        },
        {
          "id": 10845759385,
          "node_id": "LA_kwDOSNUxQM8AAAAChnUnmQ",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/P3",
          "name": "P3",
          "color": "fbca04",
          "default": false,
          "description": "Medium / planned, can wait"
        },
        {
          "id": 10853948731,
          "node_id": "LA_kwDOSNUxQM8AAAAChvIdOw",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/track:specorator-improvement",
          "name": "track:specorator-improvement",
          "color": "0E8A16",
          "default": false,
          "description": "Improvement to the Specorator template itself"
        }
      ],
      "state": "closed",
      "locked": false,
      "assignees": [],
      "milestone": null,
      "comments": 0,
      "created_at": "2026-05-06T18:35:56Z",
      "updated_at": "2026-05-06T23:14:54Z",
      "closed_at": "2026-05-06T23:14:54Z",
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
      "body": "## Context\n\nSurfaced as R-VITEST-003 during `adopt-vitest` (PR #313, #315 retrospective). NFR-VITEST-001 set \"wall time ≤ pre-migration baseline + 25%\" but the pre-migration baseline could not be reproduced from the migration branch — the migration commits had already landed. The number was treated as observational only.\n\nFor any feature whose NFRs reference a \"current performance\" baseline (wall time, memory, throughput, latency), the planner should size an explicit **baseline-capture** task that runs BEFORE implementation tasks and records the number in `test-plan.md` (or a dedicated baseline.md).\n\n## Goal\n\nMake perf-baseline capture a templated, hard-to-skip step.\n\n## Acceptance\n\n- `templates/tasks-template.md` includes a comment about NFR-baseline capture.\n- `docs/specorator.md` Stage 6 (Tasks) and Stage 8 (Testing) guidance reflect: \"If any NFR references a 'current performance' baseline, sequence a baseline-capture task on the integration branch (NOT the topic branch) before implementation tasks.\"\n- `templates/prd-template.md` NFR table guidance reminds authors: \"If the target is relative (≤ baseline + X%), specify *when* and *where* the baseline is captured.\"\n\n## Source\n\nSpecorator-improvement proposal A5 from `specs/adopt-vitest/retrospective.md`.\n\n## References\n\n- PR #313, PR #315.\n- `templates/tasks-template.md`, `templates/prd-template.md`\n- `docs/specorator.md` (Stages 6 and 8)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/325/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/325/timeline",
      "performed_via_github_app": null,
      "state_reason": "completed",
      "pinned_comment": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25231448580,
    "node_id": "LE_lADOSNUxQM8AAAABBeCTLM8AAAAF3-laBA",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25231448580",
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
    "created_at": "2026-05-06T18:35:59Z",
    "label": {
      "name": "P3",
      "color": "fbca04"
    },
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/325",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/325/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/325/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/325/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/issues/325",
      "id": 4393571116,
      "node_id": "I_kwDOSNUxQM8AAAABBeCTLA",
      "number": 325,
      "title": "chore(templates/specorator): require baseline-capture task before impl tasks for perf-NFR migrations",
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
        },
        {
          "id": 10845759385,
          "node_id": "LA_kwDOSNUxQM8AAAAChnUnmQ",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/P3",
          "name": "P3",
          "color": "fbca04",
          "default": false,
          "description": "Medium / planned, can wait"
        },
        {
          "id": 10853948731,
          "node_id": "LA_kwDOSNUxQM8AAAAChvIdOw",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/track:specorator-improvement",
          "name": "track:specorator-improvement",
          "color": "0E8A16",
          "default": false,
          "description": "Improvement to the Specorator template itself"
        }
      ],
      "state": "closed",
      "locked": false,
      "assignees": [],
      "milestone": null,
      "comments": 0,
      "created_at": "2026-05-06T18:35:56Z",
      "updated_at": "2026-05-06T23:14:54Z",
      "closed_at": "2026-05-06T23:14:54Z",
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
      "body": "## Context\n\nSurfaced as R-VITEST-003 during `adopt-vitest` (PR #313, #315 retrospective). NFR-VITEST-001 set \"wall time ≤ pre-migration baseline + 25%\" but the pre-migration baseline could not be reproduced from the migration branch — the migration commits had already landed. The number was treated as observational only.\n\nFor any feature whose NFRs reference a \"current performance\" baseline (wall time, memory, throughput, latency), the planner should size an explicit **baseline-capture** task that runs BEFORE implementation tasks and records the number in `test-plan.md` (or a dedicated baseline.md).\n\n## Goal\n\nMake perf-baseline capture a templated, hard-to-skip step.\n\n## Acceptance\n\n- `templates/tasks-template.md` includes a comment about NFR-baseline capture.\n- `docs/specorator.md` Stage 6 (Tasks) and Stage 8 (Testing) guidance reflect: \"If any NFR references a 'current performance' baseline, sequence a baseline-capture task on the integration branch (NOT the topic branch) before implementation tasks.\"\n- `templates/prd-template.md` NFR table guidance reminds authors: \"If the target is relative (≤ baseline + X%), specify *when* and *where* the baseline is captured.\"\n\n## Source\n\nSpecorator-improvement proposal A5 from `specs/adopt-vitest/retrospective.md`.\n\n## References\n\n- PR #313, PR #315.\n- `templates/tasks-template.md`, `templates/prd-template.md`\n- `docs/specorator.md` (Stages 6 and 8)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/325/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/325/timeline",
      "performed_via_github_app": null,
      "state_reason": "completed",
      "pinned_comment": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25231448414,
    "node_id": "LE_lADOSNUxQM8AAAABBeCTLM8AAAAF3-lZXg",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25231448414",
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
    "created_at": "2026-05-06T18:35:58Z",
    "label": {
      "name": "enhancement",
      "color": "a2eeef"
    },
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/325",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/325/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/325/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/325/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/issues/325",
      "id": 4393571116,
      "node_id": "I_kwDOSNUxQM8AAAABBeCTLA",
      "number": 325,
      "title": "chore(templates/specorator): require baseline-capture task before impl tasks for perf-NFR migrations",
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
        },
        {
          "id": 10845759385,
          "node_id": "LA_kwDOSNUxQM8AAAAChnUnmQ",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/P3",
          "name": "P3",
          "color": "fbca04",
          "default": false,
          "description": "Medium / planned, can wait"
        },
        {
          "id": 10853948731,
          "node_id": "LA_kwDOSNUxQM8AAAAChvIdOw",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/track:specorator-improvement",
          "name": "track:specorator-improvement",
          "color": "0E8A16",
          "default": false,
          "description": "Improvement to the Specorator template itself"
        }
      ],
      "state": "closed",
      "locked": false,
      "assignees": [],
      "milestone": null,
      "comments": 0,
      "created_at": "2026-05-06T18:35:56Z",
      "updated_at": "2026-05-06T23:14:54Z",
      "closed_at": "2026-05-06T23:14:54Z",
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
      "body": "## Context\n\nSurfaced as R-VITEST-003 during `adopt-vitest` (PR #313, #315 retrospective). NFR-VITEST-001 set \"wall time ≤ pre-migration baseline + 25%\" but the pre-migration baseline could not be reproduced from the migration branch — the migration commits had already landed. The number was treated as observational only.\n\nFor any feature whose NFRs reference a \"current performance\" baseline (wall time, memory, throughput, latency), the planner should size an explicit **baseline-capture** task that runs BEFORE implementation tasks and records the number in `test-plan.md` (or a dedicated baseline.md).\n\n## Goal\n\nMake perf-baseline capture a templated, hard-to-skip step.\n\n## Acceptance\n\n- `templates/tasks-template.md` includes a comment about NFR-baseline capture.\n- `docs/specorator.md` Stage 6 (Tasks) and Stage 8 (Testing) guidance reflect: \"If any NFR references a 'current performance' baseline, sequence a baseline-capture task on the integration branch (NOT the topic branch) before implementation tasks.\"\n- `templates/prd-template.md` NFR table guidance reminds authors: \"If the target is relative (≤ baseline + X%), specify *when* and *where* the baseline is captured.\"\n\n## Source\n\nSpecorator-improvement proposal A5 from `specs/adopt-vitest/retrospective.md`.\n\n## References\n\n- PR #313, PR #315.\n- `templates/tasks-template.md`, `templates/prd-template.md`\n- `docs/specorator.md` (Stages 6 and 8)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/325/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/325/timeline",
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
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/325",
    "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
    "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/325/labels{/name}",
    "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/325/comments",
    "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/325/events",
    "html_url": "https://github.com/Luis85/agentic-workflow/issues/325",
    "id": 4393571116,
    "node_id": "I_kwDOSNUxQM8AAAABBeCTLA",
    "number": 325,
    "title": "chore(templates/specorator): require baseline-capture task before impl tasks for perf-NFR migrations",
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
      },
      {
        "id": 10845759385,
        "node_id": "LA_kwDOSNUxQM8AAAAChnUnmQ",
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/P3",
        "name": "P3",
        "color": "fbca04",
        "default": false,
        "description": "Medium / planned, can wait"
      },
      {
        "id": 10853948731,
        "node_id": "LA_kwDOSNUxQM8AAAAChvIdOw",
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/track:specorator-improvement",
        "name": "track:specorator-improvement",
        "color": "0E8A16",
        "default": false,
        "description": "Improvement to the Specorator template itself"
      }
    ],
    "state": "closed",
    "locked": false,
    "assignees": [],
    "milestone": null,
    "comments": 0,
    "created_at": "2026-05-06T18:35:56Z",
    "updated_at": "2026-05-06T23:14:54Z",
    "closed_at": "2026-05-06T23:14:54Z",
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
    "body": "## Context\n\nSurfaced as R-VITEST-003 during `adopt-vitest` (PR #313, #315 retrospective). NFR-VITEST-001 set \"wall time ≤ pre-migration baseline + 25%\" but the pre-migration baseline could not be reproduced from the migration branch — the migration commits had already landed. The number was treated as observational only.\n\nFor any feature whose NFRs reference a \"current performance\" baseline (wall time, memory, throughput, latency), the planner should size an explicit **baseline-capture** task that runs BEFORE implementation tasks and records the number in `test-plan.md` (or a dedicated baseline.md).\n\n## Goal\n\nMake perf-baseline capture a templated, hard-to-skip step.\n\n## Acceptance\n\n- `templates/tasks-template.md` includes a comment about NFR-baseline capture.\n- `docs/specorator.md` Stage 6 (Tasks) and Stage 8 (Testing) guidance reflect: \"If any NFR references a 'current performance' baseline, sequence a baseline-capture task on the integration branch (NOT the topic branch) before implementation tasks.\"\n- `templates/prd-template.md` NFR table guidance reminds authors: \"If the target is relative (≤ baseline + X%), specify *when* and *where* the baseline is captured.\"\n\n## Source\n\nSpecorator-improvement proposal A5 from `specs/adopt-vitest/retrospective.md`.\n\n## References\n\n- PR #313, PR #315.\n- `templates/tasks-template.md`, `templates/prd-template.md`\n- `docs/specorator.md` (Stages 6 and 8)",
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
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/325/reactions",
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
    "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/325/timeline",
    "performed_via_github_app": null,
    "state_reason": "completed",
    "pinned_comment": null
  },
  "comments": [],
  "events": [
    {
      "id": 25239978379,
      "node_id": "CE_lADOSNUxQM8AAAABBeCTLM8AAAAF4GuBiw",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25239978379",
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
      "created_at": "2026-05-06T23:14:54Z",
      "state_reason": null,
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/325",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/325/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/325/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/325/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/issues/325",
        "id": 4393571116,
        "node_id": "I_kwDOSNUxQM8AAAABBeCTLA",
        "number": 325,
        "title": "chore(templates/specorator): require baseline-capture task before impl tasks for perf-NFR migrations",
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
          },
          {
            "id": 10845759385,
            "node_id": "LA_kwDOSNUxQM8AAAAChnUnmQ",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/P3",
            "name": "P3",
            "color": "fbca04",
            "default": false,
            "description": "Medium / planned, can wait"
          },
          {
            "id": 10853948731,
            "node_id": "LA_kwDOSNUxQM8AAAAChvIdOw",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/track:specorator-improvement",
            "name": "track:specorator-improvement",
            "color": "0E8A16",
            "default": false,
            "description": "Improvement to the Specorator template itself"
          }
        ],
        "state": "closed",
        "locked": false,
        "assignees": [],
        "milestone": null,
        "comments": 0,
        "created_at": "2026-05-06T18:35:56Z",
        "updated_at": "2026-05-06T23:14:54Z",
        "closed_at": "2026-05-06T23:14:54Z",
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
        "body": "## Context\n\nSurfaced as R-VITEST-003 during `adopt-vitest` (PR #313, #315 retrospective). NFR-VITEST-001 set \"wall time ≤ pre-migration baseline + 25%\" but the pre-migration baseline could not be reproduced from the migration branch — the migration commits had already landed. The number was treated as observational only.\n\nFor any feature whose NFRs reference a \"current performance\" baseline (wall time, memory, throughput, latency), the planner should size an explicit **baseline-capture** task that runs BEFORE implementation tasks and records the number in `test-plan.md` (or a dedicated baseline.md).\n\n## Goal\n\nMake perf-baseline capture a templated, hard-to-skip step.\n\n## Acceptance\n\n- `templates/tasks-template.md` includes a comment about NFR-baseline capture.\n- `docs/specorator.md` Stage 6 (Tasks) and Stage 8 (Testing) guidance reflect: \"If any NFR references a 'current performance' baseline, sequence a baseline-capture task on the integration branch (NOT the topic branch) before implementation tasks.\"\n- `templates/prd-template.md` NFR table guidance reminds authors: \"If the target is relative (≤ baseline + X%), specify *when* and *where* the baseline is captured.\"\n\n## Source\n\nSpecorator-improvement proposal A5 from `specs/adopt-vitest/retrospective.md`.\n\n## References\n\n- PR #313, PR #315.\n- `templates/tasks-template.md`, `templates/prd-template.md`\n- `docs/specorator.md` (Stages 6 and 8)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/325/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/325/timeline",
        "performed_via_github_app": null,
        "state_reason": "completed",
        "pinned_comment": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25231448698,
      "node_id": "LE_lADOSNUxQM8AAAABBeCTLM8AAAAF3-laeg",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25231448698",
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
      "created_at": "2026-05-06T18:35:59Z",
      "label": {
        "name": "track:specorator-improvement",
        "color": "0E8A16"
      },
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/325",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/325/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/325/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/325/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/issues/325",
        "id": 4393571116,
        "node_id": "I_kwDOSNUxQM8AAAABBeCTLA",
        "number": 325,
        "title": "chore(templates/specorator): require baseline-capture task before impl tasks for perf-NFR migrations",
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
          },
          {
            "id": 10845759385,
            "node_id": "LA_kwDOSNUxQM8AAAAChnUnmQ",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/P3",
            "name": "P3",
            "color": "fbca04",
            "default": false,
            "description": "Medium / planned, can wait"
          },
          {
            "id": 10853948731,
            "node_id": "LA_kwDOSNUxQM8AAAAChvIdOw",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/track:specorator-improvement",
            "name": "track:specorator-improvement",
            "color": "0E8A16",
            "default": false,
            "description": "Improvement to the Specorator template itself"
          }
        ],
        "state": "closed",
        "locked": false,
        "assignees": [],
        "milestone": null,
        "comments": 0,
        "created_at": "2026-05-06T18:35:56Z",
        "updated_at": "2026-05-06T23:14:54Z",
        "closed_at": "2026-05-06T23:14:54Z",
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
        "body": "## Context\n\nSurfaced as R-VITEST-003 during `adopt-vitest` (PR #313, #315 retrospective). NFR-VITEST-001 set \"wall time ≤ pre-migration baseline + 25%\" but the pre-migration baseline could not be reproduced from the migration branch — the migration commits had already landed. The number was treated as observational only.\n\nFor any feature whose NFRs reference a \"current performance\" baseline (wall time, memory, throughput, latency), the planner should size an explicit **baseline-capture** task that runs BEFORE implementation tasks and records the number in `test-plan.md` (or a dedicated baseline.md).\n\n## Goal\n\nMake perf-baseline capture a templated, hard-to-skip step.\n\n## Acceptance\n\n- `templates/tasks-template.md` includes a comment about NFR-baseline capture.\n- `docs/specorator.md` Stage 6 (Tasks) and Stage 8 (Testing) guidance reflect: \"If any NFR references a 'current performance' baseline, sequence a baseline-capture task on the integration branch (NOT the topic branch) before implementation tasks.\"\n- `templates/prd-template.md` NFR table guidance reminds authors: \"If the target is relative (≤ baseline + X%), specify *when* and *where* the baseline is captured.\"\n\n## Source\n\nSpecorator-improvement proposal A5 from `specs/adopt-vitest/retrospective.md`.\n\n## References\n\n- PR #313, PR #315.\n- `templates/tasks-template.md`, `templates/prd-template.md`\n- `docs/specorator.md` (Stages 6 and 8)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/325/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/325/timeline",
        "performed_via_github_app": null,
        "state_reason": "completed",
        "pinned_comment": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25231448580,
      "node_id": "LE_lADOSNUxQM8AAAABBeCTLM8AAAAF3-laBA",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25231448580",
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
      "created_at": "2026-05-06T18:35:59Z",
      "label": {
        "name": "P3",
        "color": "fbca04"
      },
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/325",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/325/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/325/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/325/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/issues/325",
        "id": 4393571116,
        "node_id": "I_kwDOSNUxQM8AAAABBeCTLA",
        "number": 325,
        "title": "chore(templates/specorator): require baseline-capture task before impl tasks for perf-NFR migrations",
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
          },
          {
            "id": 10845759385,
            "node_id": "LA_kwDOSNUxQM8AAAAChnUnmQ",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/P3",
            "name": "P3",
            "color": "fbca04",
            "default": false,
            "description": "Medium / planned, can wait"
          },
          {
            "id": 10853948731,
            "node_id": "LA_kwDOSNUxQM8AAAAChvIdOw",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/track:specorator-improvement",
            "name": "track:specorator-improvement",
            "color": "0E8A16",
            "default": false,
            "description": "Improvement to the Specorator template itself"
          }
        ],
        "state": "closed",
        "locked": false,
        "assignees": [],
        "milestone": null,
        "comments": 0,
        "created_at": "2026-05-06T18:35:56Z",
        "updated_at": "2026-05-06T23:14:54Z",
        "closed_at": "2026-05-06T23:14:54Z",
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
        "body": "## Context\n\nSurfaced as R-VITEST-003 during `adopt-vitest` (PR #313, #315 retrospective). NFR-VITEST-001 set \"wall time ≤ pre-migration baseline + 25%\" but the pre-migration baseline could not be reproduced from the migration branch — the migration commits had already landed. The number was treated as observational only.\n\nFor any feature whose NFRs reference a \"current performance\" baseline (wall time, memory, throughput, latency), the planner should size an explicit **baseline-capture** task that runs BEFORE implementation tasks and records the number in `test-plan.md` (or a dedicated baseline.md).\n\n## Goal\n\nMake perf-baseline capture a templated, hard-to-skip step.\n\n## Acceptance\n\n- `templates/tasks-template.md` includes a comment about NFR-baseline capture.\n- `docs/specorator.md` Stage 6 (Tasks) and Stage 8 (Testing) guidance reflect: \"If any NFR references a 'current performance' baseline, sequence a baseline-capture task on the integration branch (NOT the topic branch) before implementation tasks.\"\n- `templates/prd-template.md` NFR table guidance reminds authors: \"If the target is relative (≤ baseline + X%), specify *when* and *where* the baseline is captured.\"\n\n## Source\n\nSpecorator-improvement proposal A5 from `specs/adopt-vitest/retrospective.md`.\n\n## References\n\n- PR #313, PR #315.\n- `templates/tasks-template.md`, `templates/prd-template.md`\n- `docs/specorator.md` (Stages 6 and 8)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/325/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/325/timeline",
        "performed_via_github_app": null,
        "state_reason": "completed",
        "pinned_comment": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25231448414,
      "node_id": "LE_lADOSNUxQM8AAAABBeCTLM8AAAAF3-lZXg",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25231448414",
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
      "created_at": "2026-05-06T18:35:58Z",
      "label": {
        "name": "enhancement",
        "color": "a2eeef"
      },
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/325",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/325/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/325/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/325/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/issues/325",
        "id": 4393571116,
        "node_id": "I_kwDOSNUxQM8AAAABBeCTLA",
        "number": 325,
        "title": "chore(templates/specorator): require baseline-capture task before impl tasks for perf-NFR migrations",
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
          },
          {
            "id": 10845759385,
            "node_id": "LA_kwDOSNUxQM8AAAAChnUnmQ",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/P3",
            "name": "P3",
            "color": "fbca04",
            "default": false,
            "description": "Medium / planned, can wait"
          },
          {
            "id": 10853948731,
            "node_id": "LA_kwDOSNUxQM8AAAAChvIdOw",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/track:specorator-improvement",
            "name": "track:specorator-improvement",
            "color": "0E8A16",
            "default": false,
            "description": "Improvement to the Specorator template itself"
          }
        ],
        "state": "closed",
        "locked": false,
        "assignees": [],
        "milestone": null,
        "comments": 0,
        "created_at": "2026-05-06T18:35:56Z",
        "updated_at": "2026-05-06T23:14:54Z",
        "closed_at": "2026-05-06T23:14:54Z",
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
        "body": "## Context\n\nSurfaced as R-VITEST-003 during `adopt-vitest` (PR #313, #315 retrospective). NFR-VITEST-001 set \"wall time ≤ pre-migration baseline + 25%\" but the pre-migration baseline could not be reproduced from the migration branch — the migration commits had already landed. The number was treated as observational only.\n\nFor any feature whose NFRs reference a \"current performance\" baseline (wall time, memory, throughput, latency), the planner should size an explicit **baseline-capture** task that runs BEFORE implementation tasks and records the number in `test-plan.md` (or a dedicated baseline.md).\n\n## Goal\n\nMake perf-baseline capture a templated, hard-to-skip step.\n\n## Acceptance\n\n- `templates/tasks-template.md` includes a comment about NFR-baseline capture.\n- `docs/specorator.md` Stage 6 (Tasks) and Stage 8 (Testing) guidance reflect: \"If any NFR references a 'current performance' baseline, sequence a baseline-capture task on the integration branch (NOT the topic branch) before implementation tasks.\"\n- `templates/prd-template.md` NFR table guidance reminds authors: \"If the target is relative (≤ baseline + X%), specify *when* and *where* the baseline is captured.\"\n\n## Source\n\nSpecorator-improvement proposal A5 from `specs/adopt-vitest/retrospective.md`.\n\n## References\n\n- PR #313, PR #315.\n- `templates/tasks-template.md`, `templates/prd-template.md`\n- `docs/specorator.md` (Stages 6 and 8)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/325/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/325/timeline",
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
