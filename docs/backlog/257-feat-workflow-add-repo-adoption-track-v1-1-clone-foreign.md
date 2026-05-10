---
number: 257
kind: issue
type: issue
type_locked: false
title: "feat(workflow): add Repo Adoption Track (v1.1) - clone foreign repo, install scaffold, PR back"
aliases:
  - "feat(workflow): add Repo Adoption Track (v1.1) - clone foreign repo, install scaffold, PR back"
state: closed
state_reason: completed
url: https://github.com/Luis85/agentic-workflow/issues/257
author: Luis85
labels:
  - enhancement
  - roadmap
  - roadmap:standalone-positioning
milestone: null
assignees: []
created_at: 2026-05-03T11:49:22Z
updated_at: 2026-05-05T18:49:41Z
closed_at: 2026-05-03T16:40:00Z
comments_count: 4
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
  - roadmap
  - roadmap:standalone-positioning
  - kind/issue
  - type/issue
  - status/cancelled
---

# feat(workflow): add Repo Adoption Track (v1.1) - clone foreign repo, install scaffold, PR back

Source: https://github.com/Luis85/agentic-workflow/issues/257

## Body

## Summary

Add a new opt-in workflow track that automates the mechanical install of the agentic-workflow template into an existing foreign git repository, ending with a PR back to origin.

## Why

The template currently supports four adoption scenarios (Discovery, Stock-taking, Project Scaffolding, direct entry) but none address the common case: *team owns an existing git repo, wants to bring it under this template, end-to-end, without doing the install by hand*. Today this is manual file copy + hand-written steering + hope the verify gate passes.

## Scope

Four-phase pipeline gated at every boundary:

1. **Review** - clone foreign repo into ``adoptions/<slug>/repo/``, scan signals (lang, build tool, CI, docs)
2. **Parity** - diff against expected scaffold per preset manifest, report gaps + conflicts
3. **Enrich** - generate missing files into the working tree using preset (``template-only`` / ``steering-default`` (default) / ``steering+baseline``)
4. **Push** - branch, commit, ``git push`` + ``gh pr create`` upstream; ``git format-patch`` fallback if no write access

Three enforcement scripts: parity validator, idempotency check, manifest module. New ``repo-adopter`` agent (read-only writes), conductor skill ``adopt-cycle`` orchestrating gates.

## Locked decisions

See design spec, section 2 (Q1-Q10): parallel-track placement; ``adoptions/<slug>/`` folder; one-shot lifecycle + retained state for manual refresh; configurable preset; direct push primary, patch fallback; gate per phase; skip+report on conflicts; URL or local path as source.

## Constitution / taxonomy impact

- ADR-0026 froze v1.0 taxonomy at 12 tracks. This adds a 13th at v1.1 via amending **ADR-0027** (to be filed in a predecessor PR).
- Track lives parallel to Stock-taking and Project Scaffolding; does not modify them.

## Artifacts

