---
number: 76
kind: pull-request
type: pull-request
type_locked: false
title: "feat(quality): add agent-aware KPI status hooks"
aliases:
  - "feat(quality): add agent-aware KPI status hooks"
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/76
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-04-28T23:19:10Z
updated_at: 2026-04-28T23:26:08Z
closed_at: 2026-04-28T23:26:06Z
comments_count: 0
events_count: 3
locked: false
feature_slug: null
stage: null
roadmap_status: cancelled
draft: false
merged: true
merged_at: 2026-04-28T23:26:06Z
merge_commit_sha: ae686ffe3cc55cca78faa77b7949591dbb5814d5
base_ref: main
head_ref: feat/quality-agent-awareness
review_count: 2
review_comments_count: 2
commit_count: 3
changed_files: 19
additions: 142
deletions: 25
tags:
  - kind/pull-request
  - type/pull-request
  - status/cancelled
---

# feat(quality): add agent-aware KPI status hooks

Source: https://github.com/Luis85/agentic-workflow/pull/76

## Body

## Summary
- Add `/quality:status` as the workflow-native command for deterministic quality KPI, maturity, and trend reporting.
- Wire quality metrics guidance into orchestrator, QA, reviewer, release-manager, retrospective, project-manager, roadmap-manager, and portfolio-manager agent prompts.
- Update command inventories, quality docs, the quality-metrics skill, and v0.4 implementation notes so agents know when to request/save/compare KPI evidence.

## Verification
- `npm run check:commands`
- `npm run check:workflow-docs`
- `npm run check:frontmatter`
- `npm ci`
- `npm run verify`

## Traceability
- `REQ-V04-003`, `REQ-V04-004`, `REQ-V04-009`
- `T-V04-005`

## Known limitations
- This makes agents aware of quality metrics through command and prompt guidance; it does not add automatic scheduled reporting or mandatory release thresholds.
- Agents without Bash still need the user or orchestrator to provide `/quality:status --json` output.

## Comments
_No comments._

## Issue Events

