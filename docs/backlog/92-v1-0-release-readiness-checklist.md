---
number: 92
kind: issue
type: issue
type_locked: false
title: v1.0 — Release readiness checklist
aliases:
  - v1.0 — Release readiness checklist
state: open
state_reason: null
url: https://github.com/Luis85/agentic-workflow/issues/92
author: Luis85
labels:
  - roadmap
  - release
  - P2
  - roadmap:v1-stable
milestone: v1.0
assignees: []
created_at: 2026-04-30T17:19:22Z
updated_at: 2026-05-05T18:48:37Z
closed_at: null
comments_count: 0
events_count: 7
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
  - roadmap
  - release
  - P2
  - roadmap:v1-stable
  - kind/issue
  - type/issue
  - status/planned
  - milestone/v1.0
---

# v1.0 — Release readiness checklist

Source: https://github.com/Luis85/agentic-workflow/issues/92

## Body

**v1.0 — Release readiness checklist**

First stable release. Signals that workflow definition, agents, skills, slash commands, sink layout, and release process are stable for adopters to depend on.

## Hard prerequisites

- [x] #88 v0.3 closed
- [x] #89 v0.4 closed
- [ ] #90 v0.5 closed (its release workflow publishes v1.0; v0.5.0 itself must ship via that workflow first)
- [ ] #183 v0.5.1 closed (issue-breakdown track — adds new opt-in conductor before v1.0 freeze)
- [ ] #91 v0.6 closed (productization, cross-tool adapters, golden path, hooks, agentic security)
- [ ] #98 v0.7 closed (automation hardening — partially shipped pre-spec; close gaps)
- [ ] #106 v0.8 closed (content-driven product page generator)
- [ ] #145 v0.8.1 closed (product box) ⚠ ADR slot collision — see issue
- [ ] #125 v0.9 closed (stakeholder sparring partner)

## Stability commitments at v1.0

