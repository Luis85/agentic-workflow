---
number: 241
kind: pull-request
type: pull-request
type_locked: false
title: "fix(release): combine create+upload, promote draft if exists (#233)"
aliases:
  - "fix(release): combine create+upload, promote draft if exists (#233)"
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/241
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-05-02T20:27:28Z
updated_at: 2026-05-02T21:27:00Z
closed_at: 2026-05-02T21:26:58Z
comments_count: 5
events_count: 14
locked: false
feature_slug: null
stage: null
roadmap_status: cancelled
draft: false
merged: true
merged_at: 2026-05-02T21:26:58Z
merge_commit_sha: d6a71ef24a28a726863c07108a6ee497a9a8b308
base_ref: main
head_ref: fix/release-yml-promote-draft-if-exists
review_count: 3
review_comments_count: 3
commit_count: 4
changed_files: 2
additions: 109
deletions: 36
tags:
  - kind/pull-request
  - type/pull-request
  - status/cancelled
---

# fix(release): combine create+upload, promote draft if exists (#233)

Source: https://github.com/Luis85/agentic-workflow/pull/241

## Body

## Summary

Prevention **B** and **C** from #233 punch list. Both touch step 9a of \`release.yml\` so they ship together.

The v0.5.0 incident sat in the gap between \`gh release create\` (step 9a) and \`gh release upload\` (step 11). When the upload failed, the operator went investigating; the Release got deleted; GitHub burned the \`v0.5.0\` tag. This PR removes that gap and makes the two-step CLAR-V05-003 dispatch path stop creating two Releases per tag.

## B — combine create + asset upload

\`gh release create\` now takes the tarball as a positional argument. One transaction, no intermediate "Release page exists but asset is missing" state. Step 11 is gone (comment retained pointing at this PR / #233).

## C — promote draft if exists

Step 9a now runs \`gh release view\` first:

- **Release exists** (e.g. draft from step 1 of the two-step dispatch): \`gh release edit --draft=<bool> --prerelease=<bool>\` flips flags on the existing Release (generated notes preserved), then \`gh release upload --clobber\` replaces the asset. One Release per tag.
- **Release does not exist**: fall through to the B path — \`gh release create [...flags] \"\${TARBALL}\"\`.

The two-step path was the source of the orphan draft (id \`316716256\` in the v0.5.0 incident, id \`316748115\` during the v0.5.1 recovery). Now there's one Release across the dispatch sequence.

## Operator-guide updates (rides with this PR per memory rules)

- §5 step list: describes the create-with-asset transaction and the promote branch.
- §7 intro: rerunning the workflow against an existing draft is now safe; rule narrows to "use manual commands for \`npm publish\` retries or asset-upload-only fixes".
- §7.1: updated wording — workflow rerun is no longer a hard "do not".

## Diff size

- \`.github/workflows/release.yml\` — step 9a body replaced; step 11 step block replaced with a comment block. Net +44 lines (the new branching logic plus comments).
- \`docs/release-operator-guide.md\` — three small wording updates in §5, §7 intro, §7.1.

## Test plan

- [x] \`npm run verify\` green locally (22.6s).
- [ ] **Integration test = next dispatch.** v0.5.2 or v0.6's first dispatch will exercise the create path; the two-step CLAR-V05-003 dispatch (draft+prerelease → stable+publish) will exercise the promote path. The acceptance bar is "one Release per tag, asset attached".

## What this does not touch

- The \`gh release create\` "release already exists" race that #233 prevention B / C also hint at — the new \`gh release view\` probe runs as one operation; if a draft is created between the probe and the create call, we still hit 422. That's a vanishingly rare race in a single-operator dispatch and not worth a transactional fix; left out of scope.
- Prevention E (Layer-1 readiness probe for the repo immutable-Releases setting) — that's the next PR.

Refs #233 prevention B + C · ADR-0020 · SPEC-V05-002.

🤖 Generated with [Claude Code](https://claude.com/claude-code)

## Comments

### Comment 4364668747

- Author: Luis85
- Created: 2026-05-02T20:34:35Z
- Updated: 2026-05-02T20:34:35Z
- URL: https://github.com/Luis85/agentic-workflow/pull/241#issuecomment-4364668747

@codex review

### Comment 4364684960

- Author: Luis85
- Created: 2026-05-02T20:44:21Z
- Updated: 2026-05-02T20:44:21Z
- URL: https://github.com/Luis85/agentic-workflow/pull/241#issuecomment-4364684960

@codex review

### Comment 4364720297

- Author: Luis85
- Created: 2026-05-02T21:05:34Z
- Updated: 2026-05-02T21:05:34Z
- URL: https://github.com/Luis85/agentic-workflow/pull/241#issuecomment-4364720297

@codex review

### Comment 4364726977

- Author: chatgpt-codex-connector[bot]
- Created: 2026-05-02T21:09:36Z
- Updated: 2026-05-02T21:09:36Z
- URL: https://github.com/Luis85/agentic-workflow/pull/241#issuecomment-4364726977

Codex Review: Didn't find any major issues. What shall we delve into next?

<details> <summary>ℹ️ About Codex in GitHub</summary>
<br/>

[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you
- Open a pull request for review
- Mark a draft as ready
- Comment "@codex review".

If Codex has suggestions, it will comment; otherwise it will react with 👍.




Codex can also answer questions or update the PR. Try commenting "@codex address that feedback".
            
</details>

### Comment 4364746370

- Author: Luis85
- Created: 2026-05-02T21:20:50Z
- Updated: 2026-05-02T21:20:50Z
- URL: https://github.com/Luis85/agentic-workflow/pull/241#issuecomment-4364746370

Round-4 Codex re-flagged the three P1s already addressed in round 3 (commit on branch tip). For reviewer reference:

| Round-4 finding | Already addressed at | How |
|---|---|---|
| "Prevent reruns from downgrading a published release" | `.github/workflows/release.yml` lines 225-235 | Refuse-to-demote guard: if existing Release is `isDraft=false && isPrerelease=false` and the dispatch inputs include `draft=true` or `prerelease=true`, the step exits 1 with an explicit error. Stable→stable rerun is a no-op. |
| "Guard against asset loss when promoting existing releases" | `.github/workflows/release.yml` lines 248-252 | `--clobber` removed entirely. `existing_has_asset` is computed from `gh release view --json assets`; if true, the upload is skipped with a notice. The data-loss path the round-2 finding described is gone. |
| "Upload missing asset before clearing draft flag" | `.github/workflows/release.yml` lines 248-260 | `gh release upload` runs **before** `gh release edit --draft=...`. So the flag flip from draft→stable happens only after the asset is attached. Comments at lines 237-247 and 253-257 document the ordering and the immutable-Releases motivation. |

No code change needed for round 4 — the bot is re-analyzing the diff without round-3 conversation context. If anything's still wrong I'm happy to look again, but as it stands the guards are in place.

## Issue Events

```json
[
  {
    "id": 25098894119,
    "node_id": "HRDE_lADOSNUxQM8AAAABBHgE4M8AAAAF2AK7Jw",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25098894119",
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
    "created_at": "2026-05-02T21:27:00Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/241",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/241/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/241/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/241/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/241",
      "id": 4369941728,
      "node_id": "PR_kwDOSNUxQM7Xr5z6",
      "number": 241,
      "title": "fix(release): combine create+upload, promote draft if exists (#233)",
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
      "comments": 5,
      "created_at": "2026-05-02T20:27:28Z",
      "updated_at": "2026-05-02T21:27:00Z",
      "closed_at": "2026-05-02T21:26:58Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/241",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/241",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/241.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/241.patch",
        "merged_at": "2026-05-02T21:26:58Z"
      },
      "body": "## Summary\n\nPrevention **B** and **C** from #233 punch list. Both touch step 9a of \\`release.yml\\` so they ship together.\n\nThe v0.5.0 incident sat in the gap between \\`gh release create\\` (step 9a) and \\`gh release upload\\` (step 11). When the upload failed, the operator went investigating; the Release got deleted; GitHub burned the \\`v0.5.0\\` tag. This PR removes that gap and makes the two-step CLAR-V05-003 dispatch path stop creating two Releases per tag.\n\n## B — combine create + asset upload\n\n\\`gh release create\\` now takes the tarball as a positional argument. One transaction, no intermediate \"Release page exists but asset is missing\" state. Step 11 is gone (comment retained pointing at this PR / #233).\n\n## C — promote draft if exists\n\nStep 9a now runs \\`gh release view\\` first:\n\n- **Release exists** (e.g. draft from step 1 of the two-step dispatch): \\`gh release edit --draft=<bool> --prerelease=<bool>\\` flips flags on the existing Release (generated notes preserved), then \\`gh release upload --clobber\\` replaces the asset. One Release per tag.\n- **Release does not exist**: fall through to the B path — \\`gh release create [...flags] \\\"\\${TARBALL}\\\"\\`.\n\nThe two-step path was the source of the orphan draft (id \\`316716256\\` in the v0.5.0 incident, id \\`316748115\\` during the v0.5.1 recovery). Now there's one Release across the dispatch sequence.\n\n## Operator-guide updates (rides with this PR per memory rules)\n\n- §5 step list: describes the create-with-asset transaction and the promote branch.\n- §7 intro: rerunning the workflow against an existing draft is now safe; rule narrows to \"use manual commands for \\`npm publish\\` retries or asset-upload-only fixes\".\n- §7.1: updated wording — workflow rerun is no longer a hard \"do not\".\n\n## Diff size\n\n- \\`.github/workflows/release.yml\\` — step 9a body replaced; step 11 step block replaced with a comment block. Net +44 lines (the new branching logic plus comments).\n- \\`docs/release-operator-guide.md\\` — three small wording updates in §5, §7 intro, §7.1.\n\n## Test plan\n\n- [x] \\`npm run verify\\` green locally (22.6s).\n- [ ] **Integration test = next dispatch.** v0.5.2 or v0.6's first dispatch will exercise the create path; the two-step CLAR-V05-003 dispatch (draft+prerelease → stable+publish) will exercise the promote path. The acceptance bar is \"one Release per tag, asset attached\".\n\n## What this does not touch\n\n- The \\`gh release create\\` \"release already exists\" race that #233 prevention B / C also hint at — the new \\`gh release view\\` probe runs as one operation; if a draft is created between the probe and the create call, we still hit 422. That's a vanishingly rare race in a single-operator dispatch and not worth a transactional fix; left out of scope.\n- Prevention E (Layer-1 readiness probe for the repo immutable-Releases setting) — that's the next PR.\n\nRefs #233 prevention B + C · ADR-0020 · SPEC-V05-002.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/241/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/241/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25098893840,
    "node_id": "CE_lADOSNUxQM8AAAABBHgE4M8AAAAF2AK6EA",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25098893840",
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
    "created_at": "2026-05-02T21:26:58Z",
    "state_reason": null,
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/241",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/241/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/241/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/241/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/241",
      "id": 4369941728,
      "node_id": "PR_kwDOSNUxQM7Xr5z6",
      "number": 241,
      "title": "fix(release): combine create+upload, promote draft if exists (#233)",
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
      "comments": 5,
      "created_at": "2026-05-02T20:27:28Z",
      "updated_at": "2026-05-02T21:27:00Z",
      "closed_at": "2026-05-02T21:26:58Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/241",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/241",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/241.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/241.patch",
        "merged_at": "2026-05-02T21:26:58Z"
      },
      "body": "## Summary\n\nPrevention **B** and **C** from #233 punch list. Both touch step 9a of \\`release.yml\\` so they ship together.\n\nThe v0.5.0 incident sat in the gap between \\`gh release create\\` (step 9a) and \\`gh release upload\\` (step 11). When the upload failed, the operator went investigating; the Release got deleted; GitHub burned the \\`v0.5.0\\` tag. This PR removes that gap and makes the two-step CLAR-V05-003 dispatch path stop creating two Releases per tag.\n\n## B — combine create + asset upload\n\n\\`gh release create\\` now takes the tarball as a positional argument. One transaction, no intermediate \"Release page exists but asset is missing\" state. Step 11 is gone (comment retained pointing at this PR / #233).\n\n## C — promote draft if exists\n\nStep 9a now runs \\`gh release view\\` first:\n\n- **Release exists** (e.g. draft from step 1 of the two-step dispatch): \\`gh release edit --draft=<bool> --prerelease=<bool>\\` flips flags on the existing Release (generated notes preserved), then \\`gh release upload --clobber\\` replaces the asset. One Release per tag.\n- **Release does not exist**: fall through to the B path — \\`gh release create [...flags] \\\"\\${TARBALL}\\\"\\`.\n\nThe two-step path was the source of the orphan draft (id \\`316716256\\` in the v0.5.0 incident, id \\`316748115\\` during the v0.5.1 recovery). Now there's one Release across the dispatch sequence.\n\n## Operator-guide updates (rides with this PR per memory rules)\n\n- §5 step list: describes the create-with-asset transaction and the promote branch.\n- §7 intro: rerunning the workflow against an existing draft is now safe; rule narrows to \"use manual commands for \\`npm publish\\` retries or asset-upload-only fixes\".\n- §7.1: updated wording — workflow rerun is no longer a hard \"do not\".\n\n## Diff size\n\n- \\`.github/workflows/release.yml\\` — step 9a body replaced; step 11 step block replaced with a comment block. Net +44 lines (the new branching logic plus comments).\n- \\`docs/release-operator-guide.md\\` — three small wording updates in §5, §7 intro, §7.1.\n\n## Test plan\n\n- [x] \\`npm run verify\\` green locally (22.6s).\n- [ ] **Integration test = next dispatch.** v0.5.2 or v0.6's first dispatch will exercise the create path; the two-step CLAR-V05-003 dispatch (draft+prerelease → stable+publish) will exercise the promote path. The acceptance bar is \"one Release per tag, asset attached\".\n\n## What this does not touch\n\n- The \\`gh release create\\` \"release already exists\" race that #233 prevention B / C also hint at — the new \\`gh release view\\` probe runs as one operation; if a draft is created between the probe and the create call, we still hit 422. That's a vanishingly rare race in a single-operator dispatch and not worth a transactional fix; left out of scope.\n- Prevention E (Layer-1 readiness probe for the repo immutable-Releases setting) — that's the next PR.\n\nRefs #233 prevention B + C · ADR-0020 · SPEC-V05-002.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/241/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/241/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25098893835,
    "node_id": "ME_lADOSNUxQM8AAAABBHgE4M8AAAAF2AK6Cw",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25098893835",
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
    "commit_id": "d6a71ef24a28a726863c07108a6ee497a9a8b308",
    "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/d6a71ef24a28a726863c07108a6ee497a9a8b308",
    "created_at": "2026-05-02T21:26:58Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/241",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/241/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/241/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/241/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/241",
      "id": 4369941728,
      "node_id": "PR_kwDOSNUxQM7Xr5z6",
      "number": 241,
      "title": "fix(release): combine create+upload, promote draft if exists (#233)",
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
      "comments": 5,
      "created_at": "2026-05-02T20:27:28Z",
      "updated_at": "2026-05-02T21:27:00Z",
      "closed_at": "2026-05-02T21:26:58Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/241",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/241",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/241.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/241.patch",
        "merged_at": "2026-05-02T21:26:58Z"
      },
      "body": "## Summary\n\nPrevention **B** and **C** from #233 punch list. Both touch step 9a of \\`release.yml\\` so they ship together.\n\nThe v0.5.0 incident sat in the gap between \\`gh release create\\` (step 9a) and \\`gh release upload\\` (step 11). When the upload failed, the operator went investigating; the Release got deleted; GitHub burned the \\`v0.5.0\\` tag. This PR removes that gap and makes the two-step CLAR-V05-003 dispatch path stop creating two Releases per tag.\n\n## B — combine create + asset upload\n\n\\`gh release create\\` now takes the tarball as a positional argument. One transaction, no intermediate \"Release page exists but asset is missing\" state. Step 11 is gone (comment retained pointing at this PR / #233).\n\n## C — promote draft if exists\n\nStep 9a now runs \\`gh release view\\` first:\n\n- **Release exists** (e.g. draft from step 1 of the two-step dispatch): \\`gh release edit --draft=<bool> --prerelease=<bool>\\` flips flags on the existing Release (generated notes preserved), then \\`gh release upload --clobber\\` replaces the asset. One Release per tag.\n- **Release does not exist**: fall through to the B path — \\`gh release create [...flags] \\\"\\${TARBALL}\\\"\\`.\n\nThe two-step path was the source of the orphan draft (id \\`316716256\\` in the v0.5.0 incident, id \\`316748115\\` during the v0.5.1 recovery). Now there's one Release across the dispatch sequence.\n\n## Operator-guide updates (rides with this PR per memory rules)\n\n- §5 step list: describes the create-with-asset transaction and the promote branch.\n- §7 intro: rerunning the workflow against an existing draft is now safe; rule narrows to \"use manual commands for \\`npm publish\\` retries or asset-upload-only fixes\".\n- §7.1: updated wording — workflow rerun is no longer a hard \"do not\".\n\n## Diff size\n\n- \\`.github/workflows/release.yml\\` — step 9a body replaced; step 11 step block replaced with a comment block. Net +44 lines (the new branching logic plus comments).\n- \\`docs/release-operator-guide.md\\` — three small wording updates in §5, §7 intro, §7.1.\n\n## Test plan\n\n- [x] \\`npm run verify\\` green locally (22.6s).\n- [ ] **Integration test = next dispatch.** v0.5.2 or v0.6's first dispatch will exercise the create path; the two-step CLAR-V05-003 dispatch (draft+prerelease → stable+publish) will exercise the promote path. The acceptance bar is \"one Release per tag, asset attached\".\n\n## What this does not touch\n\n- The \\`gh release create\\` \"release already exists\" race that #233 prevention B / C also hint at — the new \\`gh release view\\` probe runs as one operation; if a draft is created between the probe and the create call, we still hit 422. That's a vanishingly rare race in a single-operator dispatch and not worth a transactional fix; left out of scope.\n- Prevention E (Layer-1 readiness probe for the repo immutable-Releases setting) — that's the next PR.\n\nRefs #233 prevention B + C · ADR-0020 · SPEC-V05-002.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/241/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/241/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25098819287,
    "node_id": "REFE_lADOSNUxQM8AAAABBHgE4M8AAAAF2AGW1w",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25098819287",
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
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/241",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/241/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/241/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/241/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/241",
      "id": 4369941728,
      "node_id": "PR_kwDOSNUxQM7Xr5z6",
      "number": 241,
      "title": "fix(release): combine create+upload, promote draft if exists (#233)",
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
      "comments": 5,
      "created_at": "2026-05-02T20:27:28Z",
      "updated_at": "2026-05-02T21:27:00Z",
      "closed_at": "2026-05-02T21:26:58Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/241",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/241",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/241.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/241.patch",
        "merged_at": "2026-05-02T21:26:58Z"
      },
      "body": "## Summary\n\nPrevention **B** and **C** from #233 punch list. Both touch step 9a of \\`release.yml\\` so they ship together.\n\nThe v0.5.0 incident sat in the gap between \\`gh release create\\` (step 9a) and \\`gh release upload\\` (step 11). When the upload failed, the operator went investigating; the Release got deleted; GitHub burned the \\`v0.5.0\\` tag. This PR removes that gap and makes the two-step CLAR-V05-003 dispatch path stop creating two Releases per tag.\n\n## B — combine create + asset upload\n\n\\`gh release create\\` now takes the tarball as a positional argument. One transaction, no intermediate \"Release page exists but asset is missing\" state. Step 11 is gone (comment retained pointing at this PR / #233).\n\n## C — promote draft if exists\n\nStep 9a now runs \\`gh release view\\` first:\n\n- **Release exists** (e.g. draft from step 1 of the two-step dispatch): \\`gh release edit --draft=<bool> --prerelease=<bool>\\` flips flags on the existing Release (generated notes preserved), then \\`gh release upload --clobber\\` replaces the asset. One Release per tag.\n- **Release does not exist**: fall through to the B path — \\`gh release create [...flags] \\\"\\${TARBALL}\\\"\\`.\n\nThe two-step path was the source of the orphan draft (id \\`316716256\\` in the v0.5.0 incident, id \\`316748115\\` during the v0.5.1 recovery). Now there's one Release across the dispatch sequence.\n\n## Operator-guide updates (rides with this PR per memory rules)\n\n- §5 step list: describes the create-with-asset transaction and the promote branch.\n- §7 intro: rerunning the workflow against an existing draft is now safe; rule narrows to \"use manual commands for \\`npm publish\\` retries or asset-upload-only fixes\".\n- §7.1: updated wording — workflow rerun is no longer a hard \"do not\".\n\n## Diff size\n\n- \\`.github/workflows/release.yml\\` — step 9a body replaced; step 11 step block replaced with a comment block. Net +44 lines (the new branching logic plus comments).\n- \\`docs/release-operator-guide.md\\` — three small wording updates in §5, §7 intro, §7.1.\n\n## Test plan\n\n- [x] \\`npm run verify\\` green locally (22.6s).\n- [ ] **Integration test = next dispatch.** v0.5.2 or v0.6's first dispatch will exercise the create path; the two-step CLAR-V05-003 dispatch (draft+prerelease → stable+publish) will exercise the promote path. The acceptance bar is \"one Release per tag, asset attached\".\n\n## What this does not touch\n\n- The \\`gh release create\\` \"release already exists\" race that #233 prevention B / C also hint at — the new \\`gh release view\\` probe runs as one operation; if a draft is created between the probe and the create call, we still hit 422. That's a vanishingly rare race in a single-operator dispatch and not worth a transactional fix; left out of scope.\n- Prevention E (Layer-1 readiness probe for the repo immutable-Releases setting) — that's the next PR.\n\nRefs #233 prevention B + C · ADR-0020 · SPEC-V05-002.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/241/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/241/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25098706482,
    "node_id": "SE_lADOSNUxQM8AAAABBHgE4M8AAAAF1__eMg",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25098706482",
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
    "created_at": "2026-05-02T21:09:37Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/241",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/241/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/241/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/241/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/241",
      "id": 4369941728,
      "node_id": "PR_kwDOSNUxQM7Xr5z6",
      "number": 241,
      "title": "fix(release): combine create+upload, promote draft if exists (#233)",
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
      "comments": 5,
      "created_at": "2026-05-02T20:27:28Z",
      "updated_at": "2026-05-02T21:27:00Z",
      "closed_at": "2026-05-02T21:26:58Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/241",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/241",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/241.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/241.patch",
        "merged_at": "2026-05-02T21:26:58Z"
      },
      "body": "## Summary\n\nPrevention **B** and **C** from #233 punch list. Both touch step 9a of \\`release.yml\\` so they ship together.\n\nThe v0.5.0 incident sat in the gap between \\`gh release create\\` (step 9a) and \\`gh release upload\\` (step 11). When the upload failed, the operator went investigating; the Release got deleted; GitHub burned the \\`v0.5.0\\` tag. This PR removes that gap and makes the two-step CLAR-V05-003 dispatch path stop creating two Releases per tag.\n\n## B — combine create + asset upload\n\n\\`gh release create\\` now takes the tarball as a positional argument. One transaction, no intermediate \"Release page exists but asset is missing\" state. Step 11 is gone (comment retained pointing at this PR / #233).\n\n## C — promote draft if exists\n\nStep 9a now runs \\`gh release view\\` first:\n\n- **Release exists** (e.g. draft from step 1 of the two-step dispatch): \\`gh release edit --draft=<bool> --prerelease=<bool>\\` flips flags on the existing Release (generated notes preserved), then \\`gh release upload --clobber\\` replaces the asset. One Release per tag.\n- **Release does not exist**: fall through to the B path — \\`gh release create [...flags] \\\"\\${TARBALL}\\\"\\`.\n\nThe two-step path was the source of the orphan draft (id \\`316716256\\` in the v0.5.0 incident, id \\`316748115\\` during the v0.5.1 recovery). Now there's one Release across the dispatch sequence.\n\n## Operator-guide updates (rides with this PR per memory rules)\n\n- §5 step list: describes the create-with-asset transaction and the promote branch.\n- §7 intro: rerunning the workflow against an existing draft is now safe; rule narrows to \"use manual commands for \\`npm publish\\` retries or asset-upload-only fixes\".\n- §7.1: updated wording — workflow rerun is no longer a hard \"do not\".\n\n## Diff size\n\n- \\`.github/workflows/release.yml\\` — step 9a body replaced; step 11 step block replaced with a comment block. Net +44 lines (the new branching logic plus comments).\n- \\`docs/release-operator-guide.md\\` — three small wording updates in §5, §7 intro, §7.1.\n\n## Test plan\n\n- [x] \\`npm run verify\\` green locally (22.6s).\n- [ ] **Integration test = next dispatch.** v0.5.2 or v0.6's first dispatch will exercise the create path; the two-step CLAR-V05-003 dispatch (draft+prerelease → stable+publish) will exercise the promote path. The acceptance bar is \"one Release per tag, asset attached\".\n\n## What this does not touch\n\n- The \\`gh release create\\` \"release already exists\" race that #233 prevention B / C also hint at — the new \\`gh release view\\` probe runs as one operation; if a draft is created between the probe and the create call, we still hit 422. That's a vanishingly rare race in a single-operator dispatch and not worth a transactional fix; left out of scope.\n- Prevention E (Layer-1 readiness probe for the repo immutable-Releases setting) — that's the next PR.\n\nRefs #233 prevention B + C · ADR-0020 · SPEC-V05-002.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/241/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/241/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25098706475,
    "node_id": "MEE_lADOSNUxQM8AAAABBHgE4M8AAAAF1__eKw",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25098706475",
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
    "created_at": "2026-05-02T21:09:37Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/241",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/241/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/241/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/241/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/241",
      "id": 4369941728,
      "node_id": "PR_kwDOSNUxQM7Xr5z6",
      "number": 241,
      "title": "fix(release): combine create+upload, promote draft if exists (#233)",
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
      "comments": 5,
      "created_at": "2026-05-02T20:27:28Z",
      "updated_at": "2026-05-02T21:27:00Z",
      "closed_at": "2026-05-02T21:26:58Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/241",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/241",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/241.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/241.patch",
        "merged_at": "2026-05-02T21:26:58Z"
      },
      "body": "## Summary\n\nPrevention **B** and **C** from #233 punch list. Both touch step 9a of \\`release.yml\\` so they ship together.\n\nThe v0.5.0 incident sat in the gap between \\`gh release create\\` (step 9a) and \\`gh release upload\\` (step 11). When the upload failed, the operator went investigating; the Release got deleted; GitHub burned the \\`v0.5.0\\` tag. This PR removes that gap and makes the two-step CLAR-V05-003 dispatch path stop creating two Releases per tag.\n\n## B — combine create + asset upload\n\n\\`gh release create\\` now takes the tarball as a positional argument. One transaction, no intermediate \"Release page exists but asset is missing\" state. Step 11 is gone (comment retained pointing at this PR / #233).\n\n## C — promote draft if exists\n\nStep 9a now runs \\`gh release view\\` first:\n\n- **Release exists** (e.g. draft from step 1 of the two-step dispatch): \\`gh release edit --draft=<bool> --prerelease=<bool>\\` flips flags on the existing Release (generated notes preserved), then \\`gh release upload --clobber\\` replaces the asset. One Release per tag.\n- **Release does not exist**: fall through to the B path — \\`gh release create [...flags] \\\"\\${TARBALL}\\\"\\`.\n\nThe two-step path was the source of the orphan draft (id \\`316716256\\` in the v0.5.0 incident, id \\`316748115\\` during the v0.5.1 recovery). Now there's one Release across the dispatch sequence.\n\n## Operator-guide updates (rides with this PR per memory rules)\n\n- §5 step list: describes the create-with-asset transaction and the promote branch.\n- §7 intro: rerunning the workflow against an existing draft is now safe; rule narrows to \"use manual commands for \\`npm publish\\` retries or asset-upload-only fixes\".\n- §7.1: updated wording — workflow rerun is no longer a hard \"do not\".\n\n## Diff size\n\n- \\`.github/workflows/release.yml\\` — step 9a body replaced; step 11 step block replaced with a comment block. Net +44 lines (the new branching logic plus comments).\n- \\`docs/release-operator-guide.md\\` — three small wording updates in §5, §7 intro, §7.1.\n\n## Test plan\n\n- [x] \\`npm run verify\\` green locally (22.6s).\n- [ ] **Integration test = next dispatch.** v0.5.2 or v0.6's first dispatch will exercise the create path; the two-step CLAR-V05-003 dispatch (draft+prerelease → stable+publish) will exercise the promote path. The acceptance bar is \"one Release per tag, asset attached\".\n\n## What this does not touch\n\n- The \\`gh release create\\` \"release already exists\" race that #233 prevention B / C also hint at — the new \\`gh release view\\` probe runs as one operation; if a draft is created between the probe and the create call, we still hit 422. That's a vanishingly rare race in a single-operator dispatch and not worth a transactional fix; left out of scope.\n- Prevention E (Layer-1 readiness probe for the repo immutable-Releases setting) — that's the next PR.\n\nRefs #233 prevention B + C · ADR-0020 · SPEC-V05-002.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/241/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/241/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25098670696,
    "node_id": "SE_lADOSNUxQM8AAAABBHgE4M8AAAAF1_9SaA",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25098670696",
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
    "created_at": "2026-05-02T21:05:35Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/241",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/241/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/241/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/241/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/241",
      "id": 4369941728,
      "node_id": "PR_kwDOSNUxQM7Xr5z6",
      "number": 241,
      "title": "fix(release): combine create+upload, promote draft if exists (#233)",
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
      "comments": 5,
      "created_at": "2026-05-02T20:27:28Z",
      "updated_at": "2026-05-02T21:27:00Z",
      "closed_at": "2026-05-02T21:26:58Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/241",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/241",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/241.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/241.patch",
        "merged_at": "2026-05-02T21:26:58Z"
      },
      "body": "## Summary\n\nPrevention **B** and **C** from #233 punch list. Both touch step 9a of \\`release.yml\\` so they ship together.\n\nThe v0.5.0 incident sat in the gap between \\`gh release create\\` (step 9a) and \\`gh release upload\\` (step 11). When the upload failed, the operator went investigating; the Release got deleted; GitHub burned the \\`v0.5.0\\` tag. This PR removes that gap and makes the two-step CLAR-V05-003 dispatch path stop creating two Releases per tag.\n\n## B — combine create + asset upload\n\n\\`gh release create\\` now takes the tarball as a positional argument. One transaction, no intermediate \"Release page exists but asset is missing\" state. Step 11 is gone (comment retained pointing at this PR / #233).\n\n## C — promote draft if exists\n\nStep 9a now runs \\`gh release view\\` first:\n\n- **Release exists** (e.g. draft from step 1 of the two-step dispatch): \\`gh release edit --draft=<bool> --prerelease=<bool>\\` flips flags on the existing Release (generated notes preserved), then \\`gh release upload --clobber\\` replaces the asset. One Release per tag.\n- **Release does not exist**: fall through to the B path — \\`gh release create [...flags] \\\"\\${TARBALL}\\\"\\`.\n\nThe two-step path was the source of the orphan draft (id \\`316716256\\` in the v0.5.0 incident, id \\`316748115\\` during the v0.5.1 recovery). Now there's one Release across the dispatch sequence.\n\n## Operator-guide updates (rides with this PR per memory rules)\n\n- §5 step list: describes the create-with-asset transaction and the promote branch.\n- §7 intro: rerunning the workflow against an existing draft is now safe; rule narrows to \"use manual commands for \\`npm publish\\` retries or asset-upload-only fixes\".\n- §7.1: updated wording — workflow rerun is no longer a hard \"do not\".\n\n## Diff size\n\n- \\`.github/workflows/release.yml\\` — step 9a body replaced; step 11 step block replaced with a comment block. Net +44 lines (the new branching logic plus comments).\n- \\`docs/release-operator-guide.md\\` — three small wording updates in §5, §7 intro, §7.1.\n\n## Test plan\n\n- [x] \\`npm run verify\\` green locally (22.6s).\n- [ ] **Integration test = next dispatch.** v0.5.2 or v0.6's first dispatch will exercise the create path; the two-step CLAR-V05-003 dispatch (draft+prerelease → stable+publish) will exercise the promote path. The acceptance bar is \"one Release per tag, asset attached\".\n\n## What this does not touch\n\n- The \\`gh release create\\` \"release already exists\" race that #233 prevention B / C also hint at — the new \\`gh release view\\` probe runs as one operation; if a draft is created between the probe and the create call, we still hit 422. That's a vanishingly rare race in a single-operator dispatch and not worth a transactional fix; left out of scope.\n- Prevention E (Layer-1 readiness probe for the repo immutable-Releases setting) — that's the next PR.\n\nRefs #233 prevention B + C · ADR-0020 · SPEC-V05-002.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/241/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/241/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25098670681,
    "node_id": "MEE_lADOSNUxQM8AAAABBHgE4M8AAAAF1_9SWQ",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25098670681",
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
    "created_at": "2026-05-02T21:05:35Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/241",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/241/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/241/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/241/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/241",
      "id": 4369941728,
      "node_id": "PR_kwDOSNUxQM7Xr5z6",
      "number": 241,
      "title": "fix(release): combine create+upload, promote draft if exists (#233)",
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
      "comments": 5,
      "created_at": "2026-05-02T20:27:28Z",
      "updated_at": "2026-05-02T21:27:00Z",
      "closed_at": "2026-05-02T21:26:58Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/241",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/241",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/241.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/241.patch",
        "merged_at": "2026-05-02T21:26:58Z"
      },
      "body": "## Summary\n\nPrevention **B** and **C** from #233 punch list. Both touch step 9a of \\`release.yml\\` so they ship together.\n\nThe v0.5.0 incident sat in the gap between \\`gh release create\\` (step 9a) and \\`gh release upload\\` (step 11). When the upload failed, the operator went investigating; the Release got deleted; GitHub burned the \\`v0.5.0\\` tag. This PR removes that gap and makes the two-step CLAR-V05-003 dispatch path stop creating two Releases per tag.\n\n## B — combine create + asset upload\n\n\\`gh release create\\` now takes the tarball as a positional argument. One transaction, no intermediate \"Release page exists but asset is missing\" state. Step 11 is gone (comment retained pointing at this PR / #233).\n\n## C — promote draft if exists\n\nStep 9a now runs \\`gh release view\\` first:\n\n- **Release exists** (e.g. draft from step 1 of the two-step dispatch): \\`gh release edit --draft=<bool> --prerelease=<bool>\\` flips flags on the existing Release (generated notes preserved), then \\`gh release upload --clobber\\` replaces the asset. One Release per tag.\n- **Release does not exist**: fall through to the B path — \\`gh release create [...flags] \\\"\\${TARBALL}\\\"\\`.\n\nThe two-step path was the source of the orphan draft (id \\`316716256\\` in the v0.5.0 incident, id \\`316748115\\` during the v0.5.1 recovery). Now there's one Release across the dispatch sequence.\n\n## Operator-guide updates (rides with this PR per memory rules)\n\n- §5 step list: describes the create-with-asset transaction and the promote branch.\n- §7 intro: rerunning the workflow against an existing draft is now safe; rule narrows to \"use manual commands for \\`npm publish\\` retries or asset-upload-only fixes\".\n- §7.1: updated wording — workflow rerun is no longer a hard \"do not\".\n\n## Diff size\n\n- \\`.github/workflows/release.yml\\` — step 9a body replaced; step 11 step block replaced with a comment block. Net +44 lines (the new branching logic plus comments).\n- \\`docs/release-operator-guide.md\\` — three small wording updates in §5, §7 intro, §7.1.\n\n## Test plan\n\n- [x] \\`npm run verify\\` green locally (22.6s).\n- [ ] **Integration test = next dispatch.** v0.5.2 or v0.6's first dispatch will exercise the create path; the two-step CLAR-V05-003 dispatch (draft+prerelease → stable+publish) will exercise the promote path. The acceptance bar is \"one Release per tag, asset attached\".\n\n## What this does not touch\n\n- The \\`gh release create\\` \"release already exists\" race that #233 prevention B / C also hint at — the new \\`gh release view\\` probe runs as one operation; if a draft is created between the probe and the create call, we still hit 422. That's a vanishingly rare race in a single-operator dispatch and not worth a transactional fix; left out of scope.\n- Prevention E (Layer-1 readiness probe for the repo immutable-Releases setting) — that's the next PR.\n\nRefs #233 prevention B + C · ADR-0020 · SPEC-V05-002.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/241/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/241/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25098640864,
    "node_id": "REFE_lADOSNUxQM8AAAABBHgE4M8AAAAF1_7d4A",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25098640864",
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
    "commit_id": "44bdc3eb250280e7affc65c2afbf9d84a61088a0",
    "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/44bdc3eb250280e7affc65c2afbf9d84a61088a0",
    "created_at": "2026-05-02T21:02:25Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/241",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/241/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/241/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/241/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/241",
      "id": 4369941728,
      "node_id": "PR_kwDOSNUxQM7Xr5z6",
      "number": 241,
      "title": "fix(release): combine create+upload, promote draft if exists (#233)",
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
      "comments": 5,
      "created_at": "2026-05-02T20:27:28Z",
      "updated_at": "2026-05-02T21:27:00Z",
      "closed_at": "2026-05-02T21:26:58Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/241",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/241",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/241.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/241.patch",
        "merged_at": "2026-05-02T21:26:58Z"
      },
      "body": "## Summary\n\nPrevention **B** and **C** from #233 punch list. Both touch step 9a of \\`release.yml\\` so they ship together.\n\nThe v0.5.0 incident sat in the gap between \\`gh release create\\` (step 9a) and \\`gh release upload\\` (step 11). When the upload failed, the operator went investigating; the Release got deleted; GitHub burned the \\`v0.5.0\\` tag. This PR removes that gap and makes the two-step CLAR-V05-003 dispatch path stop creating two Releases per tag.\n\n## B — combine create + asset upload\n\n\\`gh release create\\` now takes the tarball as a positional argument. One transaction, no intermediate \"Release page exists but asset is missing\" state. Step 11 is gone (comment retained pointing at this PR / #233).\n\n## C — promote draft if exists\n\nStep 9a now runs \\`gh release view\\` first:\n\n- **Release exists** (e.g. draft from step 1 of the two-step dispatch): \\`gh release edit --draft=<bool> --prerelease=<bool>\\` flips flags on the existing Release (generated notes preserved), then \\`gh release upload --clobber\\` replaces the asset. One Release per tag.\n- **Release does not exist**: fall through to the B path — \\`gh release create [...flags] \\\"\\${TARBALL}\\\"\\`.\n\nThe two-step path was the source of the orphan draft (id \\`316716256\\` in the v0.5.0 incident, id \\`316748115\\` during the v0.5.1 recovery). Now there's one Release across the dispatch sequence.\n\n## Operator-guide updates (rides with this PR per memory rules)\n\n- §5 step list: describes the create-with-asset transaction and the promote branch.\n- §7 intro: rerunning the workflow against an existing draft is now safe; rule narrows to \"use manual commands for \\`npm publish\\` retries or asset-upload-only fixes\".\n- §7.1: updated wording — workflow rerun is no longer a hard \"do not\".\n\n## Diff size\n\n- \\`.github/workflows/release.yml\\` — step 9a body replaced; step 11 step block replaced with a comment block. Net +44 lines (the new branching logic plus comments).\n- \\`docs/release-operator-guide.md\\` — three small wording updates in §5, §7 intro, §7.1.\n\n## Test plan\n\n- [x] \\`npm run verify\\` green locally (22.6s).\n- [ ] **Integration test = next dispatch.** v0.5.2 or v0.6's first dispatch will exercise the create path; the two-step CLAR-V05-003 dispatch (draft+prerelease → stable+publish) will exercise the promote path. The acceptance bar is \"one Release per tag, asset attached\".\n\n## What this does not touch\n\n- The \\`gh release create\\` \"release already exists\" race that #233 prevention B / C also hint at — the new \\`gh release view\\` probe runs as one operation; if a draft is created between the probe and the create call, we still hit 422. That's a vanishingly rare race in a single-operator dispatch and not worth a transactional fix; left out of scope.\n- Prevention E (Layer-1 readiness probe for the repo immutable-Releases setting) — that's the next PR.\n\nRefs #233 prevention B + C · ADR-0020 · SPEC-V05-002.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/241/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/241/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25098466958,
    "node_id": "SE_lADOSNUxQM8AAAABBHgE4M8AAAAF1_w2jg",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25098466958",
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
    "created_at": "2026-05-02T20:44:22Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/241",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/241/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/241/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/241/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/241",
      "id": 4369941728,
      "node_id": "PR_kwDOSNUxQM7Xr5z6",
      "number": 241,
      "title": "fix(release): combine create+upload, promote draft if exists (#233)",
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
      "comments": 5,
      "created_at": "2026-05-02T20:27:28Z",
      "updated_at": "2026-05-02T21:27:00Z",
      "closed_at": "2026-05-02T21:26:58Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/241",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/241",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/241.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/241.patch",
        "merged_at": "2026-05-02T21:26:58Z"
      },
      "body": "## Summary\n\nPrevention **B** and **C** from #233 punch list. Both touch step 9a of \\`release.yml\\` so they ship together.\n\nThe v0.5.0 incident sat in the gap between \\`gh release create\\` (step 9a) and \\`gh release upload\\` (step 11). When the upload failed, the operator went investigating; the Release got deleted; GitHub burned the \\`v0.5.0\\` tag. This PR removes that gap and makes the two-step CLAR-V05-003 dispatch path stop creating two Releases per tag.\n\n## B — combine create + asset upload\n\n\\`gh release create\\` now takes the tarball as a positional argument. One transaction, no intermediate \"Release page exists but asset is missing\" state. Step 11 is gone (comment retained pointing at this PR / #233).\n\n## C — promote draft if exists\n\nStep 9a now runs \\`gh release view\\` first:\n\n- **Release exists** (e.g. draft from step 1 of the two-step dispatch): \\`gh release edit --draft=<bool> --prerelease=<bool>\\` flips flags on the existing Release (generated notes preserved), then \\`gh release upload --clobber\\` replaces the asset. One Release per tag.\n- **Release does not exist**: fall through to the B path — \\`gh release create [...flags] \\\"\\${TARBALL}\\\"\\`.\n\nThe two-step path was the source of the orphan draft (id \\`316716256\\` in the v0.5.0 incident, id \\`316748115\\` during the v0.5.1 recovery). Now there's one Release across the dispatch sequence.\n\n## Operator-guide updates (rides with this PR per memory rules)\n\n- §5 step list: describes the create-with-asset transaction and the promote branch.\n- §7 intro: rerunning the workflow against an existing draft is now safe; rule narrows to \"use manual commands for \\`npm publish\\` retries or asset-upload-only fixes\".\n- §7.1: updated wording — workflow rerun is no longer a hard \"do not\".\n\n## Diff size\n\n- \\`.github/workflows/release.yml\\` — step 9a body replaced; step 11 step block replaced with a comment block. Net +44 lines (the new branching logic plus comments).\n- \\`docs/release-operator-guide.md\\` — three small wording updates in §5, §7 intro, §7.1.\n\n## Test plan\n\n- [x] \\`npm run verify\\` green locally (22.6s).\n- [ ] **Integration test = next dispatch.** v0.5.2 or v0.6's first dispatch will exercise the create path; the two-step CLAR-V05-003 dispatch (draft+prerelease → stable+publish) will exercise the promote path. The acceptance bar is \"one Release per tag, asset attached\".\n\n## What this does not touch\n\n- The \\`gh release create\\` \"release already exists\" race that #233 prevention B / C also hint at — the new \\`gh release view\\` probe runs as one operation; if a draft is created between the probe and the create call, we still hit 422. That's a vanishingly rare race in a single-operator dispatch and not worth a transactional fix; left out of scope.\n- Prevention E (Layer-1 readiness probe for the repo immutable-Releases setting) — that's the next PR.\n\nRefs #233 prevention B + C · ADR-0020 · SPEC-V05-002.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/241/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/241/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25098466945,
    "node_id": "MEE_lADOSNUxQM8AAAABBHgE4M8AAAAF1_w2gQ",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25098466945",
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
    "created_at": "2026-05-02T20:44:22Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/241",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/241/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/241/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/241/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/241",
      "id": 4369941728,
      "node_id": "PR_kwDOSNUxQM7Xr5z6",
      "number": 241,
      "title": "fix(release): combine create+upload, promote draft if exists (#233)",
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
      "comments": 5,
      "created_at": "2026-05-02T20:27:28Z",
      "updated_at": "2026-05-02T21:27:00Z",
      "closed_at": "2026-05-02T21:26:58Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/241",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/241",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/241.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/241.patch",
        "merged_at": "2026-05-02T21:26:58Z"
      },
      "body": "## Summary\n\nPrevention **B** and **C** from #233 punch list. Both touch step 9a of \\`release.yml\\` so they ship together.\n\nThe v0.5.0 incident sat in the gap between \\`gh release create\\` (step 9a) and \\`gh release upload\\` (step 11). When the upload failed, the operator went investigating; the Release got deleted; GitHub burned the \\`v0.5.0\\` tag. This PR removes that gap and makes the two-step CLAR-V05-003 dispatch path stop creating two Releases per tag.\n\n## B — combine create + asset upload\n\n\\`gh release create\\` now takes the tarball as a positional argument. One transaction, no intermediate \"Release page exists but asset is missing\" state. Step 11 is gone (comment retained pointing at this PR / #233).\n\n## C — promote draft if exists\n\nStep 9a now runs \\`gh release view\\` first:\n\n- **Release exists** (e.g. draft from step 1 of the two-step dispatch): \\`gh release edit --draft=<bool> --prerelease=<bool>\\` flips flags on the existing Release (generated notes preserved), then \\`gh release upload --clobber\\` replaces the asset. One Release per tag.\n- **Release does not exist**: fall through to the B path — \\`gh release create [...flags] \\\"\\${TARBALL}\\\"\\`.\n\nThe two-step path was the source of the orphan draft (id \\`316716256\\` in the v0.5.0 incident, id \\`316748115\\` during the v0.5.1 recovery). Now there's one Release across the dispatch sequence.\n\n## Operator-guide updates (rides with this PR per memory rules)\n\n- §5 step list: describes the create-with-asset transaction and the promote branch.\n- §7 intro: rerunning the workflow against an existing draft is now safe; rule narrows to \"use manual commands for \\`npm publish\\` retries or asset-upload-only fixes\".\n- §7.1: updated wording — workflow rerun is no longer a hard \"do not\".\n\n## Diff size\n\n- \\`.github/workflows/release.yml\\` — step 9a body replaced; step 11 step block replaced with a comment block. Net +44 lines (the new branching logic plus comments).\n- \\`docs/release-operator-guide.md\\` — three small wording updates in §5, §7 intro, §7.1.\n\n## Test plan\n\n- [x] \\`npm run verify\\` green locally (22.6s).\n- [ ] **Integration test = next dispatch.** v0.5.2 or v0.6's first dispatch will exercise the create path; the two-step CLAR-V05-003 dispatch (draft+prerelease → stable+publish) will exercise the promote path. The acceptance bar is \"one Release per tag, asset attached\".\n\n## What this does not touch\n\n- The \\`gh release create\\` \"release already exists\" race that #233 prevention B / C also hint at — the new \\`gh release view\\` probe runs as one operation; if a draft is created between the probe and the create call, we still hit 422. That's a vanishingly rare race in a single-operator dispatch and not worth a transactional fix; left out of scope.\n- Prevention E (Layer-1 readiness probe for the repo immutable-Releases setting) — that's the next PR.\n\nRefs #233 prevention B + C · ADR-0020 · SPEC-V05-002.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/241/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/241/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25098465704,
    "node_id": "REFE_lADOSNUxQM8AAAABBHgE4M8AAAAF1_wxqA",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25098465704",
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
    "commit_id": "7a70bbd8767814a0994b7acf645c262f661706ee",
    "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/7a70bbd8767814a0994b7acf645c262f661706ee",
    "created_at": "2026-05-02T20:44:16Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/241",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/241/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/241/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/241/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/241",
      "id": 4369941728,
      "node_id": "PR_kwDOSNUxQM7Xr5z6",
      "number": 241,
      "title": "fix(release): combine create+upload, promote draft if exists (#233)",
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
      "comments": 5,
      "created_at": "2026-05-02T20:27:28Z",
      "updated_at": "2026-05-02T21:27:00Z",
      "closed_at": "2026-05-02T21:26:58Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/241",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/241",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/241.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/241.patch",
        "merged_at": "2026-05-02T21:26:58Z"
      },
      "body": "## Summary\n\nPrevention **B** and **C** from #233 punch list. Both touch step 9a of \\`release.yml\\` so they ship together.\n\nThe v0.5.0 incident sat in the gap between \\`gh release create\\` (step 9a) and \\`gh release upload\\` (step 11). When the upload failed, the operator went investigating; the Release got deleted; GitHub burned the \\`v0.5.0\\` tag. This PR removes that gap and makes the two-step CLAR-V05-003 dispatch path stop creating two Releases per tag.\n\n## B — combine create + asset upload\n\n\\`gh release create\\` now takes the tarball as a positional argument. One transaction, no intermediate \"Release page exists but asset is missing\" state. Step 11 is gone (comment retained pointing at this PR / #233).\n\n## C — promote draft if exists\n\nStep 9a now runs \\`gh release view\\` first:\n\n- **Release exists** (e.g. draft from step 1 of the two-step dispatch): \\`gh release edit --draft=<bool> --prerelease=<bool>\\` flips flags on the existing Release (generated notes preserved), then \\`gh release upload --clobber\\` replaces the asset. One Release per tag.\n- **Release does not exist**: fall through to the B path — \\`gh release create [...flags] \\\"\\${TARBALL}\\\"\\`.\n\nThe two-step path was the source of the orphan draft (id \\`316716256\\` in the v0.5.0 incident, id \\`316748115\\` during the v0.5.1 recovery). Now there's one Release across the dispatch sequence.\n\n## Operator-guide updates (rides with this PR per memory rules)\n\n- §5 step list: describes the create-with-asset transaction and the promote branch.\n- §7 intro: rerunning the workflow against an existing draft is now safe; rule narrows to \"use manual commands for \\`npm publish\\` retries or asset-upload-only fixes\".\n- §7.1: updated wording — workflow rerun is no longer a hard \"do not\".\n\n## Diff size\n\n- \\`.github/workflows/release.yml\\` — step 9a body replaced; step 11 step block replaced with a comment block. Net +44 lines (the new branching logic plus comments).\n- \\`docs/release-operator-guide.md\\` — three small wording updates in §5, §7 intro, §7.1.\n\n## Test plan\n\n- [x] \\`npm run verify\\` green locally (22.6s).\n- [ ] **Integration test = next dispatch.** v0.5.2 or v0.6's first dispatch will exercise the create path; the two-step CLAR-V05-003 dispatch (draft+prerelease → stable+publish) will exercise the promote path. The acceptance bar is \"one Release per tag, asset attached\".\n\n## What this does not touch\n\n- The \\`gh release create\\` \"release already exists\" race that #233 prevention B / C also hint at — the new \\`gh release view\\` probe runs as one operation; if a draft is created between the probe and the create call, we still hit 422. That's a vanishingly rare race in a single-operator dispatch and not worth a transactional fix; left out of scope.\n- Prevention E (Layer-1 readiness probe for the repo immutable-Releases setting) — that's the next PR.\n\nRefs #233 prevention B + C · ADR-0020 · SPEC-V05-002.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/241/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/241/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25098370301,
    "node_id": "SE_lADOSNUxQM8AAAABBHgE4M8AAAAF1_q8_Q",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25098370301",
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
    "created_at": "2026-05-02T20:34:37Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/241",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/241/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/241/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/241/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/241",
      "id": 4369941728,
      "node_id": "PR_kwDOSNUxQM7Xr5z6",
      "number": 241,
      "title": "fix(release): combine create+upload, promote draft if exists (#233)",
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
      "comments": 5,
      "created_at": "2026-05-02T20:27:28Z",
      "updated_at": "2026-05-02T21:27:00Z",
      "closed_at": "2026-05-02T21:26:58Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/241",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/241",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/241.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/241.patch",
        "merged_at": "2026-05-02T21:26:58Z"
      },
      "body": "## Summary\n\nPrevention **B** and **C** from #233 punch list. Both touch step 9a of \\`release.yml\\` so they ship together.\n\nThe v0.5.0 incident sat in the gap between \\`gh release create\\` (step 9a) and \\`gh release upload\\` (step 11). When the upload failed, the operator went investigating; the Release got deleted; GitHub burned the \\`v0.5.0\\` tag. This PR removes that gap and makes the two-step CLAR-V05-003 dispatch path stop creating two Releases per tag.\n\n## B — combine create + asset upload\n\n\\`gh release create\\` now takes the tarball as a positional argument. One transaction, no intermediate \"Release page exists but asset is missing\" state. Step 11 is gone (comment retained pointing at this PR / #233).\n\n## C — promote draft if exists\n\nStep 9a now runs \\`gh release view\\` first:\n\n- **Release exists** (e.g. draft from step 1 of the two-step dispatch): \\`gh release edit --draft=<bool> --prerelease=<bool>\\` flips flags on the existing Release (generated notes preserved), then \\`gh release upload --clobber\\` replaces the asset. One Release per tag.\n- **Release does not exist**: fall through to the B path — \\`gh release create [...flags] \\\"\\${TARBALL}\\\"\\`.\n\nThe two-step path was the source of the orphan draft (id \\`316716256\\` in the v0.5.0 incident, id \\`316748115\\` during the v0.5.1 recovery). Now there's one Release across the dispatch sequence.\n\n## Operator-guide updates (rides with this PR per memory rules)\n\n- §5 step list: describes the create-with-asset transaction and the promote branch.\n- §7 intro: rerunning the workflow against an existing draft is now safe; rule narrows to \"use manual commands for \\`npm publish\\` retries or asset-upload-only fixes\".\n- §7.1: updated wording — workflow rerun is no longer a hard \"do not\".\n\n## Diff size\n\n- \\`.github/workflows/release.yml\\` — step 9a body replaced; step 11 step block replaced with a comment block. Net +44 lines (the new branching logic plus comments).\n- \\`docs/release-operator-guide.md\\` — three small wording updates in §5, §7 intro, §7.1.\n\n## Test plan\n\n- [x] \\`npm run verify\\` green locally (22.6s).\n- [ ] **Integration test = next dispatch.** v0.5.2 or v0.6's first dispatch will exercise the create path; the two-step CLAR-V05-003 dispatch (draft+prerelease → stable+publish) will exercise the promote path. The acceptance bar is \"one Release per tag, asset attached\".\n\n## What this does not touch\n\n- The \\`gh release create\\` \"release already exists\" race that #233 prevention B / C also hint at — the new \\`gh release view\\` probe runs as one operation; if a draft is created between the probe and the create call, we still hit 422. That's a vanishingly rare race in a single-operator dispatch and not worth a transactional fix; left out of scope.\n- Prevention E (Layer-1 readiness probe for the repo immutable-Releases setting) — that's the next PR.\n\nRefs #233 prevention B + C · ADR-0020 · SPEC-V05-002.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/241/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/241/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25098370297,
    "node_id": "MEE_lADOSNUxQM8AAAABBHgE4M8AAAAF1_q8-Q",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25098370297",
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
    "created_at": "2026-05-02T20:34:37Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/241",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/241/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/241/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/241/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/241",
      "id": 4369941728,
      "node_id": "PR_kwDOSNUxQM7Xr5z6",
      "number": 241,
      "title": "fix(release): combine create+upload, promote draft if exists (#233)",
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
      "comments": 5,
      "created_at": "2026-05-02T20:27:28Z",
      "updated_at": "2026-05-02T21:27:00Z",
      "closed_at": "2026-05-02T21:26:58Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/241",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/241",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/241.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/241.patch",
        "merged_at": "2026-05-02T21:26:58Z"
      },
      "body": "## Summary\n\nPrevention **B** and **C** from #233 punch list. Both touch step 9a of \\`release.yml\\` so they ship together.\n\nThe v0.5.0 incident sat in the gap between \\`gh release create\\` (step 9a) and \\`gh release upload\\` (step 11). When the upload failed, the operator went investigating; the Release got deleted; GitHub burned the \\`v0.5.0\\` tag. This PR removes that gap and makes the two-step CLAR-V05-003 dispatch path stop creating two Releases per tag.\n\n## B — combine create + asset upload\n\n\\`gh release create\\` now takes the tarball as a positional argument. One transaction, no intermediate \"Release page exists but asset is missing\" state. Step 11 is gone (comment retained pointing at this PR / #233).\n\n## C — promote draft if exists\n\nStep 9a now runs \\`gh release view\\` first:\n\n- **Release exists** (e.g. draft from step 1 of the two-step dispatch): \\`gh release edit --draft=<bool> --prerelease=<bool>\\` flips flags on the existing Release (generated notes preserved), then \\`gh release upload --clobber\\` replaces the asset. One Release per tag.\n- **Release does not exist**: fall through to the B path — \\`gh release create [...flags] \\\"\\${TARBALL}\\\"\\`.\n\nThe two-step path was the source of the orphan draft (id \\`316716256\\` in the v0.5.0 incident, id \\`316748115\\` during the v0.5.1 recovery). Now there's one Release across the dispatch sequence.\n\n## Operator-guide updates (rides with this PR per memory rules)\n\n- §5 step list: describes the create-with-asset transaction and the promote branch.\n- §7 intro: rerunning the workflow against an existing draft is now safe; rule narrows to \"use manual commands for \\`npm publish\\` retries or asset-upload-only fixes\".\n- §7.1: updated wording — workflow rerun is no longer a hard \"do not\".\n\n## Diff size\n\n- \\`.github/workflows/release.yml\\` — step 9a body replaced; step 11 step block replaced with a comment block. Net +44 lines (the new branching logic plus comments).\n- \\`docs/release-operator-guide.md\\` — three small wording updates in §5, §7 intro, §7.1.\n\n## Test plan\n\n- [x] \\`npm run verify\\` green locally (22.6s).\n- [ ] **Integration test = next dispatch.** v0.5.2 or v0.6's first dispatch will exercise the create path; the two-step CLAR-V05-003 dispatch (draft+prerelease → stable+publish) will exercise the promote path. The acceptance bar is \"one Release per tag, asset attached\".\n\n## What this does not touch\n\n- The \\`gh release create\\` \"release already exists\" race that #233 prevention B / C also hint at — the new \\`gh release view\\` probe runs as one operation; if a draft is created between the probe and the create call, we still hit 422. That's a vanishingly rare race in a single-operator dispatch and not worth a transactional fix; left out of scope.\n- Prevention E (Layer-1 readiness probe for the repo immutable-Releases setting) — that's the next PR.\n\nRefs #233 prevention B + C · ADR-0020 · SPEC-V05-002.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/241/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/241/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  }
]
```

## Reviews

### Review 4215477480

- Author: chatgpt-codex-connector[bot]
- State: COMMENTED
- Commit: 9fcb6f5197492f54e61e0272952acb3faa687662
- Submitted: 2026-05-02T20:30:46Z
- URL: https://github.com/Luis85/agentic-workflow/pull/241#pullrequestreview-4215477480


### 💡 Codex Review

Here are some automated review suggestions for this pull request.

**Reviewed commit:** `9fcb6f5197`
    

<details> <summary>ℹ️ About Codex in GitHub</summary>
<br/>

[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you
- Open a pull request for review
- Mark a draft as ready
- Comment "@codex review".

If Codex has suggestions, it will comment; otherwise it will react with 👍.




Codex can also answer questions or update the PR. Try commenting "@codex address that feedback".
            
</details>

### Review 4215487908

- Author: chatgpt-codex-connector[bot]
- State: COMMENTED
- Commit: 9ca1d8b1e6eda5093dc53e613a0bd020246f41d5
- Submitted: 2026-05-02T20:37:03Z
- URL: https://github.com/Luis85/agentic-workflow/pull/241#pullrequestreview-4215487908


### 💡 Codex Review

Here are some automated review suggestions for this pull request.

**Reviewed commit:** `9ca1d8b1e6`
    

<details> <summary>ℹ️ About Codex in GitHub</summary>
<br/>

[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you
- Open a pull request for review
- Mark a draft as ready
- Comment "@codex review".

If Codex has suggestions, it will comment; otherwise it will react with 👍.




Codex can also answer questions or update the PR. Try commenting "@codex address that feedback".
            
</details>

### Review 4215497771

- Author: chatgpt-codex-connector[bot]
- State: COMMENTED
- Commit: 7a70bbd8767814a0994b7acf645c262f661706ee
- Submitted: 2026-05-02T20:48:22Z
- URL: https://github.com/Luis85/agentic-workflow/pull/241#pullrequestreview-4215497771


### 💡 Codex Review

Here are some automated review suggestions for this pull request.

**Reviewed commit:** `7a70bbd876`
    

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

### Review Comment 3177181445

- Author: chatgpt-codex-connector[bot]
- Path: .github/workflows/release.yml
- Line: 260
- Commit: 44bdc3eb250280e7affc65c2afbf9d84a61088a0
- Created: 2026-05-02T20:30:46Z
- Updated: 2026-05-02T20:30:46Z
- URL: https://github.com/Luis85/agentic-workflow/pull/241#discussion_r3177181445

```diff
@@ -168,32 +168,80 @@ jobs:
             exit 1
           fi
 
