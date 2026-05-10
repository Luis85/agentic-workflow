---
number: 56
kind: pull-request
type: pull-request
type_locked: false
title: "chore(ci): add actionlint, zizmor, gitleaks security gates"
aliases:
  - "chore(ci): add actionlint, zizmor, gitleaks security gates"
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/56
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-04-28T21:25:00Z
updated_at: 2026-04-28T21:36:57Z
closed_at: 2026-04-28T21:36:55Z
comments_count: 1
events_count: 3
locked: false
feature_slug: null
stage: null
roadmap_status: cancelled
draft: false
merged: true
merged_at: 2026-04-28T21:36:55Z
merge_commit_sha: 03e09470e5cc7601914b8e296ac212325d212052
base_ref: main
head_ref: chore/ci-hardening
review_count: 2
review_comments_count: 15
commit_count: 3
changed_files: 8
additions: 211
deletions: 7
tags:
  - kind/pull-request
  - type/pull-request
  - status/cancelled
---

# chore(ci): add actionlint, zizmor, gitleaks security gates

Source: https://github.com/Luis85/agentic-workflow/pull/56

## Body

## What does this PR do?

Adds three standalone GitHub Actions workflows that harden the repo outside the existing `verify` gate:

| Workflow | Catches | Trigger |
| --- | --- | --- |
| **actionlint** | Workflow YAML schema errors, deprecated action calls, shellcheck inside `run:` blocks | PR + push to `main` (paths-filtered to `.github/`) |
| **zizmor** | Workflow security smells: template injection, unpinned actions, excessive permissions, dangerous triggers — SARIF + build gate | PR + push to `main` (paths-filtered) + weekly schedule |
| **gitleaks** | Committed secrets across the full git history | PR + push to `main` + weekly schedule |

The `verify` gate stays fast and deterministic; security audits live in their own workflow files per the existing rule in `docs/verify-gate.md` ("not a security audit"). Each gate is independently enableable / replaceable.

## Type of change

- [x] Workflow / process change (requires ADR if irreversible)

> Reversible: each workflow is a standalone YAML file. No ADR filed.

## Checklist

- [x] `npm run verify` gate is green locally
- [x] Docs and steering files updated in this PR — no "I'll do it after"
  - New: `docs/security-ci.md`
  - Updated: `docs/sink.md` (workflow registry rows), `docs/verify-gate.md` (cross-link)
- [x] Product page updated or explicitly marked unaffected (`sites/index.html`) — unaffected
- [x] ADR filed if this is an irreversible architectural decision — N/A (reversible)
- [x] `workflow-state.md` updated if a stage changed — N/A
- [x] Examples in `examples/` updated or noted as unaffected — unaffected

## Notes for reviewer

- **zizmor persona split:** SARIF run uses `--persona=auditor` (max signal to Security tab), the gate run uses default persona so the PR does not block on stylistic findings (e.g. unpinned major-version tags). Tighten later — see `docs/security-ci.md`.
- **gitleaks license:** repo is public/personal, gitleaks-action is free in this configuration. If the template is adopted into a GitHub org, a `GITLEAKS_LICENSE` secret may be required.
- **Action pinning:** workflows still reference major-version tags (`actions/checkout@v6`) consistent with the existing `verify.yml` and `pages.yml`. Pinning to SHA + Dependabot is a deliberate follow-up.

## Test plan

- [ ] CI: `actionlint`, `zizmor`, `gitleaks`, `Verify` all green on this PR
- [ ] After merge: zizmor SARIF visible under repo **Security → Code scanning**

