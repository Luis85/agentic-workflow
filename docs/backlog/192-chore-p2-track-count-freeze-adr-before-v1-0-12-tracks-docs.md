---
number: 192
kind: issue
type: issue
type_locked: false
title: "chore(P2): Track-count freeze ADR before v1.0 (12+ tracks; docs disagree on count)"
aliases:
  - "chore(P2): Track-count freeze ADR before v1.0 (12+ tracks; docs disagree on count)"
state: closed
state_reason: completed
url: https://github.com/Luis85/agentic-workflow/issues/192
author: Luis85
labels:
  - documentation
  - enhancement
  - roadmap
  - P2
milestone: null
assignees: []
created_at: 2026-05-02T11:41:17Z
updated_at: 2026-05-02T19:14:28Z
closed_at: 2026-05-02T19:14:28Z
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
  - documentation
  - enhancement
  - roadmap
  - P2
  - kind/issue
  - type/issue
  - status/cancelled
---

# chore(P2): Track-count freeze ADR before v1.0 (12+ tracks; docs disagree on count)

Source: https://github.com/Luis85/agentic-workflow/issues/192

## Body

**Severity:** P2 — pre-req for v1.0 freeze (#92).

## Problem

The repo now ships **12+ tracks** but documentation disagrees on the count.

| Source | Claim |
|---|---|
| `CLAUDE.md` table | 5 opt-in tracks |
| `AGENTS.md` agent-classes | 9 + design + QA |
| `sites/index.html:313` | "Eight more tracks" |
| `.claude/skills/README.md` | 16 first-party skill dirs |
| `docs/specorator-product/product.md` | implies more coming (ISO 9001:2026, etc.) |

Actual tracks today (counted from `docs/*-track.md` + skills + agents):

1. Lifecycle (Stages 1–11)
2. Discovery
3. Stock-taking
4. Sales
5. Project (P3.Express)
6. Roadmap
7. Portfolio
8. Quality
9. Project Scaffolding
10. Specorator Improvement
11. Issue Breakdown (#183 — in flight via PR #184)
12. Design (ADR-0019)

v0.6 (#91) adds "agentic security review path" (T-V06-010) — possibly Track 13.

## Why it matters

- `#92` v1.0 out-of-scope says "New tracks beyond the ten currently defined" — already broken; needs an updated freeze.
- Adopters can't form a clear mental model with 12+ tracks pre-v1.0.
- `docs/specorator.md`, `CLAUDE.md`, `AGENTS.md`, `sites/index.html`, skills README all need to agree on the canonical track set at v1.0.

## Acceptance

- [ ] File ADR enumerating the final track set at v1.0 freeze.
- [ ] Reconcile track table in `CLAUDE.md`, `AGENTS.md`, `docs/specorator.md`, `sites/index.html`, `.claude/skills/README.md` against the ADR. One canonical source.
- [ ] Decide whether v0.6 agentic security path counts as a new track or a QA extension (CLAR-V06-002).
- [ ] Decide whether Design Track is opt-in (current state) or first-class lifecycle (in which case Stage 4 needs an integration ADR).

## Pointers

- [`CLAUDE.md`](https://github.com/Luis85/agentic-workflow/blob/main/CLAUDE.md)
- [`AGENTS.md`](https://github.com/Luis85/agentic-workflow/blob/main/AGENTS.md)
- [`docs/specorator.md`](https://github.com/Luis85/agentic-workflow/blob/main/docs/specorator.md)
- [`sites/index.html`](https://github.com/Luis85/agentic-workflow/blob/main/sites/index.html) line 313
- [`.claude/skills/README.md`](https://github.com/Luis85/agentic-workflow/blob/main/.claude/skills/README.md)

Pre-req for #92.

## Comments
_No comments._

## Issue Events

```json
[
  {
    "id": 25097612090,
    "node_id": "CE_lADOSNUxQM8AAAABBGaSAc8AAAAF1-8rOg",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25097612090",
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
    "created_at": "2026-05-02T19:14:28Z",
    "state_reason": null,
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/192",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/192/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/192/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/192/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/issues/192",
      "id": 4368798209,
      "node_id": "I_kwDOSNUxQM8AAAABBGaSAQ",
      "number": 192,
      "title": "chore(P2): Track-count freeze ADR before v1.0 (12+ tracks; docs disagree on count)",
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
          "id": 10832181916,
          "node_id": "LA_kwDOSNUxQM8AAAAChaX6nA",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap",
          "name": "roadmap",
          "color": "5319e7",
          "default": false,
          "description": "Roadmap epic / version-tracking issue"
        },
        {
          "id": 10845759289,
          "node_id": "LA_kwDOSNUxQM8AAAAChnUnOQ",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/P2",
          "name": "P2",
          "color": "d93f0b",
          "default": false,
          "description": "High / next-up, important but not blocking"
        }
      ],
      "state": "closed",
      "locked": false,
      "assignees": [],
      "milestone": null,
      "comments": 0,
      "created_at": "2026-05-02T11:41:17Z",
      "updated_at": "2026-05-02T19:14:28Z",
      "closed_at": "2026-05-02T19:14:28Z",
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
      "body": "**Severity:** P2 — pre-req for v1.0 freeze (#92).\n\n## Problem\n\nThe repo now ships **12+ tracks** but documentation disagrees on the count.\n\n| Source | Claim |\n|---|---|\n| `CLAUDE.md` table | 5 opt-in tracks |\n| `AGENTS.md` agent-classes | 9 + design + QA |\n| `sites/index.html:313` | \"Eight more tracks\" |\n| `.claude/skills/README.md` | 16 first-party skill dirs |\n| `docs/specorator-product/product.md` | implies more coming (ISO 9001:2026, etc.) |\n\nActual tracks today (counted from `docs/*-track.md` + skills + agents):\n\n1. Lifecycle (Stages 1–11)\n2. Discovery\n3. Stock-taking\n4. Sales\n5. Project (P3.Express)\n6. Roadmap\n7. Portfolio\n8. Quality\n9. Project Scaffolding\n10. Specorator Improvement\n11. Issue Breakdown (#183 — in flight via PR #184)\n12. Design (ADR-0019)\n\nv0.6 (#91) adds \"agentic security review path\" (T-V06-010) — possibly Track 13.\n\n## Why it matters\n\n- `#92` v1.0 out-of-scope says \"New tracks beyond the ten currently defined\" — already broken; needs an updated freeze.\n- Adopters can't form a clear mental model with 12+ tracks pre-v1.0.\n- `docs/specorator.md`, `CLAUDE.md`, `AGENTS.md`, `sites/index.html`, skills README all need to agree on the canonical track set at v1.0.\n\n## Acceptance\n\n- [ ] File ADR enumerating the final track set at v1.0 freeze.\n- [ ] Reconcile track table in `CLAUDE.md`, `AGENTS.md`, `docs/specorator.md`, `sites/index.html`, `.claude/skills/README.md` against the ADR. One canonical source.\n- [ ] Decide whether v0.6 agentic security path counts as a new track or a QA extension (CLAR-V06-002).\n- [ ] Decide whether Design Track is opt-in (current state) or first-class lifecycle (in which case Stage 4 needs an integration ADR).\n\n## Pointers\n\n- [`CLAUDE.md`](https://github.com/Luis85/agentic-workflow/blob/main/CLAUDE.md)\n- [`AGENTS.md`](https://github.com/Luis85/agentic-workflow/blob/main/AGENTS.md)\n- [`docs/specorator.md`](https://github.com/Luis85/agentic-workflow/blob/main/docs/specorator.md)\n- [`sites/index.html`](https://github.com/Luis85/agentic-workflow/blob/main/sites/index.html) line 313\n- [`.claude/skills/README.md`](https://github.com/Luis85/agentic-workflow/blob/main/.claude/skills/README.md)\n\nPre-req for #92.\n",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/192/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/192/timeline",
      "performed_via_github_app": null,
      "state_reason": "completed",
      "pinned_comment": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25094320171,
    "node_id": "LE_lADOSNUxQM8AAAABBGaSAc8AAAAF17zwKw",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25094320171",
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
    "created_at": "2026-05-02T13:41:31Z",
    "label": {
      "name": "P2",
      "color": "d93f0b"
    },
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/192",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/192/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/192/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/192/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/issues/192",
      "id": 4368798209,
      "node_id": "I_kwDOSNUxQM8AAAABBGaSAQ",
      "number": 192,
      "title": "chore(P2): Track-count freeze ADR before v1.0 (12+ tracks; docs disagree on count)",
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
          "id": 10832181916,
          "node_id": "LA_kwDOSNUxQM8AAAAChaX6nA",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap",
          "name": "roadmap",
          "color": "5319e7",
          "default": false,
          "description": "Roadmap epic / version-tracking issue"
        },
        {
          "id": 10845759289,
          "node_id": "LA_kwDOSNUxQM8AAAAChnUnOQ",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/P2",
          "name": "P2",
          "color": "d93f0b",
          "default": false,
          "description": "High / next-up, important but not blocking"
        }
      ],
      "state": "closed",
      "locked": false,
      "assignees": [],
      "milestone": null,
      "comments": 0,
      "created_at": "2026-05-02T11:41:17Z",
      "updated_at": "2026-05-02T19:14:28Z",
      "closed_at": "2026-05-02T19:14:28Z",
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
      "body": "**Severity:** P2 — pre-req for v1.0 freeze (#92).\n\n## Problem\n\nThe repo now ships **12+ tracks** but documentation disagrees on the count.\n\n| Source | Claim |\n|---|---|\n| `CLAUDE.md` table | 5 opt-in tracks |\n| `AGENTS.md` agent-classes | 9 + design + QA |\n| `sites/index.html:313` | \"Eight more tracks\" |\n| `.claude/skills/README.md` | 16 first-party skill dirs |\n| `docs/specorator-product/product.md` | implies more coming (ISO 9001:2026, etc.) |\n\nActual tracks today (counted from `docs/*-track.md` + skills + agents):\n\n1. Lifecycle (Stages 1–11)\n2. Discovery\n3. Stock-taking\n4. Sales\n5. Project (P3.Express)\n6. Roadmap\n7. Portfolio\n8. Quality\n9. Project Scaffolding\n10. Specorator Improvement\n11. Issue Breakdown (#183 — in flight via PR #184)\n12. Design (ADR-0019)\n\nv0.6 (#91) adds \"agentic security review path\" (T-V06-010) — possibly Track 13.\n\n## Why it matters\n\n- `#92` v1.0 out-of-scope says \"New tracks beyond the ten currently defined\" — already broken; needs an updated freeze.\n- Adopters can't form a clear mental model with 12+ tracks pre-v1.0.\n- `docs/specorator.md`, `CLAUDE.md`, `AGENTS.md`, `sites/index.html`, skills README all need to agree on the canonical track set at v1.0.\n\n## Acceptance\n\n- [ ] File ADR enumerating the final track set at v1.0 freeze.\n- [ ] Reconcile track table in `CLAUDE.md`, `AGENTS.md`, `docs/specorator.md`, `sites/index.html`, `.claude/skills/README.md` against the ADR. One canonical source.\n- [ ] Decide whether v0.6 agentic security path counts as a new track or a QA extension (CLAR-V06-002).\n- [ ] Decide whether Design Track is opt-in (current state) or first-class lifecycle (in which case Stage 4 needs an integration ADR).\n\n## Pointers\n\n- [`CLAUDE.md`](https://github.com/Luis85/agentic-workflow/blob/main/CLAUDE.md)\n- [`AGENTS.md`](https://github.com/Luis85/agentic-workflow/blob/main/AGENTS.md)\n- [`docs/specorator.md`](https://github.com/Luis85/agentic-workflow/blob/main/docs/specorator.md)\n- [`sites/index.html`](https://github.com/Luis85/agentic-workflow/blob/main/sites/index.html) line 313\n- [`.claude/skills/README.md`](https://github.com/Luis85/agentic-workflow/blob/main/.claude/skills/README.md)\n\nPre-req for #92.\n",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/192/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/192/timeline",
      "performed_via_github_app": null,
      "state_reason": "completed",
      "pinned_comment": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25093250590,
    "node_id": "LE_lADOSNUxQM8AAAABBGaSAc8AAAAF16yeHg",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25093250590",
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
    "created_at": "2026-05-02T11:41:18Z",
    "label": {
      "name": "roadmap",
      "color": "5319e7"
    },
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/192",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/192/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/192/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/192/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/issues/192",
      "id": 4368798209,
      "node_id": "I_kwDOSNUxQM8AAAABBGaSAQ",
      "number": 192,
      "title": "chore(P2): Track-count freeze ADR before v1.0 (12+ tracks; docs disagree on count)",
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
          "id": 10832181916,
          "node_id": "LA_kwDOSNUxQM8AAAAChaX6nA",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap",
          "name": "roadmap",
          "color": "5319e7",
          "default": false,
          "description": "Roadmap epic / version-tracking issue"
        },
        {
          "id": 10845759289,
          "node_id": "LA_kwDOSNUxQM8AAAAChnUnOQ",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/P2",
          "name": "P2",
          "color": "d93f0b",
          "default": false,
          "description": "High / next-up, important but not blocking"
        }
      ],
      "state": "closed",
      "locked": false,
      "assignees": [],
      "milestone": null,
      "comments": 0,
      "created_at": "2026-05-02T11:41:17Z",
      "updated_at": "2026-05-02T19:14:28Z",
      "closed_at": "2026-05-02T19:14:28Z",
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
      "body": "**Severity:** P2 — pre-req for v1.0 freeze (#92).\n\n## Problem\n\nThe repo now ships **12+ tracks** but documentation disagrees on the count.\n\n| Source | Claim |\n|---|---|\n| `CLAUDE.md` table | 5 opt-in tracks |\n| `AGENTS.md` agent-classes | 9 + design + QA |\n| `sites/index.html:313` | \"Eight more tracks\" |\n| `.claude/skills/README.md` | 16 first-party skill dirs |\n| `docs/specorator-product/product.md` | implies more coming (ISO 9001:2026, etc.) |\n\nActual tracks today (counted from `docs/*-track.md` + skills + agents):\n\n1. Lifecycle (Stages 1–11)\n2. Discovery\n3. Stock-taking\n4. Sales\n5. Project (P3.Express)\n6. Roadmap\n7. Portfolio\n8. Quality\n9. Project Scaffolding\n10. Specorator Improvement\n11. Issue Breakdown (#183 — in flight via PR #184)\n12. Design (ADR-0019)\n\nv0.6 (#91) adds \"agentic security review path\" (T-V06-010) — possibly Track 13.\n\n## Why it matters\n\n- `#92` v1.0 out-of-scope says \"New tracks beyond the ten currently defined\" — already broken; needs an updated freeze.\n- Adopters can't form a clear mental model with 12+ tracks pre-v1.0.\n- `docs/specorator.md`, `CLAUDE.md`, `AGENTS.md`, `sites/index.html`, skills README all need to agree on the canonical track set at v1.0.\n\n## Acceptance\n\n- [ ] File ADR enumerating the final track set at v1.0 freeze.\n- [ ] Reconcile track table in `CLAUDE.md`, `AGENTS.md`, `docs/specorator.md`, `sites/index.html`, `.claude/skills/README.md` against the ADR. One canonical source.\n- [ ] Decide whether v0.6 agentic security path counts as a new track or a QA extension (CLAR-V06-002).\n- [ ] Decide whether Design Track is opt-in (current state) or first-class lifecycle (in which case Stage 4 needs an integration ADR).\n\n## Pointers\n\n- [`CLAUDE.md`](https://github.com/Luis85/agentic-workflow/blob/main/CLAUDE.md)\n- [`AGENTS.md`](https://github.com/Luis85/agentic-workflow/blob/main/AGENTS.md)\n- [`docs/specorator.md`](https://github.com/Luis85/agentic-workflow/blob/main/docs/specorator.md)\n- [`sites/index.html`](https://github.com/Luis85/agentic-workflow/blob/main/sites/index.html) line 313\n- [`.claude/skills/README.md`](https://github.com/Luis85/agentic-workflow/blob/main/.claude/skills/README.md)\n\nPre-req for #92.\n",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/192/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/192/timeline",
      "performed_via_github_app": null,
      "state_reason": "completed",
      "pinned_comment": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25093250572,
    "node_id": "LE_lADOSNUxQM8AAAABBGaSAc8AAAAF16yeDA",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25093250572",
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
    "created_at": "2026-05-02T11:41:18Z",
    "label": {
      "name": "enhancement",
      "color": "a2eeef"
    },
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/192",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/192/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/192/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/192/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/issues/192",
      "id": 4368798209,
      "node_id": "I_kwDOSNUxQM8AAAABBGaSAQ",
      "number": 192,
      "title": "chore(P2): Track-count freeze ADR before v1.0 (12+ tracks; docs disagree on count)",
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
          "id": 10832181916,
          "node_id": "LA_kwDOSNUxQM8AAAAChaX6nA",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap",
          "name": "roadmap",
          "color": "5319e7",
          "default": false,
          "description": "Roadmap epic / version-tracking issue"
        },
        {
          "id": 10845759289,
          "node_id": "LA_kwDOSNUxQM8AAAAChnUnOQ",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/P2",
          "name": "P2",
          "color": "d93f0b",
          "default": false,
          "description": "High / next-up, important but not blocking"
        }
      ],
      "state": "closed",
      "locked": false,
      "assignees": [],
      "milestone": null,
      "comments": 0,
      "created_at": "2026-05-02T11:41:17Z",
      "updated_at": "2026-05-02T19:14:28Z",
      "closed_at": "2026-05-02T19:14:28Z",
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
      "body": "**Severity:** P2 — pre-req for v1.0 freeze (#92).\n\n## Problem\n\nThe repo now ships **12+ tracks** but documentation disagrees on the count.\n\n| Source | Claim |\n|---|---|\n| `CLAUDE.md` table | 5 opt-in tracks |\n| `AGENTS.md` agent-classes | 9 + design + QA |\n| `sites/index.html:313` | \"Eight more tracks\" |\n| `.claude/skills/README.md` | 16 first-party skill dirs |\n| `docs/specorator-product/product.md` | implies more coming (ISO 9001:2026, etc.) |\n\nActual tracks today (counted from `docs/*-track.md` + skills + agents):\n\n1. Lifecycle (Stages 1–11)\n2. Discovery\n3. Stock-taking\n4. Sales\n5. Project (P3.Express)\n6. Roadmap\n7. Portfolio\n8. Quality\n9. Project Scaffolding\n10. Specorator Improvement\n11. Issue Breakdown (#183 — in flight via PR #184)\n12. Design (ADR-0019)\n\nv0.6 (#91) adds \"agentic security review path\" (T-V06-010) — possibly Track 13.\n\n## Why it matters\n\n- `#92` v1.0 out-of-scope says \"New tracks beyond the ten currently defined\" — already broken; needs an updated freeze.\n- Adopters can't form a clear mental model with 12+ tracks pre-v1.0.\n- `docs/specorator.md`, `CLAUDE.md`, `AGENTS.md`, `sites/index.html`, skills README all need to agree on the canonical track set at v1.0.\n\n## Acceptance\n\n- [ ] File ADR enumerating the final track set at v1.0 freeze.\n- [ ] Reconcile track table in `CLAUDE.md`, `AGENTS.md`, `docs/specorator.md`, `sites/index.html`, `.claude/skills/README.md` against the ADR. One canonical source.\n- [ ] Decide whether v0.6 agentic security path counts as a new track or a QA extension (CLAR-V06-002).\n- [ ] Decide whether Design Track is opt-in (current state) or first-class lifecycle (in which case Stage 4 needs an integration ADR).\n\n## Pointers\n\n- [`CLAUDE.md`](https://github.com/Luis85/agentic-workflow/blob/main/CLAUDE.md)\n- [`AGENTS.md`](https://github.com/Luis85/agentic-workflow/blob/main/AGENTS.md)\n- [`docs/specorator.md`](https://github.com/Luis85/agentic-workflow/blob/main/docs/specorator.md)\n- [`sites/index.html`](https://github.com/Luis85/agentic-workflow/blob/main/sites/index.html) line 313\n- [`.claude/skills/README.md`](https://github.com/Luis85/agentic-workflow/blob/main/.claude/skills/README.md)\n\nPre-req for #92.\n",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/192/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/192/timeline",
      "performed_via_github_app": null,
      "state_reason": "completed",
      "pinned_comment": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25093250550,
    "node_id": "LE_lADOSNUxQM8AAAABBGaSAc8AAAAF16yd9g",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25093250550",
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
    "created_at": "2026-05-02T11:41:18Z",
    "label": {
      "name": "documentation",
      "color": "0075ca"
    },
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/192",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/192/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/192/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/192/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/issues/192",
      "id": 4368798209,
      "node_id": "I_kwDOSNUxQM8AAAABBGaSAQ",
      "number": 192,
      "title": "chore(P2): Track-count freeze ADR before v1.0 (12+ tracks; docs disagree on count)",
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
          "id": 10832181916,
          "node_id": "LA_kwDOSNUxQM8AAAAChaX6nA",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap",
          "name": "roadmap",
          "color": "5319e7",
          "default": false,
          "description": "Roadmap epic / version-tracking issue"
        },
        {
          "id": 10845759289,
          "node_id": "LA_kwDOSNUxQM8AAAAChnUnOQ",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/P2",
          "name": "P2",
          "color": "d93f0b",
          "default": false,
          "description": "High / next-up, important but not blocking"
        }
      ],
      "state": "closed",
      "locked": false,
      "assignees": [],
      "milestone": null,
      "comments": 0,
      "created_at": "2026-05-02T11:41:17Z",
      "updated_at": "2026-05-02T19:14:28Z",
      "closed_at": "2026-05-02T19:14:28Z",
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
      "body": "**Severity:** P2 — pre-req for v1.0 freeze (#92).\n\n## Problem\n\nThe repo now ships **12+ tracks** but documentation disagrees on the count.\n\n| Source | Claim |\n|---|---|\n| `CLAUDE.md` table | 5 opt-in tracks |\n| `AGENTS.md` agent-classes | 9 + design + QA |\n| `sites/index.html:313` | \"Eight more tracks\" |\n| `.claude/skills/README.md` | 16 first-party skill dirs |\n| `docs/specorator-product/product.md` | implies more coming (ISO 9001:2026, etc.) |\n\nActual tracks today (counted from `docs/*-track.md` + skills + agents):\n\n1. Lifecycle (Stages 1–11)\n2. Discovery\n3. Stock-taking\n4. Sales\n5. Project (P3.Express)\n6. Roadmap\n7. Portfolio\n8. Quality\n9. Project Scaffolding\n10. Specorator Improvement\n11. Issue Breakdown (#183 — in flight via PR #184)\n12. Design (ADR-0019)\n\nv0.6 (#91) adds \"agentic security review path\" (T-V06-010) — possibly Track 13.\n\n## Why it matters\n\n- `#92` v1.0 out-of-scope says \"New tracks beyond the ten currently defined\" — already broken; needs an updated freeze.\n- Adopters can't form a clear mental model with 12+ tracks pre-v1.0.\n- `docs/specorator.md`, `CLAUDE.md`, `AGENTS.md`, `sites/index.html`, skills README all need to agree on the canonical track set at v1.0.\n\n## Acceptance\n\n- [ ] File ADR enumerating the final track set at v1.0 freeze.\n- [ ] Reconcile track table in `CLAUDE.md`, `AGENTS.md`, `docs/specorator.md`, `sites/index.html`, `.claude/skills/README.md` against the ADR. One canonical source.\n- [ ] Decide whether v0.6 agentic security path counts as a new track or a QA extension (CLAR-V06-002).\n- [ ] Decide whether Design Track is opt-in (current state) or first-class lifecycle (in which case Stage 4 needs an integration ADR).\n\n## Pointers\n\n- [`CLAUDE.md`](https://github.com/Luis85/agentic-workflow/blob/main/CLAUDE.md)\n- [`AGENTS.md`](https://github.com/Luis85/agentic-workflow/blob/main/AGENTS.md)\n- [`docs/specorator.md`](https://github.com/Luis85/agentic-workflow/blob/main/docs/specorator.md)\n- [`sites/index.html`](https://github.com/Luis85/agentic-workflow/blob/main/sites/index.html) line 313\n- [`.claude/skills/README.md`](https://github.com/Luis85/agentic-workflow/blob/main/.claude/skills/README.md)\n\nPre-req for #92.\n",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/192/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/192/timeline",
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
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/192",
    "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
    "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/192/labels{/name}",
    "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/192/comments",
    "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/192/events",
    "html_url": "https://github.com/Luis85/agentic-workflow/issues/192",
    "id": 4368798209,
    "node_id": "I_kwDOSNUxQM8AAAABBGaSAQ",
    "number": 192,
    "title": "chore(P2): Track-count freeze ADR before v1.0 (12+ tracks; docs disagree on count)",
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
        "id": 10832181916,
        "node_id": "LA_kwDOSNUxQM8AAAAChaX6nA",
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap",
        "name": "roadmap",
        "color": "5319e7",
        "default": false,
        "description": "Roadmap epic / version-tracking issue"
      },
      {
        "id": 10845759289,
        "node_id": "LA_kwDOSNUxQM8AAAAChnUnOQ",
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/P2",
        "name": "P2",
        "color": "d93f0b",
        "default": false,
        "description": "High / next-up, important but not blocking"
      }
    ],
    "state": "closed",
    "locked": false,
    "assignees": [],
    "milestone": null,
    "comments": 0,
    "created_at": "2026-05-02T11:41:17Z",
    "updated_at": "2026-05-02T19:14:28Z",
    "closed_at": "2026-05-02T19:14:28Z",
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
    "body": "**Severity:** P2 — pre-req for v1.0 freeze (#92).\n\n## Problem\n\nThe repo now ships **12+ tracks** but documentation disagrees on the count.\n\n| Source | Claim |\n|---|---|\n| `CLAUDE.md` table | 5 opt-in tracks |\n| `AGENTS.md` agent-classes | 9 + design + QA |\n| `sites/index.html:313` | \"Eight more tracks\" |\n| `.claude/skills/README.md` | 16 first-party skill dirs |\n| `docs/specorator-product/product.md` | implies more coming (ISO 9001:2026, etc.) |\n\nActual tracks today (counted from `docs/*-track.md` + skills + agents):\n\n1. Lifecycle (Stages 1–11)\n2. Discovery\n3. Stock-taking\n4. Sales\n5. Project (P3.Express)\n6. Roadmap\n7. Portfolio\n8. Quality\n9. Project Scaffolding\n10. Specorator Improvement\n11. Issue Breakdown (#183 — in flight via PR #184)\n12. Design (ADR-0019)\n\nv0.6 (#91) adds \"agentic security review path\" (T-V06-010) — possibly Track 13.\n\n## Why it matters\n\n- `#92` v1.0 out-of-scope says \"New tracks beyond the ten currently defined\" — already broken; needs an updated freeze.\n- Adopters can't form a clear mental model with 12+ tracks pre-v1.0.\n- `docs/specorator.md`, `CLAUDE.md`, `AGENTS.md`, `sites/index.html`, skills README all need to agree on the canonical track set at v1.0.\n\n## Acceptance\n\n- [ ] File ADR enumerating the final track set at v1.0 freeze.\n- [ ] Reconcile track table in `CLAUDE.md`, `AGENTS.md`, `docs/specorator.md`, `sites/index.html`, `.claude/skills/README.md` against the ADR. One canonical source.\n- [ ] Decide whether v0.6 agentic security path counts as a new track or a QA extension (CLAR-V06-002).\n- [ ] Decide whether Design Track is opt-in (current state) or first-class lifecycle (in which case Stage 4 needs an integration ADR).\n\n## Pointers\n\n- [`CLAUDE.md`](https://github.com/Luis85/agentic-workflow/blob/main/CLAUDE.md)\n- [`AGENTS.md`](https://github.com/Luis85/agentic-workflow/blob/main/AGENTS.md)\n- [`docs/specorator.md`](https://github.com/Luis85/agentic-workflow/blob/main/docs/specorator.md)\n- [`sites/index.html`](https://github.com/Luis85/agentic-workflow/blob/main/sites/index.html) line 313\n- [`.claude/skills/README.md`](https://github.com/Luis85/agentic-workflow/blob/main/.claude/skills/README.md)\n\nPre-req for #92.\n",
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
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/192/reactions",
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
    "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/192/timeline",
    "performed_via_github_app": null,
    "state_reason": "completed",
    "pinned_comment": null
  },
  "comments": [],
  "events": [
    {
      "id": 25097612090,
      "node_id": "CE_lADOSNUxQM8AAAABBGaSAc8AAAAF1-8rOg",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25097612090",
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
      "created_at": "2026-05-02T19:14:28Z",
      "state_reason": null,
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/192",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/192/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/192/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/192/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/issues/192",
        "id": 4368798209,
        "node_id": "I_kwDOSNUxQM8AAAABBGaSAQ",
        "number": 192,
        "title": "chore(P2): Track-count freeze ADR before v1.0 (12+ tracks; docs disagree on count)",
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
            "id": 10832181916,
            "node_id": "LA_kwDOSNUxQM8AAAAChaX6nA",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap",
            "name": "roadmap",
            "color": "5319e7",
            "default": false,
            "description": "Roadmap epic / version-tracking issue"
          },
          {
            "id": 10845759289,
            "node_id": "LA_kwDOSNUxQM8AAAAChnUnOQ",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/P2",
            "name": "P2",
            "color": "d93f0b",
            "default": false,
            "description": "High / next-up, important but not blocking"
          }
        ],
        "state": "closed",
        "locked": false,
        "assignees": [],
        "milestone": null,
        "comments": 0,
        "created_at": "2026-05-02T11:41:17Z",
        "updated_at": "2026-05-02T19:14:28Z",
        "closed_at": "2026-05-02T19:14:28Z",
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
        "body": "**Severity:** P2 — pre-req for v1.0 freeze (#92).\n\n## Problem\n\nThe repo now ships **12+ tracks** but documentation disagrees on the count.\n\n| Source | Claim |\n|---|---|\n| `CLAUDE.md` table | 5 opt-in tracks |\n| `AGENTS.md` agent-classes | 9 + design + QA |\n| `sites/index.html:313` | \"Eight more tracks\" |\n| `.claude/skills/README.md` | 16 first-party skill dirs |\n| `docs/specorator-product/product.md` | implies more coming (ISO 9001:2026, etc.) |\n\nActual tracks today (counted from `docs/*-track.md` + skills + agents):\n\n1. Lifecycle (Stages 1–11)\n2. Discovery\n3. Stock-taking\n4. Sales\n5. Project (P3.Express)\n6. Roadmap\n7. Portfolio\n8. Quality\n9. Project Scaffolding\n10. Specorator Improvement\n11. Issue Breakdown (#183 — in flight via PR #184)\n12. Design (ADR-0019)\n\nv0.6 (#91) adds \"agentic security review path\" (T-V06-010) — possibly Track 13.\n\n## Why it matters\n\n- `#92` v1.0 out-of-scope says \"New tracks beyond the ten currently defined\" — already broken; needs an updated freeze.\n- Adopters can't form a clear mental model with 12+ tracks pre-v1.0.\n- `docs/specorator.md`, `CLAUDE.md`, `AGENTS.md`, `sites/index.html`, skills README all need to agree on the canonical track set at v1.0.\n\n## Acceptance\n\n- [ ] File ADR enumerating the final track set at v1.0 freeze.\n- [ ] Reconcile track table in `CLAUDE.md`, `AGENTS.md`, `docs/specorator.md`, `sites/index.html`, `.claude/skills/README.md` against the ADR. One canonical source.\n- [ ] Decide whether v0.6 agentic security path counts as a new track or a QA extension (CLAR-V06-002).\n- [ ] Decide whether Design Track is opt-in (current state) or first-class lifecycle (in which case Stage 4 needs an integration ADR).\n\n## Pointers\n\n- [`CLAUDE.md`](https://github.com/Luis85/agentic-workflow/blob/main/CLAUDE.md)\n- [`AGENTS.md`](https://github.com/Luis85/agentic-workflow/blob/main/AGENTS.md)\n- [`docs/specorator.md`](https://github.com/Luis85/agentic-workflow/blob/main/docs/specorator.md)\n- [`sites/index.html`](https://github.com/Luis85/agentic-workflow/blob/main/sites/index.html) line 313\n- [`.claude/skills/README.md`](https://github.com/Luis85/agentic-workflow/blob/main/.claude/skills/README.md)\n\nPre-req for #92.\n",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/192/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/192/timeline",
        "performed_via_github_app": null,
        "state_reason": "completed",
        "pinned_comment": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25094320171,
      "node_id": "LE_lADOSNUxQM8AAAABBGaSAc8AAAAF17zwKw",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25094320171",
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
      "created_at": "2026-05-02T13:41:31Z",
      "label": {
        "name": "P2",
        "color": "d93f0b"
      },
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/192",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/192/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/192/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/192/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/issues/192",
        "id": 4368798209,
        "node_id": "I_kwDOSNUxQM8AAAABBGaSAQ",
        "number": 192,
        "title": "chore(P2): Track-count freeze ADR before v1.0 (12+ tracks; docs disagree on count)",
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
            "id": 10832181916,
            "node_id": "LA_kwDOSNUxQM8AAAAChaX6nA",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap",
            "name": "roadmap",
            "color": "5319e7",
            "default": false,
            "description": "Roadmap epic / version-tracking issue"
          },
          {
            "id": 10845759289,
            "node_id": "LA_kwDOSNUxQM8AAAAChnUnOQ",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/P2",
            "name": "P2",
            "color": "d93f0b",
            "default": false,
            "description": "High / next-up, important but not blocking"
          }
        ],
        "state": "closed",
        "locked": false,
        "assignees": [],
        "milestone": null,
        "comments": 0,
        "created_at": "2026-05-02T11:41:17Z",
        "updated_at": "2026-05-02T19:14:28Z",
        "closed_at": "2026-05-02T19:14:28Z",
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
        "body": "**Severity:** P2 — pre-req for v1.0 freeze (#92).\n\n## Problem\n\nThe repo now ships **12+ tracks** but documentation disagrees on the count.\n\n| Source | Claim |\n|---|---|\n| `CLAUDE.md` table | 5 opt-in tracks |\n| `AGENTS.md` agent-classes | 9 + design + QA |\n| `sites/index.html:313` | \"Eight more tracks\" |\n| `.claude/skills/README.md` | 16 first-party skill dirs |\n| `docs/specorator-product/product.md` | implies more coming (ISO 9001:2026, etc.) |\n\nActual tracks today (counted from `docs/*-track.md` + skills + agents):\n\n1. Lifecycle (Stages 1–11)\n2. Discovery\n3. Stock-taking\n4. Sales\n5. Project (P3.Express)\n6. Roadmap\n7. Portfolio\n8. Quality\n9. Project Scaffolding\n10. Specorator Improvement\n11. Issue Breakdown (#183 — in flight via PR #184)\n12. Design (ADR-0019)\n\nv0.6 (#91) adds \"agentic security review path\" (T-V06-010) — possibly Track 13.\n\n## Why it matters\n\n- `#92` v1.0 out-of-scope says \"New tracks beyond the ten currently defined\" — already broken; needs an updated freeze.\n- Adopters can't form a clear mental model with 12+ tracks pre-v1.0.\n- `docs/specorator.md`, `CLAUDE.md`, `AGENTS.md`, `sites/index.html`, skills README all need to agree on the canonical track set at v1.0.\n\n## Acceptance\n\n- [ ] File ADR enumerating the final track set at v1.0 freeze.\n- [ ] Reconcile track table in `CLAUDE.md`, `AGENTS.md`, `docs/specorator.md`, `sites/index.html`, `.claude/skills/README.md` against the ADR. One canonical source.\n- [ ] Decide whether v0.6 agentic security path counts as a new track or a QA extension (CLAR-V06-002).\n- [ ] Decide whether Design Track is opt-in (current state) or first-class lifecycle (in which case Stage 4 needs an integration ADR).\n\n## Pointers\n\n- [`CLAUDE.md`](https://github.com/Luis85/agentic-workflow/blob/main/CLAUDE.md)\n- [`AGENTS.md`](https://github.com/Luis85/agentic-workflow/blob/main/AGENTS.md)\n- [`docs/specorator.md`](https://github.com/Luis85/agentic-workflow/blob/main/docs/specorator.md)\n- [`sites/index.html`](https://github.com/Luis85/agentic-workflow/blob/main/sites/index.html) line 313\n- [`.claude/skills/README.md`](https://github.com/Luis85/agentic-workflow/blob/main/.claude/skills/README.md)\n\nPre-req for #92.\n",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/192/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/192/timeline",
        "performed_via_github_app": null,
        "state_reason": "completed",
        "pinned_comment": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25093250590,
      "node_id": "LE_lADOSNUxQM8AAAABBGaSAc8AAAAF16yeHg",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25093250590",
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
      "created_at": "2026-05-02T11:41:18Z",
      "label": {
        "name": "roadmap",
        "color": "5319e7"
      },
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/192",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/192/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/192/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/192/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/issues/192",
        "id": 4368798209,
        "node_id": "I_kwDOSNUxQM8AAAABBGaSAQ",
        "number": 192,
        "title": "chore(P2): Track-count freeze ADR before v1.0 (12+ tracks; docs disagree on count)",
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
            "id": 10832181916,
            "node_id": "LA_kwDOSNUxQM8AAAAChaX6nA",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap",
            "name": "roadmap",
            "color": "5319e7",
            "default": false,
            "description": "Roadmap epic / version-tracking issue"
          },
          {
            "id": 10845759289,
            "node_id": "LA_kwDOSNUxQM8AAAAChnUnOQ",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/P2",
            "name": "P2",
            "color": "d93f0b",
            "default": false,
            "description": "High / next-up, important but not blocking"
          }
        ],
        "state": "closed",
        "locked": false,
        "assignees": [],
        "milestone": null,
        "comments": 0,
        "created_at": "2026-05-02T11:41:17Z",
        "updated_at": "2026-05-02T19:14:28Z",
        "closed_at": "2026-05-02T19:14:28Z",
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
        "body": "**Severity:** P2 — pre-req for v1.0 freeze (#92).\n\n## Problem\n\nThe repo now ships **12+ tracks** but documentation disagrees on the count.\n\n| Source | Claim |\n|---|---|\n| `CLAUDE.md` table | 5 opt-in tracks |\n| `AGENTS.md` agent-classes | 9 + design + QA |\n| `sites/index.html:313` | \"Eight more tracks\" |\n| `.claude/skills/README.md` | 16 first-party skill dirs |\n| `docs/specorator-product/product.md` | implies more coming (ISO 9001:2026, etc.) |\n\nActual tracks today (counted from `docs/*-track.md` + skills + agents):\n\n1. Lifecycle (Stages 1–11)\n2. Discovery\n3. Stock-taking\n4. Sales\n5. Project (P3.Express)\n6. Roadmap\n7. Portfolio\n8. Quality\n9. Project Scaffolding\n10. Specorator Improvement\n11. Issue Breakdown (#183 — in flight via PR #184)\n12. Design (ADR-0019)\n\nv0.6 (#91) adds \"agentic security review path\" (T-V06-010) — possibly Track 13.\n\n## Why it matters\n\n- `#92` v1.0 out-of-scope says \"New tracks beyond the ten currently defined\" — already broken; needs an updated freeze.\n- Adopters can't form a clear mental model with 12+ tracks pre-v1.0.\n- `docs/specorator.md`, `CLAUDE.md`, `AGENTS.md`, `sites/index.html`, skills README all need to agree on the canonical track set at v1.0.\n\n## Acceptance\n\n- [ ] File ADR enumerating the final track set at v1.0 freeze.\n- [ ] Reconcile track table in `CLAUDE.md`, `AGENTS.md`, `docs/specorator.md`, `sites/index.html`, `.claude/skills/README.md` against the ADR. One canonical source.\n- [ ] Decide whether v0.6 agentic security path counts as a new track or a QA extension (CLAR-V06-002).\n- [ ] Decide whether Design Track is opt-in (current state) or first-class lifecycle (in which case Stage 4 needs an integration ADR).\n\n## Pointers\n\n- [`CLAUDE.md`](https://github.com/Luis85/agentic-workflow/blob/main/CLAUDE.md)\n- [`AGENTS.md`](https://github.com/Luis85/agentic-workflow/blob/main/AGENTS.md)\n- [`docs/specorator.md`](https://github.com/Luis85/agentic-workflow/blob/main/docs/specorator.md)\n- [`sites/index.html`](https://github.com/Luis85/agentic-workflow/blob/main/sites/index.html) line 313\n- [`.claude/skills/README.md`](https://github.com/Luis85/agentic-workflow/blob/main/.claude/skills/README.md)\n\nPre-req for #92.\n",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/192/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/192/timeline",
        "performed_via_github_app": null,
        "state_reason": "completed",
        "pinned_comment": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25093250572,
      "node_id": "LE_lADOSNUxQM8AAAABBGaSAc8AAAAF16yeDA",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25093250572",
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
      "created_at": "2026-05-02T11:41:18Z",
      "label": {
        "name": "enhancement",
        "color": "a2eeef"
      },
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/192",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/192/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/192/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/192/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/issues/192",
        "id": 4368798209,
        "node_id": "I_kwDOSNUxQM8AAAABBGaSAQ",
        "number": 192,
        "title": "chore(P2): Track-count freeze ADR before v1.0 (12+ tracks; docs disagree on count)",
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
            "id": 10832181916,
            "node_id": "LA_kwDOSNUxQM8AAAAChaX6nA",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap",
            "name": "roadmap",
            "color": "5319e7",
            "default": false,
            "description": "Roadmap epic / version-tracking issue"
          },
          {
            "id": 10845759289,
            "node_id": "LA_kwDOSNUxQM8AAAAChnUnOQ",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/P2",
            "name": "P2",
            "color": "d93f0b",
            "default": false,
            "description": "High / next-up, important but not blocking"
          }
        ],
        "state": "closed",
        "locked": false,
        "assignees": [],
        "milestone": null,
        "comments": 0,
        "created_at": "2026-05-02T11:41:17Z",
        "updated_at": "2026-05-02T19:14:28Z",
        "closed_at": "2026-05-02T19:14:28Z",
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
        "body": "**Severity:** P2 — pre-req for v1.0 freeze (#92).\n\n## Problem\n\nThe repo now ships **12+ tracks** but documentation disagrees on the count.\n\n| Source | Claim |\n|---|---|\n| `CLAUDE.md` table | 5 opt-in tracks |\n| `AGENTS.md` agent-classes | 9 + design + QA |\n| `sites/index.html:313` | \"Eight more tracks\" |\n| `.claude/skills/README.md` | 16 first-party skill dirs |\n| `docs/specorator-product/product.md` | implies more coming (ISO 9001:2026, etc.) |\n\nActual tracks today (counted from `docs/*-track.md` + skills + agents):\n\n1. Lifecycle (Stages 1–11)\n2. Discovery\n3. Stock-taking\n4. Sales\n5. Project (P3.Express)\n6. Roadmap\n7. Portfolio\n8. Quality\n9. Project Scaffolding\n10. Specorator Improvement\n11. Issue Breakdown (#183 — in flight via PR #184)\n12. Design (ADR-0019)\n\nv0.6 (#91) adds \"agentic security review path\" (T-V06-010) — possibly Track 13.\n\n## Why it matters\n\n- `#92` v1.0 out-of-scope says \"New tracks beyond the ten currently defined\" — already broken; needs an updated freeze.\n- Adopters can't form a clear mental model with 12+ tracks pre-v1.0.\n- `docs/specorator.md`, `CLAUDE.md`, `AGENTS.md`, `sites/index.html`, skills README all need to agree on the canonical track set at v1.0.\n\n## Acceptance\n\n- [ ] File ADR enumerating the final track set at v1.0 freeze.\n- [ ] Reconcile track table in `CLAUDE.md`, `AGENTS.md`, `docs/specorator.md`, `sites/index.html`, `.claude/skills/README.md` against the ADR. One canonical source.\n- [ ] Decide whether v0.6 agentic security path counts as a new track or a QA extension (CLAR-V06-002).\n- [ ] Decide whether Design Track is opt-in (current state) or first-class lifecycle (in which case Stage 4 needs an integration ADR).\n\n## Pointers\n\n- [`CLAUDE.md`](https://github.com/Luis85/agentic-workflow/blob/main/CLAUDE.md)\n- [`AGENTS.md`](https://github.com/Luis85/agentic-workflow/blob/main/AGENTS.md)\n- [`docs/specorator.md`](https://github.com/Luis85/agentic-workflow/blob/main/docs/specorator.md)\n- [`sites/index.html`](https://github.com/Luis85/agentic-workflow/blob/main/sites/index.html) line 313\n- [`.claude/skills/README.md`](https://github.com/Luis85/agentic-workflow/blob/main/.claude/skills/README.md)\n\nPre-req for #92.\n",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/192/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/192/timeline",
        "performed_via_github_app": null,
        "state_reason": "completed",
        "pinned_comment": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25093250550,
      "node_id": "LE_lADOSNUxQM8AAAABBGaSAc8AAAAF16yd9g",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25093250550",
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
      "created_at": "2026-05-02T11:41:18Z",
      "label": {
        "name": "documentation",
        "color": "0075ca"
      },
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/192",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/192/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/192/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/192/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/issues/192",
        "id": 4368798209,
        "node_id": "I_kwDOSNUxQM8AAAABBGaSAQ",
        "number": 192,
        "title": "chore(P2): Track-count freeze ADR before v1.0 (12+ tracks; docs disagree on count)",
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
            "id": 10832181916,
            "node_id": "LA_kwDOSNUxQM8AAAAChaX6nA",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap",
            "name": "roadmap",
            "color": "5319e7",
            "default": false,
            "description": "Roadmap epic / version-tracking issue"
          },
          {
            "id": 10845759289,
            "node_id": "LA_kwDOSNUxQM8AAAAChnUnOQ",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/P2",
            "name": "P2",
            "color": "d93f0b",
            "default": false,
            "description": "High / next-up, important but not blocking"
          }
        ],
        "state": "closed",
        "locked": false,
        "assignees": [],
        "milestone": null,
        "comments": 0,
        "created_at": "2026-05-02T11:41:17Z",
        "updated_at": "2026-05-02T19:14:28Z",
        "closed_at": "2026-05-02T19:14:28Z",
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
        "body": "**Severity:** P2 — pre-req for v1.0 freeze (#92).\n\n## Problem\n\nThe repo now ships **12+ tracks** but documentation disagrees on the count.\n\n| Source | Claim |\n|---|---|\n| `CLAUDE.md` table | 5 opt-in tracks |\n| `AGENTS.md` agent-classes | 9 + design + QA |\n| `sites/index.html:313` | \"Eight more tracks\" |\n| `.claude/skills/README.md` | 16 first-party skill dirs |\n| `docs/specorator-product/product.md` | implies more coming (ISO 9001:2026, etc.) |\n\nActual tracks today (counted from `docs/*-track.md` + skills + agents):\n\n1. Lifecycle (Stages 1–11)\n2. Discovery\n3. Stock-taking\n4. Sales\n5. Project (P3.Express)\n6. Roadmap\n7. Portfolio\n8. Quality\n9. Project Scaffolding\n10. Specorator Improvement\n11. Issue Breakdown (#183 — in flight via PR #184)\n12. Design (ADR-0019)\n\nv0.6 (#91) adds \"agentic security review path\" (T-V06-010) — possibly Track 13.\n\n## Why it matters\n\n- `#92` v1.0 out-of-scope says \"New tracks beyond the ten currently defined\" — already broken; needs an updated freeze.\n- Adopters can't form a clear mental model with 12+ tracks pre-v1.0.\n- `docs/specorator.md`, `CLAUDE.md`, `AGENTS.md`, `sites/index.html`, skills README all need to agree on the canonical track set at v1.0.\n\n## Acceptance\n\n- [ ] File ADR enumerating the final track set at v1.0 freeze.\n- [ ] Reconcile track table in `CLAUDE.md`, `AGENTS.md`, `docs/specorator.md`, `sites/index.html`, `.claude/skills/README.md` against the ADR. One canonical source.\n- [ ] Decide whether v0.6 agentic security path counts as a new track or a QA extension (CLAR-V06-002).\n- [ ] Decide whether Design Track is opt-in (current state) or first-class lifecycle (in which case Stage 4 needs an integration ADR).\n\n## Pointers\n\n- [`CLAUDE.md`](https://github.com/Luis85/agentic-workflow/blob/main/CLAUDE.md)\n- [`AGENTS.md`](https://github.com/Luis85/agentic-workflow/blob/main/AGENTS.md)\n- [`docs/specorator.md`](https://github.com/Luis85/agentic-workflow/blob/main/docs/specorator.md)\n- [`sites/index.html`](https://github.com/Luis85/agentic-workflow/blob/main/sites/index.html) line 313\n- [`.claude/skills/README.md`](https://github.com/Luis85/agentic-workflow/blob/main/.claude/skills/README.md)\n\nPre-req for #92.\n",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/192/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/192/timeline",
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
