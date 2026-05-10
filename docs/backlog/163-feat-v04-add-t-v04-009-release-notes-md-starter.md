---
number: 163
kind: pull-request
type: pull-request
type_locked: false
title: "feat(v04): add T-V04-009 release-notes.md starter"
aliases:
  - "feat(v04): add T-V04-009 release-notes.md starter"
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/163
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-05-01T17:51:53Z
updated_at: 2026-05-01T22:47:04Z
closed_at: 2026-05-01T18:42:15Z
comments_count: 1
events_count: 5
locked: false
feature_slug: null
stage: null
roadmap_status: cancelled
draft: false
merged: false
merged_at: null
merge_commit_sha: 3dca755ef8f5db39a60d97a1d35e6923cbdae4c4
base_ref: main
head_ref: feat/v04-t009-release-docs-starter
review_count: 1
review_comments_count: 1
commit_count: 1
changed_files: 1
additions: 117
deletions: 0
tags:
  - kind/pull-request
  - type/pull-request
  - status/cancelled
---

# feat(v04): add T-V04-009 release-notes.md starter

Source: https://github.com/Luis85/agentic-workflow/pull/163

## Body

> **2026-05-01 update:** PR #164 was opened as an accidental duplicate of this PR (Codex task on `codex/prepare-pull-request-163-for-review` produced a fresh PR with byte-identical content instead of marking this one ready). #164 has been closed; this PR (#163) remains the canonical starter for T-V04-009. To progress: mark this PR ready for review (or comment `@codex review` to trigger a review while it's still Draft).

## Summary

