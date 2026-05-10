---
number: 283
kind: pull-request
type: pull-request
type_locked: false
title: "feat(design): ship Design Track integration bridge (ADR-0032)"
aliases:
  - "feat(design): ship Design Track integration bridge (ADR-0032)"
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/283
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-05-03T20:31:42Z
updated_at: 2026-05-03T20:38:08Z
closed_at: 2026-05-03T20:36:05Z
comments_count: 0
events_count: 3
locked: false
feature_slug: null
stage: null
roadmap_status: cancelled
draft: false
merged: true
merged_at: 2026-05-03T20:36:05Z
merge_commit_sha: 7a445f279497d581609665f5224115a6856afefa
base_ref: main
head_ref: feat/design-track-integration
review_count: 1
review_comments_count: 2
commit_count: 2
changed_files: 6
additions: 141
deletions: 3
tags:
  - kind/pull-request
  - type/pull-request
  - status/cancelled
---

# feat(design): ship Design Track integration bridge (ADR-0032)

Source: https://github.com/Luis85/agentic-workflow/pull/283

## Body

## Summary

- **Integration bridge**: `/spec:design` step 5.5 now scans `designs/*/design-handoff.md` for a `downstream` match against the current feature slug and passes the handoff to `ui-designer` as Part B canonical input. `ui-designer` writes only feature-level deltas — no rework of token/component/microcopy decisions already made in the Design Track.
- **sink.md**: adds the `designs/<slug>/` directory tree (brief, sketch, optional mock, handoff) — the canonical artifact location was previously undocumented.
- **design-track.md**: promoted from v0.1/Draft to v1.0/Stable — the track was fully shipped but still marked draft.
- **specorator.md**: removes the "future ADR" placeholder note; references ADR-0032.
- **ADR-0032**: codifies the scan-based discovery mechanism and the behavioural contract for Part B inheritance.

## Test plan

- [ ] Verify passes green locally (`npm run verify`) — confirmed before push.
- [ ] Read `/spec:design` step 5.5 and confirm the scan logic and warning text are unambiguous.
- [ ] Read `docs/sink.md` and confirm `designs/<slug>/` appears with correct artifact descriptions.
- [ ] Read `docs/design-track.md` and confirm v1.0/Stable header and ADR-0032 cross-reference.
- [ ] Read `docs/specorator.md` §4 Stage 4 pre-stage notes and confirm "future ADR" phrase is gone.
- [ ] Read ADR-0032 and confirm Option A rationale, behavioural contract, and Compliance section are consistent with the actual patches.

