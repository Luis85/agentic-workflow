---
number: 262
kind: pull-request
type: pull-request
type_locked: false
title: "feat(adapters): land planning artifacts for multi-framework adapters"
aliases:
  - "feat(adapters): land planning artifacts for multi-framework adapters"
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/262
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-05-03T12:58:52Z
updated_at: 2026-05-03T13:44:43Z
closed_at: 2026-05-03T13:44:41Z
comments_count: 2
events_count: 8
locked: false
feature_slug: null
stage: null
roadmap_status: cancelled
draft: false
merged: true
merged_at: 2026-05-03T13:44:41Z
merge_commit_sha: 35c6f93cb25c93b94d2fc33c369e6d66a9693f04
base_ref: main
head_ref: feat/multi-framework-adapters
review_count: 5
review_comments_count: 6
commit_count: 5
changed_files: 10
additions: 4274
deletions: 0
tags:
  - kind/pull-request
  - type/pull-request
  - status/cancelled
---

# feat(adapters): land planning artifacts for multi-framework adapters

Source: https://github.com/Luis85/agentic-workflow/pull/262

## Body

Closes #260.

## Summary

- Lands Stages 1–6 planning artifacts for the **Multi-Framework Adapters** feature.
- Adds a Node.js generation script and drift check spec that converts the canonical Claude baseline (`.claude/agents/`, `.claude/skills/`, `AGENTS.md`) into framework-adapter files for Cursor (`.cursor/rules/*.mdc`) and Codex (`.codex/agents/`, `.codex/skills/`, `INDEX.md`). Generated files are additive; no canonical Claude file is touched.
- Drift detection wires into `npm run verify` and is **CI-provider agnostic** (NG9): no `.github/workflows/`, `Jenkinsfile`, or `.circleci/` files are required or shipped.
- Two ADRs: ADR-0028 (Claude baseline canonical) and ADR-0029 (additive-only pipeline).

## Artifacts (`specs/multi-framework-adapters/`)

| Stage | File | ID |
|---|---|---|
| Idea | `idea.md` | IDEA-ADAPT-001 |
| Research | `research.md` | RESEARCH-ADAPT-001 |
| Requirements | `requirements.md` v2.2 | PRD-ADAPT-001 |
| Design | `design.md` | DESIGN-ADAPT-001 |
| Specification | `spec.md` | SPECDOC-ADAPT-001 |
| Tasks | `tasks.md` | TASKS-ADAPT-001 |

24 functional REQs, 7 NFRs, 9 non-goals, 23 edge cases, 40 test scenarios, 33 tasks across 10 phases (TDD-ordered).

## Out of scope (this PR)

Implementation tasks T-ADAPT-001..033 land in follow-up PRs per `tasks.md`. This PR ships planning artifacts + ADRs only.

## What was done end-to-end

The full Specorator lifecycle (Stages 1–6) ran via `/orchestrate`, with one `/spec:clarify` gate after Requirements and one `/spec:analyze` gate before Tasks. Outcomes:

- Clarify gate raised 29 items (3 blockers); all resolved in PRD v2.
- Analyze gate raised 7 items (3 blockers, 4 nice-to-resolve); all resolved across requirements/design/spec.
- During the verify pass, REQ IDs with letter suffixes (`REQ-ADAPT-001a/b/c` from the PM split convention) were renumbered to sequential 3-digit IDs to match the project's `traceabilityIdPattern`. 121 references updated across 5 files.

## Test plan

- [ ] CI verify gate (Linux) green.
- [ ] `check:traceability` ✓ (verified locally on Windows).
- [ ] `check:links` ✓ (verified locally on Windows).
- [ ] `check:adr-index` ✓ (ADR-0028 and ADR-0029 indexed).
- [ ] `check:frontmatter` ✓.
- [ ] `check:agents` ✓.
- [ ] `check:automation-registry` ✓.
- [ ] Reviewer confirms NG9 (CI-provider agnostic) holds.

## Notes for reviewer

- Local `test:scripts` is flaky on Windows (different unrelated tests fail per run with `STATUS_STACK_BUFFER_OVERRUN` / fork failures); CI on Linux is the real gate for that step.
- Implementation is gated to follow-up PRs; this PR is documentation + ADR only.

