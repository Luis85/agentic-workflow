---
number: 139
kind: pull-request
type: pull-request
type_locked: false
title: "feat(design): adopt specorator-design skill (ADR-0016)"
aliases:
  - "feat(design): adopt specorator-design skill (ADR-0016)"
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/139
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-05-01T13:41:19Z
updated_at: 2026-05-01T14:01:05Z
closed_at: 2026-05-01T13:58:10Z
comments_count: 1
events_count: 4
locked: false
feature_slug: null
stage: null
roadmap_status: cancelled
draft: false
merged: true
merged_at: 2026-05-01T13:58:10Z
merge_commit_sha: 85bfd636eb0d88576ca7d78c0d576e3a18cebfe0
base_ref: main
head_ref: feat/adapt-claude-design
review_count: 1
review_comments_count: 0
commit_count: 1
changed_files: 68
additions: 4909
deletions: 0
tags:
  - kind/pull-request
  - type/pull-request
  - status/cancelled
---

# feat(design): adopt specorator-design skill (ADR-0016)

Source: https://github.com/Luis85/agentic-workflow/pull/139

## Body

## Summary

Phase 0 + Phase 1 of [`docs/integration-plan-design-system.md`](docs/integration-plan-design-system.md) in a single, reviewable PR. **No visual changes to `sites/`** — Phase 2 is a follow-up.

- **Phase 0 — ratify the direction.** Adds [ADR-0016](docs/adr/0016-design-system-as-skill.md). Decides that `specorator-design` is the canonical brand source, ships under `.claude/skills/`, and that the `product-page-designer` agent depends on it.
- **Phase 1 — drop the skill in.** Adds `.claude/skills/specorator-design/` (SKILL.md, README, CHANGELOG, `colors_and_type.css` tokens, asset pack, 22 preview specimen cards, product-page UI kit, 6-slide deck system) and patches [`product-page-designer`](.claude/agents/product-page-designer.md) to invoke the skill before editing `sites/`.
- Registers the skill in [`tools/automation-registry.yml`](tools/automation-registry.yml) and refreshes [`docs/adr/README.md`](docs/adr/README.md) via `npm run fix`.

## What this PR explicitly does **not** do

- Does **not** modify `sites/index.html` or `sites/styles.css`. Visual output byte-identical to `main`.
- Does **not** flip `sites/styles.css` to import the tokens — Phase 2, separate PR.
- Does **not** add a brand-review gate — Phase 3, separate PR.
- Does **not** touch any other agent or skill. Only `product-page-designer` gains the brand dependency.

## Acceptance checks

- [x] `npm run verify` passes
- [x] `git diff main -- sites/` is empty
- [x] ADR-0016 renders in the ADR index
- [x] Skill registered in `tools/automation-registry.yml`
- [ ] Spot-check: ask `product-page-designer` to "regenerate the hero CTA" — response references tokens by name (`var(--ink)`, `var(--highlighter)`), not raw hex codes.

## Why this matters

Brand decisions for `sites/` currently live as raw values in `sites/styles.css` and as implicit conventions. New surfaces re-derive colors, type, and rules ad-hoc. The non-negotiable rules (no emoji, no icons, cream paper not white, chartreuse as a pop, sentence-case headlines, lane coding) live nowhere an agent can read. This PR fixes both: one source of truth for tokens, one place where the rules are written down, and one agent wired up to consume them. See [ADR-0016](docs/adr/0016-design-system-as-skill.md) for full rationale.

## Follow-up PRs

- **Phase 2** — flip `sites/styles.css` to `@import` the tokens; replace literal hex codes with `var(--token)`. Visual diff: 0 pixels.
- **Phase 3** — add a `brand-reviewer` agent + checklist as a Stage 9 gate.
- **Phase 4** *(deferred)* — promote design to a first-class `/design:start` track once a second user-visible surface exists.