-      # Step 9a — non-dry-run: create the GitHub Release. Generated notes use
-      # the `.github/release.yml` categories from PR #156 (T-V05-003).
-      - name: Create GitHub Release
+      # Step 9a — non-dry-run: create the GitHub Release and attach the
+      # candidate tarball in one call, OR promote-in-place if a Release for
+      # this tag already exists. Generated notes use the
+      # `.github/release.yml` categories from PR #156 (T-V05-003).
+      #
+      # Two changes from the original step (#233 prevention B + C):
+      #
+      # B — combine create + asset upload. The tarball is passed as a
+      #     positional argument to `gh release create`, so the Release page
+      #     and its asset land in one transaction. The original two-step
+      #     shape (create, then a separate `gh release upload` in step 11)
+      #     left a window where `gh release create` had succeeded but the
+      #     asset was missing — exactly the failure mode that turned the
+      #     v0.5.0 incident from "transient asset upload glitch" into
+      #     "operator deletes the Release, GitHub burns the tag" (#233).
+      #
+      # C — promote-draft-if-exists. The two-step CLAR-V05-003 dispatch
+      #     path (step 1: draft + prerelease; step 2: stable + publish)
+      #     used to call `gh release create` twice for one tag, which
+      #     creates two separate Releases — orphan draft from step 1,
+      #     stable from step 2. Now step 2 detects the draft via
+      #     `gh release view`, flips its flags via `gh release edit`, and
+      #     replaces the asset with `--clobber`. Result: one Release per
+      #     tag, regardless of dispatch shape.
+      #
+      # `--verify-tag` on the create branch makes `gh release create` fail
+      # if `vX.Y.Z` does not already exist (Codex P2 on PR #159). Without
+      # it, `gh release create` auto-creates the tag from `--target main`
+      # when it is missing, which would silently bypass the ADR-0020
+      # requirement that the canonical tag is cut on main *before* the
+      # workflow runs. Layer 1 readiness already enforces this, but
+      # `--verify-tag` is a cheap defence-in-depth against a tag-race or
+      # readiness-gap path.
+      - name: Create or promote GitHub Release
         if: ${{ ! inputs.dry_run }}
         env:
           GH_TOKEN: ${{ secrets.GITHUB_TOKEN }}
           INPUT_VERSION: ${{ inputs.version }}
           INPUT_PRERELEASE: ${{ inputs.prerelease }}
           INPUT_DRAFT: ${{ inputs.draft }}