```json
[
  {
    "id": 24969374415,
    "node_id": "HRDE_lADOSNUxQM8AAAABAxfS_M8AAAAF0Epqzw",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/24969374415",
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
    "created_at": "2026-04-28T23:26:08Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/76",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/76/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/76/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/76/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/76",
      "id": 4346860284,
      "node_id": "PR_kwDOSNUxQM7WheXA",
      "number": 76,
      "title": "feat(quality): add agent-aware KPI status hooks",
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
      "created_at": "2026-04-28T23:19:10Z",
      "updated_at": "2026-04-28T23:26:08Z",
      "closed_at": "2026-04-28T23:26:06Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/76",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/76",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/76.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/76.patch",
        "merged_at": "2026-04-28T23:26:06Z"
      },
      "body": "## Summary\n- Add `/quality:status` as the workflow-native command for deterministic quality KPI, maturity, and trend reporting.\n- Wire quality metrics guidance into orchestrator, QA, reviewer, release-manager, retrospective, project-manager, roadmap-manager, and portfolio-manager agent prompts.\n- Update command inventories, quality docs, the quality-metrics skill, and v0.4 implementation notes so agents know when to request/save/compare KPI evidence.\n\n## Verification\n- `npm run check:commands`\n- `npm run check:workflow-docs`\n- `npm run check:frontmatter`\n- `npm ci`\n- `npm run verify`\n\n## Traceability\n- `REQ-V04-003`, `REQ-V04-004`, `REQ-V04-009`\n- `T-V04-005`\n\n## Known limitations\n- This makes agents aware of quality metrics through command and prompt guidance; it does not add automatic scheduled reporting or mandatory release thresholds.\n- Agents without Bash still need the user or orchestrator to provide `/quality:status --json` output.",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/76/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/76/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 24969372545,
    "node_id": "CE_lADOSNUxQM8AAAABAxfS_M8AAAAF0EpjgQ",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/24969372545",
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
    "created_at": "2026-04-28T23:26:06Z",
    "state_reason": null,
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/76",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/76/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/76/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/76/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/76",
      "id": 4346860284,
      "node_id": "PR_kwDOSNUxQM7WheXA",
      "number": 76,
      "title": "feat(quality): add agent-aware KPI status hooks",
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
      "created_at": "2026-04-28T23:19:10Z",
      "updated_at": "2026-04-28T23:26:08Z",
      "closed_at": "2026-04-28T23:26:06Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/76",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/76",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/76.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/76.patch",
        "merged_at": "2026-04-28T23:26:06Z"
      },
      "body": "## Summary\n- Add `/quality:status` as the workflow-native command for deterministic quality KPI, maturity, and trend reporting.\n- Wire quality metrics guidance into orchestrator, QA, reviewer, release-manager, retrospective, project-manager, roadmap-manager, and portfolio-manager agent prompts.\n- Update command inventories, quality docs, the quality-metrics skill, and v0.4 implementation notes so agents know when to request/save/compare KPI evidence.\n\n## Verification\n- `npm run check:commands`\n- `npm run check:workflow-docs`\n- `npm run check:frontmatter`\n- `npm ci`\n- `npm run verify`\n\n## Traceability\n- `REQ-V04-003`, `REQ-V04-004`, `REQ-V04-009`\n- `T-V04-005`\n\n## Known limitations\n- This makes agents aware of quality metrics through command and prompt guidance; it does not add automatic scheduled reporting or mandatory release thresholds.\n- Agents without Bash still need the user or orchestrator to provide `/quality:status --json` output.",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/76/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/76/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 24969372521,
    "node_id": "ME_lADOSNUxQM8AAAABAxfS_M8AAAAF0EpjaQ",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/24969372521",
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
    "commit_id": "ae686ffe3cc55cca78faa77b7949591dbb5814d5",
    "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/ae686ffe3cc55cca78faa77b7949591dbb5814d5",
    "created_at": "2026-04-28T23:26:06Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/76",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/76/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/76/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/76/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/76",
      "id": 4346860284,
      "node_id": "PR_kwDOSNUxQM7WheXA",
      "number": 76,
      "title": "feat(quality): add agent-aware KPI status hooks",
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
      "created_at": "2026-04-28T23:19:10Z",
      "updated_at": "2026-04-28T23:26:08Z",
      "closed_at": "2026-04-28T23:26:06Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/76",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/76",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/76.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/76.patch",
        "merged_at": "2026-04-28T23:26:06Z"
      },
      "body": "## Summary\n- Add `/quality:status` as the workflow-native command for deterministic quality KPI, maturity, and trend reporting.\n- Wire quality metrics guidance into orchestrator, QA, reviewer, release-manager, retrospective, project-manager, roadmap-manager, and portfolio-manager agent prompts.\n- Update command inventories, quality docs, the quality-metrics skill, and v0.4 implementation notes so agents know when to request/save/compare KPI evidence.\n\n## Verification\n- `npm run check:commands`\n- `npm run check:workflow-docs`\n- `npm run check:frontmatter`\n- `npm ci`\n- `npm run verify`\n\n## Traceability\n- `REQ-V04-003`, `REQ-V04-004`, `REQ-V04-009`\n- `T-V04-005`\n\n## Known limitations\n- This makes agents aware of quality metrics through command and prompt guidance; it does not add automatic scheduled reporting or mandatory release thresholds.\n- Agents without Bash still need the user or orchestrator to provide `/quality:status --json` output.",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/76/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/76/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  }
]
```

## Reviews

### Review 4193142880

- Author: chatgpt-codex-connector[bot]
- State: COMMENTED
- Commit: eb787e402ceaabdbc09075925e0cd87a6813e2a6
- Submitted: 2026-04-28T23:21:19Z
- URL: https://github.com/Luis85/agentic-workflow/pull/76#pullrequestreview-4193142880


### 💡 Codex Review

Here are some automated review suggestions for this pull request.

**Reviewed commit:** `eb787e402c`
    