🤖 Generated with [Claude Code](https://claude.com/claude-code)

## Comments

### Comment 4366305125

- Author: Luis85
- Created: 2026-05-03T13:41:22Z
- Updated: 2026-05-03T13:41:22Z
- URL: https://github.com/Luis85/agentic-workflow/pull/262#issuecomment-4366305125

@codex review

### Comment 4366308971

- Author: chatgpt-codex-connector[bot]
- Created: 2026-05-03T13:43:29Z
- Updated: 2026-05-03T13:43:29Z
- URL: https://github.com/Luis85/agentic-workflow/pull/262#issuecomment-4366308971

Codex Review: Didn't find any major issues. :rocket:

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
    "id": 25107814853,
    "node_id": "HRDE_lADOSNUxQM8AAAABBJVWbs8AAAAF2IrZxQ",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25107814853",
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
    "created_at": "2026-05-03T13:44:43Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/262",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/262/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/262/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/262/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/262",
      "id": 4371863150,
      "node_id": "PR_kwDOSNUxQM7XxmtX",
      "number": 262,
      "title": "feat(adapters): land planning artifacts for multi-framework adapters",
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
      "created_at": "2026-05-03T12:58:52Z",
      "updated_at": "2026-05-03T13:44:43Z",
      "closed_at": "2026-05-03T13:44:41Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/262",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/262",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/262.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/262.patch",
        "merged_at": "2026-05-03T13:44:41Z"
      },
      "body": "Closes #260.\n\n## Summary\n\n- Lands Stages 1–6 planning artifacts for the **Multi-Framework Adapters** feature.\n- Adds a Node.js generation script and drift check spec that converts the canonical Claude baseline (`.claude/agents/`, `.claude/skills/`, `AGENTS.md`) into framework-adapter files for Cursor (`.cursor/rules/*.mdc`) and Codex (`.codex/agents/`, `.codex/skills/`, `INDEX.md`). Generated files are additive; no canonical Claude file is touched.\n- Drift detection wires into `npm run verify` and is **CI-provider agnostic** (NG9): no `.github/workflows/`, `Jenkinsfile`, or `.circleci/` files are required or shipped.\n- Two ADRs: ADR-0028 (Claude baseline canonical) and ADR-0029 (additive-only pipeline).\n\n## Artifacts (`specs/multi-framework-adapters/`)\n\n| Stage | File | ID |\n|---|---|---|\n| Idea | `idea.md` | IDEA-ADAPT-001 |\n| Research | `research.md` | RESEARCH-ADAPT-001 |\n| Requirements | `requirements.md` v2.2 | PRD-ADAPT-001 |\n| Design | `design.md` | DESIGN-ADAPT-001 |\n| Specification | `spec.md` | SPECDOC-ADAPT-001 |\n| Tasks | `tasks.md` | TASKS-ADAPT-001 |\n\n24 functional REQs, 7 NFRs, 9 non-goals, 23 edge cases, 40 test scenarios, 33 tasks across 10 phases (TDD-ordered).\n\n## Out of scope (this PR)\n\nImplementation tasks T-ADAPT-001..033 land in follow-up PRs per `tasks.md`. This PR ships planning artifacts + ADRs only.\n\n## What was done end-to-end\n\nThe full Specorator lifecycle (Stages 1–6) ran via `/orchestrate`, with one `/spec:clarify` gate after Requirements and one `/spec:analyze` gate before Tasks. Outcomes:\n\n- Clarify gate raised 29 items (3 blockers); all resolved in PRD v2.\n- Analyze gate raised 7 items (3 blockers, 4 nice-to-resolve); all resolved across requirements/design/spec.\n- During the verify pass, REQ IDs with letter suffixes (`REQ-ADAPT-001a/b/c` from the PM split convention) were renumbered to sequential 3-digit IDs to match the project's `traceabilityIdPattern`. 121 references updated across 5 files.\n\n## Test plan\n\n- [ ] CI verify gate (Linux) green.\n- [ ] `check:traceability` ✓ (verified locally on Windows).\n- [ ] `check:links` ✓ (verified locally on Windows).\n- [ ] `check:adr-index` ✓ (ADR-0028 and ADR-0029 indexed).\n- [ ] `check:frontmatter` ✓.\n- [ ] `check:agents` ✓.\n- [ ] `check:automation-registry` ✓.\n- [ ] Reviewer confirms NG9 (CI-provider agnostic) holds.\n\n## Notes for reviewer\n\n- Local `test:scripts` is flaky on Windows (different unrelated tests fail per run with `STATUS_STACK_BUFFER_OVERRUN` / fork failures); CI on Linux is the real gate for that step.\n- Implementation is gated to follow-up PRs; this PR is documentation + ADR only.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/262/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/262/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25107814424,
    "node_id": "CE_lADOSNUxQM8AAAABBJVWbs8AAAAF2IrYGA",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25107814424",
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
    "created_at": "2026-05-03T13:44:41Z",
    "state_reason": null,
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/262",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/262/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/262/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/262/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/262",
      "id": 4371863150,
      "node_id": "PR_kwDOSNUxQM7XxmtX",
      "number": 262,
      "title": "feat(adapters): land planning artifacts for multi-framework adapters",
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
      "created_at": "2026-05-03T12:58:52Z",
      "updated_at": "2026-05-03T13:44:43Z",
      "closed_at": "2026-05-03T13:44:41Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/262",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/262",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/262.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/262.patch",
        "merged_at": "2026-05-03T13:44:41Z"
      },
      "body": "Closes #260.\n\n## Summary\n\n- Lands Stages 1–6 planning artifacts for the **Multi-Framework Adapters** feature.\n- Adds a Node.js generation script and drift check spec that converts the canonical Claude baseline (`.claude/agents/`, `.claude/skills/`, `AGENTS.md`) into framework-adapter files for Cursor (`.cursor/rules/*.mdc`) and Codex (`.codex/agents/`, `.codex/skills/`, `INDEX.md`). Generated files are additive; no canonical Claude file is touched.\n- Drift detection wires into `npm run verify` and is **CI-provider agnostic** (NG9): no `.github/workflows/`, `Jenkinsfile`, or `.circleci/` files are required or shipped.\n- Two ADRs: ADR-0028 (Claude baseline canonical) and ADR-0029 (additive-only pipeline).\n\n## Artifacts (`specs/multi-framework-adapters/`)\n\n| Stage | File | ID |\n|---|---|---|\n| Idea | `idea.md` | IDEA-ADAPT-001 |\n| Research | `research.md` | RESEARCH-ADAPT-001 |\n| Requirements | `requirements.md` v2.2 | PRD-ADAPT-001 |\n| Design | `design.md` | DESIGN-ADAPT-001 |\n| Specification | `spec.md` | SPECDOC-ADAPT-001 |\n| Tasks | `tasks.md` | TASKS-ADAPT-001 |\n\n24 functional REQs, 7 NFRs, 9 non-goals, 23 edge cases, 40 test scenarios, 33 tasks across 10 phases (TDD-ordered).\n\n## Out of scope (this PR)\n\nImplementation tasks T-ADAPT-001..033 land in follow-up PRs per `tasks.md`. This PR ships planning artifacts + ADRs only.\n\n## What was done end-to-end\n\nThe full Specorator lifecycle (Stages 1–6) ran via `/orchestrate`, with one `/spec:clarify` gate after Requirements and one `/spec:analyze` gate before Tasks. Outcomes:\n\n- Clarify gate raised 29 items (3 blockers); all resolved in PRD v2.\n- Analyze gate raised 7 items (3 blockers, 4 nice-to-resolve); all resolved across requirements/design/spec.\n- During the verify pass, REQ IDs with letter suffixes (`REQ-ADAPT-001a/b/c` from the PM split convention) were renumbered to sequential 3-digit IDs to match the project's `traceabilityIdPattern`. 121 references updated across 5 files.\n\n## Test plan\n\n- [ ] CI verify gate (Linux) green.\n- [ ] `check:traceability` ✓ (verified locally on Windows).\n- [ ] `check:links` ✓ (verified locally on Windows).\n- [ ] `check:adr-index` ✓ (ADR-0028 and ADR-0029 indexed).\n- [ ] `check:frontmatter` ✓.\n- [ ] `check:agents` ✓.\n- [ ] `check:automation-registry` ✓.\n- [ ] Reviewer confirms NG9 (CI-provider agnostic) holds.\n\n## Notes for reviewer\n\n- Local `test:scripts` is flaky on Windows (different unrelated tests fail per run with `STATUS_STACK_BUFFER_OVERRUN` / fork failures); CI on Linux is the real gate for that step.\n- Implementation is gated to follow-up PRs; this PR is documentation + ADR only.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/262/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/262/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25107814419,
    "node_id": "ME_lADOSNUxQM8AAAABBJVWbs8AAAAF2IrYEw",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25107814419",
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
    "commit_id": "35c6f93cb25c93b94d2fc33c369e6d66a9693f04",
    "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/35c6f93cb25c93b94d2fc33c369e6d66a9693f04",
    "created_at": "2026-05-03T13:44:41Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/262",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/262/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/262/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/262/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/262",
      "id": 4371863150,
      "node_id": "PR_kwDOSNUxQM7XxmtX",
      "number": 262,
      "title": "feat(adapters): land planning artifacts for multi-framework adapters",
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
      "created_at": "2026-05-03T12:58:52Z",
      "updated_at": "2026-05-03T13:44:43Z",
      "closed_at": "2026-05-03T13:44:41Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/262",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/262",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/262.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/262.patch",
        "merged_at": "2026-05-03T13:44:41Z"
      },
      "body": "Closes #260.\n\n## Summary\n\n- Lands Stages 1–6 planning artifacts for the **Multi-Framework Adapters** feature.\n- Adds a Node.js generation script and drift check spec that converts the canonical Claude baseline (`.claude/agents/`, `.claude/skills/`, `AGENTS.md`) into framework-adapter files for Cursor (`.cursor/rules/*.mdc`) and Codex (`.codex/agents/`, `.codex/skills/`, `INDEX.md`). Generated files are additive; no canonical Claude file is touched.\n- Drift detection wires into `npm run verify` and is **CI-provider agnostic** (NG9): no `.github/workflows/`, `Jenkinsfile`, or `.circleci/` files are required or shipped.\n- Two ADRs: ADR-0028 (Claude baseline canonical) and ADR-0029 (additive-only pipeline).\n\n## Artifacts (`specs/multi-framework-adapters/`)\n\n| Stage | File | ID |\n|---|---|---|\n| Idea | `idea.md` | IDEA-ADAPT-001 |\n| Research | `research.md` | RESEARCH-ADAPT-001 |\n| Requirements | `requirements.md` v2.2 | PRD-ADAPT-001 |\n| Design | `design.md` | DESIGN-ADAPT-001 |\n| Specification | `spec.md` | SPECDOC-ADAPT-001 |\n| Tasks | `tasks.md` | TASKS-ADAPT-001 |\n\n24 functional REQs, 7 NFRs, 9 non-goals, 23 edge cases, 40 test scenarios, 33 tasks across 10 phases (TDD-ordered).\n\n## Out of scope (this PR)\n\nImplementation tasks T-ADAPT-001..033 land in follow-up PRs per `tasks.md`. This PR ships planning artifacts + ADRs only.\n\n## What was done end-to-end\n\nThe full Specorator lifecycle (Stages 1–6) ran via `/orchestrate`, with one `/spec:clarify` gate after Requirements and one `/spec:analyze` gate before Tasks. Outcomes:\n\n- Clarify gate raised 29 items (3 blockers); all resolved in PRD v2.\n- Analyze gate raised 7 items (3 blockers, 4 nice-to-resolve); all resolved across requirements/design/spec.\n- During the verify pass, REQ IDs with letter suffixes (`REQ-ADAPT-001a/b/c` from the PM split convention) were renumbered to sequential 3-digit IDs to match the project's `traceabilityIdPattern`. 121 references updated across 5 files.\n\n## Test plan\n\n- [ ] CI verify gate (Linux) green.\n- [ ] `check:traceability` ✓ (verified locally on Windows).\n- [ ] `check:links` ✓ (verified locally on Windows).\n- [ ] `check:adr-index` ✓ (ADR-0028 and ADR-0029 indexed).\n- [ ] `check:frontmatter` ✓.\n- [ ] `check:agents` ✓.\n- [ ] `check:automation-registry` ✓.\n- [ ] Reviewer confirms NG9 (CI-provider agnostic) holds.\n\n## Notes for reviewer\n\n- Local `test:scripts` is flaky on Windows (different unrelated tests fail per run with `STATUS_STACK_BUFFER_OVERRUN` / fork failures); CI on Linux is the real gate for that step.\n- Implementation is gated to follow-up PRs; this PR is documentation + ADR only.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/262/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/262/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25107801165,
    "node_id": "SE_lADOSNUxQM8AAAABBJVWbs8AAAAF2IqkTQ",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25107801165",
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
    "created_at": "2026-05-03T13:43:30Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/262",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/262/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/262/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/262/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/262",
      "id": 4371863150,
      "node_id": "PR_kwDOSNUxQM7XxmtX",
      "number": 262,
      "title": "feat(adapters): land planning artifacts for multi-framework adapters",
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
      "created_at": "2026-05-03T12:58:52Z",
      "updated_at": "2026-05-03T13:44:43Z",
      "closed_at": "2026-05-03T13:44:41Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/262",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/262",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/262.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/262.patch",
        "merged_at": "2026-05-03T13:44:41Z"
      },
      "body": "Closes #260.\n\n## Summary\n\n- Lands Stages 1–6 planning artifacts for the **Multi-Framework Adapters** feature.\n- Adds a Node.js generation script and drift check spec that converts the canonical Claude baseline (`.claude/agents/`, `.claude/skills/`, `AGENTS.md`) into framework-adapter files for Cursor (`.cursor/rules/*.mdc`) and Codex (`.codex/agents/`, `.codex/skills/`, `INDEX.md`). Generated files are additive; no canonical Claude file is touched.\n- Drift detection wires into `npm run verify` and is **CI-provider agnostic** (NG9): no `.github/workflows/`, `Jenkinsfile`, or `.circleci/` files are required or shipped.\n- Two ADRs: ADR-0028 (Claude baseline canonical) and ADR-0029 (additive-only pipeline).\n\n## Artifacts (`specs/multi-framework-adapters/`)\n\n| Stage | File | ID |\n|---|---|---|\n| Idea | `idea.md` | IDEA-ADAPT-001 |\n| Research | `research.md` | RESEARCH-ADAPT-001 |\n| Requirements | `requirements.md` v2.2 | PRD-ADAPT-001 |\n| Design | `design.md` | DESIGN-ADAPT-001 |\n| Specification | `spec.md` | SPECDOC-ADAPT-001 |\n| Tasks | `tasks.md` | TASKS-ADAPT-001 |\n\n24 functional REQs, 7 NFRs, 9 non-goals, 23 edge cases, 40 test scenarios, 33 tasks across 10 phases (TDD-ordered).\n\n## Out of scope (this PR)\n\nImplementation tasks T-ADAPT-001..033 land in follow-up PRs per `tasks.md`. This PR ships planning artifacts + ADRs only.\n\n## What was done end-to-end\n\nThe full Specorator lifecycle (Stages 1–6) ran via `/orchestrate`, with one `/spec:clarify` gate after Requirements and one `/spec:analyze` gate before Tasks. Outcomes:\n\n- Clarify gate raised 29 items (3 blockers); all resolved in PRD v2.\n- Analyze gate raised 7 items (3 blockers, 4 nice-to-resolve); all resolved across requirements/design/spec.\n- During the verify pass, REQ IDs with letter suffixes (`REQ-ADAPT-001a/b/c` from the PM split convention) were renumbered to sequential 3-digit IDs to match the project's `traceabilityIdPattern`. 121 references updated across 5 files.\n\n## Test plan\n\n- [ ] CI verify gate (Linux) green.\n- [ ] `check:traceability` ✓ (verified locally on Windows).\n- [ ] `check:links` ✓ (verified locally on Windows).\n- [ ] `check:adr-index` ✓ (ADR-0028 and ADR-0029 indexed).\n- [ ] `check:frontmatter` ✓.\n- [ ] `check:agents` ✓.\n- [ ] `check:automation-registry` ✓.\n- [ ] Reviewer confirms NG9 (CI-provider agnostic) holds.\n\n## Notes for reviewer\n\n- Local `test:scripts` is flaky on Windows (different unrelated tests fail per run with `STATUS_STACK_BUFFER_OVERRUN` / fork failures); CI on Linux is the real gate for that step.\n- Implementation is gated to follow-up PRs; this PR is documentation + ADR only.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/262/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/262/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25107801157,
    "node_id": "MEE_lADOSNUxQM8AAAABBJVWbs8AAAAF2IqkRQ",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25107801157",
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
    "created_at": "2026-05-03T13:43:30Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/262",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/262/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/262/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/262/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/262",
      "id": 4371863150,
      "node_id": "PR_kwDOSNUxQM7XxmtX",
      "number": 262,
      "title": "feat(adapters): land planning artifacts for multi-framework adapters",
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
      "created_at": "2026-05-03T12:58:52Z",
      "updated_at": "2026-05-03T13:44:43Z",
      "closed_at": "2026-05-03T13:44:41Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/262",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/262",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/262.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/262.patch",
        "merged_at": "2026-05-03T13:44:41Z"
      },
      "body": "Closes #260.\n\n## Summary\n\n- Lands Stages 1–6 planning artifacts for the **Multi-Framework Adapters** feature.\n- Adds a Node.js generation script and drift check spec that converts the canonical Claude baseline (`.claude/agents/`, `.claude/skills/`, `AGENTS.md`) into framework-adapter files for Cursor (`.cursor/rules/*.mdc`) and Codex (`.codex/agents/`, `.codex/skills/`, `INDEX.md`). Generated files are additive; no canonical Claude file is touched.\n- Drift detection wires into `npm run verify` and is **CI-provider agnostic** (NG9): no `.github/workflows/`, `Jenkinsfile`, or `.circleci/` files are required or shipped.\n- Two ADRs: ADR-0028 (Claude baseline canonical) and ADR-0029 (additive-only pipeline).\n\n## Artifacts (`specs/multi-framework-adapters/`)\n\n| Stage | File | ID |\n|---|---|---|\n| Idea | `idea.md` | IDEA-ADAPT-001 |\n| Research | `research.md` | RESEARCH-ADAPT-001 |\n| Requirements | `requirements.md` v2.2 | PRD-ADAPT-001 |\n| Design | `design.md` | DESIGN-ADAPT-001 |\n| Specification | `spec.md` | SPECDOC-ADAPT-001 |\n| Tasks | `tasks.md` | TASKS-ADAPT-001 |\n\n24 functional REQs, 7 NFRs, 9 non-goals, 23 edge cases, 40 test scenarios, 33 tasks across 10 phases (TDD-ordered).\n\n## Out of scope (this PR)\n\nImplementation tasks T-ADAPT-001..033 land in follow-up PRs per `tasks.md`. This PR ships planning artifacts + ADRs only.\n\n## What was done end-to-end\n\nThe full Specorator lifecycle (Stages 1–6) ran via `/orchestrate`, with one `/spec:clarify` gate after Requirements and one `/spec:analyze` gate before Tasks. Outcomes:\n\n- Clarify gate raised 29 items (3 blockers); all resolved in PRD v2.\n- Analyze gate raised 7 items (3 blockers, 4 nice-to-resolve); all resolved across requirements/design/spec.\n- During the verify pass, REQ IDs with letter suffixes (`REQ-ADAPT-001a/b/c` from the PM split convention) were renumbered to sequential 3-digit IDs to match the project's `traceabilityIdPattern`. 121 references updated across 5 files.\n\n## Test plan\n\n- [ ] CI verify gate (Linux) green.\n- [ ] `check:traceability` ✓ (verified locally on Windows).\n- [ ] `check:links` ✓ (verified locally on Windows).\n- [ ] `check:adr-index` ✓ (ADR-0028 and ADR-0029 indexed).\n- [ ] `check:frontmatter` ✓.\n- [ ] `check:agents` ✓.\n- [ ] `check:automation-registry` ✓.\n- [ ] Reviewer confirms NG9 (CI-provider agnostic) holds.\n\n## Notes for reviewer\n\n- Local `test:scripts` is flaky on Windows (different unrelated tests fail per run with `STATUS_STACK_BUFFER_OVERRUN` / fork failures); CI on Linux is the real gate for that step.\n- Implementation is gated to follow-up PRs; this PR is documentation + ADR only.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/262/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/262/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25107777578,
    "node_id": "SE_lADOSNUxQM8AAAABBJVWbs8AAAAF2IpIKg",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25107777578",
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
    "created_at": "2026-05-03T13:41:23Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/262",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/262/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/262/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/262/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/262",
      "id": 4371863150,
      "node_id": "PR_kwDOSNUxQM7XxmtX",
      "number": 262,
      "title": "feat(adapters): land planning artifacts for multi-framework adapters",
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
      "created_at": "2026-05-03T12:58:52Z",
      "updated_at": "2026-05-03T13:44:43Z",
      "closed_at": "2026-05-03T13:44:41Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/262",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/262",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/262.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/262.patch",
        "merged_at": "2026-05-03T13:44:41Z"
      },
      "body": "Closes #260.\n\n## Summary\n\n- Lands Stages 1–6 planning artifacts for the **Multi-Framework Adapters** feature.\n- Adds a Node.js generation script and drift check spec that converts the canonical Claude baseline (`.claude/agents/`, `.claude/skills/`, `AGENTS.md`) into framework-adapter files for Cursor (`.cursor/rules/*.mdc`) and Codex (`.codex/agents/`, `.codex/skills/`, `INDEX.md`). Generated files are additive; no canonical Claude file is touched.\n- Drift detection wires into `npm run verify` and is **CI-provider agnostic** (NG9): no `.github/workflows/`, `Jenkinsfile`, or `.circleci/` files are required or shipped.\n- Two ADRs: ADR-0028 (Claude baseline canonical) and ADR-0029 (additive-only pipeline).\n\n## Artifacts (`specs/multi-framework-adapters/`)\n\n| Stage | File | ID |\n|---|---|---|\n| Idea | `idea.md` | IDEA-ADAPT-001 |\n| Research | `research.md` | RESEARCH-ADAPT-001 |\n| Requirements | `requirements.md` v2.2 | PRD-ADAPT-001 |\n| Design | `design.md` | DESIGN-ADAPT-001 |\n| Specification | `spec.md` | SPECDOC-ADAPT-001 |\n| Tasks | `tasks.md` | TASKS-ADAPT-001 |\n\n24 functional REQs, 7 NFRs, 9 non-goals, 23 edge cases, 40 test scenarios, 33 tasks across 10 phases (TDD-ordered).\n\n## Out of scope (this PR)\n\nImplementation tasks T-ADAPT-001..033 land in follow-up PRs per `tasks.md`. This PR ships planning artifacts + ADRs only.\n\n## What was done end-to-end\n\nThe full Specorator lifecycle (Stages 1–6) ran via `/orchestrate`, with one `/spec:clarify` gate after Requirements and one `/spec:analyze` gate before Tasks. Outcomes:\n\n- Clarify gate raised 29 items (3 blockers); all resolved in PRD v2.\n- Analyze gate raised 7 items (3 blockers, 4 nice-to-resolve); all resolved across requirements/design/spec.\n- During the verify pass, REQ IDs with letter suffixes (`REQ-ADAPT-001a/b/c` from the PM split convention) were renumbered to sequential 3-digit IDs to match the project's `traceabilityIdPattern`. 121 references updated across 5 files.\n\n## Test plan\n\n- [ ] CI verify gate (Linux) green.\n- [ ] `check:traceability` ✓ (verified locally on Windows).\n- [ ] `check:links` ✓ (verified locally on Windows).\n- [ ] `check:adr-index` ✓ (ADR-0028 and ADR-0029 indexed).\n- [ ] `check:frontmatter` ✓.\n- [ ] `check:agents` ✓.\n- [ ] `check:automation-registry` ✓.\n- [ ] Reviewer confirms NG9 (CI-provider agnostic) holds.\n\n## Notes for reviewer\n\n- Local `test:scripts` is flaky on Windows (different unrelated tests fail per run with `STATUS_STACK_BUFFER_OVERRUN` / fork failures); CI on Linux is the real gate for that step.\n- Implementation is gated to follow-up PRs; this PR is documentation + ADR only.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/262/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/262/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25107777564,
    "node_id": "MEE_lADOSNUxQM8AAAABBJVWbs8AAAAF2IpIHA",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25107777564",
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
    "created_at": "2026-05-03T13:41:23Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/262",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/262/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/262/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/262/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/262",
      "id": 4371863150,
      "node_id": "PR_kwDOSNUxQM7XxmtX",
      "number": 262,
      "title": "feat(adapters): land planning artifacts for multi-framework adapters",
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
      "created_at": "2026-05-03T12:58:52Z",
      "updated_at": "2026-05-03T13:44:43Z",
      "closed_at": "2026-05-03T13:44:41Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/262",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/262",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/262.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/262.patch",
        "merged_at": "2026-05-03T13:44:41Z"
      },
      "body": "Closes #260.\n\n## Summary\n\n- Lands Stages 1–6 planning artifacts for the **Multi-Framework Adapters** feature.\n- Adds a Node.js generation script and drift check spec that converts the canonical Claude baseline (`.claude/agents/`, `.claude/skills/`, `AGENTS.md`) into framework-adapter files for Cursor (`.cursor/rules/*.mdc`) and Codex (`.codex/agents/`, `.codex/skills/`, `INDEX.md`). Generated files are additive; no canonical Claude file is touched.\n- Drift detection wires into `npm run verify` and is **CI-provider agnostic** (NG9): no `.github/workflows/`, `Jenkinsfile`, or `.circleci/` files are required or shipped.\n- Two ADRs: ADR-0028 (Claude baseline canonical) and ADR-0029 (additive-only pipeline).\n\n## Artifacts (`specs/multi-framework-adapters/`)\n\n| Stage | File | ID |\n|---|---|---|\n| Idea | `idea.md` | IDEA-ADAPT-001 |\n| Research | `research.md` | RESEARCH-ADAPT-001 |\n| Requirements | `requirements.md` v2.2 | PRD-ADAPT-001 |\n| Design | `design.md` | DESIGN-ADAPT-001 |\n| Specification | `spec.md` | SPECDOC-ADAPT-001 |\n| Tasks | `tasks.md` | TASKS-ADAPT-001 |\n\n24 functional REQs, 7 NFRs, 9 non-goals, 23 edge cases, 40 test scenarios, 33 tasks across 10 phases (TDD-ordered).\n\n## Out of scope (this PR)\n\nImplementation tasks T-ADAPT-001..033 land in follow-up PRs per `tasks.md`. This PR ships planning artifacts + ADRs only.\n\n## What was done end-to-end\n\nThe full Specorator lifecycle (Stages 1–6) ran via `/orchestrate`, with one `/spec:clarify` gate after Requirements and one `/spec:analyze` gate before Tasks. Outcomes:\n\n- Clarify gate raised 29 items (3 blockers); all resolved in PRD v2.\n- Analyze gate raised 7 items (3 blockers, 4 nice-to-resolve); all resolved across requirements/design/spec.\n- During the verify pass, REQ IDs with letter suffixes (`REQ-ADAPT-001a/b/c` from the PM split convention) were renumbered to sequential 3-digit IDs to match the project's `traceabilityIdPattern`. 121 references updated across 5 files.\n\n## Test plan\n\n- [ ] CI verify gate (Linux) green.\n- [ ] `check:traceability` ✓ (verified locally on Windows).\n- [ ] `check:links` ✓ (verified locally on Windows).\n- [ ] `check:adr-index` ✓ (ADR-0028 and ADR-0029 indexed).\n- [ ] `check:frontmatter` ✓.\n- [ ] `check:agents` ✓.\n- [ ] `check:automation-registry` ✓.\n- [ ] Reviewer confirms NG9 (CI-provider agnostic) holds.\n\n## Notes for reviewer\n\n- Local `test:scripts` is flaky on Windows (different unrelated tests fail per run with `STATUS_STACK_BUFFER_OVERRUN` / fork failures); CI on Linux is the real gate for that step.\n- Implementation is gated to follow-up PRs; this PR is documentation + ADR only.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/262/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/262/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25107359574,
    "node_id": "REFE_lADOSNUxQM8AAAABBJVWbs8AAAAF2IPnVg",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25107359574",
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
    "commit_id": "925b6f9a360baa6e48b37d89cb9ae58b9b71037f",
    "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/925b6f9a360baa6e48b37d89cb9ae58b9b71037f",
    "created_at": "2026-05-03T13:02:41Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/262",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/262/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/262/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/262/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/262",
      "id": 4371863150,
      "node_id": "PR_kwDOSNUxQM7XxmtX",
      "number": 262,
      "title": "feat(adapters): land planning artifacts for multi-framework adapters",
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
      "created_at": "2026-05-03T12:58:52Z",
      "updated_at": "2026-05-03T13:44:43Z",
      "closed_at": "2026-05-03T13:44:41Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/262",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/262",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/262.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/262.patch",
        "merged_at": "2026-05-03T13:44:41Z"
      },
      "body": "Closes #260.\n\n## Summary\n\n- Lands Stages 1–6 planning artifacts for the **Multi-Framework Adapters** feature.\n- Adds a Node.js generation script and drift check spec that converts the canonical Claude baseline (`.claude/agents/`, `.claude/skills/`, `AGENTS.md`) into framework-adapter files for Cursor (`.cursor/rules/*.mdc`) and Codex (`.codex/agents/`, `.codex/skills/`, `INDEX.md`). Generated files are additive; no canonical Claude file is touched.\n- Drift detection wires into `npm run verify` and is **CI-provider agnostic** (NG9): no `.github/workflows/`, `Jenkinsfile`, or `.circleci/` files are required or shipped.\n- Two ADRs: ADR-0028 (Claude baseline canonical) and ADR-0029 (additive-only pipeline).\n\n## Artifacts (`specs/multi-framework-adapters/`)\n\n| Stage | File | ID |\n|---|---|---|\n| Idea | `idea.md` | IDEA-ADAPT-001 |\n| Research | `research.md` | RESEARCH-ADAPT-001 |\n| Requirements | `requirements.md` v2.2 | PRD-ADAPT-001 |\n| Design | `design.md` | DESIGN-ADAPT-001 |\n| Specification | `spec.md` | SPECDOC-ADAPT-001 |\n| Tasks | `tasks.md` | TASKS-ADAPT-001 |\n\n24 functional REQs, 7 NFRs, 9 non-goals, 23 edge cases, 40 test scenarios, 33 tasks across 10 phases (TDD-ordered).\n\n## Out of scope (this PR)\n\nImplementation tasks T-ADAPT-001..033 land in follow-up PRs per `tasks.md`. This PR ships planning artifacts + ADRs only.\n\n## What was done end-to-end\n\nThe full Specorator lifecycle (Stages 1–6) ran via `/orchestrate`, with one `/spec:clarify` gate after Requirements and one `/spec:analyze` gate before Tasks. Outcomes:\n\n- Clarify gate raised 29 items (3 blockers); all resolved in PRD v2.\n- Analyze gate raised 7 items (3 blockers, 4 nice-to-resolve); all resolved across requirements/design/spec.\n- During the verify pass, REQ IDs with letter suffixes (`REQ-ADAPT-001a/b/c` from the PM split convention) were renumbered to sequential 3-digit IDs to match the project's `traceabilityIdPattern`. 121 references updated across 5 files.\n\n## Test plan\n\n- [ ] CI verify gate (Linux) green.\n- [ ] `check:traceability` ✓ (verified locally on Windows).\n- [ ] `check:links` ✓ (verified locally on Windows).\n- [ ] `check:adr-index` ✓ (ADR-0028 and ADR-0029 indexed).\n- [ ] `check:frontmatter` ✓.\n- [ ] `check:agents` ✓.\n- [ ] `check:automation-registry` ✓.\n- [ ] Reviewer confirms NG9 (CI-provider agnostic) holds.\n\n## Notes for reviewer\n\n- Local `test:scripts` is flaky on Windows (different unrelated tests fail per run with `STATUS_STACK_BUFFER_OVERRUN` / fork failures); CI on Linux is the real gate for that step.\n- Implementation is gated to follow-up PRs; this PR is documentation + ADR only.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/262/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/262/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  }
]
```

## Reviews

### Review 4216334179

- Author: chatgpt-codex-connector[bot]
- State: COMMENTED
- Commit: 3a06ac8b587c83eae04e990a311c52e4c2af2ae3
- Submitted: 2026-05-03T13:01:48Z
- URL: https://github.com/Luis85/agentic-workflow/pull/262#pullrequestreview-4216334179


### 💡 Codex Review

Here are some automated review suggestions for this pull request.

**Reviewed commit:** `3a06ac8b58`
    

<details> <summary>ℹ️ About Codex in GitHub</summary>
<br/>

[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you
- Open a pull request for review
- Mark a draft as ready
- Comment "@codex review".

If Codex has suggestions, it will comment; otherwise it will react with 👍.




Codex can also answer questions or update the PR. Try commenting "@codex address that feedback".
            
</details>

### Review 4216342306

- Author: chatgpt-codex-connector[bot]
- State: COMMENTED
- Commit: 21ff5deadd7e08f560e41eaeb63d5c08bc138b03
- Submitted: 2026-05-03T13:11:03Z
- URL: https://github.com/Luis85/agentic-workflow/pull/262#pullrequestreview-4216342306


### 💡 Codex Review

Here are some automated review suggestions for this pull request.

**Reviewed commit:** `21ff5deadd`
    

<details> <summary>ℹ️ About Codex in GitHub</summary>
<br/>

[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you
- Open a pull request for review
- Mark a draft as ready
- Comment "@codex review".

If Codex has suggestions, it will comment; otherwise it will react with 👍.




Codex can also answer questions or update the PR. Try commenting "@codex address that feedback".
            
</details>

### Review 4216369673

- Author: Luis85
- State: COMMENTED
- Commit: 348377e6603c8c6d6bd7d9be256f4d1c386cd3af
- Submitted: 2026-05-03T13:41:06Z
- URL: https://github.com/Luis85/agentic-workflow/pull/262#pullrequestreview-4216369673

_No body._

### Review 4216369710

- Author: Luis85
- State: COMMENTED
- Commit: 348377e6603c8c6d6bd7d9be256f4d1c386cd3af
- Submitted: 2026-05-03T13:41:08Z
- URL: https://github.com/Luis85/agentic-workflow/pull/262#pullrequestreview-4216369710

_No body._

### Review 4216369754

- Author: Luis85
- State: COMMENTED
- Commit: 348377e6603c8c6d6bd7d9be256f4d1c386cd3af
- Submitted: 2026-05-03T13:41:10Z
- URL: https://github.com/Luis85/agentic-workflow/pull/262#pullrequestreview-4216369754

_No body._

## Review Comments

### Review Comment 3178147224

- Author: chatgpt-codex-connector[bot]
- Path: specs/multi-framework-adapters/requirements.md
- Line: 45
- Commit: 925b6f9a360baa6e48b37d89cb9ae58b9b71037f
- Created: 2026-05-03T13:01:48Z
- Updated: 2026-05-03T13:01:48Z
- URL: https://github.com/Luis85/agentic-workflow/pull/262#discussion_r3178147224

```diff
@@ -0,0 +1,578 @@
+---
+id: PRD-ADAPT-001
+title: Multi-Framework Adapters for Cursor and Codex
+stage: requirements
+feature: multi-framework-adapters
+status: accepted
+owner: pm
+inputs:
+  - IDEA-ADAPT-001
+  - RESEARCH-ADAPT-001
+created: 2026-05-03
+updated: 2026-05-03
+version: 2.2
+---
+
+# PRD — Multi-Framework Adapters for Cursor and Codex
+
+## Summary
+
+Specorator is built and maintained through Claude Code; its agent definitions, skill definitions, and operating conventions live under `.claude/`. Teams who adopt the template but work in Cursor or Codex receive no equivalent guidance unless they hand-translate those files, which drifts silently. This feature adds a Node.js generation script (`npm run adapters:sync`) that converts the canonical `.claude/agents/`, `.claude/skills/`, and `AGENTS.md` sources into properly formatted Cursor `.mdc` rule files and new supplementary Codex instruction files. A companion hash-based check (`npm run adapters:check`) is wired into `npm run verify` and the existing CI workflow to detect staleness before a stale adapter reaches a user. Generated files are additive and clearly labelled — no canonical Claude file is touched.
+
+---
+
+## Goals
+
+- G1. Enable a Cursor user who clones the Specorator template to receive agent-role context and project-wide operating conventions from `.cursor/rules/` without any manual authoring.
+- G2. Enable a Codex user to receive agent-role detail and skill summaries that supplement the auto-loaded `AGENTS.md`, without disrupting the existing hand-authored `.codex/` files.
+- G3. Make adapter staleness visible before it reaches users: the local verify gate and CI both detect when canonical source files have changed without a corresponding regeneration.
+- G4. Keep the generation step low-friction for a template maintainer: one command regenerates all adapter files from the canonical source.
+- G5. Align generated adapter files with Strategic Priority 3: keeping the template portable across AI coding tools while preserving `AGENTS.md` and the workflow docs as source of truth.
+
+---
+
+## Non-goals
+
+- NG1. Adapters for Aider, Copilot, Gemini, or any framework beyond Cursor and Codex. Adding another framework requires a separate ADR per the constraint in `idea.md`.
+- NG2. Two-way sync: edits to Cursor or Codex adapter files are not propagated back to `.claude/`. The flow is strictly one-directional.
+- NG3. GUI or web tooling for adapter management. All mechanics are CLI and script-level.
+- NG4. Modification of any existing hand-authored file under `.codex/` (`.codex/README.md`, `.codex/instructions.md`, `.codex/workflows/*.md`). Those files are left as-is.
+- NG5. Modification of any canonical file: `.claude/`, `AGENTS.md`, `CLAUDE.md`, `memory/constitution.md`. The adapter script is additive-only.
+- NG6. Runtime orchestration: the adapters provide configuration context files, not execution wiring between Claude Code agents and Cursor or Codex agents.
+- NG7. Generating Specorator `templates/` artifacts for other frameworks; the adapters cover AI tool configuration files only.
+- NG8. Semantic validation of generated rule content (whether a rule will be effective in practice). Structural validation only.
+- NG9. CI-provider-specific configuration: this feature ships no CI-provider-specific files (e.g., `.github/workflows/`, `Jenkinsfile`, `.circleci/`). CI integration is achieved solely by invoking `npm run verify`, which any CI provider or release pipeline can call.
+- NG9. The adapter script shall not modify `AGENTS.md`; the `AGENTS.md` pointer to `.codex/agents/INDEX.md` is a manual one-time setup step documented in the adapter README, not automated.
```

**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Give each non-goal a unique traceability ID**

The non-goals list assigns `NG9` to two different constraints, which makes downstream `Satisfies`/ADR references ambiguous and undermines deterministic traceability checks that assume one ID maps to one requirement. In practice, any later reference to `NG9` cannot be reliably interpreted as either CI-provider agnosticism or AGENTS.md immutability, so one of these entries should be renumbered and all references updated accordingly.

Useful? React with 👍 / 👎.

### Review Comment 3178147226

- Author: chatgpt-codex-connector[bot]
- Path: docs/adr/0029-adapter-pipeline-additive-only.md
- Line: 30
- Commit: 925b6f9a360baa6e48b37d89cb9ae58b9b71037f
- Created: 2026-05-03T13:01:48Z
- Updated: 2026-05-03T13:01:48Z
- URL: https://github.com/Luis85/agentic-workflow/pull/262#discussion_r3178147226

```diff
@@ -0,0 +1,99 @@
+---
+id: ADR-0029
+title: Make the multi-framework adapter pipeline additive-only over canonical sources
+status: accepted
+date: 2026-05-03
+deciders:
+  - architect
+consulted:
+  - pm
+  - analyst
+informed:
+  - dev
+  - qa
+supersedes: []
+superseded-by: []
+tags: [adapters, multi-framework, safety, generation]
+---
+
+# ADR-0029 — Make the multi-framework adapter pipeline additive-only over canonical sources
+
+## Status
+
+Accepted
+
+## Context
+
+The Multi-Framework Adapters feature (PRD-ADAPT-001) introduces a Node.js generation script that converts canonical Claude-baseline files into Cursor and Codex adapter outputs. Two boundary properties of this pipeline are architecturally load-bearing:
+
+1. The script must never modify any canonical source file (`.claude/`, `AGENTS.md`, `CLAUDE.md`, `memory/constitution.md`). Captured in PRD non-goal NG5.
+2. The script must never modify any hand-authored Codex file (`.codex/README.md`, `.codex/instructions.md`, `.codex/workflows/*.md`). Captured in PRD non-goal NG4 and REQ-ADAPT-007b.
```

**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Update ADR to reference the current requirement ID**

This ADR cites `REQ-ADAPT-007b`, but that ID was renumbered out of the PRD and no longer exists (`Codex hand-authored file protection` is now `REQ-ADAPT-026`). Keeping the stale ID in architectural rationale breaks the REQ→ADR trace chain and sends readers to a non-existent requirement, so the ADR should be updated to the active ID everywhere it appears.

Useful? React with 👍 / 👎.

### Review Comment 3178157647

- Author: chatgpt-codex-connector[bot]
- Path: specs/multi-framework-adapters/requirements.md
- Line: 257
- Commit: 21ff5deadd7e08f560e41eaeb63d5c08bc138b03
- Created: 2026-05-03T13:11:03Z
- Updated: 2026-05-03T13:11:03Z
- URL: https://github.com/Luis85/agentic-workflow/pull/262#discussion_r3178157647

```diff
@@ -0,0 +1,578 @@
+---
+id: PRD-ADAPT-001
+title: Multi-Framework Adapters for Cursor and Codex
+stage: requirements
+feature: multi-framework-adapters
+status: accepted
+owner: pm
+inputs:
+  - IDEA-ADAPT-001
+  - RESEARCH-ADAPT-001
+created: 2026-05-03
+updated: 2026-05-03
+version: 2.2
+---
+
+# PRD — Multi-Framework Adapters for Cursor and Codex
+
+## Summary
+
+Specorator is built and maintained through Claude Code; its agent definitions, skill definitions, and operating conventions live under `.claude/`. Teams who adopt the template but work in Cursor or Codex receive no equivalent guidance unless they hand-translate those files, which drifts silently. This feature adds a Node.js generation script (`npm run adapters:sync`) that converts the canonical `.claude/agents/`, `.claude/skills/`, and `AGENTS.md` sources into properly formatted Cursor `.mdc` rule files and new supplementary Codex instruction files. A companion hash-based check (`npm run adapters:check`) is wired into `npm run verify` and the existing CI workflow to detect staleness before a stale adapter reaches a user. Generated files are additive and clearly labelled — no canonical Claude file is touched.
+
+---
+
+## Goals
+
+- G1. Enable a Cursor user who clones the Specorator template to receive agent-role context and project-wide operating conventions from `.cursor/rules/` without any manual authoring.
+- G2. Enable a Codex user to receive agent-role detail and skill summaries that supplement the auto-loaded `AGENTS.md`, without disrupting the existing hand-authored `.codex/` files.
+- G3. Make adapter staleness visible before it reaches users: the local verify gate and CI both detect when canonical source files have changed without a corresponding regeneration.
+- G4. Keep the generation step low-friction for a template maintainer: one command regenerates all adapter files from the canonical source.
+- G5. Align generated adapter files with Strategic Priority 3: keeping the template portable across AI coding tools while preserving `AGENTS.md` and the workflow docs as source of truth.
+
+---
+
+## Non-goals
+
+- NG1. Adapters for Aider, Copilot, Gemini, or any framework beyond Cursor and Codex. Adding another framework requires a separate ADR per the constraint in `idea.md`.
+- NG2. Two-way sync: edits to Cursor or Codex adapter files are not propagated back to `.claude/`. The flow is strictly one-directional.
+- NG3. GUI or web tooling for adapter management. All mechanics are CLI and script-level.
+- NG4. Modification of any existing hand-authored file under `.codex/` (`.codex/README.md`, `.codex/instructions.md`, `.codex/workflows/*.md`). Those files are left as-is.
+- NG5. Modification of any canonical file: `.claude/`, `AGENTS.md`, `CLAUDE.md`, `memory/constitution.md`. The adapter script is additive-only.
+- NG6. Runtime orchestration: the adapters provide configuration context files, not execution wiring between Claude Code agents and Cursor or Codex agents.
+- NG7. Generating Specorator `templates/` artifacts for other frameworks; the adapters cover AI tool configuration files only.
+- NG8. Semantic validation of generated rule content (whether a rule will be effective in practice). Structural validation only.
+- NG9. CI-provider-specific configuration: this feature ships no CI-provider-specific files (e.g., `.github/workflows/`, `Jenkinsfile`, `.circleci/`). CI integration is achieved solely by invoking `npm run verify`, which any CI provider or release pipeline can call.
+- NG10. The adapter script shall not modify `AGENTS.md`; the `AGENTS.md` pointer to `.codex/agents/INDEX.md` is a manual one-time setup step documented in the adapter README, not automated.
+
+---
+
+## Personas / stakeholders
+
+| Persona | Need | Why it matters |
+|---|---|---|
+| Template maintainer (Claude Code user) | Run one command to push canonical agent/skill changes to Cursor and Codex users without manual file editing | Manual translation does not scale; drift is invisible without this feature |
+| Cursor adopter | Receive role-scoped Cursor rules and project-wide conventions on first open, without needing to understand `.claude/` structure | Without adapter files, Cursor agent receives no Specorator workflow context |
+| Codex adopter | Receive agent-role detail and skill summaries beyond what `AGENTS.md` alone provides | `AGENTS.md` gives project-wide context but lacks the depth of per-agent definitions in `.claude/agents/` |
+| Future contributor | Recognise generated files as generated and not edit them by hand | Prevents silent loss of changes on next regeneration |
+
+---
+
+## Jobs to be done
+
+- When **I update an agent definition in `.claude/agents/`**, I want to **run a single command and know all adapter files are updated**, so I can **trust that Cursor and Codex users see the same role guidance I just changed**.
+- When **I open the Specorator template in Cursor IDE for the first time**, I want to **have role-specific rules loaded automatically**, so I can **operate within the correct agent role without reading the `.claude/` folder structure**.
+- When **I run `npm run verify` or push a PR**, I want to **get a clear failure if adapter files are stale**, so I can **regenerate before the stale state is visible to other users**.
+- When **I am working in Codex and need deeper guidance on a specific agent role**, I want to **find a generated file that supplements `AGENTS.md`**, so I can **understand the agent's scope without leaving my tool**.
+
+---
+
+## Functional requirements (EARS)
+
+### REQ-ADAPT-001 — Adapter generation: read canonical sources
+
+- **Pattern:** Event-driven
+- **Statement:** WHEN a maintainer invokes `npm run adapters:sync`, the adapter generation script shall read every `.md` file under `.claude/agents/`, every `.md` file under `.claude/skills/`, and the root `AGENTS.md` file.
+- **Acceptance:**
+  - Given the canonical source files exist at `.claude/agents/`, `.claude/skills/`, and `AGENTS.md`
+  - When the maintainer runs `npm run adapters:sync`
+  - Then the script reads every `.md` file under `.claude/agents/`, every `.md` file under `.claude/skills/`, and the root `AGENTS.md`
+  - And no file under `.claude/`, `AGENTS.md`, `CLAUDE.md`, or `memory/constitution.md` is modified, created, or deleted
+- **Priority:** must
+- **Satisfies:** IDEA-ADAPT-001 (desired outcomes 1, 4), RESEARCH-ADAPT-001 (Alternative A, Q3 verdict)
+
+---
+
+### REQ-ADAPT-018 — Adapter generation: write Cursor outputs
+
+- **Pattern:** Event-driven
+- **Statement:** WHEN a maintainer invokes `npm run adapters:sync`, the adapter generation script shall write the full set of Cursor adapter output files to `.cursor/rules/`, where the full set is: one `.mdc` file per `.md` file under `.claude/agents/`, one `.mdc` file per `.md` file under `.claude/skills/`, and `project-conventions.mdc`.
+- **Acceptance:**
+  - Given the canonical source files exist at `.claude/agents/` and `.claude/skills/`
+  - When the maintainer runs `npm run adapters:sync`
+  - Then `.cursor/rules/agent-<slug>.mdc` exists for every `.md` file under `.claude/agents/`
+  - And `.cursor/rules/skill-<slug>.mdc` exists for every `.md` file under `.claude/skills/`
+  - And `.cursor/rules/project-conventions.mdc` exists
+  - And the command exits with code 0 on success
+- **Priority:** must
+- **Satisfies:** IDEA-ADAPT-001 (desired outcomes 1, 4), RESEARCH-ADAPT-001 (Alternative A, Q3 verdict)
+
+---
+
+### REQ-ADAPT-019 — Adapter generation: write Codex outputs
+
+- **Pattern:** Event-driven
+- **Statement:** WHEN a maintainer invokes `npm run adapters:sync`, the adapter generation script shall write the full set of Codex adapter output files, where the full set is: one `.md` file per `.md` file under `.claude/agents/` written to `.codex/agents/<slug>.md`, one `.md` file per `.md` file under `.claude/skills/` written to `.codex/skills/<slug>.md`, and `.codex/agents/INDEX.md`.
+- **Acceptance:**
+  - Given the canonical source files exist at `.claude/agents/` and `.claude/skills/`
+  - When the maintainer runs `npm run adapters:sync`
+  - Then `.codex/agents/<slug>.md` exists for every `.md` file under `.claude/agents/`
+  - And `.codex/skills/<slug>.md` exists for every `.md` file under `.claude/skills/`
+  - And `.codex/agents/INDEX.md` exists
+  - And the command exits with code 0 on success
+- **Priority:** must
+- **Satisfies:** IDEA-ADAPT-001 (desired outcomes 1, 4), RESEARCH-ADAPT-001 (Alternative A, Q3 verdict)
+
+---
+
+### REQ-ADAPT-002 — Cursor adapter file format
+
+- **Pattern:** Ubiquitous
+- **Statement:** The adapter generation script shall produce every Cursor adapter file as a `.mdc` file containing a valid YAML frontmatter block before any body content, where valid means: a YAML block delimited by `---` on line 1 and a closing `---`, containing at minimum the fields `description` (non-empty string), `alwaysApply` (boolean), `x-generated: true` (boolean literal), `x-source` (non-empty string containing the repository-root-relative path of the canonical source file), and `x-regenerate: "npm run adapters:sync"` (string literal).
+- **Acceptance (direct file inspection):**
+  - Given a Cursor adapter file has been generated by `adapters:sync`
+  - When the file is read directly
+  - Then the file extension is `.mdc`
+  - And line 1 is `---`
+  - And the frontmatter block contains a non-empty string value for `description`
+  - And the frontmatter block contains a boolean value for `alwaysApply`
+  - And the frontmatter block contains `x-generated: true`
+  - And the frontmatter block contains a non-empty string value for `x-source`
+  - And the frontmatter block contains `x-regenerate: "npm run adapters:sync"`
+- **Acceptance (cursor-doctor validation):**
+  - Given a Cursor adapter file has been generated by `adapters:sync`
+  - When the file is passed to `cursor-doctor`
+  - Then `cursor-doctor` reports no structural errors on the file
+- **Priority:** must
+- **Satisfies:** IDEA-ADAPT-001 (constraint: generated files marked), RESEARCH-ADAPT-001 (Q7 verdict, Q1 — frontmatter schema)
+
+---
+
+### REQ-ADAPT-003 — Cursor rule type for agent-derived rules
+
+- **Pattern:** Ubiquitous
+- **Statement:** The adapter generation script shall set `alwaysApply: false` and a non-empty `description` field, and shall not set a `globs` field, in every Cursor rule derived from a `.claude/agents/` source file.
+- **Acceptance:**
+  - Given adapter files have been generated by `adapters:sync`
+  - When all `.mdc` files in `.cursor/rules/` derived from `.claude/agents/` are inspected
+  - Then every such file has `alwaysApply: false`
+  - And every such file has a non-empty string value for `description`
+  - And no such file contains a `globs` field
+- **Priority:** must
+- **Satisfies:** RESEARCH-ADAPT-001 (Q1 — always-apply budget ≈2,000 tokens, RISK-ADAPT-002)
+
+---
+
+### REQ-ADAPT-020 — Cursor rule type for skill-derived rules
+
+- **Pattern:** Ubiquitous
+- **Statement:** The adapter generation script shall set `alwaysApply: false` and a non-empty `description` field in every Cursor rule derived from a `.claude/skills/` source file.
+- **Acceptance:**
+  - Given adapter files have been generated by `adapters:sync`
+  - When all `.mdc` files in `.cursor/rules/` derived from `.claude/skills/` are inspected
+  - Then every such file has `alwaysApply: false`
+  - And every such file has a non-empty string value for `description`
+- **Priority:** must
+- **Satisfies:** RESEARCH-ADAPT-001 (Q1 — always-apply budget ≈2,000 tokens, RISK-ADAPT-002)
+
+---
+
+### REQ-ADAPT-021 — Cursor rule type for project-conventions rule
+
+- **Pattern:** Ubiquitous
+- **Statement:** The adapter generation script shall set `alwaysApply: true` in exactly one Cursor rule, the rule derived from `AGENTS.md` named `project-conventions.mdc`, and shall set `alwaysApply: false` in every other generated `.mdc` file.
+- **Acceptance:**
+  - Given adapter files have been generated by `adapters:sync`
+  - When all `.mdc` files in `.cursor/rules/` are inspected
+  - Then exactly one file has `alwaysApply: true`
+  - And that file is `.cursor/rules/project-conventions.mdc`
+  - And no other generated `.mdc` file has `alwaysApply: true`
+- **Priority:** must
+- **Satisfies:** RESEARCH-ADAPT-001 (Q1 — always-apply budget ≈2,000 tokens, RISK-ADAPT-002)
+
+---
+
+### REQ-ADAPT-004 — Cursor adapter file naming: agent-derived files
+
+- **Pattern:** Ubiquitous
+- **Statement:** The adapter generation script shall name each Cursor adapter file derived from a `.claude/agents/` source file using the kebab-case prefix `agent-` followed by the source file's base name without extension, with the `.mdc` extension.
+- **Acceptance:**
+  - Given the source file `.claude/agents/analyst.md` exists
+  - When `adapters:sync` runs
+  - Then the output file `.cursor/rules/agent-analyst.mdc` is created
+- **Priority:** must
+- **Satisfies:** RESEARCH-ADAPT-001 (Q1 — flat layout required, RISK-ADAPT-005)
+
+---
+
+### REQ-ADAPT-022 — Cursor adapter file naming: skill-derived files
+
+- **Pattern:** Ubiquitous
+- **Statement:** The adapter generation script shall name each Cursor adapter file derived from a `.claude/skills/` source file using the kebab-case prefix `skill-` followed by the source file's base name without extension, with the `.mdc` extension.
+- **Acceptance:**
+  - Given the source file `.claude/skills/verify.md` exists
+  - When `adapters:sync` runs
+  - Then the output file `.cursor/rules/skill-verify.mdc` is created
+- **Priority:** must
+- **Satisfies:** RESEARCH-ADAPT-001 (Q1 — flat layout required, RISK-ADAPT-005)
+
+---
+
+### REQ-ADAPT-023 — Cursor adapter file naming: conventions file
+
+- **Pattern:** Ubiquitous
+- **Statement:** The adapter generation script shall name the Cursor adapter file derived from `AGENTS.md` exactly `project-conventions.mdc`.
+- **Acceptance:**
+  - Given `AGENTS.md` exists at the repository root
+  - When `adapters:sync` runs
+  - Then the output file `.cursor/rules/project-conventions.mdc` is created
+- **Priority:** must
+- **Satisfies:** RESEARCH-ADAPT-001 (Q1 — flat layout required, RISK-ADAPT-005)
+
+---
+
+### REQ-ADAPT-024 — Cursor adapter flat layout constraint
+
+- **Pattern:** Ubiquitous
+- **Statement:** The adapter generation script shall place all generated `.mdc` files directly in `.cursor/rules/` with no subdirectory nesting.
+- **Acceptance:**
+  - Given `adapters:sync` has completed
+  - When the `.cursor/rules/` directory tree is inspected
+  - Then no `.mdc` file exists in any subdirectory of `.cursor/rules/`
+- **Priority:** must
+- **Satisfies:** RESEARCH-ADAPT-001 (Q1 — flat layout required, RISK-ADAPT-005)
+
+---
+
+### REQ-ADAPT-025 — Slug collision detection
+
+- **Pattern:** IF two source files under `.claude/agents/` or two source files under `.claude/skills/` share the same base name, THEN the adapter generation script shall fail with a non-zero exit code and emit a message to stderr identifying the conflicting paths.
+- **Acceptance:**
+  - Given two source files exist with the same base name (e.g., `.claude/agents/foo/analyst.md` and `.claude/agents/bar/analyst.md`)
+  - When `adapters:sync` runs
+  - Then the script exits with a non-zero exit code
+  - And stderr contains the relative paths of both conflicting source files
+- **Priority:** must
+- **Satisfies:** RESEARCH-ADAPT-001 (Q1 — naming convention, RISK-ADAPT-005)
+
+---
+
+### REQ-ADAPT-005 — Cursor adapter individual file size limit
+
+- **Pattern:** Ubiquitous
+- **Statement:** The adapter generation script shall produce each Cursor `.mdc` file with a total line count (including frontmatter) of no more than 500 lines, and if any source file would produce more than 500 lines, the script shall truncate the output at 490 lines and append `<!-- TRUNCATED: source exceeded 500 lines -->` as line 491.
+- **Acceptance:**
+  - Given all generated `.mdc` files in `.cursor/rules/`
+  - When each file's total line count (including frontmatter) is measured
+  - Then no file exceeds 491 lines
+  - And any file whose source would have produced more than 500 lines contains the text `<!-- TRUNCATED: source exceeded 500 lines -->` on line 491
```

**<sub><sub>![P1 Badge](https://img.shields.io/badge/P1-orange?style=flat)</sub></sub>  Reconcile impossible Cursor truncation line cap**

For truncated `.mdc` outputs, this acceptance criterion cannot be satisfied together with the rest of the PRD: REQ-ADAPT-002 requires a multi-line frontmatter block (plus separator/blank line), while REQ-ADAPT-005 also says to keep 490 source lines and append the truncation marker. That combination places the marker near file line 499, not 491, so an implementation must either violate this cap or drop additional source lines (breaking the 490-line truncation contract). This contradiction will cause downstream spec/test churn and ambiguous implementation behavior whenever a source exceeds 500 lines.

Useful? React with 👍 / 👎.

### Review Comment 3178193478

- Author: Luis85
- Path: specs/multi-framework-adapters/requirements.md
- Line: 45
- Commit: 925b6f9a360baa6e48b37d89cb9ae58b9b71037f
- Created: 2026-05-03T13:41:06Z
- Updated: 2026-05-03T13:41:06Z
- URL: https://github.com/Luis85/agentic-workflow/pull/262#discussion_r3178193478

```diff
@@ -0,0 +1,578 @@
+---
+id: PRD-ADAPT-001
+title: Multi-Framework Adapters for Cursor and Codex
+stage: requirements
+feature: multi-framework-adapters
+status: accepted
+owner: pm
+inputs:
+  - IDEA-ADAPT-001
+  - RESEARCH-ADAPT-001
+created: 2026-05-03
+updated: 2026-05-03
+version: 2.2
+---
+
+# PRD — Multi-Framework Adapters for Cursor and Codex
+
+## Summary
+
+Specorator is built and maintained through Claude Code; its agent definitions, skill definitions, and operating conventions live under `.claude/`. Teams who adopt the template but work in Cursor or Codex receive no equivalent guidance unless they hand-translate those files, which drifts silently. This feature adds a Node.js generation script (`npm run adapters:sync`) that converts the canonical `.claude/agents/`, `.claude/skills/`, and `AGENTS.md` sources into properly formatted Cursor `.mdc` rule files and new supplementary Codex instruction files. A companion hash-based check (`npm run adapters:check`) is wired into `npm run verify` and the existing CI workflow to detect staleness before a stale adapter reaches a user. Generated files are additive and clearly labelled — no canonical Claude file is touched.
+
+---
+
+## Goals
+
+- G1. Enable a Cursor user who clones the Specorator template to receive agent-role context and project-wide operating conventions from `.cursor/rules/` without any manual authoring.
+- G2. Enable a Codex user to receive agent-role detail and skill summaries that supplement the auto-loaded `AGENTS.md`, without disrupting the existing hand-authored `.codex/` files.
+- G3. Make adapter staleness visible before it reaches users: the local verify gate and CI both detect when canonical source files have changed without a corresponding regeneration.
+- G4. Keep the generation step low-friction for a template maintainer: one command regenerates all adapter files from the canonical source.
+- G5. Align generated adapter files with Strategic Priority 3: keeping the template portable across AI coding tools while preserving `AGENTS.md` and the workflow docs as source of truth.
+
+---
+
+## Non-goals
+
+- NG1. Adapters for Aider, Copilot, Gemini, or any framework beyond Cursor and Codex. Adding another framework requires a separate ADR per the constraint in `idea.md`.
+- NG2. Two-way sync: edits to Cursor or Codex adapter files are not propagated back to `.claude/`. The flow is strictly one-directional.
+- NG3. GUI or web tooling for adapter management. All mechanics are CLI and script-level.
+- NG4. Modification of any existing hand-authored file under `.codex/` (`.codex/README.md`, `.codex/instructions.md`, `.codex/workflows/*.md`). Those files are left as-is.
+- NG5. Modification of any canonical file: `.claude/`, `AGENTS.md`, `CLAUDE.md`, `memory/constitution.md`. The adapter script is additive-only.
+- NG6. Runtime orchestration: the adapters provide configuration context files, not execution wiring between Claude Code agents and Cursor or Codex agents.
+- NG7. Generating Specorator `templates/` artifacts for other frameworks; the adapters cover AI tool configuration files only.
+- NG8. Semantic validation of generated rule content (whether a rule will be effective in practice). Structural validation only.
+- NG9. CI-provider-specific configuration: this feature ships no CI-provider-specific files (e.g., `.github/workflows/`, `Jenkinsfile`, `.circleci/`). CI integration is achieved solely by invoking `npm run verify`, which any CI provider or release pipeline can call.
+- NG9. The adapter script shall not modify `AGENTS.md`; the `AGENTS.md` pointer to `.codex/agents/INDEX.md` is a manual one-time setup step documented in the adapter README, not automated.
```

Fixed in `348377e`. The duplicate non-goal ID has been split so CI-provider agnosticism remains `NG9` and AGENTS.md immutability is `NG10`; `npm run verify` passes locally.

### Review Comment 3178193538

- Author: Luis85
- Path: docs/adr/0029-adapter-pipeline-additive-only.md
- Line: 30
- Commit: 925b6f9a360baa6e48b37d89cb9ae58b9b71037f
- Created: 2026-05-03T13:41:08Z
- Updated: 2026-05-03T13:41:08Z
- URL: https://github.com/Luis85/agentic-workflow/pull/262#discussion_r3178193538

```diff
@@ -0,0 +1,99 @@
+---
+id: ADR-0029
+title: Make the multi-framework adapter pipeline additive-only over canonical sources
+status: accepted
+date: 2026-05-03
+deciders:
+  - architect
+consulted:
+  - pm
+  - analyst
+informed:
+  - dev
+  - qa
+supersedes: []
+superseded-by: []
+tags: [adapters, multi-framework, safety, generation]
+---
+
+# ADR-0029 — Make the multi-framework adapter pipeline additive-only over canonical sources
+
+## Status
+
+Accepted
+
+## Context
+
+The Multi-Framework Adapters feature (PRD-ADAPT-001) introduces a Node.js generation script that converts canonical Claude-baseline files into Cursor and Codex adapter outputs. Two boundary properties of this pipeline are architecturally load-bearing:
+
+1. The script must never modify any canonical source file (`.claude/`, `AGENTS.md`, `CLAUDE.md`, `memory/constitution.md`). Captured in PRD non-goal NG5.
+2. The script must never modify any hand-authored Codex file (`.codex/README.md`, `.codex/instructions.md`, `.codex/workflows/*.md`). Captured in PRD non-goal NG4 and REQ-ADAPT-007b.
```

Fixed in `348377e`. The ADR now references the active `REQ-ADAPT-026` ID and the current non-goal set; `npm run verify` passes locally.

### Review Comment 3178193597

- Author: Luis85
- Path: specs/multi-framework-adapters/requirements.md
- Line: 257
- Commit: 21ff5deadd7e08f560e41eaeb63d5c08bc138b03
- Created: 2026-05-03T13:41:10Z
- Updated: 2026-05-03T13:41:10Z
- URL: https://github.com/Luis85/agentic-workflow/pull/262#discussion_r3178193597

```diff
@@ -0,0 +1,578 @@
+---
+id: PRD-ADAPT-001
+title: Multi-Framework Adapters for Cursor and Codex
+stage: requirements
+feature: multi-framework-adapters
+status: accepted
+owner: pm
+inputs:
+  - IDEA-ADAPT-001
+  - RESEARCH-ADAPT-001
+created: 2026-05-03
+updated: 2026-05-03
+version: 2.2
+---
+
+# PRD — Multi-Framework Adapters for Cursor and Codex
+
+## Summary
+
+Specorator is built and maintained through Claude Code; its agent definitions, skill definitions, and operating conventions live under `.claude/`. Teams who adopt the template but work in Cursor or Codex receive no equivalent guidance unless they hand-translate those files, which drifts silently. This feature adds a Node.js generation script (`npm run adapters:sync`) that converts the canonical `.claude/agents/`, `.claude/skills/`, and `AGENTS.md` sources into properly formatted Cursor `.mdc` rule files and new supplementary Codex instruction files. A companion hash-based check (`npm run adapters:check`) is wired into `npm run verify` and the existing CI workflow to detect staleness before a stale adapter reaches a user. Generated files are additive and clearly labelled — no canonical Claude file is touched.
+
+---
+
+## Goals
+
+- G1. Enable a Cursor user who clones the Specorator template to receive agent-role context and project-wide operating conventions from `.cursor/rules/` without any manual authoring.
+- G2. Enable a Codex user to receive agent-role detail and skill summaries that supplement the auto-loaded `AGENTS.md`, without disrupting the existing hand-authored `.codex/` files.
+- G3. Make adapter staleness visible before it reaches users: the local verify gate and CI both detect when canonical source files have changed without a corresponding regeneration.
+- G4. Keep the generation step low-friction for a template maintainer: one command regenerates all adapter files from the canonical source.
+- G5. Align generated adapter files with Strategic Priority 3: keeping the template portable across AI coding tools while preserving `AGENTS.md` and the workflow docs as source of truth.
+
+---
+
+## Non-goals
+
+- NG1. Adapters for Aider, Copilot, Gemini, or any framework beyond Cursor and Codex. Adding another framework requires a separate ADR per the constraint in `idea.md`.
+- NG2. Two-way sync: edits to Cursor or Codex adapter files are not propagated back to `.claude/`. The flow is strictly one-directional.
+- NG3. GUI or web tooling for adapter management. All mechanics are CLI and script-level.
+- NG4. Modification of any existing hand-authored file under `.codex/` (`.codex/README.md`, `.codex/instructions.md`, `.codex/workflows/*.md`). Those files are left as-is.
+- NG5. Modification of any canonical file: `.claude/`, `AGENTS.md`, `CLAUDE.md`, `memory/constitution.md`. The adapter script is additive-only.
+- NG6. Runtime orchestration: the adapters provide configuration context files, not execution wiring between Claude Code agents and Cursor or Codex agents.
+- NG7. Generating Specorator `templates/` artifacts for other frameworks; the adapters cover AI tool configuration files only.
+- NG8. Semantic validation of generated rule content (whether a rule will be effective in practice). Structural validation only.
+- NG9. CI-provider-specific configuration: this feature ships no CI-provider-specific files (e.g., `.github/workflows/`, `Jenkinsfile`, `.circleci/`). CI integration is achieved solely by invoking `npm run verify`, which any CI provider or release pipeline can call.
+- NG10. The adapter script shall not modify `AGENTS.md`; the `AGENTS.md` pointer to `.codex/agents/INDEX.md` is a manual one-time setup step documented in the adapter README, not automated.
+
+---
+
+## Personas / stakeholders
+
+| Persona | Need | Why it matters |
+|---|---|---|
+| Template maintainer (Claude Code user) | Run one command to push canonical agent/skill changes to Cursor and Codex users without manual file editing | Manual translation does not scale; drift is invisible without this feature |
+| Cursor adopter | Receive role-scoped Cursor rules and project-wide conventions on first open, without needing to understand `.claude/` structure | Without adapter files, Cursor agent receives no Specorator workflow context |
+| Codex adopter | Receive agent-role detail and skill summaries beyond what `AGENTS.md` alone provides | `AGENTS.md` gives project-wide context but lacks the depth of per-agent definitions in `.claude/agents/` |
+| Future contributor | Recognise generated files as generated and not edit them by hand | Prevents silent loss of changes on next regeneration |
+
+---
+
+## Jobs to be done
+
+- When **I update an agent definition in `.claude/agents/`**, I want to **run a single command and know all adapter files are updated**, so I can **trust that Cursor and Codex users see the same role guidance I just changed**.
+- When **I open the Specorator template in Cursor IDE for the first time**, I want to **have role-specific rules loaded automatically**, so I can **operate within the correct agent role without reading the `.claude/` folder structure**.
+- When **I run `npm run verify` or push a PR**, I want to **get a clear failure if adapter files are stale**, so I can **regenerate before the stale state is visible to other users**.
+- When **I am working in Codex and need deeper guidance on a specific agent role**, I want to **find a generated file that supplements `AGENTS.md`**, so I can **understand the agent's scope without leaving my tool**.
+
+---
+
+## Functional requirements (EARS)
+
+### REQ-ADAPT-001 — Adapter generation: read canonical sources
+
+- **Pattern:** Event-driven
+- **Statement:** WHEN a maintainer invokes `npm run adapters:sync`, the adapter generation script shall read every `.md` file under `.claude/agents/`, every `.md` file under `.claude/skills/`, and the root `AGENTS.md` file.
+- **Acceptance:**
+  - Given the canonical source files exist at `.claude/agents/`, `.claude/skills/`, and `AGENTS.md`
+  - When the maintainer runs `npm run adapters:sync`
+  - Then the script reads every `.md` file under `.claude/agents/`, every `.md` file under `.claude/skills/`, and the root `AGENTS.md`
+  - And no file under `.claude/`, `AGENTS.md`, `CLAUDE.md`, or `memory/constitution.md` is modified, created, or deleted
+- **Priority:** must
+- **Satisfies:** IDEA-ADAPT-001 (desired outcomes 1, 4), RESEARCH-ADAPT-001 (Alternative A, Q3 verdict)
+
+---
+
+### REQ-ADAPT-018 — Adapter generation: write Cursor outputs
+
+- **Pattern:** Event-driven
+- **Statement:** WHEN a maintainer invokes `npm run adapters:sync`, the adapter generation script shall write the full set of Cursor adapter output files to `.cursor/rules/`, where the full set is: one `.mdc` file per `.md` file under `.claude/agents/`, one `.mdc` file per `.md` file under `.claude/skills/`, and `project-conventions.mdc`.
+- **Acceptance:**
+  - Given the canonical source files exist at `.claude/agents/` and `.claude/skills/`
+  - When the maintainer runs `npm run adapters:sync`
+  - Then `.cursor/rules/agent-<slug>.mdc` exists for every `.md` file under `.claude/agents/`
+  - And `.cursor/rules/skill-<slug>.mdc` exists for every `.md` file under `.claude/skills/`
+  - And `.cursor/rules/project-conventions.mdc` exists
+  - And the command exits with code 0 on success
+- **Priority:** must
+- **Satisfies:** IDEA-ADAPT-001 (desired outcomes 1, 4), RESEARCH-ADAPT-001 (Alternative A, Q3 verdict)
+
+---
+
+### REQ-ADAPT-019 — Adapter generation: write Codex outputs
+
+- **Pattern:** Event-driven
+- **Statement:** WHEN a maintainer invokes `npm run adapters:sync`, the adapter generation script shall write the full set of Codex adapter output files, where the full set is: one `.md` file per `.md` file under `.claude/agents/` written to `.codex/agents/<slug>.md`, one `.md` file per `.md` file under `.claude/skills/` written to `.codex/skills/<slug>.md`, and `.codex/agents/INDEX.md`.
+- **Acceptance:**
+  - Given the canonical source files exist at `.claude/agents/` and `.claude/skills/`
+  - When the maintainer runs `npm run adapters:sync`
+  - Then `.codex/agents/<slug>.md` exists for every `.md` file under `.claude/agents/`
+  - And `.codex/skills/<slug>.md` exists for every `.md` file under `.claude/skills/`
+  - And `.codex/agents/INDEX.md` exists
+  - And the command exits with code 0 on success
+- **Priority:** must
+- **Satisfies:** IDEA-ADAPT-001 (desired outcomes 1, 4), RESEARCH-ADAPT-001 (Alternative A, Q3 verdict)
+
+---
+
+### REQ-ADAPT-002 — Cursor adapter file format
+
+- **Pattern:** Ubiquitous
+- **Statement:** The adapter generation script shall produce every Cursor adapter file as a `.mdc` file containing a valid YAML frontmatter block before any body content, where valid means: a YAML block delimited by `---` on line 1 and a closing `---`, containing at minimum the fields `description` (non-empty string), `alwaysApply` (boolean), `x-generated: true` (boolean literal), `x-source` (non-empty string containing the repository-root-relative path of the canonical source file), and `x-regenerate: "npm run adapters:sync"` (string literal).
+- **Acceptance (direct file inspection):**
+  - Given a Cursor adapter file has been generated by `adapters:sync`
+  - When the file is read directly
+  - Then the file extension is `.mdc`
+  - And line 1 is `---`
+  - And the frontmatter block contains a non-empty string value for `description`
+  - And the frontmatter block contains a boolean value for `alwaysApply`
+  - And the frontmatter block contains `x-generated: true`
+  - And the frontmatter block contains a non-empty string value for `x-source`
+  - And the frontmatter block contains `x-regenerate: "npm run adapters:sync"`
+- **Acceptance (cursor-doctor validation):**
+  - Given a Cursor adapter file has been generated by `adapters:sync`
+  - When the file is passed to `cursor-doctor`
+  - Then `cursor-doctor` reports no structural errors on the file
+- **Priority:** must
+- **Satisfies:** IDEA-ADAPT-001 (constraint: generated files marked), RESEARCH-ADAPT-001 (Q7 verdict, Q1 — frontmatter schema)
+
+---
+
+### REQ-ADAPT-003 — Cursor rule type for agent-derived rules
+
+- **Pattern:** Ubiquitous
+- **Statement:** The adapter generation script shall set `alwaysApply: false` and a non-empty `description` field, and shall not set a `globs` field, in every Cursor rule derived from a `.claude/agents/` source file.
+- **Acceptance:**
+  - Given adapter files have been generated by `adapters:sync`
+  - When all `.mdc` files in `.cursor/rules/` derived from `.claude/agents/` are inspected
+  - Then every such file has `alwaysApply: false`
+  - And every such file has a non-empty string value for `description`
+  - And no such file contains a `globs` field
+- **Priority:** must
+- **Satisfies:** RESEARCH-ADAPT-001 (Q1 — always-apply budget ≈2,000 tokens, RISK-ADAPT-002)
+
+---
+
+### REQ-ADAPT-020 — Cursor rule type for skill-derived rules
+
+- **Pattern:** Ubiquitous
+- **Statement:** The adapter generation script shall set `alwaysApply: false` and a non-empty `description` field in every Cursor rule derived from a `.claude/skills/` source file.
+- **Acceptance:**
+  - Given adapter files have been generated by `adapters:sync`
+  - When all `.mdc` files in `.cursor/rules/` derived from `.claude/skills/` are inspected
+  - Then every such file has `alwaysApply: false`
+  - And every such file has a non-empty string value for `description`
+- **Priority:** must
+- **Satisfies:** RESEARCH-ADAPT-001 (Q1 — always-apply budget ≈2,000 tokens, RISK-ADAPT-002)
+
+---
+
+### REQ-ADAPT-021 — Cursor rule type for project-conventions rule
+
+- **Pattern:** Ubiquitous
+- **Statement:** The adapter generation script shall set `alwaysApply: true` in exactly one Cursor rule, the rule derived from `AGENTS.md` named `project-conventions.mdc`, and shall set `alwaysApply: false` in every other generated `.mdc` file.
+- **Acceptance:**
+  - Given adapter files have been generated by `adapters:sync`
+  - When all `.mdc` files in `.cursor/rules/` are inspected
+  - Then exactly one file has `alwaysApply: true`
+  - And that file is `.cursor/rules/project-conventions.mdc`
+  - And no other generated `.mdc` file has `alwaysApply: true`
+- **Priority:** must
+- **Satisfies:** RESEARCH-ADAPT-001 (Q1 — always-apply budget ≈2,000 tokens, RISK-ADAPT-002)
+
+---
+
+### REQ-ADAPT-004 — Cursor adapter file naming: agent-derived files
+
+- **Pattern:** Ubiquitous
+- **Statement:** The adapter generation script shall name each Cursor adapter file derived from a `.claude/agents/` source file using the kebab-case prefix `agent-` followed by the source file's base name without extension, with the `.mdc` extension.
+- **Acceptance:**
+  - Given the source file `.claude/agents/analyst.md` exists
+  - When `adapters:sync` runs
+  - Then the output file `.cursor/rules/agent-analyst.mdc` is created
+- **Priority:** must
+- **Satisfies:** RESEARCH-ADAPT-001 (Q1 — flat layout required, RISK-ADAPT-005)
+
+---
+
+### REQ-ADAPT-022 — Cursor adapter file naming: skill-derived files
+
+- **Pattern:** Ubiquitous
+- **Statement:** The adapter generation script shall name each Cursor adapter file derived from a `.claude/skills/` source file using the kebab-case prefix `skill-` followed by the source file's base name without extension, with the `.mdc` extension.
+- **Acceptance:**
+  - Given the source file `.claude/skills/verify.md` exists
+  - When `adapters:sync` runs
+  - Then the output file `.cursor/rules/skill-verify.mdc` is created
+- **Priority:** must
+- **Satisfies:** RESEARCH-ADAPT-001 (Q1 — flat layout required, RISK-ADAPT-005)
+
+---
+
+### REQ-ADAPT-023 — Cursor adapter file naming: conventions file
+
+- **Pattern:** Ubiquitous
+- **Statement:** The adapter generation script shall name the Cursor adapter file derived from `AGENTS.md` exactly `project-conventions.mdc`.
+- **Acceptance:**
+  - Given `AGENTS.md` exists at the repository root
+  - When `adapters:sync` runs
+  - Then the output file `.cursor/rules/project-conventions.mdc` is created
+- **Priority:** must
+- **Satisfies:** RESEARCH-ADAPT-001 (Q1 — flat layout required, RISK-ADAPT-005)
+
+---
+
+### REQ-ADAPT-024 — Cursor adapter flat layout constraint
+
+- **Pattern:** Ubiquitous
+- **Statement:** The adapter generation script shall place all generated `.mdc` files directly in `.cursor/rules/` with no subdirectory nesting.
+- **Acceptance:**
+  - Given `adapters:sync` has completed
+  - When the `.cursor/rules/` directory tree is inspected
+  - Then no `.mdc` file exists in any subdirectory of `.cursor/rules/`
+- **Priority:** must
+- **Satisfies:** RESEARCH-ADAPT-001 (Q1 — flat layout required, RISK-ADAPT-005)
+
+---
+
+### REQ-ADAPT-025 — Slug collision detection
+
+- **Pattern:** IF two source files under `.claude/agents/` or two source files under `.claude/skills/` share the same base name, THEN the adapter generation script shall fail with a non-zero exit code and emit a message to stderr identifying the conflicting paths.
+- **Acceptance:**
+  - Given two source files exist with the same base name (e.g., `.claude/agents/foo/analyst.md` and `.claude/agents/bar/analyst.md`)
+  - When `adapters:sync` runs
+  - Then the script exits with a non-zero exit code
+  - And stderr contains the relative paths of both conflicting source files
+- **Priority:** must
+- **Satisfies:** RESEARCH-ADAPT-001 (Q1 — naming convention, RISK-ADAPT-005)
+
+---
+
+### REQ-ADAPT-005 — Cursor adapter individual file size limit
+
+- **Pattern:** Ubiquitous
+- **Statement:** The adapter generation script shall produce each Cursor `.mdc` file with a total line count (including frontmatter) of no more than 500 lines, and if any source file would produce more than 500 lines, the script shall truncate the output at 490 lines and append `<!-- TRUNCATED: source exceeded 500 lines -->` as line 491.
+- **Acceptance:**
+  - Given all generated `.mdc` files in `.cursor/rules/`
+  - When each file's total line count (including frontmatter) is measured
+  - Then no file exceeds 491 lines
+  - And any file whose source would have produced more than 500 lines contains the text `<!-- TRUNCATED: source exceeded 500 lines -->` on line 491
```

Fixed in `348377e`. REQ-ADAPT-005 now states the rendered `.mdc` arithmetic explicitly, and the task/state artifacts no longer expect a 491-line rendered Cursor file; `npm run verify` passes locally.

## Raw API Payload

<details>
<summary>JSON snapshot</summary>

```json
{
  "type": "pull_request",
  "item": {
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/262",
    "id": 3620105047,
    "node_id": "PR_kwDOSNUxQM7XxmtX",
    "html_url": "https://github.com/Luis85/agentic-workflow/pull/262",
    "diff_url": "https://github.com/Luis85/agentic-workflow/pull/262.diff",
    "patch_url": "https://github.com/Luis85/agentic-workflow/pull/262.patch",
    "issue_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/262",
    "number": 262,
    "state": "closed",
    "locked": false,
    "title": "feat(adapters): land planning artifacts for multi-framework adapters",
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
    "body": "Closes #260.\n\n## Summary\n\n- Lands Stages 1–6 planning artifacts for the **Multi-Framework Adapters** feature.\n- Adds a Node.js generation script and drift check spec that converts the canonical Claude baseline (`.claude/agents/`, `.claude/skills/`, `AGENTS.md`) into framework-adapter files for Cursor (`.cursor/rules/*.mdc`) and Codex (`.codex/agents/`, `.codex/skills/`, `INDEX.md`). Generated files are additive; no canonical Claude file is touched.\n- Drift detection wires into `npm run verify` and is **CI-provider agnostic** (NG9): no `.github/workflows/`, `Jenkinsfile`, or `.circleci/` files are required or shipped.\n- Two ADRs: ADR-0028 (Claude baseline canonical) and ADR-0029 (additive-only pipeline).\n\n## Artifacts (`specs/multi-framework-adapters/`)\n\n| Stage | File | ID |\n|---|---|---|\n| Idea | `idea.md` | IDEA-ADAPT-001 |\n| Research | `research.md` | RESEARCH-ADAPT-001 |\n| Requirements | `requirements.md` v2.2 | PRD-ADAPT-001 |\n| Design | `design.md` | DESIGN-ADAPT-001 |\n| Specification | `spec.md` | SPECDOC-ADAPT-001 |\n| Tasks | `tasks.md` | TASKS-ADAPT-001 |\n\n24 functional REQs, 7 NFRs, 9 non-goals, 23 edge cases, 40 test scenarios, 33 tasks across 10 phases (TDD-ordered).\n\n## Out of scope (this PR)\n\nImplementation tasks T-ADAPT-001..033 land in follow-up PRs per `tasks.md`. This PR ships planning artifacts + ADRs only.\n\n## What was done end-to-end\n\nThe full Specorator lifecycle (Stages 1–6) ran via `/orchestrate`, with one `/spec:clarify` gate after Requirements and one `/spec:analyze` gate before Tasks. Outcomes:\n\n- Clarify gate raised 29 items (3 blockers); all resolved in PRD v2.\n- Analyze gate raised 7 items (3 blockers, 4 nice-to-resolve); all resolved across requirements/design/spec.\n- During the verify pass, REQ IDs with letter suffixes (`REQ-ADAPT-001a/b/c` from the PM split convention) were renumbered to sequential 3-digit IDs to match the project's `traceabilityIdPattern`. 121 references updated across 5 files.\n\n## Test plan\n\n- [ ] CI verify gate (Linux) green.\n- [ ] `check:traceability` ✓ (verified locally on Windows).\n- [ ] `check:links` ✓ (verified locally on Windows).\n- [ ] `check:adr-index` ✓ (ADR-0028 and ADR-0029 indexed).\n- [ ] `check:frontmatter` ✓.\n- [ ] `check:agents` ✓.\n- [ ] `check:automation-registry` ✓.\n- [ ] Reviewer confirms NG9 (CI-provider agnostic) holds.\n\n## Notes for reviewer\n\n- Local `test:scripts` is flaky on Windows (different unrelated tests fail per run with `STATUS_STACK_BUFFER_OVERRUN` / fork failures); CI on Linux is the real gate for that step.\n- Implementation is gated to follow-up PRs; this PR is documentation + ADR only.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
    "created_at": "2026-05-03T12:58:52Z",
    "updated_at": "2026-05-03T13:44:43Z",
    "closed_at": "2026-05-03T13:44:41Z",
    "merged_at": "2026-05-03T13:44:41Z",
    "merge_commit_sha": "35c6f93cb25c93b94d2fc33c369e6d66a9693f04",
    "assignees": [],
    "requested_reviewers": [],
    "requested_teams": [],
    "labels": [],
    "milestone": null,
    "draft": false,
    "commits_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/262/commits",
    "review_comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/262/comments",
    "review_comment_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments{/number}",
    "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/262/comments",
    "statuses_url": "https://api.github.com/repos/Luis85/agentic-workflow/statuses/348377e6603c8c6d6bd7d9be256f4d1c386cd3af",
    "head": {
      "label": "Luis85:feat/multi-framework-adapters",
      "ref": "feat/multi-framework-adapters",
      "sha": "348377e6603c8c6d6bd7d9be256f4d1c386cd3af",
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
      "sha": "05c6d40e3e06d182e55faf80e8b62183bfbd15d6",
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
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/262"
      },
      "html": {
        "href": "https://github.com/Luis85/agentic-workflow/pull/262"
      },
      "issue": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/issues/262"
      },
      "comments": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/issues/262/comments"
      },
      "review_comments": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/262/comments"
      },
      "review_comment": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments{/number}"
      },
      "commits": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/262/commits"
      },
      "statuses": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/statuses/348377e6603c8c6d6bd7d9be256f4d1c386cd3af"
      }
    },
    "author_association": "OWNER",
    "auto_merge": null,
    "assignee": null,
    "active_lock_reason": null,
    "commits": 5,
    "changed_files": 10,
    "additions": 4274,
    "deletions": 0
  },
  "comments": [
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/comments/4366305125",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/262#issuecomment-4366305125",
      "issue_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/262",
      "id": 4366305125,
      "node_id": "IC_kwDOSNUxQM8AAAABBECHZQ",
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
      "created_at": "2026-05-03T13:41:22Z",
      "updated_at": "2026-05-03T13:41:22Z",
      "body": "@codex review",
      "author_association": "OWNER",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/comments/4366305125/reactions",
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
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/comments/4366308971",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/262#issuecomment-4366308971",
      "issue_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/262",
      "id": 4366308971,
      "node_id": "IC_kwDOSNUxQM8AAAABBECWaw",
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
      "created_at": "2026-05-03T13:43:29Z",
      "updated_at": "2026-05-03T13:43:29Z",
      "body": "Codex Review: Didn't find any major issues. :rocket:\n\n<details> <summary>ℹ️ About Codex in GitHub</summary>\n<br/>\n\n[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you\n- Open a pull request for review\n- Mark a draft as ready\n- Comment \"@codex review\".\n\nIf Codex has suggestions, it will comment; otherwise it will react with 👍.\n\n\n\n\nCodex can also answer questions or update the PR. Try commenting \"@codex address that feedback\".\n            \n</details>",
      "author_association": "NONE",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/comments/4366308971/reactions",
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
      "id": 25107814853,
      "node_id": "HRDE_lADOSNUxQM8AAAABBJVWbs8AAAAF2IrZxQ",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25107814853",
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
      "created_at": "2026-05-03T13:44:43Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/262",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/262/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/262/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/262/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/262",
        "id": 4371863150,
        "node_id": "PR_kwDOSNUxQM7XxmtX",
        "number": 262,
        "title": "feat(adapters): land planning artifacts for multi-framework adapters",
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
        "created_at": "2026-05-03T12:58:52Z",
        "updated_at": "2026-05-03T13:44:43Z",
        "closed_at": "2026-05-03T13:44:41Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/262",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/262",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/262.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/262.patch",
          "merged_at": "2026-05-03T13:44:41Z"
        },
        "body": "Closes #260.\n\n## Summary\n\n- Lands Stages 1–6 planning artifacts for the **Multi-Framework Adapters** feature.\n- Adds a Node.js generation script and drift check spec that converts the canonical Claude baseline (`.claude/agents/`, `.claude/skills/`, `AGENTS.md`) into framework-adapter files for Cursor (`.cursor/rules/*.mdc`) and Codex (`.codex/agents/`, `.codex/skills/`, `INDEX.md`). Generated files are additive; no canonical Claude file is touched.\n- Drift detection wires into `npm run verify` and is **CI-provider agnostic** (NG9): no `.github/workflows/`, `Jenkinsfile`, or `.circleci/` files are required or shipped.\n- Two ADRs: ADR-0028 (Claude baseline canonical) and ADR-0029 (additive-only pipeline).\n\n## Artifacts (`specs/multi-framework-adapters/`)\n\n| Stage | File | ID |\n|---|---|---|\n| Idea | `idea.md` | IDEA-ADAPT-001 |\n| Research | `research.md` | RESEARCH-ADAPT-001 |\n| Requirements | `requirements.md` v2.2 | PRD-ADAPT-001 |\n| Design | `design.md` | DESIGN-ADAPT-001 |\n| Specification | `spec.md` | SPECDOC-ADAPT-001 |\n| Tasks | `tasks.md` | TASKS-ADAPT-001 |\n\n24 functional REQs, 7 NFRs, 9 non-goals, 23 edge cases, 40 test scenarios, 33 tasks across 10 phases (TDD-ordered).\n\n## Out of scope (this PR)\n\nImplementation tasks T-ADAPT-001..033 land in follow-up PRs per `tasks.md`. This PR ships planning artifacts + ADRs only.\n\n## What was done end-to-end\n\nThe full Specorator lifecycle (Stages 1–6) ran via `/orchestrate`, with one `/spec:clarify` gate after Requirements and one `/spec:analyze` gate before Tasks. Outcomes:\n\n- Clarify gate raised 29 items (3 blockers); all resolved in PRD v2.\n- Analyze gate raised 7 items (3 blockers, 4 nice-to-resolve); all resolved across requirements/design/spec.\n- During the verify pass, REQ IDs with letter suffixes (`REQ-ADAPT-001a/b/c` from the PM split convention) were renumbered to sequential 3-digit IDs to match the project's `traceabilityIdPattern`. 121 references updated across 5 files.\n\n## Test plan\n\n- [ ] CI verify gate (Linux) green.\n- [ ] `check:traceability` ✓ (verified locally on Windows).\n- [ ] `check:links` ✓ (verified locally on Windows).\n- [ ] `check:adr-index` ✓ (ADR-0028 and ADR-0029 indexed).\n- [ ] `check:frontmatter` ✓.\n- [ ] `check:agents` ✓.\n- [ ] `check:automation-registry` ✓.\n- [ ] Reviewer confirms NG9 (CI-provider agnostic) holds.\n\n## Notes for reviewer\n\n- Local `test:scripts` is flaky on Windows (different unrelated tests fail per run with `STATUS_STACK_BUFFER_OVERRUN` / fork failures); CI on Linux is the real gate for that step.\n- Implementation is gated to follow-up PRs; this PR is documentation + ADR only.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/262/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/262/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25107814424,
      "node_id": "CE_lADOSNUxQM8AAAABBJVWbs8AAAAF2IrYGA",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25107814424",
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
      "created_at": "2026-05-03T13:44:41Z",
      "state_reason": null,
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/262",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/262/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/262/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/262/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/262",
        "id": 4371863150,
        "node_id": "PR_kwDOSNUxQM7XxmtX",
        "number": 262,
        "title": "feat(adapters): land planning artifacts for multi-framework adapters",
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
        "created_at": "2026-05-03T12:58:52Z",
        "updated_at": "2026-05-03T13:44:43Z",
        "closed_at": "2026-05-03T13:44:41Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/262",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/262",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/262.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/262.patch",
          "merged_at": "2026-05-03T13:44:41Z"
        },
        "body": "Closes #260.\n\n## Summary\n\n- Lands Stages 1–6 planning artifacts for the **Multi-Framework Adapters** feature.\n- Adds a Node.js generation script and drift check spec that converts the canonical Claude baseline (`.claude/agents/`, `.claude/skills/`, `AGENTS.md`) into framework-adapter files for Cursor (`.cursor/rules/*.mdc`) and Codex (`.codex/agents/`, `.codex/skills/`, `INDEX.md`). Generated files are additive; no canonical Claude file is touched.\n- Drift detection wires into `npm run verify` and is **CI-provider agnostic** (NG9): no `.github/workflows/`, `Jenkinsfile`, or `.circleci/` files are required or shipped.\n- Two ADRs: ADR-0028 (Claude baseline canonical) and ADR-0029 (additive-only pipeline).\n\n## Artifacts (`specs/multi-framework-adapters/`)\n\n| Stage | File | ID |\n|---|---|---|\n| Idea | `idea.md` | IDEA-ADAPT-001 |\n| Research | `research.md` | RESEARCH-ADAPT-001 |\n| Requirements | `requirements.md` v2.2 | PRD-ADAPT-001 |\n| Design | `design.md` | DESIGN-ADAPT-001 |\n| Specification | `spec.md` | SPECDOC-ADAPT-001 |\n| Tasks | `tasks.md` | TASKS-ADAPT-001 |\n\n24 functional REQs, 7 NFRs, 9 non-goals, 23 edge cases, 40 test scenarios, 33 tasks across 10 phases (TDD-ordered).\n\n## Out of scope (this PR)\n\nImplementation tasks T-ADAPT-001..033 land in follow-up PRs per `tasks.md`. This PR ships planning artifacts + ADRs only.\n\n## What was done end-to-end\n\nThe full Specorator lifecycle (Stages 1–6) ran via `/orchestrate`, with one `/spec:clarify` gate after Requirements and one `/spec:analyze` gate before Tasks. Outcomes:\n\n- Clarify gate raised 29 items (3 blockers); all resolved in PRD v2.\n- Analyze gate raised 7 items (3 blockers, 4 nice-to-resolve); all resolved across requirements/design/spec.\n- During the verify pass, REQ IDs with letter suffixes (`REQ-ADAPT-001a/b/c` from the PM split convention) were renumbered to sequential 3-digit IDs to match the project's `traceabilityIdPattern`. 121 references updated across 5 files.\n\n## Test plan\n\n- [ ] CI verify gate (Linux) green.\n- [ ] `check:traceability` ✓ (verified locally on Windows).\n- [ ] `check:links` ✓ (verified locally on Windows).\n- [ ] `check:adr-index` ✓ (ADR-0028 and ADR-0029 indexed).\n- [ ] `check:frontmatter` ✓.\n- [ ] `check:agents` ✓.\n- [ ] `check:automation-registry` ✓.\n- [ ] Reviewer confirms NG9 (CI-provider agnostic) holds.\n\n## Notes for reviewer\n\n- Local `test:scripts` is flaky on Windows (different unrelated tests fail per run with `STATUS_STACK_BUFFER_OVERRUN` / fork failures); CI on Linux is the real gate for that step.\n- Implementation is gated to follow-up PRs; this PR is documentation + ADR only.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/262/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/262/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25107814419,
      "node_id": "ME_lADOSNUxQM8AAAABBJVWbs8AAAAF2IrYEw",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25107814419",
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
      "commit_id": "35c6f93cb25c93b94d2fc33c369e6d66a9693f04",
      "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/35c6f93cb25c93b94d2fc33c369e6d66a9693f04",
      "created_at": "2026-05-03T13:44:41Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/262",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/262/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/262/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/262/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/262",
        "id": 4371863150,
        "node_id": "PR_kwDOSNUxQM7XxmtX",
        "number": 262,
        "title": "feat(adapters): land planning artifacts for multi-framework adapters",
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
        "created_at": "2026-05-03T12:58:52Z",
        "updated_at": "2026-05-03T13:44:43Z",
        "closed_at": "2026-05-03T13:44:41Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/262",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/262",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/262.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/262.patch",
          "merged_at": "2026-05-03T13:44:41Z"
        },
        "body": "Closes #260.\n\n## Summary\n\n- Lands Stages 1–6 planning artifacts for the **Multi-Framework Adapters** feature.\n- Adds a Node.js generation script and drift check spec that converts the canonical Claude baseline (`.claude/agents/`, `.claude/skills/`, `AGENTS.md`) into framework-adapter files for Cursor (`.cursor/rules/*.mdc`) and Codex (`.codex/agents/`, `.codex/skills/`, `INDEX.md`). Generated files are additive; no canonical Claude file is touched.\n- Drift detection wires into `npm run verify` and is **CI-provider agnostic** (NG9): no `.github/workflows/`, `Jenkinsfile`, or `.circleci/` files are required or shipped.\n- Two ADRs: ADR-0028 (Claude baseline canonical) and ADR-0029 (additive-only pipeline).\n\n## Artifacts (`specs/multi-framework-adapters/`)\n\n| Stage | File | ID |\n|---|---|---|\n| Idea | `idea.md` | IDEA-ADAPT-001 |\n| Research | `research.md` | RESEARCH-ADAPT-001 |\n| Requirements | `requirements.md` v2.2 | PRD-ADAPT-001 |\n| Design | `design.md` | DESIGN-ADAPT-001 |\n| Specification | `spec.md` | SPECDOC-ADAPT-001 |\n| Tasks | `tasks.md` | TASKS-ADAPT-001 |\n\n24 functional REQs, 7 NFRs, 9 non-goals, 23 edge cases, 40 test scenarios, 33 tasks across 10 phases (TDD-ordered).\n\n## Out of scope (this PR)\n\nImplementation tasks T-ADAPT-001..033 land in follow-up PRs per `tasks.md`. This PR ships planning artifacts + ADRs only.\n\n## What was done end-to-end\n\nThe full Specorator lifecycle (Stages 1–6) ran via `/orchestrate`, with one `/spec:clarify` gate after Requirements and one `/spec:analyze` gate before Tasks. Outcomes:\n\n- Clarify gate raised 29 items (3 blockers); all resolved in PRD v2.\n- Analyze gate raised 7 items (3 blockers, 4 nice-to-resolve); all resolved across requirements/design/spec.\n- During the verify pass, REQ IDs with letter suffixes (`REQ-ADAPT-001a/b/c` from the PM split convention) were renumbered to sequential 3-digit IDs to match the project's `traceabilityIdPattern`. 121 references updated across 5 files.\n\n## Test plan\n\n- [ ] CI verify gate (Linux) green.\n- [ ] `check:traceability` ✓ (verified locally on Windows).\n- [ ] `check:links` ✓ (verified locally on Windows).\n- [ ] `check:adr-index` ✓ (ADR-0028 and ADR-0029 indexed).\n- [ ] `check:frontmatter` ✓.\n- [ ] `check:agents` ✓.\n- [ ] `check:automation-registry` ✓.\n- [ ] Reviewer confirms NG9 (CI-provider agnostic) holds.\n\n## Notes for reviewer\n\n- Local `test:scripts` is flaky on Windows (different unrelated tests fail per run with `STATUS_STACK_BUFFER_OVERRUN` / fork failures); CI on Linux is the real gate for that step.\n- Implementation is gated to follow-up PRs; this PR is documentation + ADR only.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/262/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/262/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25107801165,
      "node_id": "SE_lADOSNUxQM8AAAABBJVWbs8AAAAF2IqkTQ",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25107801165",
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
      "created_at": "2026-05-03T13:43:30Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/262",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/262/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/262/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/262/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/262",
        "id": 4371863150,
        "node_id": "PR_kwDOSNUxQM7XxmtX",
        "number": 262,
        "title": "feat(adapters): land planning artifacts for multi-framework adapters",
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
        "created_at": "2026-05-03T12:58:52Z",
        "updated_at": "2026-05-03T13:44:43Z",
        "closed_at": "2026-05-03T13:44:41Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/262",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/262",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/262.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/262.patch",
          "merged_at": "2026-05-03T13:44:41Z"
        },
        "body": "Closes #260.\n\n## Summary\n\n- Lands Stages 1–6 planning artifacts for the **Multi-Framework Adapters** feature.\n- Adds a Node.js generation script and drift check spec that converts the canonical Claude baseline (`.claude/agents/`, `.claude/skills/`, `AGENTS.md`) into framework-adapter files for Cursor (`.cursor/rules/*.mdc`) and Codex (`.codex/agents/`, `.codex/skills/`, `INDEX.md`). Generated files are additive; no canonical Claude file is touched.\n- Drift detection wires into `npm run verify` and is **CI-provider agnostic** (NG9): no `.github/workflows/`, `Jenkinsfile`, or `.circleci/` files are required or shipped.\n- Two ADRs: ADR-0028 (Claude baseline canonical) and ADR-0029 (additive-only pipeline).\n\n## Artifacts (`specs/multi-framework-adapters/`)\n\n| Stage | File | ID |\n|---|---|---|\n| Idea | `idea.md` | IDEA-ADAPT-001 |\n| Research | `research.md` | RESEARCH-ADAPT-001 |\n| Requirements | `requirements.md` v2.2 | PRD-ADAPT-001 |\n| Design | `design.md` | DESIGN-ADAPT-001 |\n| Specification | `spec.md` | SPECDOC-ADAPT-001 |\n| Tasks | `tasks.md` | TASKS-ADAPT-001 |\n\n24 functional REQs, 7 NFRs, 9 non-goals, 23 edge cases, 40 test scenarios, 33 tasks across 10 phases (TDD-ordered).\n\n## Out of scope (this PR)\n\nImplementation tasks T-ADAPT-001..033 land in follow-up PRs per `tasks.md`. This PR ships planning artifacts + ADRs only.\n\n## What was done end-to-end\n\nThe full Specorator lifecycle (Stages 1–6) ran via `/orchestrate`, with one `/spec:clarify` gate after Requirements and one `/spec:analyze` gate before Tasks. Outcomes:\n\n- Clarify gate raised 29 items (3 blockers); all resolved in PRD v2.\n- Analyze gate raised 7 items (3 blockers, 4 nice-to-resolve); all resolved across requirements/design/spec.\n- During the verify pass, REQ IDs with letter suffixes (`REQ-ADAPT-001a/b/c` from the PM split convention) were renumbered to sequential 3-digit IDs to match the project's `traceabilityIdPattern`. 121 references updated across 5 files.\n\n## Test plan\n\n- [ ] CI verify gate (Linux) green.\n- [ ] `check:traceability` ✓ (verified locally on Windows).\n- [ ] `check:links` ✓ (verified locally on Windows).\n- [ ] `check:adr-index` ✓ (ADR-0028 and ADR-0029 indexed).\n- [ ] `check:frontmatter` ✓.\n- [ ] `check:agents` ✓.\n- [ ] `check:automation-registry` ✓.\n- [ ] Reviewer confirms NG9 (CI-provider agnostic) holds.\n\n## Notes for reviewer\n\n- Local `test:scripts` is flaky on Windows (different unrelated tests fail per run with `STATUS_STACK_BUFFER_OVERRUN` / fork failures); CI on Linux is the real gate for that step.\n- Implementation is gated to follow-up PRs; this PR is documentation + ADR only.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/262/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/262/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25107801157,
      "node_id": "MEE_lADOSNUxQM8AAAABBJVWbs8AAAAF2IqkRQ",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25107801157",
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
      "created_at": "2026-05-03T13:43:30Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/262",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/262/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/262/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/262/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/262",
        "id": 4371863150,
        "node_id": "PR_kwDOSNUxQM7XxmtX",
        "number": 262,
        "title": "feat(adapters): land planning artifacts for multi-framework adapters",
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
        "created_at": "2026-05-03T12:58:52Z",
        "updated_at": "2026-05-03T13:44:43Z",
        "closed_at": "2026-05-03T13:44:41Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/262",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/262",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/262.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/262.patch",
          "merged_at": "2026-05-03T13:44:41Z"
        },
        "body": "Closes #260.\n\n## Summary\n\n- Lands Stages 1–6 planning artifacts for the **Multi-Framework Adapters** feature.\n- Adds a Node.js generation script and drift check spec that converts the canonical Claude baseline (`.claude/agents/`, `.claude/skills/`, `AGENTS.md`) into framework-adapter files for Cursor (`.cursor/rules/*.mdc`) and Codex (`.codex/agents/`, `.codex/skills/`, `INDEX.md`). Generated files are additive; no canonical Claude file is touched.\n- Drift detection wires into `npm run verify` and is **CI-provider agnostic** (NG9): no `.github/workflows/`, `Jenkinsfile`, or `.circleci/` files are required or shipped.\n- Two ADRs: ADR-0028 (Claude baseline canonical) and ADR-0029 (additive-only pipeline).\n\n## Artifacts (`specs/multi-framework-adapters/`)\n\n| Stage | File | ID |\n|---|---|---|\n| Idea | `idea.md` | IDEA-ADAPT-001 |\n| Research | `research.md` | RESEARCH-ADAPT-001 |\n| Requirements | `requirements.md` v2.2 | PRD-ADAPT-001 |\n| Design | `design.md` | DESIGN-ADAPT-001 |\n| Specification | `spec.md` | SPECDOC-ADAPT-001 |\n| Tasks | `tasks.md` | TASKS-ADAPT-001 |\n\n24 functional REQs, 7 NFRs, 9 non-goals, 23 edge cases, 40 test scenarios, 33 tasks across 10 phases (TDD-ordered).\n\n## Out of scope (this PR)\n\nImplementation tasks T-ADAPT-001..033 land in follow-up PRs per `tasks.md`. This PR ships planning artifacts + ADRs only.\n\n## What was done end-to-end\n\nThe full Specorator lifecycle (Stages 1–6) ran via `/orchestrate`, with one `/spec:clarify` gate after Requirements and one `/spec:analyze` gate before Tasks. Outcomes:\n\n- Clarify gate raised 29 items (3 blockers); all resolved in PRD v2.\n- Analyze gate raised 7 items (3 blockers, 4 nice-to-resolve); all resolved across requirements/design/spec.\n- During the verify pass, REQ IDs with letter suffixes (`REQ-ADAPT-001a/b/c` from the PM split convention) were renumbered to sequential 3-digit IDs to match the project's `traceabilityIdPattern`. 121 references updated across 5 files.\n\n## Test plan\n\n- [ ] CI verify gate (Linux) green.\n- [ ] `check:traceability` ✓ (verified locally on Windows).\n- [ ] `check:links` ✓ (verified locally on Windows).\n- [ ] `check:adr-index` ✓ (ADR-0028 and ADR-0029 indexed).\n- [ ] `check:frontmatter` ✓.\n- [ ] `check:agents` ✓.\n- [ ] `check:automation-registry` ✓.\n- [ ] Reviewer confirms NG9 (CI-provider agnostic) holds.\n\n## Notes for reviewer\n\n- Local `test:scripts` is flaky on Windows (different unrelated tests fail per run with `STATUS_STACK_BUFFER_OVERRUN` / fork failures); CI on Linux is the real gate for that step.\n- Implementation is gated to follow-up PRs; this PR is documentation + ADR only.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/262/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/262/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25107777578,
      "node_id": "SE_lADOSNUxQM8AAAABBJVWbs8AAAAF2IpIKg",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25107777578",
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
      "created_at": "2026-05-03T13:41:23Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/262",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/262/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/262/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/262/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/262",
        "id": 4371863150,
        "node_id": "PR_kwDOSNUxQM7XxmtX",
        "number": 262,
        "title": "feat(adapters): land planning artifacts for multi-framework adapters",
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
        "created_at": "2026-05-03T12:58:52Z",
        "updated_at": "2026-05-03T13:44:43Z",
        "closed_at": "2026-05-03T13:44:41Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/262",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/262",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/262.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/262.patch",
          "merged_at": "2026-05-03T13:44:41Z"
        },
        "body": "Closes #260.\n\n## Summary\n\n- Lands Stages 1–6 planning artifacts for the **Multi-Framework Adapters** feature.\n- Adds a Node.js generation script and drift check spec that converts the canonical Claude baseline (`.claude/agents/`, `.claude/skills/`, `AGENTS.md`) into framework-adapter files for Cursor (`.cursor/rules/*.mdc`) and Codex (`.codex/agents/`, `.codex/skills/`, `INDEX.md`). Generated files are additive; no canonical Claude file is touched.\n- Drift detection wires into `npm run verify` and is **CI-provider agnostic** (NG9): no `.github/workflows/`, `Jenkinsfile`, or `.circleci/` files are required or shipped.\n- Two ADRs: ADR-0028 (Claude baseline canonical) and ADR-0029 (additive-only pipeline).\n\n## Artifacts (`specs/multi-framework-adapters/`)\n\n| Stage | File | ID |\n|---|---|---|\n| Idea | `idea.md` | IDEA-ADAPT-001 |\n| Research | `research.md` | RESEARCH-ADAPT-001 |\n| Requirements | `requirements.md` v2.2 | PRD-ADAPT-001 |\n| Design | `design.md` | DESIGN-ADAPT-001 |\n| Specification | `spec.md` | SPECDOC-ADAPT-001 |\n| Tasks | `tasks.md` | TASKS-ADAPT-001 |\n\n24 functional REQs, 7 NFRs, 9 non-goals, 23 edge cases, 40 test scenarios, 33 tasks across 10 phases (TDD-ordered).\n\n## Out of scope (this PR)\n\nImplementation tasks T-ADAPT-001..033 land in follow-up PRs per `tasks.md`. This PR ships planning artifacts + ADRs only.\n\n## What was done end-to-end\n\nThe full Specorator lifecycle (Stages 1–6) ran via `/orchestrate`, with one `/spec:clarify` gate after Requirements and one `/spec:analyze` gate before Tasks. Outcomes:\n\n- Clarify gate raised 29 items (3 blockers); all resolved in PRD v2.\n- Analyze gate raised 7 items (3 blockers, 4 nice-to-resolve); all resolved across requirements/design/spec.\n- During the verify pass, REQ IDs with letter suffixes (`REQ-ADAPT-001a/b/c` from the PM split convention) were renumbered to sequential 3-digit IDs to match the project's `traceabilityIdPattern`. 121 references updated across 5 files.\n\n## Test plan\n\n- [ ] CI verify gate (Linux) green.\n- [ ] `check:traceability` ✓ (verified locally on Windows).\n- [ ] `check:links` ✓ (verified locally on Windows).\n- [ ] `check:adr-index` ✓ (ADR-0028 and ADR-0029 indexed).\n- [ ] `check:frontmatter` ✓.\n- [ ] `check:agents` ✓.\n- [ ] `check:automation-registry` ✓.\n- [ ] Reviewer confirms NG9 (CI-provider agnostic) holds.\n\n## Notes for reviewer\n\n- Local `test:scripts` is flaky on Windows (different unrelated tests fail per run with `STATUS_STACK_BUFFER_OVERRUN` / fork failures); CI on Linux is the real gate for that step.\n- Implementation is gated to follow-up PRs; this PR is documentation + ADR only.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/262/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/262/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25107777564,
      "node_id": "MEE_lADOSNUxQM8AAAABBJVWbs8AAAAF2IpIHA",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25107777564",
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
      "created_at": "2026-05-03T13:41:23Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/262",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/262/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/262/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/262/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/262",
        "id": 4371863150,
        "node_id": "PR_kwDOSNUxQM7XxmtX",
        "number": 262,
        "title": "feat(adapters): land planning artifacts for multi-framework adapters",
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
        "created_at": "2026-05-03T12:58:52Z",
        "updated_at": "2026-05-03T13:44:43Z",
        "closed_at": "2026-05-03T13:44:41Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/262",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/262",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/262.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/262.patch",
          "merged_at": "2026-05-03T13:44:41Z"
        },
        "body": "Closes #260.\n\n## Summary\n\n- Lands Stages 1–6 planning artifacts for the **Multi-Framework Adapters** feature.\n- Adds a Node.js generation script and drift check spec that converts the canonical Claude baseline (`.claude/agents/`, `.claude/skills/`, `AGENTS.md`) into framework-adapter files for Cursor (`.cursor/rules/*.mdc`) and Codex (`.codex/agents/`, `.codex/skills/`, `INDEX.md`). Generated files are additive; no canonical Claude file is touched.\n- Drift detection wires into `npm run verify` and is **CI-provider agnostic** (NG9): no `.github/workflows/`, `Jenkinsfile`, or `.circleci/` files are required or shipped.\n- Two ADRs: ADR-0028 (Claude baseline canonical) and ADR-0029 (additive-only pipeline).\n\n## Artifacts (`specs/multi-framework-adapters/`)\n\n| Stage | File | ID |\n|---|---|---|\n| Idea | `idea.md` | IDEA-ADAPT-001 |\n| Research | `research.md` | RESEARCH-ADAPT-001 |\n| Requirements | `requirements.md` v2.2 | PRD-ADAPT-001 |\n| Design | `design.md` | DESIGN-ADAPT-001 |\n| Specification | `spec.md` | SPECDOC-ADAPT-001 |\n| Tasks | `tasks.md` | TASKS-ADAPT-001 |\n\n24 functional REQs, 7 NFRs, 9 non-goals, 23 edge cases, 40 test scenarios, 33 tasks across 10 phases (TDD-ordered).\n\n## Out of scope (this PR)\n\nImplementation tasks T-ADAPT-001..033 land in follow-up PRs per `tasks.md`. This PR ships planning artifacts + ADRs only.\n\n## What was done end-to-end\n\nThe full Specorator lifecycle (Stages 1–6) ran via `/orchestrate`, with one `/spec:clarify` gate after Requirements and one `/spec:analyze` gate before Tasks. Outcomes:\n\n- Clarify gate raised 29 items (3 blockers); all resolved in PRD v2.\n- Analyze gate raised 7 items (3 blockers, 4 nice-to-resolve); all resolved across requirements/design/spec.\n- During the verify pass, REQ IDs with letter suffixes (`REQ-ADAPT-001a/b/c` from the PM split convention) were renumbered to sequential 3-digit IDs to match the project's `traceabilityIdPattern`. 121 references updated across 5 files.\n\n## Test plan\n\n- [ ] CI verify gate (Linux) green.\n- [ ] `check:traceability` ✓ (verified locally on Windows).\n- [ ] `check:links` ✓ (verified locally on Windows).\n- [ ] `check:adr-index` ✓ (ADR-0028 and ADR-0029 indexed).\n- [ ] `check:frontmatter` ✓.\n- [ ] `check:agents` ✓.\n- [ ] `check:automation-registry` ✓.\n- [ ] Reviewer confirms NG9 (CI-provider agnostic) holds.\n\n## Notes for reviewer\n\n- Local `test:scripts` is flaky on Windows (different unrelated tests fail per run with `STATUS_STACK_BUFFER_OVERRUN` / fork failures); CI on Linux is the real gate for that step.\n- Implementation is gated to follow-up PRs; this PR is documentation + ADR only.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/262/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/262/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25107359574,
      "node_id": "REFE_lADOSNUxQM8AAAABBJVWbs8AAAAF2IPnVg",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25107359574",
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
      "commit_id": "925b6f9a360baa6e48b37d89cb9ae58b9b71037f",
      "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/925b6f9a360baa6e48b37d89cb9ae58b9b71037f",
      "created_at": "2026-05-03T13:02:41Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/262",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/262/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/262/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/262/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/262",
        "id": 4371863150,
        "node_id": "PR_kwDOSNUxQM7XxmtX",
        "number": 262,
        "title": "feat(adapters): land planning artifacts for multi-framework adapters",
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
        "created_at": "2026-05-03T12:58:52Z",
        "updated_at": "2026-05-03T13:44:43Z",
        "closed_at": "2026-05-03T13:44:41Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/262",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/262",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/262.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/262.patch",
          "merged_at": "2026-05-03T13:44:41Z"
        },
        "body": "Closes #260.\n\n## Summary\n\n- Lands Stages 1–6 planning artifacts for the **Multi-Framework Adapters** feature.\n- Adds a Node.js generation script and drift check spec that converts the canonical Claude baseline (`.claude/agents/`, `.claude/skills/`, `AGENTS.md`) into framework-adapter files for Cursor (`.cursor/rules/*.mdc`) and Codex (`.codex/agents/`, `.codex/skills/`, `INDEX.md`). Generated files are additive; no canonical Claude file is touched.\n- Drift detection wires into `npm run verify` and is **CI-provider agnostic** (NG9): no `.github/workflows/`, `Jenkinsfile`, or `.circleci/` files are required or shipped.\n- Two ADRs: ADR-0028 (Claude baseline canonical) and ADR-0029 (additive-only pipeline).\n\n## Artifacts (`specs/multi-framework-adapters/`)\n\n| Stage | File | ID |\n|---|---|---|\n| Idea | `idea.md` | IDEA-ADAPT-001 |\n| Research | `research.md` | RESEARCH-ADAPT-001 |\n| Requirements | `requirements.md` v2.2 | PRD-ADAPT-001 |\n| Design | `design.md` | DESIGN-ADAPT-001 |\n| Specification | `spec.md` | SPECDOC-ADAPT-001 |\n| Tasks | `tasks.md` | TASKS-ADAPT-001 |\n\n24 functional REQs, 7 NFRs, 9 non-goals, 23 edge cases, 40 test scenarios, 33 tasks across 10 phases (TDD-ordered).\n\n## Out of scope (this PR)\n\nImplementation tasks T-ADAPT-001..033 land in follow-up PRs per `tasks.md`. This PR ships planning artifacts + ADRs only.\n\n## What was done end-to-end\n\nThe full Specorator lifecycle (Stages 1–6) ran via `/orchestrate`, with one `/spec:clarify` gate after Requirements and one `/spec:analyze` gate before Tasks. Outcomes:\n\n- Clarify gate raised 29 items (3 blockers); all resolved in PRD v2.\n- Analyze gate raised 7 items (3 blockers, 4 nice-to-resolve); all resolved across requirements/design/spec.\n- During the verify pass, REQ IDs with letter suffixes (`REQ-ADAPT-001a/b/c` from the PM split convention) were renumbered to sequential 3-digit IDs to match the project's `traceabilityIdPattern`. 121 references updated across 5 files.\n\n## Test plan\n\n- [ ] CI verify gate (Linux) green.\n- [ ] `check:traceability` ✓ (verified locally on Windows).\n- [ ] `check:links` ✓ (verified locally on Windows).\n- [ ] `check:adr-index` ✓ (ADR-0028 and ADR-0029 indexed).\n- [ ] `check:frontmatter` ✓.\n- [ ] `check:agents` ✓.\n- [ ] `check:automation-registry` ✓.\n- [ ] Reviewer confirms NG9 (CI-provider agnostic) holds.\n\n## Notes for reviewer\n\n- Local `test:scripts` is flaky on Windows (different unrelated tests fail per run with `STATUS_STACK_BUFFER_OVERRUN` / fork failures); CI on Linux is the real gate for that step.\n- Implementation is gated to follow-up PRs; this PR is documentation + ADR only.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/262/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/262/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    }
  ],
  "reviews": [
    {
      "id": 4216334179,
      "node_id": "PRR_kwDOSNUxQM77UCdj",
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
      "body": "\n### 💡 Codex Review\n\nHere are some automated review suggestions for this pull request.\n\n**Reviewed commit:** `3a06ac8b58`\n    \n\n<details> <summary>ℹ️ About Codex in GitHub</summary>\n<br/>\n\n[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you\n- Open a pull request for review\n- Mark a draft as ready\n- Comment \"@codex review\".\n\nIf Codex has suggestions, it will comment; otherwise it will react with 👍.\n\n\n\n\nCodex can also answer questions or update the PR. Try commenting \"@codex address that feedback\".\n            \n</details>",
      "state": "COMMENTED",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/262#pullrequestreview-4216334179",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/262",
      "author_association": "NONE",
      "_links": {
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/262#pullrequestreview-4216334179"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/262"
        }
      },
      "submitted_at": "2026-05-03T13:01:48Z",
      "commit_id": "3a06ac8b587c83eae04e990a311c52e4c2af2ae3"
    },
    {
      "id": 4216342306,
      "node_id": "PRR_kwDOSNUxQM77UEci",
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
      "body": "\n### 💡 Codex Review\n\nHere are some automated review suggestions for this pull request.\n\n**Reviewed commit:** `21ff5deadd`\n    \n\n<details> <summary>ℹ️ About Codex in GitHub</summary>\n<br/>\n\n[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you\n- Open a pull request for review\n- Mark a draft as ready\n- Comment \"@codex review\".\n\nIf Codex has suggestions, it will comment; otherwise it will react with 👍.\n\n\n\n\nCodex can also answer questions or update the PR. Try commenting \"@codex address that feedback\".\n            \n</details>",
      "state": "COMMENTED",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/262#pullrequestreview-4216342306",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/262",
      "author_association": "NONE",
      "_links": {
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/262#pullrequestreview-4216342306"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/262"
        }
      },
      "submitted_at": "2026-05-03T13:11:03Z",
      "commit_id": "21ff5deadd7e08f560e41eaeb63d5c08bc138b03"
    },
    {
      "id": 4216369673,
      "node_id": "PRR_kwDOSNUxQM77ULIJ",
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
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/262#pullrequestreview-4216369673",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/262",
      "author_association": "OWNER",
      "_links": {
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/262#pullrequestreview-4216369673"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/262"
        }
      },
      "submitted_at": "2026-05-03T13:41:06Z",
      "commit_id": "348377e6603c8c6d6bd7d9be256f4d1c386cd3af"
    },
    {
      "id": 4216369710,
      "node_id": "PRR_kwDOSNUxQM77ULIu",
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
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/262#pullrequestreview-4216369710",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/262",
      "author_association": "OWNER",
      "_links": {
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/262#pullrequestreview-4216369710"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/262"
        }
      },
      "submitted_at": "2026-05-03T13:41:08Z",
      "commit_id": "348377e6603c8c6d6bd7d9be256f4d1c386cd3af"
    },
    {
      "id": 4216369754,
      "node_id": "PRR_kwDOSNUxQM77ULJa",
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
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/262#pullrequestreview-4216369754",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/262",
      "author_association": "OWNER",
      "_links": {
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/262#pullrequestreview-4216369754"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/262"
        }
      },
      "submitted_at": "2026-05-03T13:41:10Z",
      "commit_id": "348377e6603c8c6d6bd7d9be256f4d1c386cd3af"
    }
  ],
  "reviewComments": [
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3178147224",
      "pull_request_review_id": 4216334179,
      "id": 3178147224,
      "node_id": "PRRC_kwDOSNUxQM69bq2Y",
      "diff_hunk": "@@ -0,0 +1,578 @@\n+---\n+id: PRD-ADAPT-001\n+title: Multi-Framework Adapters for Cursor and Codex\n+stage: requirements\n+feature: multi-framework-adapters\n+status: accepted\n+owner: pm\n+inputs:\n+  - IDEA-ADAPT-001\n+  - RESEARCH-ADAPT-001\n+created: 2026-05-03\n+updated: 2026-05-03\n+version: 2.2\n+---\n+\n+# PRD — Multi-Framework Adapters for Cursor and Codex\n+\n+## Summary\n+\n+Specorator is built and maintained through Claude Code; its agent definitions, skill definitions, and operating conventions live under `.claude/`. Teams who adopt the template but work in Cursor or Codex receive no equivalent guidance unless they hand-translate those files, which drifts silently. This feature adds a Node.js generation script (`npm run adapters:sync`) that converts the canonical `.claude/agents/`, `.claude/skills/`, and `AGENTS.md` sources into properly formatted Cursor `.mdc` rule files and new supplementary Codex instruction files. A companion hash-based check (`npm run adapters:check`) is wired into `npm run verify` and the existing CI workflow to detect staleness before a stale adapter reaches a user. Generated files are additive and clearly labelled — no canonical Claude file is touched.\n+\n+---\n+\n+## Goals\n+\n+- G1. Enable a Cursor user who clones the Specorator template to receive agent-role context and project-wide operating conventions from `.cursor/rules/` without any manual authoring.\n+- G2. Enable a Codex user to receive agent-role detail and skill summaries that supplement the auto-loaded `AGENTS.md`, without disrupting the existing hand-authored `.codex/` files.\n+- G3. Make adapter staleness visible before it reaches users: the local verify gate and CI both detect when canonical source files have changed without a corresponding regeneration.\n+- G4. Keep the generation step low-friction for a template maintainer: one command regenerates all adapter files from the canonical source.\n+- G5. Align generated adapter files with Strategic Priority 3: keeping the template portable across AI coding tools while preserving `AGENTS.md` and the workflow docs as source of truth.\n+\n+---\n+\n+## Non-goals\n+\n+- NG1. Adapters for Aider, Copilot, Gemini, or any framework beyond Cursor and Codex. Adding another framework requires a separate ADR per the constraint in `idea.md`.\n+- NG2. Two-way sync: edits to Cursor or Codex adapter files are not propagated back to `.claude/`. The flow is strictly one-directional.\n+- NG3. GUI or web tooling for adapter management. All mechanics are CLI and script-level.\n+- NG4. Modification of any existing hand-authored file under `.codex/` (`.codex/README.md`, `.codex/instructions.md`, `.codex/workflows/*.md`). Those files are left as-is.\n+- NG5. Modification of any canonical file: `.claude/`, `AGENTS.md`, `CLAUDE.md`, `memory/constitution.md`. The adapter script is additive-only.\n+- NG6. Runtime orchestration: the adapters provide configuration context files, not execution wiring between Claude Code agents and Cursor or Codex agents.\n+- NG7. Generating Specorator `templates/` artifacts for other frameworks; the adapters cover AI tool configuration files only.\n+- NG8. Semantic validation of generated rule content (whether a rule will be effective in practice). Structural validation only.\n+- NG9. CI-provider-specific configuration: this feature ships no CI-provider-specific files (e.g., `.github/workflows/`, `Jenkinsfile`, `.circleci/`). CI integration is achieved solely by invoking `npm run verify`, which any CI provider or release pipeline can call.\n+- NG9. The adapter script shall not modify `AGENTS.md`; the `AGENTS.md` pointer to `.codex/agents/INDEX.md` is a manual one-time setup step documented in the adapter README, not automated.",
      "path": "specs/multi-framework-adapters/requirements.md",
      "commit_id": "925b6f9a360baa6e48b37d89cb9ae58b9b71037f",
      "original_commit_id": "3a06ac8b587c83eae04e990a311c52e4c2af2ae3",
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
      "body": "**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Give each non-goal a unique traceability ID**\n\nThe non-goals list assigns `NG9` to two different constraints, which makes downstream `Satisfies`/ADR references ambiguous and undermines deterministic traceability checks that assume one ID maps to one requirement. In practice, any later reference to `NG9` cannot be reliably interpreted as either CI-provider agnosticism or AGENTS.md immutability, so one of these entries should be renumbered and all references updated accordingly.\n\nUseful? React with 👍 / 👎.",
      "created_at": "2026-05-03T13:01:48Z",
      "updated_at": "2026-05-03T13:01:48Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/262#discussion_r3178147224",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/262",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3178147224"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/262#discussion_r3178147224"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/262"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3178147224/reactions",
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
      "original_start_line": 44,
      "start_side": "RIGHT",
      "line": null,
      "original_line": 45,
      "side": "RIGHT",
      "author_association": "NONE",
      "original_position": 45,
      "position": 1,
      "subject_type": "line"
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3178147226",
      "pull_request_review_id": 4216334179,
      "id": 3178147226,
      "node_id": "PRRC_kwDOSNUxQM69bq2a",
      "diff_hunk": "@@ -0,0 +1,99 @@\n+---\n+id: ADR-0029\n+title: Make the multi-framework adapter pipeline additive-only over canonical sources\n+status: accepted\n+date: 2026-05-03\n+deciders:\n+  - architect\n+consulted:\n+  - pm\n+  - analyst\n+informed:\n+  - dev\n+  - qa\n+supersedes: []\n+superseded-by: []\n+tags: [adapters, multi-framework, safety, generation]\n+---\n+\n+# ADR-0029 — Make the multi-framework adapter pipeline additive-only over canonical sources\n+\n+## Status\n+\n+Accepted\n+\n+## Context\n+\n+The Multi-Framework Adapters feature (PRD-ADAPT-001) introduces a Node.js generation script that converts canonical Claude-baseline files into Cursor and Codex adapter outputs. Two boundary properties of this pipeline are architecturally load-bearing:\n+\n+1. The script must never modify any canonical source file (`.claude/`, `AGENTS.md`, `CLAUDE.md`, `memory/constitution.md`). Captured in PRD non-goal NG5.\n+2. The script must never modify any hand-authored Codex file (`.codex/README.md`, `.codex/instructions.md`, `.codex/workflows/*.md`). Captured in PRD non-goal NG4 and REQ-ADAPT-007b.",
      "path": "docs/adr/0029-adapter-pipeline-additive-only.md",
      "commit_id": "925b6f9a360baa6e48b37d89cb9ae58b9b71037f",
      "original_commit_id": "3a06ac8b587c83eae04e990a311c52e4c2af2ae3",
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
      "body": "**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Update ADR to reference the current requirement ID**\n\nThis ADR cites `REQ-ADAPT-007b`, but that ID was renumbered out of the PRD and no longer exists (`Codex hand-authored file protection` is now `REQ-ADAPT-026`). Keeping the stale ID in architectural rationale breaks the REQ→ADR trace chain and sends readers to a non-existent requirement, so the ADR should be updated to the active ID everywhere it appears.\n\nUseful? React with 👍 / 👎.",
      "created_at": "2026-05-03T13:01:48Z",
      "updated_at": "2026-05-03T13:01:48Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/262#discussion_r3178147226",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/262",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3178147226"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/262#discussion_r3178147226"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/262"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3178147226/reactions",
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
      "original_line": 30,
      "side": "RIGHT",
      "author_association": "NONE",
      "original_position": 30,
      "position": 1,
      "subject_type": "line"
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3178157647",
      "pull_request_review_id": 4216342306,
      "id": 3178157647,
      "node_id": "PRRC_kwDOSNUxQM69btZP",
      "diff_hunk": "@@ -0,0 +1,578 @@\n+---\n+id: PRD-ADAPT-001\n+title: Multi-Framework Adapters for Cursor and Codex\n+stage: requirements\n+feature: multi-framework-adapters\n+status: accepted\n+owner: pm\n+inputs:\n+  - IDEA-ADAPT-001\n+  - RESEARCH-ADAPT-001\n+created: 2026-05-03\n+updated: 2026-05-03\n+version: 2.2\n+---\n+\n+# PRD — Multi-Framework Adapters for Cursor and Codex\n+\n+## Summary\n+\n+Specorator is built and maintained through Claude Code; its agent definitions, skill definitions, and operating conventions live under `.claude/`. Teams who adopt the template but work in Cursor or Codex receive no equivalent guidance unless they hand-translate those files, which drifts silently. This feature adds a Node.js generation script (`npm run adapters:sync`) that converts the canonical `.claude/agents/`, `.claude/skills/`, and `AGENTS.md` sources into properly formatted Cursor `.mdc` rule files and new supplementary Codex instruction files. A companion hash-based check (`npm run adapters:check`) is wired into `npm run verify` and the existing CI workflow to detect staleness before a stale adapter reaches a user. Generated files are additive and clearly labelled — no canonical Claude file is touched.\n+\n+---\n+\n+## Goals\n+\n+- G1. Enable a Cursor user who clones the Specorator template to receive agent-role context and project-wide operating conventions from `.cursor/rules/` without any manual authoring.\n+- G2. Enable a Codex user to receive agent-role detail and skill summaries that supplement the auto-loaded `AGENTS.md`, without disrupting the existing hand-authored `.codex/` files.\n+- G3. Make adapter staleness visible before it reaches users: the local verify gate and CI both detect when canonical source files have changed without a corresponding regeneration.\n+- G4. Keep the generation step low-friction for a template maintainer: one command regenerates all adapter files from the canonical source.\n+- G5. Align generated adapter files with Strategic Priority 3: keeping the template portable across AI coding tools while preserving `AGENTS.md` and the workflow docs as source of truth.\n+\n+---\n+\n+## Non-goals\n+\n+- NG1. Adapters for Aider, Copilot, Gemini, or any framework beyond Cursor and Codex. Adding another framework requires a separate ADR per the constraint in `idea.md`.\n+- NG2. Two-way sync: edits to Cursor or Codex adapter files are not propagated back to `.claude/`. The flow is strictly one-directional.\n+- NG3. GUI or web tooling for adapter management. All mechanics are CLI and script-level.\n+- NG4. Modification of any existing hand-authored file under `.codex/` (`.codex/README.md`, `.codex/instructions.md`, `.codex/workflows/*.md`). Those files are left as-is.\n+- NG5. Modification of any canonical file: `.claude/`, `AGENTS.md`, `CLAUDE.md`, `memory/constitution.md`. The adapter script is additive-only.\n+- NG6. Runtime orchestration: the adapters provide configuration context files, not execution wiring between Claude Code agents and Cursor or Codex agents.\n+- NG7. Generating Specorator `templates/` artifacts for other frameworks; the adapters cover AI tool configuration files only.\n+- NG8. Semantic validation of generated rule content (whether a rule will be effective in practice). Structural validation only.\n+- NG9. CI-provider-specific configuration: this feature ships no CI-provider-specific files (e.g., `.github/workflows/`, `Jenkinsfile`, `.circleci/`). CI integration is achieved solely by invoking `npm run verify`, which any CI provider or release pipeline can call.\n+- NG10. The adapter script shall not modify `AGENTS.md`; the `AGENTS.md` pointer to `.codex/agents/INDEX.md` is a manual one-time setup step documented in the adapter README, not automated.\n+\n+---\n+\n+## Personas / stakeholders\n+\n+| Persona | Need | Why it matters |\n+|---|---|---|\n+| Template maintainer (Claude Code user) | Run one command to push canonical agent/skill changes to Cursor and Codex users without manual file editing | Manual translation does not scale; drift is invisible without this feature |\n+| Cursor adopter | Receive role-scoped Cursor rules and project-wide conventions on first open, without needing to understand `.claude/` structure | Without adapter files, Cursor agent receives no Specorator workflow context |\n+| Codex adopter | Receive agent-role detail and skill summaries beyond what `AGENTS.md` alone provides | `AGENTS.md` gives project-wide context but lacks the depth of per-agent definitions in `.claude/agents/` |\n+| Future contributor | Recognise generated files as generated and not edit them by hand | Prevents silent loss of changes on next regeneration |\n+\n+---\n+\n+## Jobs to be done\n+\n+- When **I update an agent definition in `.claude/agents/`**, I want to **run a single command and know all adapter files are updated**, so I can **trust that Cursor and Codex users see the same role guidance I just changed**.\n+- When **I open the Specorator template in Cursor IDE for the first time**, I want to **have role-specific rules loaded automatically**, so I can **operate within the correct agent role without reading the `.claude/` folder structure**.\n+- When **I run `npm run verify` or push a PR**, I want to **get a clear failure if adapter files are stale**, so I can **regenerate before the stale state is visible to other users**.\n+- When **I am working in Codex and need deeper guidance on a specific agent role**, I want to **find a generated file that supplements `AGENTS.md`**, so I can **understand the agent's scope without leaving my tool**.\n+\n+---\n+\n+## Functional requirements (EARS)\n+\n+### REQ-ADAPT-001 — Adapter generation: read canonical sources\n+\n+- **Pattern:** Event-driven\n+- **Statement:** WHEN a maintainer invokes `npm run adapters:sync`, the adapter generation script shall read every `.md` file under `.claude/agents/`, every `.md` file under `.claude/skills/`, and the root `AGENTS.md` file.\n+- **Acceptance:**\n+  - Given the canonical source files exist at `.claude/agents/`, `.claude/skills/`, and `AGENTS.md`\n+  - When the maintainer runs `npm run adapters:sync`\n+  - Then the script reads every `.md` file under `.claude/agents/`, every `.md` file under `.claude/skills/`, and the root `AGENTS.md`\n+  - And no file under `.claude/`, `AGENTS.md`, `CLAUDE.md`, or `memory/constitution.md` is modified, created, or deleted\n+- **Priority:** must\n+- **Satisfies:** IDEA-ADAPT-001 (desired outcomes 1, 4), RESEARCH-ADAPT-001 (Alternative A, Q3 verdict)\n+\n+---\n+\n+### REQ-ADAPT-018 — Adapter generation: write Cursor outputs\n+\n+- **Pattern:** Event-driven\n+- **Statement:** WHEN a maintainer invokes `npm run adapters:sync`, the adapter generation script shall write the full set of Cursor adapter output files to `.cursor/rules/`, where the full set is: one `.mdc` file per `.md` file under `.claude/agents/`, one `.mdc` file per `.md` file under `.claude/skills/`, and `project-conventions.mdc`.\n+- **Acceptance:**\n+  - Given the canonical source files exist at `.claude/agents/` and `.claude/skills/`\n+  - When the maintainer runs `npm run adapters:sync`\n+  - Then `.cursor/rules/agent-<slug>.mdc` exists for every `.md` file under `.claude/agents/`\n+  - And `.cursor/rules/skill-<slug>.mdc` exists for every `.md` file under `.claude/skills/`\n+  - And `.cursor/rules/project-conventions.mdc` exists\n+  - And the command exits with code 0 on success\n+- **Priority:** must\n+- **Satisfies:** IDEA-ADAPT-001 (desired outcomes 1, 4), RESEARCH-ADAPT-001 (Alternative A, Q3 verdict)\n+\n+---\n+\n+### REQ-ADAPT-019 — Adapter generation: write Codex outputs\n+\n+- **Pattern:** Event-driven\n+- **Statement:** WHEN a maintainer invokes `npm run adapters:sync`, the adapter generation script shall write the full set of Codex adapter output files, where the full set is: one `.md` file per `.md` file under `.claude/agents/` written to `.codex/agents/<slug>.md`, one `.md` file per `.md` file under `.claude/skills/` written to `.codex/skills/<slug>.md`, and `.codex/agents/INDEX.md`.\n+- **Acceptance:**\n+  - Given the canonical source files exist at `.claude/agents/` and `.claude/skills/`\n+  - When the maintainer runs `npm run adapters:sync`\n+  - Then `.codex/agents/<slug>.md` exists for every `.md` file under `.claude/agents/`\n+  - And `.codex/skills/<slug>.md` exists for every `.md` file under `.claude/skills/`\n+  - And `.codex/agents/INDEX.md` exists\n+  - And the command exits with code 0 on success\n+- **Priority:** must\n+- **Satisfies:** IDEA-ADAPT-001 (desired outcomes 1, 4), RESEARCH-ADAPT-001 (Alternative A, Q3 verdict)\n+\n+---\n+\n+### REQ-ADAPT-002 — Cursor adapter file format\n+\n+- **Pattern:** Ubiquitous\n+- **Statement:** The adapter generation script shall produce every Cursor adapter file as a `.mdc` file containing a valid YAML frontmatter block before any body content, where valid means: a YAML block delimited by `---` on line 1 and a closing `---`, containing at minimum the fields `description` (non-empty string), `alwaysApply` (boolean), `x-generated: true` (boolean literal), `x-source` (non-empty string containing the repository-root-relative path of the canonical source file), and `x-regenerate: \"npm run adapters:sync\"` (string literal).\n+- **Acceptance (direct file inspection):**\n+  - Given a Cursor adapter file has been generated by `adapters:sync`\n+  - When the file is read directly\n+  - Then the file extension is `.mdc`\n+  - And line 1 is `---`\n+  - And the frontmatter block contains a non-empty string value for `description`\n+  - And the frontmatter block contains a boolean value for `alwaysApply`\n+  - And the frontmatter block contains `x-generated: true`\n+  - And the frontmatter block contains a non-empty string value for `x-source`\n+  - And the frontmatter block contains `x-regenerate: \"npm run adapters:sync\"`\n+- **Acceptance (cursor-doctor validation):**\n+  - Given a Cursor adapter file has been generated by `adapters:sync`\n+  - When the file is passed to `cursor-doctor`\n+  - Then `cursor-doctor` reports no structural errors on the file\n+- **Priority:** must\n+- **Satisfies:** IDEA-ADAPT-001 (constraint: generated files marked), RESEARCH-ADAPT-001 (Q7 verdict, Q1 — frontmatter schema)\n+\n+---\n+\n+### REQ-ADAPT-003 — Cursor rule type for agent-derived rules\n+\n+- **Pattern:** Ubiquitous\n+- **Statement:** The adapter generation script shall set `alwaysApply: false` and a non-empty `description` field, and shall not set a `globs` field, in every Cursor rule derived from a `.claude/agents/` source file.\n+- **Acceptance:**\n+  - Given adapter files have been generated by `adapters:sync`\n+  - When all `.mdc` files in `.cursor/rules/` derived from `.claude/agents/` are inspected\n+  - Then every such file has `alwaysApply: false`\n+  - And every such file has a non-empty string value for `description`\n+  - And no such file contains a `globs` field\n+- **Priority:** must\n+- **Satisfies:** RESEARCH-ADAPT-001 (Q1 — always-apply budget ≈2,000 tokens, RISK-ADAPT-002)\n+\n+---\n+\n+### REQ-ADAPT-020 — Cursor rule type for skill-derived rules\n+\n+- **Pattern:** Ubiquitous\n+- **Statement:** The adapter generation script shall set `alwaysApply: false` and a non-empty `description` field in every Cursor rule derived from a `.claude/skills/` source file.\n+- **Acceptance:**\n+  - Given adapter files have been generated by `adapters:sync`\n+  - When all `.mdc` files in `.cursor/rules/` derived from `.claude/skills/` are inspected\n+  - Then every such file has `alwaysApply: false`\n+  - And every such file has a non-empty string value for `description`\n+- **Priority:** must\n+- **Satisfies:** RESEARCH-ADAPT-001 (Q1 — always-apply budget ≈2,000 tokens, RISK-ADAPT-002)\n+\n+---\n+\n+### REQ-ADAPT-021 — Cursor rule type for project-conventions rule\n+\n+- **Pattern:** Ubiquitous\n+- **Statement:** The adapter generation script shall set `alwaysApply: true` in exactly one Cursor rule, the rule derived from `AGENTS.md` named `project-conventions.mdc`, and shall set `alwaysApply: false` in every other generated `.mdc` file.\n+- **Acceptance:**\n+  - Given adapter files have been generated by `adapters:sync`\n+  - When all `.mdc` files in `.cursor/rules/` are inspected\n+  - Then exactly one file has `alwaysApply: true`\n+  - And that file is `.cursor/rules/project-conventions.mdc`\n+  - And no other generated `.mdc` file has `alwaysApply: true`\n+- **Priority:** must\n+- **Satisfies:** RESEARCH-ADAPT-001 (Q1 — always-apply budget ≈2,000 tokens, RISK-ADAPT-002)\n+\n+---\n+\n+### REQ-ADAPT-004 — Cursor adapter file naming: agent-derived files\n+\n+- **Pattern:** Ubiquitous\n+- **Statement:** The adapter generation script shall name each Cursor adapter file derived from a `.claude/agents/` source file using the kebab-case prefix `agent-` followed by the source file's base name without extension, with the `.mdc` extension.\n+- **Acceptance:**\n+  - Given the source file `.claude/agents/analyst.md` exists\n+  - When `adapters:sync` runs\n+  - Then the output file `.cursor/rules/agent-analyst.mdc` is created\n+- **Priority:** must\n+- **Satisfies:** RESEARCH-ADAPT-001 (Q1 — flat layout required, RISK-ADAPT-005)\n+\n+---\n+\n+### REQ-ADAPT-022 — Cursor adapter file naming: skill-derived files\n+\n+- **Pattern:** Ubiquitous\n+- **Statement:** The adapter generation script shall name each Cursor adapter file derived from a `.claude/skills/` source file using the kebab-case prefix `skill-` followed by the source file's base name without extension, with the `.mdc` extension.\n+- **Acceptance:**\n+  - Given the source file `.claude/skills/verify.md` exists\n+  - When `adapters:sync` runs\n+  - Then the output file `.cursor/rules/skill-verify.mdc` is created\n+- **Priority:** must\n+- **Satisfies:** RESEARCH-ADAPT-001 (Q1 — flat layout required, RISK-ADAPT-005)\n+\n+---\n+\n+### REQ-ADAPT-023 — Cursor adapter file naming: conventions file\n+\n+- **Pattern:** Ubiquitous\n+- **Statement:** The adapter generation script shall name the Cursor adapter file derived from `AGENTS.md` exactly `project-conventions.mdc`.\n+- **Acceptance:**\n+  - Given `AGENTS.md` exists at the repository root\n+  - When `adapters:sync` runs\n+  - Then the output file `.cursor/rules/project-conventions.mdc` is created\n+- **Priority:** must\n+- **Satisfies:** RESEARCH-ADAPT-001 (Q1 — flat layout required, RISK-ADAPT-005)\n+\n+---\n+\n+### REQ-ADAPT-024 — Cursor adapter flat layout constraint\n+\n+- **Pattern:** Ubiquitous\n+- **Statement:** The adapter generation script shall place all generated `.mdc` files directly in `.cursor/rules/` with no subdirectory nesting.\n+- **Acceptance:**\n+  - Given `adapters:sync` has completed\n+  - When the `.cursor/rules/` directory tree is inspected\n+  - Then no `.mdc` file exists in any subdirectory of `.cursor/rules/`\n+- **Priority:** must\n+- **Satisfies:** RESEARCH-ADAPT-001 (Q1 — flat layout required, RISK-ADAPT-005)\n+\n+---\n+\n+### REQ-ADAPT-025 — Slug collision detection\n+\n+- **Pattern:** IF two source files under `.claude/agents/` or two source files under `.claude/skills/` share the same base name, THEN the adapter generation script shall fail with a non-zero exit code and emit a message to stderr identifying the conflicting paths.\n+- **Acceptance:**\n+  - Given two source files exist with the same base name (e.g., `.claude/agents/foo/analyst.md` and `.claude/agents/bar/analyst.md`)\n+  - When `adapters:sync` runs\n+  - Then the script exits with a non-zero exit code\n+  - And stderr contains the relative paths of both conflicting source files\n+- **Priority:** must\n+- **Satisfies:** RESEARCH-ADAPT-001 (Q1 — naming convention, RISK-ADAPT-005)\n+\n+---\n+\n+### REQ-ADAPT-005 — Cursor adapter individual file size limit\n+\n+- **Pattern:** Ubiquitous\n+- **Statement:** The adapter generation script shall produce each Cursor `.mdc` file with a total line count (including frontmatter) of no more than 500 lines, and if any source file would produce more than 500 lines, the script shall truncate the output at 490 lines and append `<!-- TRUNCATED: source exceeded 500 lines -->` as line 491.\n+- **Acceptance:**\n+  - Given all generated `.mdc` files in `.cursor/rules/`\n+  - When each file's total line count (including frontmatter) is measured\n+  - Then no file exceeds 491 lines\n+  - And any file whose source would have produced more than 500 lines contains the text `<!-- TRUNCATED: source exceeded 500 lines -->` on line 491",
      "path": "specs/multi-framework-adapters/requirements.md",
      "commit_id": "21ff5deadd7e08f560e41eaeb63d5c08bc138b03",
      "original_commit_id": "21ff5deadd7e08f560e41eaeb63d5c08bc138b03",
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
      "body": "**<sub><sub>![P1 Badge](https://img.shields.io/badge/P1-orange?style=flat)</sub></sub>  Reconcile impossible Cursor truncation line cap**\n\nFor truncated `.mdc` outputs, this acceptance criterion cannot be satisfied together with the rest of the PRD: REQ-ADAPT-002 requires a multi-line frontmatter block (plus separator/blank line), while REQ-ADAPT-005 also says to keep 490 source lines and append the truncation marker. That combination places the marker near file line 499, not 491, so an implementation must either violate this cap or drop additional source lines (breaking the 490-line truncation contract). This contradiction will cause downstream spec/test churn and ambiguous implementation behavior whenever a source exceeds 500 lines.\n\nUseful? React with 👍 / 👎.",
      "created_at": "2026-05-03T13:11:03Z",
      "updated_at": "2026-05-03T13:11:03Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/262#discussion_r3178157647",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/262",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3178157647"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/262#discussion_r3178157647"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/262"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3178157647/reactions",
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
      "original_start_line": 256,
      "start_side": "RIGHT",
      "line": null,
      "original_line": 257,
      "side": "RIGHT",
      "author_association": "NONE",
      "original_position": 257,
      "position": 1,
      "subject_type": "line"
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3178193478",
      "pull_request_review_id": 4216369673,
      "id": 3178193478,
      "node_id": "PRRC_kwDOSNUxQM69b2JG",
      "diff_hunk": "@@ -0,0 +1,578 @@\n+---\n+id: PRD-ADAPT-001\n+title: Multi-Framework Adapters for Cursor and Codex\n+stage: requirements\n+feature: multi-framework-adapters\n+status: accepted\n+owner: pm\n+inputs:\n+  - IDEA-ADAPT-001\n+  - RESEARCH-ADAPT-001\n+created: 2026-05-03\n+updated: 2026-05-03\n+version: 2.2\n+---\n+\n+# PRD — Multi-Framework Adapters for Cursor and Codex\n+\n+## Summary\n+\n+Specorator is built and maintained through Claude Code; its agent definitions, skill definitions, and operating conventions live under `.claude/`. Teams who adopt the template but work in Cursor or Codex receive no equivalent guidance unless they hand-translate those files, which drifts silently. This feature adds a Node.js generation script (`npm run adapters:sync`) that converts the canonical `.claude/agents/`, `.claude/skills/`, and `AGENTS.md` sources into properly formatted Cursor `.mdc` rule files and new supplementary Codex instruction files. A companion hash-based check (`npm run adapters:check`) is wired into `npm run verify` and the existing CI workflow to detect staleness before a stale adapter reaches a user. Generated files are additive and clearly labelled — no canonical Claude file is touched.\n+\n+---\n+\n+## Goals\n+\n+- G1. Enable a Cursor user who clones the Specorator template to receive agent-role context and project-wide operating conventions from `.cursor/rules/` without any manual authoring.\n+- G2. Enable a Codex user to receive agent-role detail and skill summaries that supplement the auto-loaded `AGENTS.md`, without disrupting the existing hand-authored `.codex/` files.\n+- G3. Make adapter staleness visible before it reaches users: the local verify gate and CI both detect when canonical source files have changed without a corresponding regeneration.\n+- G4. Keep the generation step low-friction for a template maintainer: one command regenerates all adapter files from the canonical source.\n+- G5. Align generated adapter files with Strategic Priority 3: keeping the template portable across AI coding tools while preserving `AGENTS.md` and the workflow docs as source of truth.\n+\n+---\n+\n+## Non-goals\n+\n+- NG1. Adapters for Aider, Copilot, Gemini, or any framework beyond Cursor and Codex. Adding another framework requires a separate ADR per the constraint in `idea.md`.\n+- NG2. Two-way sync: edits to Cursor or Codex adapter files are not propagated back to `.claude/`. The flow is strictly one-directional.\n+- NG3. GUI or web tooling for adapter management. All mechanics are CLI and script-level.\n+- NG4. Modification of any existing hand-authored file under `.codex/` (`.codex/README.md`, `.codex/instructions.md`, `.codex/workflows/*.md`). Those files are left as-is.\n+- NG5. Modification of any canonical file: `.claude/`, `AGENTS.md`, `CLAUDE.md`, `memory/constitution.md`. The adapter script is additive-only.\n+- NG6. Runtime orchestration: the adapters provide configuration context files, not execution wiring between Claude Code agents and Cursor or Codex agents.\n+- NG7. Generating Specorator `templates/` artifacts for other frameworks; the adapters cover AI tool configuration files only.\n+- NG8. Semantic validation of generated rule content (whether a rule will be effective in practice). Structural validation only.\n+- NG9. CI-provider-specific configuration: this feature ships no CI-provider-specific files (e.g., `.github/workflows/`, `Jenkinsfile`, `.circleci/`). CI integration is achieved solely by invoking `npm run verify`, which any CI provider or release pipeline can call.\n+- NG9. The adapter script shall not modify `AGENTS.md`; the `AGENTS.md` pointer to `.codex/agents/INDEX.md` is a manual one-time setup step documented in the adapter README, not automated.",
      "path": "specs/multi-framework-adapters/requirements.md",
      "commit_id": "925b6f9a360baa6e48b37d89cb9ae58b9b71037f",
      "original_commit_id": "3a06ac8b587c83eae04e990a311c52e4c2af2ae3",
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
      "body": "Fixed in `348377e`. The duplicate non-goal ID has been split so CI-provider agnosticism remains `NG9` and AGENTS.md immutability is `NG10`; `npm run verify` passes locally.",
      "created_at": "2026-05-03T13:41:06Z",
      "updated_at": "2026-05-03T13:41:06Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/262#discussion_r3178193478",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/262",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3178193478"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/262#discussion_r3178193478"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/262"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3178193478/reactions",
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
      "original_start_line": 44,
      "start_side": "RIGHT",
      "line": null,
      "original_line": 45,
      "side": "RIGHT",
      "in_reply_to_id": 3178147224,
      "author_association": "OWNER",
      "original_position": 45,
      "position": 1,
      "subject_type": "line"
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3178193538",
      "pull_request_review_id": 4216369710,
      "id": 3178193538,
      "node_id": "PRRC_kwDOSNUxQM69b2KC",
      "diff_hunk": "@@ -0,0 +1,99 @@\n+---\n+id: ADR-0029\n+title: Make the multi-framework adapter pipeline additive-only over canonical sources\n+status: accepted\n+date: 2026-05-03\n+deciders:\n+  - architect\n+consulted:\n+  - pm\n+  - analyst\n+informed:\n+  - dev\n+  - qa\n+supersedes: []\n+superseded-by: []\n+tags: [adapters, multi-framework, safety, generation]\n+---\n+\n+# ADR-0029 — Make the multi-framework adapter pipeline additive-only over canonical sources\n+\n+## Status\n+\n+Accepted\n+\n+## Context\n+\n+The Multi-Framework Adapters feature (PRD-ADAPT-001) introduces a Node.js generation script that converts canonical Claude-baseline files into Cursor and Codex adapter outputs. Two boundary properties of this pipeline are architecturally load-bearing:\n+\n+1. The script must never modify any canonical source file (`.claude/`, `AGENTS.md`, `CLAUDE.md`, `memory/constitution.md`). Captured in PRD non-goal NG5.\n+2. The script must never modify any hand-authored Codex file (`.codex/README.md`, `.codex/instructions.md`, `.codex/workflows/*.md`). Captured in PRD non-goal NG4 and REQ-ADAPT-007b.",
      "path": "docs/adr/0029-adapter-pipeline-additive-only.md",
      "commit_id": "925b6f9a360baa6e48b37d89cb9ae58b9b71037f",
      "original_commit_id": "3a06ac8b587c83eae04e990a311c52e4c2af2ae3",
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
      "body": "Fixed in `348377e`. The ADR now references the active `REQ-ADAPT-026` ID and the current non-goal set; `npm run verify` passes locally.",
      "created_at": "2026-05-03T13:41:08Z",
      "updated_at": "2026-05-03T13:41:08Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/262#discussion_r3178193538",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/262",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3178193538"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/262#discussion_r3178193538"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/262"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3178193538/reactions",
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
      "original_line": 30,
      "side": "RIGHT",
      "in_reply_to_id": 3178147226,
      "author_association": "OWNER",
      "original_position": 30,
      "position": 1,
      "subject_type": "line"
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3178193597",
      "pull_request_review_id": 4216369754,
      "id": 3178193597,
      "node_id": "PRRC_kwDOSNUxQM69b2K9",
      "diff_hunk": "@@ -0,0 +1,578 @@\n+---\n+id: PRD-ADAPT-001\n+title: Multi-Framework Adapters for Cursor and Codex\n+stage: requirements\n+feature: multi-framework-adapters\n+status: accepted\n+owner: pm\n+inputs:\n+  - IDEA-ADAPT-001\n+  - RESEARCH-ADAPT-001\n+created: 2026-05-03\n+updated: 2026-05-03\n+version: 2.2\n+---\n+\n+# PRD — Multi-Framework Adapters for Cursor and Codex\n+\n+## Summary\n+\n+Specorator is built and maintained through Claude Code; its agent definitions, skill definitions, and operating conventions live under `.claude/`. Teams who adopt the template but work in Cursor or Codex receive no equivalent guidance unless they hand-translate those files, which drifts silently. This feature adds a Node.js generation script (`npm run adapters:sync`) that converts the canonical `.claude/agents/`, `.claude/skills/`, and `AGENTS.md` sources into properly formatted Cursor `.mdc` rule files and new supplementary Codex instruction files. A companion hash-based check (`npm run adapters:check`) is wired into `npm run verify` and the existing CI workflow to detect staleness before a stale adapter reaches a user. Generated files are additive and clearly labelled — no canonical Claude file is touched.\n+\n+---\n+\n+## Goals\n+\n+- G1. Enable a Cursor user who clones the Specorator template to receive agent-role context and project-wide operating conventions from `.cursor/rules/` without any manual authoring.\n+- G2. Enable a Codex user to receive agent-role detail and skill summaries that supplement the auto-loaded `AGENTS.md`, without disrupting the existing hand-authored `.codex/` files.\n+- G3. Make adapter staleness visible before it reaches users: the local verify gate and CI both detect when canonical source files have changed without a corresponding regeneration.\n+- G4. Keep the generation step low-friction for a template maintainer: one command regenerates all adapter files from the canonical source.\n+- G5. Align generated adapter files with Strategic Priority 3: keeping the template portable across AI coding tools while preserving `AGENTS.md` and the workflow docs as source of truth.\n+\n+---\n+\n+## Non-goals\n+\n+- NG1. Adapters for Aider, Copilot, Gemini, or any framework beyond Cursor and Codex. Adding another framework requires a separate ADR per the constraint in `idea.md`.\n+- NG2. Two-way sync: edits to Cursor or Codex adapter files are not propagated back to `.claude/`. The flow is strictly one-directional.\n+- NG3. GUI or web tooling for adapter management. All mechanics are CLI and script-level.\n+- NG4. Modification of any existing hand-authored file under `.codex/` (`.codex/README.md`, `.codex/instructions.md`, `.codex/workflows/*.md`). Those files are left as-is.\n+- NG5. Modification of any canonical file: `.claude/`, `AGENTS.md`, `CLAUDE.md`, `memory/constitution.md`. The adapter script is additive-only.\n+- NG6. Runtime orchestration: the adapters provide configuration context files, not execution wiring between Claude Code agents and Cursor or Codex agents.\n+- NG7. Generating Specorator `templates/` artifacts for other frameworks; the adapters cover AI tool configuration files only.\n+- NG8. Semantic validation of generated rule content (whether a rule will be effective in practice). Structural validation only.\n+- NG9. CI-provider-specific configuration: this feature ships no CI-provider-specific files (e.g., `.github/workflows/`, `Jenkinsfile`, `.circleci/`). CI integration is achieved solely by invoking `npm run verify`, which any CI provider or release pipeline can call.\n+- NG10. The adapter script shall not modify `AGENTS.md`; the `AGENTS.md` pointer to `.codex/agents/INDEX.md` is a manual one-time setup step documented in the adapter README, not automated.\n+\n+---\n+\n+## Personas / stakeholders\n+\n+| Persona | Need | Why it matters |\n+|---|---|---|\n+| Template maintainer (Claude Code user) | Run one command to push canonical agent/skill changes to Cursor and Codex users without manual file editing | Manual translation does not scale; drift is invisible without this feature |\n+| Cursor adopter | Receive role-scoped Cursor rules and project-wide conventions on first open, without needing to understand `.claude/` structure | Without adapter files, Cursor agent receives no Specorator workflow context |\n+| Codex adopter | Receive agent-role detail and skill summaries beyond what `AGENTS.md` alone provides | `AGENTS.md` gives project-wide context but lacks the depth of per-agent definitions in `.claude/agents/` |\n+| Future contributor | Recognise generated files as generated and not edit them by hand | Prevents silent loss of changes on next regeneration |\n+\n+---\n+\n+## Jobs to be done\n+\n+- When **I update an agent definition in `.claude/agents/`**, I want to **run a single command and know all adapter files are updated**, so I can **trust that Cursor and Codex users see the same role guidance I just changed**.\n+- When **I open the Specorator template in Cursor IDE for the first time**, I want to **have role-specific rules loaded automatically**, so I can **operate within the correct agent role without reading the `.claude/` folder structure**.\n+- When **I run `npm run verify` or push a PR**, I want to **get a clear failure if adapter files are stale**, so I can **regenerate before the stale state is visible to other users**.\n+- When **I am working in Codex and need deeper guidance on a specific agent role**, I want to **find a generated file that supplements `AGENTS.md`**, so I can **understand the agent's scope without leaving my tool**.\n+\n+---\n+\n+## Functional requirements (EARS)\n+\n+### REQ-ADAPT-001 — Adapter generation: read canonical sources\n+\n+- **Pattern:** Event-driven\n+- **Statement:** WHEN a maintainer invokes `npm run adapters:sync`, the adapter generation script shall read every `.md` file under `.claude/agents/`, every `.md` file under `.claude/skills/`, and the root `AGENTS.md` file.\n+- **Acceptance:**\n+  - Given the canonical source files exist at `.claude/agents/`, `.claude/skills/`, and `AGENTS.md`\n+  - When the maintainer runs `npm run adapters:sync`\n+  - Then the script reads every `.md` file under `.claude/agents/`, every `.md` file under `.claude/skills/`, and the root `AGENTS.md`\n+  - And no file under `.claude/`, `AGENTS.md`, `CLAUDE.md`, or `memory/constitution.md` is modified, created, or deleted\n+- **Priority:** must\n+- **Satisfies:** IDEA-ADAPT-001 (desired outcomes 1, 4), RESEARCH-ADAPT-001 (Alternative A, Q3 verdict)\n+\n+---\n+\n+### REQ-ADAPT-018 — Adapter generation: write Cursor outputs\n+\n+- **Pattern:** Event-driven\n+- **Statement:** WHEN a maintainer invokes `npm run adapters:sync`, the adapter generation script shall write the full set of Cursor adapter output files to `.cursor/rules/`, where the full set is: one `.mdc` file per `.md` file under `.claude/agents/`, one `.mdc` file per `.md` file under `.claude/skills/`, and `project-conventions.mdc`.\n+- **Acceptance:**\n+  - Given the canonical source files exist at `.claude/agents/` and `.claude/skills/`\n+  - When the maintainer runs `npm run adapters:sync`\n+  - Then `.cursor/rules/agent-<slug>.mdc` exists for every `.md` file under `.claude/agents/`\n+  - And `.cursor/rules/skill-<slug>.mdc` exists for every `.md` file under `.claude/skills/`\n+  - And `.cursor/rules/project-conventions.mdc` exists\n+  - And the command exits with code 0 on success\n+- **Priority:** must\n+- **Satisfies:** IDEA-ADAPT-001 (desired outcomes 1, 4), RESEARCH-ADAPT-001 (Alternative A, Q3 verdict)\n+\n+---\n+\n+### REQ-ADAPT-019 — Adapter generation: write Codex outputs\n+\n+- **Pattern:** Event-driven\n+- **Statement:** WHEN a maintainer invokes `npm run adapters:sync`, the adapter generation script shall write the full set of Codex adapter output files, where the full set is: one `.md` file per `.md` file under `.claude/agents/` written to `.codex/agents/<slug>.md`, one `.md` file per `.md` file under `.claude/skills/` written to `.codex/skills/<slug>.md`, and `.codex/agents/INDEX.md`.\n+- **Acceptance:**\n+  - Given the canonical source files exist at `.claude/agents/` and `.claude/skills/`\n+  - When the maintainer runs `npm run adapters:sync`\n+  - Then `.codex/agents/<slug>.md` exists for every `.md` file under `.claude/agents/`\n+  - And `.codex/skills/<slug>.md` exists for every `.md` file under `.claude/skills/`\n+  - And `.codex/agents/INDEX.md` exists\n+  - And the command exits with code 0 on success\n+- **Priority:** must\n+- **Satisfies:** IDEA-ADAPT-001 (desired outcomes 1, 4), RESEARCH-ADAPT-001 (Alternative A, Q3 verdict)\n+\n+---\n+\n+### REQ-ADAPT-002 — Cursor adapter file format\n+\n+- **Pattern:** Ubiquitous\n+- **Statement:** The adapter generation script shall produce every Cursor adapter file as a `.mdc` file containing a valid YAML frontmatter block before any body content, where valid means: a YAML block delimited by `---` on line 1 and a closing `---`, containing at minimum the fields `description` (non-empty string), `alwaysApply` (boolean), `x-generated: true` (boolean literal), `x-source` (non-empty string containing the repository-root-relative path of the canonical source file), and `x-regenerate: \"npm run adapters:sync\"` (string literal).\n+- **Acceptance (direct file inspection):**\n+  - Given a Cursor adapter file has been generated by `adapters:sync`\n+  - When the file is read directly\n+  - Then the file extension is `.mdc`\n+  - And line 1 is `---`\n+  - And the frontmatter block contains a non-empty string value for `description`\n+  - And the frontmatter block contains a boolean value for `alwaysApply`\n+  - And the frontmatter block contains `x-generated: true`\n+  - And the frontmatter block contains a non-empty string value for `x-source`\n+  - And the frontmatter block contains `x-regenerate: \"npm run adapters:sync\"`\n+- **Acceptance (cursor-doctor validation):**\n+  - Given a Cursor adapter file has been generated by `adapters:sync`\n+  - When the file is passed to `cursor-doctor`\n+  - Then `cursor-doctor` reports no structural errors on the file\n+- **Priority:** must\n+- **Satisfies:** IDEA-ADAPT-001 (constraint: generated files marked), RESEARCH-ADAPT-001 (Q7 verdict, Q1 — frontmatter schema)\n+\n+---\n+\n+### REQ-ADAPT-003 — Cursor rule type for agent-derived rules\n+\n+- **Pattern:** Ubiquitous\n+- **Statement:** The adapter generation script shall set `alwaysApply: false` and a non-empty `description` field, and shall not set a `globs` field, in every Cursor rule derived from a `.claude/agents/` source file.\n+- **Acceptance:**\n+  - Given adapter files have been generated by `adapters:sync`\n+  - When all `.mdc` files in `.cursor/rules/` derived from `.claude/agents/` are inspected\n+  - Then every such file has `alwaysApply: false`\n+  - And every such file has a non-empty string value for `description`\n+  - And no such file contains a `globs` field\n+- **Priority:** must\n+- **Satisfies:** RESEARCH-ADAPT-001 (Q1 — always-apply budget ≈2,000 tokens, RISK-ADAPT-002)\n+\n+---\n+\n+### REQ-ADAPT-020 — Cursor rule type for skill-derived rules\n+\n+- **Pattern:** Ubiquitous\n+- **Statement:** The adapter generation script shall set `alwaysApply: false` and a non-empty `description` field in every Cursor rule derived from a `.claude/skills/` source file.\n+- **Acceptance:**\n+  - Given adapter files have been generated by `adapters:sync`\n+  - When all `.mdc` files in `.cursor/rules/` derived from `.claude/skills/` are inspected\n+  - Then every such file has `alwaysApply: false`\n+  - And every such file has a non-empty string value for `description`\n+- **Priority:** must\n+- **Satisfies:** RESEARCH-ADAPT-001 (Q1 — always-apply budget ≈2,000 tokens, RISK-ADAPT-002)\n+\n+---\n+\n+### REQ-ADAPT-021 — Cursor rule type for project-conventions rule\n+\n+- **Pattern:** Ubiquitous\n+- **Statement:** The adapter generation script shall set `alwaysApply: true` in exactly one Cursor rule, the rule derived from `AGENTS.md` named `project-conventions.mdc`, and shall set `alwaysApply: false` in every other generated `.mdc` file.\n+- **Acceptance:**\n+  - Given adapter files have been generated by `adapters:sync`\n+  - When all `.mdc` files in `.cursor/rules/` are inspected\n+  - Then exactly one file has `alwaysApply: true`\n+  - And that file is `.cursor/rules/project-conventions.mdc`\n+  - And no other generated `.mdc` file has `alwaysApply: true`\n+- **Priority:** must\n+- **Satisfies:** RESEARCH-ADAPT-001 (Q1 — always-apply budget ≈2,000 tokens, RISK-ADAPT-002)\n+\n+---\n+\n+### REQ-ADAPT-004 — Cursor adapter file naming: agent-derived files\n+\n+- **Pattern:** Ubiquitous\n+- **Statement:** The adapter generation script shall name each Cursor adapter file derived from a `.claude/agents/` source file using the kebab-case prefix `agent-` followed by the source file's base name without extension, with the `.mdc` extension.\n+- **Acceptance:**\n+  - Given the source file `.claude/agents/analyst.md` exists\n+  - When `adapters:sync` runs\n+  - Then the output file `.cursor/rules/agent-analyst.mdc` is created\n+- **Priority:** must\n+- **Satisfies:** RESEARCH-ADAPT-001 (Q1 — flat layout required, RISK-ADAPT-005)\n+\n+---\n+\n+### REQ-ADAPT-022 — Cursor adapter file naming: skill-derived files\n+\n+- **Pattern:** Ubiquitous\n+- **Statement:** The adapter generation script shall name each Cursor adapter file derived from a `.claude/skills/` source file using the kebab-case prefix `skill-` followed by the source file's base name without extension, with the `.mdc` extension.\n+- **Acceptance:**\n+  - Given the source file `.claude/skills/verify.md` exists\n+  - When `adapters:sync` runs\n+  - Then the output file `.cursor/rules/skill-verify.mdc` is created\n+- **Priority:** must\n+- **Satisfies:** RESEARCH-ADAPT-001 (Q1 — flat layout required, RISK-ADAPT-005)\n+\n+---\n+\n+### REQ-ADAPT-023 — Cursor adapter file naming: conventions file\n+\n+- **Pattern:** Ubiquitous\n+- **Statement:** The adapter generation script shall name the Cursor adapter file derived from `AGENTS.md` exactly `project-conventions.mdc`.\n+- **Acceptance:**\n+  - Given `AGENTS.md` exists at the repository root\n+  - When `adapters:sync` runs\n+  - Then the output file `.cursor/rules/project-conventions.mdc` is created\n+- **Priority:** must\n+- **Satisfies:** RESEARCH-ADAPT-001 (Q1 — flat layout required, RISK-ADAPT-005)\n+\n+---\n+\n+### REQ-ADAPT-024 — Cursor adapter flat layout constraint\n+\n+- **Pattern:** Ubiquitous\n+- **Statement:** The adapter generation script shall place all generated `.mdc` files directly in `.cursor/rules/` with no subdirectory nesting.\n+- **Acceptance:**\n+  - Given `adapters:sync` has completed\n+  - When the `.cursor/rules/` directory tree is inspected\n+  - Then no `.mdc` file exists in any subdirectory of `.cursor/rules/`\n+- **Priority:** must\n+- **Satisfies:** RESEARCH-ADAPT-001 (Q1 — flat layout required, RISK-ADAPT-005)\n+\n+---\n+\n+### REQ-ADAPT-025 — Slug collision detection\n+\n+- **Pattern:** IF two source files under `.claude/agents/` or two source files under `.claude/skills/` share the same base name, THEN the adapter generation script shall fail with a non-zero exit code and emit a message to stderr identifying the conflicting paths.\n+- **Acceptance:**\n+  - Given two source files exist with the same base name (e.g., `.claude/agents/foo/analyst.md` and `.claude/agents/bar/analyst.md`)\n+  - When `adapters:sync` runs\n+  - Then the script exits with a non-zero exit code\n+  - And stderr contains the relative paths of both conflicting source files\n+- **Priority:** must\n+- **Satisfies:** RESEARCH-ADAPT-001 (Q1 — naming convention, RISK-ADAPT-005)\n+\n+---\n+\n+### REQ-ADAPT-005 — Cursor adapter individual file size limit\n+\n+- **Pattern:** Ubiquitous\n+- **Statement:** The adapter generation script shall produce each Cursor `.mdc` file with a total line count (including frontmatter) of no more than 500 lines, and if any source file would produce more than 500 lines, the script shall truncate the output at 490 lines and append `<!-- TRUNCATED: source exceeded 500 lines -->` as line 491.\n+- **Acceptance:**\n+  - Given all generated `.mdc` files in `.cursor/rules/`\n+  - When each file's total line count (including frontmatter) is measured\n+  - Then no file exceeds 491 lines\n+  - And any file whose source would have produced more than 500 lines contains the text `<!-- TRUNCATED: source exceeded 500 lines -->` on line 491",
      "path": "specs/multi-framework-adapters/requirements.md",
      "commit_id": "21ff5deadd7e08f560e41eaeb63d5c08bc138b03",
      "original_commit_id": "21ff5deadd7e08f560e41eaeb63d5c08bc138b03",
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
      "body": "Fixed in `348377e`. REQ-ADAPT-005 now states the rendered `.mdc` arithmetic explicitly, and the task/state artifacts no longer expect a 491-line rendered Cursor file; `npm run verify` passes locally.",
      "created_at": "2026-05-03T13:41:10Z",
      "updated_at": "2026-05-03T13:41:10Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/262#discussion_r3178193597",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/262",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3178193597"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/262#discussion_r3178193597"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/262"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3178193597/reactions",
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
      "original_start_line": 256,
      "start_side": "RIGHT",
      "line": null,
      "original_line": 257,
      "side": "RIGHT",
      "in_reply_to_id": 3178157647,
      "author_association": "OWNER",
      "original_position": 257,
      "position": 1,
      "subject_type": "line"
    }
  ]
}
```

</details>