+          TARBALL: ${{ steps.pack.outputs.tarball }}
         run: |
-          flags=()
-          if [ "${INPUT_PRERELEASE}" = "true" ]; then flags+=(--prerelease); fi
-          if [ "${INPUT_DRAFT}" = "true" ]; then flags+=(--draft); fi
-          # `--verify-tag` makes `gh release create` fail if `vX.Y.Z` does not
-          # already exist (Codex P2 on PR #159). Without it, `gh release
-          # create` auto-creates the tag from `--target main` when it is
-          # missing, which would silently bypass the ADR-0020 requirement that
-          # the canonical tag is cut on main *before* the workflow runs.
-          # Layer 1 readiness already enforces this, but `--verify-tag` is a
-          # cheap defence-in-depth against a tag-race or readiness-gap path.
-          gh release create "v${INPUT_VERSION}" \
-            --target main \
-            --title "v${INPUT_VERSION}" \
-            --verify-tag \
-            --generate-notes \
-            "${flags[@]}"
+          # Detect existing Release for this tag. `gh release view` exits
+          # non-zero (and writes "release not found" to stderr) when no
+          # Release exists, so a clean exit means we promote-in-place.
+          set +e
+          existing="$(gh release view "v${INPUT_VERSION}" --json tagName,isDraft 2>/dev/null)"
+          existing_exit=$?
+          set -e
+          if [ "$existing_exit" -eq 0 ]; then
+            echo "::notice::Release for v${INPUT_VERSION} already exists — promoting in place (#233 prevention C)"
+            # `gh release edit` preserves generated notes from the prior
+            # create call. Pass `--draft=<bool>` and `--prerelease=<bool>`
+            # explicitly so flipping from draft+prerelease (step 1) to
+            # stable (step 2) takes effect deterministically.
+            gh release edit "v${INPUT_VERSION}" \
+              --draft="${INPUT_DRAFT}" \
+              --prerelease="${INPUT_PRERELEASE}"
```

**<sub><sub>![P1 Badge](https://img.shields.io/badge/P1-orange?style=flat)</sub></sub>  Prevent reruns from downgrading a published release**

When a release already exists, this step blindly applies the workflow inputs to `gh release edit`, including `draft=true`. In the two-step CLAR flow, rerunning the earlier draft dispatch after a stable publish will flip an already-published release back to draft/prerelease, effectively unpublishing it and changing user-visible release state. Before this commit, that rerun failed on `gh release create` and left the stable release untouched.

Useful? React with 👍 / 👎.

### Review Comment 3177191570

- Author: chatgpt-codex-connector[bot]
- Path: .github/workflows/release.yml
- Line: 228
- Commit: 9ca1d8b1e6eda5093dc53e613a0bd020246f41d5
- Created: 2026-05-02T20:37:04Z
- Updated: 2026-05-02T20:37:04Z
- URL: https://github.com/Luis85/agentic-workflow/pull/241#discussion_r3177191570

```diff
@@ -168,32 +168,77 @@ jobs:
             exit 1
           fi
 
