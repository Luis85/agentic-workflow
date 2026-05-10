---
number: 141
kind: pull-request
type: pull-request
type_locked: false
title: "fix(design): resolve PR #139 review feedback"
aliases:
  - "fix(design): resolve PR #139 review feedback"
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/141
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-05-01T14:11:01Z
updated_at: 2026-05-01T14:18:56Z
closed_at: 2026-05-01T14:18:54Z
comments_count: 0
events_count: 5
locked: false
feature_slug: null
stage: null
roadmap_status: cancelled
draft: false
merged: true
merged_at: 2026-05-01T14:18:54Z
merge_commit_sha: 5f93405331a2894c96a175d961c20841c1df7f63
base_ref: main
head_ref: fix/design-system-review
review_count: 2
review_comments_count: 2
commit_count: 2
changed_files: 15
additions: 28
deletions: 397
tags:
  - kind/pull-request
  - type/pull-request
  - status/cancelled
---

# fix(design): resolve PR #139 review feedback

Source: https://github.com/Luis85/agentic-workflow/pull/141

## Body

## Summary

Addresses the review findings from PR #139 on the `specorator-design` skill (ADR-0016 Phase 1).

- **🔴 Bug:** replaced `✅` emoji with plain numerals in the Phase-3 brand-review checklist (`docs/integration-plan-design-system.md`). The same PR codifies "no emoji" as load-bearing — the example must obey it.
- **🟡 Risk:** deduped assets and tokens. Deleted byte-identical `slides/colors_and_type.css`, `slides/assets/*.svg`, `ui_kits/product-page/assets/*.svg`. Repointed imports and `<img>` refs at `../colors_and_type.css`, `../assets/`, `../../assets/`. ADR-0016 promises one source of truth.
- **🟡 Risk:** fixed Inter weight import. Tokens declare load-bearing 650/760/850 but the `@import` requested 600/800/900; browsers fell back to the nearest weight, so buttons, audience numerals, and nav links rendered wrong. Now `400;500;650;700;760;800;850` in `colors_and_type.css` and the ui_kits/product-page preview HTML.
- **🟡 Risk:** dropped non-standard `user-invocable: true` SKILL.md frontmatter — no other skill in the repo uses it, and skills are user-invocable via `/<skill-name>` by default.
- **🟡 Risk:** `<deck-stage>` now removes its `<style id="deck-stage-print-page">` tag in `disconnectedCallback`, so the global `* { print-color-adjust: exact }` declaration no longer leaks to host pages that mount the component transiently.
- **Gap:** wired the skill into `docs/specorator.md` under "Optional pre-design skills" (Phase-1 step 7 missed in PR #139).
- **Nits:** removed `sites/` rows from skill README.md and SKILL.md indexes (directory intentionally not imported); tightened SKILL.md description; fixed "9-slide" → "6-slide" in the integration plan.

## What this PR explicitly does **not** do

- Does **not** change `sites/`. Visual output byte-identical to `main`.
- Does **not** flip ADR-0016 status from Proposed (open question — repo norm appears to be "stay Proposed").
- Does **not** touch the deferred `kit.css` `:root` duplication — that block is intentionally lifted from `sites/styles.css` per the kit's own README, and Phase 2 is the right place to flip that direction.

## Acceptance checks

- [x] `npm run verify` passes locally
- [x] No emoji in `docs/integration-plan-design-system.md`
- [x] `git ls-files | grep slides/colors_and_type` returns empty
- [x] `slides/deck.css` `@import`s `../colors_and_type.css`
- [x] Inter weights in CSS @import include 650, 760, 850
- [x] `docs/specorator.md` mentions `specorator-design` skill

## References

- Originating review: https://github.com/Luis85/agentic-workflow/pull/139#pullrequestreview
- ADR-0016 — `docs/adr/0016-design-system-as-skill.md`

🤖 Generated with [Claude Code](https://claude.com/claude-code)

## Comments
_No comments._

## Issue Events

```json
[
  {
    "id": 25072297670,
    "node_id": "HRDE_lADOSNUxQM8AAAABBCl1js8AAAAF1mzmxg",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25072297670",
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
    "created_at": "2026-05-01T14:18:56Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/141",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/141/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/141/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/141/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/141",
      "id": 4364793230,
      "node_id": "PR_kwDOSNUxQM7XcAdc",
      "number": 141,
      "title": "fix(design): resolve PR #139 review feedback",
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
      "created_at": "2026-05-01T14:11:01Z",
      "updated_at": "2026-05-01T14:18:56Z",
      "closed_at": "2026-05-01T14:18:54Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/141",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/141",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/141.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/141.patch",
        "merged_at": "2026-05-01T14:18:54Z"
      },
      "body": "## Summary\n\nAddresses the review findings from PR #139 on the `specorator-design` skill (ADR-0016 Phase 1).\n\n- **🔴 Bug:** replaced `✅` emoji with plain numerals in the Phase-3 brand-review checklist (`docs/integration-plan-design-system.md`). The same PR codifies \"no emoji\" as load-bearing — the example must obey it.\n- **🟡 Risk:** deduped assets and tokens. Deleted byte-identical `slides/colors_and_type.css`, `slides/assets/*.svg`, `ui_kits/product-page/assets/*.svg`. Repointed imports and `<img>` refs at `../colors_and_type.css`, `../assets/`, `../../assets/`. ADR-0016 promises one source of truth.\n- **🟡 Risk:** fixed Inter weight import. Tokens declare load-bearing 650/760/850 but the `@import` requested 600/800/900; browsers fell back to the nearest weight, so buttons, audience numerals, and nav links rendered wrong. Now `400;500;650;700;760;800;850` in `colors_and_type.css` and the ui_kits/product-page preview HTML.\n- **🟡 Risk:** dropped non-standard `user-invocable: true` SKILL.md frontmatter — no other skill in the repo uses it, and skills are user-invocable via `/<skill-name>` by default.\n- **🟡 Risk:** `<deck-stage>` now removes its `<style id=\"deck-stage-print-page\">` tag in `disconnectedCallback`, so the global `* { print-color-adjust: exact }` declaration no longer leaks to host pages that mount the component transiently.\n- **Gap:** wired the skill into `docs/specorator.md` under \"Optional pre-design skills\" (Phase-1 step 7 missed in PR #139).\n- **Nits:** removed `sites/` rows from skill README.md and SKILL.md indexes (directory intentionally not imported); tightened SKILL.md description; fixed \"9-slide\" → \"6-slide\" in the integration plan.\n\n## What this PR explicitly does **not** do\n\n- Does **not** change `sites/`. Visual output byte-identical to `main`.\n- Does **not** flip ADR-0016 status from Proposed (open question — repo norm appears to be \"stay Proposed\").\n- Does **not** touch the deferred `kit.css` `:root` duplication — that block is intentionally lifted from `sites/styles.css` per the kit's own README, and Phase 2 is the right place to flip that direction.\n\n## Acceptance checks\n\n- [x] `npm run verify` passes locally\n- [x] No emoji in `docs/integration-plan-design-system.md`\n- [x] `git ls-files | grep slides/colors_and_type` returns empty\n- [x] `slides/deck.css` `@import`s `../colors_and_type.css`\n- [x] Inter weights in CSS @import include 650, 760, 850\n- [x] `docs/specorator.md` mentions `specorator-design` skill\n\n## References\n\n- Originating review: https://github.com/Luis85/agentic-workflow/pull/139#pullrequestreview\n- ADR-0016 — `docs/adr/0016-design-system-as-skill.md`\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/141/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/141/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25072296897,
    "node_id": "CE_lADOSNUxQM8AAAABBCl1js8AAAAF1mzjwQ",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25072296897",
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
    "created_at": "2026-05-01T14:18:54Z",
    "state_reason": null,
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/141",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/141/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/141/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/141/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/141",
      "id": 4364793230,
      "node_id": "PR_kwDOSNUxQM7XcAdc",
      "number": 141,
      "title": "fix(design): resolve PR #139 review feedback",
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
      "created_at": "2026-05-01T14:11:01Z",
      "updated_at": "2026-05-01T14:18:56Z",
      "closed_at": "2026-05-01T14:18:54Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/141",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/141",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/141.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/141.patch",
        "merged_at": "2026-05-01T14:18:54Z"
      },
      "body": "## Summary\n\nAddresses the review findings from PR #139 on the `specorator-design` skill (ADR-0016 Phase 1).\n\n- **🔴 Bug:** replaced `✅` emoji with plain numerals in the Phase-3 brand-review checklist (`docs/integration-plan-design-system.md`). The same PR codifies \"no emoji\" as load-bearing — the example must obey it.\n- **🟡 Risk:** deduped assets and tokens. Deleted byte-identical `slides/colors_and_type.css`, `slides/assets/*.svg`, `ui_kits/product-page/assets/*.svg`. Repointed imports and `<img>` refs at `../colors_and_type.css`, `../assets/`, `../../assets/`. ADR-0016 promises one source of truth.\n- **🟡 Risk:** fixed Inter weight import. Tokens declare load-bearing 650/760/850 but the `@import` requested 600/800/900; browsers fell back to the nearest weight, so buttons, audience numerals, and nav links rendered wrong. Now `400;500;650;700;760;800;850` in `colors_and_type.css` and the ui_kits/product-page preview HTML.\n- **🟡 Risk:** dropped non-standard `user-invocable: true` SKILL.md frontmatter — no other skill in the repo uses it, and skills are user-invocable via `/<skill-name>` by default.\n- **🟡 Risk:** `<deck-stage>` now removes its `<style id=\"deck-stage-print-page\">` tag in `disconnectedCallback`, so the global `* { print-color-adjust: exact }` declaration no longer leaks to host pages that mount the component transiently.\n- **Gap:** wired the skill into `docs/specorator.md` under \"Optional pre-design skills\" (Phase-1 step 7 missed in PR #139).\n- **Nits:** removed `sites/` rows from skill README.md and SKILL.md indexes (directory intentionally not imported); tightened SKILL.md description; fixed \"9-slide\" → \"6-slide\" in the integration plan.\n\n## What this PR explicitly does **not** do\n\n- Does **not** change `sites/`. Visual output byte-identical to `main`.\n- Does **not** flip ADR-0016 status from Proposed (open question — repo norm appears to be \"stay Proposed\").\n- Does **not** touch the deferred `kit.css` `:root` duplication — that block is intentionally lifted from `sites/styles.css` per the kit's own README, and Phase 2 is the right place to flip that direction.\n\n## Acceptance checks\n\n- [x] `npm run verify` passes locally\n- [x] No emoji in `docs/integration-plan-design-system.md`\n- [x] `git ls-files | grep slides/colors_and_type` returns empty\n- [x] `slides/deck.css` `@import`s `../colors_and_type.css`\n- [x] Inter weights in CSS @import include 650, 760, 850\n- [x] `docs/specorator.md` mentions `specorator-design` skill\n\n## References\n\n- Originating review: https://github.com/Luis85/agentic-workflow/pull/139#pullrequestreview\n- ADR-0016 — `docs/adr/0016-design-system-as-skill.md`\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/141/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/141/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25072296860,
    "node_id": "ME_lADOSNUxQM8AAAABBCl1js8AAAAF1mzjnA",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25072296860",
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
    "commit_id": "5f93405331a2894c96a175d961c20841c1df7f63",
    "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/5f93405331a2894c96a175d961c20841c1df7f63",
    "created_at": "2026-05-01T14:18:54Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/141",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/141/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/141/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/141/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/141",
      "id": 4364793230,
      "node_id": "PR_kwDOSNUxQM7XcAdc",
      "number": 141,
      "title": "fix(design): resolve PR #139 review feedback",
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
      "created_at": "2026-05-01T14:11:01Z",
      "updated_at": "2026-05-01T14:18:56Z",
      "closed_at": "2026-05-01T14:18:54Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/141",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/141",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/141.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/141.patch",
        "merged_at": "2026-05-01T14:18:54Z"
      },
      "body": "## Summary\n\nAddresses the review findings from PR #139 on the `specorator-design` skill (ADR-0016 Phase 1).\n\n- **🔴 Bug:** replaced `✅` emoji with plain numerals in the Phase-3 brand-review checklist (`docs/integration-plan-design-system.md`). The same PR codifies \"no emoji\" as load-bearing — the example must obey it.\n- **🟡 Risk:** deduped assets and tokens. Deleted byte-identical `slides/colors_and_type.css`, `slides/assets/*.svg`, `ui_kits/product-page/assets/*.svg`. Repointed imports and `<img>` refs at `../colors_and_type.css`, `../assets/`, `../../assets/`. ADR-0016 promises one source of truth.\n- **🟡 Risk:** fixed Inter weight import. Tokens declare load-bearing 650/760/850 but the `@import` requested 600/800/900; browsers fell back to the nearest weight, so buttons, audience numerals, and nav links rendered wrong. Now `400;500;650;700;760;800;850` in `colors_and_type.css` and the ui_kits/product-page preview HTML.\n- **🟡 Risk:** dropped non-standard `user-invocable: true` SKILL.md frontmatter — no other skill in the repo uses it, and skills are user-invocable via `/<skill-name>` by default.\n- **🟡 Risk:** `<deck-stage>` now removes its `<style id=\"deck-stage-print-page\">` tag in `disconnectedCallback`, so the global `* { print-color-adjust: exact }` declaration no longer leaks to host pages that mount the component transiently.\n- **Gap:** wired the skill into `docs/specorator.md` under \"Optional pre-design skills\" (Phase-1 step 7 missed in PR #139).\n- **Nits:** removed `sites/` rows from skill README.md and SKILL.md indexes (directory intentionally not imported); tightened SKILL.md description; fixed \"9-slide\" → \"6-slide\" in the integration plan.\n\n## What this PR explicitly does **not** do\n\n- Does **not** change `sites/`. Visual output byte-identical to `main`.\n- Does **not** flip ADR-0016 status from Proposed (open question — repo norm appears to be \"stay Proposed\").\n- Does **not** touch the deferred `kit.css` `:root` duplication — that block is intentionally lifted from `sites/styles.css` per the kit's own README, and Phase 2 is the right place to flip that direction.\n\n## Acceptance checks\n\n- [x] `npm run verify` passes locally\n- [x] No emoji in `docs/integration-plan-design-system.md`\n- [x] `git ls-files | grep slides/colors_and_type` returns empty\n- [x] `slides/deck.css` `@import`s `../colors_and_type.css`\n- [x] Inter weights in CSS @import include 650, 760, 850\n- [x] `docs/specorator.md` mentions `specorator-design` skill\n\n## References\n\n- Originating review: https://github.com/Luis85/agentic-workflow/pull/139#pullrequestreview\n- ADR-0016 — `docs/adr/0016-design-system-as-skill.md`\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/141/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/141/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25072280345,
    "node_id": "REFE_lADOSNUxQM8AAAABBCl1js8AAAAF1myjGQ",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25072280345",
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
    "commit_id": "af433ed9915e0cede56bb381cee12919f5218abf",
    "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/af433ed9915e0cede56bb381cee12919f5218abf",
    "created_at": "2026-05-01T14:18:12Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/141",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/141/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/141/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/141/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/141",
      "id": 4364793230,
      "node_id": "PR_kwDOSNUxQM7XcAdc",
      "number": 141,
      "title": "fix(design): resolve PR #139 review feedback",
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
      "created_at": "2026-05-01T14:11:01Z",
      "updated_at": "2026-05-01T14:18:56Z",
      "closed_at": "2026-05-01T14:18:54Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/141",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/141",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/141.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/141.patch",
        "merged_at": "2026-05-01T14:18:54Z"
      },
      "body": "## Summary\n\nAddresses the review findings from PR #139 on the `specorator-design` skill (ADR-0016 Phase 1).\n\n- **🔴 Bug:** replaced `✅` emoji with plain numerals in the Phase-3 brand-review checklist (`docs/integration-plan-design-system.md`). The same PR codifies \"no emoji\" as load-bearing — the example must obey it.\n- **🟡 Risk:** deduped assets and tokens. Deleted byte-identical `slides/colors_and_type.css`, `slides/assets/*.svg`, `ui_kits/product-page/assets/*.svg`. Repointed imports and `<img>` refs at `../colors_and_type.css`, `../assets/`, `../../assets/`. ADR-0016 promises one source of truth.\n- **🟡 Risk:** fixed Inter weight import. Tokens declare load-bearing 650/760/850 but the `@import` requested 600/800/900; browsers fell back to the nearest weight, so buttons, audience numerals, and nav links rendered wrong. Now `400;500;650;700;760;800;850` in `colors_and_type.css` and the ui_kits/product-page preview HTML.\n- **🟡 Risk:** dropped non-standard `user-invocable: true` SKILL.md frontmatter — no other skill in the repo uses it, and skills are user-invocable via `/<skill-name>` by default.\n- **🟡 Risk:** `<deck-stage>` now removes its `<style id=\"deck-stage-print-page\">` tag in `disconnectedCallback`, so the global `* { print-color-adjust: exact }` declaration no longer leaks to host pages that mount the component transiently.\n- **Gap:** wired the skill into `docs/specorator.md` under \"Optional pre-design skills\" (Phase-1 step 7 missed in PR #139).\n- **Nits:** removed `sites/` rows from skill README.md and SKILL.md indexes (directory intentionally not imported); tightened SKILL.md description; fixed \"9-slide\" → \"6-slide\" in the integration plan.\n\n## What this PR explicitly does **not** do\n\n- Does **not** change `sites/`. Visual output byte-identical to `main`.\n- Does **not** flip ADR-0016 status from Proposed (open question — repo norm appears to be \"stay Proposed\").\n- Does **not** touch the deferred `kit.css` `:root` duplication — that block is intentionally lifted from `sites/styles.css` per the kit's own README, and Phase 2 is the right place to flip that direction.\n\n## Acceptance checks\n\n- [x] `npm run verify` passes locally\n- [x] No emoji in `docs/integration-plan-design-system.md`\n- [x] `git ls-files | grep slides/colors_and_type` returns empty\n- [x] `slides/deck.css` `@import`s `../colors_and_type.css`\n- [x] Inter weights in CSS @import include 650, 760, 850\n- [x] `docs/specorator.md` mentions `specorator-design` skill\n\n## References\n\n- Originating review: https://github.com/Luis85/agentic-workflow/pull/139#pullrequestreview\n- ADR-0016 — `docs/adr/0016-design-system-as-skill.md`\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/141/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/141/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25072106202,
    "node_id": "MEE_lADOSNUxQM8AAAABBCl1js8AAAAF1mn62g",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25072106202",
    "actor": {
      "login": "import",
      "id": 5114607,
      "node_id": "MDEyOk9yZ2FuaXphdGlvbjUxMTQ2MDc=",
      "avatar_url": "https://avatars.githubusercontent.com/u/5114607?v=4",
      "gravatar_id": "",
      "url": "https://api.github.com/users/import",
      "html_url": "https://github.com/import",
      "followers_url": "https://api.github.com/users/import/followers",
      "following_url": "https://api.github.com/users/import/following{/other_user}",
      "gists_url": "https://api.github.com/users/import/gists{/gist_id}",
      "starred_url": "https://api.github.com/users/import/starred{/owner}{/repo}",
      "subscriptions_url": "https://api.github.com/users/import/subscriptions",
      "organizations_url": "https://api.github.com/users/import/orgs",
      "repos_url": "https://api.github.com/users/import/repos",
      "events_url": "https://api.github.com/users/import/events{/privacy}",
      "received_events_url": "https://api.github.com/users/import/received_events",
      "type": "Organization",
      "user_view_type": "public",
      "site_admin": false
    },
    "event": "mentioned",
    "commit_id": null,
    "commit_url": null,
    "created_at": "2026-05-01T14:11:03Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/141",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/141/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/141/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/141/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/141",
      "id": 4364793230,
      "node_id": "PR_kwDOSNUxQM7XcAdc",
      "number": 141,
      "title": "fix(design): resolve PR #139 review feedback",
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
      "created_at": "2026-05-01T14:11:01Z",
      "updated_at": "2026-05-01T14:18:56Z",
      "closed_at": "2026-05-01T14:18:54Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/141",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/141",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/141.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/141.patch",
        "merged_at": "2026-05-01T14:18:54Z"
      },
      "body": "## Summary\n\nAddresses the review findings from PR #139 on the `specorator-design` skill (ADR-0016 Phase 1).\n\n- **🔴 Bug:** replaced `✅` emoji with plain numerals in the Phase-3 brand-review checklist (`docs/integration-plan-design-system.md`). The same PR codifies \"no emoji\" as load-bearing — the example must obey it.\n- **🟡 Risk:** deduped assets and tokens. Deleted byte-identical `slides/colors_and_type.css`, `slides/assets/*.svg`, `ui_kits/product-page/assets/*.svg`. Repointed imports and `<img>` refs at `../colors_and_type.css`, `../assets/`, `../../assets/`. ADR-0016 promises one source of truth.\n- **🟡 Risk:** fixed Inter weight import. Tokens declare load-bearing 650/760/850 but the `@import` requested 600/800/900; browsers fell back to the nearest weight, so buttons, audience numerals, and nav links rendered wrong. Now `400;500;650;700;760;800;850` in `colors_and_type.css` and the ui_kits/product-page preview HTML.\n- **🟡 Risk:** dropped non-standard `user-invocable: true` SKILL.md frontmatter — no other skill in the repo uses it, and skills are user-invocable via `/<skill-name>` by default.\n- **🟡 Risk:** `<deck-stage>` now removes its `<style id=\"deck-stage-print-page\">` tag in `disconnectedCallback`, so the global `* { print-color-adjust: exact }` declaration no longer leaks to host pages that mount the component transiently.\n- **Gap:** wired the skill into `docs/specorator.md` under \"Optional pre-design skills\" (Phase-1 step 7 missed in PR #139).\n- **Nits:** removed `sites/` rows from skill README.md and SKILL.md indexes (directory intentionally not imported); tightened SKILL.md description; fixed \"9-slide\" → \"6-slide\" in the integration plan.\n\n## What this PR explicitly does **not** do\n\n- Does **not** change `sites/`. Visual output byte-identical to `main`.\n- Does **not** flip ADR-0016 status from Proposed (open question — repo norm appears to be \"stay Proposed\").\n- Does **not** touch the deferred `kit.css` `:root` duplication — that block is intentionally lifted from `sites/styles.css` per the kit's own README, and Phase 2 is the right place to flip that direction.\n\n## Acceptance checks\n\n- [x] `npm run verify` passes locally\n- [x] No emoji in `docs/integration-plan-design-system.md`\n- [x] `git ls-files | grep slides/colors_and_type` returns empty\n- [x] `slides/deck.css` `@import`s `../colors_and_type.css`\n- [x] Inter weights in CSS @import include 650, 760, 850\n- [x] `docs/specorator.md` mentions `specorator-design` skill\n\n## References\n\n- Originating review: https://github.com/Luis85/agentic-workflow/pull/139#pullrequestreview\n- ADR-0016 — `docs/adr/0016-design-system-as-skill.md`\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/141/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/141/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  }
]
```

## Reviews

### Review 4211493120

- Author: chatgpt-codex-connector[bot]
- State: COMMENTED
- Commit: 3a8da9f108b6578fa5fb3e4393ee2da1dba0b6e9
- Submitted: 2026-05-01T14:15:48Z
- URL: https://github.com/Luis85/agentic-workflow/pull/141#pullrequestreview-4211493120


### 💡 Codex Review

Here are some automated review suggestions for this pull request.

**Reviewed commit:** `3a8da9f108`
    

<details> <summary>ℹ️ About Codex in GitHub</summary>
<br/>

[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you
- Open a pull request for review
- Mark a draft as ready
- Comment "@codex review".

If Codex has suggestions, it will comment; otherwise it will react with 👍.




Codex can also answer questions or update the PR. Try commenting "@codex address that feedback".
            
</details>

### Review 4211502943

- Author: Luis85
- State: COMMENTED
- Commit: af433ed9915e0cede56bb381cee12919f5218abf
- Submitted: 2026-05-01T14:18:21Z
- URL: https://github.com/Luis85/agentic-workflow/pull/141#pullrequestreview-4211502943

_No body._

## Review Comments

### Review Comment 3173509392

- Author: chatgpt-codex-connector[bot]
- Path: .claude/skills/specorator-design/slides/deck-stage.js
- Line: 315
- Commit: 3a8da9f108b6578fa5fb3e4393ee2da1dba0b6e9
- Created: 2026-05-01T14:15:49Z
- Updated: 2026-05-01T14:15:49Z
- URL: https://github.com/Luis85/agentic-workflow/pull/141#discussion_r3173509392

```diff
@@ -308,6 +308,11 @@
       window.removeEventListener('mousemove', this._onMouseMove);
       if (this._hideTimer) clearTimeout(this._hideTimer);
       if (this._mouseIdleTimer) clearTimeout(this._mouseIdleTimer);
+      // Clean up the print-page rule injected into document.head; otherwise the
+      // global `* { print-color-adjust: exact }` declaration would leak to any
+      // host page that mounts <deck-stage> transiently.
+      const printTag = document.getElementById('deck-stage-print-page');
+      if (printTag) printTag.remove();
```

**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Guard print stylesheet removal for active deck instances**

`disconnectedCallback()` removes the global `#deck-stage-print-page` style unconditionally, but `_syncPrintPageRule()` uses that tag as a singleton shared by all `<deck-stage>` elements. If one instance is unmounted while another remains connected (e.g., transient preview/export mounts), the remaining deck loses its `@page` and print-color rules until it re-renders, so print/PDF output can silently regress. Track ownership (or remaining instances) before removing the shared tag.

Useful? React with 👍 / 👎.

### Review Comment 3173518275

- Author: Luis85
- Path: .claude/skills/specorator-design/slides/deck-stage.js
- Line: 315
- Commit: 3a8da9f108b6578fa5fb3e4393ee2da1dba0b6e9
- Created: 2026-05-01T14:18:21Z
- Updated: 2026-05-01T14:18:21Z
- URL: https://github.com/Luis85/agentic-workflow/pull/141#discussion_r3173518275

```diff
@@ -308,6 +308,11 @@
       window.removeEventListener('mousemove', this._onMouseMove);
       if (this._hideTimer) clearTimeout(this._hideTimer);
       if (this._mouseIdleTimer) clearTimeout(this._mouseIdleTimer);
+      // Clean up the print-page rule injected into document.head; otherwise the
+      // global `* { print-color-adjust: exact }` declaration would leak to any
+      // host page that mounts <deck-stage> transiently.
+      const printTag = document.getElementById('deck-stage-print-page');
+      if (printTag) printTag.remove();
```

Fixed in af433ed. `disconnectedCallback` now counts `document.querySelectorAll('deck-stage').length` and only removes the singleton tag when zero instances remain connected. Sibling decks keep their `@page` + print-color rules across transient unmounts.

## Raw API Payload

<details>
<summary>JSON snapshot</summary>

```json
{
  "type": "pull_request",
  "item": {
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/141",
    "id": 3614443356,
    "node_id": "PR_kwDOSNUxQM7XcAdc",
    "html_url": "https://github.com/Luis85/agentic-workflow/pull/141",
    "diff_url": "https://github.com/Luis85/agentic-workflow/pull/141.diff",
    "patch_url": "https://github.com/Luis85/agentic-workflow/pull/141.patch",
    "issue_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/141",
    "number": 141,
    "state": "closed",
    "locked": false,
    "title": "fix(design): resolve PR #139 review feedback",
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
    "body": "## Summary\n\nAddresses the review findings from PR #139 on the `specorator-design` skill (ADR-0016 Phase 1).\n\n- **🔴 Bug:** replaced `✅` emoji with plain numerals in the Phase-3 brand-review checklist (`docs/integration-plan-design-system.md`). The same PR codifies \"no emoji\" as load-bearing — the example must obey it.\n- **🟡 Risk:** deduped assets and tokens. Deleted byte-identical `slides/colors_and_type.css`, `slides/assets/*.svg`, `ui_kits/product-page/assets/*.svg`. Repointed imports and `<img>` refs at `../colors_and_type.css`, `../assets/`, `../../assets/`. ADR-0016 promises one source of truth.\n- **🟡 Risk:** fixed Inter weight import. Tokens declare load-bearing 650/760/850 but the `@import` requested 600/800/900; browsers fell back to the nearest weight, so buttons, audience numerals, and nav links rendered wrong. Now `400;500;650;700;760;800;850` in `colors_and_type.css` and the ui_kits/product-page preview HTML.\n- **🟡 Risk:** dropped non-standard `user-invocable: true` SKILL.md frontmatter — no other skill in the repo uses it, and skills are user-invocable via `/<skill-name>` by default.\n- **🟡 Risk:** `<deck-stage>` now removes its `<style id=\"deck-stage-print-page\">` tag in `disconnectedCallback`, so the global `* { print-color-adjust: exact }` declaration no longer leaks to host pages that mount the component transiently.\n- **Gap:** wired the skill into `docs/specorator.md` under \"Optional pre-design skills\" (Phase-1 step 7 missed in PR #139).\n- **Nits:** removed `sites/` rows from skill README.md and SKILL.md indexes (directory intentionally not imported); tightened SKILL.md description; fixed \"9-slide\" → \"6-slide\" in the integration plan.\n\n## What this PR explicitly does **not** do\n\n- Does **not** change `sites/`. Visual output byte-identical to `main`.\n- Does **not** flip ADR-0016 status from Proposed (open question — repo norm appears to be \"stay Proposed\").\n- Does **not** touch the deferred `kit.css` `:root` duplication — that block is intentionally lifted from `sites/styles.css` per the kit's own README, and Phase 2 is the right place to flip that direction.\n\n## Acceptance checks\n\n- [x] `npm run verify` passes locally\n- [x] No emoji in `docs/integration-plan-design-system.md`\n- [x] `git ls-files | grep slides/colors_and_type` returns empty\n- [x] `slides/deck.css` `@import`s `../colors_and_type.css`\n- [x] Inter weights in CSS @import include 650, 760, 850\n- [x] `docs/specorator.md` mentions `specorator-design` skill\n\n## References\n\n- Originating review: https://github.com/Luis85/agentic-workflow/pull/139#pullrequestreview\n- ADR-0016 — `docs/adr/0016-design-system-as-skill.md`\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
    "created_at": "2026-05-01T14:11:01Z",
    "updated_at": "2026-05-01T14:18:56Z",
    "closed_at": "2026-05-01T14:18:54Z",
    "merged_at": "2026-05-01T14:18:54Z",
    "merge_commit_sha": "5f93405331a2894c96a175d961c20841c1df7f63",
    "assignees": [],
    "requested_reviewers": [],
    "requested_teams": [],
    "labels": [],
    "milestone": null,
    "draft": false,
    "commits_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/141/commits",
    "review_comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/141/comments",
    "review_comment_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments{/number}",
    "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/141/comments",
    "statuses_url": "https://api.github.com/repos/Luis85/agentic-workflow/statuses/af433ed9915e0cede56bb381cee12919f5218abf",
    "head": {
      "label": "Luis85:fix/design-system-review",
      "ref": "fix/design-system-review",
      "sha": "af433ed9915e0cede56bb381cee12919f5218abf",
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
      "sha": "85bfd636eb0d88576ca7d78c0d576e3a18cebfe0",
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
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/141"
      },
      "html": {
        "href": "https://github.com/Luis85/agentic-workflow/pull/141"
      },
      "issue": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/issues/141"
      },
      "comments": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/issues/141/comments"
      },
      "review_comments": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/141/comments"
      },
      "review_comment": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments{/number}"
      },
      "commits": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/141/commits"
      },
      "statuses": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/statuses/af433ed9915e0cede56bb381cee12919f5218abf"
      }
    },
    "author_association": "OWNER",
    "auto_merge": null,
    "assignee": null,
    "active_lock_reason": null,
    "commits": 2,
    "changed_files": 15,
    "additions": 28,
    "deletions": 397
  },
  "comments": [],
  "events": [
    {
      "id": 25072297670,
      "node_id": "HRDE_lADOSNUxQM8AAAABBCl1js8AAAAF1mzmxg",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25072297670",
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
      "created_at": "2026-05-01T14:18:56Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/141",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/141/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/141/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/141/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/141",
        "id": 4364793230,
        "node_id": "PR_kwDOSNUxQM7XcAdc",
        "number": 141,
        "title": "fix(design): resolve PR #139 review feedback",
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
        "created_at": "2026-05-01T14:11:01Z",
        "updated_at": "2026-05-01T14:18:56Z",
        "closed_at": "2026-05-01T14:18:54Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/141",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/141",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/141.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/141.patch",
          "merged_at": "2026-05-01T14:18:54Z"
        },
        "body": "## Summary\n\nAddresses the review findings from PR #139 on the `specorator-design` skill (ADR-0016 Phase 1).\n\n- **🔴 Bug:** replaced `✅` emoji with plain numerals in the Phase-3 brand-review checklist (`docs/integration-plan-design-system.md`). The same PR codifies \"no emoji\" as load-bearing — the example must obey it.\n- **🟡 Risk:** deduped assets and tokens. Deleted byte-identical `slides/colors_and_type.css`, `slides/assets/*.svg`, `ui_kits/product-page/assets/*.svg`. Repointed imports and `<img>` refs at `../colors_and_type.css`, `../assets/`, `../../assets/`. ADR-0016 promises one source of truth.\n- **🟡 Risk:** fixed Inter weight import. Tokens declare load-bearing 650/760/850 but the `@import` requested 600/800/900; browsers fell back to the nearest weight, so buttons, audience numerals, and nav links rendered wrong. Now `400;500;650;700;760;800;850` in `colors_and_type.css` and the ui_kits/product-page preview HTML.\n- **🟡 Risk:** dropped non-standard `user-invocable: true` SKILL.md frontmatter — no other skill in the repo uses it, and skills are user-invocable via `/<skill-name>` by default.\n- **🟡 Risk:** `<deck-stage>` now removes its `<style id=\"deck-stage-print-page\">` tag in `disconnectedCallback`, so the global `* { print-color-adjust: exact }` declaration no longer leaks to host pages that mount the component transiently.\n- **Gap:** wired the skill into `docs/specorator.md` under \"Optional pre-design skills\" (Phase-1 step 7 missed in PR #139).\n- **Nits:** removed `sites/` rows from skill README.md and SKILL.md indexes (directory intentionally not imported); tightened SKILL.md description; fixed \"9-slide\" → \"6-slide\" in the integration plan.\n\n## What this PR explicitly does **not** do\n\n- Does **not** change `sites/`. Visual output byte-identical to `main`.\n- Does **not** flip ADR-0016 status from Proposed (open question — repo norm appears to be \"stay Proposed\").\n- Does **not** touch the deferred `kit.css` `:root` duplication — that block is intentionally lifted from `sites/styles.css` per the kit's own README, and Phase 2 is the right place to flip that direction.\n\n## Acceptance checks\n\n- [x] `npm run verify` passes locally\n- [x] No emoji in `docs/integration-plan-design-system.md`\n- [x] `git ls-files | grep slides/colors_and_type` returns empty\n- [x] `slides/deck.css` `@import`s `../colors_and_type.css`\n- [x] Inter weights in CSS @import include 650, 760, 850\n- [x] `docs/specorator.md` mentions `specorator-design` skill\n\n## References\n\n- Originating review: https://github.com/Luis85/agentic-workflow/pull/139#pullrequestreview\n- ADR-0016 — `docs/adr/0016-design-system-as-skill.md`\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/141/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/141/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25072296897,
      "node_id": "CE_lADOSNUxQM8AAAABBCl1js8AAAAF1mzjwQ",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25072296897",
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
      "created_at": "2026-05-01T14:18:54Z",
      "state_reason": null,
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/141",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/141/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/141/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/141/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/141",
        "id": 4364793230,
        "node_id": "PR_kwDOSNUxQM7XcAdc",
        "number": 141,
        "title": "fix(design): resolve PR #139 review feedback",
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
        "created_at": "2026-05-01T14:11:01Z",
        "updated_at": "2026-05-01T14:18:56Z",
        "closed_at": "2026-05-01T14:18:54Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/141",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/141",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/141.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/141.patch",
          "merged_at": "2026-05-01T14:18:54Z"
        },
        "body": "## Summary\n\nAddresses the review findings from PR #139 on the `specorator-design` skill (ADR-0016 Phase 1).\n\n- **🔴 Bug:** replaced `✅` emoji with plain numerals in the Phase-3 brand-review checklist (`docs/integration-plan-design-system.md`). The same PR codifies \"no emoji\" as load-bearing — the example must obey it.\n- **🟡 Risk:** deduped assets and tokens. Deleted byte-identical `slides/colors_and_type.css`, `slides/assets/*.svg`, `ui_kits/product-page/assets/*.svg`. Repointed imports and `<img>` refs at `../colors_and_type.css`, `../assets/`, `../../assets/`. ADR-0016 promises one source of truth.\n- **🟡 Risk:** fixed Inter weight import. Tokens declare load-bearing 650/760/850 but the `@import` requested 600/800/900; browsers fell back to the nearest weight, so buttons, audience numerals, and nav links rendered wrong. Now `400;500;650;700;760;800;850` in `colors_and_type.css` and the ui_kits/product-page preview HTML.\n- **🟡 Risk:** dropped non-standard `user-invocable: true` SKILL.md frontmatter — no other skill in the repo uses it, and skills are user-invocable via `/<skill-name>` by default.\n- **🟡 Risk:** `<deck-stage>` now removes its `<style id=\"deck-stage-print-page\">` tag in `disconnectedCallback`, so the global `* { print-color-adjust: exact }` declaration no longer leaks to host pages that mount the component transiently.\n- **Gap:** wired the skill into `docs/specorator.md` under \"Optional pre-design skills\" (Phase-1 step 7 missed in PR #139).\n- **Nits:** removed `sites/` rows from skill README.md and SKILL.md indexes (directory intentionally not imported); tightened SKILL.md description; fixed \"9-slide\" → \"6-slide\" in the integration plan.\n\n## What this PR explicitly does **not** do\n\n- Does **not** change `sites/`. Visual output byte-identical to `main`.\n- Does **not** flip ADR-0016 status from Proposed (open question — repo norm appears to be \"stay Proposed\").\n- Does **not** touch the deferred `kit.css` `:root` duplication — that block is intentionally lifted from `sites/styles.css` per the kit's own README, and Phase 2 is the right place to flip that direction.\n\n## Acceptance checks\n\n- [x] `npm run verify` passes locally\n- [x] No emoji in `docs/integration-plan-design-system.md`\n- [x] `git ls-files | grep slides/colors_and_type` returns empty\n- [x] `slides/deck.css` `@import`s `../colors_and_type.css`\n- [x] Inter weights in CSS @import include 650, 760, 850\n- [x] `docs/specorator.md` mentions `specorator-design` skill\n\n## References\n\n- Originating review: https://github.com/Luis85/agentic-workflow/pull/139#pullrequestreview\n- ADR-0016 — `docs/adr/0016-design-system-as-skill.md`\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/141/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/141/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25072296860,
      "node_id": "ME_lADOSNUxQM8AAAABBCl1js8AAAAF1mzjnA",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25072296860",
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
      "commit_id": "5f93405331a2894c96a175d961c20841c1df7f63",
      "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/5f93405331a2894c96a175d961c20841c1df7f63",
      "created_at": "2026-05-01T14:18:54Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/141",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/141/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/141/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/141/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/141",
        "id": 4364793230,
        "node_id": "PR_kwDOSNUxQM7XcAdc",
        "number": 141,
        "title": "fix(design): resolve PR #139 review feedback",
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
        "created_at": "2026-05-01T14:11:01Z",
        "updated_at": "2026-05-01T14:18:56Z",
        "closed_at": "2026-05-01T14:18:54Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/141",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/141",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/141.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/141.patch",
          "merged_at": "2026-05-01T14:18:54Z"
        },
        "body": "## Summary\n\nAddresses the review findings from PR #139 on the `specorator-design` skill (ADR-0016 Phase 1).\n\n- **🔴 Bug:** replaced `✅` emoji with plain numerals in the Phase-3 brand-review checklist (`docs/integration-plan-design-system.md`). The same PR codifies \"no emoji\" as load-bearing — the example must obey it.\n- **🟡 Risk:** deduped assets and tokens. Deleted byte-identical `slides/colors_and_type.css`, `slides/assets/*.svg`, `ui_kits/product-page/assets/*.svg`. Repointed imports and `<img>` refs at `../colors_and_type.css`, `../assets/`, `../../assets/`. ADR-0016 promises one source of truth.\n- **🟡 Risk:** fixed Inter weight import. Tokens declare load-bearing 650/760/850 but the `@import` requested 600/800/900; browsers fell back to the nearest weight, so buttons, audience numerals, and nav links rendered wrong. Now `400;500;650;700;760;800;850` in `colors_and_type.css` and the ui_kits/product-page preview HTML.\n- **🟡 Risk:** dropped non-standard `user-invocable: true` SKILL.md frontmatter — no other skill in the repo uses it, and skills are user-invocable via `/<skill-name>` by default.\n- **🟡 Risk:** `<deck-stage>` now removes its `<style id=\"deck-stage-print-page\">` tag in `disconnectedCallback`, so the global `* { print-color-adjust: exact }` declaration no longer leaks to host pages that mount the component transiently.\n- **Gap:** wired the skill into `docs/specorator.md` under \"Optional pre-design skills\" (Phase-1 step 7 missed in PR #139).\n- **Nits:** removed `sites/` rows from skill README.md and SKILL.md indexes (directory intentionally not imported); tightened SKILL.md description; fixed \"9-slide\" → \"6-slide\" in the integration plan.\n\n## What this PR explicitly does **not** do\n\n- Does **not** change `sites/`. Visual output byte-identical to `main`.\n- Does **not** flip ADR-0016 status from Proposed (open question — repo norm appears to be \"stay Proposed\").\n- Does **not** touch the deferred `kit.css` `:root` duplication — that block is intentionally lifted from `sites/styles.css` per the kit's own README, and Phase 2 is the right place to flip that direction.\n\n## Acceptance checks\n\n- [x] `npm run verify` passes locally\n- [x] No emoji in `docs/integration-plan-design-system.md`\n- [x] `git ls-files | grep slides/colors_and_type` returns empty\n- [x] `slides/deck.css` `@import`s `../colors_and_type.css`\n- [x] Inter weights in CSS @import include 650, 760, 850\n- [x] `docs/specorator.md` mentions `specorator-design` skill\n\n## References\n\n- Originating review: https://github.com/Luis85/agentic-workflow/pull/139#pullrequestreview\n- ADR-0016 — `docs/adr/0016-design-system-as-skill.md`\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/141/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/141/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25072280345,
      "node_id": "REFE_lADOSNUxQM8AAAABBCl1js8AAAAF1myjGQ",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25072280345",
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
      "commit_id": "af433ed9915e0cede56bb381cee12919f5218abf",
      "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/af433ed9915e0cede56bb381cee12919f5218abf",
      "created_at": "2026-05-01T14:18:12Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/141",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/141/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/141/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/141/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/141",
        "id": 4364793230,
        "node_id": "PR_kwDOSNUxQM7XcAdc",
        "number": 141,
        "title": "fix(design): resolve PR #139 review feedback",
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
        "created_at": "2026-05-01T14:11:01Z",
        "updated_at": "2026-05-01T14:18:56Z",
        "closed_at": "2026-05-01T14:18:54Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/141",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/141",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/141.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/141.patch",
          "merged_at": "2026-05-01T14:18:54Z"
        },
        "body": "## Summary\n\nAddresses the review findings from PR #139 on the `specorator-design` skill (ADR-0016 Phase 1).\n\n- **🔴 Bug:** replaced `✅` emoji with plain numerals in the Phase-3 brand-review checklist (`docs/integration-plan-design-system.md`). The same PR codifies \"no emoji\" as load-bearing — the example must obey it.\n- **🟡 Risk:** deduped assets and tokens. Deleted byte-identical `slides/colors_and_type.css`, `slides/assets/*.svg`, `ui_kits/product-page/assets/*.svg`. Repointed imports and `<img>` refs at `../colors_and_type.css`, `../assets/`, `../../assets/`. ADR-0016 promises one source of truth.\n- **🟡 Risk:** fixed Inter weight import. Tokens declare load-bearing 650/760/850 but the `@import` requested 600/800/900; browsers fell back to the nearest weight, so buttons, audience numerals, and nav links rendered wrong. Now `400;500;650;700;760;800;850` in `colors_and_type.css` and the ui_kits/product-page preview HTML.\n- **🟡 Risk:** dropped non-standard `user-invocable: true` SKILL.md frontmatter — no other skill in the repo uses it, and skills are user-invocable via `/<skill-name>` by default.\n- **🟡 Risk:** `<deck-stage>` now removes its `<style id=\"deck-stage-print-page\">` tag in `disconnectedCallback`, so the global `* { print-color-adjust: exact }` declaration no longer leaks to host pages that mount the component transiently.\n- **Gap:** wired the skill into `docs/specorator.md` under \"Optional pre-design skills\" (Phase-1 step 7 missed in PR #139).\n- **Nits:** removed `sites/` rows from skill README.md and SKILL.md indexes (directory intentionally not imported); tightened SKILL.md description; fixed \"9-slide\" → \"6-slide\" in the integration plan.\n\n## What this PR explicitly does **not** do\n\n- Does **not** change `sites/`. Visual output byte-identical to `main`.\n- Does **not** flip ADR-0016 status from Proposed (open question — repo norm appears to be \"stay Proposed\").\n- Does **not** touch the deferred `kit.css` `:root` duplication — that block is intentionally lifted from `sites/styles.css` per the kit's own README, and Phase 2 is the right place to flip that direction.\n\n## Acceptance checks\n\n- [x] `npm run verify` passes locally\n- [x] No emoji in `docs/integration-plan-design-system.md`\n- [x] `git ls-files | grep slides/colors_and_type` returns empty\n- [x] `slides/deck.css` `@import`s `../colors_and_type.css`\n- [x] Inter weights in CSS @import include 650, 760, 850\n- [x] `docs/specorator.md` mentions `specorator-design` skill\n\n## References\n\n- Originating review: https://github.com/Luis85/agentic-workflow/pull/139#pullrequestreview\n- ADR-0016 — `docs/adr/0016-design-system-as-skill.md`\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/141/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/141/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25072106202,
      "node_id": "MEE_lADOSNUxQM8AAAABBCl1js8AAAAF1mn62g",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25072106202",
      "actor": {
        "login": "import",
        "id": 5114607,
        "node_id": "MDEyOk9yZ2FuaXphdGlvbjUxMTQ2MDc=",
        "avatar_url": "https://avatars.githubusercontent.com/u/5114607?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/import",
        "html_url": "https://github.com/import",
        "followers_url": "https://api.github.com/users/import/followers",
        "following_url": "https://api.github.com/users/import/following{/other_user}",
        "gists_url": "https://api.github.com/users/import/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/import/starred{/owner}{/repo}",
        "subscriptions_url": "https://api.github.com/users/import/subscriptions",
        "organizations_url": "https://api.github.com/users/import/orgs",
        "repos_url": "https://api.github.com/users/import/repos",
        "events_url": "https://api.github.com/users/import/events{/privacy}",
        "received_events_url": "https://api.github.com/users/import/received_events",
        "type": "Organization",
        "user_view_type": "public",
        "site_admin": false
      },
      "event": "mentioned",
      "commit_id": null,
      "commit_url": null,
      "created_at": "2026-05-01T14:11:03Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/141",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/141/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/141/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/141/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/141",
        "id": 4364793230,
        "node_id": "PR_kwDOSNUxQM7XcAdc",
        "number": 141,
        "title": "fix(design): resolve PR #139 review feedback",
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
        "created_at": "2026-05-01T14:11:01Z",
        "updated_at": "2026-05-01T14:18:56Z",
        "closed_at": "2026-05-01T14:18:54Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/141",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/141",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/141.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/141.patch",
          "merged_at": "2026-05-01T14:18:54Z"
        },
        "body": "## Summary\n\nAddresses the review findings from PR #139 on the `specorator-design` skill (ADR-0016 Phase 1).\n\n- **🔴 Bug:** replaced `✅` emoji with plain numerals in the Phase-3 brand-review checklist (`docs/integration-plan-design-system.md`). The same PR codifies \"no emoji\" as load-bearing — the example must obey it.\n- **🟡 Risk:** deduped assets and tokens. Deleted byte-identical `slides/colors_and_type.css`, `slides/assets/*.svg`, `ui_kits/product-page/assets/*.svg`. Repointed imports and `<img>` refs at `../colors_and_type.css`, `../assets/`, `../../assets/`. ADR-0016 promises one source of truth.\n- **🟡 Risk:** fixed Inter weight import. Tokens declare load-bearing 650/760/850 but the `@import` requested 600/800/900; browsers fell back to the nearest weight, so buttons, audience numerals, and nav links rendered wrong. Now `400;500;650;700;760;800;850` in `colors_and_type.css` and the ui_kits/product-page preview HTML.\n- **🟡 Risk:** dropped non-standard `user-invocable: true` SKILL.md frontmatter — no other skill in the repo uses it, and skills are user-invocable via `/<skill-name>` by default.\n- **🟡 Risk:** `<deck-stage>` now removes its `<style id=\"deck-stage-print-page\">` tag in `disconnectedCallback`, so the global `* { print-color-adjust: exact }` declaration no longer leaks to host pages that mount the component transiently.\n- **Gap:** wired the skill into `docs/specorator.md` under \"Optional pre-design skills\" (Phase-1 step 7 missed in PR #139).\n- **Nits:** removed `sites/` rows from skill README.md and SKILL.md indexes (directory intentionally not imported); tightened SKILL.md description; fixed \"9-slide\" → \"6-slide\" in the integration plan.\n\n## What this PR explicitly does **not** do\n\n- Does **not** change `sites/`. Visual output byte-identical to `main`.\n- Does **not** flip ADR-0016 status from Proposed (open question — repo norm appears to be \"stay Proposed\").\n- Does **not** touch the deferred `kit.css` `:root` duplication — that block is intentionally lifted from `sites/styles.css` per the kit's own README, and Phase 2 is the right place to flip that direction.\n\n## Acceptance checks\n\n- [x] `npm run verify` passes locally\n- [x] No emoji in `docs/integration-plan-design-system.md`\n- [x] `git ls-files | grep slides/colors_and_type` returns empty\n- [x] `slides/deck.css` `@import`s `../colors_and_type.css`\n- [x] Inter weights in CSS @import include 650, 760, 850\n- [x] `docs/specorator.md` mentions `specorator-design` skill\n\n## References\n\n- Originating review: https://github.com/Luis85/agentic-workflow/pull/139#pullrequestreview\n- ADR-0016 — `docs/adr/0016-design-system-as-skill.md`\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/141/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/141/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    }
  ],
  "reviews": [
    {
      "id": 4211493120,
      "node_id": "PRR_kwDOSNUxQM77BkkA",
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
      "body": "\n### 💡 Codex Review\n\nHere are some automated review suggestions for this pull request.\n\n**Reviewed commit:** `3a8da9f108`\n    \n\n<details> <summary>ℹ️ About Codex in GitHub</summary>\n<br/>\n\n[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you\n- Open a pull request for review\n- Mark a draft as ready\n- Comment \"@codex review\".\n\nIf Codex has suggestions, it will comment; otherwise it will react with 👍.\n\n\n\n\nCodex can also answer questions or update the PR. Try commenting \"@codex address that feedback\".\n            \n</details>",
      "state": "COMMENTED",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/141#pullrequestreview-4211493120",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/141",
      "author_association": "NONE",
      "_links": {
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/141#pullrequestreview-4211493120"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/141"
        }
      },
      "submitted_at": "2026-05-01T14:15:48Z",
      "commit_id": "3a8da9f108b6578fa5fb3e4393ee2da1dba0b6e9"
    },
    {
      "id": 4211502943,
      "node_id": "PRR_kwDOSNUxQM77Bm9f",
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
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/141#pullrequestreview-4211502943",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/141",
      "author_association": "OWNER",
      "_links": {
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/141#pullrequestreview-4211502943"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/141"
        }
      },
      "submitted_at": "2026-05-01T14:18:21Z",
      "commit_id": "af433ed9915e0cede56bb381cee12919f5218abf"
    }
  ],
  "reviewComments": [
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3173509392",
      "pull_request_review_id": 4211493120,
      "id": 3173509392,
      "node_id": "PRRC_kwDOSNUxQM69J-kQ",
      "diff_hunk": "@@ -308,6 +308,11 @@\n       window.removeEventListener('mousemove', this._onMouseMove);\n       if (this._hideTimer) clearTimeout(this._hideTimer);\n       if (this._mouseIdleTimer) clearTimeout(this._mouseIdleTimer);\n+      // Clean up the print-page rule injected into document.head; otherwise the\n+      // global `* { print-color-adjust: exact }` declaration would leak to any\n+      // host page that mounts <deck-stage> transiently.\n+      const printTag = document.getElementById('deck-stage-print-page');\n+      if (printTag) printTag.remove();",
      "path": ".claude/skills/specorator-design/slides/deck-stage.js",
      "commit_id": "3a8da9f108b6578fa5fb3e4393ee2da1dba0b6e9",
      "original_commit_id": "3a8da9f108b6578fa5fb3e4393ee2da1dba0b6e9",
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
      "body": "**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Guard print stylesheet removal for active deck instances**\n\n`disconnectedCallback()` removes the global `#deck-stage-print-page` style unconditionally, but `_syncPrintPageRule()` uses that tag as a singleton shared by all `<deck-stage>` elements. If one instance is unmounted while another remains connected (e.g., transient preview/export mounts), the remaining deck loses its `@page` and print-color rules until it re-renders, so print/PDF output can silently regress. Track ownership (or remaining instances) before removing the shared tag.\n\nUseful? React with 👍 / 👎.",
      "created_at": "2026-05-01T14:15:49Z",
      "updated_at": "2026-05-01T14:15:49Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/141#discussion_r3173509392",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/141",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3173509392"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/141#discussion_r3173509392"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/141"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3173509392/reactions",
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
      "original_start_line": 314,
      "start_side": "RIGHT",
      "line": null,
      "original_line": 315,
      "side": "RIGHT",
      "author_association": "NONE",
      "original_position": 8,
      "position": 1,
      "subject_type": "line"
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3173518275",
      "pull_request_review_id": 4211502943,
      "id": 3173518275,
      "node_id": "PRRC_kwDOSNUxQM69KAvD",
      "diff_hunk": "@@ -308,6 +308,11 @@\n       window.removeEventListener('mousemove', this._onMouseMove);\n       if (this._hideTimer) clearTimeout(this._hideTimer);\n       if (this._mouseIdleTimer) clearTimeout(this._mouseIdleTimer);\n+      // Clean up the print-page rule injected into document.head; otherwise the\n+      // global `* { print-color-adjust: exact }` declaration would leak to any\n+      // host page that mounts <deck-stage> transiently.\n+      const printTag = document.getElementById('deck-stage-print-page');\n+      if (printTag) printTag.remove();",
      "path": ".claude/skills/specorator-design/slides/deck-stage.js",
      "commit_id": "3a8da9f108b6578fa5fb3e4393ee2da1dba0b6e9",
      "original_commit_id": "3a8da9f108b6578fa5fb3e4393ee2da1dba0b6e9",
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
      "body": "Fixed in af433ed. `disconnectedCallback` now counts `document.querySelectorAll('deck-stage').length` and only removes the singleton tag when zero instances remain connected. Sibling decks keep their `@page` + print-color rules across transient unmounts.",
      "created_at": "2026-05-01T14:18:21Z",
      "updated_at": "2026-05-01T14:18:21Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/141#discussion_r3173518275",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/141",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3173518275"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/141#discussion_r3173518275"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/141"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3173518275/reactions",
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
      "original_start_line": 314,
      "start_side": "RIGHT",
      "line": null,
      "original_line": 315,
      "side": "RIGHT",
      "in_reply_to_id": 3173509392,
      "author_association": "OWNER",
      "original_position": 8,
      "position": 1,
      "subject_type": "line"
    }
  ]
}
```

</details>
