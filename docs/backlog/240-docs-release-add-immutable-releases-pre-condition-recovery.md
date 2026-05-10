---
number: 240
kind: pull-request
type: pull-request
type_locked: false
title: "docs(release): add Immutable Releases pre-condition + recovery rule (#233)"
aliases:
  - "docs(release): add Immutable Releases pre-condition + recovery rule (#233)"
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/240
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-05-02T20:23:57Z
updated_at: 2026-05-02T22:31:30Z
closed_at: 2026-05-02T22:31:28Z
comments_count: 10
events_count: 18
locked: false
feature_slug: null
stage: null
roadmap_status: cancelled
draft: false
merged: true
merged_at: 2026-05-02T22:31:28Z
merge_commit_sha: 8024c0bed3daff7ca6b9fa8004ae3c1ae91d3bd5
base_ref: main
head_ref: docs/release-guide-immutable-precondition
review_count: 9
review_comments_count: 10
commit_count: 11
changed_files: 2
additions: 30
deletions: 1
tags:
  - kind/pull-request
  - type/pull-request
  - status/cancelled
---

# docs(release): add Immutable Releases pre-condition + recovery rule (#233)

Source: https://github.com/Luis85/agentic-workflow/pull/240

## Body

## Summary

Prevention **A** and **D** from #233 punch list. Operator-facing docs only — no code or spec changes.

The v0.5.0 publish dispatch hit GitHub's Immutable Releases setting, the operator deleted the failed Release while debugging, and the \`v0.5.0\` tag was permanently burned. The v0.5.1 recovery release ([#236](https://github.com/Luis85/agentic-workflow/pull/236), shipped today) put the package back on GitHub Packages but forced a tag bump. This PR documents what would have prevented the cascade.

## A — pre-condition

