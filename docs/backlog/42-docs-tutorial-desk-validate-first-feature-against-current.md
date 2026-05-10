---
number: 42
kind: pull-request
type: pull-request
type_locked: false
title: "docs(tutorial): desk-validate first-feature against current main"
aliases:
  - "docs(tutorial): desk-validate first-feature against current main"
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/42
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-04-28T19:54:34Z
updated_at: 2026-04-28T20:03:36Z
closed_at: 2026-04-28T20:03:34Z
comments_count: 0
events_count: 4
locked: false
feature_slug: null
stage: null
roadmap_status: cancelled
draft: false
merged: true
merged_at: 2026-04-28T20:03:34Z
merge_commit_sha: e0c499c11b7b1dd754e674526f77726e240e4b43
base_ref: main
head_ref: docs/validate-first-feature-tutorial
review_count: 2
review_comments_count: 2
commit_count: 2
changed_files: 1
additions: 46
deletions: 36
tags:
  - kind/pull-request
  - type/pull-request
  - status/cancelled
---

# docs(tutorial): desk-validate first-feature against current main

Source: https://github.com/Luis85/agentic-workflow/pull/42

## Body

## Summary

Path C of the validation plan agreed in chat: desk-validate the first-feature tutorial without running it live. Re-read every `/spec:*` command, every agent definition, and every artifact template against the tutorial; patch all drift; flip the Status banner.

### Subject change

The original tutorial added a row to an inline glossary **table in `README.md`**. That table no longer exists — [ADR-0010](docs/adr/0010-shard-glossary-into-one-file-per-term.md) sharded the glossary into one-file-per-term under `docs/glossary/`. The tutorial subject is now **create `docs/glossary/tracer-bullet.md` from `templates/glossary-entry-template.md`**. A pragmatism note up front tells the reader that a real glossary entry would normally just use `/glossary:new`; the lifecycle is run here for teaching.

### Per-stage drift fixed

Each step was cross-checked against the live template / command / agent file. Concrete drift, with the source of truth in parens:

