---
number: 140
kind: pull-request
type: pull-request
type_locked: false
title: "feat(workflow): adopt inputs/ as canonical ingestion folder (ADR-0017)"
aliases:
  - "feat(workflow): adopt inputs/ as canonical ingestion folder (ADR-0017)"
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/140
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-05-01T13:49:15Z
updated_at: 2026-05-01T14:23:10Z
closed_at: 2026-05-01T14:23:08Z
comments_count: 2
events_count: 5
locked: false
feature_slug: null
stage: null
roadmap_status: cancelled
draft: false
merged: true
merged_at: 2026-05-01T14:23:08Z
merge_commit_sha: 56d19a5a089491e9554aead53014249a05d2733e
base_ref: main
head_ref: feat/inputs-ingestion
review_count: 1
review_comments_count: 0
commit_count: 2
changed_files: 14
additions: 345
deletions: 2
tags:
  - kind/pull-request
  - type/pull-request
  - status/cancelled
---

# feat(workflow): adopt inputs/ as canonical ingestion folder (ADR-0017)

Source: https://github.com/Luis85/agentic-workflow/pull/140

## Body

## Summary

Codifies a **cross-track convention**: every conductor consults `inputs/` at the start of its scope phase before asking the user for source material. Adopts [ADR-0017](docs/adr/0017-adopt-inputs-folder-as-canonical-ingestion-zone.md).

- **Single canonical location** for new work packages — briefs, RFPs, design system zips, reference architectures, exported research, etc.
- **Tracked, not gitignored.** Items committed alongside the work that consumes them.
- **No auto-extract.** Archives are unpacked only after explicit human approval.
- **Every conductor asks.** All 10 conversational entry points (`orchestrate`, `discovery-sprint`, `stock-taking`, `sales-cycle`, `project-run`, `portfolio-track`, `project-scaffolding`, `roadmap-management`, `quality-assurance`, `specorator-improvement`) honour the same intake protocol.
- **Retention is per-track**, the user always decides.

## What changed