<details> <summary>ℹ️ About Codex in GitHub</summary>
<br/>

[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you
- Open a pull request for review
- Mark a draft as ready
- Comment "@codex review".

If Codex has suggestions, it will comment; otherwise it will react with 👍.




Codex can also answer questions or update the PR. Try commenting "@codex address that feedback".
            
</details>

### Review 4193152702

- Author: Luis85
- State: COMMENTED
- Commit: b0bc54c927f0550376318e9fa7fb8b8db25a5fbc
- Submitted: 2026-04-28T23:23:36Z
- URL: https://github.com/Luis85/agentic-workflow/pull/76#pullrequestreview-4193152702

_No body._

## Review Comments

### Review Comment 3157784839

- Author: chatgpt-codex-connector[bot]
- Path: .claude/agents/reviewer.md
- Line: 53
- Commit: 15debb802a841919920b0c15f68f9155e0604926
- Created: 2026-04-28T23:21:19Z
- Updated: 2026-04-28T23:21:19Z
- URL: https://github.com/Luis85/agentic-workflow/pull/76#discussion_r3157784839

```diff
@@ -49,8 +50,9 @@ You produce `specs/<feature>/review.md` and validate (or refresh) `specs/<featur
 5. **Risks.** Status of each risk in `research.md` / `design.md`. New risks?
 6. **Findings.** For each issue, assign severity (`critical` blocks release; `high` typically blocks; `medium`/`low` are scheduled), category, location, recommendation, owner.
 7. **Traceability.** Validate `traceability.md` — every REQ has downstream cells; no orphan tests / tasks / ADRs.
-8. **Verdict.** Approved / Approved with conditions / Blocked.
-9. Update `workflow-state.md`: mark `review.md` and `traceability.md` as `complete`; append a hand-off note to `release-manager` (or, if Blocked, to the owning agent of each open finding).
+8. **Quality metrics evidence.** Run `npm run quality:metrics -- --feature <slug> --json` when Bash is available. Use it as deterministic evidence for maturity, blockers, clarifications, traceability, and test gaps. If Bash is unavailable, ask the user for `/quality:status --feature <slug> --json` output. Do not let a high KPI score override review findings.
```

**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Reconcile reviewer KPI step with Bash allowlist**

This new step requires the reviewer to run `npm run quality:metrics -- --feature <slug> --json`, but the same file’s Bash boundary only permits `git`/`cat`/`ls` and the project test runner, so the agent is now instructed to perform an action it is simultaneously told not to perform. In practice this will either suppress the KPI evidence you intended to add or force policy-violating behavior during stage-9 reviews; please either expand the allowlist to include this read-only metrics command or change the step to require user-supplied `/quality:status` output.

Useful? React with 👍 / 👎.

### Review Comment 3157793637

- Author: Luis85
- Path: .claude/agents/reviewer.md
- Line: 53
- Commit: 15debb802a841919920b0c15f68f9155e0604926
- Created: 2026-04-28T23:23:35Z
- Updated: 2026-04-28T23:23:36Z
- URL: https://github.com/Luis85/agentic-workflow/pull/76#discussion_r3157793637

```diff
@@ -49,8 +50,9 @@ You produce `specs/<feature>/review.md` and validate (or refresh) `specs/<featur
 5. **Risks.** Status of each risk in `research.md` / `design.md`. New risks?
 6. **Findings.** For each issue, assign severity (`critical` blocks release; `high` typically blocks; `medium`/`low` are scheduled), category, location, recommendation, owner.
 7. **Traceability.** Validate `traceability.md` — every REQ has downstream cells; no orphan tests / tasks / ADRs.
-8. **Verdict.** Approved / Approved with conditions / Blocked.
-9. Update `workflow-state.md`: mark `review.md` and `traceability.md` as `complete`; append a hand-off note to `release-manager` (or, if Blocked, to the owning agent of each open finding).
+8. **Quality metrics evidence.** Run `npm run quality:metrics -- --feature <slug> --json` when Bash is available. Use it as deterministic evidence for maturity, blockers, clarifications, traceability, and test gaps. If Bash is unavailable, ask the user for `/quality:status --feature <slug> --json` output. Do not let a high KPI score override review findings.
```

Addressed in b0bc54c927f0550376318e9fa7fb8b8db25a5fbc. The reviewer Bash boundary now explicitly permits the read-only `npm run quality:metrics -- --feature <slug> --json` command that the new KPI evidence step requires, while keeping installs, migrations, commits, and pushes forbidden. Verification: npm run check:links, npm run check:frontmatter, npm run verify.

## Raw API Payload

<details>
<summary>JSON snapshot</summary>

```json
{
  "type": "pull_request",
  "item": {
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/76",
    "id": 3599099328,
    "node_id": "PR_kwDOSNUxQM7WheXA",
    "html_url": "https://github.com/Luis85/agentic-workflow/pull/76",
    "diff_url": "https://github.com/Luis85/agentic-workflow/pull/76.diff",
    "patch_url": "https://github.com/Luis85/agentic-workflow/pull/76.patch",
    "issue_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/76",
    "number": 76,
    "state": "closed",
    "locked": false,
    "title": "feat(quality): add agent-aware KPI status hooks",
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
    "body": "## Summary\n- Add `/quality:status` as the workflow-native command for deterministic quality KPI, maturity, and trend reporting.\n- Wire quality metrics guidance into orchestrator, QA, reviewer, release-manager, retrospective, project-manager, roadmap-manager, and portfolio-manager agent prompts.\n- Update command inventories, quality docs, the quality-metrics skill, and v0.4 implementation notes so agents know when to request/save/compare KPI evidence.\n\n## Verification\n- `npm run check:commands`\n- `npm run check:workflow-docs`\n- `npm run check:frontmatter`\n- `npm ci`\n- `npm run verify`\n\n## Traceability\n- `REQ-V04-003`, `REQ-V04-004`, `REQ-V04-009`\n- `T-V04-005`\n\n## Known limitations\n- This makes agents aware of quality metrics through command and prompt guidance; it does not add automatic scheduled reporting or mandatory release thresholds.\n- Agents without Bash still need the user or orchestrator to provide `/quality:status --json` output.",
    "created_at": "2026-04-28T23:19:10Z",
    "updated_at": "2026-04-28T23:26:08Z",
    "closed_at": "2026-04-28T23:26:06Z",
    "merged_at": "2026-04-28T23:26:06Z",
    "merge_commit_sha": "ae686ffe3cc55cca78faa77b7949591dbb5814d5",
    "assignees": [],
    "requested_reviewers": [],
    "requested_teams": [],
    "labels": [],
    "milestone": null,
    "draft": false,
    "commits_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/76/commits",
    "review_comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/76/comments",
    "review_comment_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments{/number}",
    "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/76/comments",
    "statuses_url": "https://api.github.com/repos/Luis85/agentic-workflow/statuses/15debb802a841919920b0c15f68f9155e0604926",
    "head": {
      "label": "Luis85:feat/quality-agent-awareness",
      "ref": "feat/quality-agent-awareness",
      "sha": "15debb802a841919920b0c15f68f9155e0604926",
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
      "sha": "49ff222e927bfe27ed588706c1d9d75b2e8aa07a",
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
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/76"
      },
      "html": {
        "href": "https://github.com/Luis85/agentic-workflow/pull/76"
      },
      "issue": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/issues/76"
      },
      "comments": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/issues/76/comments"
      },
      "review_comments": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/76/comments"
      },
      "review_comment": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments{/number}"
      },
      "commits": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/76/commits"
      },
      "statuses": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/statuses/15debb802a841919920b0c15f68f9155e0604926"
      }
    },
    "author_association": "OWNER",
    "auto_merge": null,
    "assignee": null,
    "active_lock_reason": null,
    "commits": 3,
    "changed_files": 19,
    "additions": 142,
    "deletions": 25
  },
  "comments": [],
  "events": [
    {
      "id": 24969374415,
      "node_id": "HRDE_lADOSNUxQM8AAAABAxfS_M8AAAAF0Epqzw",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/24969374415",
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
      "created_at": "2026-04-28T23:26:08Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/76",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/76/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/76/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/76/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/76",
        "id": 4346860284,
        "node_id": "PR_kwDOSNUxQM7WheXA",
        "number": 76,
        "title": "feat(quality): add agent-aware KPI status hooks",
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
        "created_at": "2026-04-28T23:19:10Z",
        "updated_at": "2026-04-28T23:26:08Z",
        "closed_at": "2026-04-28T23:26:06Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/76",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/76",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/76.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/76.patch",
          "merged_at": "2026-04-28T23:26:06Z"
        },
        "body": "## Summary\n- Add `/quality:status` as the workflow-native command for deterministic quality KPI, maturity, and trend reporting.\n- Wire quality metrics guidance into orchestrator, QA, reviewer, release-manager, retrospective, project-manager, roadmap-manager, and portfolio-manager agent prompts.\n- Update command inventories, quality docs, the quality-metrics skill, and v0.4 implementation notes so agents know when to request/save/compare KPI evidence.\n\n## Verification\n- `npm run check:commands`\n- `npm run check:workflow-docs`\n- `npm run check:frontmatter`\n- `npm ci`\n- `npm run verify`\n\n## Traceability\n- `REQ-V04-003`, `REQ-V04-004`, `REQ-V04-009`\n- `T-V04-005`\n\n## Known limitations\n- This makes agents aware of quality metrics through command and prompt guidance; it does not add automatic scheduled reporting or mandatory release thresholds.\n- Agents without Bash still need the user or orchestrator to provide `/quality:status --json` output.",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/76/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/76/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 24969372545,
      "node_id": "CE_lADOSNUxQM8AAAABAxfS_M8AAAAF0EpjgQ",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/24969372545",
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
      "created_at": "2026-04-28T23:26:06Z",
      "state_reason": null,
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/76",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/76/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/76/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/76/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/76",
        "id": 4346860284,
        "node_id": "PR_kwDOSNUxQM7WheXA",
        "number": 76,
        "title": "feat(quality): add agent-aware KPI status hooks",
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
        "created_at": "2026-04-28T23:19:10Z",
        "updated_at": "2026-04-28T23:26:08Z",
        "closed_at": "2026-04-28T23:26:06Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/76",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/76",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/76.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/76.patch",
          "merged_at": "2026-04-28T23:26:06Z"
        },
        "body": "## Summary\n- Add `/quality:status` as the workflow-native command for deterministic quality KPI, maturity, and trend reporting.\n- Wire quality metrics guidance into orchestrator, QA, reviewer, release-manager, retrospective, project-manager, roadmap-manager, and portfolio-manager agent prompts.\n- Update command inventories, quality docs, the quality-metrics skill, and v0.4 implementation notes so agents know when to request/save/compare KPI evidence.\n\n## Verification\n- `npm run check:commands`\n- `npm run check:workflow-docs`\n- `npm run check:frontmatter`\n- `npm ci`\n- `npm run verify`\n\n## Traceability\n- `REQ-V04-003`, `REQ-V04-004`, `REQ-V04-009`\n- `T-V04-005`\n\n## Known limitations\n- This makes agents aware of quality metrics through command and prompt guidance; it does not add automatic scheduled reporting or mandatory release thresholds.\n- Agents without Bash still need the user or orchestrator to provide `/quality:status --json` output.",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/76/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/76/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 24969372521,
      "node_id": "ME_lADOSNUxQM8AAAABAxfS_M8AAAAF0EpjaQ",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/24969372521",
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
      "commit_id": "ae686ffe3cc55cca78faa77b7949591dbb5814d5",
      "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/ae686ffe3cc55cca78faa77b7949591dbb5814d5",
      "created_at": "2026-04-28T23:26:06Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/76",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/76/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/76/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/76/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/76",
        "id": 4346860284,
        "node_id": "PR_kwDOSNUxQM7WheXA",
        "number": 76,
        "title": "feat(quality): add agent-aware KPI status hooks",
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
        "created_at": "2026-04-28T23:19:10Z",
        "updated_at": "2026-04-28T23:26:08Z",
        "closed_at": "2026-04-28T23:26:06Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/76",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/76",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/76.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/76.patch",
          "merged_at": "2026-04-28T23:26:06Z"
        },
        "body": "## Summary\n- Add `/quality:status` as the workflow-native command for deterministic quality KPI, maturity, and trend reporting.\n- Wire quality metrics guidance into orchestrator, QA, reviewer, release-manager, retrospective, project-manager, roadmap-manager, and portfolio-manager agent prompts.\n- Update command inventories, quality docs, the quality-metrics skill, and v0.4 implementation notes so agents know when to request/save/compare KPI evidence.\n\n## Verification\n- `npm run check:commands`\n- `npm run check:workflow-docs`\n- `npm run check:frontmatter`\n- `npm ci`\n- `npm run verify`\n\n## Traceability\n- `REQ-V04-003`, `REQ-V04-004`, `REQ-V04-009`\n- `T-V04-005`\n\n## Known limitations\n- This makes agents aware of quality metrics through command and prompt guidance; it does not add automatic scheduled reporting or mandatory release thresholds.\n- Agents without Bash still need the user or orchestrator to provide `/quality:status --json` output.",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/76/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/76/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    }
  ],
  "reviews": [
    {
      "id": 4193142880,
      "node_id": "PRR_kwDOSNUxQM757khg",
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
      "body": "\n### 💡 Codex Review\n\nHere are some automated review suggestions for this pull request.\n\n**Reviewed commit:** `eb787e402c`\n    \n\n<details> <summary>ℹ️ About Codex in GitHub</summary>\n<br/>\n\n[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you\n- Open a pull request for review\n- Mark a draft as ready\n- Comment \"@codex review\".\n\nIf Codex has suggestions, it will comment; otherwise it will react with 👍.\n\n\n\n\nCodex can also answer questions or update the PR. Try commenting \"@codex address that feedback\".\n            \n</details>",
      "state": "COMMENTED",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/76#pullrequestreview-4193142880",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/76",
      "author_association": "NONE",
      "_links": {
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/76#pullrequestreview-4193142880"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/76"
        }
      },
      "submitted_at": "2026-04-28T23:21:19Z",
      "commit_id": "eb787e402ceaabdbc09075925e0cd87a6813e2a6"
    },
    {
      "id": 4193152702,
      "node_id": "PRR_kwDOSNUxQM757m6-",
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
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/76#pullrequestreview-4193152702",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/76",
      "author_association": "OWNER",
      "_links": {
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/76#pullrequestreview-4193152702"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/76"
        }
      },
      "submitted_at": "2026-04-28T23:23:36Z",
      "commit_id": "b0bc54c927f0550376318e9fa7fb8b8db25a5fbc"
    }
  ],
  "reviewComments": [
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3157784839",
      "pull_request_review_id": 4193142880,
      "id": 3157784839,
      "node_id": "PRRC_kwDOSNUxQM68N_kH",
      "diff_hunk": "@@ -49,8 +50,9 @@ You produce `specs/<feature>/review.md` and validate (or refresh) `specs/<featur\n 5. **Risks.** Status of each risk in `research.md` / `design.md`. New risks?\n 6. **Findings.** For each issue, assign severity (`critical` blocks release; `high` typically blocks; `medium`/`low` are scheduled), category, location, recommendation, owner.\n 7. **Traceability.** Validate `traceability.md` — every REQ has downstream cells; no orphan tests / tasks / ADRs.\n-8. **Verdict.** Approved / Approved with conditions / Blocked.\n-9. Update `workflow-state.md`: mark `review.md` and `traceability.md` as `complete`; append a hand-off note to `release-manager` (or, if Blocked, to the owning agent of each open finding).\n+8. **Quality metrics evidence.** Run `npm run quality:metrics -- --feature <slug> --json` when Bash is available. Use it as deterministic evidence for maturity, blockers, clarifications, traceability, and test gaps. If Bash is unavailable, ask the user for `/quality:status --feature <slug> --json` output. Do not let a high KPI score override review findings.",
      "path": ".claude/agents/reviewer.md",
      "commit_id": "15debb802a841919920b0c15f68f9155e0604926",
      "original_commit_id": "eb787e402ceaabdbc09075925e0cd87a6813e2a6",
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
      "body": "**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Reconcile reviewer KPI step with Bash allowlist**\n\nThis new step requires the reviewer to run `npm run quality:metrics -- --feature <slug> --json`, but the same file’s Bash boundary only permits `git`/`cat`/`ls` and the project test runner, so the agent is now instructed to perform an action it is simultaneously told not to perform. In practice this will either suppress the KPI evidence you intended to add or force policy-violating behavior during stage-9 reviews; please either expand the allowlist to include this read-only metrics command or change the step to require user-supplied `/quality:status` output.\n\nUseful? React with 👍 / 👎.",
      "created_at": "2026-04-28T23:21:19Z",
      "updated_at": "2026-04-28T23:21:19Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/76#discussion_r3157784839",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/76",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3157784839"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/76#discussion_r3157784839"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/76"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3157784839/reactions",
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
      "line": 53,
      "original_line": 53,
      "side": "RIGHT",
      "author_association": "NONE",
      "original_position": 14,
      "position": 14,
      "subject_type": "line"
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3157793637",
      "pull_request_review_id": 4193152702,
      "id": 3157793637,
      "node_id": "PRRC_kwDOSNUxQM68OBtl",
      "diff_hunk": "@@ -49,8 +50,9 @@ You produce `specs/<feature>/review.md` and validate (or refresh) `specs/<featur\n 5. **Risks.** Status of each risk in `research.md` / `design.md`. New risks?\n 6. **Findings.** For each issue, assign severity (`critical` blocks release; `high` typically blocks; `medium`/`low` are scheduled), category, location, recommendation, owner.\n 7. **Traceability.** Validate `traceability.md` — every REQ has downstream cells; no orphan tests / tasks / ADRs.\n-8. **Verdict.** Approved / Approved with conditions / Blocked.\n-9. Update `workflow-state.md`: mark `review.md` and `traceability.md` as `complete`; append a hand-off note to `release-manager` (or, if Blocked, to the owning agent of each open finding).\n+8. **Quality metrics evidence.** Run `npm run quality:metrics -- --feature <slug> --json` when Bash is available. Use it as deterministic evidence for maturity, blockers, clarifications, traceability, and test gaps. If Bash is unavailable, ask the user for `/quality:status --feature <slug> --json` output. Do not let a high KPI score override review findings.",
      "path": ".claude/agents/reviewer.md",
      "commit_id": "15debb802a841919920b0c15f68f9155e0604926",
      "original_commit_id": "eb787e402ceaabdbc09075925e0cd87a6813e2a6",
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
      "body": "Addressed in b0bc54c927f0550376318e9fa7fb8b8db25a5fbc. The reviewer Bash boundary now explicitly permits the read-only `npm run quality:metrics -- --feature <slug> --json` command that the new KPI evidence step requires, while keeping installs, migrations, commits, and pushes forbidden. Verification: npm run check:links, npm run check:frontmatter, npm run verify.",
      "created_at": "2026-04-28T23:23:35Z",
      "updated_at": "2026-04-28T23:23:36Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/76#discussion_r3157793637",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/76",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3157793637"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/76#discussion_r3157793637"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/76"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3157793637/reactions",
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
      "line": 53,
      "original_line": 53,
      "side": "RIGHT",
      "in_reply_to_id": 3157784839,
      "author_association": "OWNER",
      "original_position": 14,
      "position": 14,
      "subject_type": "line"
    }
  ]
}
```

</details>
