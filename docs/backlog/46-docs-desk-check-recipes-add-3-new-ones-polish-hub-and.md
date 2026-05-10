---
number: 46
kind: pull-request
type: pull-request
type_locked: false
title: "docs: desk-check recipes, add 3 new ones, polish hub and tutorial"
aliases:
  - "docs: desk-check recipes, add 3 new ones, polish hub and tutorial"
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/46
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-04-28T20:21:55Z
updated_at: 2026-04-28T20:34:29Z
closed_at: 2026-04-28T20:34:26Z
comments_count: 0
events_count: 3
locked: false
feature_slug: null
stage: null
roadmap_status: cancelled
draft: false
merged: true
merged_at: 2026-04-28T20:34:26Z
merge_commit_sha: 4ae5595ad51305449264623671d30ff4192ee6e6
base_ref: main
head_ref: docs/desk-check-recipes-and-polish
review_count: 1
review_comments_count: 1
commit_count: 2
changed_files: 20
additions: 385
deletions: 57
tags:
  - kind/pull-request
  - type/pull-request
  - status/cancelled
---

# docs: desk-check recipes, add 3 new ones, polish hub and tutorial

Source: https://github.com/Luis85/agentic-workflow/pull/46

## Body

## Summary

Desk-validate every Diátaxis user-doc against templates, `/spec:*` commands, agent definitions, and constitution at commit `81ef60a` — patch drift, fill gaps, stamp each recipe with a `Last desk-checked` footer. No live workflow run; pure desk validation.

**Stack:** A (desk-check 14 recipes) + B (3 new recipes) + C (tutorial samples) + D (hub polish) + E (EARS inline table) + F (constitution audit).

### Drift fixes (6 recipes)
- `add-adr.md` — list real ADR template sections (Considered options, not *Alternatives considered*; add Compliance and References).
- `write-ears-requirement.md` — match `prd-template`'s `### REQ-…` heading shape with the bullet block; add inline 5-row EARS pattern table.
- `trace-failing-test.md` — reference `test-report-template`'s structured Failure block (Severity / Suspected root cause), not a non-existent `Notes:` field.
- `run-retrospective.md` — name all seven retrospective sections, not three.
- `resume-paused-feature.md` — reference real `workflow-state` frontmatter (`current_stage`, `status`, `last_updated`, `last_agent`, `artifacts`), not legacy *Active stage / Last activity* labels.
- `authorize-destructive-release.md` — `release-notes-template` ships no Authorization section; prescribe adding `## Authorization` on demand with explicit Scope / Rollback / Decider / Approval / Execution / Outcome shape.

### New recipes (3)
- `add-glossary-term.md` — wraps `/glossary:new` per ADR-0010.
- `run-doctor.md` — `npm run doctor` preflight, ten checks listed.
- `open-pr.md` — worktree → push → PR with verify-gate gate.

### Hub polish (`docs/README.md`)
- Tutorial description now points at `docs/glossary/tracer-bullet.md` (was: README glossary).
- How-to section lists 17 recipes with four common starting points; full grouped list lives in the index.
- Dual-purpose Reference+How-to converted to a side-by-side table for clarity.
- Per-quadrant `Quadrant last reviewed: 2026-04-28` stamps added.

### Tutorial enrichment
Inline 3–5 line sample artifact excerpts at Stages 0, 1, 3, 6, 11 (`workflow-state.md`, `idea.md`, `requirements.md`, `tasks.md`, `retrospective.md`). Sample reader answers at the Stage 1 and Stage 11 conversational gates.

### Constitution audit (F)
Every recipe + tutorial article reference verified against `memory/constitution.md` (I–X). Article numbers spelled out in prose so anchor slug variants do not break the link.

## Test plan

- [x] `npm run verify` — green (8.4s, all checks pass).
- [x] Constitution article references match the live `memory/constitution.md`.
- [x] Recipe section references match live templates (`prd-template.md`, `adr-template.md`, `test-report-template.md`, `retrospective-template.md`, `workflow-state-template.md`, `release-notes-template.md`).
- [x] Slash commands referenced in recipes resolve to real files in `.claude/commands/`.