| File | Why |
|---|---|
| `docs/adr/0017-adopt-inputs-folder-as-canonical-ingestion-zone.md` | Decision rationale, alternatives, consequences. |
| `docs/inputs-ingestion.md` | Cross-track methodology contract (intake protocol, retention table, do / don't). |
| `inputs/README.md` | Folder purpose, quick rules, what does / does not belong. |
| `.claude/skills/_shared/conductor-pattern.md` | New "Intake gate" section — covers `orchestrate`, `discovery-sprint`, `sales-cycle`, `stock-taking`, `portfolio-track` by linkage. |
| `.claude/skills/{project-run,project-scaffolding,quality-assurance,roadmap-management,specorator-improvement}/SKILL.md` | Inline intake-gate reference — the 5 conductors that don't link the shared file. |
| `AGENTS.md` | Operating rule: "Consult `inputs/` at intake." |
| `CLAUDE.md` | Convention bullet pointing at the methodology doc. |
| `.claude/memory/MEMORY.md` | Indexed (Case B per `feedback_memory_edits.md` — codifies a new convention). |
| `docs/sink.md` | Layout entry + Inputs sub-tree section. |

## Why this matters

Before this PR, each track handled intake differently. Material dropped into ad-hoc folders (`./docs/`, `./scratch/`, the user's Downloads) went unconsulted. Conductors re-asked the user for context they thought they had already provided. The recent `inputs/Specorator Design System.zip` work package made the gap concrete — the assistant had to invent the convention on the spot.

This PR makes the convention canonical: one folder, every conductor honours it, no automatic extraction.

## Acceptance checks

- [x] `npm run verify` passes
- [x] ADR-0017 renders in the ADR index
- [x] Every conductor SKILL.md mentions the intake gate (5 inline + 5 via shared file)
- [x] `inputs/README.md` exists, has frontmatter, and documents retention
- [x] `docs/sink.md` lists the new sub-tree

## What this PR does *not* do

- Does **not** ship a `check:` script that verifies every conductor mentions the intake gate (that's a follow-up tooling change).
- Does **not** modify any existing conductor's *flow* beyond inserting the intake-gate step at scope-phase start.
- Does **not** change `.gitignore` — `inputs/` is intentionally tracked.
- Does **not** auto-extract or read any zip currently in `inputs/`. Extraction remains a human-approved step every time.

🤖 Generated with [Claude Code](https://claude.com/claude-code)

## Comments

### Comment 4359588476

- Author: chatgpt-codex-connector[bot]
- Created: 2026-05-01T13:49:20Z
- Updated: 2026-05-01T13:49:20Z
- URL: https://github.com/Luis85/agentic-workflow/pull/140#issuecomment-4359588476

You have reached your Codex usage limits for code reviews. You can see your limits in the [Codex usage dashboard](https://chatgpt.com/codex/cloud/settings/usage).
To continue using code reviews, you can upgrade your account or add credits to your account and enable them for code reviews in your [settings](https://chatgpt.com/codex/cloud/settings/code-review).

### Comment 4359720063

- Author: chatgpt-codex-connector[bot]
- Created: 2026-05-01T14:18:43Z
- Updated: 2026-05-01T14:18:43Z
- URL: https://github.com/Luis85/agentic-workflow/pull/140#issuecomment-4359720063

Codex Review: Didn't find any major issues. Delightful!

<details> <summary>ℹ️ About Codex in GitHub</summary>
<br/>

[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you
- Open a pull request for review
- Mark a draft as ready
- Comment "@codex review".

If Codex has suggestions, it will comment; otherwise it will react with 👍.




Codex can also answer questions or update the PR. Try commenting "@codex address that feedback".
            
</details>

## Issue Events

```json
[
  {
    "id": 25072398787,
    "node_id": "HRDE_lADOSNUxQM8AAAABBCgMAc8AAAAF1m5xww",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25072398787",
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
    "created_at": "2026-05-01T14:23:10Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/140",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/140/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/140/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/140/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/140",
      "id": 4364700673,
      "node_id": "PR_kwDOSNUxQM7Xbtk5",
      "number": 140,
      "title": "feat(workflow): adopt inputs/ as canonical ingestion folder (ADR-0017)",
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
      "comments": 2,
      "created_at": "2026-05-01T13:49:15Z",
      "updated_at": "2026-05-01T14:23:10Z",
      "closed_at": "2026-05-01T14:23:08Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/140",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/140",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/140.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/140.patch",
        "merged_at": "2026-05-01T14:23:08Z"
      },
      "body": "## Summary\n\nCodifies a **cross-track convention**: every conductor consults `inputs/` at the start of its scope phase before asking the user for source material. Adopts [ADR-0017](docs/adr/0017-adopt-inputs-folder-as-canonical-ingestion-zone.md).\n\n- **Single canonical location** for new work packages — briefs, RFPs, design system zips, reference architectures, exported research, etc.\n- **Tracked, not gitignored.** Items committed alongside the work that consumes them.\n- **No auto-extract.** Archives are unpacked only after explicit human approval.\n- **Every conductor asks.** All 10 conversational entry points (`orchestrate`, `discovery-sprint`, `stock-taking`, `sales-cycle`, `project-run`, `portfolio-track`, `project-scaffolding`, `roadmap-management`, `quality-assurance`, `specorator-improvement`) honour the same intake protocol.\n- **Retention is per-track**, the user always decides.\n\n## What changed\n\n| File | Why |\n|---|---|\n| `docs/adr/0017-adopt-inputs-folder-as-canonical-ingestion-zone.md` | Decision rationale, alternatives, consequences. |\n| `docs/inputs-ingestion.md` | Cross-track methodology contract (intake protocol, retention table, do / don't). |\n| `inputs/README.md` | Folder purpose, quick rules, what does / does not belong. |\n| `.claude/skills/_shared/conductor-pattern.md` | New \"Intake gate\" section — covers `orchestrate`, `discovery-sprint`, `sales-cycle`, `stock-taking`, `portfolio-track` by linkage. |\n| `.claude/skills/{project-run,project-scaffolding,quality-assurance,roadmap-management,specorator-improvement}/SKILL.md` | Inline intake-gate reference — the 5 conductors that don't link the shared file. |\n| `AGENTS.md` | Operating rule: \"Consult `inputs/` at intake.\" |\n| `CLAUDE.md` | Convention bullet pointing at the methodology doc. |\n| `.claude/memory/MEMORY.md` | Indexed (Case B per `feedback_memory_edits.md` — codifies a new convention). |\n| `docs/sink.md` | Layout entry + Inputs sub-tree section. |\n\n## Why this matters\n\nBefore this PR, each track handled intake differently. Material dropped into ad-hoc folders (`./docs/`, `./scratch/`, the user's Downloads) went unconsulted. Conductors re-asked the user for context they thought they had already provided. The recent `inputs/Specorator Design System.zip` work package made the gap concrete — the assistant had to invent the convention on the spot.\n\nThis PR makes the convention canonical: one folder, every conductor honours it, no automatic extraction.\n\n## Acceptance checks\n\n- [x] `npm run verify` passes\n- [x] ADR-0017 renders in the ADR index\n- [x] Every conductor SKILL.md mentions the intake gate (5 inline + 5 via shared file)\n- [x] `inputs/README.md` exists, has frontmatter, and documents retention\n- [x] `docs/sink.md` lists the new sub-tree\n\n## What this PR does *not* do\n\n- Does **not** ship a `check:` script that verifies every conductor mentions the intake gate (that's a follow-up tooling change).\n- Does **not** modify any existing conductor's *flow* beyond inserting the intake-gate step at scope-phase start.\n- Does **not** change `.gitignore` — `inputs/` is intentionally tracked.\n- Does **not** auto-extract or read any zip currently in `inputs/`. Extraction remains a human-approved step every time.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/140/reactions",
        "total_count": 1,
        "+1": 1,
        "-1": 0,
        "laugh": 0,
        "hooray": 0,
        "confused": 0,
        "heart": 0,
        "rocket": 0,
        "eyes": 0
      },
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/140/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25072397974,
    "node_id": "CE_lADOSNUxQM8AAAABBCgMAc8AAAAF1m5ulg",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25072397974",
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
    "created_at": "2026-05-01T14:23:08Z",
    "state_reason": null,
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/140",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/140/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/140/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/140/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/140",
      "id": 4364700673,
      "node_id": "PR_kwDOSNUxQM7Xbtk5",
      "number": 140,
      "title": "feat(workflow): adopt inputs/ as canonical ingestion folder (ADR-0017)",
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
      "comments": 2,
      "created_at": "2026-05-01T13:49:15Z",
      "updated_at": "2026-05-01T14:23:10Z",
      "closed_at": "2026-05-01T14:23:08Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/140",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/140",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/140.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/140.patch",
        "merged_at": "2026-05-01T14:23:08Z"
      },
      "body": "## Summary\n\nCodifies a **cross-track convention**: every conductor consults `inputs/` at the start of its scope phase before asking the user for source material. Adopts [ADR-0017](docs/adr/0017-adopt-inputs-folder-as-canonical-ingestion-zone.md).\n\n- **Single canonical location** for new work packages — briefs, RFPs, design system zips, reference architectures, exported research, etc.\n- **Tracked, not gitignored.** Items committed alongside the work that consumes them.\n- **No auto-extract.** Archives are unpacked only after explicit human approval.\n- **Every conductor asks.** All 10 conversational entry points (`orchestrate`, `discovery-sprint`, `stock-taking`, `sales-cycle`, `project-run`, `portfolio-track`, `project-scaffolding`, `roadmap-management`, `quality-assurance`, `specorator-improvement`) honour the same intake protocol.\n- **Retention is per-track**, the user always decides.\n\n## What changed\n\n| File | Why |\n|---|---|\n| `docs/adr/0017-adopt-inputs-folder-as-canonical-ingestion-zone.md` | Decision rationale, alternatives, consequences. |\n| `docs/inputs-ingestion.md` | Cross-track methodology contract (intake protocol, retention table, do / don't). |\n| `inputs/README.md` | Folder purpose, quick rules, what does / does not belong. |\n| `.claude/skills/_shared/conductor-pattern.md` | New \"Intake gate\" section — covers `orchestrate`, `discovery-sprint`, `sales-cycle`, `stock-taking`, `portfolio-track` by linkage. |\n| `.claude/skills/{project-run,project-scaffolding,quality-assurance,roadmap-management,specorator-improvement}/SKILL.md` | Inline intake-gate reference — the 5 conductors that don't link the shared file. |\n| `AGENTS.md` | Operating rule: \"Consult `inputs/` at intake.\" |\n| `CLAUDE.md` | Convention bullet pointing at the methodology doc. |\n| `.claude/memory/MEMORY.md` | Indexed (Case B per `feedback_memory_edits.md` — codifies a new convention). |\n| `docs/sink.md` | Layout entry + Inputs sub-tree section. |\n\n## Why this matters\n\nBefore this PR, each track handled intake differently. Material dropped into ad-hoc folders (`./docs/`, `./scratch/`, the user's Downloads) went unconsulted. Conductors re-asked the user for context they thought they had already provided. The recent `inputs/Specorator Design System.zip` work package made the gap concrete — the assistant had to invent the convention on the spot.\n\nThis PR makes the convention canonical: one folder, every conductor honours it, no automatic extraction.\n\n## Acceptance checks\n\n- [x] `npm run verify` passes\n- [x] ADR-0017 renders in the ADR index\n- [x] Every conductor SKILL.md mentions the intake gate (5 inline + 5 via shared file)\n- [x] `inputs/README.md` exists, has frontmatter, and documents retention\n- [x] `docs/sink.md` lists the new sub-tree\n\n## What this PR does *not* do\n\n- Does **not** ship a `check:` script that verifies every conductor mentions the intake gate (that's a follow-up tooling change).\n- Does **not** modify any existing conductor's *flow* beyond inserting the intake-gate step at scope-phase start.\n- Does **not** change `.gitignore` — `inputs/` is intentionally tracked.\n- Does **not** auto-extract or read any zip currently in `inputs/`. Extraction remains a human-approved step every time.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/140/reactions",
        "total_count": 1,
        "+1": 1,
        "-1": 0,
        "laugh": 0,
        "hooray": 0,
        "confused": 0,
        "heart": 0,
        "rocket": 0,
        "eyes": 0
      },
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/140/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25072397932,
    "node_id": "ME_lADOSNUxQM8AAAABBCgMAc8AAAAF1m5ubA",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25072397932",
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
    "commit_id": "56d19a5a089491e9554aead53014249a05d2733e",
    "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/56d19a5a089491e9554aead53014249a05d2733e",
    "created_at": "2026-05-01T14:23:08Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/140",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/140/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/140/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/140/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/140",
      "id": 4364700673,
      "node_id": "PR_kwDOSNUxQM7Xbtk5",
      "number": 140,
      "title": "feat(workflow): adopt inputs/ as canonical ingestion folder (ADR-0017)",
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
      "comments": 2,
      "created_at": "2026-05-01T13:49:15Z",
      "updated_at": "2026-05-01T14:23:10Z",
      "closed_at": "2026-05-01T14:23:08Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/140",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/140",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/140.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/140.patch",
        "merged_at": "2026-05-01T14:23:08Z"
      },
      "body": "## Summary\n\nCodifies a **cross-track convention**: every conductor consults `inputs/` at the start of its scope phase before asking the user for source material. Adopts [ADR-0017](docs/adr/0017-adopt-inputs-folder-as-canonical-ingestion-zone.md).\n\n- **Single canonical location** for new work packages — briefs, RFPs, design system zips, reference architectures, exported research, etc.\n- **Tracked, not gitignored.** Items committed alongside the work that consumes them.\n- **No auto-extract.** Archives are unpacked only after explicit human approval.\n- **Every conductor asks.** All 10 conversational entry points (`orchestrate`, `discovery-sprint`, `stock-taking`, `sales-cycle`, `project-run`, `portfolio-track`, `project-scaffolding`, `roadmap-management`, `quality-assurance`, `specorator-improvement`) honour the same intake protocol.\n- **Retention is per-track**, the user always decides.\n\n## What changed\n\n| File | Why |\n|---|---|\n| `docs/adr/0017-adopt-inputs-folder-as-canonical-ingestion-zone.md` | Decision rationale, alternatives, consequences. |\n| `docs/inputs-ingestion.md` | Cross-track methodology contract (intake protocol, retention table, do / don't). |\n| `inputs/README.md` | Folder purpose, quick rules, what does / does not belong. |\n| `.claude/skills/_shared/conductor-pattern.md` | New \"Intake gate\" section — covers `orchestrate`, `discovery-sprint`, `sales-cycle`, `stock-taking`, `portfolio-track` by linkage. |\n| `.claude/skills/{project-run,project-scaffolding,quality-assurance,roadmap-management,specorator-improvement}/SKILL.md` | Inline intake-gate reference — the 5 conductors that don't link the shared file. |\n| `AGENTS.md` | Operating rule: \"Consult `inputs/` at intake.\" |\n| `CLAUDE.md` | Convention bullet pointing at the methodology doc. |\n| `.claude/memory/MEMORY.md` | Indexed (Case B per `feedback_memory_edits.md` — codifies a new convention). |\n| `docs/sink.md` | Layout entry + Inputs sub-tree section. |\n\n## Why this matters\n\nBefore this PR, each track handled intake differently. Material dropped into ad-hoc folders (`./docs/`, `./scratch/`, the user's Downloads) went unconsulted. Conductors re-asked the user for context they thought they had already provided. The recent `inputs/Specorator Design System.zip` work package made the gap concrete — the assistant had to invent the convention on the spot.\n\nThis PR makes the convention canonical: one folder, every conductor honours it, no automatic extraction.\n\n## Acceptance checks\n\n- [x] `npm run verify` passes\n- [x] ADR-0017 renders in the ADR index\n- [x] Every conductor SKILL.md mentions the intake gate (5 inline + 5 via shared file)\n- [x] `inputs/README.md` exists, has frontmatter, and documents retention\n- [x] `docs/sink.md` lists the new sub-tree\n\n## What this PR does *not* do\n\n- Does **not** ship a `check:` script that verifies every conductor mentions the intake gate (that's a follow-up tooling change).\n- Does **not** modify any existing conductor's *flow* beyond inserting the intake-gate step at scope-phase start.\n- Does **not** change `.gitignore` — `inputs/` is intentionally tracked.\n- Does **not** auto-extract or read any zip currently in `inputs/`. Extraction remains a human-approved step every time.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/140/reactions",
        "total_count": 1,
        "+1": 1,
        "-1": 0,
        "laugh": 0,
        "hooray": 0,
        "confused": 0,
        "heart": 0,
        "rocket": 0,
        "eyes": 0
      },
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/140/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25072293247,
    "node_id": "SE_lADOSNUxQM8AAAABBCgMAc8AAAAF1mzVfw",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25072293247",
    "actor": {
      "login": "codex",
      "id": 267193182,
      "node_id": "U_kgDOD-0LXg",
      "avatar_url": "https://avatars.githubusercontent.com/u/267193182?v=4",
      "gravatar_id": "",
      "url": "https://api.github.com/users/codex",
      "html_url": "https://github.com/codex",
      "followers_url": "https://api.github.com/users/codex/followers",
      "following_url": "https://api.github.com/users/codex/following{/other_user}",
      "gists_url": "https://api.github.com/users/codex/gists{/gist_id}",
      "starred_url": "https://api.github.com/users/codex/starred{/owner}{/repo}",
      "subscriptions_url": "https://api.github.com/users/codex/subscriptions",
      "organizations_url": "https://api.github.com/users/codex/orgs",
      "repos_url": "https://api.github.com/users/codex/repos",
      "events_url": "https://api.github.com/users/codex/events{/privacy}",
      "received_events_url": "https://api.github.com/users/codex/received_events",
      "type": "User",
      "user_view_type": "public",
      "site_admin": false
    },
    "event": "subscribed",
    "commit_id": null,
    "commit_url": null,
    "created_at": "2026-05-01T14:18:45Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/140",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/140/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/140/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/140/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/140",
      "id": 4364700673,
      "node_id": "PR_kwDOSNUxQM7Xbtk5",
      "number": 140,
      "title": "feat(workflow): adopt inputs/ as canonical ingestion folder (ADR-0017)",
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
      "comments": 2,
      "created_at": "2026-05-01T13:49:15Z",
      "updated_at": "2026-05-01T14:23:10Z",
      "closed_at": "2026-05-01T14:23:08Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/140",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/140",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/140.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/140.patch",
        "merged_at": "2026-05-01T14:23:08Z"
      },
      "body": "## Summary\n\nCodifies a **cross-track convention**: every conductor consults `inputs/` at the start of its scope phase before asking the user for source material. Adopts [ADR-0017](docs/adr/0017-adopt-inputs-folder-as-canonical-ingestion-zone.md).\n\n- **Single canonical location** for new work packages — briefs, RFPs, design system zips, reference architectures, exported research, etc.\n- **Tracked, not gitignored.** Items committed alongside the work that consumes them.\n- **No auto-extract.** Archives are unpacked only after explicit human approval.\n- **Every conductor asks.** All 10 conversational entry points (`orchestrate`, `discovery-sprint`, `stock-taking`, `sales-cycle`, `project-run`, `portfolio-track`, `project-scaffolding`, `roadmap-management`, `quality-assurance`, `specorator-improvement`) honour the same intake protocol.\n- **Retention is per-track**, the user always decides.\n\n## What changed\n\n| File | Why |\n|---|---|\n| `docs/adr/0017-adopt-inputs-folder-as-canonical-ingestion-zone.md` | Decision rationale, alternatives, consequences. |\n| `docs/inputs-ingestion.md` | Cross-track methodology contract (intake protocol, retention table, do / don't). |\n| `inputs/README.md` | Folder purpose, quick rules, what does / does not belong. |\n| `.claude/skills/_shared/conductor-pattern.md` | New \"Intake gate\" section — covers `orchestrate`, `discovery-sprint`, `sales-cycle`, `stock-taking`, `portfolio-track` by linkage. |\n| `.claude/skills/{project-run,project-scaffolding,quality-assurance,roadmap-management,specorator-improvement}/SKILL.md` | Inline intake-gate reference — the 5 conductors that don't link the shared file. |\n| `AGENTS.md` | Operating rule: \"Consult `inputs/` at intake.\" |\n| `CLAUDE.md` | Convention bullet pointing at the methodology doc. |\n| `.claude/memory/MEMORY.md` | Indexed (Case B per `feedback_memory_edits.md` — codifies a new convention). |\n| `docs/sink.md` | Layout entry + Inputs sub-tree section. |\n\n## Why this matters\n\nBefore this PR, each track handled intake differently. Material dropped into ad-hoc folders (`./docs/`, `./scratch/`, the user's Downloads) went unconsulted. Conductors re-asked the user for context they thought they had already provided. The recent `inputs/Specorator Design System.zip` work package made the gap concrete — the assistant had to invent the convention on the spot.\n\nThis PR makes the convention canonical: one folder, every conductor honours it, no automatic extraction.\n\n## Acceptance checks\n\n- [x] `npm run verify` passes\n- [x] ADR-0017 renders in the ADR index\n- [x] Every conductor SKILL.md mentions the intake gate (5 inline + 5 via shared file)\n- [x] `inputs/README.md` exists, has frontmatter, and documents retention\n- [x] `docs/sink.md` lists the new sub-tree\n\n## What this PR does *not* do\n\n- Does **not** ship a `check:` script that verifies every conductor mentions the intake gate (that's a follow-up tooling change).\n- Does **not** modify any existing conductor's *flow* beyond inserting the intake-gate step at scope-phase start.\n- Does **not** change `.gitignore` — `inputs/` is intentionally tracked.\n- Does **not** auto-extract or read any zip currently in `inputs/`. Extraction remains a human-approved step every time.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/140/reactions",
        "total_count": 1,
        "+1": 1,
        "-1": 0,
        "laugh": 0,
        "hooray": 0,
        "confused": 0,
        "heart": 0,
        "rocket": 0,
        "eyes": 0
      },
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/140/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25072293198,
    "node_id": "MEE_lADOSNUxQM8AAAABBCgMAc8AAAAF1mzVTg",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25072293198",
    "actor": {
      "login": "codex",
      "id": 267193182,
      "node_id": "U_kgDOD-0LXg",
      "avatar_url": "https://avatars.githubusercontent.com/u/267193182?v=4",
      "gravatar_id": "",
      "url": "https://api.github.com/users/codex",
      "html_url": "https://github.com/codex",
      "followers_url": "https://api.github.com/users/codex/followers",
      "following_url": "https://api.github.com/users/codex/following{/other_user}",
      "gists_url": "https://api.github.com/users/codex/gists{/gist_id}",
      "starred_url": "https://api.github.com/users/codex/starred{/owner}{/repo}",
      "subscriptions_url": "https://api.github.com/users/codex/subscriptions",
      "organizations_url": "https://api.github.com/users/codex/orgs",
      "repos_url": "https://api.github.com/users/codex/repos",
      "events_url": "https://api.github.com/users/codex/events{/privacy}",
      "received_events_url": "https://api.github.com/users/codex/received_events",
      "type": "User",
      "user_view_type": "public",
      "site_admin": false
    },
    "event": "mentioned",
    "commit_id": null,
    "commit_url": null,
    "created_at": "2026-05-01T14:18:45Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/140",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/140/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/140/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/140/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/140",
      "id": 4364700673,
      "node_id": "PR_kwDOSNUxQM7Xbtk5",
      "number": 140,
      "title": "feat(workflow): adopt inputs/ as canonical ingestion folder (ADR-0017)",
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
      "comments": 2,
      "created_at": "2026-05-01T13:49:15Z",
      "updated_at": "2026-05-01T14:23:10Z",
      "closed_at": "2026-05-01T14:23:08Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/140",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/140",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/140.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/140.patch",
        "merged_at": "2026-05-01T14:23:08Z"
      },
      "body": "## Summary\n\nCodifies a **cross-track convention**: every conductor consults `inputs/` at the start of its scope phase before asking the user for source material. Adopts [ADR-0017](docs/adr/0017-adopt-inputs-folder-as-canonical-ingestion-zone.md).\n\n- **Single canonical location** for new work packages — briefs, RFPs, design system zips, reference architectures, exported research, etc.\n- **Tracked, not gitignored.** Items committed alongside the work that consumes them.\n- **No auto-extract.** Archives are unpacked only after explicit human approval.\n- **Every conductor asks.** All 10 conversational entry points (`orchestrate`, `discovery-sprint`, `stock-taking`, `sales-cycle`, `project-run`, `portfolio-track`, `project-scaffolding`, `roadmap-management`, `quality-assurance`, `specorator-improvement`) honour the same intake protocol.\n- **Retention is per-track**, the user always decides.\n\n## What changed\n\n| File | Why |\n|---|---|\n| `docs/adr/0017-adopt-inputs-folder-as-canonical-ingestion-zone.md` | Decision rationale, alternatives, consequences. |\n| `docs/inputs-ingestion.md` | Cross-track methodology contract (intake protocol, retention table, do / don't). |\n| `inputs/README.md` | Folder purpose, quick rules, what does / does not belong. |\n| `.claude/skills/_shared/conductor-pattern.md` | New \"Intake gate\" section — covers `orchestrate`, `discovery-sprint`, `sales-cycle`, `stock-taking`, `portfolio-track` by linkage. |\n| `.claude/skills/{project-run,project-scaffolding,quality-assurance,roadmap-management,specorator-improvement}/SKILL.md` | Inline intake-gate reference — the 5 conductors that don't link the shared file. |\n| `AGENTS.md` | Operating rule: \"Consult `inputs/` at intake.\" |\n| `CLAUDE.md` | Convention bullet pointing at the methodology doc. |\n| `.claude/memory/MEMORY.md` | Indexed (Case B per `feedback_memory_edits.md` — codifies a new convention). |\n| `docs/sink.md` | Layout entry + Inputs sub-tree section. |\n\n## Why this matters\n\nBefore this PR, each track handled intake differently. Material dropped into ad-hoc folders (`./docs/`, `./scratch/`, the user's Downloads) went unconsulted. Conductors re-asked the user for context they thought they had already provided. The recent `inputs/Specorator Design System.zip` work package made the gap concrete — the assistant had to invent the convention on the spot.\n\nThis PR makes the convention canonical: one folder, every conductor honours it, no automatic extraction.\n\n## Acceptance checks\n\n- [x] `npm run verify` passes\n- [x] ADR-0017 renders in the ADR index\n- [x] Every conductor SKILL.md mentions the intake gate (5 inline + 5 via shared file)\n- [x] `inputs/README.md` exists, has frontmatter, and documents retention\n- [x] `docs/sink.md` lists the new sub-tree\n\n## What this PR does *not* do\n\n- Does **not** ship a `check:` script that verifies every conductor mentions the intake gate (that's a follow-up tooling change).\n- Does **not** modify any existing conductor's *flow* beyond inserting the intake-gate step at scope-phase start.\n- Does **not** change `.gitignore` — `inputs/` is intentionally tracked.\n- Does **not** auto-extract or read any zip currently in `inputs/`. Extraction remains a human-approved step every time.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/140/reactions",
        "total_count": 1,
        "+1": 1,
        "-1": 0,
        "laugh": 0,
        "hooray": 0,
        "confused": 0,
        "heart": 0,
        "rocket": 0,
        "eyes": 0
      },
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/140/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  }
]
```

## Reviews

### Review 4211487465

- Author: Luis85
- State: COMMENTED
- Commit: 5dbf541b8ff9c4ef158d791f9f6b470a29d1ff3e
- Submitted: 2026-05-01T14:14:38Z
- URL: https://github.com/Luis85/agentic-workflow/pull/140#pullrequestreview-4211487465

@codex review

## Review Comments
_No review comments._

## Raw API Payload

<details>
<summary>JSON snapshot</summary>

```json
{
  "type": "pull_request",
  "item": {
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/140",
    "id": 3614366009,
    "node_id": "PR_kwDOSNUxQM7Xbtk5",
    "html_url": "https://github.com/Luis85/agentic-workflow/pull/140",
    "diff_url": "https://github.com/Luis85/agentic-workflow/pull/140.diff",
    "patch_url": "https://github.com/Luis85/agentic-workflow/pull/140.patch",
    "issue_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/140",
    "number": 140,
    "state": "closed",
    "locked": false,
    "title": "feat(workflow): adopt inputs/ as canonical ingestion folder (ADR-0017)",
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
    "body": "## Summary\n\nCodifies a **cross-track convention**: every conductor consults `inputs/` at the start of its scope phase before asking the user for source material. Adopts [ADR-0017](docs/adr/0017-adopt-inputs-folder-as-canonical-ingestion-zone.md).\n\n- **Single canonical location** for new work packages — briefs, RFPs, design system zips, reference architectures, exported research, etc.\n- **Tracked, not gitignored.** Items committed alongside the work that consumes them.\n- **No auto-extract.** Archives are unpacked only after explicit human approval.\n- **Every conductor asks.** All 10 conversational entry points (`orchestrate`, `discovery-sprint`, `stock-taking`, `sales-cycle`, `project-run`, `portfolio-track`, `project-scaffolding`, `roadmap-management`, `quality-assurance`, `specorator-improvement`) honour the same intake protocol.\n- **Retention is per-track**, the user always decides.\n\n## What changed\n\n| File | Why |\n|---|---|\n| `docs/adr/0017-adopt-inputs-folder-as-canonical-ingestion-zone.md` | Decision rationale, alternatives, consequences. |\n| `docs/inputs-ingestion.md` | Cross-track methodology contract (intake protocol, retention table, do / don't). |\n| `inputs/README.md` | Folder purpose, quick rules, what does / does not belong. |\n| `.claude/skills/_shared/conductor-pattern.md` | New \"Intake gate\" section — covers `orchestrate`, `discovery-sprint`, `sales-cycle`, `stock-taking`, `portfolio-track` by linkage. |\n| `.claude/skills/{project-run,project-scaffolding,quality-assurance,roadmap-management,specorator-improvement}/SKILL.md` | Inline intake-gate reference — the 5 conductors that don't link the shared file. |\n| `AGENTS.md` | Operating rule: \"Consult `inputs/` at intake.\" |\n| `CLAUDE.md` | Convention bullet pointing at the methodology doc. |\n| `.claude/memory/MEMORY.md` | Indexed (Case B per `feedback_memory_edits.md` — codifies a new convention). |\n| `docs/sink.md` | Layout entry + Inputs sub-tree section. |\n\n## Why this matters\n\nBefore this PR, each track handled intake differently. Material dropped into ad-hoc folders (`./docs/`, `./scratch/`, the user's Downloads) went unconsulted. Conductors re-asked the user for context they thought they had already provided. The recent `inputs/Specorator Design System.zip` work package made the gap concrete — the assistant had to invent the convention on the spot.\n\nThis PR makes the convention canonical: one folder, every conductor honours it, no automatic extraction.\n\n## Acceptance checks\n\n- [x] `npm run verify` passes\n- [x] ADR-0017 renders in the ADR index\n- [x] Every conductor SKILL.md mentions the intake gate (5 inline + 5 via shared file)\n- [x] `inputs/README.md` exists, has frontmatter, and documents retention\n- [x] `docs/sink.md` lists the new sub-tree\n\n## What this PR does *not* do\n\n- Does **not** ship a `check:` script that verifies every conductor mentions the intake gate (that's a follow-up tooling change).\n- Does **not** modify any existing conductor's *flow* beyond inserting the intake-gate step at scope-phase start.\n- Does **not** change `.gitignore` — `inputs/` is intentionally tracked.\n- Does **not** auto-extract or read any zip currently in `inputs/`. Extraction remains a human-approved step every time.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
    "created_at": "2026-05-01T13:49:15Z",
    "updated_at": "2026-05-01T14:23:10Z",
    "closed_at": "2026-05-01T14:23:08Z",
    "merged_at": "2026-05-01T14:23:08Z",
    "merge_commit_sha": "56d19a5a089491e9554aead53014249a05d2733e",
    "assignees": [],
    "requested_reviewers": [],
    "requested_teams": [],
    "labels": [],
    "milestone": null,
    "draft": false,
    "commits_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/140/commits",
    "review_comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/140/comments",
    "review_comment_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments{/number}",
    "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/140/comments",
    "statuses_url": "https://api.github.com/repos/Luis85/agentic-workflow/statuses/28e18736720e73e800d7b62b8f213d4f85f5447f",
    "head": {
      "label": "Luis85:feat/inputs-ingestion",
      "ref": "feat/inputs-ingestion",
      "sha": "28e18736720e73e800d7b62b8f213d4f85f5447f",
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
      "sha": "5f93405331a2894c96a175d961c20841c1df7f63",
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
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/140"
      },
      "html": {
        "href": "https://github.com/Luis85/agentic-workflow/pull/140"
      },
      "issue": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/issues/140"
      },
      "comments": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/issues/140/comments"
      },
      "review_comments": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/140/comments"
      },
      "review_comment": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments{/number}"
      },
      "commits": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/140/commits"
      },
      "statuses": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/statuses/28e18736720e73e800d7b62b8f213d4f85f5447f"
      }
    },
    "author_association": "OWNER",
    "auto_merge": null,
    "assignee": null,
    "active_lock_reason": null,
    "commits": 2,
    "changed_files": 14,
    "additions": 345,
    "deletions": 2
  },
  "comments": [
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/comments/4359588476",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/140#issuecomment-4359588476",
      "issue_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/140",
      "id": 4359588476,
      "node_id": "IC_kwDOSNUxQM8AAAABA9oKfA",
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
      "created_at": "2026-05-01T13:49:20Z",
      "updated_at": "2026-05-01T13:49:20Z",
      "body": "You have reached your Codex usage limits for code reviews. You can see your limits in the [Codex usage dashboard](https://chatgpt.com/codex/cloud/settings/usage).\nTo continue using code reviews, you can upgrade your account or add credits to your account and enable them for code reviews in your [settings](https://chatgpt.com/codex/cloud/settings/code-review).",
      "author_association": "NONE",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/comments/4359588476/reactions",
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
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/comments/4359720063",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/140#issuecomment-4359720063",
      "issue_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/140",
      "id": 4359720063,
      "node_id": "IC_kwDOSNUxQM8AAAABA9wMfw",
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
      "created_at": "2026-05-01T14:18:43Z",
      "updated_at": "2026-05-01T14:18:43Z",
      "body": "Codex Review: Didn't find any major issues. Delightful!\n\n<details> <summary>ℹ️ About Codex in GitHub</summary>\n<br/>\n\n[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you\n- Open a pull request for review\n- Mark a draft as ready\n- Comment \"@codex review\".\n\nIf Codex has suggestions, it will comment; otherwise it will react with 👍.\n\n\n\n\nCodex can also answer questions or update the PR. Try commenting \"@codex address that feedback\".\n            \n</details>",
      "author_association": "NONE",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/comments/4359720063/reactions",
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
      "id": 25072398787,
      "node_id": "HRDE_lADOSNUxQM8AAAABBCgMAc8AAAAF1m5xww",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25072398787",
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
      "created_at": "2026-05-01T14:23:10Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/140",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/140/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/140/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/140/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/140",
        "id": 4364700673,
        "node_id": "PR_kwDOSNUxQM7Xbtk5",
        "number": 140,
        "title": "feat(workflow): adopt inputs/ as canonical ingestion folder (ADR-0017)",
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
        "comments": 2,
        "created_at": "2026-05-01T13:49:15Z",
        "updated_at": "2026-05-01T14:23:10Z",
        "closed_at": "2026-05-01T14:23:08Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/140",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/140",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/140.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/140.patch",
          "merged_at": "2026-05-01T14:23:08Z"
        },
        "body": "## Summary\n\nCodifies a **cross-track convention**: every conductor consults `inputs/` at the start of its scope phase before asking the user for source material. Adopts [ADR-0017](docs/adr/0017-adopt-inputs-folder-as-canonical-ingestion-zone.md).\n\n- **Single canonical location** for new work packages — briefs, RFPs, design system zips, reference architectures, exported research, etc.\n- **Tracked, not gitignored.** Items committed alongside the work that consumes them.\n- **No auto-extract.** Archives are unpacked only after explicit human approval.\n- **Every conductor asks.** All 10 conversational entry points (`orchestrate`, `discovery-sprint`, `stock-taking`, `sales-cycle`, `project-run`, `portfolio-track`, `project-scaffolding`, `roadmap-management`, `quality-assurance`, `specorator-improvement`) honour the same intake protocol.\n- **Retention is per-track**, the user always decides.\n\n## What changed\n\n| File | Why |\n|---|---|\n| `docs/adr/0017-adopt-inputs-folder-as-canonical-ingestion-zone.md` | Decision rationale, alternatives, consequences. |\n| `docs/inputs-ingestion.md` | Cross-track methodology contract (intake protocol, retention table, do / don't). |\n| `inputs/README.md` | Folder purpose, quick rules, what does / does not belong. |\n| `.claude/skills/_shared/conductor-pattern.md` | New \"Intake gate\" section — covers `orchestrate`, `discovery-sprint`, `sales-cycle`, `stock-taking`, `portfolio-track` by linkage. |\n| `.claude/skills/{project-run,project-scaffolding,quality-assurance,roadmap-management,specorator-improvement}/SKILL.md` | Inline intake-gate reference — the 5 conductors that don't link the shared file. |\n| `AGENTS.md` | Operating rule: \"Consult `inputs/` at intake.\" |\n| `CLAUDE.md` | Convention bullet pointing at the methodology doc. |\n| `.claude/memory/MEMORY.md` | Indexed (Case B per `feedback_memory_edits.md` — codifies a new convention). |\n| `docs/sink.md` | Layout entry + Inputs sub-tree section. |\n\n## Why this matters\n\nBefore this PR, each track handled intake differently. Material dropped into ad-hoc folders (`./docs/`, `./scratch/`, the user's Downloads) went unconsulted. Conductors re-asked the user for context they thought they had already provided. The recent `inputs/Specorator Design System.zip` work package made the gap concrete — the assistant had to invent the convention on the spot.\n\nThis PR makes the convention canonical: one folder, every conductor honours it, no automatic extraction.\n\n## Acceptance checks\n\n- [x] `npm run verify` passes\n- [x] ADR-0017 renders in the ADR index\n- [x] Every conductor SKILL.md mentions the intake gate (5 inline + 5 via shared file)\n- [x] `inputs/README.md` exists, has frontmatter, and documents retention\n- [x] `docs/sink.md` lists the new sub-tree\n\n## What this PR does *not* do\n\n- Does **not** ship a `check:` script that verifies every conductor mentions the intake gate (that's a follow-up tooling change).\n- Does **not** modify any existing conductor's *flow* beyond inserting the intake-gate step at scope-phase start.\n- Does **not** change `.gitignore` — `inputs/` is intentionally tracked.\n- Does **not** auto-extract or read any zip currently in `inputs/`. Extraction remains a human-approved step every time.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/140/reactions",
          "total_count": 1,
          "+1": 1,
          "-1": 0,
          "laugh": 0,
          "hooray": 0,
          "confused": 0,
          "heart": 0,
          "rocket": 0,
          "eyes": 0
        },
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/140/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25072397974,
      "node_id": "CE_lADOSNUxQM8AAAABBCgMAc8AAAAF1m5ulg",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25072397974",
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
      "created_at": "2026-05-01T14:23:08Z",
      "state_reason": null,
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/140",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/140/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/140/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/140/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/140",
        "id": 4364700673,
        "node_id": "PR_kwDOSNUxQM7Xbtk5",
        "number": 140,
        "title": "feat(workflow): adopt inputs/ as canonical ingestion folder (ADR-0017)",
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
        "comments": 2,
        "created_at": "2026-05-01T13:49:15Z",
        "updated_at": "2026-05-01T14:23:10Z",
        "closed_at": "2026-05-01T14:23:08Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/140",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/140",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/140.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/140.patch",
          "merged_at": "2026-05-01T14:23:08Z"
        },
        "body": "## Summary\n\nCodifies a **cross-track convention**: every conductor consults `inputs/` at the start of its scope phase before asking the user for source material. Adopts [ADR-0017](docs/adr/0017-adopt-inputs-folder-as-canonical-ingestion-zone.md).\n\n- **Single canonical location** for new work packages — briefs, RFPs, design system zips, reference architectures, exported research, etc.\n- **Tracked, not gitignored.** Items committed alongside the work that consumes them.\n- **No auto-extract.** Archives are unpacked only after explicit human approval.\n- **Every conductor asks.** All 10 conversational entry points (`orchestrate`, `discovery-sprint`, `stock-taking`, `sales-cycle`, `project-run`, `portfolio-track`, `project-scaffolding`, `roadmap-management`, `quality-assurance`, `specorator-improvement`) honour the same intake protocol.\n- **Retention is per-track**, the user always decides.\n\n## What changed\n\n| File | Why |\n|---|---|\n| `docs/adr/0017-adopt-inputs-folder-as-canonical-ingestion-zone.md` | Decision rationale, alternatives, consequences. |\n| `docs/inputs-ingestion.md` | Cross-track methodology contract (intake protocol, retention table, do / don't). |\n| `inputs/README.md` | Folder purpose, quick rules, what does / does not belong. |\n| `.claude/skills/_shared/conductor-pattern.md` | New \"Intake gate\" section — covers `orchestrate`, `discovery-sprint`, `sales-cycle`, `stock-taking`, `portfolio-track` by linkage. |\n| `.claude/skills/{project-run,project-scaffolding,quality-assurance,roadmap-management,specorator-improvement}/SKILL.md` | Inline intake-gate reference — the 5 conductors that don't link the shared file. |\n| `AGENTS.md` | Operating rule: \"Consult `inputs/` at intake.\" |\n| `CLAUDE.md` | Convention bullet pointing at the methodology doc. |\n| `.claude/memory/MEMORY.md` | Indexed (Case B per `feedback_memory_edits.md` — codifies a new convention). |\n| `docs/sink.md` | Layout entry + Inputs sub-tree section. |\n\n## Why this matters\n\nBefore this PR, each track handled intake differently. Material dropped into ad-hoc folders (`./docs/`, `./scratch/`, the user's Downloads) went unconsulted. Conductors re-asked the user for context they thought they had already provided. The recent `inputs/Specorator Design System.zip` work package made the gap concrete — the assistant had to invent the convention on the spot.\n\nThis PR makes the convention canonical: one folder, every conductor honours it, no automatic extraction.\n\n## Acceptance checks\n\n- [x] `npm run verify` passes\n- [x] ADR-0017 renders in the ADR index\n- [x] Every conductor SKILL.md mentions the intake gate (5 inline + 5 via shared file)\n- [x] `inputs/README.md` exists, has frontmatter, and documents retention\n- [x] `docs/sink.md` lists the new sub-tree\n\n## What this PR does *not* do\n\n- Does **not** ship a `check:` script that verifies every conductor mentions the intake gate (that's a follow-up tooling change).\n- Does **not** modify any existing conductor's *flow* beyond inserting the intake-gate step at scope-phase start.\n- Does **not** change `.gitignore` — `inputs/` is intentionally tracked.\n- Does **not** auto-extract or read any zip currently in `inputs/`. Extraction remains a human-approved step every time.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/140/reactions",
          "total_count": 1,
          "+1": 1,
          "-1": 0,
          "laugh": 0,
          "hooray": 0,
          "confused": 0,
          "heart": 0,
          "rocket": 0,
          "eyes": 0
        },
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/140/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25072397932,
      "node_id": "ME_lADOSNUxQM8AAAABBCgMAc8AAAAF1m5ubA",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25072397932",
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
      "commit_id": "56d19a5a089491e9554aead53014249a05d2733e",
      "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/56d19a5a089491e9554aead53014249a05d2733e",
      "created_at": "2026-05-01T14:23:08Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/140",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/140/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/140/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/140/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/140",
        "id": 4364700673,
        "node_id": "PR_kwDOSNUxQM7Xbtk5",
        "number": 140,
        "title": "feat(workflow): adopt inputs/ as canonical ingestion folder (ADR-0017)",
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
        "comments": 2,
        "created_at": "2026-05-01T13:49:15Z",
        "updated_at": "2026-05-01T14:23:10Z",
        "closed_at": "2026-05-01T14:23:08Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/140",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/140",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/140.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/140.patch",
          "merged_at": "2026-05-01T14:23:08Z"
        },
        "body": "## Summary\n\nCodifies a **cross-track convention**: every conductor consults `inputs/` at the start of its scope phase before asking the user for source material. Adopts [ADR-0017](docs/adr/0017-adopt-inputs-folder-as-canonical-ingestion-zone.md).\n\n- **Single canonical location** for new work packages — briefs, RFPs, design system zips, reference architectures, exported research, etc.\n- **Tracked, not gitignored.** Items committed alongside the work that consumes them.\n- **No auto-extract.** Archives are unpacked only after explicit human approval.\n- **Every conductor asks.** All 10 conversational entry points (`orchestrate`, `discovery-sprint`, `stock-taking`, `sales-cycle`, `project-run`, `portfolio-track`, `project-scaffolding`, `roadmap-management`, `quality-assurance`, `specorator-improvement`) honour the same intake protocol.\n- **Retention is per-track**, the user always decides.\n\n## What changed\n\n| File | Why |\n|---|---|\n| `docs/adr/0017-adopt-inputs-folder-as-canonical-ingestion-zone.md` | Decision rationale, alternatives, consequences. |\n| `docs/inputs-ingestion.md` | Cross-track methodology contract (intake protocol, retention table, do / don't). |\n| `inputs/README.md` | Folder purpose, quick rules, what does / does not belong. |\n| `.claude/skills/_shared/conductor-pattern.md` | New \"Intake gate\" section — covers `orchestrate`, `discovery-sprint`, `sales-cycle`, `stock-taking`, `portfolio-track` by linkage. |\n| `.claude/skills/{project-run,project-scaffolding,quality-assurance,roadmap-management,specorator-improvement}/SKILL.md` | Inline intake-gate reference — the 5 conductors that don't link the shared file. |\n| `AGENTS.md` | Operating rule: \"Consult `inputs/` at intake.\" |\n| `CLAUDE.md` | Convention bullet pointing at the methodology doc. |\n| `.claude/memory/MEMORY.md` | Indexed (Case B per `feedback_memory_edits.md` — codifies a new convention). |\n| `docs/sink.md` | Layout entry + Inputs sub-tree section. |\n\n## Why this matters\n\nBefore this PR, each track handled intake differently. Material dropped into ad-hoc folders (`./docs/`, `./scratch/`, the user's Downloads) went unconsulted. Conductors re-asked the user for context they thought they had already provided. The recent `inputs/Specorator Design System.zip` work package made the gap concrete — the assistant had to invent the convention on the spot.\n\nThis PR makes the convention canonical: one folder, every conductor honours it, no automatic extraction.\n\n## Acceptance checks\n\n- [x] `npm run verify` passes\n- [x] ADR-0017 renders in the ADR index\n- [x] Every conductor SKILL.md mentions the intake gate (5 inline + 5 via shared file)\n- [x] `inputs/README.md` exists, has frontmatter, and documents retention\n- [x] `docs/sink.md` lists the new sub-tree\n\n## What this PR does *not* do\n\n- Does **not** ship a `check:` script that verifies every conductor mentions the intake gate (that's a follow-up tooling change).\n- Does **not** modify any existing conductor's *flow* beyond inserting the intake-gate step at scope-phase start.\n- Does **not** change `.gitignore` — `inputs/` is intentionally tracked.\n- Does **not** auto-extract or read any zip currently in `inputs/`. Extraction remains a human-approved step every time.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/140/reactions",
          "total_count": 1,
          "+1": 1,
          "-1": 0,
          "laugh": 0,
          "hooray": 0,
          "confused": 0,
          "heart": 0,
          "rocket": 0,
          "eyes": 0
        },
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/140/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25072293247,
      "node_id": "SE_lADOSNUxQM8AAAABBCgMAc8AAAAF1mzVfw",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25072293247",
      "actor": {
        "login": "codex",
        "id": 267193182,
        "node_id": "U_kgDOD-0LXg",
        "avatar_url": "https://avatars.githubusercontent.com/u/267193182?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/codex",
        "html_url": "https://github.com/codex",
        "followers_url": "https://api.github.com/users/codex/followers",
        "following_url": "https://api.github.com/users/codex/following{/other_user}",
        "gists_url": "https://api.github.com/users/codex/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/codex/starred{/owner}{/repo}",
        "subscriptions_url": "https://api.github.com/users/codex/subscriptions",
        "organizations_url": "https://api.github.com/users/codex/orgs",
        "repos_url": "https://api.github.com/users/codex/repos",
        "events_url": "https://api.github.com/users/codex/events{/privacy}",
        "received_events_url": "https://api.github.com/users/codex/received_events",
        "type": "User",
        "user_view_type": "public",
        "site_admin": false
      },
      "event": "subscribed",
      "commit_id": null,
      "commit_url": null,
      "created_at": "2026-05-01T14:18:45Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/140",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/140/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/140/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/140/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/140",
        "id": 4364700673,
        "node_id": "PR_kwDOSNUxQM7Xbtk5",
        "number": 140,
        "title": "feat(workflow): adopt inputs/ as canonical ingestion folder (ADR-0017)",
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
        "comments": 2,
        "created_at": "2026-05-01T13:49:15Z",
        "updated_at": "2026-05-01T14:23:10Z",
        "closed_at": "2026-05-01T14:23:08Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/140",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/140",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/140.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/140.patch",
          "merged_at": "2026-05-01T14:23:08Z"
        },
        "body": "## Summary\n\nCodifies a **cross-track convention**: every conductor consults `inputs/` at the start of its scope phase before asking the user for source material. Adopts [ADR-0017](docs/adr/0017-adopt-inputs-folder-as-canonical-ingestion-zone.md).\n\n- **Single canonical location** for new work packages — briefs, RFPs, design system zips, reference architectures, exported research, etc.\n- **Tracked, not gitignored.** Items committed alongside the work that consumes them.\n- **No auto-extract.** Archives are unpacked only after explicit human approval.\n- **Every conductor asks.** All 10 conversational entry points (`orchestrate`, `discovery-sprint`, `stock-taking`, `sales-cycle`, `project-run`, `portfolio-track`, `project-scaffolding`, `roadmap-management`, `quality-assurance`, `specorator-improvement`) honour the same intake protocol.\n- **Retention is per-track**, the user always decides.\n\n## What changed\n\n| File | Why |\n|---|---|\n| `docs/adr/0017-adopt-inputs-folder-as-canonical-ingestion-zone.md` | Decision rationale, alternatives, consequences. |\n| `docs/inputs-ingestion.md` | Cross-track methodology contract (intake protocol, retention table, do / don't). |\n| `inputs/README.md` | Folder purpose, quick rules, what does / does not belong. |\n| `.claude/skills/_shared/conductor-pattern.md` | New \"Intake gate\" section — covers `orchestrate`, `discovery-sprint`, `sales-cycle`, `stock-taking`, `portfolio-track` by linkage. |\n| `.claude/skills/{project-run,project-scaffolding,quality-assurance,roadmap-management,specorator-improvement}/SKILL.md` | Inline intake-gate reference — the 5 conductors that don't link the shared file. |\n| `AGENTS.md` | Operating rule: \"Consult `inputs/` at intake.\" |\n| `CLAUDE.md` | Convention bullet pointing at the methodology doc. |\n| `.claude/memory/MEMORY.md` | Indexed (Case B per `feedback_memory_edits.md` — codifies a new convention). |\n| `docs/sink.md` | Layout entry + Inputs sub-tree section. |\n\n## Why this matters\n\nBefore this PR, each track handled intake differently. Material dropped into ad-hoc folders (`./docs/`, `./scratch/`, the user's Downloads) went unconsulted. Conductors re-asked the user for context they thought they had already provided. The recent `inputs/Specorator Design System.zip` work package made the gap concrete — the assistant had to invent the convention on the spot.\n\nThis PR makes the convention canonical: one folder, every conductor honours it, no automatic extraction.\n\n## Acceptance checks\n\n- [x] `npm run verify` passes\n- [x] ADR-0017 renders in the ADR index\n- [x] Every conductor SKILL.md mentions the intake gate (5 inline + 5 via shared file)\n- [x] `inputs/README.md` exists, has frontmatter, and documents retention\n- [x] `docs/sink.md` lists the new sub-tree\n\n## What this PR does *not* do\n\n- Does **not** ship a `check:` script that verifies every conductor mentions the intake gate (that's a follow-up tooling change).\n- Does **not** modify any existing conductor's *flow* beyond inserting the intake-gate step at scope-phase start.\n- Does **not** change `.gitignore` — `inputs/` is intentionally tracked.\n- Does **not** auto-extract or read any zip currently in `inputs/`. Extraction remains a human-approved step every time.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/140/reactions",
          "total_count": 1,
          "+1": 1,
          "-1": 0,
          "laugh": 0,
          "hooray": 0,
          "confused": 0,
          "heart": 0,
          "rocket": 0,
          "eyes": 0
        },
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/140/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25072293198,
      "node_id": "MEE_lADOSNUxQM8AAAABBCgMAc8AAAAF1mzVTg",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25072293198",
      "actor": {
        "login": "codex",
        "id": 267193182,
        "node_id": "U_kgDOD-0LXg",
        "avatar_url": "https://avatars.githubusercontent.com/u/267193182?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/codex",
        "html_url": "https://github.com/codex",
        "followers_url": "https://api.github.com/users/codex/followers",
        "following_url": "https://api.github.com/users/codex/following{/other_user}",
        "gists_url": "https://api.github.com/users/codex/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/codex/starred{/owner}{/repo}",
        "subscriptions_url": "https://api.github.com/users/codex/subscriptions",
        "organizations_url": "https://api.github.com/users/codex/orgs",
        "repos_url": "https://api.github.com/users/codex/repos",
        "events_url": "https://api.github.com/users/codex/events{/privacy}",
        "received_events_url": "https://api.github.com/users/codex/received_events",
        "type": "User",
        "user_view_type": "public",
        "site_admin": false
      },
      "event": "mentioned",
      "commit_id": null,
      "commit_url": null,
      "created_at": "2026-05-01T14:18:45Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/140",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/140/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/140/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/140/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/140",
        "id": 4364700673,
        "node_id": "PR_kwDOSNUxQM7Xbtk5",
        "number": 140,
        "title": "feat(workflow): adopt inputs/ as canonical ingestion folder (ADR-0017)",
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
        "comments": 2,
        "created_at": "2026-05-01T13:49:15Z",
        "updated_at": "2026-05-01T14:23:10Z",
        "closed_at": "2026-05-01T14:23:08Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/140",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/140",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/140.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/140.patch",
          "merged_at": "2026-05-01T14:23:08Z"
        },
        "body": "## Summary\n\nCodifies a **cross-track convention**: every conductor consults `inputs/` at the start of its scope phase before asking the user for source material. Adopts [ADR-0017](docs/adr/0017-adopt-inputs-folder-as-canonical-ingestion-zone.md).\n\n- **Single canonical location** for new work packages — briefs, RFPs, design system zips, reference architectures, exported research, etc.\n- **Tracked, not gitignored.** Items committed alongside the work that consumes them.\n- **No auto-extract.** Archives are unpacked only after explicit human approval.\n- **Every conductor asks.** All 10 conversational entry points (`orchestrate`, `discovery-sprint`, `stock-taking`, `sales-cycle`, `project-run`, `portfolio-track`, `project-scaffolding`, `roadmap-management`, `quality-assurance`, `specorator-improvement`) honour the same intake protocol.\n- **Retention is per-track**, the user always decides.\n\n## What changed\n\n| File | Why |\n|---|---|\n| `docs/adr/0017-adopt-inputs-folder-as-canonical-ingestion-zone.md` | Decision rationale, alternatives, consequences. |\n| `docs/inputs-ingestion.md` | Cross-track methodology contract (intake protocol, retention table, do / don't). |\n| `inputs/README.md` | Folder purpose, quick rules, what does / does not belong. |\n| `.claude/skills/_shared/conductor-pattern.md` | New \"Intake gate\" section — covers `orchestrate`, `discovery-sprint`, `sales-cycle`, `stock-taking`, `portfolio-track` by linkage. |\n| `.claude/skills/{project-run,project-scaffolding,quality-assurance,roadmap-management,specorator-improvement}/SKILL.md` | Inline intake-gate reference — the 5 conductors that don't link the shared file. |\n| `AGENTS.md` | Operating rule: \"Consult `inputs/` at intake.\" |\n| `CLAUDE.md` | Convention bullet pointing at the methodology doc. |\n| `.claude/memory/MEMORY.md` | Indexed (Case B per `feedback_memory_edits.md` — codifies a new convention). |\n| `docs/sink.md` | Layout entry + Inputs sub-tree section. |\n\n## Why this matters\n\nBefore this PR, each track handled intake differently. Material dropped into ad-hoc folders (`./docs/`, `./scratch/`, the user's Downloads) went unconsulted. Conductors re-asked the user for context they thought they had already provided. The recent `inputs/Specorator Design System.zip` work package made the gap concrete — the assistant had to invent the convention on the spot.\n\nThis PR makes the convention canonical: one folder, every conductor honours it, no automatic extraction.\n\n## Acceptance checks\n\n- [x] `npm run verify` passes\n- [x] ADR-0017 renders in the ADR index\n- [x] Every conductor SKILL.md mentions the intake gate (5 inline + 5 via shared file)\n- [x] `inputs/README.md` exists, has frontmatter, and documents retention\n- [x] `docs/sink.md` lists the new sub-tree\n\n## What this PR does *not* do\n\n- Does **not** ship a `check:` script that verifies every conductor mentions the intake gate (that's a follow-up tooling change).\n- Does **not** modify any existing conductor's *flow* beyond inserting the intake-gate step at scope-phase start.\n- Does **not** change `.gitignore` — `inputs/` is intentionally tracked.\n- Does **not** auto-extract or read any zip currently in `inputs/`. Extraction remains a human-approved step every time.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/140/reactions",
          "total_count": 1,
          "+1": 1,
          "-1": 0,
          "laugh": 0,
          "hooray": 0,
          "confused": 0,
          "heart": 0,
          "rocket": 0,
          "eyes": 0
        },
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/140/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    }
  ],
  "reviews": [
    {
      "id": 4211487465,
      "node_id": "PRR_kwDOSNUxQM77BjLp",
      "user": {
        "login": "Luis85",
        "id": 3923861,
        "node_id": "MDQ6VXNlcjM5MjM4NjE=",
        "avatar_url": "https://avatars.githubusercontent.com/u/3923861?u=9599694aa1ec73a4621b906356073e3fd02d27e4&v=4",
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
      "body": "@codex review",
      "state": "COMMENTED",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/140#pullrequestreview-4211487465",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/140",
      "author_association": "OWNER",
      "_links": {
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/140#pullrequestreview-4211487465"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/140"
        }
      },
      "submitted_at": "2026-05-01T14:14:38Z",
      "commit_id": "5dbf541b8ff9c4ef158d791f9f6b470a29d1ff3e"
    }
  ],
  "reviewComments": []
}
```

</details>