🤖 Generated with [Claude Code](https://claude.com/claude-code)

## Comments

### Comment 4339170857

- Author: github-advanced-security[bot]
- Created: 2026-04-28T21:25:16Z
- Updated: 2026-04-28T21:25:16Z
- URL: https://github.com/Luis85/agentic-workflow/pull/56#issuecomment-4339170857

You are seeing this message because GitHub Code Scanning has recently been set up for this repository, or this pull request contains the workflow file for the Code Scanning tool.

### What Enabling Code Scanning Means:

- The 'Security' tab will display more code scanning analysis results (e.g., for the default branch).
- Depending on your configuration and choice of analysis tool, future pull requests will be annotated with code scanning analysis results.
- You will be able to see the analysis results for the pull request's branch on this [overview](/Luis85/agentic-workflow/security/code-scanning?query=pr%3A56+is%3Aopen) once the scans have completed and the checks have passed.

For more information about GitHub Code Scanning, check out [the documentation](https://docs.github.com/code-security/code-scanning/introduction-to-code-scanning/about-code-scanning).

## Issue Events

```json
[
  {
    "id": 24966525440,
    "node_id": "HRDE_lADOSNUxQM8AAAABAw-me88AAAAF0B7yAA",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/24966525440",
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
    "created_at": "2026-04-28T21:36:57Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/56",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/56/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/56/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/56/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/56",
      "id": 4346324603,
      "node_id": "PR_kwDOSNUxQM7Wfs-y",
      "number": 56,
      "title": "chore(ci): add actionlint, zizmor, gitleaks security gates",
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
      "created_at": "2026-04-28T21:25:00Z",
      "updated_at": "2026-04-28T21:36:57Z",
      "closed_at": "2026-04-28T21:36:55Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/56",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/56",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/56.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/56.patch",
        "merged_at": "2026-04-28T21:36:55Z"
      },
      "body": "## What does this PR do?\n\nAdds three standalone GitHub Actions workflows that harden the repo outside the existing `verify` gate:\n\n| Workflow | Catches | Trigger |\n| --- | --- | --- |\n| **actionlint** | Workflow YAML schema errors, deprecated action calls, shellcheck inside `run:` blocks | PR + push to `main` (paths-filtered to `.github/`) |\n| **zizmor** | Workflow security smells: template injection, unpinned actions, excessive permissions, dangerous triggers — SARIF + build gate | PR + push to `main` (paths-filtered) + weekly schedule |\n| **gitleaks** | Committed secrets across the full git history | PR + push to `main` + weekly schedule |\n\nThe `verify` gate stays fast and deterministic; security audits live in their own workflow files per the existing rule in `docs/verify-gate.md` (\"not a security audit\"). Each gate is independently enableable / replaceable.\n\n## Type of change\n\n- [x] Workflow / process change (requires ADR if irreversible)\n\n> Reversible: each workflow is a standalone YAML file. No ADR filed.\n\n## Checklist\n\n- [x] `npm run verify` gate is green locally\n- [x] Docs and steering files updated in this PR — no \"I'll do it after\"\n  - New: `docs/security-ci.md`\n  - Updated: `docs/sink.md` (workflow registry rows), `docs/verify-gate.md` (cross-link)\n- [x] Product page updated or explicitly marked unaffected (`sites/index.html`) — unaffected\n- [x] ADR filed if this is an irreversible architectural decision — N/A (reversible)\n- [x] `workflow-state.md` updated if a stage changed — N/A\n- [x] Examples in `examples/` updated or noted as unaffected — unaffected\n\n## Notes for reviewer\n\n- **zizmor persona split:** SARIF run uses `--persona=auditor` (max signal to Security tab), the gate run uses default persona so the PR does not block on stylistic findings (e.g. unpinned major-version tags). Tighten later — see `docs/security-ci.md`.\n- **gitleaks license:** repo is public/personal, gitleaks-action is free in this configuration. If the template is adopted into a GitHub org, a `GITLEAKS_LICENSE` secret may be required.\n- **Action pinning:** workflows still reference major-version tags (`actions/checkout@v6`) consistent with the existing `verify.yml` and `pages.yml`. Pinning to SHA + Dependabot is a deliberate follow-up.\n\n## Test plan\n\n- [ ] CI: `actionlint`, `zizmor`, `gitleaks`, `Verify` all green on this PR\n- [ ] After merge: zizmor SARIF visible under repo **Security → Code scanning**\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/56/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/56/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 24966524499,
    "node_id": "CE_lADOSNUxQM8AAAABAw-me88AAAAF0B7uUw",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/24966524499",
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
    "created_at": "2026-04-28T21:36:55Z",
    "state_reason": null,
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/56",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/56/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/56/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/56/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/56",
      "id": 4346324603,
      "node_id": "PR_kwDOSNUxQM7Wfs-y",
      "number": 56,
      "title": "chore(ci): add actionlint, zizmor, gitleaks security gates",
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
      "created_at": "2026-04-28T21:25:00Z",
      "updated_at": "2026-04-28T21:36:57Z",
      "closed_at": "2026-04-28T21:36:55Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/56",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/56",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/56.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/56.patch",
        "merged_at": "2026-04-28T21:36:55Z"
      },
      "body": "## What does this PR do?\n\nAdds three standalone GitHub Actions workflows that harden the repo outside the existing `verify` gate:\n\n| Workflow | Catches | Trigger |\n| --- | --- | --- |\n| **actionlint** | Workflow YAML schema errors, deprecated action calls, shellcheck inside `run:` blocks | PR + push to `main` (paths-filtered to `.github/`) |\n| **zizmor** | Workflow security smells: template injection, unpinned actions, excessive permissions, dangerous triggers — SARIF + build gate | PR + push to `main` (paths-filtered) + weekly schedule |\n| **gitleaks** | Committed secrets across the full git history | PR + push to `main` + weekly schedule |\n\nThe `verify` gate stays fast and deterministic; security audits live in their own workflow files per the existing rule in `docs/verify-gate.md` (\"not a security audit\"). Each gate is independently enableable / replaceable.\n\n## Type of change\n\n- [x] Workflow / process change (requires ADR if irreversible)\n\n> Reversible: each workflow is a standalone YAML file. No ADR filed.\n\n## Checklist\n\n- [x] `npm run verify` gate is green locally\n- [x] Docs and steering files updated in this PR — no \"I'll do it after\"\n  - New: `docs/security-ci.md`\n  - Updated: `docs/sink.md` (workflow registry rows), `docs/verify-gate.md` (cross-link)\n- [x] Product page updated or explicitly marked unaffected (`sites/index.html`) — unaffected\n- [x] ADR filed if this is an irreversible architectural decision — N/A (reversible)\n- [x] `workflow-state.md` updated if a stage changed — N/A\n- [x] Examples in `examples/` updated or noted as unaffected — unaffected\n\n## Notes for reviewer\n\n- **zizmor persona split:** SARIF run uses `--persona=auditor` (max signal to Security tab), the gate run uses default persona so the PR does not block on stylistic findings (e.g. unpinned major-version tags). Tighten later — see `docs/security-ci.md`.\n- **gitleaks license:** repo is public/personal, gitleaks-action is free in this configuration. If the template is adopted into a GitHub org, a `GITLEAKS_LICENSE` secret may be required.\n- **Action pinning:** workflows still reference major-version tags (`actions/checkout@v6`) consistent with the existing `verify.yml` and `pages.yml`. Pinning to SHA + Dependabot is a deliberate follow-up.\n\n## Test plan\n\n- [ ] CI: `actionlint`, `zizmor`, `gitleaks`, `Verify` all green on this PR\n- [ ] After merge: zizmor SARIF visible under repo **Security → Code scanning**\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/56/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/56/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 24966524454,
    "node_id": "ME_lADOSNUxQM8AAAABAw-me88AAAAF0B7uJg",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/24966524454",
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
    "commit_id": "03e09470e5cc7601914b8e296ac212325d212052",
    "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/03e09470e5cc7601914b8e296ac212325d212052",
    "created_at": "2026-04-28T21:36:55Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/56",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/56/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/56/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/56/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/56",
      "id": 4346324603,
      "node_id": "PR_kwDOSNUxQM7Wfs-y",
      "number": 56,
      "title": "chore(ci): add actionlint, zizmor, gitleaks security gates",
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
      "created_at": "2026-04-28T21:25:00Z",
      "updated_at": "2026-04-28T21:36:57Z",
      "closed_at": "2026-04-28T21:36:55Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/56",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/56",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/56.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/56.patch",
        "merged_at": "2026-04-28T21:36:55Z"
      },
      "body": "## What does this PR do?\n\nAdds three standalone GitHub Actions workflows that harden the repo outside the existing `verify` gate:\n\n| Workflow | Catches | Trigger |\n| --- | --- | --- |\n| **actionlint** | Workflow YAML schema errors, deprecated action calls, shellcheck inside `run:` blocks | PR + push to `main` (paths-filtered to `.github/`) |\n| **zizmor** | Workflow security smells: template injection, unpinned actions, excessive permissions, dangerous triggers — SARIF + build gate | PR + push to `main` (paths-filtered) + weekly schedule |\n| **gitleaks** | Committed secrets across the full git history | PR + push to `main` + weekly schedule |\n\nThe `verify` gate stays fast and deterministic; security audits live in their own workflow files per the existing rule in `docs/verify-gate.md` (\"not a security audit\"). Each gate is independently enableable / replaceable.\n\n## Type of change\n\n- [x] Workflow / process change (requires ADR if irreversible)\n\n> Reversible: each workflow is a standalone YAML file. No ADR filed.\n\n## Checklist\n\n- [x] `npm run verify` gate is green locally\n- [x] Docs and steering files updated in this PR — no \"I'll do it after\"\n  - New: `docs/security-ci.md`\n  - Updated: `docs/sink.md` (workflow registry rows), `docs/verify-gate.md` (cross-link)\n- [x] Product page updated or explicitly marked unaffected (`sites/index.html`) — unaffected\n- [x] ADR filed if this is an irreversible architectural decision — N/A (reversible)\n- [x] `workflow-state.md` updated if a stage changed — N/A\n- [x] Examples in `examples/` updated or noted as unaffected — unaffected\n\n## Notes for reviewer\n\n- **zizmor persona split:** SARIF run uses `--persona=auditor` (max signal to Security tab), the gate run uses default persona so the PR does not block on stylistic findings (e.g. unpinned major-version tags). Tighten later — see `docs/security-ci.md`.\n- **gitleaks license:** repo is public/personal, gitleaks-action is free in this configuration. If the template is adopted into a GitHub org, a `GITLEAKS_LICENSE` secret may be required.\n- **Action pinning:** workflows still reference major-version tags (`actions/checkout@v6`) consistent with the existing `verify.yml` and `pages.yml`. Pinning to SHA + Dependabot is a deliberate follow-up.\n\n## Test plan\n\n- [ ] CI: `actionlint`, `zizmor`, `gitleaks`, `Verify` all green on this PR\n- [ ] After merge: zizmor SARIF visible under repo **Security → Code scanning**\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/56/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/56/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  }
]
```

## Reviews

### Review 4192548864

- Author: github-advanced-security[bot]
- State: COMMENTED
- Commit: 6d89cc4a46e05312639e2258e26611038957add8
- Submitted: 2026-04-28T21:25:18Z
- URL: https://github.com/Luis85/agentic-workflow/pull/56#pullrequestreview-4192548864

_No body._

### Review 4192618349

- Author: github-advanced-security[bot]
- State: COMMENTED
- Commit: 932c841b640ece0218643166be26e7fe56fc67c3
- Submitted: 2026-04-28T21:36:13Z
- URL: https://github.com/Luis85/agentic-workflow/pull/56#pullrequestreview-4192618349

_No body._

## Review Comments

### Review Comment 3157315568

- Author: github-advanced-security[bot]
- Path: .github/workflows/actionlint.yml
- Line: 23
- Commit: 6d89cc4a46e05312639e2258e26611038957add8
- Created: 2026-04-28T21:25:17Z
- Updated: 2026-04-28T21:25:18Z
- URL: https://github.com/Luis85/agentic-workflow/pull/56#discussion_r3157315568

```diff
@@ -0,0 +1,32 @@
+name: actionlint
+
+on:
+  pull_request:
+    paths:
+      - '.github/workflows/**'
+      - '.github/actions/**'
+  push:
+    branches:
+      - main
+    paths:
+      - '.github/workflows/**'
+      - '.github/actions/**'
+
+permissions:
+  contents: read
+
+jobs:
+  actionlint:
+    runs-on: ubuntu-latest
+    steps:
+      - name: Checkout
+        uses: actions/checkout@v6
```

## zizmor / 

unpinned action reference

[Show more details](https://github.com/Luis85/agentic-workflow/security/code-scanning/3)

### Review Comment 3157315583

- Author: github-advanced-security[bot]
- Path: .github/workflows/gitleaks.yml
- Line: 20
- Commit: 6d89cc4a46e05312639e2258e26611038957add8
- Created: 2026-04-28T21:25:17Z
- Updated: 2026-04-28T21:25:18Z
- URL: https://github.com/Luis85/agentic-workflow/pull/56#discussion_r3157315583

```diff
@@ -0,0 +1,28 @@
+name: gitleaks
+
+on:
+  pull_request:
+  push:
+    branches:
+      - main
+  schedule:
+    - cron: '47 5 * * 1'
+
+permissions:
+  contents: read
+
+jobs:
+  gitleaks:
+    name: scan for committed secrets
+    runs-on: ubuntu-latest
+    steps:
+      - name: Checkout
+        uses: actions/checkout@v6
```

## zizmor / 

unpinned action reference

[Show more details](https://github.com/Luis85/agentic-workflow/security/code-scanning/6)

### Review Comment 3157315591

- Author: github-advanced-security[bot]
- Path: .github/workflows/gitleaks.yml
- Line: 26
- Commit: 6d89cc4a46e05312639e2258e26611038957add8
- Created: 2026-04-28T21:25:17Z
- Updated: 2026-04-28T21:25:18Z
- URL: https://github.com/Luis85/agentic-workflow/pull/56#discussion_r3157315591

```diff
@@ -0,0 +1,28 @@
+name: gitleaks
+
+on:
+  pull_request:
+  push:
+    branches:
+      - main
+  schedule:
+    - cron: '47 5 * * 1'
+
+permissions:
+  contents: read
+
+jobs:
+  gitleaks:
+    name: scan for committed secrets
+    runs-on: ubuntu-latest
+    steps:
+      - name: Checkout
+        uses: actions/checkout@v6
+        with:
+          fetch-depth: 0
+          persist-credentials: false
+
+      - name: Run gitleaks
+        uses: gitleaks/gitleaks-action@v2
```

## zizmor / 

unpinned action reference

[Show more details](https://github.com/Luis85/agentic-workflow/security/code-scanning/7)

### Review Comment 3157315596

- Author: github-advanced-security[bot]
- Path: .github/workflows/zizmor.yml
- Line: 27
- Commit: 6d89cc4a46e05312639e2258e26611038957add8
- Created: 2026-04-28T21:25:17Z
- Updated: 2026-04-28T21:25:18Z
- URL: https://github.com/Luis85/agentic-workflow/pull/56#discussion_r3157315596

```diff
@@ -0,0 +1,49 @@
+name: zizmor
+
+on:
+  pull_request:
+    paths:
+      - '.github/workflows/**'
+      - '.github/actions/**'
+  push:
+    branches:
+      - main
+    paths:
+      - '.github/workflows/**'
+      - '.github/actions/**'
+  schedule:
+    - cron: '23 5 * * 1'
+
+permissions:
+  contents: read
+  security-events: write
+
+jobs:
+  zizmor:
+    name: zizmor static analysis
+    runs-on: ubuntu-latest
+    steps:
+      - name: Checkout
+        uses: actions/checkout@v6
```

## zizmor / 

unpinned action reference

[Show more details](https://github.com/Luis85/agentic-workflow/security/code-scanning/24)

### Review Comment 3157315603

- Author: github-advanced-security[bot]
- Path: .github/workflows/zizmor.yml
- Line: 32
- Commit: 6d89cc4a46e05312639e2258e26611038957add8
- Created: 2026-04-28T21:25:17Z
- Updated: 2026-04-28T21:25:18Z
- URL: https://github.com/Luis85/agentic-workflow/pull/56#discussion_r3157315603

```diff
@@ -0,0 +1,49 @@
+name: zizmor
+
+on:
+  pull_request:
+    paths:
+      - '.github/workflows/**'
+      - '.github/actions/**'
+  push:
+    branches:
+      - main
+    paths:
+      - '.github/workflows/**'
+      - '.github/actions/**'
+  schedule:
+    - cron: '23 5 * * 1'
+
+permissions:
+  contents: read
+  security-events: write
+
+jobs:
+  zizmor:
+    name: zizmor static analysis
+    runs-on: ubuntu-latest
+    steps:
+      - name: Checkout
+        uses: actions/checkout@v6
+        with:
+          persist-credentials: false
+
+      - name: Install uv
+        uses: astral-sh/setup-uv@v6
```

## zizmor / 

unpinned action reference

[Show more details](https://github.com/Luis85/agentic-workflow/security/code-scanning/25)

### Review Comment 3157315616

- Author: github-advanced-security[bot]
- Path: .github/workflows/zizmor.yml
- Line: 41
- Commit: 6d89cc4a46e05312639e2258e26611038957add8
- Created: 2026-04-28T21:25:17Z
- Updated: 2026-04-28T21:25:18Z
- URL: https://github.com/Luis85/agentic-workflow/pull/56#discussion_r3157315616

```diff
@@ -0,0 +1,49 @@
+name: zizmor
+
+on:
+  pull_request:
+    paths:
+      - '.github/workflows/**'
+      - '.github/actions/**'
+  push:
+    branches:
+      - main
+    paths:
+      - '.github/workflows/**'
+      - '.github/actions/**'
+  schedule:
+    - cron: '23 5 * * 1'
+
+permissions:
+  contents: read
+  security-events: write
+
+jobs:
+  zizmor:
+    name: zizmor static analysis
+    runs-on: ubuntu-latest
+    steps:
+      - name: Checkout
+        uses: actions/checkout@v6
+        with:
+          persist-credentials: false
+
+      - name: Install uv
+        uses: astral-sh/setup-uv@v6
+
+      - name: Run zizmor (SARIF for Security tab)
+        run: uvx zizmor --persona=auditor --format=sarif . > zizmor.sarif
+        continue-on-error: true
+        env:
+          GH_TOKEN: ${{ secrets.GITHUB_TOKEN }}
+
+      - name: Upload SARIF
+        uses: github/codeql-action/upload-sarif@v3
```

## zizmor / 

unpinned action reference

[Show more details](https://github.com/Luis85/agentic-workflow/security/code-scanning/26)

### Review Comment 3157315629

- Author: github-advanced-security[bot]
- Path: .github/workflows/zizmor.yml
- Line: 19
- Commit: 932c841b640ece0218643166be26e7fe56fc67c3
- Created: 2026-04-28T21:25:17Z
- Updated: 2026-04-28T21:25:18Z
- URL: https://github.com/Luis85/agentic-workflow/pull/56#discussion_r3157315629

```diff
@@ -0,0 +1,49 @@
+name: zizmor
+
+on:
+  pull_request:
+    paths:
+      - '.github/workflows/**'
+      - '.github/actions/**'
+  push:
+    branches:
+      - main
+    paths:
+      - '.github/workflows/**'
+      - '.github/actions/**'
+  schedule:
+    - cron: '23 5 * * 1'
+
+permissions:
+  contents: read
+  security-events: write
```

## zizmor / 

overly broad permissions

[Show more details](https://github.com/Luis85/agentic-workflow/security/code-scanning/23)

### Review Comment 3157315639

- Author: github-advanced-security[bot]
- Path: .github/workflows/actionlint.yml
- Line: 13
- Commit: 932c841b640ece0218643166be26e7fe56fc67c3
- Created: 2026-04-28T21:25:17Z
- Updated: 2026-04-28T21:25:18Z
- URL: https://github.com/Luis85/agentic-workflow/pull/56#discussion_r3157315639

```diff
@@ -0,0 +1,32 @@
+name: actionlint
+
+on:
+  pull_request:
+    paths:
+      - '.github/workflows/**'
+      - '.github/actions/**'
+  push:
+    branches:
+      - main
+    paths:
+      - '.github/workflows/**'
+      - '.github/actions/**'
```

## zizmor / 

insufficient job-level concurrency limits

[Show more details](https://github.com/Luis85/agentic-workflow/security/code-scanning/5)

### Review Comment 3157315652

- Author: github-advanced-security[bot]
- Path: .github/workflows/actionlint.yml
- Line: 19
- Commit: 932c841b640ece0218643166be26e7fe56fc67c3
- Created: 2026-04-28T21:25:18Z
- Updated: 2026-04-28T21:25:18Z
- URL: https://github.com/Luis85/agentic-workflow/pull/56#discussion_r3157315652

```diff
@@ -0,0 +1,32 @@
+name: actionlint
+
+on:
+  pull_request:
+    paths:
+      - '.github/workflows/**'
+      - '.github/actions/**'
+  push:
+    branches:
+      - main
+    paths:
+      - '.github/workflows/**'
+      - '.github/actions/**'
+
+permissions:
+  contents: read
+
+jobs:
+  actionlint:
```

## zizmor / 

workflow or action definition without a name

[Show more details](https://github.com/Luis85/agentic-workflow/security/code-scanning/4)

### Review Comment 3157315667

- Author: github-advanced-security[bot]
- Path: .github/workflows/actionlint.yml
- Line: 23
- Commit: 6d89cc4a46e05312639e2258e26611038957add8
- Created: 2026-04-28T21:25:18Z
- Updated: 2026-04-28T21:25:18Z
- URL: https://github.com/Luis85/agentic-workflow/pull/56#discussion_r3157315667

```diff
@@ -0,0 +1,32 @@
+name: actionlint
+
+on:
+  pull_request:
+    paths:
+      - '.github/workflows/**'
+      - '.github/actions/**'
+  push:
+    branches:
+      - main
+    paths:
+      - '.github/workflows/**'
+      - '.github/actions/**'
+
+permissions:
+  contents: read
+
+jobs:
+  actionlint:
+    runs-on: ubuntu-latest
+    steps:
+      - name: Checkout
+        uses: actions/checkout@v6
```

## zizmor / 

credential persistence through GitHub Actions artifacts

[Show more details](https://github.com/Luis85/agentic-workflow/security/code-scanning/1)

### Review Comment 3157315680

- Author: github-advanced-security[bot]
- Path: .github/workflows/actionlint.yml
- Line: 32
- Commit: 6d89cc4a46e05312639e2258e26611038957add8
- Created: 2026-04-28T21:25:18Z
- Updated: 2026-04-28T21:25:18Z
- URL: https://github.com/Luis85/agentic-workflow/pull/56#discussion_r3157315680

```diff
@@ -0,0 +1,32 @@
+name: actionlint
+
+on:
+  pull_request:
+    paths:
+      - '.github/workflows/**'
+      - '.github/actions/**'
+  push:
+    branches:
+      - main
+    paths:
+      - '.github/workflows/**'
+      - '.github/actions/**'
+
+permissions:
+  contents: read
+
+jobs:
+  actionlint:
+    runs-on: ubuntu-latest
+    steps:
+      - name: Checkout
+        uses: actions/checkout@v6
+
+      - name: Download actionlint
+        id: download
+        shell: bash
+        run: bash <(curl -fsSL https://raw.githubusercontent.com/rhysd/actionlint/main/scripts/download-actionlint.bash)
+
+      - name: Run actionlint
+        shell: bash
+        run: ${{ steps.download.outputs.executable }} -color
```

## zizmor / 

code injection via template expansion

[Show more details](https://github.com/Luis85/agentic-workflow/security/code-scanning/2)

### Review Comment 3157315691

- Author: github-advanced-security[bot]
- Path: .github/workflows/gitleaks.yml
- Line: 9
- Commit: 932c841b640ece0218643166be26e7fe56fc67c3
- Created: 2026-04-28T21:25:18Z
- Updated: 2026-04-28T21:25:18Z
- URL: https://github.com/Luis85/agentic-workflow/pull/56#discussion_r3157315691

```diff
@@ -0,0 +1,28 @@
+name: gitleaks
+
+on:
+  pull_request:
+  push:
+    branches:
+      - main
+  schedule:
+    - cron: '47 5 * * 1'
```

## zizmor / 

insufficient job-level concurrency limits

[Show more details](https://github.com/Luis85/agentic-workflow/security/code-scanning/8)

### Review Comment 3157315705

- Author: github-advanced-security[bot]
- Path: .github/workflows/zizmor.yml
- Line: 15
- Commit: 932c841b640ece0218643166be26e7fe56fc67c3
- Created: 2026-04-28T21:25:18Z
- Updated: 2026-04-28T21:25:18Z
- URL: https://github.com/Luis85/agentic-workflow/pull/56#discussion_r3157315705

```diff
@@ -0,0 +1,49 @@
+name: zizmor
+
+on:
+  pull_request:
+    paths:
+      - '.github/workflows/**'
+      - '.github/actions/**'
+  push:
+    branches:
+      - main
+    paths:
+      - '.github/workflows/**'
+      - '.github/actions/**'
+  schedule:
+    - cron: '23 5 * * 1'
```

## zizmor / 

insufficient job-level concurrency limits

[Show more details](https://github.com/Luis85/agentic-workflow/security/code-scanning/28)

### Review Comment 3157315718

- Author: github-advanced-security[bot]
- Path: .github/workflows/zizmor.yml
- Line: 19
- Commit: 932c841b640ece0218643166be26e7fe56fc67c3
- Created: 2026-04-28T21:25:18Z
- Updated: 2026-04-28T21:25:18Z
- URL: https://github.com/Luis85/agentic-workflow/pull/56#discussion_r3157315718

```diff
@@ -0,0 +1,49 @@
+name: zizmor
+
+on:
+  pull_request:
+    paths:
+      - '.github/workflows/**'
+      - '.github/actions/**'
+  push:
+    branches:
+      - main
+    paths:
+      - '.github/workflows/**'
+      - '.github/actions/**'
+  schedule:
+    - cron: '23 5 * * 1'
+
+permissions:
+  contents: read
+  security-events: write
```

## zizmor / 

permissions without explanatory comments

[Show more details](https://github.com/Luis85/agentic-workflow/security/code-scanning/27)

### Review Comment 3157368192

- Author: github-advanced-security[bot]
- Path: .github/workflows/actionlint.yml
- Line: 19
- Commit: 932c841b640ece0218643166be26e7fe56fc67c3
- Created: 2026-04-28T21:36:13Z
- Updated: 2026-04-28T21:36:13Z
- URL: https://github.com/Luis85/agentic-workflow/pull/56#discussion_r3157368192

```diff
@@ -0,0 +1,37 @@
+name: actionlint
+
+on:
+  pull_request:
+    paths:
+      - '.github/workflows/**'
+      - '.github/actions/**'
+  push:
+    branches:
+      - main
+    paths:
+      - '.github/workflows/**'
+      - '.github/actions/**'
+
+permissions:
+  contents: read
+
+jobs:
+  actionlint:
```

## zizmor / 

workflow or action definition without a name

[Show more details](https://github.com/Luis85/agentic-workflow/security/code-scanning/30)

## Raw API Payload

<details>
<summary>JSON snapshot</summary>

```json
{
  "type": "pull_request",
  "item": {
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/56",
    "id": 3598634930,
    "node_id": "PR_kwDOSNUxQM7Wfs-y",
    "html_url": "https://github.com/Luis85/agentic-workflow/pull/56",
    "diff_url": "https://github.com/Luis85/agentic-workflow/pull/56.diff",
    "patch_url": "https://github.com/Luis85/agentic-workflow/pull/56.patch",
    "issue_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/56",
    "number": 56,
    "state": "closed",
    "locked": false,
    "title": "chore(ci): add actionlint, zizmor, gitleaks security gates",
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
    "body": "## What does this PR do?\n\nAdds three standalone GitHub Actions workflows that harden the repo outside the existing `verify` gate:\n\n| Workflow | Catches | Trigger |\n| --- | --- | --- |\n| **actionlint** | Workflow YAML schema errors, deprecated action calls, shellcheck inside `run:` blocks | PR + push to `main` (paths-filtered to `.github/`) |\n| **zizmor** | Workflow security smells: template injection, unpinned actions, excessive permissions, dangerous triggers — SARIF + build gate | PR + push to `main` (paths-filtered) + weekly schedule |\n| **gitleaks** | Committed secrets across the full git history | PR + push to `main` + weekly schedule |\n\nThe `verify` gate stays fast and deterministic; security audits live in their own workflow files per the existing rule in `docs/verify-gate.md` (\"not a security audit\"). Each gate is independently enableable / replaceable.\n\n## Type of change\n\n- [x] Workflow / process change (requires ADR if irreversible)\n\n> Reversible: each workflow is a standalone YAML file. No ADR filed.\n\n## Checklist\n\n- [x] `npm run verify` gate is green locally\n- [x] Docs and steering files updated in this PR — no \"I'll do it after\"\n  - New: `docs/security-ci.md`\n  - Updated: `docs/sink.md` (workflow registry rows), `docs/verify-gate.md` (cross-link)\n- [x] Product page updated or explicitly marked unaffected (`sites/index.html`) — unaffected\n- [x] ADR filed if this is an irreversible architectural decision — N/A (reversible)\n- [x] `workflow-state.md` updated if a stage changed — N/A\n- [x] Examples in `examples/` updated or noted as unaffected — unaffected\n\n## Notes for reviewer\n\n- **zizmor persona split:** SARIF run uses `--persona=auditor` (max signal to Security tab), the gate run uses default persona so the PR does not block on stylistic findings (e.g. unpinned major-version tags). Tighten later — see `docs/security-ci.md`.\n- **gitleaks license:** repo is public/personal, gitleaks-action is free in this configuration. If the template is adopted into a GitHub org, a `GITLEAKS_LICENSE` secret may be required.\n- **Action pinning:** workflows still reference major-version tags (`actions/checkout@v6`) consistent with the existing `verify.yml` and `pages.yml`. Pinning to SHA + Dependabot is a deliberate follow-up.\n\n## Test plan\n\n- [ ] CI: `actionlint`, `zizmor`, `gitleaks`, `Verify` all green on this PR\n- [ ] After merge: zizmor SARIF visible under repo **Security → Code scanning**\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
    "created_at": "2026-04-28T21:25:00Z",
    "updated_at": "2026-04-28T21:36:57Z",
    "closed_at": "2026-04-28T21:36:55Z",
    "merged_at": "2026-04-28T21:36:55Z",
    "merge_commit_sha": "03e09470e5cc7601914b8e296ac212325d212052",
    "assignees": [],
    "requested_reviewers": [],
    "requested_teams": [],
    "labels": [],
    "milestone": null,
    "draft": false,
    "commits_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/56/commits",
    "review_comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/56/comments",
    "review_comment_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments{/number}",
    "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/56/comments",
    "statuses_url": "https://api.github.com/repos/Luis85/agentic-workflow/statuses/932c841b640ece0218643166be26e7fe56fc67c3",
    "head": {
      "label": "Luis85:chore/ci-hardening",
      "ref": "chore/ci-hardening",
      "sha": "932c841b640ece0218643166be26e7fe56fc67c3",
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
      "sha": "9639cc3f202e2cc361dd560a04f02068fe4b45ba",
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
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/56"
      },
      "html": {
        "href": "https://github.com/Luis85/agentic-workflow/pull/56"
      },
      "issue": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/issues/56"
      },
      "comments": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/issues/56/comments"
      },
      "review_comments": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/56/comments"
      },
      "review_comment": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments{/number}"
      },
      "commits": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/56/commits"
      },
      "statuses": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/statuses/932c841b640ece0218643166be26e7fe56fc67c3"
      }
    },
    "author_association": "OWNER",
    "auto_merge": null,
    "assignee": null,
    "active_lock_reason": null,
    "commits": 3,
    "changed_files": 8,
    "additions": 211,
    "deletions": 7
  },
  "comments": [
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/comments/4339170857",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/56#issuecomment-4339170857",
      "issue_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/56",
      "id": 4339170857,
      "node_id": "IC_kwDOSNUxQM8AAAABAqJ-KQ",
      "user": {
        "login": "github-advanced-security[bot]",
        "id": 62310815,
        "node_id": "MDM6Qm90NjIzMTA4MTU=",
        "avatar_url": "https://avatars.githubusercontent.com/in/57789?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/github-advanced-security%5Bbot%5D",
        "html_url": "https://github.com/apps/github-advanced-security",
        "followers_url": "https://api.github.com/users/github-advanced-security%5Bbot%5D/followers",
        "following_url": "https://api.github.com/users/github-advanced-security%5Bbot%5D/following{/other_user}",
        "gists_url": "https://api.github.com/users/github-advanced-security%5Bbot%5D/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/github-advanced-security%5Bbot%5D/starred{/owner}{/repo}",
        "subscriptions_url": "https://api.github.com/users/github-advanced-security%5Bbot%5D/subscriptions",
        "organizations_url": "https://api.github.com/users/github-advanced-security%5Bbot%5D/orgs",
        "repos_url": "https://api.github.com/users/github-advanced-security%5Bbot%5D/repos",
        "events_url": "https://api.github.com/users/github-advanced-security%5Bbot%5D/events{/privacy}",
        "received_events_url": "https://api.github.com/users/github-advanced-security%5Bbot%5D/received_events",
        "type": "Bot",
        "user_view_type": "public",
        "site_admin": false
      },
      "created_at": "2026-04-28T21:25:16Z",
      "updated_at": "2026-04-28T21:25:16Z",
      "body": "You are seeing this message because GitHub Code Scanning has recently been set up for this repository, or this pull request contains the workflow file for the Code Scanning tool.\n\n### What Enabling Code Scanning Means:\n\n- The 'Security' tab will display more code scanning analysis results (e.g., for the default branch).\n- Depending on your configuration and choice of analysis tool, future pull requests will be annotated with code scanning analysis results.\n- You will be able to see the analysis results for the pull request's branch on this [overview](/Luis85/agentic-workflow/security/code-scanning?query=pr%3A56+is%3Aopen) once the scans have completed and the checks have passed.\n\nFor more information about GitHub Code Scanning, check out [the documentation](https://docs.github.com/code-security/code-scanning/introduction-to-code-scanning/about-code-scanning).\n",
      "author_association": "NONE",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/comments/4339170857/reactions",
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
      "id": 24966525440,
      "node_id": "HRDE_lADOSNUxQM8AAAABAw-me88AAAAF0B7yAA",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/24966525440",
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
      "created_at": "2026-04-28T21:36:57Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/56",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/56/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/56/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/56/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/56",
        "id": 4346324603,
        "node_id": "PR_kwDOSNUxQM7Wfs-y",
        "number": 56,
        "title": "chore(ci): add actionlint, zizmor, gitleaks security gates",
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
        "created_at": "2026-04-28T21:25:00Z",
        "updated_at": "2026-04-28T21:36:57Z",
        "closed_at": "2026-04-28T21:36:55Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/56",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/56",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/56.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/56.patch",
          "merged_at": "2026-04-28T21:36:55Z"
        },
        "body": "## What does this PR do?\n\nAdds three standalone GitHub Actions workflows that harden the repo outside the existing `verify` gate:\n\n| Workflow | Catches | Trigger |\n| --- | --- | --- |\n| **actionlint** | Workflow YAML schema errors, deprecated action calls, shellcheck inside `run:` blocks | PR + push to `main` (paths-filtered to `.github/`) |\n| **zizmor** | Workflow security smells: template injection, unpinned actions, excessive permissions, dangerous triggers — SARIF + build gate | PR + push to `main` (paths-filtered) + weekly schedule |\n| **gitleaks** | Committed secrets across the full git history | PR + push to `main` + weekly schedule |\n\nThe `verify` gate stays fast and deterministic; security audits live in their own workflow files per the existing rule in `docs/verify-gate.md` (\"not a security audit\"). Each gate is independently enableable / replaceable.\n\n## Type of change\n\n- [x] Workflow / process change (requires ADR if irreversible)\n\n> Reversible: each workflow is a standalone YAML file. No ADR filed.\n\n## Checklist\n\n- [x] `npm run verify` gate is green locally\n- [x] Docs and steering files updated in this PR — no \"I'll do it after\"\n  - New: `docs/security-ci.md`\n  - Updated: `docs/sink.md` (workflow registry rows), `docs/verify-gate.md` (cross-link)\n- [x] Product page updated or explicitly marked unaffected (`sites/index.html`) — unaffected\n- [x] ADR filed if this is an irreversible architectural decision — N/A (reversible)\n- [x] `workflow-state.md` updated if a stage changed — N/A\n- [x] Examples in `examples/` updated or noted as unaffected — unaffected\n\n## Notes for reviewer\n\n- **zizmor persona split:** SARIF run uses `--persona=auditor` (max signal to Security tab), the gate run uses default persona so the PR does not block on stylistic findings (e.g. unpinned major-version tags). Tighten later — see `docs/security-ci.md`.\n- **gitleaks license:** repo is public/personal, gitleaks-action is free in this configuration. If the template is adopted into a GitHub org, a `GITLEAKS_LICENSE` secret may be required.\n- **Action pinning:** workflows still reference major-version tags (`actions/checkout@v6`) consistent with the existing `verify.yml` and `pages.yml`. Pinning to SHA + Dependabot is a deliberate follow-up.\n\n## Test plan\n\n- [ ] CI: `actionlint`, `zizmor`, `gitleaks`, `Verify` all green on this PR\n- [ ] After merge: zizmor SARIF visible under repo **Security → Code scanning**\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/56/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/56/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 24966524499,
      "node_id": "CE_lADOSNUxQM8AAAABAw-me88AAAAF0B7uUw",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/24966524499",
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
      "created_at": "2026-04-28T21:36:55Z",
      "state_reason": null,
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/56",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/56/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/56/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/56/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/56",
        "id": 4346324603,
        "node_id": "PR_kwDOSNUxQM7Wfs-y",
        "number": 56,
        "title": "chore(ci): add actionlint, zizmor, gitleaks security gates",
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
        "created_at": "2026-04-28T21:25:00Z",
        "updated_at": "2026-04-28T21:36:57Z",
        "closed_at": "2026-04-28T21:36:55Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/56",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/56",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/56.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/56.patch",
          "merged_at": "2026-04-28T21:36:55Z"
        },
        "body": "## What does this PR do?\n\nAdds three standalone GitHub Actions workflows that harden the repo outside the existing `verify` gate:\n\n| Workflow | Catches | Trigger |\n| --- | --- | --- |\n| **actionlint** | Workflow YAML schema errors, deprecated action calls, shellcheck inside `run:` blocks | PR + push to `main` (paths-filtered to `.github/`) |\n| **zizmor** | Workflow security smells: template injection, unpinned actions, excessive permissions, dangerous triggers — SARIF + build gate | PR + push to `main` (paths-filtered) + weekly schedule |\n| **gitleaks** | Committed secrets across the full git history | PR + push to `main` + weekly schedule |\n\nThe `verify` gate stays fast and deterministic; security audits live in their own workflow files per the existing rule in `docs/verify-gate.md` (\"not a security audit\"). Each gate is independently enableable / replaceable.\n\n## Type of change\n\n- [x] Workflow / process change (requires ADR if irreversible)\n\n> Reversible: each workflow is a standalone YAML file. No ADR filed.\n\n## Checklist\n\n- [x] `npm run verify` gate is green locally\n- [x] Docs and steering files updated in this PR — no \"I'll do it after\"\n  - New: `docs/security-ci.md`\n  - Updated: `docs/sink.md` (workflow registry rows), `docs/verify-gate.md` (cross-link)\n- [x] Product page updated or explicitly marked unaffected (`sites/index.html`) — unaffected\n- [x] ADR filed if this is an irreversible architectural decision — N/A (reversible)\n- [x] `workflow-state.md` updated if a stage changed — N/A\n- [x] Examples in `examples/` updated or noted as unaffected — unaffected\n\n## Notes for reviewer\n\n- **zizmor persona split:** SARIF run uses `--persona=auditor` (max signal to Security tab), the gate run uses default persona so the PR does not block on stylistic findings (e.g. unpinned major-version tags). Tighten later — see `docs/security-ci.md`.\n- **gitleaks license:** repo is public/personal, gitleaks-action is free in this configuration. If the template is adopted into a GitHub org, a `GITLEAKS_LICENSE` secret may be required.\n- **Action pinning:** workflows still reference major-version tags (`actions/checkout@v6`) consistent with the existing `verify.yml` and `pages.yml`. Pinning to SHA + Dependabot is a deliberate follow-up.\n\n## Test plan\n\n- [ ] CI: `actionlint`, `zizmor`, `gitleaks`, `Verify` all green on this PR\n- [ ] After merge: zizmor SARIF visible under repo **Security → Code scanning**\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/56/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/56/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 24966524454,
      "node_id": "ME_lADOSNUxQM8AAAABAw-me88AAAAF0B7uJg",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/24966524454",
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
      "commit_id": "03e09470e5cc7601914b8e296ac212325d212052",
      "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/03e09470e5cc7601914b8e296ac212325d212052",
      "created_at": "2026-04-28T21:36:55Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/56",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/56/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/56/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/56/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/56",
        "id": 4346324603,
        "node_id": "PR_kwDOSNUxQM7Wfs-y",
        "number": 56,
        "title": "chore(ci): add actionlint, zizmor, gitleaks security gates",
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
        "created_at": "2026-04-28T21:25:00Z",
        "updated_at": "2026-04-28T21:36:57Z",
        "closed_at": "2026-04-28T21:36:55Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/56",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/56",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/56.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/56.patch",
          "merged_at": "2026-04-28T21:36:55Z"
        },
        "body": "## What does this PR do?\n\nAdds three standalone GitHub Actions workflows that harden the repo outside the existing `verify` gate:\n\n| Workflow | Catches | Trigger |\n| --- | --- | --- |\n| **actionlint** | Workflow YAML schema errors, deprecated action calls, shellcheck inside `run:` blocks | PR + push to `main` (paths-filtered to `.github/`) |\n| **zizmor** | Workflow security smells: template injection, unpinned actions, excessive permissions, dangerous triggers — SARIF + build gate | PR + push to `main` (paths-filtered) + weekly schedule |\n| **gitleaks** | Committed secrets across the full git history | PR + push to `main` + weekly schedule |\n\nThe `verify` gate stays fast and deterministic; security audits live in their own workflow files per the existing rule in `docs/verify-gate.md` (\"not a security audit\"). Each gate is independently enableable / replaceable.\n\n## Type of change\n\n- [x] Workflow / process change (requires ADR if irreversible)\n\n> Reversible: each workflow is a standalone YAML file. No ADR filed.\n\n## Checklist\n\n- [x] `npm run verify` gate is green locally\n- [x] Docs and steering files updated in this PR — no \"I'll do it after\"\n  - New: `docs/security-ci.md`\n  - Updated: `docs/sink.md` (workflow registry rows), `docs/verify-gate.md` (cross-link)\n- [x] Product page updated or explicitly marked unaffected (`sites/index.html`) — unaffected\n- [x] ADR filed if this is an irreversible architectural decision — N/A (reversible)\n- [x] `workflow-state.md` updated if a stage changed — N/A\n- [x] Examples in `examples/` updated or noted as unaffected — unaffected\n\n## Notes for reviewer\n\n- **zizmor persona split:** SARIF run uses `--persona=auditor` (max signal to Security tab), the gate run uses default persona so the PR does not block on stylistic findings (e.g. unpinned major-version tags). Tighten later — see `docs/security-ci.md`.\n- **gitleaks license:** repo is public/personal, gitleaks-action is free in this configuration. If the template is adopted into a GitHub org, a `GITLEAKS_LICENSE` secret may be required.\n- **Action pinning:** workflows still reference major-version tags (`actions/checkout@v6`) consistent with the existing `verify.yml` and `pages.yml`. Pinning to SHA + Dependabot is a deliberate follow-up.\n\n## Test plan\n\n- [ ] CI: `actionlint`, `zizmor`, `gitleaks`, `Verify` all green on this PR\n- [ ] After merge: zizmor SARIF visible under repo **Security → Code scanning**\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/56/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/56/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    }
  ],
  "reviews": [
    {
      "id": 4192548864,
      "node_id": "PRR_kwDOSNUxQM755TgA",
      "user": {
        "login": "github-advanced-security[bot]",
        "id": 62310815,
        "node_id": "MDM6Qm90NjIzMTA4MTU=",
        "avatar_url": "https://avatars.githubusercontent.com/in/57789?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/github-advanced-security%5Bbot%5D",
        "html_url": "https://github.com/apps/github-advanced-security",
        "followers_url": "https://api.github.com/users/github-advanced-security%5Bbot%5D/followers",
        "following_url": "https://api.github.com/users/github-advanced-security%5Bbot%5D/following{/other_user}",
        "gists_url": "https://api.github.com/users/github-advanced-security%5Bbot%5D/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/github-advanced-security%5Bbot%5D/starred{/owner}{/repo}",
        "subscriptions_url": "https://api.github.com/users/github-advanced-security%5Bbot%5D/subscriptions",
        "organizations_url": "https://api.github.com/users/github-advanced-security%5Bbot%5D/orgs",
        "repos_url": "https://api.github.com/users/github-advanced-security%5Bbot%5D/repos",
        "events_url": "https://api.github.com/users/github-advanced-security%5Bbot%5D/events{/privacy}",
        "received_events_url": "https://api.github.com/users/github-advanced-security%5Bbot%5D/received_events",
        "type": "Bot",
        "user_view_type": "public",
        "site_admin": false
      },
      "body": "",
      "state": "COMMENTED",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/56#pullrequestreview-4192548864",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/56",
      "author_association": "NONE",
      "_links": {
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/56#pullrequestreview-4192548864"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/56"
        }
      },
      "submitted_at": "2026-04-28T21:25:18Z",
      "commit_id": "6d89cc4a46e05312639e2258e26611038957add8"
    },
    {
      "id": 4192618349,
      "node_id": "PRR_kwDOSNUxQM755kdt",
      "user": {
        "login": "github-advanced-security[bot]",
        "id": 62310815,
        "node_id": "MDM6Qm90NjIzMTA4MTU=",
        "avatar_url": "https://avatars.githubusercontent.com/in/57789?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/github-advanced-security%5Bbot%5D",
        "html_url": "https://github.com/apps/github-advanced-security",
        "followers_url": "https://api.github.com/users/github-advanced-security%5Bbot%5D/followers",
        "following_url": "https://api.github.com/users/github-advanced-security%5Bbot%5D/following{/other_user}",
        "gists_url": "https://api.github.com/users/github-advanced-security%5Bbot%5D/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/github-advanced-security%5Bbot%5D/starred{/owner}{/repo}",
        "subscriptions_url": "https://api.github.com/users/github-advanced-security%5Bbot%5D/subscriptions",
        "organizations_url": "https://api.github.com/users/github-advanced-security%5Bbot%5D/orgs",
        "repos_url": "https://api.github.com/users/github-advanced-security%5Bbot%5D/repos",
        "events_url": "https://api.github.com/users/github-advanced-security%5Bbot%5D/events{/privacy}",
        "received_events_url": "https://api.github.com/users/github-advanced-security%5Bbot%5D/received_events",
        "type": "Bot",
        "user_view_type": "public",
        "site_admin": false
      },
      "body": "",
      "state": "COMMENTED",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/56#pullrequestreview-4192618349",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/56",
      "author_association": "NONE",
      "_links": {
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/56#pullrequestreview-4192618349"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/56"
        }
      },
      "submitted_at": "2026-04-28T21:36:13Z",
      "commit_id": "932c841b640ece0218643166be26e7fe56fc67c3"
    }
  ],
  "reviewComments": [
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3157315568",
      "pull_request_review_id": 4192548864,
      "id": 3157315568,
      "node_id": "PRRC_kwDOSNUxQM68MM_w",
      "diff_hunk": "@@ -0,0 +1,32 @@\n+name: actionlint\n+\n+on:\n+  pull_request:\n+    paths:\n+      - '.github/workflows/**'\n+      - '.github/actions/**'\n+  push:\n+    branches:\n+      - main\n+    paths:\n+      - '.github/workflows/**'\n+      - '.github/actions/**'\n+\n+permissions:\n+  contents: read\n+\n+jobs:\n+  actionlint:\n+    runs-on: ubuntu-latest\n+    steps:\n+      - name: Checkout\n+        uses: actions/checkout@v6",
      "path": ".github/workflows/actionlint.yml",
      "commit_id": "6d89cc4a46e05312639e2258e26611038957add8",
      "original_commit_id": "6d89cc4a46e05312639e2258e26611038957add8",
      "user": {
        "login": "github-advanced-security[bot]",
        "id": 62310815,
        "node_id": "MDM6Qm90NjIzMTA4MTU=",
        "avatar_url": "https://avatars.githubusercontent.com/in/57789?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/github-advanced-security%5Bbot%5D",
        "html_url": "https://github.com/apps/github-advanced-security",
        "followers_url": "https://api.github.com/users/github-advanced-security%5Bbot%5D/followers",
        "following_url": "https://api.github.com/users/github-advanced-security%5Bbot%5D/following{/other_user}",
        "gists_url": "https://api.github.com/users/github-advanced-security%5Bbot%5D/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/github-advanced-security%5Bbot%5D/starred{/owner}{/repo}",
        "subscriptions_url": "https://api.github.com/users/github-advanced-security%5Bbot%5D/subscriptions",
        "organizations_url": "https://api.github.com/users/github-advanced-security%5Bbot%5D/orgs",
        "repos_url": "https://api.github.com/users/github-advanced-security%5Bbot%5D/repos",
        "events_url": "https://api.github.com/users/github-advanced-security%5Bbot%5D/events{/privacy}",
        "received_events_url": "https://api.github.com/users/github-advanced-security%5Bbot%5D/received_events",
        "type": "Bot",
        "user_view_type": "public",
        "site_admin": false
      },
      "body": "## zizmor / \n\nunpinned action reference\n\n[Show more details](https://github.com/Luis85/agentic-workflow/security/code-scanning/3)",
      "created_at": "2026-04-28T21:25:17Z",
      "updated_at": "2026-04-28T21:25:18Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/56#discussion_r3157315568",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/56",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3157315568"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/56#discussion_r3157315568"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/56"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3157315568/reactions",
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
      "original_line": 23,
      "side": "RIGHT",
      "author_association": "NONE",
      "original_position": 23,
      "position": 1,
      "subject_type": "line"
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3157315583",
      "pull_request_review_id": 4192548864,
      "id": 3157315583,
      "node_id": "PRRC_kwDOSNUxQM68MM__",
      "diff_hunk": "@@ -0,0 +1,28 @@\n+name: gitleaks\n+\n+on:\n+  pull_request:\n+  push:\n+    branches:\n+      - main\n+  schedule:\n+    - cron: '47 5 * * 1'\n+\n+permissions:\n+  contents: read\n+\n+jobs:\n+  gitleaks:\n+    name: scan for committed secrets\n+    runs-on: ubuntu-latest\n+    steps:\n+      - name: Checkout\n+        uses: actions/checkout@v6",
      "path": ".github/workflows/gitleaks.yml",
      "commit_id": "6d89cc4a46e05312639e2258e26611038957add8",
      "original_commit_id": "6d89cc4a46e05312639e2258e26611038957add8",
      "user": {
        "login": "github-advanced-security[bot]",
        "id": 62310815,
        "node_id": "MDM6Qm90NjIzMTA4MTU=",
        "avatar_url": "https://avatars.githubusercontent.com/in/57789?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/github-advanced-security%5Bbot%5D",
        "html_url": "https://github.com/apps/github-advanced-security",
        "followers_url": "https://api.github.com/users/github-advanced-security%5Bbot%5D/followers",
        "following_url": "https://api.github.com/users/github-advanced-security%5Bbot%5D/following{/other_user}",
        "gists_url": "https://api.github.com/users/github-advanced-security%5Bbot%5D/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/github-advanced-security%5Bbot%5D/starred{/owner}{/repo}",
        "subscriptions_url": "https://api.github.com/users/github-advanced-security%5Bbot%5D/subscriptions",
        "organizations_url": "https://api.github.com/users/github-advanced-security%5Bbot%5D/orgs",
        "repos_url": "https://api.github.com/users/github-advanced-security%5Bbot%5D/repos",
        "events_url": "https://api.github.com/users/github-advanced-security%5Bbot%5D/events{/privacy}",
        "received_events_url": "https://api.github.com/users/github-advanced-security%5Bbot%5D/received_events",
        "type": "Bot",
        "user_view_type": "public",
        "site_admin": false
      },
      "body": "## zizmor / \n\nunpinned action reference\n\n[Show more details](https://github.com/Luis85/agentic-workflow/security/code-scanning/6)",
      "created_at": "2026-04-28T21:25:17Z",
      "updated_at": "2026-04-28T21:25:18Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/56#discussion_r3157315583",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/56",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3157315583"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/56#discussion_r3157315583"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/56"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3157315583/reactions",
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
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3157315591",
      "pull_request_review_id": 4192548864,
      "id": 3157315591,
      "node_id": "PRRC_kwDOSNUxQM68MNAH",
      "diff_hunk": "@@ -0,0 +1,28 @@\n+name: gitleaks\n+\n+on:\n+  pull_request:\n+  push:\n+    branches:\n+      - main\n+  schedule:\n+    - cron: '47 5 * * 1'\n+\n+permissions:\n+  contents: read\n+\n+jobs:\n+  gitleaks:\n+    name: scan for committed secrets\n+    runs-on: ubuntu-latest\n+    steps:\n+      - name: Checkout\n+        uses: actions/checkout@v6\n+        with:\n+          fetch-depth: 0\n+          persist-credentials: false\n+\n+      - name: Run gitleaks\n+        uses: gitleaks/gitleaks-action@v2",
      "path": ".github/workflows/gitleaks.yml",
      "commit_id": "6d89cc4a46e05312639e2258e26611038957add8",
      "original_commit_id": "6d89cc4a46e05312639e2258e26611038957add8",
      "user": {
        "login": "github-advanced-security[bot]",
        "id": 62310815,
        "node_id": "MDM6Qm90NjIzMTA4MTU=",
        "avatar_url": "https://avatars.githubusercontent.com/in/57789?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/github-advanced-security%5Bbot%5D",
        "html_url": "https://github.com/apps/github-advanced-security",
        "followers_url": "https://api.github.com/users/github-advanced-security%5Bbot%5D/followers",
        "following_url": "https://api.github.com/users/github-advanced-security%5Bbot%5D/following{/other_user}",
        "gists_url": "https://api.github.com/users/github-advanced-security%5Bbot%5D/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/github-advanced-security%5Bbot%5D/starred{/owner}{/repo}",
        "subscriptions_url": "https://api.github.com/users/github-advanced-security%5Bbot%5D/subscriptions",
        "organizations_url": "https://api.github.com/users/github-advanced-security%5Bbot%5D/orgs",
        "repos_url": "https://api.github.com/users/github-advanced-security%5Bbot%5D/repos",
        "events_url": "https://api.github.com/users/github-advanced-security%5Bbot%5D/events{/privacy}",
        "received_events_url": "https://api.github.com/users/github-advanced-security%5Bbot%5D/received_events",
        "type": "Bot",
        "user_view_type": "public",
        "site_admin": false
      },
      "body": "## zizmor / \n\nunpinned action reference\n\n[Show more details](https://github.com/Luis85/agentic-workflow/security/code-scanning/7)",
      "created_at": "2026-04-28T21:25:17Z",
      "updated_at": "2026-04-28T21:25:18Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/56#discussion_r3157315591",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/56",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3157315591"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/56#discussion_r3157315591"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/56"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3157315591/reactions",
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
      "original_line": 26,
      "side": "RIGHT",
      "author_association": "NONE",
      "original_position": 26,
      "position": 1,
      "subject_type": "line"
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3157315596",
      "pull_request_review_id": 4192548864,
      "id": 3157315596,
      "node_id": "PRRC_kwDOSNUxQM68MNAM",
      "diff_hunk": "@@ -0,0 +1,49 @@\n+name: zizmor\n+\n+on:\n+  pull_request:\n+    paths:\n+      - '.github/workflows/**'\n+      - '.github/actions/**'\n+  push:\n+    branches:\n+      - main\n+    paths:\n+      - '.github/workflows/**'\n+      - '.github/actions/**'\n+  schedule:\n+    - cron: '23 5 * * 1'\n+\n+permissions:\n+  contents: read\n+  security-events: write\n+\n+jobs:\n+  zizmor:\n+    name: zizmor static analysis\n+    runs-on: ubuntu-latest\n+    steps:\n+      - name: Checkout\n+        uses: actions/checkout@v6",
      "path": ".github/workflows/zizmor.yml",
      "commit_id": "6d89cc4a46e05312639e2258e26611038957add8",
      "original_commit_id": "6d89cc4a46e05312639e2258e26611038957add8",
      "user": {
        "login": "github-advanced-security[bot]",
        "id": 62310815,
        "node_id": "MDM6Qm90NjIzMTA4MTU=",
        "avatar_url": "https://avatars.githubusercontent.com/in/57789?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/github-advanced-security%5Bbot%5D",
        "html_url": "https://github.com/apps/github-advanced-security",
        "followers_url": "https://api.github.com/users/github-advanced-security%5Bbot%5D/followers",
        "following_url": "https://api.github.com/users/github-advanced-security%5Bbot%5D/following{/other_user}",
        "gists_url": "https://api.github.com/users/github-advanced-security%5Bbot%5D/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/github-advanced-security%5Bbot%5D/starred{/owner}{/repo}",
        "subscriptions_url": "https://api.github.com/users/github-advanced-security%5Bbot%5D/subscriptions",
        "organizations_url": "https://api.github.com/users/github-advanced-security%5Bbot%5D/orgs",
        "repos_url": "https://api.github.com/users/github-advanced-security%5Bbot%5D/repos",
        "events_url": "https://api.github.com/users/github-advanced-security%5Bbot%5D/events{/privacy}",
        "received_events_url": "https://api.github.com/users/github-advanced-security%5Bbot%5D/received_events",
        "type": "Bot",
        "user_view_type": "public",
        "site_admin": false
      },
      "body": "## zizmor / \n\nunpinned action reference\n\n[Show more details](https://github.com/Luis85/agentic-workflow/security/code-scanning/24)",
      "created_at": "2026-04-28T21:25:17Z",
      "updated_at": "2026-04-28T21:25:18Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/56#discussion_r3157315596",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/56",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3157315596"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/56#discussion_r3157315596"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/56"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3157315596/reactions",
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
      "original_line": 27,
      "side": "RIGHT",
      "author_association": "NONE",
      "original_position": 27,
      "position": 1,
      "subject_type": "line"
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3157315603",
      "pull_request_review_id": 4192548864,
      "id": 3157315603,
      "node_id": "PRRC_kwDOSNUxQM68MNAT",
      "diff_hunk": "@@ -0,0 +1,49 @@\n+name: zizmor\n+\n+on:\n+  pull_request:\n+    paths:\n+      - '.github/workflows/**'\n+      - '.github/actions/**'\n+  push:\n+    branches:\n+      - main\n+    paths:\n+      - '.github/workflows/**'\n+      - '.github/actions/**'\n+  schedule:\n+    - cron: '23 5 * * 1'\n+\n+permissions:\n+  contents: read\n+  security-events: write\n+\n+jobs:\n+  zizmor:\n+    name: zizmor static analysis\n+    runs-on: ubuntu-latest\n+    steps:\n+      - name: Checkout\n+        uses: actions/checkout@v6\n+        with:\n+          persist-credentials: false\n+\n+      - name: Install uv\n+        uses: astral-sh/setup-uv@v6",
      "path": ".github/workflows/zizmor.yml",
      "commit_id": "6d89cc4a46e05312639e2258e26611038957add8",
      "original_commit_id": "6d89cc4a46e05312639e2258e26611038957add8",
      "user": {
        "login": "github-advanced-security[bot]",
        "id": 62310815,
        "node_id": "MDM6Qm90NjIzMTA4MTU=",
        "avatar_url": "https://avatars.githubusercontent.com/in/57789?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/github-advanced-security%5Bbot%5D",
        "html_url": "https://github.com/apps/github-advanced-security",
        "followers_url": "https://api.github.com/users/github-advanced-security%5Bbot%5D/followers",
        "following_url": "https://api.github.com/users/github-advanced-security%5Bbot%5D/following{/other_user}",
        "gists_url": "https://api.github.com/users/github-advanced-security%5Bbot%5D/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/github-advanced-security%5Bbot%5D/starred{/owner}{/repo}",
        "subscriptions_url": "https://api.github.com/users/github-advanced-security%5Bbot%5D/subscriptions",
        "organizations_url": "https://api.github.com/users/github-advanced-security%5Bbot%5D/orgs",
        "repos_url": "https://api.github.com/users/github-advanced-security%5Bbot%5D/repos",
        "events_url": "https://api.github.com/users/github-advanced-security%5Bbot%5D/events{/privacy}",
        "received_events_url": "https://api.github.com/users/github-advanced-security%5Bbot%5D/received_events",
        "type": "Bot",
        "user_view_type": "public",
        "site_admin": false
      },
      "body": "## zizmor / \n\nunpinned action reference\n\n[Show more details](https://github.com/Luis85/agentic-workflow/security/code-scanning/25)",
      "created_at": "2026-04-28T21:25:17Z",
      "updated_at": "2026-04-28T21:25:18Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/56#discussion_r3157315603",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/56",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3157315603"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/56#discussion_r3157315603"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/56"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3157315603/reactions",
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
      "original_line": 32,
      "side": "RIGHT",
      "author_association": "NONE",
      "original_position": 32,
      "position": 1,
      "subject_type": "line"
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3157315616",
      "pull_request_review_id": 4192548864,
      "id": 3157315616,
      "node_id": "PRRC_kwDOSNUxQM68MNAg",
      "diff_hunk": "@@ -0,0 +1,49 @@\n+name: zizmor\n+\n+on:\n+  pull_request:\n+    paths:\n+      - '.github/workflows/**'\n+      - '.github/actions/**'\n+  push:\n+    branches:\n+      - main\n+    paths:\n+      - '.github/workflows/**'\n+      - '.github/actions/**'\n+  schedule:\n+    - cron: '23 5 * * 1'\n+\n+permissions:\n+  contents: read\n+  security-events: write\n+\n+jobs:\n+  zizmor:\n+    name: zizmor static analysis\n+    runs-on: ubuntu-latest\n+    steps:\n+      - name: Checkout\n+        uses: actions/checkout@v6\n+        with:\n+          persist-credentials: false\n+\n+      - name: Install uv\n+        uses: astral-sh/setup-uv@v6\n+\n+      - name: Run zizmor (SARIF for Security tab)\n+        run: uvx zizmor --persona=auditor --format=sarif . > zizmor.sarif\n+        continue-on-error: true\n+        env:\n+          GH_TOKEN: ${{ secrets.GITHUB_TOKEN }}\n+\n+      - name: Upload SARIF\n+        uses: github/codeql-action/upload-sarif@v3",
      "path": ".github/workflows/zizmor.yml",
      "commit_id": "6d89cc4a46e05312639e2258e26611038957add8",
      "original_commit_id": "6d89cc4a46e05312639e2258e26611038957add8",
      "user": {
        "login": "github-advanced-security[bot]",
        "id": 62310815,
        "node_id": "MDM6Qm90NjIzMTA4MTU=",
        "avatar_url": "https://avatars.githubusercontent.com/in/57789?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/github-advanced-security%5Bbot%5D",
        "html_url": "https://github.com/apps/github-advanced-security",
        "followers_url": "https://api.github.com/users/github-advanced-security%5Bbot%5D/followers",
        "following_url": "https://api.github.com/users/github-advanced-security%5Bbot%5D/following{/other_user}",
        "gists_url": "https://api.github.com/users/github-advanced-security%5Bbot%5D/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/github-advanced-security%5Bbot%5D/starred{/owner}{/repo}",
        "subscriptions_url": "https://api.github.com/users/github-advanced-security%5Bbot%5D/subscriptions",
        "organizations_url": "https://api.github.com/users/github-advanced-security%5Bbot%5D/orgs",
        "repos_url": "https://api.github.com/users/github-advanced-security%5Bbot%5D/repos",
        "events_url": "https://api.github.com/users/github-advanced-security%5Bbot%5D/events{/privacy}",
        "received_events_url": "https://api.github.com/users/github-advanced-security%5Bbot%5D/received_events",
        "type": "Bot",
        "user_view_type": "public",
        "site_admin": false
      },
      "body": "## zizmor / \n\nunpinned action reference\n\n[Show more details](https://github.com/Luis85/agentic-workflow/security/code-scanning/26)",
      "created_at": "2026-04-28T21:25:17Z",
      "updated_at": "2026-04-28T21:25:18Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/56#discussion_r3157315616",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/56",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3157315616"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/56#discussion_r3157315616"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/56"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3157315616/reactions",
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
      "original_line": 41,
      "side": "RIGHT",
      "author_association": "NONE",
      "original_position": 41,
      "position": 1,
      "subject_type": "line"
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3157315629",
      "pull_request_review_id": 4192548864,
      "id": 3157315629,
      "node_id": "PRRC_kwDOSNUxQM68MNAt",
      "diff_hunk": "@@ -0,0 +1,49 @@\n+name: zizmor\n+\n+on:\n+  pull_request:\n+    paths:\n+      - '.github/workflows/**'\n+      - '.github/actions/**'\n+  push:\n+    branches:\n+      - main\n+    paths:\n+      - '.github/workflows/**'\n+      - '.github/actions/**'\n+  schedule:\n+    - cron: '23 5 * * 1'\n+\n+permissions:\n+  contents: read\n+  security-events: write",
      "path": ".github/workflows/zizmor.yml",
      "commit_id": "932c841b640ece0218643166be26e7fe56fc67c3",
      "original_commit_id": "6d89cc4a46e05312639e2258e26611038957add8",
      "user": {
        "login": "github-advanced-security[bot]",
        "id": 62310815,
        "node_id": "MDM6Qm90NjIzMTA4MTU=",
        "avatar_url": "https://avatars.githubusercontent.com/in/57789?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/github-advanced-security%5Bbot%5D",
        "html_url": "https://github.com/apps/github-advanced-security",
        "followers_url": "https://api.github.com/users/github-advanced-security%5Bbot%5D/followers",
        "following_url": "https://api.github.com/users/github-advanced-security%5Bbot%5D/following{/other_user}",
        "gists_url": "https://api.github.com/users/github-advanced-security%5Bbot%5D/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/github-advanced-security%5Bbot%5D/starred{/owner}{/repo}",
        "subscriptions_url": "https://api.github.com/users/github-advanced-security%5Bbot%5D/subscriptions",
        "organizations_url": "https://api.github.com/users/github-advanced-security%5Bbot%5D/orgs",
        "repos_url": "https://api.github.com/users/github-advanced-security%5Bbot%5D/repos",
        "events_url": "https://api.github.com/users/github-advanced-security%5Bbot%5D/events{/privacy}",
        "received_events_url": "https://api.github.com/users/github-advanced-security%5Bbot%5D/received_events",
        "type": "Bot",
        "user_view_type": "public",
        "site_admin": false
      },
      "body": "## zizmor / \n\noverly broad permissions\n\n[Show more details](https://github.com/Luis85/agentic-workflow/security/code-scanning/23)",
      "created_at": "2026-04-28T21:25:17Z",
      "updated_at": "2026-04-28T21:25:18Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/56#discussion_r3157315629",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/56",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3157315629"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/56#discussion_r3157315629"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/56"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3157315629/reactions",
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
      "line": 19,
      "original_line": 19,
      "side": "RIGHT",
      "author_association": "NONE",
      "original_position": 19,
      "position": 19,
      "subject_type": "line"
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3157315639",
      "pull_request_review_id": 4192548864,
      "id": 3157315639,
      "node_id": "PRRC_kwDOSNUxQM68MNA3",
      "diff_hunk": "@@ -0,0 +1,32 @@\n+name: actionlint\n+\n+on:\n+  pull_request:\n+    paths:\n+      - '.github/workflows/**'\n+      - '.github/actions/**'\n+  push:\n+    branches:\n+      - main\n+    paths:\n+      - '.github/workflows/**'\n+      - '.github/actions/**'",
      "path": ".github/workflows/actionlint.yml",
      "commit_id": "932c841b640ece0218643166be26e7fe56fc67c3",
      "original_commit_id": "6d89cc4a46e05312639e2258e26611038957add8",
      "user": {
        "login": "github-advanced-security[bot]",
        "id": 62310815,
        "node_id": "MDM6Qm90NjIzMTA4MTU=",
        "avatar_url": "https://avatars.githubusercontent.com/in/57789?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/github-advanced-security%5Bbot%5D",
        "html_url": "https://github.com/apps/github-advanced-security",
        "followers_url": "https://api.github.com/users/github-advanced-security%5Bbot%5D/followers",
        "following_url": "https://api.github.com/users/github-advanced-security%5Bbot%5D/following{/other_user}",
        "gists_url": "https://api.github.com/users/github-advanced-security%5Bbot%5D/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/github-advanced-security%5Bbot%5D/starred{/owner}{/repo}",
        "subscriptions_url": "https://api.github.com/users/github-advanced-security%5Bbot%5D/subscriptions",
        "organizations_url": "https://api.github.com/users/github-advanced-security%5Bbot%5D/orgs",
        "repos_url": "https://api.github.com/users/github-advanced-security%5Bbot%5D/repos",
        "events_url": "https://api.github.com/users/github-advanced-security%5Bbot%5D/events{/privacy}",
        "received_events_url": "https://api.github.com/users/github-advanced-security%5Bbot%5D/received_events",
        "type": "Bot",
        "user_view_type": "public",
        "site_admin": false
      },
      "body": "## zizmor / \n\ninsufficient job-level concurrency limits\n\n[Show more details](https://github.com/Luis85/agentic-workflow/security/code-scanning/5)",
      "created_at": "2026-04-28T21:25:17Z",
      "updated_at": "2026-04-28T21:25:18Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/56#discussion_r3157315639",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/56",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3157315639"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/56#discussion_r3157315639"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/56"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3157315639/reactions",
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
      "start_line": 3,
      "original_start_line": 3,
      "start_side": "RIGHT",
      "line": 13,
      "original_line": 13,
      "side": "RIGHT",
      "author_association": "NONE",
      "original_position": 13,
      "position": 13,
      "subject_type": "line"
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3157315652",
      "pull_request_review_id": 4192548864,
      "id": 3157315652,
      "node_id": "PRRC_kwDOSNUxQM68MNBE",
      "diff_hunk": "@@ -0,0 +1,32 @@\n+name: actionlint\n+\n+on:\n+  pull_request:\n+    paths:\n+      - '.github/workflows/**'\n+      - '.github/actions/**'\n+  push:\n+    branches:\n+      - main\n+    paths:\n+      - '.github/workflows/**'\n+      - '.github/actions/**'\n+\n+permissions:\n+  contents: read\n+\n+jobs:\n+  actionlint:",
      "path": ".github/workflows/actionlint.yml",
      "commit_id": "932c841b640ece0218643166be26e7fe56fc67c3",
      "original_commit_id": "6d89cc4a46e05312639e2258e26611038957add8",
      "user": {
        "login": "github-advanced-security[bot]",
        "id": 62310815,
        "node_id": "MDM6Qm90NjIzMTA4MTU=",
        "avatar_url": "https://avatars.githubusercontent.com/in/57789?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/github-advanced-security%5Bbot%5D",
        "html_url": "https://github.com/apps/github-advanced-security",
        "followers_url": "https://api.github.com/users/github-advanced-security%5Bbot%5D/followers",
        "following_url": "https://api.github.com/users/github-advanced-security%5Bbot%5D/following{/other_user}",
        "gists_url": "https://api.github.com/users/github-advanced-security%5Bbot%5D/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/github-advanced-security%5Bbot%5D/starred{/owner}{/repo}",
        "subscriptions_url": "https://api.github.com/users/github-advanced-security%5Bbot%5D/subscriptions",
        "organizations_url": "https://api.github.com/users/github-advanced-security%5Bbot%5D/orgs",
        "repos_url": "https://api.github.com/users/github-advanced-security%5Bbot%5D/repos",
        "events_url": "https://api.github.com/users/github-advanced-security%5Bbot%5D/events{/privacy}",
        "received_events_url": "https://api.github.com/users/github-advanced-security%5Bbot%5D/received_events",
        "type": "Bot",
        "user_view_type": "public",
        "site_admin": false
      },
      "body": "## zizmor / \n\nworkflow or action definition without a name\n\n[Show more details](https://github.com/Luis85/agentic-workflow/security/code-scanning/4)",
      "created_at": "2026-04-28T21:25:18Z",
      "updated_at": "2026-04-28T21:25:18Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/56#discussion_r3157315652",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/56",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3157315652"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/56#discussion_r3157315652"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/56"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3157315652/reactions",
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
      "line": 19,
      "original_line": 19,
      "side": "RIGHT",
      "author_association": "NONE",
      "original_position": 19,
      "position": 19,
      "subject_type": "line"
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3157315667",
      "pull_request_review_id": 4192548864,
      "id": 3157315667,
      "node_id": "PRRC_kwDOSNUxQM68MNBT",
      "diff_hunk": "@@ -0,0 +1,32 @@\n+name: actionlint\n+\n+on:\n+  pull_request:\n+    paths:\n+      - '.github/workflows/**'\n+      - '.github/actions/**'\n+  push:\n+    branches:\n+      - main\n+    paths:\n+      - '.github/workflows/**'\n+      - '.github/actions/**'\n+\n+permissions:\n+  contents: read\n+\n+jobs:\n+  actionlint:\n+    runs-on: ubuntu-latest\n+    steps:\n+      - name: Checkout\n+        uses: actions/checkout@v6",
      "path": ".github/workflows/actionlint.yml",
      "commit_id": "6d89cc4a46e05312639e2258e26611038957add8",
      "original_commit_id": "6d89cc4a46e05312639e2258e26611038957add8",
      "user": {
        "login": "github-advanced-security[bot]",
        "id": 62310815,
        "node_id": "MDM6Qm90NjIzMTA4MTU=",
        "avatar_url": "https://avatars.githubusercontent.com/in/57789?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/github-advanced-security%5Bbot%5D",
        "html_url": "https://github.com/apps/github-advanced-security",
        "followers_url": "https://api.github.com/users/github-advanced-security%5Bbot%5D/followers",
        "following_url": "https://api.github.com/users/github-advanced-security%5Bbot%5D/following{/other_user}",
        "gists_url": "https://api.github.com/users/github-advanced-security%5Bbot%5D/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/github-advanced-security%5Bbot%5D/starred{/owner}{/repo}",
        "subscriptions_url": "https://api.github.com/users/github-advanced-security%5Bbot%5D/subscriptions",
        "organizations_url": "https://api.github.com/users/github-advanced-security%5Bbot%5D/orgs",
        "repos_url": "https://api.github.com/users/github-advanced-security%5Bbot%5D/repos",
        "events_url": "https://api.github.com/users/github-advanced-security%5Bbot%5D/events{/privacy}",
        "received_events_url": "https://api.github.com/users/github-advanced-security%5Bbot%5D/received_events",
        "type": "Bot",
        "user_view_type": "public",
        "site_admin": false
      },
      "body": "## zizmor / \n\ncredential persistence through GitHub Actions artifacts\n\n[Show more details](https://github.com/Luis85/agentic-workflow/security/code-scanning/1)",
      "created_at": "2026-04-28T21:25:18Z",
      "updated_at": "2026-04-28T21:25:18Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/56#discussion_r3157315667",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/56",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3157315667"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/56#discussion_r3157315667"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/56"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3157315667/reactions",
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
      "original_start_line": 22,
      "start_side": "RIGHT",
      "line": null,
      "original_line": 23,
      "side": "RIGHT",
      "author_association": "NONE",
      "original_position": 23,
      "position": 1,
      "subject_type": "line"
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3157315680",
      "pull_request_review_id": 4192548864,
      "id": 3157315680,
      "node_id": "PRRC_kwDOSNUxQM68MNBg",
      "diff_hunk": "@@ -0,0 +1,32 @@\n+name: actionlint\n+\n+on:\n+  pull_request:\n+    paths:\n+      - '.github/workflows/**'\n+      - '.github/actions/**'\n+  push:\n+    branches:\n+      - main\n+    paths:\n+      - '.github/workflows/**'\n+      - '.github/actions/**'\n+\n+permissions:\n+  contents: read\n+\n+jobs:\n+  actionlint:\n+    runs-on: ubuntu-latest\n+    steps:\n+      - name: Checkout\n+        uses: actions/checkout@v6\n+\n+      - name: Download actionlint\n+        id: download\n+        shell: bash\n+        run: bash <(curl -fsSL https://raw.githubusercontent.com/rhysd/actionlint/main/scripts/download-actionlint.bash)\n+\n+      - name: Run actionlint\n+        shell: bash\n+        run: ${{ steps.download.outputs.executable }} -color",
      "path": ".github/workflows/actionlint.yml",
      "commit_id": "6d89cc4a46e05312639e2258e26611038957add8",
      "original_commit_id": "6d89cc4a46e05312639e2258e26611038957add8",
      "user": {
        "login": "github-advanced-security[bot]",
        "id": 62310815,
        "node_id": "MDM6Qm90NjIzMTA4MTU=",
        "avatar_url": "https://avatars.githubusercontent.com/in/57789?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/github-advanced-security%5Bbot%5D",
        "html_url": "https://github.com/apps/github-advanced-security",
        "followers_url": "https://api.github.com/users/github-advanced-security%5Bbot%5D/followers",
        "following_url": "https://api.github.com/users/github-advanced-security%5Bbot%5D/following{/other_user}",
        "gists_url": "https://api.github.com/users/github-advanced-security%5Bbot%5D/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/github-advanced-security%5Bbot%5D/starred{/owner}{/repo}",
        "subscriptions_url": "https://api.github.com/users/github-advanced-security%5Bbot%5D/subscriptions",
        "organizations_url": "https://api.github.com/users/github-advanced-security%5Bbot%5D/orgs",
        "repos_url": "https://api.github.com/users/github-advanced-security%5Bbot%5D/repos",
        "events_url": "https://api.github.com/users/github-advanced-security%5Bbot%5D/events{/privacy}",
        "received_events_url": "https://api.github.com/users/github-advanced-security%5Bbot%5D/received_events",
        "type": "Bot",
        "user_view_type": "public",
        "site_admin": false
      },
      "body": "## zizmor / \n\ncode injection via template expansion\n\n[Show more details](https://github.com/Luis85/agentic-workflow/security/code-scanning/2)",
      "created_at": "2026-04-28T21:25:18Z",
      "updated_at": "2026-04-28T21:25:18Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/56#discussion_r3157315680",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/56",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3157315680"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/56#discussion_r3157315680"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/56"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3157315680/reactions",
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
      "original_line": 32,
      "side": "RIGHT",
      "author_association": "NONE",
      "original_position": 32,
      "position": 1,
      "subject_type": "line"
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3157315691",
      "pull_request_review_id": 4192548864,
      "id": 3157315691,
      "node_id": "PRRC_kwDOSNUxQM68MNBr",
      "diff_hunk": "@@ -0,0 +1,28 @@\n+name: gitleaks\n+\n+on:\n+  pull_request:\n+  push:\n+    branches:\n+      - main\n+  schedule:\n+    - cron: '47 5 * * 1'",
      "path": ".github/workflows/gitleaks.yml",
      "commit_id": "932c841b640ece0218643166be26e7fe56fc67c3",
      "original_commit_id": "6d89cc4a46e05312639e2258e26611038957add8",
      "user": {
        "login": "github-advanced-security[bot]",
        "id": 62310815,
        "node_id": "MDM6Qm90NjIzMTA4MTU=",
        "avatar_url": "https://avatars.githubusercontent.com/in/57789?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/github-advanced-security%5Bbot%5D",
        "html_url": "https://github.com/apps/github-advanced-security",
        "followers_url": "https://api.github.com/users/github-advanced-security%5Bbot%5D/followers",
        "following_url": "https://api.github.com/users/github-advanced-security%5Bbot%5D/following{/other_user}",
        "gists_url": "https://api.github.com/users/github-advanced-security%5Bbot%5D/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/github-advanced-security%5Bbot%5D/starred{/owner}{/repo}",
        "subscriptions_url": "https://api.github.com/users/github-advanced-security%5Bbot%5D/subscriptions",
        "organizations_url": "https://api.github.com/users/github-advanced-security%5Bbot%5D/orgs",
        "repos_url": "https://api.github.com/users/github-advanced-security%5Bbot%5D/repos",
        "events_url": "https://api.github.com/users/github-advanced-security%5Bbot%5D/events{/privacy}",
        "received_events_url": "https://api.github.com/users/github-advanced-security%5Bbot%5D/received_events",
        "type": "Bot",
        "user_view_type": "public",
        "site_admin": false
      },
      "body": "## zizmor / \n\ninsufficient job-level concurrency limits\n\n[Show more details](https://github.com/Luis85/agentic-workflow/security/code-scanning/8)",
      "created_at": "2026-04-28T21:25:18Z",
      "updated_at": "2026-04-28T21:25:18Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/56#discussion_r3157315691",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/56",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3157315691"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/56#discussion_r3157315691"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/56"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3157315691/reactions",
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
      "start_line": 3,
      "original_start_line": 3,
      "start_side": "RIGHT",
      "line": 9,
      "original_line": 9,
      "side": "RIGHT",
      "author_association": "NONE",
      "original_position": 9,
      "position": 9,
      "subject_type": "line"
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3157315705",
      "pull_request_review_id": 4192548864,
      "id": 3157315705,
      "node_id": "PRRC_kwDOSNUxQM68MNB5",
      "diff_hunk": "@@ -0,0 +1,49 @@\n+name: zizmor\n+\n+on:\n+  pull_request:\n+    paths:\n+      - '.github/workflows/**'\n+      - '.github/actions/**'\n+  push:\n+    branches:\n+      - main\n+    paths:\n+      - '.github/workflows/**'\n+      - '.github/actions/**'\n+  schedule:\n+    - cron: '23 5 * * 1'",
      "path": ".github/workflows/zizmor.yml",
      "commit_id": "932c841b640ece0218643166be26e7fe56fc67c3",
      "original_commit_id": "6d89cc4a46e05312639e2258e26611038957add8",
      "user": {
        "login": "github-advanced-security[bot]",
        "id": 62310815,
        "node_id": "MDM6Qm90NjIzMTA4MTU=",
        "avatar_url": "https://avatars.githubusercontent.com/in/57789?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/github-advanced-security%5Bbot%5D",
        "html_url": "https://github.com/apps/github-advanced-security",
        "followers_url": "https://api.github.com/users/github-advanced-security%5Bbot%5D/followers",
        "following_url": "https://api.github.com/users/github-advanced-security%5Bbot%5D/following{/other_user}",
        "gists_url": "https://api.github.com/users/github-advanced-security%5Bbot%5D/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/github-advanced-security%5Bbot%5D/starred{/owner}{/repo}",
        "subscriptions_url": "https://api.github.com/users/github-advanced-security%5Bbot%5D/subscriptions",
        "organizations_url": "https://api.github.com/users/github-advanced-security%5Bbot%5D/orgs",
        "repos_url": "https://api.github.com/users/github-advanced-security%5Bbot%5D/repos",
        "events_url": "https://api.github.com/users/github-advanced-security%5Bbot%5D/events{/privacy}",
        "received_events_url": "https://api.github.com/users/github-advanced-security%5Bbot%5D/received_events",
        "type": "Bot",
        "user_view_type": "public",
        "site_admin": false
      },
      "body": "## zizmor / \n\ninsufficient job-level concurrency limits\n\n[Show more details](https://github.com/Luis85/agentic-workflow/security/code-scanning/28)",
      "created_at": "2026-04-28T21:25:18Z",
      "updated_at": "2026-04-28T21:25:18Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/56#discussion_r3157315705",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/56",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3157315705"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/56#discussion_r3157315705"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/56"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3157315705/reactions",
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
      "start_line": 3,
      "original_start_line": 3,
      "start_side": "RIGHT",
      "line": 15,
      "original_line": 15,
      "side": "RIGHT",
      "author_association": "NONE",
      "original_position": 15,
      "position": 15,
      "subject_type": "line"
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3157315718",
      "pull_request_review_id": 4192548864,
      "id": 3157315718,
      "node_id": "PRRC_kwDOSNUxQM68MNCG",
      "diff_hunk": "@@ -0,0 +1,49 @@\n+name: zizmor\n+\n+on:\n+  pull_request:\n+    paths:\n+      - '.github/workflows/**'\n+      - '.github/actions/**'\n+  push:\n+    branches:\n+      - main\n+    paths:\n+      - '.github/workflows/**'\n+      - '.github/actions/**'\n+  schedule:\n+    - cron: '23 5 * * 1'\n+\n+permissions:\n+  contents: read\n+  security-events: write",
      "path": ".github/workflows/zizmor.yml",
      "commit_id": "932c841b640ece0218643166be26e7fe56fc67c3",
      "original_commit_id": "6d89cc4a46e05312639e2258e26611038957add8",
      "user": {
        "login": "github-advanced-security[bot]",
        "id": 62310815,
        "node_id": "MDM6Qm90NjIzMTA4MTU=",
        "avatar_url": "https://avatars.githubusercontent.com/in/57789?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/github-advanced-security%5Bbot%5D",
        "html_url": "https://github.com/apps/github-advanced-security",
        "followers_url": "https://api.github.com/users/github-advanced-security%5Bbot%5D/followers",
        "following_url": "https://api.github.com/users/github-advanced-security%5Bbot%5D/following{/other_user}",
        "gists_url": "https://api.github.com/users/github-advanced-security%5Bbot%5D/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/github-advanced-security%5Bbot%5D/starred{/owner}{/repo}",
        "subscriptions_url": "https://api.github.com/users/github-advanced-security%5Bbot%5D/subscriptions",
        "organizations_url": "https://api.github.com/users/github-advanced-security%5Bbot%5D/orgs",
        "repos_url": "https://api.github.com/users/github-advanced-security%5Bbot%5D/repos",
        "events_url": "https://api.github.com/users/github-advanced-security%5Bbot%5D/events{/privacy}",
        "received_events_url": "https://api.github.com/users/github-advanced-security%5Bbot%5D/received_events",
        "type": "Bot",
        "user_view_type": "public",
        "site_admin": false
      },
      "body": "## zizmor / \n\npermissions without explanatory comments\n\n[Show more details](https://github.com/Luis85/agentic-workflow/security/code-scanning/27)",
      "created_at": "2026-04-28T21:25:18Z",
      "updated_at": "2026-04-28T21:25:18Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/56#discussion_r3157315718",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/56",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3157315718"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/56#discussion_r3157315718"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/56"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3157315718/reactions",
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
      "line": 19,
      "original_line": 19,
      "side": "RIGHT",
      "author_association": "NONE",
      "original_position": 19,
      "position": 19,
      "subject_type": "line"
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3157368192",
      "pull_request_review_id": 4192618349,
      "id": 3157368192,
      "node_id": "PRRC_kwDOSNUxQM68MZ2A",
      "diff_hunk": "@@ -0,0 +1,37 @@\n+name: actionlint\n+\n+on:\n+  pull_request:\n+    paths:\n+      - '.github/workflows/**'\n+      - '.github/actions/**'\n+  push:\n+    branches:\n+      - main\n+    paths:\n+      - '.github/workflows/**'\n+      - '.github/actions/**'\n+\n+permissions:\n+  contents: read\n+\n+jobs:\n+  actionlint:",
      "path": ".github/workflows/actionlint.yml",
      "commit_id": "932c841b640ece0218643166be26e7fe56fc67c3",
      "original_commit_id": "932c841b640ece0218643166be26e7fe56fc67c3",
      "user": {
        "login": "github-advanced-security[bot]",
        "id": 62310815,
        "node_id": "MDM6Qm90NjIzMTA4MTU=",
        "avatar_url": "https://avatars.githubusercontent.com/in/57789?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/github-advanced-security%5Bbot%5D",
        "html_url": "https://github.com/apps/github-advanced-security",
        "followers_url": "https://api.github.com/users/github-advanced-security%5Bbot%5D/followers",
        "following_url": "https://api.github.com/users/github-advanced-security%5Bbot%5D/following{/other_user}",
        "gists_url": "https://api.github.com/users/github-advanced-security%5Bbot%5D/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/github-advanced-security%5Bbot%5D/starred{/owner}{/repo}",
        "subscriptions_url": "https://api.github.com/users/github-advanced-security%5Bbot%5D/subscriptions",
        "organizations_url": "https://api.github.com/users/github-advanced-security%5Bbot%5D/orgs",
        "repos_url": "https://api.github.com/users/github-advanced-security%5Bbot%5D/repos",
        "events_url": "https://api.github.com/users/github-advanced-security%5Bbot%5D/events{/privacy}",
        "received_events_url": "https://api.github.com/users/github-advanced-security%5Bbot%5D/received_events",
        "type": "Bot",
        "user_view_type": "public",
        "site_admin": false
      },
      "body": "## zizmor / \n\nworkflow or action definition without a name\n\n[Show more details](https://github.com/Luis85/agentic-workflow/security/code-scanning/30)",
      "created_at": "2026-04-28T21:36:13Z",
      "updated_at": "2026-04-28T21:36:13Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/56#discussion_r3157368192",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/56",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3157368192"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/56#discussion_r3157368192"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/56"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3157368192/reactions",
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
      "line": 19,
      "original_line": 19,
      "side": "RIGHT",
      "author_association": "NONE",
      "original_position": 19,
      "position": 19,
      "subject_type": "line"
    }
  ]
}
```

</details>