- [ ] [`memory/constitution.md`](https://github.com/Luis85/agentic-workflow/blob/main/memory/constitution.md): bump `Version: 0.1` → `Version: 1.0`; freeze article numbering (subsequent changes need ADR)
- [ ] [`docs/sink.md`](https://github.com/Luis85/agentic-workflow/blob/main/docs/sink.md): paths + ownership stable; moves between v1.0 and v2.0 require ADR
- [ ] [`.claude/agents/`](https://github.com/Luis85/agentic-workflow/tree/main/.claude/agents): tool lists, slash commands, stage assignments stable; renames require ADR
- [ ] Frontmatter schema stable across `workflow-state.md`, ADRs, glossary, project/portfolio/roadmap/quality artifacts; new required keys need ADR
- [ ] [`docs/ears-notation.md`](https://github.com/Luis85/agentic-workflow/blob/main/docs/ears-notation.md) + [`docs/traceability.md`](https://github.com/Luis85/agentic-workflow/blob/main/docs/traceability.md) stable

## Release mechanics

- [ ] [`package.json`](https://github.com/Luis85/agentic-workflow/blob/main/package.json) version `0.5.0` → `1.0.0` (baseline corrected 2026-05-02 — `0.5.0` adopted in PR #160)
- [ ] [`CHANGELOG.md`](https://github.com/Luis85/agentic-workflow/blob/main/CHANGELOG.md) curated with v1.0 section summarising v0.3 → v1.0 arc
- [ ] No `proposed` ADRs blocking v1.0 (10 ADRs still `proposed` as of 2026-05-02 — many already shipped, triage needed; see follow-up issue):
  - [ ] [ADR-0013](https://github.com/Luis85/agentic-workflow/blob/main/docs/adr/0013-add-obsidian-as-ui-layer.md) — review for promotion to `accepted`
  - [ ] [ADR-0014](https://github.com/Luis85/agentic-workflow/blob/main/docs/adr/0014-shard-log-shaped-artifacts-for-bases.md) — promote (when first track shards) or supersede
  - [ ] ADR-0010..0019 (excluding 0013/0014) — flip to `accepted` for already-shipped tracks
- [ ] `npm run verify` green on `main` at the v1.0 candidate commit
- [ ] Release dry-run via the v0.5 manual workflow against `v1.0.0-rc.1`
- [x] `scripts/check-release-readiness.ts` exists (v0.5 deliverable, PR #158); needs to pass on v1.0 candidate commit
- [ ] GitHub Release for `v1.0.0` published (not draft) with curated notes
- [ ] (If decided in T-V05-002) GitHub Package for `v1.0.0` published

## Documentation polish

- [ ] [`README.md`](https://github.com/Luis85/agentic-workflow/blob/main/README.md) §Roadmap shows v0.3 / v0.4 / v0.5 / v0.5.1 / v0.6 / v0.7 / v0.8 / v0.8.1 / v0.9 / v1.0 status (currently stops at v0.9; missing v0.5.1, v0.8.1, v1.0, v2.0 rows)
- [ ] README version badge bumped from `v0.2` (currently shows v0.2 while `package.json` is `0.5.0` — see version-drift bug issue)
- [ ] [`docs/specorator.md`](https://github.com/Luis85/agentic-workflow/blob/main/docs/specorator.md) reflects final v1.0 stage / track shape
- [ ] [`docs/glossary/`](https://github.com/Luis85/agentic-workflow/tree/main/docs/glossary) covers every term used in README + `specorator.md`
- [ ] All [`templates/*-template.md`](https://github.com/Luis85/agentic-workflow/tree/main/templates) reflect v1.0 frontmatter schema
- [ ] [`sites/index.html`](https://github.com/Luis85/agentic-workflow/blob/main/sites/index.html) reflects v1.0 messaging
- [ ] Public distribution docs (v0.5 deliverable) describe how to install / vendor v1.0

## Out of scope (deferred to v1.x or v2.0)

- Custom Obsidian plugin (phase 2 of ADR-0013)
- Track shards not already implemented under ADR-0014
- New tracks beyond those defined at v1.0 freeze (note: 12+ tracks now — Discovery, Stock-taking, Sales, Project, Roadmap, Portfolio, Quality, Project Scaffolding, Specorator Improvement, Issue Breakdown, Design — plus Lifecycle. Track-count freeze ADR pending — see follow-up issue.)

## Done when

- [ ] All boxes above ticked
- [ ] `v1.0.0` git tag + published GitHub Release exist
- [ ] README §Roadmap shows v1.0 → "Done" with link to GitHub Release
- [ ] v1.0 retrospective filed

## Comments
_No comments._

## Issue Events

```json
[
  {
    "id": 25189815748,
    "node_id": "LE_lADOSNUxQM8AAAABA-Amwc8AAAAF3W4VxA",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25189815748",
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
    "created_at": "2026-05-05T18:48:37Z",
    "label": {
      "name": "roadmap:v1-stable",
      "color": "22d3ee"
    },
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/92",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/92/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/92/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/92/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/issues/92",
      "id": 4359988929,
      "node_id": "I_kwDOSNUxQM8AAAABA-AmwQ",
      "number": 92,
      "title": "v1.0 — Release readiness checklist",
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
          "id": 10832181916,
          "node_id": "LA_kwDOSNUxQM8AAAAChaX6nA",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap",
          "name": "roadmap",
          "color": "5319e7",
          "default": false,
          "description": "Roadmap epic / version-tracking issue"
        },
        {
          "id": 10832182013,
          "node_id": "LA_kwDOSNUxQM8AAAAChaX6_Q",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/release",
          "name": "release",
          "color": "b60205",
          "default": false,
          "description": "Release readiness / publication tracking"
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
          "id": 10872208377,
          "node_id": "LA_kwDOSNUxQM8AAAACiAi7-Q",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap:v1-stable",
          "name": "roadmap:v1-stable",
          "color": "22d3ee",
          "default": false,
          "description": "v1.0 release readiness — stability commitments on constitution, sink, agents, schema"
        }
      ],
      "state": "open",
      "locked": false,
      "assignees": [],
      "milestone": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/milestones/5",
        "html_url": "https://github.com/Luis85/agentic-workflow/milestone/5",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/milestones/5/labels",
        "id": 15747808,
        "node_id": "MI_kwDOSNUxQM4A8Erg",
        "number": 5,
        "title": "v1.0",
        "description": "Roadmap milestone for v1.0 — see README §Roadmap and specs/version-1-0-plan/",
        "creator": {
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
        "open_issues": 1,
        "closed_issues": 0,
        "state": "open",
        "created_at": "2026-04-30T17:17:56Z",
        "updated_at": "2026-04-30T17:19:23Z",
        "due_on": null,
        "closed_at": null
      },
      "comments": 0,
      "created_at": "2026-04-30T17:19:22Z",
      "updated_at": "2026-05-05T18:48:37Z",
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
      "body": "**v1.0 — Release readiness checklist**\n\nFirst stable release. Signals that workflow definition, agents, skills, slash commands, sink layout, and release process are stable for adopters to depend on.\n\n## Hard prerequisites\n\n- [x] #88 v0.3 closed\n- [x] #89 v0.4 closed\n- [ ] #90 v0.5 closed (its release workflow publishes v1.0; v0.5.0 itself must ship via that workflow first)\n- [ ] #183 v0.5.1 closed (issue-breakdown track — adds new opt-in conductor before v1.0 freeze)\n- [ ] #91 v0.6 closed (productization, cross-tool adapters, golden path, hooks, agentic security)\n- [ ] #98 v0.7 closed (automation hardening — partially shipped pre-spec; close gaps)\n- [ ] #106 v0.8 closed (content-driven product page generator)\n- [ ] #145 v0.8.1 closed (product box) ⚠ ADR slot collision — see issue\n- [ ] #125 v0.9 closed (stakeholder sparring partner)\n\n## Stability commitments at v1.0\n\n- [ ] [`memory/constitution.md`](https://github.com/Luis85/agentic-workflow/blob/main/memory/constitution.md): bump `Version: 0.1` → `Version: 1.0`; freeze article numbering (subsequent changes need ADR)\n- [ ] [`docs/sink.md`](https://github.com/Luis85/agentic-workflow/blob/main/docs/sink.md): paths + ownership stable; moves between v1.0 and v2.0 require ADR\n- [ ] [`.claude/agents/`](https://github.com/Luis85/agentic-workflow/tree/main/.claude/agents): tool lists, slash commands, stage assignments stable; renames require ADR\n- [ ] Frontmatter schema stable across `workflow-state.md`, ADRs, glossary, project/portfolio/roadmap/quality artifacts; new required keys need ADR\n- [ ] [`docs/ears-notation.md`](https://github.com/Luis85/agentic-workflow/blob/main/docs/ears-notation.md) + [`docs/traceability.md`](https://github.com/Luis85/agentic-workflow/blob/main/docs/traceability.md) stable\n\n## Release mechanics\n\n- [ ] [`package.json`](https://github.com/Luis85/agentic-workflow/blob/main/package.json) version `0.5.0` → `1.0.0` (baseline corrected 2026-05-02 — `0.5.0` adopted in PR #160)\n- [ ] [`CHANGELOG.md`](https://github.com/Luis85/agentic-workflow/blob/main/CHANGELOG.md) curated with v1.0 section summarising v0.3 → v1.0 arc\n- [ ] No `proposed` ADRs blocking v1.0 (10 ADRs still `proposed` as of 2026-05-02 — many already shipped, triage needed; see follow-up issue):\n  - [ ] [ADR-0013](https://github.com/Luis85/agentic-workflow/blob/main/docs/adr/0013-add-obsidian-as-ui-layer.md) — review for promotion to `accepted`\n  - [ ] [ADR-0014](https://github.com/Luis85/agentic-workflow/blob/main/docs/adr/0014-shard-log-shaped-artifacts-for-bases.md) — promote (when first track shards) or supersede\n  - [ ] ADR-0010..0019 (excluding 0013/0014) — flip to `accepted` for already-shipped tracks\n- [ ] `npm run verify` green on `main` at the v1.0 candidate commit\n- [ ] Release dry-run via the v0.5 manual workflow against `v1.0.0-rc.1`\n- [x] `scripts/check-release-readiness.ts` exists (v0.5 deliverable, PR #158); needs to pass on v1.0 candidate commit\n- [ ] GitHub Release for `v1.0.0` published (not draft) with curated notes\n- [ ] (If decided in T-V05-002) GitHub Package for `v1.0.0` published\n\n## Documentation polish\n\n- [ ] [`README.md`](https://github.com/Luis85/agentic-workflow/blob/main/README.md) §Roadmap shows v0.3 / v0.4 / v0.5 / v0.5.1 / v0.6 / v0.7 / v0.8 / v0.8.1 / v0.9 / v1.0 status (currently stops at v0.9; missing v0.5.1, v0.8.1, v1.0, v2.0 rows)\n- [ ] README version badge bumped from `v0.2` (currently shows v0.2 while `package.json` is `0.5.0` — see version-drift bug issue)\n- [ ] [`docs/specorator.md`](https://github.com/Luis85/agentic-workflow/blob/main/docs/specorator.md) reflects final v1.0 stage / track shape\n- [ ] [`docs/glossary/`](https://github.com/Luis85/agentic-workflow/tree/main/docs/glossary) covers every term used in README + `specorator.md`\n- [ ] All [`templates/*-template.md`](https://github.com/Luis85/agentic-workflow/tree/main/templates) reflect v1.0 frontmatter schema\n- [ ] [`sites/index.html`](https://github.com/Luis85/agentic-workflow/blob/main/sites/index.html) reflects v1.0 messaging\n- [ ] Public distribution docs (v0.5 deliverable) describe how to install / vendor v1.0\n\n## Out of scope (deferred to v1.x or v2.0)\n\n- Custom Obsidian plugin (phase 2 of ADR-0013)\n- Track shards not already implemented under ADR-0014\n- New tracks beyond those defined at v1.0 freeze (note: 12+ tracks now — Discovery, Stock-taking, Sales, Project, Roadmap, Portfolio, Quality, Project Scaffolding, Specorator Improvement, Issue Breakdown, Design — plus Lifecycle. Track-count freeze ADR pending — see follow-up issue.)\n\n## Done when\n\n- [ ] All boxes above ticked\n- [ ] `v1.0.0` git tag + published GitHub Release exist\n- [ ] README §Roadmap shows v1.0 → \"Done\" with link to GitHub Release\n- [ ] v1.0 retrospective filed\n",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/92/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/92/timeline",
      "performed_via_github_app": null,
      "state_reason": null,
      "pinned_comment": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25113529094,
    "node_id": "LE_lADOSNUxQM8AAAABA-Amwc8AAAAF2OILBg",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25113529094",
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
    "created_at": "2026-05-03T22:38:21Z",
    "label": {
      "name": "P2",
      "color": "d93f0b"
    },
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/92",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/92/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/92/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/92/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/issues/92",
      "id": 4359988929,
      "node_id": "I_kwDOSNUxQM8AAAABA-AmwQ",
      "number": 92,
      "title": "v1.0 — Release readiness checklist",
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
          "id": 10832181916,
          "node_id": "LA_kwDOSNUxQM8AAAAChaX6nA",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap",
          "name": "roadmap",
          "color": "5319e7",
          "default": false,
          "description": "Roadmap epic / version-tracking issue"
        },
        {
          "id": 10832182013,
          "node_id": "LA_kwDOSNUxQM8AAAAChaX6_Q",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/release",
          "name": "release",
          "color": "b60205",
          "default": false,
          "description": "Release readiness / publication tracking"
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
          "id": 10872208377,
          "node_id": "LA_kwDOSNUxQM8AAAACiAi7-Q",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap:v1-stable",
          "name": "roadmap:v1-stable",
          "color": "22d3ee",
          "default": false,
          "description": "v1.0 release readiness — stability commitments on constitution, sink, agents, schema"
        }
      ],
      "state": "open",
      "locked": false,
      "assignees": [],
      "milestone": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/milestones/5",
        "html_url": "https://github.com/Luis85/agentic-workflow/milestone/5",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/milestones/5/labels",
        "id": 15747808,
        "node_id": "MI_kwDOSNUxQM4A8Erg",
        "number": 5,
        "title": "v1.0",
        "description": "Roadmap milestone for v1.0 — see README §Roadmap and specs/version-1-0-plan/",
        "creator": {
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
        "open_issues": 1,
        "closed_issues": 0,
        "state": "open",
        "created_at": "2026-04-30T17:17:56Z",
        "updated_at": "2026-04-30T17:19:23Z",
        "due_on": null,
        "closed_at": null
      },
      "comments": 0,
      "created_at": "2026-04-30T17:19:22Z",
      "updated_at": "2026-05-05T18:48:37Z",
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
      "body": "**v1.0 — Release readiness checklist**\n\nFirst stable release. Signals that workflow definition, agents, skills, slash commands, sink layout, and release process are stable for adopters to depend on.\n\n## Hard prerequisites\n\n- [x] #88 v0.3 closed\n- [x] #89 v0.4 closed\n- [ ] #90 v0.5 closed (its release workflow publishes v1.0; v0.5.0 itself must ship via that workflow first)\n- [ ] #183 v0.5.1 closed (issue-breakdown track — adds new opt-in conductor before v1.0 freeze)\n- [ ] #91 v0.6 closed (productization, cross-tool adapters, golden path, hooks, agentic security)\n- [ ] #98 v0.7 closed (automation hardening — partially shipped pre-spec; close gaps)\n- [ ] #106 v0.8 closed (content-driven product page generator)\n- [ ] #145 v0.8.1 closed (product box) ⚠ ADR slot collision — see issue\n- [ ] #125 v0.9 closed (stakeholder sparring partner)\n\n## Stability commitments at v1.0\n\n- [ ] [`memory/constitution.md`](https://github.com/Luis85/agentic-workflow/blob/main/memory/constitution.md): bump `Version: 0.1` → `Version: 1.0`; freeze article numbering (subsequent changes need ADR)\n- [ ] [`docs/sink.md`](https://github.com/Luis85/agentic-workflow/blob/main/docs/sink.md): paths + ownership stable; moves between v1.0 and v2.0 require ADR\n- [ ] [`.claude/agents/`](https://github.com/Luis85/agentic-workflow/tree/main/.claude/agents): tool lists, slash commands, stage assignments stable; renames require ADR\n- [ ] Frontmatter schema stable across `workflow-state.md`, ADRs, glossary, project/portfolio/roadmap/quality artifacts; new required keys need ADR\n- [ ] [`docs/ears-notation.md`](https://github.com/Luis85/agentic-workflow/blob/main/docs/ears-notation.md) + [`docs/traceability.md`](https://github.com/Luis85/agentic-workflow/blob/main/docs/traceability.md) stable\n\n## Release mechanics\n\n- [ ] [`package.json`](https://github.com/Luis85/agentic-workflow/blob/main/package.json) version `0.5.0` → `1.0.0` (baseline corrected 2026-05-02 — `0.5.0` adopted in PR #160)\n- [ ] [`CHANGELOG.md`](https://github.com/Luis85/agentic-workflow/blob/main/CHANGELOG.md) curated with v1.0 section summarising v0.3 → v1.0 arc\n- [ ] No `proposed` ADRs blocking v1.0 (10 ADRs still `proposed` as of 2026-05-02 — many already shipped, triage needed; see follow-up issue):\n  - [ ] [ADR-0013](https://github.com/Luis85/agentic-workflow/blob/main/docs/adr/0013-add-obsidian-as-ui-layer.md) — review for promotion to `accepted`\n  - [ ] [ADR-0014](https://github.com/Luis85/agentic-workflow/blob/main/docs/adr/0014-shard-log-shaped-artifacts-for-bases.md) — promote (when first track shards) or supersede\n  - [ ] ADR-0010..0019 (excluding 0013/0014) — flip to `accepted` for already-shipped tracks\n- [ ] `npm run verify` green on `main` at the v1.0 candidate commit\n- [ ] Release dry-run via the v0.5 manual workflow against `v1.0.0-rc.1`\n- [x] `scripts/check-release-readiness.ts` exists (v0.5 deliverable, PR #158); needs to pass on v1.0 candidate commit\n- [ ] GitHub Release for `v1.0.0` published (not draft) with curated notes\n- [ ] (If decided in T-V05-002) GitHub Package for `v1.0.0` published\n\n## Documentation polish\n\n- [ ] [`README.md`](https://github.com/Luis85/agentic-workflow/blob/main/README.md) §Roadmap shows v0.3 / v0.4 / v0.5 / v0.5.1 / v0.6 / v0.7 / v0.8 / v0.8.1 / v0.9 / v1.0 status (currently stops at v0.9; missing v0.5.1, v0.8.1, v1.0, v2.0 rows)\n- [ ] README version badge bumped from `v0.2` (currently shows v0.2 while `package.json` is `0.5.0` — see version-drift bug issue)\n- [ ] [`docs/specorator.md`](https://github.com/Luis85/agentic-workflow/blob/main/docs/specorator.md) reflects final v1.0 stage / track shape\n- [ ] [`docs/glossary/`](https://github.com/Luis85/agentic-workflow/tree/main/docs/glossary) covers every term used in README + `specorator.md`\n- [ ] All [`templates/*-template.md`](https://github.com/Luis85/agentic-workflow/tree/main/templates) reflect v1.0 frontmatter schema\n- [ ] [`sites/index.html`](https://github.com/Luis85/agentic-workflow/blob/main/sites/index.html) reflects v1.0 messaging\n- [ ] Public distribution docs (v0.5 deliverable) describe how to install / vendor v1.0\n\n## Out of scope (deferred to v1.x or v2.0)\n\n- Custom Obsidian plugin (phase 2 of ADR-0013)\n- Track shards not already implemented under ADR-0014\n- New tracks beyond those defined at v1.0 freeze (note: 12+ tracks now — Discovery, Stock-taking, Sales, Project, Roadmap, Portfolio, Quality, Project Scaffolding, Specorator Improvement, Issue Breakdown, Design — plus Lifecycle. Track-count freeze ADR pending — see follow-up issue.)\n\n## Done when\n\n- [ ] All boxes above ticked\n- [ ] `v1.0.0` git tag + published GitHub Release exist\n- [ ] README §Roadmap shows v1.0 → \"Done\" with link to GitHub Release\n- [ ] v1.0 retrospective filed\n",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/92/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/92/timeline",
      "performed_via_github_app": null,
      "state_reason": null,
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
    "id": 25094342229,
    "node_id": "UNLE_lADOSNUxQM8AAAABA-Amwc8AAAAF171GVQ",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25094342229",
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
    "event": "unlabeled",
    "commit_id": null,
    "commit_url": null,
    "created_at": "2026-05-02T13:43:49Z",
    "label": {
      "name": "P2",
      "color": "d93f0b"
    },
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/92",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/92/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/92/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/92/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/issues/92",
      "id": 4359988929,
      "node_id": "I_kwDOSNUxQM8AAAABA-AmwQ",
      "number": 92,
      "title": "v1.0 — Release readiness checklist",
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
          "id": 10832181916,
          "node_id": "LA_kwDOSNUxQM8AAAAChaX6nA",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap",
          "name": "roadmap",
          "color": "5319e7",
          "default": false,
          "description": "Roadmap epic / version-tracking issue"
        },
        {
          "id": 10832182013,
          "node_id": "LA_kwDOSNUxQM8AAAAChaX6_Q",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/release",
          "name": "release",
          "color": "b60205",
          "default": false,
          "description": "Release readiness / publication tracking"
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
          "id": 10872208377,
          "node_id": "LA_kwDOSNUxQM8AAAACiAi7-Q",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap:v1-stable",
          "name": "roadmap:v1-stable",
          "color": "22d3ee",
          "default": false,
          "description": "v1.0 release readiness — stability commitments on constitution, sink, agents, schema"
        }
      ],
      "state": "open",
      "locked": false,
      "assignees": [],
      "milestone": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/milestones/5",
        "html_url": "https://github.com/Luis85/agentic-workflow/milestone/5",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/milestones/5/labels",
        "id": 15747808,
        "node_id": "MI_kwDOSNUxQM4A8Erg",
        "number": 5,
        "title": "v1.0",
        "description": "Roadmap milestone for v1.0 — see README §Roadmap and specs/version-1-0-plan/",
        "creator": {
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
        "open_issues": 1,
        "closed_issues": 0,
        "state": "open",
        "created_at": "2026-04-30T17:17:56Z",
        "updated_at": "2026-04-30T17:19:23Z",
        "due_on": null,
        "closed_at": null
      },
      "comments": 0,
      "created_at": "2026-04-30T17:19:22Z",
      "updated_at": "2026-05-05T18:48:37Z",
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
      "body": "**v1.0 — Release readiness checklist**\n\nFirst stable release. Signals that workflow definition, agents, skills, slash commands, sink layout, and release process are stable for adopters to depend on.\n\n## Hard prerequisites\n\n- [x] #88 v0.3 closed\n- [x] #89 v0.4 closed\n- [ ] #90 v0.5 closed (its release workflow publishes v1.0; v0.5.0 itself must ship via that workflow first)\n- [ ] #183 v0.5.1 closed (issue-breakdown track — adds new opt-in conductor before v1.0 freeze)\n- [ ] #91 v0.6 closed (productization, cross-tool adapters, golden path, hooks, agentic security)\n- [ ] #98 v0.7 closed (automation hardening — partially shipped pre-spec; close gaps)\n- [ ] #106 v0.8 closed (content-driven product page generator)\n- [ ] #145 v0.8.1 closed (product box) ⚠ ADR slot collision — see issue\n- [ ] #125 v0.9 closed (stakeholder sparring partner)\n\n## Stability commitments at v1.0\n\n- [ ] [`memory/constitution.md`](https://github.com/Luis85/agentic-workflow/blob/main/memory/constitution.md): bump `Version: 0.1` → `Version: 1.0`; freeze article numbering (subsequent changes need ADR)\n- [ ] [`docs/sink.md`](https://github.com/Luis85/agentic-workflow/blob/main/docs/sink.md): paths + ownership stable; moves between v1.0 and v2.0 require ADR\n- [ ] [`.claude/agents/`](https://github.com/Luis85/agentic-workflow/tree/main/.claude/agents): tool lists, slash commands, stage assignments stable; renames require ADR\n- [ ] Frontmatter schema stable across `workflow-state.md`, ADRs, glossary, project/portfolio/roadmap/quality artifacts; new required keys need ADR\n- [ ] [`docs/ears-notation.md`](https://github.com/Luis85/agentic-workflow/blob/main/docs/ears-notation.md) + [`docs/traceability.md`](https://github.com/Luis85/agentic-workflow/blob/main/docs/traceability.md) stable\n\n## Release mechanics\n\n- [ ] [`package.json`](https://github.com/Luis85/agentic-workflow/blob/main/package.json) version `0.5.0` → `1.0.0` (baseline corrected 2026-05-02 — `0.5.0` adopted in PR #160)\n- [ ] [`CHANGELOG.md`](https://github.com/Luis85/agentic-workflow/blob/main/CHANGELOG.md) curated with v1.0 section summarising v0.3 → v1.0 arc\n- [ ] No `proposed` ADRs blocking v1.0 (10 ADRs still `proposed` as of 2026-05-02 — many already shipped, triage needed; see follow-up issue):\n  - [ ] [ADR-0013](https://github.com/Luis85/agentic-workflow/blob/main/docs/adr/0013-add-obsidian-as-ui-layer.md) — review for promotion to `accepted`\n  - [ ] [ADR-0014](https://github.com/Luis85/agentic-workflow/blob/main/docs/adr/0014-shard-log-shaped-artifacts-for-bases.md) — promote (when first track shards) or supersede\n  - [ ] ADR-0010..0019 (excluding 0013/0014) — flip to `accepted` for already-shipped tracks\n- [ ] `npm run verify` green on `main` at the v1.0 candidate commit\n- [ ] Release dry-run via the v0.5 manual workflow against `v1.0.0-rc.1`\n- [x] `scripts/check-release-readiness.ts` exists (v0.5 deliverable, PR #158); needs to pass on v1.0 candidate commit\n- [ ] GitHub Release for `v1.0.0` published (not draft) with curated notes\n- [ ] (If decided in T-V05-002) GitHub Package for `v1.0.0` published\n\n## Documentation polish\n\n- [ ] [`README.md`](https://github.com/Luis85/agentic-workflow/blob/main/README.md) §Roadmap shows v0.3 / v0.4 / v0.5 / v0.5.1 / v0.6 / v0.7 / v0.8 / v0.8.1 / v0.9 / v1.0 status (currently stops at v0.9; missing v0.5.1, v0.8.1, v1.0, v2.0 rows)\n- [ ] README version badge bumped from `v0.2` (currently shows v0.2 while `package.json` is `0.5.0` — see version-drift bug issue)\n- [ ] [`docs/specorator.md`](https://github.com/Luis85/agentic-workflow/blob/main/docs/specorator.md) reflects final v1.0 stage / track shape\n- [ ] [`docs/glossary/`](https://github.com/Luis85/agentic-workflow/tree/main/docs/glossary) covers every term used in README + `specorator.md`\n- [ ] All [`templates/*-template.md`](https://github.com/Luis85/agentic-workflow/tree/main/templates) reflect v1.0 frontmatter schema\n- [ ] [`sites/index.html`](https://github.com/Luis85/agentic-workflow/blob/main/sites/index.html) reflects v1.0 messaging\n- [ ] Public distribution docs (v0.5 deliverable) describe how to install / vendor v1.0\n\n## Out of scope (deferred to v1.x or v2.0)\n\n- Custom Obsidian plugin (phase 2 of ADR-0013)\n- Track shards not already implemented under ADR-0014\n- New tracks beyond those defined at v1.0 freeze (note: 12+ tracks now — Discovery, Stock-taking, Sales, Project, Roadmap, Portfolio, Quality, Project Scaffolding, Specorator Improvement, Issue Breakdown, Design — plus Lifecycle. Track-count freeze ADR pending — see follow-up issue.)\n\n## Done when\n\n- [ ] All boxes above ticked\n- [ ] `v1.0.0` git tag + published GitHub Release exist\n- [ ] README §Roadmap shows v1.0 → \"Done\" with link to GitHub Release\n- [ ] v1.0 retrospective filed\n",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/92/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/92/timeline",
      "performed_via_github_app": null,
      "state_reason": null,
      "pinned_comment": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25094319258,
    "node_id": "LE_lADOSNUxQM8AAAABA-Amwc8AAAAF17zsmg",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25094319258",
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
    "created_at": "2026-05-02T13:41:25Z",
    "label": {
      "name": "P2",
      "color": "d93f0b"
    },
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/92",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/92/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/92/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/92/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/issues/92",
      "id": 4359988929,
      "node_id": "I_kwDOSNUxQM8AAAABA-AmwQ",
      "number": 92,
      "title": "v1.0 — Release readiness checklist",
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
          "id": 10832181916,
          "node_id": "LA_kwDOSNUxQM8AAAAChaX6nA",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap",
          "name": "roadmap",
          "color": "5319e7",
          "default": false,
          "description": "Roadmap epic / version-tracking issue"
        },
        {
          "id": 10832182013,
          "node_id": "LA_kwDOSNUxQM8AAAAChaX6_Q",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/release",
          "name": "release",
          "color": "b60205",
          "default": false,
          "description": "Release readiness / publication tracking"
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
          "id": 10872208377,
          "node_id": "LA_kwDOSNUxQM8AAAACiAi7-Q",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap:v1-stable",
          "name": "roadmap:v1-stable",
          "color": "22d3ee",
          "default": false,
          "description": "v1.0 release readiness — stability commitments on constitution, sink, agents, schema"
        }
      ],
      "state": "open",
      "locked": false,
      "assignees": [],
      "milestone": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/milestones/5",
        "html_url": "https://github.com/Luis85/agentic-workflow/milestone/5",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/milestones/5/labels",
        "id": 15747808,
        "node_id": "MI_kwDOSNUxQM4A8Erg",
        "number": 5,
        "title": "v1.0",
        "description": "Roadmap milestone for v1.0 — see README §Roadmap and specs/version-1-0-plan/",
        "creator": {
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
        "open_issues": 1,
        "closed_issues": 0,
        "state": "open",
        "created_at": "2026-04-30T17:17:56Z",
        "updated_at": "2026-04-30T17:19:23Z",
        "due_on": null,
        "closed_at": null
      },
      "comments": 0,
      "created_at": "2026-04-30T17:19:22Z",
      "updated_at": "2026-05-05T18:48:37Z",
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
      "body": "**v1.0 — Release readiness checklist**\n\nFirst stable release. Signals that workflow definition, agents, skills, slash commands, sink layout, and release process are stable for adopters to depend on.\n\n## Hard prerequisites\n\n- [x] #88 v0.3 closed\n- [x] #89 v0.4 closed\n- [ ] #90 v0.5 closed (its release workflow publishes v1.0; v0.5.0 itself must ship via that workflow first)\n- [ ] #183 v0.5.1 closed (issue-breakdown track — adds new opt-in conductor before v1.0 freeze)\n- [ ] #91 v0.6 closed (productization, cross-tool adapters, golden path, hooks, agentic security)\n- [ ] #98 v0.7 closed (automation hardening — partially shipped pre-spec; close gaps)\n- [ ] #106 v0.8 closed (content-driven product page generator)\n- [ ] #145 v0.8.1 closed (product box) ⚠ ADR slot collision — see issue\n- [ ] #125 v0.9 closed (stakeholder sparring partner)\n\n## Stability commitments at v1.0\n\n- [ ] [`memory/constitution.md`](https://github.com/Luis85/agentic-workflow/blob/main/memory/constitution.md): bump `Version: 0.1` → `Version: 1.0`; freeze article numbering (subsequent changes need ADR)\n- [ ] [`docs/sink.md`](https://github.com/Luis85/agentic-workflow/blob/main/docs/sink.md): paths + ownership stable; moves between v1.0 and v2.0 require ADR\n- [ ] [`.claude/agents/`](https://github.com/Luis85/agentic-workflow/tree/main/.claude/agents): tool lists, slash commands, stage assignments stable; renames require ADR\n- [ ] Frontmatter schema stable across `workflow-state.md`, ADRs, glossary, project/portfolio/roadmap/quality artifacts; new required keys need ADR\n- [ ] [`docs/ears-notation.md`](https://github.com/Luis85/agentic-workflow/blob/main/docs/ears-notation.md) + [`docs/traceability.md`](https://github.com/Luis85/agentic-workflow/blob/main/docs/traceability.md) stable\n\n## Release mechanics\n\n- [ ] [`package.json`](https://github.com/Luis85/agentic-workflow/blob/main/package.json) version `0.5.0` → `1.0.0` (baseline corrected 2026-05-02 — `0.5.0` adopted in PR #160)\n- [ ] [`CHANGELOG.md`](https://github.com/Luis85/agentic-workflow/blob/main/CHANGELOG.md) curated with v1.0 section summarising v0.3 → v1.0 arc\n- [ ] No `proposed` ADRs blocking v1.0 (10 ADRs still `proposed` as of 2026-05-02 — many already shipped, triage needed; see follow-up issue):\n  - [ ] [ADR-0013](https://github.com/Luis85/agentic-workflow/blob/main/docs/adr/0013-add-obsidian-as-ui-layer.md) — review for promotion to `accepted`\n  - [ ] [ADR-0014](https://github.com/Luis85/agentic-workflow/blob/main/docs/adr/0014-shard-log-shaped-artifacts-for-bases.md) — promote (when first track shards) or supersede\n  - [ ] ADR-0010..0019 (excluding 0013/0014) — flip to `accepted` for already-shipped tracks\n- [ ] `npm run verify` green on `main` at the v1.0 candidate commit\n- [ ] Release dry-run via the v0.5 manual workflow against `v1.0.0-rc.1`\n- [x] `scripts/check-release-readiness.ts` exists (v0.5 deliverable, PR #158); needs to pass on v1.0 candidate commit\n- [ ] GitHub Release for `v1.0.0` published (not draft) with curated notes\n- [ ] (If decided in T-V05-002) GitHub Package for `v1.0.0` published\n\n## Documentation polish\n\n- [ ] [`README.md`](https://github.com/Luis85/agentic-workflow/blob/main/README.md) §Roadmap shows v0.3 / v0.4 / v0.5 / v0.5.1 / v0.6 / v0.7 / v0.8 / v0.8.1 / v0.9 / v1.0 status (currently stops at v0.9; missing v0.5.1, v0.8.1, v1.0, v2.0 rows)\n- [ ] README version badge bumped from `v0.2` (currently shows v0.2 while `package.json` is `0.5.0` — see version-drift bug issue)\n- [ ] [`docs/specorator.md`](https://github.com/Luis85/agentic-workflow/blob/main/docs/specorator.md) reflects final v1.0 stage / track shape\n- [ ] [`docs/glossary/`](https://github.com/Luis85/agentic-workflow/tree/main/docs/glossary) covers every term used in README + `specorator.md`\n- [ ] All [`templates/*-template.md`](https://github.com/Luis85/agentic-workflow/tree/main/templates) reflect v1.0 frontmatter schema\n- [ ] [`sites/index.html`](https://github.com/Luis85/agentic-workflow/blob/main/sites/index.html) reflects v1.0 messaging\n- [ ] Public distribution docs (v0.5 deliverable) describe how to install / vendor v1.0\n\n## Out of scope (deferred to v1.x or v2.0)\n\n- Custom Obsidian plugin (phase 2 of ADR-0013)\n- Track shards not already implemented under ADR-0014\n- New tracks beyond those defined at v1.0 freeze (note: 12+ tracks now — Discovery, Stock-taking, Sales, Project, Roadmap, Portfolio, Quality, Project Scaffolding, Specorator Improvement, Issue Breakdown, Design — plus Lifecycle. Track-count freeze ADR pending — see follow-up issue.)\n\n## Done when\n\n- [ ] All boxes above ticked\n- [ ] `v1.0.0` git tag + published GitHub Release exist\n- [ ] README §Roadmap shows v1.0 → \"Done\" with link to GitHub Release\n- [ ] v1.0 retrospective filed\n",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/92/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/92/timeline",
      "performed_via_github_app": null,
      "state_reason": null,
      "pinned_comment": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25044594077,
    "node_id": "LE_lADOSNUxQM8AAAABA-Amwc8AAAAF1MYtnQ",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25044594077",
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
    "created_at": "2026-04-30T17:19:25Z",
    "label": {
      "name": "release",
      "color": "b60205"
    },
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/92",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/92/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/92/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/92/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/issues/92",
      "id": 4359988929,
      "node_id": "I_kwDOSNUxQM8AAAABA-AmwQ",
      "number": 92,
      "title": "v1.0 — Release readiness checklist",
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
          "id": 10832181916,
          "node_id": "LA_kwDOSNUxQM8AAAAChaX6nA",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap",
          "name": "roadmap",
          "color": "5319e7",
          "default": false,
          "description": "Roadmap epic / version-tracking issue"
        },
        {
          "id": 10832182013,
          "node_id": "LA_kwDOSNUxQM8AAAAChaX6_Q",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/release",
          "name": "release",
          "color": "b60205",
          "default": false,
          "description": "Release readiness / publication tracking"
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
          "id": 10872208377,
          "node_id": "LA_kwDOSNUxQM8AAAACiAi7-Q",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap:v1-stable",
          "name": "roadmap:v1-stable",
          "color": "22d3ee",
          "default": false,
          "description": "v1.0 release readiness — stability commitments on constitution, sink, agents, schema"
        }
      ],
      "state": "open",
      "locked": false,
      "assignees": [],
      "milestone": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/milestones/5",
        "html_url": "https://github.com/Luis85/agentic-workflow/milestone/5",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/milestones/5/labels",
        "id": 15747808,
        "node_id": "MI_kwDOSNUxQM4A8Erg",
        "number": 5,
        "title": "v1.0",
        "description": "Roadmap milestone for v1.0 — see README §Roadmap and specs/version-1-0-plan/",
        "creator": {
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
        "open_issues": 1,
        "closed_issues": 0,
        "state": "open",
        "created_at": "2026-04-30T17:17:56Z",
        "updated_at": "2026-04-30T17:19:23Z",
        "due_on": null,
        "closed_at": null
      },
      "comments": 0,
      "created_at": "2026-04-30T17:19:22Z",
      "updated_at": "2026-05-05T18:48:37Z",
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
      "body": "**v1.0 — Release readiness checklist**\n\nFirst stable release. Signals that workflow definition, agents, skills, slash commands, sink layout, and release process are stable for adopters to depend on.\n\n## Hard prerequisites\n\n- [x] #88 v0.3 closed\n- [x] #89 v0.4 closed\n- [ ] #90 v0.5 closed (its release workflow publishes v1.0; v0.5.0 itself must ship via that workflow first)\n- [ ] #183 v0.5.1 closed (issue-breakdown track — adds new opt-in conductor before v1.0 freeze)\n- [ ] #91 v0.6 closed (productization, cross-tool adapters, golden path, hooks, agentic security)\n- [ ] #98 v0.7 closed (automation hardening — partially shipped pre-spec; close gaps)\n- [ ] #106 v0.8 closed (content-driven product page generator)\n- [ ] #145 v0.8.1 closed (product box) ⚠ ADR slot collision — see issue\n- [ ] #125 v0.9 closed (stakeholder sparring partner)\n\n## Stability commitments at v1.0\n\n- [ ] [`memory/constitution.md`](https://github.com/Luis85/agentic-workflow/blob/main/memory/constitution.md): bump `Version: 0.1` → `Version: 1.0`; freeze article numbering (subsequent changes need ADR)\n- [ ] [`docs/sink.md`](https://github.com/Luis85/agentic-workflow/blob/main/docs/sink.md): paths + ownership stable; moves between v1.0 and v2.0 require ADR\n- [ ] [`.claude/agents/`](https://github.com/Luis85/agentic-workflow/tree/main/.claude/agents): tool lists, slash commands, stage assignments stable; renames require ADR\n- [ ] Frontmatter schema stable across `workflow-state.md`, ADRs, glossary, project/portfolio/roadmap/quality artifacts; new required keys need ADR\n- [ ] [`docs/ears-notation.md`](https://github.com/Luis85/agentic-workflow/blob/main/docs/ears-notation.md) + [`docs/traceability.md`](https://github.com/Luis85/agentic-workflow/blob/main/docs/traceability.md) stable\n\n## Release mechanics\n\n- [ ] [`package.json`](https://github.com/Luis85/agentic-workflow/blob/main/package.json) version `0.5.0` → `1.0.0` (baseline corrected 2026-05-02 — `0.5.0` adopted in PR #160)\n- [ ] [`CHANGELOG.md`](https://github.com/Luis85/agentic-workflow/blob/main/CHANGELOG.md) curated with v1.0 section summarising v0.3 → v1.0 arc\n- [ ] No `proposed` ADRs blocking v1.0 (10 ADRs still `proposed` as of 2026-05-02 — many already shipped, triage needed; see follow-up issue):\n  - [ ] [ADR-0013](https://github.com/Luis85/agentic-workflow/blob/main/docs/adr/0013-add-obsidian-as-ui-layer.md) — review for promotion to `accepted`\n  - [ ] [ADR-0014](https://github.com/Luis85/agentic-workflow/blob/main/docs/adr/0014-shard-log-shaped-artifacts-for-bases.md) — promote (when first track shards) or supersede\n  - [ ] ADR-0010..0019 (excluding 0013/0014) — flip to `accepted` for already-shipped tracks\n- [ ] `npm run verify` green on `main` at the v1.0 candidate commit\n- [ ] Release dry-run via the v0.5 manual workflow against `v1.0.0-rc.1`\n- [x] `scripts/check-release-readiness.ts` exists (v0.5 deliverable, PR #158); needs to pass on v1.0 candidate commit\n- [ ] GitHub Release for `v1.0.0` published (not draft) with curated notes\n- [ ] (If decided in T-V05-002) GitHub Package for `v1.0.0` published\n\n## Documentation polish\n\n- [ ] [`README.md`](https://github.com/Luis85/agentic-workflow/blob/main/README.md) §Roadmap shows v0.3 / v0.4 / v0.5 / v0.5.1 / v0.6 / v0.7 / v0.8 / v0.8.1 / v0.9 / v1.0 status (currently stops at v0.9; missing v0.5.1, v0.8.1, v1.0, v2.0 rows)\n- [ ] README version badge bumped from `v0.2` (currently shows v0.2 while `package.json` is `0.5.0` — see version-drift bug issue)\n- [ ] [`docs/specorator.md`](https://github.com/Luis85/agentic-workflow/blob/main/docs/specorator.md) reflects final v1.0 stage / track shape\n- [ ] [`docs/glossary/`](https://github.com/Luis85/agentic-workflow/tree/main/docs/glossary) covers every term used in README + `specorator.md`\n- [ ] All [`templates/*-template.md`](https://github.com/Luis85/agentic-workflow/tree/main/templates) reflect v1.0 frontmatter schema\n- [ ] [`sites/index.html`](https://github.com/Luis85/agentic-workflow/blob/main/sites/index.html) reflects v1.0 messaging\n- [ ] Public distribution docs (v0.5 deliverable) describe how to install / vendor v1.0\n\n## Out of scope (deferred to v1.x or v2.0)\n\n- Custom Obsidian plugin (phase 2 of ADR-0013)\n- Track shards not already implemented under ADR-0014\n- New tracks beyond those defined at v1.0 freeze (note: 12+ tracks now — Discovery, Stock-taking, Sales, Project, Roadmap, Portfolio, Quality, Project Scaffolding, Specorator Improvement, Issue Breakdown, Design — plus Lifecycle. Track-count freeze ADR pending — see follow-up issue.)\n\n## Done when\n\n- [ ] All boxes above ticked\n- [ ] `v1.0.0` git tag + published GitHub Release exist\n- [ ] README §Roadmap shows v1.0 → \"Done\" with link to GitHub Release\n- [ ] v1.0 retrospective filed\n",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/92/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/92/timeline",
      "performed_via_github_app": null,
      "state_reason": null,
      "pinned_comment": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25044593978,
    "node_id": "LE_lADOSNUxQM8AAAABA-Amwc8AAAAF1MYtOg",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25044593978",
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
    "created_at": "2026-04-30T17:19:25Z",
    "label": {
      "name": "roadmap",
      "color": "5319e7"
    },
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/92",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/92/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/92/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/92/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/issues/92",
      "id": 4359988929,
      "node_id": "I_kwDOSNUxQM8AAAABA-AmwQ",
      "number": 92,
      "title": "v1.0 — Release readiness checklist",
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
          "id": 10832181916,
          "node_id": "LA_kwDOSNUxQM8AAAAChaX6nA",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap",
          "name": "roadmap",
          "color": "5319e7",
          "default": false,
          "description": "Roadmap epic / version-tracking issue"
        },
        {
          "id": 10832182013,
          "node_id": "LA_kwDOSNUxQM8AAAAChaX6_Q",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/release",
          "name": "release",
          "color": "b60205",
          "default": false,
          "description": "Release readiness / publication tracking"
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
          "id": 10872208377,
          "node_id": "LA_kwDOSNUxQM8AAAACiAi7-Q",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap:v1-stable",
          "name": "roadmap:v1-stable",
          "color": "22d3ee",
          "default": false,
          "description": "v1.0 release readiness — stability commitments on constitution, sink, agents, schema"
        }
      ],
      "state": "open",
      "locked": false,
      "assignees": [],
      "milestone": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/milestones/5",
        "html_url": "https://github.com/Luis85/agentic-workflow/milestone/5",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/milestones/5/labels",
        "id": 15747808,
        "node_id": "MI_kwDOSNUxQM4A8Erg",
        "number": 5,
        "title": "v1.0",
        "description": "Roadmap milestone for v1.0 — see README §Roadmap and specs/version-1-0-plan/",
        "creator": {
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
        "open_issues": 1,
        "closed_issues": 0,
        "state": "open",
        "created_at": "2026-04-30T17:17:56Z",
        "updated_at": "2026-04-30T17:19:23Z",
        "due_on": null,
        "closed_at": null
      },
      "comments": 0,
      "created_at": "2026-04-30T17:19:22Z",
      "updated_at": "2026-05-05T18:48:37Z",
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
      "body": "**v1.0 — Release readiness checklist**\n\nFirst stable release. Signals that workflow definition, agents, skills, slash commands, sink layout, and release process are stable for adopters to depend on.\n\n## Hard prerequisites\n\n- [x] #88 v0.3 closed\n- [x] #89 v0.4 closed\n- [ ] #90 v0.5 closed (its release workflow publishes v1.0; v0.5.0 itself must ship via that workflow first)\n- [ ] #183 v0.5.1 closed (issue-breakdown track — adds new opt-in conductor before v1.0 freeze)\n- [ ] #91 v0.6 closed (productization, cross-tool adapters, golden path, hooks, agentic security)\n- [ ] #98 v0.7 closed (automation hardening — partially shipped pre-spec; close gaps)\n- [ ] #106 v0.8 closed (content-driven product page generator)\n- [ ] #145 v0.8.1 closed (product box) ⚠ ADR slot collision — see issue\n- [ ] #125 v0.9 closed (stakeholder sparring partner)\n\n## Stability commitments at v1.0\n\n- [ ] [`memory/constitution.md`](https://github.com/Luis85/agentic-workflow/blob/main/memory/constitution.md): bump `Version: 0.1` → `Version: 1.0`; freeze article numbering (subsequent changes need ADR)\n- [ ] [`docs/sink.md`](https://github.com/Luis85/agentic-workflow/blob/main/docs/sink.md): paths + ownership stable; moves between v1.0 and v2.0 require ADR\n- [ ] [`.claude/agents/`](https://github.com/Luis85/agentic-workflow/tree/main/.claude/agents): tool lists, slash commands, stage assignments stable; renames require ADR\n- [ ] Frontmatter schema stable across `workflow-state.md`, ADRs, glossary, project/portfolio/roadmap/quality artifacts; new required keys need ADR\n- [ ] [`docs/ears-notation.md`](https://github.com/Luis85/agentic-workflow/blob/main/docs/ears-notation.md) + [`docs/traceability.md`](https://github.com/Luis85/agentic-workflow/blob/main/docs/traceability.md) stable\n\n## Release mechanics\n\n- [ ] [`package.json`](https://github.com/Luis85/agentic-workflow/blob/main/package.json) version `0.5.0` → `1.0.0` (baseline corrected 2026-05-02 — `0.5.0` adopted in PR #160)\n- [ ] [`CHANGELOG.md`](https://github.com/Luis85/agentic-workflow/blob/main/CHANGELOG.md) curated with v1.0 section summarising v0.3 → v1.0 arc\n- [ ] No `proposed` ADRs blocking v1.0 (10 ADRs still `proposed` as of 2026-05-02 — many already shipped, triage needed; see follow-up issue):\n  - [ ] [ADR-0013](https://github.com/Luis85/agentic-workflow/blob/main/docs/adr/0013-add-obsidian-as-ui-layer.md) — review for promotion to `accepted`\n  - [ ] [ADR-0014](https://github.com/Luis85/agentic-workflow/blob/main/docs/adr/0014-shard-log-shaped-artifacts-for-bases.md) — promote (when first track shards) or supersede\n  - [ ] ADR-0010..0019 (excluding 0013/0014) — flip to `accepted` for already-shipped tracks\n- [ ] `npm run verify` green on `main` at the v1.0 candidate commit\n- [ ] Release dry-run via the v0.5 manual workflow against `v1.0.0-rc.1`\n- [x] `scripts/check-release-readiness.ts` exists (v0.5 deliverable, PR #158); needs to pass on v1.0 candidate commit\n- [ ] GitHub Release for `v1.0.0` published (not draft) with curated notes\n- [ ] (If decided in T-V05-002) GitHub Package for `v1.0.0` published\n\n## Documentation polish\n\n- [ ] [`README.md`](https://github.com/Luis85/agentic-workflow/blob/main/README.md) §Roadmap shows v0.3 / v0.4 / v0.5 / v0.5.1 / v0.6 / v0.7 / v0.8 / v0.8.1 / v0.9 / v1.0 status (currently stops at v0.9; missing v0.5.1, v0.8.1, v1.0, v2.0 rows)\n- [ ] README version badge bumped from `v0.2` (currently shows v0.2 while `package.json` is `0.5.0` — see version-drift bug issue)\n- [ ] [`docs/specorator.md`](https://github.com/Luis85/agentic-workflow/blob/main/docs/specorator.md) reflects final v1.0 stage / track shape\n- [ ] [`docs/glossary/`](https://github.com/Luis85/agentic-workflow/tree/main/docs/glossary) covers every term used in README + `specorator.md`\n- [ ] All [`templates/*-template.md`](https://github.com/Luis85/agentic-workflow/tree/main/templates) reflect v1.0 frontmatter schema\n- [ ] [`sites/index.html`](https://github.com/Luis85/agentic-workflow/blob/main/sites/index.html) reflects v1.0 messaging\n- [ ] Public distribution docs (v0.5 deliverable) describe how to install / vendor v1.0\n\n## Out of scope (deferred to v1.x or v2.0)\n\n- Custom Obsidian plugin (phase 2 of ADR-0013)\n- Track shards not already implemented under ADR-0014\n- New tracks beyond those defined at v1.0 freeze (note: 12+ tracks now — Discovery, Stock-taking, Sales, Project, Roadmap, Portfolio, Quality, Project Scaffolding, Specorator Improvement, Issue Breakdown, Design — plus Lifecycle. Track-count freeze ADR pending — see follow-up issue.)\n\n## Done when\n\n- [ ] All boxes above ticked\n- [ ] `v1.0.0` git tag + published GitHub Release exist\n- [ ] README §Roadmap shows v1.0 → \"Done\" with link to GitHub Release\n- [ ] v1.0 retrospective filed\n",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/92/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/92/timeline",
      "performed_via_github_app": null,
      "state_reason": null,
      "pinned_comment": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25044593001,
    "node_id": "MIE_lADOSNUxQM8AAAABA-Amwc8AAAAF1MYpaQ",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25044593001",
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
    "event": "milestoned",
    "commit_id": null,
    "commit_url": null,
    "created_at": "2026-04-30T17:19:23Z",
    "milestone": {
      "title": "v1.0"
    },
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/92",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/92/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/92/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/92/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/issues/92",
      "id": 4359988929,
      "node_id": "I_kwDOSNUxQM8AAAABA-AmwQ",
      "number": 92,
      "title": "v1.0 — Release readiness checklist",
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
          "id": 10832181916,
          "node_id": "LA_kwDOSNUxQM8AAAAChaX6nA",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap",
          "name": "roadmap",
          "color": "5319e7",
          "default": false,
          "description": "Roadmap epic / version-tracking issue"
        },
        {
          "id": 10832182013,
          "node_id": "LA_kwDOSNUxQM8AAAAChaX6_Q",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/release",
          "name": "release",
          "color": "b60205",
          "default": false,
          "description": "Release readiness / publication tracking"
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
          "id": 10872208377,
          "node_id": "LA_kwDOSNUxQM8AAAACiAi7-Q",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap:v1-stable",
          "name": "roadmap:v1-stable",
          "color": "22d3ee",
          "default": false,
          "description": "v1.0 release readiness — stability commitments on constitution, sink, agents, schema"
        }
      ],
      "state": "open",
      "locked": false,
      "assignees": [],
      "milestone": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/milestones/5",
        "html_url": "https://github.com/Luis85/agentic-workflow/milestone/5",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/milestones/5/labels",
        "id": 15747808,
        "node_id": "MI_kwDOSNUxQM4A8Erg",
        "number": 5,
        "title": "v1.0",
        "description": "Roadmap milestone for v1.0 — see README §Roadmap and specs/version-1-0-plan/",
        "creator": {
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
        "open_issues": 1,
        "closed_issues": 0,
        "state": "open",
        "created_at": "2026-04-30T17:17:56Z",
        "updated_at": "2026-04-30T17:19:23Z",
        "due_on": null,
        "closed_at": null
      },
      "comments": 0,
      "created_at": "2026-04-30T17:19:22Z",
      "updated_at": "2026-05-05T18:48:37Z",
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
      "body": "**v1.0 — Release readiness checklist**\n\nFirst stable release. Signals that workflow definition, agents, skills, slash commands, sink layout, and release process are stable for adopters to depend on.\n\n## Hard prerequisites\n\n- [x] #88 v0.3 closed\n- [x] #89 v0.4 closed\n- [ ] #90 v0.5 closed (its release workflow publishes v1.0; v0.5.0 itself must ship via that workflow first)\n- [ ] #183 v0.5.1 closed (issue-breakdown track — adds new opt-in conductor before v1.0 freeze)\n- [ ] #91 v0.6 closed (productization, cross-tool adapters, golden path, hooks, agentic security)\n- [ ] #98 v0.7 closed (automation hardening — partially shipped pre-spec; close gaps)\n- [ ] #106 v0.8 closed (content-driven product page generator)\n- [ ] #145 v0.8.1 closed (product box) ⚠ ADR slot collision — see issue\n- [ ] #125 v0.9 closed (stakeholder sparring partner)\n\n## Stability commitments at v1.0\n\n- [ ] [`memory/constitution.md`](https://github.com/Luis85/agentic-workflow/blob/main/memory/constitution.md): bump `Version: 0.1` → `Version: 1.0`; freeze article numbering (subsequent changes need ADR)\n- [ ] [`docs/sink.md`](https://github.com/Luis85/agentic-workflow/blob/main/docs/sink.md): paths + ownership stable; moves between v1.0 and v2.0 require ADR\n- [ ] [`.claude/agents/`](https://github.com/Luis85/agentic-workflow/tree/main/.claude/agents): tool lists, slash commands, stage assignments stable; renames require ADR\n- [ ] Frontmatter schema stable across `workflow-state.md`, ADRs, glossary, project/portfolio/roadmap/quality artifacts; new required keys need ADR\n- [ ] [`docs/ears-notation.md`](https://github.com/Luis85/agentic-workflow/blob/main/docs/ears-notation.md) + [`docs/traceability.md`](https://github.com/Luis85/agentic-workflow/blob/main/docs/traceability.md) stable\n\n## Release mechanics\n\n- [ ] [`package.json`](https://github.com/Luis85/agentic-workflow/blob/main/package.json) version `0.5.0` → `1.0.0` (baseline corrected 2026-05-02 — `0.5.0` adopted in PR #160)\n- [ ] [`CHANGELOG.md`](https://github.com/Luis85/agentic-workflow/blob/main/CHANGELOG.md) curated with v1.0 section summarising v0.3 → v1.0 arc\n- [ ] No `proposed` ADRs blocking v1.0 (10 ADRs still `proposed` as of 2026-05-02 — many already shipped, triage needed; see follow-up issue):\n  - [ ] [ADR-0013](https://github.com/Luis85/agentic-workflow/blob/main/docs/adr/0013-add-obsidian-as-ui-layer.md) — review for promotion to `accepted`\n  - [ ] [ADR-0014](https://github.com/Luis85/agentic-workflow/blob/main/docs/adr/0014-shard-log-shaped-artifacts-for-bases.md) — promote (when first track shards) or supersede\n  - [ ] ADR-0010..0019 (excluding 0013/0014) — flip to `accepted` for already-shipped tracks\n- [ ] `npm run verify` green on `main` at the v1.0 candidate commit\n- [ ] Release dry-run via the v0.5 manual workflow against `v1.0.0-rc.1`\n- [x] `scripts/check-release-readiness.ts` exists (v0.5 deliverable, PR #158); needs to pass on v1.0 candidate commit\n- [ ] GitHub Release for `v1.0.0` published (not draft) with curated notes\n- [ ] (If decided in T-V05-002) GitHub Package for `v1.0.0` published\n\n## Documentation polish\n\n- [ ] [`README.md`](https://github.com/Luis85/agentic-workflow/blob/main/README.md) §Roadmap shows v0.3 / v0.4 / v0.5 / v0.5.1 / v0.6 / v0.7 / v0.8 / v0.8.1 / v0.9 / v1.0 status (currently stops at v0.9; missing v0.5.1, v0.8.1, v1.0, v2.0 rows)\n- [ ] README version badge bumped from `v0.2` (currently shows v0.2 while `package.json` is `0.5.0` — see version-drift bug issue)\n- [ ] [`docs/specorator.md`](https://github.com/Luis85/agentic-workflow/blob/main/docs/specorator.md) reflects final v1.0 stage / track shape\n- [ ] [`docs/glossary/`](https://github.com/Luis85/agentic-workflow/tree/main/docs/glossary) covers every term used in README + `specorator.md`\n- [ ] All [`templates/*-template.md`](https://github.com/Luis85/agentic-workflow/tree/main/templates) reflect v1.0 frontmatter schema\n- [ ] [`sites/index.html`](https://github.com/Luis85/agentic-workflow/blob/main/sites/index.html) reflects v1.0 messaging\n- [ ] Public distribution docs (v0.5 deliverable) describe how to install / vendor v1.0\n\n## Out of scope (deferred to v1.x or v2.0)\n\n- Custom Obsidian plugin (phase 2 of ADR-0013)\n- Track shards not already implemented under ADR-0014\n- New tracks beyond those defined at v1.0 freeze (note: 12+ tracks now — Discovery, Stock-taking, Sales, Project, Roadmap, Portfolio, Quality, Project Scaffolding, Specorator Improvement, Issue Breakdown, Design — plus Lifecycle. Track-count freeze ADR pending — see follow-up issue.)\n\n## Done when\n\n- [ ] All boxes above ticked\n- [ ] `v1.0.0` git tag + published GitHub Release exist\n- [ ] README §Roadmap shows v1.0 → \"Done\" with link to GitHub Release\n- [ ] v1.0 retrospective filed\n",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/92/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/92/timeline",
      "performed_via_github_app": null,
      "state_reason": null,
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
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/92",
    "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
    "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/92/labels{/name}",
    "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/92/comments",
    "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/92/events",
    "html_url": "https://github.com/Luis85/agentic-workflow/issues/92",
    "id": 4359988929,
    "node_id": "I_kwDOSNUxQM8AAAABA-AmwQ",
    "number": 92,
    "title": "v1.0 — Release readiness checklist",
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
        "id": 10832181916,
        "node_id": "LA_kwDOSNUxQM8AAAAChaX6nA",
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap",
        "name": "roadmap",
        "color": "5319e7",
        "default": false,
        "description": "Roadmap epic / version-tracking issue"
      },
      {
        "id": 10832182013,
        "node_id": "LA_kwDOSNUxQM8AAAAChaX6_Q",
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/release",
        "name": "release",
        "color": "b60205",
        "default": false,
        "description": "Release readiness / publication tracking"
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
        "id": 10872208377,
        "node_id": "LA_kwDOSNUxQM8AAAACiAi7-Q",
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap:v1-stable",
        "name": "roadmap:v1-stable",
        "color": "22d3ee",
        "default": false,
        "description": "v1.0 release readiness — stability commitments on constitution, sink, agents, schema"
      }
    ],
    "state": "open",
    "locked": false,
    "assignees": [],
    "milestone": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/milestones/5",
      "html_url": "https://github.com/Luis85/agentic-workflow/milestone/5",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/milestones/5/labels",
      "id": 15747808,
      "node_id": "MI_kwDOSNUxQM4A8Erg",
      "number": 5,
      "title": "v1.0",
      "description": "Roadmap milestone for v1.0 — see README §Roadmap and specs/version-1-0-plan/",
      "creator": {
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
      "open_issues": 1,
      "closed_issues": 0,
      "state": "open",
      "created_at": "2026-04-30T17:17:56Z",
      "updated_at": "2026-04-30T17:19:23Z",
      "due_on": null,
      "closed_at": null
    },
    "comments": 0,
    "created_at": "2026-04-30T17:19:22Z",
    "updated_at": "2026-05-05T18:48:37Z",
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
    "body": "**v1.0 — Release readiness checklist**\n\nFirst stable release. Signals that workflow definition, agents, skills, slash commands, sink layout, and release process are stable for adopters to depend on.\n\n## Hard prerequisites\n\n- [x] #88 v0.3 closed\n- [x] #89 v0.4 closed\n- [ ] #90 v0.5 closed (its release workflow publishes v1.0; v0.5.0 itself must ship via that workflow first)\n- [ ] #183 v0.5.1 closed (issue-breakdown track — adds new opt-in conductor before v1.0 freeze)\n- [ ] #91 v0.6 closed (productization, cross-tool adapters, golden path, hooks, agentic security)\n- [ ] #98 v0.7 closed (automation hardening — partially shipped pre-spec; close gaps)\n- [ ] #106 v0.8 closed (content-driven product page generator)\n- [ ] #145 v0.8.1 closed (product box) ⚠ ADR slot collision — see issue\n- [ ] #125 v0.9 closed (stakeholder sparring partner)\n\n## Stability commitments at v1.0\n\n- [ ] [`memory/constitution.md`](https://github.com/Luis85/agentic-workflow/blob/main/memory/constitution.md): bump `Version: 0.1` → `Version: 1.0`; freeze article numbering (subsequent changes need ADR)\n- [ ] [`docs/sink.md`](https://github.com/Luis85/agentic-workflow/blob/main/docs/sink.md): paths + ownership stable; moves between v1.0 and v2.0 require ADR\n- [ ] [`.claude/agents/`](https://github.com/Luis85/agentic-workflow/tree/main/.claude/agents): tool lists, slash commands, stage assignments stable; renames require ADR\n- [ ] Frontmatter schema stable across `workflow-state.md`, ADRs, glossary, project/portfolio/roadmap/quality artifacts; new required keys need ADR\n- [ ] [`docs/ears-notation.md`](https://github.com/Luis85/agentic-workflow/blob/main/docs/ears-notation.md) + [`docs/traceability.md`](https://github.com/Luis85/agentic-workflow/blob/main/docs/traceability.md) stable\n\n## Release mechanics\n\n- [ ] [`package.json`](https://github.com/Luis85/agentic-workflow/blob/main/package.json) version `0.5.0` → `1.0.0` (baseline corrected 2026-05-02 — `0.5.0` adopted in PR #160)\n- [ ] [`CHANGELOG.md`](https://github.com/Luis85/agentic-workflow/blob/main/CHANGELOG.md) curated with v1.0 section summarising v0.3 → v1.0 arc\n- [ ] No `proposed` ADRs blocking v1.0 (10 ADRs still `proposed` as of 2026-05-02 — many already shipped, triage needed; see follow-up issue):\n  - [ ] [ADR-0013](https://github.com/Luis85/agentic-workflow/blob/main/docs/adr/0013-add-obsidian-as-ui-layer.md) — review for promotion to `accepted`\n  - [ ] [ADR-0014](https://github.com/Luis85/agentic-workflow/blob/main/docs/adr/0014-shard-log-shaped-artifacts-for-bases.md) — promote (when first track shards) or supersede\n  - [ ] ADR-0010..0019 (excluding 0013/0014) — flip to `accepted` for already-shipped tracks\n- [ ] `npm run verify` green on `main` at the v1.0 candidate commit\n- [ ] Release dry-run via the v0.5 manual workflow against `v1.0.0-rc.1`\n- [x] `scripts/check-release-readiness.ts` exists (v0.5 deliverable, PR #158); needs to pass on v1.0 candidate commit\n- [ ] GitHub Release for `v1.0.0` published (not draft) with curated notes\n- [ ] (If decided in T-V05-002) GitHub Package for `v1.0.0` published\n\n## Documentation polish\n\n- [ ] [`README.md`](https://github.com/Luis85/agentic-workflow/blob/main/README.md) §Roadmap shows v0.3 / v0.4 / v0.5 / v0.5.1 / v0.6 / v0.7 / v0.8 / v0.8.1 / v0.9 / v1.0 status (currently stops at v0.9; missing v0.5.1, v0.8.1, v1.0, v2.0 rows)\n- [ ] README version badge bumped from `v0.2` (currently shows v0.2 while `package.json` is `0.5.0` — see version-drift bug issue)\n- [ ] [`docs/specorator.md`](https://github.com/Luis85/agentic-workflow/blob/main/docs/specorator.md) reflects final v1.0 stage / track shape\n- [ ] [`docs/glossary/`](https://github.com/Luis85/agentic-workflow/tree/main/docs/glossary) covers every term used in README + `specorator.md`\n- [ ] All [`templates/*-template.md`](https://github.com/Luis85/agentic-workflow/tree/main/templates) reflect v1.0 frontmatter schema\n- [ ] [`sites/index.html`](https://github.com/Luis85/agentic-workflow/blob/main/sites/index.html) reflects v1.0 messaging\n- [ ] Public distribution docs (v0.5 deliverable) describe how to install / vendor v1.0\n\n## Out of scope (deferred to v1.x or v2.0)\n\n- Custom Obsidian plugin (phase 2 of ADR-0013)\n- Track shards not already implemented under ADR-0014\n- New tracks beyond those defined at v1.0 freeze (note: 12+ tracks now — Discovery, Stock-taking, Sales, Project, Roadmap, Portfolio, Quality, Project Scaffolding, Specorator Improvement, Issue Breakdown, Design — plus Lifecycle. Track-count freeze ADR pending — see follow-up issue.)\n\n## Done when\n\n- [ ] All boxes above ticked\n- [ ] `v1.0.0` git tag + published GitHub Release exist\n- [ ] README §Roadmap shows v1.0 → \"Done\" with link to GitHub Release\n- [ ] v1.0 retrospective filed\n",
    "closed_by": null,
    "reactions": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/92/reactions",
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
    "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/92/timeline",
    "performed_via_github_app": null,
    "state_reason": null,
    "pinned_comment": null
  },
  "comments": [],
  "events": [
    {
      "id": 25189815748,
      "node_id": "LE_lADOSNUxQM8AAAABA-Amwc8AAAAF3W4VxA",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25189815748",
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
      "created_at": "2026-05-05T18:48:37Z",
      "label": {
        "name": "roadmap:v1-stable",
        "color": "22d3ee"
      },
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/92",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/92/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/92/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/92/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/issues/92",
        "id": 4359988929,
        "node_id": "I_kwDOSNUxQM8AAAABA-AmwQ",
        "number": 92,
        "title": "v1.0 — Release readiness checklist",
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
            "id": 10832181916,
            "node_id": "LA_kwDOSNUxQM8AAAAChaX6nA",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap",
            "name": "roadmap",
            "color": "5319e7",
            "default": false,
            "description": "Roadmap epic / version-tracking issue"
          },
          {
            "id": 10832182013,
            "node_id": "LA_kwDOSNUxQM8AAAAChaX6_Q",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/release",
            "name": "release",
            "color": "b60205",
            "default": false,
            "description": "Release readiness / publication tracking"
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
            "id": 10872208377,
            "node_id": "LA_kwDOSNUxQM8AAAACiAi7-Q",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap:v1-stable",
            "name": "roadmap:v1-stable",
            "color": "22d3ee",
            "default": false,
            "description": "v1.0 release readiness — stability commitments on constitution, sink, agents, schema"
          }
        ],
        "state": "open",
        "locked": false,
        "assignees": [],
        "milestone": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/milestones/5",
          "html_url": "https://github.com/Luis85/agentic-workflow/milestone/5",
          "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/milestones/5/labels",
          "id": 15747808,
          "node_id": "MI_kwDOSNUxQM4A8Erg",
          "number": 5,
          "title": "v1.0",
          "description": "Roadmap milestone for v1.0 — see README §Roadmap and specs/version-1-0-plan/",
          "creator": {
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
          "open_issues": 1,
          "closed_issues": 0,
          "state": "open",
          "created_at": "2026-04-30T17:17:56Z",
          "updated_at": "2026-04-30T17:19:23Z",
          "due_on": null,
          "closed_at": null
        },
        "comments": 0,
        "created_at": "2026-04-30T17:19:22Z",
        "updated_at": "2026-05-05T18:48:37Z",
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
        "body": "**v1.0 — Release readiness checklist**\n\nFirst stable release. Signals that workflow definition, agents, skills, slash commands, sink layout, and release process are stable for adopters to depend on.\n\n## Hard prerequisites\n\n- [x] #88 v0.3 closed\n- [x] #89 v0.4 closed\n- [ ] #90 v0.5 closed (its release workflow publishes v1.0; v0.5.0 itself must ship via that workflow first)\n- [ ] #183 v0.5.1 closed (issue-breakdown track — adds new opt-in conductor before v1.0 freeze)\n- [ ] #91 v0.6 closed (productization, cross-tool adapters, golden path, hooks, agentic security)\n- [ ] #98 v0.7 closed (automation hardening — partially shipped pre-spec; close gaps)\n- [ ] #106 v0.8 closed (content-driven product page generator)\n- [ ] #145 v0.8.1 closed (product box) ⚠ ADR slot collision — see issue\n- [ ] #125 v0.9 closed (stakeholder sparring partner)\n\n## Stability commitments at v1.0\n\n- [ ] [`memory/constitution.md`](https://github.com/Luis85/agentic-workflow/blob/main/memory/constitution.md): bump `Version: 0.1` → `Version: 1.0`; freeze article numbering (subsequent changes need ADR)\n- [ ] [`docs/sink.md`](https://github.com/Luis85/agentic-workflow/blob/main/docs/sink.md): paths + ownership stable; moves between v1.0 and v2.0 require ADR\n- [ ] [`.claude/agents/`](https://github.com/Luis85/agentic-workflow/tree/main/.claude/agents): tool lists, slash commands, stage assignments stable; renames require ADR\n- [ ] Frontmatter schema stable across `workflow-state.md`, ADRs, glossary, project/portfolio/roadmap/quality artifacts; new required keys need ADR\n- [ ] [`docs/ears-notation.md`](https://github.com/Luis85/agentic-workflow/blob/main/docs/ears-notation.md) + [`docs/traceability.md`](https://github.com/Luis85/agentic-workflow/blob/main/docs/traceability.md) stable\n\n## Release mechanics\n\n- [ ] [`package.json`](https://github.com/Luis85/agentic-workflow/blob/main/package.json) version `0.5.0` → `1.0.0` (baseline corrected 2026-05-02 — `0.5.0` adopted in PR #160)\n- [ ] [`CHANGELOG.md`](https://github.com/Luis85/agentic-workflow/blob/main/CHANGELOG.md) curated with v1.0 section summarising v0.3 → v1.0 arc\n- [ ] No `proposed` ADRs blocking v1.0 (10 ADRs still `proposed` as of 2026-05-02 — many already shipped, triage needed; see follow-up issue):\n  - [ ] [ADR-0013](https://github.com/Luis85/agentic-workflow/blob/main/docs/adr/0013-add-obsidian-as-ui-layer.md) — review for promotion to `accepted`\n  - [ ] [ADR-0014](https://github.com/Luis85/agentic-workflow/blob/main/docs/adr/0014-shard-log-shaped-artifacts-for-bases.md) — promote (when first track shards) or supersede\n  - [ ] ADR-0010..0019 (excluding 0013/0014) — flip to `accepted` for already-shipped tracks\n- [ ] `npm run verify` green on `main` at the v1.0 candidate commit\n- [ ] Release dry-run via the v0.5 manual workflow against `v1.0.0-rc.1`\n- [x] `scripts/check-release-readiness.ts` exists (v0.5 deliverable, PR #158); needs to pass on v1.0 candidate commit\n- [ ] GitHub Release for `v1.0.0` published (not draft) with curated notes\n- [ ] (If decided in T-V05-002) GitHub Package for `v1.0.0` published\n\n## Documentation polish\n\n- [ ] [`README.md`](https://github.com/Luis85/agentic-workflow/blob/main/README.md) §Roadmap shows v0.3 / v0.4 / v0.5 / v0.5.1 / v0.6 / v0.7 / v0.8 / v0.8.1 / v0.9 / v1.0 status (currently stops at v0.9; missing v0.5.1, v0.8.1, v1.0, v2.0 rows)\n- [ ] README version badge bumped from `v0.2` (currently shows v0.2 while `package.json` is `0.5.0` — see version-drift bug issue)\n- [ ] [`docs/specorator.md`](https://github.com/Luis85/agentic-workflow/blob/main/docs/specorator.md) reflects final v1.0 stage / track shape\n- [ ] [`docs/glossary/`](https://github.com/Luis85/agentic-workflow/tree/main/docs/glossary) covers every term used in README + `specorator.md`\n- [ ] All [`templates/*-template.md`](https://github.com/Luis85/agentic-workflow/tree/main/templates) reflect v1.0 frontmatter schema\n- [ ] [`sites/index.html`](https://github.com/Luis85/agentic-workflow/blob/main/sites/index.html) reflects v1.0 messaging\n- [ ] Public distribution docs (v0.5 deliverable) describe how to install / vendor v1.0\n\n## Out of scope (deferred to v1.x or v2.0)\n\n- Custom Obsidian plugin (phase 2 of ADR-0013)\n- Track shards not already implemented under ADR-0014\n- New tracks beyond those defined at v1.0 freeze (note: 12+ tracks now — Discovery, Stock-taking, Sales, Project, Roadmap, Portfolio, Quality, Project Scaffolding, Specorator Improvement, Issue Breakdown, Design — plus Lifecycle. Track-count freeze ADR pending — see follow-up issue.)\n\n## Done when\n\n- [ ] All boxes above ticked\n- [ ] `v1.0.0` git tag + published GitHub Release exist\n- [ ] README §Roadmap shows v1.0 → \"Done\" with link to GitHub Release\n- [ ] v1.0 retrospective filed\n",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/92/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/92/timeline",
        "performed_via_github_app": null,
        "state_reason": null,
        "pinned_comment": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25113529094,
      "node_id": "LE_lADOSNUxQM8AAAABA-Amwc8AAAAF2OILBg",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25113529094",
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
      "created_at": "2026-05-03T22:38:21Z",
      "label": {
        "name": "P2",
        "color": "d93f0b"
      },
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/92",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/92/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/92/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/92/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/issues/92",
        "id": 4359988929,
        "node_id": "I_kwDOSNUxQM8AAAABA-AmwQ",
        "number": 92,
        "title": "v1.0 — Release readiness checklist",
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
            "id": 10832181916,
            "node_id": "LA_kwDOSNUxQM8AAAAChaX6nA",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap",
            "name": "roadmap",
            "color": "5319e7",
            "default": false,
            "description": "Roadmap epic / version-tracking issue"
          },
          {
            "id": 10832182013,
            "node_id": "LA_kwDOSNUxQM8AAAAChaX6_Q",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/release",
            "name": "release",
            "color": "b60205",
            "default": false,
            "description": "Release readiness / publication tracking"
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
            "id": 10872208377,
            "node_id": "LA_kwDOSNUxQM8AAAACiAi7-Q",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap:v1-stable",
            "name": "roadmap:v1-stable",
            "color": "22d3ee",
            "default": false,
            "description": "v1.0 release readiness — stability commitments on constitution, sink, agents, schema"
          }
        ],
        "state": "open",
        "locked": false,
        "assignees": [],
        "milestone": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/milestones/5",
          "html_url": "https://github.com/Luis85/agentic-workflow/milestone/5",
          "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/milestones/5/labels",
          "id": 15747808,
          "node_id": "MI_kwDOSNUxQM4A8Erg",
          "number": 5,
          "title": "v1.0",
          "description": "Roadmap milestone for v1.0 — see README §Roadmap and specs/version-1-0-plan/",
          "creator": {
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
          "open_issues": 1,
          "closed_issues": 0,
          "state": "open",
          "created_at": "2026-04-30T17:17:56Z",
          "updated_at": "2026-04-30T17:19:23Z",
          "due_on": null,
          "closed_at": null
        },
        "comments": 0,
        "created_at": "2026-04-30T17:19:22Z",
        "updated_at": "2026-05-05T18:48:37Z",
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
        "body": "**v1.0 — Release readiness checklist**\n\nFirst stable release. Signals that workflow definition, agents, skills, slash commands, sink layout, and release process are stable for adopters to depend on.\n\n## Hard prerequisites\n\n- [x] #88 v0.3 closed\n- [x] #89 v0.4 closed\n- [ ] #90 v0.5 closed (its release workflow publishes v1.0; v0.5.0 itself must ship via that workflow first)\n- [ ] #183 v0.5.1 closed (issue-breakdown track — adds new opt-in conductor before v1.0 freeze)\n- [ ] #91 v0.6 closed (productization, cross-tool adapters, golden path, hooks, agentic security)\n- [ ] #98 v0.7 closed (automation hardening — partially shipped pre-spec; close gaps)\n- [ ] #106 v0.8 closed (content-driven product page generator)\n- [ ] #145 v0.8.1 closed (product box) ⚠ ADR slot collision — see issue\n- [ ] #125 v0.9 closed (stakeholder sparring partner)\n\n## Stability commitments at v1.0\n\n- [ ] [`memory/constitution.md`](https://github.com/Luis85/agentic-workflow/blob/main/memory/constitution.md): bump `Version: 0.1` → `Version: 1.0`; freeze article numbering (subsequent changes need ADR)\n- [ ] [`docs/sink.md`](https://github.com/Luis85/agentic-workflow/blob/main/docs/sink.md): paths + ownership stable; moves between v1.0 and v2.0 require ADR\n- [ ] [`.claude/agents/`](https://github.com/Luis85/agentic-workflow/tree/main/.claude/agents): tool lists, slash commands, stage assignments stable; renames require ADR\n- [ ] Frontmatter schema stable across `workflow-state.md`, ADRs, glossary, project/portfolio/roadmap/quality artifacts; new required keys need ADR\n- [ ] [`docs/ears-notation.md`](https://github.com/Luis85/agentic-workflow/blob/main/docs/ears-notation.md) + [`docs/traceability.md`](https://github.com/Luis85/agentic-workflow/blob/main/docs/traceability.md) stable\n\n## Release mechanics\n\n- [ ] [`package.json`](https://github.com/Luis85/agentic-workflow/blob/main/package.json) version `0.5.0` → `1.0.0` (baseline corrected 2026-05-02 — `0.5.0` adopted in PR #160)\n- [ ] [`CHANGELOG.md`](https://github.com/Luis85/agentic-workflow/blob/main/CHANGELOG.md) curated with v1.0 section summarising v0.3 → v1.0 arc\n- [ ] No `proposed` ADRs blocking v1.0 (10 ADRs still `proposed` as of 2026-05-02 — many already shipped, triage needed; see follow-up issue):\n  - [ ] [ADR-0013](https://github.com/Luis85/agentic-workflow/blob/main/docs/adr/0013-add-obsidian-as-ui-layer.md) — review for promotion to `accepted`\n  - [ ] [ADR-0014](https://github.com/Luis85/agentic-workflow/blob/main/docs/adr/0014-shard-log-shaped-artifacts-for-bases.md) — promote (when first track shards) or supersede\n  - [ ] ADR-0010..0019 (excluding 0013/0014) — flip to `accepted` for already-shipped tracks\n- [ ] `npm run verify` green on `main` at the v1.0 candidate commit\n- [ ] Release dry-run via the v0.5 manual workflow against `v1.0.0-rc.1`\n- [x] `scripts/check-release-readiness.ts` exists (v0.5 deliverable, PR #158); needs to pass on v1.0 candidate commit\n- [ ] GitHub Release for `v1.0.0` published (not draft) with curated notes\n- [ ] (If decided in T-V05-002) GitHub Package for `v1.0.0` published\n\n## Documentation polish\n\n- [ ] [`README.md`](https://github.com/Luis85/agentic-workflow/blob/main/README.md) §Roadmap shows v0.3 / v0.4 / v0.5 / v0.5.1 / v0.6 / v0.7 / v0.8 / v0.8.1 / v0.9 / v1.0 status (currently stops at v0.9; missing v0.5.1, v0.8.1, v1.0, v2.0 rows)\n- [ ] README version badge bumped from `v0.2` (currently shows v0.2 while `package.json` is `0.5.0` — see version-drift bug issue)\n- [ ] [`docs/specorator.md`](https://github.com/Luis85/agentic-workflow/blob/main/docs/specorator.md) reflects final v1.0 stage / track shape\n- [ ] [`docs/glossary/`](https://github.com/Luis85/agentic-workflow/tree/main/docs/glossary) covers every term used in README + `specorator.md`\n- [ ] All [`templates/*-template.md`](https://github.com/Luis85/agentic-workflow/tree/main/templates) reflect v1.0 frontmatter schema\n- [ ] [`sites/index.html`](https://github.com/Luis85/agentic-workflow/blob/main/sites/index.html) reflects v1.0 messaging\n- [ ] Public distribution docs (v0.5 deliverable) describe how to install / vendor v1.0\n\n## Out of scope (deferred to v1.x or v2.0)\n\n- Custom Obsidian plugin (phase 2 of ADR-0013)\n- Track shards not already implemented under ADR-0014\n- New tracks beyond those defined at v1.0 freeze (note: 12+ tracks now — Discovery, Stock-taking, Sales, Project, Roadmap, Portfolio, Quality, Project Scaffolding, Specorator Improvement, Issue Breakdown, Design — plus Lifecycle. Track-count freeze ADR pending — see follow-up issue.)\n\n## Done when\n\n- [ ] All boxes above ticked\n- [ ] `v1.0.0` git tag + published GitHub Release exist\n- [ ] README §Roadmap shows v1.0 → \"Done\" with link to GitHub Release\n- [ ] v1.0 retrospective filed\n",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/92/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/92/timeline",
        "performed_via_github_app": null,
        "state_reason": null,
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
      "id": 25094342229,
      "node_id": "UNLE_lADOSNUxQM8AAAABA-Amwc8AAAAF171GVQ",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25094342229",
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
      "event": "unlabeled",
      "commit_id": null,
      "commit_url": null,
      "created_at": "2026-05-02T13:43:49Z",
      "label": {
        "name": "P2",
        "color": "d93f0b"
      },
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/92",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/92/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/92/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/92/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/issues/92",
        "id": 4359988929,
        "node_id": "I_kwDOSNUxQM8AAAABA-AmwQ",
        "number": 92,
        "title": "v1.0 — Release readiness checklist",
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
            "id": 10832181916,
            "node_id": "LA_kwDOSNUxQM8AAAAChaX6nA",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap",
            "name": "roadmap",
            "color": "5319e7",
            "default": false,
            "description": "Roadmap epic / version-tracking issue"
          },
          {
            "id": 10832182013,
            "node_id": "LA_kwDOSNUxQM8AAAAChaX6_Q",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/release",
            "name": "release",
            "color": "b60205",
            "default": false,
            "description": "Release readiness / publication tracking"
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
            "id": 10872208377,
            "node_id": "LA_kwDOSNUxQM8AAAACiAi7-Q",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap:v1-stable",
            "name": "roadmap:v1-stable",
            "color": "22d3ee",
            "default": false,
            "description": "v1.0 release readiness — stability commitments on constitution, sink, agents, schema"
          }
        ],
        "state": "open",
        "locked": false,
        "assignees": [],
        "milestone": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/milestones/5",
          "html_url": "https://github.com/Luis85/agentic-workflow/milestone/5",
          "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/milestones/5/labels",
          "id": 15747808,
          "node_id": "MI_kwDOSNUxQM4A8Erg",
          "number": 5,
          "title": "v1.0",
          "description": "Roadmap milestone for v1.0 — see README §Roadmap and specs/version-1-0-plan/",
          "creator": {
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
          "open_issues": 1,
          "closed_issues": 0,
          "state": "open",
          "created_at": "2026-04-30T17:17:56Z",
          "updated_at": "2026-04-30T17:19:23Z",
          "due_on": null,
          "closed_at": null
        },
        "comments": 0,
        "created_at": "2026-04-30T17:19:22Z",
        "updated_at": "2026-05-05T18:48:37Z",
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
        "body": "**v1.0 — Release readiness checklist**\n\nFirst stable release. Signals that workflow definition, agents, skills, slash commands, sink layout, and release process are stable for adopters to depend on.\n\n## Hard prerequisites\n\n- [x] #88 v0.3 closed\n- [x] #89 v0.4 closed\n- [ ] #90 v0.5 closed (its release workflow publishes v1.0; v0.5.0 itself must ship via that workflow first)\n- [ ] #183 v0.5.1 closed (issue-breakdown track — adds new opt-in conductor before v1.0 freeze)\n- [ ] #91 v0.6 closed (productization, cross-tool adapters, golden path, hooks, agentic security)\n- [ ] #98 v0.7 closed (automation hardening — partially shipped pre-spec; close gaps)\n- [ ] #106 v0.8 closed (content-driven product page generator)\n- [ ] #145 v0.8.1 closed (product box) ⚠ ADR slot collision — see issue\n- [ ] #125 v0.9 closed (stakeholder sparring partner)\n\n## Stability commitments at v1.0\n\n- [ ] [`memory/constitution.md`](https://github.com/Luis85/agentic-workflow/blob/main/memory/constitution.md): bump `Version: 0.1` → `Version: 1.0`; freeze article numbering (subsequent changes need ADR)\n- [ ] [`docs/sink.md`](https://github.com/Luis85/agentic-workflow/blob/main/docs/sink.md): paths + ownership stable; moves between v1.0 and v2.0 require ADR\n- [ ] [`.claude/agents/`](https://github.com/Luis85/agentic-workflow/tree/main/.claude/agents): tool lists, slash commands, stage assignments stable; renames require ADR\n- [ ] Frontmatter schema stable across `workflow-state.md`, ADRs, glossary, project/portfolio/roadmap/quality artifacts; new required keys need ADR\n- [ ] [`docs/ears-notation.md`](https://github.com/Luis85/agentic-workflow/blob/main/docs/ears-notation.md) + [`docs/traceability.md`](https://github.com/Luis85/agentic-workflow/blob/main/docs/traceability.md) stable\n\n## Release mechanics\n\n- [ ] [`package.json`](https://github.com/Luis85/agentic-workflow/blob/main/package.json) version `0.5.0` → `1.0.0` (baseline corrected 2026-05-02 — `0.5.0` adopted in PR #160)\n- [ ] [`CHANGELOG.md`](https://github.com/Luis85/agentic-workflow/blob/main/CHANGELOG.md) curated with v1.0 section summarising v0.3 → v1.0 arc\n- [ ] No `proposed` ADRs blocking v1.0 (10 ADRs still `proposed` as of 2026-05-02 — many already shipped, triage needed; see follow-up issue):\n  - [ ] [ADR-0013](https://github.com/Luis85/agentic-workflow/blob/main/docs/adr/0013-add-obsidian-as-ui-layer.md) — review for promotion to `accepted`\n  - [ ] [ADR-0014](https://github.com/Luis85/agentic-workflow/blob/main/docs/adr/0014-shard-log-shaped-artifacts-for-bases.md) — promote (when first track shards) or supersede\n  - [ ] ADR-0010..0019 (excluding 0013/0014) — flip to `accepted` for already-shipped tracks\n- [ ] `npm run verify` green on `main` at the v1.0 candidate commit\n- [ ] Release dry-run via the v0.5 manual workflow against `v1.0.0-rc.1`\n- [x] `scripts/check-release-readiness.ts` exists (v0.5 deliverable, PR #158); needs to pass on v1.0 candidate commit\n- [ ] GitHub Release for `v1.0.0` published (not draft) with curated notes\n- [ ] (If decided in T-V05-002) GitHub Package for `v1.0.0` published\n\n## Documentation polish\n\n- [ ] [`README.md`](https://github.com/Luis85/agentic-workflow/blob/main/README.md) §Roadmap shows v0.3 / v0.4 / v0.5 / v0.5.1 / v0.6 / v0.7 / v0.8 / v0.8.1 / v0.9 / v1.0 status (currently stops at v0.9; missing v0.5.1, v0.8.1, v1.0, v2.0 rows)\n- [ ] README version badge bumped from `v0.2` (currently shows v0.2 while `package.json` is `0.5.0` — see version-drift bug issue)\n- [ ] [`docs/specorator.md`](https://github.com/Luis85/agentic-workflow/blob/main/docs/specorator.md) reflects final v1.0 stage / track shape\n- [ ] [`docs/glossary/`](https://github.com/Luis85/agentic-workflow/tree/main/docs/glossary) covers every term used in README + `specorator.md`\n- [ ] All [`templates/*-template.md`](https://github.com/Luis85/agentic-workflow/tree/main/templates) reflect v1.0 frontmatter schema\n- [ ] [`sites/index.html`](https://github.com/Luis85/agentic-workflow/blob/main/sites/index.html) reflects v1.0 messaging\n- [ ] Public distribution docs (v0.5 deliverable) describe how to install / vendor v1.0\n\n## Out of scope (deferred to v1.x or v2.0)\n\n- Custom Obsidian plugin (phase 2 of ADR-0013)\n- Track shards not already implemented under ADR-0014\n- New tracks beyond those defined at v1.0 freeze (note: 12+ tracks now — Discovery, Stock-taking, Sales, Project, Roadmap, Portfolio, Quality, Project Scaffolding, Specorator Improvement, Issue Breakdown, Design — plus Lifecycle. Track-count freeze ADR pending — see follow-up issue.)\n\n## Done when\n\n- [ ] All boxes above ticked\n- [ ] `v1.0.0` git tag + published GitHub Release exist\n- [ ] README §Roadmap shows v1.0 → \"Done\" with link to GitHub Release\n- [ ] v1.0 retrospective filed\n",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/92/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/92/timeline",
        "performed_via_github_app": null,
        "state_reason": null,
        "pinned_comment": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25094319258,
      "node_id": "LE_lADOSNUxQM8AAAABA-Amwc8AAAAF17zsmg",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25094319258",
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
      "created_at": "2026-05-02T13:41:25Z",
      "label": {
        "name": "P2",
        "color": "d93f0b"
      },
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/92",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/92/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/92/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/92/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/issues/92",
        "id": 4359988929,
        "node_id": "I_kwDOSNUxQM8AAAABA-AmwQ",
        "number": 92,
        "title": "v1.0 — Release readiness checklist",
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
            "id": 10832181916,
            "node_id": "LA_kwDOSNUxQM8AAAAChaX6nA",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap",
            "name": "roadmap",
            "color": "5319e7",
            "default": false,
            "description": "Roadmap epic / version-tracking issue"
          },
          {
            "id": 10832182013,
            "node_id": "LA_kwDOSNUxQM8AAAAChaX6_Q",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/release",
            "name": "release",
            "color": "b60205",
            "default": false,
            "description": "Release readiness / publication tracking"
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
            "id": 10872208377,
            "node_id": "LA_kwDOSNUxQM8AAAACiAi7-Q",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap:v1-stable",
            "name": "roadmap:v1-stable",
            "color": "22d3ee",
            "default": false,
            "description": "v1.0 release readiness — stability commitments on constitution, sink, agents, schema"
          }
        ],
        "state": "open",
        "locked": false,
        "assignees": [],
        "milestone": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/milestones/5",
          "html_url": "https://github.com/Luis85/agentic-workflow/milestone/5",
          "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/milestones/5/labels",
          "id": 15747808,
          "node_id": "MI_kwDOSNUxQM4A8Erg",
          "number": 5,
          "title": "v1.0",
          "description": "Roadmap milestone for v1.0 — see README §Roadmap and specs/version-1-0-plan/",
          "creator": {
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
          "open_issues": 1,
          "closed_issues": 0,
          "state": "open",
          "created_at": "2026-04-30T17:17:56Z",
          "updated_at": "2026-04-30T17:19:23Z",
          "due_on": null,
          "closed_at": null
        },
        "comments": 0,
        "created_at": "2026-04-30T17:19:22Z",
        "updated_at": "2026-05-05T18:48:37Z",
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
        "body": "**v1.0 — Release readiness checklist**\n\nFirst stable release. Signals that workflow definition, agents, skills, slash commands, sink layout, and release process are stable for adopters to depend on.\n\n## Hard prerequisites\n\n- [x] #88 v0.3 closed\n- [x] #89 v0.4 closed\n- [ ] #90 v0.5 closed (its release workflow publishes v1.0; v0.5.0 itself must ship via that workflow first)\n- [ ] #183 v0.5.1 closed (issue-breakdown track — adds new opt-in conductor before v1.0 freeze)\n- [ ] #91 v0.6 closed (productization, cross-tool adapters, golden path, hooks, agentic security)\n- [ ] #98 v0.7 closed (automation hardening — partially shipped pre-spec; close gaps)\n- [ ] #106 v0.8 closed (content-driven product page generator)\n- [ ] #145 v0.8.1 closed (product box) ⚠ ADR slot collision — see issue\n- [ ] #125 v0.9 closed (stakeholder sparring partner)\n\n## Stability commitments at v1.0\n\n- [ ] [`memory/constitution.md`](https://github.com/Luis85/agentic-workflow/blob/main/memory/constitution.md): bump `Version: 0.1` → `Version: 1.0`; freeze article numbering (subsequent changes need ADR)\n- [ ] [`docs/sink.md`](https://github.com/Luis85/agentic-workflow/blob/main/docs/sink.md): paths + ownership stable; moves between v1.0 and v2.0 require ADR\n- [ ] [`.claude/agents/`](https://github.com/Luis85/agentic-workflow/tree/main/.claude/agents): tool lists, slash commands, stage assignments stable; renames require ADR\n- [ ] Frontmatter schema stable across `workflow-state.md`, ADRs, glossary, project/portfolio/roadmap/quality artifacts; new required keys need ADR\n- [ ] [`docs/ears-notation.md`](https://github.com/Luis85/agentic-workflow/blob/main/docs/ears-notation.md) + [`docs/traceability.md`](https://github.com/Luis85/agentic-workflow/blob/main/docs/traceability.md) stable\n\n## Release mechanics\n\n- [ ] [`package.json`](https://github.com/Luis85/agentic-workflow/blob/main/package.json) version `0.5.0` → `1.0.0` (baseline corrected 2026-05-02 — `0.5.0` adopted in PR #160)\n- [ ] [`CHANGELOG.md`](https://github.com/Luis85/agentic-workflow/blob/main/CHANGELOG.md) curated with v1.0 section summarising v0.3 → v1.0 arc\n- [ ] No `proposed` ADRs blocking v1.0 (10 ADRs still `proposed` as of 2026-05-02 — many already shipped, triage needed; see follow-up issue):\n  - [ ] [ADR-0013](https://github.com/Luis85/agentic-workflow/blob/main/docs/adr/0013-add-obsidian-as-ui-layer.md) — review for promotion to `accepted`\n  - [ ] [ADR-0014](https://github.com/Luis85/agentic-workflow/blob/main/docs/adr/0014-shard-log-shaped-artifacts-for-bases.md) — promote (when first track shards) or supersede\n  - [ ] ADR-0010..0019 (excluding 0013/0014) — flip to `accepted` for already-shipped tracks\n- [ ] `npm run verify` green on `main` at the v1.0 candidate commit\n- [ ] Release dry-run via the v0.5 manual workflow against `v1.0.0-rc.1`\n- [x] `scripts/check-release-readiness.ts` exists (v0.5 deliverable, PR #158); needs to pass on v1.0 candidate commit\n- [ ] GitHub Release for `v1.0.0` published (not draft) with curated notes\n- [ ] (If decided in T-V05-002) GitHub Package for `v1.0.0` published\n\n## Documentation polish\n\n- [ ] [`README.md`](https://github.com/Luis85/agentic-workflow/blob/main/README.md) §Roadmap shows v0.3 / v0.4 / v0.5 / v0.5.1 / v0.6 / v0.7 / v0.8 / v0.8.1 / v0.9 / v1.0 status (currently stops at v0.9; missing v0.5.1, v0.8.1, v1.0, v2.0 rows)\n- [ ] README version badge bumped from `v0.2` (currently shows v0.2 while `package.json` is `0.5.0` — see version-drift bug issue)\n- [ ] [`docs/specorator.md`](https://github.com/Luis85/agentic-workflow/blob/main/docs/specorator.md) reflects final v1.0 stage / track shape\n- [ ] [`docs/glossary/`](https://github.com/Luis85/agentic-workflow/tree/main/docs/glossary) covers every term used in README + `specorator.md`\n- [ ] All [`templates/*-template.md`](https://github.com/Luis85/agentic-workflow/tree/main/templates) reflect v1.0 frontmatter schema\n- [ ] [`sites/index.html`](https://github.com/Luis85/agentic-workflow/blob/main/sites/index.html) reflects v1.0 messaging\n- [ ] Public distribution docs (v0.5 deliverable) describe how to install / vendor v1.0\n\n## Out of scope (deferred to v1.x or v2.0)\n\n- Custom Obsidian plugin (phase 2 of ADR-0013)\n- Track shards not already implemented under ADR-0014\n- New tracks beyond those defined at v1.0 freeze (note: 12+ tracks now — Discovery, Stock-taking, Sales, Project, Roadmap, Portfolio, Quality, Project Scaffolding, Specorator Improvement, Issue Breakdown, Design — plus Lifecycle. Track-count freeze ADR pending — see follow-up issue.)\n\n## Done when\n\n- [ ] All boxes above ticked\n- [ ] `v1.0.0` git tag + published GitHub Release exist\n- [ ] README §Roadmap shows v1.0 → \"Done\" with link to GitHub Release\n- [ ] v1.0 retrospective filed\n",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/92/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/92/timeline",
        "performed_via_github_app": null,
        "state_reason": null,
        "pinned_comment": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25044594077,
      "node_id": "LE_lADOSNUxQM8AAAABA-Amwc8AAAAF1MYtnQ",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25044594077",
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
      "created_at": "2026-04-30T17:19:25Z",
      "label": {
        "name": "release",
        "color": "b60205"
      },
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/92",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/92/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/92/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/92/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/issues/92",
        "id": 4359988929,
        "node_id": "I_kwDOSNUxQM8AAAABA-AmwQ",
        "number": 92,
        "title": "v1.0 — Release readiness checklist",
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
            "id": 10832181916,
            "node_id": "LA_kwDOSNUxQM8AAAAChaX6nA",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap",
            "name": "roadmap",
            "color": "5319e7",
            "default": false,
            "description": "Roadmap epic / version-tracking issue"
          },
          {
            "id": 10832182013,
            "node_id": "LA_kwDOSNUxQM8AAAAChaX6_Q",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/release",
            "name": "release",
            "color": "b60205",
            "default": false,
            "description": "Release readiness / publication tracking"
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
            "id": 10872208377,
            "node_id": "LA_kwDOSNUxQM8AAAACiAi7-Q",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap:v1-stable",
            "name": "roadmap:v1-stable",
            "color": "22d3ee",
            "default": false,
            "description": "v1.0 release readiness — stability commitments on constitution, sink, agents, schema"
          }
        ],
        "state": "open",
        "locked": false,
        "assignees": [],
        "milestone": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/milestones/5",
          "html_url": "https://github.com/Luis85/agentic-workflow/milestone/5",
          "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/milestones/5/labels",
          "id": 15747808,
          "node_id": "MI_kwDOSNUxQM4A8Erg",
          "number": 5,
          "title": "v1.0",
          "description": "Roadmap milestone for v1.0 — see README §Roadmap and specs/version-1-0-plan/",
          "creator": {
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
          "open_issues": 1,
          "closed_issues": 0,
          "state": "open",
          "created_at": "2026-04-30T17:17:56Z",
          "updated_at": "2026-04-30T17:19:23Z",
          "due_on": null,
          "closed_at": null
        },
        "comments": 0,
        "created_at": "2026-04-30T17:19:22Z",
        "updated_at": "2026-05-05T18:48:37Z",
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
        "body": "**v1.0 — Release readiness checklist**\n\nFirst stable release. Signals that workflow definition, agents, skills, slash commands, sink layout, and release process are stable for adopters to depend on.\n\n## Hard prerequisites\n\n- [x] #88 v0.3 closed\n- [x] #89 v0.4 closed\n- [ ] #90 v0.5 closed (its release workflow publishes v1.0; v0.5.0 itself must ship via that workflow first)\n- [ ] #183 v0.5.1 closed (issue-breakdown track — adds new opt-in conductor before v1.0 freeze)\n- [ ] #91 v0.6 closed (productization, cross-tool adapters, golden path, hooks, agentic security)\n- [ ] #98 v0.7 closed (automation hardening — partially shipped pre-spec; close gaps)\n- [ ] #106 v0.8 closed (content-driven product page generator)\n- [ ] #145 v0.8.1 closed (product box) ⚠ ADR slot collision — see issue\n- [ ] #125 v0.9 closed (stakeholder sparring partner)\n\n## Stability commitments at v1.0\n\n- [ ] [`memory/constitution.md`](https://github.com/Luis85/agentic-workflow/blob/main/memory/constitution.md): bump `Version: 0.1` → `Version: 1.0`; freeze article numbering (subsequent changes need ADR)\n- [ ] [`docs/sink.md`](https://github.com/Luis85/agentic-workflow/blob/main/docs/sink.md): paths + ownership stable; moves between v1.0 and v2.0 require ADR\n- [ ] [`.claude/agents/`](https://github.com/Luis85/agentic-workflow/tree/main/.claude/agents): tool lists, slash commands, stage assignments stable; renames require ADR\n- [ ] Frontmatter schema stable across `workflow-state.md`, ADRs, glossary, project/portfolio/roadmap/quality artifacts; new required keys need ADR\n- [ ] [`docs/ears-notation.md`](https://github.com/Luis85/agentic-workflow/blob/main/docs/ears-notation.md) + [`docs/traceability.md`](https://github.com/Luis85/agentic-workflow/blob/main/docs/traceability.md) stable\n\n## Release mechanics\n\n- [ ] [`package.json`](https://github.com/Luis85/agentic-workflow/blob/main/package.json) version `0.5.0` → `1.0.0` (baseline corrected 2026-05-02 — `0.5.0` adopted in PR #160)\n- [ ] [`CHANGELOG.md`](https://github.com/Luis85/agentic-workflow/blob/main/CHANGELOG.md) curated with v1.0 section summarising v0.3 → v1.0 arc\n- [ ] No `proposed` ADRs blocking v1.0 (10 ADRs still `proposed` as of 2026-05-02 — many already shipped, triage needed; see follow-up issue):\n  - [ ] [ADR-0013](https://github.com/Luis85/agentic-workflow/blob/main/docs/adr/0013-add-obsidian-as-ui-layer.md) — review for promotion to `accepted`\n  - [ ] [ADR-0014](https://github.com/Luis85/agentic-workflow/blob/main/docs/adr/0014-shard-log-shaped-artifacts-for-bases.md) — promote (when first track shards) or supersede\n  - [ ] ADR-0010..0019 (excluding 0013/0014) — flip to `accepted` for already-shipped tracks\n- [ ] `npm run verify` green on `main` at the v1.0 candidate commit\n- [ ] Release dry-run via the v0.5 manual workflow against `v1.0.0-rc.1`\n- [x] `scripts/check-release-readiness.ts` exists (v0.5 deliverable, PR #158); needs to pass on v1.0 candidate commit\n- [ ] GitHub Release for `v1.0.0` published (not draft) with curated notes\n- [ ] (If decided in T-V05-002) GitHub Package for `v1.0.0` published\n\n## Documentation polish\n\n- [ ] [`README.md`](https://github.com/Luis85/agentic-workflow/blob/main/README.md) §Roadmap shows v0.3 / v0.4 / v0.5 / v0.5.1 / v0.6 / v0.7 / v0.8 / v0.8.1 / v0.9 / v1.0 status (currently stops at v0.9; missing v0.5.1, v0.8.1, v1.0, v2.0 rows)\n- [ ] README version badge bumped from `v0.2` (currently shows v0.2 while `package.json` is `0.5.0` — see version-drift bug issue)\n- [ ] [`docs/specorator.md`](https://github.com/Luis85/agentic-workflow/blob/main/docs/specorator.md) reflects final v1.0 stage / track shape\n- [ ] [`docs/glossary/`](https://github.com/Luis85/agentic-workflow/tree/main/docs/glossary) covers every term used in README + `specorator.md`\n- [ ] All [`templates/*-template.md`](https://github.com/Luis85/agentic-workflow/tree/main/templates) reflect v1.0 frontmatter schema\n- [ ] [`sites/index.html`](https://github.com/Luis85/agentic-workflow/blob/main/sites/index.html) reflects v1.0 messaging\n- [ ] Public distribution docs (v0.5 deliverable) describe how to install / vendor v1.0\n\n## Out of scope (deferred to v1.x or v2.0)\n\n- Custom Obsidian plugin (phase 2 of ADR-0013)\n- Track shards not already implemented under ADR-0014\n- New tracks beyond those defined at v1.0 freeze (note: 12+ tracks now — Discovery, Stock-taking, Sales, Project, Roadmap, Portfolio, Quality, Project Scaffolding, Specorator Improvement, Issue Breakdown, Design — plus Lifecycle. Track-count freeze ADR pending — see follow-up issue.)\n\n## Done when\n\n- [ ] All boxes above ticked\n- [ ] `v1.0.0` git tag + published GitHub Release exist\n- [ ] README §Roadmap shows v1.0 → \"Done\" with link to GitHub Release\n- [ ] v1.0 retrospective filed\n",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/92/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/92/timeline",
        "performed_via_github_app": null,
        "state_reason": null,
        "pinned_comment": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25044593978,
      "node_id": "LE_lADOSNUxQM8AAAABA-Amwc8AAAAF1MYtOg",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25044593978",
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
      "created_at": "2026-04-30T17:19:25Z",
      "label": {
        "name": "roadmap",
        "color": "5319e7"
      },
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/92",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/92/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/92/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/92/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/issues/92",
        "id": 4359988929,
        "node_id": "I_kwDOSNUxQM8AAAABA-AmwQ",
        "number": 92,
        "title": "v1.0 — Release readiness checklist",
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
            "id": 10832181916,
            "node_id": "LA_kwDOSNUxQM8AAAAChaX6nA",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap",
            "name": "roadmap",
            "color": "5319e7",
            "default": false,
            "description": "Roadmap epic / version-tracking issue"
          },
          {
            "id": 10832182013,
            "node_id": "LA_kwDOSNUxQM8AAAAChaX6_Q",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/release",
            "name": "release",
            "color": "b60205",
            "default": false,
            "description": "Release readiness / publication tracking"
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
            "id": 10872208377,
            "node_id": "LA_kwDOSNUxQM8AAAACiAi7-Q",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap:v1-stable",
            "name": "roadmap:v1-stable",
            "color": "22d3ee",
            "default": false,
            "description": "v1.0 release readiness — stability commitments on constitution, sink, agents, schema"
          }
        ],
        "state": "open",
        "locked": false,
        "assignees": [],
        "milestone": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/milestones/5",
          "html_url": "https://github.com/Luis85/agentic-workflow/milestone/5",
          "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/milestones/5/labels",
          "id": 15747808,
          "node_id": "MI_kwDOSNUxQM4A8Erg",
          "number": 5,
          "title": "v1.0",
          "description": "Roadmap milestone for v1.0 — see README §Roadmap and specs/version-1-0-plan/",
          "creator": {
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
          "open_issues": 1,
          "closed_issues": 0,
          "state": "open",
          "created_at": "2026-04-30T17:17:56Z",
          "updated_at": "2026-04-30T17:19:23Z",
          "due_on": null,
          "closed_at": null
        },
        "comments": 0,
        "created_at": "2026-04-30T17:19:22Z",
        "updated_at": "2026-05-05T18:48:37Z",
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
        "body": "**v1.0 — Release readiness checklist**\n\nFirst stable release. Signals that workflow definition, agents, skills, slash commands, sink layout, and release process are stable for adopters to depend on.\n\n## Hard prerequisites\n\n- [x] #88 v0.3 closed\n- [x] #89 v0.4 closed\n- [ ] #90 v0.5 closed (its release workflow publishes v1.0; v0.5.0 itself must ship via that workflow first)\n- [ ] #183 v0.5.1 closed (issue-breakdown track — adds new opt-in conductor before v1.0 freeze)\n- [ ] #91 v0.6 closed (productization, cross-tool adapters, golden path, hooks, agentic security)\n- [ ] #98 v0.7 closed (automation hardening — partially shipped pre-spec; close gaps)\n- [ ] #106 v0.8 closed (content-driven product page generator)\n- [ ] #145 v0.8.1 closed (product box) ⚠ ADR slot collision — see issue\n- [ ] #125 v0.9 closed (stakeholder sparring partner)\n\n## Stability commitments at v1.0\n\n- [ ] [`memory/constitution.md`](https://github.com/Luis85/agentic-workflow/blob/main/memory/constitution.md): bump `Version: 0.1` → `Version: 1.0`; freeze article numbering (subsequent changes need ADR)\n- [ ] [`docs/sink.md`](https://github.com/Luis85/agentic-workflow/blob/main/docs/sink.md): paths + ownership stable; moves between v1.0 and v2.0 require ADR\n- [ ] [`.claude/agents/`](https://github.com/Luis85/agentic-workflow/tree/main/.claude/agents): tool lists, slash commands, stage assignments stable; renames require ADR\n- [ ] Frontmatter schema stable across `workflow-state.md`, ADRs, glossary, project/portfolio/roadmap/quality artifacts; new required keys need ADR\n- [ ] [`docs/ears-notation.md`](https://github.com/Luis85/agentic-workflow/blob/main/docs/ears-notation.md) + [`docs/traceability.md`](https://github.com/Luis85/agentic-workflow/blob/main/docs/traceability.md) stable\n\n## Release mechanics\n\n- [ ] [`package.json`](https://github.com/Luis85/agentic-workflow/blob/main/package.json) version `0.5.0` → `1.0.0` (baseline corrected 2026-05-02 — `0.5.0` adopted in PR #160)\n- [ ] [`CHANGELOG.md`](https://github.com/Luis85/agentic-workflow/blob/main/CHANGELOG.md) curated with v1.0 section summarising v0.3 → v1.0 arc\n- [ ] No `proposed` ADRs blocking v1.0 (10 ADRs still `proposed` as of 2026-05-02 — many already shipped, triage needed; see follow-up issue):\n  - [ ] [ADR-0013](https://github.com/Luis85/agentic-workflow/blob/main/docs/adr/0013-add-obsidian-as-ui-layer.md) — review for promotion to `accepted`\n  - [ ] [ADR-0014](https://github.com/Luis85/agentic-workflow/blob/main/docs/adr/0014-shard-log-shaped-artifacts-for-bases.md) — promote (when first track shards) or supersede\n  - [ ] ADR-0010..0019 (excluding 0013/0014) — flip to `accepted` for already-shipped tracks\n- [ ] `npm run verify` green on `main` at the v1.0 candidate commit\n- [ ] Release dry-run via the v0.5 manual workflow against `v1.0.0-rc.1`\n- [x] `scripts/check-release-readiness.ts` exists (v0.5 deliverable, PR #158); needs to pass on v1.0 candidate commit\n- [ ] GitHub Release for `v1.0.0` published (not draft) with curated notes\n- [ ] (If decided in T-V05-002) GitHub Package for `v1.0.0` published\n\n## Documentation polish\n\n- [ ] [`README.md`](https://github.com/Luis85/agentic-workflow/blob/main/README.md) §Roadmap shows v0.3 / v0.4 / v0.5 / v0.5.1 / v0.6 / v0.7 / v0.8 / v0.8.1 / v0.9 / v1.0 status (currently stops at v0.9; missing v0.5.1, v0.8.1, v1.0, v2.0 rows)\n- [ ] README version badge bumped from `v0.2` (currently shows v0.2 while `package.json` is `0.5.0` — see version-drift bug issue)\n- [ ] [`docs/specorator.md`](https://github.com/Luis85/agentic-workflow/blob/main/docs/specorator.md) reflects final v1.0 stage / track shape\n- [ ] [`docs/glossary/`](https://github.com/Luis85/agentic-workflow/tree/main/docs/glossary) covers every term used in README + `specorator.md`\n- [ ] All [`templates/*-template.md`](https://github.com/Luis85/agentic-workflow/tree/main/templates) reflect v1.0 frontmatter schema\n- [ ] [`sites/index.html`](https://github.com/Luis85/agentic-workflow/blob/main/sites/index.html) reflects v1.0 messaging\n- [ ] Public distribution docs (v0.5 deliverable) describe how to install / vendor v1.0\n\n## Out of scope (deferred to v1.x or v2.0)\n\n- Custom Obsidian plugin (phase 2 of ADR-0013)\n- Track shards not already implemented under ADR-0014\n- New tracks beyond those defined at v1.0 freeze (note: 12+ tracks now — Discovery, Stock-taking, Sales, Project, Roadmap, Portfolio, Quality, Project Scaffolding, Specorator Improvement, Issue Breakdown, Design — plus Lifecycle. Track-count freeze ADR pending — see follow-up issue.)\n\n## Done when\n\n- [ ] All boxes above ticked\n- [ ] `v1.0.0` git tag + published GitHub Release exist\n- [ ] README §Roadmap shows v1.0 → \"Done\" with link to GitHub Release\n- [ ] v1.0 retrospective filed\n",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/92/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/92/timeline",
        "performed_via_github_app": null,
        "state_reason": null,
        "pinned_comment": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25044593001,
      "node_id": "MIE_lADOSNUxQM8AAAABA-Amwc8AAAAF1MYpaQ",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25044593001",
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
      "event": "milestoned",
      "commit_id": null,
      "commit_url": null,
      "created_at": "2026-04-30T17:19:23Z",
      "milestone": {
        "title": "v1.0"
      },
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/92",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/92/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/92/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/92/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/issues/92",
        "id": 4359988929,
        "node_id": "I_kwDOSNUxQM8AAAABA-AmwQ",
        "number": 92,
        "title": "v1.0 — Release readiness checklist",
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
            "id": 10832181916,
            "node_id": "LA_kwDOSNUxQM8AAAAChaX6nA",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap",
            "name": "roadmap",
            "color": "5319e7",
            "default": false,
            "description": "Roadmap epic / version-tracking issue"
          },
          {
            "id": 10832182013,
            "node_id": "LA_kwDOSNUxQM8AAAAChaX6_Q",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/release",
            "name": "release",
            "color": "b60205",
            "default": false,
            "description": "Release readiness / publication tracking"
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
            "id": 10872208377,
            "node_id": "LA_kwDOSNUxQM8AAAACiAi7-Q",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap:v1-stable",
            "name": "roadmap:v1-stable",
            "color": "22d3ee",
            "default": false,
            "description": "v1.0 release readiness — stability commitments on constitution, sink, agents, schema"
          }
        ],
        "state": "open",
        "locked": false,
        "assignees": [],
        "milestone": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/milestones/5",
          "html_url": "https://github.com/Luis85/agentic-workflow/milestone/5",
          "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/milestones/5/labels",
          "id": 15747808,
          "node_id": "MI_kwDOSNUxQM4A8Erg",
          "number": 5,
          "title": "v1.0",
          "description": "Roadmap milestone for v1.0 — see README §Roadmap and specs/version-1-0-plan/",
          "creator": {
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
          "open_issues": 1,
          "closed_issues": 0,
          "state": "open",
          "created_at": "2026-04-30T17:17:56Z",
          "updated_at": "2026-04-30T17:19:23Z",
          "due_on": null,
          "closed_at": null
        },
        "comments": 0,
        "created_at": "2026-04-30T17:19:22Z",
        "updated_at": "2026-05-05T18:48:37Z",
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
        "body": "**v1.0 — Release readiness checklist**\n\nFirst stable release. Signals that workflow definition, agents, skills, slash commands, sink layout, and release process are stable for adopters to depend on.\n\n## Hard prerequisites\n\n- [x] #88 v0.3 closed\n- [x] #89 v0.4 closed\n- [ ] #90 v0.5 closed (its release workflow publishes v1.0; v0.5.0 itself must ship via that workflow first)\n- [ ] #183 v0.5.1 closed (issue-breakdown track — adds new opt-in conductor before v1.0 freeze)\n- [ ] #91 v0.6 closed (productization, cross-tool adapters, golden path, hooks, agentic security)\n- [ ] #98 v0.7 closed (automation hardening — partially shipped pre-spec; close gaps)\n- [ ] #106 v0.8 closed (content-driven product page generator)\n- [ ] #145 v0.8.1 closed (product box) ⚠ ADR slot collision — see issue\n- [ ] #125 v0.9 closed (stakeholder sparring partner)\n\n## Stability commitments at v1.0\n\n- [ ] [`memory/constitution.md`](https://github.com/Luis85/agentic-workflow/blob/main/memory/constitution.md): bump `Version: 0.1` → `Version: 1.0`; freeze article numbering (subsequent changes need ADR)\n- [ ] [`docs/sink.md`](https://github.com/Luis85/agentic-workflow/blob/main/docs/sink.md): paths + ownership stable; moves between v1.0 and v2.0 require ADR\n- [ ] [`.claude/agents/`](https://github.com/Luis85/agentic-workflow/tree/main/.claude/agents): tool lists, slash commands, stage assignments stable; renames require ADR\n- [ ] Frontmatter schema stable across `workflow-state.md`, ADRs, glossary, project/portfolio/roadmap/quality artifacts; new required keys need ADR\n- [ ] [`docs/ears-notation.md`](https://github.com/Luis85/agentic-workflow/blob/main/docs/ears-notation.md) + [`docs/traceability.md`](https://github.com/Luis85/agentic-workflow/blob/main/docs/traceability.md) stable\n\n## Release mechanics\n\n- [ ] [`package.json`](https://github.com/Luis85/agentic-workflow/blob/main/package.json) version `0.5.0` → `1.0.0` (baseline corrected 2026-05-02 — `0.5.0` adopted in PR #160)\n- [ ] [`CHANGELOG.md`](https://github.com/Luis85/agentic-workflow/blob/main/CHANGELOG.md) curated with v1.0 section summarising v0.3 → v1.0 arc\n- [ ] No `proposed` ADRs blocking v1.0 (10 ADRs still `proposed` as of 2026-05-02 — many already shipped, triage needed; see follow-up issue):\n  - [ ] [ADR-0013](https://github.com/Luis85/agentic-workflow/blob/main/docs/adr/0013-add-obsidian-as-ui-layer.md) — review for promotion to `accepted`\n  - [ ] [ADR-0014](https://github.com/Luis85/agentic-workflow/blob/main/docs/adr/0014-shard-log-shaped-artifacts-for-bases.md) — promote (when first track shards) or supersede\n  - [ ] ADR-0010..0019 (excluding 0013/0014) — flip to `accepted` for already-shipped tracks\n- [ ] `npm run verify` green on `main` at the v1.0 candidate commit\n- [ ] Release dry-run via the v0.5 manual workflow against `v1.0.0-rc.1`\n- [x] `scripts/check-release-readiness.ts` exists (v0.5 deliverable, PR #158); needs to pass on v1.0 candidate commit\n- [ ] GitHub Release for `v1.0.0` published (not draft) with curated notes\n- [ ] (If decided in T-V05-002) GitHub Package for `v1.0.0` published\n\n## Documentation polish\n\n- [ ] [`README.md`](https://github.com/Luis85/agentic-workflow/blob/main/README.md) §Roadmap shows v0.3 / v0.4 / v0.5 / v0.5.1 / v0.6 / v0.7 / v0.8 / v0.8.1 / v0.9 / v1.0 status (currently stops at v0.9; missing v0.5.1, v0.8.1, v1.0, v2.0 rows)\n- [ ] README version badge bumped from `v0.2` (currently shows v0.2 while `package.json` is `0.5.0` — see version-drift bug issue)\n- [ ] [`docs/specorator.md`](https://github.com/Luis85/agentic-workflow/blob/main/docs/specorator.md) reflects final v1.0 stage / track shape\n- [ ] [`docs/glossary/`](https://github.com/Luis85/agentic-workflow/tree/main/docs/glossary) covers every term used in README + `specorator.md`\n- [ ] All [`templates/*-template.md`](https://github.com/Luis85/agentic-workflow/tree/main/templates) reflect v1.0 frontmatter schema\n- [ ] [`sites/index.html`](https://github.com/Luis85/agentic-workflow/blob/main/sites/index.html) reflects v1.0 messaging\n- [ ] Public distribution docs (v0.5 deliverable) describe how to install / vendor v1.0\n\n## Out of scope (deferred to v1.x or v2.0)\n\n- Custom Obsidian plugin (phase 2 of ADR-0013)\n- Track shards not already implemented under ADR-0014\n- New tracks beyond those defined at v1.0 freeze (note: 12+ tracks now — Discovery, Stock-taking, Sales, Project, Roadmap, Portfolio, Quality, Project Scaffolding, Specorator Improvement, Issue Breakdown, Design — plus Lifecycle. Track-count freeze ADR pending — see follow-up issue.)\n\n## Done when\n\n- [ ] All boxes above ticked\n- [ ] `v1.0.0` git tag + published GitHub Release exist\n- [ ] README §Roadmap shows v1.0 → \"Done\" with link to GitHub Release\n- [ ] v1.0 retrospective filed\n",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/92/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/92/timeline",
        "performed_via_github_app": null,
        "state_reason": null,
        "pinned_comment": null
      },
      "performed_via_github_app": null
    }
  ]
}
```

</details>