-      # Step 9a — non-dry-run: create the GitHub Release. Generated notes use
-      # the `.github/release.yml` categories from PR #156 (T-V05-003).
-      - name: Create GitHub Release
+      # Step 9a — non-dry-run: create the GitHub Release and attach the
+      # candidate tarball in one call, OR promote-in-place if a Release for
+      # this tag already exists. Generated notes use the
+      # `.github/release.yml` categories from PR #156 (T-V05-003).
+      #
+      # Two changes from the original step (#233 prevention B + C):
+      #
+      # B — combine create + asset upload. The tarball is passed as a
+      #     positional argument to `gh release create`, so the Release page
+      #     and its asset land in one transaction. The original two-step
+      #     shape (create, then a separate `gh release upload` in step 11)
+      #     left a window where `gh release create` had succeeded but the
+      #     asset was missing — exactly the failure mode that turned the
+      #     v0.5.0 incident from "transient asset upload glitch" into
+      #     "operator deletes the Release, GitHub burns the tag" (#233).
+      #
+      # C — promote-draft-if-exists. The two-step CLAR-V05-003 dispatch
+      #     path (step 1: draft + prerelease; step 2: stable + publish)
+      #     used to call `gh release create` twice for one tag, which
+      #     creates two separate Releases — orphan draft from step 1,
+      #     stable from step 2. Now step 2 detects the draft via
+      #     `gh release view`, flips its flags via `gh release edit`, and
+      #     replaces the asset with `--clobber`. Result: one Release per
+      #     tag, regardless of dispatch shape.
+      #
+      # `--verify-tag` on the create branch makes `gh release create` fail
+      # if `vX.Y.Z` does not already exist (Codex P2 on PR #159). Without
+      # it, `gh release create` auto-creates the tag from `--target main`
+      # when it is missing, which would silently bypass the ADR-0020
+      # requirement that the canonical tag is cut on main *before* the
+      # workflow runs. Layer 1 readiness already enforces this, but
+      # `--verify-tag` is a cheap defence-in-depth against a tag-race or
+      # readiness-gap path.
+      - name: Create or promote GitHub Release
         if: ${{ ! inputs.dry_run }}
         env:
           GH_TOKEN: ${{ secrets.GITHUB_TOKEN }}
           INPUT_VERSION: ${{ inputs.version }}
           INPUT_PRERELEASE: ${{ inputs.prerelease }}
           INPUT_DRAFT: ${{ inputs.draft }}
+          TARBALL: ${{ steps.pack.outputs.tarball }}
         run: |
-          flags=()
-          if [ "${INPUT_PRERELEASE}" = "true" ]; then flags+=(--prerelease); fi
-          if [ "${INPUT_DRAFT}" = "true" ]; then flags+=(--draft); fi
-          # `--verify-tag` makes `gh release create` fail if `vX.Y.Z` does not
-          # already exist (Codex P2 on PR #159). Without it, `gh release
-          # create` auto-creates the tag from `--target main` when it is
-          # missing, which would silently bypass the ADR-0020 requirement that
-          # the canonical tag is cut on main *before* the workflow runs.
-          # Layer 1 readiness already enforces this, but `--verify-tag` is a
-          # cheap defence-in-depth against a tag-race or readiness-gap path.
-          gh release create "v${INPUT_VERSION}" \
-            --target main \
-            --title "v${INPUT_VERSION}" \
-            --verify-tag \
-            --generate-notes \
-            "${flags[@]}"
+          # Detect existing Release for this tag. `gh release view` exits
+          # non-zero (and writes "release not found" to stderr) when no
+          # Release exists, so a clean exit means we promote-in-place.
+          # Output is discarded — only the exit code matters here.
+          if gh release view "v${INPUT_VERSION}" --json tagName,isDraft >/dev/null 2>&1; then
+            echo "::notice::Release for v${INPUT_VERSION} already exists — promoting in place (#233 prevention C)"
+            # `gh release edit` preserves generated notes from the prior
+            # create call. Pass `--draft=<bool>` and `--prerelease=<bool>`
+            # explicitly so flipping from draft+prerelease (step 1) to
+            # stable (step 2) takes effect deterministically.
+            gh release edit "v${INPUT_VERSION}" \
+              --draft="${INPUT_DRAFT}" \
+              --prerelease="${INPUT_PRERELEASE}"
+            # `--clobber` replaces a stale or partial asset from the
+            # earlier dispatch. Idempotent (NFR-V05-005).
+            gh release upload "v${INPUT_VERSION}" "${TARBALL}" --clobber
```

**<sub><sub>![P1 Badge](https://img.shields.io/badge/P1-orange?style=flat)</sub></sub>  Guard against asset loss when promoting existing releases**

In the new promote-in-place branch, `gh release upload ... --clobber` now runs for any existing release tag; this introduces a destructive failure mode on reruns of already-published releases. Per `gh release upload` docs, `--clobber` deletes the existing asset before uploading, and if the upload fails (network/API hiccup), the original asset is lost, leaving a published release without its tarball. Previously, reruns failed at `gh release create` before touching existing assets, so this regression can now corrupt release artifacts.

Useful? React with 👍 / 👎.

### Review Comment 3177204120

- Author: chatgpt-codex-connector[bot]
- Path: .github/workflows/release.yml
- Line: 260
- Commit: 44bdc3eb250280e7affc65c2afbf9d84a61088a0
- Created: 2026-05-02T20:48:22Z
- Updated: 2026-05-02T20:48:22Z
- URL: https://github.com/Luis85/agentic-workflow/pull/241#discussion_r3177204120

```diff
@@ -168,32 +168,107 @@ jobs:
             exit 1
           fi
 
-      # Step 9a — non-dry-run: create the GitHub Release. Generated notes use
-      # the `.github/release.yml` categories from PR #156 (T-V05-003).
-      - name: Create GitHub Release
+      # Step 9a — non-dry-run: create the GitHub Release and attach the
+      # candidate tarball in one call, OR promote-in-place if a Release for
+      # this tag already exists. Generated notes use the
+      # `.github/release.yml` categories from PR #156 (T-V05-003).
+      #
+      # Two changes from the original step (#233 prevention B + C):
+      #
+      # B — combine create + asset upload. The tarball is passed as a
+      #     positional argument to `gh release create`, so the Release page
+      #     and its asset land in one transaction. The original two-step
+      #     shape (create, then a separate `gh release upload` in step 11)
+      #     left a window where `gh release create` had succeeded but the
+      #     asset was missing — exactly the failure mode that turned the
+      #     v0.5.0 incident from "transient asset upload glitch" into
+      #     "operator deletes the Release, GitHub burns the tag" (#233).
+      #
+      # C — promote-draft-if-exists. The two-step CLAR-V05-003 dispatch
+      #     path (step 1: draft + prerelease; step 2: stable + publish)
+      #     used to call `gh release create` twice for one tag, which
+      #     creates two separate Releases — orphan draft from step 1,
+      #     stable from step 2. Now step 2 detects the draft via
+      #     `gh release view`, flips its flags via `gh release edit`, and
+      #     replaces the asset with `--clobber`. Result: one Release per
+      #     tag, regardless of dispatch shape.
+      #
+      # `--verify-tag` on the create branch makes `gh release create` fail
+      # if `vX.Y.Z` does not already exist (Codex P2 on PR #159). Without
+      # it, `gh release create` auto-creates the tag from `--target main`
+      # when it is missing, which would silently bypass the ADR-0020
+      # requirement that the canonical tag is cut on main *before* the
+      # workflow runs. Layer 1 readiness already enforces this, but
+      # `--verify-tag` is a cheap defence-in-depth against a tag-race or
+      # readiness-gap path.
+      - name: Create or promote GitHub Release
         if: ${{ ! inputs.dry_run }}
         env:
           GH_TOKEN: ${{ secrets.GITHUB_TOKEN }}
           INPUT_VERSION: ${{ inputs.version }}
           INPUT_PRERELEASE: ${{ inputs.prerelease }}
           INPUT_DRAFT: ${{ inputs.draft }}
+          TARBALL: ${{ steps.pack.outputs.tarball }}
         run: |
