---
number: 323
kind: issue
type: issue
type_locked: false
title: "chore(templates): add TEST-ID column placement comment to test-plan/test-report templates"
aliases:
  - "chore(templates): add TEST-ID column placement comment to test-plan/test-report templates"
state: closed
state_reason: completed
url: https://github.com/Luis85/agentic-workflow/issues/323
author: Luis85
labels:
  - enhancement
  - P3
  - track:specorator-improvement
milestone: null
assignees: []
created_at: 2026-05-06T18:35:31Z
updated_at: 2026-05-06T19:52:44Z
closed_at: 2026-05-06T19:52:44Z
comments_count: 0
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
  - enhancement
  - P3
  - track:specorator-improvement
  - kind/issue
  - type/issue
  - status/cancelled
---

# chore(templates): add TEST-ID column placement comment to test-plan/test-report templates

Source: https://github.com/Luis85/agentic-workflow/issues/323

## Body

## Context

Surfaced as DEFECT-VITEST-003 during `adopt-vitest` (PR #313). `scripts/check-traceability.ts` treats any table row whose **first** pipe-delimited cell is a `TEST-*` ID as a *new* TEST definition. `test-plan.md` and `test-report.md` are listed as definition-table sources, so leading-column TEST IDs there collide with the canonical definitions in `spec.md`. The fix is purely positional: TEST IDs must appear in a non-leading column.

## Goal

Bake the convention into the templates so future feature lifecycles avoid the same trap.

## Acceptance

- `templates/test-plan-template.md` and `templates/test-report-template.md` include a comment block right above any per-test table explaining: "TEST-* IDs go in a non-leading column — `spec.md` is the canonical definition source; `test-plan.md` and `test-report.md` reference, not redefine."
- Sample table in each template demonstrates the correct shape.
- Existing `examples/cli-todo/full/` artifacts remain compatible.

## Source

Specorator-improvement proposal A3 from `specs/adopt-vitest/retrospective.md`.

## References

- PR #313 — DEFECT-VITEST-003 origin.
- PR #315 — retrospective filing.
- `templates/test-plan-template.md`, `templates/test-report-template.md`
- `scripts/lib/traceability.ts`, `scripts/lib/workflow-schema.ts`

## Comments
_No comments._

## Issue Events

```json
[
  {
    "id": 25233857448,
    "node_id": "REFE_lADOSNUxQM8AAAABBeCK1M8AAAAF4A4bqA",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25233857448",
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
    "commit_id": "9a98eb6fee60c23515a11b24352b7650505a989c",
    "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/9a98eb6fee60c23515a11b24352b7650505a989c",
    "created_at": "2026-05-06T19:52:45Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/323",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/323/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/323/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/323/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/issues/323",
      "id": 4393568980,
      "node_id": "I_kwDOSNUxQM8AAAABBeCK1A",
      "number": 323,
      "title": "chore(templates): add TEST-ID column placement comment to test-plan/test-report templates",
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
      "created_at": "2026-05-06T18:35:31Z",
      "updated_at": "2026-05-06T19:52:44Z",
      "closed_at": "2026-05-06T19:52:44Z",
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
      "body": "## Context\n\nSurfaced as DEFECT-VITEST-003 during `adopt-vitest` (PR #313). `scripts/check-traceability.ts` treats any table row whose **first** pipe-delimited cell is a `TEST-*` ID as a *new* TEST definition. `test-plan.md` and `test-report.md` are listed as definition-table sources, so leading-column TEST IDs there collide with the canonical definitions in `spec.md`. The fix is purely positional: TEST IDs must appear in a non-leading column.\n\n## Goal\n\nBake the convention into the templates so future feature lifecycles avoid the same trap.\n\n## Acceptance\n\n- `templates/test-plan-template.md` and `templates/test-report-template.md` include a comment block right above any per-test table explaining: \"TEST-* IDs go in a non-leading column — `spec.md` is the canonical definition source; `test-plan.md` and `test-report.md` reference, not redefine.\"\n- Sample table in each template demonstrates the correct shape.\n- Existing `examples/cli-todo/full/` artifacts remain compatible.\n\n## Source\n\nSpecorator-improvement proposal A3 from `specs/adopt-vitest/retrospective.md`.\n\n## References\n\n- PR #313 — DEFECT-VITEST-003 origin.\n- PR #315 — retrospective filing.\n- `templates/test-plan-template.md`, `templates/test-report-template.md`\n- `scripts/lib/traceability.ts`, `scripts/lib/workflow-schema.ts`",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/323/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/323/timeline",
      "performed_via_github_app": null,
      "state_reason": "completed",
      "pinned_comment": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25233857431,
    "node_id": "CE_lADOSNUxQM8AAAABBeCK1M8AAAAF4A4blw",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25233857431",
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
    "created_at": "2026-05-06T19:52:45Z",
    "state_reason": null,
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/323",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/323/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/323/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/323/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/issues/323",
      "id": 4393568980,
      "node_id": "I_kwDOSNUxQM8AAAABBeCK1A",
      "number": 323,
      "title": "chore(templates): add TEST-ID column placement comment to test-plan/test-report templates",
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
      "created_at": "2026-05-06T18:35:31Z",
      "updated_at": "2026-05-06T19:52:44Z",
      "closed_at": "2026-05-06T19:52:44Z",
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
      "body": "## Context\n\nSurfaced as DEFECT-VITEST-003 during `adopt-vitest` (PR #313). `scripts/check-traceability.ts` treats any table row whose **first** pipe-delimited cell is a `TEST-*` ID as a *new* TEST definition. `test-plan.md` and `test-report.md` are listed as definition-table sources, so leading-column TEST IDs there collide with the canonical definitions in `spec.md`. The fix is purely positional: TEST IDs must appear in a non-leading column.\n\n## Goal\n\nBake the convention into the templates so future feature lifecycles avoid the same trap.\n\n## Acceptance\n\n- `templates/test-plan-template.md` and `templates/test-report-template.md` include a comment block right above any per-test table explaining: \"TEST-* IDs go in a non-leading column — `spec.md` is the canonical definition source; `test-plan.md` and `test-report.md` reference, not redefine.\"\n- Sample table in each template demonstrates the correct shape.\n- Existing `examples/cli-todo/full/` artifacts remain compatible.\n\n## Source\n\nSpecorator-improvement proposal A3 from `specs/adopt-vitest/retrospective.md`.\n\n## References\n\n- PR #313 — DEFECT-VITEST-003 origin.\n- PR #315 — retrospective filing.\n- `templates/test-plan-template.md`, `templates/test-report-template.md`\n- `scripts/lib/traceability.ts`, `scripts/lib/workflow-schema.ts`",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/323/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/323/timeline",
      "performed_via_github_app": null,
      "state_reason": "completed",
      "pinned_comment": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25231434295,
    "node_id": "LE_lADOSNUxQM8AAAABBeCK1M8AAAAF3-kiNw",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25231434295",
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
    "created_at": "2026-05-06T18:35:32Z",
    "label": {
      "name": "track:specorator-improvement",
      "color": "0E8A16"
    },
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/323",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/323/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/323/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/323/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/issues/323",
      "id": 4393568980,
      "node_id": "I_kwDOSNUxQM8AAAABBeCK1A",
      "number": 323,
      "title": "chore(templates): add TEST-ID column placement comment to test-plan/test-report templates",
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
      "created_at": "2026-05-06T18:35:31Z",
      "updated_at": "2026-05-06T19:52:44Z",
      "closed_at": "2026-05-06T19:52:44Z",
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
      "body": "## Context\n\nSurfaced as DEFECT-VITEST-003 during `adopt-vitest` (PR #313). `scripts/check-traceability.ts` treats any table row whose **first** pipe-delimited cell is a `TEST-*` ID as a *new* TEST definition. `test-plan.md` and `test-report.md` are listed as definition-table sources, so leading-column TEST IDs there collide with the canonical definitions in `spec.md`. The fix is purely positional: TEST IDs must appear in a non-leading column.\n\n## Goal\n\nBake the convention into the templates so future feature lifecycles avoid the same trap.\n\n## Acceptance\n\n- `templates/test-plan-template.md` and `templates/test-report-template.md` include a comment block right above any per-test table explaining: \"TEST-* IDs go in a non-leading column — `spec.md` is the canonical definition source; `test-plan.md` and `test-report.md` reference, not redefine.\"\n- Sample table in each template demonstrates the correct shape.\n- Existing `examples/cli-todo/full/` artifacts remain compatible.\n\n## Source\n\nSpecorator-improvement proposal A3 from `specs/adopt-vitest/retrospective.md`.\n\n## References\n\n- PR #313 — DEFECT-VITEST-003 origin.\n- PR #315 — retrospective filing.\n- `templates/test-plan-template.md`, `templates/test-report-template.md`\n- `scripts/lib/traceability.ts`, `scripts/lib/workflow-schema.ts`",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/323/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/323/timeline",
      "performed_via_github_app": null,
      "state_reason": "completed",
      "pinned_comment": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25231434141,
    "node_id": "LE_lADOSNUxQM8AAAABBeCK1M8AAAAF3-khnQ",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25231434141",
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
    "created_at": "2026-05-06T18:35:32Z",
    "label": {
      "name": "P3",
      "color": "fbca04"
    },
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/323",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/323/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/323/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/323/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/issues/323",
      "id": 4393568980,
      "node_id": "I_kwDOSNUxQM8AAAABBeCK1A",
      "number": 323,
      "title": "chore(templates): add TEST-ID column placement comment to test-plan/test-report templates",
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
      "created_at": "2026-05-06T18:35:31Z",
      "updated_at": "2026-05-06T19:52:44Z",
      "closed_at": "2026-05-06T19:52:44Z",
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
      "body": "## Context\n\nSurfaced as DEFECT-VITEST-003 during `adopt-vitest` (PR #313). `scripts/check-traceability.ts` treats any table row whose **first** pipe-delimited cell is a `TEST-*` ID as a *new* TEST definition. `test-plan.md` and `test-report.md` are listed as definition-table sources, so leading-column TEST IDs there collide with the canonical definitions in `spec.md`. The fix is purely positional: TEST IDs must appear in a non-leading column.\n\n## Goal\n\nBake the convention into the templates so future feature lifecycles avoid the same trap.\n\n## Acceptance\n\n- `templates/test-plan-template.md` and `templates/test-report-template.md` include a comment block right above any per-test table explaining: \"TEST-* IDs go in a non-leading column — `spec.md` is the canonical definition source; `test-plan.md` and `test-report.md` reference, not redefine.\"\n- Sample table in each template demonstrates the correct shape.\n- Existing `examples/cli-todo/full/` artifacts remain compatible.\n\n## Source\n\nSpecorator-improvement proposal A3 from `specs/adopt-vitest/retrospective.md`.\n\n## References\n\n- PR #313 — DEFECT-VITEST-003 origin.\n- PR #315 — retrospective filing.\n- `templates/test-plan-template.md`, `templates/test-report-template.md`\n- `scripts/lib/traceability.ts`, `scripts/lib/workflow-schema.ts`",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/323/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/323/timeline",
      "performed_via_github_app": null,
      "state_reason": "completed",
      "pinned_comment": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25231434067,
    "node_id": "LE_lADOSNUxQM8AAAABBeCK1M8AAAAF3-khUw",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25231434067",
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
    "created_at": "2026-05-06T18:35:32Z",
    "label": {
      "name": "enhancement",
      "color": "a2eeef"
    },
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/323",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/323/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/323/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/323/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/issues/323",
      "id": 4393568980,
      "node_id": "I_kwDOSNUxQM8AAAABBeCK1A",
      "number": 323,
      "title": "chore(templates): add TEST-ID column placement comment to test-plan/test-report templates",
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
      "created_at": "2026-05-06T18:35:31Z",
      "updated_at": "2026-05-06T19:52:44Z",
      "closed_at": "2026-05-06T19:52:44Z",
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
      "body": "## Context\n\nSurfaced as DEFECT-VITEST-003 during `adopt-vitest` (PR #313). `scripts/check-traceability.ts` treats any table row whose **first** pipe-delimited cell is a `TEST-*` ID as a *new* TEST definition. `test-plan.md` and `test-report.md` are listed as definition-table sources, so leading-column TEST IDs there collide with the canonical definitions in `spec.md`. The fix is purely positional: TEST IDs must appear in a non-leading column.\n\n## Goal\n\nBake the convention into the templates so future feature lifecycles avoid the same trap.\n\n## Acceptance\n\n- `templates/test-plan-template.md` and `templates/test-report-template.md` include a comment block right above any per-test table explaining: \"TEST-* IDs go in a non-leading column — `spec.md` is the canonical definition source; `test-plan.md` and `test-report.md` reference, not redefine.\"\n- Sample table in each template demonstrates the correct shape.\n- Existing `examples/cli-todo/full/` artifacts remain compatible.\n\n## Source\n\nSpecorator-improvement proposal A3 from `specs/adopt-vitest/retrospective.md`.\n\n## References\n\n- PR #313 — DEFECT-VITEST-003 origin.\n- PR #315 — retrospective filing.\n- `templates/test-plan-template.md`, `templates/test-report-template.md`\n- `scripts/lib/traceability.ts`, `scripts/lib/workflow-schema.ts`",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/323/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/323/timeline",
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
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/323",
    "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
    "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/323/labels{/name}",
    "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/323/comments",
    "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/323/events",
    "html_url": "https://github.com/Luis85/agentic-workflow/issues/323",
    "id": 4393568980,
    "node_id": "I_kwDOSNUxQM8AAAABBeCK1A",
    "number": 323,
    "title": "chore(templates): add TEST-ID column placement comment to test-plan/test-report templates",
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
    "created_at": "2026-05-06T18:35:31Z",
    "updated_at": "2026-05-06T19:52:44Z",
    "closed_at": "2026-05-06T19:52:44Z",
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
    "body": "## Context\n\nSurfaced as DEFECT-VITEST-003 during `adopt-vitest` (PR #313). `scripts/check-traceability.ts` treats any table row whose **first** pipe-delimited cell is a `TEST-*` ID as a *new* TEST definition. `test-plan.md` and `test-report.md` are listed as definition-table sources, so leading-column TEST IDs there collide with the canonical definitions in `spec.md`. The fix is purely positional: TEST IDs must appear in a non-leading column.\n\n## Goal\n\nBake the convention into the templates so future feature lifecycles avoid the same trap.\n\n## Acceptance\n\n- `templates/test-plan-template.md` and `templates/test-report-template.md` include a comment block right above any per-test table explaining: \"TEST-* IDs go in a non-leading column — `spec.md` is the canonical definition source; `test-plan.md` and `test-report.md` reference, not redefine.\"\n- Sample table in each template demonstrates the correct shape.\n- Existing `examples/cli-todo/full/` artifacts remain compatible.\n\n## Source\n\nSpecorator-improvement proposal A3 from `specs/adopt-vitest/retrospective.md`.\n\n## References\n\n- PR #313 — DEFECT-VITEST-003 origin.\n- PR #315 — retrospective filing.\n- `templates/test-plan-template.md`, `templates/test-report-template.md`\n- `scripts/lib/traceability.ts`, `scripts/lib/workflow-schema.ts`",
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
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/323/reactions",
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
    "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/323/timeline",
    "performed_via_github_app": null,
    "state_reason": "completed",
    "pinned_comment": null
  },
  "comments": [],
  "events": [
    {
      "id": 25233857448,
      "node_id": "REFE_lADOSNUxQM8AAAABBeCK1M8AAAAF4A4bqA",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25233857448",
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
      "commit_id": "9a98eb6fee60c23515a11b24352b7650505a989c",
      "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/9a98eb6fee60c23515a11b24352b7650505a989c",
      "created_at": "2026-05-06T19:52:45Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/323",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/323/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/323/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/323/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/issues/323",
        "id": 4393568980,
        "node_id": "I_kwDOSNUxQM8AAAABBeCK1A",
        "number": 323,
        "title": "chore(templates): add TEST-ID column placement comment to test-plan/test-report templates",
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
        "created_at": "2026-05-06T18:35:31Z",
        "updated_at": "2026-05-06T19:52:44Z",
        "closed_at": "2026-05-06T19:52:44Z",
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
        "body": "## Context\n\nSurfaced as DEFECT-VITEST-003 during `adopt-vitest` (PR #313). `scripts/check-traceability.ts` treats any table row whose **first** pipe-delimited cell is a `TEST-*` ID as a *new* TEST definition. `test-plan.md` and `test-report.md` are listed as definition-table sources, so leading-column TEST IDs there collide with the canonical definitions in `spec.md`. The fix is purely positional: TEST IDs must appear in a non-leading column.\n\n## Goal\n\nBake the convention into the templates so future feature lifecycles avoid the same trap.\n\n## Acceptance\n\n- `templates/test-plan-template.md` and `templates/test-report-template.md` include a comment block right above any per-test table explaining: \"TEST-* IDs go in a non-leading column — `spec.md` is the canonical definition source; `test-plan.md` and `test-report.md` reference, not redefine.\"\n- Sample table in each template demonstrates the correct shape.\n- Existing `examples/cli-todo/full/` artifacts remain compatible.\n\n## Source\n\nSpecorator-improvement proposal A3 from `specs/adopt-vitest/retrospective.md`.\n\n## References\n\n- PR #313 — DEFECT-VITEST-003 origin.\n- PR #315 — retrospective filing.\n- `templates/test-plan-template.md`, `templates/test-report-template.md`\n- `scripts/lib/traceability.ts`, `scripts/lib/workflow-schema.ts`",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/323/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/323/timeline",
        "performed_via_github_app": null,
        "state_reason": "completed",
        "pinned_comment": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25233857431,
      "node_id": "CE_lADOSNUxQM8AAAABBeCK1M8AAAAF4A4blw",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25233857431",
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
      "created_at": "2026-05-06T19:52:45Z",
      "state_reason": null,
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/323",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/323/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/323/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/323/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/issues/323",
        "id": 4393568980,
        "node_id": "I_kwDOSNUxQM8AAAABBeCK1A",
        "number": 323,
        "title": "chore(templates): add TEST-ID column placement comment to test-plan/test-report templates",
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
        "created_at": "2026-05-06T18:35:31Z",
        "updated_at": "2026-05-06T19:52:44Z",
        "closed_at": "2026-05-06T19:52:44Z",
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
        "body": "## Context\n\nSurfaced as DEFECT-VITEST-003 during `adopt-vitest` (PR #313). `scripts/check-traceability.ts` treats any table row whose **first** pipe-delimited cell is a `TEST-*` ID as a *new* TEST definition. `test-plan.md` and `test-report.md` are listed as definition-table sources, so leading-column TEST IDs there collide with the canonical definitions in `spec.md`. The fix is purely positional: TEST IDs must appear in a non-leading column.\n\n## Goal\n\nBake the convention into the templates so future feature lifecycles avoid the same trap.\n\n## Acceptance\n\n- `templates/test-plan-template.md` and `templates/test-report-template.md` include a comment block right above any per-test table explaining: \"TEST-* IDs go in a non-leading column — `spec.md` is the canonical definition source; `test-plan.md` and `test-report.md` reference, not redefine.\"\n- Sample table in each template demonstrates the correct shape.\n- Existing `examples/cli-todo/full/` artifacts remain compatible.\n\n## Source\n\nSpecorator-improvement proposal A3 from `specs/adopt-vitest/retrospective.md`.\n\n## References\n\n- PR #313 — DEFECT-VITEST-003 origin.\n- PR #315 — retrospective filing.\n- `templates/test-plan-template.md`, `templates/test-report-template.md`\n- `scripts/lib/traceability.ts`, `scripts/lib/workflow-schema.ts`",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/323/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/323/timeline",
        "performed_via_github_app": null,
        "state_reason": "completed",
        "pinned_comment": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25231434295,
      "node_id": "LE_lADOSNUxQM8AAAABBeCK1M8AAAAF3-kiNw",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25231434295",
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
      "created_at": "2026-05-06T18:35:32Z",
      "label": {
        "name": "track:specorator-improvement",
        "color": "0E8A16"
      },
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/323",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/323/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/323/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/323/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/issues/323",
        "id": 4393568980,
        "node_id": "I_kwDOSNUxQM8AAAABBeCK1A",
        "number": 323,
        "title": "chore(templates): add TEST-ID column placement comment to test-plan/test-report templates",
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
        "created_at": "2026-05-06T18:35:31Z",
        "updated_at": "2026-05-06T19:52:44Z",
        "closed_at": "2026-05-06T19:52:44Z",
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
        "body": "## Context\n\nSurfaced as DEFECT-VITEST-003 during `adopt-vitest` (PR #313). `scripts/check-traceability.ts` treats any table row whose **first** pipe-delimited cell is a `TEST-*` ID as a *new* TEST definition. `test-plan.md` and `test-report.md` are listed as definition-table sources, so leading-column TEST IDs there collide with the canonical definitions in `spec.md`. The fix is purely positional: TEST IDs must appear in a non-leading column.\n\n## Goal\n\nBake the convention into the templates so future feature lifecycles avoid the same trap.\n\n## Acceptance\n\n- `templates/test-plan-template.md` and `templates/test-report-template.md` include a comment block right above any per-test table explaining: \"TEST-* IDs go in a non-leading column — `spec.md` is the canonical definition source; `test-plan.md` and `test-report.md` reference, not redefine.\"\n- Sample table in each template demonstrates the correct shape.\n- Existing `examples/cli-todo/full/` artifacts remain compatible.\n\n## Source\n\nSpecorator-improvement proposal A3 from `specs/adopt-vitest/retrospective.md`.\n\n## References\n\n- PR #313 — DEFECT-VITEST-003 origin.\n- PR #315 — retrospective filing.\n- `templates/test-plan-template.md`, `templates/test-report-template.md`\n- `scripts/lib/traceability.ts`, `scripts/lib/workflow-schema.ts`",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/323/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/323/timeline",
        "performed_via_github_app": null,
        "state_reason": "completed",
        "pinned_comment": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25231434141,
      "node_id": "LE_lADOSNUxQM8AAAABBeCK1M8AAAAF3-khnQ",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25231434141",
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
      "created_at": "2026-05-06T18:35:32Z",
      "label": {
        "name": "P3",
        "color": "fbca04"
      },
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/323",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/323/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/323/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/323/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/issues/323",
        "id": 4393568980,
        "node_id": "I_kwDOSNUxQM8AAAABBeCK1A",
        "number": 323,
        "title": "chore(templates): add TEST-ID column placement comment to test-plan/test-report templates",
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
        "created_at": "2026-05-06T18:35:31Z",
        "updated_at": "2026-05-06T19:52:44Z",
        "closed_at": "2026-05-06T19:52:44Z",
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
        "body": "## Context\n\nSurfaced as DEFECT-VITEST-003 during `adopt-vitest` (PR #313). `scripts/check-traceability.ts` treats any table row whose **first** pipe-delimited cell is a `TEST-*` ID as a *new* TEST definition. `test-plan.md` and `test-report.md` are listed as definition-table sources, so leading-column TEST IDs there collide with the canonical definitions in `spec.md`. The fix is purely positional: TEST IDs must appear in a non-leading column.\n\n## Goal\n\nBake the convention into the templates so future feature lifecycles avoid the same trap.\n\n## Acceptance\n\n- `templates/test-plan-template.md` and `templates/test-report-template.md` include a comment block right above any per-test table explaining: \"TEST-* IDs go in a non-leading column — `spec.md` is the canonical definition source; `test-plan.md` and `test-report.md` reference, not redefine.\"\n- Sample table in each template demonstrates the correct shape.\n- Existing `examples/cli-todo/full/` artifacts remain compatible.\n\n## Source\n\nSpecorator-improvement proposal A3 from `specs/adopt-vitest/retrospective.md`.\n\n## References\n\n- PR #313 — DEFECT-VITEST-003 origin.\n- PR #315 — retrospective filing.\n- `templates/test-plan-template.md`, `templates/test-report-template.md`\n- `scripts/lib/traceability.ts`, `scripts/lib/workflow-schema.ts`",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/323/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/323/timeline",
        "performed_via_github_app": null,
        "state_reason": "completed",
        "pinned_comment": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25231434067,
      "node_id": "LE_lADOSNUxQM8AAAABBeCK1M8AAAAF3-khUw",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25231434067",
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
      "created_at": "2026-05-06T18:35:32Z",
      "label": {
        "name": "enhancement",
        "color": "a2eeef"
      },
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/323",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/323/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/323/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/323/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/issues/323",
        "id": 4393568980,
        "node_id": "I_kwDOSNUxQM8AAAABBeCK1A",
        "number": 323,
        "title": "chore(templates): add TEST-ID column placement comment to test-plan/test-report templates",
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
        "created_at": "2026-05-06T18:35:31Z",
        "updated_at": "2026-05-06T19:52:44Z",
        "closed_at": "2026-05-06T19:52:44Z",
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
        "body": "## Context\n\nSurfaced as DEFECT-VITEST-003 during `adopt-vitest` (PR #313). `scripts/check-traceability.ts` treats any table row whose **first** pipe-delimited cell is a `TEST-*` ID as a *new* TEST definition. `test-plan.md` and `test-report.md` are listed as definition-table sources, so leading-column TEST IDs there collide with the canonical definitions in `spec.md`. The fix is purely positional: TEST IDs must appear in a non-leading column.\n\n## Goal\n\nBake the convention into the templates so future feature lifecycles avoid the same trap.\n\n## Acceptance\n\n- `templates/test-plan-template.md` and `templates/test-report-template.md` include a comment block right above any per-test table explaining: \"TEST-* IDs go in a non-leading column — `spec.md` is the canonical definition source; `test-plan.md` and `test-report.md` reference, not redefine.\"\n- Sample table in each template demonstrates the correct shape.\n- Existing `examples/cli-todo/full/` artifacts remain compatible.\n\n## Source\n\nSpecorator-improvement proposal A3 from `specs/adopt-vitest/retrospective.md`.\n\n## References\n\n- PR #313 — DEFECT-VITEST-003 origin.\n- PR #315 — retrospective filing.\n- `templates/test-plan-template.md`, `templates/test-report-template.md`\n- `scripts/lib/traceability.ts`, `scripts/lib/workflow-schema.ts`",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/323/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/323/timeline",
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