- **Stage 0** — workflow-state.md frontmatter `current_stage: idea` + Stage progress table (`templates/workflow-state-template.md`). The made-up `Active stage: Stage 1 — Idea` line is gone. Tutorial now uses `/spec:start glossary-term DOCS` to set the AREA explicitly.
- **Stage 1** — idea.md sections are now the real ones — `Problem statement`, `Target users`, `Desired outcome`, `Constraints`, `Open questions` (`templates/idea-template.md`). The made-up `Goal` / `Success signal` is gone.
- **Stage 2** — research.md sections aligned with `templates/research-template.md`.
- **Stage 3** — requirements.md is a PRD (`id: PRD-DOCS-NNN`) with `REQ-DOCS-NNN` inside.
- **Stage 4** — design.md owner=architect, collaborators=[ux-designer, ui-designer, architect], Parts A/B/C (`templates/design-template.md`).
- **Stage 5** — spec.md uses `id: SPECDOC-DOCS-NNN`, with `SPEC-DOCS-NNN` per interface (`templates/spec-template.md`).
- **Stage 6** — tasks.md follows `templates/tasks-template.md` — emoji markers, `Satisfies:` field, owner restricted to `dev|qa|sre|human`, TDD ordering enforced.
- **Stage 7** — `/spec:implement` runs one task per invocation, routes by owner, proposes a per-task commit `feat(<area>): <task-id> <title>`. Tutorial walks qa-then-dev. implementation-log entry shape (Files changed, Commit, Spec reference, Outcome, Deviation) is correct now.
- **Stage 8** — test-report has a Summary table + Per-requirement results table — not "every assertion as PASS".
- **Stage 9** — review verdict is the checkbox triplet (Approved / Approved with conditions / Blocked) per `templates/review-template.md`. Mentions RTM regeneration.
- **Stage 11** — retrospective sections from `templates/retrospective-template.md` (Outcome, What worked, What didn't, Spec adherence, Process observations) — not the made-up What-worked/What-didn't/Actions triple.

### Status banner

```
Status: Desk-validated 2026-04-28 against commit `bbe92492ac`. Every step
was cross-checked against the live `/spec:*` command files, the agent
definitions, and the artifact templates. No live run yet — a 60–90
minute end-to-end re-run from a clean clone is still planned, and any
discrepancies it surfaces will be patched in a follow-up.
```

## Test plan

- [x] `npm run verify` green locally — links, ADR index, command inventories, script docs, frontmatter, spec state, traceability all pass.
- [x] Subject swap is consistent — every reference to "README glossary" replaced with `docs/glossary/<slug>.md`; cleanup snippet at the bottom updated.
- [x] Hub-drift trigger does not fire — only edits to existing files, no add/rename/remove under `docs/`.
- [ ] Live tutorial re-run from a clean clone — explicitly out of scope for this PR; deferred to a follow-up branch as agreed.

## Out of scope

- Live workflow run (Path A from the original three-option list).
- Edits to other docs/ files.

🤖 Generated with [Claude Code](https://claude.com/claude-code)

## Comments
_No comments._

## Issue Events

```json
[
  {
    "id": 24963606102,
    "node_id": "HRDE_lADOSNUxQM8AAAABAwf0Xc8AAAAFz_JmVg",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/24963606102",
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
    "created_at": "2026-04-28T20:03:36Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/42",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/42/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/42/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/42/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/42",
      "id": 4345820253,
      "node_id": "PR_kwDOSNUxQM7WeCXL",
      "number": 42,
      "title": "docs(tutorial): desk-validate first-feature against current main",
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
      "created_at": "2026-04-28T19:54:34Z",
      "updated_at": "2026-04-28T20:03:36Z",
      "closed_at": "2026-04-28T20:03:34Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/42",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/42",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/42.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/42.patch",
        "merged_at": "2026-04-28T20:03:34Z"
      },
      "body": "## Summary\n\nPath C of the validation plan agreed in chat: desk-validate the first-feature tutorial without running it live. Re-read every `/spec:*` command, every agent definition, and every artifact template against the tutorial; patch all drift; flip the Status banner.\n\n### Subject change\n\nThe original tutorial added a row to an inline glossary **table in `README.md`**. That table no longer exists — [ADR-0010](docs/adr/0010-shard-glossary-into-one-file-per-term.md) sharded the glossary into one-file-per-term under `docs/glossary/`. The tutorial subject is now **create `docs/glossary/tracer-bullet.md` from `templates/glossary-entry-template.md`**. A pragmatism note up front tells the reader that a real glossary entry would normally just use `/glossary:new`; the lifecycle is run here for teaching.\n\n### Per-stage drift fixed\n\nEach step was cross-checked against the live template / command / agent file. Concrete drift, with the source of truth in parens:\n\n- **Stage 0** — workflow-state.md frontmatter `current_stage: idea` + Stage progress table (`templates/workflow-state-template.md`). The made-up `Active stage: Stage 1 — Idea` line is gone. Tutorial now uses `/spec:start glossary-term DOCS` to set the AREA explicitly.\n- **Stage 1** — idea.md sections are now the real ones — `Problem statement`, `Target users`, `Desired outcome`, `Constraints`, `Open questions` (`templates/idea-template.md`). The made-up `Goal` / `Success signal` is gone.\n- **Stage 2** — research.md sections aligned with `templates/research-template.md`.\n- **Stage 3** — requirements.md is a PRD (`id: PRD-DOCS-NNN`) with `REQ-DOCS-NNN` inside.\n- **Stage 4** — design.md owner=architect, collaborators=[ux-designer, ui-designer, architect], Parts A/B/C (`templates/design-template.md`).\n- **Stage 5** — spec.md uses `id: SPECDOC-DOCS-NNN`, with `SPEC-DOCS-NNN` per interface (`templates/spec-template.md`).\n- **Stage 6** — tasks.md follows `templates/tasks-template.md` — emoji markers, `Satisfies:` field, owner restricted to `dev|qa|sre|human`, TDD ordering enforced.\n- **Stage 7** — `/spec:implement` runs one task per invocation, routes by owner, proposes a per-task commit `feat(<area>): <task-id> <title>`. Tutorial walks qa-then-dev. implementation-log entry shape (Files changed, Commit, Spec reference, Outcome, Deviation) is correct now.\n- **Stage 8** — test-report has a Summary table + Per-requirement results table — not \"every assertion as PASS\".\n- **Stage 9** — review verdict is the checkbox triplet (Approved / Approved with conditions / Blocked) per `templates/review-template.md`. Mentions RTM regeneration.\n- **Stage 11** — retrospective sections from `templates/retrospective-template.md` (Outcome, What worked, What didn't, Spec adherence, Process observations) — not the made-up What-worked/What-didn't/Actions triple.\n\n### Status banner\n\n```\nStatus: Desk-validated 2026-04-28 against commit `bbe92492ac`. Every step\nwas cross-checked against the live `/spec:*` command files, the agent\ndefinitions, and the artifact templates. No live run yet — a 60–90\nminute end-to-end re-run from a clean clone is still planned, and any\ndiscrepancies it surfaces will be patched in a follow-up.\n```\n\n## Test plan\n\n- [x] `npm run verify` green locally — links, ADR index, command inventories, script docs, frontmatter, spec state, traceability all pass.\n- [x] Subject swap is consistent — every reference to \"README glossary\" replaced with `docs/glossary/<slug>.md`; cleanup snippet at the bottom updated.\n- [x] Hub-drift trigger does not fire — only edits to existing files, no add/rename/remove under `docs/`.\n- [ ] Live tutorial re-run from a clean clone — explicitly out of scope for this PR; deferred to a follow-up branch as agreed.\n\n## Out of scope\n\n- Live workflow run (Path A from the original three-option list).\n- Edits to other docs/ files.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/42/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/42/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 24963604876,
    "node_id": "CE_lADOSNUxQM8AAAABAwf0Xc8AAAAFz_JhjA",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/24963604876",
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
    "created_at": "2026-04-28T20:03:35Z",
    "state_reason": null,
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/42",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/42/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/42/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/42/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/42",
      "id": 4345820253,
      "node_id": "PR_kwDOSNUxQM7WeCXL",
      "number": 42,
      "title": "docs(tutorial): desk-validate first-feature against current main",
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
      "created_at": "2026-04-28T19:54:34Z",
      "updated_at": "2026-04-28T20:03:36Z",
      "closed_at": "2026-04-28T20:03:34Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/42",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/42",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/42.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/42.patch",
        "merged_at": "2026-04-28T20:03:34Z"
      },
      "body": "## Summary\n\nPath C of the validation plan agreed in chat: desk-validate the first-feature tutorial without running it live. Re-read every `/spec:*` command, every agent definition, and every artifact template against the tutorial; patch all drift; flip the Status banner.\n\n### Subject change\n\nThe original tutorial added a row to an inline glossary **table in `README.md`**. That table no longer exists — [ADR-0010](docs/adr/0010-shard-glossary-into-one-file-per-term.md) sharded the glossary into one-file-per-term under `docs/glossary/`. The tutorial subject is now **create `docs/glossary/tracer-bullet.md` from `templates/glossary-entry-template.md`**. A pragmatism note up front tells the reader that a real glossary entry would normally just use `/glossary:new`; the lifecycle is run here for teaching.\n\n### Per-stage drift fixed\n\nEach step was cross-checked against the live template / command / agent file. Concrete drift, with the source of truth in parens:\n\n- **Stage 0** — workflow-state.md frontmatter `current_stage: idea` + Stage progress table (`templates/workflow-state-template.md`). The made-up `Active stage: Stage 1 — Idea` line is gone. Tutorial now uses `/spec:start glossary-term DOCS` to set the AREA explicitly.\n- **Stage 1** — idea.md sections are now the real ones — `Problem statement`, `Target users`, `Desired outcome`, `Constraints`, `Open questions` (`templates/idea-template.md`). The made-up `Goal` / `Success signal` is gone.\n- **Stage 2** — research.md sections aligned with `templates/research-template.md`.\n- **Stage 3** — requirements.md is a PRD (`id: PRD-DOCS-NNN`) with `REQ-DOCS-NNN` inside.\n- **Stage 4** — design.md owner=architect, collaborators=[ux-designer, ui-designer, architect], Parts A/B/C (`templates/design-template.md`).\n- **Stage 5** — spec.md uses `id: SPECDOC-DOCS-NNN`, with `SPEC-DOCS-NNN` per interface (`templates/spec-template.md`).\n- **Stage 6** — tasks.md follows `templates/tasks-template.md` — emoji markers, `Satisfies:` field, owner restricted to `dev|qa|sre|human`, TDD ordering enforced.\n- **Stage 7** — `/spec:implement` runs one task per invocation, routes by owner, proposes a per-task commit `feat(<area>): <task-id> <title>`. Tutorial walks qa-then-dev. implementation-log entry shape (Files changed, Commit, Spec reference, Outcome, Deviation) is correct now.\n- **Stage 8** — test-report has a Summary table + Per-requirement results table — not \"every assertion as PASS\".\n- **Stage 9** — review verdict is the checkbox triplet (Approved / Approved with conditions / Blocked) per `templates/review-template.md`. Mentions RTM regeneration.\n- **Stage 11** — retrospective sections from `templates/retrospective-template.md` (Outcome, What worked, What didn't, Spec adherence, Process observations) — not the made-up What-worked/What-didn't/Actions triple.\n\n### Status banner\n\n```\nStatus: Desk-validated 2026-04-28 against commit `bbe92492ac`. Every step\nwas cross-checked against the live `/spec:*` command files, the agent\ndefinitions, and the artifact templates. No live run yet — a 60–90\nminute end-to-end re-run from a clean clone is still planned, and any\ndiscrepancies it surfaces will be patched in a follow-up.\n```\n\n## Test plan\n\n- [x] `npm run verify` green locally — links, ADR index, command inventories, script docs, frontmatter, spec state, traceability all pass.\n- [x] Subject swap is consistent — every reference to \"README glossary\" replaced with `docs/glossary/<slug>.md`; cleanup snippet at the bottom updated.\n- [x] Hub-drift trigger does not fire — only edits to existing files, no add/rename/remove under `docs/`.\n- [ ] Live tutorial re-run from a clean clone — explicitly out of scope for this PR; deferred to a follow-up branch as agreed.\n\n## Out of scope\n\n- Live workflow run (Path A from the original three-option list).\n- Edits to other docs/ files.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/42/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/42/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 24963604810,
    "node_id": "ME_lADOSNUxQM8AAAABAwf0Xc8AAAAFz_JhSg",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/24963604810",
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
    "commit_id": "e0c499c11b7b1dd754e674526f77726e240e4b43",
    "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/e0c499c11b7b1dd754e674526f77726e240e4b43",
    "created_at": "2026-04-28T20:03:34Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/42",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/42/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/42/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/42/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/42",
      "id": 4345820253,
      "node_id": "PR_kwDOSNUxQM7WeCXL",
      "number": 42,
      "title": "docs(tutorial): desk-validate first-feature against current main",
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
      "created_at": "2026-04-28T19:54:34Z",
      "updated_at": "2026-04-28T20:03:36Z",
      "closed_at": "2026-04-28T20:03:34Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/42",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/42",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/42.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/42.patch",
        "merged_at": "2026-04-28T20:03:34Z"
      },
      "body": "## Summary\n\nPath C of the validation plan agreed in chat: desk-validate the first-feature tutorial without running it live. Re-read every `/spec:*` command, every agent definition, and every artifact template against the tutorial; patch all drift; flip the Status banner.\n\n### Subject change\n\nThe original tutorial added a row to an inline glossary **table in `README.md`**. That table no longer exists — [ADR-0010](docs/adr/0010-shard-glossary-into-one-file-per-term.md) sharded the glossary into one-file-per-term under `docs/glossary/`. The tutorial subject is now **create `docs/glossary/tracer-bullet.md` from `templates/glossary-entry-template.md`**. A pragmatism note up front tells the reader that a real glossary entry would normally just use `/glossary:new`; the lifecycle is run here for teaching.\n\n### Per-stage drift fixed\n\nEach step was cross-checked against the live template / command / agent file. Concrete drift, with the source of truth in parens:\n\n- **Stage 0** — workflow-state.md frontmatter `current_stage: idea` + Stage progress table (`templates/workflow-state-template.md`). The made-up `Active stage: Stage 1 — Idea` line is gone. Tutorial now uses `/spec:start glossary-term DOCS` to set the AREA explicitly.\n- **Stage 1** — idea.md sections are now the real ones — `Problem statement`, `Target users`, `Desired outcome`, `Constraints`, `Open questions` (`templates/idea-template.md`). The made-up `Goal` / `Success signal` is gone.\n- **Stage 2** — research.md sections aligned with `templates/research-template.md`.\n- **Stage 3** — requirements.md is a PRD (`id: PRD-DOCS-NNN`) with `REQ-DOCS-NNN` inside.\n- **Stage 4** — design.md owner=architect, collaborators=[ux-designer, ui-designer, architect], Parts A/B/C (`templates/design-template.md`).\n- **Stage 5** — spec.md uses `id: SPECDOC-DOCS-NNN`, with `SPEC-DOCS-NNN` per interface (`templates/spec-template.md`).\n- **Stage 6** — tasks.md follows `templates/tasks-template.md` — emoji markers, `Satisfies:` field, owner restricted to `dev|qa|sre|human`, TDD ordering enforced.\n- **Stage 7** — `/spec:implement` runs one task per invocation, routes by owner, proposes a per-task commit `feat(<area>): <task-id> <title>`. Tutorial walks qa-then-dev. implementation-log entry shape (Files changed, Commit, Spec reference, Outcome, Deviation) is correct now.\n- **Stage 8** — test-report has a Summary table + Per-requirement results table — not \"every assertion as PASS\".\n- **Stage 9** — review verdict is the checkbox triplet (Approved / Approved with conditions / Blocked) per `templates/review-template.md`. Mentions RTM regeneration.\n- **Stage 11** — retrospective sections from `templates/retrospective-template.md` (Outcome, What worked, What didn't, Spec adherence, Process observations) — not the made-up What-worked/What-didn't/Actions triple.\n\n### Status banner\n\n```\nStatus: Desk-validated 2026-04-28 against commit `bbe92492ac`. Every step\nwas cross-checked against the live `/spec:*` command files, the agent\ndefinitions, and the artifact templates. No live run yet — a 60–90\nminute end-to-end re-run from a clean clone is still planned, and any\ndiscrepancies it surfaces will be patched in a follow-up.\n```\n\n## Test plan\n\n- [x] `npm run verify` green locally — links, ADR index, command inventories, script docs, frontmatter, spec state, traceability all pass.\n- [x] Subject swap is consistent — every reference to \"README glossary\" replaced with `docs/glossary/<slug>.md`; cleanup snippet at the bottom updated.\n- [x] Hub-drift trigger does not fire — only edits to existing files, no add/rename/remove under `docs/`.\n- [ ] Live tutorial re-run from a clean clone — explicitly out of scope for this PR; deferred to a follow-up branch as agreed.\n\n## Out of scope\n\n- Live workflow run (Path A from the original three-option list).\n- Edits to other docs/ files.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/42/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/42/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 24963549773,
    "node_id": "REFE_lADOSNUxQM8AAAABAwf0Xc8AAAAFz_GKTQ",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/24963549773",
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
    "commit_id": "ba74b62f2d069f05b0710d829783b417b09e077d",
    "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/ba74b62f2d069f05b0710d829783b417b09e077d",
    "created_at": "2026-04-28T20:01:53Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/42",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/42/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/42/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/42/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/42",
      "id": 4345820253,
      "node_id": "PR_kwDOSNUxQM7WeCXL",
      "number": 42,
      "title": "docs(tutorial): desk-validate first-feature against current main",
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
      "created_at": "2026-04-28T19:54:34Z",
      "updated_at": "2026-04-28T20:03:36Z",
      "closed_at": "2026-04-28T20:03:34Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/42",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/42",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/42.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/42.patch",
        "merged_at": "2026-04-28T20:03:34Z"
      },
      "body": "## Summary\n\nPath C of the validation plan agreed in chat: desk-validate the first-feature tutorial without running it live. Re-read every `/spec:*` command, every agent definition, and every artifact template against the tutorial; patch all drift; flip the Status banner.\n\n### Subject change\n\nThe original tutorial added a row to an inline glossary **table in `README.md`**. That table no longer exists — [ADR-0010](docs/adr/0010-shard-glossary-into-one-file-per-term.md) sharded the glossary into one-file-per-term under `docs/glossary/`. The tutorial subject is now **create `docs/glossary/tracer-bullet.md` from `templates/glossary-entry-template.md`**. A pragmatism note up front tells the reader that a real glossary entry would normally just use `/glossary:new`; the lifecycle is run here for teaching.\n\n### Per-stage drift fixed\n\nEach step was cross-checked against the live template / command / agent file. Concrete drift, with the source of truth in parens:\n\n- **Stage 0** — workflow-state.md frontmatter `current_stage: idea` + Stage progress table (`templates/workflow-state-template.md`). The made-up `Active stage: Stage 1 — Idea` line is gone. Tutorial now uses `/spec:start glossary-term DOCS` to set the AREA explicitly.\n- **Stage 1** — idea.md sections are now the real ones — `Problem statement`, `Target users`, `Desired outcome`, `Constraints`, `Open questions` (`templates/idea-template.md`). The made-up `Goal` / `Success signal` is gone.\n- **Stage 2** — research.md sections aligned with `templates/research-template.md`.\n- **Stage 3** — requirements.md is a PRD (`id: PRD-DOCS-NNN`) with `REQ-DOCS-NNN` inside.\n- **Stage 4** — design.md owner=architect, collaborators=[ux-designer, ui-designer, architect], Parts A/B/C (`templates/design-template.md`).\n- **Stage 5** — spec.md uses `id: SPECDOC-DOCS-NNN`, with `SPEC-DOCS-NNN` per interface (`templates/spec-template.md`).\n- **Stage 6** — tasks.md follows `templates/tasks-template.md` — emoji markers, `Satisfies:` field, owner restricted to `dev|qa|sre|human`, TDD ordering enforced.\n- **Stage 7** — `/spec:implement` runs one task per invocation, routes by owner, proposes a per-task commit `feat(<area>): <task-id> <title>`. Tutorial walks qa-then-dev. implementation-log entry shape (Files changed, Commit, Spec reference, Outcome, Deviation) is correct now.\n- **Stage 8** — test-report has a Summary table + Per-requirement results table — not \"every assertion as PASS\".\n- **Stage 9** — review verdict is the checkbox triplet (Approved / Approved with conditions / Blocked) per `templates/review-template.md`. Mentions RTM regeneration.\n- **Stage 11** — retrospective sections from `templates/retrospective-template.md` (Outcome, What worked, What didn't, Spec adherence, Process observations) — not the made-up What-worked/What-didn't/Actions triple.\n\n### Status banner\n\n```\nStatus: Desk-validated 2026-04-28 against commit `bbe92492ac`. Every step\nwas cross-checked against the live `/spec:*` command files, the agent\ndefinitions, and the artifact templates. No live run yet — a 60–90\nminute end-to-end re-run from a clean clone is still planned, and any\ndiscrepancies it surfaces will be patched in a follow-up.\n```\n\n## Test plan\n\n- [x] `npm run verify` green locally — links, ADR index, command inventories, script docs, frontmatter, spec state, traceability all pass.\n- [x] Subject swap is consistent — every reference to \"README glossary\" replaced with `docs/glossary/<slug>.md`; cleanup snippet at the bottom updated.\n- [x] Hub-drift trigger does not fire — only edits to existing files, no add/rename/remove under `docs/`.\n- [ ] Live tutorial re-run from a clean clone — explicitly out of scope for this PR; deferred to a follow-up branch as agreed.\n\n## Out of scope\n\n- Live workflow run (Path A from the original three-option list).\n- Edits to other docs/ files.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/42/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/42/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  }
]
```

## Reviews

### Review 4191979622

- Author: chatgpt-codex-connector[bot]
- State: COMMENTED
- Commit: ee4275bed007f12f2d7bcc63b5a09f0adbf1d1ef
- Submitted: 2026-04-28T19:59:28Z
- URL: https://github.com/Luis85/agentic-workflow/pull/42#pullrequestreview-4191979622


### 💡 Codex Review

Here are some automated review suggestions for this pull request.

**Reviewed commit:** `ee4275bed0`
    

<details> <summary>ℹ️ About Codex in GitHub</summary>
<br/>

[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you
- Open a pull request for review
- Mark a draft as ready
- Comment "@codex review".

If Codex has suggestions, it will comment; otherwise it will react with 👍.




Codex can also answer questions or update the PR. Try commenting "@codex address that feedback".
            
</details>

### Review 4191993568

- Author: Luis85
- State: COMMENTED
- Commit: ee4275bed007f12f2d7bcc63b5a09f0adbf1d1ef
- Submitted: 2026-04-28T20:01:53Z
- URL: https://github.com/Luis85/agentic-workflow/pull/42#pullrequestreview-4191993568

_No body._

## Review Comments

### Review Comment 3156828716

- Author: chatgpt-codex-connector[bot]
- Path: docs/tutorials/first-feature.md
- Line: 101
- Commit: ee4275bed007f12f2d7bcc63b5a09f0adbf1d1ef
- Created: 2026-04-28T19:59:29Z
- Updated: 2026-04-28T19:59:29Z
- URL: https://github.com/Luis85/agentic-workflow/pull/42#discussion_r3156828716

```diff
@@ -54,109 +56,116 @@ flowchart LR
     s0 --> s1 --> s2 --> s3 --> s4 --> s5 --> s6 --> s7 --> s8 --> s9 --> s10 --> s11
 ```
 
-Each stage has a slash command, produces one Markdown artifact, and updates `specs/glossary-term/workflow-state.md`.
+Each stage has a slash command, produces one (or two) Markdown artifacts under `specs/glossary-term/`, and updates `specs/glossary-term/workflow-state.md`. The IDs you will see — `IDEA-DOCS-NNN`, `PRD-DOCS-NNN`, `REQ-DOCS-NNN`, `T-DOCS-NNN`, `TEST-DOCS-NNN` — all use the area code `DOCS`.
 
 ---
 
 ### Stage 0 — Scaffold the feature directory
 
-**Command:** `/spec:start glossary-term`.
+**Command:** `/spec:start glossary-term DOCS`.
+
+The first argument is the feature slug; the optional second is the area code that prefixes IDs. If you omit it, `/spec:start` proposes one derived from the slug — confirm `DOCS` when prompted.
 
-**What happens:** Claude Code creates `specs/glossary-term/` with a `workflow-state.md` file initialised to `Active stage: Stage 1 — Idea`.
+**What happens:** Claude Code creates `specs/glossary-term/` and copies `templates/workflow-state-template.md` into it as `workflow-state.md`, filling `feature: glossary-term` and `area: DOCS` in the frontmatter.
 
-**If you see this, you are on track:** `ls specs/glossary-term/` shows `workflow-state.md`. Open it — `Active stage` reads `Stage 1 — Idea`. No other artifacts yet.
+**If you see this, you are on track:** `ls specs/glossary-term/` shows exactly one file — `workflow-state.md`. Open it. Frontmatter has `current_stage: idea`, `status: active`, and an `artifacts:` map listing every future artifact as `pending`. Below the frontmatter is a `## Stage progress` table showing each stage with its expected artifact and status `pending`.
 
 ---
 
 ### Stage 1 — Idea (analyst)
 
-**Command:** `/spec:idea`. Or in plain language: *"I want to add a new term to the glossary in `README.md` — specifically the term **Tracer Bullet**."*
+**Command:** `/spec:idea`. Or in plain language: *"I want to add a glossary entry for **Tracer Bullet**, the term defined by Hunt and Thomas in *The Pragmatic Programmer*."*
 
-**What happens:** the `analyst` agent asks you a few clarifying questions, then writes `specs/glossary-term/idea.md` — the framing of the problem and the success signal.
+**What happens:** the `analyst` agent asks a few clarifying questions about the brief, then writes `specs/glossary-term/idea.md` from `templates/idea-template.md`.
 
-**If you see this, you are on track:** `idea.md` exists; it has a clear `Problem`, `Goal`, and `Success signal` section. The `Active stage` in `workflow-state.md` has advanced to `Stage 2 — Research`.
+**If you see this, you are on track:** `idea.md` exists with frontmatter `id: IDEA-DOCS-001`, `stage: idea`, `status: draft`. Body has these sections: `## Problem statement`, `## Target users`, `## Desired outcome`, `## Constraints`, `## Open questions`. The Open questions section becomes the research agenda for Stage 2. `workflow-state.md`'s frontmatter has advanced to `current_stage: research` and the Stage 1 row in the progress table is now `complete`.
 
 ---
 
 ### Stage 2 — Research (analyst)
 
 **Command:** `/spec:research`.
 
-**What happens:** the analyst surfaces alternatives and prior art — for our subject, the agent compares phrasings of *Tracer Bullet*, looks at the existing glossary entries for tone, and lists risks. The output is `research.md`.
+**What happens:** the analyst answers the Open questions from `idea.md`. For our subject, the agent compares phrasings of *Tracer Bullet* (Hunt & Thomas's original definition vs. how the term is used elsewhere in this repo's docs), surveys existing glossary entries for tone, and lists risks (e.g. confusing it with *Spike*).
 
-**If you see this, you are on track:** `research.md` lists at least two phrasing alternatives plus a recommendation. `Active stage` is now `Stage 3 — Requirements`.
+**If you see this, you are on track:** `research.md` exists with `id: RESEARCH-DOCS-001`. Body has `## Research questions` (a table answering each Open question from idea.md), `## Market / ecosystem`, `## User needs`, and a recommendation. `current_stage: requirements`.
 
 ---
 
 ### Stage 3 — Requirements (pm)
 
 **Command:** `/spec:requirements`.
 
-**What happens:** the `pm` agent writes `requirements.md` with **EARS-formatted** functional requirements. For this feature you should expect one or two — e.g. `REQ-DOCS-001. Where the README glossary table is rendered, the system shall include an entry for "Tracer Bullet" with a one-sentence plain-English definition.`
+**What happens:** the `pm` agent writes a PRD at `requirements.md` from `templates/prd-template.md`. The document's own ID is `PRD-DOCS-001`; functional requirements inside it use **EARS notation** with stable IDs `REQ-DOCS-NNN`. For this feature you should expect one or two requirements — e.g. *"Where the `docs/glossary/` directory is read, the system shall include a `tracer-bullet.md` entry with a one-sentence canonical definition."*
 
-**If you see this, you are on track:** `requirements.md` has at least one `REQ-DOCS-NNN` line; each requirement uses one of the EARS keywords (`Where`, `When`, `If`, `While`, or `shall`). For the EARS reference, see [`docs/ears-notation.md`](../ears-notation.md).
+**If you see this, you are on track:** `requirements.md` has frontmatter `id: PRD-DOCS-001`. Body has `## Goals`, `## Non-goals`, `## Personas / stakeholders`, `## Jobs to be done`, and a `## Requirements` section listing at least one `REQ-DOCS-NNN` line that uses one of the EARS keywords (`Where`, `When`, `If`, `While`, `Where`/`shall`). For the EARS reference, see [`docs/ears-notation.md`](../ears-notation.md).
```

**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Use the canonical PRD requirements heading**

The Stage 3 validation text tells readers to expect a `## Requirements` section in `requirements.md`, but `templates/prd-template.md` defines this section as `## Functional requirements (EARS)`. Because this tutorial is positioned as a desk-validated source of truth, this mismatch creates a false failure condition for users who generate the correct artifact from the template and can lead them to “fix” a document that was already valid.

Useful? React with 👍 / 👎.

### Review Comment 3156840879

- Author: Luis85
- Path: docs/tutorials/first-feature.md
- Line: 101
- Commit: ee4275bed007f12f2d7bcc63b5a09f0adbf1d1ef
- Created: 2026-04-28T20:01:53Z
- Updated: 2026-04-28T20:01:53Z
- URL: https://github.com/Luis85/agentic-workflow/pull/42#discussion_r3156840879

```diff
@@ -54,109 +56,116 @@ flowchart LR
     s0 --> s1 --> s2 --> s3 --> s4 --> s5 --> s6 --> s7 --> s8 --> s9 --> s10 --> s11
 ```
 
-Each stage has a slash command, produces one Markdown artifact, and updates `specs/glossary-term/workflow-state.md`.
+Each stage has a slash command, produces one (or two) Markdown artifacts under `specs/glossary-term/`, and updates `specs/glossary-term/workflow-state.md`. The IDs you will see — `IDEA-DOCS-NNN`, `PRD-DOCS-NNN`, `REQ-DOCS-NNN`, `T-DOCS-NNN`, `TEST-DOCS-NNN` — all use the area code `DOCS`.
 
 ---
 
 ### Stage 0 — Scaffold the feature directory
 
-**Command:** `/spec:start glossary-term`.
+**Command:** `/spec:start glossary-term DOCS`.
+
+The first argument is the feature slug; the optional second is the area code that prefixes IDs. If you omit it, `/spec:start` proposes one derived from the slug — confirm `DOCS` when prompted.
 
-**What happens:** Claude Code creates `specs/glossary-term/` with a `workflow-state.md` file initialised to `Active stage: Stage 1 — Idea`.
+**What happens:** Claude Code creates `specs/glossary-term/` and copies `templates/workflow-state-template.md` into it as `workflow-state.md`, filling `feature: glossary-term` and `area: DOCS` in the frontmatter.
 
-**If you see this, you are on track:** `ls specs/glossary-term/` shows `workflow-state.md`. Open it — `Active stage` reads `Stage 1 — Idea`. No other artifacts yet.
+**If you see this, you are on track:** `ls specs/glossary-term/` shows exactly one file — `workflow-state.md`. Open it. Frontmatter has `current_stage: idea`, `status: active`, and an `artifacts:` map listing every future artifact as `pending`. Below the frontmatter is a `## Stage progress` table showing each stage with its expected artifact and status `pending`.
 
 ---
 
 ### Stage 1 — Idea (analyst)
 
-**Command:** `/spec:idea`. Or in plain language: *"I want to add a new term to the glossary in `README.md` — specifically the term **Tracer Bullet**."*
+**Command:** `/spec:idea`. Or in plain language: *"I want to add a glossary entry for **Tracer Bullet**, the term defined by Hunt and Thomas in *The Pragmatic Programmer*."*
 
-**What happens:** the `analyst` agent asks you a few clarifying questions, then writes `specs/glossary-term/idea.md` — the framing of the problem and the success signal.
+**What happens:** the `analyst` agent asks a few clarifying questions about the brief, then writes `specs/glossary-term/idea.md` from `templates/idea-template.md`.
 
-**If you see this, you are on track:** `idea.md` exists; it has a clear `Problem`, `Goal`, and `Success signal` section. The `Active stage` in `workflow-state.md` has advanced to `Stage 2 — Research`.
+**If you see this, you are on track:** `idea.md` exists with frontmatter `id: IDEA-DOCS-001`, `stage: idea`, `status: draft`. Body has these sections: `## Problem statement`, `## Target users`, `## Desired outcome`, `## Constraints`, `## Open questions`. The Open questions section becomes the research agenda for Stage 2. `workflow-state.md`'s frontmatter has advanced to `current_stage: research` and the Stage 1 row in the progress table is now `complete`.
 
 ---
 
 ### Stage 2 — Research (analyst)
 
 **Command:** `/spec:research`.
 
-**What happens:** the analyst surfaces alternatives and prior art — for our subject, the agent compares phrasings of *Tracer Bullet*, looks at the existing glossary entries for tone, and lists risks. The output is `research.md`.
+**What happens:** the analyst answers the Open questions from `idea.md`. For our subject, the agent compares phrasings of *Tracer Bullet* (Hunt & Thomas's original definition vs. how the term is used elsewhere in this repo's docs), surveys existing glossary entries for tone, and lists risks (e.g. confusing it with *Spike*).
 
-**If you see this, you are on track:** `research.md` lists at least two phrasing alternatives plus a recommendation. `Active stage` is now `Stage 3 — Requirements`.
+**If you see this, you are on track:** `research.md` exists with `id: RESEARCH-DOCS-001`. Body has `## Research questions` (a table answering each Open question from idea.md), `## Market / ecosystem`, `## User needs`, and a recommendation. `current_stage: requirements`.
 
 ---
 
 ### Stage 3 — Requirements (pm)
 
 **Command:** `/spec:requirements`.
 
-**What happens:** the `pm` agent writes `requirements.md` with **EARS-formatted** functional requirements. For this feature you should expect one or two — e.g. `REQ-DOCS-001. Where the README glossary table is rendered, the system shall include an entry for "Tracer Bullet" with a one-sentence plain-English definition.`
+**What happens:** the `pm` agent writes a PRD at `requirements.md` from `templates/prd-template.md`. The document's own ID is `PRD-DOCS-001`; functional requirements inside it use **EARS notation** with stable IDs `REQ-DOCS-NNN`. For this feature you should expect one or two requirements — e.g. *"Where the `docs/glossary/` directory is read, the system shall include a `tracer-bullet.md` entry with a one-sentence canonical definition."*
 
-**If you see this, you are on track:** `requirements.md` has at least one `REQ-DOCS-NNN` line; each requirement uses one of the EARS keywords (`Where`, `When`, `If`, `While`, or `shall`). For the EARS reference, see [`docs/ears-notation.md`](../ears-notation.md).
+**If you see this, you are on track:** `requirements.md` has frontmatter `id: PRD-DOCS-001`. Body has `## Goals`, `## Non-goals`, `## Personas / stakeholders`, `## Jobs to be done`, and a `## Requirements` section listing at least one `REQ-DOCS-NNN` line that uses one of the EARS keywords (`Where`, `When`, `If`, `While`, `Where`/`shall`). For the EARS reference, see [`docs/ears-notation.md`](../ears-notation.md).
```

Fixed in the next commit. Section name now reads `## Functional requirements (EARS)` to match `templates/prd-template.md`. Also called out the additional PRD sections the template ships (Summary up front, plus Non-functional requirements, Success metrics, Release criteria, Open questions, Out of scope, Quality gate) so a reader doesn't try to "fix" a valid artifact for having more sections than the tutorial mentioned. `npm run verify` green locally.

## Raw API Payload

<details>
<summary>JSON snapshot</summary>

```json
{
  "type": "pull_request",
  "item": {
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/42",
    "id": 3598198219,
    "node_id": "PR_kwDOSNUxQM7WeCXL",
    "html_url": "https://github.com/Luis85/agentic-workflow/pull/42",
    "diff_url": "https://github.com/Luis85/agentic-workflow/pull/42.diff",
    "patch_url": "https://github.com/Luis85/agentic-workflow/pull/42.patch",
    "issue_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/42",
    "number": 42,
    "state": "closed",
    "locked": false,
    "title": "docs(tutorial): desk-validate first-feature against current main",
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
    "body": "## Summary\n\nPath C of the validation plan agreed in chat: desk-validate the first-feature tutorial without running it live. Re-read every `/spec:*` command, every agent definition, and every artifact template against the tutorial; patch all drift; flip the Status banner.\n\n### Subject change\n\nThe original tutorial added a row to an inline glossary **table in `README.md`**. That table no longer exists — [ADR-0010](docs/adr/0010-shard-glossary-into-one-file-per-term.md) sharded the glossary into one-file-per-term under `docs/glossary/`. The tutorial subject is now **create `docs/glossary/tracer-bullet.md` from `templates/glossary-entry-template.md`**. A pragmatism note up front tells the reader that a real glossary entry would normally just use `/glossary:new`; the lifecycle is run here for teaching.\n\n### Per-stage drift fixed\n\nEach step was cross-checked against the live template / command / agent file. Concrete drift, with the source of truth in parens:\n\n- **Stage 0** — workflow-state.md frontmatter `current_stage: idea` + Stage progress table (`templates/workflow-state-template.md`). The made-up `Active stage: Stage 1 — Idea` line is gone. Tutorial now uses `/spec:start glossary-term DOCS` to set the AREA explicitly.\n- **Stage 1** — idea.md sections are now the real ones — `Problem statement`, `Target users`, `Desired outcome`, `Constraints`, `Open questions` (`templates/idea-template.md`). The made-up `Goal` / `Success signal` is gone.\n- **Stage 2** — research.md sections aligned with `templates/research-template.md`.\n- **Stage 3** — requirements.md is a PRD (`id: PRD-DOCS-NNN`) with `REQ-DOCS-NNN` inside.\n- **Stage 4** — design.md owner=architect, collaborators=[ux-designer, ui-designer, architect], Parts A/B/C (`templates/design-template.md`).\n- **Stage 5** — spec.md uses `id: SPECDOC-DOCS-NNN`, with `SPEC-DOCS-NNN` per interface (`templates/spec-template.md`).\n- **Stage 6** — tasks.md follows `templates/tasks-template.md` — emoji markers, `Satisfies:` field, owner restricted to `dev|qa|sre|human`, TDD ordering enforced.\n- **Stage 7** — `/spec:implement` runs one task per invocation, routes by owner, proposes a per-task commit `feat(<area>): <task-id> <title>`. Tutorial walks qa-then-dev. implementation-log entry shape (Files changed, Commit, Spec reference, Outcome, Deviation) is correct now.\n- **Stage 8** — test-report has a Summary table + Per-requirement results table — not \"every assertion as PASS\".\n- **Stage 9** — review verdict is the checkbox triplet (Approved / Approved with conditions / Blocked) per `templates/review-template.md`. Mentions RTM regeneration.\n- **Stage 11** — retrospective sections from `templates/retrospective-template.md` (Outcome, What worked, What didn't, Spec adherence, Process observations) — not the made-up What-worked/What-didn't/Actions triple.\n\n### Status banner\n\n```\nStatus: Desk-validated 2026-04-28 against commit `bbe92492ac`. Every step\nwas cross-checked against the live `/spec:*` command files, the agent\ndefinitions, and the artifact templates. No live run yet — a 60–90\nminute end-to-end re-run from a clean clone is still planned, and any\ndiscrepancies it surfaces will be patched in a follow-up.\n```\n\n## Test plan\n\n- [x] `npm run verify` green locally — links, ADR index, command inventories, script docs, frontmatter, spec state, traceability all pass.\n- [x] Subject swap is consistent — every reference to \"README glossary\" replaced with `docs/glossary/<slug>.md`; cleanup snippet at the bottom updated.\n- [x] Hub-drift trigger does not fire — only edits to existing files, no add/rename/remove under `docs/`.\n- [ ] Live tutorial re-run from a clean clone — explicitly out of scope for this PR; deferred to a follow-up branch as agreed.\n\n## Out of scope\n\n- Live workflow run (Path A from the original three-option list).\n- Edits to other docs/ files.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
    "created_at": "2026-04-28T19:54:34Z",
    "updated_at": "2026-04-28T20:03:36Z",
    "closed_at": "2026-04-28T20:03:34Z",
    "merged_at": "2026-04-28T20:03:34Z",
    "merge_commit_sha": "e0c499c11b7b1dd754e674526f77726e240e4b43",
    "assignees": [],
    "requested_reviewers": [],
    "requested_teams": [],
    "labels": [],
    "milestone": null,
    "draft": false,
    "commits_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/42/commits",
    "review_comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/42/comments",
    "review_comment_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments{/number}",
    "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/42/comments",
    "statuses_url": "https://api.github.com/repos/Luis85/agentic-workflow/statuses/ba74b62f2d069f05b0710d829783b417b09e077d",
    "head": {
      "label": "Luis85:docs/validate-first-feature-tutorial",
      "ref": "docs/validate-first-feature-tutorial",
      "sha": "ba74b62f2d069f05b0710d829783b417b09e077d",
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
      "sha": "b05bb292153f6b0941b884eb192dd6636ff332df",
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
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/42"
      },
      "html": {
        "href": "https://github.com/Luis85/agentic-workflow/pull/42"
      },
      "issue": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/issues/42"
      },
      "comments": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/issues/42/comments"
      },
      "review_comments": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/42/comments"
      },
      "review_comment": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments{/number}"
      },
      "commits": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/42/commits"
      },
      "statuses": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/statuses/ba74b62f2d069f05b0710d829783b417b09e077d"
      }
    },
    "author_association": "OWNER",
    "auto_merge": null,
    "assignee": null,
    "active_lock_reason": null,
    "commits": 2,
    "changed_files": 1,
    "additions": 46,
    "deletions": 36
  },
  "comments": [],
  "events": [
    {
      "id": 24963606102,
      "node_id": "HRDE_lADOSNUxQM8AAAABAwf0Xc8AAAAFz_JmVg",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/24963606102",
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
      "created_at": "2026-04-28T20:03:36Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/42",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/42/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/42/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/42/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/42",
        "id": 4345820253,
        "node_id": "PR_kwDOSNUxQM7WeCXL",
        "number": 42,
        "title": "docs(tutorial): desk-validate first-feature against current main",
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
        "created_at": "2026-04-28T19:54:34Z",
        "updated_at": "2026-04-28T20:03:36Z",
        "closed_at": "2026-04-28T20:03:34Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/42",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/42",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/42.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/42.patch",
          "merged_at": "2026-04-28T20:03:34Z"
        },
        "body": "## Summary\n\nPath C of the validation plan agreed in chat: desk-validate the first-feature tutorial without running it live. Re-read every `/spec:*` command, every agent definition, and every artifact template against the tutorial; patch all drift; flip the Status banner.\n\n### Subject change\n\nThe original tutorial added a row to an inline glossary **table in `README.md`**. That table no longer exists — [ADR-0010](docs/adr/0010-shard-glossary-into-one-file-per-term.md) sharded the glossary into one-file-per-term under `docs/glossary/`. The tutorial subject is now **create `docs/glossary/tracer-bullet.md` from `templates/glossary-entry-template.md`**. A pragmatism note up front tells the reader that a real glossary entry would normally just use `/glossary:new`; the lifecycle is run here for teaching.\n\n### Per-stage drift fixed\n\nEach step was cross-checked against the live template / command / agent file. Concrete drift, with the source of truth in parens:\n\n- **Stage 0** — workflow-state.md frontmatter `current_stage: idea` + Stage progress table (`templates/workflow-state-template.md`). The made-up `Active stage: Stage 1 — Idea` line is gone. Tutorial now uses `/spec:start glossary-term DOCS` to set the AREA explicitly.\n- **Stage 1** — idea.md sections are now the real ones — `Problem statement`, `Target users`, `Desired outcome`, `Constraints`, `Open questions` (`templates/idea-template.md`). The made-up `Goal` / `Success signal` is gone.\n- **Stage 2** — research.md sections aligned with `templates/research-template.md`.\n- **Stage 3** — requirements.md is a PRD (`id: PRD-DOCS-NNN`) with `REQ-DOCS-NNN` inside.\n- **Stage 4** — design.md owner=architect, collaborators=[ux-designer, ui-designer, architect], Parts A/B/C (`templates/design-template.md`).\n- **Stage 5** — spec.md uses `id: SPECDOC-DOCS-NNN`, with `SPEC-DOCS-NNN` per interface (`templates/spec-template.md`).\n- **Stage 6** — tasks.md follows `templates/tasks-template.md` — emoji markers, `Satisfies:` field, owner restricted to `dev|qa|sre|human`, TDD ordering enforced.\n- **Stage 7** — `/spec:implement` runs one task per invocation, routes by owner, proposes a per-task commit `feat(<area>): <task-id> <title>`. Tutorial walks qa-then-dev. implementation-log entry shape (Files changed, Commit, Spec reference, Outcome, Deviation) is correct now.\n- **Stage 8** — test-report has a Summary table + Per-requirement results table — not \"every assertion as PASS\".\n- **Stage 9** — review verdict is the checkbox triplet (Approved / Approved with conditions / Blocked) per `templates/review-template.md`. Mentions RTM regeneration.\n- **Stage 11** — retrospective sections from `templates/retrospective-template.md` (Outcome, What worked, What didn't, Spec adherence, Process observations) — not the made-up What-worked/What-didn't/Actions triple.\n\n### Status banner\n\n```\nStatus: Desk-validated 2026-04-28 against commit `bbe92492ac`. Every step\nwas cross-checked against the live `/spec:*` command files, the agent\ndefinitions, and the artifact templates. No live run yet — a 60–90\nminute end-to-end re-run from a clean clone is still planned, and any\ndiscrepancies it surfaces will be patched in a follow-up.\n```\n\n## Test plan\n\n- [x] `npm run verify` green locally — links, ADR index, command inventories, script docs, frontmatter, spec state, traceability all pass.\n- [x] Subject swap is consistent — every reference to \"README glossary\" replaced with `docs/glossary/<slug>.md`; cleanup snippet at the bottom updated.\n- [x] Hub-drift trigger does not fire — only edits to existing files, no add/rename/remove under `docs/`.\n- [ ] Live tutorial re-run from a clean clone — explicitly out of scope for this PR; deferred to a follow-up branch as agreed.\n\n## Out of scope\n\n- Live workflow run (Path A from the original three-option list).\n- Edits to other docs/ files.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/42/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/42/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 24963604876,
      "node_id": "CE_lADOSNUxQM8AAAABAwf0Xc8AAAAFz_JhjA",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/24963604876",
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
      "created_at": "2026-04-28T20:03:35Z",
      "state_reason": null,
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/42",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/42/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/42/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/42/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/42",
        "id": 4345820253,
        "node_id": "PR_kwDOSNUxQM7WeCXL",
        "number": 42,
        "title": "docs(tutorial): desk-validate first-feature against current main",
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
        "created_at": "2026-04-28T19:54:34Z",
        "updated_at": "2026-04-28T20:03:36Z",
        "closed_at": "2026-04-28T20:03:34Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/42",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/42",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/42.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/42.patch",
          "merged_at": "2026-04-28T20:03:34Z"
        },
        "body": "## Summary\n\nPath C of the validation plan agreed in chat: desk-validate the first-feature tutorial without running it live. Re-read every `/spec:*` command, every agent definition, and every artifact template against the tutorial; patch all drift; flip the Status banner.\n\n### Subject change\n\nThe original tutorial added a row to an inline glossary **table in `README.md`**. That table no longer exists — [ADR-0010](docs/adr/0010-shard-glossary-into-one-file-per-term.md) sharded the glossary into one-file-per-term under `docs/glossary/`. The tutorial subject is now **create `docs/glossary/tracer-bullet.md` from `templates/glossary-entry-template.md`**. A pragmatism note up front tells the reader that a real glossary entry would normally just use `/glossary:new`; the lifecycle is run here for teaching.\n\n### Per-stage drift fixed\n\nEach step was cross-checked against the live template / command / agent file. Concrete drift, with the source of truth in parens:\n\n- **Stage 0** — workflow-state.md frontmatter `current_stage: idea` + Stage progress table (`templates/workflow-state-template.md`). The made-up `Active stage: Stage 1 — Idea` line is gone. Tutorial now uses `/spec:start glossary-term DOCS` to set the AREA explicitly.\n- **Stage 1** — idea.md sections are now the real ones — `Problem statement`, `Target users`, `Desired outcome`, `Constraints`, `Open questions` (`templates/idea-template.md`). The made-up `Goal` / `Success signal` is gone.\n- **Stage 2** — research.md sections aligned with `templates/research-template.md`.\n- **Stage 3** — requirements.md is a PRD (`id: PRD-DOCS-NNN`) with `REQ-DOCS-NNN` inside.\n- **Stage 4** — design.md owner=architect, collaborators=[ux-designer, ui-designer, architect], Parts A/B/C (`templates/design-template.md`).\n- **Stage 5** — spec.md uses `id: SPECDOC-DOCS-NNN`, with `SPEC-DOCS-NNN` per interface (`templates/spec-template.md`).\n- **Stage 6** — tasks.md follows `templates/tasks-template.md` — emoji markers, `Satisfies:` field, owner restricted to `dev|qa|sre|human`, TDD ordering enforced.\n- **Stage 7** — `/spec:implement` runs one task per invocation, routes by owner, proposes a per-task commit `feat(<area>): <task-id> <title>`. Tutorial walks qa-then-dev. implementation-log entry shape (Files changed, Commit, Spec reference, Outcome, Deviation) is correct now.\n- **Stage 8** — test-report has a Summary table + Per-requirement results table — not \"every assertion as PASS\".\n- **Stage 9** — review verdict is the checkbox triplet (Approved / Approved with conditions / Blocked) per `templates/review-template.md`. Mentions RTM regeneration.\n- **Stage 11** — retrospective sections from `templates/retrospective-template.md` (Outcome, What worked, What didn't, Spec adherence, Process observations) — not the made-up What-worked/What-didn't/Actions triple.\n\n### Status banner\n\n```\nStatus: Desk-validated 2026-04-28 against commit `bbe92492ac`. Every step\nwas cross-checked against the live `/spec:*` command files, the agent\ndefinitions, and the artifact templates. No live run yet — a 60–90\nminute end-to-end re-run from a clean clone is still planned, and any\ndiscrepancies it surfaces will be patched in a follow-up.\n```\n\n## Test plan\n\n- [x] `npm run verify` green locally — links, ADR index, command inventories, script docs, frontmatter, spec state, traceability all pass.\n- [x] Subject swap is consistent — every reference to \"README glossary\" replaced with `docs/glossary/<slug>.md`; cleanup snippet at the bottom updated.\n- [x] Hub-drift trigger does not fire — only edits to existing files, no add/rename/remove under `docs/`.\n- [ ] Live tutorial re-run from a clean clone — explicitly out of scope for this PR; deferred to a follow-up branch as agreed.\n\n## Out of scope\n\n- Live workflow run (Path A from the original three-option list).\n- Edits to other docs/ files.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/42/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/42/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 24963604810,
      "node_id": "ME_lADOSNUxQM8AAAABAwf0Xc8AAAAFz_JhSg",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/24963604810",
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
      "commit_id": "e0c499c11b7b1dd754e674526f77726e240e4b43",
      "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/e0c499c11b7b1dd754e674526f77726e240e4b43",
      "created_at": "2026-04-28T20:03:34Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/42",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/42/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/42/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/42/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/42",
        "id": 4345820253,
        "node_id": "PR_kwDOSNUxQM7WeCXL",
        "number": 42,
        "title": "docs(tutorial): desk-validate first-feature against current main",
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
        "created_at": "2026-04-28T19:54:34Z",
        "updated_at": "2026-04-28T20:03:36Z",
        "closed_at": "2026-04-28T20:03:34Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/42",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/42",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/42.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/42.patch",
          "merged_at": "2026-04-28T20:03:34Z"
        },
        "body": "## Summary\n\nPath C of the validation plan agreed in chat: desk-validate the first-feature tutorial without running it live. Re-read every `/spec:*` command, every agent definition, and every artifact template against the tutorial; patch all drift; flip the Status banner.\n\n### Subject change\n\nThe original tutorial added a row to an inline glossary **table in `README.md`**. That table no longer exists — [ADR-0010](docs/adr/0010-shard-glossary-into-one-file-per-term.md) sharded the glossary into one-file-per-term under `docs/glossary/`. The tutorial subject is now **create `docs/glossary/tracer-bullet.md` from `templates/glossary-entry-template.md`**. A pragmatism note up front tells the reader that a real glossary entry would normally just use `/glossary:new`; the lifecycle is run here for teaching.\n\n### Per-stage drift fixed\n\nEach step was cross-checked against the live template / command / agent file. Concrete drift, with the source of truth in parens:\n\n- **Stage 0** — workflow-state.md frontmatter `current_stage: idea` + Stage progress table (`templates/workflow-state-template.md`). The made-up `Active stage: Stage 1 — Idea` line is gone. Tutorial now uses `/spec:start glossary-term DOCS` to set the AREA explicitly.\n- **Stage 1** — idea.md sections are now the real ones — `Problem statement`, `Target users`, `Desired outcome`, `Constraints`, `Open questions` (`templates/idea-template.md`). The made-up `Goal` / `Success signal` is gone.\n- **Stage 2** — research.md sections aligned with `templates/research-template.md`.\n- **Stage 3** — requirements.md is a PRD (`id: PRD-DOCS-NNN`) with `REQ-DOCS-NNN` inside.\n- **Stage 4** — design.md owner=architect, collaborators=[ux-designer, ui-designer, architect], Parts A/B/C (`templates/design-template.md`).\n- **Stage 5** — spec.md uses `id: SPECDOC-DOCS-NNN`, with `SPEC-DOCS-NNN` per interface (`templates/spec-template.md`).\n- **Stage 6** — tasks.md follows `templates/tasks-template.md` — emoji markers, `Satisfies:` field, owner restricted to `dev|qa|sre|human`, TDD ordering enforced.\n- **Stage 7** — `/spec:implement` runs one task per invocation, routes by owner, proposes a per-task commit `feat(<area>): <task-id> <title>`. Tutorial walks qa-then-dev. implementation-log entry shape (Files changed, Commit, Spec reference, Outcome, Deviation) is correct now.\n- **Stage 8** — test-report has a Summary table + Per-requirement results table — not \"every assertion as PASS\".\n- **Stage 9** — review verdict is the checkbox triplet (Approved / Approved with conditions / Blocked) per `templates/review-template.md`. Mentions RTM regeneration.\n- **Stage 11** — retrospective sections from `templates/retrospective-template.md` (Outcome, What worked, What didn't, Spec adherence, Process observations) — not the made-up What-worked/What-didn't/Actions triple.\n\n### Status banner\n\n```\nStatus: Desk-validated 2026-04-28 against commit `bbe92492ac`. Every step\nwas cross-checked against the live `/spec:*` command files, the agent\ndefinitions, and the artifact templates. No live run yet — a 60–90\nminute end-to-end re-run from a clean clone is still planned, and any\ndiscrepancies it surfaces will be patched in a follow-up.\n```\n\n## Test plan\n\n- [x] `npm run verify` green locally — links, ADR index, command inventories, script docs, frontmatter, spec state, traceability all pass.\n- [x] Subject swap is consistent — every reference to \"README glossary\" replaced with `docs/glossary/<slug>.md`; cleanup snippet at the bottom updated.\n- [x] Hub-drift trigger does not fire — only edits to existing files, no add/rename/remove under `docs/`.\n- [ ] Live tutorial re-run from a clean clone — explicitly out of scope for this PR; deferred to a follow-up branch as agreed.\n\n## Out of scope\n\n- Live workflow run (Path A from the original three-option list).\n- Edits to other docs/ files.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/42/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/42/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 24963549773,
      "node_id": "REFE_lADOSNUxQM8AAAABAwf0Xc8AAAAFz_GKTQ",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/24963549773",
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
      "commit_id": "ba74b62f2d069f05b0710d829783b417b09e077d",
      "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/ba74b62f2d069f05b0710d829783b417b09e077d",
      "created_at": "2026-04-28T20:01:53Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/42",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/42/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/42/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/42/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/42",
        "id": 4345820253,
        "node_id": "PR_kwDOSNUxQM7WeCXL",
        "number": 42,
        "title": "docs(tutorial): desk-validate first-feature against current main",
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
        "created_at": "2026-04-28T19:54:34Z",
        "updated_at": "2026-04-28T20:03:36Z",
        "closed_at": "2026-04-28T20:03:34Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/42",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/42",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/42.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/42.patch",
          "merged_at": "2026-04-28T20:03:34Z"
        },
        "body": "## Summary\n\nPath C of the validation plan agreed in chat: desk-validate the first-feature tutorial without running it live. Re-read every `/spec:*` command, every agent definition, and every artifact template against the tutorial; patch all drift; flip the Status banner.\n\n### Subject change\n\nThe original tutorial added a row to an inline glossary **table in `README.md`**. That table no longer exists — [ADR-0010](docs/adr/0010-shard-glossary-into-one-file-per-term.md) sharded the glossary into one-file-per-term under `docs/glossary/`. The tutorial subject is now **create `docs/glossary/tracer-bullet.md` from `templates/glossary-entry-template.md`**. A pragmatism note up front tells the reader that a real glossary entry would normally just use `/glossary:new`; the lifecycle is run here for teaching.\n\n### Per-stage drift fixed\n\nEach step was cross-checked against the live template / command / agent file. Concrete drift, with the source of truth in parens:\n\n- **Stage 0** — workflow-state.md frontmatter `current_stage: idea` + Stage progress table (`templates/workflow-state-template.md`). The made-up `Active stage: Stage 1 — Idea` line is gone. Tutorial now uses `/spec:start glossary-term DOCS` to set the AREA explicitly.\n- **Stage 1** — idea.md sections are now the real ones — `Problem statement`, `Target users`, `Desired outcome`, `Constraints`, `Open questions` (`templates/idea-template.md`). The made-up `Goal` / `Success signal` is gone.\n- **Stage 2** — research.md sections aligned with `templates/research-template.md`.\n- **Stage 3** — requirements.md is a PRD (`id: PRD-DOCS-NNN`) with `REQ-DOCS-NNN` inside.\n- **Stage 4** — design.md owner=architect, collaborators=[ux-designer, ui-designer, architect], Parts A/B/C (`templates/design-template.md`).\n- **Stage 5** — spec.md uses `id: SPECDOC-DOCS-NNN`, with `SPEC-DOCS-NNN` per interface (`templates/spec-template.md`).\n- **Stage 6** — tasks.md follows `templates/tasks-template.md` — emoji markers, `Satisfies:` field, owner restricted to `dev|qa|sre|human`, TDD ordering enforced.\n- **Stage 7** — `/spec:implement` runs one task per invocation, routes by owner, proposes a per-task commit `feat(<area>): <task-id> <title>`. Tutorial walks qa-then-dev. implementation-log entry shape (Files changed, Commit, Spec reference, Outcome, Deviation) is correct now.\n- **Stage 8** — test-report has a Summary table + Per-requirement results table — not \"every assertion as PASS\".\n- **Stage 9** — review verdict is the checkbox triplet (Approved / Approved with conditions / Blocked) per `templates/review-template.md`. Mentions RTM regeneration.\n- **Stage 11** — retrospective sections from `templates/retrospective-template.md` (Outcome, What worked, What didn't, Spec adherence, Process observations) — not the made-up What-worked/What-didn't/Actions triple.\n\n### Status banner\n\n```\nStatus: Desk-validated 2026-04-28 against commit `bbe92492ac`. Every step\nwas cross-checked against the live `/spec:*` command files, the agent\ndefinitions, and the artifact templates. No live run yet — a 60–90\nminute end-to-end re-run from a clean clone is still planned, and any\ndiscrepancies it surfaces will be patched in a follow-up.\n```\n\n## Test plan\n\n- [x] `npm run verify` green locally — links, ADR index, command inventories, script docs, frontmatter, spec state, traceability all pass.\n- [x] Subject swap is consistent — every reference to \"README glossary\" replaced with `docs/glossary/<slug>.md`; cleanup snippet at the bottom updated.\n- [x] Hub-drift trigger does not fire — only edits to existing files, no add/rename/remove under `docs/`.\n- [ ] Live tutorial re-run from a clean clone — explicitly out of scope for this PR; deferred to a follow-up branch as agreed.\n\n## Out of scope\n\n- Live workflow run (Path A from the original three-option list).\n- Edits to other docs/ files.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/42/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/42/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    }
  ],
  "reviews": [
    {
      "id": 4191979622,
      "node_id": "PRR_kwDOSNUxQM753Ihm",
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
      "body": "\n### 💡 Codex Review\n\nHere are some automated review suggestions for this pull request.\n\n**Reviewed commit:** `ee4275bed0`\n    \n\n<details> <summary>ℹ️ About Codex in GitHub</summary>\n<br/>\n\n[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you\n- Open a pull request for review\n- Mark a draft as ready\n- Comment \"@codex review\".\n\nIf Codex has suggestions, it will comment; otherwise it will react with 👍.\n\n\n\n\nCodex can also answer questions or update the PR. Try commenting \"@codex address that feedback\".\n            \n</details>",
      "state": "COMMENTED",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/42#pullrequestreview-4191979622",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/42",
      "author_association": "NONE",
      "_links": {
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/42#pullrequestreview-4191979622"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/42"
        }
      },
      "submitted_at": "2026-04-28T19:59:28Z",
      "commit_id": "ee4275bed007f12f2d7bcc63b5a09f0adbf1d1ef"
    },
    {
      "id": 4191993568,
      "node_id": "PRR_kwDOSNUxQM753L7g",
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
      "body": "",
      "state": "COMMENTED",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/42#pullrequestreview-4191993568",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/42",
      "author_association": "OWNER",
      "_links": {
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/42#pullrequestreview-4191993568"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/42"
        }
      },
      "submitted_at": "2026-04-28T20:01:53Z",
      "commit_id": "ee4275bed007f12f2d7bcc63b5a09f0adbf1d1ef"
    }
  ],
  "reviewComments": [
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3156828716",
      "pull_request_review_id": 4191979622,
      "id": 3156828716,
      "node_id": "PRRC_kwDOSNUxQM68KWIs",
      "diff_hunk": "@@ -54,109 +56,116 @@ flowchart LR\n     s0 --> s1 --> s2 --> s3 --> s4 --> s5 --> s6 --> s7 --> s8 --> s9 --> s10 --> s11\n ```\n \n-Each stage has a slash command, produces one Markdown artifact, and updates `specs/glossary-term/workflow-state.md`.\n+Each stage has a slash command, produces one (or two) Markdown artifacts under `specs/glossary-term/`, and updates `specs/glossary-term/workflow-state.md`. The IDs you will see — `IDEA-DOCS-NNN`, `PRD-DOCS-NNN`, `REQ-DOCS-NNN`, `T-DOCS-NNN`, `TEST-DOCS-NNN` — all use the area code `DOCS`.\n \n ---\n \n ### Stage 0 — Scaffold the feature directory\n \n-**Command:** `/spec:start glossary-term`.\n+**Command:** `/spec:start glossary-term DOCS`.\n+\n+The first argument is the feature slug; the optional second is the area code that prefixes IDs. If you omit it, `/spec:start` proposes one derived from the slug — confirm `DOCS` when prompted.\n \n-**What happens:** Claude Code creates `specs/glossary-term/` with a `workflow-state.md` file initialised to `Active stage: Stage 1 — Idea`.\n+**What happens:** Claude Code creates `specs/glossary-term/` and copies `templates/workflow-state-template.md` into it as `workflow-state.md`, filling `feature: glossary-term` and `area: DOCS` in the frontmatter.\n \n-**If you see this, you are on track:** `ls specs/glossary-term/` shows `workflow-state.md`. Open it — `Active stage` reads `Stage 1 — Idea`. No other artifacts yet.\n+**If you see this, you are on track:** `ls specs/glossary-term/` shows exactly one file — `workflow-state.md`. Open it. Frontmatter has `current_stage: idea`, `status: active`, and an `artifacts:` map listing every future artifact as `pending`. Below the frontmatter is a `## Stage progress` table showing each stage with its expected artifact and status `pending`.\n \n ---\n \n ### Stage 1 — Idea (analyst)\n \n-**Command:** `/spec:idea`. Or in plain language: *\"I want to add a new term to the glossary in `README.md` — specifically the term **Tracer Bullet**.\"*\n+**Command:** `/spec:idea`. Or in plain language: *\"I want to add a glossary entry for **Tracer Bullet**, the term defined by Hunt and Thomas in *The Pragmatic Programmer*.\"*\n \n-**What happens:** the `analyst` agent asks you a few clarifying questions, then writes `specs/glossary-term/idea.md` — the framing of the problem and the success signal.\n+**What happens:** the `analyst` agent asks a few clarifying questions about the brief, then writes `specs/glossary-term/idea.md` from `templates/idea-template.md`.\n \n-**If you see this, you are on track:** `idea.md` exists; it has a clear `Problem`, `Goal`, and `Success signal` section. The `Active stage` in `workflow-state.md` has advanced to `Stage 2 — Research`.\n+**If you see this, you are on track:** `idea.md` exists with frontmatter `id: IDEA-DOCS-001`, `stage: idea`, `status: draft`. Body has these sections: `## Problem statement`, `## Target users`, `## Desired outcome`, `## Constraints`, `## Open questions`. The Open questions section becomes the research agenda for Stage 2. `workflow-state.md`'s frontmatter has advanced to `current_stage: research` and the Stage 1 row in the progress table is now `complete`.\n \n ---\n \n ### Stage 2 — Research (analyst)\n \n **Command:** `/spec:research`.\n \n-**What happens:** the analyst surfaces alternatives and prior art — for our subject, the agent compares phrasings of *Tracer Bullet*, looks at the existing glossary entries for tone, and lists risks. The output is `research.md`.\n+**What happens:** the analyst answers the Open questions from `idea.md`. For our subject, the agent compares phrasings of *Tracer Bullet* (Hunt & Thomas's original definition vs. how the term is used elsewhere in this repo's docs), surveys existing glossary entries for tone, and lists risks (e.g. confusing it with *Spike*).\n \n-**If you see this, you are on track:** `research.md` lists at least two phrasing alternatives plus a recommendation. `Active stage` is now `Stage 3 — Requirements`.\n+**If you see this, you are on track:** `research.md` exists with `id: RESEARCH-DOCS-001`. Body has `## Research questions` (a table answering each Open question from idea.md), `## Market / ecosystem`, `## User needs`, and a recommendation. `current_stage: requirements`.\n \n ---\n \n ### Stage 3 — Requirements (pm)\n \n **Command:** `/spec:requirements`.\n \n-**What happens:** the `pm` agent writes `requirements.md` with **EARS-formatted** functional requirements. For this feature you should expect one or two — e.g. `REQ-DOCS-001. Where the README glossary table is rendered, the system shall include an entry for \"Tracer Bullet\" with a one-sentence plain-English definition.`\n+**What happens:** the `pm` agent writes a PRD at `requirements.md` from `templates/prd-template.md`. The document's own ID is `PRD-DOCS-001`; functional requirements inside it use **EARS notation** with stable IDs `REQ-DOCS-NNN`. For this feature you should expect one or two requirements — e.g. *\"Where the `docs/glossary/` directory is read, the system shall include a `tracer-bullet.md` entry with a one-sentence canonical definition.\"*\n \n-**If you see this, you are on track:** `requirements.md` has at least one `REQ-DOCS-NNN` line; each requirement uses one of the EARS keywords (`Where`, `When`, `If`, `While`, or `shall`). For the EARS reference, see [`docs/ears-notation.md`](../ears-notation.md).\n+**If you see this, you are on track:** `requirements.md` has frontmatter `id: PRD-DOCS-001`. Body has `## Goals`, `## Non-goals`, `## Personas / stakeholders`, `## Jobs to be done`, and a `## Requirements` section listing at least one `REQ-DOCS-NNN` line that uses one of the EARS keywords (`Where`, `When`, `If`, `While`, `Where`/`shall`). For the EARS reference, see [`docs/ears-notation.md`](../ears-notation.md).",
      "path": "docs/tutorials/first-feature.md",
      "commit_id": "ee4275bed007f12f2d7bcc63b5a09f0adbf1d1ef",
      "original_commit_id": "ee4275bed007f12f2d7bcc63b5a09f0adbf1d1ef",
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
      "body": "**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Use the canonical PRD requirements heading**\n\nThe Stage 3 validation text tells readers to expect a `## Requirements` section in `requirements.md`, but `templates/prd-template.md` defines this section as `## Functional requirements (EARS)`. Because this tutorial is positioned as a desk-validated source of truth, this mismatch creates a false failure condition for users who generate the correct artifact from the template and can lead them to “fix” a document that was already valid.\n\nUseful? React with 👍 / 👎.",
      "created_at": "2026-04-28T19:59:29Z",
      "updated_at": "2026-04-28T19:59:29Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/42#discussion_r3156828716",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/42",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3156828716"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/42#discussion_r3156828716"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/42"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3156828716/reactions",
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
      "original_line": 101,
      "side": "RIGHT",
      "author_association": "NONE",
      "original_position": 90,
      "position": 1,
      "subject_type": "line"
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3156840879",
      "pull_request_review_id": 4191993568,
      "id": 3156840879,
      "node_id": "PRRC_kwDOSNUxQM68KZGv",
      "diff_hunk": "@@ -54,109 +56,116 @@ flowchart LR\n     s0 --> s1 --> s2 --> s3 --> s4 --> s5 --> s6 --> s7 --> s8 --> s9 --> s10 --> s11\n ```\n \n-Each stage has a slash command, produces one Markdown artifact, and updates `specs/glossary-term/workflow-state.md`.\n+Each stage has a slash command, produces one (or two) Markdown artifacts under `specs/glossary-term/`, and updates `specs/glossary-term/workflow-state.md`. The IDs you will see — `IDEA-DOCS-NNN`, `PRD-DOCS-NNN`, `REQ-DOCS-NNN`, `T-DOCS-NNN`, `TEST-DOCS-NNN` — all use the area code `DOCS`.\n \n ---\n \n ### Stage 0 — Scaffold the feature directory\n \n-**Command:** `/spec:start glossary-term`.\n+**Command:** `/spec:start glossary-term DOCS`.\n+\n+The first argument is the feature slug; the optional second is the area code that prefixes IDs. If you omit it, `/spec:start` proposes one derived from the slug — confirm `DOCS` when prompted.\n \n-**What happens:** Claude Code creates `specs/glossary-term/` with a `workflow-state.md` file initialised to `Active stage: Stage 1 — Idea`.\n+**What happens:** Claude Code creates `specs/glossary-term/` and copies `templates/workflow-state-template.md` into it as `workflow-state.md`, filling `feature: glossary-term` and `area: DOCS` in the frontmatter.\n \n-**If you see this, you are on track:** `ls specs/glossary-term/` shows `workflow-state.md`. Open it — `Active stage` reads `Stage 1 — Idea`. No other artifacts yet.\n+**If you see this, you are on track:** `ls specs/glossary-term/` shows exactly one file — `workflow-state.md`. Open it. Frontmatter has `current_stage: idea`, `status: active`, and an `artifacts:` map listing every future artifact as `pending`. Below the frontmatter is a `## Stage progress` table showing each stage with its expected artifact and status `pending`.\n \n ---\n \n ### Stage 1 — Idea (analyst)\n \n-**Command:** `/spec:idea`. Or in plain language: *\"I want to add a new term to the glossary in `README.md` — specifically the term **Tracer Bullet**.\"*\n+**Command:** `/spec:idea`. Or in plain language: *\"I want to add a glossary entry for **Tracer Bullet**, the term defined by Hunt and Thomas in *The Pragmatic Programmer*.\"*\n \n-**What happens:** the `analyst` agent asks you a few clarifying questions, then writes `specs/glossary-term/idea.md` — the framing of the problem and the success signal.\n+**What happens:** the `analyst` agent asks a few clarifying questions about the brief, then writes `specs/glossary-term/idea.md` from `templates/idea-template.md`.\n \n-**If you see this, you are on track:** `idea.md` exists; it has a clear `Problem`, `Goal`, and `Success signal` section. The `Active stage` in `workflow-state.md` has advanced to `Stage 2 — Research`.\n+**If you see this, you are on track:** `idea.md` exists with frontmatter `id: IDEA-DOCS-001`, `stage: idea`, `status: draft`. Body has these sections: `## Problem statement`, `## Target users`, `## Desired outcome`, `## Constraints`, `## Open questions`. The Open questions section becomes the research agenda for Stage 2. `workflow-state.md`'s frontmatter has advanced to `current_stage: research` and the Stage 1 row in the progress table is now `complete`.\n \n ---\n \n ### Stage 2 — Research (analyst)\n \n **Command:** `/spec:research`.\n \n-**What happens:** the analyst surfaces alternatives and prior art — for our subject, the agent compares phrasings of *Tracer Bullet*, looks at the existing glossary entries for tone, and lists risks. The output is `research.md`.\n+**What happens:** the analyst answers the Open questions from `idea.md`. For our subject, the agent compares phrasings of *Tracer Bullet* (Hunt & Thomas's original definition vs. how the term is used elsewhere in this repo's docs), surveys existing glossary entries for tone, and lists risks (e.g. confusing it with *Spike*).\n \n-**If you see this, you are on track:** `research.md` lists at least two phrasing alternatives plus a recommendation. `Active stage` is now `Stage 3 — Requirements`.\n+**If you see this, you are on track:** `research.md` exists with `id: RESEARCH-DOCS-001`. Body has `## Research questions` (a table answering each Open question from idea.md), `## Market / ecosystem`, `## User needs`, and a recommendation. `current_stage: requirements`.\n \n ---\n \n ### Stage 3 — Requirements (pm)\n \n **Command:** `/spec:requirements`.\n \n-**What happens:** the `pm` agent writes `requirements.md` with **EARS-formatted** functional requirements. For this feature you should expect one or two — e.g. `REQ-DOCS-001. Where the README glossary table is rendered, the system shall include an entry for \"Tracer Bullet\" with a one-sentence plain-English definition.`\n+**What happens:** the `pm` agent writes a PRD at `requirements.md` from `templates/prd-template.md`. The document's own ID is `PRD-DOCS-001`; functional requirements inside it use **EARS notation** with stable IDs `REQ-DOCS-NNN`. For this feature you should expect one or two requirements — e.g. *\"Where the `docs/glossary/` directory is read, the system shall include a `tracer-bullet.md` entry with a one-sentence canonical definition.\"*\n \n-**If you see this, you are on track:** `requirements.md` has at least one `REQ-DOCS-NNN` line; each requirement uses one of the EARS keywords (`Where`, `When`, `If`, `While`, or `shall`). For the EARS reference, see [`docs/ears-notation.md`](../ears-notation.md).\n+**If you see this, you are on track:** `requirements.md` has frontmatter `id: PRD-DOCS-001`. Body has `## Goals`, `## Non-goals`, `## Personas / stakeholders`, `## Jobs to be done`, and a `## Requirements` section listing at least one `REQ-DOCS-NNN` line that uses one of the EARS keywords (`Where`, `When`, `If`, `While`, `Where`/`shall`). For the EARS reference, see [`docs/ears-notation.md`](../ears-notation.md).",
      "path": "docs/tutorials/first-feature.md",
      "commit_id": "ee4275bed007f12f2d7bcc63b5a09f0adbf1d1ef",
      "original_commit_id": "ee4275bed007f12f2d7bcc63b5a09f0adbf1d1ef",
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
      "body": "Fixed in the next commit. Section name now reads `## Functional requirements (EARS)` to match `templates/prd-template.md`. Also called out the additional PRD sections the template ships (Summary up front, plus Non-functional requirements, Success metrics, Release criteria, Open questions, Out of scope, Quality gate) so a reader doesn't try to \"fix\" a valid artifact for having more sections than the tutorial mentioned. `npm run verify` green locally.",
      "created_at": "2026-04-28T20:01:53Z",
      "updated_at": "2026-04-28T20:01:53Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/42#discussion_r3156840879",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/42",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3156840879"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/42#discussion_r3156840879"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/42"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3156840879/reactions",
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
      "original_line": 101,
      "side": "RIGHT",
      "in_reply_to_id": 3156828716,
      "author_association": "OWNER",
      "original_position": 90,
      "position": 1,
      "subject_type": "line"
    }
  ]
}
```

</details>