-          flags=()
-          if [ "${INPUT_PRERELEASE}" = "true" ]; then flags+=(--prerelease); fi
-          if [ "${INPUT_DRAFT}" = "true" ]; then flags+=(--draft); fi
-          # `--verify-tag` makes `gh release create` fail if `vX.Y.Z` does not
-          # already exist (Codex P2 on PR #159). Without it, `gh release
-          # create` auto-creates the tag from `--target main` when it is
-          # missing, which would silently bypass the ADR-0020 requirement that
-          # the canonical tag is cut on main *before* the workflow runs.
-          # Layer 1 readiness already enforces this, but `--verify-tag` is a
-          # cheap defence-in-depth against a tag-race or readiness-gap path.
-          gh release create "v${INPUT_VERSION}" \
-            --target main \
-            --title "v${INPUT_VERSION}" \
-            --verify-tag \
-            --generate-notes \
-            "${flags[@]}"
+          # Detect existing Release for this tag. `gh release view` exits
+          # non-zero (and writes "release not found" to stderr) when no
+          # Release exists. We capture the JSON shape so we can inspect
+          # the existing Release's draft / prerelease / asset state and
+          # branch safely — the v0.5.1 cycle showed that "blindly apply
+          # inputs" creates two destructive failure modes (Codex P1
+          # round 2 on PR #241).
+          existing_json="$(gh release view "v${INPUT_VERSION}" --json isDraft,isPrerelease,assets 2>/dev/null || true)"
+          if [ -n "${existing_json}" ]; then
+            existing_draft="$(echo "${existing_json}" | jq -r '.isDraft')"
+            existing_prerelease="$(echo "${existing_json}" | jq -r '.isPrerelease')"
+            existing_has_asset="$(echo "${existing_json}" | jq -r '[.assets[]? | select(.name == "'"$(basename "${TARBALL}")"'")] | length > 0')"
+            # Refuse-to-demote guard (Codex P1 round 2 #1): if the
+            # existing Release is already a published stable (draft=false
+            # AND prerelease=false), do NOT let an old draft+prerelease
+            # dispatch flip it back. Such a flip would unpublish a
+            # consumer-visible release; the operator presumably did not
+            # intend that. Stable→stable rerun is a no-op and harmless.
+            if [ "${existing_draft}" = "false" ] && [ "${existing_prerelease}" = "false" ] \
+                && { [ "${INPUT_DRAFT}" = "true" ] || [ "${INPUT_PRERELEASE}" = "true" ]; }; then
+              echo "::error::Release for v${INPUT_VERSION} is already published as stable; refusing to demote it to draft=${INPUT_DRAFT} prerelease=${INPUT_PRERELEASE}. Cut a new vX.Y.(Z+1) instead." >&2
+              exit 1
+            fi
+            echo "::notice::Release for v${INPUT_VERSION} already exists — promoting in place (#233 prevention C)"
+            # `gh release edit` preserves generated notes from the prior
+            # create call. Pass `--draft=<bool>` and `--prerelease=<bool>`
+            # explicitly so flipping from draft+prerelease (step 1) to
+            # stable (step 2) takes effect deterministically.
+            gh release edit "v${INPUT_VERSION}" \
+              --draft="${INPUT_DRAFT}" \
+              --prerelease="${INPUT_PRERELEASE}"
```

**<sub><sub>![P1 Badge](https://img.shields.io/badge/P1-orange?style=flat)</sub></sub>  Upload missing asset before clearing draft flag**

This branch publishes an existing release via `gh release edit --draft=...` before attempting `gh release upload`, which is risky when the existing release is a draft missing the tarball. That state is possible because the `gh release create <tag> <asset>` flow uses separate create-draft/upload/publish API calls (per the `gh release create` manual), so a prior failure can leave a draft without assets. If upload then fails here, you end up with a published release lacking its artifact; on repositories with immutable releases, assets cannot be added after publication, so reruns cannot recover. Uploading first while still draft, then publishing only after success, avoids this trap.

Useful? React with 👍 / 👎.

## Raw API Payload

<details>
<summary>JSON snapshot</summary>

```json
{
  "type": "pull_request",
  "item": {
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/241",
    "id": 3618610426,
    "node_id": "PR_kwDOSNUxQM7Xr5z6",
    "html_url": "https://github.com/Luis85/agentic-workflow/pull/241",
    "diff_url": "https://github.com/Luis85/agentic-workflow/pull/241.diff",
    "patch_url": "https://github.com/Luis85/agentic-workflow/pull/241.patch",
    "issue_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/241",
    "number": 241,
    "state": "closed",
    "locked": false,
    "title": "fix(release): combine create+upload, promote draft if exists (#233)",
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
    "body": "## Summary\n\nPrevention **B** and **C** from #233 punch list. Both touch step 9a of \\`release.yml\\` so they ship together.\n\nThe v0.5.0 incident sat in the gap between \\`gh release create\\` (step 9a) and \\`gh release upload\\` (step 11). When the upload failed, the operator went investigating; the Release got deleted; GitHub burned the \\`v0.5.0\\` tag. This PR removes that gap and makes the two-step CLAR-V05-003 dispatch path stop creating two Releases per tag.\n\n## B — combine create + asset upload\n\n\\`gh release create\\` now takes the tarball as a positional argument. One transaction, no intermediate \"Release page exists but asset is missing\" state. Step 11 is gone (comment retained pointing at this PR / #233).\n\n## C — promote draft if exists\n\nStep 9a now runs \\`gh release view\\` first:\n\n- **Release exists** (e.g. draft from step 1 of the two-step dispatch): \\`gh release edit --draft=<bool> --prerelease=<bool>\\` flips flags on the existing Release (generated notes preserved), then \\`gh release upload --clobber\\` replaces the asset. One Release per tag.\n- **Release does not exist**: fall through to the B path — \\`gh release create [...flags] \\\"\\${TARBALL}\\\"\\`.\n\nThe two-step path was the source of the orphan draft (id \\`316716256\\` in the v0.5.0 incident, id \\`316748115\\` during the v0.5.1 recovery). Now there's one Release across the dispatch sequence.\n\n## Operator-guide updates (rides with this PR per memory rules)\n\n- §5 step list: describes the create-with-asset transaction and the promote branch.\n- §7 intro: rerunning the workflow against an existing draft is now safe; rule narrows to \"use manual commands for \\`npm publish\\` retries or asset-upload-only fixes\".\n- §7.1: updated wording — workflow rerun is no longer a hard \"do not\".\n\n## Diff size\n\n- \\`.github/workflows/release.yml\\` — step 9a body replaced; step 11 step block replaced with a comment block. Net +44 lines (the new branching logic plus comments).\n- \\`docs/release-operator-guide.md\\` — three small wording updates in §5, §7 intro, §7.1.\n\n## Test plan\n\n- [x] \\`npm run verify\\` green locally (22.6s).\n- [ ] **Integration test = next dispatch.** v0.5.2 or v0.6's first dispatch will exercise the create path; the two-step CLAR-V05-003 dispatch (draft+prerelease → stable+publish) will exercise the promote path. The acceptance bar is \"one Release per tag, asset attached\".\n\n## What this does not touch\n\n- The \\`gh release create\\` \"release already exists\" race that #233 prevention B / C also hint at — the new \\`gh release view\\` probe runs as one operation; if a draft is created between the probe and the create call, we still hit 422. That's a vanishingly rare race in a single-operator dispatch and not worth a transactional fix; left out of scope.\n- Prevention E (Layer-1 readiness probe for the repo immutable-Releases setting) — that's the next PR.\n\nRefs #233 prevention B + C · ADR-0020 · SPEC-V05-002.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
    "created_at": "2026-05-02T20:27:28Z",
    "updated_at": "2026-05-02T21:27:00Z",
    "closed_at": "2026-05-02T21:26:58Z",
    "merged_at": "2026-05-02T21:26:58Z",
    "merge_commit_sha": "d6a71ef24a28a726863c07108a6ee497a9a8b308",
    "assignees": [],
    "requested_reviewers": [],
    "requested_teams": [],
    "labels": [],
    "milestone": null,
    "draft": false,
    "commits_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/241/commits",
    "review_comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/241/comments",
    "review_comment_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments{/number}",
    "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/241/comments",
    "statuses_url": "https://api.github.com/repos/Luis85/agentic-workflow/statuses/44bdc3eb250280e7affc65c2afbf9d84a61088a0",
    "head": {
      "label": "Luis85:fix/release-yml-promote-draft-if-exists",
      "ref": "fix/release-yml-promote-draft-if-exists",
      "sha": "44bdc3eb250280e7affc65c2afbf9d84a61088a0",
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
      "sha": "e8097d3db4dd7946bafa90f73a24d657e3afb67d",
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
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/241"
      },
      "html": {
        "href": "https://github.com/Luis85/agentic-workflow/pull/241"
      },
      "issue": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/issues/241"
      },
      "comments": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/issues/241/comments"
      },
      "review_comments": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/241/comments"
      },
      "review_comment": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments{/number}"
      },
      "commits": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/241/commits"
      },
      "statuses": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/statuses/44bdc3eb250280e7affc65c2afbf9d84a61088a0"
      }
    },
    "author_association": "OWNER",
    "auto_merge": null,
    "assignee": null,
    "active_lock_reason": null,
    "commits": 4,
    "changed_files": 2,
    "additions": 109,
    "deletions": 36
  },
  "comments": [
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/comments/4364668747",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/241#issuecomment-4364668747",
      "issue_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/241",
      "id": 4364668747,
      "node_id": "IC_kwDOSNUxQM8AAAABBCePSw",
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
      "created_at": "2026-05-02T20:34:35Z",
      "updated_at": "2026-05-02T20:34:35Z",
      "body": "@codex review",
      "author_association": "OWNER",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/comments/4364668747/reactions",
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
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/comments/4364684960",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/241#issuecomment-4364684960",
      "issue_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/241",
      "id": 4364684960,
      "node_id": "IC_kwDOSNUxQM8AAAABBCfOoA",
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
      "created_at": "2026-05-02T20:44:21Z",
      "updated_at": "2026-05-02T20:44:21Z",
      "body": "@codex review",
      "author_association": "OWNER",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/comments/4364684960/reactions",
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
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/comments/4364720297",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/241#issuecomment-4364720297",
      "issue_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/241",
      "id": 4364720297,
      "node_id": "IC_kwDOSNUxQM8AAAABBChYqQ",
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
      "created_at": "2026-05-02T21:05:34Z",
      "updated_at": "2026-05-02T21:05:34Z",
      "body": "@codex review",
      "author_association": "OWNER",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/comments/4364720297/reactions",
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
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/comments/4364726977",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/241#issuecomment-4364726977",
      "issue_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/241",
      "id": 4364726977,
      "node_id": "IC_kwDOSNUxQM8AAAABBChywQ",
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
      "created_at": "2026-05-02T21:09:36Z",
      "updated_at": "2026-05-02T21:09:36Z",
      "body": "Codex Review: Didn't find any major issues. What shall we delve into next?\n\n<details> <summary>ℹ️ About Codex in GitHub</summary>\n<br/>\n\n[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you\n- Open a pull request for review\n- Mark a draft as ready\n- Comment \"@codex review\".\n\nIf Codex has suggestions, it will comment; otherwise it will react with 👍.\n\n\n\n\nCodex can also answer questions or update the PR. Try commenting \"@codex address that feedback\".\n            \n</details>",
      "author_association": "NONE",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/comments/4364726977/reactions",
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
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/comments/4364746370",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/241#issuecomment-4364746370",
      "issue_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/241",
      "id": 4364746370,
      "node_id": "IC_kwDOSNUxQM8AAAABBCi-gg",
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
      "created_at": "2026-05-02T21:20:50Z",
      "updated_at": "2026-05-02T21:20:50Z",
      "body": "Round-4 Codex re-flagged the three P1s already addressed in round 3 (commit on branch tip). For reviewer reference:\n\n| Round-4 finding | Already addressed at | How |\n|---|---|---|\n| \"Prevent reruns from downgrading a published release\" | `.github/workflows/release.yml` lines 225-235 | Refuse-to-demote guard: if existing Release is `isDraft=false && isPrerelease=false` and the dispatch inputs include `draft=true` or `prerelease=true`, the step exits 1 with an explicit error. Stable→stable rerun is a no-op. |\n| \"Guard against asset loss when promoting existing releases\" | `.github/workflows/release.yml` lines 248-252 | `--clobber` removed entirely. `existing_has_asset` is computed from `gh release view --json assets`; if true, the upload is skipped with a notice. The data-loss path the round-2 finding described is gone. |\n| \"Upload missing asset before clearing draft flag\" | `.github/workflows/release.yml` lines 248-260 | `gh release upload` runs **before** `gh release edit --draft=...`. So the flag flip from draft→stable happens only after the asset is attached. Comments at lines 237-247 and 253-257 document the ordering and the immutable-Releases motivation. |\n\nNo code change needed for round 4 — the bot is re-analyzing the diff without round-3 conversation context. If anything's still wrong I'm happy to look again, but as it stands the guards are in place.",
      "author_association": "OWNER",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/comments/4364746370/reactions",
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
      "id": 25098894119,
      "node_id": "HRDE_lADOSNUxQM8AAAABBHgE4M8AAAAF2AK7Jw",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25098894119",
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
      "created_at": "2026-05-02T21:27:00Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/241",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/241/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/241/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/241/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/241",
        "id": 4369941728,
        "node_id": "PR_kwDOSNUxQM7Xr5z6",
        "number": 241,
        "title": "fix(release): combine create+upload, promote draft if exists (#233)",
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
        "comments": 5,
        "created_at": "2026-05-02T20:27:28Z",
        "updated_at": "2026-05-02T21:27:00Z",
        "closed_at": "2026-05-02T21:26:58Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/241",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/241",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/241.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/241.patch",
          "merged_at": "2026-05-02T21:26:58Z"
        },
        "body": "## Summary\n\nPrevention **B** and **C** from #233 punch list. Both touch step 9a of \\`release.yml\\` so they ship together.\n\nThe v0.5.0 incident sat in the gap between \\`gh release create\\` (step 9a) and \\`gh release upload\\` (step 11). When the upload failed, the operator went investigating; the Release got deleted; GitHub burned the \\`v0.5.0\\` tag. This PR removes that gap and makes the two-step CLAR-V05-003 dispatch path stop creating two Releases per tag.\n\n## B — combine create + asset upload\n\n\\`gh release create\\` now takes the tarball as a positional argument. One transaction, no intermediate \"Release page exists but asset is missing\" state. Step 11 is gone (comment retained pointing at this PR / #233).\n\n## C — promote draft if exists\n\nStep 9a now runs \\`gh release view\\` first:\n\n- **Release exists** (e.g. draft from step 1 of the two-step dispatch): \\`gh release edit --draft=<bool> --prerelease=<bool>\\` flips flags on the existing Release (generated notes preserved), then \\`gh release upload --clobber\\` replaces the asset. One Release per tag.\n- **Release does not exist**: fall through to the B path — \\`gh release create [...flags] \\\"\\${TARBALL}\\\"\\`.\n\nThe two-step path was the source of the orphan draft (id \\`316716256\\` in the v0.5.0 incident, id \\`316748115\\` during the v0.5.1 recovery). Now there's one Release across the dispatch sequence.\n\n## Operator-guide updates (rides with this PR per memory rules)\n\n- §5 step list: describes the create-with-asset transaction and the promote branch.\n- §7 intro: rerunning the workflow against an existing draft is now safe; rule narrows to \"use manual commands for \\`npm publish\\` retries or asset-upload-only fixes\".\n- §7.1: updated wording — workflow rerun is no longer a hard \"do not\".\n\n## Diff size\n\n- \\`.github/workflows/release.yml\\` — step 9a body replaced; step 11 step block replaced with a comment block. Net +44 lines (the new branching logic plus comments).\n- \\`docs/release-operator-guide.md\\` — three small wording updates in §5, §7 intro, §7.1.\n\n## Test plan\n\n- [x] \\`npm run verify\\` green locally (22.6s).\n- [ ] **Integration test = next dispatch.** v0.5.2 or v0.6's first dispatch will exercise the create path; the two-step CLAR-V05-003 dispatch (draft+prerelease → stable+publish) will exercise the promote path. The acceptance bar is \"one Release per tag, asset attached\".\n\n## What this does not touch\n\n- The \\`gh release create\\` \"release already exists\" race that #233 prevention B / C also hint at — the new \\`gh release view\\` probe runs as one operation; if a draft is created between the probe and the create call, we still hit 422. That's a vanishingly rare race in a single-operator dispatch and not worth a transactional fix; left out of scope.\n- Prevention E (Layer-1 readiness probe for the repo immutable-Releases setting) — that's the next PR.\n\nRefs #233 prevention B + C · ADR-0020 · SPEC-V05-002.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/241/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/241/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25098893840,
      "node_id": "CE_lADOSNUxQM8AAAABBHgE4M8AAAAF2AK6EA",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25098893840",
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
      "created_at": "2026-05-02T21:26:58Z",
      "state_reason": null,
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/241",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/241/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/241/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/241/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/241",
        "id": 4369941728,
        "node_id": "PR_kwDOSNUxQM7Xr5z6",
        "number": 241,
        "title": "fix(release): combine create+upload, promote draft if exists (#233)",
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
        "comments": 5,
        "created_at": "2026-05-02T20:27:28Z",
        "updated_at": "2026-05-02T21:27:00Z",
        "closed_at": "2026-05-02T21:26:58Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/241",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/241",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/241.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/241.patch",
          "merged_at": "2026-05-02T21:26:58Z"
        },
        "body": "## Summary\n\nPrevention **B** and **C** from #233 punch list. Both touch step 9a of \\`release.yml\\` so they ship together.\n\nThe v0.5.0 incident sat in the gap between \\`gh release create\\` (step 9a) and \\`gh release upload\\` (step 11). When the upload failed, the operator went investigating; the Release got deleted; GitHub burned the \\`v0.5.0\\` tag. This PR removes that gap and makes the two-step CLAR-V05-003 dispatch path stop creating two Releases per tag.\n\n## B — combine create + asset upload\n\n\\`gh release create\\` now takes the tarball as a positional argument. One transaction, no intermediate \"Release page exists but asset is missing\" state. Step 11 is gone (comment retained pointing at this PR / #233).\n\n## C — promote draft if exists\n\nStep 9a now runs \\`gh release view\\` first:\n\n- **Release exists** (e.g. draft from step 1 of the two-step dispatch): \\`gh release edit --draft=<bool> --prerelease=<bool>\\` flips flags on the existing Release (generated notes preserved), then \\`gh release upload --clobber\\` replaces the asset. One Release per tag.\n- **Release does not exist**: fall through to the B path — \\`gh release create [...flags] \\\"\\${TARBALL}\\\"\\`.\n\nThe two-step path was the source of the orphan draft (id \\`316716256\\` in the v0.5.0 incident, id \\`316748115\\` during the v0.5.1 recovery). Now there's one Release across the dispatch sequence.\n\n## Operator-guide updates (rides with this PR per memory rules)\n\n- §5 step list: describes the create-with-asset transaction and the promote branch.\n- §7 intro: rerunning the workflow against an existing draft is now safe; rule narrows to \"use manual commands for \\`npm publish\\` retries or asset-upload-only fixes\".\n- §7.1: updated wording — workflow rerun is no longer a hard \"do not\".\n\n## Diff size\n\n- \\`.github/workflows/release.yml\\` — step 9a body replaced; step 11 step block replaced with a comment block. Net +44 lines (the new branching logic plus comments).\n- \\`docs/release-operator-guide.md\\` — three small wording updates in §5, §7 intro, §7.1.\n\n## Test plan\n\n- [x] \\`npm run verify\\` green locally (22.6s).\n- [ ] **Integration test = next dispatch.** v0.5.2 or v0.6's first dispatch will exercise the create path; the two-step CLAR-V05-003 dispatch (draft+prerelease → stable+publish) will exercise the promote path. The acceptance bar is \"one Release per tag, asset attached\".\n\n## What this does not touch\n\n- The \\`gh release create\\` \"release already exists\" race that #233 prevention B / C also hint at — the new \\`gh release view\\` probe runs as one operation; if a draft is created between the probe and the create call, we still hit 422. That's a vanishingly rare race in a single-operator dispatch and not worth a transactional fix; left out of scope.\n- Prevention E (Layer-1 readiness probe for the repo immutable-Releases setting) — that's the next PR.\n\nRefs #233 prevention B + C · ADR-0020 · SPEC-V05-002.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/241/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/241/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25098893835,
      "node_id": "ME_lADOSNUxQM8AAAABBHgE4M8AAAAF2AK6Cw",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25098893835",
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
      "commit_id": "d6a71ef24a28a726863c07108a6ee497a9a8b308",
      "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/d6a71ef24a28a726863c07108a6ee497a9a8b308",
      "created_at": "2026-05-02T21:26:58Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/241",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/241/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/241/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/241/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/241",
        "id": 4369941728,
        "node_id": "PR_kwDOSNUxQM7Xr5z6",
        "number": 241,
        "title": "fix(release): combine create+upload, promote draft if exists (#233)",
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
        "comments": 5,
        "created_at": "2026-05-02T20:27:28Z",
        "updated_at": "2026-05-02T21:27:00Z",
        "closed_at": "2026-05-02T21:26:58Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/241",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/241",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/241.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/241.patch",
          "merged_at": "2026-05-02T21:26:58Z"
        },
        "body": "## Summary\n\nPrevention **B** and **C** from #233 punch list. Both touch step 9a of \\`release.yml\\` so they ship together.\n\nThe v0.5.0 incident sat in the gap between \\`gh release create\\` (step 9a) and \\`gh release upload\\` (step 11). When the upload failed, the operator went investigating; the Release got deleted; GitHub burned the \\`v0.5.0\\` tag. This PR removes that gap and makes the two-step CLAR-V05-003 dispatch path stop creating two Releases per tag.\n\n## B — combine create + asset upload\n\n\\`gh release create\\` now takes the tarball as a positional argument. One transaction, no intermediate \"Release page exists but asset is missing\" state. Step 11 is gone (comment retained pointing at this PR / #233).\n\n## C — promote draft if exists\n\nStep 9a now runs \\`gh release view\\` first:\n\n- **Release exists** (e.g. draft from step 1 of the two-step dispatch): \\`gh release edit --draft=<bool> --prerelease=<bool>\\` flips flags on the existing Release (generated notes preserved), then \\`gh release upload --clobber\\` replaces the asset. One Release per tag.\n- **Release does not exist**: fall through to the B path — \\`gh release create [...flags] \\\"\\${TARBALL}\\\"\\`.\n\nThe two-step path was the source of the orphan draft (id \\`316716256\\` in the v0.5.0 incident, id \\`316748115\\` during the v0.5.1 recovery). Now there's one Release across the dispatch sequence.\n\n## Operator-guide updates (rides with this PR per memory rules)\n\n- §5 step list: describes the create-with-asset transaction and the promote branch.\n- §7 intro: rerunning the workflow against an existing draft is now safe; rule narrows to \"use manual commands for \\`npm publish\\` retries or asset-upload-only fixes\".\n- §7.1: updated wording — workflow rerun is no longer a hard \"do not\".\n\n## Diff size\n\n- \\`.github/workflows/release.yml\\` — step 9a body replaced; step 11 step block replaced with a comment block. Net +44 lines (the new branching logic plus comments).\n- \\`docs/release-operator-guide.md\\` — three small wording updates in §5, §7 intro, §7.1.\n\n## Test plan\n\n- [x] \\`npm run verify\\` green locally (22.6s).\n- [ ] **Integration test = next dispatch.** v0.5.2 or v0.6's first dispatch will exercise the create path; the two-step CLAR-V05-003 dispatch (draft+prerelease → stable+publish) will exercise the promote path. The acceptance bar is \"one Release per tag, asset attached\".\n\n## What this does not touch\n\n- The \\`gh release create\\` \"release already exists\" race that #233 prevention B / C also hint at — the new \\`gh release view\\` probe runs as one operation; if a draft is created between the probe and the create call, we still hit 422. That's a vanishingly rare race in a single-operator dispatch and not worth a transactional fix; left out of scope.\n- Prevention E (Layer-1 readiness probe for the repo immutable-Releases setting) — that's the next PR.\n\nRefs #233 prevention B + C · ADR-0020 · SPEC-V05-002.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/241/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/241/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25098819287,
      "node_id": "REFE_lADOSNUxQM8AAAABBHgE4M8AAAAF2AGW1w",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25098819287",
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
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/241",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/241/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/241/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/241/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/241",
        "id": 4369941728,
        "node_id": "PR_kwDOSNUxQM7Xr5z6",
        "number": 241,
        "title": "fix(release): combine create+upload, promote draft if exists (#233)",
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
        "comments": 5,
        "created_at": "2026-05-02T20:27:28Z",
        "updated_at": "2026-05-02T21:27:00Z",
        "closed_at": "2026-05-02T21:26:58Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/241",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/241",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/241.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/241.patch",
          "merged_at": "2026-05-02T21:26:58Z"
        },
        "body": "## Summary\n\nPrevention **B** and **C** from #233 punch list. Both touch step 9a of \\`release.yml\\` so they ship together.\n\nThe v0.5.0 incident sat in the gap between \\`gh release create\\` (step 9a) and \\`gh release upload\\` (step 11). When the upload failed, the operator went investigating; the Release got deleted; GitHub burned the \\`v0.5.0\\` tag. This PR removes that gap and makes the two-step CLAR-V05-003 dispatch path stop creating two Releases per tag.\n\n## B — combine create + asset upload\n\n\\`gh release create\\` now takes the tarball as a positional argument. One transaction, no intermediate \"Release page exists but asset is missing\" state. Step 11 is gone (comment retained pointing at this PR / #233).\n\n## C — promote draft if exists\n\nStep 9a now runs \\`gh release view\\` first:\n\n- **Release exists** (e.g. draft from step 1 of the two-step dispatch): \\`gh release edit --draft=<bool> --prerelease=<bool>\\` flips flags on the existing Release (generated notes preserved), then \\`gh release upload --clobber\\` replaces the asset. One Release per tag.\n- **Release does not exist**: fall through to the B path — \\`gh release create [...flags] \\\"\\${TARBALL}\\\"\\`.\n\nThe two-step path was the source of the orphan draft (id \\`316716256\\` in the v0.5.0 incident, id \\`316748115\\` during the v0.5.1 recovery). Now there's one Release across the dispatch sequence.\n\n## Operator-guide updates (rides with this PR per memory rules)\n\n- §5 step list: describes the create-with-asset transaction and the promote branch.\n- §7 intro: rerunning the workflow against an existing draft is now safe; rule narrows to \"use manual commands for \\`npm publish\\` retries or asset-upload-only fixes\".\n- §7.1: updated wording — workflow rerun is no longer a hard \"do not\".\n\n## Diff size\n\n- \\`.github/workflows/release.yml\\` — step 9a body replaced; step 11 step block replaced with a comment block. Net +44 lines (the new branching logic plus comments).\n- \\`docs/release-operator-guide.md\\` — three small wording updates in §5, §7 intro, §7.1.\n\n## Test plan\n\n- [x] \\`npm run verify\\` green locally (22.6s).\n- [ ] **Integration test = next dispatch.** v0.5.2 or v0.6's first dispatch will exercise the create path; the two-step CLAR-V05-003 dispatch (draft+prerelease → stable+publish) will exercise the promote path. The acceptance bar is \"one Release per tag, asset attached\".\n\n## What this does not touch\n\n- The \\`gh release create\\` \"release already exists\" race that #233 prevention B / C also hint at — the new \\`gh release view\\` probe runs as one operation; if a draft is created between the probe and the create call, we still hit 422. That's a vanishingly rare race in a single-operator dispatch and not worth a transactional fix; left out of scope.\n- Prevention E (Layer-1 readiness probe for the repo immutable-Releases setting) — that's the next PR.\n\nRefs #233 prevention B + C · ADR-0020 · SPEC-V05-002.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/241/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/241/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25098706482,
      "node_id": "SE_lADOSNUxQM8AAAABBHgE4M8AAAAF1__eMg",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25098706482",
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
      "created_at": "2026-05-02T21:09:37Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/241",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/241/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/241/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/241/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/241",
        "id": 4369941728,
        "node_id": "PR_kwDOSNUxQM7Xr5z6",
        "number": 241,
        "title": "fix(release): combine create+upload, promote draft if exists (#233)",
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
        "comments": 5,
        "created_at": "2026-05-02T20:27:28Z",
        "updated_at": "2026-05-02T21:27:00Z",
        "closed_at": "2026-05-02T21:26:58Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/241",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/241",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/241.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/241.patch",
          "merged_at": "2026-05-02T21:26:58Z"
        },
        "body": "## Summary\n\nPrevention **B** and **C** from #233 punch list. Both touch step 9a of \\`release.yml\\` so they ship together.\n\nThe v0.5.0 incident sat in the gap between \\`gh release create\\` (step 9a) and \\`gh release upload\\` (step 11). When the upload failed, the operator went investigating; the Release got deleted; GitHub burned the \\`v0.5.0\\` tag. This PR removes that gap and makes the two-step CLAR-V05-003 dispatch path stop creating two Releases per tag.\n\n## B — combine create + asset upload\n\n\\`gh release create\\` now takes the tarball as a positional argument. One transaction, no intermediate \"Release page exists but asset is missing\" state. Step 11 is gone (comment retained pointing at this PR / #233).\n\n## C — promote draft if exists\n\nStep 9a now runs \\`gh release view\\` first:\n\n- **Release exists** (e.g. draft from step 1 of the two-step dispatch): \\`gh release edit --draft=<bool> --prerelease=<bool>\\` flips flags on the existing Release (generated notes preserved), then \\`gh release upload --clobber\\` replaces the asset. One Release per tag.\n- **Release does not exist**: fall through to the B path — \\`gh release create [...flags] \\\"\\${TARBALL}\\\"\\`.\n\nThe two-step path was the source of the orphan draft (id \\`316716256\\` in the v0.5.0 incident, id \\`316748115\\` during the v0.5.1 recovery). Now there's one Release across the dispatch sequence.\n\n## Operator-guide updates (rides with this PR per memory rules)\n\n- §5 step list: describes the create-with-asset transaction and the promote branch.\n- §7 intro: rerunning the workflow against an existing draft is now safe; rule narrows to \"use manual commands for \\`npm publish\\` retries or asset-upload-only fixes\".\n- §7.1: updated wording — workflow rerun is no longer a hard \"do not\".\n\n## Diff size\n\n- \\`.github/workflows/release.yml\\` — step 9a body replaced; step 11 step block replaced with a comment block. Net +44 lines (the new branching logic plus comments).\n- \\`docs/release-operator-guide.md\\` — three small wording updates in §5, §7 intro, §7.1.\n\n## Test plan\n\n- [x] \\`npm run verify\\` green locally (22.6s).\n- [ ] **Integration test = next dispatch.** v0.5.2 or v0.6's first dispatch will exercise the create path; the two-step CLAR-V05-003 dispatch (draft+prerelease → stable+publish) will exercise the promote path. The acceptance bar is \"one Release per tag, asset attached\".\n\n## What this does not touch\n\n- The \\`gh release create\\` \"release already exists\" race that #233 prevention B / C also hint at — the new \\`gh release view\\` probe runs as one operation; if a draft is created between the probe and the create call, we still hit 422. That's a vanishingly rare race in a single-operator dispatch and not worth a transactional fix; left out of scope.\n- Prevention E (Layer-1 readiness probe for the repo immutable-Releases setting) — that's the next PR.\n\nRefs #233 prevention B + C · ADR-0020 · SPEC-V05-002.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/241/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/241/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25098706475,
      "node_id": "MEE_lADOSNUxQM8AAAABBHgE4M8AAAAF1__eKw",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25098706475",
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
      "created_at": "2026-05-02T21:09:37Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/241",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/241/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/241/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/241/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/241",
        "id": 4369941728,
        "node_id": "PR_kwDOSNUxQM7Xr5z6",
        "number": 241,
        "title": "fix(release): combine create+upload, promote draft if exists (#233)",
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
        "comments": 5,
        "created_at": "2026-05-02T20:27:28Z",
        "updated_at": "2026-05-02T21:27:00Z",
        "closed_at": "2026-05-02T21:26:58Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/241",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/241",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/241.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/241.patch",
          "merged_at": "2026-05-02T21:26:58Z"
        },
        "body": "## Summary\n\nPrevention **B** and **C** from #233 punch list. Both touch step 9a of \\`release.yml\\` so they ship together.\n\nThe v0.5.0 incident sat in the gap between \\`gh release create\\` (step 9a) and \\`gh release upload\\` (step 11). When the upload failed, the operator went investigating; the Release got deleted; GitHub burned the \\`v0.5.0\\` tag. This PR removes that gap and makes the two-step CLAR-V05-003 dispatch path stop creating two Releases per tag.\n\n## B — combine create + asset upload\n\n\\`gh release create\\` now takes the tarball as a positional argument. One transaction, no intermediate \"Release page exists but asset is missing\" state. Step 11 is gone (comment retained pointing at this PR / #233).\n\n## C — promote draft if exists\n\nStep 9a now runs \\`gh release view\\` first:\n\n- **Release exists** (e.g. draft from step 1 of the two-step dispatch): \\`gh release edit --draft=<bool> --prerelease=<bool>\\` flips flags on the existing Release (generated notes preserved), then \\`gh release upload --clobber\\` replaces the asset. One Release per tag.\n- **Release does not exist**: fall through to the B path — \\`gh release create [...flags] \\\"\\${TARBALL}\\\"\\`.\n\nThe two-step path was the source of the orphan draft (id \\`316716256\\` in the v0.5.0 incident, id \\`316748115\\` during the v0.5.1 recovery). Now there's one Release across the dispatch sequence.\n\n## Operator-guide updates (rides with this PR per memory rules)\n\n- §5 step list: describes the create-with-asset transaction and the promote branch.\n- §7 intro: rerunning the workflow against an existing draft is now safe; rule narrows to \"use manual commands for \\`npm publish\\` retries or asset-upload-only fixes\".\n- §7.1: updated wording — workflow rerun is no longer a hard \"do not\".\n\n## Diff size\n\n- \\`.github/workflows/release.yml\\` — step 9a body replaced; step 11 step block replaced with a comment block. Net +44 lines (the new branching logic plus comments).\n- \\`docs/release-operator-guide.md\\` — three small wording updates in §5, §7 intro, §7.1.\n\n## Test plan\n\n- [x] \\`npm run verify\\` green locally (22.6s).\n- [ ] **Integration test = next dispatch.** v0.5.2 or v0.6's first dispatch will exercise the create path; the two-step CLAR-V05-003 dispatch (draft+prerelease → stable+publish) will exercise the promote path. The acceptance bar is \"one Release per tag, asset attached\".\n\n## What this does not touch\n\n- The \\`gh release create\\` \"release already exists\" race that #233 prevention B / C also hint at — the new \\`gh release view\\` probe runs as one operation; if a draft is created between the probe and the create call, we still hit 422. That's a vanishingly rare race in a single-operator dispatch and not worth a transactional fix; left out of scope.\n- Prevention E (Layer-1 readiness probe for the repo immutable-Releases setting) — that's the next PR.\n\nRefs #233 prevention B + C · ADR-0020 · SPEC-V05-002.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/241/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/241/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25098670696,
      "node_id": "SE_lADOSNUxQM8AAAABBHgE4M8AAAAF1_9SaA",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25098670696",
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
      "created_at": "2026-05-02T21:05:35Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/241",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/241/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/241/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/241/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/241",
        "id": 4369941728,
        "node_id": "PR_kwDOSNUxQM7Xr5z6",
        "number": 241,
        "title": "fix(release): combine create+upload, promote draft if exists (#233)",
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
        "comments": 5,
        "created_at": "2026-05-02T20:27:28Z",
        "updated_at": "2026-05-02T21:27:00Z",
        "closed_at": "2026-05-02T21:26:58Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/241",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/241",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/241.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/241.patch",
          "merged_at": "2026-05-02T21:26:58Z"
        },
        "body": "## Summary\n\nPrevention **B** and **C** from #233 punch list. Both touch step 9a of \\`release.yml\\` so they ship together.\n\nThe v0.5.0 incident sat in the gap between \\`gh release create\\` (step 9a) and \\`gh release upload\\` (step 11). When the upload failed, the operator went investigating; the Release got deleted; GitHub burned the \\`v0.5.0\\` tag. This PR removes that gap and makes the two-step CLAR-V05-003 dispatch path stop creating two Releases per tag.\n\n## B — combine create + asset upload\n\n\\`gh release create\\` now takes the tarball as a positional argument. One transaction, no intermediate \"Release page exists but asset is missing\" state. Step 11 is gone (comment retained pointing at this PR / #233).\n\n## C — promote draft if exists\n\nStep 9a now runs \\`gh release view\\` first:\n\n- **Release exists** (e.g. draft from step 1 of the two-step dispatch): \\`gh release edit --draft=<bool> --prerelease=<bool>\\` flips flags on the existing Release (generated notes preserved), then \\`gh release upload --clobber\\` replaces the asset. One Release per tag.\n- **Release does not exist**: fall through to the B path — \\`gh release create [...flags] \\\"\\${TARBALL}\\\"\\`.\n\nThe two-step path was the source of the orphan draft (id \\`316716256\\` in the v0.5.0 incident, id \\`316748115\\` during the v0.5.1 recovery). Now there's one Release across the dispatch sequence.\n\n## Operator-guide updates (rides with this PR per memory rules)\n\n- §5 step list: describes the create-with-asset transaction and the promote branch.\n- §7 intro: rerunning the workflow against an existing draft is now safe; rule narrows to \"use manual commands for \\`npm publish\\` retries or asset-upload-only fixes\".\n- §7.1: updated wording — workflow rerun is no longer a hard \"do not\".\n\n## Diff size\n\n- \\`.github/workflows/release.yml\\` — step 9a body replaced; step 11 step block replaced with a comment block. Net +44 lines (the new branching logic plus comments).\n- \\`docs/release-operator-guide.md\\` — three small wording updates in §5, §7 intro, §7.1.\n\n## Test plan\n\n- [x] \\`npm run verify\\` green locally (22.6s).\n- [ ] **Integration test = next dispatch.** v0.5.2 or v0.6's first dispatch will exercise the create path; the two-step CLAR-V05-003 dispatch (draft+prerelease → stable+publish) will exercise the promote path. The acceptance bar is \"one Release per tag, asset attached\".\n\n## What this does not touch\n\n- The \\`gh release create\\` \"release already exists\" race that #233 prevention B / C also hint at — the new \\`gh release view\\` probe runs as one operation; if a draft is created between the probe and the create call, we still hit 422. That's a vanishingly rare race in a single-operator dispatch and not worth a transactional fix; left out of scope.\n- Prevention E (Layer-1 readiness probe for the repo immutable-Releases setting) — that's the next PR.\n\nRefs #233 prevention B + C · ADR-0020 · SPEC-V05-002.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/241/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/241/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25098670681,
      "node_id": "MEE_lADOSNUxQM8AAAABBHgE4M8AAAAF1_9SWQ",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25098670681",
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
      "created_at": "2026-05-02T21:05:35Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/241",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/241/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/241/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/241/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/241",
        "id": 4369941728,
        "node_id": "PR_kwDOSNUxQM7Xr5z6",
        "number": 241,
        "title": "fix(release): combine create+upload, promote draft if exists (#233)",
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
        "comments": 5,
        "created_at": "2026-05-02T20:27:28Z",
        "updated_at": "2026-05-02T21:27:00Z",
        "closed_at": "2026-05-02T21:26:58Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/241",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/241",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/241.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/241.patch",
          "merged_at": "2026-05-02T21:26:58Z"
        },
        "body": "## Summary\n\nPrevention **B** and **C** from #233 punch list. Both touch step 9a of \\`release.yml\\` so they ship together.\n\nThe v0.5.0 incident sat in the gap between \\`gh release create\\` (step 9a) and \\`gh release upload\\` (step 11). When the upload failed, the operator went investigating; the Release got deleted; GitHub burned the \\`v0.5.0\\` tag. This PR removes that gap and makes the two-step CLAR-V05-003 dispatch path stop creating two Releases per tag.\n\n## B — combine create + asset upload\n\n\\`gh release create\\` now takes the tarball as a positional argument. One transaction, no intermediate \"Release page exists but asset is missing\" state. Step 11 is gone (comment retained pointing at this PR / #233).\n\n## C — promote draft if exists\n\nStep 9a now runs \\`gh release view\\` first:\n\n- **Release exists** (e.g. draft from step 1 of the two-step dispatch): \\`gh release edit --draft=<bool> --prerelease=<bool>\\` flips flags on the existing Release (generated notes preserved), then \\`gh release upload --clobber\\` replaces the asset. One Release per tag.\n- **Release does not exist**: fall through to the B path — \\`gh release create [...flags] \\\"\\${TARBALL}\\\"\\`.\n\nThe two-step path was the source of the orphan draft (id \\`316716256\\` in the v0.5.0 incident, id \\`316748115\\` during the v0.5.1 recovery). Now there's one Release across the dispatch sequence.\n\n## Operator-guide updates (rides with this PR per memory rules)\n\n- §5 step list: describes the create-with-asset transaction and the promote branch.\n- §7 intro: rerunning the workflow against an existing draft is now safe; rule narrows to \"use manual commands for \\`npm publish\\` retries or asset-upload-only fixes\".\n- §7.1: updated wording — workflow rerun is no longer a hard \"do not\".\n\n## Diff size\n\n- \\`.github/workflows/release.yml\\` — step 9a body replaced; step 11 step block replaced with a comment block. Net +44 lines (the new branching logic plus comments).\n- \\`docs/release-operator-guide.md\\` — three small wording updates in §5, §7 intro, §7.1.\n\n## Test plan\n\n- [x] \\`npm run verify\\` green locally (22.6s).\n- [ ] **Integration test = next dispatch.** v0.5.2 or v0.6's first dispatch will exercise the create path; the two-step CLAR-V05-003 dispatch (draft+prerelease → stable+publish) will exercise the promote path. The acceptance bar is \"one Release per tag, asset attached\".\n\n## What this does not touch\n\n- The \\`gh release create\\` \"release already exists\" race that #233 prevention B / C also hint at — the new \\`gh release view\\` probe runs as one operation; if a draft is created between the probe and the create call, we still hit 422. That's a vanishingly rare race in a single-operator dispatch and not worth a transactional fix; left out of scope.\n- Prevention E (Layer-1 readiness probe for the repo immutable-Releases setting) — that's the next PR.\n\nRefs #233 prevention B + C · ADR-0020 · SPEC-V05-002.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/241/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/241/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25098640864,
      "node_id": "REFE_lADOSNUxQM8AAAABBHgE4M8AAAAF1_7d4A",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25098640864",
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
      "commit_id": "44bdc3eb250280e7affc65c2afbf9d84a61088a0",
      "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/44bdc3eb250280e7affc65c2afbf9d84a61088a0",
      "created_at": "2026-05-02T21:02:25Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/241",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/241/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/241/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/241/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/241",
        "id": 4369941728,
        "node_id": "PR_kwDOSNUxQM7Xr5z6",
        "number": 241,
        "title": "fix(release): combine create+upload, promote draft if exists (#233)",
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
        "comments": 5,
        "created_at": "2026-05-02T20:27:28Z",
        "updated_at": "2026-05-02T21:27:00Z",
        "closed_at": "2026-05-02T21:26:58Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/241",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/241",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/241.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/241.patch",
          "merged_at": "2026-05-02T21:26:58Z"
        },
        "body": "## Summary\n\nPrevention **B** and **C** from #233 punch list. Both touch step 9a of \\`release.yml\\` so they ship together.\n\nThe v0.5.0 incident sat in the gap between \\`gh release create\\` (step 9a) and \\`gh release upload\\` (step 11). When the upload failed, the operator went investigating; the Release got deleted; GitHub burned the \\`v0.5.0\\` tag. This PR removes that gap and makes the two-step CLAR-V05-003 dispatch path stop creating two Releases per tag.\n\n## B — combine create + asset upload\n\n\\`gh release create\\` now takes the tarball as a positional argument. One transaction, no intermediate \"Release page exists but asset is missing\" state. Step 11 is gone (comment retained pointing at this PR / #233).\n\n## C — promote draft if exists\n\nStep 9a now runs \\`gh release view\\` first:\n\n- **Release exists** (e.g. draft from step 1 of the two-step dispatch): \\`gh release edit --draft=<bool> --prerelease=<bool>\\` flips flags on the existing Release (generated notes preserved), then \\`gh release upload --clobber\\` replaces the asset. One Release per tag.\n- **Release does not exist**: fall through to the B path — \\`gh release create [...flags] \\\"\\${TARBALL}\\\"\\`.\n\nThe two-step path was the source of the orphan draft (id \\`316716256\\` in the v0.5.0 incident, id \\`316748115\\` during the v0.5.1 recovery). Now there's one Release across the dispatch sequence.\n\n## Operator-guide updates (rides with this PR per memory rules)\n\n- §5 step list: describes the create-with-asset transaction and the promote branch.\n- §7 intro: rerunning the workflow against an existing draft is now safe; rule narrows to \"use manual commands for \\`npm publish\\` retries or asset-upload-only fixes\".\n- §7.1: updated wording — workflow rerun is no longer a hard \"do not\".\n\n## Diff size\n\n- \\`.github/workflows/release.yml\\` — step 9a body replaced; step 11 step block replaced with a comment block. Net +44 lines (the new branching logic plus comments).\n- \\`docs/release-operator-guide.md\\` — three small wording updates in §5, §7 intro, §7.1.\n\n## Test plan\n\n- [x] \\`npm run verify\\` green locally (22.6s).\n- [ ] **Integration test = next dispatch.** v0.5.2 or v0.6's first dispatch will exercise the create path; the two-step CLAR-V05-003 dispatch (draft+prerelease → stable+publish) will exercise the promote path. The acceptance bar is \"one Release per tag, asset attached\".\n\n## What this does not touch\n\n- The \\`gh release create\\` \"release already exists\" race that #233 prevention B / C also hint at — the new \\`gh release view\\` probe runs as one operation; if a draft is created between the probe and the create call, we still hit 422. That's a vanishingly rare race in a single-operator dispatch and not worth a transactional fix; left out of scope.\n- Prevention E (Layer-1 readiness probe for the repo immutable-Releases setting) — that's the next PR.\n\nRefs #233 prevention B + C · ADR-0020 · SPEC-V05-002.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/241/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/241/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25098466958,
      "node_id": "SE_lADOSNUxQM8AAAABBHgE4M8AAAAF1_w2jg",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25098466958",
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
      "created_at": "2026-05-02T20:44:22Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/241",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/241/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/241/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/241/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/241",
        "id": 4369941728,
        "node_id": "PR_kwDOSNUxQM7Xr5z6",
        "number": 241,
        "title": "fix(release): combine create+upload, promote draft if exists (#233)",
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
        "comments": 5,
        "created_at": "2026-05-02T20:27:28Z",
        "updated_at": "2026-05-02T21:27:00Z",
        "closed_at": "2026-05-02T21:26:58Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/241",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/241",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/241.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/241.patch",
          "merged_at": "2026-05-02T21:26:58Z"
        },
        "body": "## Summary\n\nPrevention **B** and **C** from #233 punch list. Both touch step 9a of \\`release.yml\\` so they ship together.\n\nThe v0.5.0 incident sat in the gap between \\`gh release create\\` (step 9a) and \\`gh release upload\\` (step 11). When the upload failed, the operator went investigating; the Release got deleted; GitHub burned the \\`v0.5.0\\` tag. This PR removes that gap and makes the two-step CLAR-V05-003 dispatch path stop creating two Releases per tag.\n\n## B — combine create + asset upload\n\n\\`gh release create\\` now takes the tarball as a positional argument. One transaction, no intermediate \"Release page exists but asset is missing\" state. Step 11 is gone (comment retained pointing at this PR / #233).\n\n## C — promote draft if exists\n\nStep 9a now runs \\`gh release view\\` first:\n\n- **Release exists** (e.g. draft from step 1 of the two-step dispatch): \\`gh release edit --draft=<bool> --prerelease=<bool>\\` flips flags on the existing Release (generated notes preserved), then \\`gh release upload --clobber\\` replaces the asset. One Release per tag.\n- **Release does not exist**: fall through to the B path — \\`gh release create [...flags] \\\"\\${TARBALL}\\\"\\`.\n\nThe two-step path was the source of the orphan draft (id \\`316716256\\` in the v0.5.0 incident, id \\`316748115\\` during the v0.5.1 recovery). Now there's one Release across the dispatch sequence.\n\n## Operator-guide updates (rides with this PR per memory rules)\n\n- §5 step list: describes the create-with-asset transaction and the promote branch.\n- §7 intro: rerunning the workflow against an existing draft is now safe; rule narrows to \"use manual commands for \\`npm publish\\` retries or asset-upload-only fixes\".\n- §7.1: updated wording — workflow rerun is no longer a hard \"do not\".\n\n## Diff size\n\n- \\`.github/workflows/release.yml\\` — step 9a body replaced; step 11 step block replaced with a comment block. Net +44 lines (the new branching logic plus comments).\n- \\`docs/release-operator-guide.md\\` — three small wording updates in §5, §7 intro, §7.1.\n\n## Test plan\n\n- [x] \\`npm run verify\\` green locally (22.6s).\n- [ ] **Integration test = next dispatch.** v0.5.2 or v0.6's first dispatch will exercise the create path; the two-step CLAR-V05-003 dispatch (draft+prerelease → stable+publish) will exercise the promote path. The acceptance bar is \"one Release per tag, asset attached\".\n\n## What this does not touch\n\n- The \\`gh release create\\` \"release already exists\" race that #233 prevention B / C also hint at — the new \\`gh release view\\` probe runs as one operation; if a draft is created between the probe and the create call, we still hit 422. That's a vanishingly rare race in a single-operator dispatch and not worth a transactional fix; left out of scope.\n- Prevention E (Layer-1 readiness probe for the repo immutable-Releases setting) — that's the next PR.\n\nRefs #233 prevention B + C · ADR-0020 · SPEC-V05-002.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/241/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/241/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25098466945,
      "node_id": "MEE_lADOSNUxQM8AAAABBHgE4M8AAAAF1_w2gQ",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25098466945",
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
      "created_at": "2026-05-02T20:44:22Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/241",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/241/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/241/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/241/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/241",
        "id": 4369941728,
        "node_id": "PR_kwDOSNUxQM7Xr5z6",
        "number": 241,
        "title": "fix(release): combine create+upload, promote draft if exists (#233)",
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
        "comments": 5,
        "created_at": "2026-05-02T20:27:28Z",
        "updated_at": "2026-05-02T21:27:00Z",
        "closed_at": "2026-05-02T21:26:58Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/241",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/241",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/241.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/241.patch",
          "merged_at": "2026-05-02T21:26:58Z"
        },
        "body": "## Summary\n\nPrevention **B** and **C** from #233 punch list. Both touch step 9a of \\`release.yml\\` so they ship together.\n\nThe v0.5.0 incident sat in the gap between \\`gh release create\\` (step 9a) and \\`gh release upload\\` (step 11). When the upload failed, the operator went investigating; the Release got deleted; GitHub burned the \\`v0.5.0\\` tag. This PR removes that gap and makes the two-step CLAR-V05-003 dispatch path stop creating two Releases per tag.\n\n## B — combine create + asset upload\n\n\\`gh release create\\` now takes the tarball as a positional argument. One transaction, no intermediate \"Release page exists but asset is missing\" state. Step 11 is gone (comment retained pointing at this PR / #233).\n\n## C — promote draft if exists\n\nStep 9a now runs \\`gh release view\\` first:\n\n- **Release exists** (e.g. draft from step 1 of the two-step dispatch): \\`gh release edit --draft=<bool> --prerelease=<bool>\\` flips flags on the existing Release (generated notes preserved), then \\`gh release upload --clobber\\` replaces the asset. One Release per tag.\n- **Release does not exist**: fall through to the B path — \\`gh release create [...flags] \\\"\\${TARBALL}\\\"\\`.\n\nThe two-step path was the source of the orphan draft (id \\`316716256\\` in the v0.5.0 incident, id \\`316748115\\` during the v0.5.1 recovery). Now there's one Release across the dispatch sequence.\n\n## Operator-guide updates (rides with this PR per memory rules)\n\n- §5 step list: describes the create-with-asset transaction and the promote branch.\n- §7 intro: rerunning the workflow against an existing draft is now safe; rule narrows to \"use manual commands for \\`npm publish\\` retries or asset-upload-only fixes\".\n- §7.1: updated wording — workflow rerun is no longer a hard \"do not\".\n\n## Diff size\n\n- \\`.github/workflows/release.yml\\` — step 9a body replaced; step 11 step block replaced with a comment block. Net +44 lines (the new branching logic plus comments).\n- \\`docs/release-operator-guide.md\\` — three small wording updates in §5, §7 intro, §7.1.\n\n## Test plan\n\n- [x] \\`npm run verify\\` green locally (22.6s).\n- [ ] **Integration test = next dispatch.** v0.5.2 or v0.6's first dispatch will exercise the create path; the two-step CLAR-V05-003 dispatch (draft+prerelease → stable+publish) will exercise the promote path. The acceptance bar is \"one Release per tag, asset attached\".\n\n## What this does not touch\n\n- The \\`gh release create\\` \"release already exists\" race that #233 prevention B / C also hint at — the new \\`gh release view\\` probe runs as one operation; if a draft is created between the probe and the create call, we still hit 422. That's a vanishingly rare race in a single-operator dispatch and not worth a transactional fix; left out of scope.\n- Prevention E (Layer-1 readiness probe for the repo immutable-Releases setting) — that's the next PR.\n\nRefs #233 prevention B + C · ADR-0020 · SPEC-V05-002.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/241/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/241/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25098465704,
      "node_id": "REFE_lADOSNUxQM8AAAABBHgE4M8AAAAF1_wxqA",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25098465704",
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
      "commit_id": "7a70bbd8767814a0994b7acf645c262f661706ee",
      "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/7a70bbd8767814a0994b7acf645c262f661706ee",
      "created_at": "2026-05-02T20:44:16Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/241",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/241/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/241/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/241/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/241",
        "id": 4369941728,
        "node_id": "PR_kwDOSNUxQM7Xr5z6",
        "number": 241,
        "title": "fix(release): combine create+upload, promote draft if exists (#233)",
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
        "comments": 5,
        "created_at": "2026-05-02T20:27:28Z",
        "updated_at": "2026-05-02T21:27:00Z",
        "closed_at": "2026-05-02T21:26:58Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/241",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/241",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/241.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/241.patch",
          "merged_at": "2026-05-02T21:26:58Z"
        },
        "body": "## Summary\n\nPrevention **B** and **C** from #233 punch list. Both touch step 9a of \\`release.yml\\` so they ship together.\n\nThe v0.5.0 incident sat in the gap between \\`gh release create\\` (step 9a) and \\`gh release upload\\` (step 11). When the upload failed, the operator went investigating; the Release got deleted; GitHub burned the \\`v0.5.0\\` tag. This PR removes that gap and makes the two-step CLAR-V05-003 dispatch path stop creating two Releases per tag.\n\n## B — combine create + asset upload\n\n\\`gh release create\\` now takes the tarball as a positional argument. One transaction, no intermediate \"Release page exists but asset is missing\" state. Step 11 is gone (comment retained pointing at this PR / #233).\n\n## C — promote draft if exists\n\nStep 9a now runs \\`gh release view\\` first:\n\n- **Release exists** (e.g. draft from step 1 of the two-step dispatch): \\`gh release edit --draft=<bool> --prerelease=<bool>\\` flips flags on the existing Release (generated notes preserved), then \\`gh release upload --clobber\\` replaces the asset. One Release per tag.\n- **Release does not exist**: fall through to the B path — \\`gh release create [...flags] \\\"\\${TARBALL}\\\"\\`.\n\nThe two-step path was the source of the orphan draft (id \\`316716256\\` in the v0.5.0 incident, id \\`316748115\\` during the v0.5.1 recovery). Now there's one Release across the dispatch sequence.\n\n## Operator-guide updates (rides with this PR per memory rules)\n\n- §5 step list: describes the create-with-asset transaction and the promote branch.\n- §7 intro: rerunning the workflow against an existing draft is now safe; rule narrows to \"use manual commands for \\`npm publish\\` retries or asset-upload-only fixes\".\n- §7.1: updated wording — workflow rerun is no longer a hard \"do not\".\n\n## Diff size\n\n- \\`.github/workflows/release.yml\\` — step 9a body replaced; step 11 step block replaced with a comment block. Net +44 lines (the new branching logic plus comments).\n- \\`docs/release-operator-guide.md\\` — three small wording updates in §5, §7 intro, §7.1.\n\n## Test plan\n\n- [x] \\`npm run verify\\` green locally (22.6s).\n- [ ] **Integration test = next dispatch.** v0.5.2 or v0.6's first dispatch will exercise the create path; the two-step CLAR-V05-003 dispatch (draft+prerelease → stable+publish) will exercise the promote path. The acceptance bar is \"one Release per tag, asset attached\".\n\n## What this does not touch\n\n- The \\`gh release create\\` \"release already exists\" race that #233 prevention B / C also hint at — the new \\`gh release view\\` probe runs as one operation; if a draft is created between the probe and the create call, we still hit 422. That's a vanishingly rare race in a single-operator dispatch and not worth a transactional fix; left out of scope.\n- Prevention E (Layer-1 readiness probe for the repo immutable-Releases setting) — that's the next PR.\n\nRefs #233 prevention B + C · ADR-0020 · SPEC-V05-002.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/241/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/241/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25098370301,
      "node_id": "SE_lADOSNUxQM8AAAABBHgE4M8AAAAF1_q8_Q",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25098370301",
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
      "created_at": "2026-05-02T20:34:37Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/241",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/241/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/241/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/241/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/241",
        "id": 4369941728,
        "node_id": "PR_kwDOSNUxQM7Xr5z6",
        "number": 241,
        "title": "fix(release): combine create+upload, promote draft if exists (#233)",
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
        "comments": 5,
        "created_at": "2026-05-02T20:27:28Z",
        "updated_at": "2026-05-02T21:27:00Z",
        "closed_at": "2026-05-02T21:26:58Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/241",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/241",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/241.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/241.patch",
          "merged_at": "2026-05-02T21:26:58Z"
        },
        "body": "## Summary\n\nPrevention **B** and **C** from #233 punch list. Both touch step 9a of \\`release.yml\\` so they ship together.\n\nThe v0.5.0 incident sat in the gap between \\`gh release create\\` (step 9a) and \\`gh release upload\\` (step 11). When the upload failed, the operator went investigating; the Release got deleted; GitHub burned the \\`v0.5.0\\` tag. This PR removes that gap and makes the two-step CLAR-V05-003 dispatch path stop creating two Releases per tag.\n\n## B — combine create + asset upload\n\n\\`gh release create\\` now takes the tarball as a positional argument. One transaction, no intermediate \"Release page exists but asset is missing\" state. Step 11 is gone (comment retained pointing at this PR / #233).\n\n## C — promote draft if exists\n\nStep 9a now runs \\`gh release view\\` first:\n\n- **Release exists** (e.g. draft from step 1 of the two-step dispatch): \\`gh release edit --draft=<bool> --prerelease=<bool>\\` flips flags on the existing Release (generated notes preserved), then \\`gh release upload --clobber\\` replaces the asset. One Release per tag.\n- **Release does not exist**: fall through to the B path — \\`gh release create [...flags] \\\"\\${TARBALL}\\\"\\`.\n\nThe two-step path was the source of the orphan draft (id \\`316716256\\` in the v0.5.0 incident, id \\`316748115\\` during the v0.5.1 recovery). Now there's one Release across the dispatch sequence.\n\n## Operator-guide updates (rides with this PR per memory rules)\n\n- §5 step list: describes the create-with-asset transaction and the promote branch.\n- §7 intro: rerunning the workflow against an existing draft is now safe; rule narrows to \"use manual commands for \\`npm publish\\` retries or asset-upload-only fixes\".\n- §7.1: updated wording — workflow rerun is no longer a hard \"do not\".\n\n## Diff size\n\n- \\`.github/workflows/release.yml\\` — step 9a body replaced; step 11 step block replaced with a comment block. Net +44 lines (the new branching logic plus comments).\n- \\`docs/release-operator-guide.md\\` — three small wording updates in §5, §7 intro, §7.1.\n\n## Test plan\n\n- [x] \\`npm run verify\\` green locally (22.6s).\n- [ ] **Integration test = next dispatch.** v0.5.2 or v0.6's first dispatch will exercise the create path; the two-step CLAR-V05-003 dispatch (draft+prerelease → stable+publish) will exercise the promote path. The acceptance bar is \"one Release per tag, asset attached\".\n\n## What this does not touch\n\n- The \\`gh release create\\` \"release already exists\" race that #233 prevention B / C also hint at — the new \\`gh release view\\` probe runs as one operation; if a draft is created between the probe and the create call, we still hit 422. That's a vanishingly rare race in a single-operator dispatch and not worth a transactional fix; left out of scope.\n- Prevention E (Layer-1 readiness probe for the repo immutable-Releases setting) — that's the next PR.\n\nRefs #233 prevention B + C · ADR-0020 · SPEC-V05-002.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/241/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/241/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25098370297,
      "node_id": "MEE_lADOSNUxQM8AAAABBHgE4M8AAAAF1_q8-Q",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25098370297",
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
      "created_at": "2026-05-02T20:34:37Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/241",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/241/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/241/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/241/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/241",
        "id": 4369941728,
        "node_id": "PR_kwDOSNUxQM7Xr5z6",
        "number": 241,
        "title": "fix(release): combine create+upload, promote draft if exists (#233)",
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
        "comments": 5,
        "created_at": "2026-05-02T20:27:28Z",
        "updated_at": "2026-05-02T21:27:00Z",
        "closed_at": "2026-05-02T21:26:58Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/241",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/241",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/241.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/241.patch",
          "merged_at": "2026-05-02T21:26:58Z"
        },
        "body": "## Summary\n\nPrevention **B** and **C** from #233 punch list. Both touch step 9a of \\`release.yml\\` so they ship together.\n\nThe v0.5.0 incident sat in the gap between \\`gh release create\\` (step 9a) and \\`gh release upload\\` (step 11). When the upload failed, the operator went investigating; the Release got deleted; GitHub burned the \\`v0.5.0\\` tag. This PR removes that gap and makes the two-step CLAR-V05-003 dispatch path stop creating two Releases per tag.\n\n## B — combine create + asset upload\n\n\\`gh release create\\` now takes the tarball as a positional argument. One transaction, no intermediate \"Release page exists but asset is missing\" state. Step 11 is gone (comment retained pointing at this PR / #233).\n\n## C — promote draft if exists\n\nStep 9a now runs \\`gh release view\\` first:\n\n- **Release exists** (e.g. draft from step 1 of the two-step dispatch): \\`gh release edit --draft=<bool> --prerelease=<bool>\\` flips flags on the existing Release (generated notes preserved), then \\`gh release upload --clobber\\` replaces the asset. One Release per tag.\n- **Release does not exist**: fall through to the B path — \\`gh release create [...flags] \\\"\\${TARBALL}\\\"\\`.\n\nThe two-step path was the source of the orphan draft (id \\`316716256\\` in the v0.5.0 incident, id \\`316748115\\` during the v0.5.1 recovery). Now there's one Release across the dispatch sequence.\n\n## Operator-guide updates (rides with this PR per memory rules)\n\n- §5 step list: describes the create-with-asset transaction and the promote branch.\n- §7 intro: rerunning the workflow against an existing draft is now safe; rule narrows to \"use manual commands for \\`npm publish\\` retries or asset-upload-only fixes\".\n- §7.1: updated wording — workflow rerun is no longer a hard \"do not\".\n\n## Diff size\n\n- \\`.github/workflows/release.yml\\` — step 9a body replaced; step 11 step block replaced with a comment block. Net +44 lines (the new branching logic plus comments).\n- \\`docs/release-operator-guide.md\\` — three small wording updates in §5, §7 intro, §7.1.\n\n## Test plan\n\n- [x] \\`npm run verify\\` green locally (22.6s).\n- [ ] **Integration test = next dispatch.** v0.5.2 or v0.6's first dispatch will exercise the create path; the two-step CLAR-V05-003 dispatch (draft+prerelease → stable+publish) will exercise the promote path. The acceptance bar is \"one Release per tag, asset attached\".\n\n## What this does not touch\n\n- The \\`gh release create\\` \"release already exists\" race that #233 prevention B / C also hint at — the new \\`gh release view\\` probe runs as one operation; if a draft is created between the probe and the create call, we still hit 422. That's a vanishingly rare race in a single-operator dispatch and not worth a transactional fix; left out of scope.\n- Prevention E (Layer-1 readiness probe for the repo immutable-Releases setting) — that's the next PR.\n\nRefs #233 prevention B + C · ADR-0020 · SPEC-V05-002.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/241/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/241/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    }
  ],
  "reviews": [
    {
      "id": 4215477480,
      "node_id": "PRR_kwDOSNUxQM77QxTo",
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
      "body": "\n### 💡 Codex Review\n\nHere are some automated review suggestions for this pull request.\n\n**Reviewed commit:** `9fcb6f5197`\n    \n\n<details> <summary>ℹ️ About Codex in GitHub</summary>\n<br/>\n\n[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you\n- Open a pull request for review\n- Mark a draft as ready\n- Comment \"@codex review\".\n\nIf Codex has suggestions, it will comment; otherwise it will react with 👍.\n\n\n\n\nCodex can also answer questions or update the PR. Try commenting \"@codex address that feedback\".\n            \n</details>",
      "state": "COMMENTED",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/241#pullrequestreview-4215477480",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/241",
      "author_association": "NONE",
      "_links": {
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/241#pullrequestreview-4215477480"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/241"
        }
      },
      "submitted_at": "2026-05-02T20:30:46Z",
      "commit_id": "9fcb6f5197492f54e61e0272952acb3faa687662"
    },
    {
      "id": 4215487908,
      "node_id": "PRR_kwDOSNUxQM77Qz2k",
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
      "body": "\n### 💡 Codex Review\n\nHere are some automated review suggestions for this pull request.\n\n**Reviewed commit:** `9ca1d8b1e6`\n    \n\n<details> <summary>ℹ️ About Codex in GitHub</summary>\n<br/>\n\n[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you\n- Open a pull request for review\n- Mark a draft as ready\n- Comment \"@codex review\".\n\nIf Codex has suggestions, it will comment; otherwise it will react with 👍.\n\n\n\n\nCodex can also answer questions or update the PR. Try commenting \"@codex address that feedback\".\n            \n</details>",
      "state": "COMMENTED",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/241#pullrequestreview-4215487908",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/241",
      "author_association": "NONE",
      "_links": {
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/241#pullrequestreview-4215487908"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/241"
        }
      },
      "submitted_at": "2026-05-02T20:37:03Z",
      "commit_id": "9ca1d8b1e6eda5093dc53e613a0bd020246f41d5"
    },
    {
      "id": 4215497771,
      "node_id": "PRR_kwDOSNUxQM77Q2Qr",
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
      "body": "\n### 💡 Codex Review\n\nHere are some automated review suggestions for this pull request.\n\n**Reviewed commit:** `7a70bbd876`\n    \n\n<details> <summary>ℹ️ About Codex in GitHub</summary>\n<br/>\n\n[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you\n- Open a pull request for review\n- Mark a draft as ready\n- Comment \"@codex review\".\n\nIf Codex has suggestions, it will comment; otherwise it will react with 👍.\n\n\n\n\nCodex can also answer questions or update the PR. Try commenting \"@codex address that feedback\".\n            \n</details>",
      "state": "COMMENTED",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/241#pullrequestreview-4215497771",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/241",
      "author_association": "NONE",
      "_links": {
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/241#pullrequestreview-4215497771"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/241"
        }
      },
      "submitted_at": "2026-05-02T20:48:22Z",
      "commit_id": "7a70bbd8767814a0994b7acf645c262f661706ee"
    }
  ],
  "reviewComments": [
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3177181445",
      "pull_request_review_id": 4215477480,
      "id": 3177181445,
      "node_id": "PRRC_kwDOSNUxQM69X_EF",
      "diff_hunk": "@@ -168,32 +168,80 @@ jobs:\n             exit 1\n           fi\n \n-      # Step 9a — non-dry-run: create the GitHub Release. Generated notes use\n-      # the `.github/release.yml` categories from PR #156 (T-V05-003).\n-      - name: Create GitHub Release\n+      # Step 9a — non-dry-run: create the GitHub Release and attach the\n+      # candidate tarball in one call, OR promote-in-place if a Release for\n+      # this tag already exists. Generated notes use the\n+      # `.github/release.yml` categories from PR #156 (T-V05-003).\n+      #\n+      # Two changes from the original step (#233 prevention B + C):\n+      #\n+      # B — combine create + asset upload. The tarball is passed as a\n+      #     positional argument to `gh release create`, so the Release page\n+      #     and its asset land in one transaction. The original two-step\n+      #     shape (create, then a separate `gh release upload` in step 11)\n+      #     left a window where `gh release create` had succeeded but the\n+      #     asset was missing — exactly the failure mode that turned the\n+      #     v0.5.0 incident from \"transient asset upload glitch\" into\n+      #     \"operator deletes the Release, GitHub burns the tag\" (#233).\n+      #\n+      # C — promote-draft-if-exists. The two-step CLAR-V05-003 dispatch\n+      #     path (step 1: draft + prerelease; step 2: stable + publish)\n+      #     used to call `gh release create` twice for one tag, which\n+      #     creates two separate Releases — orphan draft from step 1,\n+      #     stable from step 2. Now step 2 detects the draft via\n+      #     `gh release view`, flips its flags via `gh release edit`, and\n+      #     replaces the asset with `--clobber`. Result: one Release per\n+      #     tag, regardless of dispatch shape.\n+      #\n+      # `--verify-tag` on the create branch makes `gh release create` fail\n+      # if `vX.Y.Z` does not already exist (Codex P2 on PR #159). Without\n+      # it, `gh release create` auto-creates the tag from `--target main`\n+      # when it is missing, which would silently bypass the ADR-0020\n+      # requirement that the canonical tag is cut on main *before* the\n+      # workflow runs. Layer 1 readiness already enforces this, but\n+      # `--verify-tag` is a cheap defence-in-depth against a tag-race or\n+      # readiness-gap path.\n+      - name: Create or promote GitHub Release\n         if: ${{ ! inputs.dry_run }}\n         env:\n           GH_TOKEN: ${{ secrets.GITHUB_TOKEN }}\n           INPUT_VERSION: ${{ inputs.version }}\n           INPUT_PRERELEASE: ${{ inputs.prerelease }}\n           INPUT_DRAFT: ${{ inputs.draft }}\n+          TARBALL: ${{ steps.pack.outputs.tarball }}\n         run: |\n-          flags=()\n-          if [ \"${INPUT_PRERELEASE}\" = \"true\" ]; then flags+=(--prerelease); fi\n-          if [ \"${INPUT_DRAFT}\" = \"true\" ]; then flags+=(--draft); fi\n-          # `--verify-tag` makes `gh release create` fail if `vX.Y.Z` does not\n-          # already exist (Codex P2 on PR #159). Without it, `gh release\n-          # create` auto-creates the tag from `--target main` when it is\n-          # missing, which would silently bypass the ADR-0020 requirement that\n-          # the canonical tag is cut on main *before* the workflow runs.\n-          # Layer 1 readiness already enforces this, but `--verify-tag` is a\n-          # cheap defence-in-depth against a tag-race or readiness-gap path.\n-          gh release create \"v${INPUT_VERSION}\" \\\n-            --target main \\\n-            --title \"v${INPUT_VERSION}\" \\\n-            --verify-tag \\\n-            --generate-notes \\\n-            \"${flags[@]}\"\n+          # Detect existing Release for this tag. `gh release view` exits\n+          # non-zero (and writes \"release not found\" to stderr) when no\n+          # Release exists, so a clean exit means we promote-in-place.\n+          set +e\n+          existing=\"$(gh release view \"v${INPUT_VERSION}\" --json tagName,isDraft 2>/dev/null)\"\n+          existing_exit=$?\n+          set -e\n+          if [ \"$existing_exit\" -eq 0 ]; then\n+            echo \"::notice::Release for v${INPUT_VERSION} already exists — promoting in place (#233 prevention C)\"\n+            # `gh release edit` preserves generated notes from the prior\n+            # create call. Pass `--draft=<bool>` and `--prerelease=<bool>`\n+            # explicitly so flipping from draft+prerelease (step 1) to\n+            # stable (step 2) takes effect deterministically.\n+            gh release edit \"v${INPUT_VERSION}\" \\\n+              --draft=\"${INPUT_DRAFT}\" \\\n+              --prerelease=\"${INPUT_PRERELEASE}\"",
      "path": ".github/workflows/release.yml",
      "commit_id": "44bdc3eb250280e7affc65c2afbf9d84a61088a0",
      "original_commit_id": "9fcb6f5197492f54e61e0272952acb3faa687662",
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
      "body": "**<sub><sub>![P1 Badge](https://img.shields.io/badge/P1-orange?style=flat)</sub></sub>  Prevent reruns from downgrading a published release**\n\nWhen a release already exists, this step blindly applies the workflow inputs to `gh release edit`, including `draft=true`. In the two-step CLAR flow, rerunning the earlier draft dispatch after a stable publish will flip an already-published release back to draft/prerelease, effectively unpublishing it and changing user-visible release state. Before this commit, that rerun failed on `gh release create` and left the stable release untouched.\n\nUseful? React with 👍 / 👎.",
      "created_at": "2026-05-02T20:30:46Z",
      "updated_at": "2026-05-02T20:30:46Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/241#discussion_r3177181445",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/241",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3177181445"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/241#discussion_r3177181445"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/241"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3177181445/reactions",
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
      "start_line": 258,
      "original_start_line": 226,
      "start_side": "RIGHT",
      "line": 260,
      "original_line": 228,
      "side": "RIGHT",
      "author_association": "NONE",
      "original_position": 80,
      "position": 112,
      "subject_type": "line"
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3177191570",
      "pull_request_review_id": 4215487908,
      "id": 3177191570,
      "node_id": "PRRC_kwDOSNUxQM69YBiS",
      "diff_hunk": "@@ -168,32 +168,77 @@ jobs:\n             exit 1\n           fi\n \n-      # Step 9a — non-dry-run: create the GitHub Release. Generated notes use\n-      # the `.github/release.yml` categories from PR #156 (T-V05-003).\n-      - name: Create GitHub Release\n+      # Step 9a — non-dry-run: create the GitHub Release and attach the\n+      # candidate tarball in one call, OR promote-in-place if a Release for\n+      # this tag already exists. Generated notes use the\n+      # `.github/release.yml` categories from PR #156 (T-V05-003).\n+      #\n+      # Two changes from the original step (#233 prevention B + C):\n+      #\n+      # B — combine create + asset upload. The tarball is passed as a\n+      #     positional argument to `gh release create`, so the Release page\n+      #     and its asset land in one transaction. The original two-step\n+      #     shape (create, then a separate `gh release upload` in step 11)\n+      #     left a window where `gh release create` had succeeded but the\n+      #     asset was missing — exactly the failure mode that turned the\n+      #     v0.5.0 incident from \"transient asset upload glitch\" into\n+      #     \"operator deletes the Release, GitHub burns the tag\" (#233).\n+      #\n+      # C — promote-draft-if-exists. The two-step CLAR-V05-003 dispatch\n+      #     path (step 1: draft + prerelease; step 2: stable + publish)\n+      #     used to call `gh release create` twice for one tag, which\n+      #     creates two separate Releases — orphan draft from step 1,\n+      #     stable from step 2. Now step 2 detects the draft via\n+      #     `gh release view`, flips its flags via `gh release edit`, and\n+      #     replaces the asset with `--clobber`. Result: one Release per\n+      #     tag, regardless of dispatch shape.\n+      #\n+      # `--verify-tag` on the create branch makes `gh release create` fail\n+      # if `vX.Y.Z` does not already exist (Codex P2 on PR #159). Without\n+      # it, `gh release create` auto-creates the tag from `--target main`\n+      # when it is missing, which would silently bypass the ADR-0020\n+      # requirement that the canonical tag is cut on main *before* the\n+      # workflow runs. Layer 1 readiness already enforces this, but\n+      # `--verify-tag` is a cheap defence-in-depth against a tag-race or\n+      # readiness-gap path.\n+      - name: Create or promote GitHub Release\n         if: ${{ ! inputs.dry_run }}\n         env:\n           GH_TOKEN: ${{ secrets.GITHUB_TOKEN }}\n           INPUT_VERSION: ${{ inputs.version }}\n           INPUT_PRERELEASE: ${{ inputs.prerelease }}\n           INPUT_DRAFT: ${{ inputs.draft }}\n+          TARBALL: ${{ steps.pack.outputs.tarball }}\n         run: |\n-          flags=()\n-          if [ \"${INPUT_PRERELEASE}\" = \"true\" ]; then flags+=(--prerelease); fi\n-          if [ \"${INPUT_DRAFT}\" = \"true\" ]; then flags+=(--draft); fi\n-          # `--verify-tag` makes `gh release create` fail if `vX.Y.Z` does not\n-          # already exist (Codex P2 on PR #159). Without it, `gh release\n-          # create` auto-creates the tag from `--target main` when it is\n-          # missing, which would silently bypass the ADR-0020 requirement that\n-          # the canonical tag is cut on main *before* the workflow runs.\n-          # Layer 1 readiness already enforces this, but `--verify-tag` is a\n-          # cheap defence-in-depth against a tag-race or readiness-gap path.\n-          gh release create \"v${INPUT_VERSION}\" \\\n-            --target main \\\n-            --title \"v${INPUT_VERSION}\" \\\n-            --verify-tag \\\n-            --generate-notes \\\n-            \"${flags[@]}\"\n+          # Detect existing Release for this tag. `gh release view` exits\n+          # non-zero (and writes \"release not found\" to stderr) when no\n+          # Release exists, so a clean exit means we promote-in-place.\n+          # Output is discarded — only the exit code matters here.\n+          if gh release view \"v${INPUT_VERSION}\" --json tagName,isDraft >/dev/null 2>&1; then\n+            echo \"::notice::Release for v${INPUT_VERSION} already exists — promoting in place (#233 prevention C)\"\n+            # `gh release edit` preserves generated notes from the prior\n+            # create call. Pass `--draft=<bool>` and `--prerelease=<bool>`\n+            # explicitly so flipping from draft+prerelease (step 1) to\n+            # stable (step 2) takes effect deterministically.\n+            gh release edit \"v${INPUT_VERSION}\" \\\n+              --draft=\"${INPUT_DRAFT}\" \\\n+              --prerelease=\"${INPUT_PRERELEASE}\"\n+            # `--clobber` replaces a stale or partial asset from the\n+            # earlier dispatch. Idempotent (NFR-V05-005).\n+            gh release upload \"v${INPUT_VERSION}\" \"${TARBALL}\" --clobber",
      "path": ".github/workflows/release.yml",
      "commit_id": "9ca1d8b1e6eda5093dc53e613a0bd020246f41d5",
      "original_commit_id": "9ca1d8b1e6eda5093dc53e613a0bd020246f41d5",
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
      "body": "**<sub><sub>![P1 Badge](https://img.shields.io/badge/P1-orange?style=flat)</sub></sub>  Guard against asset loss when promoting existing releases**\n\nIn the new promote-in-place branch, `gh release upload ... --clobber` now runs for any existing release tag; this introduces a destructive failure mode on reruns of already-published releases. Per `gh release upload` docs, `--clobber` deletes the existing asset before uploading, and if the upload fails (network/API hiccup), the original asset is lost, leaving a published release without its tarball. Previously, reruns failed at `gh release create` before touching existing assets, so this regression can now corrupt release artifacts.\n\nUseful? React with 👍 / 👎.",
      "created_at": "2026-05-02T20:37:04Z",
      "updated_at": "2026-05-02T20:37:04Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/241#discussion_r3177191570",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/241",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3177191570"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/241#discussion_r3177191570"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/241"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3177191570/reactions",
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
      "original_line": 228,
      "side": "RIGHT",
      "author_association": "NONE",
      "original_position": 80,
      "position": 1,
      "subject_type": "line"
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3177204120",
      "pull_request_review_id": 4215497771,
      "id": 3177204120,
      "node_id": "PRRC_kwDOSNUxQM69YEmY",
      "diff_hunk": "@@ -168,32 +168,107 @@ jobs:\n             exit 1\n           fi\n \n-      # Step 9a — non-dry-run: create the GitHub Release. Generated notes use\n-      # the `.github/release.yml` categories from PR #156 (T-V05-003).\n-      - name: Create GitHub Release\n+      # Step 9a — non-dry-run: create the GitHub Release and attach the\n+      # candidate tarball in one call, OR promote-in-place if a Release for\n+      # this tag already exists. Generated notes use the\n+      # `.github/release.yml` categories from PR #156 (T-V05-003).\n+      #\n+      # Two changes from the original step (#233 prevention B + C):\n+      #\n+      # B — combine create + asset upload. The tarball is passed as a\n+      #     positional argument to `gh release create`, so the Release page\n+      #     and its asset land in one transaction. The original two-step\n+      #     shape (create, then a separate `gh release upload` in step 11)\n+      #     left a window where `gh release create` had succeeded but the\n+      #     asset was missing — exactly the failure mode that turned the\n+      #     v0.5.0 incident from \"transient asset upload glitch\" into\n+      #     \"operator deletes the Release, GitHub burns the tag\" (#233).\n+      #\n+      # C — promote-draft-if-exists. The two-step CLAR-V05-003 dispatch\n+      #     path (step 1: draft + prerelease; step 2: stable + publish)\n+      #     used to call `gh release create` twice for one tag, which\n+      #     creates two separate Releases — orphan draft from step 1,\n+      #     stable from step 2. Now step 2 detects the draft via\n+      #     `gh release view`, flips its flags via `gh release edit`, and\n+      #     replaces the asset with `--clobber`. Result: one Release per\n+      #     tag, regardless of dispatch shape.\n+      #\n+      # `--verify-tag` on the create branch makes `gh release create` fail\n+      # if `vX.Y.Z` does not already exist (Codex P2 on PR #159). Without\n+      # it, `gh release create` auto-creates the tag from `--target main`\n+      # when it is missing, which would silently bypass the ADR-0020\n+      # requirement that the canonical tag is cut on main *before* the\n+      # workflow runs. Layer 1 readiness already enforces this, but\n+      # `--verify-tag` is a cheap defence-in-depth against a tag-race or\n+      # readiness-gap path.\n+      - name: Create or promote GitHub Release\n         if: ${{ ! inputs.dry_run }}\n         env:\n           GH_TOKEN: ${{ secrets.GITHUB_TOKEN }}\n           INPUT_VERSION: ${{ inputs.version }}\n           INPUT_PRERELEASE: ${{ inputs.prerelease }}\n           INPUT_DRAFT: ${{ inputs.draft }}\n+          TARBALL: ${{ steps.pack.outputs.tarball }}\n         run: |\n-          flags=()\n-          if [ \"${INPUT_PRERELEASE}\" = \"true\" ]; then flags+=(--prerelease); fi\n-          if [ \"${INPUT_DRAFT}\" = \"true\" ]; then flags+=(--draft); fi\n-          # `--verify-tag` makes `gh release create` fail if `vX.Y.Z` does not\n-          # already exist (Codex P2 on PR #159). Without it, `gh release\n-          # create` auto-creates the tag from `--target main` when it is\n-          # missing, which would silently bypass the ADR-0020 requirement that\n-          # the canonical tag is cut on main *before* the workflow runs.\n-          # Layer 1 readiness already enforces this, but `--verify-tag` is a\n-          # cheap defence-in-depth against a tag-race or readiness-gap path.\n-          gh release create \"v${INPUT_VERSION}\" \\\n-            --target main \\\n-            --title \"v${INPUT_VERSION}\" \\\n-            --verify-tag \\\n-            --generate-notes \\\n-            \"${flags[@]}\"\n+          # Detect existing Release for this tag. `gh release view` exits\n+          # non-zero (and writes \"release not found\" to stderr) when no\n+          # Release exists. We capture the JSON shape so we can inspect\n+          # the existing Release's draft / prerelease / asset state and\n+          # branch safely — the v0.5.1 cycle showed that \"blindly apply\n+          # inputs\" creates two destructive failure modes (Codex P1\n+          # round 2 on PR #241).\n+          existing_json=\"$(gh release view \"v${INPUT_VERSION}\" --json isDraft,isPrerelease,assets 2>/dev/null || true)\"\n+          if [ -n \"${existing_json}\" ]; then\n+            existing_draft=\"$(echo \"${existing_json}\" | jq -r '.isDraft')\"\n+            existing_prerelease=\"$(echo \"${existing_json}\" | jq -r '.isPrerelease')\"\n+            existing_has_asset=\"$(echo \"${existing_json}\" | jq -r '[.assets[]? | select(.name == \"'\"$(basename \"${TARBALL}\")\"'\")] | length > 0')\"\n+            # Refuse-to-demote guard (Codex P1 round 2 #1): if the\n+            # existing Release is already a published stable (draft=false\n+            # AND prerelease=false), do NOT let an old draft+prerelease\n+            # dispatch flip it back. Such a flip would unpublish a\n+            # consumer-visible release; the operator presumably did not\n+            # intend that. Stable→stable rerun is a no-op and harmless.\n+            if [ \"${existing_draft}\" = \"false\" ] && [ \"${existing_prerelease}\" = \"false\" ] \\\n+                && { [ \"${INPUT_DRAFT}\" = \"true\" ] || [ \"${INPUT_PRERELEASE}\" = \"true\" ]; }; then\n+              echo \"::error::Release for v${INPUT_VERSION} is already published as stable; refusing to demote it to draft=${INPUT_DRAFT} prerelease=${INPUT_PRERELEASE}. Cut a new vX.Y.(Z+1) instead.\" >&2\n+              exit 1\n+            fi\n+            echo \"::notice::Release for v${INPUT_VERSION} already exists — promoting in place (#233 prevention C)\"\n+            # `gh release edit` preserves generated notes from the prior\n+            # create call. Pass `--draft=<bool>` and `--prerelease=<bool>`\n+            # explicitly so flipping from draft+prerelease (step 1) to\n+            # stable (step 2) takes effect deterministically.\n+            gh release edit \"v${INPUT_VERSION}\" \\\n+              --draft=\"${INPUT_DRAFT}\" \\\n+              --prerelease=\"${INPUT_PRERELEASE}\"",
      "path": ".github/workflows/release.yml",
      "commit_id": "44bdc3eb250280e7affc65c2afbf9d84a61088a0",
      "original_commit_id": "7a70bbd8767814a0994b7acf645c262f661706ee",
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
      "body": "**<sub><sub>![P1 Badge](https://img.shields.io/badge/P1-orange?style=flat)</sub></sub>  Upload missing asset before clearing draft flag**\n\nThis branch publishes an existing release via `gh release edit --draft=...` before attempting `gh release upload`, which is risky when the existing release is a draft missing the tarball. That state is possible because the `gh release create <tag> <asset>` flow uses separate create-draft/upload/publish API calls (per the `gh release create` manual), so a prior failure can leave a draft without assets. If upload then fails here, you end up with a published release lacking its artifact; on repositories with immutable releases, assets cannot be added after publication, so reruns cannot recover. Uploading first while still draft, then publishing only after success, avoids this trap.\n\nUseful? React with 👍 / 👎.",
      "created_at": "2026-05-02T20:48:22Z",
      "updated_at": "2026-05-02T20:48:22Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/241#discussion_r3177204120",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/241",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3177204120"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/241#discussion_r3177204120"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/241"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3177204120/reactions",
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
      "start_line": 258,
      "original_start_line": 241,
      "start_side": "RIGHT",
      "line": 260,
      "original_line": 243,
      "side": "RIGHT",
      "author_association": "NONE",
      "original_position": 95,
      "position": 112,
      "subject_type": "line"
    }
  ]
}
```

</details>