Starter for **T-V04-009 — Update public release documentation** (issue #89).

T-V04-009 is the only remaining v0.4 task whose dependencies are now all closed (T-V04-003 ✔, T-V04-005 ✔ in PR #152, T-V04-008 ✔ in PR #152). This PR drops a populated skeleton of `specs/version-0-4-plan/release-notes.md` so the release-manager can pick up substantive editing without re-discovering scope.

## What's in the starter

- **Frontmatter** — fully populated with `id: RELEASE-V04-001`, `status: draft`, `version: v0.4.0`, inputs (PRD/SPECDOC/TASKS), and dates.
- **§Summary** — drafted summary frame the release-manager can edit or replace.
- **§Changes / §New** — pre-populated with the 6 already-shipped tasks (T-V04-001..005, T-V04-007, T-V04-008, T-V04-004 via PR #149) and their PR numbers. Each entry references the relevant `docs/*.md` artifacts.
- **§Rollback plan, §Observability** — pre-filled, mostly stable (v0.4 ships no runtime).
- **§Verification steps** — first 5 steps drafted (`npm ci`, `npm test`, `npm run verify`, `npm run quality:metrics`, `npm run doctor`); contributor adds T-V04-011-derived steps.
- **TODO markers** — deliberately scattered through §Improved, §User-visible impact, §Readiness summary, §Known limitations, §Communication, §Validation baseline for v0.5. These cannot be locked until T-V04-006 (qa tests), T-V04-010 (product page), T-V04-011 (release readiness), and T-V04-012 (v0.5 handoff) land.

## Deliberate non-changes

- **`workflow-state.md` is NOT modified** in this PR. Reason: PR #152 (since merged) modified the §Hand-off notes section of the same file. The contributor who picks up substantive T-V04-009 work should flip `release-notes.md: pending` to `in-progress` and add a hand-off note as part of their first edit. (PR #152 has now landed on `main`, so the original conflict-avoidance rationale is no longer active — the contributor is free to update `workflow-state.md` here without merge concern.)
- **`README.md` §Roadmap row v0.4** is NOT modified. That edit belongs to T-V04-009 substantive work, not the starter (it should flip from "Planned" to "Done" only when the release ships, per the v0.3 pattern).
- **`docs/specorator.md`** is NOT touched here.

## Pickup checklist for the next contributor

- [ ] Fill all TODO markers in §Summary, §Improved, §User-visible impact, §Readiness summary, §Known limitations, §Communication, §Validation baseline for v0.5.
- [ ] Update `workflow-state.md`: flip `release-notes.md` from `pending` to `in-progress`, add a `2026-MM-DD (release-manager): T-V04-009 in progress` hand-off note. (PR #152 has merged — no conflict risk.)
- [ ] Cross-check the §Changes block against the final list of merged PRs at the time of release.
- [ ] Update `README.md` §Roadmap row v0.4 from "Planned" to "Done" with a link to this file (do this only when release ships, per v0.3 pattern).
- [ ] Update `docs/specorator.md` v0.4 references where applicable.
- [ ] Run `npm run check:specs` and `npm run verify` on the final state.
- [ ] Once `status: complete`, T-V04-009 is done and unblocks T-V04-010 (product page positioning).

## Verification

- [x] `npm run verify` — `ok in 15.3s`
- [x] CI `verify` job green on this PR
- [ ] Codex review (Drafts don't auto-trigger; comment `@codex review` to request)

## Trace

- Refs: #89 (T-V04-009)
- Satisfies (partial): REQ-V04-007 (public release documentation), SPEC-V04-006

🤖 Generated with [Claude Code](https://claude.com/claude-code)

## Comments

### Comment 4360996268

- Author: Luis85
- Created: 2026-05-01T18:42:14Z
- Updated: 2026-05-01T18:42:14Z
- URL: https://github.com/Luis85/agentic-workflow/pull/163#issuecomment-4360996268

Closing — superseded by PR #164 which merged byte-identical content on 2026-05-01 (the original codex/prepare-pull-request-163-for-review duplicate). Substantive T-V04-009 pickup work (filling release-notes.md TODOs + workflow-state.md update) continuing in a fresh PR.

## Issue Events

```json
[
  {
    "id": 25084781290,
    "node_id": "HRDE_lADOSNUxQM8AAAABBDmIjs8AAAAF1yti6g",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25084781290",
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
    "created_at": "2026-05-01T22:47:04Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/163",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/163/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/163/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/163/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/163",
      "id": 4365846670,
      "node_id": "PR_kwDOSNUxQM7XfaZW",
      "number": 163,
      "title": "feat(v04): add T-V04-009 release-notes.md starter",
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
      "created_at": "2026-05-01T17:51:54Z",
      "updated_at": "2026-05-01T22:47:04Z",
      "closed_at": "2026-05-01T18:42:15Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/163",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/163",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/163.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/163.patch",
        "merged_at": null
      },
      "body": "> **2026-05-01 update:** PR #164 was opened as an accidental duplicate of this PR (Codex task on `codex/prepare-pull-request-163-for-review` produced a fresh PR with byte-identical content instead of marking this one ready). #164 has been closed; this PR (#163) remains the canonical starter for T-V04-009. To progress: mark this PR ready for review (or comment `@codex review` to trigger a review while it's still Draft).\n\n## Summary\n\nStarter for **T-V04-009 — Update public release documentation** (issue #89).\n\nT-V04-009 is the only remaining v0.4 task whose dependencies are now all closed (T-V04-003 ✔, T-V04-005 ✔ in PR #152, T-V04-008 ✔ in PR #152). This PR drops a populated skeleton of `specs/version-0-4-plan/release-notes.md` so the release-manager can pick up substantive editing without re-discovering scope.\n\n## What's in the starter\n\n- **Frontmatter** — fully populated with `id: RELEASE-V04-001`, `status: draft`, `version: v0.4.0`, inputs (PRD/SPECDOC/TASKS), and dates.\n- **§Summary** — drafted summary frame the release-manager can edit or replace.\n- **§Changes / §New** — pre-populated with the 6 already-shipped tasks (T-V04-001..005, T-V04-007, T-V04-008, T-V04-004 via PR #149) and their PR numbers. Each entry references the relevant `docs/*.md` artifacts.\n- **§Rollback plan, §Observability** — pre-filled, mostly stable (v0.4 ships no runtime).\n- **§Verification steps** — first 5 steps drafted (`npm ci`, `npm test`, `npm run verify`, `npm run quality:metrics`, `npm run doctor`); contributor adds T-V04-011-derived steps.\n- **TODO markers** — deliberately scattered through §Improved, §User-visible impact, §Readiness summary, §Known limitations, §Communication, §Validation baseline for v0.5. These cannot be locked until T-V04-006 (qa tests), T-V04-010 (product page), T-V04-011 (release readiness), and T-V04-012 (v0.5 handoff) land.\n\n## Deliberate non-changes\n\n- **`workflow-state.md` is NOT modified** in this PR. Reason: PR #152 (since merged) modified the §Hand-off notes section of the same file. The contributor who picks up substantive T-V04-009 work should flip `release-notes.md: pending` to `in-progress` and add a hand-off note as part of their first edit. (PR #152 has now landed on `main`, so the original conflict-avoidance rationale is no longer active — the contributor is free to update `workflow-state.md` here without merge concern.)\n- **`README.md` §Roadmap row v0.4** is NOT modified. That edit belongs to T-V04-009 substantive work, not the starter (it should flip from \"Planned\" to \"Done\" only when the release ships, per the v0.3 pattern).\n- **`docs/specorator.md`** is NOT touched here.\n\n## Pickup checklist for the next contributor\n\n- [ ] Fill all TODO markers in §Summary, §Improved, §User-visible impact, §Readiness summary, §Known limitations, §Communication, §Validation baseline for v0.5.\n- [ ] Update `workflow-state.md`: flip `release-notes.md` from `pending` to `in-progress`, add a `2026-MM-DD (release-manager): T-V04-009 in progress` hand-off note. (PR #152 has merged — no conflict risk.)\n- [ ] Cross-check the §Changes block against the final list of merged PRs at the time of release.\n- [ ] Update `README.md` §Roadmap row v0.4 from \"Planned\" to \"Done\" with a link to this file (do this only when release ships, per v0.3 pattern).\n- [ ] Update `docs/specorator.md` v0.4 references where applicable.\n- [ ] Run `npm run check:specs` and `npm run verify` on the final state.\n- [ ] Once `status: complete`, T-V04-009 is done and unblocks T-V04-010 (product page positioning).\n\n## Verification\n\n- [x] `npm run verify` — `ok in 15.3s`\n- [x] CI `verify` job green on this PR\n- [ ] Codex review (Drafts don't auto-trigger; comment `@codex review` to request)\n\n## Trace\n\n- Refs: #89 (T-V04-009)\n- Satisfies (partial): REQ-V04-007 (public release documentation), SPEC-V04-006\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/163/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/163/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25083760222,
    "node_id": "REFE_lADOSNUxQM8AAAABBDmIjs8AAAAF1xvOXg",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25083760222",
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
    "commit_id": "8e057e7bf9fdcf57ff9684067f67f7af2dd75325",
    "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/8e057e7bf9fdcf57ff9684067f67f7af2dd75325",
    "created_at": "2026-05-01T21:47:18Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/163",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/163/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/163/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/163/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/163",
      "id": 4365846670,
      "node_id": "PR_kwDOSNUxQM7XfaZW",
      "number": 163,
      "title": "feat(v04): add T-V04-009 release-notes.md starter",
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
      "created_at": "2026-05-01T17:51:54Z",
      "updated_at": "2026-05-01T22:47:04Z",
      "closed_at": "2026-05-01T18:42:15Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/163",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/163",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/163.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/163.patch",
        "merged_at": null
      },
      "body": "> **2026-05-01 update:** PR #164 was opened as an accidental duplicate of this PR (Codex task on `codex/prepare-pull-request-163-for-review` produced a fresh PR with byte-identical content instead of marking this one ready). #164 has been closed; this PR (#163) remains the canonical starter for T-V04-009. To progress: mark this PR ready for review (or comment `@codex review` to trigger a review while it's still Draft).\n\n## Summary\n\nStarter for **T-V04-009 — Update public release documentation** (issue #89).\n\nT-V04-009 is the only remaining v0.4 task whose dependencies are now all closed (T-V04-003 ✔, T-V04-005 ✔ in PR #152, T-V04-008 ✔ in PR #152). This PR drops a populated skeleton of `specs/version-0-4-plan/release-notes.md` so the release-manager can pick up substantive editing without re-discovering scope.\n\n## What's in the starter\n\n- **Frontmatter** — fully populated with `id: RELEASE-V04-001`, `status: draft`, `version: v0.4.0`, inputs (PRD/SPECDOC/TASKS), and dates.\n- **§Summary** — drafted summary frame the release-manager can edit or replace.\n- **§Changes / §New** — pre-populated with the 6 already-shipped tasks (T-V04-001..005, T-V04-007, T-V04-008, T-V04-004 via PR #149) and their PR numbers. Each entry references the relevant `docs/*.md` artifacts.\n- **§Rollback plan, §Observability** — pre-filled, mostly stable (v0.4 ships no runtime).\n- **§Verification steps** — first 5 steps drafted (`npm ci`, `npm test`, `npm run verify`, `npm run quality:metrics`, `npm run doctor`); contributor adds T-V04-011-derived steps.\n- **TODO markers** — deliberately scattered through §Improved, §User-visible impact, §Readiness summary, §Known limitations, §Communication, §Validation baseline for v0.5. These cannot be locked until T-V04-006 (qa tests), T-V04-010 (product page), T-V04-011 (release readiness), and T-V04-012 (v0.5 handoff) land.\n\n## Deliberate non-changes\n\n- **`workflow-state.md` is NOT modified** in this PR. Reason: PR #152 (since merged) modified the §Hand-off notes section of the same file. The contributor who picks up substantive T-V04-009 work should flip `release-notes.md: pending` to `in-progress` and add a hand-off note as part of their first edit. (PR #152 has now landed on `main`, so the original conflict-avoidance rationale is no longer active — the contributor is free to update `workflow-state.md` here without merge concern.)\n- **`README.md` §Roadmap row v0.4** is NOT modified. That edit belongs to T-V04-009 substantive work, not the starter (it should flip from \"Planned\" to \"Done\" only when the release ships, per the v0.3 pattern).\n- **`docs/specorator.md`** is NOT touched here.\n\n## Pickup checklist for the next contributor\n\n- [ ] Fill all TODO markers in §Summary, §Improved, §User-visible impact, §Readiness summary, §Known limitations, §Communication, §Validation baseline for v0.5.\n- [ ] Update `workflow-state.md`: flip `release-notes.md` from `pending` to `in-progress`, add a `2026-MM-DD (release-manager): T-V04-009 in progress` hand-off note. (PR #152 has merged — no conflict risk.)\n- [ ] Cross-check the §Changes block against the final list of merged PRs at the time of release.\n- [ ] Update `README.md` §Roadmap row v0.4 from \"Planned\" to \"Done\" with a link to this file (do this only when release ships, per v0.3 pattern).\n- [ ] Update `docs/specorator.md` v0.4 references where applicable.\n- [ ] Run `npm run check:specs` and `npm run verify` on the final state.\n- [ ] Once `status: complete`, T-V04-009 is done and unblocks T-V04-010 (product page positioning).\n\n## Verification\n\n- [x] `npm run verify` — `ok in 15.3s`\n- [x] CI `verify` job green on this PR\n- [ ] Codex review (Drafts don't auto-trigger; comment `@codex review` to request)\n\n## Trace\n\n- Refs: #89 (T-V04-009)\n- Satisfies (partial): REQ-V04-007 (public release documentation), SPEC-V04-006\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/163/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/163/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25083630493,
    "node_id": "REFE_lADOSNUxQM8AAAABBDmIjs8AAAAF1xnTnQ",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25083630493",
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
    "commit_id": "6b6009197346949d712159e4bf87032a5728282a",
    "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/6b6009197346949d712159e4bf87032a5728282a",
    "created_at": "2026-05-01T21:39:59Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/163",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/163/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/163/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/163/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/163",
      "id": 4365846670,
      "node_id": "PR_kwDOSNUxQM7XfaZW",
      "number": 163,
      "title": "feat(v04): add T-V04-009 release-notes.md starter",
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
      "created_at": "2026-05-01T17:51:54Z",
      "updated_at": "2026-05-01T22:47:04Z",
      "closed_at": "2026-05-01T18:42:15Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/163",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/163",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/163.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/163.patch",
        "merged_at": null
      },
      "body": "> **2026-05-01 update:** PR #164 was opened as an accidental duplicate of this PR (Codex task on `codex/prepare-pull-request-163-for-review` produced a fresh PR with byte-identical content instead of marking this one ready). #164 has been closed; this PR (#163) remains the canonical starter for T-V04-009. To progress: mark this PR ready for review (or comment `@codex review` to trigger a review while it's still Draft).\n\n## Summary\n\nStarter for **T-V04-009 — Update public release documentation** (issue #89).\n\nT-V04-009 is the only remaining v0.4 task whose dependencies are now all closed (T-V04-003 ✔, T-V04-005 ✔ in PR #152, T-V04-008 ✔ in PR #152). This PR drops a populated skeleton of `specs/version-0-4-plan/release-notes.md` so the release-manager can pick up substantive editing without re-discovering scope.\n\n## What's in the starter\n\n- **Frontmatter** — fully populated with `id: RELEASE-V04-001`, `status: draft`, `version: v0.4.0`, inputs (PRD/SPECDOC/TASKS), and dates.\n- **§Summary** — drafted summary frame the release-manager can edit or replace.\n- **§Changes / §New** — pre-populated with the 6 already-shipped tasks (T-V04-001..005, T-V04-007, T-V04-008, T-V04-004 via PR #149) and their PR numbers. Each entry references the relevant `docs/*.md` artifacts.\n- **§Rollback plan, §Observability** — pre-filled, mostly stable (v0.4 ships no runtime).\n- **§Verification steps** — first 5 steps drafted (`npm ci`, `npm test`, `npm run verify`, `npm run quality:metrics`, `npm run doctor`); contributor adds T-V04-011-derived steps.\n- **TODO markers** — deliberately scattered through §Improved, §User-visible impact, §Readiness summary, §Known limitations, §Communication, §Validation baseline for v0.5. These cannot be locked until T-V04-006 (qa tests), T-V04-010 (product page), T-V04-011 (release readiness), and T-V04-012 (v0.5 handoff) land.\n\n## Deliberate non-changes\n\n- **`workflow-state.md` is NOT modified** in this PR. Reason: PR #152 (since merged) modified the §Hand-off notes section of the same file. The contributor who picks up substantive T-V04-009 work should flip `release-notes.md: pending` to `in-progress` and add a hand-off note as part of their first edit. (PR #152 has now landed on `main`, so the original conflict-avoidance rationale is no longer active — the contributor is free to update `workflow-state.md` here without merge concern.)\n- **`README.md` §Roadmap row v0.4** is NOT modified. That edit belongs to T-V04-009 substantive work, not the starter (it should flip from \"Planned\" to \"Done\" only when the release ships, per the v0.3 pattern).\n- **`docs/specorator.md`** is NOT touched here.\n\n## Pickup checklist for the next contributor\n\n- [ ] Fill all TODO markers in §Summary, §Improved, §User-visible impact, §Readiness summary, §Known limitations, §Communication, §Validation baseline for v0.5.\n- [ ] Update `workflow-state.md`: flip `release-notes.md` from `pending` to `in-progress`, add a `2026-MM-DD (release-manager): T-V04-009 in progress` hand-off note. (PR #152 has merged — no conflict risk.)\n- [ ] Cross-check the §Changes block against the final list of merged PRs at the time of release.\n- [ ] Update `README.md` §Roadmap row v0.4 from \"Planned\" to \"Done\" with a link to this file (do this only when release ships, per v0.3 pattern).\n- [ ] Update `docs/specorator.md` v0.4 references where applicable.\n- [ ] Run `npm run check:specs` and `npm run verify` on the final state.\n- [ ] Once `status: complete`, T-V04-009 is done and unblocks T-V04-010 (product page positioning).\n\n## Verification\n\n- [x] `npm run verify` — `ok in 15.3s`\n- [x] CI `verify` job green on this PR\n- [ ] Codex review (Drafts don't auto-trigger; comment `@codex review` to request)\n\n## Trace\n\n- Refs: #89 (T-V04-009)\n- Satisfies (partial): REQ-V04-007 (public release documentation), SPEC-V04-006\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/163/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/163/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25079309432,
    "node_id": "CE_lADOSNUxQM8AAAABBDmIjs8AAAAF1tfkeA",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25079309432",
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
    "created_at": "2026-05-01T18:42:15Z",
    "state_reason": null,
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/163",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/163/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/163/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/163/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/163",
      "id": 4365846670,
      "node_id": "PR_kwDOSNUxQM7XfaZW",
      "number": 163,
      "title": "feat(v04): add T-V04-009 release-notes.md starter",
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
      "created_at": "2026-05-01T17:51:54Z",
      "updated_at": "2026-05-01T22:47:04Z",
      "closed_at": "2026-05-01T18:42:15Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/163",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/163",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/163.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/163.patch",
        "merged_at": null
      },
      "body": "> **2026-05-01 update:** PR #164 was opened as an accidental duplicate of this PR (Codex task on `codex/prepare-pull-request-163-for-review` produced a fresh PR with byte-identical content instead of marking this one ready). #164 has been closed; this PR (#163) remains the canonical starter for T-V04-009. To progress: mark this PR ready for review (or comment `@codex review` to trigger a review while it's still Draft).\n\n## Summary\n\nStarter for **T-V04-009 — Update public release documentation** (issue #89).\n\nT-V04-009 is the only remaining v0.4 task whose dependencies are now all closed (T-V04-003 ✔, T-V04-005 ✔ in PR #152, T-V04-008 ✔ in PR #152). This PR drops a populated skeleton of `specs/version-0-4-plan/release-notes.md` so the release-manager can pick up substantive editing without re-discovering scope.\n\n## What's in the starter\n\n- **Frontmatter** — fully populated with `id: RELEASE-V04-001`, `status: draft`, `version: v0.4.0`, inputs (PRD/SPECDOC/TASKS), and dates.\n- **§Summary** — drafted summary frame the release-manager can edit or replace.\n- **§Changes / §New** — pre-populated with the 6 already-shipped tasks (T-V04-001..005, T-V04-007, T-V04-008, T-V04-004 via PR #149) and their PR numbers. Each entry references the relevant `docs/*.md` artifacts.\n- **§Rollback plan, §Observability** — pre-filled, mostly stable (v0.4 ships no runtime).\n- **§Verification steps** — first 5 steps drafted (`npm ci`, `npm test`, `npm run verify`, `npm run quality:metrics`, `npm run doctor`); contributor adds T-V04-011-derived steps.\n- **TODO markers** — deliberately scattered through §Improved, §User-visible impact, §Readiness summary, §Known limitations, §Communication, §Validation baseline for v0.5. These cannot be locked until T-V04-006 (qa tests), T-V04-010 (product page), T-V04-011 (release readiness), and T-V04-012 (v0.5 handoff) land.\n\n## Deliberate non-changes\n\n- **`workflow-state.md` is NOT modified** in this PR. Reason: PR #152 (since merged) modified the §Hand-off notes section of the same file. The contributor who picks up substantive T-V04-009 work should flip `release-notes.md: pending` to `in-progress` and add a hand-off note as part of their first edit. (PR #152 has now landed on `main`, so the original conflict-avoidance rationale is no longer active — the contributor is free to update `workflow-state.md` here without merge concern.)\n- **`README.md` §Roadmap row v0.4** is NOT modified. That edit belongs to T-V04-009 substantive work, not the starter (it should flip from \"Planned\" to \"Done\" only when the release ships, per the v0.3 pattern).\n- **`docs/specorator.md`** is NOT touched here.\n\n## Pickup checklist for the next contributor\n\n- [ ] Fill all TODO markers in §Summary, §Improved, §User-visible impact, §Readiness summary, §Known limitations, §Communication, §Validation baseline for v0.5.\n- [ ] Update `workflow-state.md`: flip `release-notes.md` from `pending` to `in-progress`, add a `2026-MM-DD (release-manager): T-V04-009 in progress` hand-off note. (PR #152 has merged — no conflict risk.)\n- [ ] Cross-check the §Changes block against the final list of merged PRs at the time of release.\n- [ ] Update `README.md` §Roadmap row v0.4 from \"Planned\" to \"Done\" with a link to this file (do this only when release ships, per v0.3 pattern).\n- [ ] Update `docs/specorator.md` v0.4 references where applicable.\n- [ ] Run `npm run check:specs` and `npm run verify` on the final state.\n- [ ] Once `status: complete`, T-V04-009 is done and unblocks T-V04-010 (product page positioning).\n\n## Verification\n\n- [x] `npm run verify` — `ok in 15.3s`\n- [x] CI `verify` job green on this PR\n- [ ] Codex review (Drafts don't auto-trigger; comment `@codex review` to request)\n\n## Trace\n\n- Refs: #89 (T-V04-009)\n- Satisfies (partial): REQ-V04-007 (public release documentation), SPEC-V04-006\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/163/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/163/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25079244259,
    "node_id": "RFRE_lADOSNUxQM8AAAABBDmIjs8AAAAF1tbl4w",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25079244259",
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
    "event": "ready_for_review",
    "commit_id": null,
    "commit_url": null,
    "created_at": "2026-05-01T18:39:54Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/163",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/163/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/163/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/163/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/163",
      "id": 4365846670,
      "node_id": "PR_kwDOSNUxQM7XfaZW",
      "number": 163,
      "title": "feat(v04): add T-V04-009 release-notes.md starter",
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
      "created_at": "2026-05-01T17:51:54Z",
      "updated_at": "2026-05-01T22:47:04Z",
      "closed_at": "2026-05-01T18:42:15Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/163",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/163",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/163.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/163.patch",
        "merged_at": null
      },
      "body": "> **2026-05-01 update:** PR #164 was opened as an accidental duplicate of this PR (Codex task on `codex/prepare-pull-request-163-for-review` produced a fresh PR with byte-identical content instead of marking this one ready). #164 has been closed; this PR (#163) remains the canonical starter for T-V04-009. To progress: mark this PR ready for review (or comment `@codex review` to trigger a review while it's still Draft).\n\n## Summary\n\nStarter for **T-V04-009 — Update public release documentation** (issue #89).\n\nT-V04-009 is the only remaining v0.4 task whose dependencies are now all closed (T-V04-003 ✔, T-V04-005 ✔ in PR #152, T-V04-008 ✔ in PR #152). This PR drops a populated skeleton of `specs/version-0-4-plan/release-notes.md` so the release-manager can pick up substantive editing without re-discovering scope.\n\n## What's in the starter\n\n- **Frontmatter** — fully populated with `id: RELEASE-V04-001`, `status: draft`, `version: v0.4.0`, inputs (PRD/SPECDOC/TASKS), and dates.\n- **§Summary** — drafted summary frame the release-manager can edit or replace.\n- **§Changes / §New** — pre-populated with the 6 already-shipped tasks (T-V04-001..005, T-V04-007, T-V04-008, T-V04-004 via PR #149) and their PR numbers. Each entry references the relevant `docs/*.md` artifacts.\n- **§Rollback plan, §Observability** — pre-filled, mostly stable (v0.4 ships no runtime).\n- **§Verification steps** — first 5 steps drafted (`npm ci`, `npm test`, `npm run verify`, `npm run quality:metrics`, `npm run doctor`); contributor adds T-V04-011-derived steps.\n- **TODO markers** — deliberately scattered through §Improved, §User-visible impact, §Readiness summary, §Known limitations, §Communication, §Validation baseline for v0.5. These cannot be locked until T-V04-006 (qa tests), T-V04-010 (product page), T-V04-011 (release readiness), and T-V04-012 (v0.5 handoff) land.\n\n## Deliberate non-changes\n\n- **`workflow-state.md` is NOT modified** in this PR. Reason: PR #152 (since merged) modified the §Hand-off notes section of the same file. The contributor who picks up substantive T-V04-009 work should flip `release-notes.md: pending` to `in-progress` and add a hand-off note as part of their first edit. (PR #152 has now landed on `main`, so the original conflict-avoidance rationale is no longer active — the contributor is free to update `workflow-state.md` here without merge concern.)\n- **`README.md` §Roadmap row v0.4** is NOT modified. That edit belongs to T-V04-009 substantive work, not the starter (it should flip from \"Planned\" to \"Done\" only when the release ships, per the v0.3 pattern).\n- **`docs/specorator.md`** is NOT touched here.\n\n## Pickup checklist for the next contributor\n\n- [ ] Fill all TODO markers in §Summary, §Improved, §User-visible impact, §Readiness summary, §Known limitations, §Communication, §Validation baseline for v0.5.\n- [ ] Update `workflow-state.md`: flip `release-notes.md` from `pending` to `in-progress`, add a `2026-MM-DD (release-manager): T-V04-009 in progress` hand-off note. (PR #152 has merged — no conflict risk.)\n- [ ] Cross-check the §Changes block against the final list of merged PRs at the time of release.\n- [ ] Update `README.md` §Roadmap row v0.4 from \"Planned\" to \"Done\" with a link to this file (do this only when release ships, per v0.3 pattern).\n- [ ] Update `docs/specorator.md` v0.4 references where applicable.\n- [ ] Run `npm run check:specs` and `npm run verify` on the final state.\n- [ ] Once `status: complete`, T-V04-009 is done and unblocks T-V04-010 (product page positioning).\n\n## Verification\n\n- [x] `npm run verify` — `ok in 15.3s`\n- [x] CI `verify` job green on this PR\n- [ ] Codex review (Drafts don't auto-trigger; comment `@codex review` to request)\n\n## Trace\n\n- Refs: #89 (T-V04-009)\n- Satisfies (partial): REQ-V04-007 (public release documentation), SPEC-V04-006\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/163/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/163/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  }
]
```

## Reviews

### Review 4212761709

- Author: chatgpt-codex-connector[bot]
- State: COMMENTED
- Commit: a2009abcc10695f1c5d26642c7f326c45bfc258a
- Submitted: 2026-05-01T18:41:08Z
- URL: https://github.com/Luis85/agentic-workflow/pull/163#pullrequestreview-4212761709


### 💡 Codex Review

Here are some automated review suggestions for this pull request.

**Reviewed commit:** `a2009abcc1`
    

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

### Review Comment 3174628484

- Author: chatgpt-codex-connector[bot]
- Path: specs/version-0-4-plan/release-notes.md
- Line: 73
- Commit: a2009abcc10695f1c5d26642c7f326c45bfc258a
- Created: 2026-05-01T18:41:08Z
- Updated: 2026-05-01T18:41:08Z
- URL: https://github.com/Luis85/agentic-workflow/pull/163#discussion_r3174628484

```diff
@@ -0,0 +1,117 @@
+---
+id: RELEASE-V04-001
+title: Version 0.4 release plan — Release notes
+stage: release
+feature: version-0-4-plan
+version: v0.4.0
+status: draft
+owner: release-manager
+inputs:
+  - PRD-V04-001
+  - SPECDOC-V04-001
+  - TASKS-V04-001
+created: 2026-05-01
+updated: 2026-05-01
+---
+
+# Release notes — v0.4 (CI quality gates, metrics, maturity model)
+
+> **Status: starter draft.** This file is a starter created to unblock T-V04-009. Sections marked **TODO** need to be filled by the release-manager once the remaining tasks (T-V04-006 qa tests, T-V04-010 product page, T-V04-011 release readiness, T-V04-012 v0.5 handoff) land. Issue #89 tracks state.
+
+## Summary
+
+TODO — one paragraph for end users / stakeholders. Recommended frame: v0.4 promotes the v0.3 hard-fail validators into a required PR CI quality gate (full `npm run verify` runs on every PR — CI ≡ local), adds a workflow metrics report with stage-aware scoring + trend snapshots + machine-readable JSON for v0.5 release-readiness consumption, and ships a five-level evidence-backed maturity model. Non-breaking; no new lifecycle stage; no constitution change.
+
+## Changes
+
+### New
+
+- **PR CI quality gate** — `.github/workflows/verify.yml` enforces full `npm run verify` on every PR (T-V04-001 / T-V04-002 / T-V04-003, PRs #137 / #138 / #148). Workflow file contract published in `docs/pr-ci-gate.md`.
+- **CI readiness checks** — `scripts/lib/doctor.ts` `workflowReadinessChecks` enforces the verify.yml contract markers: `pull_request:` trigger, `- main` push branch, SHA-pinned `actions/checkout` + `actions/setup-node` (T-V04-004, PR #149).
+- **Workflow metrics report** — stage-aware scoring with optional `--save` / `--compare` trend snapshots; `/quality:status` workflow-native command; agent prompt hooks across orchestration / QA / review / release / retrospective / project / roadmap / portfolio (T-V04-005).
+- **Metrics interpretation guide** — `docs/quality-metrics.md` documents each metric's meaning, supported decisions, misuse warnings, and typical actions; linked from `docs/quality-framework.md`, `scripts/README.md`, and the `quality-metrics` skill (T-V04-007).
+- **Five-level maturity model** — evidence-backed maturity assessment with gaps and next-step guidance, surfaced in both `npm run quality:metrics` rendered output and the JSON output v0.5 release-readiness will consume (T-V04-008).
+
+### Improved
+
+- TODO — fill once T-V04-006 (qa tests) and T-V04-011 (release readiness) verify the cross-cutting impact.
+
+### Fixed
+
+- TODO.
+
+### Deprecated
+
+- None expected.
+
+### Removed
+
+- None expected.
+
+## User-visible impact
+
+- **Who is affected:** TODO — every contributor whose PRs run through GitHub Actions; every operator running `npm run quality:metrics`.
+- **Action required:** TODO — confirm in T-V04-011 whether existing PRs need any change (expected: none, since CI ≡ local).
+- **Breaking changes:** TODO — none expected at the workflow / template level; the PR CI gate is the formalisation of `npm run verify` which contributors already run locally.
+
+## Readiness summary
+
+- Release readiness guide: TODO — decide in T-V04-011 whether to use a separate `release-readiness-guide.md`.
+- Go/no-go verdict: TODO (lands in T-V04-011).
+- Required conditions or approvals: TODO.
+
+## Known limitations
+
+- TODO — surface the false-positive risks documented in `docs/pr-ci-gate.md` §False-positive guidance: cross-feature ID rule (correct enforcement; phrase via PR numbers / file paths / prose) and IDs-in-fenced-code (zero today; future-template risk).
+- TODO — note that the REQ/NFR → TEST forward-coverage check is **deferred** to v0.5 (CLAR-V03-002 carryover; gated on test-plan format lock).
+
+## Verification steps
+
+After pulling v0.4:
+
+1. `npm ci` — installs dependencies with the lockfile.
+2. `npm test` (or `npm run test:scripts`) — runs the script test suite.
```

**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Replace nonexistent `npm test` verification step**

`npm test` currently fails because this repository has no `test` script in `package.json`, so anyone following the release verification checklist verbatim will hit an immediate error before reaching the real gate checks. In this context the step should call the existing script (`npm run test:scripts`) directly to keep the documented release validation path executable.

Useful? React with 👍 / 👎.

## Raw API Payload

<details>
<summary>JSON snapshot</summary>

```json
{
  "type": "pull_request",
  "item": {
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/163",
    "id": 3615336022,
    "node_id": "PR_kwDOSNUxQM7XfaZW",
    "html_url": "https://github.com/Luis85/agentic-workflow/pull/163",
    "diff_url": "https://github.com/Luis85/agentic-workflow/pull/163.diff",
    "patch_url": "https://github.com/Luis85/agentic-workflow/pull/163.patch",
    "issue_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/163",
    "number": 163,
    "state": "closed",
    "locked": false,
    "title": "feat(v04): add T-V04-009 release-notes.md starter",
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
    "body": "> **2026-05-01 update:** PR #164 was opened as an accidental duplicate of this PR (Codex task on `codex/prepare-pull-request-163-for-review` produced a fresh PR with byte-identical content instead of marking this one ready). #164 has been closed; this PR (#163) remains the canonical starter for T-V04-009. To progress: mark this PR ready for review (or comment `@codex review` to trigger a review while it's still Draft).\n\n## Summary\n\nStarter for **T-V04-009 — Update public release documentation** (issue #89).\n\nT-V04-009 is the only remaining v0.4 task whose dependencies are now all closed (T-V04-003 ✔, T-V04-005 ✔ in PR #152, T-V04-008 ✔ in PR #152). This PR drops a populated skeleton of `specs/version-0-4-plan/release-notes.md` so the release-manager can pick up substantive editing without re-discovering scope.\n\n## What's in the starter\n\n- **Frontmatter** — fully populated with `id: RELEASE-V04-001`, `status: draft`, `version: v0.4.0`, inputs (PRD/SPECDOC/TASKS), and dates.\n- **§Summary** — drafted summary frame the release-manager can edit or replace.\n- **§Changes / §New** — pre-populated with the 6 already-shipped tasks (T-V04-001..005, T-V04-007, T-V04-008, T-V04-004 via PR #149) and their PR numbers. Each entry references the relevant `docs/*.md` artifacts.\n- **§Rollback plan, §Observability** — pre-filled, mostly stable (v0.4 ships no runtime).\n- **§Verification steps** — first 5 steps drafted (`npm ci`, `npm test`, `npm run verify`, `npm run quality:metrics`, `npm run doctor`); contributor adds T-V04-011-derived steps.\n- **TODO markers** — deliberately scattered through §Improved, §User-visible impact, §Readiness summary, §Known limitations, §Communication, §Validation baseline for v0.5. These cannot be locked until T-V04-006 (qa tests), T-V04-010 (product page), T-V04-011 (release readiness), and T-V04-012 (v0.5 handoff) land.\n\n## Deliberate non-changes\n\n- **`workflow-state.md` is NOT modified** in this PR. Reason: PR #152 (since merged) modified the §Hand-off notes section of the same file. The contributor who picks up substantive T-V04-009 work should flip `release-notes.md: pending` to `in-progress` and add a hand-off note as part of their first edit. (PR #152 has now landed on `main`, so the original conflict-avoidance rationale is no longer active — the contributor is free to update `workflow-state.md` here without merge concern.)\n- **`README.md` §Roadmap row v0.4** is NOT modified. That edit belongs to T-V04-009 substantive work, not the starter (it should flip from \"Planned\" to \"Done\" only when the release ships, per the v0.3 pattern).\n- **`docs/specorator.md`** is NOT touched here.\n\n## Pickup checklist for the next contributor\n\n- [ ] Fill all TODO markers in §Summary, §Improved, §User-visible impact, §Readiness summary, §Known limitations, §Communication, §Validation baseline for v0.5.\n- [ ] Update `workflow-state.md`: flip `release-notes.md` from `pending` to `in-progress`, add a `2026-MM-DD (release-manager): T-V04-009 in progress` hand-off note. (PR #152 has merged — no conflict risk.)\n- [ ] Cross-check the §Changes block against the final list of merged PRs at the time of release.\n- [ ] Update `README.md` §Roadmap row v0.4 from \"Planned\" to \"Done\" with a link to this file (do this only when release ships, per v0.3 pattern).\n- [ ] Update `docs/specorator.md` v0.4 references where applicable.\n- [ ] Run `npm run check:specs` and `npm run verify` on the final state.\n- [ ] Once `status: complete`, T-V04-009 is done and unblocks T-V04-010 (product page positioning).\n\n## Verification\n\n- [x] `npm run verify` — `ok in 15.3s`\n- [x] CI `verify` job green on this PR\n- [ ] Codex review (Drafts don't auto-trigger; comment `@codex review` to request)\n\n## Trace\n\n- Refs: #89 (T-V04-009)\n- Satisfies (partial): REQ-V04-007 (public release documentation), SPEC-V04-006\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
    "created_at": "2026-05-01T17:51:53Z",
    "updated_at": "2026-05-01T22:47:04Z",
    "closed_at": "2026-05-01T18:42:15Z",
    "merged_at": null,
    "merge_commit_sha": "3dca755ef8f5db39a60d97a1d35e6923cbdae4c4",
    "assignees": [],
    "requested_reviewers": [],
    "requested_teams": [],
    "labels": [],
    "milestone": null,
    "draft": false,
    "commits_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/163/commits",
    "review_comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/163/comments",
    "review_comment_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments{/number}",
    "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/163/comments",
    "statuses_url": "https://api.github.com/repos/Luis85/agentic-workflow/statuses/a2009abcc10695f1c5d26642c7f326c45bfc258a",
    "head": {
      "label": "Luis85:feat/v04-t009-release-docs-starter",
      "ref": "feat/v04-t009-release-docs-starter",
      "sha": "a2009abcc10695f1c5d26642c7f326c45bfc258a",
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
      "sha": "f5bcf2d22990281a4ff255720cf29fadd169bd53",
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
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/163"
      },
      "html": {
        "href": "https://github.com/Luis85/agentic-workflow/pull/163"
      },
      "issue": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/issues/163"
      },
      "comments": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/issues/163/comments"
      },
      "review_comments": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/163/comments"
      },
      "review_comment": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments{/number}"
      },
      "commits": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/163/commits"
      },
      "statuses": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/statuses/a2009abcc10695f1c5d26642c7f326c45bfc258a"
      }
    },
    "author_association": "OWNER",
    "auto_merge": null,
    "assignee": null,
    "active_lock_reason": null,
    "commits": 1,
    "changed_files": 1,
    "additions": 117,
    "deletions": 0
  },
  "comments": [
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/comments/4360996268",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/163#issuecomment-4360996268",
      "issue_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/163",
      "id": 4360996268,
      "node_id": "IC_kwDOSNUxQM8AAAABA--FrA",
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
      "created_at": "2026-05-01T18:42:14Z",
      "updated_at": "2026-05-01T18:42:14Z",
      "body": "Closing — superseded by PR #164 which merged byte-identical content on 2026-05-01 (the original codex/prepare-pull-request-163-for-review duplicate). Substantive T-V04-009 pickup work (filling release-notes.md TODOs + workflow-state.md update) continuing in a fresh PR.",
      "author_association": "OWNER",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/comments/4360996268/reactions",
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
      "id": 25084781290,
      "node_id": "HRDE_lADOSNUxQM8AAAABBDmIjs8AAAAF1yti6g",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25084781290",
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
      "created_at": "2026-05-01T22:47:04Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/163",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/163/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/163/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/163/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/163",
        "id": 4365846670,
        "node_id": "PR_kwDOSNUxQM7XfaZW",
        "number": 163,
        "title": "feat(v04): add T-V04-009 release-notes.md starter",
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
        "created_at": "2026-05-01T17:51:54Z",
        "updated_at": "2026-05-01T22:47:04Z",
        "closed_at": "2026-05-01T18:42:15Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/163",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/163",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/163.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/163.patch",
          "merged_at": null
        },
        "body": "> **2026-05-01 update:** PR #164 was opened as an accidental duplicate of this PR (Codex task on `codex/prepare-pull-request-163-for-review` produced a fresh PR with byte-identical content instead of marking this one ready). #164 has been closed; this PR (#163) remains the canonical starter for T-V04-009. To progress: mark this PR ready for review (or comment `@codex review` to trigger a review while it's still Draft).\n\n## Summary\n\nStarter for **T-V04-009 — Update public release documentation** (issue #89).\n\nT-V04-009 is the only remaining v0.4 task whose dependencies are now all closed (T-V04-003 ✔, T-V04-005 ✔ in PR #152, T-V04-008 ✔ in PR #152). This PR drops a populated skeleton of `specs/version-0-4-plan/release-notes.md` so the release-manager can pick up substantive editing without re-discovering scope.\n\n## What's in the starter\n\n- **Frontmatter** — fully populated with `id: RELEASE-V04-001`, `status: draft`, `version: v0.4.0`, inputs (PRD/SPECDOC/TASKS), and dates.\n- **§Summary** — drafted summary frame the release-manager can edit or replace.\n- **§Changes / §New** — pre-populated with the 6 already-shipped tasks (T-V04-001..005, T-V04-007, T-V04-008, T-V04-004 via PR #149) and their PR numbers. Each entry references the relevant `docs/*.md` artifacts.\n- **§Rollback plan, §Observability** — pre-filled, mostly stable (v0.4 ships no runtime).\n- **§Verification steps** — first 5 steps drafted (`npm ci`, `npm test`, `npm run verify`, `npm run quality:metrics`, `npm run doctor`); contributor adds T-V04-011-derived steps.\n- **TODO markers** — deliberately scattered through §Improved, §User-visible impact, §Readiness summary, §Known limitations, §Communication, §Validation baseline for v0.5. These cannot be locked until T-V04-006 (qa tests), T-V04-010 (product page), T-V04-011 (release readiness), and T-V04-012 (v0.5 handoff) land.\n\n## Deliberate non-changes\n\n- **`workflow-state.md` is NOT modified** in this PR. Reason: PR #152 (since merged) modified the §Hand-off notes section of the same file. The contributor who picks up substantive T-V04-009 work should flip `release-notes.md: pending` to `in-progress` and add a hand-off note as part of their first edit. (PR #152 has now landed on `main`, so the original conflict-avoidance rationale is no longer active — the contributor is free to update `workflow-state.md` here without merge concern.)\n- **`README.md` §Roadmap row v0.4** is NOT modified. That edit belongs to T-V04-009 substantive work, not the starter (it should flip from \"Planned\" to \"Done\" only when the release ships, per the v0.3 pattern).\n- **`docs/specorator.md`** is NOT touched here.\n\n## Pickup checklist for the next contributor\n\n- [ ] Fill all TODO markers in §Summary, §Improved, §User-visible impact, §Readiness summary, §Known limitations, §Communication, §Validation baseline for v0.5.\n- [ ] Update `workflow-state.md`: flip `release-notes.md` from `pending` to `in-progress`, add a `2026-MM-DD (release-manager): T-V04-009 in progress` hand-off note. (PR #152 has merged — no conflict risk.)\n- [ ] Cross-check the §Changes block against the final list of merged PRs at the time of release.\n- [ ] Update `README.md` §Roadmap row v0.4 from \"Planned\" to \"Done\" with a link to this file (do this only when release ships, per v0.3 pattern).\n- [ ] Update `docs/specorator.md` v0.4 references where applicable.\n- [ ] Run `npm run check:specs` and `npm run verify` on the final state.\n- [ ] Once `status: complete`, T-V04-009 is done and unblocks T-V04-010 (product page positioning).\n\n## Verification\n\n- [x] `npm run verify` — `ok in 15.3s`\n- [x] CI `verify` job green on this PR\n- [ ] Codex review (Drafts don't auto-trigger; comment `@codex review` to request)\n\n## Trace\n\n- Refs: #89 (T-V04-009)\n- Satisfies (partial): REQ-V04-007 (public release documentation), SPEC-V04-006\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/163/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/163/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25083760222,
      "node_id": "REFE_lADOSNUxQM8AAAABBDmIjs8AAAAF1xvOXg",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25083760222",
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
      "commit_id": "8e057e7bf9fdcf57ff9684067f67f7af2dd75325",
      "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/8e057e7bf9fdcf57ff9684067f67f7af2dd75325",
      "created_at": "2026-05-01T21:47:18Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/163",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/163/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/163/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/163/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/163",
        "id": 4365846670,
        "node_id": "PR_kwDOSNUxQM7XfaZW",
        "number": 163,
        "title": "feat(v04): add T-V04-009 release-notes.md starter",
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
        "created_at": "2026-05-01T17:51:54Z",
        "updated_at": "2026-05-01T22:47:04Z",
        "closed_at": "2026-05-01T18:42:15Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/163",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/163",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/163.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/163.patch",
          "merged_at": null
        },
        "body": "> **2026-05-01 update:** PR #164 was opened as an accidental duplicate of this PR (Codex task on `codex/prepare-pull-request-163-for-review` produced a fresh PR with byte-identical content instead of marking this one ready). #164 has been closed; this PR (#163) remains the canonical starter for T-V04-009. To progress: mark this PR ready for review (or comment `@codex review` to trigger a review while it's still Draft).\n\n## Summary\n\nStarter for **T-V04-009 — Update public release documentation** (issue #89).\n\nT-V04-009 is the only remaining v0.4 task whose dependencies are now all closed (T-V04-003 ✔, T-V04-005 ✔ in PR #152, T-V04-008 ✔ in PR #152). This PR drops a populated skeleton of `specs/version-0-4-plan/release-notes.md` so the release-manager can pick up substantive editing without re-discovering scope.\n\n## What's in the starter\n\n- **Frontmatter** — fully populated with `id: RELEASE-V04-001`, `status: draft`, `version: v0.4.0`, inputs (PRD/SPECDOC/TASKS), and dates.\n- **§Summary** — drafted summary frame the release-manager can edit or replace.\n- **§Changes / §New** — pre-populated with the 6 already-shipped tasks (T-V04-001..005, T-V04-007, T-V04-008, T-V04-004 via PR #149) and their PR numbers. Each entry references the relevant `docs/*.md` artifacts.\n- **§Rollback plan, §Observability** — pre-filled, mostly stable (v0.4 ships no runtime).\n- **§Verification steps** — first 5 steps drafted (`npm ci`, `npm test`, `npm run verify`, `npm run quality:metrics`, `npm run doctor`); contributor adds T-V04-011-derived steps.\n- **TODO markers** — deliberately scattered through §Improved, §User-visible impact, §Readiness summary, §Known limitations, §Communication, §Validation baseline for v0.5. These cannot be locked until T-V04-006 (qa tests), T-V04-010 (product page), T-V04-011 (release readiness), and T-V04-012 (v0.5 handoff) land.\n\n## Deliberate non-changes\n\n- **`workflow-state.md` is NOT modified** in this PR. Reason: PR #152 (since merged) modified the §Hand-off notes section of the same file. The contributor who picks up substantive T-V04-009 work should flip `release-notes.md: pending` to `in-progress` and add a hand-off note as part of their first edit. (PR #152 has now landed on `main`, so the original conflict-avoidance rationale is no longer active — the contributor is free to update `workflow-state.md` here without merge concern.)\n- **`README.md` §Roadmap row v0.4** is NOT modified. That edit belongs to T-V04-009 substantive work, not the starter (it should flip from \"Planned\" to \"Done\" only when the release ships, per the v0.3 pattern).\n- **`docs/specorator.md`** is NOT touched here.\n\n## Pickup checklist for the next contributor\n\n- [ ] Fill all TODO markers in §Summary, §Improved, §User-visible impact, §Readiness summary, §Known limitations, §Communication, §Validation baseline for v0.5.\n- [ ] Update `workflow-state.md`: flip `release-notes.md` from `pending` to `in-progress`, add a `2026-MM-DD (release-manager): T-V04-009 in progress` hand-off note. (PR #152 has merged — no conflict risk.)\n- [ ] Cross-check the §Changes block against the final list of merged PRs at the time of release.\n- [ ] Update `README.md` §Roadmap row v0.4 from \"Planned\" to \"Done\" with a link to this file (do this only when release ships, per v0.3 pattern).\n- [ ] Update `docs/specorator.md` v0.4 references where applicable.\n- [ ] Run `npm run check:specs` and `npm run verify` on the final state.\n- [ ] Once `status: complete`, T-V04-009 is done and unblocks T-V04-010 (product page positioning).\n\n## Verification\n\n- [x] `npm run verify` — `ok in 15.3s`\n- [x] CI `verify` job green on this PR\n- [ ] Codex review (Drafts don't auto-trigger; comment `@codex review` to request)\n\n## Trace\n\n- Refs: #89 (T-V04-009)\n- Satisfies (partial): REQ-V04-007 (public release documentation), SPEC-V04-006\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/163/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/163/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25083630493,
      "node_id": "REFE_lADOSNUxQM8AAAABBDmIjs8AAAAF1xnTnQ",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25083630493",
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
      "commit_id": "6b6009197346949d712159e4bf87032a5728282a",
      "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/6b6009197346949d712159e4bf87032a5728282a",
      "created_at": "2026-05-01T21:39:59Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/163",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/163/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/163/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/163/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/163",
        "id": 4365846670,
        "node_id": "PR_kwDOSNUxQM7XfaZW",
        "number": 163,
        "title": "feat(v04): add T-V04-009 release-notes.md starter",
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
        "created_at": "2026-05-01T17:51:54Z",
        "updated_at": "2026-05-01T22:47:04Z",
        "closed_at": "2026-05-01T18:42:15Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/163",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/163",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/163.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/163.patch",
          "merged_at": null
        },
        "body": "> **2026-05-01 update:** PR #164 was opened as an accidental duplicate of this PR (Codex task on `codex/prepare-pull-request-163-for-review` produced a fresh PR with byte-identical content instead of marking this one ready). #164 has been closed; this PR (#163) remains the canonical starter for T-V04-009. To progress: mark this PR ready for review (or comment `@codex review` to trigger a review while it's still Draft).\n\n## Summary\n\nStarter for **T-V04-009 — Update public release documentation** (issue #89).\n\nT-V04-009 is the only remaining v0.4 task whose dependencies are now all closed (T-V04-003 ✔, T-V04-005 ✔ in PR #152, T-V04-008 ✔ in PR #152). This PR drops a populated skeleton of `specs/version-0-4-plan/release-notes.md` so the release-manager can pick up substantive editing without re-discovering scope.\n\n## What's in the starter\n\n- **Frontmatter** — fully populated with `id: RELEASE-V04-001`, `status: draft`, `version: v0.4.0`, inputs (PRD/SPECDOC/TASKS), and dates.\n- **§Summary** — drafted summary frame the release-manager can edit or replace.\n- **§Changes / §New** — pre-populated with the 6 already-shipped tasks (T-V04-001..005, T-V04-007, T-V04-008, T-V04-004 via PR #149) and their PR numbers. Each entry references the relevant `docs/*.md` artifacts.\n- **§Rollback plan, §Observability** — pre-filled, mostly stable (v0.4 ships no runtime).\n- **§Verification steps** — first 5 steps drafted (`npm ci`, `npm test`, `npm run verify`, `npm run quality:metrics`, `npm run doctor`); contributor adds T-V04-011-derived steps.\n- **TODO markers** — deliberately scattered through §Improved, §User-visible impact, §Readiness summary, §Known limitations, §Communication, §Validation baseline for v0.5. These cannot be locked until T-V04-006 (qa tests), T-V04-010 (product page), T-V04-011 (release readiness), and T-V04-012 (v0.5 handoff) land.\n\n## Deliberate non-changes\n\n- **`workflow-state.md` is NOT modified** in this PR. Reason: PR #152 (since merged) modified the §Hand-off notes section of the same file. The contributor who picks up substantive T-V04-009 work should flip `release-notes.md: pending` to `in-progress` and add a hand-off note as part of their first edit. (PR #152 has now landed on `main`, so the original conflict-avoidance rationale is no longer active — the contributor is free to update `workflow-state.md` here without merge concern.)\n- **`README.md` §Roadmap row v0.4** is NOT modified. That edit belongs to T-V04-009 substantive work, not the starter (it should flip from \"Planned\" to \"Done\" only when the release ships, per the v0.3 pattern).\n- **`docs/specorator.md`** is NOT touched here.\n\n## Pickup checklist for the next contributor\n\n- [ ] Fill all TODO markers in §Summary, §Improved, §User-visible impact, §Readiness summary, §Known limitations, §Communication, §Validation baseline for v0.5.\n- [ ] Update `workflow-state.md`: flip `release-notes.md` from `pending` to `in-progress`, add a `2026-MM-DD (release-manager): T-V04-009 in progress` hand-off note. (PR #152 has merged — no conflict risk.)\n- [ ] Cross-check the §Changes block against the final list of merged PRs at the time of release.\n- [ ] Update `README.md` §Roadmap row v0.4 from \"Planned\" to \"Done\" with a link to this file (do this only when release ships, per v0.3 pattern).\n- [ ] Update `docs/specorator.md` v0.4 references where applicable.\n- [ ] Run `npm run check:specs` and `npm run verify` on the final state.\n- [ ] Once `status: complete`, T-V04-009 is done and unblocks T-V04-010 (product page positioning).\n\n## Verification\n\n- [x] `npm run verify` — `ok in 15.3s`\n- [x] CI `verify` job green on this PR\n- [ ] Codex review (Drafts don't auto-trigger; comment `@codex review` to request)\n\n## Trace\n\n- Refs: #89 (T-V04-009)\n- Satisfies (partial): REQ-V04-007 (public release documentation), SPEC-V04-006\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/163/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/163/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25079309432,
      "node_id": "CE_lADOSNUxQM8AAAABBDmIjs8AAAAF1tfkeA",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25079309432",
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
      "created_at": "2026-05-01T18:42:15Z",
      "state_reason": null,
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/163",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/163/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/163/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/163/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/163",
        "id": 4365846670,
        "node_id": "PR_kwDOSNUxQM7XfaZW",
        "number": 163,
        "title": "feat(v04): add T-V04-009 release-notes.md starter",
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
        "created_at": "2026-05-01T17:51:54Z",
        "updated_at": "2026-05-01T22:47:04Z",
        "closed_at": "2026-05-01T18:42:15Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/163",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/163",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/163.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/163.patch",
          "merged_at": null
        },
        "body": "> **2026-05-01 update:** PR #164 was opened as an accidental duplicate of this PR (Codex task on `codex/prepare-pull-request-163-for-review` produced a fresh PR with byte-identical content instead of marking this one ready). #164 has been closed; this PR (#163) remains the canonical starter for T-V04-009. To progress: mark this PR ready for review (or comment `@codex review` to trigger a review while it's still Draft).\n\n## Summary\n\nStarter for **T-V04-009 — Update public release documentation** (issue #89).\n\nT-V04-009 is the only remaining v0.4 task whose dependencies are now all closed (T-V04-003 ✔, T-V04-005 ✔ in PR #152, T-V04-008 ✔ in PR #152). This PR drops a populated skeleton of `specs/version-0-4-plan/release-notes.md` so the release-manager can pick up substantive editing without re-discovering scope.\n\n## What's in the starter\n\n- **Frontmatter** — fully populated with `id: RELEASE-V04-001`, `status: draft`, `version: v0.4.0`, inputs (PRD/SPECDOC/TASKS), and dates.\n- **§Summary** — drafted summary frame the release-manager can edit or replace.\n- **§Changes / §New** — pre-populated with the 6 already-shipped tasks (T-V04-001..005, T-V04-007, T-V04-008, T-V04-004 via PR #149) and their PR numbers. Each entry references the relevant `docs/*.md` artifacts.\n- **§Rollback plan, §Observability** — pre-filled, mostly stable (v0.4 ships no runtime).\n- **§Verification steps** — first 5 steps drafted (`npm ci`, `npm test`, `npm run verify`, `npm run quality:metrics`, `npm run doctor`); contributor adds T-V04-011-derived steps.\n- **TODO markers** — deliberately scattered through §Improved, §User-visible impact, §Readiness summary, §Known limitations, §Communication, §Validation baseline for v0.5. These cannot be locked until T-V04-006 (qa tests), T-V04-010 (product page), T-V04-011 (release readiness), and T-V04-012 (v0.5 handoff) land.\n\n## Deliberate non-changes\n\n- **`workflow-state.md` is NOT modified** in this PR. Reason: PR #152 (since merged) modified the §Hand-off notes section of the same file. The contributor who picks up substantive T-V04-009 work should flip `release-notes.md: pending` to `in-progress` and add a hand-off note as part of their first edit. (PR #152 has now landed on `main`, so the original conflict-avoidance rationale is no longer active — the contributor is free to update `workflow-state.md` here without merge concern.)\n- **`README.md` §Roadmap row v0.4** is NOT modified. That edit belongs to T-V04-009 substantive work, not the starter (it should flip from \"Planned\" to \"Done\" only when the release ships, per the v0.3 pattern).\n- **`docs/specorator.md`** is NOT touched here.\n\n## Pickup checklist for the next contributor\n\n- [ ] Fill all TODO markers in §Summary, §Improved, §User-visible impact, §Readiness summary, §Known limitations, §Communication, §Validation baseline for v0.5.\n- [ ] Update `workflow-state.md`: flip `release-notes.md` from `pending` to `in-progress`, add a `2026-MM-DD (release-manager): T-V04-009 in progress` hand-off note. (PR #152 has merged — no conflict risk.)\n- [ ] Cross-check the §Changes block against the final list of merged PRs at the time of release.\n- [ ] Update `README.md` §Roadmap row v0.4 from \"Planned\" to \"Done\" with a link to this file (do this only when release ships, per v0.3 pattern).\n- [ ] Update `docs/specorator.md` v0.4 references where applicable.\n- [ ] Run `npm run check:specs` and `npm run verify` on the final state.\n- [ ] Once `status: complete`, T-V04-009 is done and unblocks T-V04-010 (product page positioning).\n\n## Verification\n\n- [x] `npm run verify` — `ok in 15.3s`\n- [x] CI `verify` job green on this PR\n- [ ] Codex review (Drafts don't auto-trigger; comment `@codex review` to request)\n\n## Trace\n\n- Refs: #89 (T-V04-009)\n- Satisfies (partial): REQ-V04-007 (public release documentation), SPEC-V04-006\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/163/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/163/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25079244259,
      "node_id": "RFRE_lADOSNUxQM8AAAABBDmIjs8AAAAF1tbl4w",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25079244259",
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
      "event": "ready_for_review",
      "commit_id": null,
      "commit_url": null,
      "created_at": "2026-05-01T18:39:54Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/163",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/163/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/163/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/163/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/163",
        "id": 4365846670,
        "node_id": "PR_kwDOSNUxQM7XfaZW",
        "number": 163,
        "title": "feat(v04): add T-V04-009 release-notes.md starter",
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
        "created_at": "2026-05-01T17:51:54Z",
        "updated_at": "2026-05-01T22:47:04Z",
        "closed_at": "2026-05-01T18:42:15Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/163",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/163",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/163.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/163.patch",
          "merged_at": null
        },
        "body": "> **2026-05-01 update:** PR #164 was opened as an accidental duplicate of this PR (Codex task on `codex/prepare-pull-request-163-for-review` produced a fresh PR with byte-identical content instead of marking this one ready). #164 has been closed; this PR (#163) remains the canonical starter for T-V04-009. To progress: mark this PR ready for review (or comment `@codex review` to trigger a review while it's still Draft).\n\n## Summary\n\nStarter for **T-V04-009 — Update public release documentation** (issue #89).\n\nT-V04-009 is the only remaining v0.4 task whose dependencies are now all closed (T-V04-003 ✔, T-V04-005 ✔ in PR #152, T-V04-008 ✔ in PR #152). This PR drops a populated skeleton of `specs/version-0-4-plan/release-notes.md` so the release-manager can pick up substantive editing without re-discovering scope.\n\n## What's in the starter\n\n- **Frontmatter** — fully populated with `id: RELEASE-V04-001`, `status: draft`, `version: v0.4.0`, inputs (PRD/SPECDOC/TASKS), and dates.\n- **§Summary** — drafted summary frame the release-manager can edit or replace.\n- **§Changes / §New** — pre-populated with the 6 already-shipped tasks (T-V04-001..005, T-V04-007, T-V04-008, T-V04-004 via PR #149) and their PR numbers. Each entry references the relevant `docs/*.md` artifacts.\n- **§Rollback plan, §Observability** — pre-filled, mostly stable (v0.4 ships no runtime).\n- **§Verification steps** — first 5 steps drafted (`npm ci`, `npm test`, `npm run verify`, `npm run quality:metrics`, `npm run doctor`); contributor adds T-V04-011-derived steps.\n- **TODO markers** — deliberately scattered through §Improved, §User-visible impact, §Readiness summary, §Known limitations, §Communication, §Validation baseline for v0.5. These cannot be locked until T-V04-006 (qa tests), T-V04-010 (product page), T-V04-011 (release readiness), and T-V04-012 (v0.5 handoff) land.\n\n## Deliberate non-changes\n\n- **`workflow-state.md` is NOT modified** in this PR. Reason: PR #152 (since merged) modified the §Hand-off notes section of the same file. The contributor who picks up substantive T-V04-009 work should flip `release-notes.md: pending` to `in-progress` and add a hand-off note as part of their first edit. (PR #152 has now landed on `main`, so the original conflict-avoidance rationale is no longer active — the contributor is free to update `workflow-state.md` here without merge concern.)\n- **`README.md` §Roadmap row v0.4** is NOT modified. That edit belongs to T-V04-009 substantive work, not the starter (it should flip from \"Planned\" to \"Done\" only when the release ships, per the v0.3 pattern).\n- **`docs/specorator.md`** is NOT touched here.\n\n## Pickup checklist for the next contributor\n\n- [ ] Fill all TODO markers in §Summary, §Improved, §User-visible impact, §Readiness summary, §Known limitations, §Communication, §Validation baseline for v0.5.\n- [ ] Update `workflow-state.md`: flip `release-notes.md` from `pending` to `in-progress`, add a `2026-MM-DD (release-manager): T-V04-009 in progress` hand-off note. (PR #152 has merged — no conflict risk.)\n- [ ] Cross-check the §Changes block against the final list of merged PRs at the time of release.\n- [ ] Update `README.md` §Roadmap row v0.4 from \"Planned\" to \"Done\" with a link to this file (do this only when release ships, per v0.3 pattern).\n- [ ] Update `docs/specorator.md` v0.4 references where applicable.\n- [ ] Run `npm run check:specs` and `npm run verify` on the final state.\n- [ ] Once `status: complete`, T-V04-009 is done and unblocks T-V04-010 (product page positioning).\n\n## Verification\n\n- [x] `npm run verify` — `ok in 15.3s`\n- [x] CI `verify` job green on this PR\n- [ ] Codex review (Drafts don't auto-trigger; comment `@codex review` to request)\n\n## Trace\n\n- Refs: #89 (T-V04-009)\n- Satisfies (partial): REQ-V04-007 (public release documentation), SPEC-V04-006\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/163/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/163/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    }
  ],
  "reviews": [
    {
      "id": 4212761709,
      "node_id": "PRR_kwDOSNUxQM77GaRt",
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
      "body": "\n### 💡 Codex Review\n\nHere are some automated review suggestions for this pull request.\n\n**Reviewed commit:** `a2009abcc1`\n    \n\n<details> <summary>ℹ️ About Codex in GitHub</summary>\n<br/>\n\n[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you\n- Open a pull request for review\n- Mark a draft as ready\n- Comment \"@codex review\".\n\nIf Codex has suggestions, it will comment; otherwise it will react with 👍.\n\n\n\n\nCodex can also answer questions or update the PR. Try commenting \"@codex address that feedback\".\n            \n</details>",
      "state": "COMMENTED",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/163#pullrequestreview-4212761709",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/163",
      "author_association": "NONE",
      "_links": {
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/163#pullrequestreview-4212761709"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/163"
        }
      },
      "submitted_at": "2026-05-01T18:41:08Z",
      "commit_id": "a2009abcc10695f1c5d26642c7f326c45bfc258a"
    }
  ],
  "reviewComments": [
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3174628484",
      "pull_request_review_id": 4212761709,
      "id": 3174628484,
      "node_id": "PRRC_kwDOSNUxQM69OPyE",
      "diff_hunk": "@@ -0,0 +1,117 @@\n+---\n+id: RELEASE-V04-001\n+title: Version 0.4 release plan — Release notes\n+stage: release\n+feature: version-0-4-plan\n+version: v0.4.0\n+status: draft\n+owner: release-manager\n+inputs:\n+  - PRD-V04-001\n+  - SPECDOC-V04-001\n+  - TASKS-V04-001\n+created: 2026-05-01\n+updated: 2026-05-01\n+---\n+\n+# Release notes — v0.4 (CI quality gates, metrics, maturity model)\n+\n+> **Status: starter draft.** This file is a starter created to unblock T-V04-009. Sections marked **TODO** need to be filled by the release-manager once the remaining tasks (T-V04-006 qa tests, T-V04-010 product page, T-V04-011 release readiness, T-V04-012 v0.5 handoff) land. Issue #89 tracks state.\n+\n+## Summary\n+\n+TODO — one paragraph for end users / stakeholders. Recommended frame: v0.4 promotes the v0.3 hard-fail validators into a required PR CI quality gate (full `npm run verify` runs on every PR — CI ≡ local), adds a workflow metrics report with stage-aware scoring + trend snapshots + machine-readable JSON for v0.5 release-readiness consumption, and ships a five-level evidence-backed maturity model. Non-breaking; no new lifecycle stage; no constitution change.\n+\n+## Changes\n+\n+### New\n+\n+- **PR CI quality gate** — `.github/workflows/verify.yml` enforces full `npm run verify` on every PR (T-V04-001 / T-V04-002 / T-V04-003, PRs #137 / #138 / #148). Workflow file contract published in `docs/pr-ci-gate.md`.\n+- **CI readiness checks** — `scripts/lib/doctor.ts` `workflowReadinessChecks` enforces the verify.yml contract markers: `pull_request:` trigger, `- main` push branch, SHA-pinned `actions/checkout` + `actions/setup-node` (T-V04-004, PR #149).\n+- **Workflow metrics report** — stage-aware scoring with optional `--save` / `--compare` trend snapshots; `/quality:status` workflow-native command; agent prompt hooks across orchestration / QA / review / release / retrospective / project / roadmap / portfolio (T-V04-005).\n+- **Metrics interpretation guide** — `docs/quality-metrics.md` documents each metric's meaning, supported decisions, misuse warnings, and typical actions; linked from `docs/quality-framework.md`, `scripts/README.md`, and the `quality-metrics` skill (T-V04-007).\n+- **Five-level maturity model** — evidence-backed maturity assessment with gaps and next-step guidance, surfaced in both `npm run quality:metrics` rendered output and the JSON output v0.5 release-readiness will consume (T-V04-008).\n+\n+### Improved\n+\n+- TODO — fill once T-V04-006 (qa tests) and T-V04-011 (release readiness) verify the cross-cutting impact.\n+\n+### Fixed\n+\n+- TODO.\n+\n+### Deprecated\n+\n+- None expected.\n+\n+### Removed\n+\n+- None expected.\n+\n+## User-visible impact\n+\n+- **Who is affected:** TODO — every contributor whose PRs run through GitHub Actions; every operator running `npm run quality:metrics`.\n+- **Action required:** TODO — confirm in T-V04-011 whether existing PRs need any change (expected: none, since CI ≡ local).\n+- **Breaking changes:** TODO — none expected at the workflow / template level; the PR CI gate is the formalisation of `npm run verify` which contributors already run locally.\n+\n+## Readiness summary\n+\n+- Release readiness guide: TODO — decide in T-V04-011 whether to use a separate `release-readiness-guide.md`.\n+- Go/no-go verdict: TODO (lands in T-V04-011).\n+- Required conditions or approvals: TODO.\n+\n+## Known limitations\n+\n+- TODO — surface the false-positive risks documented in `docs/pr-ci-gate.md` §False-positive guidance: cross-feature ID rule (correct enforcement; phrase via PR numbers / file paths / prose) and IDs-in-fenced-code (zero today; future-template risk).\n+- TODO — note that the REQ/NFR → TEST forward-coverage check is **deferred** to v0.5 (CLAR-V03-002 carryover; gated on test-plan format lock).\n+\n+## Verification steps\n+\n+After pulling v0.4:\n+\n+1. `npm ci` — installs dependencies with the lockfile.\n+2. `npm test` (or `npm run test:scripts`) — runs the script test suite.",
      "path": "specs/version-0-4-plan/release-notes.md",
      "commit_id": "a2009abcc10695f1c5d26642c7f326c45bfc258a",
      "original_commit_id": "a2009abcc10695f1c5d26642c7f326c45bfc258a",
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
      "body": "**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Replace nonexistent `npm test` verification step**\n\n`npm test` currently fails because this repository has no `test` script in `package.json`, so anyone following the release verification checklist verbatim will hit an immediate error before reaching the real gate checks. In this context the step should call the existing script (`npm run test:scripts`) directly to keep the documented release validation path executable.\n\nUseful? React with 👍 / 👎.",
      "created_at": "2026-05-01T18:41:08Z",
      "updated_at": "2026-05-01T18:41:08Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/163#discussion_r3174628484",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/163",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3174628484"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/163#discussion_r3174628484"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/163"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3174628484/reactions",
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
      "line": 73,
      "original_line": 73,
      "side": "RIGHT",
      "author_association": "NONE",
      "original_position": 73,
      "position": 73,
      "subject_type": "line"
    }
  ]
}
```

</details>