🤖 Generated with [Claude Code](https://claude.com/claude-code)

## Comments
_No comments._

## Issue Events

```json
[
  {
    "id": 24964601177,
    "node_id": "HRDE_lADOSNUxQM8AAAABAwpj788AAAAF0AGVWQ",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/24964601177",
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
    "event": "head_ref_deleted",
    "commit_id": null,
    "commit_url": null,
    "created_at": "2026-04-28T20:34:29Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/46",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/46/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/46/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/46/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/46",
      "id": 4345979887,
      "node_id": "PR_kwDOSNUxQM7WekXw",
      "number": 46,
      "title": "docs: desk-check recipes, add 3 new ones, polish hub and tutorial",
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
      "labels": [],
      "state": "closed",
      "locked": false,
      "assignees": [],
      "milestone": null,
      "comments": 0,
      "created_at": "2026-04-28T20:21:55Z",
      "updated_at": "2026-04-28T20:34:29Z",
      "closed_at": "2026-04-28T20:34:26Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/46",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/46",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/46.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/46.patch",
        "merged_at": "2026-04-28T20:34:26Z"
      },
      "body": "## Summary\n\nDesk-validate every Diátaxis user-doc against templates, `/spec:*` commands, agent definitions, and constitution at commit `81ef60a` — patch drift, fill gaps, stamp each recipe with a `Last desk-checked` footer. No live workflow run; pure desk validation.\n\n**Stack:** A (desk-check 14 recipes) + B (3 new recipes) + C (tutorial samples) + D (hub polish) + E (EARS inline table) + F (constitution audit).\n\n### Drift fixes (6 recipes)\n- `add-adr.md` — list real ADR template sections (Considered options, not *Alternatives considered*; add Compliance and References).\n- `write-ears-requirement.md` — match `prd-template`'s `### REQ-…` heading shape with the bullet block; add inline 5-row EARS pattern table.\n- `trace-failing-test.md` — reference `test-report-template`'s structured Failure block (Severity / Suspected root cause), not a non-existent `Notes:` field.\n- `run-retrospective.md` — name all seven retrospective sections, not three.\n- `resume-paused-feature.md` — reference real `workflow-state` frontmatter (`current_stage`, `status`, `last_updated`, `last_agent`, `artifacts`), not legacy *Active stage / Last activity* labels.\n- `authorize-destructive-release.md` — `release-notes-template` ships no Authorization section; prescribe adding `## Authorization` on demand with explicit Scope / Rollback / Decider / Approval / Execution / Outcome shape.\n\n### New recipes (3)\n- `add-glossary-term.md` — wraps `/glossary:new` per ADR-0010.\n- `run-doctor.md` — `npm run doctor` preflight, ten checks listed.\n- `open-pr.md` — worktree → push → PR with verify-gate gate.\n\n### Hub polish (`docs/README.md`)\n- Tutorial description now points at `docs/glossary/tracer-bullet.md` (was: README glossary).\n- How-to section lists 17 recipes with four common starting points; full grouped list lives in the index.\n- Dual-purpose Reference+How-to converted to a side-by-side table for clarity.\n- Per-quadrant `Quadrant last reviewed: 2026-04-28` stamps added.\n\n### Tutorial enrichment\nInline 3–5 line sample artifact excerpts at Stages 0, 1, 3, 6, 11 (`workflow-state.md`, `idea.md`, `requirements.md`, `tasks.md`, `retrospective.md`). Sample reader answers at the Stage 1 and Stage 11 conversational gates.\n\n### Constitution audit (F)\nEvery recipe + tutorial article reference verified against `memory/constitution.md` (I–X). Article numbers spelled out in prose so anchor slug variants do not break the link.\n\n## Test plan\n\n- [x] `npm run verify` — green (8.4s, all checks pass).\n- [x] Constitution article references match the live `memory/constitution.md`.\n- [x] Recipe section references match live templates (`prd-template.md`, `adr-template.md`, `test-report-template.md`, `retrospective-template.md`, `workflow-state-template.md`, `release-notes-template.md`).\n- [x] Slash commands referenced in recipes resolve to real files in `.claude/commands/`.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/46/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/46/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 24964599927,
    "node_id": "CE_lADOSNUxQM8AAAABAwpj788AAAAF0AGQdw",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/24964599927",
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
    "created_at": "2026-04-28T20:34:26Z",
    "state_reason": null,
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/46",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/46/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/46/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/46/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/46",
      "id": 4345979887,
      "node_id": "PR_kwDOSNUxQM7WekXw",
      "number": 46,
      "title": "docs: desk-check recipes, add 3 new ones, polish hub and tutorial",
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
      "labels": [],
      "state": "closed",
      "locked": false,
      "assignees": [],
      "milestone": null,
      "comments": 0,
      "created_at": "2026-04-28T20:21:55Z",
      "updated_at": "2026-04-28T20:34:29Z",
      "closed_at": "2026-04-28T20:34:26Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/46",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/46",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/46.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/46.patch",
        "merged_at": "2026-04-28T20:34:26Z"
      },
      "body": "## Summary\n\nDesk-validate every Diátaxis user-doc against templates, `/spec:*` commands, agent definitions, and constitution at commit `81ef60a` — patch drift, fill gaps, stamp each recipe with a `Last desk-checked` footer. No live workflow run; pure desk validation.\n\n**Stack:** A (desk-check 14 recipes) + B (3 new recipes) + C (tutorial samples) + D (hub polish) + E (EARS inline table) + F (constitution audit).\n\n### Drift fixes (6 recipes)\n- `add-adr.md` — list real ADR template sections (Considered options, not *Alternatives considered*; add Compliance and References).\n- `write-ears-requirement.md` — match `prd-template`'s `### REQ-…` heading shape with the bullet block; add inline 5-row EARS pattern table.\n- `trace-failing-test.md` — reference `test-report-template`'s structured Failure block (Severity / Suspected root cause), not a non-existent `Notes:` field.\n- `run-retrospective.md` — name all seven retrospective sections, not three.\n- `resume-paused-feature.md` — reference real `workflow-state` frontmatter (`current_stage`, `status`, `last_updated`, `last_agent`, `artifacts`), not legacy *Active stage / Last activity* labels.\n- `authorize-destructive-release.md` — `release-notes-template` ships no Authorization section; prescribe adding `## Authorization` on demand with explicit Scope / Rollback / Decider / Approval / Execution / Outcome shape.\n\n### New recipes (3)\n- `add-glossary-term.md` — wraps `/glossary:new` per ADR-0010.\n- `run-doctor.md` — `npm run doctor` preflight, ten checks listed.\n- `open-pr.md` — worktree → push → PR with verify-gate gate.\n\n### Hub polish (`docs/README.md`)\n- Tutorial description now points at `docs/glossary/tracer-bullet.md` (was: README glossary).\n- How-to section lists 17 recipes with four common starting points; full grouped list lives in the index.\n- Dual-purpose Reference+How-to converted to a side-by-side table for clarity.\n- Per-quadrant `Quadrant last reviewed: 2026-04-28` stamps added.\n\n### Tutorial enrichment\nInline 3–5 line sample artifact excerpts at Stages 0, 1, 3, 6, 11 (`workflow-state.md`, `idea.md`, `requirements.md`, `tasks.md`, `retrospective.md`). Sample reader answers at the Stage 1 and Stage 11 conversational gates.\n\n### Constitution audit (F)\nEvery recipe + tutorial article reference verified against `memory/constitution.md` (I–X). Article numbers spelled out in prose so anchor slug variants do not break the link.\n\n## Test plan\n\n- [x] `npm run verify` — green (8.4s, all checks pass).\n- [x] Constitution article references match the live `memory/constitution.md`.\n- [x] Recipe section references match live templates (`prd-template.md`, `adr-template.md`, `test-report-template.md`, `retrospective-template.md`, `workflow-state-template.md`, `release-notes-template.md`).\n- [x] Slash commands referenced in recipes resolve to real files in `.claude/commands/`.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/46/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/46/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 24964599870,
    "node_id": "ME_lADOSNUxQM8AAAABAwpj788AAAAF0AGQPg",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/24964599870",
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
    "event": "merged",
    "commit_id": "4ae5595ad51305449264623671d30ff4192ee6e6",
    "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/4ae5595ad51305449264623671d30ff4192ee6e6",
    "created_at": "2026-04-28T20:34:26Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/46",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/46/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/46/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/46/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/46",
      "id": 4345979887,
      "node_id": "PR_kwDOSNUxQM7WekXw",
      "number": 46,
      "title": "docs: desk-check recipes, add 3 new ones, polish hub and tutorial",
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
      "labels": [],
      "state": "closed",
      "locked": false,
      "assignees": [],
      "milestone": null,
      "comments": 0,
      "created_at": "2026-04-28T20:21:55Z",
      "updated_at": "2026-04-28T20:34:29Z",
      "closed_at": "2026-04-28T20:34:26Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/46",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/46",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/46.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/46.patch",
        "merged_at": "2026-04-28T20:34:26Z"
      },
      "body": "## Summary\n\nDesk-validate every Diátaxis user-doc against templates, `/spec:*` commands, agent definitions, and constitution at commit `81ef60a` — patch drift, fill gaps, stamp each recipe with a `Last desk-checked` footer. No live workflow run; pure desk validation.\n\n**Stack:** A (desk-check 14 recipes) + B (3 new recipes) + C (tutorial samples) + D (hub polish) + E (EARS inline table) + F (constitution audit).\n\n### Drift fixes (6 recipes)\n- `add-adr.md` — list real ADR template sections (Considered options, not *Alternatives considered*; add Compliance and References).\n- `write-ears-requirement.md` — match `prd-template`'s `### REQ-…` heading shape with the bullet block; add inline 5-row EARS pattern table.\n- `trace-failing-test.md` — reference `test-report-template`'s structured Failure block (Severity / Suspected root cause), not a non-existent `Notes:` field.\n- `run-retrospective.md` — name all seven retrospective sections, not three.\n- `resume-paused-feature.md` — reference real `workflow-state` frontmatter (`current_stage`, `status`, `last_updated`, `last_agent`, `artifacts`), not legacy *Active stage / Last activity* labels.\n- `authorize-destructive-release.md` — `release-notes-template` ships no Authorization section; prescribe adding `## Authorization` on demand with explicit Scope / Rollback / Decider / Approval / Execution / Outcome shape.\n\n### New recipes (3)\n- `add-glossary-term.md` — wraps `/glossary:new` per ADR-0010.\n- `run-doctor.md` — `npm run doctor` preflight, ten checks listed.\n- `open-pr.md` — worktree → push → PR with verify-gate gate.\n\n### Hub polish (`docs/README.md`)\n- Tutorial description now points at `docs/glossary/tracer-bullet.md` (was: README glossary).\n- How-to section lists 17 recipes with four common starting points; full grouped list lives in the index.\n- Dual-purpose Reference+How-to converted to a side-by-side table for clarity.\n- Per-quadrant `Quadrant last reviewed: 2026-04-28` stamps added.\n\n### Tutorial enrichment\nInline 3–5 line sample artifact excerpts at Stages 0, 1, 3, 6, 11 (`workflow-state.md`, `idea.md`, `requirements.md`, `tasks.md`, `retrospective.md`). Sample reader answers at the Stage 1 and Stage 11 conversational gates.\n\n### Constitution audit (F)\nEvery recipe + tutorial article reference verified against `memory/constitution.md` (I–X). Article numbers spelled out in prose so anchor slug variants do not break the link.\n\n## Test plan\n\n- [x] `npm run verify` — green (8.4s, all checks pass).\n- [x] Constitution article references match the live `memory/constitution.md`.\n- [x] Recipe section references match live templates (`prd-template.md`, `adr-template.md`, `test-report-template.md`, `retrospective-template.md`, `workflow-state-template.md`, `release-notes-template.md`).\n- [x] Slash commands referenced in recipes resolve to real files in `.claude/commands/`.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/46/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/46/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  }
]
```

## Reviews

### Review 4192155578

- Author: chatgpt-codex-connector[bot]
- State: COMMENTED
- Commit: 59b2dbaec1e8bd336902689478badeb09cb6f452
- Submitted: 2026-04-28T20:26:26Z
- URL: https://github.com/Luis85/agentic-workflow/pull/46#pullrequestreview-4192155578


### 💡 Codex Review

Here are some automated review suggestions for this pull request.

**Reviewed commit:** `59b2dbaec1`
    

<details> <summary>ℹ️ About Codex in GitHub</summary>
<br/>

[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you
- Open a pull request for review
- Mark a draft as ready
- Comment "@codex review".

If Codex has suggestions, it will comment; otherwise it will react with 👍.




Codex can also answer questions or update the PR. Try commenting "@codex address that feedback".
            
</details>

## Review Comments

### Review Comment 3156975071

- Author: chatgpt-codex-connector[bot]
- Path: docs/how-to/open-pr.md
- Line: 20
- Commit: 59b2dbaec1e8bd336902689478badeb09cb6f452
- Created: 2026-04-28T20:26:26Z
- Updated: 2026-04-28T20:26:26Z
- URL: https://github.com/Luis85/agentic-workflow/pull/46#discussion_r3156975071

```diff
@@ -0,0 +1,39 @@
+# How to open a pull request from a worktree
+
+**Goal:** take a topic branch from a `.worktrees/<slug>/` checkout to an open PR on GitHub, with the verify gate green and one concern per PR.
+
+**When to use:** you've finished a unit of work on a topic branch and need it reviewed and merged. Use this every time — there is no "small enough to skip the PR" case.
+
+**Prerequisites:**
+
+- Working tree under `.worktrees/<slug>/` on a topic branch (prefix `feat/`, `fix/`, `refactor/`, `chore/`, or `docs/`).
+- Commits scoped to one concern. If the diff is two concerns, split it before pushing.
+- `gh` CLI authenticated, OR willingness to open the PR in the browser at the URL `git push` prints.
+
+## Steps
+
+1. Confirm you are on the right branch and worktree — `git worktree list` and `git branch --show-current`. The branch name must match the `.worktrees/<slug>/` directory name (slug only, prefix optional).
+2. Make sure your commits follow the project's message convention — imperative mood, reference IDs where relevant. Example — `feat(auth): add T-AUTH-014 password reset`. See [`AGENTS.md`](../../AGENTS.md) → "Repo conventions".
+3. Run the verify gate — `npm run verify`. It must exit 0 before you push. See [`run-verify-gate.md`](./run-verify-gate.md). Never `--no-verify`.
+4. Push — `git push -u origin HEAD`. The `-u` sets upstream so future pushes are bare `git push`. The deny list in [`.claude/settings.json`](../../.claude/settings.json) blocks pushes to `main` / `develop`; topic branches are allowed.
+5. Open the PR. Two equivalent options:
+   - **`gh` CLI** — `gh pr create --base main --title "<imperative summary>" --body "$(cat <<'EOF'\n## Summary\n- bullet 1\n- bullet 2\n\n## Test plan\n- [ ] verify gate green\n- [ ] <other checks>\nEOF\n)"`. Replace `main` with `develop` if your project uses Shape B in [`docs/branching.md`](../branching.md).
```

**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Replace malformed `gh pr create` example**

The `gh` CLI example is not runnable as written because the heredoc is encoded with literal `\n` sequences inside an inline command; when pasted into Bash it produces an unterminated heredoc warning and breaks the `--body` construction instead of creating the PR body text. Since this is the primary scripted path in the recipe, readers following the doc will hit a command error unless they switch to the browser fallback.

Useful? React with 👍 / 👎.

## Raw API Payload

<details>
<summary>JSON snapshot</summary>

```json
{
  "type": "pull_request",
  "item": {
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/46",
    "id": 3598337520,
    "node_id": "PR_kwDOSNUxQM7WekXw",
    "html_url": "https://github.com/Luis85/agentic-workflow/pull/46",
    "diff_url": "https://github.com/Luis85/agentic-workflow/pull/46.diff",
    "patch_url": "https://github.com/Luis85/agentic-workflow/pull/46.patch",
    "issue_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/46",
    "number": 46,
    "state": "closed",
    "locked": false,
    "title": "docs: desk-check recipes, add 3 new ones, polish hub and tutorial",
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
    "body": "## Summary\n\nDesk-validate every Diátaxis user-doc against templates, `/spec:*` commands, agent definitions, and constitution at commit `81ef60a` — patch drift, fill gaps, stamp each recipe with a `Last desk-checked` footer. No live workflow run; pure desk validation.\n\n**Stack:** A (desk-check 14 recipes) + B (3 new recipes) + C (tutorial samples) + D (hub polish) + E (EARS inline table) + F (constitution audit).\n\n### Drift fixes (6 recipes)\n- `add-adr.md` — list real ADR template sections (Considered options, not *Alternatives considered*; add Compliance and References).\n- `write-ears-requirement.md` — match `prd-template`'s `### REQ-…` heading shape with the bullet block; add inline 5-row EARS pattern table.\n- `trace-failing-test.md` — reference `test-report-template`'s structured Failure block (Severity / Suspected root cause), not a non-existent `Notes:` field.\n- `run-retrospective.md` — name all seven retrospective sections, not three.\n- `resume-paused-feature.md` — reference real `workflow-state` frontmatter (`current_stage`, `status`, `last_updated`, `last_agent`, `artifacts`), not legacy *Active stage / Last activity* labels.\n- `authorize-destructive-release.md` — `release-notes-template` ships no Authorization section; prescribe adding `## Authorization` on demand with explicit Scope / Rollback / Decider / Approval / Execution / Outcome shape.\n\n### New recipes (3)\n- `add-glossary-term.md` — wraps `/glossary:new` per ADR-0010.\n- `run-doctor.md` — `npm run doctor` preflight, ten checks listed.\n- `open-pr.md` — worktree → push → PR with verify-gate gate.\n\n### Hub polish (`docs/README.md`)\n- Tutorial description now points at `docs/glossary/tracer-bullet.md` (was: README glossary).\n- How-to section lists 17 recipes with four common starting points; full grouped list lives in the index.\n- Dual-purpose Reference+How-to converted to a side-by-side table for clarity.\n- Per-quadrant `Quadrant last reviewed: 2026-04-28` stamps added.\n\n### Tutorial enrichment\nInline 3–5 line sample artifact excerpts at Stages 0, 1, 3, 6, 11 (`workflow-state.md`, `idea.md`, `requirements.md`, `tasks.md`, `retrospective.md`). Sample reader answers at the Stage 1 and Stage 11 conversational gates.\n\n### Constitution audit (F)\nEvery recipe + tutorial article reference verified against `memory/constitution.md` (I–X). Article numbers spelled out in prose so anchor slug variants do not break the link.\n\n## Test plan\n\n- [x] `npm run verify` — green (8.4s, all checks pass).\n- [x] Constitution article references match the live `memory/constitution.md`.\n- [x] Recipe section references match live templates (`prd-template.md`, `adr-template.md`, `test-report-template.md`, `retrospective-template.md`, `workflow-state-template.md`, `release-notes-template.md`).\n- [x] Slash commands referenced in recipes resolve to real files in `.claude/commands/`.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
    "created_at": "2026-04-28T20:21:55Z",
    "updated_at": "2026-04-28T20:34:29Z",
    "closed_at": "2026-04-28T20:34:26Z",
    "merged_at": "2026-04-28T20:34:26Z",
    "merge_commit_sha": "4ae5595ad51305449264623671d30ff4192ee6e6",
    "assignees": [],
    "requested_reviewers": [],
    "requested_teams": [],
    "labels": [],
    "milestone": null,
    "draft": false,
    "commits_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/46/commits",
    "review_comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/46/comments",
    "review_comment_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments{/number}",
    "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/46/comments",
    "statuses_url": "https://api.github.com/repos/Luis85/agentic-workflow/statuses/d5049421b0405fadfcd2f8fca07eef4ebf81148e",
    "head": {
      "label": "Luis85:docs/desk-check-recipes-and-polish",
      "ref": "docs/desk-check-recipes-and-polish",
      "sha": "d5049421b0405fadfcd2f8fca07eef4ebf81148e",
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
      "repo": {
        "id": 1221931328,
        "node_id": "R_kgDOSNUxQA",
        "name": "agentic-workflow",
        "full_name": "Luis85/agentic-workflow",
        "private": false,
        "owner": {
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
        "html_url": "https://github.com/Luis85/agentic-workflow",
        "description": "Specorator Workflow - spec-driven, agentic development workflow template for Claude Code. Specs first, code second.",
        "fork": false,
        "url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "forks_url": "https://api.github.com/repos/Luis85/agentic-workflow/forks",
        "keys_url": "https://api.github.com/repos/Luis85/agentic-workflow/keys{/key_id}",
        "collaborators_url": "https://api.github.com/repos/Luis85/agentic-workflow/collaborators{/collaborator}",
        "teams_url": "https://api.github.com/repos/Luis85/agentic-workflow/teams",
        "hooks_url": "https://api.github.com/repos/Luis85/agentic-workflow/hooks",
        "issue_events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events{/number}",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/events",
        "assignees_url": "https://api.github.com/repos/Luis85/agentic-workflow/assignees{/user}",
        "branches_url": "https://api.github.com/repos/Luis85/agentic-workflow/branches{/branch}",
        "tags_url": "https://api.github.com/repos/Luis85/agentic-workflow/tags",
        "blobs_url": "https://api.github.com/repos/Luis85/agentic-workflow/git/blobs{/sha}",
        "git_tags_url": "https://api.github.com/repos/Luis85/agentic-workflow/git/tags{/sha}",
        "git_refs_url": "https://api.github.com/repos/Luis85/agentic-workflow/git/refs{/sha}",
        "trees_url": "https://api.github.com/repos/Luis85/agentic-workflow/git/trees{/sha}",
        "statuses_url": "https://api.github.com/repos/Luis85/agentic-workflow/statuses/{sha}",
        "languages_url": "https://api.github.com/repos/Luis85/agentic-workflow/languages",
        "stargazers_url": "https://api.github.com/repos/Luis85/agentic-workflow/stargazers",
        "contributors_url": "https://api.github.com/repos/Luis85/agentic-workflow/contributors",
        "subscribers_url": "https://api.github.com/repos/Luis85/agentic-workflow/subscribers",
        "subscription_url": "https://api.github.com/repos/Luis85/agentic-workflow/subscription",
        "commits_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits{/sha}",
        "git_commits_url": "https://api.github.com/repos/Luis85/agentic-workflow/git/commits{/sha}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/comments{/number}",
        "issue_comment_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/comments{/number}",
        "contents_url": "https://api.github.com/repos/Luis85/agentic-workflow/contents/{+path}",
        "compare_url": "https://api.github.com/repos/Luis85/agentic-workflow/compare/{base}...{head}",
        "merges_url": "https://api.github.com/repos/Luis85/agentic-workflow/merges",
        "archive_url": "https://api.github.com/repos/Luis85/agentic-workflow/{archive_format}{/ref}",
        "downloads_url": "https://api.github.com/repos/Luis85/agentic-workflow/downloads",
        "issues_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues{/number}",
        "pulls_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls{/number}",
        "milestones_url": "https://api.github.com/repos/Luis85/agentic-workflow/milestones{/number}",
        "notifications_url": "https://api.github.com/repos/Luis85/agentic-workflow/notifications{?since,all,participating}",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/labels{/name}",
        "releases_url": "https://api.github.com/repos/Luis85/agentic-workflow/releases{/id}",
        "deployments_url": "https://api.github.com/repos/Luis85/agentic-workflow/deployments",
        "created_at": "2026-04-26T21:29:00Z",
        "updated_at": "2026-05-08T12:38:10Z",
        "pushed_at": "2026-05-08T12:49:38Z",
        "git_url": "git://github.com/Luis85/agentic-workflow.git",
        "ssh_url": "git@github.com:Luis85/agentic-workflow.git",
        "clone_url": "https://github.com/Luis85/agentic-workflow.git",
        "svn_url": "https://github.com/Luis85/agentic-workflow",
        "homepage": "https://luis85.github.io/agentic-workflow/",
        "size": 4439,
        "stargazers_count": 0,
        "watchers_count": 0,
        "language": "TypeScript",
        "has_issues": true,
        "has_projects": false,
        "has_downloads": true,
        "has_wiki": false,
        "has_pages": true,
        "has_discussions": false,
        "forks_count": 0,
        "mirror_url": null,
        "archived": false,
        "disabled": false,
        "open_issues_count": 33,
        "license": {
          "key": "mit",
          "name": "MIT License",
          "spdx_id": "MIT",
          "url": "https://api.github.com/licenses/mit",
          "node_id": "MDc6TGljZW5zZTEz"
        },
        "allow_forking": true,
        "is_template": false,
        "web_commit_signoff_required": false,
        "has_pull_requests": true,
        "pull_request_creation_policy": "all",
        "topics": [
          "agentic-development",
          "ai-workflow",
          "claude-ai",
          "spec-driven-development",
          "workflow-template"
        ],
        "visibility": "public",
        "forks": 0,
        "open_issues": 33,
        "watchers": 0,
        "default_branch": "develop"
      }
    },
    "base": {
      "label": "Luis85:main",
      "ref": "main",
      "sha": "1c65a70c595c3c7a49b53c7804be35a5d41b1a0c",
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
      "repo": {
        "id": 1221931328,
        "node_id": "R_kgDOSNUxQA",
        "name": "agentic-workflow",
        "full_name": "Luis85/agentic-workflow",
        "private": false,
        "owner": {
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
        "html_url": "https://github.com/Luis85/agentic-workflow",
        "description": "Specorator Workflow - spec-driven, agentic development workflow template for Claude Code. Specs first, code second.",
        "fork": false,
        "url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "forks_url": "https://api.github.com/repos/Luis85/agentic-workflow/forks",
        "keys_url": "https://api.github.com/repos/Luis85/agentic-workflow/keys{/key_id}",
        "collaborators_url": "https://api.github.com/repos/Luis85/agentic-workflow/collaborators{/collaborator}",
        "teams_url": "https://api.github.com/repos/Luis85/agentic-workflow/teams",
        "hooks_url": "https://api.github.com/repos/Luis85/agentic-workflow/hooks",
        "issue_events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events{/number}",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/events",
        "assignees_url": "https://api.github.com/repos/Luis85/agentic-workflow/assignees{/user}",
        "branches_url": "https://api.github.com/repos/Luis85/agentic-workflow/branches{/branch}",
        "tags_url": "https://api.github.com/repos/Luis85/agentic-workflow/tags",
        "blobs_url": "https://api.github.com/repos/Luis85/agentic-workflow/git/blobs{/sha}",
        "git_tags_url": "https://api.github.com/repos/Luis85/agentic-workflow/git/tags{/sha}",
        "git_refs_url": "https://api.github.com/repos/Luis85/agentic-workflow/git/refs{/sha}",
        "trees_url": "https://api.github.com/repos/Luis85/agentic-workflow/git/trees{/sha}",
        "statuses_url": "https://api.github.com/repos/Luis85/agentic-workflow/statuses/{sha}",
        "languages_url": "https://api.github.com/repos/Luis85/agentic-workflow/languages",
        "stargazers_url": "https://api.github.com/repos/Luis85/agentic-workflow/stargazers",
        "contributors_url": "https://api.github.com/repos/Luis85/agentic-workflow/contributors",
        "subscribers_url": "https://api.github.com/repos/Luis85/agentic-workflow/subscribers",
        "subscription_url": "https://api.github.com/repos/Luis85/agentic-workflow/subscription",
        "commits_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits{/sha}",
        "git_commits_url": "https://api.github.com/repos/Luis85/agentic-workflow/git/commits{/sha}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/comments{/number}",
        "issue_comment_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/comments{/number}",
        "contents_url": "https://api.github.com/repos/Luis85/agentic-workflow/contents/{+path}",
        "compare_url": "https://api.github.com/repos/Luis85/agentic-workflow/compare/{base}...{head}",
        "merges_url": "https://api.github.com/repos/Luis85/agentic-workflow/merges",
        "archive_url": "https://api.github.com/repos/Luis85/agentic-workflow/{archive_format}{/ref}",
        "downloads_url": "https://api.github.com/repos/Luis85/agentic-workflow/downloads",
        "issues_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues{/number}",
        "pulls_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls{/number}",
        "milestones_url": "https://api.github.com/repos/Luis85/agentic-workflow/milestones{/number}",
        "notifications_url": "https://api.github.com/repos/Luis85/agentic-workflow/notifications{?since,all,participating}",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/labels{/name}",
        "releases_url": "https://api.github.com/repos/Luis85/agentic-workflow/releases{/id}",
        "deployments_url": "https://api.github.com/repos/Luis85/agentic-workflow/deployments",
        "created_at": "2026-04-26T21:29:00Z",
        "updated_at": "2026-05-08T12:38:10Z",
        "pushed_at": "2026-05-08T12:49:38Z",
        "git_url": "git://github.com/Luis85/agentic-workflow.git",
        "ssh_url": "git@github.com:Luis85/agentic-workflow.git",
        "clone_url": "https://github.com/Luis85/agentic-workflow.git",
        "svn_url": "https://github.com/Luis85/agentic-workflow",
        "homepage": "https://luis85.github.io/agentic-workflow/",
        "size": 4439,
        "stargazers_count": 0,
        "watchers_count": 0,
        "language": "TypeScript",
        "has_issues": true,
        "has_projects": false,
        "has_downloads": true,
        "has_wiki": false,
        "has_pages": true,
        "has_discussions": false,
        "forks_count": 0,
        "mirror_url": null,
        "archived": false,
        "disabled": false,
        "open_issues_count": 33,
        "license": {
          "key": "mit",
          "name": "MIT License",
          "spdx_id": "MIT",
          "url": "https://api.github.com/licenses/mit",
          "node_id": "MDc6TGljZW5zZTEz"
        },
        "allow_forking": true,
        "is_template": false,
        "web_commit_signoff_required": false,
        "has_pull_requests": true,
        "pull_request_creation_policy": "all",
        "topics": [
          "agentic-development",
          "ai-workflow",
          "claude-ai",
          "spec-driven-development",
          "workflow-template"
        ],
        "visibility": "public",
        "forks": 0,
        "open_issues": 33,
        "watchers": 0,
        "default_branch": "develop"
      }
    },
    "_links": {
      "self": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/46"
      },
      "html": {
        "href": "https://github.com/Luis85/agentic-workflow/pull/46"
      },
      "issue": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/issues/46"
      },
      "comments": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/issues/46/comments"
      },
      "review_comments": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/46/comments"
      },
      "review_comment": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments{/number}"
      },
      "commits": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/46/commits"
      },
      "statuses": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/statuses/d5049421b0405fadfcd2f8fca07eef4ebf81148e"
      }
    },
    "author_association": "OWNER",
    "auto_merge": null,
    "assignee": null,
    "active_lock_reason": null,
    "commits": 2,
    "changed_files": 20,
    "additions": 385,
    "deletions": 57
  },
  "comments": [],
  "events": [
    {
      "id": 24964601177,
      "node_id": "HRDE_lADOSNUxQM8AAAABAwpj788AAAAF0AGVWQ",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/24964601177",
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
      "event": "head_ref_deleted",
      "commit_id": null,
      "commit_url": null,
      "created_at": "2026-04-28T20:34:29Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/46",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/46/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/46/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/46/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/46",
        "id": 4345979887,
        "node_id": "PR_kwDOSNUxQM7WekXw",
        "number": 46,
        "title": "docs: desk-check recipes, add 3 new ones, polish hub and tutorial",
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
        "labels": [],
        "state": "closed",
        "locked": false,
        "assignees": [],
        "milestone": null,
        "comments": 0,
        "created_at": "2026-04-28T20:21:55Z",
        "updated_at": "2026-04-28T20:34:29Z",
        "closed_at": "2026-04-28T20:34:26Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/46",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/46",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/46.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/46.patch",
          "merged_at": "2026-04-28T20:34:26Z"
        },
        "body": "## Summary\n\nDesk-validate every Diátaxis user-doc against templates, `/spec:*` commands, agent definitions, and constitution at commit `81ef60a` — patch drift, fill gaps, stamp each recipe with a `Last desk-checked` footer. No live workflow run; pure desk validation.\n\n**Stack:** A (desk-check 14 recipes) + B (3 new recipes) + C (tutorial samples) + D (hub polish) + E (EARS inline table) + F (constitution audit).\n\n### Drift fixes (6 recipes)\n- `add-adr.md` — list real ADR template sections (Considered options, not *Alternatives considered*; add Compliance and References).\n- `write-ears-requirement.md` — match `prd-template`'s `### REQ-…` heading shape with the bullet block; add inline 5-row EARS pattern table.\n- `trace-failing-test.md` — reference `test-report-template`'s structured Failure block (Severity / Suspected root cause), not a non-existent `Notes:` field.\n- `run-retrospective.md` — name all seven retrospective sections, not three.\n- `resume-paused-feature.md` — reference real `workflow-state` frontmatter (`current_stage`, `status`, `last_updated`, `last_agent`, `artifacts`), not legacy *Active stage / Last activity* labels.\n- `authorize-destructive-release.md` — `release-notes-template` ships no Authorization section; prescribe adding `## Authorization` on demand with explicit Scope / Rollback / Decider / Approval / Execution / Outcome shape.\n\n### New recipes (3)\n- `add-glossary-term.md` — wraps `/glossary:new` per ADR-0010.\n- `run-doctor.md` — `npm run doctor` preflight, ten checks listed.\n- `open-pr.md` — worktree → push → PR with verify-gate gate.\n\n### Hub polish (`docs/README.md`)\n- Tutorial description now points at `docs/glossary/tracer-bullet.md` (was: README glossary).\n- How-to section lists 17 recipes with four common starting points; full grouped list lives in the index.\n- Dual-purpose Reference+How-to converted to a side-by-side table for clarity.\n- Per-quadrant `Quadrant last reviewed: 2026-04-28` stamps added.\n\n### Tutorial enrichment\nInline 3–5 line sample artifact excerpts at Stages 0, 1, 3, 6, 11 (`workflow-state.md`, `idea.md`, `requirements.md`, `tasks.md`, `retrospective.md`). Sample reader answers at the Stage 1 and Stage 11 conversational gates.\n\n### Constitution audit (F)\nEvery recipe + tutorial article reference verified against `memory/constitution.md` (I–X). Article numbers spelled out in prose so anchor slug variants do not break the link.\n\n## Test plan\n\n- [x] `npm run verify` — green (8.4s, all checks pass).\n- [x] Constitution article references match the live `memory/constitution.md`.\n- [x] Recipe section references match live templates (`prd-template.md`, `adr-template.md`, `test-report-template.md`, `retrospective-template.md`, `workflow-state-template.md`, `release-notes-template.md`).\n- [x] Slash commands referenced in recipes resolve to real files in `.claude/commands/`.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/46/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/46/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 24964599927,
      "node_id": "CE_lADOSNUxQM8AAAABAwpj788AAAAF0AGQdw",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/24964599927",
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
      "created_at": "2026-04-28T20:34:26Z",
      "state_reason": null,
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/46",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/46/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/46/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/46/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/46",
        "id": 4345979887,
        "node_id": "PR_kwDOSNUxQM7WekXw",
        "number": 46,
        "title": "docs: desk-check recipes, add 3 new ones, polish hub and tutorial",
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
        "labels": [],
        "state": "closed",
        "locked": false,
        "assignees": [],
        "milestone": null,
        "comments": 0,
        "created_at": "2026-04-28T20:21:55Z",
        "updated_at": "2026-04-28T20:34:29Z",
        "closed_at": "2026-04-28T20:34:26Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/46",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/46",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/46.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/46.patch",
          "merged_at": "2026-04-28T20:34:26Z"
        },
        "body": "## Summary\n\nDesk-validate every Diátaxis user-doc against templates, `/spec:*` commands, agent definitions, and constitution at commit `81ef60a` — patch drift, fill gaps, stamp each recipe with a `Last desk-checked` footer. No live workflow run; pure desk validation.\n\n**Stack:** A (desk-check 14 recipes) + B (3 new recipes) + C (tutorial samples) + D (hub polish) + E (EARS inline table) + F (constitution audit).\n\n### Drift fixes (6 recipes)\n- `add-adr.md` — list real ADR template sections (Considered options, not *Alternatives considered*; add Compliance and References).\n- `write-ears-requirement.md` — match `prd-template`'s `### REQ-…` heading shape with the bullet block; add inline 5-row EARS pattern table.\n- `trace-failing-test.md` — reference `test-report-template`'s structured Failure block (Severity / Suspected root cause), not a non-existent `Notes:` field.\n- `run-retrospective.md` — name all seven retrospective sections, not three.\n- `resume-paused-feature.md` — reference real `workflow-state` frontmatter (`current_stage`, `status`, `last_updated`, `last_agent`, `artifacts`), not legacy *Active stage / Last activity* labels.\n- `authorize-destructive-release.md` — `release-notes-template` ships no Authorization section; prescribe adding `## Authorization` on demand with explicit Scope / Rollback / Decider / Approval / Execution / Outcome shape.\n\n### New recipes (3)\n- `add-glossary-term.md` — wraps `/glossary:new` per ADR-0010.\n- `run-doctor.md` — `npm run doctor` preflight, ten checks listed.\n- `open-pr.md` — worktree → push → PR with verify-gate gate.\n\n### Hub polish (`docs/README.md`)\n- Tutorial description now points at `docs/glossary/tracer-bullet.md` (was: README glossary).\n- How-to section lists 17 recipes with four common starting points; full grouped list lives in the index.\n- Dual-purpose Reference+How-to converted to a side-by-side table for clarity.\n- Per-quadrant `Quadrant last reviewed: 2026-04-28` stamps added.\n\n### Tutorial enrichment\nInline 3–5 line sample artifact excerpts at Stages 0, 1, 3, 6, 11 (`workflow-state.md`, `idea.md`, `requirements.md`, `tasks.md`, `retrospective.md`). Sample reader answers at the Stage 1 and Stage 11 conversational gates.\n\n### Constitution audit (F)\nEvery recipe + tutorial article reference verified against `memory/constitution.md` (I–X). Article numbers spelled out in prose so anchor slug variants do not break the link.\n\n## Test plan\n\n- [x] `npm run verify` — green (8.4s, all checks pass).\n- [x] Constitution article references match the live `memory/constitution.md`.\n- [x] Recipe section references match live templates (`prd-template.md`, `adr-template.md`, `test-report-template.md`, `retrospective-template.md`, `workflow-state-template.md`, `release-notes-template.md`).\n- [x] Slash commands referenced in recipes resolve to real files in `.claude/commands/`.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/46/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/46/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 24964599870,
      "node_id": "ME_lADOSNUxQM8AAAABAwpj788AAAAF0AGQPg",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/24964599870",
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
      "event": "merged",
      "commit_id": "4ae5595ad51305449264623671d30ff4192ee6e6",
      "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/4ae5595ad51305449264623671d30ff4192ee6e6",
      "created_at": "2026-04-28T20:34:26Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/46",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/46/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/46/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/46/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/46",
        "id": 4345979887,
        "node_id": "PR_kwDOSNUxQM7WekXw",
        "number": 46,
        "title": "docs: desk-check recipes, add 3 new ones, polish hub and tutorial",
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
        "labels": [],
        "state": "closed",
        "locked": false,
        "assignees": [],
        "milestone": null,
        "comments": 0,
        "created_at": "2026-04-28T20:21:55Z",
        "updated_at": "2026-04-28T20:34:29Z",
        "closed_at": "2026-04-28T20:34:26Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/46",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/46",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/46.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/46.patch",
          "merged_at": "2026-04-28T20:34:26Z"
        },
        "body": "## Summary\n\nDesk-validate every Diátaxis user-doc against templates, `/spec:*` commands, agent definitions, and constitution at commit `81ef60a` — patch drift, fill gaps, stamp each recipe with a `Last desk-checked` footer. No live workflow run; pure desk validation.\n\n**Stack:** A (desk-check 14 recipes) + B (3 new recipes) + C (tutorial samples) + D (hub polish) + E (EARS inline table) + F (constitution audit).\n\n### Drift fixes (6 recipes)\n- `add-adr.md` — list real ADR template sections (Considered options, not *Alternatives considered*; add Compliance and References).\n- `write-ears-requirement.md` — match `prd-template`'s `### REQ-…` heading shape with the bullet block; add inline 5-row EARS pattern table.\n- `trace-failing-test.md` — reference `test-report-template`'s structured Failure block (Severity / Suspected root cause), not a non-existent `Notes:` field.\n- `run-retrospective.md` — name all seven retrospective sections, not three.\n- `resume-paused-feature.md` — reference real `workflow-state` frontmatter (`current_stage`, `status`, `last_updated`, `last_agent`, `artifacts`), not legacy *Active stage / Last activity* labels.\n- `authorize-destructive-release.md` — `release-notes-template` ships no Authorization section; prescribe adding `## Authorization` on demand with explicit Scope / Rollback / Decider / Approval / Execution / Outcome shape.\n\n### New recipes (3)\n- `add-glossary-term.md` — wraps `/glossary:new` per ADR-0010.\n- `run-doctor.md` — `npm run doctor` preflight, ten checks listed.\n- `open-pr.md` — worktree → push → PR with verify-gate gate.\n\n### Hub polish (`docs/README.md`)\n- Tutorial description now points at `docs/glossary/tracer-bullet.md` (was: README glossary).\n- How-to section lists 17 recipes with four common starting points; full grouped list lives in the index.\n- Dual-purpose Reference+How-to converted to a side-by-side table for clarity.\n- Per-quadrant `Quadrant last reviewed: 2026-04-28` stamps added.\n\n### Tutorial enrichment\nInline 3–5 line sample artifact excerpts at Stages 0, 1, 3, 6, 11 (`workflow-state.md`, `idea.md`, `requirements.md`, `tasks.md`, `retrospective.md`). Sample reader answers at the Stage 1 and Stage 11 conversational gates.\n\n### Constitution audit (F)\nEvery recipe + tutorial article reference verified against `memory/constitution.md` (I–X). Article numbers spelled out in prose so anchor slug variants do not break the link.\n\n## Test plan\n\n- [x] `npm run verify` — green (8.4s, all checks pass).\n- [x] Constitution article references match the live `memory/constitution.md`.\n- [x] Recipe section references match live templates (`prd-template.md`, `adr-template.md`, `test-report-template.md`, `retrospective-template.md`, `workflow-state-template.md`, `release-notes-template.md`).\n- [x] Slash commands referenced in recipes resolve to real files in `.claude/commands/`.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/46/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/46/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    }
  ],
  "reviews": [
    {
      "id": 4192155578,
      "node_id": "PRR_kwDOSNUxQM753ze6",
      "user": {
        "login": "chatgpt-codex-connector[bot]",
        "id": 199175422,
        "node_id": "BOT_kgDOC98s_g",
        "avatar_url": "https://avatars.githubusercontent.com/in/1144995?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D",
        "html_url": "https://github.com/apps/chatgpt-codex-connector",
        "followers_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/followers",
        "following_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/following{/other_user}",
        "gists_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/starred{/owner}{/repo}",
        "subscriptions_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/subscriptions",
        "organizations_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/orgs",
        "repos_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/repos",
        "events_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/events{/privacy}",
        "received_events_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/received_events",
        "type": "Bot",
        "user_view_type": "public",
        "site_admin": false
      },
      "body": "\n### 💡 Codex Review\n\nHere are some automated review suggestions for this pull request.\n\n**Reviewed commit:** `59b2dbaec1`\n    \n\n<details> <summary>ℹ️ About Codex in GitHub</summary>\n<br/>\n\n[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you\n- Open a pull request for review\n- Mark a draft as ready\n- Comment \"@codex review\".\n\nIf Codex has suggestions, it will comment; otherwise it will react with 👍.\n\n\n\n\nCodex can also answer questions or update the PR. Try commenting \"@codex address that feedback\".\n            \n</details>",
      "state": "COMMENTED",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/46#pullrequestreview-4192155578",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/46",
      "author_association": "NONE",
      "_links": {
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/46#pullrequestreview-4192155578"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/46"
        }
      },
      "submitted_at": "2026-04-28T20:26:26Z",
      "commit_id": "59b2dbaec1e8bd336902689478badeb09cb6f452"
    }
  ],
  "reviewComments": [
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3156975071",
      "pull_request_review_id": 4192155578,
      "id": 3156975071,
      "node_id": "PRRC_kwDOSNUxQM68K53f",
      "diff_hunk": "@@ -0,0 +1,39 @@\n+# How to open a pull request from a worktree\n+\n+**Goal:** take a topic branch from a `.worktrees/<slug>/` checkout to an open PR on GitHub, with the verify gate green and one concern per PR.\n+\n+**When to use:** you've finished a unit of work on a topic branch and need it reviewed and merged. Use this every time — there is no \"small enough to skip the PR\" case.\n+\n+**Prerequisites:**\n+\n+- Working tree under `.worktrees/<slug>/` on a topic branch (prefix `feat/`, `fix/`, `refactor/`, `chore/`, or `docs/`).\n+- Commits scoped to one concern. If the diff is two concerns, split it before pushing.\n+- `gh` CLI authenticated, OR willingness to open the PR in the browser at the URL `git push` prints.\n+\n+## Steps\n+\n+1. Confirm you are on the right branch and worktree — `git worktree list` and `git branch --show-current`. The branch name must match the `.worktrees/<slug>/` directory name (slug only, prefix optional).\n+2. Make sure your commits follow the project's message convention — imperative mood, reference IDs where relevant. Example — `feat(auth): add T-AUTH-014 password reset`. See [`AGENTS.md`](../../AGENTS.md) → \"Repo conventions\".\n+3. Run the verify gate — `npm run verify`. It must exit 0 before you push. See [`run-verify-gate.md`](./run-verify-gate.md). Never `--no-verify`.\n+4. Push — `git push -u origin HEAD`. The `-u` sets upstream so future pushes are bare `git push`. The deny list in [`.claude/settings.json`](../../.claude/settings.json) blocks pushes to `main` / `develop`; topic branches are allowed.\n+5. Open the PR. Two equivalent options:\n+   - **`gh` CLI** — `gh pr create --base main --title \"<imperative summary>\" --body \"$(cat <<'EOF'\\n## Summary\\n- bullet 1\\n- bullet 2\\n\\n## Test plan\\n- [ ] verify gate green\\n- [ ] <other checks>\\nEOF\\n)\"`. Replace `main` with `develop` if your project uses Shape B in [`docs/branching.md`](../branching.md).",
      "path": "docs/how-to/open-pr.md",
      "commit_id": "59b2dbaec1e8bd336902689478badeb09cb6f452",
      "original_commit_id": "59b2dbaec1e8bd336902689478badeb09cb6f452",
      "user": {
        "login": "chatgpt-codex-connector[bot]",
        "id": 199175422,
        "node_id": "BOT_kgDOC98s_g",
        "avatar_url": "https://avatars.githubusercontent.com/in/1144995?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D",
        "html_url": "https://github.com/apps/chatgpt-codex-connector",
        "followers_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/followers",
        "following_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/following{/other_user}",
        "gists_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/starred{/owner}{/repo}",
        "subscriptions_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/subscriptions",
        "organizations_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/orgs",
        "repos_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/repos",
        "events_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/events{/privacy}",
        "received_events_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/received_events",
        "type": "Bot",
        "user_view_type": "public",
        "site_admin": false
      },
      "body": "**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Replace malformed `gh pr create` example**\n\nThe `gh` CLI example is not runnable as written because the heredoc is encoded with literal `\\n` sequences inside an inline command; when pasted into Bash it produces an unterminated heredoc warning and breaks the `--body` construction instead of creating the PR body text. Since this is the primary scripted path in the recipe, readers following the doc will hit a command error unless they switch to the browser fallback.\n\nUseful? React with 👍 / 👎.",
      "created_at": "2026-04-28T20:26:26Z",
      "updated_at": "2026-04-28T20:26:26Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/46#discussion_r3156975071",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/46",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3156975071"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/46#discussion_r3156975071"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/46"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3156975071/reactions",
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
      "start_line": null,
      "original_start_line": null,
      "start_side": null,
      "line": null,
      "original_line": 20,
      "side": "RIGHT",
      "author_association": "NONE",
      "original_position": 20,
      "position": 1,
      "subject_type": "line"
    }
  ]
}
```

</details>