\`docs/release-operator-guide.md\` §1 "Before you start" gains pre-condition 5:

> **Repo Settings → General → Releases → "Immutable releases" is DISABLED.**

with the cause-and-effect explanation (UI-only beta; \`/repos/{owner}/{repo}\` API does not expose the setting today; readiness check cannot probe it until prevention E lands).

\`docs/specorator-product/operations.md\` §"Deployment And Publishing" mirrors the rule for the broader operator runbook.

## D — never delete an immutable Release

\`docs/release-operator-guide.md\` gains:

- **§6 rollback table** — new row for the immutable-asset-upload failure mode. Three recovery options in order: UI drag-drop, accept asset-less Release, supersede.
- **§7.7** — full recovery procedure with the same three options plus what to do after.
- **§10 "Operator-facing GitHub API errors"** — maps the three \`gh\` API 422 errors operators see during publish (\`tag_name was used by an immutable release\`, \`Cannot upload assets to an immutable release\`, \`release already exists\`) to the recovery sections.

## Why no ADR

The rule is "honour the existing ADR-0020 / SPEC-V05-005 contract", not a new architectural decision. ADR-0020 §Errata already records the related code drift (closed today via #239 prevention F).

## Test plan

- [x] \`npm run verify\` green locally (25.1s; check:links validated all internal anchors)
- [ ] Reviewer skims §1 pre-condition 5, §6 rollback table, §7.7, and §10 errors table for accuracy against #233 and the v0.5.0 retrospective

Refs #233 prevention A + D.

🤖 Generated with [Claude Code](https://claude.com/claude-code)

## Comments

### Comment 4364671670

- Author: Luis85
- Created: 2026-05-02T20:36:09Z
- Updated: 2026-05-02T20:36:09Z
- URL: https://github.com/Luis85/agentic-workflow/pull/240#issuecomment-4364671670

@codex review

### Comment 4364684923

- Author: Luis85
- Created: 2026-05-02T20:44:20Z
- Updated: 2026-05-02T20:44:20Z
- URL: https://github.com/Luis85/agentic-workflow/pull/240#issuecomment-4364684923

@codex review

### Comment 4364720262

- Author: Luis85
- Created: 2026-05-02T21:05:33Z
- Updated: 2026-05-02T21:05:33Z
- URL: https://github.com/Luis85/agentic-workflow/pull/240#issuecomment-4364720262

@codex review

### Comment 4364745418

- Author: Luis85
- Created: 2026-05-02T21:20:16Z
- Updated: 2026-05-02T21:20:16Z
- URL: https://github.com/Luis85/agentic-workflow/pull/240#issuecomment-4364745418

Round-4 fix pushed (81f87b3).

**Codex P1** — forward ref to non-existent `promote-draft-if-exists` path: removed the parenthetical at §7.7 line 300 entirely. The guide no longer claims automation that lives in unmerged PR #241. The two documented recoveries (asset-less acceptance, supersede) cover the realistic incident paths. When #241 merges, the promotion narrative can be re-added against the real workflow.

**Codex P2 (round-3 holdovers)** — REST endpoint guidance and `RELEASE_READINESS_IMMUTABLE_REPO` warning are addressed in PR #242 (now also adds `RELEASE_READINESS_IMMUTABLE_PROBE_DENIED` to disambiguate auth-failure from confirmed-on). #240 stays scoped to A+D (pre-condition 5, §6 rollback row, §7.7, §10).

Ready for re-review.

### Comment 4364760148

- Author: Luis85
- Created: 2026-05-02T21:29:14Z
- Updated: 2026-05-02T21:29:14Z
- URL: https://github.com/Luis85/agentic-workflow/pull/240#issuecomment-4364760148

Round-5 fix pushed (9e1074a).

**Codex P2** — `docs/specorator-product/operations.md:34` still claimed the setting was "UI-only beta, not exposed by `/repos/{owner}/{repo}`". Round 4 fixed that wording in the operator guide §1 but I missed this operations-steering bullet. Replaced the parenthetical with the actual REST probe command:

> Verify with `gh api repos/{owner}/{repo}/immutable-releases` before every dispatch — `{"enabled": false, "enforced_by_owner": false}` is the safe state.

The two stale inline comments (line 27 about `RELEASE_READINESS_IMMUTABLE_REPO`, line 300 about `promote-draft-if-exists`) were addressed in earlier rounds (round 3 + round 4 respectively); they keep re-surfacing because the bot re-analyzes the diff without prior-round context. The actual prose at those lines is accurate now.

Ready for re-review.

### Comment 4364771618

- Author: Luis85
- Created: 2026-05-02T21:36:02Z
- Updated: 2026-05-02T21:36:02Z
- URL: https://github.com/Luis85/agentic-workflow/pull/240#issuecomment-4364771618

Round-6 fix pushed (a05d3df).

**Codex P2** — §10 API-error table row still suggested "Try the UI drag-drop" for `Cannot upload assets to an immutable release`, contradicting §7.7's documented fact that GitHub blocks asset modification on a published immutable Release (UI and API alike). Aligned the row with §7.7's two viable paths:

> §7.7. For a published immutable Release, accept an asset-less Release or supersede on `vX.Y.(Z+1)` — GitHub blocks asset modification post-publish, so neither API nor UI upload can recover. **Do not delete the Release.**

The deletion warning stays.

Ready for re-review.

### Comment 4364774941

- Author: Luis85
- Created: 2026-05-02T21:37:48Z
- Updated: 2026-05-02T21:37:48Z
- URL: https://github.com/Luis85/agentic-workflow/pull/240#issuecomment-4364774941

Merged `main` after #241 + #242 landed (d2e8daf). The §5 step list now describes the actual workflow behavior on `main` (no longer forward-referencing) and §10 has both warning rows live. Ready for re-review on the merged tip.

### Comment 4364792010

- Author: Luis85
- Created: 2026-05-02T21:48:01Z
- Updated: 2026-05-02T21:48:01Z
- URL: https://github.com/Luis85/agentic-workflow/pull/240#issuecomment-4364792010

Round-7 fix pushed (4394f5b).

**Codex P2** — `gh api repos/{owner}/{repo}/immutable-releases` returns HTTP 404 when setting has never been enabled, not HTTP 200 with `{enabled: false}`. Updated §1 pre-condition 5 + mirrored bullet in `operations.md` to recognise both safe shapes:

- HTTP 404 (Not Found — never enabled), or
- HTTP 200 with `{"enabled": false, "enforced_by_owner": false}`

HTTP 200 with `enabled: true` or `enforced_by_owner: true` remains hot.

**Follow-up flag** — the merged #242 probe code (`scripts/check-release-readiness.ts` lines 240-260) currently returns `"unknown"` on 404, which means the disabled-via-404 case never confirms as `disabled`. That's not a regression vs prior behavior (the warning still doesn't fire on 404, which is correct), but the state-machine is incomplete. Tracking as a separate follow-up since it lives in already-merged #242 code, not this PR's diff. Happy to open a follow-up issue if helpful.

Ready for re-review.

### Comment 4364809087

- Author: Luis85
- Created: 2026-05-02T21:59:09Z
- Updated: 2026-05-02T21:59:09Z
- URL: https://github.com/Luis85/agentic-workflow/pull/240#issuecomment-4364809087

Round-8 fix pushed (81b6272).

**Codex P2** — per GitHub REST contract, GET /repos/{owner}/{repo}/immutable-releases returns 200 ONLY when enabled and 404 when disabled (no 200-with-`enabled:false` shape). Round 7 had hedged with both. Collapsed to the contract:

- HTTP 404 → disabled (safe)
- HTTP 200 → enabled; JSON `enforced_by_owner` disambiguates repo-level vs org-level toggle

Both §1 pre-condition 5 and `operations.md` mirrored bullet aligned.

Ready for re-review.

### Comment 4364834200

- Author: Luis85
- Created: 2026-05-02T22:13:52Z
- Updated: 2026-05-02T22:13:52Z
- URL: https://github.com/Luis85/agentic-workflow/pull/240#issuecomment-4364834200

Round-9 fixes pushed (214b635).

**Codex P2 (line 290)** — split conflated 422 symptoms. `tag_name was used by an immutable release` is now flagged as a create-time tag-burn (only recovery: ship vX.Y.(Z+1)); `Cannot upload assets to an immutable release` is the upload-time path where both options apply.

**Codex P2 (line 296)** — option (1) now scoped to runs where `publish_package: true` actually ran. Adds the `npm view @luis85/agentic-workflow versions` verification command and explicitly directs runs without a published package to option (2). Default `publish_package: false` no longer leaves operators stranded.

Ready for re-review.

## Issue Events

```json
[
  {
    "id": 25099651009,
    "node_id": "HRDE_lADOSNUxQM8AAAABBHfqP88AAAAF2A5HwQ",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25099651009",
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
    "created_at": "2026-05-02T22:31:30Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/240",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/240/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/240/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/240/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/240",
      "id": 4369934911,
      "node_id": "PR_kwDOSNUxQM7Xr4m1",
      "number": 240,
      "title": "docs(release): add Immutable Releases pre-condition + recovery rule (#233)",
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
      "comments": 10,
      "created_at": "2026-05-02T20:23:57Z",
      "updated_at": "2026-05-02T22:31:30Z",
      "closed_at": "2026-05-02T22:31:28Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/240",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/240",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/240.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/240.patch",
        "merged_at": "2026-05-02T22:31:28Z"
      },
      "body": "## Summary\n\nPrevention **A** and **D** from #233 punch list. Operator-facing docs only — no code or spec changes.\n\nThe v0.5.0 publish dispatch hit GitHub's Immutable Releases setting, the operator deleted the failed Release while debugging, and the \\`v0.5.0\\` tag was permanently burned. The v0.5.1 recovery release ([#236](https://github.com/Luis85/agentic-workflow/pull/236), shipped today) put the package back on GitHub Packages but forced a tag bump. This PR documents what would have prevented the cascade.\n\n## A — pre-condition\n\n\\`docs/release-operator-guide.md\\` §1 \"Before you start\" gains pre-condition 5:\n\n> **Repo Settings → General → Releases → \"Immutable releases\" is DISABLED.**\n\nwith the cause-and-effect explanation (UI-only beta; \\`/repos/{owner}/{repo}\\` API does not expose the setting today; readiness check cannot probe it until prevention E lands).\n\n\\`docs/specorator-product/operations.md\\` §\"Deployment And Publishing\" mirrors the rule for the broader operator runbook.\n\n## D — never delete an immutable Release\n\n\\`docs/release-operator-guide.md\\` gains:\n\n- **§6 rollback table** — new row for the immutable-asset-upload failure mode. Three recovery options in order: UI drag-drop, accept asset-less Release, supersede.\n- **§7.7** — full recovery procedure with the same three options plus what to do after.\n- **§10 \"Operator-facing GitHub API errors\"** — maps the three \\`gh\\` API 422 errors operators see during publish (\\`tag_name was used by an immutable release\\`, \\`Cannot upload assets to an immutable release\\`, \\`release already exists\\`) to the recovery sections.\n\n## Why no ADR\n\nThe rule is \"honour the existing ADR-0020 / SPEC-V05-005 contract\", not a new architectural decision. ADR-0020 §Errata already records the related code drift (closed today via #239 prevention F).\n\n## Test plan\n\n- [x] \\`npm run verify\\` green locally (25.1s; check:links validated all internal anchors)\n- [ ] Reviewer skims §1 pre-condition 5, §6 rollback table, §7.7, and §10 errors table for accuracy against #233 and the v0.5.0 retrospective\n\nRefs #233 prevention A + D.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/240/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/240/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25099650843,
    "node_id": "CE_lADOSNUxQM8AAAABBHfqP88AAAAF2A5HGw",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25099650843",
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
    "created_at": "2026-05-02T22:31:29Z",
    "state_reason": null,
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/240",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/240/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/240/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/240/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/240",
      "id": 4369934911,
      "node_id": "PR_kwDOSNUxQM7Xr4m1",
      "number": 240,
      "title": "docs(release): add Immutable Releases pre-condition + recovery rule (#233)",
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
      "comments": 10,
      "created_at": "2026-05-02T20:23:57Z",
      "updated_at": "2026-05-02T22:31:30Z",
      "closed_at": "2026-05-02T22:31:28Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/240",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/240",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/240.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/240.patch",
        "merged_at": "2026-05-02T22:31:28Z"
      },
      "body": "## Summary\n\nPrevention **A** and **D** from #233 punch list. Operator-facing docs only — no code or spec changes.\n\nThe v0.5.0 publish dispatch hit GitHub's Immutable Releases setting, the operator deleted the failed Release while debugging, and the \\`v0.5.0\\` tag was permanently burned. The v0.5.1 recovery release ([#236](https://github.com/Luis85/agentic-workflow/pull/236), shipped today) put the package back on GitHub Packages but forced a tag bump. This PR documents what would have prevented the cascade.\n\n## A — pre-condition\n\n\\`docs/release-operator-guide.md\\` §1 \"Before you start\" gains pre-condition 5:\n\n> **Repo Settings → General → Releases → \"Immutable releases\" is DISABLED.**\n\nwith the cause-and-effect explanation (UI-only beta; \\`/repos/{owner}/{repo}\\` API does not expose the setting today; readiness check cannot probe it until prevention E lands).\n\n\\`docs/specorator-product/operations.md\\` §\"Deployment And Publishing\" mirrors the rule for the broader operator runbook.\n\n## D — never delete an immutable Release\n\n\\`docs/release-operator-guide.md\\` gains:\n\n- **§6 rollback table** — new row for the immutable-asset-upload failure mode. Three recovery options in order: UI drag-drop, accept asset-less Release, supersede.\n- **§7.7** — full recovery procedure with the same three options plus what to do after.\n- **§10 \"Operator-facing GitHub API errors\"** — maps the three \\`gh\\` API 422 errors operators see during publish (\\`tag_name was used by an immutable release\\`, \\`Cannot upload assets to an immutable release\\`, \\`release already exists\\`) to the recovery sections.\n\n## Why no ADR\n\nThe rule is \"honour the existing ADR-0020 / SPEC-V05-005 contract\", not a new architectural decision. ADR-0020 §Errata already records the related code drift (closed today via #239 prevention F).\n\n## Test plan\n\n- [x] \\`npm run verify\\` green locally (25.1s; check:links validated all internal anchors)\n- [ ] Reviewer skims §1 pre-condition 5, §6 rollback table, §7.7, and §10 errors table for accuracy against #233 and the v0.5.0 retrospective\n\nRefs #233 prevention A + D.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/240/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/240/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25099650829,
    "node_id": "ME_lADOSNUxQM8AAAABBHfqP88AAAAF2A5HDQ",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25099650829",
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
    "commit_id": "8024c0bed3daff7ca6b9fa8004ae3c1ae91d3bd5",
    "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/8024c0bed3daff7ca6b9fa8004ae3c1ae91d3bd5",
    "created_at": "2026-05-02T22:31:28Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/240",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/240/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/240/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/240/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/240",
      "id": 4369934911,
      "node_id": "PR_kwDOSNUxQM7Xr4m1",
      "number": 240,
      "title": "docs(release): add Immutable Releases pre-condition + recovery rule (#233)",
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
      "comments": 10,
      "created_at": "2026-05-02T20:23:57Z",
      "updated_at": "2026-05-02T22:31:30Z",
      "closed_at": "2026-05-02T22:31:28Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/240",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/240",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/240.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/240.patch",
        "merged_at": "2026-05-02T22:31:28Z"
      },
      "body": "## Summary\n\nPrevention **A** and **D** from #233 punch list. Operator-facing docs only — no code or spec changes.\n\nThe v0.5.0 publish dispatch hit GitHub's Immutable Releases setting, the operator deleted the failed Release while debugging, and the \\`v0.5.0\\` tag was permanently burned. The v0.5.1 recovery release ([#236](https://github.com/Luis85/agentic-workflow/pull/236), shipped today) put the package back on GitHub Packages but forced a tag bump. This PR documents what would have prevented the cascade.\n\n## A — pre-condition\n\n\\`docs/release-operator-guide.md\\` §1 \"Before you start\" gains pre-condition 5:\n\n> **Repo Settings → General → Releases → \"Immutable releases\" is DISABLED.**\n\nwith the cause-and-effect explanation (UI-only beta; \\`/repos/{owner}/{repo}\\` API does not expose the setting today; readiness check cannot probe it until prevention E lands).\n\n\\`docs/specorator-product/operations.md\\` §\"Deployment And Publishing\" mirrors the rule for the broader operator runbook.\n\n## D — never delete an immutable Release\n\n\\`docs/release-operator-guide.md\\` gains:\n\n- **§6 rollback table** — new row for the immutable-asset-upload failure mode. Three recovery options in order: UI drag-drop, accept asset-less Release, supersede.\n- **§7.7** — full recovery procedure with the same three options plus what to do after.\n- **§10 \"Operator-facing GitHub API errors\"** — maps the three \\`gh\\` API 422 errors operators see during publish (\\`tag_name was used by an immutable release\\`, \\`Cannot upload assets to an immutable release\\`, \\`release already exists\\`) to the recovery sections.\n\n## Why no ADR\n\nThe rule is \"honour the existing ADR-0020 / SPEC-V05-005 contract\", not a new architectural decision. ADR-0020 §Errata already records the related code drift (closed today via #239 prevention F).\n\n## Test plan\n\n- [x] \\`npm run verify\\` green locally (25.1s; check:links validated all internal anchors)\n- [ ] Reviewer skims §1 pre-condition 5, §6 rollback table, §7.7, and §10 errors table for accuracy against #233 and the v0.5.0 retrospective\n\nRefs #233 prevention A + D.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/240/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/240/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25099433987,
    "node_id": "REFE_lADOSNUxQM8AAAABBHfqP88AAAAF2Ar4Aw",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25099433987",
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
    "commit_id": "214b63565f27ba260c68b0b60f66fb1b5ba04c5e",
    "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/214b63565f27ba260c68b0b60f66fb1b5ba04c5e",
    "created_at": "2026-05-02T22:13:45Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/240",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/240/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/240/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/240/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/240",
      "id": 4369934911,
      "node_id": "PR_kwDOSNUxQM7Xr4m1",
      "number": 240,
      "title": "docs(release): add Immutable Releases pre-condition + recovery rule (#233)",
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
      "comments": 10,
      "created_at": "2026-05-02T20:23:57Z",
      "updated_at": "2026-05-02T22:31:30Z",
      "closed_at": "2026-05-02T22:31:28Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/240",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/240",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/240.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/240.patch",
        "merged_at": "2026-05-02T22:31:28Z"
      },
      "body": "## Summary\n\nPrevention **A** and **D** from #233 punch list. Operator-facing docs only — no code or spec changes.\n\nThe v0.5.0 publish dispatch hit GitHub's Immutable Releases setting, the operator deleted the failed Release while debugging, and the \\`v0.5.0\\` tag was permanently burned. The v0.5.1 recovery release ([#236](https://github.com/Luis85/agentic-workflow/pull/236), shipped today) put the package back on GitHub Packages but forced a tag bump. This PR documents what would have prevented the cascade.\n\n## A — pre-condition\n\n\\`docs/release-operator-guide.md\\` §1 \"Before you start\" gains pre-condition 5:\n\n> **Repo Settings → General → Releases → \"Immutable releases\" is DISABLED.**\n\nwith the cause-and-effect explanation (UI-only beta; \\`/repos/{owner}/{repo}\\` API does not expose the setting today; readiness check cannot probe it until prevention E lands).\n\n\\`docs/specorator-product/operations.md\\` §\"Deployment And Publishing\" mirrors the rule for the broader operator runbook.\n\n## D — never delete an immutable Release\n\n\\`docs/release-operator-guide.md\\` gains:\n\n- **§6 rollback table** — new row for the immutable-asset-upload failure mode. Three recovery options in order: UI drag-drop, accept asset-less Release, supersede.\n- **§7.7** — full recovery procedure with the same three options plus what to do after.\n- **§10 \"Operator-facing GitHub API errors\"** — maps the three \\`gh\\` API 422 errors operators see during publish (\\`tag_name was used by an immutable release\\`, \\`Cannot upload assets to an immutable release\\`, \\`release already exists\\`) to the recovery sections.\n\n## Why no ADR\n\nThe rule is \"honour the existing ADR-0020 / SPEC-V05-005 contract\", not a new architectural decision. ADR-0020 §Errata already records the related code drift (closed today via #239 prevention F).\n\n## Test plan\n\n- [x] \\`npm run verify\\` green locally (25.1s; check:links validated all internal anchors)\n- [ ] Reviewer skims §1 pre-condition 5, §6 rollback table, §7.7, and §10 errors table for accuracy against #233 and the v0.5.0 retrospective\n\nRefs #233 prevention A + D.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/240/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/240/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25099244468,
    "node_id": "REFE_lADOSNUxQM8AAAABBHfqP88AAAAF2AgTtA",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25099244468",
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
    "commit_id": "81b6272e34fd5d9f14df04c3f8cd928bb6ecb037",
    "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/81b6272e34fd5d9f14df04c3f8cd928bb6ecb037",
    "created_at": "2026-05-02T21:59:03Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/240",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/240/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/240/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/240/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/240",
      "id": 4369934911,
      "node_id": "PR_kwDOSNUxQM7Xr4m1",
      "number": 240,
      "title": "docs(release): add Immutable Releases pre-condition + recovery rule (#233)",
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
      "comments": 10,
      "created_at": "2026-05-02T20:23:57Z",
      "updated_at": "2026-05-02T22:31:30Z",
      "closed_at": "2026-05-02T22:31:28Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/240",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/240",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/240.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/240.patch",
        "merged_at": "2026-05-02T22:31:28Z"
      },
      "body": "## Summary\n\nPrevention **A** and **D** from #233 punch list. Operator-facing docs only — no code or spec changes.\n\nThe v0.5.0 publish dispatch hit GitHub's Immutable Releases setting, the operator deleted the failed Release while debugging, and the \\`v0.5.0\\` tag was permanently burned. The v0.5.1 recovery release ([#236](https://github.com/Luis85/agentic-workflow/pull/236), shipped today) put the package back on GitHub Packages but forced a tag bump. This PR documents what would have prevented the cascade.\n\n## A — pre-condition\n\n\\`docs/release-operator-guide.md\\` §1 \"Before you start\" gains pre-condition 5:\n\n> **Repo Settings → General → Releases → \"Immutable releases\" is DISABLED.**\n\nwith the cause-and-effect explanation (UI-only beta; \\`/repos/{owner}/{repo}\\` API does not expose the setting today; readiness check cannot probe it until prevention E lands).\n\n\\`docs/specorator-product/operations.md\\` §\"Deployment And Publishing\" mirrors the rule for the broader operator runbook.\n\n## D — never delete an immutable Release\n\n\\`docs/release-operator-guide.md\\` gains:\n\n- **§6 rollback table** — new row for the immutable-asset-upload failure mode. Three recovery options in order: UI drag-drop, accept asset-less Release, supersede.\n- **§7.7** — full recovery procedure with the same three options plus what to do after.\n- **§10 \"Operator-facing GitHub API errors\"** — maps the three \\`gh\\` API 422 errors operators see during publish (\\`tag_name was used by an immutable release\\`, \\`Cannot upload assets to an immutable release\\`, \\`release already exists\\`) to the recovery sections.\n\n## Why no ADR\n\nThe rule is \"honour the existing ADR-0020 / SPEC-V05-005 contract\", not a new architectural decision. ADR-0020 §Errata already records the related code drift (closed today via #239 prevention F).\n\n## Test plan\n\n- [x] \\`npm run verify\\` green locally (25.1s; check:links validated all internal anchors)\n- [ ] Reviewer skims §1 pre-condition 5, §6 rollback table, §7.7, and §10 errors table for accuracy against #233 and the v0.5.0 retrospective\n\nRefs #233 prevention A + D.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/240/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/240/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25099123135,
    "node_id": "REFE_lADOSNUxQM8AAAABBHfqP88AAAAF2AY5vw",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25099123135",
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
    "commit_id": "4394f5b172662c07dba7e390ed91976b943f8913",
    "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/4394f5b172662c07dba7e390ed91976b943f8913",
    "created_at": "2026-05-02T21:47:49Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/240",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/240/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/240/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/240/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/240",
      "id": 4369934911,
      "node_id": "PR_kwDOSNUxQM7Xr4m1",
      "number": 240,
      "title": "docs(release): add Immutable Releases pre-condition + recovery rule (#233)",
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
      "comments": 10,
      "created_at": "2026-05-02T20:23:57Z",
      "updated_at": "2026-05-02T22:31:30Z",
      "closed_at": "2026-05-02T22:31:28Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/240",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/240",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/240.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/240.patch",
        "merged_at": "2026-05-02T22:31:28Z"
      },
      "body": "## Summary\n\nPrevention **A** and **D** from #233 punch list. Operator-facing docs only — no code or spec changes.\n\nThe v0.5.0 publish dispatch hit GitHub's Immutable Releases setting, the operator deleted the failed Release while debugging, and the \\`v0.5.0\\` tag was permanently burned. The v0.5.1 recovery release ([#236](https://github.com/Luis85/agentic-workflow/pull/236), shipped today) put the package back on GitHub Packages but forced a tag bump. This PR documents what would have prevented the cascade.\n\n## A — pre-condition\n\n\\`docs/release-operator-guide.md\\` §1 \"Before you start\" gains pre-condition 5:\n\n> **Repo Settings → General → Releases → \"Immutable releases\" is DISABLED.**\n\nwith the cause-and-effect explanation (UI-only beta; \\`/repos/{owner}/{repo}\\` API does not expose the setting today; readiness check cannot probe it until prevention E lands).\n\n\\`docs/specorator-product/operations.md\\` §\"Deployment And Publishing\" mirrors the rule for the broader operator runbook.\n\n## D — never delete an immutable Release\n\n\\`docs/release-operator-guide.md\\` gains:\n\n- **§6 rollback table** — new row for the immutable-asset-upload failure mode. Three recovery options in order: UI drag-drop, accept asset-less Release, supersede.\n- **§7.7** — full recovery procedure with the same three options plus what to do after.\n- **§10 \"Operator-facing GitHub API errors\"** — maps the three \\`gh\\` API 422 errors operators see during publish (\\`tag_name was used by an immutable release\\`, \\`Cannot upload assets to an immutable release\\`, \\`release already exists\\`) to the recovery sections.\n\n## Why no ADR\n\nThe rule is \"honour the existing ADR-0020 / SPEC-V05-005 contract\", not a new architectural decision. ADR-0020 §Errata already records the related code drift (closed today via #239 prevention F).\n\n## Test plan\n\n- [x] \\`npm run verify\\` green locally (25.1s; check:links validated all internal anchors)\n- [ ] Reviewer skims §1 pre-condition 5, §6 rollback table, §7.7, and §10 errors table for accuracy against #233 and the v0.5.0 retrospective\n\nRefs #233 prevention A + D.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/240/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/240/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25098988541,
    "node_id": "REFE_lADOSNUxQM8AAAABBHfqP88AAAAF2AQr_Q",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25098988541",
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
    "commit_id": "a05d3dfbe4a0f21b8943d1895709893d86453ae8",
    "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/a05d3dfbe4a0f21b8943d1895709893d86453ae8",
    "created_at": "2026-05-02T21:35:55Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/240",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/240/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/240/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/240/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/240",
      "id": 4369934911,
      "node_id": "PR_kwDOSNUxQM7Xr4m1",
      "number": 240,
      "title": "docs(release): add Immutable Releases pre-condition + recovery rule (#233)",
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
      "comments": 10,
      "created_at": "2026-05-02T20:23:57Z",
      "updated_at": "2026-05-02T22:31:30Z",
      "closed_at": "2026-05-02T22:31:28Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/240",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/240",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/240.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/240.patch",
        "merged_at": "2026-05-02T22:31:28Z"
      },
      "body": "## Summary\n\nPrevention **A** and **D** from #233 punch list. Operator-facing docs only — no code or spec changes.\n\nThe v0.5.0 publish dispatch hit GitHub's Immutable Releases setting, the operator deleted the failed Release while debugging, and the \\`v0.5.0\\` tag was permanently burned. The v0.5.1 recovery release ([#236](https://github.com/Luis85/agentic-workflow/pull/236), shipped today) put the package back on GitHub Packages but forced a tag bump. This PR documents what would have prevented the cascade.\n\n## A — pre-condition\n\n\\`docs/release-operator-guide.md\\` §1 \"Before you start\" gains pre-condition 5:\n\n> **Repo Settings → General → Releases → \"Immutable releases\" is DISABLED.**\n\nwith the cause-and-effect explanation (UI-only beta; \\`/repos/{owner}/{repo}\\` API does not expose the setting today; readiness check cannot probe it until prevention E lands).\n\n\\`docs/specorator-product/operations.md\\` §\"Deployment And Publishing\" mirrors the rule for the broader operator runbook.\n\n## D — never delete an immutable Release\n\n\\`docs/release-operator-guide.md\\` gains:\n\n- **§6 rollback table** — new row for the immutable-asset-upload failure mode. Three recovery options in order: UI drag-drop, accept asset-less Release, supersede.\n- **§7.7** — full recovery procedure with the same three options plus what to do after.\n- **§10 \"Operator-facing GitHub API errors\"** — maps the three \\`gh\\` API 422 errors operators see during publish (\\`tag_name was used by an immutable release\\`, \\`Cannot upload assets to an immutable release\\`, \\`release already exists\\`) to the recovery sections.\n\n## Why no ADR\n\nThe rule is \"honour the existing ADR-0020 / SPEC-V05-005 contract\", not a new architectural decision. ADR-0020 §Errata already records the related code drift (closed today via #239 prevention F).\n\n## Test plan\n\n- [x] \\`npm run verify\\` green locally (25.1s; check:links validated all internal anchors)\n- [ ] Reviewer skims §1 pre-condition 5, §6 rollback table, §7.7, and §10 errors table for accuracy against #233 and the v0.5.0 retrospective\n\nRefs #233 prevention A + D.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/240/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/240/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25098914700,
    "node_id": "REFE_lADOSNUxQM8AAAABBHfqP88AAAAF2AMLjA",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25098914700",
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
    "commit_id": "9e1074a023ae1bd160f30cd20663b4c2c8a017d6",
    "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/9e1074a023ae1bd160f30cd20663b4c2c8a017d6",
    "created_at": "2026-05-02T21:29:05Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/240",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/240/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/240/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/240/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/240",
      "id": 4369934911,
      "node_id": "PR_kwDOSNUxQM7Xr4m1",
      "number": 240,
      "title": "docs(release): add Immutable Releases pre-condition + recovery rule (#233)",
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
      "comments": 10,
      "created_at": "2026-05-02T20:23:57Z",
      "updated_at": "2026-05-02T22:31:30Z",
      "closed_at": "2026-05-02T22:31:28Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/240",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/240",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/240.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/240.patch",
        "merged_at": "2026-05-02T22:31:28Z"
      },
      "body": "## Summary\n\nPrevention **A** and **D** from #233 punch list. Operator-facing docs only — no code or spec changes.\n\nThe v0.5.0 publish dispatch hit GitHub's Immutable Releases setting, the operator deleted the failed Release while debugging, and the \\`v0.5.0\\` tag was permanently burned. The v0.5.1 recovery release ([#236](https://github.com/Luis85/agentic-workflow/pull/236), shipped today) put the package back on GitHub Packages but forced a tag bump. This PR documents what would have prevented the cascade.\n\n## A — pre-condition\n\n\\`docs/release-operator-guide.md\\` §1 \"Before you start\" gains pre-condition 5:\n\n> **Repo Settings → General → Releases → \"Immutable releases\" is DISABLED.**\n\nwith the cause-and-effect explanation (UI-only beta; \\`/repos/{owner}/{repo}\\` API does not expose the setting today; readiness check cannot probe it until prevention E lands).\n\n\\`docs/specorator-product/operations.md\\` §\"Deployment And Publishing\" mirrors the rule for the broader operator runbook.\n\n## D — never delete an immutable Release\n\n\\`docs/release-operator-guide.md\\` gains:\n\n- **§6 rollback table** — new row for the immutable-asset-upload failure mode. Three recovery options in order: UI drag-drop, accept asset-less Release, supersede.\n- **§7.7** — full recovery procedure with the same three options plus what to do after.\n- **§10 \"Operator-facing GitHub API errors\"** — maps the three \\`gh\\` API 422 errors operators see during publish (\\`tag_name was used by an immutable release\\`, \\`Cannot upload assets to an immutable release\\`, \\`release already exists\\`) to the recovery sections.\n\n## Why no ADR\n\nThe rule is \"honour the existing ADR-0020 / SPEC-V05-005 contract\", not a new architectural decision. ADR-0020 §Errata already records the related code drift (closed today via #239 prevention F).\n\n## Test plan\n\n- [x] \\`npm run verify\\` green locally (25.1s; check:links validated all internal anchors)\n- [ ] Reviewer skims §1 pre-condition 5, §6 rollback table, §7.7, and §10 errors table for accuracy against #233 and the v0.5.0 retrospective\n\nRefs #233 prevention A + D.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/240/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/240/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25098819277,
    "node_id": "REFE_lADOSNUxQM8AAAABBHfqP88AAAAF2AGWzQ",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25098819277",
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
    "commit_id": "81f87b31d46cbab5b48f6cf0d95eedd899c17ddf",
    "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/81f87b31d46cbab5b48f6cf0d95eedd899c17ddf",
    "created_at": "2026-05-02T21:20:07Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/240",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/240/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/240/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/240/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/240",
      "id": 4369934911,
      "node_id": "PR_kwDOSNUxQM7Xr4m1",
      "number": 240,
      "title": "docs(release): add Immutable Releases pre-condition + recovery rule (#233)",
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
      "comments": 10,
      "created_at": "2026-05-02T20:23:57Z",
      "updated_at": "2026-05-02T22:31:30Z",
      "closed_at": "2026-05-02T22:31:28Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/240",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/240",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/240.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/240.patch",
        "merged_at": "2026-05-02T22:31:28Z"
      },
      "body": "## Summary\n\nPrevention **A** and **D** from #233 punch list. Operator-facing docs only — no code or spec changes.\n\nThe v0.5.0 publish dispatch hit GitHub's Immutable Releases setting, the operator deleted the failed Release while debugging, and the \\`v0.5.0\\` tag was permanently burned. The v0.5.1 recovery release ([#236](https://github.com/Luis85/agentic-workflow/pull/236), shipped today) put the package back on GitHub Packages but forced a tag bump. This PR documents what would have prevented the cascade.\n\n## A — pre-condition\n\n\\`docs/release-operator-guide.md\\` §1 \"Before you start\" gains pre-condition 5:\n\n> **Repo Settings → General → Releases → \"Immutable releases\" is DISABLED.**\n\nwith the cause-and-effect explanation (UI-only beta; \\`/repos/{owner}/{repo}\\` API does not expose the setting today; readiness check cannot probe it until prevention E lands).\n\n\\`docs/specorator-product/operations.md\\` §\"Deployment And Publishing\" mirrors the rule for the broader operator runbook.\n\n## D — never delete an immutable Release\n\n\\`docs/release-operator-guide.md\\` gains:\n\n- **§6 rollback table** — new row for the immutable-asset-upload failure mode. Three recovery options in order: UI drag-drop, accept asset-less Release, supersede.\n- **§7.7** — full recovery procedure with the same three options plus what to do after.\n- **§10 \"Operator-facing GitHub API errors\"** — maps the three \\`gh\\` API 422 errors operators see during publish (\\`tag_name was used by an immutable release\\`, \\`Cannot upload assets to an immutable release\\`, \\`release already exists\\`) to the recovery sections.\n\n## Why no ADR\n\nThe rule is \"honour the existing ADR-0020 / SPEC-V05-005 contract\", not a new architectural decision. ADR-0020 §Errata already records the related code drift (closed today via #239 prevention F).\n\n## Test plan\n\n- [x] \\`npm run verify\\` green locally (25.1s; check:links validated all internal anchors)\n- [ ] Reviewer skims §1 pre-condition 5, §6 rollback table, §7.7, and §10 errors table for accuracy against #233 and the v0.5.0 retrospective\n\nRefs #233 prevention A + D.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/240/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/240/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25098670453,
    "node_id": "SE_lADOSNUxQM8AAAABBHfqP88AAAAF1_9RdQ",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25098670453",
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
    "created_at": "2026-05-02T21:05:34Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/240",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/240/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/240/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/240/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/240",
      "id": 4369934911,
      "node_id": "PR_kwDOSNUxQM7Xr4m1",
      "number": 240,
      "title": "docs(release): add Immutable Releases pre-condition + recovery rule (#233)",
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
      "comments": 10,
      "created_at": "2026-05-02T20:23:57Z",
      "updated_at": "2026-05-02T22:31:30Z",
      "closed_at": "2026-05-02T22:31:28Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/240",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/240",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/240.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/240.patch",
        "merged_at": "2026-05-02T22:31:28Z"
      },
      "body": "## Summary\n\nPrevention **A** and **D** from #233 punch list. Operator-facing docs only — no code or spec changes.\n\nThe v0.5.0 publish dispatch hit GitHub's Immutable Releases setting, the operator deleted the failed Release while debugging, and the \\`v0.5.0\\` tag was permanently burned. The v0.5.1 recovery release ([#236](https://github.com/Luis85/agentic-workflow/pull/236), shipped today) put the package back on GitHub Packages but forced a tag bump. This PR documents what would have prevented the cascade.\n\n## A — pre-condition\n\n\\`docs/release-operator-guide.md\\` §1 \"Before you start\" gains pre-condition 5:\n\n> **Repo Settings → General → Releases → \"Immutable releases\" is DISABLED.**\n\nwith the cause-and-effect explanation (UI-only beta; \\`/repos/{owner}/{repo}\\` API does not expose the setting today; readiness check cannot probe it until prevention E lands).\n\n\\`docs/specorator-product/operations.md\\` §\"Deployment And Publishing\" mirrors the rule for the broader operator runbook.\n\n## D — never delete an immutable Release\n\n\\`docs/release-operator-guide.md\\` gains:\n\n- **§6 rollback table** — new row for the immutable-asset-upload failure mode. Three recovery options in order: UI drag-drop, accept asset-less Release, supersede.\n- **§7.7** — full recovery procedure with the same three options plus what to do after.\n- **§10 \"Operator-facing GitHub API errors\"** — maps the three \\`gh\\` API 422 errors operators see during publish (\\`tag_name was used by an immutable release\\`, \\`Cannot upload assets to an immutable release\\`, \\`release already exists\\`) to the recovery sections.\n\n## Why no ADR\n\nThe rule is \"honour the existing ADR-0020 / SPEC-V05-005 contract\", not a new architectural decision. ADR-0020 §Errata already records the related code drift (closed today via #239 prevention F).\n\n## Test plan\n\n- [x] \\`npm run verify\\` green locally (25.1s; check:links validated all internal anchors)\n- [ ] Reviewer skims §1 pre-condition 5, §6 rollback table, §7.7, and §10 errors table for accuracy against #233 and the v0.5.0 retrospective\n\nRefs #233 prevention A + D.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/240/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/240/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25098670446,
    "node_id": "MEE_lADOSNUxQM8AAAABBHfqP88AAAAF1_9Rbg",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25098670446",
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
    "created_at": "2026-05-02T21:05:34Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/240",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/240/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/240/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/240/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/240",
      "id": 4369934911,
      "node_id": "PR_kwDOSNUxQM7Xr4m1",
      "number": 240,
      "title": "docs(release): add Immutable Releases pre-condition + recovery rule (#233)",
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
      "comments": 10,
      "created_at": "2026-05-02T20:23:57Z",
      "updated_at": "2026-05-02T22:31:30Z",
      "closed_at": "2026-05-02T22:31:28Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/240",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/240",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/240.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/240.patch",
        "merged_at": "2026-05-02T22:31:28Z"
      },
      "body": "## Summary\n\nPrevention **A** and **D** from #233 punch list. Operator-facing docs only — no code or spec changes.\n\nThe v0.5.0 publish dispatch hit GitHub's Immutable Releases setting, the operator deleted the failed Release while debugging, and the \\`v0.5.0\\` tag was permanently burned. The v0.5.1 recovery release ([#236](https://github.com/Luis85/agentic-workflow/pull/236), shipped today) put the package back on GitHub Packages but forced a tag bump. This PR documents what would have prevented the cascade.\n\n## A — pre-condition\n\n\\`docs/release-operator-guide.md\\` §1 \"Before you start\" gains pre-condition 5:\n\n> **Repo Settings → General → Releases → \"Immutable releases\" is DISABLED.**\n\nwith the cause-and-effect explanation (UI-only beta; \\`/repos/{owner}/{repo}\\` API does not expose the setting today; readiness check cannot probe it until prevention E lands).\n\n\\`docs/specorator-product/operations.md\\` §\"Deployment And Publishing\" mirrors the rule for the broader operator runbook.\n\n## D — never delete an immutable Release\n\n\\`docs/release-operator-guide.md\\` gains:\n\n- **§6 rollback table** — new row for the immutable-asset-upload failure mode. Three recovery options in order: UI drag-drop, accept asset-less Release, supersede.\n- **§7.7** — full recovery procedure with the same three options plus what to do after.\n- **§10 \"Operator-facing GitHub API errors\"** — maps the three \\`gh\\` API 422 errors operators see during publish (\\`tag_name was used by an immutable release\\`, \\`Cannot upload assets to an immutable release\\`, \\`release already exists\\`) to the recovery sections.\n\n## Why no ADR\n\nThe rule is \"honour the existing ADR-0020 / SPEC-V05-005 contract\", not a new architectural decision. ADR-0020 §Errata already records the related code drift (closed today via #239 prevention F).\n\n## Test plan\n\n- [x] \\`npm run verify\\` green locally (25.1s; check:links validated all internal anchors)\n- [ ] Reviewer skims §1 pre-condition 5, §6 rollback table, §7.7, and §10 errors table for accuracy against #233 and the v0.5.0 retrospective\n\nRefs #233 prevention A + D.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/240/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/240/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25098669631,
    "node_id": "REFE_lADOSNUxQM8AAAABBHfqP88AAAAF1_9OPw",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25098669631",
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
    "commit_id": "365de92e09d9e94c1ea0e008d9ff5bd8bb037e67",
    "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/365de92e09d9e94c1ea0e008d9ff5bd8bb037e67",
    "created_at": "2026-05-02T21:05:29Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/240",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/240/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/240/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/240/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/240",
      "id": 4369934911,
      "node_id": "PR_kwDOSNUxQM7Xr4m1",
      "number": 240,
      "title": "docs(release): add Immutable Releases pre-condition + recovery rule (#233)",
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
      "comments": 10,
      "created_at": "2026-05-02T20:23:57Z",
      "updated_at": "2026-05-02T22:31:30Z",
      "closed_at": "2026-05-02T22:31:28Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/240",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/240",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/240.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/240.patch",
        "merged_at": "2026-05-02T22:31:28Z"
      },
      "body": "## Summary\n\nPrevention **A** and **D** from #233 punch list. Operator-facing docs only — no code or spec changes.\n\nThe v0.5.0 publish dispatch hit GitHub's Immutable Releases setting, the operator deleted the failed Release while debugging, and the \\`v0.5.0\\` tag was permanently burned. The v0.5.1 recovery release ([#236](https://github.com/Luis85/agentic-workflow/pull/236), shipped today) put the package back on GitHub Packages but forced a tag bump. This PR documents what would have prevented the cascade.\n\n## A — pre-condition\n\n\\`docs/release-operator-guide.md\\` §1 \"Before you start\" gains pre-condition 5:\n\n> **Repo Settings → General → Releases → \"Immutable releases\" is DISABLED.**\n\nwith the cause-and-effect explanation (UI-only beta; \\`/repos/{owner}/{repo}\\` API does not expose the setting today; readiness check cannot probe it until prevention E lands).\n\n\\`docs/specorator-product/operations.md\\` §\"Deployment And Publishing\" mirrors the rule for the broader operator runbook.\n\n## D — never delete an immutable Release\n\n\\`docs/release-operator-guide.md\\` gains:\n\n- **§6 rollback table** — new row for the immutable-asset-upload failure mode. Three recovery options in order: UI drag-drop, accept asset-less Release, supersede.\n- **§7.7** — full recovery procedure with the same three options plus what to do after.\n- **§10 \"Operator-facing GitHub API errors\"** — maps the three \\`gh\\` API 422 errors operators see during publish (\\`tag_name was used by an immutable release\\`, \\`Cannot upload assets to an immutable release\\`, \\`release already exists\\`) to the recovery sections.\n\n## Why no ADR\n\nThe rule is \"honour the existing ADR-0020 / SPEC-V05-005 contract\", not a new architectural decision. ADR-0020 §Errata already records the related code drift (closed today via #239 prevention F).\n\n## Test plan\n\n- [x] \\`npm run verify\\` green locally (25.1s; check:links validated all internal anchors)\n- [ ] Reviewer skims §1 pre-condition 5, §6 rollback table, §7.7, and §10 errors table for accuracy against #233 and the v0.5.0 retrospective\n\nRefs #233 prevention A + D.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/240/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/240/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25098466701,
    "node_id": "SE_lADOSNUxQM8AAAABBHfqP88AAAAF1_w1jQ",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25098466701",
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
    "created_at": "2026-05-02T20:44:21Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/240",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/240/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/240/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/240/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/240",
      "id": 4369934911,
      "node_id": "PR_kwDOSNUxQM7Xr4m1",
      "number": 240,
      "title": "docs(release): add Immutable Releases pre-condition + recovery rule (#233)",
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
      "comments": 10,
      "created_at": "2026-05-02T20:23:57Z",
      "updated_at": "2026-05-02T22:31:30Z",
      "closed_at": "2026-05-02T22:31:28Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/240",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/240",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/240.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/240.patch",
        "merged_at": "2026-05-02T22:31:28Z"
      },
      "body": "## Summary\n\nPrevention **A** and **D** from #233 punch list. Operator-facing docs only — no code or spec changes.\n\nThe v0.5.0 publish dispatch hit GitHub's Immutable Releases setting, the operator deleted the failed Release while debugging, and the \\`v0.5.0\\` tag was permanently burned. The v0.5.1 recovery release ([#236](https://github.com/Luis85/agentic-workflow/pull/236), shipped today) put the package back on GitHub Packages but forced a tag bump. This PR documents what would have prevented the cascade.\n\n## A — pre-condition\n\n\\`docs/release-operator-guide.md\\` §1 \"Before you start\" gains pre-condition 5:\n\n> **Repo Settings → General → Releases → \"Immutable releases\" is DISABLED.**\n\nwith the cause-and-effect explanation (UI-only beta; \\`/repos/{owner}/{repo}\\` API does not expose the setting today; readiness check cannot probe it until prevention E lands).\n\n\\`docs/specorator-product/operations.md\\` §\"Deployment And Publishing\" mirrors the rule for the broader operator runbook.\n\n## D — never delete an immutable Release\n\n\\`docs/release-operator-guide.md\\` gains:\n\n- **§6 rollback table** — new row for the immutable-asset-upload failure mode. Three recovery options in order: UI drag-drop, accept asset-less Release, supersede.\n- **§7.7** — full recovery procedure with the same three options plus what to do after.\n- **§10 \"Operator-facing GitHub API errors\"** — maps the three \\`gh\\` API 422 errors operators see during publish (\\`tag_name was used by an immutable release\\`, \\`Cannot upload assets to an immutable release\\`, \\`release already exists\\`) to the recovery sections.\n\n## Why no ADR\n\nThe rule is \"honour the existing ADR-0020 / SPEC-V05-005 contract\", not a new architectural decision. ADR-0020 §Errata already records the related code drift (closed today via #239 prevention F).\n\n## Test plan\n\n- [x] \\`npm run verify\\` green locally (25.1s; check:links validated all internal anchors)\n- [ ] Reviewer skims §1 pre-condition 5, §6 rollback table, §7.7, and §10 errors table for accuracy against #233 and the v0.5.0 retrospective\n\nRefs #233 prevention A + D.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/240/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/240/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25098466693,
    "node_id": "MEE_lADOSNUxQM8AAAABBHfqP88AAAAF1_w1hQ",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25098466693",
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
    "created_at": "2026-05-02T20:44:21Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/240",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/240/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/240/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/240/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/240",
      "id": 4369934911,
      "node_id": "PR_kwDOSNUxQM7Xr4m1",
      "number": 240,
      "title": "docs(release): add Immutable Releases pre-condition + recovery rule (#233)",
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
      "comments": 10,
      "created_at": "2026-05-02T20:23:57Z",
      "updated_at": "2026-05-02T22:31:30Z",
      "closed_at": "2026-05-02T22:31:28Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/240",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/240",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/240.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/240.patch",
        "merged_at": "2026-05-02T22:31:28Z"
      },
      "body": "## Summary\n\nPrevention **A** and **D** from #233 punch list. Operator-facing docs only — no code or spec changes.\n\nThe v0.5.0 publish dispatch hit GitHub's Immutable Releases setting, the operator deleted the failed Release while debugging, and the \\`v0.5.0\\` tag was permanently burned. The v0.5.1 recovery release ([#236](https://github.com/Luis85/agentic-workflow/pull/236), shipped today) put the package back on GitHub Packages but forced a tag bump. This PR documents what would have prevented the cascade.\n\n## A — pre-condition\n\n\\`docs/release-operator-guide.md\\` §1 \"Before you start\" gains pre-condition 5:\n\n> **Repo Settings → General → Releases → \"Immutable releases\" is DISABLED.**\n\nwith the cause-and-effect explanation (UI-only beta; \\`/repos/{owner}/{repo}\\` API does not expose the setting today; readiness check cannot probe it until prevention E lands).\n\n\\`docs/specorator-product/operations.md\\` §\"Deployment And Publishing\" mirrors the rule for the broader operator runbook.\n\n## D — never delete an immutable Release\n\n\\`docs/release-operator-guide.md\\` gains:\n\n- **§6 rollback table** — new row for the immutable-asset-upload failure mode. Three recovery options in order: UI drag-drop, accept asset-less Release, supersede.\n- **§7.7** — full recovery procedure with the same three options plus what to do after.\n- **§10 \"Operator-facing GitHub API errors\"** — maps the three \\`gh\\` API 422 errors operators see during publish (\\`tag_name was used by an immutable release\\`, \\`Cannot upload assets to an immutable release\\`, \\`release already exists\\`) to the recovery sections.\n\n## Why no ADR\n\nThe rule is \"honour the existing ADR-0020 / SPEC-V05-005 contract\", not a new architectural decision. ADR-0020 §Errata already records the related code drift (closed today via #239 prevention F).\n\n## Test plan\n\n- [x] \\`npm run verify\\` green locally (25.1s; check:links validated all internal anchors)\n- [ ] Reviewer skims §1 pre-condition 5, §6 rollback table, §7.7, and §10 errors table for accuracy against #233 and the v0.5.0 retrospective\n\nRefs #233 prevention A + D.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/240/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/240/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25098451330,
    "node_id": "REFE_lADOSNUxQM8AAAABBHfqP88AAAAF1_v5gg",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25098451330",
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
    "commit_id": "314f5604573f051e0ac9fa3973f5d8450358060b",
    "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/314f5604573f051e0ac9fa3973f5d8450358060b",
    "created_at": "2026-05-02T20:42:47Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/240",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/240/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/240/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/240/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/240",
      "id": 4369934911,
      "node_id": "PR_kwDOSNUxQM7Xr4m1",
      "number": 240,
      "title": "docs(release): add Immutable Releases pre-condition + recovery rule (#233)",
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
      "comments": 10,
      "created_at": "2026-05-02T20:23:57Z",
      "updated_at": "2026-05-02T22:31:30Z",
      "closed_at": "2026-05-02T22:31:28Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/240",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/240",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/240.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/240.patch",
        "merged_at": "2026-05-02T22:31:28Z"
      },
      "body": "## Summary\n\nPrevention **A** and **D** from #233 punch list. Operator-facing docs only — no code or spec changes.\n\nThe v0.5.0 publish dispatch hit GitHub's Immutable Releases setting, the operator deleted the failed Release while debugging, and the \\`v0.5.0\\` tag was permanently burned. The v0.5.1 recovery release ([#236](https://github.com/Luis85/agentic-workflow/pull/236), shipped today) put the package back on GitHub Packages but forced a tag bump. This PR documents what would have prevented the cascade.\n\n## A — pre-condition\n\n\\`docs/release-operator-guide.md\\` §1 \"Before you start\" gains pre-condition 5:\n\n> **Repo Settings → General → Releases → \"Immutable releases\" is DISABLED.**\n\nwith the cause-and-effect explanation (UI-only beta; \\`/repos/{owner}/{repo}\\` API does not expose the setting today; readiness check cannot probe it until prevention E lands).\n\n\\`docs/specorator-product/operations.md\\` §\"Deployment And Publishing\" mirrors the rule for the broader operator runbook.\n\n## D — never delete an immutable Release\n\n\\`docs/release-operator-guide.md\\` gains:\n\n- **§6 rollback table** — new row for the immutable-asset-upload failure mode. Three recovery options in order: UI drag-drop, accept asset-less Release, supersede.\n- **§7.7** — full recovery procedure with the same three options plus what to do after.\n- **§10 \"Operator-facing GitHub API errors\"** — maps the three \\`gh\\` API 422 errors operators see during publish (\\`tag_name was used by an immutable release\\`, \\`Cannot upload assets to an immutable release\\`, \\`release already exists\\`) to the recovery sections.\n\n## Why no ADR\n\nThe rule is \"honour the existing ADR-0020 / SPEC-V05-005 contract\", not a new architectural decision. ADR-0020 §Errata already records the related code drift (closed today via #239 prevention F).\n\n## Test plan\n\n- [x] \\`npm run verify\\` green locally (25.1s; check:links validated all internal anchors)\n- [ ] Reviewer skims §1 pre-condition 5, §6 rollback table, §7.7, and §10 errors table for accuracy against #233 and the v0.5.0 retrospective\n\nRefs #233 prevention A + D.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/240/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/240/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25098388475,
    "node_id": "SE_lADOSNUxQM8AAAABBHfqP88AAAAF1_sD-w",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25098388475",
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
    "created_at": "2026-05-02T20:36:11Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/240",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/240/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/240/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/240/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/240",
      "id": 4369934911,
      "node_id": "PR_kwDOSNUxQM7Xr4m1",
      "number": 240,
      "title": "docs(release): add Immutable Releases pre-condition + recovery rule (#233)",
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
      "comments": 10,
      "created_at": "2026-05-02T20:23:57Z",
      "updated_at": "2026-05-02T22:31:30Z",
      "closed_at": "2026-05-02T22:31:28Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/240",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/240",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/240.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/240.patch",
        "merged_at": "2026-05-02T22:31:28Z"
      },
      "body": "## Summary\n\nPrevention **A** and **D** from #233 punch list. Operator-facing docs only — no code or spec changes.\n\nThe v0.5.0 publish dispatch hit GitHub's Immutable Releases setting, the operator deleted the failed Release while debugging, and the \\`v0.5.0\\` tag was permanently burned. The v0.5.1 recovery release ([#236](https://github.com/Luis85/agentic-workflow/pull/236), shipped today) put the package back on GitHub Packages but forced a tag bump. This PR documents what would have prevented the cascade.\n\n## A — pre-condition\n\n\\`docs/release-operator-guide.md\\` §1 \"Before you start\" gains pre-condition 5:\n\n> **Repo Settings → General → Releases → \"Immutable releases\" is DISABLED.**\n\nwith the cause-and-effect explanation (UI-only beta; \\`/repos/{owner}/{repo}\\` API does not expose the setting today; readiness check cannot probe it until prevention E lands).\n\n\\`docs/specorator-product/operations.md\\` §\"Deployment And Publishing\" mirrors the rule for the broader operator runbook.\n\n## D — never delete an immutable Release\n\n\\`docs/release-operator-guide.md\\` gains:\n\n- **§6 rollback table** — new row for the immutable-asset-upload failure mode. Three recovery options in order: UI drag-drop, accept asset-less Release, supersede.\n- **§7.7** — full recovery procedure with the same three options plus what to do after.\n- **§10 \"Operator-facing GitHub API errors\"** — maps the three \\`gh\\` API 422 errors operators see during publish (\\`tag_name was used by an immutable release\\`, \\`Cannot upload assets to an immutable release\\`, \\`release already exists\\`) to the recovery sections.\n\n## Why no ADR\n\nThe rule is \"honour the existing ADR-0020 / SPEC-V05-005 contract\", not a new architectural decision. ADR-0020 §Errata already records the related code drift (closed today via #239 prevention F).\n\n## Test plan\n\n- [x] \\`npm run verify\\` green locally (25.1s; check:links validated all internal anchors)\n- [ ] Reviewer skims §1 pre-condition 5, §6 rollback table, §7.7, and §10 errors table for accuracy against #233 and the v0.5.0 retrospective\n\nRefs #233 prevention A + D.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/240/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/240/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25098388459,
    "node_id": "MEE_lADOSNUxQM8AAAABBHfqP88AAAAF1_sD6w",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25098388459",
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
    "created_at": "2026-05-02T20:36:11Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/240",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/240/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/240/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/240/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/240",
      "id": 4369934911,
      "node_id": "PR_kwDOSNUxQM7Xr4m1",
      "number": 240,
      "title": "docs(release): add Immutable Releases pre-condition + recovery rule (#233)",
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
      "comments": 10,
      "created_at": "2026-05-02T20:23:57Z",
      "updated_at": "2026-05-02T22:31:30Z",
      "closed_at": "2026-05-02T22:31:28Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/240",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/240",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/240.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/240.patch",
        "merged_at": "2026-05-02T22:31:28Z"
      },
      "body": "## Summary\n\nPrevention **A** and **D** from #233 punch list. Operator-facing docs only — no code or spec changes.\n\nThe v0.5.0 publish dispatch hit GitHub's Immutable Releases setting, the operator deleted the failed Release while debugging, and the \\`v0.5.0\\` tag was permanently burned. The v0.5.1 recovery release ([#236](https://github.com/Luis85/agentic-workflow/pull/236), shipped today) put the package back on GitHub Packages but forced a tag bump. This PR documents what would have prevented the cascade.\n\n## A — pre-condition\n\n\\`docs/release-operator-guide.md\\` §1 \"Before you start\" gains pre-condition 5:\n\n> **Repo Settings → General → Releases → \"Immutable releases\" is DISABLED.**\n\nwith the cause-and-effect explanation (UI-only beta; \\`/repos/{owner}/{repo}\\` API does not expose the setting today; readiness check cannot probe it until prevention E lands).\n\n\\`docs/specorator-product/operations.md\\` §\"Deployment And Publishing\" mirrors the rule for the broader operator runbook.\n\n## D — never delete an immutable Release\n\n\\`docs/release-operator-guide.md\\` gains:\n\n- **§6 rollback table** — new row for the immutable-asset-upload failure mode. Three recovery options in order: UI drag-drop, accept asset-less Release, supersede.\n- **§7.7** — full recovery procedure with the same three options plus what to do after.\n- **§10 \"Operator-facing GitHub API errors\"** — maps the three \\`gh\\` API 422 errors operators see during publish (\\`tag_name was used by an immutable release\\`, \\`Cannot upload assets to an immutable release\\`, \\`release already exists\\`) to the recovery sections.\n\n## Why no ADR\n\nThe rule is \"honour the existing ADR-0020 / SPEC-V05-005 contract\", not a new architectural decision. ADR-0020 §Errata already records the related code drift (closed today via #239 prevention F).\n\n## Test plan\n\n- [x] \\`npm run verify\\` green locally (25.1s; check:links validated all internal anchors)\n- [ ] Reviewer skims §1 pre-condition 5, §6 rollback table, §7.7, and §10 errors table for accuracy against #233 and the v0.5.0 retrospective\n\nRefs #233 prevention A + D.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/240/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/240/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25098387392,
    "node_id": "REFE_lADOSNUxQM8AAAABBHfqP88AAAAF1_r_wA",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25098387392",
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
    "commit_id": "998fa80d4700bee9c5602df78840712992145d6d",
    "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/998fa80d4700bee9c5602df78840712992145d6d",
    "created_at": "2026-05-02T20:36:06Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/240",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/240/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/240/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/240/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/240",
      "id": 4369934911,
      "node_id": "PR_kwDOSNUxQM7Xr4m1",
      "number": 240,
      "title": "docs(release): add Immutable Releases pre-condition + recovery rule (#233)",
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
      "comments": 10,
      "created_at": "2026-05-02T20:23:57Z",
      "updated_at": "2026-05-02T22:31:30Z",
      "closed_at": "2026-05-02T22:31:28Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/240",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/240",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/240.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/240.patch",
        "merged_at": "2026-05-02T22:31:28Z"
      },
      "body": "## Summary\n\nPrevention **A** and **D** from #233 punch list. Operator-facing docs only — no code or spec changes.\n\nThe v0.5.0 publish dispatch hit GitHub's Immutable Releases setting, the operator deleted the failed Release while debugging, and the \\`v0.5.0\\` tag was permanently burned. The v0.5.1 recovery release ([#236](https://github.com/Luis85/agentic-workflow/pull/236), shipped today) put the package back on GitHub Packages but forced a tag bump. This PR documents what would have prevented the cascade.\n\n## A — pre-condition\n\n\\`docs/release-operator-guide.md\\` §1 \"Before you start\" gains pre-condition 5:\n\n> **Repo Settings → General → Releases → \"Immutable releases\" is DISABLED.**\n\nwith the cause-and-effect explanation (UI-only beta; \\`/repos/{owner}/{repo}\\` API does not expose the setting today; readiness check cannot probe it until prevention E lands).\n\n\\`docs/specorator-product/operations.md\\` §\"Deployment And Publishing\" mirrors the rule for the broader operator runbook.\n\n## D — never delete an immutable Release\n\n\\`docs/release-operator-guide.md\\` gains:\n\n- **§6 rollback table** — new row for the immutable-asset-upload failure mode. Three recovery options in order: UI drag-drop, accept asset-less Release, supersede.\n- **§7.7** — full recovery procedure with the same three options plus what to do after.\n- **§10 \"Operator-facing GitHub API errors\"** — maps the three \\`gh\\` API 422 errors operators see during publish (\\`tag_name was used by an immutable release\\`, \\`Cannot upload assets to an immutable release\\`, \\`release already exists\\`) to the recovery sections.\n\n## Why no ADR\n\nThe rule is \"honour the existing ADR-0020 / SPEC-V05-005 contract\", not a new architectural decision. ADR-0020 §Errata already records the related code drift (closed today via #239 prevention F).\n\n## Test plan\n\n- [x] \\`npm run verify\\` green locally (25.1s; check:links validated all internal anchors)\n- [ ] Reviewer skims §1 pre-condition 5, §6 rollback table, §7.7, and §10 errors table for accuracy against #233 and the v0.5.0 retrospective\n\nRefs #233 prevention A + D.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/240/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/240/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  }
]
```

## Reviews

### Review 4215473491

- Author: chatgpt-codex-connector[bot]
- State: COMMENTED
- Commit: 77fce39907d63a3c2bc61b24ea26ecd627c5a69c
- Submitted: 2026-05-02T20:26:20Z
- URL: https://github.com/Luis85/agentic-workflow/pull/240#pullrequestreview-4215473491


### 💡 Codex Review

Here are some automated review suggestions for this pull request.

**Reviewed commit:** `77fce39907`
    

<details> <summary>ℹ️ About Codex in GitHub</summary>
<br/>

[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you
- Open a pull request for review
- Mark a draft as ready
- Comment "@codex review".

If Codex has suggestions, it will comment; otherwise it will react with 👍.




Codex can also answer questions or update the PR. Try commenting "@codex address that feedback".
            
</details>

### Review 4215488931

- Author: chatgpt-codex-connector[bot]
- State: COMMENTED
- Commit: 998fa80d4700bee9c5602df78840712992145d6d
- Submitted: 2026-05-02T20:38:21Z
- URL: https://github.com/Luis85/agentic-workflow/pull/240#pullrequestreview-4215488931


### 💡 Codex Review

Here are some automated review suggestions for this pull request.

**Reviewed commit:** `998fa80d47`
    

<details> <summary>ℹ️ About Codex in GitHub</summary>
<br/>

[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you
- Open a pull request for review
- Mark a draft as ready
- Comment "@codex review".

If Codex has suggestions, it will comment; otherwise it will react with 👍.




Codex can also answer questions or update the PR. Try commenting "@codex address that feedback".
            
</details>

### Review 4215496148

- Author: chatgpt-codex-connector[bot]
- State: COMMENTED
- Commit: 314f5604573f051e0ac9fa3973f5d8450358060b
- Submitted: 2026-05-02T20:47:21Z
- URL: https://github.com/Luis85/agentic-workflow/pull/240#pullrequestreview-4215496148


### 💡 Codex Review

Here are some automated review suggestions for this pull request.

**Reviewed commit:** `314f560457`
    

<details> <summary>ℹ️ About Codex in GitHub</summary>
<br/>

[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you
- Open a pull request for review
- Mark a draft as ready
- Comment "@codex review".

If Codex has suggestions, it will comment; otherwise it will react with 👍.




Codex can also answer questions or update the PR. Try commenting "@codex address that feedback".
            
</details>

### Review 4215514681

- Author: chatgpt-codex-connector[bot]
- State: COMMENTED
- Commit: 365de92e09d9e94c1ea0e008d9ff5bd8bb037e67
- Submitted: 2026-05-02T21:08:39Z
- URL: https://github.com/Luis85/agentic-workflow/pull/240#pullrequestreview-4215514681


### 💡 Codex Review

Here are some automated review suggestions for this pull request.

**Reviewed commit:** `365de92e09`
    

<details> <summary>ℹ️ About Codex in GitHub</summary>
<br/>

[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you
- Open a pull request for review
- Mark a draft as ready
- Comment "@codex review".

If Codex has suggestions, it will comment; otherwise it will react with 👍.




Codex can also answer questions or update the PR. Try commenting "@codex address that feedback".
            
</details>

### Review 4215526129

- Author: chatgpt-codex-connector[bot]
- State: COMMENTED
- Commit: 81f87b31d46cbab5b48f6cf0d95eedd899c17ddf
- Submitted: 2026-05-02T21:22:11Z
- URL: https://github.com/Luis85/agentic-workflow/pull/240#pullrequestreview-4215526129


### 💡 Codex Review

Here are some automated review suggestions for this pull request.

**Reviewed commit:** `81f87b31d4`
    

<details> <summary>ℹ️ About Codex in GitHub</summary>
<br/>

[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you
- Open a pull request for review
- Mark a draft as ready
- Comment "@codex review".

If Codex has suggestions, it will comment; otherwise it will react with 👍.




Codex can also answer questions or update the PR. Try commenting "@codex address that feedback".
            
</details>

### Review 4215534401

- Author: chatgpt-codex-connector[bot]
- State: COMMENTED
- Commit: 9e1074a023ae1bd160f30cd20663b4c2c8a017d6
- Submitted: 2026-05-02T21:33:08Z
- URL: https://github.com/Luis85/agentic-workflow/pull/240#pullrequestreview-4215534401


### 💡 Codex Review

Here are some automated review suggestions for this pull request.

**Reviewed commit:** `9e1074a023`
    

<details> <summary>ℹ️ About Codex in GitHub</summary>
<br/>

[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you
- Open a pull request for review
- Mark a draft as ready
- Comment "@codex review".

If Codex has suggestions, it will comment; otherwise it will react with 👍.




Codex can also answer questions or update the PR. Try commenting "@codex address that feedback".
            
</details>

### Review 4215550245

- Author: chatgpt-codex-connector[bot]
- State: COMMENTED
- Commit: d2e8daf0d8c61dbe8add3dc4d61e1c2aa79b659e
- Submitted: 2026-05-02T21:40:47Z
- URL: https://github.com/Luis85/agentic-workflow/pull/240#pullrequestreview-4215550245


### 💡 Codex Review

Here are some automated review suggestions for this pull request.

**Reviewed commit:** `d2e8daf0d8`
    

<details> <summary>ℹ️ About Codex in GitHub</summary>
<br/>

[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you
- Open a pull request for review
- Mark a draft as ready
- Comment "@codex review".

If Codex has suggestions, it will comment; otherwise it will react with 👍.




Codex can also answer questions or update the PR. Try commenting "@codex address that feedback".
            
</details>

### Review 4215559689

- Author: chatgpt-codex-connector[bot]
- State: COMMENTED
- Commit: 4394f5b172662c07dba7e390ed91976b943f8913
- Submitted: 2026-05-02T21:51:13Z
- URL: https://github.com/Luis85/agentic-workflow/pull/240#pullrequestreview-4215559689


### 💡 Codex Review

Here are some automated review suggestions for this pull request.

**Reviewed commit:** `4394f5b172`
    

<details> <summary>ℹ️ About Codex in GitHub</summary>
<br/>

[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you
- Open a pull request for review
- Mark a draft as ready
- Comment "@codex review".

If Codex has suggestions, it will comment; otherwise it will react with 👍.




Codex can also answer questions or update the PR. Try commenting "@codex address that feedback".
            
</details>

### Review 4215569647

- Author: chatgpt-codex-connector[bot]
- State: COMMENTED
- Commit: 81b6272e34fd5d9f14df04c3f8cd928bb6ecb037
- Submitted: 2026-05-02T22:02:38Z
- URL: https://github.com/Luis85/agentic-workflow/pull/240#pullrequestreview-4215569647


### 💡 Codex Review

Here are some automated review suggestions for this pull request.

**Reviewed commit:** `81b6272e34`
    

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

### Review Comment 3177176138

- Author: chatgpt-codex-connector[bot]
- Path: docs/release-operator-guide.md
- Line: 297
- Commit: 77fce39907d63a3c2bc61b24ea26ecd627c5a69c
- Created: 2026-05-02T20:26:20Z
- Updated: 2026-05-02T20:26:20Z
- URL: https://github.com/Luis85/agentic-workflow/pull/240#discussion_r3177176138

```diff
@@ -284,6 +286,20 @@ If a Layer 1 quality signal is genuinely not available (e.g. v0.4 maturity evide
 
 A waiver with no recorded justification is a release defect.
 
+### 7.7 Asset upload refused on an immutable Release
+
+Symptom: `gh release create` succeeded but `gh release upload` (or the workflow's "Attach release asset" step) fails with `Cannot upload assets to an immutable release` or HTTP 422 `tag_name was used by an immutable release`. Cause: Repo Setting → "Immutable releases" was on at dispatch time and §1 pre-condition 5 was not honoured.
+
+**Do not delete the Release.** Deleting an immutable Release permanently burns the tag — see §6 rollback table for why and what that costs.
+
+Recovery options, in order of preference:
+
+1. **Attach the asset via the GitHub UI.** Navigate to the Release page, drag the candidate tarball (the byte-equivalent output of `npm run build:release-archive` followed by `npm pack ./.release-staging`, see §7.1 step 2 for the recipe) onto the Release. The UI sometimes bypasses the API's immutability check. If it succeeds, the Release is complete and the dispatch counts as recovered.
```

**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Remove impossible UI-upload recovery for immutable releases**

This recovery step is documented as the first-choice fix, but for a **published** immutable release GitHub explicitly blocks asset changes, so UI drag-drop cannot succeed in that state. GitHub’s immutable-release contract says release assets cannot be modified/deleted after publication, and the `gh release create` docs note assets must be attached while the release is still a draft. In an incident where asset upload failed due to immutability, sending operators to try UI upload first creates a dead-end and delays the only viable recoveries (asset-less acceptance or superseding tag).

Useful? React with 👍 / 👎.

### Review Comment 3177193057

- Author: chatgpt-codex-connector[bot]
- Path: docs/release-operator-guide.md
- Line: 29
- Commit: 998fa80d4700bee9c5602df78840712992145d6d
- Created: 2026-05-02T20:38:21Z
- Updated: 2026-05-02T20:38:21Z
- URL: https://github.com/Luis85/agentic-workflow/pull/240#discussion_r3177193057

```diff
@@ -24,8 +24,9 @@ You should already have:
 2. The canonical tag `vX.Y.Z` cut on `main` after the merge (never on the release branch). The workflow uses `gh release create … --verify-tag` and refuses to fall back to auto-tagging.
 3. Green v0.4 quality signals available to the readiness check, surfaced through the `RELEASE_*` repository variables (or an explicit operator waiver via `RELEASE_QUALITY_WAIVER`). See `scripts/lib/release-readiness.ts` (`QualitySignals`) for the contract.
 4. A GitHub Packages publish credential available to the workflow as `GITHUB_TOKEN` with `packages: write` already declared at the workflow level ([NFR-V05-001](../specs/version-0-5-plan/requirements.md)).
+5. **Repo Settings → General → Releases → "Immutable releases" is DISABLED.** When the setting is on, GitHub auto-flags every new Release immutable. If asset upload then fails — or the operator deletes the Release — the tag is **permanently burned**: the GitHub API returns HTTP 422 `tag_name was used by an immutable release` to every later attempt to host a Release on that tag, including a fresh draft. The v0.5.0 publish dispatch hit exactly this and forced the v0.5.1 recovery release ([#233](https://github.com/Luis85/agentic-workflow/issues/233); incident timeline in `specs/version-0-5-plan/retrospective.md` §Incident).
 
-If any of these is missing, **stop**. The readiness check will fail closed (preferred), but the operator should not paper over a missing precondition by retrying.
+If any of items 1–4 is missing, **stop**. The readiness check will fail closed (preferred). Item 5 is *not* enforced by the readiness check today — the GitHub `/repos/{owner}/{repo}` API does not surface the Immutable Releases setting (UI-only beta) — so the operator owns this pre-condition. Verify it by hand before every dispatch until prevention E from #233 lands a probe via the most-recent-Release `immutable` flag.
```

**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Update immutable-release probe guidance to use REST endpoint**

This new guidance says the readiness check cannot probe immutable-release status because it is “UI-only” and not exposed by `/repos/{owner}/{repo}`, but GitHub now documents repository-level REST endpoints for this (`GET /repos/{owner}/{repo}/immutable-releases`, plus enable/disable). Treating the setting as unprobeable keeps a critical safety gate manual-only and leaves operators with inaccurate runbook instructions for preventing tag burn incidents.

Useful? React with 👍 / 👎.

### Review Comment 3177202805

- Author: chatgpt-codex-connector[bot]
- Path: docs/release-operator-guide.md
- Line: 27
- Commit: 314f5604573f051e0ac9fa3973f5d8450358060b
- Created: 2026-05-02T20:47:21Z
- Updated: 2026-05-02T20:47:21Z
- URL: https://github.com/Luis85/agentic-workflow/pull/240#discussion_r3177202805

```diff
@@ -24,8 +24,9 @@ You should already have:
 2. The canonical tag `vX.Y.Z` cut on `main` after the merge (never on the release branch). The workflow uses `gh release create … --verify-tag` and refuses to fall back to auto-tagging.
 3. Green v0.4 quality signals available to the readiness check, surfaced through the `RELEASE_*` repository variables (or an explicit operator waiver via `RELEASE_QUALITY_WAIVER`). See `scripts/lib/release-readiness.ts` (`QualitySignals`) for the contract.
 4. A GitHub Packages publish credential available to the workflow as `GITHUB_TOKEN` with `packages: write` already declared at the workflow level ([NFR-V05-001](../specs/version-0-5-plan/requirements.md)).
+5. **Repo Settings → General → Releases → "Immutable releases" is DISABLED.** When the setting is on, GitHub auto-flags every new Release immutable. If asset upload then fails — or the operator deletes the Release — the tag is **permanently burned**: the GitHub API returns HTTP 422 `tag_name was used by an immutable release` to every later attempt to host a Release on that tag, including a fresh draft. The v0.5.0 publish dispatch hit exactly this and forced the v0.5.1 recovery release ([#233](https://github.com/Luis85/agentic-workflow/issues/233); incident timeline in `specs/version-0-5-plan/retrospective.md` §Incident). Verify with `gh api repos/{owner}/{repo}/immutable-releases` — `{"enabled": false, "enforced_by_owner": false}` is the safe state. The readiness check (Layer 1) emits a `::warning::` annotation when either flag is true (`RELEASE_READINESS_IMMUTABLE_REPO`); see §10.
```

**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Remove unsupported immutable-readiness warning claim**

This sentence states that Layer 1 emits `RELEASE_READINESS_IMMUTABLE_REPO`, but that diagnostic is not implemented in the current code path (`scripts/lib/release-readiness.ts` only defines the codes listed at lines 18–33, and none cover immutable-release settings). Publishing this as an active guard can mislead operators into expecting an automated warning that never appears, increasing the chance of repeating the same tag-burn incident when precondition 5 is missed.

Useful? React with 👍 / 👎.

### Review Comment 3177224565

- Author: chatgpt-codex-connector[bot]
- Path: docs/release-operator-guide.md
- Line: 300
- Commit: 365de92e09d9e94c1ea0e008d9ff5bd8bb037e67
- Created: 2026-05-02T21:08:39Z
- Updated: 2026-05-02T21:08:39Z
- URL: https://github.com/Luis85/agentic-workflow/pull/240#discussion_r3177224565

```diff
@@ -284,6 +286,21 @@ If a Layer 1 quality signal is genuinely not available (e.g. v0.4 maturity evide
 
 A waiver with no recorded justification is a release defect.
 
+### 7.7 Asset upload refused on an immutable Release
+
+Symptom: `gh release create` succeeded but `gh release upload` (or the workflow's "Attach release asset" step) fails with `Cannot upload assets to an immutable release` or HTTP 422 `tag_name was used by an immutable release`. Cause: Repo Setting → "Immutable releases" was on at dispatch time and §1 pre-condition 5 was not honoured.
+
+**Do not delete the Release.** Deleting an immutable Release permanently burns the tag — see §6 rollback table for why and what that costs.
+
+GitHub's immutable-release contract blocks asset modification once a Release is published, and `gh release create` only attaches assets while the Release is still a draft. So for a *published* immutable Release — the v0.5.0 case — you cannot recover the asset on the existing tag. Only two paths remain:
+
+1. **Accept an asset-less Release.** The npm package on GitHub Packages remains the consumer-facing artifact (`npm install --save-dev @luis85/agentic-workflow@X.Y.Z`); document the missing asset in `specs/version-X-Y-plan/release-notes.md` §Known limitations and move on. The Release page still exists, the tag is still cut, the package is still installable.
+2. **Ship a recovery release.** If (1) is not acceptable — for example because the Release page is the consumer-facing artifact — bump to `vX.Y.(Z+1)`, restate the v0.5 incident pattern in the new release notes, disable the Immutable Releases setting **before** the new dispatch, and run the standard publish path. The original burned tag stays burned forever; only the new tag carries a stable Release. This is the path the v0.5.1 recovery release took.
+
+(The narrow corner case of a Release that is *both* immutable *and* still a draft — possible if the operator paused after a draft+prerelease dispatch but before promote-to-stable — does allow asset upload via `gh release upload --clobber` while the Release remains in draft state. The promote-draft-if-exists path in `release.yml` step 9a (#233 prevention C) handles this transparently for normal two-step dispatches.)
```

**<sub><sub>![P1 Badge](https://img.shields.io/badge/P1-orange?style=flat)</sub></sub>  Remove incorrect auto-promotion claim for existing drafts**

This new note says `release.yml` step 9a has a “promote-draft-if-exists” path, but the workflow actually runs `gh release create` unconditionally and has no branch to promote an existing draft release. In the normal two-step dispatch flow (draft first, then stable), this guidance can cause operators to expect transparent promotion and instead hit HTTP 422 (`release already exists`), which this same guide already documents elsewhere as non-idempotent behavior; the recovery instructions here should not reference nonexistent automation.

Useful? React with 👍 / 👎.

### Review Comment 3177238987

- Author: chatgpt-codex-connector[bot]
- Path: docs/specorator-product/operations.md
- Line: 34
- Commit: 81f87b31d46cbab5b48f6cf0d95eedd899c17ddf
- Created: 2026-05-02T21:22:11Z
- Updated: 2026-05-02T21:22:11Z
- URL: https://github.com/Luis85/agentic-workflow/pull/240#discussion_r3177238987

```diff
@@ -31,6 +31,7 @@
 - Manual release steps must be recorded in release notes or readiness docs.
 - Release-package contents must preserve fresh-surface starter semantics for downstream adopters.
 - Generated release notes use `.github/release.yml`; update categories with Conventional Commit policy changes.
+- **Repo Setting → "Immutable releases" must be DISABLED before every release dispatch.** When on, GitHub auto-flags every new Release immutable; a failed asset upload — or operator deletion — permanently burns the tag. Verify the setting by hand; the readiness check cannot probe it (UI-only beta, not exposed by `/repos/{owner}/{repo}`). The v0.5.0 incident burned `v0.5.0` and forced the v0.5.1 recovery release ([#233](https://github.com/Luis85/agentic-workflow/issues/233)). The release operator guide §1 lists this as pre-condition 5 and §7.7 documents the recovery path.
```

**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Remove UI-only claim for immutable-release probeability**

This new operations rule says the readiness check cannot probe immutable-release status because it is “UI-only” and not exposed by `/repos/{owner}/{repo}`, but GitHub now documents repository REST endpoints for this setting (`GET/PUT/DELETE /repos/{owner}/{repo}/immutable-releases`). Keeping the “unprobeable” claim in the operator steering can prevent adding an automated preflight guard for a known tag-burn failure mode, so operators may continue relying on manual checks that are easy to miss.

Useful? React with 👍 / 👎.

### Review Comment 3177250039

- Author: chatgpt-codex-connector[bot]
- Path: docs/release-operator-guide.md
- Line: 404
- Commit: 9e1074a023ae1bd160f30cd20663b4c2c8a017d6
- Created: 2026-05-02T21:33:08Z
- Updated: 2026-05-02T21:33:08Z
- URL: https://github.com/Luis85/agentic-workflow/pull/240#discussion_r3177250039

```diff
@@ -379,6 +394,16 @@ The release-readiness scripts emit machine-stable codes. Treat them as the contr
 | `RELEASE_PKG_DOC_STUB` | A `docs/` page in the candidate archive is not in stub form. |
 | `RELEASE_PKG_STUB_TEMPLATE_MISSING` | `templates/release-package-stub.md` is missing — Layer 2 cannot validate. |
 
+### Operator-facing GitHub API errors
+
+These are not readiness diagnostics but `gh` API errors a release operator may see during dispatch or recovery; they map to documented incidents.
+
+| Error | Likely cause | Recovery |
+|---|---|---|
+| `tag_name was used by an immutable release` (HTTP 422) | Repo Setting → "Immutable releases" was on; a prior Release on this tag was created (and possibly deleted) under that setting and burned the tag. | §7.7. The tag cannot host a new Release; ship a recovery release on `vX.Y.(Z+1)`. |
+| `Cannot upload assets to an immutable release` (HTTP 422) | The current Release was auto-flagged immutable; asset upload via the API is refused. | §7.7. Try the UI drag-drop, accept an asset-less Release, or supersede. **Do not delete the Release.** |
```

**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Delete impossible UI-upload recovery for immutable releases**

This recovery row still tells operators to “Try the UI drag-drop” after `Cannot upload assets to an immutable release`, but for a published immutable release assets cannot be modified, so that step is a dead end and delays the only viable paths (accept asset-less release or supersede the tag). Fresh evidence in this commit: §7.7 now explicitly says that for a published immutable release “only two paths remain,” which excludes UI upload.

Useful? React with 👍 / 👎.

### Review Comment 3177263120

- Author: chatgpt-codex-connector[bot]
- Path: docs/release-operator-guide.md
- Line: 27
- Commit: d2e8daf0d8c61dbe8add3dc4d61e1c2aa79b659e
- Created: 2026-05-02T21:40:48Z
- Updated: 2026-05-02T21:40:48Z
- URL: https://github.com/Luis85/agentic-workflow/pull/240#discussion_r3177263120

```diff
@@ -24,8 +24,9 @@ You should already have:
 2. The canonical tag `vX.Y.Z` cut on `main` after the merge (never on the release branch). The workflow uses `gh release create … --verify-tag` and refuses to fall back to auto-tagging.
 3. Green v0.4 quality signals available to the readiness check, surfaced through the `RELEASE_*` repository variables (or an explicit operator waiver via `RELEASE_QUALITY_WAIVER`). See `scripts/lib/release-readiness.ts` (`QualitySignals`) for the contract.
 4. A GitHub Packages publish credential available to the workflow as `GITHUB_TOKEN` with `packages: write` already declared at the workflow level ([NFR-V05-001](../specs/version-0-5-plan/requirements.md)).
+5. **Repo Settings → General → Releases → "Immutable releases" is DISABLED.** When the setting is on, GitHub auto-flags every new Release immutable. If asset upload then fails — or the operator deletes the Release — the tag is **permanently burned**: the GitHub API returns HTTP 422 `tag_name was used by an immutable release` to every later attempt to host a Release on that tag, including a fresh draft. The v0.5.0 publish dispatch hit exactly this and forced the v0.5.1 recovery release ([#233](https://github.com/Luis85/agentic-workflow/issues/233); incident timeline in `specs/version-0-5-plan/retrospective.md` §Incident). Verify with `gh api repos/{owner}/{repo}/immutable-releases` — `{"enabled": false, "enforced_by_owner": false}` is the safe state.
```

**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Handle 404 as safe state in immutable-release preflight**

This precondition says `gh api repos/{owner}/{repo}/immutable-releases` should return `{"enabled": false, "enforced_by_owner": false}` for the safe state, but GitHub’s REST spec for `GET /repos/{owner}/{repo}/immutable-releases` returns **404** when immutable releases are not enabled. In a correctly configured repo, operators will therefore see an apparent error instead of the documented JSON and may incorrectly treat a safe configuration as a failed preflight; the expected output here (and the mirrored sentence in `docs/specorator-product/operations.md`) should account for 404-as-disabled.

Useful? React with 👍 / 👎.

### Review Comment 3177274970

- Author: chatgpt-codex-connector[bot]
- Path: docs/specorator-product/operations.md
- Line: 34
- Commit: 4394f5b172662c07dba7e390ed91976b943f8913
- Created: 2026-05-02T21:51:13Z
- Updated: 2026-05-02T21:51:13Z
- URL: https://github.com/Luis85/agentic-workflow/pull/240#discussion_r3177274970

```diff
@@ -31,6 +31,7 @@
 - Manual release steps must be recorded in release notes or readiness docs.
 - Release-package contents must preserve fresh-surface starter semantics for downstream adopters.
 - Generated release notes use `.github/release.yml`; update categories with Conventional Commit policy changes.
+- **Repo Setting → "Immutable releases" must be DISABLED before every release dispatch.** When on, GitHub auto-flags every new Release immutable; a failed asset upload — or operator deletion — permanently burns the tag. Verify with `gh api repos/{owner}/{repo}/immutable-releases` before every dispatch — the safe state is either HTTP 404 (setting never enabled on this repo) or HTTP 200 with `{"enabled": false, "enforced_by_owner": false}`; HTTP 200 with `"enabled": true` or `"enforced_by_owner": true` is hot. The v0.5.0 incident burned `v0.5.0` and forced the v0.5.1 recovery release ([#233](https://github.com/Luis85/agentic-workflow/issues/233)). The release operator guide §1 lists this as pre-condition 5 and §7.7 documents the recovery path.
```

**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Treat 404 as the only disabled immutable-release state**

This runbook says a safe probe result can be HTTP 200 with `{"enabled": false, "enforced_by_owner": false}`, but GitHub’s repository REST docs for `GET /repos/{owner}/{repo}/immutable-releases` define `200` only when immutable releases are enabled and `404` when they are not enabled. In practice, operators following this guidance may misclassify a normal disabled repo as misconfigured (or wait for a JSON shape that never appears), which weakens the preflight check you added to prevent tag-burn incidents.

Useful? React with 👍 / 👎.

### Review Comment 3177285920

- Author: chatgpt-codex-connector[bot]
- Path: docs/release-operator-guide.md
- Line: 296
- Commit: 81b6272e34fd5d9f14df04c3f8cd928bb6ecb037
- Created: 2026-05-02T22:02:38Z
- Updated: 2026-05-02T22:02:38Z
- URL: https://github.com/Luis85/agentic-workflow/pull/240#discussion_r3177285920

```diff
@@ -283,6 +285,19 @@ If a Layer 1 quality signal is genuinely not available (e.g. v0.4 maturity evide
 
 A waiver with no recorded justification is a release defect.
 
+### 7.7 Asset upload refused on an immutable Release
+
+Symptom: `gh release create` succeeded but `gh release upload` (or the workflow's "Attach release asset" step) fails with `Cannot upload assets to an immutable release` or HTTP 422 `tag_name was used by an immutable release`. Cause: Repo Setting → "Immutable releases" was on at dispatch time and §1 pre-condition 5 was not honoured.
+
+**Do not delete the Release.** Deleting an immutable Release permanently burns the tag — see §6 rollback table for why and what that costs.
+
+GitHub's immutable-release contract blocks asset modification once a Release is published, and `gh release create` only attaches assets while the Release is still a draft. So for a *published* immutable Release — the v0.5.0 case — you cannot recover the asset on the existing tag. Only two paths remain:
+
+1. **Accept an asset-less Release.** The npm package on GitHub Packages remains the consumer-facing artifact (`npm install --save-dev @luis85/agentic-workflow@X.Y.Z`); document the missing asset in `specs/version-X-Y-plan/release-notes.md` §Known limitations and move on. The Release page still exists, the tag is still cut, the package is still installable.
```

**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Scope asset-less recovery to cases with a published package**

This recovery option assumes the package is already available (`npm install ...@X.Y.Z`), but that is not guaranteed in this workflow: `publish_package` defaults to false and the publish step is gated behind `if: ! inputs.dry_run && inputs.publish_package` in `.github/workflows/release.yml`. In runs where asset handling fails before package publish (or publish was intentionally skipped), following this guidance leaves operators with no consumable artifact while the docs still frame option (1) as viable. Please make this option conditional on package availability and direct all other cases to superseding `vX.Y.(Z+1)`.

Useful? React with 👍 / 👎.

### Review Comment 3177285922

- Author: chatgpt-codex-connector[bot]
- Path: docs/release-operator-guide.md
- Line: 290
- Commit: 81b6272e34fd5d9f14df04c3f8cd928bb6ecb037
- Created: 2026-05-02T22:02:38Z
- Updated: 2026-05-02T22:02:38Z
- URL: https://github.com/Luis85/agentic-workflow/pull/240#discussion_r3177285922

```diff
@@ -283,6 +285,19 @@ If a Layer 1 quality signal is genuinely not available (e.g. v0.4 maturity evide
 
 A waiver with no recorded justification is a release defect.
 
+### 7.7 Asset upload refused on an immutable Release
+
+Symptom: `gh release create` succeeded but `gh release upload` (or the workflow's "Attach release asset" step) fails with `Cannot upload assets to an immutable release` or HTTP 422 `tag_name was used by an immutable release`. Cause: Repo Setting → "Immutable releases" was on at dispatch time and §1 pre-condition 5 was not honoured.
```

**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Split create-vs-upload immutable 422 symptoms**

This sentence conflates two different failure points by saying `gh release create` succeeded but then listing `tag_name was used by an immutable release` as an upload-time symptom. That 422 indicates tag reuse is blocked during release creation on an already-burned tag, not a post-create asset upload failure, so operators can mis-triage where the run failed and which command to retry. Separate the symptom paths (create-time tag burn vs upload-time immutable asset refusal) so incident handling matches the actual failing step.

Useful? React with 👍 / 👎.

## Raw API Payload

<details>
<summary>JSON snapshot</summary>

```json
{
  "type": "pull_request",
  "item": {
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/240",
    "id": 3618605493,
    "node_id": "PR_kwDOSNUxQM7Xr4m1",
    "html_url": "https://github.com/Luis85/agentic-workflow/pull/240",
    "diff_url": "https://github.com/Luis85/agentic-workflow/pull/240.diff",
    "patch_url": "https://github.com/Luis85/agentic-workflow/pull/240.patch",
    "issue_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/240",
    "number": 240,
    "state": "closed",
    "locked": false,
    "title": "docs(release): add Immutable Releases pre-condition + recovery rule (#233)",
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
    "body": "## Summary\n\nPrevention **A** and **D** from #233 punch list. Operator-facing docs only — no code or spec changes.\n\nThe v0.5.0 publish dispatch hit GitHub's Immutable Releases setting, the operator deleted the failed Release while debugging, and the \\`v0.5.0\\` tag was permanently burned. The v0.5.1 recovery release ([#236](https://github.com/Luis85/agentic-workflow/pull/236), shipped today) put the package back on GitHub Packages but forced a tag bump. This PR documents what would have prevented the cascade.\n\n## A — pre-condition\n\n\\`docs/release-operator-guide.md\\` §1 \"Before you start\" gains pre-condition 5:\n\n> **Repo Settings → General → Releases → \"Immutable releases\" is DISABLED.**\n\nwith the cause-and-effect explanation (UI-only beta; \\`/repos/{owner}/{repo}\\` API does not expose the setting today; readiness check cannot probe it until prevention E lands).\n\n\\`docs/specorator-product/operations.md\\` §\"Deployment And Publishing\" mirrors the rule for the broader operator runbook.\n\n## D — never delete an immutable Release\n\n\\`docs/release-operator-guide.md\\` gains:\n\n- **§6 rollback table** — new row for the immutable-asset-upload failure mode. Three recovery options in order: UI drag-drop, accept asset-less Release, supersede.\n- **§7.7** — full recovery procedure with the same three options plus what to do after.\n- **§10 \"Operator-facing GitHub API errors\"** — maps the three \\`gh\\` API 422 errors operators see during publish (\\`tag_name was used by an immutable release\\`, \\`Cannot upload assets to an immutable release\\`, \\`release already exists\\`) to the recovery sections.\n\n## Why no ADR\n\nThe rule is \"honour the existing ADR-0020 / SPEC-V05-005 contract\", not a new architectural decision. ADR-0020 §Errata already records the related code drift (closed today via #239 prevention F).\n\n## Test plan\n\n- [x] \\`npm run verify\\` green locally (25.1s; check:links validated all internal anchors)\n- [ ] Reviewer skims §1 pre-condition 5, §6 rollback table, §7.7, and §10 errors table for accuracy against #233 and the v0.5.0 retrospective\n\nRefs #233 prevention A + D.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
    "created_at": "2026-05-02T20:23:57Z",
    "updated_at": "2026-05-02T22:31:30Z",
    "closed_at": "2026-05-02T22:31:28Z",
    "merged_at": "2026-05-02T22:31:28Z",
    "merge_commit_sha": "8024c0bed3daff7ca6b9fa8004ae3c1ae91d3bd5",
    "assignees": [],
    "requested_reviewers": [],
    "requested_teams": [],
    "labels": [],
    "milestone": null,
    "draft": false,
    "commits_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/240/commits",
    "review_comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/240/comments",
    "review_comment_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments{/number}",
    "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/240/comments",
    "statuses_url": "https://api.github.com/repos/Luis85/agentic-workflow/statuses/214b63565f27ba260c68b0b60f66fb1b5ba04c5e",
    "head": {
      "label": "Luis85:docs/release-guide-immutable-precondition",
      "ref": "docs/release-guide-immutable-precondition",
      "sha": "214b63565f27ba260c68b0b60f66fb1b5ba04c5e",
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
      "sha": "d6a71ef24a28a726863c07108a6ee497a9a8b308",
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
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/240"
      },
      "html": {
        "href": "https://github.com/Luis85/agentic-workflow/pull/240"
      },
      "issue": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/issues/240"
      },
      "comments": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/issues/240/comments"
      },
      "review_comments": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/240/comments"
      },
      "review_comment": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments{/number}"
      },
      "commits": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/240/commits"
      },
      "statuses": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/statuses/214b63565f27ba260c68b0b60f66fb1b5ba04c5e"
      }
    },
    "author_association": "OWNER",
    "auto_merge": null,
    "assignee": null,
    "active_lock_reason": null,
    "commits": 11,
    "changed_files": 2,
    "additions": 30,
    "deletions": 1
  },
  "comments": [
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/comments/4364671670",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/240#issuecomment-4364671670",
      "issue_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/240",
      "id": 4364671670,
      "node_id": "IC_kwDOSNUxQM8AAAABBCeatg",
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
      "created_at": "2026-05-02T20:36:09Z",
      "updated_at": "2026-05-02T20:36:09Z",
      "body": "@codex review",
      "author_association": "OWNER",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/comments/4364671670/reactions",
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
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/comments/4364684923",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/240#issuecomment-4364684923",
      "issue_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/240",
      "id": 4364684923,
      "node_id": "IC_kwDOSNUxQM8AAAABBCfOew",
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
      "created_at": "2026-05-02T20:44:20Z",
      "updated_at": "2026-05-02T20:44:20Z",
      "body": "@codex review",
      "author_association": "OWNER",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/comments/4364684923/reactions",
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
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/comments/4364720262",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/240#issuecomment-4364720262",
      "issue_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/240",
      "id": 4364720262,
      "node_id": "IC_kwDOSNUxQM8AAAABBChYhg",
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
      "created_at": "2026-05-02T21:05:33Z",
      "updated_at": "2026-05-02T21:05:33Z",
      "body": "@codex review",
      "author_association": "OWNER",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/comments/4364720262/reactions",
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
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/comments/4364745418",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/240#issuecomment-4364745418",
      "issue_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/240",
      "id": 4364745418,
      "node_id": "IC_kwDOSNUxQM8AAAABBCi6yg",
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
      "created_at": "2026-05-02T21:20:16Z",
      "updated_at": "2026-05-02T21:20:16Z",
      "body": "Round-4 fix pushed (81f87b3).\n\n**Codex P1** — forward ref to non-existent `promote-draft-if-exists` path: removed the parenthetical at §7.7 line 300 entirely. The guide no longer claims automation that lives in unmerged PR #241. The two documented recoveries (asset-less acceptance, supersede) cover the realistic incident paths. When #241 merges, the promotion narrative can be re-added against the real workflow.\n\n**Codex P2 (round-3 holdovers)** — REST endpoint guidance and `RELEASE_READINESS_IMMUTABLE_REPO` warning are addressed in PR #242 (now also adds `RELEASE_READINESS_IMMUTABLE_PROBE_DENIED` to disambiguate auth-failure from confirmed-on). #240 stays scoped to A+D (pre-condition 5, §6 rollback row, §7.7, §10).\n\nReady for re-review.",
      "author_association": "OWNER",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/comments/4364745418/reactions",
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
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/comments/4364760148",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/240#issuecomment-4364760148",
      "issue_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/240",
      "id": 4364760148,
      "node_id": "IC_kwDOSNUxQM8AAAABBCj0VA",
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
      "created_at": "2026-05-02T21:29:14Z",
      "updated_at": "2026-05-02T21:29:14Z",
      "body": "Round-5 fix pushed (9e1074a).\n\n**Codex P2** — `docs/specorator-product/operations.md:34` still claimed the setting was \"UI-only beta, not exposed by `/repos/{owner}/{repo}`\". Round 4 fixed that wording in the operator guide §1 but I missed this operations-steering bullet. Replaced the parenthetical with the actual REST probe command:\n\n> Verify with `gh api repos/{owner}/{repo}/immutable-releases` before every dispatch — `{\"enabled\": false, \"enforced_by_owner\": false}` is the safe state.\n\nThe two stale inline comments (line 27 about `RELEASE_READINESS_IMMUTABLE_REPO`, line 300 about `promote-draft-if-exists`) were addressed in earlier rounds (round 3 + round 4 respectively); they keep re-surfacing because the bot re-analyzes the diff without prior-round context. The actual prose at those lines is accurate now.\n\nReady for re-review.",
      "author_association": "OWNER",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/comments/4364760148/reactions",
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
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/comments/4364771618",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/240#issuecomment-4364771618",
      "issue_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/240",
      "id": 4364771618,
      "node_id": "IC_kwDOSNUxQM8AAAABBCkhIg",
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
      "created_at": "2026-05-02T21:36:02Z",
      "updated_at": "2026-05-02T21:36:02Z",
      "body": "Round-6 fix pushed (a05d3df).\n\n**Codex P2** — §10 API-error table row still suggested \"Try the UI drag-drop\" for `Cannot upload assets to an immutable release`, contradicting §7.7's documented fact that GitHub blocks asset modification on a published immutable Release (UI and API alike). Aligned the row with §7.7's two viable paths:\n\n> §7.7. For a published immutable Release, accept an asset-less Release or supersede on `vX.Y.(Z+1)` — GitHub blocks asset modification post-publish, so neither API nor UI upload can recover. **Do not delete the Release.**\n\nThe deletion warning stays.\n\nReady for re-review.",
      "author_association": "OWNER",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/comments/4364771618/reactions",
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
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/comments/4364774941",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/240#issuecomment-4364774941",
      "issue_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/240",
      "id": 4364774941,
      "node_id": "IC_kwDOSNUxQM8AAAABBCkuHQ",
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
      "created_at": "2026-05-02T21:37:48Z",
      "updated_at": "2026-05-02T21:37:48Z",
      "body": "Merged `main` after #241 + #242 landed (d2e8daf). The §5 step list now describes the actual workflow behavior on `main` (no longer forward-referencing) and §10 has both warning rows live. Ready for re-review on the merged tip.",
      "author_association": "OWNER",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/comments/4364774941/reactions",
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
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/comments/4364792010",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/240#issuecomment-4364792010",
      "issue_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/240",
      "id": 4364792010,
      "node_id": "IC_kwDOSNUxQM8AAAABBClwyg",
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
      "created_at": "2026-05-02T21:48:01Z",
      "updated_at": "2026-05-02T21:48:01Z",
      "body": "Round-7 fix pushed (4394f5b).\n\n**Codex P2** — `gh api repos/{owner}/{repo}/immutable-releases` returns HTTP 404 when setting has never been enabled, not HTTP 200 with `{enabled: false}`. Updated §1 pre-condition 5 + mirrored bullet in `operations.md` to recognise both safe shapes:\n\n- HTTP 404 (Not Found — never enabled), or\n- HTTP 200 with `{\"enabled\": false, \"enforced_by_owner\": false}`\n\nHTTP 200 with `enabled: true` or `enforced_by_owner: true` remains hot.\n\n**Follow-up flag** — the merged #242 probe code (`scripts/check-release-readiness.ts` lines 240-260) currently returns `\"unknown\"` on 404, which means the disabled-via-404 case never confirms as `disabled`. That's not a regression vs prior behavior (the warning still doesn't fire on 404, which is correct), but the state-machine is incomplete. Tracking as a separate follow-up since it lives in already-merged #242 code, not this PR's diff. Happy to open a follow-up issue if helpful.\n\nReady for re-review.",
      "author_association": "OWNER",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/comments/4364792010/reactions",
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
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/comments/4364809087",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/240#issuecomment-4364809087",
      "issue_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/240",
      "id": 4364809087,
      "node_id": "IC_kwDOSNUxQM8AAAABBCmzfw",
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
      "created_at": "2026-05-02T21:59:09Z",
      "updated_at": "2026-05-02T21:59:09Z",
      "body": "Round-8 fix pushed (81b6272).\n\n**Codex P2** — per GitHub REST contract, GET /repos/{owner}/{repo}/immutable-releases returns 200 ONLY when enabled and 404 when disabled (no 200-with-`enabled:false` shape). Round 7 had hedged with both. Collapsed to the contract:\n\n- HTTP 404 → disabled (safe)\n- HTTP 200 → enabled; JSON `enforced_by_owner` disambiguates repo-level vs org-level toggle\n\nBoth §1 pre-condition 5 and `operations.md` mirrored bullet aligned.\n\nReady for re-review.",
      "author_association": "OWNER",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/comments/4364809087/reactions",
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
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/comments/4364834200",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/240#issuecomment-4364834200",
      "issue_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/240",
      "id": 4364834200,
      "node_id": "IC_kwDOSNUxQM8AAAABBCoVmA",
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
      "created_at": "2026-05-02T22:13:52Z",
      "updated_at": "2026-05-02T22:13:52Z",
      "body": "Round-9 fixes pushed (214b635).\n\n**Codex P2 (line 290)** — split conflated 422 symptoms. `tag_name was used by an immutable release` is now flagged as a create-time tag-burn (only recovery: ship vX.Y.(Z+1)); `Cannot upload assets to an immutable release` is the upload-time path where both options apply.\n\n**Codex P2 (line 296)** — option (1) now scoped to runs where `publish_package: true` actually ran. Adds the `npm view @luis85/agentic-workflow versions` verification command and explicitly directs runs without a published package to option (2). Default `publish_package: false` no longer leaves operators stranded.\n\nReady for re-review.",
      "author_association": "OWNER",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/comments/4364834200/reactions",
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
      "id": 25099651009,
      "node_id": "HRDE_lADOSNUxQM8AAAABBHfqP88AAAAF2A5HwQ",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25099651009",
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
      "created_at": "2026-05-02T22:31:30Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/240",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/240/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/240/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/240/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/240",
        "id": 4369934911,
        "node_id": "PR_kwDOSNUxQM7Xr4m1",
        "number": 240,
        "title": "docs(release): add Immutable Releases pre-condition + recovery rule (#233)",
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
        "comments": 10,
        "created_at": "2026-05-02T20:23:57Z",
        "updated_at": "2026-05-02T22:31:30Z",
        "closed_at": "2026-05-02T22:31:28Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/240",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/240",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/240.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/240.patch",
          "merged_at": "2026-05-02T22:31:28Z"
        },
        "body": "## Summary\n\nPrevention **A** and **D** from #233 punch list. Operator-facing docs only — no code or spec changes.\n\nThe v0.5.0 publish dispatch hit GitHub's Immutable Releases setting, the operator deleted the failed Release while debugging, and the \\`v0.5.0\\` tag was permanently burned. The v0.5.1 recovery release ([#236](https://github.com/Luis85/agentic-workflow/pull/236), shipped today) put the package back on GitHub Packages but forced a tag bump. This PR documents what would have prevented the cascade.\n\n## A — pre-condition\n\n\\`docs/release-operator-guide.md\\` §1 \"Before you start\" gains pre-condition 5:\n\n> **Repo Settings → General → Releases → \"Immutable releases\" is DISABLED.**\n\nwith the cause-and-effect explanation (UI-only beta; \\`/repos/{owner}/{repo}\\` API does not expose the setting today; readiness check cannot probe it until prevention E lands).\n\n\\`docs/specorator-product/operations.md\\` §\"Deployment And Publishing\" mirrors the rule for the broader operator runbook.\n\n## D — never delete an immutable Release\n\n\\`docs/release-operator-guide.md\\` gains:\n\n- **§6 rollback table** — new row for the immutable-asset-upload failure mode. Three recovery options in order: UI drag-drop, accept asset-less Release, supersede.\n- **§7.7** — full recovery procedure with the same three options plus what to do after.\n- **§10 \"Operator-facing GitHub API errors\"** — maps the three \\`gh\\` API 422 errors operators see during publish (\\`tag_name was used by an immutable release\\`, \\`Cannot upload assets to an immutable release\\`, \\`release already exists\\`) to the recovery sections.\n\n## Why no ADR\n\nThe rule is \"honour the existing ADR-0020 / SPEC-V05-005 contract\", not a new architectural decision. ADR-0020 §Errata already records the related code drift (closed today via #239 prevention F).\n\n## Test plan\n\n- [x] \\`npm run verify\\` green locally (25.1s; check:links validated all internal anchors)\n- [ ] Reviewer skims §1 pre-condition 5, §6 rollback table, §7.7, and §10 errors table for accuracy against #233 and the v0.5.0 retrospective\n\nRefs #233 prevention A + D.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/240/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/240/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25099650843,
      "node_id": "CE_lADOSNUxQM8AAAABBHfqP88AAAAF2A5HGw",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25099650843",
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
      "created_at": "2026-05-02T22:31:29Z",
      "state_reason": null,
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/240",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/240/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/240/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/240/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/240",
        "id": 4369934911,
        "node_id": "PR_kwDOSNUxQM7Xr4m1",
        "number": 240,
        "title": "docs(release): add Immutable Releases pre-condition + recovery rule (#233)",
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
        "comments": 10,
        "created_at": "2026-05-02T20:23:57Z",
        "updated_at": "2026-05-02T22:31:30Z",
        "closed_at": "2026-05-02T22:31:28Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/240",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/240",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/240.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/240.patch",
          "merged_at": "2026-05-02T22:31:28Z"
        },
        "body": "## Summary\n\nPrevention **A** and **D** from #233 punch list. Operator-facing docs only — no code or spec changes.\n\nThe v0.5.0 publish dispatch hit GitHub's Immutable Releases setting, the operator deleted the failed Release while debugging, and the \\`v0.5.0\\` tag was permanently burned. The v0.5.1 recovery release ([#236](https://github.com/Luis85/agentic-workflow/pull/236), shipped today) put the package back on GitHub Packages but forced a tag bump. This PR documents what would have prevented the cascade.\n\n## A — pre-condition\n\n\\`docs/release-operator-guide.md\\` §1 \"Before you start\" gains pre-condition 5:\n\n> **Repo Settings → General → Releases → \"Immutable releases\" is DISABLED.**\n\nwith the cause-and-effect explanation (UI-only beta; \\`/repos/{owner}/{repo}\\` API does not expose the setting today; readiness check cannot probe it until prevention E lands).\n\n\\`docs/specorator-product/operations.md\\` §\"Deployment And Publishing\" mirrors the rule for the broader operator runbook.\n\n## D — never delete an immutable Release\n\n\\`docs/release-operator-guide.md\\` gains:\n\n- **§6 rollback table** — new row for the immutable-asset-upload failure mode. Three recovery options in order: UI drag-drop, accept asset-less Release, supersede.\n- **§7.7** — full recovery procedure with the same three options plus what to do after.\n- **§10 \"Operator-facing GitHub API errors\"** — maps the three \\`gh\\` API 422 errors operators see during publish (\\`tag_name was used by an immutable release\\`, \\`Cannot upload assets to an immutable release\\`, \\`release already exists\\`) to the recovery sections.\n\n## Why no ADR\n\nThe rule is \"honour the existing ADR-0020 / SPEC-V05-005 contract\", not a new architectural decision. ADR-0020 §Errata already records the related code drift (closed today via #239 prevention F).\n\n## Test plan\n\n- [x] \\`npm run verify\\` green locally (25.1s; check:links validated all internal anchors)\n- [ ] Reviewer skims §1 pre-condition 5, §6 rollback table, §7.7, and §10 errors table for accuracy against #233 and the v0.5.0 retrospective\n\nRefs #233 prevention A + D.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/240/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/240/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25099650829,
      "node_id": "ME_lADOSNUxQM8AAAABBHfqP88AAAAF2A5HDQ",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25099650829",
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
      "commit_id": "8024c0bed3daff7ca6b9fa8004ae3c1ae91d3bd5",
      "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/8024c0bed3daff7ca6b9fa8004ae3c1ae91d3bd5",
      "created_at": "2026-05-02T22:31:28Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/240",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/240/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/240/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/240/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/240",
        "id": 4369934911,
        "node_id": "PR_kwDOSNUxQM7Xr4m1",
        "number": 240,
        "title": "docs(release): add Immutable Releases pre-condition + recovery rule (#233)",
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
        "comments": 10,
        "created_at": "2026-05-02T20:23:57Z",
        "updated_at": "2026-05-02T22:31:30Z",
        "closed_at": "2026-05-02T22:31:28Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/240",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/240",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/240.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/240.patch",
          "merged_at": "2026-05-02T22:31:28Z"
        },
        "body": "## Summary\n\nPrevention **A** and **D** from #233 punch list. Operator-facing docs only — no code or spec changes.\n\nThe v0.5.0 publish dispatch hit GitHub's Immutable Releases setting, the operator deleted the failed Release while debugging, and the \\`v0.5.0\\` tag was permanently burned. The v0.5.1 recovery release ([#236](https://github.com/Luis85/agentic-workflow/pull/236), shipped today) put the package back on GitHub Packages but forced a tag bump. This PR documents what would have prevented the cascade.\n\n## A — pre-condition\n\n\\`docs/release-operator-guide.md\\` §1 \"Before you start\" gains pre-condition 5:\n\n> **Repo Settings → General → Releases → \"Immutable releases\" is DISABLED.**\n\nwith the cause-and-effect explanation (UI-only beta; \\`/repos/{owner}/{repo}\\` API does not expose the setting today; readiness check cannot probe it until prevention E lands).\n\n\\`docs/specorator-product/operations.md\\` §\"Deployment And Publishing\" mirrors the rule for the broader operator runbook.\n\n## D — never delete an immutable Release\n\n\\`docs/release-operator-guide.md\\` gains:\n\n- **§6 rollback table** — new row for the immutable-asset-upload failure mode. Three recovery options in order: UI drag-drop, accept asset-less Release, supersede.\n- **§7.7** — full recovery procedure with the same three options plus what to do after.\n- **§10 \"Operator-facing GitHub API errors\"** — maps the three \\`gh\\` API 422 errors operators see during publish (\\`tag_name was used by an immutable release\\`, \\`Cannot upload assets to an immutable release\\`, \\`release already exists\\`) to the recovery sections.\n\n## Why no ADR\n\nThe rule is \"honour the existing ADR-0020 / SPEC-V05-005 contract\", not a new architectural decision. ADR-0020 §Errata already records the related code drift (closed today via #239 prevention F).\n\n## Test plan\n\n- [x] \\`npm run verify\\` green locally (25.1s; check:links validated all internal anchors)\n- [ ] Reviewer skims §1 pre-condition 5, §6 rollback table, §7.7, and §10 errors table for accuracy against #233 and the v0.5.0 retrospective\n\nRefs #233 prevention A + D.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/240/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/240/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25099433987,
      "node_id": "REFE_lADOSNUxQM8AAAABBHfqP88AAAAF2Ar4Aw",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25099433987",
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
      "commit_id": "214b63565f27ba260c68b0b60f66fb1b5ba04c5e",
      "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/214b63565f27ba260c68b0b60f66fb1b5ba04c5e",
      "created_at": "2026-05-02T22:13:45Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/240",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/240/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/240/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/240/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/240",
        "id": 4369934911,
        "node_id": "PR_kwDOSNUxQM7Xr4m1",
        "number": 240,
        "title": "docs(release): add Immutable Releases pre-condition + recovery rule (#233)",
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
        "comments": 10,
        "created_at": "2026-05-02T20:23:57Z",
        "updated_at": "2026-05-02T22:31:30Z",
        "closed_at": "2026-05-02T22:31:28Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/240",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/240",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/240.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/240.patch",
          "merged_at": "2026-05-02T22:31:28Z"
        },
        "body": "## Summary\n\nPrevention **A** and **D** from #233 punch list. Operator-facing docs only — no code or spec changes.\n\nThe v0.5.0 publish dispatch hit GitHub's Immutable Releases setting, the operator deleted the failed Release while debugging, and the \\`v0.5.0\\` tag was permanently burned. The v0.5.1 recovery release ([#236](https://github.com/Luis85/agentic-workflow/pull/236), shipped today) put the package back on GitHub Packages but forced a tag bump. This PR documents what would have prevented the cascade.\n\n## A — pre-condition\n\n\\`docs/release-operator-guide.md\\` §1 \"Before you start\" gains pre-condition 5:\n\n> **Repo Settings → General → Releases → \"Immutable releases\" is DISABLED.**\n\nwith the cause-and-effect explanation (UI-only beta; \\`/repos/{owner}/{repo}\\` API does not expose the setting today; readiness check cannot probe it until prevention E lands).\n\n\\`docs/specorator-product/operations.md\\` §\"Deployment And Publishing\" mirrors the rule for the broader operator runbook.\n\n## D — never delete an immutable Release\n\n\\`docs/release-operator-guide.md\\` gains:\n\n- **§6 rollback table** — new row for the immutable-asset-upload failure mode. Three recovery options in order: UI drag-drop, accept asset-less Release, supersede.\n- **§7.7** — full recovery procedure with the same three options plus what to do after.\n- **§10 \"Operator-facing GitHub API errors\"** — maps the three \\`gh\\` API 422 errors operators see during publish (\\`tag_name was used by an immutable release\\`, \\`Cannot upload assets to an immutable release\\`, \\`release already exists\\`) to the recovery sections.\n\n## Why no ADR\n\nThe rule is \"honour the existing ADR-0020 / SPEC-V05-005 contract\", not a new architectural decision. ADR-0020 §Errata already records the related code drift (closed today via #239 prevention F).\n\n## Test plan\n\n- [x] \\`npm run verify\\` green locally (25.1s; check:links validated all internal anchors)\n- [ ] Reviewer skims §1 pre-condition 5, §6 rollback table, §7.7, and §10 errors table for accuracy against #233 and the v0.5.0 retrospective\n\nRefs #233 prevention A + D.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/240/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/240/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25099244468,
      "node_id": "REFE_lADOSNUxQM8AAAABBHfqP88AAAAF2AgTtA",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25099244468",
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
      "commit_id": "81b6272e34fd5d9f14df04c3f8cd928bb6ecb037",
      "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/81b6272e34fd5d9f14df04c3f8cd928bb6ecb037",
      "created_at": "2026-05-02T21:59:03Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/240",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/240/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/240/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/240/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/240",
        "id": 4369934911,
        "node_id": "PR_kwDOSNUxQM7Xr4m1",
        "number": 240,
        "title": "docs(release): add Immutable Releases pre-condition + recovery rule (#233)",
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
        "comments": 10,
        "created_at": "2026-05-02T20:23:57Z",
        "updated_at": "2026-05-02T22:31:30Z",
        "closed_at": "2026-05-02T22:31:28Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/240",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/240",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/240.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/240.patch",
          "merged_at": "2026-05-02T22:31:28Z"
        },
        "body": "## Summary\n\nPrevention **A** and **D** from #233 punch list. Operator-facing docs only — no code or spec changes.\n\nThe v0.5.0 publish dispatch hit GitHub's Immutable Releases setting, the operator deleted the failed Release while debugging, and the \\`v0.5.0\\` tag was permanently burned. The v0.5.1 recovery release ([#236](https://github.com/Luis85/agentic-workflow/pull/236), shipped today) put the package back on GitHub Packages but forced a tag bump. This PR documents what would have prevented the cascade.\n\n## A — pre-condition\n\n\\`docs/release-operator-guide.md\\` §1 \"Before you start\" gains pre-condition 5:\n\n> **Repo Settings → General → Releases → \"Immutable releases\" is DISABLED.**\n\nwith the cause-and-effect explanation (UI-only beta; \\`/repos/{owner}/{repo}\\` API does not expose the setting today; readiness check cannot probe it until prevention E lands).\n\n\\`docs/specorator-product/operations.md\\` §\"Deployment And Publishing\" mirrors the rule for the broader operator runbook.\n\n## D — never delete an immutable Release\n\n\\`docs/release-operator-guide.md\\` gains:\n\n- **§6 rollback table** — new row for the immutable-asset-upload failure mode. Three recovery options in order: UI drag-drop, accept asset-less Release, supersede.\n- **§7.7** — full recovery procedure with the same three options plus what to do after.\n- **§10 \"Operator-facing GitHub API errors\"** — maps the three \\`gh\\` API 422 errors operators see during publish (\\`tag_name was used by an immutable release\\`, \\`Cannot upload assets to an immutable release\\`, \\`release already exists\\`) to the recovery sections.\n\n## Why no ADR\n\nThe rule is \"honour the existing ADR-0020 / SPEC-V05-005 contract\", not a new architectural decision. ADR-0020 §Errata already records the related code drift (closed today via #239 prevention F).\n\n## Test plan\n\n- [x] \\`npm run verify\\` green locally (25.1s; check:links validated all internal anchors)\n- [ ] Reviewer skims §1 pre-condition 5, §6 rollback table, §7.7, and §10 errors table for accuracy against #233 and the v0.5.0 retrospective\n\nRefs #233 prevention A + D.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/240/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/240/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25099123135,
      "node_id": "REFE_lADOSNUxQM8AAAABBHfqP88AAAAF2AY5vw",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25099123135",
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
      "commit_id": "4394f5b172662c07dba7e390ed91976b943f8913",
      "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/4394f5b172662c07dba7e390ed91976b943f8913",
      "created_at": "2026-05-02T21:47:49Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/240",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/240/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/240/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/240/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/240",
        "id": 4369934911,
        "node_id": "PR_kwDOSNUxQM7Xr4m1",
        "number": 240,
        "title": "docs(release): add Immutable Releases pre-condition + recovery rule (#233)",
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
        "comments": 10,
        "created_at": "2026-05-02T20:23:57Z",
        "updated_at": "2026-05-02T22:31:30Z",
        "closed_at": "2026-05-02T22:31:28Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/240",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/240",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/240.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/240.patch",
          "merged_at": "2026-05-02T22:31:28Z"
        },
        "body": "## Summary\n\nPrevention **A** and **D** from #233 punch list. Operator-facing docs only — no code or spec changes.\n\nThe v0.5.0 publish dispatch hit GitHub's Immutable Releases setting, the operator deleted the failed Release while debugging, and the \\`v0.5.0\\` tag was permanently burned. The v0.5.1 recovery release ([#236](https://github.com/Luis85/agentic-workflow/pull/236), shipped today) put the package back on GitHub Packages but forced a tag bump. This PR documents what would have prevented the cascade.\n\n## A — pre-condition\n\n\\`docs/release-operator-guide.md\\` §1 \"Before you start\" gains pre-condition 5:\n\n> **Repo Settings → General → Releases → \"Immutable releases\" is DISABLED.**\n\nwith the cause-and-effect explanation (UI-only beta; \\`/repos/{owner}/{repo}\\` API does not expose the setting today; readiness check cannot probe it until prevention E lands).\n\n\\`docs/specorator-product/operations.md\\` §\"Deployment And Publishing\" mirrors the rule for the broader operator runbook.\n\n## D — never delete an immutable Release\n\n\\`docs/release-operator-guide.md\\` gains:\n\n- **§6 rollback table** — new row for the immutable-asset-upload failure mode. Three recovery options in order: UI drag-drop, accept asset-less Release, supersede.\n- **§7.7** — full recovery procedure with the same three options plus what to do after.\n- **§10 \"Operator-facing GitHub API errors\"** — maps the three \\`gh\\` API 422 errors operators see during publish (\\`tag_name was used by an immutable release\\`, \\`Cannot upload assets to an immutable release\\`, \\`release already exists\\`) to the recovery sections.\n\n## Why no ADR\n\nThe rule is \"honour the existing ADR-0020 / SPEC-V05-005 contract\", not a new architectural decision. ADR-0020 §Errata already records the related code drift (closed today via #239 prevention F).\n\n## Test plan\n\n- [x] \\`npm run verify\\` green locally (25.1s; check:links validated all internal anchors)\n- [ ] Reviewer skims §1 pre-condition 5, §6 rollback table, §7.7, and §10 errors table for accuracy against #233 and the v0.5.0 retrospective\n\nRefs #233 prevention A + D.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/240/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/240/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25098988541,
      "node_id": "REFE_lADOSNUxQM8AAAABBHfqP88AAAAF2AQr_Q",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25098988541",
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
      "commit_id": "a05d3dfbe4a0f21b8943d1895709893d86453ae8",
      "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/a05d3dfbe4a0f21b8943d1895709893d86453ae8",
      "created_at": "2026-05-02T21:35:55Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/240",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/240/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/240/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/240/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/240",
        "id": 4369934911,
        "node_id": "PR_kwDOSNUxQM7Xr4m1",
        "number": 240,
        "title": "docs(release): add Immutable Releases pre-condition + recovery rule (#233)",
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
        "comments": 10,
        "created_at": "2026-05-02T20:23:57Z",
        "updated_at": "2026-05-02T22:31:30Z",
        "closed_at": "2026-05-02T22:31:28Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/240",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/240",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/240.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/240.patch",
          "merged_at": "2026-05-02T22:31:28Z"
        },
        "body": "## Summary\n\nPrevention **A** and **D** from #233 punch list. Operator-facing docs only — no code or spec changes.\n\nThe v0.5.0 publish dispatch hit GitHub's Immutable Releases setting, the operator deleted the failed Release while debugging, and the \\`v0.5.0\\` tag was permanently burned. The v0.5.1 recovery release ([#236](https://github.com/Luis85/agentic-workflow/pull/236), shipped today) put the package back on GitHub Packages but forced a tag bump. This PR documents what would have prevented the cascade.\n\n## A — pre-condition\n\n\\`docs/release-operator-guide.md\\` §1 \"Before you start\" gains pre-condition 5:\n\n> **Repo Settings → General → Releases → \"Immutable releases\" is DISABLED.**\n\nwith the cause-and-effect explanation (UI-only beta; \\`/repos/{owner}/{repo}\\` API does not expose the setting today; readiness check cannot probe it until prevention E lands).\n\n\\`docs/specorator-product/operations.md\\` §\"Deployment And Publishing\" mirrors the rule for the broader operator runbook.\n\n## D — never delete an immutable Release\n\n\\`docs/release-operator-guide.md\\` gains:\n\n- **§6 rollback table** — new row for the immutable-asset-upload failure mode. Three recovery options in order: UI drag-drop, accept asset-less Release, supersede.\n- **§7.7** — full recovery procedure with the same three options plus what to do after.\n- **§10 \"Operator-facing GitHub API errors\"** — maps the three \\`gh\\` API 422 errors operators see during publish (\\`tag_name was used by an immutable release\\`, \\`Cannot upload assets to an immutable release\\`, \\`release already exists\\`) to the recovery sections.\n\n## Why no ADR\n\nThe rule is \"honour the existing ADR-0020 / SPEC-V05-005 contract\", not a new architectural decision. ADR-0020 §Errata already records the related code drift (closed today via #239 prevention F).\n\n## Test plan\n\n- [x] \\`npm run verify\\` green locally (25.1s; check:links validated all internal anchors)\n- [ ] Reviewer skims §1 pre-condition 5, §6 rollback table, §7.7, and §10 errors table for accuracy against #233 and the v0.5.0 retrospective\n\nRefs #233 prevention A + D.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/240/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/240/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25098914700,
      "node_id": "REFE_lADOSNUxQM8AAAABBHfqP88AAAAF2AMLjA",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25098914700",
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
      "commit_id": "9e1074a023ae1bd160f30cd20663b4c2c8a017d6",
      "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/9e1074a023ae1bd160f30cd20663b4c2c8a017d6",
      "created_at": "2026-05-02T21:29:05Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/240",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/240/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/240/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/240/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/240",
        "id": 4369934911,
        "node_id": "PR_kwDOSNUxQM7Xr4m1",
        "number": 240,
        "title": "docs(release): add Immutable Releases pre-condition + recovery rule (#233)",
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
        "comments": 10,
        "created_at": "2026-05-02T20:23:57Z",
        "updated_at": "2026-05-02T22:31:30Z",
        "closed_at": "2026-05-02T22:31:28Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/240",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/240",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/240.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/240.patch",
          "merged_at": "2026-05-02T22:31:28Z"
        },
        "body": "## Summary\n\nPrevention **A** and **D** from #233 punch list. Operator-facing docs only — no code or spec changes.\n\nThe v0.5.0 publish dispatch hit GitHub's Immutable Releases setting, the operator deleted the failed Release while debugging, and the \\`v0.5.0\\` tag was permanently burned. The v0.5.1 recovery release ([#236](https://github.com/Luis85/agentic-workflow/pull/236), shipped today) put the package back on GitHub Packages but forced a tag bump. This PR documents what would have prevented the cascade.\n\n## A — pre-condition\n\n\\`docs/release-operator-guide.md\\` §1 \"Before you start\" gains pre-condition 5:\n\n> **Repo Settings → General → Releases → \"Immutable releases\" is DISABLED.**\n\nwith the cause-and-effect explanation (UI-only beta; \\`/repos/{owner}/{repo}\\` API does not expose the setting today; readiness check cannot probe it until prevention E lands).\n\n\\`docs/specorator-product/operations.md\\` §\"Deployment And Publishing\" mirrors the rule for the broader operator runbook.\n\n## D — never delete an immutable Release\n\n\\`docs/release-operator-guide.md\\` gains:\n\n- **§6 rollback table** — new row for the immutable-asset-upload failure mode. Three recovery options in order: UI drag-drop, accept asset-less Release, supersede.\n- **§7.7** — full recovery procedure with the same three options plus what to do after.\n- **§10 \"Operator-facing GitHub API errors\"** — maps the three \\`gh\\` API 422 errors operators see during publish (\\`tag_name was used by an immutable release\\`, \\`Cannot upload assets to an immutable release\\`, \\`release already exists\\`) to the recovery sections.\n\n## Why no ADR\n\nThe rule is \"honour the existing ADR-0020 / SPEC-V05-005 contract\", not a new architectural decision. ADR-0020 §Errata already records the related code drift (closed today via #239 prevention F).\n\n## Test plan\n\n- [x] \\`npm run verify\\` green locally (25.1s; check:links validated all internal anchors)\n- [ ] Reviewer skims §1 pre-condition 5, §6 rollback table, §7.7, and §10 errors table for accuracy against #233 and the v0.5.0 retrospective\n\nRefs #233 prevention A + D.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/240/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/240/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25098819277,
      "node_id": "REFE_lADOSNUxQM8AAAABBHfqP88AAAAF2AGWzQ",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25098819277",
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
      "commit_id": "81f87b31d46cbab5b48f6cf0d95eedd899c17ddf",
      "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/81f87b31d46cbab5b48f6cf0d95eedd899c17ddf",
      "created_at": "2026-05-02T21:20:07Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/240",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/240/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/240/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/240/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/240",
        "id": 4369934911,
        "node_id": "PR_kwDOSNUxQM7Xr4m1",
        "number": 240,
        "title": "docs(release): add Immutable Releases pre-condition + recovery rule (#233)",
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
        "comments": 10,
        "created_at": "2026-05-02T20:23:57Z",
        "updated_at": "2026-05-02T22:31:30Z",
        "closed_at": "2026-05-02T22:31:28Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/240",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/240",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/240.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/240.patch",
          "merged_at": "2026-05-02T22:31:28Z"
        },
        "body": "## Summary\n\nPrevention **A** and **D** from #233 punch list. Operator-facing docs only — no code or spec changes.\n\nThe v0.5.0 publish dispatch hit GitHub's Immutable Releases setting, the operator deleted the failed Release while debugging, and the \\`v0.5.0\\` tag was permanently burned. The v0.5.1 recovery release ([#236](https://github.com/Luis85/agentic-workflow/pull/236), shipped today) put the package back on GitHub Packages but forced a tag bump. This PR documents what would have prevented the cascade.\n\n## A — pre-condition\n\n\\`docs/release-operator-guide.md\\` §1 \"Before you start\" gains pre-condition 5:\n\n> **Repo Settings → General → Releases → \"Immutable releases\" is DISABLED.**\n\nwith the cause-and-effect explanation (UI-only beta; \\`/repos/{owner}/{repo}\\` API does not expose the setting today; readiness check cannot probe it until prevention E lands).\n\n\\`docs/specorator-product/operations.md\\` §\"Deployment And Publishing\" mirrors the rule for the broader operator runbook.\n\n## D — never delete an immutable Release\n\n\\`docs/release-operator-guide.md\\` gains:\n\n- **§6 rollback table** — new row for the immutable-asset-upload failure mode. Three recovery options in order: UI drag-drop, accept asset-less Release, supersede.\n- **§7.7** — full recovery procedure with the same three options plus what to do after.\n- **§10 \"Operator-facing GitHub API errors\"** — maps the three \\`gh\\` API 422 errors operators see during publish (\\`tag_name was used by an immutable release\\`, \\`Cannot upload assets to an immutable release\\`, \\`release already exists\\`) to the recovery sections.\n\n## Why no ADR\n\nThe rule is \"honour the existing ADR-0020 / SPEC-V05-005 contract\", not a new architectural decision. ADR-0020 §Errata already records the related code drift (closed today via #239 prevention F).\n\n## Test plan\n\n- [x] \\`npm run verify\\` green locally (25.1s; check:links validated all internal anchors)\n- [ ] Reviewer skims §1 pre-condition 5, §6 rollback table, §7.7, and §10 errors table for accuracy against #233 and the v0.5.0 retrospective\n\nRefs #233 prevention A + D.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/240/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/240/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25098670453,
      "node_id": "SE_lADOSNUxQM8AAAABBHfqP88AAAAF1_9RdQ",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25098670453",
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
      "created_at": "2026-05-02T21:05:34Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/240",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/240/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/240/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/240/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/240",
        "id": 4369934911,
        "node_id": "PR_kwDOSNUxQM7Xr4m1",
        "number": 240,
        "title": "docs(release): add Immutable Releases pre-condition + recovery rule (#233)",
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
        "comments": 10,
        "created_at": "2026-05-02T20:23:57Z",
        "updated_at": "2026-05-02T22:31:30Z",
        "closed_at": "2026-05-02T22:31:28Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/240",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/240",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/240.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/240.patch",
          "merged_at": "2026-05-02T22:31:28Z"
        },
        "body": "## Summary\n\nPrevention **A** and **D** from #233 punch list. Operator-facing docs only — no code or spec changes.\n\nThe v0.5.0 publish dispatch hit GitHub's Immutable Releases setting, the operator deleted the failed Release while debugging, and the \\`v0.5.0\\` tag was permanently burned. The v0.5.1 recovery release ([#236](https://github.com/Luis85/agentic-workflow/pull/236), shipped today) put the package back on GitHub Packages but forced a tag bump. This PR documents what would have prevented the cascade.\n\n## A — pre-condition\n\n\\`docs/release-operator-guide.md\\` §1 \"Before you start\" gains pre-condition 5:\n\n> **Repo Settings → General → Releases → \"Immutable releases\" is DISABLED.**\n\nwith the cause-and-effect explanation (UI-only beta; \\`/repos/{owner}/{repo}\\` API does not expose the setting today; readiness check cannot probe it until prevention E lands).\n\n\\`docs/specorator-product/operations.md\\` §\"Deployment And Publishing\" mirrors the rule for the broader operator runbook.\n\n## D — never delete an immutable Release\n\n\\`docs/release-operator-guide.md\\` gains:\n\n- **§6 rollback table** — new row for the immutable-asset-upload failure mode. Three recovery options in order: UI drag-drop, accept asset-less Release, supersede.\n- **§7.7** — full recovery procedure with the same three options plus what to do after.\n- **§10 \"Operator-facing GitHub API errors\"** — maps the three \\`gh\\` API 422 errors operators see during publish (\\`tag_name was used by an immutable release\\`, \\`Cannot upload assets to an immutable release\\`, \\`release already exists\\`) to the recovery sections.\n\n## Why no ADR\n\nThe rule is \"honour the existing ADR-0020 / SPEC-V05-005 contract\", not a new architectural decision. ADR-0020 §Errata already records the related code drift (closed today via #239 prevention F).\n\n## Test plan\n\n- [x] \\`npm run verify\\` green locally (25.1s; check:links validated all internal anchors)\n- [ ] Reviewer skims §1 pre-condition 5, §6 rollback table, §7.7, and §10 errors table for accuracy against #233 and the v0.5.0 retrospective\n\nRefs #233 prevention A + D.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/240/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/240/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25098670446,
      "node_id": "MEE_lADOSNUxQM8AAAABBHfqP88AAAAF1_9Rbg",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25098670446",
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
      "created_at": "2026-05-02T21:05:34Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/240",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/240/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/240/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/240/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/240",
        "id": 4369934911,
        "node_id": "PR_kwDOSNUxQM7Xr4m1",
        "number": 240,
        "title": "docs(release): add Immutable Releases pre-condition + recovery rule (#233)",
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
        "comments": 10,
        "created_at": "2026-05-02T20:23:57Z",
        "updated_at": "2026-05-02T22:31:30Z",
        "closed_at": "2026-05-02T22:31:28Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/240",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/240",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/240.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/240.patch",
          "merged_at": "2026-05-02T22:31:28Z"
        },
        "body": "## Summary\n\nPrevention **A** and **D** from #233 punch list. Operator-facing docs only — no code or spec changes.\n\nThe v0.5.0 publish dispatch hit GitHub's Immutable Releases setting, the operator deleted the failed Release while debugging, and the \\`v0.5.0\\` tag was permanently burned. The v0.5.1 recovery release ([#236](https://github.com/Luis85/agentic-workflow/pull/236), shipped today) put the package back on GitHub Packages but forced a tag bump. This PR documents what would have prevented the cascade.\n\n## A — pre-condition\n\n\\`docs/release-operator-guide.md\\` §1 \"Before you start\" gains pre-condition 5:\n\n> **Repo Settings → General → Releases → \"Immutable releases\" is DISABLED.**\n\nwith the cause-and-effect explanation (UI-only beta; \\`/repos/{owner}/{repo}\\` API does not expose the setting today; readiness check cannot probe it until prevention E lands).\n\n\\`docs/specorator-product/operations.md\\` §\"Deployment And Publishing\" mirrors the rule for the broader operator runbook.\n\n## D — never delete an immutable Release\n\n\\`docs/release-operator-guide.md\\` gains:\n\n- **§6 rollback table** — new row for the immutable-asset-upload failure mode. Three recovery options in order: UI drag-drop, accept asset-less Release, supersede.\n- **§7.7** — full recovery procedure with the same three options plus what to do after.\n- **§10 \"Operator-facing GitHub API errors\"** — maps the three \\`gh\\` API 422 errors operators see during publish (\\`tag_name was used by an immutable release\\`, \\`Cannot upload assets to an immutable release\\`, \\`release already exists\\`) to the recovery sections.\n\n## Why no ADR\n\nThe rule is \"honour the existing ADR-0020 / SPEC-V05-005 contract\", not a new architectural decision. ADR-0020 §Errata already records the related code drift (closed today via #239 prevention F).\n\n## Test plan\n\n- [x] \\`npm run verify\\` green locally (25.1s; check:links validated all internal anchors)\n- [ ] Reviewer skims §1 pre-condition 5, §6 rollback table, §7.7, and §10 errors table for accuracy against #233 and the v0.5.0 retrospective\n\nRefs #233 prevention A + D.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/240/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/240/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25098669631,
      "node_id": "REFE_lADOSNUxQM8AAAABBHfqP88AAAAF1_9OPw",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25098669631",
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
      "commit_id": "365de92e09d9e94c1ea0e008d9ff5bd8bb037e67",
      "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/365de92e09d9e94c1ea0e008d9ff5bd8bb037e67",
      "created_at": "2026-05-02T21:05:29Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/240",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/240/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/240/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/240/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/240",
        "id": 4369934911,
        "node_id": "PR_kwDOSNUxQM7Xr4m1",
        "number": 240,
        "title": "docs(release): add Immutable Releases pre-condition + recovery rule (#233)",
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
        "comments": 10,
        "created_at": "2026-05-02T20:23:57Z",
        "updated_at": "2026-05-02T22:31:30Z",
        "closed_at": "2026-05-02T22:31:28Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/240",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/240",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/240.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/240.patch",
          "merged_at": "2026-05-02T22:31:28Z"
        },
        "body": "## Summary\n\nPrevention **A** and **D** from #233 punch list. Operator-facing docs only — no code or spec changes.\n\nThe v0.5.0 publish dispatch hit GitHub's Immutable Releases setting, the operator deleted the failed Release while debugging, and the \\`v0.5.0\\` tag was permanently burned. The v0.5.1 recovery release ([#236](https://github.com/Luis85/agentic-workflow/pull/236), shipped today) put the package back on GitHub Packages but forced a tag bump. This PR documents what would have prevented the cascade.\n\n## A — pre-condition\n\n\\`docs/release-operator-guide.md\\` §1 \"Before you start\" gains pre-condition 5:\n\n> **Repo Settings → General → Releases → \"Immutable releases\" is DISABLED.**\n\nwith the cause-and-effect explanation (UI-only beta; \\`/repos/{owner}/{repo}\\` API does not expose the setting today; readiness check cannot probe it until prevention E lands).\n\n\\`docs/specorator-product/operations.md\\` §\"Deployment And Publishing\" mirrors the rule for the broader operator runbook.\n\n## D — never delete an immutable Release\n\n\\`docs/release-operator-guide.md\\` gains:\n\n- **§6 rollback table** — new row for the immutable-asset-upload failure mode. Three recovery options in order: UI drag-drop, accept asset-less Release, supersede.\n- **§7.7** — full recovery procedure with the same three options plus what to do after.\n- **§10 \"Operator-facing GitHub API errors\"** — maps the three \\`gh\\` API 422 errors operators see during publish (\\`tag_name was used by an immutable release\\`, \\`Cannot upload assets to an immutable release\\`, \\`release already exists\\`) to the recovery sections.\n\n## Why no ADR\n\nThe rule is \"honour the existing ADR-0020 / SPEC-V05-005 contract\", not a new architectural decision. ADR-0020 §Errata already records the related code drift (closed today via #239 prevention F).\n\n## Test plan\n\n- [x] \\`npm run verify\\` green locally (25.1s; check:links validated all internal anchors)\n- [ ] Reviewer skims §1 pre-condition 5, §6 rollback table, §7.7, and §10 errors table for accuracy against #233 and the v0.5.0 retrospective\n\nRefs #233 prevention A + D.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/240/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/240/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25098466701,
      "node_id": "SE_lADOSNUxQM8AAAABBHfqP88AAAAF1_w1jQ",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25098466701",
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
      "created_at": "2026-05-02T20:44:21Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/240",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/240/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/240/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/240/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/240",
        "id": 4369934911,
        "node_id": "PR_kwDOSNUxQM7Xr4m1",
        "number": 240,
        "title": "docs(release): add Immutable Releases pre-condition + recovery rule (#233)",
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
        "comments": 10,
        "created_at": "2026-05-02T20:23:57Z",
        "updated_at": "2026-05-02T22:31:30Z",
        "closed_at": "2026-05-02T22:31:28Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/240",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/240",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/240.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/240.patch",
          "merged_at": "2026-05-02T22:31:28Z"
        },
        "body": "## Summary\n\nPrevention **A** and **D** from #233 punch list. Operator-facing docs only — no code or spec changes.\n\nThe v0.5.0 publish dispatch hit GitHub's Immutable Releases setting, the operator deleted the failed Release while debugging, and the \\`v0.5.0\\` tag was permanently burned. The v0.5.1 recovery release ([#236](https://github.com/Luis85/agentic-workflow/pull/236), shipped today) put the package back on GitHub Packages but forced a tag bump. This PR documents what would have prevented the cascade.\n\n## A — pre-condition\n\n\\`docs/release-operator-guide.md\\` §1 \"Before you start\" gains pre-condition 5:\n\n> **Repo Settings → General → Releases → \"Immutable releases\" is DISABLED.**\n\nwith the cause-and-effect explanation (UI-only beta; \\`/repos/{owner}/{repo}\\` API does not expose the setting today; readiness check cannot probe it until prevention E lands).\n\n\\`docs/specorator-product/operations.md\\` §\"Deployment And Publishing\" mirrors the rule for the broader operator runbook.\n\n## D — never delete an immutable Release\n\n\\`docs/release-operator-guide.md\\` gains:\n\n- **§6 rollback table** — new row for the immutable-asset-upload failure mode. Three recovery options in order: UI drag-drop, accept asset-less Release, supersede.\n- **§7.7** — full recovery procedure with the same three options plus what to do after.\n- **§10 \"Operator-facing GitHub API errors\"** — maps the three \\`gh\\` API 422 errors operators see during publish (\\`tag_name was used by an immutable release\\`, \\`Cannot upload assets to an immutable release\\`, \\`release already exists\\`) to the recovery sections.\n\n## Why no ADR\n\nThe rule is \"honour the existing ADR-0020 / SPEC-V05-005 contract\", not a new architectural decision. ADR-0020 §Errata already records the related code drift (closed today via #239 prevention F).\n\n## Test plan\n\n- [x] \\`npm run verify\\` green locally (25.1s; check:links validated all internal anchors)\n- [ ] Reviewer skims §1 pre-condition 5, §6 rollback table, §7.7, and §10 errors table for accuracy against #233 and the v0.5.0 retrospective\n\nRefs #233 prevention A + D.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/240/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/240/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25098466693,
      "node_id": "MEE_lADOSNUxQM8AAAABBHfqP88AAAAF1_w1hQ",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25098466693",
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
      "created_at": "2026-05-02T20:44:21Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/240",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/240/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/240/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/240/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/240",
        "id": 4369934911,
        "node_id": "PR_kwDOSNUxQM7Xr4m1",
        "number": 240,
        "title": "docs(release): add Immutable Releases pre-condition + recovery rule (#233)",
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
        "comments": 10,
        "created_at": "2026-05-02T20:23:57Z",
        "updated_at": "2026-05-02T22:31:30Z",
        "closed_at": "2026-05-02T22:31:28Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/240",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/240",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/240.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/240.patch",
          "merged_at": "2026-05-02T22:31:28Z"
        },
        "body": "## Summary\n\nPrevention **A** and **D** from #233 punch list. Operator-facing docs only — no code or spec changes.\n\nThe v0.5.0 publish dispatch hit GitHub's Immutable Releases setting, the operator deleted the failed Release while debugging, and the \\`v0.5.0\\` tag was permanently burned. The v0.5.1 recovery release ([#236](https://github.com/Luis85/agentic-workflow/pull/236), shipped today) put the package back on GitHub Packages but forced a tag bump. This PR documents what would have prevented the cascade.\n\n## A — pre-condition\n\n\\`docs/release-operator-guide.md\\` §1 \"Before you start\" gains pre-condition 5:\n\n> **Repo Settings → General → Releases → \"Immutable releases\" is DISABLED.**\n\nwith the cause-and-effect explanation (UI-only beta; \\`/repos/{owner}/{repo}\\` API does not expose the setting today; readiness check cannot probe it until prevention E lands).\n\n\\`docs/specorator-product/operations.md\\` §\"Deployment And Publishing\" mirrors the rule for the broader operator runbook.\n\n## D — never delete an immutable Release\n\n\\`docs/release-operator-guide.md\\` gains:\n\n- **§6 rollback table** — new row for the immutable-asset-upload failure mode. Three recovery options in order: UI drag-drop, accept asset-less Release, supersede.\n- **§7.7** — full recovery procedure with the same three options plus what to do after.\n- **§10 \"Operator-facing GitHub API errors\"** — maps the three \\`gh\\` API 422 errors operators see during publish (\\`tag_name was used by an immutable release\\`, \\`Cannot upload assets to an immutable release\\`, \\`release already exists\\`) to the recovery sections.\n\n## Why no ADR\n\nThe rule is \"honour the existing ADR-0020 / SPEC-V05-005 contract\", not a new architectural decision. ADR-0020 §Errata already records the related code drift (closed today via #239 prevention F).\n\n## Test plan\n\n- [x] \\`npm run verify\\` green locally (25.1s; check:links validated all internal anchors)\n- [ ] Reviewer skims §1 pre-condition 5, §6 rollback table, §7.7, and §10 errors table for accuracy against #233 and the v0.5.0 retrospective\n\nRefs #233 prevention A + D.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/240/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/240/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25098451330,
      "node_id": "REFE_lADOSNUxQM8AAAABBHfqP88AAAAF1_v5gg",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25098451330",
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
      "commit_id": "314f5604573f051e0ac9fa3973f5d8450358060b",
      "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/314f5604573f051e0ac9fa3973f5d8450358060b",
      "created_at": "2026-05-02T20:42:47Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/240",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/240/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/240/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/240/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/240",
        "id": 4369934911,
        "node_id": "PR_kwDOSNUxQM7Xr4m1",
        "number": 240,
        "title": "docs(release): add Immutable Releases pre-condition + recovery rule (#233)",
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
        "comments": 10,
        "created_at": "2026-05-02T20:23:57Z",
        "updated_at": "2026-05-02T22:31:30Z",
        "closed_at": "2026-05-02T22:31:28Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/240",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/240",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/240.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/240.patch",
          "merged_at": "2026-05-02T22:31:28Z"
        },
        "body": "## Summary\n\nPrevention **A** and **D** from #233 punch list. Operator-facing docs only — no code or spec changes.\n\nThe v0.5.0 publish dispatch hit GitHub's Immutable Releases setting, the operator deleted the failed Release while debugging, and the \\`v0.5.0\\` tag was permanently burned. The v0.5.1 recovery release ([#236](https://github.com/Luis85/agentic-workflow/pull/236), shipped today) put the package back on GitHub Packages but forced a tag bump. This PR documents what would have prevented the cascade.\n\n## A — pre-condition\n\n\\`docs/release-operator-guide.md\\` §1 \"Before you start\" gains pre-condition 5:\n\n> **Repo Settings → General → Releases → \"Immutable releases\" is DISABLED.**\n\nwith the cause-and-effect explanation (UI-only beta; \\`/repos/{owner}/{repo}\\` API does not expose the setting today; readiness check cannot probe it until prevention E lands).\n\n\\`docs/specorator-product/operations.md\\` §\"Deployment And Publishing\" mirrors the rule for the broader operator runbook.\n\n## D — never delete an immutable Release\n\n\\`docs/release-operator-guide.md\\` gains:\n\n- **§6 rollback table** — new row for the immutable-asset-upload failure mode. Three recovery options in order: UI drag-drop, accept asset-less Release, supersede.\n- **§7.7** — full recovery procedure with the same three options plus what to do after.\n- **§10 \"Operator-facing GitHub API errors\"** — maps the three \\`gh\\` API 422 errors operators see during publish (\\`tag_name was used by an immutable release\\`, \\`Cannot upload assets to an immutable release\\`, \\`release already exists\\`) to the recovery sections.\n\n## Why no ADR\n\nThe rule is \"honour the existing ADR-0020 / SPEC-V05-005 contract\", not a new architectural decision. ADR-0020 §Errata already records the related code drift (closed today via #239 prevention F).\n\n## Test plan\n\n- [x] \\`npm run verify\\` green locally (25.1s; check:links validated all internal anchors)\n- [ ] Reviewer skims §1 pre-condition 5, §6 rollback table, §7.7, and §10 errors table for accuracy against #233 and the v0.5.0 retrospective\n\nRefs #233 prevention A + D.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/240/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/240/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25098388475,
      "node_id": "SE_lADOSNUxQM8AAAABBHfqP88AAAAF1_sD-w",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25098388475",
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
      "created_at": "2026-05-02T20:36:11Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/240",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/240/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/240/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/240/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/240",
        "id": 4369934911,
        "node_id": "PR_kwDOSNUxQM7Xr4m1",
        "number": 240,
        "title": "docs(release): add Immutable Releases pre-condition + recovery rule (#233)",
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
        "comments": 10,
        "created_at": "2026-05-02T20:23:57Z",
        "updated_at": "2026-05-02T22:31:30Z",
        "closed_at": "2026-05-02T22:31:28Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/240",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/240",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/240.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/240.patch",
          "merged_at": "2026-05-02T22:31:28Z"
        },
        "body": "## Summary\n\nPrevention **A** and **D** from #233 punch list. Operator-facing docs only — no code or spec changes.\n\nThe v0.5.0 publish dispatch hit GitHub's Immutable Releases setting, the operator deleted the failed Release while debugging, and the \\`v0.5.0\\` tag was permanently burned. The v0.5.1 recovery release ([#236](https://github.com/Luis85/agentic-workflow/pull/236), shipped today) put the package back on GitHub Packages but forced a tag bump. This PR documents what would have prevented the cascade.\n\n## A — pre-condition\n\n\\`docs/release-operator-guide.md\\` §1 \"Before you start\" gains pre-condition 5:\n\n> **Repo Settings → General → Releases → \"Immutable releases\" is DISABLED.**\n\nwith the cause-and-effect explanation (UI-only beta; \\`/repos/{owner}/{repo}\\` API does not expose the setting today; readiness check cannot probe it until prevention E lands).\n\n\\`docs/specorator-product/operations.md\\` §\"Deployment And Publishing\" mirrors the rule for the broader operator runbook.\n\n## D — never delete an immutable Release\n\n\\`docs/release-operator-guide.md\\` gains:\n\n- **§6 rollback table** — new row for the immutable-asset-upload failure mode. Three recovery options in order: UI drag-drop, accept asset-less Release, supersede.\n- **§7.7** — full recovery procedure with the same three options plus what to do after.\n- **§10 \"Operator-facing GitHub API errors\"** — maps the three \\`gh\\` API 422 errors operators see during publish (\\`tag_name was used by an immutable release\\`, \\`Cannot upload assets to an immutable release\\`, \\`release already exists\\`) to the recovery sections.\n\n## Why no ADR\n\nThe rule is \"honour the existing ADR-0020 / SPEC-V05-005 contract\", not a new architectural decision. ADR-0020 §Errata already records the related code drift (closed today via #239 prevention F).\n\n## Test plan\n\n- [x] \\`npm run verify\\` green locally (25.1s; check:links validated all internal anchors)\n- [ ] Reviewer skims §1 pre-condition 5, §6 rollback table, §7.7, and §10 errors table for accuracy against #233 and the v0.5.0 retrospective\n\nRefs #233 prevention A + D.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/240/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/240/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25098388459,
      "node_id": "MEE_lADOSNUxQM8AAAABBHfqP88AAAAF1_sD6w",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25098388459",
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
      "created_at": "2026-05-02T20:36:11Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/240",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/240/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/240/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/240/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/240",
        "id": 4369934911,
        "node_id": "PR_kwDOSNUxQM7Xr4m1",
        "number": 240,
        "title": "docs(release): add Immutable Releases pre-condition + recovery rule (#233)",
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
        "comments": 10,
        "created_at": "2026-05-02T20:23:57Z",
        "updated_at": "2026-05-02T22:31:30Z",
        "closed_at": "2026-05-02T22:31:28Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/240",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/240",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/240.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/240.patch",
          "merged_at": "2026-05-02T22:31:28Z"
        },
        "body": "## Summary\n\nPrevention **A** and **D** from #233 punch list. Operator-facing docs only — no code or spec changes.\n\nThe v0.5.0 publish dispatch hit GitHub's Immutable Releases setting, the operator deleted the failed Release while debugging, and the \\`v0.5.0\\` tag was permanently burned. The v0.5.1 recovery release ([#236](https://github.com/Luis85/agentic-workflow/pull/236), shipped today) put the package back on GitHub Packages but forced a tag bump. This PR documents what would have prevented the cascade.\n\n## A — pre-condition\n\n\\`docs/release-operator-guide.md\\` §1 \"Before you start\" gains pre-condition 5:\n\n> **Repo Settings → General → Releases → \"Immutable releases\" is DISABLED.**\n\nwith the cause-and-effect explanation (UI-only beta; \\`/repos/{owner}/{repo}\\` API does not expose the setting today; readiness check cannot probe it until prevention E lands).\n\n\\`docs/specorator-product/operations.md\\` §\"Deployment And Publishing\" mirrors the rule for the broader operator runbook.\n\n## D — never delete an immutable Release\n\n\\`docs/release-operator-guide.md\\` gains:\n\n- **§6 rollback table** — new row for the immutable-asset-upload failure mode. Three recovery options in order: UI drag-drop, accept asset-less Release, supersede.\n- **§7.7** — full recovery procedure with the same three options plus what to do after.\n- **§10 \"Operator-facing GitHub API errors\"** — maps the three \\`gh\\` API 422 errors operators see during publish (\\`tag_name was used by an immutable release\\`, \\`Cannot upload assets to an immutable release\\`, \\`release already exists\\`) to the recovery sections.\n\n## Why no ADR\n\nThe rule is \"honour the existing ADR-0020 / SPEC-V05-005 contract\", not a new architectural decision. ADR-0020 §Errata already records the related code drift (closed today via #239 prevention F).\n\n## Test plan\n\n- [x] \\`npm run verify\\` green locally (25.1s; check:links validated all internal anchors)\n- [ ] Reviewer skims §1 pre-condition 5, §6 rollback table, §7.7, and §10 errors table for accuracy against #233 and the v0.5.0 retrospective\n\nRefs #233 prevention A + D.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/240/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/240/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25098387392,
      "node_id": "REFE_lADOSNUxQM8AAAABBHfqP88AAAAF1_r_wA",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25098387392",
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
      "commit_id": "998fa80d4700bee9c5602df78840712992145d6d",
      "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/998fa80d4700bee9c5602df78840712992145d6d",
      "created_at": "2026-05-02T20:36:06Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/240",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/240/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/240/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/240/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/240",
        "id": 4369934911,
        "node_id": "PR_kwDOSNUxQM7Xr4m1",
        "number": 240,
        "title": "docs(release): add Immutable Releases pre-condition + recovery rule (#233)",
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
        "comments": 10,
        "created_at": "2026-05-02T20:23:57Z",
        "updated_at": "2026-05-02T22:31:30Z",
        "closed_at": "2026-05-02T22:31:28Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/240",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/240",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/240.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/240.patch",
          "merged_at": "2026-05-02T22:31:28Z"
        },
        "body": "## Summary\n\nPrevention **A** and **D** from #233 punch list. Operator-facing docs only — no code or spec changes.\n\nThe v0.5.0 publish dispatch hit GitHub's Immutable Releases setting, the operator deleted the failed Release while debugging, and the \\`v0.5.0\\` tag was permanently burned. The v0.5.1 recovery release ([#236](https://github.com/Luis85/agentic-workflow/pull/236), shipped today) put the package back on GitHub Packages but forced a tag bump. This PR documents what would have prevented the cascade.\n\n## A — pre-condition\n\n\\`docs/release-operator-guide.md\\` §1 \"Before you start\" gains pre-condition 5:\n\n> **Repo Settings → General → Releases → \"Immutable releases\" is DISABLED.**\n\nwith the cause-and-effect explanation (UI-only beta; \\`/repos/{owner}/{repo}\\` API does not expose the setting today; readiness check cannot probe it until prevention E lands).\n\n\\`docs/specorator-product/operations.md\\` §\"Deployment And Publishing\" mirrors the rule for the broader operator runbook.\n\n## D — never delete an immutable Release\n\n\\`docs/release-operator-guide.md\\` gains:\n\n- **§6 rollback table** — new row for the immutable-asset-upload failure mode. Three recovery options in order: UI drag-drop, accept asset-less Release, supersede.\n- **§7.7** — full recovery procedure with the same three options plus what to do after.\n- **§10 \"Operator-facing GitHub API errors\"** — maps the three \\`gh\\` API 422 errors operators see during publish (\\`tag_name was used by an immutable release\\`, \\`Cannot upload assets to an immutable release\\`, \\`release already exists\\`) to the recovery sections.\n\n## Why no ADR\n\nThe rule is \"honour the existing ADR-0020 / SPEC-V05-005 contract\", not a new architectural decision. ADR-0020 §Errata already records the related code drift (closed today via #239 prevention F).\n\n## Test plan\n\n- [x] \\`npm run verify\\` green locally (25.1s; check:links validated all internal anchors)\n- [ ] Reviewer skims §1 pre-condition 5, §6 rollback table, §7.7, and §10 errors table for accuracy against #233 and the v0.5.0 retrospective\n\nRefs #233 prevention A + D.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/240/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/240/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    }
  ],
  "reviews": [
    {
      "id": 4215473491,
      "node_id": "PRR_kwDOSNUxQM77QwVT",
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
      "body": "\n### 💡 Codex Review\n\nHere are some automated review suggestions for this pull request.\n\n**Reviewed commit:** `77fce39907`\n    \n\n<details> <summary>ℹ️ About Codex in GitHub</summary>\n<br/>\n\n[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you\n- Open a pull request for review\n- Mark a draft as ready\n- Comment \"@codex review\".\n\nIf Codex has suggestions, it will comment; otherwise it will react with 👍.\n\n\n\n\nCodex can also answer questions or update the PR. Try commenting \"@codex address that feedback\".\n            \n</details>",
      "state": "COMMENTED",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/240#pullrequestreview-4215473491",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/240",
      "author_association": "NONE",
      "_links": {
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/240#pullrequestreview-4215473491"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/240"
        }
      },
      "submitted_at": "2026-05-02T20:26:20Z",
      "commit_id": "77fce39907d63a3c2bc61b24ea26ecd627c5a69c"
    },
    {
      "id": 4215488931,
      "node_id": "PRR_kwDOSNUxQM77Q0Gj",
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
      "body": "\n### 💡 Codex Review\n\nHere are some automated review suggestions for this pull request.\n\n**Reviewed commit:** `998fa80d47`\n    \n\n<details> <summary>ℹ️ About Codex in GitHub</summary>\n<br/>\n\n[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you\n- Open a pull request for review\n- Mark a draft as ready\n- Comment \"@codex review\".\n\nIf Codex has suggestions, it will comment; otherwise it will react with 👍.\n\n\n\n\nCodex can also answer questions or update the PR. Try commenting \"@codex address that feedback\".\n            \n</details>",
      "state": "COMMENTED",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/240#pullrequestreview-4215488931",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/240",
      "author_association": "NONE",
      "_links": {
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/240#pullrequestreview-4215488931"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/240"
        }
      },
      "submitted_at": "2026-05-02T20:38:21Z",
      "commit_id": "998fa80d4700bee9c5602df78840712992145d6d"
    },
    {
      "id": 4215496148,
      "node_id": "PRR_kwDOSNUxQM77Q13U",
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
      "body": "\n### 💡 Codex Review\n\nHere are some automated review suggestions for this pull request.\n\n**Reviewed commit:** `314f560457`\n    \n\n<details> <summary>ℹ️ About Codex in GitHub</summary>\n<br/>\n\n[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you\n- Open a pull request for review\n- Mark a draft as ready\n- Comment \"@codex review\".\n\nIf Codex has suggestions, it will comment; otherwise it will react with 👍.\n\n\n\n\nCodex can also answer questions or update the PR. Try commenting \"@codex address that feedback\".\n            \n</details>",
      "state": "COMMENTED",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/240#pullrequestreview-4215496148",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/240",
      "author_association": "NONE",
      "_links": {
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/240#pullrequestreview-4215496148"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/240"
        }
      },
      "submitted_at": "2026-05-02T20:47:21Z",
      "commit_id": "314f5604573f051e0ac9fa3973f5d8450358060b"
    },
    {
      "id": 4215514681,
      "node_id": "PRR_kwDOSNUxQM77Q6Y5",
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
      "body": "\n### 💡 Codex Review\n\nHere are some automated review suggestions for this pull request.\n\n**Reviewed commit:** `365de92e09`\n    \n\n<details> <summary>ℹ️ About Codex in GitHub</summary>\n<br/>\n\n[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you\n- Open a pull request for review\n- Mark a draft as ready\n- Comment \"@codex review\".\n\nIf Codex has suggestions, it will comment; otherwise it will react with 👍.\n\n\n\n\nCodex can also answer questions or update the PR. Try commenting \"@codex address that feedback\".\n            \n</details>",
      "state": "COMMENTED",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/240#pullrequestreview-4215514681",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/240",
      "author_association": "NONE",
      "_links": {
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/240#pullrequestreview-4215514681"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/240"
        }
      },
      "submitted_at": "2026-05-02T21:08:39Z",
      "commit_id": "365de92e09d9e94c1ea0e008d9ff5bd8bb037e67"
    },
    {
      "id": 4215526129,
      "node_id": "PRR_kwDOSNUxQM77Q9Lx",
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
      "body": "\n### 💡 Codex Review\n\nHere are some automated review suggestions for this pull request.\n\n**Reviewed commit:** `81f87b31d4`\n    \n\n<details> <summary>ℹ️ About Codex in GitHub</summary>\n<br/>\n\n[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you\n- Open a pull request for review\n- Mark a draft as ready\n- Comment \"@codex review\".\n\nIf Codex has suggestions, it will comment; otherwise it will react with 👍.\n\n\n\n\nCodex can also answer questions or update the PR. Try commenting \"@codex address that feedback\".\n            \n</details>",
      "state": "COMMENTED",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/240#pullrequestreview-4215526129",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/240",
      "author_association": "NONE",
      "_links": {
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/240#pullrequestreview-4215526129"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/240"
        }
      },
      "submitted_at": "2026-05-02T21:22:11Z",
      "commit_id": "81f87b31d46cbab5b48f6cf0d95eedd899c17ddf"
    },
    {
      "id": 4215534401,
      "node_id": "PRR_kwDOSNUxQM77Q_NB",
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
      "body": "\n### 💡 Codex Review\n\nHere are some automated review suggestions for this pull request.\n\n**Reviewed commit:** `9e1074a023`\n    \n\n<details> <summary>ℹ️ About Codex in GitHub</summary>\n<br/>\n\n[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you\n- Open a pull request for review\n- Mark a draft as ready\n- Comment \"@codex review\".\n\nIf Codex has suggestions, it will comment; otherwise it will react with 👍.\n\n\n\n\nCodex can also answer questions or update the PR. Try commenting \"@codex address that feedback\".\n            \n</details>",
      "state": "COMMENTED",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/240#pullrequestreview-4215534401",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/240",
      "author_association": "NONE",
      "_links": {
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/240#pullrequestreview-4215534401"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/240"
        }
      },
      "submitted_at": "2026-05-02T21:33:08Z",
      "commit_id": "9e1074a023ae1bd160f30cd20663b4c2c8a017d6"
    },
    {
      "id": 4215550245,
      "node_id": "PRR_kwDOSNUxQM77RDEl",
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
      "body": "\n### 💡 Codex Review\n\nHere are some automated review suggestions for this pull request.\n\n**Reviewed commit:** `d2e8daf0d8`\n    \n\n<details> <summary>ℹ️ About Codex in GitHub</summary>\n<br/>\n\n[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you\n- Open a pull request for review\n- Mark a draft as ready\n- Comment \"@codex review\".\n\nIf Codex has suggestions, it will comment; otherwise it will react with 👍.\n\n\n\n\nCodex can also answer questions or update the PR. Try commenting \"@codex address that feedback\".\n            \n</details>",
      "state": "COMMENTED",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/240#pullrequestreview-4215550245",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/240",
      "author_association": "NONE",
      "_links": {
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/240#pullrequestreview-4215550245"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/240"
        }
      },
      "submitted_at": "2026-05-02T21:40:47Z",
      "commit_id": "d2e8daf0d8c61dbe8add3dc4d61e1c2aa79b659e"
    },
    {
      "id": 4215559689,
      "node_id": "PRR_kwDOSNUxQM77RFYJ",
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
      "body": "\n### 💡 Codex Review\n\nHere are some automated review suggestions for this pull request.\n\n**Reviewed commit:** `4394f5b172`\n    \n\n<details> <summary>ℹ️ About Codex in GitHub</summary>\n<br/>\n\n[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you\n- Open a pull request for review\n- Mark a draft as ready\n- Comment \"@codex review\".\n\nIf Codex has suggestions, it will comment; otherwise it will react with 👍.\n\n\n\n\nCodex can also answer questions or update the PR. Try commenting \"@codex address that feedback\".\n            \n</details>",
      "state": "COMMENTED",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/240#pullrequestreview-4215559689",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/240",
      "author_association": "NONE",
      "_links": {
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/240#pullrequestreview-4215559689"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/240"
        }
      },
      "submitted_at": "2026-05-02T21:51:13Z",
      "commit_id": "4394f5b172662c07dba7e390ed91976b943f8913"
    },
    {
      "id": 4215569647,
      "node_id": "PRR_kwDOSNUxQM77RHzv",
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
      "body": "\n### 💡 Codex Review\n\nHere are some automated review suggestions for this pull request.\n\n**Reviewed commit:** `81b6272e34`\n    \n\n<details> <summary>ℹ️ About Codex in GitHub</summary>\n<br/>\n\n[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you\n- Open a pull request for review\n- Mark a draft as ready\n- Comment \"@codex review\".\n\nIf Codex has suggestions, it will comment; otherwise it will react with 👍.\n\n\n\n\nCodex can also answer questions or update the PR. Try commenting \"@codex address that feedback\".\n            \n</details>",
      "state": "COMMENTED",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/240#pullrequestreview-4215569647",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/240",
      "author_association": "NONE",
      "_links": {
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/240#pullrequestreview-4215569647"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/240"
        }
      },
      "submitted_at": "2026-05-02T22:02:38Z",
      "commit_id": "81b6272e34fd5d9f14df04c3f8cd928bb6ecb037"
    }
  ],
  "reviewComments": [
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3177176138",
      "pull_request_review_id": 4215473491,
      "id": 3177176138,
      "node_id": "PRRC_kwDOSNUxQM69X9xK",
      "diff_hunk": "@@ -284,6 +286,20 @@ If a Layer 1 quality signal is genuinely not available (e.g. v0.4 maturity evide\n \n A waiver with no recorded justification is a release defect.\n \n+### 7.7 Asset upload refused on an immutable Release\n+\n+Symptom: `gh release create` succeeded but `gh release upload` (or the workflow's \"Attach release asset\" step) fails with `Cannot upload assets to an immutable release` or HTTP 422 `tag_name was used by an immutable release`. Cause: Repo Setting → \"Immutable releases\" was on at dispatch time and §1 pre-condition 5 was not honoured.\n+\n+**Do not delete the Release.** Deleting an immutable Release permanently burns the tag — see §6 rollback table for why and what that costs.\n+\n+Recovery options, in order of preference:\n+\n+1. **Attach the asset via the GitHub UI.** Navigate to the Release page, drag the candidate tarball (the byte-equivalent output of `npm run build:release-archive` followed by `npm pack ./.release-staging`, see §7.1 step 2 for the recipe) onto the Release. The UI sometimes bypasses the API's immutability check. If it succeeds, the Release is complete and the dispatch counts as recovered.",
      "path": "docs/release-operator-guide.md",
      "commit_id": "77fce39907d63a3c2bc61b24ea26ecd627c5a69c",
      "original_commit_id": "77fce39907d63a3c2bc61b24ea26ecd627c5a69c",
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
      "body": "**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Remove impossible UI-upload recovery for immutable releases**\n\nThis recovery step is documented as the first-choice fix, but for a **published** immutable release GitHub explicitly blocks asset changes, so UI drag-drop cannot succeed in that state. GitHub’s immutable-release contract says release assets cannot be modified/deleted after publication, and the `gh release create` docs note assets must be attached while the release is still a draft. In an incident where asset upload failed due to immutability, sending operators to try UI upload first creates a dead-end and delays the only viable recoveries (asset-less acceptance or superseding tag).\n\nUseful? React with 👍 / 👎.",
      "created_at": "2026-05-02T20:26:20Z",
      "updated_at": "2026-05-02T20:26:20Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/240#discussion_r3177176138",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/240",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3177176138"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/240#discussion_r3177176138"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/240"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3177176138/reactions",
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
      "original_line": 297,
      "side": "RIGHT",
      "author_association": "NONE",
      "original_position": 31,
      "position": 1,
      "subject_type": "line"
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3177193057",
      "pull_request_review_id": 4215488931,
      "id": 3177193057,
      "node_id": "PRRC_kwDOSNUxQM69YB5h",
      "diff_hunk": "@@ -24,8 +24,9 @@ You should already have:\n 2. The canonical tag `vX.Y.Z` cut on `main` after the merge (never on the release branch). The workflow uses `gh release create … --verify-tag` and refuses to fall back to auto-tagging.\n 3. Green v0.4 quality signals available to the readiness check, surfaced through the `RELEASE_*` repository variables (or an explicit operator waiver via `RELEASE_QUALITY_WAIVER`). See `scripts/lib/release-readiness.ts` (`QualitySignals`) for the contract.\n 4. A GitHub Packages publish credential available to the workflow as `GITHUB_TOKEN` with `packages: write` already declared at the workflow level ([NFR-V05-001](../specs/version-0-5-plan/requirements.md)).\n+5. **Repo Settings → General → Releases → \"Immutable releases\" is DISABLED.** When the setting is on, GitHub auto-flags every new Release immutable. If asset upload then fails — or the operator deletes the Release — the tag is **permanently burned**: the GitHub API returns HTTP 422 `tag_name was used by an immutable release` to every later attempt to host a Release on that tag, including a fresh draft. The v0.5.0 publish dispatch hit exactly this and forced the v0.5.1 recovery release ([#233](https://github.com/Luis85/agentic-workflow/issues/233); incident timeline in `specs/version-0-5-plan/retrospective.md` §Incident).\n \n-If any of these is missing, **stop**. The readiness check will fail closed (preferred), but the operator should not paper over a missing precondition by retrying.\n+If any of items 1–4 is missing, **stop**. The readiness check will fail closed (preferred). Item 5 is *not* enforced by the readiness check today — the GitHub `/repos/{owner}/{repo}` API does not surface the Immutable Releases setting (UI-only beta) — so the operator owns this pre-condition. Verify it by hand before every dispatch until prevention E from #233 lands a probe via the most-recent-Release `immutable` flag.",
      "path": "docs/release-operator-guide.md",
      "commit_id": "998fa80d4700bee9c5602df78840712992145d6d",
      "original_commit_id": "998fa80d4700bee9c5602df78840712992145d6d",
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
      "body": "**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Update immutable-release probe guidance to use REST endpoint**\n\nThis new guidance says the readiness check cannot probe immutable-release status because it is “UI-only” and not exposed by `/repos/{owner}/{repo}`, but GitHub now documents repository-level REST endpoints for this (`GET /repos/{owner}/{repo}/immutable-releases`, plus enable/disable). Treating the setting as unprobeable keeps a critical safety gate manual-only and leaves operators with inaccurate runbook instructions for preventing tag burn incidents.\n\nUseful? React with 👍 / 👎.",
      "created_at": "2026-05-02T20:38:21Z",
      "updated_at": "2026-05-02T20:38:21Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/240#discussion_r3177193057",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/240",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3177193057"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/240#discussion_r3177193057"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/240"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3177193057/reactions",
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
      "original_line": 29,
      "side": "RIGHT",
      "author_association": "NONE",
      "original_position": 7,
      "position": 1,
      "subject_type": "line"
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3177202805",
      "pull_request_review_id": 4215496148,
      "id": 3177202805,
      "node_id": "PRRC_kwDOSNUxQM69YER1",
      "diff_hunk": "@@ -24,8 +24,9 @@ You should already have:\n 2. The canonical tag `vX.Y.Z` cut on `main` after the merge (never on the release branch). The workflow uses `gh release create … --verify-tag` and refuses to fall back to auto-tagging.\n 3. Green v0.4 quality signals available to the readiness check, surfaced through the `RELEASE_*` repository variables (or an explicit operator waiver via `RELEASE_QUALITY_WAIVER`). See `scripts/lib/release-readiness.ts` (`QualitySignals`) for the contract.\n 4. A GitHub Packages publish credential available to the workflow as `GITHUB_TOKEN` with `packages: write` already declared at the workflow level ([NFR-V05-001](../specs/version-0-5-plan/requirements.md)).\n+5. **Repo Settings → General → Releases → \"Immutable releases\" is DISABLED.** When the setting is on, GitHub auto-flags every new Release immutable. If asset upload then fails — or the operator deletes the Release — the tag is **permanently burned**: the GitHub API returns HTTP 422 `tag_name was used by an immutable release` to every later attempt to host a Release on that tag, including a fresh draft. The v0.5.0 publish dispatch hit exactly this and forced the v0.5.1 recovery release ([#233](https://github.com/Luis85/agentic-workflow/issues/233); incident timeline in `specs/version-0-5-plan/retrospective.md` §Incident). Verify with `gh api repos/{owner}/{repo}/immutable-releases` — `{\"enabled\": false, \"enforced_by_owner\": false}` is the safe state. The readiness check (Layer 1) emits a `::warning::` annotation when either flag is true (`RELEASE_READINESS_IMMUTABLE_REPO`); see §10.",
      "path": "docs/release-operator-guide.md",
      "commit_id": "314f5604573f051e0ac9fa3973f5d8450358060b",
      "original_commit_id": "314f5604573f051e0ac9fa3973f5d8450358060b",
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
      "body": "**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Remove unsupported immutable-readiness warning claim**\n\nThis sentence states that Layer 1 emits `RELEASE_READINESS_IMMUTABLE_REPO`, but that diagnostic is not implemented in the current code path (`scripts/lib/release-readiness.ts` only defines the codes listed at lines 18–33, and none cover immutable-release settings). Publishing this as an active guard can mislead operators into expecting an automated warning that never appears, increasing the chance of repeating the same tag-burn incident when precondition 5 is missed.\n\nUseful? React with 👍 / 👎.",
      "created_at": "2026-05-02T20:47:21Z",
      "updated_at": "2026-05-02T20:47:21Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/240#discussion_r3177202805",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/240",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3177202805"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/240#discussion_r3177202805"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/240"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3177202805/reactions",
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
      "original_position": 4,
      "position": 1,
      "subject_type": "line"
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3177224565",
      "pull_request_review_id": 4215514681,
      "id": 3177224565,
      "node_id": "PRRC_kwDOSNUxQM69YJl1",
      "diff_hunk": "@@ -284,6 +286,21 @@ If a Layer 1 quality signal is genuinely not available (e.g. v0.4 maturity evide\n \n A waiver with no recorded justification is a release defect.\n \n+### 7.7 Asset upload refused on an immutable Release\n+\n+Symptom: `gh release create` succeeded but `gh release upload` (or the workflow's \"Attach release asset\" step) fails with `Cannot upload assets to an immutable release` or HTTP 422 `tag_name was used by an immutable release`. Cause: Repo Setting → \"Immutable releases\" was on at dispatch time and §1 pre-condition 5 was not honoured.\n+\n+**Do not delete the Release.** Deleting an immutable Release permanently burns the tag — see §6 rollback table for why and what that costs.\n+\n+GitHub's immutable-release contract blocks asset modification once a Release is published, and `gh release create` only attaches assets while the Release is still a draft. So for a *published* immutable Release — the v0.5.0 case — you cannot recover the asset on the existing tag. Only two paths remain:\n+\n+1. **Accept an asset-less Release.** The npm package on GitHub Packages remains the consumer-facing artifact (`npm install --save-dev @luis85/agentic-workflow@X.Y.Z`); document the missing asset in `specs/version-X-Y-plan/release-notes.md` §Known limitations and move on. The Release page still exists, the tag is still cut, the package is still installable.\n+2. **Ship a recovery release.** If (1) is not acceptable — for example because the Release page is the consumer-facing artifact — bump to `vX.Y.(Z+1)`, restate the v0.5 incident pattern in the new release notes, disable the Immutable Releases setting **before** the new dispatch, and run the standard publish path. The original burned tag stays burned forever; only the new tag carries a stable Release. This is the path the v0.5.1 recovery release took.\n+\n+(The narrow corner case of a Release that is *both* immutable *and* still a draft — possible if the operator paused after a draft+prerelease dispatch but before promote-to-stable — does allow asset upload via `gh release upload --clobber` while the Release remains in draft state. The promote-draft-if-exists path in `release.yml` step 9a (#233 prevention C) handles this transparently for normal two-step dispatches.)",
      "path": "docs/release-operator-guide.md",
      "commit_id": "365de92e09d9e94c1ea0e008d9ff5bd8bb037e67",
      "original_commit_id": "365de92e09d9e94c1ea0e008d9ff5bd8bb037e67",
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
      "body": "**<sub><sub>![P1 Badge](https://img.shields.io/badge/P1-orange?style=flat)</sub></sub>  Remove incorrect auto-promotion claim for existing drafts**\n\nThis new note says `release.yml` step 9a has a “promote-draft-if-exists” path, but the workflow actually runs `gh release create` unconditionally and has no branch to promote an existing draft release. In the normal two-step dispatch flow (draft first, then stable), this guidance can cause operators to expect transparent promotion and instead hit HTTP 422 (`release already exists`), which this same guide already documents elsewhere as non-idempotent behavior; the recovery instructions here should not reference nonexistent automation.\n\nUseful? React with 👍 / 👎.",
      "created_at": "2026-05-02T21:08:39Z",
      "updated_at": "2026-05-02T21:08:39Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/240#discussion_r3177224565",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/240",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3177224565"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/240#discussion_r3177224565"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/240"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3177224565/reactions",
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
      "original_line": 300,
      "side": "RIGHT",
      "author_association": "NONE",
      "original_position": 34,
      "position": 1,
      "subject_type": "line"
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3177238987",
      "pull_request_review_id": 4215526129,
      "id": 3177238987,
      "node_id": "PRRC_kwDOSNUxQM69YNHL",
      "diff_hunk": "@@ -31,6 +31,7 @@\n - Manual release steps must be recorded in release notes or readiness docs.\n - Release-package contents must preserve fresh-surface starter semantics for downstream adopters.\n - Generated release notes use `.github/release.yml`; update categories with Conventional Commit policy changes.\n+- **Repo Setting → \"Immutable releases\" must be DISABLED before every release dispatch.** When on, GitHub auto-flags every new Release immutable; a failed asset upload — or operator deletion — permanently burns the tag. Verify the setting by hand; the readiness check cannot probe it (UI-only beta, not exposed by `/repos/{owner}/{repo}`). The v0.5.0 incident burned `v0.5.0` and forced the v0.5.1 recovery release ([#233](https://github.com/Luis85/agentic-workflow/issues/233)). The release operator guide §1 lists this as pre-condition 5 and §7.7 documents the recovery path.",
      "path": "docs/specorator-product/operations.md",
      "commit_id": "81f87b31d46cbab5b48f6cf0d95eedd899c17ddf",
      "original_commit_id": "81f87b31d46cbab5b48f6cf0d95eedd899c17ddf",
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
      "body": "**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Remove UI-only claim for immutable-release probeability**\n\nThis new operations rule says the readiness check cannot probe immutable-release status because it is “UI-only” and not exposed by `/repos/{owner}/{repo}`, but GitHub now documents repository REST endpoints for this setting (`GET/PUT/DELETE /repos/{owner}/{repo}/immutable-releases`). Keeping the “unprobeable” claim in the operator steering can prevent adding an automated preflight guard for a known tag-burn failure mode, so operators may continue relying on manual checks that are easy to miss.\n\nUseful? React with 👍 / 👎.",
      "created_at": "2026-05-02T21:22:11Z",
      "updated_at": "2026-05-02T21:22:11Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/240#discussion_r3177238987",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/240",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3177238987"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/240#discussion_r3177238987"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/240"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3177238987/reactions",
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
      "original_line": 34,
      "side": "RIGHT",
      "author_association": "NONE",
      "original_position": 4,
      "position": 1,
      "subject_type": "line"
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3177250039",
      "pull_request_review_id": 4215534401,
      "id": 3177250039,
      "node_id": "PRRC_kwDOSNUxQM69YPz3",
      "diff_hunk": "@@ -379,6 +394,16 @@ The release-readiness scripts emit machine-stable codes. Treat them as the contr\n | `RELEASE_PKG_DOC_STUB` | A `docs/` page in the candidate archive is not in stub form. |\n | `RELEASE_PKG_STUB_TEMPLATE_MISSING` | `templates/release-package-stub.md` is missing — Layer 2 cannot validate. |\n \n+### Operator-facing GitHub API errors\n+\n+These are not readiness diagnostics but `gh` API errors a release operator may see during dispatch or recovery; they map to documented incidents.\n+\n+| Error | Likely cause | Recovery |\n+|---|---|---|\n+| `tag_name was used by an immutable release` (HTTP 422) | Repo Setting → \"Immutable releases\" was on; a prior Release on this tag was created (and possibly deleted) under that setting and burned the tag. | §7.7. The tag cannot host a new Release; ship a recovery release on `vX.Y.(Z+1)`. |\n+| `Cannot upload assets to an immutable release` (HTTP 422) | The current Release was auto-flagged immutable; asset upload via the API is refused. | §7.7. Try the UI drag-drop, accept an asset-less Release, or supersede. **Do not delete the Release.** |",
      "path": "docs/release-operator-guide.md",
      "commit_id": "9e1074a023ae1bd160f30cd20663b4c2c8a017d6",
      "original_commit_id": "9e1074a023ae1bd160f30cd20663b4c2c8a017d6",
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
      "body": "**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Delete impossible UI-upload recovery for immutable releases**\n\nThis recovery row still tells operators to “Try the UI drag-drop” after `Cannot upload assets to an immutable release`, but for a published immutable release assets cannot be modified, so that step is a dead end and delays the only viable paths (accept asset-less release or supersede the tag). Fresh evidence in this commit: §7.7 now explicitly says that for a published immutable release “only two paths remain,” which excludes UI upload.\n\nUseful? React with 👍 / 👎.",
      "created_at": "2026-05-02T21:33:08Z",
      "updated_at": "2026-05-02T21:33:08Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/240#discussion_r3177250039",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/240",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3177250039"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/240#discussion_r3177250039"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/240"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3177250039/reactions",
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
      "original_line": 404,
      "side": "RIGHT",
      "author_association": "NONE",
      "original_position": 50,
      "position": 1,
      "subject_type": "line"
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3177263120",
      "pull_request_review_id": 4215550245,
      "id": 3177263120,
      "node_id": "PRRC_kwDOSNUxQM69YTAQ",
      "diff_hunk": "@@ -24,8 +24,9 @@ You should already have:\n 2. The canonical tag `vX.Y.Z` cut on `main` after the merge (never on the release branch). The workflow uses `gh release create … --verify-tag` and refuses to fall back to auto-tagging.\n 3. Green v0.4 quality signals available to the readiness check, surfaced through the `RELEASE_*` repository variables (or an explicit operator waiver via `RELEASE_QUALITY_WAIVER`). See `scripts/lib/release-readiness.ts` (`QualitySignals`) for the contract.\n 4. A GitHub Packages publish credential available to the workflow as `GITHUB_TOKEN` with `packages: write` already declared at the workflow level ([NFR-V05-001](../specs/version-0-5-plan/requirements.md)).\n+5. **Repo Settings → General → Releases → \"Immutable releases\" is DISABLED.** When the setting is on, GitHub auto-flags every new Release immutable. If asset upload then fails — or the operator deletes the Release — the tag is **permanently burned**: the GitHub API returns HTTP 422 `tag_name was used by an immutable release` to every later attempt to host a Release on that tag, including a fresh draft. The v0.5.0 publish dispatch hit exactly this and forced the v0.5.1 recovery release ([#233](https://github.com/Luis85/agentic-workflow/issues/233); incident timeline in `specs/version-0-5-plan/retrospective.md` §Incident). Verify with `gh api repos/{owner}/{repo}/immutable-releases` — `{\"enabled\": false, \"enforced_by_owner\": false}` is the safe state.",
      "path": "docs/release-operator-guide.md",
      "commit_id": "d2e8daf0d8c61dbe8add3dc4d61e1c2aa79b659e",
      "original_commit_id": "d2e8daf0d8c61dbe8add3dc4d61e1c2aa79b659e",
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
      "body": "**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Handle 404 as safe state in immutable-release preflight**\n\nThis precondition says `gh api repos/{owner}/{repo}/immutable-releases` should return `{\"enabled\": false, \"enforced_by_owner\": false}` for the safe state, but GitHub’s REST spec for `GET /repos/{owner}/{repo}/immutable-releases` returns **404** when immutable releases are not enabled. In a correctly configured repo, operators will therefore see an apparent error instead of the documented JSON and may incorrectly treat a safe configuration as a failed preflight; the expected output here (and the mirrored sentence in `docs/specorator-product/operations.md`) should account for 404-as-disabled.\n\nUseful? React with 👍 / 👎.",
      "created_at": "2026-05-02T21:40:48Z",
      "updated_at": "2026-05-02T21:40:48Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/240#discussion_r3177263120",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/240",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3177263120"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/240#discussion_r3177263120"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/240"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3177263120/reactions",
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
      "original_position": 4,
      "position": 1,
      "subject_type": "line"
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3177274970",
      "pull_request_review_id": 4215559689,
      "id": 3177274970,
      "node_id": "PRRC_kwDOSNUxQM69YV5a",
      "diff_hunk": "@@ -31,6 +31,7 @@\n - Manual release steps must be recorded in release notes or readiness docs.\n - Release-package contents must preserve fresh-surface starter semantics for downstream adopters.\n - Generated release notes use `.github/release.yml`; update categories with Conventional Commit policy changes.\n+- **Repo Setting → \"Immutable releases\" must be DISABLED before every release dispatch.** When on, GitHub auto-flags every new Release immutable; a failed asset upload — or operator deletion — permanently burns the tag. Verify with `gh api repos/{owner}/{repo}/immutable-releases` before every dispatch — the safe state is either HTTP 404 (setting never enabled on this repo) or HTTP 200 with `{\"enabled\": false, \"enforced_by_owner\": false}`; HTTP 200 with `\"enabled\": true` or `\"enforced_by_owner\": true` is hot. The v0.5.0 incident burned `v0.5.0` and forced the v0.5.1 recovery release ([#233](https://github.com/Luis85/agentic-workflow/issues/233)). The release operator guide §1 lists this as pre-condition 5 and §7.7 documents the recovery path.",
      "path": "docs/specorator-product/operations.md",
      "commit_id": "4394f5b172662c07dba7e390ed91976b943f8913",
      "original_commit_id": "4394f5b172662c07dba7e390ed91976b943f8913",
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
      "body": "**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Treat 404 as the only disabled immutable-release state**\n\nThis runbook says a safe probe result can be HTTP 200 with `{\"enabled\": false, \"enforced_by_owner\": false}`, but GitHub’s repository REST docs for `GET /repos/{owner}/{repo}/immutable-releases` define `200` only when immutable releases are enabled and `404` when they are not enabled. In practice, operators following this guidance may misclassify a normal disabled repo as misconfigured (or wait for a JSON shape that never appears), which weakens the preflight check you added to prevent tag-burn incidents.\n\nUseful? React with 👍 / 👎.",
      "created_at": "2026-05-02T21:51:13Z",
      "updated_at": "2026-05-02T21:51:13Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/240#discussion_r3177274970",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/240",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3177274970"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/240#discussion_r3177274970"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/240"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3177274970/reactions",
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
      "original_line": 34,
      "side": "RIGHT",
      "author_association": "NONE",
      "original_position": 4,
      "position": 1,
      "subject_type": "line"
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3177285920",
      "pull_request_review_id": 4215569647,
      "id": 3177285920,
      "node_id": "PRRC_kwDOSNUxQM69YYkg",
      "diff_hunk": "@@ -283,6 +285,19 @@ If a Layer 1 quality signal is genuinely not available (e.g. v0.4 maturity evide\n \n A waiver with no recorded justification is a release defect.\n \n+### 7.7 Asset upload refused on an immutable Release\n+\n+Symptom: `gh release create` succeeded but `gh release upload` (or the workflow's \"Attach release asset\" step) fails with `Cannot upload assets to an immutable release` or HTTP 422 `tag_name was used by an immutable release`. Cause: Repo Setting → \"Immutable releases\" was on at dispatch time and §1 pre-condition 5 was not honoured.\n+\n+**Do not delete the Release.** Deleting an immutable Release permanently burns the tag — see §6 rollback table for why and what that costs.\n+\n+GitHub's immutable-release contract blocks asset modification once a Release is published, and `gh release create` only attaches assets while the Release is still a draft. So for a *published* immutable Release — the v0.5.0 case — you cannot recover the asset on the existing tag. Only two paths remain:\n+\n+1. **Accept an asset-less Release.** The npm package on GitHub Packages remains the consumer-facing artifact (`npm install --save-dev @luis85/agentic-workflow@X.Y.Z`); document the missing asset in `specs/version-X-Y-plan/release-notes.md` §Known limitations and move on. The Release page still exists, the tag is still cut, the package is still installable.",
      "path": "docs/release-operator-guide.md",
      "commit_id": "81b6272e34fd5d9f14df04c3f8cd928bb6ecb037",
      "original_commit_id": "81b6272e34fd5d9f14df04c3f8cd928bb6ecb037",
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
      "body": "**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Scope asset-less recovery to cases with a published package**\n\nThis recovery option assumes the package is already available (`npm install ...@X.Y.Z`), but that is not guaranteed in this workflow: `publish_package` defaults to false and the publish step is gated behind `if: ! inputs.dry_run && inputs.publish_package` in `.github/workflows/release.yml`. In runs where asset handling fails before package publish (or publish was intentionally skipped), following this guidance leaves operators with no consumable artifact while the docs still frame option (1) as viable. Please make this option conditional on package availability and direct all other cases to superseding `vX.Y.(Z+1)`.\n\nUseful? React with 👍 / 👎.",
      "created_at": "2026-05-02T22:02:38Z",
      "updated_at": "2026-05-02T22:02:38Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/240#discussion_r3177285920",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/240",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3177285920"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/240#discussion_r3177285920"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/240"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3177285920/reactions",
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
      "original_line": 296,
      "side": "RIGHT",
      "author_association": "NONE",
      "original_position": 31,
      "position": 1,
      "subject_type": "line"
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3177285922",
      "pull_request_review_id": 4215569647,
      "id": 3177285922,
      "node_id": "PRRC_kwDOSNUxQM69YYki",
      "diff_hunk": "@@ -283,6 +285,19 @@ If a Layer 1 quality signal is genuinely not available (e.g. v0.4 maturity evide\n \n A waiver with no recorded justification is a release defect.\n \n+### 7.7 Asset upload refused on an immutable Release\n+\n+Symptom: `gh release create` succeeded but `gh release upload` (or the workflow's \"Attach release asset\" step) fails with `Cannot upload assets to an immutable release` or HTTP 422 `tag_name was used by an immutable release`. Cause: Repo Setting → \"Immutable releases\" was on at dispatch time and §1 pre-condition 5 was not honoured.",
      "path": "docs/release-operator-guide.md",
      "commit_id": "81b6272e34fd5d9f14df04c3f8cd928bb6ecb037",
      "original_commit_id": "81b6272e34fd5d9f14df04c3f8cd928bb6ecb037",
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
      "body": "**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Split create-vs-upload immutable 422 symptoms**\n\nThis sentence conflates two different failure points by saying `gh release create` succeeded but then listing `tag_name was used by an immutable release` as an upload-time symptom. That 422 indicates tag reuse is blocked during release creation on an already-burned tag, not a post-create asset upload failure, so operators can mis-triage where the run failed and which command to retry. Separate the symptom paths (create-time tag burn vs upload-time immutable asset refusal) so incident handling matches the actual failing step.\n\nUseful? React with 👍 / 👎.",
      "created_at": "2026-05-02T22:02:38Z",
      "updated_at": "2026-05-02T22:02:38Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/240#discussion_r3177285922",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/240",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3177285922"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/240#discussion_r3177285922"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/240"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3177285922/reactions",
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
      "original_line": 290,
      "side": "RIGHT",
      "author_association": "NONE",
      "original_position": 25,
      "position": 1,
      "subject_type": "line"
    }
  ]
}
```

</details>
