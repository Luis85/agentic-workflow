---
number: 190
kind: issue
type: issue
type_locked: false
title: "chore(P2): Triage 10 ADRs in proposed status — flip shipped tracks to accepted"
aliases:
  - "chore(P2): Triage 10 ADRs in proposed status — flip shipped tracks to accepted"
state: closed
state_reason: completed
url: https://github.com/Luis85/agentic-workflow/issues/190
author: Luis85
labels:
  - documentation
  - enhancement
milestone: null
assignees: []
created_at: 2026-05-02T11:41:14Z
updated_at: 2026-05-02T13:35:53Z
closed_at: 2026-05-02T13:35:53Z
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
  - enhancement
  - kind/issue
  - type/issue
  - status/cancelled
---

# chore(P2): Triage 10 ADRs in proposed status — flip shipped tracks to accepted

Source: https://github.com/Luis85/agentic-workflow/issues/190

## Body

**Severity:** P2 — 10 ADRs in `proposed` status; many already shipped.

## Symptom

`grep -l "status: proposed" docs/adr/*.md` returns 10 ADRs (0010–0019). At least 7 of these track features already on `main`:

| ADR | Status | Reality |
|---|---|---|
| ADR-0010 (shard glossary) | proposed | shipped — `docs/glossary/` exists |
| ADR-0011 (project scaffolding track) | proposed | shipped — `.claude/agents/project-scaffolder.md` |
| ADR-0012 (roadmap management track) | proposed | shipped — `roadmaps/` dir + agent |
| ADR-0013 (Obsidian as UI layer) | proposed | speculative — v2.0 (#96) |
| ADR-0014 (shard log-shaped artifacts) | proposed | speculative — listed in #92 |
| ADR-0015 (Codex review loop) | proposed | shipped — see `.codex/README.md` |
| ADR-0016 (design system as skill) | proposed | shipped — `.claude/skills/specorator-design/` |
| ADR-0017 (inputs folder) | proposed | shipped — `inputs/` + `docs/inputs-ingestion.md` |
| ADR-0018 (sites consumes tokens) | proposed | shipped — `sites/tokens.css` |
| ADR-0019 (design track) | proposed | shipped — `.claude/skills/design:*` |

## Why it matters

- Constitution Article VIII says decisions are recorded in ADRs in present tense once accepted.
- v1.0 release readiness (#92) explicitly requires "no `proposed` ADRs blocking v1.0".
- A `proposed` ADR for a shipped feature is misleading documentation.

## Proposed action

Single triage PR that flips each shipped ADR to `accepted` (or `superseded` where applicable) with no body changes (Article VIII: bodies immutable; supersede to change). Defer ADR-0013 + ADR-0014 to their own decisions.

## Acceptance

- [ ] One PR flipping ADR-0010, 0011, 0012, 0015, 0016, 0017, 0018, 0019 to `accepted`.
- [ ] ADR-0013 explicit decision: defer to v2.0 (#96) or close.
- [ ] ADR-0014 explicit decision: promote when first track shards, supersede if not pursued.
- [ ] `npm run check:adr` (if exists) green.

## Pointers

- [`docs/adr/`](https://github.com/Luis85/agentic-workflow/tree/main/docs/adr)
- Article VIII — [`memory/constitution.md`](https://github.com/Luis85/agentic-workflow/blob/main/memory/constitution.md)

Pre-req for #92 (v1.0 stability commitments).

## Comments

### Comment 4363859814

- Author: Luis85
- Created: 2026-05-02T13:16:54Z
- Updated: 2026-05-02T13:16:54Z
- URL: https://github.com/Luis85/agentic-workflow/issues/190#issuecomment-4363859814

Opened #207 for the deterministic part of this issue: ADR-0010, 0011, 0012, 0015, 0016, 0017, 0018, and 0019 are flipped to `accepted`, and `npm run verify` passed.

I left ADR-0013 and ADR-0014 as `proposed` because the issue classifies them as speculative / decision-bound. Remaining human decision: defer, close, accept, or supersede those two.

## Issue Events

```json
[
  {
    "id": 25094271576,
    "node_id": "CE_lADOSNUxQM8AAAABBGaRwM8AAAAF17wyWA",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25094271576",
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
    "created_at": "2026-05-02T13:35:53Z",
    "state_reason": null,
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/190",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/190/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/190/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/190/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/issues/190",
      "id": 4368798144,
      "node_id": "I_kwDOSNUxQM8AAAABBGaRwA",
      "number": 190,
      "title": "chore(P2): Triage 10 ADRs in proposed status — flip shipped tracks to accepted",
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
        }
      ],
      "state": "closed",
      "locked": false,
      "assignees": [],
      "milestone": null,
      "comments": 1,
      "created_at": "2026-05-02T11:41:14Z",
      "updated_at": "2026-05-02T13:35:53Z",
      "closed_at": "2026-05-02T13:35:53Z",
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
      "body": "**Severity:** P2 — 10 ADRs in `proposed` status; many already shipped.\n\n## Symptom\n\n`grep -l \"status: proposed\" docs/adr/*.md` returns 10 ADRs (0010–0019). At least 7 of these track features already on `main`:\n\n| ADR | Status | Reality |\n|---|---|---|\n| ADR-0010 (shard glossary) | proposed | shipped — `docs/glossary/` exists |\n| ADR-0011 (project scaffolding track) | proposed | shipped — `.claude/agents/project-scaffolder.md` |\n| ADR-0012 (roadmap management track) | proposed | shipped — `roadmaps/` dir + agent |\n| ADR-0013 (Obsidian as UI layer) | proposed | speculative — v2.0 (#96) |\n| ADR-0014 (shard log-shaped artifacts) | proposed | speculative — listed in #92 |\n| ADR-0015 (Codex review loop) | proposed | shipped — see `.codex/README.md` |\n| ADR-0016 (design system as skill) | proposed | shipped — `.claude/skills/specorator-design/` |\n| ADR-0017 (inputs folder) | proposed | shipped — `inputs/` + `docs/inputs-ingestion.md` |\n| ADR-0018 (sites consumes tokens) | proposed | shipped — `sites/tokens.css` |\n| ADR-0019 (design track) | proposed | shipped — `.claude/skills/design:*` |\n\n## Why it matters\n\n- Constitution Article VIII says decisions are recorded in ADRs in present tense once accepted.\n- v1.0 release readiness (#92) explicitly requires \"no `proposed` ADRs blocking v1.0\".\n- A `proposed` ADR for a shipped feature is misleading documentation.\n\n## Proposed action\n\nSingle triage PR that flips each shipped ADR to `accepted` (or `superseded` where applicable) with no body changes (Article VIII: bodies immutable; supersede to change). Defer ADR-0013 + ADR-0014 to their own decisions.\n\n## Acceptance\n\n- [ ] One PR flipping ADR-0010, 0011, 0012, 0015, 0016, 0017, 0018, 0019 to `accepted`.\n- [ ] ADR-0013 explicit decision: defer to v2.0 (#96) or close.\n- [ ] ADR-0014 explicit decision: promote when first track shards, supersede if not pursued.\n- [ ] `npm run check:adr` (if exists) green.\n\n## Pointers\n\n- [`docs/adr/`](https://github.com/Luis85/agentic-workflow/tree/main/docs/adr)\n- Article VIII — [`memory/constitution.md`](https://github.com/Luis85/agentic-workflow/blob/main/memory/constitution.md)\n\nPre-req for #92 (v1.0 stability commitments).\n",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/190/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/190/timeline",
      "performed_via_github_app": null,
      "state_reason": "completed",
      "pinned_comment": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25093250227,
    "node_id": "LE_lADOSNUxQM8AAAABBGaRwM8AAAAF16ycsw",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25093250227",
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
    "created_at": "2026-05-02T11:41:15Z",
    "label": {
      "name": "enhancement",
      "color": "a2eeef"
    },
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/190",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/190/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/190/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/190/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/issues/190",
      "id": 4368798144,
      "node_id": "I_kwDOSNUxQM8AAAABBGaRwA",
      "number": 190,
      "title": "chore(P2): Triage 10 ADRs in proposed status — flip shipped tracks to accepted",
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
        }
      ],
      "state": "closed",
      "locked": false,
      "assignees": [],
      "milestone": null,
      "comments": 1,
      "created_at": "2026-05-02T11:41:14Z",
      "updated_at": "2026-05-02T13:35:53Z",
      "closed_at": "2026-05-02T13:35:53Z",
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
      "body": "**Severity:** P2 — 10 ADRs in `proposed` status; many already shipped.\n\n## Symptom\n\n`grep -l \"status: proposed\" docs/adr/*.md` returns 10 ADRs (0010–0019). At least 7 of these track features already on `main`:\n\n| ADR | Status | Reality |\n|---|---|---|\n| ADR-0010 (shard glossary) | proposed | shipped — `docs/glossary/` exists |\n| ADR-0011 (project scaffolding track) | proposed | shipped — `.claude/agents/project-scaffolder.md` |\n| ADR-0012 (roadmap management track) | proposed | shipped — `roadmaps/` dir + agent |\n| ADR-0013 (Obsidian as UI layer) | proposed | speculative — v2.0 (#96) |\n| ADR-0014 (shard log-shaped artifacts) | proposed | speculative — listed in #92 |\n| ADR-0015 (Codex review loop) | proposed | shipped — see `.codex/README.md` |\n| ADR-0016 (design system as skill) | proposed | shipped — `.claude/skills/specorator-design/` |\n| ADR-0017 (inputs folder) | proposed | shipped — `inputs/` + `docs/inputs-ingestion.md` |\n| ADR-0018 (sites consumes tokens) | proposed | shipped — `sites/tokens.css` |\n| ADR-0019 (design track) | proposed | shipped — `.claude/skills/design:*` |\n\n## Why it matters\n\n- Constitution Article VIII says decisions are recorded in ADRs in present tense once accepted.\n- v1.0 release readiness (#92) explicitly requires \"no `proposed` ADRs blocking v1.0\".\n- A `proposed` ADR for a shipped feature is misleading documentation.\n\n## Proposed action\n\nSingle triage PR that flips each shipped ADR to `accepted` (or `superseded` where applicable) with no body changes (Article VIII: bodies immutable; supersede to change). Defer ADR-0013 + ADR-0014 to their own decisions.\n\n## Acceptance\n\n- [ ] One PR flipping ADR-0010, 0011, 0012, 0015, 0016, 0017, 0018, 0019 to `accepted`.\n- [ ] ADR-0013 explicit decision: defer to v2.0 (#96) or close.\n- [ ] ADR-0014 explicit decision: promote when first track shards, supersede if not pursued.\n- [ ] `npm run check:adr` (if exists) green.\n\n## Pointers\n\n- [`docs/adr/`](https://github.com/Luis85/agentic-workflow/tree/main/docs/adr)\n- Article VIII — [`memory/constitution.md`](https://github.com/Luis85/agentic-workflow/blob/main/memory/constitution.md)\n\nPre-req for #92 (v1.0 stability commitments).\n",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/190/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/190/timeline",
      "performed_via_github_app": null,
      "state_reason": "completed",
      "pinned_comment": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25093250185,
    "node_id": "LE_lADOSNUxQM8AAAABBGaRwM8AAAAF16yciQ",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25093250185",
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
    "created_at": "2026-05-02T11:41:15Z",
    "label": {
      "name": "documentation",
      "color": "0075ca"
    },
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/190",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/190/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/190/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/190/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/issues/190",
      "id": 4368798144,
      "node_id": "I_kwDOSNUxQM8AAAABBGaRwA",
      "number": 190,
      "title": "chore(P2): Triage 10 ADRs in proposed status — flip shipped tracks to accepted",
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
        }
      ],
      "state": "closed",
      "locked": false,
      "assignees": [],
      "milestone": null,
      "comments": 1,
      "created_at": "2026-05-02T11:41:14Z",
      "updated_at": "2026-05-02T13:35:53Z",
      "closed_at": "2026-05-02T13:35:53Z",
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
      "body": "**Severity:** P2 — 10 ADRs in `proposed` status; many already shipped.\n\n## Symptom\n\n`grep -l \"status: proposed\" docs/adr/*.md` returns 10 ADRs (0010–0019). At least 7 of these track features already on `main`:\n\n| ADR | Status | Reality |\n|---|---|---|\n| ADR-0010 (shard glossary) | proposed | shipped — `docs/glossary/` exists |\n| ADR-0011 (project scaffolding track) | proposed | shipped — `.claude/agents/project-scaffolder.md` |\n| ADR-0012 (roadmap management track) | proposed | shipped — `roadmaps/` dir + agent |\n| ADR-0013 (Obsidian as UI layer) | proposed | speculative — v2.0 (#96) |\n| ADR-0014 (shard log-shaped artifacts) | proposed | speculative — listed in #92 |\n| ADR-0015 (Codex review loop) | proposed | shipped — see `.codex/README.md` |\n| ADR-0016 (design system as skill) | proposed | shipped — `.claude/skills/specorator-design/` |\n| ADR-0017 (inputs folder) | proposed | shipped — `inputs/` + `docs/inputs-ingestion.md` |\n| ADR-0018 (sites consumes tokens) | proposed | shipped — `sites/tokens.css` |\n| ADR-0019 (design track) | proposed | shipped — `.claude/skills/design:*` |\n\n## Why it matters\n\n- Constitution Article VIII says decisions are recorded in ADRs in present tense once accepted.\n- v1.0 release readiness (#92) explicitly requires \"no `proposed` ADRs blocking v1.0\".\n- A `proposed` ADR for a shipped feature is misleading documentation.\n\n## Proposed action\n\nSingle triage PR that flips each shipped ADR to `accepted` (or `superseded` where applicable) with no body changes (Article VIII: bodies immutable; supersede to change). Defer ADR-0013 + ADR-0014 to their own decisions.\n\n## Acceptance\n\n- [ ] One PR flipping ADR-0010, 0011, 0012, 0015, 0016, 0017, 0018, 0019 to `accepted`.\n- [ ] ADR-0013 explicit decision: defer to v2.0 (#96) or close.\n- [ ] ADR-0014 explicit decision: promote when first track shards, supersede if not pursued.\n- [ ] `npm run check:adr` (if exists) green.\n\n## Pointers\n\n- [`docs/adr/`](https://github.com/Luis85/agentic-workflow/tree/main/docs/adr)\n- Article VIII — [`memory/constitution.md`](https://github.com/Luis85/agentic-workflow/blob/main/memory/constitution.md)\n\nPre-req for #92 (v1.0 stability commitments).\n",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/190/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/190/timeline",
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
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/190",
    "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
    "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/190/labels{/name}",
    "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/190/comments",
    "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/190/events",
    "html_url": "https://github.com/Luis85/agentic-workflow/issues/190",
    "id": 4368798144,
    "node_id": "I_kwDOSNUxQM8AAAABBGaRwA",
    "number": 190,
    "title": "chore(P2): Triage 10 ADRs in proposed status — flip shipped tracks to accepted",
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
      }
    ],
    "state": "closed",
    "locked": false,
    "assignees": [],
    "milestone": null,
    "comments": 1,
    "created_at": "2026-05-02T11:41:14Z",
    "updated_at": "2026-05-02T13:35:53Z",
    "closed_at": "2026-05-02T13:35:53Z",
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
    "body": "**Severity:** P2 — 10 ADRs in `proposed` status; many already shipped.\n\n## Symptom\n\n`grep -l \"status: proposed\" docs/adr/*.md` returns 10 ADRs (0010–0019). At least 7 of these track features already on `main`:\n\n| ADR | Status | Reality |\n|---|---|---|\n| ADR-0010 (shard glossary) | proposed | shipped — `docs/glossary/` exists |\n| ADR-0011 (project scaffolding track) | proposed | shipped — `.claude/agents/project-scaffolder.md` |\n| ADR-0012 (roadmap management track) | proposed | shipped — `roadmaps/` dir + agent |\n| ADR-0013 (Obsidian as UI layer) | proposed | speculative — v2.0 (#96) |\n| ADR-0014 (shard log-shaped artifacts) | proposed | speculative — listed in #92 |\n| ADR-0015 (Codex review loop) | proposed | shipped — see `.codex/README.md` |\n| ADR-0016 (design system as skill) | proposed | shipped — `.claude/skills/specorator-design/` |\n| ADR-0017 (inputs folder) | proposed | shipped — `inputs/` + `docs/inputs-ingestion.md` |\n| ADR-0018 (sites consumes tokens) | proposed | shipped — `sites/tokens.css` |\n| ADR-0019 (design track) | proposed | shipped — `.claude/skills/design:*` |\n\n## Why it matters\n\n- Constitution Article VIII says decisions are recorded in ADRs in present tense once accepted.\n- v1.0 release readiness (#92) explicitly requires \"no `proposed` ADRs blocking v1.0\".\n- A `proposed` ADR for a shipped feature is misleading documentation.\n\n## Proposed action\n\nSingle triage PR that flips each shipped ADR to `accepted` (or `superseded` where applicable) with no body changes (Article VIII: bodies immutable; supersede to change). Defer ADR-0013 + ADR-0014 to their own decisions.\n\n## Acceptance\n\n- [ ] One PR flipping ADR-0010, 0011, 0012, 0015, 0016, 0017, 0018, 0019 to `accepted`.\n- [ ] ADR-0013 explicit decision: defer to v2.0 (#96) or close.\n- [ ] ADR-0014 explicit decision: promote when first track shards, supersede if not pursued.\n- [ ] `npm run check:adr` (if exists) green.\n\n## Pointers\n\n- [`docs/adr/`](https://github.com/Luis85/agentic-workflow/tree/main/docs/adr)\n- Article VIII — [`memory/constitution.md`](https://github.com/Luis85/agentic-workflow/blob/main/memory/constitution.md)\n\nPre-req for #92 (v1.0 stability commitments).\n",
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
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/190/reactions",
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
    "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/190/timeline",
    "performed_via_github_app": null,
    "state_reason": "completed",
    "pinned_comment": null
  },
  "comments": [
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/comments/4363859814",
      "html_url": "https://github.com/Luis85/agentic-workflow/issues/190#issuecomment-4363859814",
      "issue_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/190",
      "id": 4363859814,
      "node_id": "IC_kwDOSNUxQM8AAAABBBs3Zg",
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
      "created_at": "2026-05-02T13:16:54Z",
      "updated_at": "2026-05-02T13:16:54Z",
      "body": "Opened #207 for the deterministic part of this issue: ADR-0010, 0011, 0012, 0015, 0016, 0017, 0018, and 0019 are flipped to `accepted`, and `npm run verify` passed.\n\nI left ADR-0013 and ADR-0014 as `proposed` because the issue classifies them as speculative / decision-bound. Remaining human decision: defer, close, accept, or supersede those two.",
      "author_association": "OWNER",
      "pin": null,
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/comments/4363859814/reactions",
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
      "id": 25094271576,
      "node_id": "CE_lADOSNUxQM8AAAABBGaRwM8AAAAF17wyWA",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25094271576",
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
      "created_at": "2026-05-02T13:35:53Z",
      "state_reason": null,
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/190",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/190/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/190/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/190/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/issues/190",
        "id": 4368798144,
        "node_id": "I_kwDOSNUxQM8AAAABBGaRwA",
        "number": 190,
        "title": "chore(P2): Triage 10 ADRs in proposed status — flip shipped tracks to accepted",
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
          }
        ],
        "state": "closed",
        "locked": false,
        "assignees": [],
        "milestone": null,
        "comments": 1,
        "created_at": "2026-05-02T11:41:14Z",
        "updated_at": "2026-05-02T13:35:53Z",
        "closed_at": "2026-05-02T13:35:53Z",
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
        "body": "**Severity:** P2 — 10 ADRs in `proposed` status; many already shipped.\n\n## Symptom\n\n`grep -l \"status: proposed\" docs/adr/*.md` returns 10 ADRs (0010–0019). At least 7 of these track features already on `main`:\n\n| ADR | Status | Reality |\n|---|---|---|\n| ADR-0010 (shard glossary) | proposed | shipped — `docs/glossary/` exists |\n| ADR-0011 (project scaffolding track) | proposed | shipped — `.claude/agents/project-scaffolder.md` |\n| ADR-0012 (roadmap management track) | proposed | shipped — `roadmaps/` dir + agent |\n| ADR-0013 (Obsidian as UI layer) | proposed | speculative — v2.0 (#96) |\n| ADR-0014 (shard log-shaped artifacts) | proposed | speculative — listed in #92 |\n| ADR-0015 (Codex review loop) | proposed | shipped — see `.codex/README.md` |\n| ADR-0016 (design system as skill) | proposed | shipped — `.claude/skills/specorator-design/` |\n| ADR-0017 (inputs folder) | proposed | shipped — `inputs/` + `docs/inputs-ingestion.md` |\n| ADR-0018 (sites consumes tokens) | proposed | shipped — `sites/tokens.css` |\n| ADR-0019 (design track) | proposed | shipped — `.claude/skills/design:*` |\n\n## Why it matters\n\n- Constitution Article VIII says decisions are recorded in ADRs in present tense once accepted.\n- v1.0 release readiness (#92) explicitly requires \"no `proposed` ADRs blocking v1.0\".\n- A `proposed` ADR for a shipped feature is misleading documentation.\n\n## Proposed action\n\nSingle triage PR that flips each shipped ADR to `accepted` (or `superseded` where applicable) with no body changes (Article VIII: bodies immutable; supersede to change). Defer ADR-0013 + ADR-0014 to their own decisions.\n\n## Acceptance\n\n- [ ] One PR flipping ADR-0010, 0011, 0012, 0015, 0016, 0017, 0018, 0019 to `accepted`.\n- [ ] ADR-0013 explicit decision: defer to v2.0 (#96) or close.\n- [ ] ADR-0014 explicit decision: promote when first track shards, supersede if not pursued.\n- [ ] `npm run check:adr` (if exists) green.\n\n## Pointers\n\n- [`docs/adr/`](https://github.com/Luis85/agentic-workflow/tree/main/docs/adr)\n- Article VIII — [`memory/constitution.md`](https://github.com/Luis85/agentic-workflow/blob/main/memory/constitution.md)\n\nPre-req for #92 (v1.0 stability commitments).\n",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/190/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/190/timeline",
        "performed_via_github_app": null,
        "state_reason": "completed",
        "pinned_comment": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25093250227,
      "node_id": "LE_lADOSNUxQM8AAAABBGaRwM8AAAAF16ycsw",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25093250227",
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
      "created_at": "2026-05-02T11:41:15Z",
      "label": {
        "name": "enhancement",
        "color": "a2eeef"
      },
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/190",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/190/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/190/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/190/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/issues/190",
        "id": 4368798144,
        "node_id": "I_kwDOSNUxQM8AAAABBGaRwA",
        "number": 190,
        "title": "chore(P2): Triage 10 ADRs in proposed status — flip shipped tracks to accepted",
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
          }
        ],
        "state": "closed",
        "locked": false,
        "assignees": [],
        "milestone": null,
        "comments": 1,
        "created_at": "2026-05-02T11:41:14Z",
        "updated_at": "2026-05-02T13:35:53Z",
        "closed_at": "2026-05-02T13:35:53Z",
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
        "body": "**Severity:** P2 — 10 ADRs in `proposed` status; many already shipped.\n\n## Symptom\n\n`grep -l \"status: proposed\" docs/adr/*.md` returns 10 ADRs (0010–0019). At least 7 of these track features already on `main`:\n\n| ADR | Status | Reality |\n|---|---|---|\n| ADR-0010 (shard glossary) | proposed | shipped — `docs/glossary/` exists |\n| ADR-0011 (project scaffolding track) | proposed | shipped — `.claude/agents/project-scaffolder.md` |\n| ADR-0012 (roadmap management track) | proposed | shipped — `roadmaps/` dir + agent |\n| ADR-0013 (Obsidian as UI layer) | proposed | speculative — v2.0 (#96) |\n| ADR-0014 (shard log-shaped artifacts) | proposed | speculative — listed in #92 |\n| ADR-0015 (Codex review loop) | proposed | shipped — see `.codex/README.md` |\n| ADR-0016 (design system as skill) | proposed | shipped — `.claude/skills/specorator-design/` |\n| ADR-0017 (inputs folder) | proposed | shipped — `inputs/` + `docs/inputs-ingestion.md` |\n| ADR-0018 (sites consumes tokens) | proposed | shipped — `sites/tokens.css` |\n| ADR-0019 (design track) | proposed | shipped — `.claude/skills/design:*` |\n\n## Why it matters\n\n- Constitution Article VIII says decisions are recorded in ADRs in present tense once accepted.\n- v1.0 release readiness (#92) explicitly requires \"no `proposed` ADRs blocking v1.0\".\n- A `proposed` ADR for a shipped feature is misleading documentation.\n\n## Proposed action\n\nSingle triage PR that flips each shipped ADR to `accepted` (or `superseded` where applicable) with no body changes (Article VIII: bodies immutable; supersede to change). Defer ADR-0013 + ADR-0014 to their own decisions.\n\n## Acceptance\n\n- [ ] One PR flipping ADR-0010, 0011, 0012, 0015, 0016, 0017, 0018, 0019 to `accepted`.\n- [ ] ADR-0013 explicit decision: defer to v2.0 (#96) or close.\n- [ ] ADR-0014 explicit decision: promote when first track shards, supersede if not pursued.\n- [ ] `npm run check:adr` (if exists) green.\n\n## Pointers\n\n- [`docs/adr/`](https://github.com/Luis85/agentic-workflow/tree/main/docs/adr)\n- Article VIII — [`memory/constitution.md`](https://github.com/Luis85/agentic-workflow/blob/main/memory/constitution.md)\n\nPre-req for #92 (v1.0 stability commitments).\n",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/190/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/190/timeline",
        "performed_via_github_app": null,
        "state_reason": "completed",
        "pinned_comment": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25093250185,
      "node_id": "LE_lADOSNUxQM8AAAABBGaRwM8AAAAF16yciQ",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25093250185",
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
      "created_at": "2026-05-02T11:41:15Z",
      "label": {
        "name": "documentation",
        "color": "0075ca"
      },
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/190",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/190/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/190/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/190/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/issues/190",
        "id": 4368798144,
        "node_id": "I_kwDOSNUxQM8AAAABBGaRwA",
        "number": 190,
        "title": "chore(P2): Triage 10 ADRs in proposed status — flip shipped tracks to accepted",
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
          }
        ],
        "state": "closed",
        "locked": false,
        "assignees": [],
        "milestone": null,
        "comments": 1,
        "created_at": "2026-05-02T11:41:14Z",
        "updated_at": "2026-05-02T13:35:53Z",
        "closed_at": "2026-05-02T13:35:53Z",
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
        "body": "**Severity:** P2 — 10 ADRs in `proposed` status; many already shipped.\n\n## Symptom\n\n`grep -l \"status: proposed\" docs/adr/*.md` returns 10 ADRs (0010–0019). At least 7 of these track features already on `main`:\n\n| ADR | Status | Reality |\n|---|---|---|\n| ADR-0010 (shard glossary) | proposed | shipped — `docs/glossary/` exists |\n| ADR-0011 (project scaffolding track) | proposed | shipped — `.claude/agents/project-scaffolder.md` |\n| ADR-0012 (roadmap management track) | proposed | shipped — `roadmaps/` dir + agent |\n| ADR-0013 (Obsidian as UI layer) | proposed | speculative — v2.0 (#96) |\n| ADR-0014 (shard log-shaped artifacts) | proposed | speculative — listed in #92 |\n| ADR-0015 (Codex review loop) | proposed | shipped — see `.codex/README.md` |\n| ADR-0016 (design system as skill) | proposed | shipped — `.claude/skills/specorator-design/` |\n| ADR-0017 (inputs folder) | proposed | shipped — `inputs/` + `docs/inputs-ingestion.md` |\n| ADR-0018 (sites consumes tokens) | proposed | shipped — `sites/tokens.css` |\n| ADR-0019 (design track) | proposed | shipped — `.claude/skills/design:*` |\n\n## Why it matters\n\n- Constitution Article VIII says decisions are recorded in ADRs in present tense once accepted.\n- v1.0 release readiness (#92) explicitly requires \"no `proposed` ADRs blocking v1.0\".\n- A `proposed` ADR for a shipped feature is misleading documentation.\n\n## Proposed action\n\nSingle triage PR that flips each shipped ADR to `accepted` (or `superseded` where applicable) with no body changes (Article VIII: bodies immutable; supersede to change). Defer ADR-0013 + ADR-0014 to their own decisions.\n\n## Acceptance\n\n- [ ] One PR flipping ADR-0010, 0011, 0012, 0015, 0016, 0017, 0018, 0019 to `accepted`.\n- [ ] ADR-0013 explicit decision: defer to v2.0 (#96) or close.\n- [ ] ADR-0014 explicit decision: promote when first track shards, supersede if not pursued.\n- [ ] `npm run check:adr` (if exists) green.\n\n## Pointers\n\n- [`docs/adr/`](https://github.com/Luis85/agentic-workflow/tree/main/docs/adr)\n- Article VIII — [`memory/constitution.md`](https://github.com/Luis85/agentic-workflow/blob/main/memory/constitution.md)\n\nPre-req for #92 (v1.0 stability commitments).\n",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/190/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/190/timeline",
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