🤖 Generated with [Claude Code](https://claude.com/claude-code)

## Comments
_No comments._

## Issue Events

```json
[
  {
    "id": 25112273700,
    "node_id": "HRDE_lADOSNUxQM8AAAABBKUZgc8AAAAF2M7jJA",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25112273700",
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
    "created_at": "2026-05-03T20:36:07Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/283",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/283/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/283/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/283/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/283",
      "id": 4372896129,
      "node_id": "PR_kwDOSNUxQM7X0nk1",
      "number": 283,
      "title": "feat(design): ship Design Track integration bridge (ADR-0032)",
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
      "created_at": "2026-05-03T20:31:42Z",
      "updated_at": "2026-05-03T20:38:08Z",
      "closed_at": "2026-05-03T20:36:05Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/283",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/283",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/283.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/283.patch",
        "merged_at": "2026-05-03T20:36:05Z"
      },
      "body": "## Summary\n\n- **Integration bridge**: `/spec:design` step 5.5 now scans `designs/*/design-handoff.md` for a `downstream` match against the current feature slug and passes the handoff to `ui-designer` as Part B canonical input. `ui-designer` writes only feature-level deltas — no rework of token/component/microcopy decisions already made in the Design Track.\n- **sink.md**: adds the `designs/<slug>/` directory tree (brief, sketch, optional mock, handoff) — the canonical artifact location was previously undocumented.\n- **design-track.md**: promoted from v0.1/Draft to v1.0/Stable — the track was fully shipped but still marked draft.\n- **specorator.md**: removes the \"future ADR\" placeholder note; references ADR-0032.\n- **ADR-0032**: codifies the scan-based discovery mechanism and the behavioural contract for Part B inheritance.\n\n## Test plan\n\n- [ ] Verify passes green locally (`npm run verify`) — confirmed before push.\n- [ ] Read `/spec:design` step 5.5 and confirm the scan logic and warning text are unambiguous.\n- [ ] Read `docs/sink.md` and confirm `designs/<slug>/` appears with correct artifact descriptions.\n- [ ] Read `docs/design-track.md` and confirm v1.0/Stable header and ADR-0032 cross-reference.\n- [ ] Read `docs/specorator.md` §4 Stage 4 pre-stage notes and confirm \"future ADR\" phrase is gone.\n- [ ] Read ADR-0032 and confirm Option A rationale, behavioural contract, and Compliance section are consistent with the actual patches.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/283/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/283/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25112273435,
    "node_id": "CE_lADOSNUxQM8AAAABBKUZgc8AAAAF2M7iGw",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25112273435",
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
    "created_at": "2026-05-03T20:36:05Z",
    "state_reason": null,
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/283",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/283/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/283/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/283/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/283",
      "id": 4372896129,
      "node_id": "PR_kwDOSNUxQM7X0nk1",
      "number": 283,
      "title": "feat(design): ship Design Track integration bridge (ADR-0032)",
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
      "created_at": "2026-05-03T20:31:42Z",
      "updated_at": "2026-05-03T20:38:08Z",
      "closed_at": "2026-05-03T20:36:05Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/283",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/283",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/283.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/283.patch",
        "merged_at": "2026-05-03T20:36:05Z"
      },
      "body": "## Summary\n\n- **Integration bridge**: `/spec:design` step 5.5 now scans `designs/*/design-handoff.md` for a `downstream` match against the current feature slug and passes the handoff to `ui-designer` as Part B canonical input. `ui-designer` writes only feature-level deltas — no rework of token/component/microcopy decisions already made in the Design Track.\n- **sink.md**: adds the `designs/<slug>/` directory tree (brief, sketch, optional mock, handoff) — the canonical artifact location was previously undocumented.\n- **design-track.md**: promoted from v0.1/Draft to v1.0/Stable — the track was fully shipped but still marked draft.\n- **specorator.md**: removes the \"future ADR\" placeholder note; references ADR-0032.\n- **ADR-0032**: codifies the scan-based discovery mechanism and the behavioural contract for Part B inheritance.\n\n## Test plan\n\n- [ ] Verify passes green locally (`npm run verify`) — confirmed before push.\n- [ ] Read `/spec:design` step 5.5 and confirm the scan logic and warning text are unambiguous.\n- [ ] Read `docs/sink.md` and confirm `designs/<slug>/` appears with correct artifact descriptions.\n- [ ] Read `docs/design-track.md` and confirm v1.0/Stable header and ADR-0032 cross-reference.\n- [ ] Read `docs/specorator.md` §4 Stage 4 pre-stage notes and confirm \"future ADR\" phrase is gone.\n- [ ] Read ADR-0032 and confirm Option A rationale, behavioural contract, and Compliance section are consistent with the actual patches.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/283/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/283/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25112273428,
    "node_id": "ME_lADOSNUxQM8AAAABBKUZgc8AAAAF2M7iFA",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25112273428",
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
    "commit_id": "7a445f279497d581609665f5224115a6856afefa",
    "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/7a445f279497d581609665f5224115a6856afefa",
    "created_at": "2026-05-03T20:36:05Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/283",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/283/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/283/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/283/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/283",
      "id": 4372896129,
      "node_id": "PR_kwDOSNUxQM7X0nk1",
      "number": 283,
      "title": "feat(design): ship Design Track integration bridge (ADR-0032)",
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
      "created_at": "2026-05-03T20:31:42Z",
      "updated_at": "2026-05-03T20:38:08Z",
      "closed_at": "2026-05-03T20:36:05Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/283",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/283",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/283.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/283.patch",
        "merged_at": "2026-05-03T20:36:05Z"
      },
      "body": "## Summary\n\n- **Integration bridge**: `/spec:design` step 5.5 now scans `designs/*/design-handoff.md` for a `downstream` match against the current feature slug and passes the handoff to `ui-designer` as Part B canonical input. `ui-designer` writes only feature-level deltas — no rework of token/component/microcopy decisions already made in the Design Track.\n- **sink.md**: adds the `designs/<slug>/` directory tree (brief, sketch, optional mock, handoff) — the canonical artifact location was previously undocumented.\n- **design-track.md**: promoted from v0.1/Draft to v1.0/Stable — the track was fully shipped but still marked draft.\n- **specorator.md**: removes the \"future ADR\" placeholder note; references ADR-0032.\n- **ADR-0032**: codifies the scan-based discovery mechanism and the behavioural contract for Part B inheritance.\n\n## Test plan\n\n- [ ] Verify passes green locally (`npm run verify`) — confirmed before push.\n- [ ] Read `/spec:design` step 5.5 and confirm the scan logic and warning text are unambiguous.\n- [ ] Read `docs/sink.md` and confirm `designs/<slug>/` appears with correct artifact descriptions.\n- [ ] Read `docs/design-track.md` and confirm v1.0/Stable header and ADR-0032 cross-reference.\n- [ ] Read `docs/specorator.md` §4 Stage 4 pre-stage notes and confirm \"future ADR\" phrase is gone.\n- [ ] Read ADR-0032 and confirm Option A rationale, behavioural contract, and Compliance section are consistent with the actual patches.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/283/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/283/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  }
]
```

## Reviews

### Review 4216803277

- Author: chatgpt-codex-connector[bot]
- State: COMMENTED
- Commit: de570ca1b90eb6ad395ba17477d9d01d47025fce
- Submitted: 2026-05-03T20:38:08Z
- URL: https://github.com/Luis85/agentic-workflow/pull/283#pullrequestreview-4216803277


### 💡 Codex Review

Here are some automated review suggestions for this pull request.

**Reviewed commit:** `de570ca1b9`
    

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

### Review Comment 3178729901

- Author: chatgpt-codex-connector[bot]
- Path: .claude/commands/spec/design.md
- Line: 21
- Commit: de570ca1b90eb6ad395ba17477d9d01d47025fce
- Created: 2026-05-03T20:38:08Z
- Updated: 2026-05-03T20:38:08Z
- URL: https://github.com/Luis85/agentic-workflow/pull/283#discussion_r3178729901

```diff
@@ -14,8 +14,15 @@ Run **stage 4 — Design**. This stage has three contributors; sequence them del
 3. Initialise `specs/<slug>/design.md` from `templates/design-template.md` if it doesn't exist.
 4. **Check for prior `design-twice` synthesis.** If `specs/<slug>/design-comparison.md` exists, read it and pass its recommendation + rejected-alternatives sections to each of the three design subagents below as additional context. The synthesis is the starting point; do not discard it.
 5. **Check for an Arc42 baseline.** If `specs/<slug>/arc42-questionnaire.md` exists with frontmatter `status: answered`, read it and pass the **whole questionnaire** to the `architect` subagent as canonical input for Part C — every section (§1 introduction and goals, §2 constraints, §3 context and scope, §4 solution strategy, §5 building blocks, §6 runtime, §7 deployment, §8 crosscutting, §9 architecture decisions, §10 quality requirements, §11 risks and technical debt, §12 glossary, plus the Part II 12-Factor assessment) is inherited, not re-derived. The architect writes only the feature-specific deltas in `design.md` and links back to the questionnaire instead of duplicating any section. If the questionnaire is missing or `draft` and the feature is architecture-significant (new service boundaries, external integrations, non-trivial non-functional requirements), recommend the user run the `arc42-baseline` skill first before proceeding to Part C.
+5.5. **Check for a Design Track handoff.** Scan `designs/*/design-handoff.md` for any file whose `downstream` frontmatter field matches the current feature slug. If a match is found:
+   - Read `design-handoff.md` in full.
+   - If its `status` is `draft` (not yet human-approved), surface a warning: *"Design handoff for `<design-slug>` is still draft — consider completing the Design Track before Stage 4. Proceeding anyway."* Do not block.
+   - If two or more handoffs declare the same `downstream` slug, read all of them and note the duplication.
+   - Pass the handoff(s) to `ui-designer` at step 7 as **Part B canonical input**: component assignments, named token references, and final microcopy are treated as decided. `ui-designer` writes only **feature-level deltas** — elements the Design Track did not cover. Record the handoff path(s) in `design.md` under a `## Design Track handoff` section.
```

**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Escalate duplicate design handoffs before treating them canonical**

Step 5.5 tells `/spec:design` to read **all** matching handoffs when multiple files share the same `downstream` slug, then pass them as canonical Part B input. In the duplicate case, component assignments or microcopy can conflict, so `ui-designer` receives mutually authoritative inputs with no tie-breaker and may produce inconsistent output. This should be a blocking clarification (or explicit selection rule) rather than continuing with all matches.

Useful? React with 👍 / 👎.

### Review Comment 3178729902

- Author: chatgpt-codex-connector[bot]
- Path: docs/design-track.md
- Line: 3
- Commit: de570ca1b90eb6ad395ba17477d9d01d47025fce
- Created: 2026-05-03T20:38:08Z
- Updated: 2026-05-03T20:38:08Z
- URL: https://github.com/Luis85/agentic-workflow/pull/283#discussion_r3178729902

```diff
@@ -1,6 +1,6 @@
 # Design Track — Brand-Compliant Surface Creation
 
-**Version:** 0.1 · **Status:** Draft · **Stability:** Opt-in · **ADR:** [ADR-0019](adr/0019-add-design-track.md)
+**Version:** 1.0 · **Status:** Stable · **Stability:** Opt-in · **ADR:** [ADR-0019](adr/0019-add-design-track.md) · [ADR-0032](adr/0032-design-handoff-to-spec-design-bridge.md)
```

**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Align stable Design Track docs with the new Stage 4 bridge**

This commit promotes the Design Track doc to `Status: Stable` and links ADR-0032, but the same document still instructs in §7 that the architect consumes the handoff and that it replaces `ui-designer` Part B. That conflicts with the updated `/spec:design` behavior (step 5.5 + step 7), where `ui-designer` still runs and writes deltas from the handoff. Marking the page stable while it contains contradictory execution guidance can cause operators to run the wrong Stage 4 flow.

Useful? React with 👍 / 👎.

## Raw API Payload

<details>
<summary>JSON snapshot</summary>

```json
{
  "type": "pull_request",
  "item": {
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/283",
    "id": 3620895029,
    "node_id": "PR_kwDOSNUxQM7X0nk1",
    "html_url": "https://github.com/Luis85/agentic-workflow/pull/283",
    "diff_url": "https://github.com/Luis85/agentic-workflow/pull/283.diff",
    "patch_url": "https://github.com/Luis85/agentic-workflow/pull/283.patch",
    "issue_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/283",
    "number": 283,
    "state": "closed",
    "locked": false,
    "title": "feat(design): ship Design Track integration bridge (ADR-0032)",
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
    "body": "## Summary\n\n- **Integration bridge**: `/spec:design` step 5.5 now scans `designs/*/design-handoff.md` for a `downstream` match against the current feature slug and passes the handoff to `ui-designer` as Part B canonical input. `ui-designer` writes only feature-level deltas — no rework of token/component/microcopy decisions already made in the Design Track.\n- **sink.md**: adds the `designs/<slug>/` directory tree (brief, sketch, optional mock, handoff) — the canonical artifact location was previously undocumented.\n- **design-track.md**: promoted from v0.1/Draft to v1.0/Stable — the track was fully shipped but still marked draft.\n- **specorator.md**: removes the \"future ADR\" placeholder note; references ADR-0032.\n- **ADR-0032**: codifies the scan-based discovery mechanism and the behavioural contract for Part B inheritance.\n\n## Test plan\n\n- [ ] Verify passes green locally (`npm run verify`) — confirmed before push.\n- [ ] Read `/spec:design` step 5.5 and confirm the scan logic and warning text are unambiguous.\n- [ ] Read `docs/sink.md` and confirm `designs/<slug>/` appears with correct artifact descriptions.\n- [ ] Read `docs/design-track.md` and confirm v1.0/Stable header and ADR-0032 cross-reference.\n- [ ] Read `docs/specorator.md` §4 Stage 4 pre-stage notes and confirm \"future ADR\" phrase is gone.\n- [ ] Read ADR-0032 and confirm Option A rationale, behavioural contract, and Compliance section are consistent with the actual patches.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
    "created_at": "2026-05-03T20:31:42Z",
    "updated_at": "2026-05-03T20:38:08Z",
    "closed_at": "2026-05-03T20:36:05Z",
    "merged_at": "2026-05-03T20:36:05Z",
    "merge_commit_sha": "7a445f279497d581609665f5224115a6856afefa",
    "assignees": [],
    "requested_reviewers": [],
    "requested_teams": [],
    "labels": [],
    "milestone": null,
    "draft": false,
    "commits_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/283/commits",
    "review_comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/283/comments",
    "review_comment_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments{/number}",
    "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/283/comments",
    "statuses_url": "https://api.github.com/repos/Luis85/agentic-workflow/statuses/de570ca1b90eb6ad395ba17477d9d01d47025fce",
    "head": {
      "label": "Luis85:feat/design-track-integration",
      "ref": "feat/design-track-integration",
      "sha": "de570ca1b90eb6ad395ba17477d9d01d47025fce",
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
      "sha": "7f5b82ed2fc885422e0df298d5bf84f88eed758c",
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
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/283"
      },
      "html": {
        "href": "https://github.com/Luis85/agentic-workflow/pull/283"
      },
      "issue": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/issues/283"
      },
      "comments": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/issues/283/comments"
      },
      "review_comments": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/283/comments"
      },
      "review_comment": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments{/number}"
      },
      "commits": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/283/commits"
      },
      "statuses": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/statuses/de570ca1b90eb6ad395ba17477d9d01d47025fce"
      }
    },
    "author_association": "OWNER",
    "auto_merge": null,
    "assignee": null,
    "active_lock_reason": null,
    "commits": 2,
    "changed_files": 6,
    "additions": 141,
    "deletions": 3
  },
  "comments": [],
  "events": [
    {
      "id": 25112273700,
      "node_id": "HRDE_lADOSNUxQM8AAAABBKUZgc8AAAAF2M7jJA",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25112273700",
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
      "created_at": "2026-05-03T20:36:07Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/283",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/283/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/283/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/283/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/283",
        "id": 4372896129,
        "node_id": "PR_kwDOSNUxQM7X0nk1",
        "number": 283,
        "title": "feat(design): ship Design Track integration bridge (ADR-0032)",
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
        "created_at": "2026-05-03T20:31:42Z",
        "updated_at": "2026-05-03T20:38:08Z",
        "closed_at": "2026-05-03T20:36:05Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/283",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/283",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/283.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/283.patch",
          "merged_at": "2026-05-03T20:36:05Z"
        },
        "body": "## Summary\n\n- **Integration bridge**: `/spec:design` step 5.5 now scans `designs/*/design-handoff.md` for a `downstream` match against the current feature slug and passes the handoff to `ui-designer` as Part B canonical input. `ui-designer` writes only feature-level deltas — no rework of token/component/microcopy decisions already made in the Design Track.\n- **sink.md**: adds the `designs/<slug>/` directory tree (brief, sketch, optional mock, handoff) — the canonical artifact location was previously undocumented.\n- **design-track.md**: promoted from v0.1/Draft to v1.0/Stable — the track was fully shipped but still marked draft.\n- **specorator.md**: removes the \"future ADR\" placeholder note; references ADR-0032.\n- **ADR-0032**: codifies the scan-based discovery mechanism and the behavioural contract for Part B inheritance.\n\n## Test plan\n\n- [ ] Verify passes green locally (`npm run verify`) — confirmed before push.\n- [ ] Read `/spec:design` step 5.5 and confirm the scan logic and warning text are unambiguous.\n- [ ] Read `docs/sink.md` and confirm `designs/<slug>/` appears with correct artifact descriptions.\n- [ ] Read `docs/design-track.md` and confirm v1.0/Stable header and ADR-0032 cross-reference.\n- [ ] Read `docs/specorator.md` §4 Stage 4 pre-stage notes and confirm \"future ADR\" phrase is gone.\n- [ ] Read ADR-0032 and confirm Option A rationale, behavioural contract, and Compliance section are consistent with the actual patches.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/283/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/283/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25112273435,
      "node_id": "CE_lADOSNUxQM8AAAABBKUZgc8AAAAF2M7iGw",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25112273435",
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
      "created_at": "2026-05-03T20:36:05Z",
      "state_reason": null,
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/283",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/283/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/283/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/283/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/283",
        "id": 4372896129,
        "node_id": "PR_kwDOSNUxQM7X0nk1",
        "number": 283,
        "title": "feat(design): ship Design Track integration bridge (ADR-0032)",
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
        "created_at": "2026-05-03T20:31:42Z",
        "updated_at": "2026-05-03T20:38:08Z",
        "closed_at": "2026-05-03T20:36:05Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/283",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/283",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/283.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/283.patch",
          "merged_at": "2026-05-03T20:36:05Z"
        },
        "body": "## Summary\n\n- **Integration bridge**: `/spec:design` step 5.5 now scans `designs/*/design-handoff.md` for a `downstream` match against the current feature slug and passes the handoff to `ui-designer` as Part B canonical input. `ui-designer` writes only feature-level deltas — no rework of token/component/microcopy decisions already made in the Design Track.\n- **sink.md**: adds the `designs/<slug>/` directory tree (brief, sketch, optional mock, handoff) — the canonical artifact location was previously undocumented.\n- **design-track.md**: promoted from v0.1/Draft to v1.0/Stable — the track was fully shipped but still marked draft.\n- **specorator.md**: removes the \"future ADR\" placeholder note; references ADR-0032.\n- **ADR-0032**: codifies the scan-based discovery mechanism and the behavioural contract for Part B inheritance.\n\n## Test plan\n\n- [ ] Verify passes green locally (`npm run verify`) — confirmed before push.\n- [ ] Read `/spec:design` step 5.5 and confirm the scan logic and warning text are unambiguous.\n- [ ] Read `docs/sink.md` and confirm `designs/<slug>/` appears with correct artifact descriptions.\n- [ ] Read `docs/design-track.md` and confirm v1.0/Stable header and ADR-0032 cross-reference.\n- [ ] Read `docs/specorator.md` §4 Stage 4 pre-stage notes and confirm \"future ADR\" phrase is gone.\n- [ ] Read ADR-0032 and confirm Option A rationale, behavioural contract, and Compliance section are consistent with the actual patches.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/283/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/283/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25112273428,
      "node_id": "ME_lADOSNUxQM8AAAABBKUZgc8AAAAF2M7iFA",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25112273428",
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
      "commit_id": "7a445f279497d581609665f5224115a6856afefa",
      "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/7a445f279497d581609665f5224115a6856afefa",
      "created_at": "2026-05-03T20:36:05Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/283",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/283/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/283/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/283/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/283",
        "id": 4372896129,
        "node_id": "PR_kwDOSNUxQM7X0nk1",
        "number": 283,
        "title": "feat(design): ship Design Track integration bridge (ADR-0032)",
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
        "created_at": "2026-05-03T20:31:42Z",
        "updated_at": "2026-05-03T20:38:08Z",
        "closed_at": "2026-05-03T20:36:05Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/283",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/283",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/283.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/283.patch",
          "merged_at": "2026-05-03T20:36:05Z"
        },
        "body": "## Summary\n\n- **Integration bridge**: `/spec:design` step 5.5 now scans `designs/*/design-handoff.md` for a `downstream` match against the current feature slug and passes the handoff to `ui-designer` as Part B canonical input. `ui-designer` writes only feature-level deltas — no rework of token/component/microcopy decisions already made in the Design Track.\n- **sink.md**: adds the `designs/<slug>/` directory tree (brief, sketch, optional mock, handoff) — the canonical artifact location was previously undocumented.\n- **design-track.md**: promoted from v0.1/Draft to v1.0/Stable — the track was fully shipped but still marked draft.\n- **specorator.md**: removes the \"future ADR\" placeholder note; references ADR-0032.\n- **ADR-0032**: codifies the scan-based discovery mechanism and the behavioural contract for Part B inheritance.\n\n## Test plan\n\n- [ ] Verify passes green locally (`npm run verify`) — confirmed before push.\n- [ ] Read `/spec:design` step 5.5 and confirm the scan logic and warning text are unambiguous.\n- [ ] Read `docs/sink.md` and confirm `designs/<slug>/` appears with correct artifact descriptions.\n- [ ] Read `docs/design-track.md` and confirm v1.0/Stable header and ADR-0032 cross-reference.\n- [ ] Read `docs/specorator.md` §4 Stage 4 pre-stage notes and confirm \"future ADR\" phrase is gone.\n- [ ] Read ADR-0032 and confirm Option A rationale, behavioural contract, and Compliance section are consistent with the actual patches.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/283/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/283/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    }
  ],
  "reviews": [
    {
      "id": 4216803277,
      "node_id": "PRR_kwDOSNUxQM77V0_N",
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
      "body": "\n### 💡 Codex Review\n\nHere are some automated review suggestions for this pull request.\n\n**Reviewed commit:** `de570ca1b9`\n    \n\n<details> <summary>ℹ️ About Codex in GitHub</summary>\n<br/>\n\n[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you\n- Open a pull request for review\n- Mark a draft as ready\n- Comment \"@codex review\".\n\nIf Codex has suggestions, it will comment; otherwise it will react with 👍.\n\n\n\n\nCodex can also answer questions or update the PR. Try commenting \"@codex address that feedback\".\n            \n</details>",
      "state": "COMMENTED",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/283#pullrequestreview-4216803277",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/283",
      "author_association": "NONE",
      "_links": {
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/283#pullrequestreview-4216803277"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/283"
        }
      },
      "submitted_at": "2026-05-03T20:38:08Z",
      "commit_id": "de570ca1b90eb6ad395ba17477d9d01d47025fce"
    }
  ],
  "reviewComments": [
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3178729901",
      "pull_request_review_id": 4216803277,
      "id": 3178729901,
      "node_id": "PRRC_kwDOSNUxQM69d5Gt",
      "diff_hunk": "@@ -14,8 +14,15 @@ Run **stage 4 — Design**. This stage has three contributors; sequence them del\n 3. Initialise `specs/<slug>/design.md` from `templates/design-template.md` if it doesn't exist.\n 4. **Check for prior `design-twice` synthesis.** If `specs/<slug>/design-comparison.md` exists, read it and pass its recommendation + rejected-alternatives sections to each of the three design subagents below as additional context. The synthesis is the starting point; do not discard it.\n 5. **Check for an Arc42 baseline.** If `specs/<slug>/arc42-questionnaire.md` exists with frontmatter `status: answered`, read it and pass the **whole questionnaire** to the `architect` subagent as canonical input for Part C — every section (§1 introduction and goals, §2 constraints, §3 context and scope, §4 solution strategy, §5 building blocks, §6 runtime, §7 deployment, §8 crosscutting, §9 architecture decisions, §10 quality requirements, §11 risks and technical debt, §12 glossary, plus the Part II 12-Factor assessment) is inherited, not re-derived. The architect writes only the feature-specific deltas in `design.md` and links back to the questionnaire instead of duplicating any section. If the questionnaire is missing or `draft` and the feature is architecture-significant (new service boundaries, external integrations, non-trivial non-functional requirements), recommend the user run the `arc42-baseline` skill first before proceeding to Part C.\n+5.5. **Check for a Design Track handoff.** Scan `designs/*/design-handoff.md` for any file whose `downstream` frontmatter field matches the current feature slug. If a match is found:\n+   - Read `design-handoff.md` in full.\n+   - If its `status` is `draft` (not yet human-approved), surface a warning: *\"Design handoff for `<design-slug>` is still draft — consider completing the Design Track before Stage 4. Proceeding anyway.\"* Do not block.\n+   - If two or more handoffs declare the same `downstream` slug, read all of them and note the duplication.\n+   - Pass the handoff(s) to `ui-designer` at step 7 as **Part B canonical input**: component assignments, named token references, and final microcopy are treated as decided. `ui-designer` writes only **feature-level deltas** — elements the Design Track did not cover. Record the handoff path(s) in `design.md` under a `## Design Track handoff` section.",
      "path": ".claude/commands/spec/design.md",
      "commit_id": "de570ca1b90eb6ad395ba17477d9d01d47025fce",
      "original_commit_id": "de570ca1b90eb6ad395ba17477d9d01d47025fce",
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
      "body": "**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Escalate duplicate design handoffs before treating them canonical**\n\nStep 5.5 tells `/spec:design` to read **all** matching handoffs when multiple files share the same `downstream` slug, then pass them as canonical Part B input. In the duplicate case, component assignments or microcopy can conflict, so `ui-designer` receives mutually authoritative inputs with no tie-breaker and may produce inconsistent output. This should be a blocking clarification (or explicit selection rule) rather than continuing with all matches.\n\nUseful? React with 👍 / 👎.",
      "created_at": "2026-05-03T20:38:08Z",
      "updated_at": "2026-05-03T20:38:08Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/283#discussion_r3178729901",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/283",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3178729901"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/283#discussion_r3178729901"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/283"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3178729901/reactions",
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
      "start_line": 20,
      "original_start_line": 20,
      "start_side": "RIGHT",
      "line": 21,
      "original_line": 21,
      "side": "RIGHT",
      "author_association": "NONE",
      "original_position": 8,
      "position": 8,
      "subject_type": "line"
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3178729902",
      "pull_request_review_id": 4216803277,
      "id": 3178729902,
      "node_id": "PRRC_kwDOSNUxQM69d5Gu",
      "diff_hunk": "@@ -1,6 +1,6 @@\n # Design Track — Brand-Compliant Surface Creation\n \n-**Version:** 0.1 · **Status:** Draft · **Stability:** Opt-in · **ADR:** [ADR-0019](adr/0019-add-design-track.md)\n+**Version:** 1.0 · **Status:** Stable · **Stability:** Opt-in · **ADR:** [ADR-0019](adr/0019-add-design-track.md) · [ADR-0032](adr/0032-design-handoff-to-spec-design-bridge.md)",
      "path": "docs/design-track.md",
      "commit_id": "de570ca1b90eb6ad395ba17477d9d01d47025fce",
      "original_commit_id": "de570ca1b90eb6ad395ba17477d9d01d47025fce",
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
      "body": "**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Align stable Design Track docs with the new Stage 4 bridge**\n\nThis commit promotes the Design Track doc to `Status: Stable` and links ADR-0032, but the same document still instructs in §7 that the architect consumes the handoff and that it replaces `ui-designer` Part B. That conflicts with the updated `/spec:design` behavior (step 5.5 + step 7), where `ui-designer` still runs and writes deltas from the handoff. Marking the page stable while it contains contradictory execution guidance can cause operators to run the wrong Stage 4 flow.\n\nUseful? React with 👍 / 👎.",
      "created_at": "2026-05-03T20:38:08Z",
      "updated_at": "2026-05-03T20:38:08Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/283#discussion_r3178729902",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/283",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3178729902"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/283#discussion_r3178729902"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/283"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3178729902/reactions",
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
      "line": 3,
      "original_line": 3,
      "side": "RIGHT",
      "author_association": "NONE",
      "original_position": 4,
      "position": 4,
      "subject_type": "line"
    }
  ]
}
```

</details>
