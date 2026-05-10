---
number: 197
kind: issue
type: issue
type_locked: false
title: "docs(P3): 5-minute onboarding rewrite — persona-keyed quickstart, move slash inventory"
aliases:
  - "docs(P3): 5-minute onboarding rewrite — persona-keyed quickstart, move slash inventory"
state: closed
state_reason: completed
url: https://github.com/Luis85/agentic-workflow/issues/197
author: Luis85
labels:
  - documentation
  - P3
milestone: null
assignees: []
created_at: 2026-05-02T11:42:07Z
updated_at: 2026-05-02T14:23:55Z
closed_at: 2026-05-02T14:23:55Z
comments_count: 1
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
  - documentation
  - P3
  - kind/issue
  - type/issue
  - status/cancelled
---

# docs(P3): 5-minute onboarding rewrite — persona-keyed quickstart, move slash inventory

Source: https://github.com/Luis85/agentic-workflow/issues/197

## Body

**Severity:** P3 — onboarding friction.

## Symptom

`README.md` is ~480 lines. New adopter cannot complete the "Get started in 5 minutes" claim because:

- §`Get started in 5 minutes` competes with §`Common starting points`, §`Slash commands reference` (60+ commands), §`Plain-English glossary`, §`Workflow at a glance`, §`Roadmap`, per-role sections.
- Conversational entry (the recommended path per `CLAUDE.md`) is buried below the slash-commands dump.
- Persona ambiguity — adopter on Cursor reads "Claude Code free tier works" plus "tool-agnostic conventions" and gets confused.

## Proposed shape

- README ≤ 80 lines: hero, what + who, install (one block), persona-keyed quickstart (3 lines per persona linking to a deeper guide).
- Move slash-commands inventory to `docs/slash-commands.md` (already exists or generate from `scripts/lib/commands.ts`).
- Move per-role and per-track deep dives to `docs/onboarding/<role>.md`.
- Keep §Roadmap as a small table linking to canonical issues.
- Single "Conversational entry" block at the top: "say *let's start a feature* and Claude takes it from here."

## Acceptance

- [ ] New README ≤ 80 lines, time-on-task to first slash command ≤ 5 min for a Claude Code adopter.
- [ ] Slash-commands inventory lives in `docs/`, not README.
- [ ] Per-persona `docs/onboarding/<role>.md` files (or a single document with persona anchors).
- [ ] No regressions in README link-check.

## Pointers

