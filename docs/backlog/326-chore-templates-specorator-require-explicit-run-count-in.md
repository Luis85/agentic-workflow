---
number: 326
kind: issue
type: issue
type_locked: false
title: "chore(templates/specorator): require explicit run-count in stability-loop task DoD"
aliases:
  - "chore(templates/specorator): require explicit run-count in stability-loop task DoD"
state: closed
state_reason: completed
url: https://github.com/Luis85/agentic-workflow/issues/326
author: Luis85
labels:
  - enhancement
  - P3
  - track:specorator-improvement
milestone: null
assignees: []
created_at: 2026-05-06T18:36:09Z
updated_at: 2026-05-06T23:11:08Z
closed_at: 2026-05-06T23:11:08Z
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

# chore(templates/specorator): require explicit run-count in stability-loop task DoD

Source: https://github.com/Luis85/agentic-workflow/issues/326

## Body

## Context

Surfaced as R-VITEST-001 during `adopt-vitest` (PR #313). NFR-VITEST-002 specified "0 flakes across 10 consecutive runs"; QA captured 5 runs before stage handoff, leaving the loop incomplete. Reviewer accepted at 5-run evidence as a known limitation, but the gap is structural: the planner did not size the stability loop as a discrete task with an explicit run-count DoD.

## Goal

When an NFR specifies a stability-loop target ("N consecutive runs without flakes"), the corresponding task must encode N in its Definition of Done.

## Acceptance

- `templates/tasks-template.md` includes a worked example: "Stability loop — Definition of Done: `for i in $(seq 1 N); do <command>; done` exits 0 each iteration; evidence (timestamps + counts) appended to test-report.md."
- `docs/specorator.md` Stage 6 (Tasks) guidance reflects this: any stability-loop NFR generates a 1:1 task with an explicit, countable DoD.
- Existing planner agent prompt (`.claude/agents/planner.md`) optionally updated to mention this rule.

## Source

Specorator-improvement proposal A6 from `specs/adopt-vitest/retrospective.md`.

## References

- PR #313, PR #315.
- `templates/tasks-template.md`
- `docs/specorator.md` (Stage 6)
- `.claude/agents/planner.md`

## Comments
_No comments._

## Issue Events

```json
[
  {
    "id": 25239891262,
    "node_id": "REFE_lADOSNUxQM8AAAABBeCXjc8AAAAF4GotPg",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25239891262",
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
    "commit_id": "26aa9640a427a0ccda85837aaa772b4937f0c96a",
    "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/26aa9640a427a0ccda85837aaa772b4937f0c96a",
    "created_at": "2026-05-06T23:11:08Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/326",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/326/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/326/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/326/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/issues/326",
      "id": 4393572237,
      "node_id": "I_kwDOSNUxQM8AAAABBeCXjQ",
      "number": 326,
      "title": "chore(templates/specorator): require explicit run-count in stability-loop task DoD",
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
      "created_at": "2026-05-06T18:36:09Z",
      "updated_at": "2026-05-06T23:11:08Z",
      "closed_at": "2026-05-06T23:11:08Z",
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
      "body": "## Context\n\nSurfaced as R-VITEST-001 during `adopt-vitest` (PR #313). NFR-VITEST-002 specified \"0 flakes across 10 consecutive runs\"; QA captured 5 runs before stage handoff, leaving the loop incomplete. Reviewer accepted at 5-run evidence as a known limitation, but the gap is structural: the planner did not size the stability loop as a discrete task with an explicit run-count DoD.\n\n## Goal\n\nWhen an NFR specifies a stability-loop target (\"N consecutive runs without flakes\"), the corresponding task must encode N in its Definition of Done.\n\n## Acceptance\n\n- `templates/tasks-template.md` includes a worked example: \"Stability loop — Definition of Done: `for i in $(seq 1 N); do <command>; done` exits 0 each iteration; evidence (timestamps + counts) appended to test-report.md.\"\n- `docs/specorator.md` Stage 6 (Tasks) guidance reflects this: any stability-loop NFR generates a 1:1 task with an explicit, countable DoD.\n- Existing planner agent prompt (`.claude/agents/planner.md`) optionally updated to mention this rule.\n\n## Source\n\nSpecorator-improvement proposal A6 from `specs/adopt-vitest/retrospective.md`.\n\n## References\n\n- PR #313, PR #315.\n- `templates/tasks-template.md`\n- `docs/specorator.md` (Stage 6)\n- `.claude/agents/planner.md`",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/326/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/326/timeline",
      "performed_via_github_app": null,
      "state_reason": "completed",
      "pinned_comment": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25239891249,
    "node_id": "CE_lADOSNUxQM8AAAABBeCXjc8AAAAF4GotMQ",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25239891249",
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
    "created_at": "2026-05-06T23:11:08Z",
    "state_reason": null,
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/326",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/326/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/326/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/326/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/issues/326",
      "id": 4393572237,
      "node_id": "I_kwDOSNUxQM8AAAABBeCXjQ",
      "number": 326,
      "title": "chore(templates/specorator): require explicit run-count in stability-loop task DoD",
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
      "created_at": "2026-05-06T18:36:09Z",
      "updated_at": "2026-05-06T23:11:08Z",
      "closed_at": "2026-05-06T23:11:08Z",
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
      "body": "## Context\n\nSurfaced as R-VITEST-001 during `adopt-vitest` (PR #313). NFR-VITEST-002 specified \"0 flakes across 10 consecutive runs\"; QA captured 5 runs before stage handoff, leaving the loop incomplete. Reviewer accepted at 5-run evidence as a known limitation, but the gap is structural: the planner did not size the stability loop as a discrete task with an explicit run-count DoD.\n\n## Goal\n\nWhen an NFR specifies a stability-loop target (\"N consecutive runs without flakes\"), the corresponding task must encode N in its Definition of Done.\n\n## Acceptance\n\n- `templates/tasks-template.md` includes a worked example: \"Stability loop — Definition of Done: `for i in $(seq 1 N); do <command>; done` exits 0 each iteration; evidence (timestamps + counts) appended to test-report.md.\"\n- `docs/specorator.md` Stage 6 (Tasks) guidance reflects this: any stability-loop NFR generates a 1:1 task with an explicit, countable DoD.\n- Existing planner agent prompt (`.claude/agents/planner.md`) optionally updated to mention this rule.\n\n## Source\n\nSpecorator-improvement proposal A6 from `specs/adopt-vitest/retrospective.md`.\n\n## References\n\n- PR #313, PR #315.\n- `templates/tasks-template.md`\n- `docs/specorator.md` (Stage 6)\n- `.claude/agents/planner.md`",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/326/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/326/timeline",
      "performed_via_github_app": null,
      "state_reason": "completed",
      "pinned_comment": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25231455033,
    "node_id": "LE_lADOSNUxQM8AAAABBeCXjc8AAAAF3-lzOQ",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25231455033",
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
    "created_at": "2026-05-06T18:36:11Z",
    "label": {
      "name": "track:specorator-improvement",
      "color": "0E8A16"
    },
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/326",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/326/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/326/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/326/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/issues/326",
      "id": 4393572237,
      "node_id": "I_kwDOSNUxQM8AAAABBeCXjQ",
      "number": 326,
      "title": "chore(templates/specorator): require explicit run-count in stability-loop task DoD",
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
      "created_at": "2026-05-06T18:36:09Z",
      "updated_at": "2026-05-06T23:11:08Z",
      "closed_at": "2026-05-06T23:11:08Z",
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
      "body": "## Context\n\nSurfaced as R-VITEST-001 during `adopt-vitest` (PR #313). NFR-VITEST-002 specified \"0 flakes across 10 consecutive runs\"; QA captured 5 runs before stage handoff, leaving the loop incomplete. Reviewer accepted at 5-run evidence as a known limitation, but the gap is structural: the planner did not size the stability loop as a discrete task with an explicit run-count DoD.\n\n## Goal\n\nWhen an NFR specifies a stability-loop target (\"N consecutive runs without flakes\"), the corresponding task must encode N in its Definition of Done.\n\n## Acceptance\n\n- `templates/tasks-template.md` includes a worked example: \"Stability loop — Definition of Done: `for i in $(seq 1 N); do <command>; done` exits 0 each iteration; evidence (timestamps + counts) appended to test-report.md.\"\n- `docs/specorator.md` Stage 6 (Tasks) guidance reflects this: any stability-loop NFR generates a 1:1 task with an explicit, countable DoD.\n- Existing planner agent prompt (`.claude/agents/planner.md`) optionally updated to mention this rule.\n\n## Source\n\nSpecorator-improvement proposal A6 from `specs/adopt-vitest/retrospective.md`.\n\n## References\n\n- PR #313, PR #315.\n- `templates/tasks-template.md`\n- `docs/specorator.md` (Stage 6)\n- `.claude/agents/planner.md`",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/326/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/326/timeline",
      "performed_via_github_app": null,
      "state_reason": "completed",
      "pinned_comment": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25231454927,
    "node_id": "LE_lADOSNUxQM8AAAABBeCXjc8AAAAF3-lyzw",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25231454927",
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
    "created_at": "2026-05-06T18:36:10Z",
    "label": {
      "name": "P3",
      "color": "fbca04"
    },
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/326",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/326/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/326/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/326/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/issues/326",
      "id": 4393572237,
      "node_id": "I_kwDOSNUxQM8AAAABBeCXjQ",
      "number": 326,
      "title": "chore(templates/specorator): require explicit run-count in stability-loop task DoD",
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
      "created_at": "2026-05-06T18:36:09Z",
      "updated_at": "2026-05-06T23:11:08Z",
      "closed_at": "2026-05-06T23:11:08Z",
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
      "body": "## Context\n\nSurfaced as R-VITEST-001 during `adopt-vitest` (PR #313). NFR-VITEST-002 specified \"0 flakes across 10 consecutive runs\"; QA captured 5 runs before stage handoff, leaving the loop incomplete. Reviewer accepted at 5-run evidence as a known limitation, but the gap is structural: the planner did not size the stability loop as a discrete task with an explicit run-count DoD.\n\n## Goal\n\nWhen an NFR specifies a stability-loop target (\"N consecutive runs without flakes\"), the corresponding task must encode N in its Definition of Done.\n\n## Acceptance\n\n- `templates/tasks-template.md` includes a worked example: \"Stability loop — Definition of Done: `for i in $(seq 1 N); do <command>; done` exits 0 each iteration; evidence (timestamps + counts) appended to test-report.md.\"\n- `docs/specorator.md` Stage 6 (Tasks) guidance reflects this: any stability-loop NFR generates a 1:1 task with an explicit, countable DoD.\n- Existing planner agent prompt (`.claude/agents/planner.md`) optionally updated to mention this rule.\n\n## Source\n\nSpecorator-improvement proposal A6 from `specs/adopt-vitest/retrospective.md`.\n\n## References\n\n- PR #313, PR #315.\n- `templates/tasks-template.md`\n- `docs/specorator.md` (Stage 6)\n- `.claude/agents/planner.md`",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/326/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/326/timeline",
      "performed_via_github_app": null,
      "state_reason": "completed",
      "pinned_comment": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25231454836,
    "node_id": "LE_lADOSNUxQM8AAAABBeCXjc8AAAAF3-lydA",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25231454836",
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
    "created_at": "2026-05-06T18:36:10Z",
    "label": {
      "name": "enhancement",
      "color": "a2eeef"
    },
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/326",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/326/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/326/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/326/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/issues/326",
      "id": 4393572237,
      "node_id": "I_kwDOSNUxQM8AAAABBeCXjQ",
      "number": 326,
      "title": "chore(templates/specorator): require explicit run-count in stability-loop task DoD",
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
      "created_at": "2026-05-06T18:36:09Z",
      "updated_at": "2026-05-06T23:11:08Z",
      "closed_at": "2026-05-06T23:11:08Z",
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
      "body": "## Context\n\nSurfaced as R-VITEST-001 during `adopt-vitest` (PR #313). NFR-VITEST-002 specified \"0 flakes across 10 consecutive runs\"; QA captured 5 runs before stage handoff, leaving the loop incomplete. Reviewer accepted at 5-run evidence as a known limitation, but the gap is structural: the planner did not size the stability loop as a discrete task with an explicit run-count DoD.\n\n## Goal\n\nWhen an NFR specifies a stability-loop target (\"N consecutive runs without flakes\"), the corresponding task must encode N in its Definition of Done.\n\n## Acceptance\n\n- `templates/tasks-template.md` includes a worked example: \"Stability loop — Definition of Done: `for i in $(seq 1 N); do <command>; done` exits 0 each iteration; evidence (timestamps + counts) appended to test-report.md.\"\n- `docs/specorator.md` Stage 6 (Tasks) guidance reflects this: any stability-loop NFR generates a 1:1 task with an explicit, countable DoD.\n- Existing planner agent prompt (`.claude/agents/planner.md`) optionally updated to mention this rule.\n\n## Source\n\nSpecorator-improvement proposal A6 from `specs/adopt-vitest/retrospective.md`.\n\n## References\n\n- PR #313, PR #315.\n- `templates/tasks-template.md`\n- `docs/specorator.md` (Stage 6)\n- `.claude/agents/planner.md`",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/326/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/326/timeline",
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
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/326",
    "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
    "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/326/labels{/name}",
    "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/326/comments",
    "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/326/events",
    "html_url": "https://github.com/Luis85/agentic-workflow/issues/326",
    "id": 4393572237,
    "node_id": "I_kwDOSNUxQM8AAAABBeCXjQ",
    "number": 326,
    "title": "chore(templates/specorator): require explicit run-count in stability-loop task DoD",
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
    "created_at": "2026-05-06T18:36:09Z",
    "updated_at": "2026-05-06T23:11:08Z",
    "closed_at": "2026-05-06T23:11:08Z",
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
    "body": "## Context\n\nSurfaced as R-VITEST-001 during `adopt-vitest` (PR #313). NFR-VITEST-002 specified \"0 flakes across 10 consecutive runs\"; QA captured 5 runs before stage handoff, leaving the loop incomplete. Reviewer accepted at 5-run evidence as a known limitation, but the gap is structural: the planner did not size the stability loop as a discrete task with an explicit run-count DoD.\n\n## Goal\n\nWhen an NFR specifies a stability-loop target (\"N consecutive runs without flakes\"), the corresponding task must encode N in its Definition of Done.\n\n## Acceptance\n\n- `templates/tasks-template.md` includes a worked example: \"Stability loop — Definition of Done: `for i in $(seq 1 N); do <command>; done` exits 0 each iteration; evidence (timestamps + counts) appended to test-report.md.\"\n- `docs/specorator.md` Stage 6 (Tasks) guidance reflects this: any stability-loop NFR generates a 1:1 task with an explicit, countable DoD.\n- Existing planner agent prompt (`.claude/agents/planner.md`) optionally updated to mention this rule.\n\n## Source\n\nSpecorator-improvement proposal A6 from `specs/adopt-vitest/retrospective.md`.\n\n## References\n\n- PR #313, PR #315.\n- `templates/tasks-template.md`\n- `docs/specorator.md` (Stage 6)\n- `.claude/agents/planner.md`",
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
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/326/reactions",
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
    "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/326/timeline",
    "performed_via_github_app": null,
    "state_reason": "completed",
    "pinned_comment": null
  },
  "comments": [],
  "events": [
    {
      "id": 25239891262,
      "node_id": "REFE_lADOSNUxQM8AAAABBeCXjc8AAAAF4GotPg",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25239891262",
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
      "commit_id": "26aa9640a427a0ccda85837aaa772b4937f0c96a",
      "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/26aa9640a427a0ccda85837aaa772b4937f0c96a",
      "created_at": "2026-05-06T23:11:08Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/326",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/326/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/326/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/326/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/issues/326",
        "id": 4393572237,
        "node_id": "I_kwDOSNUxQM8AAAABBeCXjQ",
        "number": 326,
        "title": "chore(templates/specorator): require explicit run-count in stability-loop task DoD",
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
        "created_at": "2026-05-06T18:36:09Z",
        "updated_at": "2026-05-06T23:11:08Z",
        "closed_at": "2026-05-06T23:11:08Z",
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
        "body": "## Context\n\nSurfaced as R-VITEST-001 during `adopt-vitest` (PR #313). NFR-VITEST-002 specified \"0 flakes across 10 consecutive runs\"; QA captured 5 runs before stage handoff, leaving the loop incomplete. Reviewer accepted at 5-run evidence as a known limitation, but the gap is structural: the planner did not size the stability loop as a discrete task with an explicit run-count DoD.\n\n## Goal\n\nWhen an NFR specifies a stability-loop target (\"N consecutive runs without flakes\"), the corresponding task must encode N in its Definition of Done.\n\n## Acceptance\n\n- `templates/tasks-template.md` includes a worked example: \"Stability loop — Definition of Done: `for i in $(seq 1 N); do <command>; done` exits 0 each iteration; evidence (timestamps + counts) appended to test-report.md.\"\n- `docs/specorator.md` Stage 6 (Tasks) guidance reflects this: any stability-loop NFR generates a 1:1 task with an explicit, countable DoD.\n- Existing planner agent prompt (`.claude/agents/planner.md`) optionally updated to mention this rule.\n\n## Source\n\nSpecorator-improvement proposal A6 from `specs/adopt-vitest/retrospective.md`.\n\n## References\n\n- PR #313, PR #315.\n- `templates/tasks-template.md`\n- `docs/specorator.md` (Stage 6)\n- `.claude/agents/planner.md`",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/326/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/326/timeline",
        "performed_via_github_app": null,
        "state_reason": "completed",
        "pinned_comment": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25239891249,
      "node_id": "CE_lADOSNUxQM8AAAABBeCXjc8AAAAF4GotMQ",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25239891249",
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
      "created_at": "2026-05-06T23:11:08Z",
      "state_reason": null,
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/326",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/326/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/326/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/326/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/issues/326",
        "id": 4393572237,
        "node_id": "I_kwDOSNUxQM8AAAABBeCXjQ",
        "number": 326,
        "title": "chore(templates/specorator): require explicit run-count in stability-loop task DoD",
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
        "created_at": "2026-05-06T18:36:09Z",
        "updated_at": "2026-05-06T23:11:08Z",
        "closed_at": "2026-05-06T23:11:08Z",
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
        "body": "## Context\n\nSurfaced as R-VITEST-001 during `adopt-vitest` (PR #313). NFR-VITEST-002 specified \"0 flakes across 10 consecutive runs\"; QA captured 5 runs before stage handoff, leaving the loop incomplete. Reviewer accepted at 5-run evidence as a known limitation, but the gap is structural: the planner did not size the stability loop as a discrete task with an explicit run-count DoD.\n\n## Goal\n\nWhen an NFR specifies a stability-loop target (\"N consecutive runs without flakes\"), the corresponding task must encode N in its Definition of Done.\n\n## Acceptance\n\n- `templates/tasks-template.md` includes a worked example: \"Stability loop — Definition of Done: `for i in $(seq 1 N); do <command>; done` exits 0 each iteration; evidence (timestamps + counts) appended to test-report.md.\"\n- `docs/specorator.md` Stage 6 (Tasks) guidance reflects this: any stability-loop NFR generates a 1:1 task with an explicit, countable DoD.\n- Existing planner agent prompt (`.claude/agents/planner.md`) optionally updated to mention this rule.\n\n## Source\n\nSpecorator-improvement proposal A6 from `specs/adopt-vitest/retrospective.md`.\n\n## References\n\n- PR #313, PR #315.\n- `templates/tasks-template.md`\n- `docs/specorator.md` (Stage 6)\n- `.claude/agents/planner.md`",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/326/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/326/timeline",
        "performed_via_github_app": null,
        "state_reason": "completed",
        "pinned_comment": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25231455033,
      "node_id": "LE_lADOSNUxQM8AAAABBeCXjc8AAAAF3-lzOQ",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25231455033",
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
      "created_at": "2026-05-06T18:36:11Z",
      "label": {
        "name": "track:specorator-improvement",
        "color": "0E8A16"
      },
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/326",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/326/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/326/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/326/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/issues/326",
        "id": 4393572237,
        "node_id": "I_kwDOSNUxQM8AAAABBeCXjQ",
        "number": 326,
        "title": "chore(templates/specorator): require explicit run-count in stability-loop task DoD",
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
        "created_at": "2026-05-06T18:36:09Z",
        "updated_at": "2026-05-06T23:11:08Z",
        "closed_at": "2026-05-06T23:11:08Z",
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
        "body": "## Context\n\nSurfaced as R-VITEST-001 during `adopt-vitest` (PR #313). NFR-VITEST-002 specified \"0 flakes across 10 consecutive runs\"; QA captured 5 runs before stage handoff, leaving the loop incomplete. Reviewer accepted at 5-run evidence as a known limitation, but the gap is structural: the planner did not size the stability loop as a discrete task with an explicit run-count DoD.\n\n## Goal\n\nWhen an NFR specifies a stability-loop target (\"N consecutive runs without flakes\"), the corresponding task must encode N in its Definition of Done.\n\n## Acceptance\n\n- `templates/tasks-template.md` includes a worked example: \"Stability loop — Definition of Done: `for i in $(seq 1 N); do <command>; done` exits 0 each iteration; evidence (timestamps + counts) appended to test-report.md.\"\n- `docs/specorator.md` Stage 6 (Tasks) guidance reflects this: any stability-loop NFR generates a 1:1 task with an explicit, countable DoD.\n- Existing planner agent prompt (`.claude/agents/planner.md`) optionally updated to mention this rule.\n\n## Source\n\nSpecorator-improvement proposal A6 from `specs/adopt-vitest/retrospective.md`.\n\n## References\n\n- PR #313, PR #315.\n- `templates/tasks-template.md`\n- `docs/specorator.md` (Stage 6)\n- `.claude/agents/planner.md`",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/326/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/326/timeline",
        "performed_via_github_app": null,
        "state_reason": "completed",
        "pinned_comment": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25231454927,
      "node_id": "LE_lADOSNUxQM8AAAABBeCXjc8AAAAF3-lyzw",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25231454927",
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
      "created_at": "2026-05-06T18:36:10Z",
      "label": {
        "name": "P3",
        "color": "fbca04"
      },
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/326",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/326/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/326/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/326/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/issues/326",
        "id": 4393572237,
        "node_id": "I_kwDOSNUxQM8AAAABBeCXjQ",
        "number": 326,
        "title": "chore(templates/specorator): require explicit run-count in stability-loop task DoD",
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
        "created_at": "2026-05-06T18:36:09Z",
        "updated_at": "2026-05-06T23:11:08Z",
        "closed_at": "2026-05-06T23:11:08Z",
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
        "body": "## Context\n\nSurfaced as R-VITEST-001 during `adopt-vitest` (PR #313). NFR-VITEST-002 specified \"0 flakes across 10 consecutive runs\"; QA captured 5 runs before stage handoff, leaving the loop incomplete. Reviewer accepted at 5-run evidence as a known limitation, but the gap is structural: the planner did not size the stability loop as a discrete task with an explicit run-count DoD.\n\n## Goal\n\nWhen an NFR specifies a stability-loop target (\"N consecutive runs without flakes\"), the corresponding task must encode N in its Definition of Done.\n\n## Acceptance\n\n- `templates/tasks-template.md` includes a worked example: \"Stability loop — Definition of Done: `for i in $(seq 1 N); do <command>; done` exits 0 each iteration; evidence (timestamps + counts) appended to test-report.md.\"\n- `docs/specorator.md` Stage 6 (Tasks) guidance reflects this: any stability-loop NFR generates a 1:1 task with an explicit, countable DoD.\n- Existing planner agent prompt (`.claude/agents/planner.md`) optionally updated to mention this rule.\n\n## Source\n\nSpecorator-improvement proposal A6 from `specs/adopt-vitest/retrospective.md`.\n\n## References\n\n- PR #313, PR #315.\n- `templates/tasks-template.md`\n- `docs/specorator.md` (Stage 6)\n- `.claude/agents/planner.md`",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/326/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/326/timeline",
        "performed_via_github_app": null,
        "state_reason": "completed",
        "pinned_comment": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25231454836,
      "node_id": "LE_lADOSNUxQM8AAAABBeCXjc8AAAAF3-lydA",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25231454836",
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
      "created_at": "2026-05-06T18:36:10Z",
      "label": {
        "name": "enhancement",
        "color": "a2eeef"
      },
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/326",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/326/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/326/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/326/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/issues/326",
        "id": 4393572237,
        "node_id": "I_kwDOSNUxQM8AAAABBeCXjQ",
        "number": 326,
        "title": "chore(templates/specorator): require explicit run-count in stability-loop task DoD",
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
        "created_at": "2026-05-06T18:36:09Z",
        "updated_at": "2026-05-06T23:11:08Z",
        "closed_at": "2026-05-06T23:11:08Z",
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
        "body": "## Context\n\nSurfaced as R-VITEST-001 during `adopt-vitest` (PR #313). NFR-VITEST-002 specified \"0 flakes across 10 consecutive runs\"; QA captured 5 runs before stage handoff, leaving the loop incomplete. Reviewer accepted at 5-run evidence as a known limitation, but the gap is structural: the planner did not size the stability loop as a discrete task with an explicit run-count DoD.\n\n## Goal\n\nWhen an NFR specifies a stability-loop target (\"N consecutive runs without flakes\"), the corresponding task must encode N in its Definition of Done.\n\n## Acceptance\n\n- `templates/tasks-template.md` includes a worked example: \"Stability loop — Definition of Done: `for i in $(seq 1 N); do <command>; done` exits 0 each iteration; evidence (timestamps + counts) appended to test-report.md.\"\n- `docs/specorator.md` Stage 6 (Tasks) guidance reflects this: any stability-loop NFR generates a 1:1 task with an explicit, countable DoD.\n- Existing planner agent prompt (`.claude/agents/planner.md`) optionally updated to mention this rule.\n\n## Source\n\nSpecorator-improvement proposal A6 from `specs/adopt-vitest/retrospective.md`.\n\n## References\n\n- PR #313, PR #315.\n- `templates/tasks-template.md`\n- `docs/specorator.md` (Stage 6)\n- `.claude/agents/planner.md`",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/326/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/326/timeline",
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