- Design spec: ``docs/superpowers/specs/2026-05-03-repo-adoption-track-design.md`` *(currently superpowers-shape; migrating to ``specs/repo-adoption-track/`` under Specorator Improvement Track per #ISSUE-XXX)*
- Plan draft: ``docs/superpowers/plans/2026-05-03-repo-adoption-track.md`` *(Chunk 1 only; subsequent chunks deferred until workflow migration complete)*

## Acceptance

- ``specs/repo-adoption-track/`` holds idea/research/requirements/design/spec/tasks/traceability per Specorator
- ADR-0027 merged
- Conductor skill, agent, three scripts, and fixtures shipped
- ``npm run verify`` green
- One end-to-end manual adoption against a real repo passes the test plan in design spec section 8.6

## Tracks / labels

workflow, enhancement, v1.1, area:workflow-tracks, P2

## Comments

### Comment 4366104596

- Author: Luis85
- Created: 2026-05-03T11:53:08Z
- Updated: 2026-05-03T11:53:08Z
- URL: https://github.com/Luis85/agentic-workflow/issues/257#issuecomment-4366104596

**ADR number bumped from 0027 to 0028** — ADR-0027 was claimed by [#256 (Shape B branching adoption)](https://github.com/Luis85/agentic-workflow/pull/256) merged ahead of this work. Future references in spec, plan, and tracking should read `ADR-0028 — Add the Repo Adoption Track as a v1.1 opt-in workflow`. Working branch is `feat/repo-adoption-track` cut from `main` (Shape B is currently in spec stage, not yet operational, so `main` remains the integration branch for this work).

### Comment 4366113741

- Author: Luis85
- Created: 2026-05-03T11:58:23Z
- Updated: 2026-05-03T11:58:23Z
- URL: https://github.com/Luis85/agentic-workflow/issues/257#issuecomment-4366113741

**Stage 1 (Idea) complete** — `specs/repo-adoption-track/idea.md` produced under `feat/repo-adoption-track`. 10 open questions seeded for Stage 2 research. Three carried clarifications: ADR sequencing, CI port-over scope, language-renderer breadth.

**ADR number bumped again: 0030** (0028 + 0029 are reserved by uncommitted parallel work in `specs/multi-framework-adapters/`).

### Comment 4366142374

- Author: Luis85
- Created: 2026-05-03T12:14:15Z
- Updated: 2026-05-03T12:14:15Z
- URL: https://github.com/Luis85/agentic-workflow/issues/257#issuecomment-4366142374

**Stage 2 (Research) complete.** `specs/repo-adoption-track/research.md` produced under `feat/repo-adoption-track`.

- 10 open questions answered, 4 alternatives compared (A agent-orchestrated, B pure-CLI, C multi-PR, D GitHub-template+script). **Recommended: A.**
- All three CLAR-ADOPT-NNN clarifications resolved.
- 6 risks logged (RISK-001 wrong-remote push, RISK-002 .adopted marker collision, RISK-003 license incompat, RISK-004 CI conflict, RISK-005 ADR number race, RISK-006 branch-state silent switch).
- ADR sequencing finding: sister-track precedent is bundled (PRs #16/#40/#167/#184) but **ADR-0030 supersedes ADR-0026's freeze decision** → dedicated predecessor PR is warranted (more conservative than precedent; justified because rejection blocks all downstream work).
- Stage 3 inputs surfaced: agent tool-list scope (architect), opt-in verify.yml mechanics (pm), patch-file fallback (pm/architect), working-tree path correction (idea.md mentions `.worktrees/adopt-<slug>/`; research recommends `adoptions/<slug>/repo/` per superpowers spec — pm to lock).
- Note: superpowers spec at `docs/superpowers/specs/...-design.md` is on `docs/repo-adoption-track-design` branch, not on `feat/repo-adoption-track`. Analyst worked from this issue + #258 directly. Cherry-picking the superpowers spec into feat would help future stages — flagged but not done.

Next: `/spec:requirements` (pm writes EARS-formatted PRD with REQ-ADOPT-NNN IDs).

### Comment 4366167827

- Author: Luis85
- Created: 2026-05-03T12:27:58Z
- Updated: 2026-05-03T12:27:58Z
- URL: https://github.com/Luis85/agentic-workflow/issues/257#issuecomment-4366167827

**Stage 3 (Requirements) complete.** `specs/repo-adoption-track/requirements.md` produced. PRD-ADOPT-001 status: draft.

| Counts | |
|---|---|
| Functional requirements | 31 (REQ-ADOPT-001..031) |
| Must / should priority | 30 / 1 |
| Non-functional requirements | 14 (NFR-ADOPT-001..014) |
| EARS distribution | Ubiq 18 / Event 4 / Unwanted 8 / Optional 1 / State 0 |

**8 new clarifications surfaced (CLAR-ADOPT-004..011):**
- 004 — idempotency marker collision check *(architect; does not block Stage 4)*
- 005 — agent tool-list enforcement *(architect; **blocks Stage 5**)*
- 006 — preset manifest format *(architect; **blocks Stage 5**)*
- 007 — Windows MAX_PATH slug bound *(architect/dev; does not block Stage 4)*
- 008 — patch-file fallback spec *(pm/architect; **blocks Stage 5**)*
- 009 — adoption branch name + collision *(architect; **blocks Stage 5**)*
- 010 — PR body template location *(architect; does not block Stage 4)*
- 011 — ADR-0030 slot confirmation *(pm/human maintainer; blocks predecessor PR)*

**Key corrections from idea.md carried into requirements:**
- Working tree: `adoptions/<slug>/repo/` (not `.worktrees/adopt-<slug>/`).
- Idempotency marker: `.specorator-version` (PM choice; architect to validate).

**PM recommends `/spec:clarify` before `/spec:design`.** None block Stage 4 outright but architect benefits from resolving all 8 first.

## Issue Events

```json
[
  {
    "id": 25189849693,
    "node_id": "LE_lADOSNUxQM8AAAABBJK9G88AAAAF3W6aXQ",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25189849693",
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
    "created_at": "2026-05-05T18:49:41Z",
    "label": {
      "name": "roadmap:standalone-positioning",
      "color": "22d3ee"
    },
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/257",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/257/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/257/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/257/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/issues/257",
      "id": 4371692827,
      "node_id": "I_kwDOSNUxQM8AAAABBJK9Gw",
      "number": 257,
      "title": "feat(workflow): add Repo Adoption Track (v1.1) - clone foreign repo, install scaffold, PR back",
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
          "id": 10832181916,
          "node_id": "LA_kwDOSNUxQM8AAAAChaX6nA",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap",
          "name": "roadmap",
          "color": "5319e7",
          "default": false,
          "description": "Roadmap epic / version-tracking issue"
        },
        {
          "id": 10872206730,
          "node_id": "LA_kwDOSNUxQM8AAAACiAi1ig",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap:standalone-positioning",
          "name": "roadmap:standalone-positioning",
          "color": "22d3ee",
          "default": false,
          "description": "Position Specorator as Obsidian-independent — adoption profiles, persona docs, README"
        }
      ],
      "state": "closed",
      "locked": false,
      "assignees": [],
      "milestone": null,
      "comments": 4,
      "created_at": "2026-05-03T11:49:22Z",
      "updated_at": "2026-05-05T18:49:41Z",
      "closed_at": "2026-05-03T16:40:00Z",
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
      "body": "## Summary\n\nAdd a new opt-in workflow track that automates the mechanical install of the agentic-workflow template into an existing foreign git repository, ending with a PR back to origin.\n\n## Why\n\nThe template currently supports four adoption scenarios (Discovery, Stock-taking, Project Scaffolding, direct entry) but none address the common case: *team owns an existing git repo, wants to bring it under this template, end-to-end, without doing the install by hand*. Today this is manual file copy + hand-written steering + hope the verify gate passes.\n\n## Scope\n\nFour-phase pipeline gated at every boundary:\n\n1. **Review** - clone foreign repo into ``adoptions/<slug>/repo/``, scan signals (lang, build tool, CI, docs)\n2. **Parity** - diff against expected scaffold per preset manifest, report gaps + conflicts\n3. **Enrich** - generate missing files into the working tree using preset (``template-only`` / ``steering-default`` (default) / ``steering+baseline``)\n4. **Push** - branch, commit, ``git push`` + ``gh pr create`` upstream; ``git format-patch`` fallback if no write access\n\nThree enforcement scripts: parity validator, idempotency check, manifest module. New ``repo-adopter`` agent (read-only writes), conductor skill ``adopt-cycle`` orchestrating gates.\n\n## Locked decisions\n\nSee design spec, section 2 (Q1-Q10): parallel-track placement; ``adoptions/<slug>/`` folder; one-shot lifecycle + retained state for manual refresh; configurable preset; direct push primary, patch fallback; gate per phase; skip+report on conflicts; URL or local path as source.\n\n## Constitution / taxonomy impact\n\n- ADR-0026 froze v1.0 taxonomy at 12 tracks. This adds a 13th at v1.1 via amending **ADR-0027** (to be filed in a predecessor PR).\n- Track lives parallel to Stock-taking and Project Scaffolding; does not modify them.\n\n## Artifacts\n\n- Design spec: ``docs/superpowers/specs/2026-05-03-repo-adoption-track-design.md`` *(currently superpowers-shape; migrating to ``specs/repo-adoption-track/`` under Specorator Improvement Track per #ISSUE-XXX)*\n- Plan draft: ``docs/superpowers/plans/2026-05-03-repo-adoption-track.md`` *(Chunk 1 only; subsequent chunks deferred until workflow migration complete)*\n\n## Acceptance\n\n- ``specs/repo-adoption-track/`` holds idea/research/requirements/design/spec/tasks/traceability per Specorator\n- ADR-0027 merged\n- Conductor skill, agent, three scripts, and fixtures shipped\n- ``npm run verify`` green\n- One end-to-end manual adoption against a real repo passes the test plan in design spec section 8.6\n\n## Tracks / labels\n\nworkflow, enhancement, v1.1, area:workflow-tracks, P2",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/257/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/257/timeline",
      "performed_via_github_app": null,
      "state_reason": "completed",
      "pinned_comment": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25109722415,
    "node_id": "CE_lADOSNUxQM8AAAABBJK9G88AAAAF2Kf1Lw",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25109722415",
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
    "created_at": "2026-05-03T16:40:00Z",
    "state_reason": null,
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/257",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/257/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/257/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/257/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/issues/257",
      "id": 4371692827,
      "node_id": "I_kwDOSNUxQM8AAAABBJK9Gw",
      "number": 257,
      "title": "feat(workflow): add Repo Adoption Track (v1.1) - clone foreign repo, install scaffold, PR back",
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
          "id": 10832181916,
          "node_id": "LA_kwDOSNUxQM8AAAAChaX6nA",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap",
          "name": "roadmap",
          "color": "5319e7",
          "default": false,
          "description": "Roadmap epic / version-tracking issue"
        },
        {
          "id": 10872206730,
          "node_id": "LA_kwDOSNUxQM8AAAACiAi1ig",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap:standalone-positioning",
          "name": "roadmap:standalone-positioning",
          "color": "22d3ee",
          "default": false,
          "description": "Position Specorator as Obsidian-independent — adoption profiles, persona docs, README"
        }
      ],
      "state": "closed",
      "locked": false,
      "assignees": [],
      "milestone": null,
      "comments": 4,
      "created_at": "2026-05-03T11:49:22Z",
      "updated_at": "2026-05-05T18:49:41Z",
      "closed_at": "2026-05-03T16:40:00Z",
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
      "body": "## Summary\n\nAdd a new opt-in workflow track that automates the mechanical install of the agentic-workflow template into an existing foreign git repository, ending with a PR back to origin.\n\n## Why\n\nThe template currently supports four adoption scenarios (Discovery, Stock-taking, Project Scaffolding, direct entry) but none address the common case: *team owns an existing git repo, wants to bring it under this template, end-to-end, without doing the install by hand*. Today this is manual file copy + hand-written steering + hope the verify gate passes.\n\n## Scope\n\nFour-phase pipeline gated at every boundary:\n\n1. **Review** - clone foreign repo into ``adoptions/<slug>/repo/``, scan signals (lang, build tool, CI, docs)\n2. **Parity** - diff against expected scaffold per preset manifest, report gaps + conflicts\n3. **Enrich** - generate missing files into the working tree using preset (``template-only`` / ``steering-default`` (default) / ``steering+baseline``)\n4. **Push** - branch, commit, ``git push`` + ``gh pr create`` upstream; ``git format-patch`` fallback if no write access\n\nThree enforcement scripts: parity validator, idempotency check, manifest module. New ``repo-adopter`` agent (read-only writes), conductor skill ``adopt-cycle`` orchestrating gates.\n\n## Locked decisions\n\nSee design spec, section 2 (Q1-Q10): parallel-track placement; ``adoptions/<slug>/`` folder; one-shot lifecycle + retained state for manual refresh; configurable preset; direct push primary, patch fallback; gate per phase; skip+report on conflicts; URL or local path as source.\n\n## Constitution / taxonomy impact\n\n- ADR-0026 froze v1.0 taxonomy at 12 tracks. This adds a 13th at v1.1 via amending **ADR-0027** (to be filed in a predecessor PR).\n- Track lives parallel to Stock-taking and Project Scaffolding; does not modify them.\n\n## Artifacts\n\n- Design spec: ``docs/superpowers/specs/2026-05-03-repo-adoption-track-design.md`` *(currently superpowers-shape; migrating to ``specs/repo-adoption-track/`` under Specorator Improvement Track per #ISSUE-XXX)*\n- Plan draft: ``docs/superpowers/plans/2026-05-03-repo-adoption-track.md`` *(Chunk 1 only; subsequent chunks deferred until workflow migration complete)*\n\n## Acceptance\n\n- ``specs/repo-adoption-track/`` holds idea/research/requirements/design/spec/tasks/traceability per Specorator\n- ADR-0027 merged\n- Conductor skill, agent, three scripts, and fixtures shipped\n- ``npm run verify`` green\n- One end-to-end manual adoption against a real repo passes the test plan in design spec section 8.6\n\n## Tracks / labels\n\nworkflow, enhancement, v1.1, area:workflow-tracks, P2",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/257/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/257/timeline",
      "performed_via_github_app": null,
      "state_reason": "completed",
      "pinned_comment": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25106510990,
    "node_id": "LE_lADOSNUxQM8AAAABBJK9G88AAAAF2Hb0jg",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25106510990",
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
    "created_at": "2026-05-03T11:49:23Z",
    "label": {
      "name": "roadmap",
      "color": "5319e7"
    },
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/257",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/257/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/257/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/257/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/issues/257",
      "id": 4371692827,
      "node_id": "I_kwDOSNUxQM8AAAABBJK9Gw",
      "number": 257,
      "title": "feat(workflow): add Repo Adoption Track (v1.1) - clone foreign repo, install scaffold, PR back",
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
          "id": 10832181916,
          "node_id": "LA_kwDOSNUxQM8AAAAChaX6nA",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap",
          "name": "roadmap",
          "color": "5319e7",
          "default": false,
          "description": "Roadmap epic / version-tracking issue"
        },
        {
          "id": 10872206730,
          "node_id": "LA_kwDOSNUxQM8AAAACiAi1ig",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap:standalone-positioning",
          "name": "roadmap:standalone-positioning",
          "color": "22d3ee",
          "default": false,
          "description": "Position Specorator as Obsidian-independent — adoption profiles, persona docs, README"
        }
      ],
      "state": "closed",
      "locked": false,
      "assignees": [],
      "milestone": null,
      "comments": 4,
      "created_at": "2026-05-03T11:49:22Z",
      "updated_at": "2026-05-05T18:49:41Z",
      "closed_at": "2026-05-03T16:40:00Z",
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
      "body": "## Summary\n\nAdd a new opt-in workflow track that automates the mechanical install of the agentic-workflow template into an existing foreign git repository, ending with a PR back to origin.\n\n## Why\n\nThe template currently supports four adoption scenarios (Discovery, Stock-taking, Project Scaffolding, direct entry) but none address the common case: *team owns an existing git repo, wants to bring it under this template, end-to-end, without doing the install by hand*. Today this is manual file copy + hand-written steering + hope the verify gate passes.\n\n## Scope\n\nFour-phase pipeline gated at every boundary:\n\n1. **Review** - clone foreign repo into ``adoptions/<slug>/repo/``, scan signals (lang, build tool, CI, docs)\n2. **Parity** - diff against expected scaffold per preset manifest, report gaps + conflicts\n3. **Enrich** - generate missing files into the working tree using preset (``template-only`` / ``steering-default`` (default) / ``steering+baseline``)\n4. **Push** - branch, commit, ``git push`` + ``gh pr create`` upstream; ``git format-patch`` fallback if no write access\n\nThree enforcement scripts: parity validator, idempotency check, manifest module. New ``repo-adopter`` agent (read-only writes), conductor skill ``adopt-cycle`` orchestrating gates.\n\n## Locked decisions\n\nSee design spec, section 2 (Q1-Q10): parallel-track placement; ``adoptions/<slug>/`` folder; one-shot lifecycle + retained state for manual refresh; configurable preset; direct push primary, patch fallback; gate per phase; skip+report on conflicts; URL or local path as source.\n\n## Constitution / taxonomy impact\n\n- ADR-0026 froze v1.0 taxonomy at 12 tracks. This adds a 13th at v1.1 via amending **ADR-0027** (to be filed in a predecessor PR).\n- Track lives parallel to Stock-taking and Project Scaffolding; does not modify them.\n\n## Artifacts\n\n- Design spec: ``docs/superpowers/specs/2026-05-03-repo-adoption-track-design.md`` *(currently superpowers-shape; migrating to ``specs/repo-adoption-track/`` under Specorator Improvement Track per #ISSUE-XXX)*\n- Plan draft: ``docs/superpowers/plans/2026-05-03-repo-adoption-track.md`` *(Chunk 1 only; subsequent chunks deferred until workflow migration complete)*\n\n## Acceptance\n\n- ``specs/repo-adoption-track/`` holds idea/research/requirements/design/spec/tasks/traceability per Specorator\n- ADR-0027 merged\n- Conductor skill, agent, three scripts, and fixtures shipped\n- ``npm run verify`` green\n- One end-to-end manual adoption against a real repo passes the test plan in design spec section 8.6\n\n## Tracks / labels\n\nworkflow, enhancement, v1.1, area:workflow-tracks, P2",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/257/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/257/timeline",
      "performed_via_github_app": null,
      "state_reason": "completed",
      "pinned_comment": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25106510968,
    "node_id": "LE_lADOSNUxQM8AAAABBJK9G88AAAAF2Hb0eA",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25106510968",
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
    "created_at": "2026-05-03T11:49:23Z",
    "label": {
      "name": "enhancement",
      "color": "a2eeef"
    },
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/257",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/257/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/257/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/257/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/issues/257",
      "id": 4371692827,
      "node_id": "I_kwDOSNUxQM8AAAABBJK9Gw",
      "number": 257,
      "title": "feat(workflow): add Repo Adoption Track (v1.1) - clone foreign repo, install scaffold, PR back",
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
          "id": 10832181916,
          "node_id": "LA_kwDOSNUxQM8AAAAChaX6nA",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap",
          "name": "roadmap",
          "color": "5319e7",
          "default": false,
          "description": "Roadmap epic / version-tracking issue"
        },
        {
          "id": 10872206730,
          "node_id": "LA_kwDOSNUxQM8AAAACiAi1ig",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap:standalone-positioning",
          "name": "roadmap:standalone-positioning",
          "color": "22d3ee",
          "default": false,
          "description": "Position Specorator as Obsidian-independent — adoption profiles, persona docs, README"
        }
      ],
      "state": "closed",
      "locked": false,
      "assignees": [],
      "milestone": null,
      "comments": 4,
      "created_at": "2026-05-03T11:49:22Z",
      "updated_at": "2026-05-05T18:49:41Z",
      "closed_at": "2026-05-03T16:40:00Z",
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
      "body": "## Summary\n\nAdd a new opt-in workflow track that automates the mechanical install of the agentic-workflow template into an existing foreign git repository, ending with a PR back to origin.\n\n## Why\n\nThe template currently supports four adoption scenarios (Discovery, Stock-taking, Project Scaffolding, direct entry) but none address the common case: *team owns an existing git repo, wants to bring it under this template, end-to-end, without doing the install by hand*. Today this is manual file copy + hand-written steering + hope the verify gate passes.\n\n## Scope\n\nFour-phase pipeline gated at every boundary:\n\n1. **Review** - clone foreign repo into ``adoptions/<slug>/repo/``, scan signals (lang, build tool, CI, docs)\n2. **Parity** - diff against expected scaffold per preset manifest, report gaps + conflicts\n3. **Enrich** - generate missing files into the working tree using preset (``template-only`` / ``steering-default`` (default) / ``steering+baseline``)\n4. **Push** - branch, commit, ``git push`` + ``gh pr create`` upstream; ``git format-patch`` fallback if no write access\n\nThree enforcement scripts: parity validator, idempotency check, manifest module. New ``repo-adopter`` agent (read-only writes), conductor skill ``adopt-cycle`` orchestrating gates.\n\n## Locked decisions\n\nSee design spec, section 2 (Q1-Q10): parallel-track placement; ``adoptions/<slug>/`` folder; one-shot lifecycle + retained state for manual refresh; configurable preset; direct push primary, patch fallback; gate per phase; skip+report on conflicts; URL or local path as source.\n\n## Constitution / taxonomy impact\n\n- ADR-0026 froze v1.0 taxonomy at 12 tracks. This adds a 13th at v1.1 via amending **ADR-0027** (to be filed in a predecessor PR).\n- Track lives parallel to Stock-taking and Project Scaffolding; does not modify them.\n\n## Artifacts\n\n- Design spec: ``docs/superpowers/specs/2026-05-03-repo-adoption-track-design.md`` *(currently superpowers-shape; migrating to ``specs/repo-adoption-track/`` under Specorator Improvement Track per #ISSUE-XXX)*\n- Plan draft: ``docs/superpowers/plans/2026-05-03-repo-adoption-track.md`` *(Chunk 1 only; subsequent chunks deferred until workflow migration complete)*\n\n## Acceptance\n\n- ``specs/repo-adoption-track/`` holds idea/research/requirements/design/spec/tasks/traceability per Specorator\n- ADR-0027 merged\n- Conductor skill, agent, three scripts, and fixtures shipped\n- ``npm run verify`` green\n- One end-to-end manual adoption against a real repo passes the test plan in design spec section 8.6\n\n## Tracks / labels\n\nworkflow, enhancement, v1.1, area:workflow-tracks, P2",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/257/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/257/timeline",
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
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/257",
    "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
    "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/257/labels{/name}",
    "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/257/comments",
    "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/257/events",
    "html_url": "https://github.com/Luis85/agentic-workflow/issues/257",
    "id": 4371692827,
    "node_id": "I_kwDOSNUxQM8AAAABBJK9Gw",
    "number": 257,
    "title": "feat(workflow): add Repo Adoption Track (v1.1) - clone foreign repo, install scaffold, PR back",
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
        "id": 10832181916,
        "node_id": "LA_kwDOSNUxQM8AAAAChaX6nA",
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap",
        "name": "roadmap",
        "color": "5319e7",
        "default": false,
        "description": "Roadmap epic / version-tracking issue"
      },
      {
        "id": 10872206730,
        "node_id": "LA_kwDOSNUxQM8AAAACiAi1ig",
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap:standalone-positioning",
        "name": "roadmap:standalone-positioning",
        "color": "22d3ee",
        "default": false,
        "description": "Position Specorator as Obsidian-independent — adoption profiles, persona docs, README"
      }
    ],
    "state": "closed",
    "locked": false,
    "assignees": [],
    "milestone": null,
    "comments": 4,
    "created_at": "2026-05-03T11:49:22Z",
    "updated_at": "2026-05-05T18:49:41Z",
    "closed_at": "2026-05-03T16:40:00Z",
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
    "body": "## Summary\n\nAdd a new opt-in workflow track that automates the mechanical install of the agentic-workflow template into an existing foreign git repository, ending with a PR back to origin.\n\n## Why\n\nThe template currently supports four adoption scenarios (Discovery, Stock-taking, Project Scaffolding, direct entry) but none address the common case: *team owns an existing git repo, wants to bring it under this template, end-to-end, without doing the install by hand*. Today this is manual file copy + hand-written steering + hope the verify gate passes.\n\n## Scope\n\nFour-phase pipeline gated at every boundary:\n\n1. **Review** - clone foreign repo into ``adoptions/<slug>/repo/``, scan signals (lang, build tool, CI, docs)\n2. **Parity** - diff against expected scaffold per preset manifest, report gaps + conflicts\n3. **Enrich** - generate missing files into the working tree using preset (``template-only`` / ``steering-default`` (default) / ``steering+baseline``)\n4. **Push** - branch, commit, ``git push`` + ``gh pr create`` upstream; ``git format-patch`` fallback if no write access\n\nThree enforcement scripts: parity validator, idempotency check, manifest module. New ``repo-adopter`` agent (read-only writes), conductor skill ``adopt-cycle`` orchestrating gates.\n\n## Locked decisions\n\nSee design spec, section 2 (Q1-Q10): parallel-track placement; ``adoptions/<slug>/`` folder; one-shot lifecycle + retained state for manual refresh; configurable preset; direct push primary, patch fallback; gate per phase; skip+report on conflicts; URL or local path as source.\n\n## Constitution / taxonomy impact\n\n- ADR-0026 froze v1.0 taxonomy at 12 tracks. This adds a 13th at v1.1 via amending **ADR-0027** (to be filed in a predecessor PR).\n- Track lives parallel to Stock-taking and Project Scaffolding; does not modify them.\n\n## Artifacts\n\n- Design spec: ``docs/superpowers/specs/2026-05-03-repo-adoption-track-design.md`` *(currently superpowers-shape; migrating to ``specs/repo-adoption-track/`` under Specorator Improvement Track per #ISSUE-XXX)*\n- Plan draft: ``docs/superpowers/plans/2026-05-03-repo-adoption-track.md`` *(Chunk 1 only; subsequent chunks deferred until workflow migration complete)*\n\n## Acceptance\n\n- ``specs/repo-adoption-track/`` holds idea/research/requirements/design/spec/tasks/traceability per Specorator\n- ADR-0027 merged\n- Conductor skill, agent, three scripts, and fixtures shipped\n- ``npm run verify`` green\n- One end-to-end manual adoption against a real repo passes the test plan in design spec section 8.6\n\n## Tracks / labels\n\nworkflow, enhancement, v1.1, area:workflow-tracks, P2",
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
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/257/reactions",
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
    "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/257/timeline",
    "performed_via_github_app": null,
    "state_reason": "completed",
    "pinned_comment": null
  },
  "comments": [
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/comments/4366104596",
      "html_url": "https://github.com/Luis85/agentic-workflow/issues/257#issuecomment-4366104596",
      "issue_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/257",
      "id": 4366104596,
      "node_id": "IC_kwDOSNUxQM8AAAABBD14FA",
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
      "created_at": "2026-05-03T11:53:08Z",
      "updated_at": "2026-05-03T11:53:08Z",
      "body": "**ADR number bumped from 0027 to 0028** — ADR-0027 was claimed by [#256 (Shape B branching adoption)](https://github.com/Luis85/agentic-workflow/pull/256) merged ahead of this work. Future references in spec, plan, and tracking should read `ADR-0028 — Add the Repo Adoption Track as a v1.1 opt-in workflow`. Working branch is `feat/repo-adoption-track` cut from `main` (Shape B is currently in spec stage, not yet operational, so `main` remains the integration branch for this work).",
      "author_association": "OWNER",
      "pin": null,
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/comments/4366104596/reactions",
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
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/comments/4366113741",
      "html_url": "https://github.com/Luis85/agentic-workflow/issues/257#issuecomment-4366113741",
      "issue_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/257",
      "id": 4366113741,
      "node_id": "IC_kwDOSNUxQM8AAAABBD2bzQ",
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
      "created_at": "2026-05-03T11:58:23Z",
      "updated_at": "2026-05-03T11:58:23Z",
      "body": "**Stage 1 (Idea) complete** — `specs/repo-adoption-track/idea.md` produced under `feat/repo-adoption-track`. 10 open questions seeded for Stage 2 research. Three carried clarifications: ADR sequencing, CI port-over scope, language-renderer breadth.\n\n**ADR number bumped again: 0030** (0028 + 0029 are reserved by uncommitted parallel work in `specs/multi-framework-adapters/`).",
      "author_association": "OWNER",
      "pin": null,
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/comments/4366113741/reactions",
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
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/comments/4366142374",
      "html_url": "https://github.com/Luis85/agentic-workflow/issues/257#issuecomment-4366142374",
      "issue_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/257",
      "id": 4366142374,
      "node_id": "IC_kwDOSNUxQM8AAAABBD4Lpg",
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
      "created_at": "2026-05-03T12:14:15Z",
      "updated_at": "2026-05-03T12:14:15Z",
      "body": "**Stage 2 (Research) complete.** `specs/repo-adoption-track/research.md` produced under `feat/repo-adoption-track`.\n\n- 10 open questions answered, 4 alternatives compared (A agent-orchestrated, B pure-CLI, C multi-PR, D GitHub-template+script). **Recommended: A.**\n- All three CLAR-ADOPT-NNN clarifications resolved.\n- 6 risks logged (RISK-001 wrong-remote push, RISK-002 .adopted marker collision, RISK-003 license incompat, RISK-004 CI conflict, RISK-005 ADR number race, RISK-006 branch-state silent switch).\n- ADR sequencing finding: sister-track precedent is bundled (PRs #16/#40/#167/#184) but **ADR-0030 supersedes ADR-0026's freeze decision** → dedicated predecessor PR is warranted (more conservative than precedent; justified because rejection blocks all downstream work).\n- Stage 3 inputs surfaced: agent tool-list scope (architect), opt-in verify.yml mechanics (pm), patch-file fallback (pm/architect), working-tree path correction (idea.md mentions `.worktrees/adopt-<slug>/`; research recommends `adoptions/<slug>/repo/` per superpowers spec — pm to lock).\n- Note: superpowers spec at `docs/superpowers/specs/...-design.md` is on `docs/repo-adoption-track-design` branch, not on `feat/repo-adoption-track`. Analyst worked from this issue + #258 directly. Cherry-picking the superpowers spec into feat would help future stages — flagged but not done.\n\nNext: `/spec:requirements` (pm writes EARS-formatted PRD with REQ-ADOPT-NNN IDs).",
      "author_association": "OWNER",
      "pin": null,
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/comments/4366142374/reactions",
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
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/comments/4366167827",
      "html_url": "https://github.com/Luis85/agentic-workflow/issues/257#issuecomment-4366167827",
      "issue_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/257",
      "id": 4366167827,
      "node_id": "IC_kwDOSNUxQM8AAAABBD5vEw",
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
      "created_at": "2026-05-03T12:27:58Z",
      "updated_at": "2026-05-03T12:27:58Z",
      "body": "**Stage 3 (Requirements) complete.** `specs/repo-adoption-track/requirements.md` produced. PRD-ADOPT-001 status: draft.\n\n| Counts | |\n|---|---|\n| Functional requirements | 31 (REQ-ADOPT-001..031) |\n| Must / should priority | 30 / 1 |\n| Non-functional requirements | 14 (NFR-ADOPT-001..014) |\n| EARS distribution | Ubiq 18 / Event 4 / Unwanted 8 / Optional 1 / State 0 |\n\n**8 new clarifications surfaced (CLAR-ADOPT-004..011):**\n- 004 — idempotency marker collision check *(architect; does not block Stage 4)*\n- 005 — agent tool-list enforcement *(architect; **blocks Stage 5**)*\n- 006 — preset manifest format *(architect; **blocks Stage 5**)*\n- 007 — Windows MAX_PATH slug bound *(architect/dev; does not block Stage 4)*\n- 008 — patch-file fallback spec *(pm/architect; **blocks Stage 5**)*\n- 009 — adoption branch name + collision *(architect; **blocks Stage 5**)*\n- 010 — PR body template location *(architect; does not block Stage 4)*\n- 011 — ADR-0030 slot confirmation *(pm/human maintainer; blocks predecessor PR)*\n\n**Key corrections from idea.md carried into requirements:**\n- Working tree: `adoptions/<slug>/repo/` (not `.worktrees/adopt-<slug>/`).\n- Idempotency marker: `.specorator-version` (PM choice; architect to validate).\n\n**PM recommends `/spec:clarify` before `/spec:design`.** None block Stage 4 outright but architect benefits from resolving all 8 first.",
      "author_association": "OWNER",
      "pin": null,
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/comments/4366167827/reactions",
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
      "id": 25189849693,
      "node_id": "LE_lADOSNUxQM8AAAABBJK9G88AAAAF3W6aXQ",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25189849693",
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
      "created_at": "2026-05-05T18:49:41Z",
      "label": {
        "name": "roadmap:standalone-positioning",
        "color": "22d3ee"
      },
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/257",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/257/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/257/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/257/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/issues/257",
        "id": 4371692827,
        "node_id": "I_kwDOSNUxQM8AAAABBJK9Gw",
        "number": 257,
        "title": "feat(workflow): add Repo Adoption Track (v1.1) - clone foreign repo, install scaffold, PR back",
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
            "id": 10832181916,
            "node_id": "LA_kwDOSNUxQM8AAAAChaX6nA",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap",
            "name": "roadmap",
            "color": "5319e7",
            "default": false,
            "description": "Roadmap epic / version-tracking issue"
          },
          {
            "id": 10872206730,
            "node_id": "LA_kwDOSNUxQM8AAAACiAi1ig",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap:standalone-positioning",
            "name": "roadmap:standalone-positioning",
            "color": "22d3ee",
            "default": false,
            "description": "Position Specorator as Obsidian-independent — adoption profiles, persona docs, README"
          }
        ],
        "state": "closed",
        "locked": false,
        "assignees": [],
        "milestone": null,
        "comments": 4,
        "created_at": "2026-05-03T11:49:22Z",
        "updated_at": "2026-05-05T18:49:41Z",
        "closed_at": "2026-05-03T16:40:00Z",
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
        "body": "## Summary\n\nAdd a new opt-in workflow track that automates the mechanical install of the agentic-workflow template into an existing foreign git repository, ending with a PR back to origin.\n\n## Why\n\nThe template currently supports four adoption scenarios (Discovery, Stock-taking, Project Scaffolding, direct entry) but none address the common case: *team owns an existing git repo, wants to bring it under this template, end-to-end, without doing the install by hand*. Today this is manual file copy + hand-written steering + hope the verify gate passes.\n\n## Scope\n\nFour-phase pipeline gated at every boundary:\n\n1. **Review** - clone foreign repo into ``adoptions/<slug>/repo/``, scan signals (lang, build tool, CI, docs)\n2. **Parity** - diff against expected scaffold per preset manifest, report gaps + conflicts\n3. **Enrich** - generate missing files into the working tree using preset (``template-only`` / ``steering-default`` (default) / ``steering+baseline``)\n4. **Push** - branch, commit, ``git push`` + ``gh pr create`` upstream; ``git format-patch`` fallback if no write access\n\nThree enforcement scripts: parity validator, idempotency check, manifest module. New ``repo-adopter`` agent (read-only writes), conductor skill ``adopt-cycle`` orchestrating gates.\n\n## Locked decisions\n\nSee design spec, section 2 (Q1-Q10): parallel-track placement; ``adoptions/<slug>/`` folder; one-shot lifecycle + retained state for manual refresh; configurable preset; direct push primary, patch fallback; gate per phase; skip+report on conflicts; URL or local path as source.\n\n## Constitution / taxonomy impact\n\n- ADR-0026 froze v1.0 taxonomy at 12 tracks. This adds a 13th at v1.1 via amending **ADR-0027** (to be filed in a predecessor PR).\n- Track lives parallel to Stock-taking and Project Scaffolding; does not modify them.\n\n## Artifacts\n\n- Design spec: ``docs/superpowers/specs/2026-05-03-repo-adoption-track-design.md`` *(currently superpowers-shape; migrating to ``specs/repo-adoption-track/`` under Specorator Improvement Track per #ISSUE-XXX)*\n- Plan draft: ``docs/superpowers/plans/2026-05-03-repo-adoption-track.md`` *(Chunk 1 only; subsequent chunks deferred until workflow migration complete)*\n\n## Acceptance\n\n- ``specs/repo-adoption-track/`` holds idea/research/requirements/design/spec/tasks/traceability per Specorator\n- ADR-0027 merged\n- Conductor skill, agent, three scripts, and fixtures shipped\n- ``npm run verify`` green\n- One end-to-end manual adoption against a real repo passes the test plan in design spec section 8.6\n\n## Tracks / labels\n\nworkflow, enhancement, v1.1, area:workflow-tracks, P2",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/257/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/257/timeline",
        "performed_via_github_app": null,
        "state_reason": "completed",
        "pinned_comment": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25109722415,
      "node_id": "CE_lADOSNUxQM8AAAABBJK9G88AAAAF2Kf1Lw",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25109722415",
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
      "created_at": "2026-05-03T16:40:00Z",
      "state_reason": null,
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/257",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/257/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/257/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/257/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/issues/257",
        "id": 4371692827,
        "node_id": "I_kwDOSNUxQM8AAAABBJK9Gw",
        "number": 257,
        "title": "feat(workflow): add Repo Adoption Track (v1.1) - clone foreign repo, install scaffold, PR back",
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
            "id": 10832181916,
            "node_id": "LA_kwDOSNUxQM8AAAAChaX6nA",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap",
            "name": "roadmap",
            "color": "5319e7",
            "default": false,
            "description": "Roadmap epic / version-tracking issue"
          },
          {
            "id": 10872206730,
            "node_id": "LA_kwDOSNUxQM8AAAACiAi1ig",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap:standalone-positioning",
            "name": "roadmap:standalone-positioning",
            "color": "22d3ee",
            "default": false,
            "description": "Position Specorator as Obsidian-independent — adoption profiles, persona docs, README"
          }
        ],
        "state": "closed",
        "locked": false,
        "assignees": [],
        "milestone": null,
        "comments": 4,
        "created_at": "2026-05-03T11:49:22Z",
        "updated_at": "2026-05-05T18:49:41Z",
        "closed_at": "2026-05-03T16:40:00Z",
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
        "body": "## Summary\n\nAdd a new opt-in workflow track that automates the mechanical install of the agentic-workflow template into an existing foreign git repository, ending with a PR back to origin.\n\n## Why\n\nThe template currently supports four adoption scenarios (Discovery, Stock-taking, Project Scaffolding, direct entry) but none address the common case: *team owns an existing git repo, wants to bring it under this template, end-to-end, without doing the install by hand*. Today this is manual file copy + hand-written steering + hope the verify gate passes.\n\n## Scope\n\nFour-phase pipeline gated at every boundary:\n\n1. **Review** - clone foreign repo into ``adoptions/<slug>/repo/``, scan signals (lang, build tool, CI, docs)\n2. **Parity** - diff against expected scaffold per preset manifest, report gaps + conflicts\n3. **Enrich** - generate missing files into the working tree using preset (``template-only`` / ``steering-default`` (default) / ``steering+baseline``)\n4. **Push** - branch, commit, ``git push`` + ``gh pr create`` upstream; ``git format-patch`` fallback if no write access\n\nThree enforcement scripts: parity validator, idempotency check, manifest module. New ``repo-adopter`` agent (read-only writes), conductor skill ``adopt-cycle`` orchestrating gates.\n\n## Locked decisions\n\nSee design spec, section 2 (Q1-Q10): parallel-track placement; ``adoptions/<slug>/`` folder; one-shot lifecycle + retained state for manual refresh; configurable preset; direct push primary, patch fallback; gate per phase; skip+report on conflicts; URL or local path as source.\n\n## Constitution / taxonomy impact\n\n- ADR-0026 froze v1.0 taxonomy at 12 tracks. This adds a 13th at v1.1 via amending **ADR-0027** (to be filed in a predecessor PR).\n- Track lives parallel to Stock-taking and Project Scaffolding; does not modify them.\n\n## Artifacts\n\n- Design spec: ``docs/superpowers/specs/2026-05-03-repo-adoption-track-design.md`` *(currently superpowers-shape; migrating to ``specs/repo-adoption-track/`` under Specorator Improvement Track per #ISSUE-XXX)*\n- Plan draft: ``docs/superpowers/plans/2026-05-03-repo-adoption-track.md`` *(Chunk 1 only; subsequent chunks deferred until workflow migration complete)*\n\n## Acceptance\n\n- ``specs/repo-adoption-track/`` holds idea/research/requirements/design/spec/tasks/traceability per Specorator\n- ADR-0027 merged\n- Conductor skill, agent, three scripts, and fixtures shipped\n- ``npm run verify`` green\n- One end-to-end manual adoption against a real repo passes the test plan in design spec section 8.6\n\n## Tracks / labels\n\nworkflow, enhancement, v1.1, area:workflow-tracks, P2",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/257/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/257/timeline",
        "performed_via_github_app": null,
        "state_reason": "completed",
        "pinned_comment": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25106510990,
      "node_id": "LE_lADOSNUxQM8AAAABBJK9G88AAAAF2Hb0jg",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25106510990",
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
      "created_at": "2026-05-03T11:49:23Z",
      "label": {
        "name": "roadmap",
        "color": "5319e7"
      },
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/257",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/257/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/257/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/257/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/issues/257",
        "id": 4371692827,
        "node_id": "I_kwDOSNUxQM8AAAABBJK9Gw",
        "number": 257,
        "title": "feat(workflow): add Repo Adoption Track (v1.1) - clone foreign repo, install scaffold, PR back",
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
            "id": 10832181916,
            "node_id": "LA_kwDOSNUxQM8AAAAChaX6nA",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap",
            "name": "roadmap",
            "color": "5319e7",
            "default": false,
            "description": "Roadmap epic / version-tracking issue"
          },
          {
            "id": 10872206730,
            "node_id": "LA_kwDOSNUxQM8AAAACiAi1ig",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap:standalone-positioning",
            "name": "roadmap:standalone-positioning",
            "color": "22d3ee",
            "default": false,
            "description": "Position Specorator as Obsidian-independent — adoption profiles, persona docs, README"
          }
        ],
        "state": "closed",
        "locked": false,
        "assignees": [],
        "milestone": null,
        "comments": 4,
        "created_at": "2026-05-03T11:49:22Z",
        "updated_at": "2026-05-05T18:49:41Z",
        "closed_at": "2026-05-03T16:40:00Z",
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
        "body": "## Summary\n\nAdd a new opt-in workflow track that automates the mechanical install of the agentic-workflow template into an existing foreign git repository, ending with a PR back to origin.\n\n## Why\n\nThe template currently supports four adoption scenarios (Discovery, Stock-taking, Project Scaffolding, direct entry) but none address the common case: *team owns an existing git repo, wants to bring it under this template, end-to-end, without doing the install by hand*. Today this is manual file copy + hand-written steering + hope the verify gate passes.\n\n## Scope\n\nFour-phase pipeline gated at every boundary:\n\n1. **Review** - clone foreign repo into ``adoptions/<slug>/repo/``, scan signals (lang, build tool, CI, docs)\n2. **Parity** - diff against expected scaffold per preset manifest, report gaps + conflicts\n3. **Enrich** - generate missing files into the working tree using preset (``template-only`` / ``steering-default`` (default) / ``steering+baseline``)\n4. **Push** - branch, commit, ``git push`` + ``gh pr create`` upstream; ``git format-patch`` fallback if no write access\n\nThree enforcement scripts: parity validator, idempotency check, manifest module. New ``repo-adopter`` agent (read-only writes), conductor skill ``adopt-cycle`` orchestrating gates.\n\n## Locked decisions\n\nSee design spec, section 2 (Q1-Q10): parallel-track placement; ``adoptions/<slug>/`` folder; one-shot lifecycle + retained state for manual refresh; configurable preset; direct push primary, patch fallback; gate per phase; skip+report on conflicts; URL or local path as source.\n\n## Constitution / taxonomy impact\n\n- ADR-0026 froze v1.0 taxonomy at 12 tracks. This adds a 13th at v1.1 via amending **ADR-0027** (to be filed in a predecessor PR).\n- Track lives parallel to Stock-taking and Project Scaffolding; does not modify them.\n\n## Artifacts\n\n- Design spec: ``docs/superpowers/specs/2026-05-03-repo-adoption-track-design.md`` *(currently superpowers-shape; migrating to ``specs/repo-adoption-track/`` under Specorator Improvement Track per #ISSUE-XXX)*\n- Plan draft: ``docs/superpowers/plans/2026-05-03-repo-adoption-track.md`` *(Chunk 1 only; subsequent chunks deferred until workflow migration complete)*\n\n## Acceptance\n\n- ``specs/repo-adoption-track/`` holds idea/research/requirements/design/spec/tasks/traceability per Specorator\n- ADR-0027 merged\n- Conductor skill, agent, three scripts, and fixtures shipped\n- ``npm run verify`` green\n- One end-to-end manual adoption against a real repo passes the test plan in design spec section 8.6\n\n## Tracks / labels\n\nworkflow, enhancement, v1.1, area:workflow-tracks, P2",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/257/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/257/timeline",
        "performed_via_github_app": null,
        "state_reason": "completed",
        "pinned_comment": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25106510968,
      "node_id": "LE_lADOSNUxQM8AAAABBJK9G88AAAAF2Hb0eA",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25106510968",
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
      "created_at": "2026-05-03T11:49:23Z",
      "label": {
        "name": "enhancement",
        "color": "a2eeef"
      },
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/257",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/257/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/257/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/257/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/issues/257",
        "id": 4371692827,
        "node_id": "I_kwDOSNUxQM8AAAABBJK9Gw",
        "number": 257,
        "title": "feat(workflow): add Repo Adoption Track (v1.1) - clone foreign repo, install scaffold, PR back",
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
            "id": 10832181916,
            "node_id": "LA_kwDOSNUxQM8AAAAChaX6nA",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap",
            "name": "roadmap",
            "color": "5319e7",
            "default": false,
            "description": "Roadmap epic / version-tracking issue"
          },
          {
            "id": 10872206730,
            "node_id": "LA_kwDOSNUxQM8AAAACiAi1ig",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap:standalone-positioning",
            "name": "roadmap:standalone-positioning",
            "color": "22d3ee",
            "default": false,
            "description": "Position Specorator as Obsidian-independent — adoption profiles, persona docs, README"
          }
        ],
        "state": "closed",
        "locked": false,
        "assignees": [],
        "milestone": null,
        "comments": 4,
        "created_at": "2026-05-03T11:49:22Z",
        "updated_at": "2026-05-05T18:49:41Z",
        "closed_at": "2026-05-03T16:40:00Z",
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
        "body": "## Summary\n\nAdd a new opt-in workflow track that automates the mechanical install of the agentic-workflow template into an existing foreign git repository, ending with a PR back to origin.\n\n## Why\n\nThe template currently supports four adoption scenarios (Discovery, Stock-taking, Project Scaffolding, direct entry) but none address the common case: *team owns an existing git repo, wants to bring it under this template, end-to-end, without doing the install by hand*. Today this is manual file copy + hand-written steering + hope the verify gate passes.\n\n## Scope\n\nFour-phase pipeline gated at every boundary:\n\n1. **Review** - clone foreign repo into ``adoptions/<slug>/repo/``, scan signals (lang, build tool, CI, docs)\n2. **Parity** - diff against expected scaffold per preset manifest, report gaps + conflicts\n3. **Enrich** - generate missing files into the working tree using preset (``template-only`` / ``steering-default`` (default) / ``steering+baseline``)\n4. **Push** - branch, commit, ``git push`` + ``gh pr create`` upstream; ``git format-patch`` fallback if no write access\n\nThree enforcement scripts: parity validator, idempotency check, manifest module. New ``repo-adopter`` agent (read-only writes), conductor skill ``adopt-cycle`` orchestrating gates.\n\n## Locked decisions\n\nSee design spec, section 2 (Q1-Q10): parallel-track placement; ``adoptions/<slug>/`` folder; one-shot lifecycle + retained state for manual refresh; configurable preset; direct push primary, patch fallback; gate per phase; skip+report on conflicts; URL or local path as source.\n\n## Constitution / taxonomy impact\n\n- ADR-0026 froze v1.0 taxonomy at 12 tracks. This adds a 13th at v1.1 via amending **ADR-0027** (to be filed in a predecessor PR).\n- Track lives parallel to Stock-taking and Project Scaffolding; does not modify them.\n\n## Artifacts\n\n- Design spec: ``docs/superpowers/specs/2026-05-03-repo-adoption-track-design.md`` *(currently superpowers-shape; migrating to ``specs/repo-adoption-track/`` under Specorator Improvement Track per #ISSUE-XXX)*\n- Plan draft: ``docs/superpowers/plans/2026-05-03-repo-adoption-track.md`` *(Chunk 1 only; subsequent chunks deferred until workflow migration complete)*\n\n## Acceptance\n\n- ``specs/repo-adoption-track/`` holds idea/research/requirements/design/spec/tasks/traceability per Specorator\n- ADR-0027 merged\n- Conductor skill, agent, three scripts, and fixtures shipped\n- ``npm run verify`` green\n- One end-to-end manual adoption against a real repo passes the test plan in design spec section 8.6\n\n## Tracks / labels\n\nworkflow, enhancement, v1.1, area:workflow-tracks, P2",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/257/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/257/timeline",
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