- [`README.md`](https://github.com/Luis85/agentic-workflow/blob/main/README.md)
- [`scripts/lib/commands.ts`](https://github.com/Luis85/agentic-workflow/blob/main/scripts/lib/commands.ts)
- [`docs/`](https://github.com/Luis85/agentic-workflow/tree/main/docs)

Relates to #92 (v1.0 documentation polish) and #194 (cross-tool walkthroughs).

## Comments

### Comment 4364019284

- Author: Luis85
- Created: 2026-05-02T14:23:55Z
- Updated: 2026-05-02T14:23:55Z
- URL: https://github.com/Luis85/agentic-workflow/issues/197#issuecomment-4364019284

Closed by merged PR #219.

Acceptance review:
- Root README is now 54 lines, below the 80-line target.
- Slash-command inventory moved to `docs/slash-commands.md`; command-doc checks/fixers now target that document instead of README.
- Persona onboarding lives in `docs/onboarding/personas.md` with README links.
- README link checks passed locally and in CI.

Verification on PR #219: `npm run verify:changed`, `npm run verify`, CI green.

## Issue Events

```json
[
  {
    "id": 25094737003,
    "node_id": "CE_lADOSNUxQM8AAAABBGaZHc8AAAAF18NMaw",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25094737003",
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
    "created_at": "2026-05-02T14:23:55Z",
    "state_reason": null,
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/197",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/197/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/197/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/197/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/issues/197",
      "id": 4368800029,
      "node_id": "I_kwDOSNUxQM8AAAABBGaZHQ",
      "number": 197,
      "title": "docs(P3): 5-minute onboarding rewrite — persona-keyed quickstart, move slash inventory",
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
          "id": 10845759385,
          "node_id": "LA_kwDOSNUxQM8AAAAChnUnmQ",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/P3",
          "name": "P3",
          "color": "fbca04",
          "default": false,
          "description": "Medium / planned, can wait"
        }
      ],
      "state": "closed",
      "locked": false,
      "assignees": [],
      "milestone": null,
      "comments": 1,
      "created_at": "2026-05-02T11:42:07Z",
      "updated_at": "2026-05-02T14:23:55Z",
      "closed_at": "2026-05-02T14:23:55Z",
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
      "body": "**Severity:** P3 — onboarding friction.\n\n## Symptom\n\n`README.md` is ~480 lines. New adopter cannot complete the \"Get started in 5 minutes\" claim because:\n\n- §`Get started in 5 minutes` competes with §`Common starting points`, §`Slash commands reference` (60+ commands), §`Plain-English glossary`, §`Workflow at a glance`, §`Roadmap`, per-role sections.\n- Conversational entry (the recommended path per `CLAUDE.md`) is buried below the slash-commands dump.\n- Persona ambiguity — adopter on Cursor reads \"Claude Code free tier works\" plus \"tool-agnostic conventions\" and gets confused.\n\n## Proposed shape\n\n- README ≤ 80 lines: hero, what + who, install (one block), persona-keyed quickstart (3 lines per persona linking to a deeper guide).\n- Move slash-commands inventory to `docs/slash-commands.md` (already exists or generate from `scripts/lib/commands.ts`).\n- Move per-role and per-track deep dives to `docs/onboarding/<role>.md`.\n- Keep §Roadmap as a small table linking to canonical issues.\n- Single \"Conversational entry\" block at the top: \"say *let's start a feature* and Claude takes it from here.\"\n\n## Acceptance\n\n- [ ] New README ≤ 80 lines, time-on-task to first slash command ≤ 5 min for a Claude Code adopter.\n- [ ] Slash-commands inventory lives in `docs/`, not README.\n- [ ] Per-persona `docs/onboarding/<role>.md` files (or a single document with persona anchors).\n- [ ] No regressions in README link-check.\n\n## Pointers\n\n- [`README.md`](https://github.com/Luis85/agentic-workflow/blob/main/README.md)\n- [`scripts/lib/commands.ts`](https://github.com/Luis85/agentic-workflow/blob/main/scripts/lib/commands.ts)\n- [`docs/`](https://github.com/Luis85/agentic-workflow/tree/main/docs)\n\nRelates to #92 (v1.0 documentation polish) and #194 (cross-tool walkthroughs).\n",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/197/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/197/timeline",
      "performed_via_github_app": null,
      "state_reason": "completed",
      "pinned_comment": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25094322272,
    "node_id": "LE_lADOSNUxQM8AAAABBGaZHc8AAAAF17z4YA",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25094322272",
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
    "created_at": "2026-05-02T13:41:46Z",
    "label": {
      "name": "P3",
      "color": "fbca04"
    },
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/197",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/197/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/197/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/197/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/issues/197",
      "id": 4368800029,
      "node_id": "I_kwDOSNUxQM8AAAABBGaZHQ",
      "number": 197,
      "title": "docs(P3): 5-minute onboarding rewrite — persona-keyed quickstart, move slash inventory",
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
          "id": 10845759385,
          "node_id": "LA_kwDOSNUxQM8AAAAChnUnmQ",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/P3",
          "name": "P3",
          "color": "fbca04",
          "default": false,
          "description": "Medium / planned, can wait"
        }
      ],
      "state": "closed",
      "locked": false,
      "assignees": [],
      "milestone": null,
      "comments": 1,
      "created_at": "2026-05-02T11:42:07Z",
      "updated_at": "2026-05-02T14:23:55Z",
      "closed_at": "2026-05-02T14:23:55Z",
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
      "body": "**Severity:** P3 — onboarding friction.\n\n## Symptom\n\n`README.md` is ~480 lines. New adopter cannot complete the \"Get started in 5 minutes\" claim because:\n\n- §`Get started in 5 minutes` competes with §`Common starting points`, §`Slash commands reference` (60+ commands), §`Plain-English glossary`, §`Workflow at a glance`, §`Roadmap`, per-role sections.\n- Conversational entry (the recommended path per `CLAUDE.md`) is buried below the slash-commands dump.\n- Persona ambiguity — adopter on Cursor reads \"Claude Code free tier works\" plus \"tool-agnostic conventions\" and gets confused.\n\n## Proposed shape\n\n- README ≤ 80 lines: hero, what + who, install (one block), persona-keyed quickstart (3 lines per persona linking to a deeper guide).\n- Move slash-commands inventory to `docs/slash-commands.md` (already exists or generate from `scripts/lib/commands.ts`).\n- Move per-role and per-track deep dives to `docs/onboarding/<role>.md`.\n- Keep §Roadmap as a small table linking to canonical issues.\n- Single \"Conversational entry\" block at the top: \"say *let's start a feature* and Claude takes it from here.\"\n\n## Acceptance\n\n- [ ] New README ≤ 80 lines, time-on-task to first slash command ≤ 5 min for a Claude Code adopter.\n- [ ] Slash-commands inventory lives in `docs/`, not README.\n- [ ] Per-persona `docs/onboarding/<role>.md` files (or a single document with persona anchors).\n- [ ] No regressions in README link-check.\n\n## Pointers\n\n- [`README.md`](https://github.com/Luis85/agentic-workflow/blob/main/README.md)\n- [`scripts/lib/commands.ts`](https://github.com/Luis85/agentic-workflow/blob/main/scripts/lib/commands.ts)\n- [`docs/`](https://github.com/Luis85/agentic-workflow/tree/main/docs)\n\nRelates to #92 (v1.0 documentation polish) and #194 (cross-tool walkthroughs).\n",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/197/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/197/timeline",
      "performed_via_github_app": null,
      "state_reason": "completed",
      "pinned_comment": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25093258915,
    "node_id": "LE_lADOSNUxQM8AAAABBGaZHc8AAAAF16y-ow",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25093258915",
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
    "created_at": "2026-05-02T11:42:08Z",
    "label": {
      "name": "documentation",
      "color": "0075ca"
    },
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/197",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/197/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/197/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/197/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/issues/197",
      "id": 4368800029,
      "node_id": "I_kwDOSNUxQM8AAAABBGaZHQ",
      "number": 197,
      "title": "docs(P3): 5-minute onboarding rewrite — persona-keyed quickstart, move slash inventory",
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
          "id": 10845759385,
          "node_id": "LA_kwDOSNUxQM8AAAAChnUnmQ",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/P3",
          "name": "P3",
          "color": "fbca04",
          "default": false,
          "description": "Medium / planned, can wait"
        }
      ],
      "state": "closed",
      "locked": false,
      "assignees": [],
      "milestone": null,
      "comments": 1,
      "created_at": "2026-05-02T11:42:07Z",
      "updated_at": "2026-05-02T14:23:55Z",
      "closed_at": "2026-05-02T14:23:55Z",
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
      "body": "**Severity:** P3 — onboarding friction.\n\n## Symptom\n\n`README.md` is ~480 lines. New adopter cannot complete the \"Get started in 5 minutes\" claim because:\n\n- §`Get started in 5 minutes` competes with §`Common starting points`, §`Slash commands reference` (60+ commands), §`Plain-English glossary`, §`Workflow at a glance`, §`Roadmap`, per-role sections.\n- Conversational entry (the recommended path per `CLAUDE.md`) is buried below the slash-commands dump.\n- Persona ambiguity — adopter on Cursor reads \"Claude Code free tier works\" plus \"tool-agnostic conventions\" and gets confused.\n\n## Proposed shape\n\n- README ≤ 80 lines: hero, what + who, install (one block), persona-keyed quickstart (3 lines per persona linking to a deeper guide).\n- Move slash-commands inventory to `docs/slash-commands.md` (already exists or generate from `scripts/lib/commands.ts`).\n- Move per-role and per-track deep dives to `docs/onboarding/<role>.md`.\n- Keep §Roadmap as a small table linking to canonical issues.\n- Single \"Conversational entry\" block at the top: \"say *let's start a feature* and Claude takes it from here.\"\n\n## Acceptance\n\n- [ ] New README ≤ 80 lines, time-on-task to first slash command ≤ 5 min for a Claude Code adopter.\n- [ ] Slash-commands inventory lives in `docs/`, not README.\n- [ ] Per-persona `docs/onboarding/<role>.md` files (or a single document with persona anchors).\n- [ ] No regressions in README link-check.\n\n## Pointers\n\n- [`README.md`](https://github.com/Luis85/agentic-workflow/blob/main/README.md)\n- [`scripts/lib/commands.ts`](https://github.com/Luis85/agentic-workflow/blob/main/scripts/lib/commands.ts)\n- [`docs/`](https://github.com/Luis85/agentic-workflow/tree/main/docs)\n\nRelates to #92 (v1.0 documentation polish) and #194 (cross-tool walkthroughs).\n",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/197/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/197/timeline",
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
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/197",
    "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
    "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/197/labels{/name}",
    "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/197/comments",
    "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/197/events",
    "html_url": "https://github.com/Luis85/agentic-workflow/issues/197",
    "id": 4368800029,
    "node_id": "I_kwDOSNUxQM8AAAABBGaZHQ",
    "number": 197,
    "title": "docs(P3): 5-minute onboarding rewrite — persona-keyed quickstart, move slash inventory",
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
        "id": 10845759385,
        "node_id": "LA_kwDOSNUxQM8AAAAChnUnmQ",
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/P3",
        "name": "P3",
        "color": "fbca04",
        "default": false,
        "description": "Medium / planned, can wait"
      }
    ],
    "state": "closed",
    "locked": false,
    "assignees": [],
    "milestone": null,
    "comments": 1,
    "created_at": "2026-05-02T11:42:07Z",
    "updated_at": "2026-05-02T14:23:55Z",
    "closed_at": "2026-05-02T14:23:55Z",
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
    "body": "**Severity:** P3 — onboarding friction.\n\n## Symptom\n\n`README.md` is ~480 lines. New adopter cannot complete the \"Get started in 5 minutes\" claim because:\n\n- §`Get started in 5 minutes` competes with §`Common starting points`, §`Slash commands reference` (60+ commands), §`Plain-English glossary`, §`Workflow at a glance`, §`Roadmap`, per-role sections.\n- Conversational entry (the recommended path per `CLAUDE.md`) is buried below the slash-commands dump.\n- Persona ambiguity — adopter on Cursor reads \"Claude Code free tier works\" plus \"tool-agnostic conventions\" and gets confused.\n\n## Proposed shape\n\n- README ≤ 80 lines: hero, what + who, install (one block), persona-keyed quickstart (3 lines per persona linking to a deeper guide).\n- Move slash-commands inventory to `docs/slash-commands.md` (already exists or generate from `scripts/lib/commands.ts`).\n- Move per-role and per-track deep dives to `docs/onboarding/<role>.md`.\n- Keep §Roadmap as a small table linking to canonical issues.\n- Single \"Conversational entry\" block at the top: \"say *let's start a feature* and Claude takes it from here.\"\n\n## Acceptance\n\n- [ ] New README ≤ 80 lines, time-on-task to first slash command ≤ 5 min for a Claude Code adopter.\n- [ ] Slash-commands inventory lives in `docs/`, not README.\n- [ ] Per-persona `docs/onboarding/<role>.md` files (or a single document with persona anchors).\n- [ ] No regressions in README link-check.\n\n## Pointers\n\n- [`README.md`](https://github.com/Luis85/agentic-workflow/blob/main/README.md)\n- [`scripts/lib/commands.ts`](https://github.com/Luis85/agentic-workflow/blob/main/scripts/lib/commands.ts)\n- [`docs/`](https://github.com/Luis85/agentic-workflow/tree/main/docs)\n\nRelates to #92 (v1.0 documentation polish) and #194 (cross-tool walkthroughs).\n",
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
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/197/reactions",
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
    "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/197/timeline",
    "performed_via_github_app": null,
    "state_reason": "completed",
    "pinned_comment": null
  },
  "comments": [
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/comments/4364019284",
      "html_url": "https://github.com/Luis85/agentic-workflow/issues/197#issuecomment-4364019284",
      "issue_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/197",
      "id": 4364019284,
      "node_id": "IC_kwDOSNUxQM8AAAABBB2mVA",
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
      "created_at": "2026-05-02T14:23:55Z",
      "updated_at": "2026-05-02T14:23:55Z",
      "body": "Closed by merged PR #219.\n\nAcceptance review:\n- Root README is now 54 lines, below the 80-line target.\n- Slash-command inventory moved to `docs/slash-commands.md`; command-doc checks/fixers now target that document instead of README.\n- Persona onboarding lives in `docs/onboarding/personas.md` with README links.\n- README link checks passed locally and in CI.\n\nVerification on PR #219: `npm run verify:changed`, `npm run verify`, CI green.",
      "author_association": "OWNER",
      "pin": null,
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/comments/4364019284/reactions",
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
      "id": 25094737003,
      "node_id": "CE_lADOSNUxQM8AAAABBGaZHc8AAAAF18NMaw",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25094737003",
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
      "created_at": "2026-05-02T14:23:55Z",
      "state_reason": null,
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/197",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/197/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/197/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/197/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/issues/197",
        "id": 4368800029,
        "node_id": "I_kwDOSNUxQM8AAAABBGaZHQ",
        "number": 197,
        "title": "docs(P3): 5-minute onboarding rewrite — persona-keyed quickstart, move slash inventory",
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
            "id": 10845759385,
            "node_id": "LA_kwDOSNUxQM8AAAAChnUnmQ",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/P3",
            "name": "P3",
            "color": "fbca04",
            "default": false,
            "description": "Medium / planned, can wait"
          }
        ],
        "state": "closed",
        "locked": false,
        "assignees": [],
        "milestone": null,
        "comments": 1,
        "created_at": "2026-05-02T11:42:07Z",
        "updated_at": "2026-05-02T14:23:55Z",
        "closed_at": "2026-05-02T14:23:55Z",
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
        "body": "**Severity:** P3 — onboarding friction.\n\n## Symptom\n\n`README.md` is ~480 lines. New adopter cannot complete the \"Get started in 5 minutes\" claim because:\n\n- §`Get started in 5 minutes` competes with §`Common starting points`, §`Slash commands reference` (60+ commands), §`Plain-English glossary`, §`Workflow at a glance`, §`Roadmap`, per-role sections.\n- Conversational entry (the recommended path per `CLAUDE.md`) is buried below the slash-commands dump.\n- Persona ambiguity — adopter on Cursor reads \"Claude Code free tier works\" plus \"tool-agnostic conventions\" and gets confused.\n\n## Proposed shape\n\n- README ≤ 80 lines: hero, what + who, install (one block), persona-keyed quickstart (3 lines per persona linking to a deeper guide).\n- Move slash-commands inventory to `docs/slash-commands.md` (already exists or generate from `scripts/lib/commands.ts`).\n- Move per-role and per-track deep dives to `docs/onboarding/<role>.md`.\n- Keep §Roadmap as a small table linking to canonical issues.\n- Single \"Conversational entry\" block at the top: \"say *let's start a feature* and Claude takes it from here.\"\n\n## Acceptance\n\n- [ ] New README ≤ 80 lines, time-on-task to first slash command ≤ 5 min for a Claude Code adopter.\n- [ ] Slash-commands inventory lives in `docs/`, not README.\n- [ ] Per-persona `docs/onboarding/<role>.md` files (or a single document with persona anchors).\n- [ ] No regressions in README link-check.\n\n## Pointers\n\n- [`README.md`](https://github.com/Luis85/agentic-workflow/blob/main/README.md)\n- [`scripts/lib/commands.ts`](https://github.com/Luis85/agentic-workflow/blob/main/scripts/lib/commands.ts)\n- [`docs/`](https://github.com/Luis85/agentic-workflow/tree/main/docs)\n\nRelates to #92 (v1.0 documentation polish) and #194 (cross-tool walkthroughs).\n",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/197/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/197/timeline",
        "performed_via_github_app": null,
        "state_reason": "completed",
        "pinned_comment": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25094322272,
      "node_id": "LE_lADOSNUxQM8AAAABBGaZHc8AAAAF17z4YA",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25094322272",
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
      "created_at": "2026-05-02T13:41:46Z",
      "label": {
        "name": "P3",
        "color": "fbca04"
      },
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/197",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/197/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/197/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/197/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/issues/197",
        "id": 4368800029,
        "node_id": "I_kwDOSNUxQM8AAAABBGaZHQ",
        "number": 197,
        "title": "docs(P3): 5-minute onboarding rewrite — persona-keyed quickstart, move slash inventory",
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
            "id": 10845759385,
            "node_id": "LA_kwDOSNUxQM8AAAAChnUnmQ",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/P3",
            "name": "P3",
            "color": "fbca04",
            "default": false,
            "description": "Medium / planned, can wait"
          }
        ],
        "state": "closed",
        "locked": false,
        "assignees": [],
        "milestone": null,
        "comments": 1,
        "created_at": "2026-05-02T11:42:07Z",
        "updated_at": "2026-05-02T14:23:55Z",
        "closed_at": "2026-05-02T14:23:55Z",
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
        "body": "**Severity:** P3 — onboarding friction.\n\n## Symptom\n\n`README.md` is ~480 lines. New adopter cannot complete the \"Get started in 5 minutes\" claim because:\n\n- §`Get started in 5 minutes` competes with §`Common starting points`, §`Slash commands reference` (60+ commands), §`Plain-English glossary`, §`Workflow at a glance`, §`Roadmap`, per-role sections.\n- Conversational entry (the recommended path per `CLAUDE.md`) is buried below the slash-commands dump.\n- Persona ambiguity — adopter on Cursor reads \"Claude Code free tier works\" plus \"tool-agnostic conventions\" and gets confused.\n\n## Proposed shape\n\n- README ≤ 80 lines: hero, what + who, install (one block), persona-keyed quickstart (3 lines per persona linking to a deeper guide).\n- Move slash-commands inventory to `docs/slash-commands.md` (already exists or generate from `scripts/lib/commands.ts`).\n- Move per-role and per-track deep dives to `docs/onboarding/<role>.md`.\n- Keep §Roadmap as a small table linking to canonical issues.\n- Single \"Conversational entry\" block at the top: \"say *let's start a feature* and Claude takes it from here.\"\n\n## Acceptance\n\n- [ ] New README ≤ 80 lines, time-on-task to first slash command ≤ 5 min for a Claude Code adopter.\n- [ ] Slash-commands inventory lives in `docs/`, not README.\n- [ ] Per-persona `docs/onboarding/<role>.md` files (or a single document with persona anchors).\n- [ ] No regressions in README link-check.\n\n## Pointers\n\n- [`README.md`](https://github.com/Luis85/agentic-workflow/blob/main/README.md)\n- [`scripts/lib/commands.ts`](https://github.com/Luis85/agentic-workflow/blob/main/scripts/lib/commands.ts)\n- [`docs/`](https://github.com/Luis85/agentic-workflow/tree/main/docs)\n\nRelates to #92 (v1.0 documentation polish) and #194 (cross-tool walkthroughs).\n",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/197/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/197/timeline",
        "performed_via_github_app": null,
        "state_reason": "completed",
        "pinned_comment": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25093258915,
      "node_id": "LE_lADOSNUxQM8AAAABBGaZHc8AAAAF16y-ow",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25093258915",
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
      "created_at": "2026-05-02T11:42:08Z",
      "label": {
        "name": "documentation",
        "color": "0075ca"
      },
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/197",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/197/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/197/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/197/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/issues/197",
        "id": 4368800029,
        "node_id": "I_kwDOSNUxQM8AAAABBGaZHQ",
        "number": 197,
        "title": "docs(P3): 5-minute onboarding rewrite — persona-keyed quickstart, move slash inventory",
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
            "id": 10845759385,
            "node_id": "LA_kwDOSNUxQM8AAAAChnUnmQ",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/P3",
            "name": "P3",
            "color": "fbca04",
            "default": false,
            "description": "Medium / planned, can wait"
          }
        ],
        "state": "closed",
        "locked": false,
        "assignees": [],
        "milestone": null,
        "comments": 1,
        "created_at": "2026-05-02T11:42:07Z",
        "updated_at": "2026-05-02T14:23:55Z",
        "closed_at": "2026-05-02T14:23:55Z",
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
        "body": "**Severity:** P3 — onboarding friction.\n\n## Symptom\n\n`README.md` is ~480 lines. New adopter cannot complete the \"Get started in 5 minutes\" claim because:\n\n- §`Get started in 5 minutes` competes with §`Common starting points`, §`Slash commands reference` (60+ commands), §`Plain-English glossary`, §`Workflow at a glance`, §`Roadmap`, per-role sections.\n- Conversational entry (the recommended path per `CLAUDE.md`) is buried below the slash-commands dump.\n- Persona ambiguity — adopter on Cursor reads \"Claude Code free tier works\" plus \"tool-agnostic conventions\" and gets confused.\n\n## Proposed shape\n\n- README ≤ 80 lines: hero, what + who, install (one block), persona-keyed quickstart (3 lines per persona linking to a deeper guide).\n- Move slash-commands inventory to `docs/slash-commands.md` (already exists or generate from `scripts/lib/commands.ts`).\n- Move per-role and per-track deep dives to `docs/onboarding/<role>.md`.\n- Keep §Roadmap as a small table linking to canonical issues.\n- Single \"Conversational entry\" block at the top: \"say *let's start a feature* and Claude takes it from here.\"\n\n## Acceptance\n\n- [ ] New README ≤ 80 lines, time-on-task to first slash command ≤ 5 min for a Claude Code adopter.\n- [ ] Slash-commands inventory lives in `docs/`, not README.\n- [ ] Per-persona `docs/onboarding/<role>.md` files (or a single document with persona anchors).\n- [ ] No regressions in README link-check.\n\n## Pointers\n\n- [`README.md`](https://github.com/Luis85/agentic-workflow/blob/main/README.md)\n- [`scripts/lib/commands.ts`](https://github.com/Luis85/agentic-workflow/blob/main/scripts/lib/commands.ts)\n- [`docs/`](https://github.com/Luis85/agentic-workflow/tree/main/docs)\n\nRelates to #92 (v1.0 documentation polish) and #194 (cross-tool walkthroughs).\n",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/197/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/197/timeline",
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
