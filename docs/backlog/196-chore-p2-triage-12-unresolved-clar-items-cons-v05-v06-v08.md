---
number: 196
kind: issue
type: issue
type_locked: false
title: "chore(P2): Triage 12 unresolved CLAR-* items (CONS/V05/V06/V08/V09)"
aliases:
  - "chore(P2): Triage 12 unresolved CLAR-* items (CONS/V05/V06/V08/V09)"
state: closed
state_reason: completed
url: https://github.com/Luis85/agentic-workflow/issues/196
author: Luis85
labels:
  - enhancement
  - P2
milestone: null
assignees: []
created_at: 2026-05-02T11:41:22Z
updated_at: 2026-05-02T19:44:45Z
closed_at: 2026-05-02T19:44:45Z
comments_count: 2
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
  - enhancement
  - P2
  - kind/issue
  - type/issue
  - status/cancelled
---

# chore(P2): Triage 12 unresolved CLAR-* items (CONS/V05/V06/V08/V09)

Source: https://github.com/Luis85/agentic-workflow/issues/196

## Body

**Severity:** P2 — 12 unresolved CLAR-* items blocking downstream work.

## Resolution

Resolved by PR #235 on 2026-05-02. All tracked `CLAR-*` checklist items from CONS, V05, V06, V08, and V09 are now answered or already resolved in their owning `workflow-state.md` files. Repository quality metrics report zero open clarification signals.

## Inventory (2026-05-02)

| ID | Topic | Resolution |
|---|---|---|
| CLAR-CONS-001 | Historical workflow evidence | Template-era exceptions; no invented backfill. New completed workflows require evidence or approved exception marker. |
| CLAR-CONS-002 | Clarification debt vs. new release work | Active release-blocking clarification debt first; then v0.6 unblockers, v0.7.1/Zod, v0.8/v0.9. |
| CLAR-V05-003 | First publish: draft/pre-release only? | Resolved before PR #235: draft + prerelease first, then stable publish. |
| CLAR-V06-001 | Full cross-tool adapter set vs. thin set | Thin first-class v0.6 set: Claude Code baseline, Codex, Copilot, and one Cursor/Aider-style editor-agent path. |
| CLAR-V06-002 | Agentic security: new track vs. QA extension | Resolved by ADR-0026: QA/reviewer extension, not a new track. |
| CLAR-V06-003 | Golden path: CI-automated vs. maintainer-run | Maintainer-run evidence plus CI validation of artifacts/scripts first; full CI automation deferred. |
| CLAR-V08-001 | Astro default vs. generator-neutral | Astro default; no generator-neutral adapter layer in v0.8. |
| CLAR-V08-002 | `sites/index.html` canonical source vs. generated | Canonical source moves to Markdown/content plus Astro source; generated output is build/deploy output. |
| CLAR-V08-003 | Generator default vs. opt-in scaffold | Specorator can use it by default; downstream adopters get it as opt-in scaffold. |
| CLAR-V09-001 | Stakeholder sparring artifact shape | Single append-oriented `roadmaps/<slug>/stakeholder-sparring.md`. |
| CLAR-V09-002 | Command vs. skill surface | Both `/roadmap:spar` command and reusable skill/manual flow. |
| CLAR-V09-003 | Past-conversation source policy | Committed artifacts, logs, issue/PR comments, and human-approved summaries by default; raw/private transcripts require explicit session approval. |

## Acceptance

- [x] Triage session — decide priority order.
- [x] For each CLAR: answer or explicit defer with rationale.
- [x] Clarification answers logged in respective `specs/<plan>/workflow-state.md` files.
- [x] Unblocked PRs/tasks can restart.

## Pointers

- PR #235
- `specs/version-0-5-plan/workflow-state.md`
- `specs/version-0-6-plan/workflow-state.md`
- `specs/version-0-8-plan/workflow-state.md`
- `specs/version-0-9-plan/workflow-state.md`
- `specs/project-consistency-hardening/workflow-state.md`

## Comments

### Comment 4363989425

- Author: Luis85
- Created: 2026-05-02T14:09:52Z
- Updated: 2026-05-02T14:09:52Z
- URL: https://github.com/Luis85/agentic-workflow/issues/196#issuecomment-4363989425

Triage pass completed 2026-05-02. I did not patch workflow-state answers because these are human intent / product-scope decisions under the constitution.

Recommended decision order:

1. `CLAR-V05-003` — first publish mode. Blocks v0.5 dry-run / stable release path directly.
2. `CLAR-CONS-002` — priority ordering across clarification debt vs. new release work. This governs the rest of this list.
3. `CLAR-V06-003` — golden path CI automation vs. maintainer-run evidence. This affects proof-first v0.6 implementation sequencing.
4. `CLAR-V06-001` — full cross-tool adapter set vs. Claude Code + Codex + Copilot first. PR #219 adds walkthrough docs, but native adapter scope still needs this decision.
5. `CLAR-V06-002` — agentic security as track, QA extension, or both. Scope decision before implementing security artifacts.
6. `CLAR-V08-001` / `CLAR-V08-002` / `CLAR-V08-003` — product-page generator stack, canonical source, and downstream default. Needed before v0.8 implementation starts.
7. `CLAR-V09-001` / `CLAR-V09-002` / `CLAR-V09-003` — stakeholder sparring artifact shape, command/skill surface, and source policy. Needed before v0.9 implementation starts.
8. `CLAR-CONS-001` — historical workflow evidence backfill vs. template-era exceptions. Important consistency work, but not blocking the active release path unless CONS-002 says consistency debt comes first.

Suggested next human action: answer item 1 first, then item 2. After that I can patch the relevant `workflow-state.md` resolved-clarifications blocks and resume unblocked implementation work.

### Comment 4364559680

- Author: Luis85
- Created: 2026-05-02T19:29:34Z
- Updated: 2026-05-02T19:29:34Z
- URL: https://github.com/Luis85/agentic-workflow/issues/196#issuecomment-4364559680

Decision slate approved and recorded in draft PR #235: https://github.com/Luis85/agentic-workflow/pull/235

This PR resolves the remaining tracked workflow-state `CLAR-*` checklist items across CONS, V06, V08, and V09, and updates the quality-metrics test that previously depended on live open clarification debt.

Verification on the PR branch:
- `rg -n "^- \\[ \\] CLAR-" specs -g "workflow-state.md"` returned no matches.
- `npm run check:workflow` passed.
- `npm run quality:metrics -- --json` passed with no open clarification signals.
- `npm run test:scripts` passed, 264/264.
- `npm run verify` passed.

## Issue Events