🤖 Generated with [Claude Code](https://claude.com/claude-code)

## Comments

### Comment 4359553996

- Author: chatgpt-codex-connector[bot]
- Created: 2026-05-01T13:41:24Z
- Updated: 2026-05-01T13:41:24Z
- URL: https://github.com/Luis85/agentic-workflow/pull/139#issuecomment-4359553996

You have reached your Codex usage limits for code reviews. You can see your limits in the [Codex usage dashboard](https://chatgpt.com/codex/cloud/settings/usage).
To continue using code reviews, you can upgrade your account or add credits to your account and enable them for code reviews in your [settings](https://chatgpt.com/codex/cloud/settings/code-review).

## Issue Events

```json
[
  {
    "id": 25072297394,
    "node_id": "REFE_lADOSNUxQM8AAAABBCeG-M8AAAAF1mzlsg",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25072297394",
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
    "commit_id": "5f93405331a2894c96a175d961c20841c1df7f63",
    "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/5f93405331a2894c96a175d961c20841c1df7f63",
    "created_at": "2026-05-01T14:18:55Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/139",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/139/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/139/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/139/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/139",
      "id": 4364666616,
      "node_id": "PR_kwDOSNUxQM7Xbmpi",
      "number": 139,
      "title": "feat(design): adopt specorator-design skill (ADR-0016)",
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
      "comments": 1,
      "created_at": "2026-05-01T13:41:19Z",
      "updated_at": "2026-05-01T14:01:05Z",
      "closed_at": "2026-05-01T13:58:10Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/139",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/139",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/139.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/139.patch",
        "merged_at": "2026-05-01T13:58:10Z"
      },
      "body": "## Summary\n\nPhase 0 + Phase 1 of [`docs/integration-plan-design-system.md`](docs/integration-plan-design-system.md) in a single, reviewable PR. **No visual changes to `sites/`** — Phase 2 is a follow-up.\n\n- **Phase 0 — ratify the direction.** Adds [ADR-0016](docs/adr/0016-design-system-as-skill.md). Decides that `specorator-design` is the canonical brand source, ships under `.claude/skills/`, and that the `product-page-designer` agent depends on it.\n- **Phase 1 — drop the skill in.** Adds `.claude/skills/specorator-design/` (SKILL.md, README, CHANGELOG, `colors_and_type.css` tokens, asset pack, 22 preview specimen cards, product-page UI kit, 6-slide deck system) and patches [`product-page-designer`](.claude/agents/product-page-designer.md) to invoke the skill before editing `sites/`.\n- Registers the skill in [`tools/automation-registry.yml`](tools/automation-registry.yml) and refreshes [`docs/adr/README.md`](docs/adr/README.md) via `npm run fix`.\n\n## What this PR explicitly does **not** do\n\n- Does **not** modify `sites/index.html` or `sites/styles.css`. Visual output byte-identical to `main`.\n- Does **not** flip `sites/styles.css` to import the tokens — Phase 2, separate PR.\n- Does **not** add a brand-review gate — Phase 3, separate PR.\n- Does **not** touch any other agent or skill. Only `product-page-designer` gains the brand dependency.\n\n## Acceptance checks\n\n- [x] `npm run verify` passes\n- [x] `git diff main -- sites/` is empty\n- [x] ADR-0016 renders in the ADR index\n- [x] Skill registered in `tools/automation-registry.yml`\n- [ ] Spot-check: ask `product-page-designer` to \"regenerate the hero CTA\" — response references tokens by name (`var(--ink)`, `var(--highlighter)`), not raw hex codes.\n\n## Why this matters\n\nBrand decisions for `sites/` currently live as raw values in `sites/styles.css` and as implicit conventions. New surfaces re-derive colors, type, and rules ad-hoc. The non-negotiable rules (no emoji, no icons, cream paper not white, chartreuse as a pop, sentence-case headlines, lane coding) live nowhere an agent can read. This PR fixes both: one source of truth for tokens, one place where the rules are written down, and one agent wired up to consume them. See [ADR-0016](docs/adr/0016-design-system-as-skill.md) for full rationale.\n\n## Follow-up PRs\n\n- **Phase 2** — flip `sites/styles.css` to `@import` the tokens; replace literal hex codes with `var(--token)`. Visual diff: 0 pixels.\n- **Phase 3** — add a `brand-reviewer` agent + checklist as a Stage 9 gate.\n- **Phase 4** *(deferred)* — promote design to a first-class `/design:start` track once a second user-visible surface exists.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/139/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/139/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25071795944,
    "node_id": "HRDE_lADOSNUxQM8AAAABBCeG-M8AAAAF1mU-6A",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25071795944",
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
    "created_at": "2026-05-01T13:58:12Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/139",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/139/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/139/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/139/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/139",
      "id": 4364666616,
      "node_id": "PR_kwDOSNUxQM7Xbmpi",
      "number": 139,
      "title": "feat(design): adopt specorator-design skill (ADR-0016)",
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
      "comments": 1,
      "created_at": "2026-05-01T13:41:19Z",
      "updated_at": "2026-05-01T14:01:05Z",
      "closed_at": "2026-05-01T13:58:10Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/139",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/139",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/139.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/139.patch",
        "merged_at": "2026-05-01T13:58:10Z"
      },
      "body": "## Summary\n\nPhase 0 + Phase 1 of [`docs/integration-plan-design-system.md`](docs/integration-plan-design-system.md) in a single, reviewable PR. **No visual changes to `sites/`** — Phase 2 is a follow-up.\n\n- **Phase 0 — ratify the direction.** Adds [ADR-0016](docs/adr/0016-design-system-as-skill.md). Decides that `specorator-design` is the canonical brand source, ships under `.claude/skills/`, and that the `product-page-designer` agent depends on it.\n- **Phase 1 — drop the skill in.** Adds `.claude/skills/specorator-design/` (SKILL.md, README, CHANGELOG, `colors_and_type.css` tokens, asset pack, 22 preview specimen cards, product-page UI kit, 6-slide deck system) and patches [`product-page-designer`](.claude/agents/product-page-designer.md) to invoke the skill before editing `sites/`.\n- Registers the skill in [`tools/automation-registry.yml`](tools/automation-registry.yml) and refreshes [`docs/adr/README.md`](docs/adr/README.md) via `npm run fix`.\n\n## What this PR explicitly does **not** do\n\n- Does **not** modify `sites/index.html` or `sites/styles.css`. Visual output byte-identical to `main`.\n- Does **not** flip `sites/styles.css` to import the tokens — Phase 2, separate PR.\n- Does **not** add a brand-review gate — Phase 3, separate PR.\n- Does **not** touch any other agent or skill. Only `product-page-designer` gains the brand dependency.\n\n## Acceptance checks\n\n- [x] `npm run verify` passes\n- [x] `git diff main -- sites/` is empty\n- [x] ADR-0016 renders in the ADR index\n- [x] Skill registered in `tools/automation-registry.yml`\n- [ ] Spot-check: ask `product-page-designer` to \"regenerate the hero CTA\" — response references tokens by name (`var(--ink)`, `var(--highlighter)`), not raw hex codes.\n\n## Why this matters\n\nBrand decisions for `sites/` currently live as raw values in `sites/styles.css` and as implicit conventions. New surfaces re-derive colors, type, and rules ad-hoc. The non-negotiable rules (no emoji, no icons, cream paper not white, chartreuse as a pop, sentence-case headlines, lane coding) live nowhere an agent can read. This PR fixes both: one source of truth for tokens, one place where the rules are written down, and one agent wired up to consume them. See [ADR-0016](docs/adr/0016-design-system-as-skill.md) for full rationale.\n\n## Follow-up PRs\n\n- **Phase 2** — flip `sites/styles.css` to `@import` the tokens; replace literal hex codes with `var(--token)`. Visual diff: 0 pixels.\n- **Phase 3** — add a `brand-reviewer` agent + checklist as a Stage 9 gate.\n- **Phase 4** *(deferred)* — promote design to a first-class `/design:start` track once a second user-visible surface exists.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/139/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/139/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25071794920,
    "node_id": "CE_lADOSNUxQM8AAAABBCeG-M8AAAAF1mU66A",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25071794920",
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
    "created_at": "2026-05-01T13:58:10Z",
    "state_reason": null,
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/139",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/139/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/139/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/139/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/139",
      "id": 4364666616,
      "node_id": "PR_kwDOSNUxQM7Xbmpi",
      "number": 139,
      "title": "feat(design): adopt specorator-design skill (ADR-0016)",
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
      "comments": 1,
      "created_at": "2026-05-01T13:41:19Z",
      "updated_at": "2026-05-01T14:01:05Z",
      "closed_at": "2026-05-01T13:58:10Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/139",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/139",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/139.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/139.patch",
        "merged_at": "2026-05-01T13:58:10Z"
      },
      "body": "## Summary\n\nPhase 0 + Phase 1 of [`docs/integration-plan-design-system.md`](docs/integration-plan-design-system.md) in a single, reviewable PR. **No visual changes to `sites/`** — Phase 2 is a follow-up.\n\n- **Phase 0 — ratify the direction.** Adds [ADR-0016](docs/adr/0016-design-system-as-skill.md). Decides that `specorator-design` is the canonical brand source, ships under `.claude/skills/`, and that the `product-page-designer` agent depends on it.\n- **Phase 1 — drop the skill in.** Adds `.claude/skills/specorator-design/` (SKILL.md, README, CHANGELOG, `colors_and_type.css` tokens, asset pack, 22 preview specimen cards, product-page UI kit, 6-slide deck system) and patches [`product-page-designer`](.claude/agents/product-page-designer.md) to invoke the skill before editing `sites/`.\n- Registers the skill in [`tools/automation-registry.yml`](tools/automation-registry.yml) and refreshes [`docs/adr/README.md`](docs/adr/README.md) via `npm run fix`.\n\n## What this PR explicitly does **not** do\n\n- Does **not** modify `sites/index.html` or `sites/styles.css`. Visual output byte-identical to `main`.\n- Does **not** flip `sites/styles.css` to import the tokens — Phase 2, separate PR.\n- Does **not** add a brand-review gate — Phase 3, separate PR.\n- Does **not** touch any other agent or skill. Only `product-page-designer` gains the brand dependency.\n\n## Acceptance checks\n\n- [x] `npm run verify` passes\n- [x] `git diff main -- sites/` is empty\n- [x] ADR-0016 renders in the ADR index\n- [x] Skill registered in `tools/automation-registry.yml`\n- [ ] Spot-check: ask `product-page-designer` to \"regenerate the hero CTA\" — response references tokens by name (`var(--ink)`, `var(--highlighter)`), not raw hex codes.\n\n## Why this matters\n\nBrand decisions for `sites/` currently live as raw values in `sites/styles.css` and as implicit conventions. New surfaces re-derive colors, type, and rules ad-hoc. The non-negotiable rules (no emoji, no icons, cream paper not white, chartreuse as a pop, sentence-case headlines, lane coding) live nowhere an agent can read. This PR fixes both: one source of truth for tokens, one place where the rules are written down, and one agent wired up to consume them. See [ADR-0016](docs/adr/0016-design-system-as-skill.md) for full rationale.\n\n## Follow-up PRs\n\n- **Phase 2** — flip `sites/styles.css` to `@import` the tokens; replace literal hex codes with `var(--token)`. Visual diff: 0 pixels.\n- **Phase 3** — add a `brand-reviewer` agent + checklist as a Stage 9 gate.\n- **Phase 4** *(deferred)* — promote design to a first-class `/design:start` track once a second user-visible surface exists.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/139/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/139/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25071794884,
    "node_id": "ME_lADOSNUxQM8AAAABBCeG-M8AAAAF1mU6xA",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25071794884",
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
    "commit_id": "85bfd636eb0d88576ca7d78c0d576e3a18cebfe0",
    "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/85bfd636eb0d88576ca7d78c0d576e3a18cebfe0",
    "created_at": "2026-05-01T13:58:10Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/139",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/139/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/139/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/139/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/139",
      "id": 4364666616,
      "node_id": "PR_kwDOSNUxQM7Xbmpi",
      "number": 139,
      "title": "feat(design): adopt specorator-design skill (ADR-0016)",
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
      "comments": 1,
      "created_at": "2026-05-01T13:41:19Z",
      "updated_at": "2026-05-01T14:01:05Z",
      "closed_at": "2026-05-01T13:58:10Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/139",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/139",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/139.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/139.patch",
        "merged_at": "2026-05-01T13:58:10Z"
      },
      "body": "## Summary\n\nPhase 0 + Phase 1 of [`docs/integration-plan-design-system.md`](docs/integration-plan-design-system.md) in a single, reviewable PR. **No visual changes to `sites/`** — Phase 2 is a follow-up.\n\n- **Phase 0 — ratify the direction.** Adds [ADR-0016](docs/adr/0016-design-system-as-skill.md). Decides that `specorator-design` is the canonical brand source, ships under `.claude/skills/`, and that the `product-page-designer` agent depends on it.\n- **Phase 1 — drop the skill in.** Adds `.claude/skills/specorator-design/` (SKILL.md, README, CHANGELOG, `colors_and_type.css` tokens, asset pack, 22 preview specimen cards, product-page UI kit, 6-slide deck system) and patches [`product-page-designer`](.claude/agents/product-page-designer.md) to invoke the skill before editing `sites/`.\n- Registers the skill in [`tools/automation-registry.yml`](tools/automation-registry.yml) and refreshes [`docs/adr/README.md`](docs/adr/README.md) via `npm run fix`.\n\n## What this PR explicitly does **not** do\n\n- Does **not** modify `sites/index.html` or `sites/styles.css`. Visual output byte-identical to `main`.\n- Does **not** flip `sites/styles.css` to import the tokens — Phase 2, separate PR.\n- Does **not** add a brand-review gate — Phase 3, separate PR.\n- Does **not** touch any other agent or skill. Only `product-page-designer` gains the brand dependency.\n\n## Acceptance checks\n\n- [x] `npm run verify` passes\n- [x] `git diff main -- sites/` is empty\n- [x] ADR-0016 renders in the ADR index\n- [x] Skill registered in `tools/automation-registry.yml`\n- [ ] Spot-check: ask `product-page-designer` to \"regenerate the hero CTA\" — response references tokens by name (`var(--ink)`, `var(--highlighter)`), not raw hex codes.\n\n## Why this matters\n\nBrand decisions for `sites/` currently live as raw values in `sites/styles.css` and as implicit conventions. New surfaces re-derive colors, type, and rules ad-hoc. The non-negotiable rules (no emoji, no icons, cream paper not white, chartreuse as a pop, sentence-case headlines, lane coding) live nowhere an agent can read. This PR fixes both: one source of truth for tokens, one place where the rules are written down, and one agent wired up to consume them. See [ADR-0016](docs/adr/0016-design-system-as-skill.md) for full rationale.\n\n## Follow-up PRs\n\n- **Phase 2** — flip `sites/styles.css` to `@import` the tokens; replace literal hex codes with `var(--token)`. Visual diff: 0 pixels.\n- **Phase 3** — add a `brand-reviewer` agent + checklist as a Stage 9 gate.\n- **Phase 4** *(deferred)* — promote design to a first-class `/design:start` track once a second user-visible surface exists.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/139/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/139/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  }
]
```

## Reviews

### Review 4211436477

- Author: Luis85
- State: COMMENTED
- Commit: a66337dedf7942ad7e66bd95326804b92c9ce9f3
- Submitted: 2026-05-01T14:01:05Z
- URL: https://github.com/Luis85/agentic-workflow/pull/139#pullrequestreview-4211436477

# Review — `feat(design): adopt specorator-design skill (ADR-0016)`

Big skill drop. 67 files, ~4.9K additions, no `sites/` change. Phase-0 ADR + Phase-1 skill import. Title CI-compliant. ADR clean.

## Blockers

- `docs/integration-plan-design-system.md:122-130`: 🔴 bug: Phase-3 brand-review checklist uses `✅` emoji (10 lines). Same PR codifies "No emoji. Never." (`README.md:96`, `SKILL.md:35`). Fix: replace `✅` with `-` or `[x]`.

## Risks

- `.claude/skills/specorator-design/slides/colors_and_type.css`: 🟡 risk: byte-identical duplicate of `../colors_and_type.css`. Same for `slides/assets/*.svg` and `ui_kits/product-page/assets/*.svg` (3 copies each). ADR-0016 promises "one place to change a color" — duplicates make drift inevitable. Fix: `slides/deck.css` already `@import`s `colors_and_type.css` — point at `../colors_and_type.css` and reference `../assets/`. Delete `slides/colors_and_type.css`, `slides/assets/`, `ui_kits/product-page/assets/`.
- `colors_and_type.css:11`: 🟡 risk: `@import` requests Inter `400;500;600;700;800;900` but tokens declare `--fw-semi: 650`, `--fw-strong: 760`, `--fw-xx: 850`. README:127 calls 760/850 "load-bearing". Browser falls back to nearest, so buttons (`760→800`), audience numerals (`850→900`), nav links (`650→700`) render at unintended weights. Fix: `Inter:wght@400;500;650;700;760;800;850` (or variable axis `Inter:wght@100..900`).
- `SKILL.md:5`: 🟡 risk: `user-invocable: true` is novel — no other SKILL.md in repo uses this field. Either drop (skills are user-invocable by default via `/<skill-name>`), document the field in `docs/sink.md` / `.claude/skills/README.md`, or ADR.
- `slides/deck-stage.js:2298-2310`: 🟡 risk: `_syncPrintPageRule` injects `<style id=\"deck-stage-print-page\">` into `document.head` with global `* { print-color-adjust: exact; }` and never removes it in `disconnectedCallback`. Embeds outside the standalone slide page leak the rule globally. Fix: remove tag in `disconnectedCallback`, or scope to a class set on `<html>` while mounted.

## Gaps

- `docs/specorator.md`: 🟡 risk: Phase-1 step 7 of the integration plan says \"Add the skill to docs/specorator.md under 'Skills'\" — not done. PR-body acceptance checklist also doesn't reference it. Either land the doc edit now or note as deferred.
- `docs/adr/0016-design-system-as-skill.md:4`: ❓ q: `status: proposed` while integration plan says \"Proposed → Accepted\" on merge. Flip before merge, or convention is \"accepted on merge\"? Repo norm looks like most ADRs stay Proposed — flag only.

## Nits

- `README.md:73`, `SKILL.md:239`: 🔵 nit: index claims `sites/` directory exists in the skill — intentionally not imported (Phase-1 step 3). Drop the rows.
- `docs/integration-plan-design-system.md:5306` (Quick-reference): 🔵 nit: \"9-slide deck system\" — actual deck has 6 slides (`slides/app.jsx`); README and CHANGELOG say 6. Make it 6.
- `SKILL.md:3` description: 🔵 nit: `\"either for production or throwaway prototypes/mocks/etc\"` — \", etc\" reads loose. Tighten to `\"production or prototypes\"`.
- `colors_and_type.css` `--dur-fast: 0.2s` defined but `deck-stage.js` shadow stylesheet hard-codes `200ms`/`140ms`/`260ms`. Low priority — but undermines tokens-as-SSOT framing if motion ever changes.

## What's clean

- ADR-0016 well-structured, considers 3 options with rationale, scopes Phase 0+1 explicitly, defers gate to Phase 3.
- `product-page-designer.md` patch minimal + accurate; brand dependency reads as a hard requirement.
- `automation-registry.yml` entry matches existing skill-registration shape.
- Brand non-negotiables codified in both `README.md` and `SKILL.md` — agents and humans hit the same rules.
- `git diff main -- sites/` empty per PR body — phasing intent honored.

**Suggested verdict:** request-changes on the emoji-in-checklist bug + Inter weight import mismatch + asset/CSS duplication. Everything else can ride a follow-up.

## Review Comments
_No review comments._

## Raw API Payload

<details>
<summary>JSON snapshot</summary>

```json
{
  "type": "pull_request",
  "item": {
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/139",
    "id": 3614337634,
    "node_id": "PR_kwDOSNUxQM7Xbmpi",
    "html_url": "https://github.com/Luis85/agentic-workflow/pull/139",
    "diff_url": "https://github.com/Luis85/agentic-workflow/pull/139.diff",
    "patch_url": "https://github.com/Luis85/agentic-workflow/pull/139.patch",
    "issue_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/139",
    "number": 139,
    "state": "closed",
    "locked": false,
    "title": "feat(design): adopt specorator-design skill (ADR-0016)",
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
    "body": "## Summary\n\nPhase 0 + Phase 1 of [`docs/integration-plan-design-system.md`](docs/integration-plan-design-system.md) in a single, reviewable PR. **No visual changes to `sites/`** — Phase 2 is a follow-up.\n\n- **Phase 0 — ratify the direction.** Adds [ADR-0016](docs/adr/0016-design-system-as-skill.md). Decides that `specorator-design` is the canonical brand source, ships under `.claude/skills/`, and that the `product-page-designer` agent depends on it.\n- **Phase 1 — drop the skill in.** Adds `.claude/skills/specorator-design/` (SKILL.md, README, CHANGELOG, `colors_and_type.css` tokens, asset pack, 22 preview specimen cards, product-page UI kit, 6-slide deck system) and patches [`product-page-designer`](.claude/agents/product-page-designer.md) to invoke the skill before editing `sites/`.\n- Registers the skill in [`tools/automation-registry.yml`](tools/automation-registry.yml) and refreshes [`docs/adr/README.md`](docs/adr/README.md) via `npm run fix`.\n\n## What this PR explicitly does **not** do\n\n- Does **not** modify `sites/index.html` or `sites/styles.css`. Visual output byte-identical to `main`.\n- Does **not** flip `sites/styles.css` to import the tokens — Phase 2, separate PR.\n- Does **not** add a brand-review gate — Phase 3, separate PR.\n- Does **not** touch any other agent or skill. Only `product-page-designer` gains the brand dependency.\n\n## Acceptance checks\n\n- [x] `npm run verify` passes\n- [x] `git diff main -- sites/` is empty\n- [x] ADR-0016 renders in the ADR index\n- [x] Skill registered in `tools/automation-registry.yml`\n- [ ] Spot-check: ask `product-page-designer` to \"regenerate the hero CTA\" — response references tokens by name (`var(--ink)`, `var(--highlighter)`), not raw hex codes.\n\n## Why this matters\n\nBrand decisions for `sites/` currently live as raw values in `sites/styles.css` and as implicit conventions. New surfaces re-derive colors, type, and rules ad-hoc. The non-negotiable rules (no emoji, no icons, cream paper not white, chartreuse as a pop, sentence-case headlines, lane coding) live nowhere an agent can read. This PR fixes both: one source of truth for tokens, one place where the rules are written down, and one agent wired up to consume them. See [ADR-0016](docs/adr/0016-design-system-as-skill.md) for full rationale.\n\n## Follow-up PRs\n\n- **Phase 2** — flip `sites/styles.css` to `@import` the tokens; replace literal hex codes with `var(--token)`. Visual diff: 0 pixels.\n- **Phase 3** — add a `brand-reviewer` agent + checklist as a Stage 9 gate.\n- **Phase 4** *(deferred)* — promote design to a first-class `/design:start` track once a second user-visible surface exists.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
    "created_at": "2026-05-01T13:41:19Z",
    "updated_at": "2026-05-01T14:01:05Z",
    "closed_at": "2026-05-01T13:58:10Z",
    "merged_at": "2026-05-01T13:58:10Z",
    "merge_commit_sha": "85bfd636eb0d88576ca7d78c0d576e3a18cebfe0",
    "assignees": [],
    "requested_reviewers": [],
    "requested_teams": [],
    "labels": [],
    "milestone": null,
    "draft": false,
    "commits_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/139/commits",
    "review_comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/139/comments",
    "review_comment_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments{/number}",
    "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/139/comments",
    "statuses_url": "https://api.github.com/repos/Luis85/agentic-workflow/statuses/a66337dedf7942ad7e66bd95326804b92c9ce9f3",
    "head": {
      "label": "Luis85:feat/adapt-claude-design",
      "ref": "feat/adapt-claude-design",
      "sha": "a66337dedf7942ad7e66bd95326804b92c9ce9f3",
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
      "sha": "deaba8be606bd2a7aac24cbd022f2c2b3e46310d",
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
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/139"
      },
      "html": {
        "href": "https://github.com/Luis85/agentic-workflow/pull/139"
      },
      "issue": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/issues/139"
      },
      "comments": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/issues/139/comments"
      },
      "review_comments": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/139/comments"
      },
      "review_comment": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments{/number}"
      },
      "commits": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/139/commits"
      },
      "statuses": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/statuses/a66337dedf7942ad7e66bd95326804b92c9ce9f3"
      }
    },
    "author_association": "OWNER",
    "auto_merge": null,
    "assignee": null,
    "active_lock_reason": null,
    "commits": 1,
    "changed_files": 68,
    "additions": 4909,
    "deletions": 0
  },
  "comments": [
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/comments/4359553996",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/139#issuecomment-4359553996",
      "issue_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/139",
      "id": 4359553996,
      "node_id": "IC_kwDOSNUxQM8AAAABA9mDzA",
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
      "created_at": "2026-05-01T13:41:24Z",
      "updated_at": "2026-05-01T13:41:24Z",
      "body": "You have reached your Codex usage limits for code reviews. You can see your limits in the [Codex usage dashboard](https://chatgpt.com/codex/cloud/settings/usage).\nTo continue using code reviews, you can upgrade your account or add credits to your account and enable them for code reviews in your [settings](https://chatgpt.com/codex/cloud/settings/code-review).",
      "author_association": "NONE",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/comments/4359553996/reactions",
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
      "id": 25072297394,
      "node_id": "REFE_lADOSNUxQM8AAAABBCeG-M8AAAAF1mzlsg",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25072297394",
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
      "commit_id": "5f93405331a2894c96a175d961c20841c1df7f63",
      "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/5f93405331a2894c96a175d961c20841c1df7f63",
      "created_at": "2026-05-01T14:18:55Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/139",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/139/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/139/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/139/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/139",
        "id": 4364666616,
        "node_id": "PR_kwDOSNUxQM7Xbmpi",
        "number": 139,
        "title": "feat(design): adopt specorator-design skill (ADR-0016)",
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
        "comments": 1,
        "created_at": "2026-05-01T13:41:19Z",
        "updated_at": "2026-05-01T14:01:05Z",
        "closed_at": "2026-05-01T13:58:10Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/139",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/139",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/139.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/139.patch",
          "merged_at": "2026-05-01T13:58:10Z"
        },
        "body": "## Summary\n\nPhase 0 + Phase 1 of [`docs/integration-plan-design-system.md`](docs/integration-plan-design-system.md) in a single, reviewable PR. **No visual changes to `sites/`** — Phase 2 is a follow-up.\n\n- **Phase 0 — ratify the direction.** Adds [ADR-0016](docs/adr/0016-design-system-as-skill.md). Decides that `specorator-design` is the canonical brand source, ships under `.claude/skills/`, and that the `product-page-designer` agent depends on it.\n- **Phase 1 — drop the skill in.** Adds `.claude/skills/specorator-design/` (SKILL.md, README, CHANGELOG, `colors_and_type.css` tokens, asset pack, 22 preview specimen cards, product-page UI kit, 6-slide deck system) and patches [`product-page-designer`](.claude/agents/product-page-designer.md) to invoke the skill before editing `sites/`.\n- Registers the skill in [`tools/automation-registry.yml`](tools/automation-registry.yml) and refreshes [`docs/adr/README.md`](docs/adr/README.md) via `npm run fix`.\n\n## What this PR explicitly does **not** do\n\n- Does **not** modify `sites/index.html` or `sites/styles.css`. Visual output byte-identical to `main`.\n- Does **not** flip `sites/styles.css` to import the tokens — Phase 2, separate PR.\n- Does **not** add a brand-review gate — Phase 3, separate PR.\n- Does **not** touch any other agent or skill. Only `product-page-designer` gains the brand dependency.\n\n## Acceptance checks\n\n- [x] `npm run verify` passes\n- [x] `git diff main -- sites/` is empty\n- [x] ADR-0016 renders in the ADR index\n- [x] Skill registered in `tools/automation-registry.yml`\n- [ ] Spot-check: ask `product-page-designer` to \"regenerate the hero CTA\" — response references tokens by name (`var(--ink)`, `var(--highlighter)`), not raw hex codes.\n\n## Why this matters\n\nBrand decisions for `sites/` currently live as raw values in `sites/styles.css` and as implicit conventions. New surfaces re-derive colors, type, and rules ad-hoc. The non-negotiable rules (no emoji, no icons, cream paper not white, chartreuse as a pop, sentence-case headlines, lane coding) live nowhere an agent can read. This PR fixes both: one source of truth for tokens, one place where the rules are written down, and one agent wired up to consume them. See [ADR-0016](docs/adr/0016-design-system-as-skill.md) for full rationale.\n\n## Follow-up PRs\n\n- **Phase 2** — flip `sites/styles.css` to `@import` the tokens; replace literal hex codes with `var(--token)`. Visual diff: 0 pixels.\n- **Phase 3** — add a `brand-reviewer` agent + checklist as a Stage 9 gate.\n- **Phase 4** *(deferred)* — promote design to a first-class `/design:start` track once a second user-visible surface exists.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/139/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/139/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25071795944,
      "node_id": "HRDE_lADOSNUxQM8AAAABBCeG-M8AAAAF1mU-6A",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25071795944",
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
      "created_at": "2026-05-01T13:58:12Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/139",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/139/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/139/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/139/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/139",
        "id": 4364666616,
        "node_id": "PR_kwDOSNUxQM7Xbmpi",
        "number": 139,
        "title": "feat(design): adopt specorator-design skill (ADR-0016)",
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
        "comments": 1,
        "created_at": "2026-05-01T13:41:19Z",
        "updated_at": "2026-05-01T14:01:05Z",
        "closed_at": "2026-05-01T13:58:10Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/139",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/139",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/139.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/139.patch",
          "merged_at": "2026-05-01T13:58:10Z"
        },
        "body": "## Summary\n\nPhase 0 + Phase 1 of [`docs/integration-plan-design-system.md`](docs/integration-plan-design-system.md) in a single, reviewable PR. **No visual changes to `sites/`** — Phase 2 is a follow-up.\n\n- **Phase 0 — ratify the direction.** Adds [ADR-0016](docs/adr/0016-design-system-as-skill.md). Decides that `specorator-design` is the canonical brand source, ships under `.claude/skills/`, and that the `product-page-designer` agent depends on it.\n- **Phase 1 — drop the skill in.** Adds `.claude/skills/specorator-design/` (SKILL.md, README, CHANGELOG, `colors_and_type.css` tokens, asset pack, 22 preview specimen cards, product-page UI kit, 6-slide deck system) and patches [`product-page-designer`](.claude/agents/product-page-designer.md) to invoke the skill before editing `sites/`.\n- Registers the skill in [`tools/automation-registry.yml`](tools/automation-registry.yml) and refreshes [`docs/adr/README.md`](docs/adr/README.md) via `npm run fix`.\n\n## What this PR explicitly does **not** do\n\n- Does **not** modify `sites/index.html` or `sites/styles.css`. Visual output byte-identical to `main`.\n- Does **not** flip `sites/styles.css` to import the tokens — Phase 2, separate PR.\n- Does **not** add a brand-review gate — Phase 3, separate PR.\n- Does **not** touch any other agent or skill. Only `product-page-designer` gains the brand dependency.\n\n## Acceptance checks\n\n- [x] `npm run verify` passes\n- [x] `git diff main -- sites/` is empty\n- [x] ADR-0016 renders in the ADR index\n- [x] Skill registered in `tools/automation-registry.yml`\n- [ ] Spot-check: ask `product-page-designer` to \"regenerate the hero CTA\" — response references tokens by name (`var(--ink)`, `var(--highlighter)`), not raw hex codes.\n\n## Why this matters\n\nBrand decisions for `sites/` currently live as raw values in `sites/styles.css` and as implicit conventions. New surfaces re-derive colors, type, and rules ad-hoc. The non-negotiable rules (no emoji, no icons, cream paper not white, chartreuse as a pop, sentence-case headlines, lane coding) live nowhere an agent can read. This PR fixes both: one source of truth for tokens, one place where the rules are written down, and one agent wired up to consume them. See [ADR-0016](docs/adr/0016-design-system-as-skill.md) for full rationale.\n\n## Follow-up PRs\n\n- **Phase 2** — flip `sites/styles.css` to `@import` the tokens; replace literal hex codes with `var(--token)`. Visual diff: 0 pixels.\n- **Phase 3** — add a `brand-reviewer` agent + checklist as a Stage 9 gate.\n- **Phase 4** *(deferred)* — promote design to a first-class `/design:start` track once a second user-visible surface exists.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/139/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/139/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25071794920,
      "node_id": "CE_lADOSNUxQM8AAAABBCeG-M8AAAAF1mU66A",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25071794920",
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
      "created_at": "2026-05-01T13:58:10Z",
      "state_reason": null,
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/139",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/139/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/139/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/139/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/139",
        "id": 4364666616,
        "node_id": "PR_kwDOSNUxQM7Xbmpi",
        "number": 139,
        "title": "feat(design): adopt specorator-design skill (ADR-0016)",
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
        "comments": 1,
        "created_at": "2026-05-01T13:41:19Z",
        "updated_at": "2026-05-01T14:01:05Z",
        "closed_at": "2026-05-01T13:58:10Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/139",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/139",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/139.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/139.patch",
          "merged_at": "2026-05-01T13:58:10Z"
        },
        "body": "## Summary\n\nPhase 0 + Phase 1 of [`docs/integration-plan-design-system.md`](docs/integration-plan-design-system.md) in a single, reviewable PR. **No visual changes to `sites/`** — Phase 2 is a follow-up.\n\n- **Phase 0 — ratify the direction.** Adds [ADR-0016](docs/adr/0016-design-system-as-skill.md). Decides that `specorator-design` is the canonical brand source, ships under `.claude/skills/`, and that the `product-page-designer` agent depends on it.\n- **Phase 1 — drop the skill in.** Adds `.claude/skills/specorator-design/` (SKILL.md, README, CHANGELOG, `colors_and_type.css` tokens, asset pack, 22 preview specimen cards, product-page UI kit, 6-slide deck system) and patches [`product-page-designer`](.claude/agents/product-page-designer.md) to invoke the skill before editing `sites/`.\n- Registers the skill in [`tools/automation-registry.yml`](tools/automation-registry.yml) and refreshes [`docs/adr/README.md`](docs/adr/README.md) via `npm run fix`.\n\n## What this PR explicitly does **not** do\n\n- Does **not** modify `sites/index.html` or `sites/styles.css`. Visual output byte-identical to `main`.\n- Does **not** flip `sites/styles.css` to import the tokens — Phase 2, separate PR.\n- Does **not** add a brand-review gate — Phase 3, separate PR.\n- Does **not** touch any other agent or skill. Only `product-page-designer` gains the brand dependency.\n\n## Acceptance checks\n\n- [x] `npm run verify` passes\n- [x] `git diff main -- sites/` is empty\n- [x] ADR-0016 renders in the ADR index\n- [x] Skill registered in `tools/automation-registry.yml`\n- [ ] Spot-check: ask `product-page-designer` to \"regenerate the hero CTA\" — response references tokens by name (`var(--ink)`, `var(--highlighter)`), not raw hex codes.\n\n## Why this matters\n\nBrand decisions for `sites/` currently live as raw values in `sites/styles.css` and as implicit conventions. New surfaces re-derive colors, type, and rules ad-hoc. The non-negotiable rules (no emoji, no icons, cream paper not white, chartreuse as a pop, sentence-case headlines, lane coding) live nowhere an agent can read. This PR fixes both: one source of truth for tokens, one place where the rules are written down, and one agent wired up to consume them. See [ADR-0016](docs/adr/0016-design-system-as-skill.md) for full rationale.\n\n## Follow-up PRs\n\n- **Phase 2** — flip `sites/styles.css` to `@import` the tokens; replace literal hex codes with `var(--token)`. Visual diff: 0 pixels.\n- **Phase 3** — add a `brand-reviewer` agent + checklist as a Stage 9 gate.\n- **Phase 4** *(deferred)* — promote design to a first-class `/design:start` track once a second user-visible surface exists.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/139/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/139/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25071794884,
      "node_id": "ME_lADOSNUxQM8AAAABBCeG-M8AAAAF1mU6xA",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25071794884",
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
      "commit_id": "85bfd636eb0d88576ca7d78c0d576e3a18cebfe0",
      "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/85bfd636eb0d88576ca7d78c0d576e3a18cebfe0",
      "created_at": "2026-05-01T13:58:10Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/139",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/139/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/139/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/139/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/139",
        "id": 4364666616,
        "node_id": "PR_kwDOSNUxQM7Xbmpi",
        "number": 139,
        "title": "feat(design): adopt specorator-design skill (ADR-0016)",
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
        "comments": 1,
        "created_at": "2026-05-01T13:41:19Z",
        "updated_at": "2026-05-01T14:01:05Z",
        "closed_at": "2026-05-01T13:58:10Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/139",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/139",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/139.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/139.patch",
          "merged_at": "2026-05-01T13:58:10Z"
        },
        "body": "## Summary\n\nPhase 0 + Phase 1 of [`docs/integration-plan-design-system.md`](docs/integration-plan-design-system.md) in a single, reviewable PR. **No visual changes to `sites/`** — Phase 2 is a follow-up.\n\n- **Phase 0 — ratify the direction.** Adds [ADR-0016](docs/adr/0016-design-system-as-skill.md). Decides that `specorator-design` is the canonical brand source, ships under `.claude/skills/`, and that the `product-page-designer` agent depends on it.\n- **Phase 1 — drop the skill in.** Adds `.claude/skills/specorator-design/` (SKILL.md, README, CHANGELOG, `colors_and_type.css` tokens, asset pack, 22 preview specimen cards, product-page UI kit, 6-slide deck system) and patches [`product-page-designer`](.claude/agents/product-page-designer.md) to invoke the skill before editing `sites/`.\n- Registers the skill in [`tools/automation-registry.yml`](tools/automation-registry.yml) and refreshes [`docs/adr/README.md`](docs/adr/README.md) via `npm run fix`.\n\n## What this PR explicitly does **not** do\n\n- Does **not** modify `sites/index.html` or `sites/styles.css`. Visual output byte-identical to `main`.\n- Does **not** flip `sites/styles.css` to import the tokens — Phase 2, separate PR.\n- Does **not** add a brand-review gate — Phase 3, separate PR.\n- Does **not** touch any other agent or skill. Only `product-page-designer` gains the brand dependency.\n\n## Acceptance checks\n\n- [x] `npm run verify` passes\n- [x] `git diff main -- sites/` is empty\n- [x] ADR-0016 renders in the ADR index\n- [x] Skill registered in `tools/automation-registry.yml`\n- [ ] Spot-check: ask `product-page-designer` to \"regenerate the hero CTA\" — response references tokens by name (`var(--ink)`, `var(--highlighter)`), not raw hex codes.\n\n## Why this matters\n\nBrand decisions for `sites/` currently live as raw values in `sites/styles.css` and as implicit conventions. New surfaces re-derive colors, type, and rules ad-hoc. The non-negotiable rules (no emoji, no icons, cream paper not white, chartreuse as a pop, sentence-case headlines, lane coding) live nowhere an agent can read. This PR fixes both: one source of truth for tokens, one place where the rules are written down, and one agent wired up to consume them. See [ADR-0016](docs/adr/0016-design-system-as-skill.md) for full rationale.\n\n## Follow-up PRs\n\n- **Phase 2** — flip `sites/styles.css` to `@import` the tokens; replace literal hex codes with `var(--token)`. Visual diff: 0 pixels.\n- **Phase 3** — add a `brand-reviewer` agent + checklist as a Stage 9 gate.\n- **Phase 4** *(deferred)* — promote design to a first-class `/design:start` track once a second user-visible surface exists.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/139/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/139/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    }
  ],
  "reviews": [
    {
      "id": 4211436477,
      "node_id": "PRR_kwDOSNUxQM77BWu9",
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
      "body": "# Review — `feat(design): adopt specorator-design skill (ADR-0016)`\n\nBig skill drop. 67 files, ~4.9K additions, no `sites/` change. Phase-0 ADR + Phase-1 skill import. Title CI-compliant. ADR clean.\n\n## Blockers\n\n- `docs/integration-plan-design-system.md:122-130`: 🔴 bug: Phase-3 brand-review checklist uses `✅` emoji (10 lines). Same PR codifies \"No emoji. Never.\" (`README.md:96`, `SKILL.md:35`). Fix: replace `✅` with `-` or `[x]`.\n\n## Risks\n\n- `.claude/skills/specorator-design/slides/colors_and_type.css`: 🟡 risk: byte-identical duplicate of `../colors_and_type.css`. Same for `slides/assets/*.svg` and `ui_kits/product-page/assets/*.svg` (3 copies each). ADR-0016 promises \"one place to change a color\" — duplicates make drift inevitable. Fix: `slides/deck.css` already `@import`s `colors_and_type.css` — point at `../colors_and_type.css` and reference `../assets/`. Delete `slides/colors_and_type.css`, `slides/assets/`, `ui_kits/product-page/assets/`.\n- `colors_and_type.css:11`: 🟡 risk: `@import` requests Inter `400;500;600;700;800;900` but tokens declare `--fw-semi: 650`, `--fw-strong: 760`, `--fw-xx: 850`. README:127 calls 760/850 \"load-bearing\". Browser falls back to nearest, so buttons (`760→800`), audience numerals (`850→900`), nav links (`650→700`) render at unintended weights. Fix: `Inter:wght@400;500;650;700;760;800;850` (or variable axis `Inter:wght@100..900`).\n- `SKILL.md:5`: 🟡 risk: `user-invocable: true` is novel — no other SKILL.md in repo uses this field. Either drop (skills are user-invocable by default via `/<skill-name>`), document the field in `docs/sink.md` / `.claude/skills/README.md`, or ADR.\n- `slides/deck-stage.js:2298-2310`: 🟡 risk: `_syncPrintPageRule` injects `<style id=\\\"deck-stage-print-page\\\">` into `document.head` with global `* { print-color-adjust: exact; }` and never removes it in `disconnectedCallback`. Embeds outside the standalone slide page leak the rule globally. Fix: remove tag in `disconnectedCallback`, or scope to a class set on `<html>` while mounted.\n\n## Gaps\n\n- `docs/specorator.md`: 🟡 risk: Phase-1 step 7 of the integration plan says \\\"Add the skill to docs/specorator.md under 'Skills'\\\" — not done. PR-body acceptance checklist also doesn't reference it. Either land the doc edit now or note as deferred.\n- `docs/adr/0016-design-system-as-skill.md:4`: ❓ q: `status: proposed` while integration plan says \\\"Proposed → Accepted\\\" on merge. Flip before merge, or convention is \\\"accepted on merge\\\"? Repo norm looks like most ADRs stay Proposed — flag only.\n\n## Nits\n\n- `README.md:73`, `SKILL.md:239`: 🔵 nit: index claims `sites/` directory exists in the skill — intentionally not imported (Phase-1 step 3). Drop the rows.\n- `docs/integration-plan-design-system.md:5306` (Quick-reference): 🔵 nit: \\\"9-slide deck system\\\" — actual deck has 6 slides (`slides/app.jsx`); README and CHANGELOG say 6. Make it 6.\n- `SKILL.md:3` description: 🔵 nit: `\\\"either for production or throwaway prototypes/mocks/etc\\\"` — \\\", etc\\\" reads loose. Tighten to `\\\"production or prototypes\\\"`.\n- `colors_and_type.css` `--dur-fast: 0.2s` defined but `deck-stage.js` shadow stylesheet hard-codes `200ms`/`140ms`/`260ms`. Low priority — but undermines tokens-as-SSOT framing if motion ever changes.\n\n## What's clean\n\n- ADR-0016 well-structured, considers 3 options with rationale, scopes Phase 0+1 explicitly, defers gate to Phase 3.\n- `product-page-designer.md` patch minimal + accurate; brand dependency reads as a hard requirement.\n- `automation-registry.yml` entry matches existing skill-registration shape.\n- Brand non-negotiables codified in both `README.md` and `SKILL.md` — agents and humans hit the same rules.\n- `git diff main -- sites/` empty per PR body — phasing intent honored.\n\n**Suggested verdict:** request-changes on the emoji-in-checklist bug + Inter weight import mismatch + asset/CSS duplication. Everything else can ride a follow-up.",
      "state": "COMMENTED",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/139#pullrequestreview-4211436477",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/139",
      "author_association": "OWNER",
      "_links": {
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/139#pullrequestreview-4211436477"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/139"
        }
      },
      "submitted_at": "2026-05-01T14:01:05Z",
      "commit_id": "a66337dedf7942ad7e66bd95326804b92c9ce9f3"
    }
  ],
  "reviewComments": []
}
```

</details>
