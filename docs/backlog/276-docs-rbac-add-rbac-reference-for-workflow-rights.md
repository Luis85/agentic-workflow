---
number: 276
kind: pull-request
type: pull-request
type_locked: false
title: "docs(rbac): add RBAC reference for workflow rights"
aliases:
  - "docs(rbac): add RBAC reference for workflow rights"
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/276
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-05-03T18:17:19Z
updated_at: 2026-05-03T18:33:54Z
closed_at: 2026-05-03T18:33:52Z
comments_count: 2
events_count: 9
locked: false
feature_slug: null
stage: null
roadmap_status: cancelled
draft: false
merged: true
merged_at: 2026-05-03T18:33:52Z
merge_commit_sha: 7046dc13de58fa42c4c9f78d4bbf06429c09f972
base_ref: main
head_ref: docs/rbac
review_count: 2
review_comments_count: 3
commit_count: 2
changed_files: 5
additions: 339
deletions: 1
tags:
  - kind/pull-request
  - type/pull-request
  - status/cancelled
---

# docs(rbac): add RBAC reference for workflow rights

Source: https://github.com/Luis85/agentic-workflow/pull/276

## Body

## Summary

Adds `docs/rbac.md` — a single reference for the rights the Specorator workflow needs across local git, GitHub (repo, Actions, Pages, Packages, Issues, PRs), branch protection, the Claude Code harness (`.claude/settings.json`), `gh` CLI, the npm registry (GitHub Packages), and operational bots.

The doc is split into:

- **Part 1 — External rights** — minimum scopes adopters provision per surface, with "what fails if unset" notes pulled from the actual `permissions:` blocks in `.github/workflows/*.yml`, `package.json#publishConfig`, and the `.claude/settings.json` baseline.
- **Part 2 — Internal RBAC matrix** — class table over the v1 track taxonomy ([ADR-0026](docs/adr/0026-freeze-v1-workflow-track-taxonomy.md)) plus a per-agent table sourced from each `.claude/agents/<name>.md` `tools:` frontmatter and `docs/sink.md` ownership rows. Skill-driven cross-cutting writes (record-decision, product-page, quality-assurance, …) listed separately so reviewers can spot scope creep.
- **Part 3 — Threat model** — scope-too-broad / scope-too-narrow / drift, each mapped to existing enforcement (deny rules, branch protection, fail-closed bot env contract, actionlint, zizmor).
- **Part 4 — Maintenance** — the trigger files whose change must ride a `docs/rbac.md` update in the same PR; the loosening-a-deny-rule process tied to the constitution amendment process.

Cross-links from `docs/branching.md`, `docs/verify-gate.md`, and `docs/security-ci.md` so a reader hitting any of those entry points can find the full rights picture; `docs/sink.md` gets the ownership row so future drift triggers a documented update.

A `scripts/check-rbac.ts` that diffs declared agents and workflow permissions against this doc is deliberately deferred — the brainstorm chose the manual-contract baseline. Revisit if drift becomes a recurring finding (file under `/specorator:update`).

No code changes, no settings.json changes, no ADR — pure documentation PR.

## Test plan

- [x] `npm run verify` green locally (281 tests pass; link-anchor check passed after fixing `#maintenance` → `#part-4--maintenance`).
- [ ] CI green: verify, actionlint, zizmor, gitleaks, dependency-review, typos, pr-title.
- [ ] Reviewer sanity check: per-agent rows match `.claude/agents/<name>.md` `tools:` frontmatter and `docs/sink.md` ownership rows.
- [ ] Reviewer sanity check: workflow `permissions:` table in §GitHub Actions matches the actual YAML files.

## Comments

### Comment 4366854327

- Author: Luis85
- Created: 2026-05-03T18:24:58Z
- Updated: 2026-05-03T18:24:58Z
- URL: https://github.com/Luis85/agentic-workflow/pull/276#issuecomment-4366854327

@codex review

### Comment 4366859481

- Author: chatgpt-codex-connector[bot]
- Created: 2026-05-03T18:27:30Z
- Updated: 2026-05-03T18:27:30Z
- URL: https://github.com/Luis85/agentic-workflow/pull/276#issuecomment-4366859481