```json
[
  {
    "id": 25097873948,
    "node_id": "CE_lADOSNUxQM8AAAABBGaSkM8AAAAF1_MqHA",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25097873948",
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
    "created_at": "2026-05-02T19:44:45Z",
    "state_reason": null,
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/196",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/196/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/196/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/196/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/issues/196",
      "id": 4368798352,
      "node_id": "I_kwDOSNUxQM8AAAABBGaSkA",
      "number": 196,
      "title": "chore(P2): Triage 12 unresolved CLAR-* items (CONS/V05/V06/V08/V09)",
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
      "comments": 2,
      "created_at": "2026-05-02T11:41:22Z",
      "updated_at": "2026-05-02T19:44:45Z",
      "closed_at": "2026-05-02T19:44:45Z",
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
      "body": "**Severity:** P2 — 12 unresolved CLAR-* items blocking downstream work.\n\n## Resolution\n\nResolved by PR #235 on 2026-05-02. All tracked `CLAR-*` checklist items from CONS, V05, V06, V08, and V09 are now answered or already resolved in their owning `workflow-state.md` files. Repository quality metrics report zero open clarification signals.\n\n## Inventory (2026-05-02)\n\n| ID | Topic | Resolution |\n|---|---|---|\n| CLAR-CONS-001 | Historical workflow evidence | Template-era exceptions; no invented backfill. New completed workflows require evidence or approved exception marker. |\n| CLAR-CONS-002 | Clarification debt vs. new release work | Active release-blocking clarification debt first; then v0.6 unblockers, v0.7.1/Zod, v0.8/v0.9. |\n| CLAR-V05-003 | First publish: draft/pre-release only? | Resolved before PR #235: draft + prerelease first, then stable publish. |\n| CLAR-V06-001 | Full cross-tool adapter set vs. thin set | Thin first-class v0.6 set: Claude Code baseline, Codex, Copilot, and one Cursor/Aider-style editor-agent path. |\n| CLAR-V06-002 | Agentic security: new track vs. QA extension | Resolved by ADR-0026: QA/reviewer extension, not a new track. |\n| CLAR-V06-003 | Golden path: CI-automated vs. maintainer-run | Maintainer-run evidence plus CI validation of artifacts/scripts first; full CI automation deferred. |\n| CLAR-V08-001 | Astro default vs. generator-neutral | Astro default; no generator-neutral adapter layer in v0.8. |\n| CLAR-V08-002 | `sites/index.html` canonical source vs. generated | Canonical source moves to Markdown/content plus Astro source; generated output is build/deploy output. |\n| CLAR-V08-003 | Generator default vs. opt-in scaffold | Specorator can use it by default; downstream adopters get it as opt-in scaffold. |\n| CLAR-V09-001 | Stakeholder sparring artifact shape | Single append-oriented `roadmaps/<slug>/stakeholder-sparring.md`. |\n| CLAR-V09-002 | Command vs. skill surface | Both `/roadmap:spar` command and reusable skill/manual flow. |\n| CLAR-V09-003 | Past-conversation source policy | Committed artifacts, logs, issue/PR comments, and human-approved summaries by default; raw/private transcripts require explicit session approval. |\n\n## Acceptance\n\n- [x] Triage session — decide priority order.\n- [x] For each CLAR: answer or explicit defer with rationale.\n- [x] Clarification answers logged in respective `specs/<plan>/workflow-state.md` files.\n- [x] Unblocked PRs/tasks can restart.\n\n## Pointers\n\n- PR #235\n- `specs/version-0-5-plan/workflow-state.md`\n- `specs/version-0-6-plan/workflow-state.md`\n- `specs/version-0-8-plan/workflow-state.md`\n- `specs/version-0-9-plan/workflow-state.md`\n- `specs/project-consistency-hardening/workflow-state.md`",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/196/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/196/timeline",
      "performed_via_github_app": null,
      "state_reason": "completed",
      "pinned_comment": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25094321078,
    "node_id": "LE_lADOSNUxQM8AAAABBGaSkM8AAAAF17zztg",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25094321078",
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
    "created_at": "2026-05-02T13:41:37Z",
    "label": {
      "name": "P2",
      "color": "d93f0b"
    },
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/196",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/196/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/196/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/196/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/issues/196",
      "id": 4368798352,
      "node_id": "I_kwDOSNUxQM8AAAABBGaSkA",
      "number": 196,
      "title": "chore(P2): Triage 12 unresolved CLAR-* items (CONS/V05/V06/V08/V09)",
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
      "comments": 2,
      "created_at": "2026-05-02T11:41:22Z",
      "updated_at": "2026-05-02T19:44:45Z",
      "closed_at": "2026-05-02T19:44:45Z",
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
      "body": "**Severity:** P2 — 12 unresolved CLAR-* items blocking downstream work.\n\n## Resolution\n\nResolved by PR #235 on 2026-05-02. All tracked `CLAR-*` checklist items from CONS, V05, V06, V08, and V09 are now answered or already resolved in their owning `workflow-state.md` files. Repository quality metrics report zero open clarification signals.\n\n## Inventory (2026-05-02)\n\n| ID | Topic | Resolution |\n|---|---|---|\n| CLAR-CONS-001 | Historical workflow evidence | Template-era exceptions; no invented backfill. New completed workflows require evidence or approved exception marker. |\n| CLAR-CONS-002 | Clarification debt vs. new release work | Active release-blocking clarification debt first; then v0.6 unblockers, v0.7.1/Zod, v0.8/v0.9. |\n| CLAR-V05-003 | First publish: draft/pre-release only? | Resolved before PR #235: draft + prerelease first, then stable publish. |\n| CLAR-V06-001 | Full cross-tool adapter set vs. thin set | Thin first-class v0.6 set: Claude Code baseline, Codex, Copilot, and one Cursor/Aider-style editor-agent path. |\n| CLAR-V06-002 | Agentic security: new track vs. QA extension | Resolved by ADR-0026: QA/reviewer extension, not a new track. |\n| CLAR-V06-003 | Golden path: CI-automated vs. maintainer-run | Maintainer-run evidence plus CI validation of artifacts/scripts first; full CI automation deferred. |\n| CLAR-V08-001 | Astro default vs. generator-neutral | Astro default; no generator-neutral adapter layer in v0.8. |\n| CLAR-V08-002 | `sites/index.html` canonical source vs. generated | Canonical source moves to Markdown/content plus Astro source; generated output is build/deploy output. |\n| CLAR-V08-003 | Generator default vs. opt-in scaffold | Specorator can use it by default; downstream adopters get it as opt-in scaffold. |\n| CLAR-V09-001 | Stakeholder sparring artifact shape | Single append-oriented `roadmaps/<slug>/stakeholder-sparring.md`. |\n| CLAR-V09-002 | Command vs. skill surface | Both `/roadmap:spar` command and reusable skill/manual flow. |\n| CLAR-V09-003 | Past-conversation source policy | Committed artifacts, logs, issue/PR comments, and human-approved summaries by default; raw/private transcripts require explicit session approval. |\n\n## Acceptance\n\n- [x] Triage session — decide priority order.\n- [x] For each CLAR: answer or explicit defer with rationale.\n- [x] Clarification answers logged in respective `specs/<plan>/workflow-state.md` files.\n- [x] Unblocked PRs/tasks can restart.\n\n## Pointers\n\n- PR #235\n- `specs/version-0-5-plan/workflow-state.md`\n- `specs/version-0-6-plan/workflow-state.md`\n- `specs/version-0-8-plan/workflow-state.md`\n- `specs/version-0-9-plan/workflow-state.md`\n- `specs/project-consistency-hardening/workflow-state.md`",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/196/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/196/timeline",
      "performed_via_github_app": null,
      "state_reason": "completed",
      "pinned_comment": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25093251168,
    "node_id": "LE_lADOSNUxQM8AAAABBGaSkM8AAAAF16ygYA",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25093251168",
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
    "created_at": "2026-05-02T11:41:22Z",
    "label": {
      "name": "enhancement",
      "color": "a2eeef"
    },
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/196",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/196/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/196/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/196/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/issues/196",
      "id": 4368798352,
      "node_id": "I_kwDOSNUxQM8AAAABBGaSkA",
      "number": 196,
      "title": "chore(P2): Triage 12 unresolved CLAR-* items (CONS/V05/V06/V08/V09)",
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
      "comments": 2,
      "created_at": "2026-05-02T11:41:22Z",
      "updated_at": "2026-05-02T19:44:45Z",
      "closed_at": "2026-05-02T19:44:45Z",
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
      "body": "**Severity:** P2 — 12 unresolved CLAR-* items blocking downstream work.\n\n## Resolution\n\nResolved by PR #235 on 2026-05-02. All tracked `CLAR-*` checklist items from CONS, V05, V06, V08, and V09 are now answered or already resolved in their owning `workflow-state.md` files. Repository quality metrics report zero open clarification signals.\n\n## Inventory (2026-05-02)\n\n| ID | Topic | Resolution |\n|---|---|---|\n| CLAR-CONS-001 | Historical workflow evidence | Template-era exceptions; no invented backfill. New completed workflows require evidence or approved exception marker. |\n| CLAR-CONS-002 | Clarification debt vs. new release work | Active release-blocking clarification debt first; then v0.6 unblockers, v0.7.1/Zod, v0.8/v0.9. |\n| CLAR-V05-003 | First publish: draft/pre-release only? | Resolved before PR #235: draft + prerelease first, then stable publish. |\n| CLAR-V06-001 | Full cross-tool adapter set vs. thin set | Thin first-class v0.6 set: Claude Code baseline, Codex, Copilot, and one Cursor/Aider-style editor-agent path. |\n| CLAR-V06-002 | Agentic security: new track vs. QA extension | Resolved by ADR-0026: QA/reviewer extension, not a new track. |\n| CLAR-V06-003 | Golden path: CI-automated vs. maintainer-run | Maintainer-run evidence plus CI validation of artifacts/scripts first; full CI automation deferred. |\n| CLAR-V08-001 | Astro default vs. generator-neutral | Astro default; no generator-neutral adapter layer in v0.8. |\n| CLAR-V08-002 | `sites/index.html` canonical source vs. generated | Canonical source moves to Markdown/content plus Astro source; generated output is build/deploy output. |\n| CLAR-V08-003 | Generator default vs. opt-in scaffold | Specorator can use it by default; downstream adopters get it as opt-in scaffold. |\n| CLAR-V09-001 | Stakeholder sparring artifact shape | Single append-oriented `roadmaps/<slug>/stakeholder-sparring.md`. |\n| CLAR-V09-002 | Command vs. skill surface | Both `/roadmap:spar` command and reusable skill/manual flow. |\n| CLAR-V09-003 | Past-conversation source policy | Committed artifacts, logs, issue/PR comments, and human-approved summaries by default; raw/private transcripts require explicit session approval. |\n\n## Acceptance\n\n- [x] Triage session — decide priority order.\n- [x] For each CLAR: answer or explicit defer with rationale.\n- [x] Clarification answers logged in respective `specs/<plan>/workflow-state.md` files.\n- [x] Unblocked PRs/tasks can restart.\n\n## Pointers\n\n- PR #235\n- `specs/version-0-5-plan/workflow-state.md`\n- `specs/version-0-6-plan/workflow-state.md`\n- `specs/version-0-8-plan/workflow-state.md`\n- `specs/version-0-9-plan/workflow-state.md`\n- `specs/project-consistency-hardening/workflow-state.md`",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/196/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/196/timeline",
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
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/196",
    "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
    "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/196/labels{/name}",
    "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/196/comments",
    "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/196/events",
    "html_url": "https://github.com/Luis85/agentic-workflow/issues/196",
    "id": 4368798352,
    "node_id": "I_kwDOSNUxQM8AAAABBGaSkA",
    "number": 196,
    "title": "chore(P2): Triage 12 unresolved CLAR-* items (CONS/V05/V06/V08/V09)",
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
    "comments": 2,
    "created_at": "2026-05-02T11:41:22Z",
    "updated_at": "2026-05-02T19:44:45Z",
    "closed_at": "2026-05-02T19:44:45Z",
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
    "body": "**Severity:** P2 — 12 unresolved CLAR-* items blocking downstream work.\n\n## Resolution\n\nResolved by PR #235 on 2026-05-02. All tracked `CLAR-*` checklist items from CONS, V05, V06, V08, and V09 are now answered or already resolved in their owning `workflow-state.md` files. Repository quality metrics report zero open clarification signals.\n\n## Inventory (2026-05-02)\n\n| ID | Topic | Resolution |\n|---|---|---|\n| CLAR-CONS-001 | Historical workflow evidence | Template-era exceptions; no invented backfill. New completed workflows require evidence or approved exception marker. |\n| CLAR-CONS-002 | Clarification debt vs. new release work | Active release-blocking clarification debt first; then v0.6 unblockers, v0.7.1/Zod, v0.8/v0.9. |\n| CLAR-V05-003 | First publish: draft/pre-release only? | Resolved before PR #235: draft + prerelease first, then stable publish. |\n| CLAR-V06-001 | Full cross-tool adapter set vs. thin set | Thin first-class v0.6 set: Claude Code baseline, Codex, Copilot, and one Cursor/Aider-style editor-agent path. |\n| CLAR-V06-002 | Agentic security: new track vs. QA extension | Resolved by ADR-0026: QA/reviewer extension, not a new track. |\n| CLAR-V06-003 | Golden path: CI-automated vs. maintainer-run | Maintainer-run evidence plus CI validation of artifacts/scripts first; full CI automation deferred. |\n| CLAR-V08-001 | Astro default vs. generator-neutral | Astro default; no generator-neutral adapter layer in v0.8. |\n| CLAR-V08-002 | `sites/index.html` canonical source vs. generated | Canonical source moves to Markdown/content plus Astro source; generated output is build/deploy output. |\n| CLAR-V08-003 | Generator default vs. opt-in scaffold | Specorator can use it by default; downstream adopters get it as opt-in scaffold. |\n| CLAR-V09-001 | Stakeholder sparring artifact shape | Single append-oriented `roadmaps/<slug>/stakeholder-sparring.md`. |\n| CLAR-V09-002 | Command vs. skill surface | Both `/roadmap:spar` command and reusable skill/manual flow. |\n| CLAR-V09-003 | Past-conversation source policy | Committed artifacts, logs, issue/PR comments, and human-approved summaries by default; raw/private transcripts require explicit session approval. |\n\n## Acceptance\n\n- [x] Triage session — decide priority order.\n- [x] For each CLAR: answer or explicit defer with rationale.\n- [x] Clarification answers logged in respective `specs/<plan>/workflow-state.md` files.\n- [x] Unblocked PRs/tasks can restart.\n\n## Pointers\n\n- PR #235\n- `specs/version-0-5-plan/workflow-state.md`\n- `specs/version-0-6-plan/workflow-state.md`\n- `specs/version-0-8-plan/workflow-state.md`\n- `specs/version-0-9-plan/workflow-state.md`\n- `specs/project-consistency-hardening/workflow-state.md`",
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
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/196/reactions",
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
    "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/196/timeline",
    "performed_via_github_app": null,
    "state_reason": "completed",
    "pinned_comment": null
  },
  "comments": [
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/comments/4363989425",
      "html_url": "https://github.com/Luis85/agentic-workflow/issues/196#issuecomment-4363989425",
      "issue_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/196",
      "id": 4363989425,
      "node_id": "IC_kwDOSNUxQM8AAAABBB0xsQ",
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
      "created_at": "2026-05-02T14:09:52Z",
      "updated_at": "2026-05-02T14:09:52Z",
      "body": "Triage pass completed 2026-05-02. I did not patch workflow-state answers because these are human intent / product-scope decisions under the constitution.\n\nRecommended decision order:\n\n1. `CLAR-V05-003` — first publish mode. Blocks v0.5 dry-run / stable release path directly.\n2. `CLAR-CONS-002` — priority ordering across clarification debt vs. new release work. This governs the rest of this list.\n3. `CLAR-V06-003` — golden path CI automation vs. maintainer-run evidence. This affects proof-first v0.6 implementation sequencing.\n4. `CLAR-V06-001` — full cross-tool adapter set vs. Claude Code + Codex + Copilot first. PR #219 adds walkthrough docs, but native adapter scope still needs this decision.\n5. `CLAR-V06-002` — agentic security as track, QA extension, or both. Scope decision before implementing security artifacts.\n6. `CLAR-V08-001` / `CLAR-V08-002` / `CLAR-V08-003` — product-page generator stack, canonical source, and downstream default. Needed before v0.8 implementation starts.\n7. `CLAR-V09-001` / `CLAR-V09-002` / `CLAR-V09-003` — stakeholder sparring artifact shape, command/skill surface, and source policy. Needed before v0.9 implementation starts.\n8. `CLAR-CONS-001` — historical workflow evidence backfill vs. template-era exceptions. Important consistency work, but not blocking the active release path unless CONS-002 says consistency debt comes first.\n\nSuggested next human action: answer item 1 first, then item 2. After that I can patch the relevant `workflow-state.md` resolved-clarifications blocks and resume unblocked implementation work.",
      "author_association": "OWNER",
      "pin": null,
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/comments/4363989425/reactions",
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
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/comments/4364559680",
      "html_url": "https://github.com/Luis85/agentic-workflow/issues/196#issuecomment-4364559680",
      "issue_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/196",
      "id": 4364559680,
      "node_id": "IC_kwDOSNUxQM8AAAABBCXlQA",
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
      "created_at": "2026-05-02T19:29:34Z",
      "updated_at": "2026-05-02T19:29:34Z",
      "body": "Decision slate approved and recorded in draft PR #235: https://github.com/Luis85/agentic-workflow/pull/235\n\nThis PR resolves the remaining tracked workflow-state `CLAR-*` checklist items across CONS, V06, V08, and V09, and updates the quality-metrics test that previously depended on live open clarification debt.\n\nVerification on the PR branch:\n- `rg -n \"^- \\\\[ \\\\] CLAR-\" specs -g \"workflow-state.md\"` returned no matches.\n- `npm run check:workflow` passed.\n- `npm run quality:metrics -- --json` passed with no open clarification signals.\n- `npm run test:scripts` passed, 264/264.\n- `npm run verify` passed.",
      "author_association": "OWNER",
      "pin": null,
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/comments/4364559680/reactions",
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
      "id": 25097873948,
      "node_id": "CE_lADOSNUxQM8AAAABBGaSkM8AAAAF1_MqHA",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25097873948",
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
      "created_at": "2026-05-02T19:44:45Z",
      "state_reason": null,
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/196",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/196/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/196/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/196/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/issues/196",
        "id": 4368798352,
        "node_id": "I_kwDOSNUxQM8AAAABBGaSkA",
        "number": 196,
        "title": "chore(P2): Triage 12 unresolved CLAR-* items (CONS/V05/V06/V08/V09)",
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
        "comments": 2,
        "created_at": "2026-05-02T11:41:22Z",
        "updated_at": "2026-05-02T19:44:45Z",
        "closed_at": "2026-05-02T19:44:45Z",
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
        "body": "**Severity:** P2 — 12 unresolved CLAR-* items blocking downstream work.\n\n## Resolution\n\nResolved by PR #235 on 2026-05-02. All tracked `CLAR-*` checklist items from CONS, V05, V06, V08, and V09 are now answered or already resolved in their owning `workflow-state.md` files. Repository quality metrics report zero open clarification signals.\n\n## Inventory (2026-05-02)\n\n| ID | Topic | Resolution |\n|---|---|---|\n| CLAR-CONS-001 | Historical workflow evidence | Template-era exceptions; no invented backfill. New completed workflows require evidence or approved exception marker. |\n| CLAR-CONS-002 | Clarification debt vs. new release work | Active release-blocking clarification debt first; then v0.6 unblockers, v0.7.1/Zod, v0.8/v0.9. |\n| CLAR-V05-003 | First publish: draft/pre-release only? | Resolved before PR #235: draft + prerelease first, then stable publish. |\n| CLAR-V06-001 | Full cross-tool adapter set vs. thin set | Thin first-class v0.6 set: Claude Code baseline, Codex, Copilot, and one Cursor/Aider-style editor-agent path. |\n| CLAR-V06-002 | Agentic security: new track vs. QA extension | Resolved by ADR-0026: QA/reviewer extension, not a new track. |\n| CLAR-V06-003 | Golden path: CI-automated vs. maintainer-run | Maintainer-run evidence plus CI validation of artifacts/scripts first; full CI automation deferred. |\n| CLAR-V08-001 | Astro default vs. generator-neutral | Astro default; no generator-neutral adapter layer in v0.8. |\n| CLAR-V08-002 | `sites/index.html` canonical source vs. generated | Canonical source moves to Markdown/content plus Astro source; generated output is build/deploy output. |\n| CLAR-V08-003 | Generator default vs. opt-in scaffold | Specorator can use it by default; downstream adopters get it as opt-in scaffold. |\n| CLAR-V09-001 | Stakeholder sparring artifact shape | Single append-oriented `roadmaps/<slug>/stakeholder-sparring.md`. |\n| CLAR-V09-002 | Command vs. skill surface | Both `/roadmap:spar` command and reusable skill/manual flow. |\n| CLAR-V09-003 | Past-conversation source policy | Committed artifacts, logs, issue/PR comments, and human-approved summaries by default; raw/private transcripts require explicit session approval. |\n\n## Acceptance\n\n- [x] Triage session — decide priority order.\n- [x] For each CLAR: answer or explicit defer with rationale.\n- [x] Clarification answers logged in respective `specs/<plan>/workflow-state.md` files.\n- [x] Unblocked PRs/tasks can restart.\n\n## Pointers\n\n- PR #235\n- `specs/version-0-5-plan/workflow-state.md`\n- `specs/version-0-6-plan/workflow-state.md`\n- `specs/version-0-8-plan/workflow-state.md`\n- `specs/version-0-9-plan/workflow-state.md`\n- `specs/project-consistency-hardening/workflow-state.md`",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/196/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/196/timeline",
        "performed_via_github_app": null,
        "state_reason": "completed",
        "pinned_comment": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25094321078,
      "node_id": "LE_lADOSNUxQM8AAAABBGaSkM8AAAAF17zztg",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25094321078",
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
      "created_at": "2026-05-02T13:41:37Z",
      "label": {
        "name": "P2",
        "color": "d93f0b"
      },
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/196",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/196/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/196/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/196/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/issues/196",
        "id": 4368798352,
        "node_id": "I_kwDOSNUxQM8AAAABBGaSkA",
        "number": 196,
        "title": "chore(P2): Triage 12 unresolved CLAR-* items (CONS/V05/V06/V08/V09)",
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
        "comments": 2,
        "created_at": "2026-05-02T11:41:22Z",
        "updated_at": "2026-05-02T19:44:45Z",
        "closed_at": "2026-05-02T19:44:45Z",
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
        "body": "**Severity:** P2 — 12 unresolved CLAR-* items blocking downstream work.\n\n## Resolution\n\nResolved by PR #235 on 2026-05-02. All tracked `CLAR-*` checklist items from CONS, V05, V06, V08, and V09 are now answered or already resolved in their owning `workflow-state.md` files. Repository quality metrics report zero open clarification signals.\n\n## Inventory (2026-05-02)\n\n| ID | Topic | Resolution |\n|---|---|---|\n| CLAR-CONS-001 | Historical workflow evidence | Template-era exceptions; no invented backfill. New completed workflows require evidence or approved exception marker. |\n| CLAR-CONS-002 | Clarification debt vs. new release work | Active release-blocking clarification debt first; then v0.6 unblockers, v0.7.1/Zod, v0.8/v0.9. |\n| CLAR-V05-003 | First publish: draft/pre-release only? | Resolved before PR #235: draft + prerelease first, then stable publish. |\n| CLAR-V06-001 | Full cross-tool adapter set vs. thin set | Thin first-class v0.6 set: Claude Code baseline, Codex, Copilot, and one Cursor/Aider-style editor-agent path. |\n| CLAR-V06-002 | Agentic security: new track vs. QA extension | Resolved by ADR-0026: QA/reviewer extension, not a new track. |\n| CLAR-V06-003 | Golden path: CI-automated vs. maintainer-run | Maintainer-run evidence plus CI validation of artifacts/scripts first; full CI automation deferred. |\n| CLAR-V08-001 | Astro default vs. generator-neutral | Astro default; no generator-neutral adapter layer in v0.8. |\n| CLAR-V08-002 | `sites/index.html` canonical source vs. generated | Canonical source moves to Markdown/content plus Astro source; generated output is build/deploy output. |\n| CLAR-V08-003 | Generator default vs. opt-in scaffold | Specorator can use it by default; downstream adopters get it as opt-in scaffold. |\n| CLAR-V09-001 | Stakeholder sparring artifact shape | Single append-oriented `roadmaps/<slug>/stakeholder-sparring.md`. |\n| CLAR-V09-002 | Command vs. skill surface | Both `/roadmap:spar` command and reusable skill/manual flow. |\n| CLAR-V09-003 | Past-conversation source policy | Committed artifacts, logs, issue/PR comments, and human-approved summaries by default; raw/private transcripts require explicit session approval. |\n\n## Acceptance\n\n- [x] Triage session — decide priority order.\n- [x] For each CLAR: answer or explicit defer with rationale.\n- [x] Clarification answers logged in respective `specs/<plan>/workflow-state.md` files.\n- [x] Unblocked PRs/tasks can restart.\n\n## Pointers\n\n- PR #235\n- `specs/version-0-5-plan/workflow-state.md`\n- `specs/version-0-6-plan/workflow-state.md`\n- `specs/version-0-8-plan/workflow-state.md`\n- `specs/version-0-9-plan/workflow-state.md`\n- `specs/project-consistency-hardening/workflow-state.md`",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/196/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/196/timeline",
        "performed_via_github_app": null,
        "state_reason": "completed",
        "pinned_comment": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25093251168,
      "node_id": "LE_lADOSNUxQM8AAAABBGaSkM8AAAAF16ygYA",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25093251168",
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
      "created_at": "2026-05-02T11:41:22Z",
      "label": {
        "name": "enhancement",
        "color": "a2eeef"
      },
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/196",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/196/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/196/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/196/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/issues/196",
        "id": 4368798352,
        "node_id": "I_kwDOSNUxQM8AAAABBGaSkA",
        "number": 196,
        "title": "chore(P2): Triage 12 unresolved CLAR-* items (CONS/V05/V06/V08/V09)",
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
        "comments": 2,
        "created_at": "2026-05-02T11:41:22Z",
        "updated_at": "2026-05-02T19:44:45Z",
        "closed_at": "2026-05-02T19:44:45Z",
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
        "body": "**Severity:** P2 — 12 unresolved CLAR-* items blocking downstream work.\n\n## Resolution\n\nResolved by PR #235 on 2026-05-02. All tracked `CLAR-*` checklist items from CONS, V05, V06, V08, and V09 are now answered or already resolved in their owning `workflow-state.md` files. Repository quality metrics report zero open clarification signals.\n\n## Inventory (2026-05-02)\n\n| ID | Topic | Resolution |\n|---|---|---|\n| CLAR-CONS-001 | Historical workflow evidence | Template-era exceptions; no invented backfill. New completed workflows require evidence or approved exception marker. |\n| CLAR-CONS-002 | Clarification debt vs. new release work | Active release-blocking clarification debt first; then v0.6 unblockers, v0.7.1/Zod, v0.8/v0.9. |\n| CLAR-V05-003 | First publish: draft/pre-release only? | Resolved before PR #235: draft + prerelease first, then stable publish. |\n| CLAR-V06-001 | Full cross-tool adapter set vs. thin set | Thin first-class v0.6 set: Claude Code baseline, Codex, Copilot, and one Cursor/Aider-style editor-agent path. |\n| CLAR-V06-002 | Agentic security: new track vs. QA extension | Resolved by ADR-0026: QA/reviewer extension, not a new track. |\n| CLAR-V06-003 | Golden path: CI-automated vs. maintainer-run | Maintainer-run evidence plus CI validation of artifacts/scripts first; full CI automation deferred. |\n| CLAR-V08-001 | Astro default vs. generator-neutral | Astro default; no generator-neutral adapter layer in v0.8. |\n| CLAR-V08-002 | `sites/index.html` canonical source vs. generated | Canonical source moves to Markdown/content plus Astro source; generated output is build/deploy output. |\n| CLAR-V08-003 | Generator default vs. opt-in scaffold | Specorator can use it by default; downstream adopters get it as opt-in scaffold. |\n| CLAR-V09-001 | Stakeholder sparring artifact shape | Single append-oriented `roadmaps/<slug>/stakeholder-sparring.md`. |\n| CLAR-V09-002 | Command vs. skill surface | Both `/roadmap:spar` command and reusable skill/manual flow. |\n| CLAR-V09-003 | Past-conversation source policy | Committed artifacts, logs, issue/PR comments, and human-approved summaries by default; raw/private transcripts require explicit session approval. |\n\n## Acceptance\n\n- [x] Triage session — decide priority order.\n- [x] For each CLAR: answer or explicit defer with rationale.\n- [x] Clarification answers logged in respective `specs/<plan>/workflow-state.md` files.\n- [x] Unblocked PRs/tasks can restart.\n\n## Pointers\n\n- PR #235\n- `specs/version-0-5-plan/workflow-state.md`\n- `specs/version-0-6-plan/workflow-state.md`\n- `specs/version-0-8-plan/workflow-state.md`\n- `specs/version-0-9-plan/workflow-state.md`\n- `specs/project-consistency-hardening/workflow-state.md`",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/196/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/196/timeline",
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