Codex Review: Didn't find any major issues. Keep it up!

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
    "id": 25111089109,
    "node_id": "REFE_lADOSNUxQM8AAAABBKBqCc8AAAAF2LzP1Q",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25111089109",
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
    "commit_id": "25ccfd825f2945a7a05059be79c0aaf5b1352b50",
    "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/25ccfd825f2945a7a05059be79c0aaf5b1352b50",
    "created_at": "2026-05-03T18:46:06Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/276",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/276/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/276/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/276/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/276",
      "id": 4372589065,
      "node_id": "PR_kwDOSNUxQM7XztrU",
      "number": 276,
      "title": "docs(rbac): add RBAC reference for workflow rights",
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
      "created_at": "2026-05-03T18:17:19Z",
      "updated_at": "2026-05-03T18:33:54Z",
      "closed_at": "2026-05-03T18:33:52Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/276",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/276",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/276.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/276.patch",
        "merged_at": "2026-05-03T18:33:52Z"
      },
      "body": "## Summary\n\nAdds `docs/rbac.md` — a single reference for the rights the Specorator workflow needs across local git, GitHub (repo, Actions, Pages, Packages, Issues, PRs), branch protection, the Claude Code harness (`.claude/settings.json`), `gh` CLI, the npm registry (GitHub Packages), and operational bots.\n\nThe doc is split into:\n\n- **Part 1 — External rights** — minimum scopes adopters provision per surface, with \"what fails if unset\" notes pulled from the actual `permissions:` blocks in `.github/workflows/*.yml`, `package.json#publishConfig`, and the `.claude/settings.json` baseline.\n- **Part 2 — Internal RBAC matrix** — class table over the v1 track taxonomy ([ADR-0026](docs/adr/0026-freeze-v1-workflow-track-taxonomy.md)) plus a per-agent table sourced from each `.claude/agents/<name>.md` `tools:` frontmatter and `docs/sink.md` ownership rows. Skill-driven cross-cutting writes (record-decision, product-page, quality-assurance, …) listed separately so reviewers can spot scope creep.\n- **Part 3 — Threat model** — scope-too-broad / scope-too-narrow / drift, each mapped to existing enforcement (deny rules, branch protection, fail-closed bot env contract, actionlint, zizmor).\n- **Part 4 — Maintenance** — the trigger files whose change must ride a `docs/rbac.md` update in the same PR; the loosening-a-deny-rule process tied to the constitution amendment process.\n\nCross-links from `docs/branching.md`, `docs/verify-gate.md`, and `docs/security-ci.md` so a reader hitting any of those entry points can find the full rights picture; `docs/sink.md` gets the ownership row so future drift triggers a documented update.\n\nA `scripts/check-rbac.ts` that diffs declared agents and workflow permissions against this doc is deliberately deferred — the brainstorm chose the manual-contract baseline. Revisit if drift becomes a recurring finding (file under `/specorator:update`).\n\nNo code changes, no settings.json changes, no ADR — pure documentation PR.\n\n## Test plan\n\n- [x] `npm run verify` green locally (281 tests pass; link-anchor check passed after fixing `#maintenance` → `#part-4--maintenance`).\n- [ ] CI green: verify, actionlint, zizmor, gitleaks, dependency-review, typos, pr-title.\n- [ ] Reviewer sanity check: per-agent rows match `.claude/agents/<name>.md` `tools:` frontmatter and `docs/sink.md` ownership rows.\n- [ ] Reviewer sanity check: workflow `permissions:` table in §GitHub Actions matches the actual YAML files.",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/276/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/276/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25110955868,
    "node_id": "HRDE_lADOSNUxQM8AAAABBKBqCc8AAAAF2LrHXA",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25110955868",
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
    "created_at": "2026-05-03T18:33:54Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/276",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/276/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/276/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/276/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/276",
      "id": 4372589065,
      "node_id": "PR_kwDOSNUxQM7XztrU",
      "number": 276,
      "title": "docs(rbac): add RBAC reference for workflow rights",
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
      "created_at": "2026-05-03T18:17:19Z",
      "updated_at": "2026-05-03T18:33:54Z",
      "closed_at": "2026-05-03T18:33:52Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/276",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/276",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/276.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/276.patch",
        "merged_at": "2026-05-03T18:33:52Z"
      },
      "body": "## Summary\n\nAdds `docs/rbac.md` — a single reference for the rights the Specorator workflow needs across local git, GitHub (repo, Actions, Pages, Packages, Issues, PRs), branch protection, the Claude Code harness (`.claude/settings.json`), `gh` CLI, the npm registry (GitHub Packages), and operational bots.\n\nThe doc is split into:\n\n- **Part 1 — External rights** — minimum scopes adopters provision per surface, with \"what fails if unset\" notes pulled from the actual `permissions:` blocks in `.github/workflows/*.yml`, `package.json#publishConfig`, and the `.claude/settings.json` baseline.\n- **Part 2 — Internal RBAC matrix** — class table over the v1 track taxonomy ([ADR-0026](docs/adr/0026-freeze-v1-workflow-track-taxonomy.md)) plus a per-agent table sourced from each `.claude/agents/<name>.md` `tools:` frontmatter and `docs/sink.md` ownership rows. Skill-driven cross-cutting writes (record-decision, product-page, quality-assurance, …) listed separately so reviewers can spot scope creep.\n- **Part 3 — Threat model** — scope-too-broad / scope-too-narrow / drift, each mapped to existing enforcement (deny rules, branch protection, fail-closed bot env contract, actionlint, zizmor).\n- **Part 4 — Maintenance** — the trigger files whose change must ride a `docs/rbac.md` update in the same PR; the loosening-a-deny-rule process tied to the constitution amendment process.\n\nCross-links from `docs/branching.md`, `docs/verify-gate.md`, and `docs/security-ci.md` so a reader hitting any of those entry points can find the full rights picture; `docs/sink.md` gets the ownership row so future drift triggers a documented update.\n\nA `scripts/check-rbac.ts` that diffs declared agents and workflow permissions against this doc is deliberately deferred — the brainstorm chose the manual-contract baseline. Revisit if drift becomes a recurring finding (file under `/specorator:update`).\n\nNo code changes, no settings.json changes, no ADR — pure documentation PR.\n\n## Test plan\n\n- [x] `npm run verify` green locally (281 tests pass; link-anchor check passed after fixing `#maintenance` → `#part-4--maintenance`).\n- [ ] CI green: verify, actionlint, zizmor, gitleaks, dependency-review, typos, pr-title.\n- [ ] Reviewer sanity check: per-agent rows match `.claude/agents/<name>.md` `tools:` frontmatter and `docs/sink.md` ownership rows.\n- [ ] Reviewer sanity check: workflow `permissions:` table in §GitHub Actions matches the actual YAML files.",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/276/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/276/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25110955492,
    "node_id": "CE_lADOSNUxQM8AAAABBKBqCc8AAAAF2LrF5A",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25110955492",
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
    "created_at": "2026-05-03T18:33:52Z",
    "state_reason": null,
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/276",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/276/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/276/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/276/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/276",
      "id": 4372589065,
      "node_id": "PR_kwDOSNUxQM7XztrU",
      "number": 276,
      "title": "docs(rbac): add RBAC reference for workflow rights",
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
      "created_at": "2026-05-03T18:17:19Z",
      "updated_at": "2026-05-03T18:33:54Z",
      "closed_at": "2026-05-03T18:33:52Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/276",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/276",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/276.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/276.patch",
        "merged_at": "2026-05-03T18:33:52Z"
      },
      "body": "## Summary\n\nAdds `docs/rbac.md` — a single reference for the rights the Specorator workflow needs across local git, GitHub (repo, Actions, Pages, Packages, Issues, PRs), branch protection, the Claude Code harness (`.claude/settings.json`), `gh` CLI, the npm registry (GitHub Packages), and operational bots.\n\nThe doc is split into:\n\n- **Part 1 — External rights** — minimum scopes adopters provision per surface, with \"what fails if unset\" notes pulled from the actual `permissions:` blocks in `.github/workflows/*.yml`, `package.json#publishConfig`, and the `.claude/settings.json` baseline.\n- **Part 2 — Internal RBAC matrix** — class table over the v1 track taxonomy ([ADR-0026](docs/adr/0026-freeze-v1-workflow-track-taxonomy.md)) plus a per-agent table sourced from each `.claude/agents/<name>.md` `tools:` frontmatter and `docs/sink.md` ownership rows. Skill-driven cross-cutting writes (record-decision, product-page, quality-assurance, …) listed separately so reviewers can spot scope creep.\n- **Part 3 — Threat model** — scope-too-broad / scope-too-narrow / drift, each mapped to existing enforcement (deny rules, branch protection, fail-closed bot env contract, actionlint, zizmor).\n- **Part 4 — Maintenance** — the trigger files whose change must ride a `docs/rbac.md` update in the same PR; the loosening-a-deny-rule process tied to the constitution amendment process.\n\nCross-links from `docs/branching.md`, `docs/verify-gate.md`, and `docs/security-ci.md` so a reader hitting any of those entry points can find the full rights picture; `docs/sink.md` gets the ownership row so future drift triggers a documented update.\n\nA `scripts/check-rbac.ts` that diffs declared agents and workflow permissions against this doc is deliberately deferred — the brainstorm chose the manual-contract baseline. Revisit if drift becomes a recurring finding (file under `/specorator:update`).\n\nNo code changes, no settings.json changes, no ADR — pure documentation PR.\n\n## Test plan\n\n- [x] `npm run verify` green locally (281 tests pass; link-anchor check passed after fixing `#maintenance` → `#part-4--maintenance`).\n- [ ] CI green: verify, actionlint, zizmor, gitleaks, dependency-review, typos, pr-title.\n- [ ] Reviewer sanity check: per-agent rows match `.claude/agents/<name>.md` `tools:` frontmatter and `docs/sink.md` ownership rows.\n- [ ] Reviewer sanity check: workflow `permissions:` table in §GitHub Actions matches the actual YAML files.",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/276/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/276/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25110955474,
    "node_id": "ME_lADOSNUxQM8AAAABBKBqCc8AAAAF2LrF0g",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25110955474",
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
    "commit_id": "7046dc13de58fa42c4c9f78d4bbf06429c09f972",
    "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/7046dc13de58fa42c4c9f78d4bbf06429c09f972",
    "created_at": "2026-05-03T18:33:52Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/276",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/276/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/276/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/276/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/276",
      "id": 4372589065,
      "node_id": "PR_kwDOSNUxQM7XztrU",
      "number": 276,
      "title": "docs(rbac): add RBAC reference for workflow rights",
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
      "created_at": "2026-05-03T18:17:19Z",
      "updated_at": "2026-05-03T18:33:54Z",
      "closed_at": "2026-05-03T18:33:52Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/276",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/276",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/276.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/276.patch",
        "merged_at": "2026-05-03T18:33:52Z"
      },
      "body": "## Summary\n\nAdds `docs/rbac.md` — a single reference for the rights the Specorator workflow needs across local git, GitHub (repo, Actions, Pages, Packages, Issues, PRs), branch protection, the Claude Code harness (`.claude/settings.json`), `gh` CLI, the npm registry (GitHub Packages), and operational bots.\n\nThe doc is split into:\n\n- **Part 1 — External rights** — minimum scopes adopters provision per surface, with \"what fails if unset\" notes pulled from the actual `permissions:` blocks in `.github/workflows/*.yml`, `package.json#publishConfig`, and the `.claude/settings.json` baseline.\n- **Part 2 — Internal RBAC matrix** — class table over the v1 track taxonomy ([ADR-0026](docs/adr/0026-freeze-v1-workflow-track-taxonomy.md)) plus a per-agent table sourced from each `.claude/agents/<name>.md` `tools:` frontmatter and `docs/sink.md` ownership rows. Skill-driven cross-cutting writes (record-decision, product-page, quality-assurance, …) listed separately so reviewers can spot scope creep.\n- **Part 3 — Threat model** — scope-too-broad / scope-too-narrow / drift, each mapped to existing enforcement (deny rules, branch protection, fail-closed bot env contract, actionlint, zizmor).\n- **Part 4 — Maintenance** — the trigger files whose change must ride a `docs/rbac.md` update in the same PR; the loosening-a-deny-rule process tied to the constitution amendment process.\n\nCross-links from `docs/branching.md`, `docs/verify-gate.md`, and `docs/security-ci.md` so a reader hitting any of those entry points can find the full rights picture; `docs/sink.md` gets the ownership row so future drift triggers a documented update.\n\nA `scripts/check-rbac.ts` that diffs declared agents and workflow permissions against this doc is deliberately deferred — the brainstorm chose the manual-contract baseline. Revisit if drift becomes a recurring finding (file under `/specorator:update`).\n\nNo code changes, no settings.json changes, no ADR — pure documentation PR.\n\n## Test plan\n\n- [x] `npm run verify` green locally (281 tests pass; link-anchor check passed after fixing `#maintenance` → `#part-4--maintenance`).\n- [ ] CI green: verify, actionlint, zizmor, gitleaks, dependency-review, typos, pr-title.\n- [ ] Reviewer sanity check: per-agent rows match `.claude/agents/<name>.md` `tools:` frontmatter and `docs/sink.md` ownership rows.\n- [ ] Reviewer sanity check: workflow `permissions:` table in §GitHub Actions matches the actual YAML files.",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/276/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/276/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25110890895,
    "node_id": "SE_lADOSNUxQM8AAAABBKBqCc8AAAAF2LnJjw",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25110890895",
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
    "created_at": "2026-05-03T18:27:32Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/276",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/276/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/276/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/276/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/276",
      "id": 4372589065,
      "node_id": "PR_kwDOSNUxQM7XztrU",
      "number": 276,
      "title": "docs(rbac): add RBAC reference for workflow rights",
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
      "created_at": "2026-05-03T18:17:19Z",
      "updated_at": "2026-05-03T18:33:54Z",
      "closed_at": "2026-05-03T18:33:52Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/276",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/276",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/276.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/276.patch",
        "merged_at": "2026-05-03T18:33:52Z"
      },
      "body": "## Summary\n\nAdds `docs/rbac.md` — a single reference for the rights the Specorator workflow needs across local git, GitHub (repo, Actions, Pages, Packages, Issues, PRs), branch protection, the Claude Code harness (`.claude/settings.json`), `gh` CLI, the npm registry (GitHub Packages), and operational bots.\n\nThe doc is split into:\n\n- **Part 1 — External rights** — minimum scopes adopters provision per surface, with \"what fails if unset\" notes pulled from the actual `permissions:` blocks in `.github/workflows/*.yml`, `package.json#publishConfig`, and the `.claude/settings.json` baseline.\n- **Part 2 — Internal RBAC matrix** — class table over the v1 track taxonomy ([ADR-0026](docs/adr/0026-freeze-v1-workflow-track-taxonomy.md)) plus a per-agent table sourced from each `.claude/agents/<name>.md` `tools:` frontmatter and `docs/sink.md` ownership rows. Skill-driven cross-cutting writes (record-decision, product-page, quality-assurance, …) listed separately so reviewers can spot scope creep.\n- **Part 3 — Threat model** — scope-too-broad / scope-too-narrow / drift, each mapped to existing enforcement (deny rules, branch protection, fail-closed bot env contract, actionlint, zizmor).\n- **Part 4 — Maintenance** — the trigger files whose change must ride a `docs/rbac.md` update in the same PR; the loosening-a-deny-rule process tied to the constitution amendment process.\n\nCross-links from `docs/branching.md`, `docs/verify-gate.md`, and `docs/security-ci.md` so a reader hitting any of those entry points can find the full rights picture; `docs/sink.md` gets the ownership row so future drift triggers a documented update.\n\nA `scripts/check-rbac.ts` that diffs declared agents and workflow permissions against this doc is deliberately deferred — the brainstorm chose the manual-contract baseline. Revisit if drift becomes a recurring finding (file under `/specorator:update`).\n\nNo code changes, no settings.json changes, no ADR — pure documentation PR.\n\n## Test plan\n\n- [x] `npm run verify` green locally (281 tests pass; link-anchor check passed after fixing `#maintenance` → `#part-4--maintenance`).\n- [ ] CI green: verify, actionlint, zizmor, gitleaks, dependency-review, typos, pr-title.\n- [ ] Reviewer sanity check: per-agent rows match `.claude/agents/<name>.md` `tools:` frontmatter and `docs/sink.md` ownership rows.\n- [ ] Reviewer sanity check: workflow `permissions:` table in §GitHub Actions matches the actual YAML files.",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/276/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/276/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25110890875,
    "node_id": "MEE_lADOSNUxQM8AAAABBKBqCc8AAAAF2LnJew",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25110890875",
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
    "created_at": "2026-05-03T18:27:32Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/276",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/276/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/276/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/276/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/276",
      "id": 4372589065,
      "node_id": "PR_kwDOSNUxQM7XztrU",
      "number": 276,
      "title": "docs(rbac): add RBAC reference for workflow rights",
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
      "created_at": "2026-05-03T18:17:19Z",
      "updated_at": "2026-05-03T18:33:54Z",
      "closed_at": "2026-05-03T18:33:52Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/276",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/276",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/276.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/276.patch",
        "merged_at": "2026-05-03T18:33:52Z"
      },
      "body": "## Summary\n\nAdds `docs/rbac.md` — a single reference for the rights the Specorator workflow needs across local git, GitHub (repo, Actions, Pages, Packages, Issues, PRs), branch protection, the Claude Code harness (`.claude/settings.json`), `gh` CLI, the npm registry (GitHub Packages), and operational bots.\n\nThe doc is split into:\n\n- **Part 1 — External rights** — minimum scopes adopters provision per surface, with \"what fails if unset\" notes pulled from the actual `permissions:` blocks in `.github/workflows/*.yml`, `package.json#publishConfig`, and the `.claude/settings.json` baseline.\n- **Part 2 — Internal RBAC matrix** — class table over the v1 track taxonomy ([ADR-0026](docs/adr/0026-freeze-v1-workflow-track-taxonomy.md)) plus a per-agent table sourced from each `.claude/agents/<name>.md` `tools:` frontmatter and `docs/sink.md` ownership rows. Skill-driven cross-cutting writes (record-decision, product-page, quality-assurance, …) listed separately so reviewers can spot scope creep.\n- **Part 3 — Threat model** — scope-too-broad / scope-too-narrow / drift, each mapped to existing enforcement (deny rules, branch protection, fail-closed bot env contract, actionlint, zizmor).\n- **Part 4 — Maintenance** — the trigger files whose change must ride a `docs/rbac.md` update in the same PR; the loosening-a-deny-rule process tied to the constitution amendment process.\n\nCross-links from `docs/branching.md`, `docs/verify-gate.md`, and `docs/security-ci.md` so a reader hitting any of those entry points can find the full rights picture; `docs/sink.md` gets the ownership row so future drift triggers a documented update.\n\nA `scripts/check-rbac.ts` that diffs declared agents and workflow permissions against this doc is deliberately deferred — the brainstorm chose the manual-contract baseline. Revisit if drift becomes a recurring finding (file under `/specorator:update`).\n\nNo code changes, no settings.json changes, no ADR — pure documentation PR.\n\n## Test plan\n\n- [x] `npm run verify` green locally (281 tests pass; link-anchor check passed after fixing `#maintenance` → `#part-4--maintenance`).\n- [ ] CI green: verify, actionlint, zizmor, gitleaks, dependency-review, typos, pr-title.\n- [ ] Reviewer sanity check: per-agent rows match `.claude/agents/<name>.md` `tools:` frontmatter and `docs/sink.md` ownership rows.\n- [ ] Reviewer sanity check: workflow `permissions:` table in §GitHub Actions matches the actual YAML files.",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/276/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/276/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25110864419,
    "node_id": "SE_lADOSNUxQM8AAAABBKBqCc8AAAAF2LliIw",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25110864419",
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
    "created_at": "2026-05-03T18:24:59Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/276",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/276/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/276/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/276/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/276",
      "id": 4372589065,
      "node_id": "PR_kwDOSNUxQM7XztrU",
      "number": 276,
      "title": "docs(rbac): add RBAC reference for workflow rights",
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
      "created_at": "2026-05-03T18:17:19Z",
      "updated_at": "2026-05-03T18:33:54Z",
      "closed_at": "2026-05-03T18:33:52Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/276",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/276",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/276.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/276.patch",
        "merged_at": "2026-05-03T18:33:52Z"
      },
      "body": "## Summary\n\nAdds `docs/rbac.md` — a single reference for the rights the Specorator workflow needs across local git, GitHub (repo, Actions, Pages, Packages, Issues, PRs), branch protection, the Claude Code harness (`.claude/settings.json`), `gh` CLI, the npm registry (GitHub Packages), and operational bots.\n\nThe doc is split into:\n\n- **Part 1 — External rights** — minimum scopes adopters provision per surface, with \"what fails if unset\" notes pulled from the actual `permissions:` blocks in `.github/workflows/*.yml`, `package.json#publishConfig`, and the `.claude/settings.json` baseline.\n- **Part 2 — Internal RBAC matrix** — class table over the v1 track taxonomy ([ADR-0026](docs/adr/0026-freeze-v1-workflow-track-taxonomy.md)) plus a per-agent table sourced from each `.claude/agents/<name>.md` `tools:` frontmatter and `docs/sink.md` ownership rows. Skill-driven cross-cutting writes (record-decision, product-page, quality-assurance, …) listed separately so reviewers can spot scope creep.\n- **Part 3 — Threat model** — scope-too-broad / scope-too-narrow / drift, each mapped to existing enforcement (deny rules, branch protection, fail-closed bot env contract, actionlint, zizmor).\n- **Part 4 — Maintenance** — the trigger files whose change must ride a `docs/rbac.md` update in the same PR; the loosening-a-deny-rule process tied to the constitution amendment process.\n\nCross-links from `docs/branching.md`, `docs/verify-gate.md`, and `docs/security-ci.md` so a reader hitting any of those entry points can find the full rights picture; `docs/sink.md` gets the ownership row so future drift triggers a documented update.\n\nA `scripts/check-rbac.ts` that diffs declared agents and workflow permissions against this doc is deliberately deferred — the brainstorm chose the manual-contract baseline. Revisit if drift becomes a recurring finding (file under `/specorator:update`).\n\nNo code changes, no settings.json changes, no ADR — pure documentation PR.\n\n## Test plan\n\n- [x] `npm run verify` green locally (281 tests pass; link-anchor check passed after fixing `#maintenance` → `#part-4--maintenance`).\n- [ ] CI green: verify, actionlint, zizmor, gitleaks, dependency-review, typos, pr-title.\n- [ ] Reviewer sanity check: per-agent rows match `.claude/agents/<name>.md` `tools:` frontmatter and `docs/sink.md` ownership rows.\n- [ ] Reviewer sanity check: workflow `permissions:` table in §GitHub Actions matches the actual YAML files.",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/276/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/276/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25110864410,
    "node_id": "MEE_lADOSNUxQM8AAAABBKBqCc8AAAAF2LliGg",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25110864410",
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
    "created_at": "2026-05-03T18:24:59Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/276",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/276/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/276/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/276/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/276",
      "id": 4372589065,
      "node_id": "PR_kwDOSNUxQM7XztrU",
      "number": 276,
      "title": "docs(rbac): add RBAC reference for workflow rights",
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
      "created_at": "2026-05-03T18:17:19Z",
      "updated_at": "2026-05-03T18:33:54Z",
      "closed_at": "2026-05-03T18:33:52Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/276",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/276",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/276.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/276.patch",
        "merged_at": "2026-05-03T18:33:52Z"
      },
      "body": "## Summary\n\nAdds `docs/rbac.md` — a single reference for the rights the Specorator workflow needs across local git, GitHub (repo, Actions, Pages, Packages, Issues, PRs), branch protection, the Claude Code harness (`.claude/settings.json`), `gh` CLI, the npm registry (GitHub Packages), and operational bots.\n\nThe doc is split into:\n\n- **Part 1 — External rights** — minimum scopes adopters provision per surface, with \"what fails if unset\" notes pulled from the actual `permissions:` blocks in `.github/workflows/*.yml`, `package.json#publishConfig`, and the `.claude/settings.json` baseline.\n- **Part 2 — Internal RBAC matrix** — class table over the v1 track taxonomy ([ADR-0026](docs/adr/0026-freeze-v1-workflow-track-taxonomy.md)) plus a per-agent table sourced from each `.claude/agents/<name>.md` `tools:` frontmatter and `docs/sink.md` ownership rows. Skill-driven cross-cutting writes (record-decision, product-page, quality-assurance, …) listed separately so reviewers can spot scope creep.\n- **Part 3 — Threat model** — scope-too-broad / scope-too-narrow / drift, each mapped to existing enforcement (deny rules, branch protection, fail-closed bot env contract, actionlint, zizmor).\n- **Part 4 — Maintenance** — the trigger files whose change must ride a `docs/rbac.md` update in the same PR; the loosening-a-deny-rule process tied to the constitution amendment process.\n\nCross-links from `docs/branching.md`, `docs/verify-gate.md`, and `docs/security-ci.md` so a reader hitting any of those entry points can find the full rights picture; `docs/sink.md` gets the ownership row so future drift triggers a documented update.\n\nA `scripts/check-rbac.ts` that diffs declared agents and workflow permissions against this doc is deliberately deferred — the brainstorm chose the manual-contract baseline. Revisit if drift becomes a recurring finding (file under `/specorator:update`).\n\nNo code changes, no settings.json changes, no ADR — pure documentation PR.\n\n## Test plan\n\n- [x] `npm run verify` green locally (281 tests pass; link-anchor check passed after fixing `#maintenance` → `#part-4--maintenance`).\n- [ ] CI green: verify, actionlint, zizmor, gitleaks, dependency-review, typos, pr-title.\n- [ ] Reviewer sanity check: per-agent rows match `.claude/agents/<name>.md` `tools:` frontmatter and `docs/sink.md` ownership rows.\n- [ ] Reviewer sanity check: workflow `permissions:` table in §GitHub Actions matches the actual YAML files.",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/276/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/276/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25110864239,
    "node_id": "REFE_lADOSNUxQM8AAAABBKBqCc8AAAAF2Llhbw",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25110864239",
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
    "commit_id": "c8c654bb52e9aa04ab7bfdc3111708a15bebbe05",
    "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/c8c654bb52e9aa04ab7bfdc3111708a15bebbe05",
    "created_at": "2026-05-03T18:24:58Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/276",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/276/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/276/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/276/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/276",
      "id": 4372589065,
      "node_id": "PR_kwDOSNUxQM7XztrU",
      "number": 276,
      "title": "docs(rbac): add RBAC reference for workflow rights",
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
      "created_at": "2026-05-03T18:17:19Z",
      "updated_at": "2026-05-03T18:33:54Z",
      "closed_at": "2026-05-03T18:33:52Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/276",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/276",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/276.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/276.patch",
        "merged_at": "2026-05-03T18:33:52Z"
      },
      "body": "## Summary\n\nAdds `docs/rbac.md` — a single reference for the rights the Specorator workflow needs across local git, GitHub (repo, Actions, Pages, Packages, Issues, PRs), branch protection, the Claude Code harness (`.claude/settings.json`), `gh` CLI, the npm registry (GitHub Packages), and operational bots.\n\nThe doc is split into:\n\n- **Part 1 — External rights** — minimum scopes adopters provision per surface, with \"what fails if unset\" notes pulled from the actual `permissions:` blocks in `.github/workflows/*.yml`, `package.json#publishConfig`, and the `.claude/settings.json` baseline.\n- **Part 2 — Internal RBAC matrix** — class table over the v1 track taxonomy ([ADR-0026](docs/adr/0026-freeze-v1-workflow-track-taxonomy.md)) plus a per-agent table sourced from each `.claude/agents/<name>.md` `tools:` frontmatter and `docs/sink.md` ownership rows. Skill-driven cross-cutting writes (record-decision, product-page, quality-assurance, …) listed separately so reviewers can spot scope creep.\n- **Part 3 — Threat model** — scope-too-broad / scope-too-narrow / drift, each mapped to existing enforcement (deny rules, branch protection, fail-closed bot env contract, actionlint, zizmor).\n- **Part 4 — Maintenance** — the trigger files whose change must ride a `docs/rbac.md` update in the same PR; the loosening-a-deny-rule process tied to the constitution amendment process.\n\nCross-links from `docs/branching.md`, `docs/verify-gate.md`, and `docs/security-ci.md` so a reader hitting any of those entry points can find the full rights picture; `docs/sink.md` gets the ownership row so future drift triggers a documented update.\n\nA `scripts/check-rbac.ts` that diffs declared agents and workflow permissions against this doc is deliberately deferred — the brainstorm chose the manual-contract baseline. Revisit if drift becomes a recurring finding (file under `/specorator:update`).\n\nNo code changes, no settings.json changes, no ADR — pure documentation PR.\n\n## Test plan\n\n- [x] `npm run verify` green locally (281 tests pass; link-anchor check passed after fixing `#maintenance` → `#part-4--maintenance`).\n- [ ] CI green: verify, actionlint, zizmor, gitleaks, dependency-review, typos, pr-title.\n- [ ] Reviewer sanity check: per-agent rows match `.claude/agents/<name>.md` `tools:` frontmatter and `docs/sink.md` ownership rows.\n- [ ] Reviewer sanity check: workflow `permissions:` table in §GitHub Actions matches the actual YAML files.",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/276/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/276/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  }
]
```

## Reviews

### Review 4216666911

- Author: chatgpt-codex-connector[bot]
- State: COMMENTED
- Commit: 64815b6662ececa65869b3bfd68c1e936bcdd2cc
- Submitted: 2026-05-03T18:21:02Z
- URL: https://github.com/Luis85/agentic-workflow/pull/276#pullrequestreview-4216666911


### 💡 Codex Review

Here are some automated review suggestions for this pull request.

**Reviewed commit:** `64815b6662`
    

<details> <summary>ℹ️ About Codex in GitHub</summary>
<br/>

[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you
- Open a pull request for review
- Mark a draft as ready
- Comment "@codex review".

If Codex has suggestions, it will comment; otherwise it will react with 👍.




Codex can also answer questions or update the PR. Try commenting "@codex address that feedback".
            
</details>

### Review 4216673418

- Author: chatgpt-codex-connector[bot]
- State: COMMENTED
- Commit: c8c654bb52e9aa04ab7bfdc3111708a15bebbe05
- Submitted: 2026-05-03T18:28:24Z
- URL: https://github.com/Luis85/agentic-workflow/pull/276#pullrequestreview-4216673418


### 💡 Codex Review

Here are some automated review suggestions for this pull request.

**Reviewed commit:** `c8c654bb52`
    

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

### Review Comment 3178557139

- Author: chatgpt-codex-connector[bot]
- Path: docs/rbac.md
- Line: 77
- Commit: 64815b6662ececa65869b3bfd68c1e936bcdd2cc
- Created: 2026-05-03T18:21:03Z
- Updated: 2026-05-03T18:21:03Z
- URL: https://github.com/Luis85/agentic-workflow/pull/276#discussion_r3178557139

```diff
@@ -0,0 +1,333 @@
+---
+title: RBAC reference
+folder: docs
+description: Rights the Specorator workflow needs across local, GitHub, and Claude Code surfaces — adopter provisioning guide and internal subagent matrix.
+---
+
+# RBAC reference
+
+Specorator is an agentic workflow. To run autonomously and seamlessly it touches several systems: the local git tree, GitHub (repo, Actions, Pages, Packages, Issues, PRs), an npm registry (GitHub Packages), and the Claude Code harness (`.claude/settings.json`, subagents, hooks). This document collects the **rights the workflow needs** so an adopter can provision them once, and a maintainer can audit subagent scopes against intent.
+
+The doc is **declarative**, not enforcing. Enforcement lives in:
+
+- [`.claude/settings.json`](../.claude/settings.json) — Bash command allow / deny rules for the harness.
+- [`.claude/agents/<name>.md`](../.claude/agents/) — `tools:` frontmatter per subagent.
+- [`.github/workflows/*.yml`](../.github/workflows/) — `permissions:` blocks per workflow.
+- GitHub repo settings — branch protection, environments, repository variables, secrets.
+
+If those disagree with this doc, the enforcement files are the truth and this doc is stale — see [Part 4 — Maintenance](#part-4--maintenance).
+
+## How to use this doc
+
+| Reader | Read |
+|---|---|
+| **Adopter** provisioning a fresh repo | [Part 1 — External rights](#part-1--external-rights). |
+| **Operator / SRE** wiring scheduled bots | [§ Operational bots](#operational-bots), [§ GitHub Actions](#github-actions), [§ Repository secrets and variables](#repository-secrets-and-variables). |
+| **Maintainer** auditing subagent scope | [Part 2 — Internal RBAC matrix](#part-2--internal-rbac-matrix). |
+| **Reviewer** triaging a permission diff | [Part 3 — Threat model](#part-3--threat-model), [Part 4 — Maintenance](#part-4--maintenance). |
+
+## Principles
+
+1. **Least privilege.** Every actor (subagent, workflow, bot, CLI) gets the smallest set of rights that lets it succeed. Broadening a scope is an explicit, reviewable decision.
+2. **Deny over allow on irreversible actions.** Pushes to `main` / `develop`, `--force`, `--no-verify`, hook bypass — denied at the harness layer ([`.claude/settings.json`](../.claude/settings.json)). Branch protection is the second layer.
+3. **One source of truth per surface.** Subagent capability lives in the agent's `tools:` frontmatter; workflow capability lives in `permissions:`. This document cross-references; it does not duplicate.
+4. **Adopters override on consent.** A team may broaden a deny rule, but only with a recorded ADR ([`docs/adr/`](adr/)) so the change is reviewable. The ADR is the receipt; the file change is the implementation.
+
+---
+
+## Part 1 — External rights
+
+What an adopter needs to grant to make Specorator run autonomously. Each subsection lists the **minimum scope**, **where it is consumed**, and **what fails if unset**.
+
+### Local git
+
+The workflow runs in a normal git working tree, with these expectations:
+
+| Capability | Where consumed | What fails if missing |
+|---|---|---|
+| Read working tree | Every read-capable subagent | Almost everything. |
+| Commit (HEAD on a topic branch) | `dev`, `qa`, `release-manager`, conductor skills, ops bots | Stage commits cannot land. |
+| Create / list / remove worktrees under `.worktrees/` | `using-git-worktrees` skill, `review-fix` skill, `project-review` skill | Parallel work / proposal worktrees blocked. |
+| Push to `feat/*`, `fix/*`, `refactor/*`, `chore/*`, `docs/*`, `claude/*`, `portfolio/*`, `release/*` | All topic-branch flows | PRs cannot be opened from local. |
+| **Denied** push to `main` / `develop` | Backstop in [`.claude/settings.json`](../.claude/settings.json); branch protection in GitHub | Direct integration-branch commits — see [`docs/branching.md`](branching.md). |
+| **Denied** `--force`, `--force-with-lease`, `--no-verify`, hook bypass via `core.hooksPath=` / `commit.verbose=` / `HUSKY=` env | [`.claude/settings.json`](../.claude/settings.json) | History rewrites, gate evasion. |
+| **Denied** `git reset --hard origin/main|develop`, `git checkout main|develop`, `git branch -d|-D main|develop` | [`.claude/settings.json`](../.claude/settings.json) | Integration-branch corruption. |
+
+The hook contract assumed by the workflow is documented in [`docs/verify-gate.md`](verify-gate.md). The workflow never installs or modifies global git config (`git config --global`); local config edits are out of scope.
+
+### GitHub repository
+
+Adopters host the work on GitHub. The minimum repository permissions for the autonomous flow:
+
+| Permission | Why | Consumer |
+|---|---|---|
+| `contents: write` | Push topic branches, tag releases, generate Pages artifact | `dev`, `release-manager`, `pages.yml`, `release.yml`, `issue-breakdown-bot` decompose job |
+| `pull-requests: write` | Open / edit / comment on PRs from CLI and bots | `gh pr create` (any agent with `Bash`), `issue-breakdown-bot`, `project-reviewer` |
+| `issues: write` | Open / edit / comment / label issues | `issue-breakdown-bot`, `project-reviewer`, `review-bot`, `docs-review-bot` |
+| `metadata: read` | Inherent for any token | All workflows |
+
+Stage 9 review and Stage 11 retrospective do **not** need write to remote — they read the diff and write spec artifacts in-repo. Their PRs go through the same `feat/*` / `chore/*` push allowlist as code changes.
+
+### Branch protection
+
+| Branch | Rule | Reason |
+|---|---|---|
+| `main`, `develop` | No direct push (server-side denial) | Backstop for [`.claude/settings.json`](../.claude/settings.json); enforces topic-branch + PR flow per [`docs/branching.md`](branching.md). |
+| `main`, `develop` | Required status check: `verify` | Pre-merge gate; see [`docs/verify-gate.md`](verify-gate.md). |
+| `main`, `develop` | Required status check: `actionlint`, `typos`, `pr-title`, `gitleaks`, `dependency-review`, `zizmor` | CI safety net; see [`docs/security-ci.md`](security-ci.md), [`docs/ci-automation.md`](ci-automation.md). |
```

**<sub><sub>![P1 Badge](https://img.shields.io/badge/P1-orange?style=flat)</sub></sub>  Remove dependency-review from unconditional required checks**

This row recommends making `dependency-review` a required status check for `main`/`develop`, but `.github/workflows/dependency-review.yml` only runs on a path-filtered subset of PRs (`package*.json`, workflow/action files). If adopters apply this as written, many PRs will never emit that check and can be blocked waiting on a status that was never scheduled, which breaks the default merge flow.

Useful? React with 👍 / 👎.

### Review Comment 3178566326

- Author: chatgpt-codex-connector[bot]
- Path: docs/rbac.md
- Line: 64
- Commit: c8c654bb52e9aa04ab7bfdc3111708a15bebbe05
- Created: 2026-05-03T18:28:25Z
- Updated: 2026-05-03T18:28:25Z
- URL: https://github.com/Luis85/agentic-workflow/pull/276#discussion_r3178566326

```diff
@@ -0,0 +1,333 @@
+---
+title: RBAC reference
+folder: docs
+description: Rights the Specorator workflow needs across local, GitHub, and Claude Code surfaces — adopter provisioning guide and internal subagent matrix.
+---
+
+# RBAC reference
+
+Specorator is an agentic workflow. To run autonomously and seamlessly it touches several systems: the local git tree, GitHub (repo, Actions, Pages, Packages, Issues, PRs), an npm registry (GitHub Packages), and the Claude Code harness (`.claude/settings.json`, subagents, hooks). This document collects the **rights the workflow needs** so an adopter can provision them once, and a maintainer can audit subagent scopes against intent.
+
+The doc is **declarative**, not enforcing. Enforcement lives in:
+
+- [`.claude/settings.json`](../.claude/settings.json) — Bash command allow / deny rules for the harness.
+- [`.claude/agents/<name>.md`](../.claude/agents/) — `tools:` frontmatter per subagent.
+- [`.github/workflows/*.yml`](../.github/workflows/) — `permissions:` blocks per workflow.
+- GitHub repo settings — branch protection, environments, repository variables, secrets.
+
+If those disagree with this doc, the enforcement files are the truth and this doc is stale — see [Part 4 — Maintenance](#part-4--maintenance).
+
+## How to use this doc
+
+| Reader | Read |
+|---|---|
+| **Adopter** provisioning a fresh repo | [Part 1 — External rights](#part-1--external-rights). |
+| **Operator / SRE** wiring scheduled bots | [§ Operational bots](#operational-bots), [§ GitHub Actions](#github-actions), [§ Repository secrets and variables](#repository-secrets-and-variables). |
+| **Maintainer** auditing subagent scope | [Part 2 — Internal RBAC matrix](#part-2--internal-rbac-matrix). |
+| **Reviewer** triaging a permission diff | [Part 3 — Threat model](#part-3--threat-model), [Part 4 — Maintenance](#part-4--maintenance). |
+
+## Principles
+
+1. **Least privilege.** Every actor (subagent, workflow, bot, CLI) gets the smallest set of rights that lets it succeed. Broadening a scope is an explicit, reviewable decision.
+2. **Deny over allow on irreversible actions.** Pushes to `main` / `develop`, `--force`, `--no-verify`, hook bypass — denied at the harness layer ([`.claude/settings.json`](../.claude/settings.json)). Branch protection is the second layer.
+3. **One source of truth per surface.** Subagent capability lives in the agent's `tools:` frontmatter; workflow capability lives in `permissions:`. This document cross-references; it does not duplicate.
+4. **Adopters override on consent.** A team may broaden a deny rule, but only with a recorded ADR ([`docs/adr/`](adr/)) so the change is reviewable. The ADR is the receipt; the file change is the implementation.
+
+---
+
+## Part 1 — External rights
+
+What an adopter needs to grant to make Specorator run autonomously. Each subsection lists the **minimum scope**, **where it is consumed**, and **what fails if unset**.
+
+### Local git
+
+The workflow runs in a normal git working tree, with these expectations:
+
+| Capability | Where consumed | What fails if missing |
+|---|---|---|
+| Read working tree | Every read-capable subagent | Almost everything. |
+| Commit (HEAD on a topic branch) | `dev`, `qa`, `release-manager`, conductor skills, ops bots | Stage commits cannot land. |
+| Create / list / remove worktrees under `.worktrees/` | `using-git-worktrees` skill, `review-fix` skill, `project-review` skill | Parallel work / proposal worktrees blocked. |
+| Push to `feat/*`, `fix/*`, `refactor/*`, `chore/*`, `docs/*`, `claude/*`, `portfolio/*`, `release/*` | All topic-branch flows | PRs cannot be opened from local. |
+| **Denied** push to `main` / `develop` | Backstop in [`.claude/settings.json`](../.claude/settings.json); branch protection in GitHub | Direct integration-branch commits — see [`docs/branching.md`](branching.md). |
+| **Denied** `--force`, `--force-with-lease`, `--no-verify`, hook bypass via `core.hooksPath=` / `commit.verbose=` / `HUSKY=` env | [`.claude/settings.json`](../.claude/settings.json) | History rewrites, gate evasion. |
+| **Denied** `git reset --hard origin/main|develop`, `git checkout main|develop`, `git branch -d|-D main|develop` | [`.claude/settings.json`](../.claude/settings.json) | Integration-branch corruption. |
+
+The hook contract assumed by the workflow is documented in [`docs/verify-gate.md`](verify-gate.md). The workflow never installs or modifies global git config (`git config --global`); local config edits are out of scope.
+
+### GitHub repository
+
+Adopters host the work on GitHub. The minimum repository permissions for the autonomous flow:
+
+| Permission | Why | Consumer |
+|---|---|---|
+| `contents: write` | Push topic branches, tag releases, generate Pages artifact | `dev`, `release-manager`, `pages.yml`, `release.yml`, `issue-breakdown-bot` decompose job |
```

**<sub><sub>![P1 Badge](https://img.shields.io/badge/P1-orange?style=flat)</sub></sub>  Add packages:write to minimum GitHub rights table**

The “GitHub repository” minimum-permissions table omits `packages: write`, but `release.yml` publishes to GitHub Packages and explicitly requests that scope. If adopters provision tokens from this table as-is (especially fine-grained/least-privilege tokens), the release path will fail at the package publish step, so the document currently understates required rights for a supported workflow.

Useful? React with 👍 / 👎.

### Review Comment 3178566329

- Author: chatgpt-codex-connector[bot]
- Path: docs/rbac.md
- Line: 200
- Commit: c8c654bb52e9aa04ab7bfdc3111708a15bebbe05
- Created: 2026-05-03T18:28:25Z
- Updated: 2026-05-03T18:28:25Z
- URL: https://github.com/Luis85/agentic-workflow/pull/276#discussion_r3178566329

```diff
@@ -0,0 +1,333 @@
+---
+title: RBAC reference
+folder: docs
+description: Rights the Specorator workflow needs across local, GitHub, and Claude Code surfaces — adopter provisioning guide and internal subagent matrix.
+---
+
+# RBAC reference
+
+Specorator is an agentic workflow. To run autonomously and seamlessly it touches several systems: the local git tree, GitHub (repo, Actions, Pages, Packages, Issues, PRs), an npm registry (GitHub Packages), and the Claude Code harness (`.claude/settings.json`, subagents, hooks). This document collects the **rights the workflow needs** so an adopter can provision them once, and a maintainer can audit subagent scopes against intent.
+
+The doc is **declarative**, not enforcing. Enforcement lives in:
+
+- [`.claude/settings.json`](../.claude/settings.json) — Bash command allow / deny rules for the harness.
+- [`.claude/agents/<name>.md`](../.claude/agents/) — `tools:` frontmatter per subagent.
+- [`.github/workflows/*.yml`](../.github/workflows/) — `permissions:` blocks per workflow.
+- GitHub repo settings — branch protection, environments, repository variables, secrets.
+
+If those disagree with this doc, the enforcement files are the truth and this doc is stale — see [Part 4 — Maintenance](#part-4--maintenance).
+
+## How to use this doc
+
+| Reader | Read |
+|---|---|
+| **Adopter** provisioning a fresh repo | [Part 1 — External rights](#part-1--external-rights). |
+| **Operator / SRE** wiring scheduled bots | [§ Operational bots](#operational-bots), [§ GitHub Actions](#github-actions), [§ Repository secrets and variables](#repository-secrets-and-variables). |
+| **Maintainer** auditing subagent scope | [Part 2 — Internal RBAC matrix](#part-2--internal-rbac-matrix). |
+| **Reviewer** triaging a permission diff | [Part 3 — Threat model](#part-3--threat-model), [Part 4 — Maintenance](#part-4--maintenance). |
+
+## Principles
+
+1. **Least privilege.** Every actor (subagent, workflow, bot, CLI) gets the smallest set of rights that lets it succeed. Broadening a scope is an explicit, reviewable decision.
+2. **Deny over allow on irreversible actions.** Pushes to `main` / `develop`, `--force`, `--no-verify`, hook bypass — denied at the harness layer ([`.claude/settings.json`](../.claude/settings.json)). Branch protection is the second layer.
+3. **One source of truth per surface.** Subagent capability lives in the agent's `tools:` frontmatter; workflow capability lives in `permissions:`. This document cross-references; it does not duplicate.
+4. **Adopters override on consent.** A team may broaden a deny rule, but only with a recorded ADR ([`docs/adr/`](adr/)) so the change is reviewable. The ADR is the receipt; the file change is the implementation.
+
+---
+
+## Part 1 — External rights
+
+What an adopter needs to grant to make Specorator run autonomously. Each subsection lists the **minimum scope**, **where it is consumed**, and **what fails if unset**.
+
+### Local git
+
+The workflow runs in a normal git working tree, with these expectations:
+
+| Capability | Where consumed | What fails if missing |
+|---|---|---|
+| Read working tree | Every read-capable subagent | Almost everything. |
+| Commit (HEAD on a topic branch) | `dev`, `qa`, `release-manager`, conductor skills, ops bots | Stage commits cannot land. |
+| Create / list / remove worktrees under `.worktrees/` | `using-git-worktrees` skill, `review-fix` skill, `project-review` skill | Parallel work / proposal worktrees blocked. |
+| Push to `feat/*`, `fix/*`, `refactor/*`, `chore/*`, `docs/*`, `claude/*`, `portfolio/*`, `release/*` | All topic-branch flows | PRs cannot be opened from local. |
+| **Denied** push to `main` / `develop` | Backstop in [`.claude/settings.json`](../.claude/settings.json); branch protection in GitHub | Direct integration-branch commits — see [`docs/branching.md`](branching.md). |
+| **Denied** `--force`, `--force-with-lease`, `--no-verify`, hook bypass via `core.hooksPath=` / `commit.verbose=` / `HUSKY=` env | [`.claude/settings.json`](../.claude/settings.json) | History rewrites, gate evasion. |
+| **Denied** `git reset --hard origin/main|develop`, `git checkout main|develop`, `git branch -d|-D main|develop` | [`.claude/settings.json`](../.claude/settings.json) | Integration-branch corruption. |
+
+The hook contract assumed by the workflow is documented in [`docs/verify-gate.md`](verify-gate.md). The workflow never installs or modifies global git config (`git config --global`); local config edits are out of scope.
+
+### GitHub repository
+
+Adopters host the work on GitHub. The minimum repository permissions for the autonomous flow:
+
+| Permission | Why | Consumer |
+|---|---|---|
+| `contents: write` | Push topic branches, tag releases, generate Pages artifact | `dev`, `release-manager`, `pages.yml`, `release.yml`, `issue-breakdown-bot` decompose job |
+| `pull-requests: write` | Open / edit / comment on PRs from CLI and bots | `gh pr create` (any agent with `Bash`), `issue-breakdown-bot`, `project-reviewer` |
+| `issues: write` | Open / edit / comment / label issues | `issue-breakdown-bot`, `project-reviewer`, `review-bot`, `docs-review-bot` |
+| `metadata: read` | Inherent for any token | All workflows |
+
+Stage 9 review and Stage 11 retrospective do **not** need write to remote — they read the diff and write spec artifacts in-repo. Their PRs go through the same `feat/*` / `chore/*` push allowlist as code changes.
+
+### Branch protection
+
+| Branch | Rule | Reason |
+|---|---|---|
+| `main`, `develop` | No direct push (server-side denial) | Backstop for [`.claude/settings.json`](../.claude/settings.json); enforces topic-branch + PR flow per [`docs/branching.md`](branching.md). |
+| `main`, `develop` | Required status check: `verify`, `gitleaks`, `typos`, `pr-title` | Unconditional checks — run on every PR, safe to mark required. See [`docs/verify-gate.md`](verify-gate.md), [`docs/security-ci.md`](security-ci.md), [`docs/ci-automation.md`](ci-automation.md). |
+| `main`, `develop` | Optional / conditional checks: `actionlint`, `zizmor`, `dependency-review` | Path-filtered (only run on PRs touching `.github/workflows/**`, `.github/actions/**`, or `package*.json` / `npm-shrinkwrap.json`). **Do not mark required** — a doc-only PR will wait forever on a check that was never scheduled. Rely on the workflow's own pass/fail surface when it does run. |
+| `main` | Required PR review (≥ 1 human or trusted reviewer) | Human gate on releases / template changes. |
+| `main`, `develop` | Disallow force-pushes, disallow deletions | Matches [`.claude/settings.json`](../.claude/settings.json) deny rules. |
+
+Branch protection is enforced on the GitHub side and is **independent** of the harness deny rules. Both layers are required for autonomous operation; one without the other lets the bot bypass via the other path.
+
+### GitHub Actions
+
+Workflows declare least-privilege `permissions:` blocks. Current state (cross-reference for adopters tightening their own copies):
+
+| Workflow | Trigger | Top-level permissions | Notes |
+|---|---|---|---|
+| [`verify.yml`](../.github/workflows/verify.yml) | PR + push | `contents: read` | Composite gate. |
+| [`actionlint.yml`](../.github/workflows/actionlint.yml) | PR + push | `contents: read` | Workflow YAML lint. |
+| [`zizmor.yml`](../.github/workflows/zizmor.yml) | PR + push | top-level `{}`; job `contents: read` + `security-events: write` | Uploads SARIF to code scanning. |
+| [`gitleaks.yml`](../.github/workflows/gitleaks.yml) | PR + push | `contents: read` | Secret scan. |
+| [`dependency-review.yml`](../.github/workflows/dependency-review.yml) | PR | `contents: read` | Dependency diff. |
+| [`typos.yml`](../.github/workflows/typos.yml) | PR + push | `contents: read` | Spell check. |
+| [`pr-title.yml`](../.github/workflows/pr-title.yml) | PR | `pull-requests: read` | Conventional Commits title. |
+| [`pages.yml`](../.github/workflows/pages.yml) | push to `main`, manual | top-level `{}`; deploy job `contents: read` + `pages: write` + `id-token: write` | OIDC for Pages deployment. |
+| [`release.yml`](../.github/workflows/release.yml) | manual `workflow_dispatch` | `contents: write` + `packages: write` | GitHub Release + npm publish; pinned by `RELEASE_READINESS_WORKFLOW_PERMISSIONS` in `scripts/lib/release-readiness.ts` (T-V05-007). |
+| [`issue-breakdown-bot.yml`](../.github/workflows/issue-breakdown-bot.yml) | issue label `breakdown-me` | top-level `contents: read`; placeholder job `issues: write`; decompose job `contents: write` + `issues: write` + `pull-requests: write` | Decompose job gated by `vars.ISSUE_BREAKDOWN_BOT_ENABLED == 'true'`. |
+
+The release workflow's permission shape is **self-validated** at runtime by `npm run check:release-readiness` against the constant in `scripts/lib/release-readiness.ts`. Adopters changing the release flow must update both.
+
+### GitHub Pages
+
+| Setting | Required value | Why |
+|---|---|---|
+| Source | `GitHub Actions` (deploy via `pages.yml`) | Avoids `gh-pages` branch and the historical force-push risk. |
+| Build | OIDC-authenticated upload + deploy | `id-token: write` on the deploy job; no PAT. |
+| Custom domain | Optional | Set the `CNAME` file under `sites/` if used. |
+
+The product page lives at [`sites/index.html`](../sites/index.html); see [`docs/sink.md`](sink.md) ownership row.
+
+### GitHub Packages (npm registry)
+
+The repo publishes the `@luis85/agentic-workflow` package to GitHub Packages.
+
+| Capability | Scope | Where consumed | What fails if missing |
+|---|---|---|---|
+| Publish to `@luis85` scope on `npm.pkg.github.com` | `packages: write` (provided by `GITHUB_TOKEN` in `release.yml`) | `release.yml` step "Publish to GitHub Packages" | Release succeeds without npm artifact — adopters cannot `npm install @luis85/agentic-workflow`. |
+| Read (`npm install`, `npm view`) | `packages: read` (public packages on a public repo: anonymous works) | Idempotency check in `release.yml`, downstream consumers | Idempotent rerun cannot detect already-published version → `EPUBLISHCONFLICT`. |
+| `actions/setup-node` writes `~/.npmrc` with `registry-url: https://npm.pkg.github.com` and `scope: '@luis85'` | n/a | `release.yml` Setup Node step | `npm publish` cannot authenticate. |
+
+GitHub Packages does not currently support OIDC trusted publishing for npm — the documented credential is `NODE_AUTH_TOKEN: ${{ secrets.GITHUB_TOKEN }}`. The `zizmor` `use-trusted-publishing` audit is suppressed at the step boundary in `release.yml`. Revisit when GitHub Packages adds OIDC.
+
+Adopters under a different scope must update `package.json#publishConfig`, the `EXPECTED_PACKAGE_NAME` constant in `scripts/lib/release-readiness.ts`, and the registry configuration in `release.yml`. The naming contract is locked by [ADR-0024](adr/0024-lock-specorator-agentic-workflow-naming-contract.md).
+
+### Repository secrets and variables
+
+Default Specorator surfaces require **no custom secrets**. Tokens used are `secrets.GITHUB_TOKEN`, which GitHub mints per run. Adopters wiring optional bots add:
+
+| Name | Type | Used by | Notes |
+|---|---|---|---|
+| `ANTHROPIC_API_KEY` | secret | `issue-breakdown-bot.yml` decompose job, any locally wired Claude Code action | Only required when `ISSUE_BREAKDOWN_BOT_ENABLED=true`. |
+| `ISSUE_BREAKDOWN_BOT_ENABLED` | repository variable | `issue-breakdown-bot.yml` job-level `if:` | Boolean gate; default off ships the placeholder job only. |
+| `RELEASE_CI_STATUS`, `RELEASE_VALIDATION_STATUS`, `RELEASE_QUALITY_WAIVER` | repository variables | `release.yml` Layer 1 readiness | Adopter-controlled release-readiness signals; see [`docs/release-readiness-guide.md`](release-readiness-guide.md). |
+| `GH_TOKEN` (per-bot env) | secret or repo-level | Operational bots when run outside Actions | See [§ Operational bots](#operational-bots) for the auth contract. |
+| `ROUTINE_GH_LOGIN` | repo variable or per-bot env | Every operational bot | Trust boundary for "is this comment / PR mine"; fail-closed when unset. |
+| `TRUSTED_DEP_BOT_LOGINS` | secret or repo variable | `dep-triage-bot` | Comma-separated allowlist; fail-closed when unset. |
+
+The kit does not manage access control on `sales/` artifacts. Teams handling commercially sensitive deal data apply their own access controls — see [`docs/sink.md`](sink.md) Sales Cycle sub-tree note.
+
+### Claude Code harness
+
+The harness reads [`.claude/settings.json`](../.claude/settings.json) for Bash command permissions and `SessionStart` hooks. The shipped baseline:
+
+- **Allow**: read-only git (`status`, `diff`, `log`, `show`, `branch`, `switch`, `fetch`, `pull --ff-only`); mutating git on the working tree (`add`, `restore`, `commit`, `merge origin/develop|main`); worktree management; `push -u origin <topic-branch>` for the documented prefix list.
+- **Deny**: push to `main` / `develop`, `--force`, `--force-with-lease`, `--no-verify`, hook bypass, `reset --hard origin/main|develop`, `checkout main|develop`, `branch -d|-D main|develop`, broad `rm -rf` on protected paths (`.git`, `docs`, `.claude`, `memory`, `templates`, `specs`, `agents`, `src`, `~`, `$HOME`, `/`).
+
+Adopters tighten or extend by adding entries to the same file. **Loosening any deny rule requires a recorded ADR** — these denies are the irreversibility boundary per [Article IX of the constitution](../memory/constitution.md#article-ix--reversibility).
+
+The session-start hook runs `test -f .claude/memory/MEMORY.md && echo "..."` — read-only and benign. Hooks that mutate state must be opt-in per project.
+
+### `gh` CLI auth
+
+Adopters wiring the autonomous flow locally authenticate `gh` CLI with the same minimum scopes as the GitHub Actions token:
+
+| Scope | Why |
+|---|---|
+| `repo` (or fine-grained: `Contents: write`, `Pull requests: write`, `Issues: write`) | `gh pr create`, `gh issue create / edit / comment`, `gh release create`, `gh release upload`. |
+| `read:packages` (or `write:packages` for local publishing tests) | Optional; only needed if running `release.yml` steps locally for dry-run validation. |
+| `workflow` | Optional; only needed if a flow updates `.github/workflows/*` from CLI. |
+
+The `release.yml` workflow uses the runner-minted `GITHUB_TOKEN`, not a personal access token. Local releases run by an operator on a developer machine are out of band and require the operator's own `gh auth login` with the relevant scopes.
+
+### Operational bots
+
+Each bot in [`agents/operational/`](../agents/operational/) declares its needs in its `PROMPT.md`. Common contract — fail-closed on missing creds:
+
+| Variable | Used by | Behaviour when unset |
+|---|---|---|
+| `GH_TOKEN` (or `GITHUB_TOKEN`) | Every bot that posts to GitHub | Exit non-zero with setup-error message; never silently skip writes. |
+| `ROUTINE_GH_LOGIN` | Every bot | Exit non-zero — trust boundary for "is this PR / comment mine" must never default to "any author". |
+| `TRUSTED_DEP_BOT_LOGINS` | `dep-triage-bot` only | Exit non-zero with "process zero PRs" — body-shape match alone is spoofable. |
+| `DRY_RUN=1` | All bots | Zero side effects (contract for testing the prompt). |
+
+The token's GitHub scopes per bot:
+
+| Bot | Token scopes | What it writes |
+|---|---|---|
+| `review-bot` | `issues: write`, `contents: read` | Adversarial review issue (read-only on code). |
+| `docs-review-bot` | `issues: write`, `contents: read` | Drift-finding issue. |
+| `plan-recon-bot` | `contents: write` (push branch), `pull-requests: write` | PR moving completed plans to archive. |
+| `dep-triage-bot` | `contents: write`, `pull-requests: write`, `issues: write` | Auto-merge safe bumps; comment on risky ones. |
+| `actions-bump-bot` | `contents: write`, `pull-requests: write` | PR bumping pinned `uses:` SHAs. |
+| `issue-breakdown-bot` | `contents: write`, `pull-requests: write`, `issues: write` | Draft slice PRs + housekeeping PR + issue body edit. |
+
+Bots never push to `main` / `develop` — branch protection is the backstop.
+
+---
+
+## Part 2 — Internal RBAC matrix
+
+For maintainers auditing whether subagent scope matches intent. Two levels: the class table at the top is for quick scan; the per-agent table below is the audit detail. Both are **derived from** [`.claude/agents/<name>.md`](../.claude/agents/) `tools:` frontmatter and [`docs/sink.md`](sink.md) ownership rows. **Those files are the ground truth**; this matrix declares intent and provides cross-reference.
+
+### Class overview
+
+Track / class taxonomy frozen by [ADR-0026](adr/0026-freeze-v1-workflow-track-taxonomy.md).
+
+| Class | Reads (under repo root) | Writes | External calls | Agents |
+|---|---|---|---|---|
+| **Lifecycle** (Stage 1–11) | `specs/<slug>/`, `docs/`, `memory/`, `templates/` | `specs/<slug>/` per stage | `dev` / `qa` / `release-manager` may run Bash; `release-manager` may invoke `gh` | `analyst`, `pm`, `ux-designer`, `ui-designer`, `architect`, `planner`, `dev`, `qa`, `reviewer`, `release-manager`, `sre`, `retrospective`, `orchestrator` |
```

**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Correct lifecycle Bash-capability summary in class matrix**

The lifecycle class overview says only `dev`, `qa`, and `release-manager` may run Bash, but the per-agent definitions in this same doc (and the agent frontmatter) also grant Bash to `reviewer`, `sre`, and `retrospective`. This inconsistency weakens the “quick scan” RBAC audit path and can cause reviewers to miss real shell-capable roles when evaluating privilege changes.

Useful? React with 👍 / 👎.

## Raw API Payload

<details>
<summary>JSON snapshot</summary>

```json
{
  "type": "pull_request",
  "item": {
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/276",
    "id": 3620657876,
    "node_id": "PR_kwDOSNUxQM7XztrU",
    "html_url": "https://github.com/Luis85/agentic-workflow/pull/276",
    "diff_url": "https://github.com/Luis85/agentic-workflow/pull/276.diff",
    "patch_url": "https://github.com/Luis85/agentic-workflow/pull/276.patch",
    "issue_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/276",
    "number": 276,
    "state": "closed",
    "locked": false,
    "title": "docs(rbac): add RBAC reference for workflow rights",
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
    "body": "## Summary\n\nAdds `docs/rbac.md` — a single reference for the rights the Specorator workflow needs across local git, GitHub (repo, Actions, Pages, Packages, Issues, PRs), branch protection, the Claude Code harness (`.claude/settings.json`), `gh` CLI, the npm registry (GitHub Packages), and operational bots.\n\nThe doc is split into:\n\n- **Part 1 — External rights** — minimum scopes adopters provision per surface, with \"what fails if unset\" notes pulled from the actual `permissions:` blocks in `.github/workflows/*.yml`, `package.json#publishConfig`, and the `.claude/settings.json` baseline.\n- **Part 2 — Internal RBAC matrix** — class table over the v1 track taxonomy ([ADR-0026](docs/adr/0026-freeze-v1-workflow-track-taxonomy.md)) plus a per-agent table sourced from each `.claude/agents/<name>.md` `tools:` frontmatter and `docs/sink.md` ownership rows. Skill-driven cross-cutting writes (record-decision, product-page, quality-assurance, …) listed separately so reviewers can spot scope creep.\n- **Part 3 — Threat model** — scope-too-broad / scope-too-narrow / drift, each mapped to existing enforcement (deny rules, branch protection, fail-closed bot env contract, actionlint, zizmor).\n- **Part 4 — Maintenance** — the trigger files whose change must ride a `docs/rbac.md` update in the same PR; the loosening-a-deny-rule process tied to the constitution amendment process.\n\nCross-links from `docs/branching.md`, `docs/verify-gate.md`, and `docs/security-ci.md` so a reader hitting any of those entry points can find the full rights picture; `docs/sink.md` gets the ownership row so future drift triggers a documented update.\n\nA `scripts/check-rbac.ts` that diffs declared agents and workflow permissions against this doc is deliberately deferred — the brainstorm chose the manual-contract baseline. Revisit if drift becomes a recurring finding (file under `/specorator:update`).\n\nNo code changes, no settings.json changes, no ADR — pure documentation PR.\n\n## Test plan\n\n- [x] `npm run verify` green locally (281 tests pass; link-anchor check passed after fixing `#maintenance` → `#part-4--maintenance`).\n- [ ] CI green: verify, actionlint, zizmor, gitleaks, dependency-review, typos, pr-title.\n- [ ] Reviewer sanity check: per-agent rows match `.claude/agents/<name>.md` `tools:` frontmatter and `docs/sink.md` ownership rows.\n- [ ] Reviewer sanity check: workflow `permissions:` table in §GitHub Actions matches the actual YAML files.",
    "created_at": "2026-05-03T18:17:19Z",
    "updated_at": "2026-05-03T18:33:54Z",
    "closed_at": "2026-05-03T18:33:52Z",
    "merged_at": "2026-05-03T18:33:52Z",
    "merge_commit_sha": "7046dc13de58fa42c4c9f78d4bbf06429c09f972",
    "assignees": [],
    "requested_reviewers": [],
    "requested_teams": [],
    "labels": [],
    "milestone": null,
    "draft": false,
    "commits_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/276/commits",
    "review_comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/276/comments",
    "review_comment_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments{/number}",
    "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/276/comments",
    "statuses_url": "https://api.github.com/repos/Luis85/agentic-workflow/statuses/c8c654bb52e9aa04ab7bfdc3111708a15bebbe05",
    "head": {
      "label": "Luis85:docs/rbac",
      "ref": "docs/rbac",
      "sha": "c8c654bb52e9aa04ab7bfdc3111708a15bebbe05",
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
      "sha": "83b37cde672f69f2fb891d45e221ef2cd04a122d",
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
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/276"
      },
      "html": {
        "href": "https://github.com/Luis85/agentic-workflow/pull/276"
      },
      "issue": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/issues/276"
      },
      "comments": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/issues/276/comments"
      },
      "review_comments": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/276/comments"
      },
      "review_comment": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments{/number}"
      },
      "commits": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/276/commits"
      },
      "statuses": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/statuses/c8c654bb52e9aa04ab7bfdc3111708a15bebbe05"
      }
    },
    "author_association": "OWNER",
    "auto_merge": null,
    "assignee": null,
    "active_lock_reason": null,
    "commits": 2,
    "changed_files": 5,
    "additions": 339,
    "deletions": 1
  },
  "comments": [
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/comments/4366854327",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/276#issuecomment-4366854327",
      "issue_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/276",
      "id": 4366854327,
      "node_id": "IC_kwDOSNUxQM8AAAABBEjotw",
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
      "created_at": "2026-05-03T18:24:58Z",
      "updated_at": "2026-05-03T18:24:58Z",
      "body": "@codex review",
      "author_association": "OWNER",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/comments/4366854327/reactions",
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
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/comments/4366859481",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/276#issuecomment-4366859481",
      "issue_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/276",
      "id": 4366859481,
      "node_id": "IC_kwDOSNUxQM8AAAABBEj82Q",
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
      "created_at": "2026-05-03T18:27:30Z",
      "updated_at": "2026-05-03T18:27:30Z",
      "body": "Codex Review: Didn't find any major issues. Keep it up!\n\n<details> <summary>ℹ️ About Codex in GitHub</summary>\n<br/>\n\n[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you\n- Open a pull request for review\n- Mark a draft as ready\n- Comment \"@codex review\".\n\nIf Codex has suggestions, it will comment; otherwise it will react with 👍.\n\n\n\n\nCodex can also answer questions or update the PR. Try commenting \"@codex address that feedback\".\n            \n</details>",
      "author_association": "NONE",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/comments/4366859481/reactions",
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
      "id": 25111089109,
      "node_id": "REFE_lADOSNUxQM8AAAABBKBqCc8AAAAF2LzP1Q",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25111089109",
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
      "commit_id": "25ccfd825f2945a7a05059be79c0aaf5b1352b50",
      "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/25ccfd825f2945a7a05059be79c0aaf5b1352b50",
      "created_at": "2026-05-03T18:46:06Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/276",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/276/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/276/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/276/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/276",
        "id": 4372589065,
        "node_id": "PR_kwDOSNUxQM7XztrU",
        "number": 276,
        "title": "docs(rbac): add RBAC reference for workflow rights",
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
        "created_at": "2026-05-03T18:17:19Z",
        "updated_at": "2026-05-03T18:33:54Z",
        "closed_at": "2026-05-03T18:33:52Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/276",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/276",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/276.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/276.patch",
          "merged_at": "2026-05-03T18:33:52Z"
        },
        "body": "## Summary\n\nAdds `docs/rbac.md` — a single reference for the rights the Specorator workflow needs across local git, GitHub (repo, Actions, Pages, Packages, Issues, PRs), branch protection, the Claude Code harness (`.claude/settings.json`), `gh` CLI, the npm registry (GitHub Packages), and operational bots.\n\nThe doc is split into:\n\n- **Part 1 — External rights** — minimum scopes adopters provision per surface, with \"what fails if unset\" notes pulled from the actual `permissions:` blocks in `.github/workflows/*.yml`, `package.json#publishConfig`, and the `.claude/settings.json` baseline.\n- **Part 2 — Internal RBAC matrix** — class table over the v1 track taxonomy ([ADR-0026](docs/adr/0026-freeze-v1-workflow-track-taxonomy.md)) plus a per-agent table sourced from each `.claude/agents/<name>.md` `tools:` frontmatter and `docs/sink.md` ownership rows. Skill-driven cross-cutting writes (record-decision, product-page, quality-assurance, …) listed separately so reviewers can spot scope creep.\n- **Part 3 — Threat model** — scope-too-broad / scope-too-narrow / drift, each mapped to existing enforcement (deny rules, branch protection, fail-closed bot env contract, actionlint, zizmor).\n- **Part 4 — Maintenance** — the trigger files whose change must ride a `docs/rbac.md` update in the same PR; the loosening-a-deny-rule process tied to the constitution amendment process.\n\nCross-links from `docs/branching.md`, `docs/verify-gate.md`, and `docs/security-ci.md` so a reader hitting any of those entry points can find the full rights picture; `docs/sink.md` gets the ownership row so future drift triggers a documented update.\n\nA `scripts/check-rbac.ts` that diffs declared agents and workflow permissions against this doc is deliberately deferred — the brainstorm chose the manual-contract baseline. Revisit if drift becomes a recurring finding (file under `/specorator:update`).\n\nNo code changes, no settings.json changes, no ADR — pure documentation PR.\n\n## Test plan\n\n- [x] `npm run verify` green locally (281 tests pass; link-anchor check passed after fixing `#maintenance` → `#part-4--maintenance`).\n- [ ] CI green: verify, actionlint, zizmor, gitleaks, dependency-review, typos, pr-title.\n- [ ] Reviewer sanity check: per-agent rows match `.claude/agents/<name>.md` `tools:` frontmatter and `docs/sink.md` ownership rows.\n- [ ] Reviewer sanity check: workflow `permissions:` table in §GitHub Actions matches the actual YAML files.",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/276/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/276/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25110955868,
      "node_id": "HRDE_lADOSNUxQM8AAAABBKBqCc8AAAAF2LrHXA",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25110955868",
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
      "created_at": "2026-05-03T18:33:54Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/276",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/276/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/276/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/276/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/276",
        "id": 4372589065,
        "node_id": "PR_kwDOSNUxQM7XztrU",
        "number": 276,
        "title": "docs(rbac): add RBAC reference for workflow rights",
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
        "created_at": "2026-05-03T18:17:19Z",
        "updated_at": "2026-05-03T18:33:54Z",
        "closed_at": "2026-05-03T18:33:52Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/276",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/276",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/276.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/276.patch",
          "merged_at": "2026-05-03T18:33:52Z"
        },
        "body": "## Summary\n\nAdds `docs/rbac.md` — a single reference for the rights the Specorator workflow needs across local git, GitHub (repo, Actions, Pages, Packages, Issues, PRs), branch protection, the Claude Code harness (`.claude/settings.json`), `gh` CLI, the npm registry (GitHub Packages), and operational bots.\n\nThe doc is split into:\n\n- **Part 1 — External rights** — minimum scopes adopters provision per surface, with \"what fails if unset\" notes pulled from the actual `permissions:` blocks in `.github/workflows/*.yml`, `package.json#publishConfig`, and the `.claude/settings.json` baseline.\n- **Part 2 — Internal RBAC matrix** — class table over the v1 track taxonomy ([ADR-0026](docs/adr/0026-freeze-v1-workflow-track-taxonomy.md)) plus a per-agent table sourced from each `.claude/agents/<name>.md` `tools:` frontmatter and `docs/sink.md` ownership rows. Skill-driven cross-cutting writes (record-decision, product-page, quality-assurance, …) listed separately so reviewers can spot scope creep.\n- **Part 3 — Threat model** — scope-too-broad / scope-too-narrow / drift, each mapped to existing enforcement (deny rules, branch protection, fail-closed bot env contract, actionlint, zizmor).\n- **Part 4 — Maintenance** — the trigger files whose change must ride a `docs/rbac.md` update in the same PR; the loosening-a-deny-rule process tied to the constitution amendment process.\n\nCross-links from `docs/branching.md`, `docs/verify-gate.md`, and `docs/security-ci.md` so a reader hitting any of those entry points can find the full rights picture; `docs/sink.md` gets the ownership row so future drift triggers a documented update.\n\nA `scripts/check-rbac.ts` that diffs declared agents and workflow permissions against this doc is deliberately deferred — the brainstorm chose the manual-contract baseline. Revisit if drift becomes a recurring finding (file under `/specorator:update`).\n\nNo code changes, no settings.json changes, no ADR — pure documentation PR.\n\n## Test plan\n\n- [x] `npm run verify` green locally (281 tests pass; link-anchor check passed after fixing `#maintenance` → `#part-4--maintenance`).\n- [ ] CI green: verify, actionlint, zizmor, gitleaks, dependency-review, typos, pr-title.\n- [ ] Reviewer sanity check: per-agent rows match `.claude/agents/<name>.md` `tools:` frontmatter and `docs/sink.md` ownership rows.\n- [ ] Reviewer sanity check: workflow `permissions:` table in §GitHub Actions matches the actual YAML files.",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/276/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/276/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25110955492,
      "node_id": "CE_lADOSNUxQM8AAAABBKBqCc8AAAAF2LrF5A",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25110955492",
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
      "created_at": "2026-05-03T18:33:52Z",
      "state_reason": null,
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/276",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/276/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/276/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/276/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/276",
        "id": 4372589065,
        "node_id": "PR_kwDOSNUxQM7XztrU",
        "number": 276,
        "title": "docs(rbac): add RBAC reference for workflow rights",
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
        "created_at": "2026-05-03T18:17:19Z",
        "updated_at": "2026-05-03T18:33:54Z",
        "closed_at": "2026-05-03T18:33:52Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/276",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/276",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/276.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/276.patch",
          "merged_at": "2026-05-03T18:33:52Z"
        },
        "body": "## Summary\n\nAdds `docs/rbac.md` — a single reference for the rights the Specorator workflow needs across local git, GitHub (repo, Actions, Pages, Packages, Issues, PRs), branch protection, the Claude Code harness (`.claude/settings.json`), `gh` CLI, the npm registry (GitHub Packages), and operational bots.\n\nThe doc is split into:\n\n- **Part 1 — External rights** — minimum scopes adopters provision per surface, with \"what fails if unset\" notes pulled from the actual `permissions:` blocks in `.github/workflows/*.yml`, `package.json#publishConfig`, and the `.claude/settings.json` baseline.\n- **Part 2 — Internal RBAC matrix** — class table over the v1 track taxonomy ([ADR-0026](docs/adr/0026-freeze-v1-workflow-track-taxonomy.md)) plus a per-agent table sourced from each `.claude/agents/<name>.md` `tools:` frontmatter and `docs/sink.md` ownership rows. Skill-driven cross-cutting writes (record-decision, product-page, quality-assurance, …) listed separately so reviewers can spot scope creep.\n- **Part 3 — Threat model** — scope-too-broad / scope-too-narrow / drift, each mapped to existing enforcement (deny rules, branch protection, fail-closed bot env contract, actionlint, zizmor).\n- **Part 4 — Maintenance** — the trigger files whose change must ride a `docs/rbac.md` update in the same PR; the loosening-a-deny-rule process tied to the constitution amendment process.\n\nCross-links from `docs/branching.md`, `docs/verify-gate.md`, and `docs/security-ci.md` so a reader hitting any of those entry points can find the full rights picture; `docs/sink.md` gets the ownership row so future drift triggers a documented update.\n\nA `scripts/check-rbac.ts` that diffs declared agents and workflow permissions against this doc is deliberately deferred — the brainstorm chose the manual-contract baseline. Revisit if drift becomes a recurring finding (file under `/specorator:update`).\n\nNo code changes, no settings.json changes, no ADR — pure documentation PR.\n\n## Test plan\n\n- [x] `npm run verify` green locally (281 tests pass; link-anchor check passed after fixing `#maintenance` → `#part-4--maintenance`).\n- [ ] CI green: verify, actionlint, zizmor, gitleaks, dependency-review, typos, pr-title.\n- [ ] Reviewer sanity check: per-agent rows match `.claude/agents/<name>.md` `tools:` frontmatter and `docs/sink.md` ownership rows.\n- [ ] Reviewer sanity check: workflow `permissions:` table in §GitHub Actions matches the actual YAML files.",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/276/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/276/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25110955474,
      "node_id": "ME_lADOSNUxQM8AAAABBKBqCc8AAAAF2LrF0g",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25110955474",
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
      "commit_id": "7046dc13de58fa42c4c9f78d4bbf06429c09f972",
      "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/7046dc13de58fa42c4c9f78d4bbf06429c09f972",
      "created_at": "2026-05-03T18:33:52Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/276",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/276/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/276/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/276/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/276",
        "id": 4372589065,
        "node_id": "PR_kwDOSNUxQM7XztrU",
        "number": 276,
        "title": "docs(rbac): add RBAC reference for workflow rights",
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
        "created_at": "2026-05-03T18:17:19Z",
        "updated_at": "2026-05-03T18:33:54Z",
        "closed_at": "2026-05-03T18:33:52Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/276",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/276",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/276.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/276.patch",
          "merged_at": "2026-05-03T18:33:52Z"
        },
        "body": "## Summary\n\nAdds `docs/rbac.md` — a single reference for the rights the Specorator workflow needs across local git, GitHub (repo, Actions, Pages, Packages, Issues, PRs), branch protection, the Claude Code harness (`.claude/settings.json`), `gh` CLI, the npm registry (GitHub Packages), and operational bots.\n\nThe doc is split into:\n\n- **Part 1 — External rights** — minimum scopes adopters provision per surface, with \"what fails if unset\" notes pulled from the actual `permissions:` blocks in `.github/workflows/*.yml`, `package.json#publishConfig`, and the `.claude/settings.json` baseline.\n- **Part 2 — Internal RBAC matrix** — class table over the v1 track taxonomy ([ADR-0026](docs/adr/0026-freeze-v1-workflow-track-taxonomy.md)) plus a per-agent table sourced from each `.claude/agents/<name>.md` `tools:` frontmatter and `docs/sink.md` ownership rows. Skill-driven cross-cutting writes (record-decision, product-page, quality-assurance, …) listed separately so reviewers can spot scope creep.\n- **Part 3 — Threat model** — scope-too-broad / scope-too-narrow / drift, each mapped to existing enforcement (deny rules, branch protection, fail-closed bot env contract, actionlint, zizmor).\n- **Part 4 — Maintenance** — the trigger files whose change must ride a `docs/rbac.md` update in the same PR; the loosening-a-deny-rule process tied to the constitution amendment process.\n\nCross-links from `docs/branching.md`, `docs/verify-gate.md`, and `docs/security-ci.md` so a reader hitting any of those entry points can find the full rights picture; `docs/sink.md` gets the ownership row so future drift triggers a documented update.\n\nA `scripts/check-rbac.ts` that diffs declared agents and workflow permissions against this doc is deliberately deferred — the brainstorm chose the manual-contract baseline. Revisit if drift becomes a recurring finding (file under `/specorator:update`).\n\nNo code changes, no settings.json changes, no ADR — pure documentation PR.\n\n## Test plan\n\n- [x] `npm run verify` green locally (281 tests pass; link-anchor check passed after fixing `#maintenance` → `#part-4--maintenance`).\n- [ ] CI green: verify, actionlint, zizmor, gitleaks, dependency-review, typos, pr-title.\n- [ ] Reviewer sanity check: per-agent rows match `.claude/agents/<name>.md` `tools:` frontmatter and `docs/sink.md` ownership rows.\n- [ ] Reviewer sanity check: workflow `permissions:` table in §GitHub Actions matches the actual YAML files.",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/276/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/276/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25110890895,
      "node_id": "SE_lADOSNUxQM8AAAABBKBqCc8AAAAF2LnJjw",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25110890895",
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
      "created_at": "2026-05-03T18:27:32Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/276",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/276/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/276/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/276/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/276",
        "id": 4372589065,
        "node_id": "PR_kwDOSNUxQM7XztrU",
        "number": 276,
        "title": "docs(rbac): add RBAC reference for workflow rights",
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
        "created_at": "2026-05-03T18:17:19Z",
        "updated_at": "2026-05-03T18:33:54Z",
        "closed_at": "2026-05-03T18:33:52Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/276",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/276",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/276.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/276.patch",
          "merged_at": "2026-05-03T18:33:52Z"
        },
        "body": "## Summary\n\nAdds `docs/rbac.md` — a single reference for the rights the Specorator workflow needs across local git, GitHub (repo, Actions, Pages, Packages, Issues, PRs), branch protection, the Claude Code harness (`.claude/settings.json`), `gh` CLI, the npm registry (GitHub Packages), and operational bots.\n\nThe doc is split into:\n\n- **Part 1 — External rights** — minimum scopes adopters provision per surface, with \"what fails if unset\" notes pulled from the actual `permissions:` blocks in `.github/workflows/*.yml`, `package.json#publishConfig`, and the `.claude/settings.json` baseline.\n- **Part 2 — Internal RBAC matrix** — class table over the v1 track taxonomy ([ADR-0026](docs/adr/0026-freeze-v1-workflow-track-taxonomy.md)) plus a per-agent table sourced from each `.claude/agents/<name>.md` `tools:` frontmatter and `docs/sink.md` ownership rows. Skill-driven cross-cutting writes (record-decision, product-page, quality-assurance, …) listed separately so reviewers can spot scope creep.\n- **Part 3 — Threat model** — scope-too-broad / scope-too-narrow / drift, each mapped to existing enforcement (deny rules, branch protection, fail-closed bot env contract, actionlint, zizmor).\n- **Part 4 — Maintenance** — the trigger files whose change must ride a `docs/rbac.md` update in the same PR; the loosening-a-deny-rule process tied to the constitution amendment process.\n\nCross-links from `docs/branching.md`, `docs/verify-gate.md`, and `docs/security-ci.md` so a reader hitting any of those entry points can find the full rights picture; `docs/sink.md` gets the ownership row so future drift triggers a documented update.\n\nA `scripts/check-rbac.ts` that diffs declared agents and workflow permissions against this doc is deliberately deferred — the brainstorm chose the manual-contract baseline. Revisit if drift becomes a recurring finding (file under `/specorator:update`).\n\nNo code changes, no settings.json changes, no ADR — pure documentation PR.\n\n## Test plan\n\n- [x] `npm run verify` green locally (281 tests pass; link-anchor check passed after fixing `#maintenance` → `#part-4--maintenance`).\n- [ ] CI green: verify, actionlint, zizmor, gitleaks, dependency-review, typos, pr-title.\n- [ ] Reviewer sanity check: per-agent rows match `.claude/agents/<name>.md` `tools:` frontmatter and `docs/sink.md` ownership rows.\n- [ ] Reviewer sanity check: workflow `permissions:` table in §GitHub Actions matches the actual YAML files.",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/276/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/276/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25110890875,
      "node_id": "MEE_lADOSNUxQM8AAAABBKBqCc8AAAAF2LnJew",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25110890875",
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
      "created_at": "2026-05-03T18:27:32Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/276",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/276/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/276/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/276/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/276",
        "id": 4372589065,
        "node_id": "PR_kwDOSNUxQM7XztrU",
        "number": 276,
        "title": "docs(rbac): add RBAC reference for workflow rights",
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
        "created_at": "2026-05-03T18:17:19Z",
        "updated_at": "2026-05-03T18:33:54Z",
        "closed_at": "2026-05-03T18:33:52Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/276",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/276",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/276.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/276.patch",
          "merged_at": "2026-05-03T18:33:52Z"
        },
        "body": "## Summary\n\nAdds `docs/rbac.md` — a single reference for the rights the Specorator workflow needs across local git, GitHub (repo, Actions, Pages, Packages, Issues, PRs), branch protection, the Claude Code harness (`.claude/settings.json`), `gh` CLI, the npm registry (GitHub Packages), and operational bots.\n\nThe doc is split into:\n\n- **Part 1 — External rights** — minimum scopes adopters provision per surface, with \"what fails if unset\" notes pulled from the actual `permissions:` blocks in `.github/workflows/*.yml`, `package.json#publishConfig`, and the `.claude/settings.json` baseline.\n- **Part 2 — Internal RBAC matrix** — class table over the v1 track taxonomy ([ADR-0026](docs/adr/0026-freeze-v1-workflow-track-taxonomy.md)) plus a per-agent table sourced from each `.claude/agents/<name>.md` `tools:` frontmatter and `docs/sink.md` ownership rows. Skill-driven cross-cutting writes (record-decision, product-page, quality-assurance, …) listed separately so reviewers can spot scope creep.\n- **Part 3 — Threat model** — scope-too-broad / scope-too-narrow / drift, each mapped to existing enforcement (deny rules, branch protection, fail-closed bot env contract, actionlint, zizmor).\n- **Part 4 — Maintenance** — the trigger files whose change must ride a `docs/rbac.md` update in the same PR; the loosening-a-deny-rule process tied to the constitution amendment process.\n\nCross-links from `docs/branching.md`, `docs/verify-gate.md`, and `docs/security-ci.md` so a reader hitting any of those entry points can find the full rights picture; `docs/sink.md` gets the ownership row so future drift triggers a documented update.\n\nA `scripts/check-rbac.ts` that diffs declared agents and workflow permissions against this doc is deliberately deferred — the brainstorm chose the manual-contract baseline. Revisit if drift becomes a recurring finding (file under `/specorator:update`).\n\nNo code changes, no settings.json changes, no ADR — pure documentation PR.\n\n## Test plan\n\n- [x] `npm run verify` green locally (281 tests pass; link-anchor check passed after fixing `#maintenance` → `#part-4--maintenance`).\n- [ ] CI green: verify, actionlint, zizmor, gitleaks, dependency-review, typos, pr-title.\n- [ ] Reviewer sanity check: per-agent rows match `.claude/agents/<name>.md` `tools:` frontmatter and `docs/sink.md` ownership rows.\n- [ ] Reviewer sanity check: workflow `permissions:` table in §GitHub Actions matches the actual YAML files.",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/276/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/276/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25110864419,
      "node_id": "SE_lADOSNUxQM8AAAABBKBqCc8AAAAF2LliIw",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25110864419",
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
      "created_at": "2026-05-03T18:24:59Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/276",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/276/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/276/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/276/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/276",
        "id": 4372589065,
        "node_id": "PR_kwDOSNUxQM7XztrU",
        "number": 276,
        "title": "docs(rbac): add RBAC reference for workflow rights",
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
        "created_at": "2026-05-03T18:17:19Z",
        "updated_at": "2026-05-03T18:33:54Z",
        "closed_at": "2026-05-03T18:33:52Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/276",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/276",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/276.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/276.patch",
          "merged_at": "2026-05-03T18:33:52Z"
        },
        "body": "## Summary\n\nAdds `docs/rbac.md` — a single reference for the rights the Specorator workflow needs across local git, GitHub (repo, Actions, Pages, Packages, Issues, PRs), branch protection, the Claude Code harness (`.claude/settings.json`), `gh` CLI, the npm registry (GitHub Packages), and operational bots.\n\nThe doc is split into:\n\n- **Part 1 — External rights** — minimum scopes adopters provision per surface, with \"what fails if unset\" notes pulled from the actual `permissions:` blocks in `.github/workflows/*.yml`, `package.json#publishConfig`, and the `.claude/settings.json` baseline.\n- **Part 2 — Internal RBAC matrix** — class table over the v1 track taxonomy ([ADR-0026](docs/adr/0026-freeze-v1-workflow-track-taxonomy.md)) plus a per-agent table sourced from each `.claude/agents/<name>.md` `tools:` frontmatter and `docs/sink.md` ownership rows. Skill-driven cross-cutting writes (record-decision, product-page, quality-assurance, …) listed separately so reviewers can spot scope creep.\n- **Part 3 — Threat model** — scope-too-broad / scope-too-narrow / drift, each mapped to existing enforcement (deny rules, branch protection, fail-closed bot env contract, actionlint, zizmor).\n- **Part 4 — Maintenance** — the trigger files whose change must ride a `docs/rbac.md` update in the same PR; the loosening-a-deny-rule process tied to the constitution amendment process.\n\nCross-links from `docs/branching.md`, `docs/verify-gate.md`, and `docs/security-ci.md` so a reader hitting any of those entry points can find the full rights picture; `docs/sink.md` gets the ownership row so future drift triggers a documented update.\n\nA `scripts/check-rbac.ts` that diffs declared agents and workflow permissions against this doc is deliberately deferred — the brainstorm chose the manual-contract baseline. Revisit if drift becomes a recurring finding (file under `/specorator:update`).\n\nNo code changes, no settings.json changes, no ADR — pure documentation PR.\n\n## Test plan\n\n- [x] `npm run verify` green locally (281 tests pass; link-anchor check passed after fixing `#maintenance` → `#part-4--maintenance`).\n- [ ] CI green: verify, actionlint, zizmor, gitleaks, dependency-review, typos, pr-title.\n- [ ] Reviewer sanity check: per-agent rows match `.claude/agents/<name>.md` `tools:` frontmatter and `docs/sink.md` ownership rows.\n- [ ] Reviewer sanity check: workflow `permissions:` table in §GitHub Actions matches the actual YAML files.",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/276/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/276/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25110864410,
      "node_id": "MEE_lADOSNUxQM8AAAABBKBqCc8AAAAF2LliGg",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25110864410",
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
      "created_at": "2026-05-03T18:24:59Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/276",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/276/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/276/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/276/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/276",
        "id": 4372589065,
        "node_id": "PR_kwDOSNUxQM7XztrU",
        "number": 276,
        "title": "docs(rbac): add RBAC reference for workflow rights",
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
        "created_at": "2026-05-03T18:17:19Z",
        "updated_at": "2026-05-03T18:33:54Z",
        "closed_at": "2026-05-03T18:33:52Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/276",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/276",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/276.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/276.patch",
          "merged_at": "2026-05-03T18:33:52Z"
        },
        "body": "## Summary\n\nAdds `docs/rbac.md` — a single reference for the rights the Specorator workflow needs across local git, GitHub (repo, Actions, Pages, Packages, Issues, PRs), branch protection, the Claude Code harness (`.claude/settings.json`), `gh` CLI, the npm registry (GitHub Packages), and operational bots.\n\nThe doc is split into:\n\n- **Part 1 — External rights** — minimum scopes adopters provision per surface, with \"what fails if unset\" notes pulled from the actual `permissions:` blocks in `.github/workflows/*.yml`, `package.json#publishConfig`, and the `.claude/settings.json` baseline.\n- **Part 2 — Internal RBAC matrix** — class table over the v1 track taxonomy ([ADR-0026](docs/adr/0026-freeze-v1-workflow-track-taxonomy.md)) plus a per-agent table sourced from each `.claude/agents/<name>.md` `tools:` frontmatter and `docs/sink.md` ownership rows. Skill-driven cross-cutting writes (record-decision, product-page, quality-assurance, …) listed separately so reviewers can spot scope creep.\n- **Part 3 — Threat model** — scope-too-broad / scope-too-narrow / drift, each mapped to existing enforcement (deny rules, branch protection, fail-closed bot env contract, actionlint, zizmor).\n- **Part 4 — Maintenance** — the trigger files whose change must ride a `docs/rbac.md` update in the same PR; the loosening-a-deny-rule process tied to the constitution amendment process.\n\nCross-links from `docs/branching.md`, `docs/verify-gate.md`, and `docs/security-ci.md` so a reader hitting any of those entry points can find the full rights picture; `docs/sink.md` gets the ownership row so future drift triggers a documented update.\n\nA `scripts/check-rbac.ts` that diffs declared agents and workflow permissions against this doc is deliberately deferred — the brainstorm chose the manual-contract baseline. Revisit if drift becomes a recurring finding (file under `/specorator:update`).\n\nNo code changes, no settings.json changes, no ADR — pure documentation PR.\n\n## Test plan\n\n- [x] `npm run verify` green locally (281 tests pass; link-anchor check passed after fixing `#maintenance` → `#part-4--maintenance`).\n- [ ] CI green: verify, actionlint, zizmor, gitleaks, dependency-review, typos, pr-title.\n- [ ] Reviewer sanity check: per-agent rows match `.claude/agents/<name>.md` `tools:` frontmatter and `docs/sink.md` ownership rows.\n- [ ] Reviewer sanity check: workflow `permissions:` table in §GitHub Actions matches the actual YAML files.",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/276/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/276/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25110864239,
      "node_id": "REFE_lADOSNUxQM8AAAABBKBqCc8AAAAF2Llhbw",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25110864239",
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
      "commit_id": "c8c654bb52e9aa04ab7bfdc3111708a15bebbe05",
      "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/c8c654bb52e9aa04ab7bfdc3111708a15bebbe05",
      "created_at": "2026-05-03T18:24:58Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/276",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/276/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/276/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/276/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/276",
        "id": 4372589065,
        "node_id": "PR_kwDOSNUxQM7XztrU",
        "number": 276,
        "title": "docs(rbac): add RBAC reference for workflow rights",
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
        "created_at": "2026-05-03T18:17:19Z",
        "updated_at": "2026-05-03T18:33:54Z",
        "closed_at": "2026-05-03T18:33:52Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/276",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/276",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/276.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/276.patch",
          "merged_at": "2026-05-03T18:33:52Z"
        },
        "body": "## Summary\n\nAdds `docs/rbac.md` — a single reference for the rights the Specorator workflow needs across local git, GitHub (repo, Actions, Pages, Packages, Issues, PRs), branch protection, the Claude Code harness (`.claude/settings.json`), `gh` CLI, the npm registry (GitHub Packages), and operational bots.\n\nThe doc is split into:\n\n- **Part 1 — External rights** — minimum scopes adopters provision per surface, with \"what fails if unset\" notes pulled from the actual `permissions:` blocks in `.github/workflows/*.yml`, `package.json#publishConfig`, and the `.claude/settings.json` baseline.\n- **Part 2 — Internal RBAC matrix** — class table over the v1 track taxonomy ([ADR-0026](docs/adr/0026-freeze-v1-workflow-track-taxonomy.md)) plus a per-agent table sourced from each `.claude/agents/<name>.md` `tools:` frontmatter and `docs/sink.md` ownership rows. Skill-driven cross-cutting writes (record-decision, product-page, quality-assurance, …) listed separately so reviewers can spot scope creep.\n- **Part 3 — Threat model** — scope-too-broad / scope-too-narrow / drift, each mapped to existing enforcement (deny rules, branch protection, fail-closed bot env contract, actionlint, zizmor).\n- **Part 4 — Maintenance** — the trigger files whose change must ride a `docs/rbac.md` update in the same PR; the loosening-a-deny-rule process tied to the constitution amendment process.\n\nCross-links from `docs/branching.md`, `docs/verify-gate.md`, and `docs/security-ci.md` so a reader hitting any of those entry points can find the full rights picture; `docs/sink.md` gets the ownership row so future drift triggers a documented update.\n\nA `scripts/check-rbac.ts` that diffs declared agents and workflow permissions against this doc is deliberately deferred — the brainstorm chose the manual-contract baseline. Revisit if drift becomes a recurring finding (file under `/specorator:update`).\n\nNo code changes, no settings.json changes, no ADR — pure documentation PR.\n\n## Test plan\n\n- [x] `npm run verify` green locally (281 tests pass; link-anchor check passed after fixing `#maintenance` → `#part-4--maintenance`).\n- [ ] CI green: verify, actionlint, zizmor, gitleaks, dependency-review, typos, pr-title.\n- [ ] Reviewer sanity check: per-agent rows match `.claude/agents/<name>.md` `tools:` frontmatter and `docs/sink.md` ownership rows.\n- [ ] Reviewer sanity check: workflow `permissions:` table in §GitHub Actions matches the actual YAML files.",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/276/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/276/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    }
  ],
  "reviews": [
    {
      "id": 4216666911,
      "node_id": "PRR_kwDOSNUxQM77VTsf",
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
      "body": "\n### 💡 Codex Review\n\nHere are some automated review suggestions for this pull request.\n\n**Reviewed commit:** `64815b6662`\n    \n\n<details> <summary>ℹ️ About Codex in GitHub</summary>\n<br/>\n\n[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you\n- Open a pull request for review\n- Mark a draft as ready\n- Comment \"@codex review\".\n\nIf Codex has suggestions, it will comment; otherwise it will react with 👍.\n\n\n\n\nCodex can also answer questions or update the PR. Try commenting \"@codex address that feedback\".\n            \n</details>",
      "state": "COMMENTED",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/276#pullrequestreview-4216666911",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/276",
      "author_association": "NONE",
      "_links": {
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/276#pullrequestreview-4216666911"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/276"
        }
      },
      "submitted_at": "2026-05-03T18:21:02Z",
      "commit_id": "64815b6662ececa65869b3bfd68c1e936bcdd2cc"
    },
    {
      "id": 4216673418,
      "node_id": "PRR_kwDOSNUxQM77VVSK",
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
      "body": "\n### 💡 Codex Review\n\nHere are some automated review suggestions for this pull request.\n\n**Reviewed commit:** `c8c654bb52`\n    \n\n<details> <summary>ℹ️ About Codex in GitHub</summary>\n<br/>\n\n[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you\n- Open a pull request for review\n- Mark a draft as ready\n- Comment \"@codex review\".\n\nIf Codex has suggestions, it will comment; otherwise it will react with 👍.\n\n\n\n\nCodex can also answer questions or update the PR. Try commenting \"@codex address that feedback\".\n            \n</details>",
      "state": "COMMENTED",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/276#pullrequestreview-4216673418",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/276",
      "author_association": "NONE",
      "_links": {
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/276#pullrequestreview-4216673418"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/276"
        }
      },
      "submitted_at": "2026-05-03T18:28:24Z",
      "commit_id": "c8c654bb52e9aa04ab7bfdc3111708a15bebbe05"
    }
  ],
  "reviewComments": [
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3178557139",
      "pull_request_review_id": 4216666911,
      "id": 3178557139,
      "node_id": "PRRC_kwDOSNUxQM69dO7T",
      "diff_hunk": "@@ -0,0 +1,333 @@\n+---\n+title: RBAC reference\n+folder: docs\n+description: Rights the Specorator workflow needs across local, GitHub, and Claude Code surfaces — adopter provisioning guide and internal subagent matrix.\n+---\n+\n+# RBAC reference\n+\n+Specorator is an agentic workflow. To run autonomously and seamlessly it touches several systems: the local git tree, GitHub (repo, Actions, Pages, Packages, Issues, PRs), an npm registry (GitHub Packages), and the Claude Code harness (`.claude/settings.json`, subagents, hooks). This document collects the **rights the workflow needs** so an adopter can provision them once, and a maintainer can audit subagent scopes against intent.\n+\n+The doc is **declarative**, not enforcing. Enforcement lives in:\n+\n+- [`.claude/settings.json`](../.claude/settings.json) — Bash command allow / deny rules for the harness.\n+- [`.claude/agents/<name>.md`](../.claude/agents/) — `tools:` frontmatter per subagent.\n+- [`.github/workflows/*.yml`](../.github/workflows/) — `permissions:` blocks per workflow.\n+- GitHub repo settings — branch protection, environments, repository variables, secrets.\n+\n+If those disagree with this doc, the enforcement files are the truth and this doc is stale — see [Part 4 — Maintenance](#part-4--maintenance).\n+\n+## How to use this doc\n+\n+| Reader | Read |\n+|---|---|\n+| **Adopter** provisioning a fresh repo | [Part 1 — External rights](#part-1--external-rights). |\n+| **Operator / SRE** wiring scheduled bots | [§ Operational bots](#operational-bots), [§ GitHub Actions](#github-actions), [§ Repository secrets and variables](#repository-secrets-and-variables). |\n+| **Maintainer** auditing subagent scope | [Part 2 — Internal RBAC matrix](#part-2--internal-rbac-matrix). |\n+| **Reviewer** triaging a permission diff | [Part 3 — Threat model](#part-3--threat-model), [Part 4 — Maintenance](#part-4--maintenance). |\n+\n+## Principles\n+\n+1. **Least privilege.** Every actor (subagent, workflow, bot, CLI) gets the smallest set of rights that lets it succeed. Broadening a scope is an explicit, reviewable decision.\n+2. **Deny over allow on irreversible actions.** Pushes to `main` / `develop`, `--force`, `--no-verify`, hook bypass — denied at the harness layer ([`.claude/settings.json`](../.claude/settings.json)). Branch protection is the second layer.\n+3. **One source of truth per surface.** Subagent capability lives in the agent's `tools:` frontmatter; workflow capability lives in `permissions:`. This document cross-references; it does not duplicate.\n+4. **Adopters override on consent.** A team may broaden a deny rule, but only with a recorded ADR ([`docs/adr/`](adr/)) so the change is reviewable. The ADR is the receipt; the file change is the implementation.\n+\n+---\n+\n+## Part 1 — External rights\n+\n+What an adopter needs to grant to make Specorator run autonomously. Each subsection lists the **minimum scope**, **where it is consumed**, and **what fails if unset**.\n+\n+### Local git\n+\n+The workflow runs in a normal git working tree, with these expectations:\n+\n+| Capability | Where consumed | What fails if missing |\n+|---|---|---|\n+| Read working tree | Every read-capable subagent | Almost everything. |\n+| Commit (HEAD on a topic branch) | `dev`, `qa`, `release-manager`, conductor skills, ops bots | Stage commits cannot land. |\n+| Create / list / remove worktrees under `.worktrees/` | `using-git-worktrees` skill, `review-fix` skill, `project-review` skill | Parallel work / proposal worktrees blocked. |\n+| Push to `feat/*`, `fix/*`, `refactor/*`, `chore/*`, `docs/*`, `claude/*`, `portfolio/*`, `release/*` | All topic-branch flows | PRs cannot be opened from local. |\n+| **Denied** push to `main` / `develop` | Backstop in [`.claude/settings.json`](../.claude/settings.json); branch protection in GitHub | Direct integration-branch commits — see [`docs/branching.md`](branching.md). |\n+| **Denied** `--force`, `--force-with-lease`, `--no-verify`, hook bypass via `core.hooksPath=` / `commit.verbose=` / `HUSKY=` env | [`.claude/settings.json`](../.claude/settings.json) | History rewrites, gate evasion. |\n+| **Denied** `git reset --hard origin/main|develop`, `git checkout main|develop`, `git branch -d|-D main|develop` | [`.claude/settings.json`](../.claude/settings.json) | Integration-branch corruption. |\n+\n+The hook contract assumed by the workflow is documented in [`docs/verify-gate.md`](verify-gate.md). The workflow never installs or modifies global git config (`git config --global`); local config edits are out of scope.\n+\n+### GitHub repository\n+\n+Adopters host the work on GitHub. The minimum repository permissions for the autonomous flow:\n+\n+| Permission | Why | Consumer |\n+|---|---|---|\n+| `contents: write` | Push topic branches, tag releases, generate Pages artifact | `dev`, `release-manager`, `pages.yml`, `release.yml`, `issue-breakdown-bot` decompose job |\n+| `pull-requests: write` | Open / edit / comment on PRs from CLI and bots | `gh pr create` (any agent with `Bash`), `issue-breakdown-bot`, `project-reviewer` |\n+| `issues: write` | Open / edit / comment / label issues | `issue-breakdown-bot`, `project-reviewer`, `review-bot`, `docs-review-bot` |\n+| `metadata: read` | Inherent for any token | All workflows |\n+\n+Stage 9 review and Stage 11 retrospective do **not** need write to remote — they read the diff and write spec artifacts in-repo. Their PRs go through the same `feat/*` / `chore/*` push allowlist as code changes.\n+\n+### Branch protection\n+\n+| Branch | Rule | Reason |\n+|---|---|---|\n+| `main`, `develop` | No direct push (server-side denial) | Backstop for [`.claude/settings.json`](../.claude/settings.json); enforces topic-branch + PR flow per [`docs/branching.md`](branching.md). |\n+| `main`, `develop` | Required status check: `verify` | Pre-merge gate; see [`docs/verify-gate.md`](verify-gate.md). |\n+| `main`, `develop` | Required status check: `actionlint`, `typos`, `pr-title`, `gitleaks`, `dependency-review`, `zizmor` | CI safety net; see [`docs/security-ci.md`](security-ci.md), [`docs/ci-automation.md`](ci-automation.md). |",
      "path": "docs/rbac.md",
      "commit_id": "64815b6662ececa65869b3bfd68c1e936bcdd2cc",
      "original_commit_id": "64815b6662ececa65869b3bfd68c1e936bcdd2cc",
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
      "body": "**<sub><sub>![P1 Badge](https://img.shields.io/badge/P1-orange?style=flat)</sub></sub>  Remove dependency-review from unconditional required checks**\n\nThis row recommends making `dependency-review` a required status check for `main`/`develop`, but `.github/workflows/dependency-review.yml` only runs on a path-filtered subset of PRs (`package*.json`, workflow/action files). If adopters apply this as written, many PRs will never emit that check and can be blocked waiting on a status that was never scheduled, which breaks the default merge flow.\n\nUseful? React with 👍 / 👎.",
      "created_at": "2026-05-03T18:21:03Z",
      "updated_at": "2026-05-03T18:21:03Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/276#discussion_r3178557139",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/276",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3178557139"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/276#discussion_r3178557139"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/276"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3178557139/reactions",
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
      "original_line": 77,
      "side": "RIGHT",
      "author_association": "NONE",
      "original_position": 77,
      "position": 1,
      "subject_type": "line"
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3178566326",
      "pull_request_review_id": 4216673418,
      "id": 3178566326,
      "node_id": "PRRC_kwDOSNUxQM69dRK2",
      "diff_hunk": "@@ -0,0 +1,333 @@\n+---\n+title: RBAC reference\n+folder: docs\n+description: Rights the Specorator workflow needs across local, GitHub, and Claude Code surfaces — adopter provisioning guide and internal subagent matrix.\n+---\n+\n+# RBAC reference\n+\n+Specorator is an agentic workflow. To run autonomously and seamlessly it touches several systems: the local git tree, GitHub (repo, Actions, Pages, Packages, Issues, PRs), an npm registry (GitHub Packages), and the Claude Code harness (`.claude/settings.json`, subagents, hooks). This document collects the **rights the workflow needs** so an adopter can provision them once, and a maintainer can audit subagent scopes against intent.\n+\n+The doc is **declarative**, not enforcing. Enforcement lives in:\n+\n+- [`.claude/settings.json`](../.claude/settings.json) — Bash command allow / deny rules for the harness.\n+- [`.claude/agents/<name>.md`](../.claude/agents/) — `tools:` frontmatter per subagent.\n+- [`.github/workflows/*.yml`](../.github/workflows/) — `permissions:` blocks per workflow.\n+- GitHub repo settings — branch protection, environments, repository variables, secrets.\n+\n+If those disagree with this doc, the enforcement files are the truth and this doc is stale — see [Part 4 — Maintenance](#part-4--maintenance).\n+\n+## How to use this doc\n+\n+| Reader | Read |\n+|---|---|\n+| **Adopter** provisioning a fresh repo | [Part 1 — External rights](#part-1--external-rights). |\n+| **Operator / SRE** wiring scheduled bots | [§ Operational bots](#operational-bots), [§ GitHub Actions](#github-actions), [§ Repository secrets and variables](#repository-secrets-and-variables). |\n+| **Maintainer** auditing subagent scope | [Part 2 — Internal RBAC matrix](#part-2--internal-rbac-matrix). |\n+| **Reviewer** triaging a permission diff | [Part 3 — Threat model](#part-3--threat-model), [Part 4 — Maintenance](#part-4--maintenance). |\n+\n+## Principles\n+\n+1. **Least privilege.** Every actor (subagent, workflow, bot, CLI) gets the smallest set of rights that lets it succeed. Broadening a scope is an explicit, reviewable decision.\n+2. **Deny over allow on irreversible actions.** Pushes to `main` / `develop`, `--force`, `--no-verify`, hook bypass — denied at the harness layer ([`.claude/settings.json`](../.claude/settings.json)). Branch protection is the second layer.\n+3. **One source of truth per surface.** Subagent capability lives in the agent's `tools:` frontmatter; workflow capability lives in `permissions:`. This document cross-references; it does not duplicate.\n+4. **Adopters override on consent.** A team may broaden a deny rule, but only with a recorded ADR ([`docs/adr/`](adr/)) so the change is reviewable. The ADR is the receipt; the file change is the implementation.\n+\n+---\n+\n+## Part 1 — External rights\n+\n+What an adopter needs to grant to make Specorator run autonomously. Each subsection lists the **minimum scope**, **where it is consumed**, and **what fails if unset**.\n+\n+### Local git\n+\n+The workflow runs in a normal git working tree, with these expectations:\n+\n+| Capability | Where consumed | What fails if missing |\n+|---|---|---|\n+| Read working tree | Every read-capable subagent | Almost everything. |\n+| Commit (HEAD on a topic branch) | `dev`, `qa`, `release-manager`, conductor skills, ops bots | Stage commits cannot land. |\n+| Create / list / remove worktrees under `.worktrees/` | `using-git-worktrees` skill, `review-fix` skill, `project-review` skill | Parallel work / proposal worktrees blocked. |\n+| Push to `feat/*`, `fix/*`, `refactor/*`, `chore/*`, `docs/*`, `claude/*`, `portfolio/*`, `release/*` | All topic-branch flows | PRs cannot be opened from local. |\n+| **Denied** push to `main` / `develop` | Backstop in [`.claude/settings.json`](../.claude/settings.json); branch protection in GitHub | Direct integration-branch commits — see [`docs/branching.md`](branching.md). |\n+| **Denied** `--force`, `--force-with-lease`, `--no-verify`, hook bypass via `core.hooksPath=` / `commit.verbose=` / `HUSKY=` env | [`.claude/settings.json`](../.claude/settings.json) | History rewrites, gate evasion. |\n+| **Denied** `git reset --hard origin/main|develop`, `git checkout main|develop`, `git branch -d|-D main|develop` | [`.claude/settings.json`](../.claude/settings.json) | Integration-branch corruption. |\n+\n+The hook contract assumed by the workflow is documented in [`docs/verify-gate.md`](verify-gate.md). The workflow never installs or modifies global git config (`git config --global`); local config edits are out of scope.\n+\n+### GitHub repository\n+\n+Adopters host the work on GitHub. The minimum repository permissions for the autonomous flow:\n+\n+| Permission | Why | Consumer |\n+|---|---|---|\n+| `contents: write` | Push topic branches, tag releases, generate Pages artifact | `dev`, `release-manager`, `pages.yml`, `release.yml`, `issue-breakdown-bot` decompose job |",
      "path": "docs/rbac.md",
      "commit_id": "c8c654bb52e9aa04ab7bfdc3111708a15bebbe05",
      "original_commit_id": "c8c654bb52e9aa04ab7bfdc3111708a15bebbe05",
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
      "body": "**<sub><sub>![P1 Badge](https://img.shields.io/badge/P1-orange?style=flat)</sub></sub>  Add packages:write to minimum GitHub rights table**\n\nThe “GitHub repository” minimum-permissions table omits `packages: write`, but `release.yml` publishes to GitHub Packages and explicitly requests that scope. If adopters provision tokens from this table as-is (especially fine-grained/least-privilege tokens), the release path will fail at the package publish step, so the document currently understates required rights for a supported workflow.\n\nUseful? React with 👍 / 👎.",
      "created_at": "2026-05-03T18:28:25Z",
      "updated_at": "2026-05-03T18:28:25Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/276#discussion_r3178566326",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/276",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3178566326"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/276#discussion_r3178566326"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/276"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3178566326/reactions",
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
      "line": 64,
      "original_line": 64,
      "side": "RIGHT",
      "author_association": "NONE",
      "original_position": 64,
      "position": 64,
      "subject_type": "line"
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3178566329",
      "pull_request_review_id": 4216673418,
      "id": 3178566329,
      "node_id": "PRRC_kwDOSNUxQM69dRK5",
      "diff_hunk": "@@ -0,0 +1,333 @@\n+---\n+title: RBAC reference\n+folder: docs\n+description: Rights the Specorator workflow needs across local, GitHub, and Claude Code surfaces — adopter provisioning guide and internal subagent matrix.\n+---\n+\n+# RBAC reference\n+\n+Specorator is an agentic workflow. To run autonomously and seamlessly it touches several systems: the local git tree, GitHub (repo, Actions, Pages, Packages, Issues, PRs), an npm registry (GitHub Packages), and the Claude Code harness (`.claude/settings.json`, subagents, hooks). This document collects the **rights the workflow needs** so an adopter can provision them once, and a maintainer can audit subagent scopes against intent.\n+\n+The doc is **declarative**, not enforcing. Enforcement lives in:\n+\n+- [`.claude/settings.json`](../.claude/settings.json) — Bash command allow / deny rules for the harness.\n+- [`.claude/agents/<name>.md`](../.claude/agents/) — `tools:` frontmatter per subagent.\n+- [`.github/workflows/*.yml`](../.github/workflows/) — `permissions:` blocks per workflow.\n+- GitHub repo settings — branch protection, environments, repository variables, secrets.\n+\n+If those disagree with this doc, the enforcement files are the truth and this doc is stale — see [Part 4 — Maintenance](#part-4--maintenance).\n+\n+## How to use this doc\n+\n+| Reader | Read |\n+|---|---|\n+| **Adopter** provisioning a fresh repo | [Part 1 — External rights](#part-1--external-rights). |\n+| **Operator / SRE** wiring scheduled bots | [§ Operational bots](#operational-bots), [§ GitHub Actions](#github-actions), [§ Repository secrets and variables](#repository-secrets-and-variables). |\n+| **Maintainer** auditing subagent scope | [Part 2 — Internal RBAC matrix](#part-2--internal-rbac-matrix). |\n+| **Reviewer** triaging a permission diff | [Part 3 — Threat model](#part-3--threat-model), [Part 4 — Maintenance](#part-4--maintenance). |\n+\n+## Principles\n+\n+1. **Least privilege.** Every actor (subagent, workflow, bot, CLI) gets the smallest set of rights that lets it succeed. Broadening a scope is an explicit, reviewable decision.\n+2. **Deny over allow on irreversible actions.** Pushes to `main` / `develop`, `--force`, `--no-verify`, hook bypass — denied at the harness layer ([`.claude/settings.json`](../.claude/settings.json)). Branch protection is the second layer.\n+3. **One source of truth per surface.** Subagent capability lives in the agent's `tools:` frontmatter; workflow capability lives in `permissions:`. This document cross-references; it does not duplicate.\n+4. **Adopters override on consent.** A team may broaden a deny rule, but only with a recorded ADR ([`docs/adr/`](adr/)) so the change is reviewable. The ADR is the receipt; the file change is the implementation.\n+\n+---\n+\n+## Part 1 — External rights\n+\n+What an adopter needs to grant to make Specorator run autonomously. Each subsection lists the **minimum scope**, **where it is consumed**, and **what fails if unset**.\n+\n+### Local git\n+\n+The workflow runs in a normal git working tree, with these expectations:\n+\n+| Capability | Where consumed | What fails if missing |\n+|---|---|---|\n+| Read working tree | Every read-capable subagent | Almost everything. |\n+| Commit (HEAD on a topic branch) | `dev`, `qa`, `release-manager`, conductor skills, ops bots | Stage commits cannot land. |\n+| Create / list / remove worktrees under `.worktrees/` | `using-git-worktrees` skill, `review-fix` skill, `project-review` skill | Parallel work / proposal worktrees blocked. |\n+| Push to `feat/*`, `fix/*`, `refactor/*`, `chore/*`, `docs/*`, `claude/*`, `portfolio/*`, `release/*` | All topic-branch flows | PRs cannot be opened from local. |\n+| **Denied** push to `main` / `develop` | Backstop in [`.claude/settings.json`](../.claude/settings.json); branch protection in GitHub | Direct integration-branch commits — see [`docs/branching.md`](branching.md). |\n+| **Denied** `--force`, `--force-with-lease`, `--no-verify`, hook bypass via `core.hooksPath=` / `commit.verbose=` / `HUSKY=` env | [`.claude/settings.json`](../.claude/settings.json) | History rewrites, gate evasion. |\n+| **Denied** `git reset --hard origin/main|develop`, `git checkout main|develop`, `git branch -d|-D main|develop` | [`.claude/settings.json`](../.claude/settings.json) | Integration-branch corruption. |\n+\n+The hook contract assumed by the workflow is documented in [`docs/verify-gate.md`](verify-gate.md). The workflow never installs or modifies global git config (`git config --global`); local config edits are out of scope.\n+\n+### GitHub repository\n+\n+Adopters host the work on GitHub. The minimum repository permissions for the autonomous flow:\n+\n+| Permission | Why | Consumer |\n+|---|---|---|\n+| `contents: write` | Push topic branches, tag releases, generate Pages artifact | `dev`, `release-manager`, `pages.yml`, `release.yml`, `issue-breakdown-bot` decompose job |\n+| `pull-requests: write` | Open / edit / comment on PRs from CLI and bots | `gh pr create` (any agent with `Bash`), `issue-breakdown-bot`, `project-reviewer` |\n+| `issues: write` | Open / edit / comment / label issues | `issue-breakdown-bot`, `project-reviewer`, `review-bot`, `docs-review-bot` |\n+| `metadata: read` | Inherent for any token | All workflows |\n+\n+Stage 9 review and Stage 11 retrospective do **not** need write to remote — they read the diff and write spec artifacts in-repo. Their PRs go through the same `feat/*` / `chore/*` push allowlist as code changes.\n+\n+### Branch protection\n+\n+| Branch | Rule | Reason |\n+|---|---|---|\n+| `main`, `develop` | No direct push (server-side denial) | Backstop for [`.claude/settings.json`](../.claude/settings.json); enforces topic-branch + PR flow per [`docs/branching.md`](branching.md). |\n+| `main`, `develop` | Required status check: `verify`, `gitleaks`, `typos`, `pr-title` | Unconditional checks — run on every PR, safe to mark required. See [`docs/verify-gate.md`](verify-gate.md), [`docs/security-ci.md`](security-ci.md), [`docs/ci-automation.md`](ci-automation.md). |\n+| `main`, `develop` | Optional / conditional checks: `actionlint`, `zizmor`, `dependency-review` | Path-filtered (only run on PRs touching `.github/workflows/**`, `.github/actions/**`, or `package*.json` / `npm-shrinkwrap.json`). **Do not mark required** — a doc-only PR will wait forever on a check that was never scheduled. Rely on the workflow's own pass/fail surface when it does run. |\n+| `main` | Required PR review (≥ 1 human or trusted reviewer) | Human gate on releases / template changes. |\n+| `main`, `develop` | Disallow force-pushes, disallow deletions | Matches [`.claude/settings.json`](../.claude/settings.json) deny rules. |\n+\n+Branch protection is enforced on the GitHub side and is **independent** of the harness deny rules. Both layers are required for autonomous operation; one without the other lets the bot bypass via the other path.\n+\n+### GitHub Actions\n+\n+Workflows declare least-privilege `permissions:` blocks. Current state (cross-reference for adopters tightening their own copies):\n+\n+| Workflow | Trigger | Top-level permissions | Notes |\n+|---|---|---|---|\n+| [`verify.yml`](../.github/workflows/verify.yml) | PR + push | `contents: read` | Composite gate. |\n+| [`actionlint.yml`](../.github/workflows/actionlint.yml) | PR + push | `contents: read` | Workflow YAML lint. |\n+| [`zizmor.yml`](../.github/workflows/zizmor.yml) | PR + push | top-level `{}`; job `contents: read` + `security-events: write` | Uploads SARIF to code scanning. |\n+| [`gitleaks.yml`](../.github/workflows/gitleaks.yml) | PR + push | `contents: read` | Secret scan. |\n+| [`dependency-review.yml`](../.github/workflows/dependency-review.yml) | PR | `contents: read` | Dependency diff. |\n+| [`typos.yml`](../.github/workflows/typos.yml) | PR + push | `contents: read` | Spell check. |\n+| [`pr-title.yml`](../.github/workflows/pr-title.yml) | PR | `pull-requests: read` | Conventional Commits title. |\n+| [`pages.yml`](../.github/workflows/pages.yml) | push to `main`, manual | top-level `{}`; deploy job `contents: read` + `pages: write` + `id-token: write` | OIDC for Pages deployment. |\n+| [`release.yml`](../.github/workflows/release.yml) | manual `workflow_dispatch` | `contents: write` + `packages: write` | GitHub Release + npm publish; pinned by `RELEASE_READINESS_WORKFLOW_PERMISSIONS` in `scripts/lib/release-readiness.ts` (T-V05-007). |\n+| [`issue-breakdown-bot.yml`](../.github/workflows/issue-breakdown-bot.yml) | issue label `breakdown-me` | top-level `contents: read`; placeholder job `issues: write`; decompose job `contents: write` + `issues: write` + `pull-requests: write` | Decompose job gated by `vars.ISSUE_BREAKDOWN_BOT_ENABLED == 'true'`. |\n+\n+The release workflow's permission shape is **self-validated** at runtime by `npm run check:release-readiness` against the constant in `scripts/lib/release-readiness.ts`. Adopters changing the release flow must update both.\n+\n+### GitHub Pages\n+\n+| Setting | Required value | Why |\n+|---|---|---|\n+| Source | `GitHub Actions` (deploy via `pages.yml`) | Avoids `gh-pages` branch and the historical force-push risk. |\n+| Build | OIDC-authenticated upload + deploy | `id-token: write` on the deploy job; no PAT. |\n+| Custom domain | Optional | Set the `CNAME` file under `sites/` if used. |\n+\n+The product page lives at [`sites/index.html`](../sites/index.html); see [`docs/sink.md`](sink.md) ownership row.\n+\n+### GitHub Packages (npm registry)\n+\n+The repo publishes the `@luis85/agentic-workflow` package to GitHub Packages.\n+\n+| Capability | Scope | Where consumed | What fails if missing |\n+|---|---|---|---|\n+| Publish to `@luis85` scope on `npm.pkg.github.com` | `packages: write` (provided by `GITHUB_TOKEN` in `release.yml`) | `release.yml` step \"Publish to GitHub Packages\" | Release succeeds without npm artifact — adopters cannot `npm install @luis85/agentic-workflow`. |\n+| Read (`npm install`, `npm view`) | `packages: read` (public packages on a public repo: anonymous works) | Idempotency check in `release.yml`, downstream consumers | Idempotent rerun cannot detect already-published version → `EPUBLISHCONFLICT`. |\n+| `actions/setup-node` writes `~/.npmrc` with `registry-url: https://npm.pkg.github.com` and `scope: '@luis85'` | n/a | `release.yml` Setup Node step | `npm publish` cannot authenticate. |\n+\n+GitHub Packages does not currently support OIDC trusted publishing for npm — the documented credential is `NODE_AUTH_TOKEN: ${{ secrets.GITHUB_TOKEN }}`. The `zizmor` `use-trusted-publishing` audit is suppressed at the step boundary in `release.yml`. Revisit when GitHub Packages adds OIDC.\n+\n+Adopters under a different scope must update `package.json#publishConfig`, the `EXPECTED_PACKAGE_NAME` constant in `scripts/lib/release-readiness.ts`, and the registry configuration in `release.yml`. The naming contract is locked by [ADR-0024](adr/0024-lock-specorator-agentic-workflow-naming-contract.md).\n+\n+### Repository secrets and variables\n+\n+Default Specorator surfaces require **no custom secrets**. Tokens used are `secrets.GITHUB_TOKEN`, which GitHub mints per run. Adopters wiring optional bots add:\n+\n+| Name | Type | Used by | Notes |\n+|---|---|---|---|\n+| `ANTHROPIC_API_KEY` | secret | `issue-breakdown-bot.yml` decompose job, any locally wired Claude Code action | Only required when `ISSUE_BREAKDOWN_BOT_ENABLED=true`. |\n+| `ISSUE_BREAKDOWN_BOT_ENABLED` | repository variable | `issue-breakdown-bot.yml` job-level `if:` | Boolean gate; default off ships the placeholder job only. |\n+| `RELEASE_CI_STATUS`, `RELEASE_VALIDATION_STATUS`, `RELEASE_QUALITY_WAIVER` | repository variables | `release.yml` Layer 1 readiness | Adopter-controlled release-readiness signals; see [`docs/release-readiness-guide.md`](release-readiness-guide.md). |\n+| `GH_TOKEN` (per-bot env) | secret or repo-level | Operational bots when run outside Actions | See [§ Operational bots](#operational-bots) for the auth contract. |\n+| `ROUTINE_GH_LOGIN` | repo variable or per-bot env | Every operational bot | Trust boundary for \"is this comment / PR mine\"; fail-closed when unset. |\n+| `TRUSTED_DEP_BOT_LOGINS` | secret or repo variable | `dep-triage-bot` | Comma-separated allowlist; fail-closed when unset. |\n+\n+The kit does not manage access control on `sales/` artifacts. Teams handling commercially sensitive deal data apply their own access controls — see [`docs/sink.md`](sink.md) Sales Cycle sub-tree note.\n+\n+### Claude Code harness\n+\n+The harness reads [`.claude/settings.json`](../.claude/settings.json) for Bash command permissions and `SessionStart` hooks. The shipped baseline:\n+\n+- **Allow**: read-only git (`status`, `diff`, `log`, `show`, `branch`, `switch`, `fetch`, `pull --ff-only`); mutating git on the working tree (`add`, `restore`, `commit`, `merge origin/develop|main`); worktree management; `push -u origin <topic-branch>` for the documented prefix list.\n+- **Deny**: push to `main` / `develop`, `--force`, `--force-with-lease`, `--no-verify`, hook bypass, `reset --hard origin/main|develop`, `checkout main|develop`, `branch -d|-D main|develop`, broad `rm -rf` on protected paths (`.git`, `docs`, `.claude`, `memory`, `templates`, `specs`, `agents`, `src`, `~`, `$HOME`, `/`).\n+\n+Adopters tighten or extend by adding entries to the same file. **Loosening any deny rule requires a recorded ADR** — these denies are the irreversibility boundary per [Article IX of the constitution](../memory/constitution.md#article-ix--reversibility).\n+\n+The session-start hook runs `test -f .claude/memory/MEMORY.md && echo \"...\"` — read-only and benign. Hooks that mutate state must be opt-in per project.\n+\n+### `gh` CLI auth\n+\n+Adopters wiring the autonomous flow locally authenticate `gh` CLI with the same minimum scopes as the GitHub Actions token:\n+\n+| Scope | Why |\n+|---|---|\n+| `repo` (or fine-grained: `Contents: write`, `Pull requests: write`, `Issues: write`) | `gh pr create`, `gh issue create / edit / comment`, `gh release create`, `gh release upload`. |\n+| `read:packages` (or `write:packages` for local publishing tests) | Optional; only needed if running `release.yml` steps locally for dry-run validation. |\n+| `workflow` | Optional; only needed if a flow updates `.github/workflows/*` from CLI. |\n+\n+The `release.yml` workflow uses the runner-minted `GITHUB_TOKEN`, not a personal access token. Local releases run by an operator on a developer machine are out of band and require the operator's own `gh auth login` with the relevant scopes.\n+\n+### Operational bots\n+\n+Each bot in [`agents/operational/`](../agents/operational/) declares its needs in its `PROMPT.md`. Common contract — fail-closed on missing creds:\n+\n+| Variable | Used by | Behaviour when unset |\n+|---|---|---|\n+| `GH_TOKEN` (or `GITHUB_TOKEN`) | Every bot that posts to GitHub | Exit non-zero with setup-error message; never silently skip writes. |\n+| `ROUTINE_GH_LOGIN` | Every bot | Exit non-zero — trust boundary for \"is this PR / comment mine\" must never default to \"any author\". |\n+| `TRUSTED_DEP_BOT_LOGINS` | `dep-triage-bot` only | Exit non-zero with \"process zero PRs\" — body-shape match alone is spoofable. |\n+| `DRY_RUN=1` | All bots | Zero side effects (contract for testing the prompt). |\n+\n+The token's GitHub scopes per bot:\n+\n+| Bot | Token scopes | What it writes |\n+|---|---|---|\n+| `review-bot` | `issues: write`, `contents: read` | Adversarial review issue (read-only on code). |\n+| `docs-review-bot` | `issues: write`, `contents: read` | Drift-finding issue. |\n+| `plan-recon-bot` | `contents: write` (push branch), `pull-requests: write` | PR moving completed plans to archive. |\n+| `dep-triage-bot` | `contents: write`, `pull-requests: write`, `issues: write` | Auto-merge safe bumps; comment on risky ones. |\n+| `actions-bump-bot` | `contents: write`, `pull-requests: write` | PR bumping pinned `uses:` SHAs. |\n+| `issue-breakdown-bot` | `contents: write`, `pull-requests: write`, `issues: write` | Draft slice PRs + housekeeping PR + issue body edit. |\n+\n+Bots never push to `main` / `develop` — branch protection is the backstop.\n+\n+---\n+\n+## Part 2 — Internal RBAC matrix\n+\n+For maintainers auditing whether subagent scope matches intent. Two levels: the class table at the top is for quick scan; the per-agent table below is the audit detail. Both are **derived from** [`.claude/agents/<name>.md`](../.claude/agents/) `tools:` frontmatter and [`docs/sink.md`](sink.md) ownership rows. **Those files are the ground truth**; this matrix declares intent and provides cross-reference.\n+\n+### Class overview\n+\n+Track / class taxonomy frozen by [ADR-0026](adr/0026-freeze-v1-workflow-track-taxonomy.md).\n+\n+| Class | Reads (under repo root) | Writes | External calls | Agents |\n+|---|---|---|---|---|\n+| **Lifecycle** (Stage 1–11) | `specs/<slug>/`, `docs/`, `memory/`, `templates/` | `specs/<slug>/` per stage | `dev` / `qa` / `release-manager` may run Bash; `release-manager` may invoke `gh` | `analyst`, `pm`, `ux-designer`, `ui-designer`, `architect`, `planner`, `dev`, `qa`, `reviewer`, `release-manager`, `sre`, `retrospective`, `orchestrator` |",
      "path": "docs/rbac.md",
      "commit_id": "c8c654bb52e9aa04ab7bfdc3111708a15bebbe05",
      "original_commit_id": "c8c654bb52e9aa04ab7bfdc3111708a15bebbe05",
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
      "body": "**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Correct lifecycle Bash-capability summary in class matrix**\n\nThe lifecycle class overview says only `dev`, `qa`, and `release-manager` may run Bash, but the per-agent definitions in this same doc (and the agent frontmatter) also grant Bash to `reviewer`, `sre`, and `retrospective`. This inconsistency weakens the “quick scan” RBAC audit path and can cause reviewers to miss real shell-capable roles when evaluating privilege changes.\n\nUseful? React with 👍 / 👎.",
      "created_at": "2026-05-03T18:28:25Z",
      "updated_at": "2026-05-03T18:28:25Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/276#discussion_r3178566329",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/276",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3178566329"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/276#discussion_r3178566329"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/276"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3178566329/reactions",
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
      "line": 200,
      "original_line": 200,
      "side": "RIGHT",
      "author_association": "NONE",
      "original_position": 200,
      "position": 200,
      "subject_type": "line"
    }
  ]
}
```

</details>
