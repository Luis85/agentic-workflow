---
number: 242
kind: pull-request
type: pull-request
type_locked: false
title: "feat(release): add Layer-1 immutable-Releases probe (#233)"
aliases:
  - "feat(release): add Layer-1 immutable-Releases probe (#233)"
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/242
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-05-02T20:33:28Z
updated_at: 2026-05-02T21:26:46Z
closed_at: 2026-05-02T21:26:44Z
comments_count: 4
events_count: 16
locked: false
feature_slug: null
stage: null
roadmap_status: cancelled
draft: false
merged: true
merged_at: 2026-05-02T21:26:44Z
merge_commit_sha: 9fa09c73dfa288e8c2cffacea0f0ef9af0d19872
base_ref: main
head_ref: feat/release-readiness-immutable-probe
review_count: 5
review_comments_count: 5
commit_count: 5
changed_files: 11
additions: 395
deletions: 0
tags:
  - kind/pull-request
  - type/pull-request
  - status/cancelled
---

# feat(release): add Layer-1 immutable-Releases probe (#233)

Source: https://github.com/Luis85/agentic-workflow/pull/242

## Body

## Summary

Prevention **E** from #233 punch list — closes the punch list (A, B, C, D, F all merged today).

Emits a non-blocking warning when the most recent Release on the repository was auto-flagged immutable. That's the heuristic that Repo Setting "Immutable releases" is on. The setting itself is UI-only beta and the \`/repos/{owner}/{repo}\` API does not expose it, so a probe against the latest Release is the best signal available before a dispatch.

## Why warning, not error

- **Setting can be org-controlled.** The v0.5.0 incident showed the setting is not always operator-controlled — org-level defaults can propagate and the operator may not have permission to flip it on the repo. Failing closed here could block legitimate dispatches.
- **Heuristic, not authoritative.** Operator could have toggled the setting between the most recent Release and the current dispatch.
- **Existing JSON contract.** Anything in \`report.diagnostics\` is a hard failure that the workflow's readiness step fails on. Warnings live alongside via the new \`ReadinessWarning\` type so consumers of the existing contract are not silently upgraded into a hard failure.

The warning surfaces as a \`::warning::\` GitHub Actions annotation inline with the readiness step output. Operators see it; the dispatch continues.

## Changes

### Library

- \`scripts/lib/release-readiness.ts\`
  - \`RELEASE_READINESS_WARNING_CODES.ImmutableRepo\` constant.
  - \`GitHubInterface { latestReleaseImmutable(): boolean | null }\` (null = no releases yet OR API error — fail-quiet).
  - \`ReadinessWarning\` type (separate from \`Diagnostic\`).
  - \`checkRepoImmutableSetting(github): ReadinessWarning[]\` — returns one warning when latest Release immutable, none otherwise.

### CLI

- \`scripts/check-release-readiness.ts\`
  - \`realGitHub()\` wires \`gh api repos/{owner}/{repo}/releases?per_page=1 --jq '.[0].immutable'\`.
  - Emits \`::warning::CODE: message\` to stderr when probe returns true.
  - Skipped under \`--json\` so the JSON output contract stays clean.

### Tests

- 3 new test cases in \`tests/scripts/release-readiness.test.ts\` — immutable=true emits warning, immutable=false silent, null silent (fail-quiet).

### Docs

- \`docs/release-operator-guide.md\` §10 gains a "Layer 1 warnings" sub-table documenting the code and severity.
- Regenerated typedoc for the new exports.

## Test plan

- [x] \`npm run test:scripts\` — 3 new tests pass.
- [x] \`npm run verify\` green locally (26.2s).
- [ ] Next dispatch will exercise the probe against the live repo. Expected behaviour: immutable setting is currently OFF (cleared during the v0.5.1 recovery), so no warning fires. If someone flips it back on, the next dispatch warns inline.

## What this does NOT do

- Does not block dispatch. Intentional — see "Why warning, not error".
- Does not detect the setting itself if no Release exists yet. Cannot — \`/repos/{owner}/{repo}\` does not expose it. Closes when GitHub adds the setting to the API surface; until then this is the best signal.

Refs #233 prevention E (closes the prevention punch list) · ADR-0020 · SPEC-V05-005.

🤖 Generated with [Claude Code](https://claude.com/claude-code)

## Comments

### Comment 4364673849

- Author: Luis85
- Created: 2026-05-02T20:37:26Z
- Updated: 2026-05-02T20:37:26Z
- URL: https://github.com/Luis85/agentic-workflow/pull/242#issuecomment-4364673849

@codex review

### Comment 4364684995

- Author: Luis85
- Created: 2026-05-02T20:44:22Z
- Updated: 2026-05-02T20:44:22Z
- URL: https://github.com/Luis85/agentic-workflow/pull/242#issuecomment-4364684995

@codex review

### Comment 4364720328

- Author: Luis85
- Created: 2026-05-02T21:05:35Z
- Updated: 2026-05-02T21:05:35Z
- URL: https://github.com/Luis85/agentic-workflow/pull/242#issuecomment-4364720328

@codex review

### Comment 4364742379

- Author: Luis85
- Created: 2026-05-02T21:18:35Z
- Updated: 2026-05-02T21:18:35Z
- URL: https://github.com/Luis85/agentic-workflow/pull/242#issuecomment-4364742379

Round-4 fix pushed (7d71393).

**Codex P2** — coercing 401/403 → true addressed by replacing `boolean | null` with a four-state `ImmutableSettingProbe` (`enabled` | `disabled` | `denied` | `unknown`) and emitting a distinct `RELEASE_READINESS_IMMUTABLE_PROBE_DENIED` warning when the probe could not verify. Operators now see:

| State | Warning |
|---|---|
| confirmed on | `RELEASE_READINESS_IMMUTABLE_REPO` |
| confirmed off | none |
| denied (401/403) | `RELEASE_READINESS_IMMUTABLE_PROBE_DENIED` ("could not verify; check manually") |
| unknown (404/network) | none |

The persistent false positive against repos where the workflow token cannot read `/repos/{owner}/{repo}/immutable-releases` is gone — operators get a different signal for "setting is on" versus "probe lacked access".

Also: docs §10 row added, test fixture covers all 4 states, typedoc surface regenerated. Ready for re-review.

## Issue Events

```json
[
  {
    "id": 25098914720,
    "node_id": "REFE_lADOSNUxQM8AAAABBHg6Xs8AAAAF2AMLoA",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25098914720",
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
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/242",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/242/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/242/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/242/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/242",
      "id": 4369955422,
      "node_id": "PR_kwDOSNUxQM7Xr8ar",
      "number": 242,
      "title": "feat(release): add Layer-1 immutable-Releases probe (#233)",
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
      "comments": 4,
      "created_at": "2026-05-02T20:33:28Z",
      "updated_at": "2026-05-02T21:26:46Z",
      "closed_at": "2026-05-02T21:26:44Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/242",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/242",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/242.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/242.patch",
        "merged_at": "2026-05-02T21:26:44Z"
      },
      "body": "## Summary\n\nPrevention **E** from #233 punch list — closes the punch list (A, B, C, D, F all merged today).\n\nEmits a non-blocking warning when the most recent Release on the repository was auto-flagged immutable. That's the heuristic that Repo Setting \"Immutable releases\" is on. The setting itself is UI-only beta and the \\`/repos/{owner}/{repo}\\` API does not expose it, so a probe against the latest Release is the best signal available before a dispatch.\n\n## Why warning, not error\n\n- **Setting can be org-controlled.** The v0.5.0 incident showed the setting is not always operator-controlled — org-level defaults can propagate and the operator may not have permission to flip it on the repo. Failing closed here could block legitimate dispatches.\n- **Heuristic, not authoritative.** Operator could have toggled the setting between the most recent Release and the current dispatch.\n- **Existing JSON contract.** Anything in \\`report.diagnostics\\` is a hard failure that the workflow's readiness step fails on. Warnings live alongside via the new \\`ReadinessWarning\\` type so consumers of the existing contract are not silently upgraded into a hard failure.\n\nThe warning surfaces as a \\`::warning::\\` GitHub Actions annotation inline with the readiness step output. Operators see it; the dispatch continues.\n\n## Changes\n\n### Library\n\n- \\`scripts/lib/release-readiness.ts\\`\n  - \\`RELEASE_READINESS_WARNING_CODES.ImmutableRepo\\` constant.\n  - \\`GitHubInterface { latestReleaseImmutable(): boolean | null }\\` (null = no releases yet OR API error — fail-quiet).\n  - \\`ReadinessWarning\\` type (separate from \\`Diagnostic\\`).\n  - \\`checkRepoImmutableSetting(github): ReadinessWarning[]\\` — returns one warning when latest Release immutable, none otherwise.\n\n### CLI\n\n- \\`scripts/check-release-readiness.ts\\`\n  - \\`realGitHub()\\` wires \\`gh api repos/{owner}/{repo}/releases?per_page=1 --jq '.[0].immutable'\\`.\n  - Emits \\`::warning::CODE: message\\` to stderr when probe returns true.\n  - Skipped under \\`--json\\` so the JSON output contract stays clean.\n\n### Tests\n\n- 3 new test cases in \\`tests/scripts/release-readiness.test.ts\\` — immutable=true emits warning, immutable=false silent, null silent (fail-quiet).\n\n### Docs\n\n- \\`docs/release-operator-guide.md\\` §10 gains a \"Layer 1 warnings\" sub-table documenting the code and severity.\n- Regenerated typedoc for the new exports.\n\n## Test plan\n\n- [x] \\`npm run test:scripts\\` — 3 new tests pass.\n- [x] \\`npm run verify\\` green locally (26.2s).\n- [ ] Next dispatch will exercise the probe against the live repo. Expected behaviour: immutable setting is currently OFF (cleared during the v0.5.1 recovery), so no warning fires. If someone flips it back on, the next dispatch warns inline.\n\n## What this does NOT do\n\n- Does not block dispatch. Intentional — see \"Why warning, not error\".\n- Does not detect the setting itself if no Release exists yet. Cannot — \\`/repos/{owner}/{repo}\\` does not expose it. Closes when GitHub adds the setting to the API surface; until then this is the best signal.\n\nRefs #233 prevention E (closes the prevention punch list) · ADR-0020 · SPEC-V05-005.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/242/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/242/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25098891599,
    "node_id": "HRDE_lADOSNUxQM8AAAABBHg6Xs8AAAAF2AKxTw",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25098891599",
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
    "created_at": "2026-05-02T21:26:46Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/242",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/242/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/242/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/242/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/242",
      "id": 4369955422,
      "node_id": "PR_kwDOSNUxQM7Xr8ar",
      "number": 242,
      "title": "feat(release): add Layer-1 immutable-Releases probe (#233)",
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
      "comments": 4,
      "created_at": "2026-05-02T20:33:28Z",
      "updated_at": "2026-05-02T21:26:46Z",
      "closed_at": "2026-05-02T21:26:44Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/242",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/242",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/242.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/242.patch",
        "merged_at": "2026-05-02T21:26:44Z"
      },
      "body": "## Summary\n\nPrevention **E** from #233 punch list — closes the punch list (A, B, C, D, F all merged today).\n\nEmits a non-blocking warning when the most recent Release on the repository was auto-flagged immutable. That's the heuristic that Repo Setting \"Immutable releases\" is on. The setting itself is UI-only beta and the \\`/repos/{owner}/{repo}\\` API does not expose it, so a probe against the latest Release is the best signal available before a dispatch.\n\n## Why warning, not error\n\n- **Setting can be org-controlled.** The v0.5.0 incident showed the setting is not always operator-controlled — org-level defaults can propagate and the operator may not have permission to flip it on the repo. Failing closed here could block legitimate dispatches.\n- **Heuristic, not authoritative.** Operator could have toggled the setting between the most recent Release and the current dispatch.\n- **Existing JSON contract.** Anything in \\`report.diagnostics\\` is a hard failure that the workflow's readiness step fails on. Warnings live alongside via the new \\`ReadinessWarning\\` type so consumers of the existing contract are not silently upgraded into a hard failure.\n\nThe warning surfaces as a \\`::warning::\\` GitHub Actions annotation inline with the readiness step output. Operators see it; the dispatch continues.\n\n## Changes\n\n### Library\n\n- \\`scripts/lib/release-readiness.ts\\`\n  - \\`RELEASE_READINESS_WARNING_CODES.ImmutableRepo\\` constant.\n  - \\`GitHubInterface { latestReleaseImmutable(): boolean | null }\\` (null = no releases yet OR API error — fail-quiet).\n  - \\`ReadinessWarning\\` type (separate from \\`Diagnostic\\`).\n  - \\`checkRepoImmutableSetting(github): ReadinessWarning[]\\` — returns one warning when latest Release immutable, none otherwise.\n\n### CLI\n\n- \\`scripts/check-release-readiness.ts\\`\n  - \\`realGitHub()\\` wires \\`gh api repos/{owner}/{repo}/releases?per_page=1 --jq '.[0].immutable'\\`.\n  - Emits \\`::warning::CODE: message\\` to stderr when probe returns true.\n  - Skipped under \\`--json\\` so the JSON output contract stays clean.\n\n### Tests\n\n- 3 new test cases in \\`tests/scripts/release-readiness.test.ts\\` — immutable=true emits warning, immutable=false silent, null silent (fail-quiet).\n\n### Docs\n\n- \\`docs/release-operator-guide.md\\` §10 gains a \"Layer 1 warnings\" sub-table documenting the code and severity.\n- Regenerated typedoc for the new exports.\n\n## Test plan\n\n- [x] \\`npm run test:scripts\\` — 3 new tests pass.\n- [x] \\`npm run verify\\` green locally (26.2s).\n- [ ] Next dispatch will exercise the probe against the live repo. Expected behaviour: immutable setting is currently OFF (cleared during the v0.5.1 recovery), so no warning fires. If someone flips it back on, the next dispatch warns inline.\n\n## What this does NOT do\n\n- Does not block dispatch. Intentional — see \"Why warning, not error\".\n- Does not detect the setting itself if no Release exists yet. Cannot — \\`/repos/{owner}/{repo}\\` does not expose it. Closes when GitHub adds the setting to the API surface; until then this is the best signal.\n\nRefs #233 prevention E (closes the prevention punch list) · ADR-0020 · SPEC-V05-005.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/242/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/242/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25098891400,
    "node_id": "CE_lADOSNUxQM8AAAABBHg6Xs8AAAAF2AKwiA",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25098891400",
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
    "created_at": "2026-05-02T21:26:44Z",
    "state_reason": null,
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/242",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/242/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/242/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/242/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/242",
      "id": 4369955422,
      "node_id": "PR_kwDOSNUxQM7Xr8ar",
      "number": 242,
      "title": "feat(release): add Layer-1 immutable-Releases probe (#233)",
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
      "comments": 4,
      "created_at": "2026-05-02T20:33:28Z",
      "updated_at": "2026-05-02T21:26:46Z",
      "closed_at": "2026-05-02T21:26:44Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/242",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/242",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/242.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/242.patch",
        "merged_at": "2026-05-02T21:26:44Z"
      },
      "body": "## Summary\n\nPrevention **E** from #233 punch list — closes the punch list (A, B, C, D, F all merged today).\n\nEmits a non-blocking warning when the most recent Release on the repository was auto-flagged immutable. That's the heuristic that Repo Setting \"Immutable releases\" is on. The setting itself is UI-only beta and the \\`/repos/{owner}/{repo}\\` API does not expose it, so a probe against the latest Release is the best signal available before a dispatch.\n\n## Why warning, not error\n\n- **Setting can be org-controlled.** The v0.5.0 incident showed the setting is not always operator-controlled — org-level defaults can propagate and the operator may not have permission to flip it on the repo. Failing closed here could block legitimate dispatches.\n- **Heuristic, not authoritative.** Operator could have toggled the setting between the most recent Release and the current dispatch.\n- **Existing JSON contract.** Anything in \\`report.diagnostics\\` is a hard failure that the workflow's readiness step fails on. Warnings live alongside via the new \\`ReadinessWarning\\` type so consumers of the existing contract are not silently upgraded into a hard failure.\n\nThe warning surfaces as a \\`::warning::\\` GitHub Actions annotation inline with the readiness step output. Operators see it; the dispatch continues.\n\n## Changes\n\n### Library\n\n- \\`scripts/lib/release-readiness.ts\\`\n  - \\`RELEASE_READINESS_WARNING_CODES.ImmutableRepo\\` constant.\n  - \\`GitHubInterface { latestReleaseImmutable(): boolean | null }\\` (null = no releases yet OR API error — fail-quiet).\n  - \\`ReadinessWarning\\` type (separate from \\`Diagnostic\\`).\n  - \\`checkRepoImmutableSetting(github): ReadinessWarning[]\\` — returns one warning when latest Release immutable, none otherwise.\n\n### CLI\n\n- \\`scripts/check-release-readiness.ts\\`\n  - \\`realGitHub()\\` wires \\`gh api repos/{owner}/{repo}/releases?per_page=1 --jq '.[0].immutable'\\`.\n  - Emits \\`::warning::CODE: message\\` to stderr when probe returns true.\n  - Skipped under \\`--json\\` so the JSON output contract stays clean.\n\n### Tests\n\n- 3 new test cases in \\`tests/scripts/release-readiness.test.ts\\` — immutable=true emits warning, immutable=false silent, null silent (fail-quiet).\n\n### Docs\n\n- \\`docs/release-operator-guide.md\\` §10 gains a \"Layer 1 warnings\" sub-table documenting the code and severity.\n- Regenerated typedoc for the new exports.\n\n## Test plan\n\n- [x] \\`npm run test:scripts\\` — 3 new tests pass.\n- [x] \\`npm run verify\\` green locally (26.2s).\n- [ ] Next dispatch will exercise the probe against the live repo. Expected behaviour: immutable setting is currently OFF (cleared during the v0.5.1 recovery), so no warning fires. If someone flips it back on, the next dispatch warns inline.\n\n## What this does NOT do\n\n- Does not block dispatch. Intentional — see \"Why warning, not error\".\n- Does not detect the setting itself if no Release exists yet. Cannot — \\`/repos/{owner}/{repo}\\` does not expose it. Closes when GitHub adds the setting to the API surface; until then this is the best signal.\n\nRefs #233 prevention E (closes the prevention punch list) · ADR-0020 · SPEC-V05-005.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/242/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/242/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25098891390,
    "node_id": "ME_lADOSNUxQM8AAAABBHg6Xs8AAAAF2AKwfg",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25098891390",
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
    "commit_id": "9fa09c73dfa288e8c2cffacea0f0ef9af0d19872",
    "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/9fa09c73dfa288e8c2cffacea0f0ef9af0d19872",
    "created_at": "2026-05-02T21:26:44Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/242",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/242/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/242/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/242/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/242",
      "id": 4369955422,
      "node_id": "PR_kwDOSNUxQM7Xr8ar",
      "number": 242,
      "title": "feat(release): add Layer-1 immutable-Releases probe (#233)",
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
      "comments": 4,
      "created_at": "2026-05-02T20:33:28Z",
      "updated_at": "2026-05-02T21:26:46Z",
      "closed_at": "2026-05-02T21:26:44Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/242",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/242",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/242.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/242.patch",
        "merged_at": "2026-05-02T21:26:44Z"
      },
      "body": "## Summary\n\nPrevention **E** from #233 punch list — closes the punch list (A, B, C, D, F all merged today).\n\nEmits a non-blocking warning when the most recent Release on the repository was auto-flagged immutable. That's the heuristic that Repo Setting \"Immutable releases\" is on. The setting itself is UI-only beta and the \\`/repos/{owner}/{repo}\\` API does not expose it, so a probe against the latest Release is the best signal available before a dispatch.\n\n## Why warning, not error\n\n- **Setting can be org-controlled.** The v0.5.0 incident showed the setting is not always operator-controlled — org-level defaults can propagate and the operator may not have permission to flip it on the repo. Failing closed here could block legitimate dispatches.\n- **Heuristic, not authoritative.** Operator could have toggled the setting between the most recent Release and the current dispatch.\n- **Existing JSON contract.** Anything in \\`report.diagnostics\\` is a hard failure that the workflow's readiness step fails on. Warnings live alongside via the new \\`ReadinessWarning\\` type so consumers of the existing contract are not silently upgraded into a hard failure.\n\nThe warning surfaces as a \\`::warning::\\` GitHub Actions annotation inline with the readiness step output. Operators see it; the dispatch continues.\n\n## Changes\n\n### Library\n\n- \\`scripts/lib/release-readiness.ts\\`\n  - \\`RELEASE_READINESS_WARNING_CODES.ImmutableRepo\\` constant.\n  - \\`GitHubInterface { latestReleaseImmutable(): boolean | null }\\` (null = no releases yet OR API error — fail-quiet).\n  - \\`ReadinessWarning\\` type (separate from \\`Diagnostic\\`).\n  - \\`checkRepoImmutableSetting(github): ReadinessWarning[]\\` — returns one warning when latest Release immutable, none otherwise.\n\n### CLI\n\n- \\`scripts/check-release-readiness.ts\\`\n  - \\`realGitHub()\\` wires \\`gh api repos/{owner}/{repo}/releases?per_page=1 --jq '.[0].immutable'\\`.\n  - Emits \\`::warning::CODE: message\\` to stderr when probe returns true.\n  - Skipped under \\`--json\\` so the JSON output contract stays clean.\n\n### Tests\n\n- 3 new test cases in \\`tests/scripts/release-readiness.test.ts\\` — immutable=true emits warning, immutable=false silent, null silent (fail-quiet).\n\n### Docs\n\n- \\`docs/release-operator-guide.md\\` §10 gains a \"Layer 1 warnings\" sub-table documenting the code and severity.\n- Regenerated typedoc for the new exports.\n\n## Test plan\n\n- [x] \\`npm run test:scripts\\` — 3 new tests pass.\n- [x] \\`npm run verify\\` green locally (26.2s).\n- [ ] Next dispatch will exercise the probe against the live repo. Expected behaviour: immutable setting is currently OFF (cleared during the v0.5.1 recovery), so no warning fires. If someone flips it back on, the next dispatch warns inline.\n\n## What this does NOT do\n\n- Does not block dispatch. Intentional — see \"Why warning, not error\".\n- Does not detect the setting itself if no Release exists yet. Cannot — \\`/repos/{owner}/{repo}\\` does not expose it. Closes when GitHub adds the setting to the API surface; until then this is the best signal.\n\nRefs #233 prevention E (closes the prevention punch list) · ADR-0020 · SPEC-V05-005.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/242/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/242/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25098800655,
    "node_id": "REFE_lADOSNUxQM8AAAABBHg6Xs8AAAAF2AFODw",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25098800655",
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
    "commit_id": "7d71393fc3009f39607eea8beef152d6e4cc7cbf",
    "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/7d71393fc3009f39607eea8beef152d6e4cc7cbf",
    "created_at": "2026-05-02T21:18:26Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/242",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/242/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/242/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/242/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/242",
      "id": 4369955422,
      "node_id": "PR_kwDOSNUxQM7Xr8ar",
      "number": 242,
      "title": "feat(release): add Layer-1 immutable-Releases probe (#233)",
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
      "comments": 4,
      "created_at": "2026-05-02T20:33:28Z",
      "updated_at": "2026-05-02T21:26:46Z",
      "closed_at": "2026-05-02T21:26:44Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/242",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/242",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/242.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/242.patch",
        "merged_at": "2026-05-02T21:26:44Z"
      },
      "body": "## Summary\n\nPrevention **E** from #233 punch list — closes the punch list (A, B, C, D, F all merged today).\n\nEmits a non-blocking warning when the most recent Release on the repository was auto-flagged immutable. That's the heuristic that Repo Setting \"Immutable releases\" is on. The setting itself is UI-only beta and the \\`/repos/{owner}/{repo}\\` API does not expose it, so a probe against the latest Release is the best signal available before a dispatch.\n\n## Why warning, not error\n\n- **Setting can be org-controlled.** The v0.5.0 incident showed the setting is not always operator-controlled — org-level defaults can propagate and the operator may not have permission to flip it on the repo. Failing closed here could block legitimate dispatches.\n- **Heuristic, not authoritative.** Operator could have toggled the setting between the most recent Release and the current dispatch.\n- **Existing JSON contract.** Anything in \\`report.diagnostics\\` is a hard failure that the workflow's readiness step fails on. Warnings live alongside via the new \\`ReadinessWarning\\` type so consumers of the existing contract are not silently upgraded into a hard failure.\n\nThe warning surfaces as a \\`::warning::\\` GitHub Actions annotation inline with the readiness step output. Operators see it; the dispatch continues.\n\n## Changes\n\n### Library\n\n- \\`scripts/lib/release-readiness.ts\\`\n  - \\`RELEASE_READINESS_WARNING_CODES.ImmutableRepo\\` constant.\n  - \\`GitHubInterface { latestReleaseImmutable(): boolean | null }\\` (null = no releases yet OR API error — fail-quiet).\n  - \\`ReadinessWarning\\` type (separate from \\`Diagnostic\\`).\n  - \\`checkRepoImmutableSetting(github): ReadinessWarning[]\\` — returns one warning when latest Release immutable, none otherwise.\n\n### CLI\n\n- \\`scripts/check-release-readiness.ts\\`\n  - \\`realGitHub()\\` wires \\`gh api repos/{owner}/{repo}/releases?per_page=1 --jq '.[0].immutable'\\`.\n  - Emits \\`::warning::CODE: message\\` to stderr when probe returns true.\n  - Skipped under \\`--json\\` so the JSON output contract stays clean.\n\n### Tests\n\n- 3 new test cases in \\`tests/scripts/release-readiness.test.ts\\` — immutable=true emits warning, immutable=false silent, null silent (fail-quiet).\n\n### Docs\n\n- \\`docs/release-operator-guide.md\\` §10 gains a \"Layer 1 warnings\" sub-table documenting the code and severity.\n- Regenerated typedoc for the new exports.\n\n## Test plan\n\n- [x] \\`npm run test:scripts\\` — 3 new tests pass.\n- [x] \\`npm run verify\\` green locally (26.2s).\n- [ ] Next dispatch will exercise the probe against the live repo. Expected behaviour: immutable setting is currently OFF (cleared during the v0.5.1 recovery), so no warning fires. If someone flips it back on, the next dispatch warns inline.\n\n## What this does NOT do\n\n- Does not block dispatch. Intentional — see \"Why warning, not error\".\n- Does not detect the setting itself if no Release exists yet. Cannot — \\`/repos/{owner}/{repo}\\` does not expose it. Closes when GitHub adds the setting to the API surface; until then this is the best signal.\n\nRefs #233 prevention E (closes the prevention punch list) · ADR-0020 · SPEC-V05-005.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/242/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/242/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25098670834,
    "node_id": "SE_lADOSNUxQM8AAAABBHg6Xs8AAAAF1_9S8g",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25098670834",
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
    "created_at": "2026-05-02T21:05:36Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/242",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/242/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/242/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/242/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/242",
      "id": 4369955422,
      "node_id": "PR_kwDOSNUxQM7Xr8ar",
      "number": 242,
      "title": "feat(release): add Layer-1 immutable-Releases probe (#233)",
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
      "comments": 4,
      "created_at": "2026-05-02T20:33:28Z",
      "updated_at": "2026-05-02T21:26:46Z",
      "closed_at": "2026-05-02T21:26:44Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/242",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/242",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/242.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/242.patch",
        "merged_at": "2026-05-02T21:26:44Z"
      },
      "body": "## Summary\n\nPrevention **E** from #233 punch list — closes the punch list (A, B, C, D, F all merged today).\n\nEmits a non-blocking warning when the most recent Release on the repository was auto-flagged immutable. That's the heuristic that Repo Setting \"Immutable releases\" is on. The setting itself is UI-only beta and the \\`/repos/{owner}/{repo}\\` API does not expose it, so a probe against the latest Release is the best signal available before a dispatch.\n\n## Why warning, not error\n\n- **Setting can be org-controlled.** The v0.5.0 incident showed the setting is not always operator-controlled — org-level defaults can propagate and the operator may not have permission to flip it on the repo. Failing closed here could block legitimate dispatches.\n- **Heuristic, not authoritative.** Operator could have toggled the setting between the most recent Release and the current dispatch.\n- **Existing JSON contract.** Anything in \\`report.diagnostics\\` is a hard failure that the workflow's readiness step fails on. Warnings live alongside via the new \\`ReadinessWarning\\` type so consumers of the existing contract are not silently upgraded into a hard failure.\n\nThe warning surfaces as a \\`::warning::\\` GitHub Actions annotation inline with the readiness step output. Operators see it; the dispatch continues.\n\n## Changes\n\n### Library\n\n- \\`scripts/lib/release-readiness.ts\\`\n  - \\`RELEASE_READINESS_WARNING_CODES.ImmutableRepo\\` constant.\n  - \\`GitHubInterface { latestReleaseImmutable(): boolean | null }\\` (null = no releases yet OR API error — fail-quiet).\n  - \\`ReadinessWarning\\` type (separate from \\`Diagnostic\\`).\n  - \\`checkRepoImmutableSetting(github): ReadinessWarning[]\\` — returns one warning when latest Release immutable, none otherwise.\n\n### CLI\n\n- \\`scripts/check-release-readiness.ts\\`\n  - \\`realGitHub()\\` wires \\`gh api repos/{owner}/{repo}/releases?per_page=1 --jq '.[0].immutable'\\`.\n  - Emits \\`::warning::CODE: message\\` to stderr when probe returns true.\n  - Skipped under \\`--json\\` so the JSON output contract stays clean.\n\n### Tests\n\n- 3 new test cases in \\`tests/scripts/release-readiness.test.ts\\` — immutable=true emits warning, immutable=false silent, null silent (fail-quiet).\n\n### Docs\n\n- \\`docs/release-operator-guide.md\\` §10 gains a \"Layer 1 warnings\" sub-table documenting the code and severity.\n- Regenerated typedoc for the new exports.\n\n## Test plan\n\n- [x] \\`npm run test:scripts\\` — 3 new tests pass.\n- [x] \\`npm run verify\\` green locally (26.2s).\n- [ ] Next dispatch will exercise the probe against the live repo. Expected behaviour: immutable setting is currently OFF (cleared during the v0.5.1 recovery), so no warning fires. If someone flips it back on, the next dispatch warns inline.\n\n## What this does NOT do\n\n- Does not block dispatch. Intentional — see \"Why warning, not error\".\n- Does not detect the setting itself if no Release exists yet. Cannot — \\`/repos/{owner}/{repo}\\` does not expose it. Closes when GitHub adds the setting to the API surface; until then this is the best signal.\n\nRefs #233 prevention E (closes the prevention punch list) · ADR-0020 · SPEC-V05-005.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/242/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/242/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25098670820,
    "node_id": "MEE_lADOSNUxQM8AAAABBHg6Xs8AAAAF1_9S5A",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25098670820",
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
    "created_at": "2026-05-02T21:05:36Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/242",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/242/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/242/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/242/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/242",
      "id": 4369955422,
      "node_id": "PR_kwDOSNUxQM7Xr8ar",
      "number": 242,
      "title": "feat(release): add Layer-1 immutable-Releases probe (#233)",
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
      "comments": 4,
      "created_at": "2026-05-02T20:33:28Z",
      "updated_at": "2026-05-02T21:26:46Z",
      "closed_at": "2026-05-02T21:26:44Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/242",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/242",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/242.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/242.patch",
        "merged_at": "2026-05-02T21:26:44Z"
      },
      "body": "## Summary\n\nPrevention **E** from #233 punch list — closes the punch list (A, B, C, D, F all merged today).\n\nEmits a non-blocking warning when the most recent Release on the repository was auto-flagged immutable. That's the heuristic that Repo Setting \"Immutable releases\" is on. The setting itself is UI-only beta and the \\`/repos/{owner}/{repo}\\` API does not expose it, so a probe against the latest Release is the best signal available before a dispatch.\n\n## Why warning, not error\n\n- **Setting can be org-controlled.** The v0.5.0 incident showed the setting is not always operator-controlled — org-level defaults can propagate and the operator may not have permission to flip it on the repo. Failing closed here could block legitimate dispatches.\n- **Heuristic, not authoritative.** Operator could have toggled the setting between the most recent Release and the current dispatch.\n- **Existing JSON contract.** Anything in \\`report.diagnostics\\` is a hard failure that the workflow's readiness step fails on. Warnings live alongside via the new \\`ReadinessWarning\\` type so consumers of the existing contract are not silently upgraded into a hard failure.\n\nThe warning surfaces as a \\`::warning::\\` GitHub Actions annotation inline with the readiness step output. Operators see it; the dispatch continues.\n\n## Changes\n\n### Library\n\n- \\`scripts/lib/release-readiness.ts\\`\n  - \\`RELEASE_READINESS_WARNING_CODES.ImmutableRepo\\` constant.\n  - \\`GitHubInterface { latestReleaseImmutable(): boolean | null }\\` (null = no releases yet OR API error — fail-quiet).\n  - \\`ReadinessWarning\\` type (separate from \\`Diagnostic\\`).\n  - \\`checkRepoImmutableSetting(github): ReadinessWarning[]\\` — returns one warning when latest Release immutable, none otherwise.\n\n### CLI\n\n- \\`scripts/check-release-readiness.ts\\`\n  - \\`realGitHub()\\` wires \\`gh api repos/{owner}/{repo}/releases?per_page=1 --jq '.[0].immutable'\\`.\n  - Emits \\`::warning::CODE: message\\` to stderr when probe returns true.\n  - Skipped under \\`--json\\` so the JSON output contract stays clean.\n\n### Tests\n\n- 3 new test cases in \\`tests/scripts/release-readiness.test.ts\\` — immutable=true emits warning, immutable=false silent, null silent (fail-quiet).\n\n### Docs\n\n- \\`docs/release-operator-guide.md\\` §10 gains a \"Layer 1 warnings\" sub-table documenting the code and severity.\n- Regenerated typedoc for the new exports.\n\n## Test plan\n\n- [x] \\`npm run test:scripts\\` — 3 new tests pass.\n- [x] \\`npm run verify\\` green locally (26.2s).\n- [ ] Next dispatch will exercise the probe against the live repo. Expected behaviour: immutable setting is currently OFF (cleared during the v0.5.1 recovery), so no warning fires. If someone flips it back on, the next dispatch warns inline.\n\n## What this does NOT do\n\n- Does not block dispatch. Intentional — see \"Why warning, not error\".\n- Does not detect the setting itself if no Release exists yet. Cannot — \\`/repos/{owner}/{repo}\\` does not expose it. Closes when GitHub adds the setting to the API surface; until then this is the best signal.\n\nRefs #233 prevention E (closes the prevention punch list) · ADR-0020 · SPEC-V05-005.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/242/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/242/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25098669644,
    "node_id": "REFE_lADOSNUxQM8AAAABBHg6Xs8AAAAF1_9OTA",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25098669644",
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
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/242",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/242/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/242/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/242/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/242",
      "id": 4369955422,
      "node_id": "PR_kwDOSNUxQM7Xr8ar",
      "number": 242,
      "title": "feat(release): add Layer-1 immutable-Releases probe (#233)",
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
      "comments": 4,
      "created_at": "2026-05-02T20:33:28Z",
      "updated_at": "2026-05-02T21:26:46Z",
      "closed_at": "2026-05-02T21:26:44Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/242",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/242",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/242.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/242.patch",
        "merged_at": "2026-05-02T21:26:44Z"
      },
      "body": "## Summary\n\nPrevention **E** from #233 punch list — closes the punch list (A, B, C, D, F all merged today).\n\nEmits a non-blocking warning when the most recent Release on the repository was auto-flagged immutable. That's the heuristic that Repo Setting \"Immutable releases\" is on. The setting itself is UI-only beta and the \\`/repos/{owner}/{repo}\\` API does not expose it, so a probe against the latest Release is the best signal available before a dispatch.\n\n## Why warning, not error\n\n- **Setting can be org-controlled.** The v0.5.0 incident showed the setting is not always operator-controlled — org-level defaults can propagate and the operator may not have permission to flip it on the repo. Failing closed here could block legitimate dispatches.\n- **Heuristic, not authoritative.** Operator could have toggled the setting between the most recent Release and the current dispatch.\n- **Existing JSON contract.** Anything in \\`report.diagnostics\\` is a hard failure that the workflow's readiness step fails on. Warnings live alongside via the new \\`ReadinessWarning\\` type so consumers of the existing contract are not silently upgraded into a hard failure.\n\nThe warning surfaces as a \\`::warning::\\` GitHub Actions annotation inline with the readiness step output. Operators see it; the dispatch continues.\n\n## Changes\n\n### Library\n\n- \\`scripts/lib/release-readiness.ts\\`\n  - \\`RELEASE_READINESS_WARNING_CODES.ImmutableRepo\\` constant.\n  - \\`GitHubInterface { latestReleaseImmutable(): boolean | null }\\` (null = no releases yet OR API error — fail-quiet).\n  - \\`ReadinessWarning\\` type (separate from \\`Diagnostic\\`).\n  - \\`checkRepoImmutableSetting(github): ReadinessWarning[]\\` — returns one warning when latest Release immutable, none otherwise.\n\n### CLI\n\n- \\`scripts/check-release-readiness.ts\\`\n  - \\`realGitHub()\\` wires \\`gh api repos/{owner}/{repo}/releases?per_page=1 --jq '.[0].immutable'\\`.\n  - Emits \\`::warning::CODE: message\\` to stderr when probe returns true.\n  - Skipped under \\`--json\\` so the JSON output contract stays clean.\n\n### Tests\n\n- 3 new test cases in \\`tests/scripts/release-readiness.test.ts\\` — immutable=true emits warning, immutable=false silent, null silent (fail-quiet).\n\n### Docs\n\n- \\`docs/release-operator-guide.md\\` §10 gains a \"Layer 1 warnings\" sub-table documenting the code and severity.\n- Regenerated typedoc for the new exports.\n\n## Test plan\n\n- [x] \\`npm run test:scripts\\` — 3 new tests pass.\n- [x] \\`npm run verify\\` green locally (26.2s).\n- [ ] Next dispatch will exercise the probe against the live repo. Expected behaviour: immutable setting is currently OFF (cleared during the v0.5.1 recovery), so no warning fires. If someone flips it back on, the next dispatch warns inline.\n\n## What this does NOT do\n\n- Does not block dispatch. Intentional — see \"Why warning, not error\".\n- Does not detect the setting itself if no Release exists yet. Cannot — \\`/repos/{owner}/{repo}\\` does not expose it. Closes when GitHub adds the setting to the API surface; until then this is the best signal.\n\nRefs #233 prevention E (closes the prevention punch list) · ADR-0020 · SPEC-V05-005.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/242/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/242/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25098660467,
    "node_id": "REFE_lADOSNUxQM8AAAABBHg6Xs8AAAAF1_8qcw",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25098660467",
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
    "commit_id": "cf3166ef3a0fde7b5f3eb3a4f3f3e53fb965442a",
    "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/cf3166ef3a0fde7b5f3eb3a4f3f3e53fb965442a",
    "created_at": "2026-05-02T21:04:29Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/242",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/242/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/242/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/242/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/242",
      "id": 4369955422,
      "node_id": "PR_kwDOSNUxQM7Xr8ar",
      "number": 242,
      "title": "feat(release): add Layer-1 immutable-Releases probe (#233)",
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
      "comments": 4,
      "created_at": "2026-05-02T20:33:28Z",
      "updated_at": "2026-05-02T21:26:46Z",
      "closed_at": "2026-05-02T21:26:44Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/242",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/242",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/242.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/242.patch",
        "merged_at": "2026-05-02T21:26:44Z"
      },
      "body": "## Summary\n\nPrevention **E** from #233 punch list — closes the punch list (A, B, C, D, F all merged today).\n\nEmits a non-blocking warning when the most recent Release on the repository was auto-flagged immutable. That's the heuristic that Repo Setting \"Immutable releases\" is on. The setting itself is UI-only beta and the \\`/repos/{owner}/{repo}\\` API does not expose it, so a probe against the latest Release is the best signal available before a dispatch.\n\n## Why warning, not error\n\n- **Setting can be org-controlled.** The v0.5.0 incident showed the setting is not always operator-controlled — org-level defaults can propagate and the operator may not have permission to flip it on the repo. Failing closed here could block legitimate dispatches.\n- **Heuristic, not authoritative.** Operator could have toggled the setting between the most recent Release and the current dispatch.\n- **Existing JSON contract.** Anything in \\`report.diagnostics\\` is a hard failure that the workflow's readiness step fails on. Warnings live alongside via the new \\`ReadinessWarning\\` type so consumers of the existing contract are not silently upgraded into a hard failure.\n\nThe warning surfaces as a \\`::warning::\\` GitHub Actions annotation inline with the readiness step output. Operators see it; the dispatch continues.\n\n## Changes\n\n### Library\n\n- \\`scripts/lib/release-readiness.ts\\`\n  - \\`RELEASE_READINESS_WARNING_CODES.ImmutableRepo\\` constant.\n  - \\`GitHubInterface { latestReleaseImmutable(): boolean | null }\\` (null = no releases yet OR API error — fail-quiet).\n  - \\`ReadinessWarning\\` type (separate from \\`Diagnostic\\`).\n  - \\`checkRepoImmutableSetting(github): ReadinessWarning[]\\` — returns one warning when latest Release immutable, none otherwise.\n\n### CLI\n\n- \\`scripts/check-release-readiness.ts\\`\n  - \\`realGitHub()\\` wires \\`gh api repos/{owner}/{repo}/releases?per_page=1 --jq '.[0].immutable'\\`.\n  - Emits \\`::warning::CODE: message\\` to stderr when probe returns true.\n  - Skipped under \\`--json\\` so the JSON output contract stays clean.\n\n### Tests\n\n- 3 new test cases in \\`tests/scripts/release-readiness.test.ts\\` — immutable=true emits warning, immutable=false silent, null silent (fail-quiet).\n\n### Docs\n\n- \\`docs/release-operator-guide.md\\` §10 gains a \"Layer 1 warnings\" sub-table documenting the code and severity.\n- Regenerated typedoc for the new exports.\n\n## Test plan\n\n- [x] \\`npm run test:scripts\\` — 3 new tests pass.\n- [x] \\`npm run verify\\` green locally (26.2s).\n- [ ] Next dispatch will exercise the probe against the live repo. Expected behaviour: immutable setting is currently OFF (cleared during the v0.5.1 recovery), so no warning fires. If someone flips it back on, the next dispatch warns inline.\n\n## What this does NOT do\n\n- Does not block dispatch. Intentional — see \"Why warning, not error\".\n- Does not detect the setting itself if no Release exists yet. Cannot — \\`/repos/{owner}/{repo}\\` does not expose it. Closes when GitHub adds the setting to the API surface; until then this is the best signal.\n\nRefs #233 prevention E (closes the prevention punch list) · ADR-0020 · SPEC-V05-005.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/242/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/242/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25098467099,
    "node_id": "SE_lADOSNUxQM8AAAABBHg6Xs8AAAAF1_w3Gw",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25098467099",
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
    "created_at": "2026-05-02T20:44:23Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/242",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/242/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/242/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/242/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/242",
      "id": 4369955422,
      "node_id": "PR_kwDOSNUxQM7Xr8ar",
      "number": 242,
      "title": "feat(release): add Layer-1 immutable-Releases probe (#233)",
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
      "comments": 4,
      "created_at": "2026-05-02T20:33:28Z",
      "updated_at": "2026-05-02T21:26:46Z",
      "closed_at": "2026-05-02T21:26:44Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/242",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/242",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/242.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/242.patch",
        "merged_at": "2026-05-02T21:26:44Z"
      },
      "body": "## Summary\n\nPrevention **E** from #233 punch list — closes the punch list (A, B, C, D, F all merged today).\n\nEmits a non-blocking warning when the most recent Release on the repository was auto-flagged immutable. That's the heuristic that Repo Setting \"Immutable releases\" is on. The setting itself is UI-only beta and the \\`/repos/{owner}/{repo}\\` API does not expose it, so a probe against the latest Release is the best signal available before a dispatch.\n\n## Why warning, not error\n\n- **Setting can be org-controlled.** The v0.5.0 incident showed the setting is not always operator-controlled — org-level defaults can propagate and the operator may not have permission to flip it on the repo. Failing closed here could block legitimate dispatches.\n- **Heuristic, not authoritative.** Operator could have toggled the setting between the most recent Release and the current dispatch.\n- **Existing JSON contract.** Anything in \\`report.diagnostics\\` is a hard failure that the workflow's readiness step fails on. Warnings live alongside via the new \\`ReadinessWarning\\` type so consumers of the existing contract are not silently upgraded into a hard failure.\n\nThe warning surfaces as a \\`::warning::\\` GitHub Actions annotation inline with the readiness step output. Operators see it; the dispatch continues.\n\n## Changes\n\n### Library\n\n- \\`scripts/lib/release-readiness.ts\\`\n  - \\`RELEASE_READINESS_WARNING_CODES.ImmutableRepo\\` constant.\n  - \\`GitHubInterface { latestReleaseImmutable(): boolean | null }\\` (null = no releases yet OR API error — fail-quiet).\n  - \\`ReadinessWarning\\` type (separate from \\`Diagnostic\\`).\n  - \\`checkRepoImmutableSetting(github): ReadinessWarning[]\\` — returns one warning when latest Release immutable, none otherwise.\n\n### CLI\n\n- \\`scripts/check-release-readiness.ts\\`\n  - \\`realGitHub()\\` wires \\`gh api repos/{owner}/{repo}/releases?per_page=1 --jq '.[0].immutable'\\`.\n  - Emits \\`::warning::CODE: message\\` to stderr when probe returns true.\n  - Skipped under \\`--json\\` so the JSON output contract stays clean.\n\n### Tests\n\n- 3 new test cases in \\`tests/scripts/release-readiness.test.ts\\` — immutable=true emits warning, immutable=false silent, null silent (fail-quiet).\n\n### Docs\n\n- \\`docs/release-operator-guide.md\\` §10 gains a \"Layer 1 warnings\" sub-table documenting the code and severity.\n- Regenerated typedoc for the new exports.\n\n## Test plan\n\n- [x] \\`npm run test:scripts\\` — 3 new tests pass.\n- [x] \\`npm run verify\\` green locally (26.2s).\n- [ ] Next dispatch will exercise the probe against the live repo. Expected behaviour: immutable setting is currently OFF (cleared during the v0.5.1 recovery), so no warning fires. If someone flips it back on, the next dispatch warns inline.\n\n## What this does NOT do\n\n- Does not block dispatch. Intentional — see \"Why warning, not error\".\n- Does not detect the setting itself if no Release exists yet. Cannot — \\`/repos/{owner}/{repo}\\` does not expose it. Closes when GitHub adds the setting to the API surface; until then this is the best signal.\n\nRefs #233 prevention E (closes the prevention punch list) · ADR-0020 · SPEC-V05-005.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/242/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/242/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25098467083,
    "node_id": "MEE_lADOSNUxQM8AAAABBHg6Xs8AAAAF1_w3Cw",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25098467083",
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
    "created_at": "2026-05-02T20:44:23Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/242",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/242/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/242/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/242/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/242",
      "id": 4369955422,
      "node_id": "PR_kwDOSNUxQM7Xr8ar",
      "number": 242,
      "title": "feat(release): add Layer-1 immutable-Releases probe (#233)",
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
      "comments": 4,
      "created_at": "2026-05-02T20:33:28Z",
      "updated_at": "2026-05-02T21:26:46Z",
      "closed_at": "2026-05-02T21:26:44Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/242",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/242",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/242.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/242.patch",
        "merged_at": "2026-05-02T21:26:44Z"
      },
      "body": "## Summary\n\nPrevention **E** from #233 punch list — closes the punch list (A, B, C, D, F all merged today).\n\nEmits a non-blocking warning when the most recent Release on the repository was auto-flagged immutable. That's the heuristic that Repo Setting \"Immutable releases\" is on. The setting itself is UI-only beta and the \\`/repos/{owner}/{repo}\\` API does not expose it, so a probe against the latest Release is the best signal available before a dispatch.\n\n## Why warning, not error\n\n- **Setting can be org-controlled.** The v0.5.0 incident showed the setting is not always operator-controlled — org-level defaults can propagate and the operator may not have permission to flip it on the repo. Failing closed here could block legitimate dispatches.\n- **Heuristic, not authoritative.** Operator could have toggled the setting between the most recent Release and the current dispatch.\n- **Existing JSON contract.** Anything in \\`report.diagnostics\\` is a hard failure that the workflow's readiness step fails on. Warnings live alongside via the new \\`ReadinessWarning\\` type so consumers of the existing contract are not silently upgraded into a hard failure.\n\nThe warning surfaces as a \\`::warning::\\` GitHub Actions annotation inline with the readiness step output. Operators see it; the dispatch continues.\n\n## Changes\n\n### Library\n\n- \\`scripts/lib/release-readiness.ts\\`\n  - \\`RELEASE_READINESS_WARNING_CODES.ImmutableRepo\\` constant.\n  - \\`GitHubInterface { latestReleaseImmutable(): boolean | null }\\` (null = no releases yet OR API error — fail-quiet).\n  - \\`ReadinessWarning\\` type (separate from \\`Diagnostic\\`).\n  - \\`checkRepoImmutableSetting(github): ReadinessWarning[]\\` — returns one warning when latest Release immutable, none otherwise.\n\n### CLI\n\n- \\`scripts/check-release-readiness.ts\\`\n  - \\`realGitHub()\\` wires \\`gh api repos/{owner}/{repo}/releases?per_page=1 --jq '.[0].immutable'\\`.\n  - Emits \\`::warning::CODE: message\\` to stderr when probe returns true.\n  - Skipped under \\`--json\\` so the JSON output contract stays clean.\n\n### Tests\n\n- 3 new test cases in \\`tests/scripts/release-readiness.test.ts\\` — immutable=true emits warning, immutable=false silent, null silent (fail-quiet).\n\n### Docs\n\n- \\`docs/release-operator-guide.md\\` §10 gains a \"Layer 1 warnings\" sub-table documenting the code and severity.\n- Regenerated typedoc for the new exports.\n\n## Test plan\n\n- [x] \\`npm run test:scripts\\` — 3 new tests pass.\n- [x] \\`npm run verify\\` green locally (26.2s).\n- [ ] Next dispatch will exercise the probe against the live repo. Expected behaviour: immutable setting is currently OFF (cleared during the v0.5.1 recovery), so no warning fires. If someone flips it back on, the next dispatch warns inline.\n\n## What this does NOT do\n\n- Does not block dispatch. Intentional — see \"Why warning, not error\".\n- Does not detect the setting itself if no Release exists yet. Cannot — \\`/repos/{owner}/{repo}\\` does not expose it. Closes when GitHub adds the setting to the API surface; until then this is the best signal.\n\nRefs #233 prevention E (closes the prevention punch list) · ADR-0020 · SPEC-V05-005.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/242/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/242/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25098451336,
    "node_id": "REFE_lADOSNUxQM8AAAABBHg6Xs8AAAAF1_v5iA",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25098451336",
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
    "created_at": "2026-05-02T20:42:48Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/242",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/242/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/242/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/242/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/242",
      "id": 4369955422,
      "node_id": "PR_kwDOSNUxQM7Xr8ar",
      "number": 242,
      "title": "feat(release): add Layer-1 immutable-Releases probe (#233)",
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
      "comments": 4,
      "created_at": "2026-05-02T20:33:28Z",
      "updated_at": "2026-05-02T21:26:46Z",
      "closed_at": "2026-05-02T21:26:44Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/242",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/242",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/242.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/242.patch",
        "merged_at": "2026-05-02T21:26:44Z"
      },
      "body": "## Summary\n\nPrevention **E** from #233 punch list — closes the punch list (A, B, C, D, F all merged today).\n\nEmits a non-blocking warning when the most recent Release on the repository was auto-flagged immutable. That's the heuristic that Repo Setting \"Immutable releases\" is on. The setting itself is UI-only beta and the \\`/repos/{owner}/{repo}\\` API does not expose it, so a probe against the latest Release is the best signal available before a dispatch.\n\n## Why warning, not error\n\n- **Setting can be org-controlled.** The v0.5.0 incident showed the setting is not always operator-controlled — org-level defaults can propagate and the operator may not have permission to flip it on the repo. Failing closed here could block legitimate dispatches.\n- **Heuristic, not authoritative.** Operator could have toggled the setting between the most recent Release and the current dispatch.\n- **Existing JSON contract.** Anything in \\`report.diagnostics\\` is a hard failure that the workflow's readiness step fails on. Warnings live alongside via the new \\`ReadinessWarning\\` type so consumers of the existing contract are not silently upgraded into a hard failure.\n\nThe warning surfaces as a \\`::warning::\\` GitHub Actions annotation inline with the readiness step output. Operators see it; the dispatch continues.\n\n## Changes\n\n### Library\n\n- \\`scripts/lib/release-readiness.ts\\`\n  - \\`RELEASE_READINESS_WARNING_CODES.ImmutableRepo\\` constant.\n  - \\`GitHubInterface { latestReleaseImmutable(): boolean | null }\\` (null = no releases yet OR API error — fail-quiet).\n  - \\`ReadinessWarning\\` type (separate from \\`Diagnostic\\`).\n  - \\`checkRepoImmutableSetting(github): ReadinessWarning[]\\` — returns one warning when latest Release immutable, none otherwise.\n\n### CLI\n\n- \\`scripts/check-release-readiness.ts\\`\n  - \\`realGitHub()\\` wires \\`gh api repos/{owner}/{repo}/releases?per_page=1 --jq '.[0].immutable'\\`.\n  - Emits \\`::warning::CODE: message\\` to stderr when probe returns true.\n  - Skipped under \\`--json\\` so the JSON output contract stays clean.\n\n### Tests\n\n- 3 new test cases in \\`tests/scripts/release-readiness.test.ts\\` — immutable=true emits warning, immutable=false silent, null silent (fail-quiet).\n\n### Docs\n\n- \\`docs/release-operator-guide.md\\` §10 gains a \"Layer 1 warnings\" sub-table documenting the code and severity.\n- Regenerated typedoc for the new exports.\n\n## Test plan\n\n- [x] \\`npm run test:scripts\\` — 3 new tests pass.\n- [x] \\`npm run verify\\` green locally (26.2s).\n- [ ] Next dispatch will exercise the probe against the live repo. Expected behaviour: immutable setting is currently OFF (cleared during the v0.5.1 recovery), so no warning fires. If someone flips it back on, the next dispatch warns inline.\n\n## What this does NOT do\n\n- Does not block dispatch. Intentional — see \"Why warning, not error\".\n- Does not detect the setting itself if no Release exists yet. Cannot — \\`/repos/{owner}/{repo}\\` does not expose it. Closes when GitHub adds the setting to the API surface; until then this is the best signal.\n\nRefs #233 prevention E (closes the prevention punch list) · ADR-0020 · SPEC-V05-005.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/242/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/242/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25098437494,
    "node_id": "REFE_lADOSNUxQM8AAAABBHg6Xs8AAAAF1_vDdg",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25098437494",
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
    "commit_id": "fe181d9f93325d45355612391b8dacde130633c3",
    "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/fe181d9f93325d45355612391b8dacde130633c3",
    "created_at": "2026-05-02T20:41:22Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/242",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/242/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/242/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/242/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/242",
      "id": 4369955422,
      "node_id": "PR_kwDOSNUxQM7Xr8ar",
      "number": 242,
      "title": "feat(release): add Layer-1 immutable-Releases probe (#233)",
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
      "comments": 4,
      "created_at": "2026-05-02T20:33:28Z",
      "updated_at": "2026-05-02T21:26:46Z",
      "closed_at": "2026-05-02T21:26:44Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/242",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/242",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/242.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/242.patch",
        "merged_at": "2026-05-02T21:26:44Z"
      },
      "body": "## Summary\n\nPrevention **E** from #233 punch list — closes the punch list (A, B, C, D, F all merged today).\n\nEmits a non-blocking warning when the most recent Release on the repository was auto-flagged immutable. That's the heuristic that Repo Setting \"Immutable releases\" is on. The setting itself is UI-only beta and the \\`/repos/{owner}/{repo}\\` API does not expose it, so a probe against the latest Release is the best signal available before a dispatch.\n\n## Why warning, not error\n\n- **Setting can be org-controlled.** The v0.5.0 incident showed the setting is not always operator-controlled — org-level defaults can propagate and the operator may not have permission to flip it on the repo. Failing closed here could block legitimate dispatches.\n- **Heuristic, not authoritative.** Operator could have toggled the setting between the most recent Release and the current dispatch.\n- **Existing JSON contract.** Anything in \\`report.diagnostics\\` is a hard failure that the workflow's readiness step fails on. Warnings live alongside via the new \\`ReadinessWarning\\` type so consumers of the existing contract are not silently upgraded into a hard failure.\n\nThe warning surfaces as a \\`::warning::\\` GitHub Actions annotation inline with the readiness step output. Operators see it; the dispatch continues.\n\n## Changes\n\n### Library\n\n- \\`scripts/lib/release-readiness.ts\\`\n  - \\`RELEASE_READINESS_WARNING_CODES.ImmutableRepo\\` constant.\n  - \\`GitHubInterface { latestReleaseImmutable(): boolean | null }\\` (null = no releases yet OR API error — fail-quiet).\n  - \\`ReadinessWarning\\` type (separate from \\`Diagnostic\\`).\n  - \\`checkRepoImmutableSetting(github): ReadinessWarning[]\\` — returns one warning when latest Release immutable, none otherwise.\n\n### CLI\n\n- \\`scripts/check-release-readiness.ts\\`\n  - \\`realGitHub()\\` wires \\`gh api repos/{owner}/{repo}/releases?per_page=1 --jq '.[0].immutable'\\`.\n  - Emits \\`::warning::CODE: message\\` to stderr when probe returns true.\n  - Skipped under \\`--json\\` so the JSON output contract stays clean.\n\n### Tests\n\n- 3 new test cases in \\`tests/scripts/release-readiness.test.ts\\` — immutable=true emits warning, immutable=false silent, null silent (fail-quiet).\n\n### Docs\n\n- \\`docs/release-operator-guide.md\\` §10 gains a \"Layer 1 warnings\" sub-table documenting the code and severity.\n- Regenerated typedoc for the new exports.\n\n## Test plan\n\n- [x] \\`npm run test:scripts\\` — 3 new tests pass.\n- [x] \\`npm run verify\\` green locally (26.2s).\n- [ ] Next dispatch will exercise the probe against the live repo. Expected behaviour: immutable setting is currently OFF (cleared during the v0.5.1 recovery), so no warning fires. If someone flips it back on, the next dispatch warns inline.\n\n## What this does NOT do\n\n- Does not block dispatch. Intentional — see \"Why warning, not error\".\n- Does not detect the setting itself if no Release exists yet. Cannot — \\`/repos/{owner}/{repo}\\` does not expose it. Closes when GitHub adds the setting to the API surface; until then this is the best signal.\n\nRefs #233 prevention E (closes the prevention punch list) · ADR-0020 · SPEC-V05-005.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/242/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/242/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25098401529,
    "node_id": "SE_lADOSNUxQM8AAAABBHg6Xs8AAAAF1_s2-Q",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25098401529",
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
    "created_at": "2026-05-02T20:37:27Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/242",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/242/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/242/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/242/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/242",
      "id": 4369955422,
      "node_id": "PR_kwDOSNUxQM7Xr8ar",
      "number": 242,
      "title": "feat(release): add Layer-1 immutable-Releases probe (#233)",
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
      "comments": 4,
      "created_at": "2026-05-02T20:33:28Z",
      "updated_at": "2026-05-02T21:26:46Z",
      "closed_at": "2026-05-02T21:26:44Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/242",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/242",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/242.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/242.patch",
        "merged_at": "2026-05-02T21:26:44Z"
      },
      "body": "## Summary\n\nPrevention **E** from #233 punch list — closes the punch list (A, B, C, D, F all merged today).\n\nEmits a non-blocking warning when the most recent Release on the repository was auto-flagged immutable. That's the heuristic that Repo Setting \"Immutable releases\" is on. The setting itself is UI-only beta and the \\`/repos/{owner}/{repo}\\` API does not expose it, so a probe against the latest Release is the best signal available before a dispatch.\n\n## Why warning, not error\n\n- **Setting can be org-controlled.** The v0.5.0 incident showed the setting is not always operator-controlled — org-level defaults can propagate and the operator may not have permission to flip it on the repo. Failing closed here could block legitimate dispatches.\n- **Heuristic, not authoritative.** Operator could have toggled the setting between the most recent Release and the current dispatch.\n- **Existing JSON contract.** Anything in \\`report.diagnostics\\` is a hard failure that the workflow's readiness step fails on. Warnings live alongside via the new \\`ReadinessWarning\\` type so consumers of the existing contract are not silently upgraded into a hard failure.\n\nThe warning surfaces as a \\`::warning::\\` GitHub Actions annotation inline with the readiness step output. Operators see it; the dispatch continues.\n\n## Changes\n\n### Library\n\n- \\`scripts/lib/release-readiness.ts\\`\n  - \\`RELEASE_READINESS_WARNING_CODES.ImmutableRepo\\` constant.\n  - \\`GitHubInterface { latestReleaseImmutable(): boolean | null }\\` (null = no releases yet OR API error — fail-quiet).\n  - \\`ReadinessWarning\\` type (separate from \\`Diagnostic\\`).\n  - \\`checkRepoImmutableSetting(github): ReadinessWarning[]\\` — returns one warning when latest Release immutable, none otherwise.\n\n### CLI\n\n- \\`scripts/check-release-readiness.ts\\`\n  - \\`realGitHub()\\` wires \\`gh api repos/{owner}/{repo}/releases?per_page=1 --jq '.[0].immutable'\\`.\n  - Emits \\`::warning::CODE: message\\` to stderr when probe returns true.\n  - Skipped under \\`--json\\` so the JSON output contract stays clean.\n\n### Tests\n\n- 3 new test cases in \\`tests/scripts/release-readiness.test.ts\\` — immutable=true emits warning, immutable=false silent, null silent (fail-quiet).\n\n### Docs\n\n- \\`docs/release-operator-guide.md\\` §10 gains a \"Layer 1 warnings\" sub-table documenting the code and severity.\n- Regenerated typedoc for the new exports.\n\n## Test plan\n\n- [x] \\`npm run test:scripts\\` — 3 new tests pass.\n- [x] \\`npm run verify\\` green locally (26.2s).\n- [ ] Next dispatch will exercise the probe against the live repo. Expected behaviour: immutable setting is currently OFF (cleared during the v0.5.1 recovery), so no warning fires. If someone flips it back on, the next dispatch warns inline.\n\n## What this does NOT do\n\n- Does not block dispatch. Intentional — see \"Why warning, not error\".\n- Does not detect the setting itself if no Release exists yet. Cannot — \\`/repos/{owner}/{repo}\\` does not expose it. Closes when GitHub adds the setting to the API surface; until then this is the best signal.\n\nRefs #233 prevention E (closes the prevention punch list) · ADR-0020 · SPEC-V05-005.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/242/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/242/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25098401514,
    "node_id": "MEE_lADOSNUxQM8AAAABBHg6Xs8AAAAF1_s26g",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25098401514",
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
    "created_at": "2026-05-02T20:37:27Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/242",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/242/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/242/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/242/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/242",
      "id": 4369955422,
      "node_id": "PR_kwDOSNUxQM7Xr8ar",
      "number": 242,
      "title": "feat(release): add Layer-1 immutable-Releases probe (#233)",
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
      "comments": 4,
      "created_at": "2026-05-02T20:33:28Z",
      "updated_at": "2026-05-02T21:26:46Z",
      "closed_at": "2026-05-02T21:26:44Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/242",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/242",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/242.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/242.patch",
        "merged_at": "2026-05-02T21:26:44Z"
      },
      "body": "## Summary\n\nPrevention **E** from #233 punch list — closes the punch list (A, B, C, D, F all merged today).\n\nEmits a non-blocking warning when the most recent Release on the repository was auto-flagged immutable. That's the heuristic that Repo Setting \"Immutable releases\" is on. The setting itself is UI-only beta and the \\`/repos/{owner}/{repo}\\` API does not expose it, so a probe against the latest Release is the best signal available before a dispatch.\n\n## Why warning, not error\n\n- **Setting can be org-controlled.** The v0.5.0 incident showed the setting is not always operator-controlled — org-level defaults can propagate and the operator may not have permission to flip it on the repo. Failing closed here could block legitimate dispatches.\n- **Heuristic, not authoritative.** Operator could have toggled the setting between the most recent Release and the current dispatch.\n- **Existing JSON contract.** Anything in \\`report.diagnostics\\` is a hard failure that the workflow's readiness step fails on. Warnings live alongside via the new \\`ReadinessWarning\\` type so consumers of the existing contract are not silently upgraded into a hard failure.\n\nThe warning surfaces as a \\`::warning::\\` GitHub Actions annotation inline with the readiness step output. Operators see it; the dispatch continues.\n\n## Changes\n\n### Library\n\n- \\`scripts/lib/release-readiness.ts\\`\n  - \\`RELEASE_READINESS_WARNING_CODES.ImmutableRepo\\` constant.\n  - \\`GitHubInterface { latestReleaseImmutable(): boolean | null }\\` (null = no releases yet OR API error — fail-quiet).\n  - \\`ReadinessWarning\\` type (separate from \\`Diagnostic\\`).\n  - \\`checkRepoImmutableSetting(github): ReadinessWarning[]\\` — returns one warning when latest Release immutable, none otherwise.\n\n### CLI\n\n- \\`scripts/check-release-readiness.ts\\`\n  - \\`realGitHub()\\` wires \\`gh api repos/{owner}/{repo}/releases?per_page=1 --jq '.[0].immutable'\\`.\n  - Emits \\`::warning::CODE: message\\` to stderr when probe returns true.\n  - Skipped under \\`--json\\` so the JSON output contract stays clean.\n\n### Tests\n\n- 3 new test cases in \\`tests/scripts/release-readiness.test.ts\\` — immutable=true emits warning, immutable=false silent, null silent (fail-quiet).\n\n### Docs\n\n- \\`docs/release-operator-guide.md\\` §10 gains a \"Layer 1 warnings\" sub-table documenting the code and severity.\n- Regenerated typedoc for the new exports.\n\n## Test plan\n\n- [x] \\`npm run test:scripts\\` — 3 new tests pass.\n- [x] \\`npm run verify\\` green locally (26.2s).\n- [ ] Next dispatch will exercise the probe against the live repo. Expected behaviour: immutable setting is currently OFF (cleared during the v0.5.1 recovery), so no warning fires. If someone flips it back on, the next dispatch warns inline.\n\n## What this does NOT do\n\n- Does not block dispatch. Intentional — see \"Why warning, not error\".\n- Does not detect the setting itself if no Release exists yet. Cannot — \\`/repos/{owner}/{repo}\\` does not expose it. Closes when GitHub adds the setting to the API surface; until then this is the best signal.\n\nRefs #233 prevention E (closes the prevention punch list) · ADR-0020 · SPEC-V05-005.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/242/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/242/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25098400890,
    "node_id": "REFE_lADOSNUxQM8AAAABBHg6Xs8AAAAF1_s0eg",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25098400890",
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
    "commit_id": "7b1f996e6d4e47d98e5f7d81380b6f1290c8bf96",
    "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/7b1f996e6d4e47d98e5f7d81380b6f1290c8bf96",
    "created_at": "2026-05-02T20:37:23Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/242",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/242/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/242/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/242/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/242",
      "id": 4369955422,
      "node_id": "PR_kwDOSNUxQM7Xr8ar",
      "number": 242,
      "title": "feat(release): add Layer-1 immutable-Releases probe (#233)",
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
      "comments": 4,
      "created_at": "2026-05-02T20:33:28Z",
      "updated_at": "2026-05-02T21:26:46Z",
      "closed_at": "2026-05-02T21:26:44Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/242",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/242",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/242.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/242.patch",
        "merged_at": "2026-05-02T21:26:44Z"
      },
      "body": "## Summary\n\nPrevention **E** from #233 punch list — closes the punch list (A, B, C, D, F all merged today).\n\nEmits a non-blocking warning when the most recent Release on the repository was auto-flagged immutable. That's the heuristic that Repo Setting \"Immutable releases\" is on. The setting itself is UI-only beta and the \\`/repos/{owner}/{repo}\\` API does not expose it, so a probe against the latest Release is the best signal available before a dispatch.\n\n## Why warning, not error\n\n- **Setting can be org-controlled.** The v0.5.0 incident showed the setting is not always operator-controlled — org-level defaults can propagate and the operator may not have permission to flip it on the repo. Failing closed here could block legitimate dispatches.\n- **Heuristic, not authoritative.** Operator could have toggled the setting between the most recent Release and the current dispatch.\n- **Existing JSON contract.** Anything in \\`report.diagnostics\\` is a hard failure that the workflow's readiness step fails on. Warnings live alongside via the new \\`ReadinessWarning\\` type so consumers of the existing contract are not silently upgraded into a hard failure.\n\nThe warning surfaces as a \\`::warning::\\` GitHub Actions annotation inline with the readiness step output. Operators see it; the dispatch continues.\n\n## Changes\n\n### Library\n\n- \\`scripts/lib/release-readiness.ts\\`\n  - \\`RELEASE_READINESS_WARNING_CODES.ImmutableRepo\\` constant.\n  - \\`GitHubInterface { latestReleaseImmutable(): boolean | null }\\` (null = no releases yet OR API error — fail-quiet).\n  - \\`ReadinessWarning\\` type (separate from \\`Diagnostic\\`).\n  - \\`checkRepoImmutableSetting(github): ReadinessWarning[]\\` — returns one warning when latest Release immutable, none otherwise.\n\n### CLI\n\n- \\`scripts/check-release-readiness.ts\\`\n  - \\`realGitHub()\\` wires \\`gh api repos/{owner}/{repo}/releases?per_page=1 --jq '.[0].immutable'\\`.\n  - Emits \\`::warning::CODE: message\\` to stderr when probe returns true.\n  - Skipped under \\`--json\\` so the JSON output contract stays clean.\n\n### Tests\n\n- 3 new test cases in \\`tests/scripts/release-readiness.test.ts\\` — immutable=true emits warning, immutable=false silent, null silent (fail-quiet).\n\n### Docs\n\n- \\`docs/release-operator-guide.md\\` §10 gains a \"Layer 1 warnings\" sub-table documenting the code and severity.\n- Regenerated typedoc for the new exports.\n\n## Test plan\n\n- [x] \\`npm run test:scripts\\` — 3 new tests pass.\n- [x] \\`npm run verify\\` green locally (26.2s).\n- [ ] Next dispatch will exercise the probe against the live repo. Expected behaviour: immutable setting is currently OFF (cleared during the v0.5.1 recovery), so no warning fires. If someone flips it back on, the next dispatch warns inline.\n\n## What this does NOT do\n\n- Does not block dispatch. Intentional — see \"Why warning, not error\".\n- Does not detect the setting itself if no Release exists yet. Cannot — \\`/repos/{owner}/{repo}\\` does not expose it. Closes when GitHub adds the setting to the API surface; until then this is the best signal.\n\nRefs #233 prevention E (closes the prevention punch list) · ADR-0020 · SPEC-V05-005.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/242/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/242/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  }
]
```

## Reviews

### Review 4215485161

- Author: chatgpt-codex-connector[bot]
- State: COMMENTED
- Commit: 29a02a9975780c41613d0af0aa6c7c2c8fa95405
- Submitted: 2026-05-02T20:35:16Z
- URL: https://github.com/Luis85/agentic-workflow/pull/242#pullrequestreview-4215485161


### 💡 Codex Review

Here are some automated review suggestions for this pull request.

**Reviewed commit:** `29a02a9975`
    

<details> <summary>ℹ️ About Codex in GitHub</summary>
<br/>

[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you
- Open a pull request for review
- Mark a draft as ready
- Comment "@codex review".

If Codex has suggestions, it will comment; otherwise it will react with 👍.




Codex can also answer questions or update the PR. Try commenting "@codex address that feedback".
            
</details>

### Review 4215490862

- Author: chatgpt-codex-connector[bot]
- State: COMMENTED
- Commit: 7b1f996e6d4e47d98e5f7d81380b6f1290c8bf96
- Submitted: 2026-05-02T20:40:32Z
- URL: https://github.com/Luis85/agentic-workflow/pull/242#pullrequestreview-4215490862


### 💡 Codex Review

Here are some automated review suggestions for this pull request.

**Reviewed commit:** `7b1f996e6d`
    

<details> <summary>ℹ️ About Codex in GitHub</summary>
<br/>

[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you
- Open a pull request for review
- Mark a draft as ready
- Comment "@codex review".

If Codex has suggestions, it will comment; otherwise it will react with 👍.




Codex can also answer questions or update the PR. Try commenting "@codex address that feedback".
            
</details>

### Review 4215494048

- Author: chatgpt-codex-connector[bot]
- State: COMMENTED
- Commit: fe181d9f93325d45355612391b8dacde130633c3
- Submitted: 2026-05-02T20:44:27Z
- URL: https://github.com/Luis85/agentic-workflow/pull/242#pullrequestreview-4215494048


### 💡 Codex Review

Here are some automated review suggestions for this pull request.

**Reviewed commit:** `fe181d9f93`
    

<details> <summary>ℹ️ About Codex in GitHub</summary>
<br/>

[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you
- Open a pull request for review
- Mark a draft as ready
- Comment "@codex review".

If Codex has suggestions, it will comment; otherwise it will react with 👍.




Codex can also answer questions or update the PR. Try commenting "@codex address that feedback".
            
</details>

### Review 4215497453

- Author: chatgpt-codex-connector[bot]
- State: COMMENTED
- Commit: fe181d9f93325d45355612391b8dacde130633c3
- Submitted: 2026-05-02T20:48:12Z
- URL: https://github.com/Luis85/agentic-workflow/pull/242#pullrequestreview-4215497453


### 💡 Codex Review

Here are some automated review suggestions for this pull request.

**Reviewed commit:** `fe181d9f93`
    

<details> <summary>ℹ️ About Codex in GitHub</summary>
<br/>

[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you
- Open a pull request for review
- Mark a draft as ready
- Comment "@codex review".

If Codex has suggestions, it will comment; otherwise it will react with 👍.




Codex can also answer questions or update the PR. Try commenting "@codex address that feedback".
            
</details>

### Review 4215514850

- Author: chatgpt-codex-connector[bot]
- State: COMMENTED
- Commit: cf3166ef3a0fde7b5f3eb3a4f3f3e53fb965442a
- Submitted: 2026-05-02T21:08:53Z
- URL: https://github.com/Luis85/agentic-workflow/pull/242#pullrequestreview-4215514850


### 💡 Codex Review

Here are some automated review suggestions for this pull request.

**Reviewed commit:** `cf3166ef3a`
    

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

### Review Comment 3177188788

- Author: chatgpt-codex-connector[bot]
- Path: scripts/check-release-readiness.ts
- Line: 143
- Commit: 29a02a9975780c41613d0af0aa6c7c2c8fa95405
- Created: 2026-05-02T20:35:16Z
- Updated: 2026-05-02T20:35:16Z
- URL: https://github.com/Luis85/agentic-workflow/pull/242#discussion_r3177188788

```diff
@@ -128,6 +130,23 @@ const report = checkReleaseReadiness({
   qualitySignals,
 });
 
+// Prevention E from #233 — emit a non-blocking warning when the most
+// recent Release is immutable (heuristic: Repo Setting "Immutable
+// releases" is on). Surface as a GitHub Actions `::warning::` annotation
+// so dispatch operators see it inline; also write to stderr for local
+// CLI invocations. The probe never adds to `report.diagnostics` so it
+// cannot fail the gate (the v0.5.0 incident showed the setting is not
+// always operator-controlled — failing closed could block legitimate
+// dispatches). The probe is skipped under `--json` to keep the JSON
+// contract clean for downstream consumers; `--json` callers can run
+// the API call themselves if they want the signal.
+if (!process.argv.includes("--json")) {
```

**<sub><sub>![P1 Badge](https://img.shields.io/badge/P1-orange?style=flat)</sub></sub>  Run immutable-release probe even in JSON mode**

This guard disables the new immutable-release probe whenever `--json` is passed, but the release pipeline invokes this script as `npm run check:release-readiness -- --json` in `.github/workflows/release.yml` (step “Readiness — Layer 1”, line 107). In the production dispatch path, that means `checkRepoImmutableSetting` never runs and no `RELEASE_READINESS_IMMUTABLE_REPO` warning is emitted, so the prevention added by this commit is effectively bypassed for real releases.

Useful? React with 👍 / 👎.

### Review Comment 3177195597

- Author: chatgpt-codex-connector[bot]
- Path: scripts/check-release-readiness.ts
- Line: 225
- Commit: 7b1f996e6d4e47d98e5f7d81380b6f1290c8bf96
- Created: 2026-05-02T20:40:32Z
- Updated: 2026-05-02T20:40:32Z
- URL: https://github.com/Luis85/agentic-workflow/pull/242#discussion_r3177195597

```diff
@@ -182,6 +203,47 @@ function realGit(): GitInterface {
   };
 }
 
+function realGitHub(): GitHubInterface {
+  return {
+    latestReleaseImmutable(): boolean | null {
+      // `gh api repos/{owner}/{repo}/releases?per_page=1` returns an array
+      // of the most recent Releases (newest first). The `immutable` flag
+      // on entry [0] is the heuristic for whether the repo's Immutable
+      // Releases setting is on — see `checkRepoImmutableSetting` for why
+      // the heuristic is necessary. Empty array (no releases yet) and any
+      // gh / API error fail quiet to `null` — the warning is informational,
+      // not a gate, so a missing signal must not block dispatch.
+      //
+      // GITHUB_REPOSITORY is set on every workflow run; locally, gh's
+      // default repo (configured via `gh repo set-default` or the current
+      // git remote) is used implicitly.
+      try {
+        const out = execFileSync(
+          "gh",
+          [
+            "api",
+            "repos/{owner}/{repo}/releases?per_page=1",
```

**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Use latest published release endpoint for immutable probe**

`repos/{owner}/{repo}/releases?per_page=1` does not guarantee a published release: GitHub’s List releases API includes draft entries for callers with push access, and this workflow runs with write permissions. If a draft (or other non-final release) is most recent, `.[0].immutable` can be `false` even when the latest published release is immutable, so the new warning is silently skipped in exactly the scenario this probe is meant to catch. Use `repos/{owner}/{repo}/releases/latest` or explicitly filter out drafts before reading `immutable`.

Useful? React with 👍 / 👎.

### Review Comment 3177199894

- Author: chatgpt-codex-connector[bot]
- Path: scripts/check-release-readiness.ts
- Line: 227
- Commit: fe181d9f93325d45355612391b8dacde130633c3
- Created: 2026-05-02T20:44:27Z
- Updated: 2026-05-02T20:44:27Z
- URL: https://github.com/Luis85/agentic-workflow/pull/242#discussion_r3177199894

```diff
@@ -182,6 +203,49 @@ function realGit(): GitInterface {
   };
 }
 
+function realGitHub(): GitHubInterface {
+  return {
+    immutableReleasesEnabled(): boolean | null {
+      // `gh api repos/{owner}/{repo}/immutable-releases` returns
+      // `{enabled: bool, enforced_by_owner: bool}`. The setting is on if
+      // either flag is true (org-level enforcement counts even when the
+      // repo's own toggle is off).
+      //
+      // Endpoint not found (older GitHub instances), API access denied
+      // (token lacks scope), or any network error fail quiet to `null` —
+      // the warning is informational, not a gate, so a missing signal
+      // must not block dispatch.
+      //
+      // GITHUB_REPOSITORY is set on every workflow run; locally, gh's
+      // default repo (configured via `gh repo set-default` or the current
+      // git remote) is used implicitly.
+      try {
+        const out = execFileSync(
+          "gh",
+          [
+            "api",
+            "repos/{owner}/{repo}/immutable-releases",
```

**<sub><sub>![P1 Badge](https://img.shields.io/badge/P1-orange?style=flat)</sub></sub>  Provide GH_TOKEN before invoking `gh api` probe**

This probe calls `gh api` without passing any token, but the release workflow step that runs this script (`.github/workflows/release.yml`, "Readiness — Layer 1", lines 101-107) also does not set `GH_TOKEN`. GitHub’s "Using GitHub CLI in workflows" docs state each step using `gh` must set `GH_TOKEN`; without it, `gh api` fails and this function returns `null` from the catch block, so the immutable-release warning is silently skipped in the actual dispatch path the check is meant to protect.

Useful? React with 👍 / 👎.

### Review Comment 3177203938

- Author: chatgpt-codex-connector[bot]
- Path: scripts/check-release-readiness.ts
- Line: 243
- Commit: fe181d9f93325d45355612391b8dacde130633c3
- Created: 2026-05-02T20:48:13Z
- Updated: 2026-05-02T20:48:13Z
- URL: https://github.com/Luis85/agentic-workflow/pull/242#discussion_r3177203938

```diff
@@ -182,6 +203,49 @@ function realGit(): GitInterface {
   };
 }
 
+function realGitHub(): GitHubInterface {
+  return {
+    immutableReleasesEnabled(): boolean | null {
+      // `gh api repos/{owner}/{repo}/immutable-releases` returns
+      // `{enabled: bool, enforced_by_owner: bool}`. The setting is on if
+      // either flag is true (org-level enforcement counts even when the
+      // repo's own toggle is off).
+      //
+      // Endpoint not found (older GitHub instances), API access denied
+      // (token lacks scope), or any network error fail quiet to `null` —
+      // the warning is informational, not a gate, so a missing signal
+      // must not block dispatch.
+      //
+      // GITHUB_REPOSITORY is set on every workflow run; locally, gh's
+      // default repo (configured via `gh repo set-default` or the current
+      // git remote) is used implicitly.
+      try {
+        const out = execFileSync(
+          "gh",
+          [
+            "api",
+            "repos/{owner}/{repo}/immutable-releases",
+            "--jq",
+            ".enabled or (.enforced_by_owner // false)",
+          ],
+          {
+            cwd: repoRoot,
+            encoding: "utf8",
+            windowsHide: true,
+            stdio: ["ignore", "pipe", "ignore"],
+          },
+        );
+        const trimmed = out.trim();
+        if (trimmed === "true") return true;
+        if (trimmed === "false") return false;
+        return null;
+      } catch {
+        return null;
```

**<sub><sub>![P1 Badge](https://img.shields.io/badge/P1-orange?style=flat)</sub></sub>  Surface unauthorized immutable-release probes**

Do not treat every `gh api` failure as a quiet `null` here: in this repo’s release workflow, `GH_TOKEN` is `secrets.GITHUB_TOKEN` with only `contents`/`packages` permissions, while `GET /repos/{owner}/{repo}/immutable-releases` requires admin-level repository access. In that common dispatch path, the probe will fail and this catch suppresses it, so the new prevention warning never appears even when immutable releases are enabled, leaving operators with a false sense that the check is active.

Useful? React with 👍 / 👎.

### Review Comment 3177224772

- Author: chatgpt-codex-connector[bot]
- Path: scripts/check-release-readiness.ts
- Line: 255
- Commit: cf3166ef3a0fde7b5f3eb3a4f3f3e53fb965442a
- Created: 2026-05-02T21:08:53Z
- Updated: 2026-05-02T21:08:53Z
- URL: https://github.com/Luis85/agentic-workflow/pull/242#discussion_r3177224772

```diff
@@ -182,6 +203,67 @@ function realGit(): GitInterface {
   };
 }
 
+function realGitHub(): GitHubInterface {
+  return {
+    immutableReleasesEnabled(): boolean | null {
+      // `gh api repos/{owner}/{repo}/immutable-releases` returns
+      // `{enabled: bool, enforced_by_owner: bool}`. The setting is on if
+      // either flag is true (org-level enforcement counts even when the
+      // repo's own toggle is off).
+      //
+      // Failure handling distinguishes three cases (Codex P1 round 3 on
+      // PR #242 — the bare `catch { return null }` would silently
+      // swallow auth / permission errors and the warning would never
+      // fire in production):
+      //
+      //   - Endpoint missing (404 — older GitHub instance) → `null`,
+      //     fail quiet. The warning was never going to be authoritative
+      //     on a host without the endpoint.
+      //   - Auth / permission failure (401, 403) → return `true`. The
+      //     setting MIGHT be on; we cannot tell. Surface the warning
+      //     instead of staying silent so the operator does not get a
+      //     false sense the probe ran cleanly.
+      //   - Anything else (network blip, parse error) → `null`, fail
+      //     quiet. Transient errors should not pollute the warning.
+      //
+      // GITHUB_REPOSITORY is set on every workflow run; locally, gh's
+      // default repo (configured via `gh repo set-default` or the current
+      // git remote) is used implicitly.
+      let out: string;
+      try {
+        out = execFileSync(
+          "gh",
+          [
+            "api",
+            "repos/{owner}/{repo}/immutable-releases",
+            "--jq",
+            ".enabled or (.enforced_by_owner // false)",
+          ],
+          {
+            cwd: repoRoot,
+            encoding: "utf8",
+            windowsHide: true,
+            stdio: ["ignore", "pipe", "pipe"],
+          },
+        );
+      } catch (err) {
+        const stderr = String((err as { stderr?: Buffer | string }).stderr ?? "");
+        // 401 / 403 mean the probe could not verify the setting — the
+        // safe default is "warn anyway" so operators do not act on a
+        // silent skip.
+        if (/HTTP 401|HTTP 403|Bad credentials|Resource not accessible/i.test(stderr)) {
+          return true;
```

**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Do not coerce 403 probe failures to immutable enabled**

Returning `true` on `HTTP 401/403` makes the immutable-releases warning fire even when the setting is actually off, because this workflow only grants `contents`/`packages` permissions (`.github/workflows/release.yml`) and the immutable-releases endpoint requires repository administration read access. In that common dispatch context, `gh api repos/{owner}/{repo}/immutable-releases` will return `Resource not accessible by integration`, so this branch produces a persistent false positive and trains operators to ignore the warning signal.

Useful? React with 👍 / 👎.

## Raw API Payload

<details>
<summary>JSON snapshot</summary>

```json
{
  "type": "pull_request",
  "item": {
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/242",
    "id": 3618621099,
    "node_id": "PR_kwDOSNUxQM7Xr8ar",
    "html_url": "https://github.com/Luis85/agentic-workflow/pull/242",
    "diff_url": "https://github.com/Luis85/agentic-workflow/pull/242.diff",
    "patch_url": "https://github.com/Luis85/agentic-workflow/pull/242.patch",
    "issue_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/242",
    "number": 242,
    "state": "closed",
    "locked": false,
    "title": "feat(release): add Layer-1 immutable-Releases probe (#233)",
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
    "body": "## Summary\n\nPrevention **E** from #233 punch list — closes the punch list (A, B, C, D, F all merged today).\n\nEmits a non-blocking warning when the most recent Release on the repository was auto-flagged immutable. That's the heuristic that Repo Setting \"Immutable releases\" is on. The setting itself is UI-only beta and the \\`/repos/{owner}/{repo}\\` API does not expose it, so a probe against the latest Release is the best signal available before a dispatch.\n\n## Why warning, not error\n\n- **Setting can be org-controlled.** The v0.5.0 incident showed the setting is not always operator-controlled — org-level defaults can propagate and the operator may not have permission to flip it on the repo. Failing closed here could block legitimate dispatches.\n- **Heuristic, not authoritative.** Operator could have toggled the setting between the most recent Release and the current dispatch.\n- **Existing JSON contract.** Anything in \\`report.diagnostics\\` is a hard failure that the workflow's readiness step fails on. Warnings live alongside via the new \\`ReadinessWarning\\` type so consumers of the existing contract are not silently upgraded into a hard failure.\n\nThe warning surfaces as a \\`::warning::\\` GitHub Actions annotation inline with the readiness step output. Operators see it; the dispatch continues.\n\n## Changes\n\n### Library\n\n- \\`scripts/lib/release-readiness.ts\\`\n  - \\`RELEASE_READINESS_WARNING_CODES.ImmutableRepo\\` constant.\n  - \\`GitHubInterface { latestReleaseImmutable(): boolean | null }\\` (null = no releases yet OR API error — fail-quiet).\n  - \\`ReadinessWarning\\` type (separate from \\`Diagnostic\\`).\n  - \\`checkRepoImmutableSetting(github): ReadinessWarning[]\\` — returns one warning when latest Release immutable, none otherwise.\n\n### CLI\n\n- \\`scripts/check-release-readiness.ts\\`\n  - \\`realGitHub()\\` wires \\`gh api repos/{owner}/{repo}/releases?per_page=1 --jq '.[0].immutable'\\`.\n  - Emits \\`::warning::CODE: message\\` to stderr when probe returns true.\n  - Skipped under \\`--json\\` so the JSON output contract stays clean.\n\n### Tests\n\n- 3 new test cases in \\`tests/scripts/release-readiness.test.ts\\` — immutable=true emits warning, immutable=false silent, null silent (fail-quiet).\n\n### Docs\n\n- \\`docs/release-operator-guide.md\\` §10 gains a \"Layer 1 warnings\" sub-table documenting the code and severity.\n- Regenerated typedoc for the new exports.\n\n## Test plan\n\n- [x] \\`npm run test:scripts\\` — 3 new tests pass.\n- [x] \\`npm run verify\\` green locally (26.2s).\n- [ ] Next dispatch will exercise the probe against the live repo. Expected behaviour: immutable setting is currently OFF (cleared during the v0.5.1 recovery), so no warning fires. If someone flips it back on, the next dispatch warns inline.\n\n## What this does NOT do\n\n- Does not block dispatch. Intentional — see \"Why warning, not error\".\n- Does not detect the setting itself if no Release exists yet. Cannot — \\`/repos/{owner}/{repo}\\` does not expose it. Closes when GitHub adds the setting to the API surface; until then this is the best signal.\n\nRefs #233 prevention E (closes the prevention punch list) · ADR-0020 · SPEC-V05-005.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
    "created_at": "2026-05-02T20:33:28Z",
    "updated_at": "2026-05-02T21:26:46Z",
    "closed_at": "2026-05-02T21:26:44Z",
    "merged_at": "2026-05-02T21:26:44Z",
    "merge_commit_sha": "9fa09c73dfa288e8c2cffacea0f0ef9af0d19872",
    "assignees": [],
    "requested_reviewers": [],
    "requested_teams": [],
    "labels": [],
    "milestone": null,
    "draft": false,
    "commits_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/242/commits",
    "review_comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/242/comments",
    "review_comment_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments{/number}",
    "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/242/comments",
    "statuses_url": "https://api.github.com/repos/Luis85/agentic-workflow/statuses/7d71393fc3009f39607eea8beef152d6e4cc7cbf",
    "head": {
      "label": "Luis85:feat/release-readiness-immutable-probe",
      "ref": "feat/release-readiness-immutable-probe",
      "sha": "7d71393fc3009f39607eea8beef152d6e4cc7cbf",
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
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/242"
      },
      "html": {
        "href": "https://github.com/Luis85/agentic-workflow/pull/242"
      },
      "issue": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/issues/242"
      },
      "comments": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/issues/242/comments"
      },
      "review_comments": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/242/comments"
      },
      "review_comment": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments{/number}"
      },
      "commits": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/242/commits"
      },
      "statuses": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/statuses/7d71393fc3009f39607eea8beef152d6e4cc7cbf"
      }
    },
    "author_association": "OWNER",
    "auto_merge": null,
    "assignee": null,
    "active_lock_reason": null,
    "commits": 5,
    "changed_files": 11,
    "additions": 395,
    "deletions": 0
  },
  "comments": [
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/comments/4364673849",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/242#issuecomment-4364673849",
      "issue_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/242",
      "id": 4364673849,
      "node_id": "IC_kwDOSNUxQM8AAAABBCejOQ",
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
      "created_at": "2026-05-02T20:37:26Z",
      "updated_at": "2026-05-02T20:37:26Z",
      "body": "@codex review",
      "author_association": "OWNER",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/comments/4364673849/reactions",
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
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/comments/4364684995",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/242#issuecomment-4364684995",
      "issue_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/242",
      "id": 4364684995,
      "node_id": "IC_kwDOSNUxQM8AAAABBCfOww",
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
      "created_at": "2026-05-02T20:44:22Z",
      "updated_at": "2026-05-02T20:44:22Z",
      "body": "@codex review",
      "author_association": "OWNER",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/comments/4364684995/reactions",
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
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/comments/4364720328",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/242#issuecomment-4364720328",
      "issue_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/242",
      "id": 4364720328,
      "node_id": "IC_kwDOSNUxQM8AAAABBChYyA",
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
      "created_at": "2026-05-02T21:05:35Z",
      "updated_at": "2026-05-02T21:05:35Z",
      "body": "@codex review",
      "author_association": "OWNER",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/comments/4364720328/reactions",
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
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/comments/4364742379",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/242#issuecomment-4364742379",
      "issue_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/242",
      "id": 4364742379,
      "node_id": "IC_kwDOSNUxQM8AAAABBCiu6w",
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
      "created_at": "2026-05-02T21:18:35Z",
      "updated_at": "2026-05-02T21:18:35Z",
      "body": "Round-4 fix pushed (7d71393).\n\n**Codex P2** — coercing 401/403 → true addressed by replacing `boolean | null` with a four-state `ImmutableSettingProbe` (`enabled` | `disabled` | `denied` | `unknown`) and emitting a distinct `RELEASE_READINESS_IMMUTABLE_PROBE_DENIED` warning when the probe could not verify. Operators now see:\n\n| State | Warning |\n|---|---|\n| confirmed on | `RELEASE_READINESS_IMMUTABLE_REPO` |\n| confirmed off | none |\n| denied (401/403) | `RELEASE_READINESS_IMMUTABLE_PROBE_DENIED` (\"could not verify; check manually\") |\n| unknown (404/network) | none |\n\nThe persistent false positive against repos where the workflow token cannot read `/repos/{owner}/{repo}/immutable-releases` is gone — operators get a different signal for \"setting is on\" versus \"probe lacked access\".\n\nAlso: docs §10 row added, test fixture covers all 4 states, typedoc surface regenerated. Ready for re-review.",
      "author_association": "OWNER",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/comments/4364742379/reactions",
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
      "id": 25098914720,
      "node_id": "REFE_lADOSNUxQM8AAAABBHg6Xs8AAAAF2AMLoA",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25098914720",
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
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/242",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/242/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/242/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/242/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/242",
        "id": 4369955422,
        "node_id": "PR_kwDOSNUxQM7Xr8ar",
        "number": 242,
        "title": "feat(release): add Layer-1 immutable-Releases probe (#233)",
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
        "comments": 4,
        "created_at": "2026-05-02T20:33:28Z",
        "updated_at": "2026-05-02T21:26:46Z",
        "closed_at": "2026-05-02T21:26:44Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/242",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/242",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/242.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/242.patch",
          "merged_at": "2026-05-02T21:26:44Z"
        },
        "body": "## Summary\n\nPrevention **E** from #233 punch list — closes the punch list (A, B, C, D, F all merged today).\n\nEmits a non-blocking warning when the most recent Release on the repository was auto-flagged immutable. That's the heuristic that Repo Setting \"Immutable releases\" is on. The setting itself is UI-only beta and the \\`/repos/{owner}/{repo}\\` API does not expose it, so a probe against the latest Release is the best signal available before a dispatch.\n\n## Why warning, not error\n\n- **Setting can be org-controlled.** The v0.5.0 incident showed the setting is not always operator-controlled — org-level defaults can propagate and the operator may not have permission to flip it on the repo. Failing closed here could block legitimate dispatches.\n- **Heuristic, not authoritative.** Operator could have toggled the setting between the most recent Release and the current dispatch.\n- **Existing JSON contract.** Anything in \\`report.diagnostics\\` is a hard failure that the workflow's readiness step fails on. Warnings live alongside via the new \\`ReadinessWarning\\` type so consumers of the existing contract are not silently upgraded into a hard failure.\n\nThe warning surfaces as a \\`::warning::\\` GitHub Actions annotation inline with the readiness step output. Operators see it; the dispatch continues.\n\n## Changes\n\n### Library\n\n- \\`scripts/lib/release-readiness.ts\\`\n  - \\`RELEASE_READINESS_WARNING_CODES.ImmutableRepo\\` constant.\n  - \\`GitHubInterface { latestReleaseImmutable(): boolean | null }\\` (null = no releases yet OR API error — fail-quiet).\n  - \\`ReadinessWarning\\` type (separate from \\`Diagnostic\\`).\n  - \\`checkRepoImmutableSetting(github): ReadinessWarning[]\\` — returns one warning when latest Release immutable, none otherwise.\n\n### CLI\n\n- \\`scripts/check-release-readiness.ts\\`\n  - \\`realGitHub()\\` wires \\`gh api repos/{owner}/{repo}/releases?per_page=1 --jq '.[0].immutable'\\`.\n  - Emits \\`::warning::CODE: message\\` to stderr when probe returns true.\n  - Skipped under \\`--json\\` so the JSON output contract stays clean.\n\n### Tests\n\n- 3 new test cases in \\`tests/scripts/release-readiness.test.ts\\` — immutable=true emits warning, immutable=false silent, null silent (fail-quiet).\n\n### Docs\n\n- \\`docs/release-operator-guide.md\\` §10 gains a \"Layer 1 warnings\" sub-table documenting the code and severity.\n- Regenerated typedoc for the new exports.\n\n## Test plan\n\n- [x] \\`npm run test:scripts\\` — 3 new tests pass.\n- [x] \\`npm run verify\\` green locally (26.2s).\n- [ ] Next dispatch will exercise the probe against the live repo. Expected behaviour: immutable setting is currently OFF (cleared during the v0.5.1 recovery), so no warning fires. If someone flips it back on, the next dispatch warns inline.\n\n## What this does NOT do\n\n- Does not block dispatch. Intentional — see \"Why warning, not error\".\n- Does not detect the setting itself if no Release exists yet. Cannot — \\`/repos/{owner}/{repo}\\` does not expose it. Closes when GitHub adds the setting to the API surface; until then this is the best signal.\n\nRefs #233 prevention E (closes the prevention punch list) · ADR-0020 · SPEC-V05-005.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/242/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/242/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25098891599,
      "node_id": "HRDE_lADOSNUxQM8AAAABBHg6Xs8AAAAF2AKxTw",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25098891599",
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
      "created_at": "2026-05-02T21:26:46Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/242",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/242/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/242/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/242/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/242",
        "id": 4369955422,
        "node_id": "PR_kwDOSNUxQM7Xr8ar",
        "number": 242,
        "title": "feat(release): add Layer-1 immutable-Releases probe (#233)",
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
        "comments": 4,
        "created_at": "2026-05-02T20:33:28Z",
        "updated_at": "2026-05-02T21:26:46Z",
        "closed_at": "2026-05-02T21:26:44Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/242",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/242",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/242.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/242.patch",
          "merged_at": "2026-05-02T21:26:44Z"
        },
        "body": "## Summary\n\nPrevention **E** from #233 punch list — closes the punch list (A, B, C, D, F all merged today).\n\nEmits a non-blocking warning when the most recent Release on the repository was auto-flagged immutable. That's the heuristic that Repo Setting \"Immutable releases\" is on. The setting itself is UI-only beta and the \\`/repos/{owner}/{repo}\\` API does not expose it, so a probe against the latest Release is the best signal available before a dispatch.\n\n## Why warning, not error\n\n- **Setting can be org-controlled.** The v0.5.0 incident showed the setting is not always operator-controlled — org-level defaults can propagate and the operator may not have permission to flip it on the repo. Failing closed here could block legitimate dispatches.\n- **Heuristic, not authoritative.** Operator could have toggled the setting between the most recent Release and the current dispatch.\n- **Existing JSON contract.** Anything in \\`report.diagnostics\\` is a hard failure that the workflow's readiness step fails on. Warnings live alongside via the new \\`ReadinessWarning\\` type so consumers of the existing contract are not silently upgraded into a hard failure.\n\nThe warning surfaces as a \\`::warning::\\` GitHub Actions annotation inline with the readiness step output. Operators see it; the dispatch continues.\n\n## Changes\n\n### Library\n\n- \\`scripts/lib/release-readiness.ts\\`\n  - \\`RELEASE_READINESS_WARNING_CODES.ImmutableRepo\\` constant.\n  - \\`GitHubInterface { latestReleaseImmutable(): boolean | null }\\` (null = no releases yet OR API error — fail-quiet).\n  - \\`ReadinessWarning\\` type (separate from \\`Diagnostic\\`).\n  - \\`checkRepoImmutableSetting(github): ReadinessWarning[]\\` — returns one warning when latest Release immutable, none otherwise.\n\n### CLI\n\n- \\`scripts/check-release-readiness.ts\\`\n  - \\`realGitHub()\\` wires \\`gh api repos/{owner}/{repo}/releases?per_page=1 --jq '.[0].immutable'\\`.\n  - Emits \\`::warning::CODE: message\\` to stderr when probe returns true.\n  - Skipped under \\`--json\\` so the JSON output contract stays clean.\n\n### Tests\n\n- 3 new test cases in \\`tests/scripts/release-readiness.test.ts\\` — immutable=true emits warning, immutable=false silent, null silent (fail-quiet).\n\n### Docs\n\n- \\`docs/release-operator-guide.md\\` §10 gains a \"Layer 1 warnings\" sub-table documenting the code and severity.\n- Regenerated typedoc for the new exports.\n\n## Test plan\n\n- [x] \\`npm run test:scripts\\` — 3 new tests pass.\n- [x] \\`npm run verify\\` green locally (26.2s).\n- [ ] Next dispatch will exercise the probe against the live repo. Expected behaviour: immutable setting is currently OFF (cleared during the v0.5.1 recovery), so no warning fires. If someone flips it back on, the next dispatch warns inline.\n\n## What this does NOT do\n\n- Does not block dispatch. Intentional — see \"Why warning, not error\".\n- Does not detect the setting itself if no Release exists yet. Cannot — \\`/repos/{owner}/{repo}\\` does not expose it. Closes when GitHub adds the setting to the API surface; until then this is the best signal.\n\nRefs #233 prevention E (closes the prevention punch list) · ADR-0020 · SPEC-V05-005.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/242/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/242/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25098891400,
      "node_id": "CE_lADOSNUxQM8AAAABBHg6Xs8AAAAF2AKwiA",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25098891400",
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
      "created_at": "2026-05-02T21:26:44Z",
      "state_reason": null,
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/242",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/242/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/242/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/242/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/242",
        "id": 4369955422,
        "node_id": "PR_kwDOSNUxQM7Xr8ar",
        "number": 242,
        "title": "feat(release): add Layer-1 immutable-Releases probe (#233)",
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
        "comments": 4,
        "created_at": "2026-05-02T20:33:28Z",
        "updated_at": "2026-05-02T21:26:46Z",
        "closed_at": "2026-05-02T21:26:44Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/242",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/242",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/242.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/242.patch",
          "merged_at": "2026-05-02T21:26:44Z"
        },
        "body": "## Summary\n\nPrevention **E** from #233 punch list — closes the punch list (A, B, C, D, F all merged today).\n\nEmits a non-blocking warning when the most recent Release on the repository was auto-flagged immutable. That's the heuristic that Repo Setting \"Immutable releases\" is on. The setting itself is UI-only beta and the \\`/repos/{owner}/{repo}\\` API does not expose it, so a probe against the latest Release is the best signal available before a dispatch.\n\n## Why warning, not error\n\n- **Setting can be org-controlled.** The v0.5.0 incident showed the setting is not always operator-controlled — org-level defaults can propagate and the operator may not have permission to flip it on the repo. Failing closed here could block legitimate dispatches.\n- **Heuristic, not authoritative.** Operator could have toggled the setting between the most recent Release and the current dispatch.\n- **Existing JSON contract.** Anything in \\`report.diagnostics\\` is a hard failure that the workflow's readiness step fails on. Warnings live alongside via the new \\`ReadinessWarning\\` type so consumers of the existing contract are not silently upgraded into a hard failure.\n\nThe warning surfaces as a \\`::warning::\\` GitHub Actions annotation inline with the readiness step output. Operators see it; the dispatch continues.\n\n## Changes\n\n### Library\n\n- \\`scripts/lib/release-readiness.ts\\`\n  - \\`RELEASE_READINESS_WARNING_CODES.ImmutableRepo\\` constant.\n  - \\`GitHubInterface { latestReleaseImmutable(): boolean | null }\\` (null = no releases yet OR API error — fail-quiet).\n  - \\`ReadinessWarning\\` type (separate from \\`Diagnostic\\`).\n  - \\`checkRepoImmutableSetting(github): ReadinessWarning[]\\` — returns one warning when latest Release immutable, none otherwise.\n\n### CLI\n\n- \\`scripts/check-release-readiness.ts\\`\n  - \\`realGitHub()\\` wires \\`gh api repos/{owner}/{repo}/releases?per_page=1 --jq '.[0].immutable'\\`.\n  - Emits \\`::warning::CODE: message\\` to stderr when probe returns true.\n  - Skipped under \\`--json\\` so the JSON output contract stays clean.\n\n### Tests\n\n- 3 new test cases in \\`tests/scripts/release-readiness.test.ts\\` — immutable=true emits warning, immutable=false silent, null silent (fail-quiet).\n\n### Docs\n\n- \\`docs/release-operator-guide.md\\` §10 gains a \"Layer 1 warnings\" sub-table documenting the code and severity.\n- Regenerated typedoc for the new exports.\n\n## Test plan\n\n- [x] \\`npm run test:scripts\\` — 3 new tests pass.\n- [x] \\`npm run verify\\` green locally (26.2s).\n- [ ] Next dispatch will exercise the probe against the live repo. Expected behaviour: immutable setting is currently OFF (cleared during the v0.5.1 recovery), so no warning fires. If someone flips it back on, the next dispatch warns inline.\n\n## What this does NOT do\n\n- Does not block dispatch. Intentional — see \"Why warning, not error\".\n- Does not detect the setting itself if no Release exists yet. Cannot — \\`/repos/{owner}/{repo}\\` does not expose it. Closes when GitHub adds the setting to the API surface; until then this is the best signal.\n\nRefs #233 prevention E (closes the prevention punch list) · ADR-0020 · SPEC-V05-005.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/242/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/242/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25098891390,
      "node_id": "ME_lADOSNUxQM8AAAABBHg6Xs8AAAAF2AKwfg",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25098891390",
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
      "commit_id": "9fa09c73dfa288e8c2cffacea0f0ef9af0d19872",
      "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/9fa09c73dfa288e8c2cffacea0f0ef9af0d19872",
      "created_at": "2026-05-02T21:26:44Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/242",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/242/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/242/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/242/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/242",
        "id": 4369955422,
        "node_id": "PR_kwDOSNUxQM7Xr8ar",
        "number": 242,
        "title": "feat(release): add Layer-1 immutable-Releases probe (#233)",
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
        "comments": 4,
        "created_at": "2026-05-02T20:33:28Z",
        "updated_at": "2026-05-02T21:26:46Z",
        "closed_at": "2026-05-02T21:26:44Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/242",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/242",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/242.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/242.patch",
          "merged_at": "2026-05-02T21:26:44Z"
        },
        "body": "## Summary\n\nPrevention **E** from #233 punch list — closes the punch list (A, B, C, D, F all merged today).\n\nEmits a non-blocking warning when the most recent Release on the repository was auto-flagged immutable. That's the heuristic that Repo Setting \"Immutable releases\" is on. The setting itself is UI-only beta and the \\`/repos/{owner}/{repo}\\` API does not expose it, so a probe against the latest Release is the best signal available before a dispatch.\n\n## Why warning, not error\n\n- **Setting can be org-controlled.** The v0.5.0 incident showed the setting is not always operator-controlled — org-level defaults can propagate and the operator may not have permission to flip it on the repo. Failing closed here could block legitimate dispatches.\n- **Heuristic, not authoritative.** Operator could have toggled the setting between the most recent Release and the current dispatch.\n- **Existing JSON contract.** Anything in \\`report.diagnostics\\` is a hard failure that the workflow's readiness step fails on. Warnings live alongside via the new \\`ReadinessWarning\\` type so consumers of the existing contract are not silently upgraded into a hard failure.\n\nThe warning surfaces as a \\`::warning::\\` GitHub Actions annotation inline with the readiness step output. Operators see it; the dispatch continues.\n\n## Changes\n\n### Library\n\n- \\`scripts/lib/release-readiness.ts\\`\n  - \\`RELEASE_READINESS_WARNING_CODES.ImmutableRepo\\` constant.\n  - \\`GitHubInterface { latestReleaseImmutable(): boolean | null }\\` (null = no releases yet OR API error — fail-quiet).\n  - \\`ReadinessWarning\\` type (separate from \\`Diagnostic\\`).\n  - \\`checkRepoImmutableSetting(github): ReadinessWarning[]\\` — returns one warning when latest Release immutable, none otherwise.\n\n### CLI\n\n- \\`scripts/check-release-readiness.ts\\`\n  - \\`realGitHub()\\` wires \\`gh api repos/{owner}/{repo}/releases?per_page=1 --jq '.[0].immutable'\\`.\n  - Emits \\`::warning::CODE: message\\` to stderr when probe returns true.\n  - Skipped under \\`--json\\` so the JSON output contract stays clean.\n\n### Tests\n\n- 3 new test cases in \\`tests/scripts/release-readiness.test.ts\\` — immutable=true emits warning, immutable=false silent, null silent (fail-quiet).\n\n### Docs\n\n- \\`docs/release-operator-guide.md\\` §10 gains a \"Layer 1 warnings\" sub-table documenting the code and severity.\n- Regenerated typedoc for the new exports.\n\n## Test plan\n\n- [x] \\`npm run test:scripts\\` — 3 new tests pass.\n- [x] \\`npm run verify\\` green locally (26.2s).\n- [ ] Next dispatch will exercise the probe against the live repo. Expected behaviour: immutable setting is currently OFF (cleared during the v0.5.1 recovery), so no warning fires. If someone flips it back on, the next dispatch warns inline.\n\n## What this does NOT do\n\n- Does not block dispatch. Intentional — see \"Why warning, not error\".\n- Does not detect the setting itself if no Release exists yet. Cannot — \\`/repos/{owner}/{repo}\\` does not expose it. Closes when GitHub adds the setting to the API surface; until then this is the best signal.\n\nRefs #233 prevention E (closes the prevention punch list) · ADR-0020 · SPEC-V05-005.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/242/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/242/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25098800655,
      "node_id": "REFE_lADOSNUxQM8AAAABBHg6Xs8AAAAF2AFODw",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25098800655",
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
      "commit_id": "7d71393fc3009f39607eea8beef152d6e4cc7cbf",
      "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/7d71393fc3009f39607eea8beef152d6e4cc7cbf",
      "created_at": "2026-05-02T21:18:26Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/242",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/242/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/242/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/242/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/242",
        "id": 4369955422,
        "node_id": "PR_kwDOSNUxQM7Xr8ar",
        "number": 242,
        "title": "feat(release): add Layer-1 immutable-Releases probe (#233)",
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
        "comments": 4,
        "created_at": "2026-05-02T20:33:28Z",
        "updated_at": "2026-05-02T21:26:46Z",
        "closed_at": "2026-05-02T21:26:44Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/242",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/242",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/242.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/242.patch",
          "merged_at": "2026-05-02T21:26:44Z"
        },
        "body": "## Summary\n\nPrevention **E** from #233 punch list — closes the punch list (A, B, C, D, F all merged today).\n\nEmits a non-blocking warning when the most recent Release on the repository was auto-flagged immutable. That's the heuristic that Repo Setting \"Immutable releases\" is on. The setting itself is UI-only beta and the \\`/repos/{owner}/{repo}\\` API does not expose it, so a probe against the latest Release is the best signal available before a dispatch.\n\n## Why warning, not error\n\n- **Setting can be org-controlled.** The v0.5.0 incident showed the setting is not always operator-controlled — org-level defaults can propagate and the operator may not have permission to flip it on the repo. Failing closed here could block legitimate dispatches.\n- **Heuristic, not authoritative.** Operator could have toggled the setting between the most recent Release and the current dispatch.\n- **Existing JSON contract.** Anything in \\`report.diagnostics\\` is a hard failure that the workflow's readiness step fails on. Warnings live alongside via the new \\`ReadinessWarning\\` type so consumers of the existing contract are not silently upgraded into a hard failure.\n\nThe warning surfaces as a \\`::warning::\\` GitHub Actions annotation inline with the readiness step output. Operators see it; the dispatch continues.\n\n## Changes\n\n### Library\n\n- \\`scripts/lib/release-readiness.ts\\`\n  - \\`RELEASE_READINESS_WARNING_CODES.ImmutableRepo\\` constant.\n  - \\`GitHubInterface { latestReleaseImmutable(): boolean | null }\\` (null = no releases yet OR API error — fail-quiet).\n  - \\`ReadinessWarning\\` type (separate from \\`Diagnostic\\`).\n  - \\`checkRepoImmutableSetting(github): ReadinessWarning[]\\` — returns one warning when latest Release immutable, none otherwise.\n\n### CLI\n\n- \\`scripts/check-release-readiness.ts\\`\n  - \\`realGitHub()\\` wires \\`gh api repos/{owner}/{repo}/releases?per_page=1 --jq '.[0].immutable'\\`.\n  - Emits \\`::warning::CODE: message\\` to stderr when probe returns true.\n  - Skipped under \\`--json\\` so the JSON output contract stays clean.\n\n### Tests\n\n- 3 new test cases in \\`tests/scripts/release-readiness.test.ts\\` — immutable=true emits warning, immutable=false silent, null silent (fail-quiet).\n\n### Docs\n\n- \\`docs/release-operator-guide.md\\` §10 gains a \"Layer 1 warnings\" sub-table documenting the code and severity.\n- Regenerated typedoc for the new exports.\n\n## Test plan\n\n- [x] \\`npm run test:scripts\\` — 3 new tests pass.\n- [x] \\`npm run verify\\` green locally (26.2s).\n- [ ] Next dispatch will exercise the probe against the live repo. Expected behaviour: immutable setting is currently OFF (cleared during the v0.5.1 recovery), so no warning fires. If someone flips it back on, the next dispatch warns inline.\n\n## What this does NOT do\n\n- Does not block dispatch. Intentional — see \"Why warning, not error\".\n- Does not detect the setting itself if no Release exists yet. Cannot — \\`/repos/{owner}/{repo}\\` does not expose it. Closes when GitHub adds the setting to the API surface; until then this is the best signal.\n\nRefs #233 prevention E (closes the prevention punch list) · ADR-0020 · SPEC-V05-005.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/242/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/242/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25098670834,
      "node_id": "SE_lADOSNUxQM8AAAABBHg6Xs8AAAAF1_9S8g",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25098670834",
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
      "created_at": "2026-05-02T21:05:36Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/242",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/242/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/242/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/242/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/242",
        "id": 4369955422,
        "node_id": "PR_kwDOSNUxQM7Xr8ar",
        "number": 242,
        "title": "feat(release): add Layer-1 immutable-Releases probe (#233)",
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
        "comments": 4,
        "created_at": "2026-05-02T20:33:28Z",
        "updated_at": "2026-05-02T21:26:46Z",
        "closed_at": "2026-05-02T21:26:44Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/242",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/242",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/242.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/242.patch",
          "merged_at": "2026-05-02T21:26:44Z"
        },
        "body": "## Summary\n\nPrevention **E** from #233 punch list — closes the punch list (A, B, C, D, F all merged today).\n\nEmits a non-blocking warning when the most recent Release on the repository was auto-flagged immutable. That's the heuristic that Repo Setting \"Immutable releases\" is on. The setting itself is UI-only beta and the \\`/repos/{owner}/{repo}\\` API does not expose it, so a probe against the latest Release is the best signal available before a dispatch.\n\n## Why warning, not error\n\n- **Setting can be org-controlled.** The v0.5.0 incident showed the setting is not always operator-controlled — org-level defaults can propagate and the operator may not have permission to flip it on the repo. Failing closed here could block legitimate dispatches.\n- **Heuristic, not authoritative.** Operator could have toggled the setting between the most recent Release and the current dispatch.\n- **Existing JSON contract.** Anything in \\`report.diagnostics\\` is a hard failure that the workflow's readiness step fails on. Warnings live alongside via the new \\`ReadinessWarning\\` type so consumers of the existing contract are not silently upgraded into a hard failure.\n\nThe warning surfaces as a \\`::warning::\\` GitHub Actions annotation inline with the readiness step output. Operators see it; the dispatch continues.\n\n## Changes\n\n### Library\n\n- \\`scripts/lib/release-readiness.ts\\`\n  - \\`RELEASE_READINESS_WARNING_CODES.ImmutableRepo\\` constant.\n  - \\`GitHubInterface { latestReleaseImmutable(): boolean | null }\\` (null = no releases yet OR API error — fail-quiet).\n  - \\`ReadinessWarning\\` type (separate from \\`Diagnostic\\`).\n  - \\`checkRepoImmutableSetting(github): ReadinessWarning[]\\` — returns one warning when latest Release immutable, none otherwise.\n\n### CLI\n\n- \\`scripts/check-release-readiness.ts\\`\n  - \\`realGitHub()\\` wires \\`gh api repos/{owner}/{repo}/releases?per_page=1 --jq '.[0].immutable'\\`.\n  - Emits \\`::warning::CODE: message\\` to stderr when probe returns true.\n  - Skipped under \\`--json\\` so the JSON output contract stays clean.\n\n### Tests\n\n- 3 new test cases in \\`tests/scripts/release-readiness.test.ts\\` — immutable=true emits warning, immutable=false silent, null silent (fail-quiet).\n\n### Docs\n\n- \\`docs/release-operator-guide.md\\` §10 gains a \"Layer 1 warnings\" sub-table documenting the code and severity.\n- Regenerated typedoc for the new exports.\n\n## Test plan\n\n- [x] \\`npm run test:scripts\\` — 3 new tests pass.\n- [x] \\`npm run verify\\` green locally (26.2s).\n- [ ] Next dispatch will exercise the probe against the live repo. Expected behaviour: immutable setting is currently OFF (cleared during the v0.5.1 recovery), so no warning fires. If someone flips it back on, the next dispatch warns inline.\n\n## What this does NOT do\n\n- Does not block dispatch. Intentional — see \"Why warning, not error\".\n- Does not detect the setting itself if no Release exists yet. Cannot — \\`/repos/{owner}/{repo}\\` does not expose it. Closes when GitHub adds the setting to the API surface; until then this is the best signal.\n\nRefs #233 prevention E (closes the prevention punch list) · ADR-0020 · SPEC-V05-005.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/242/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/242/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25098670820,
      "node_id": "MEE_lADOSNUxQM8AAAABBHg6Xs8AAAAF1_9S5A",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25098670820",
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
      "created_at": "2026-05-02T21:05:36Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/242",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/242/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/242/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/242/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/242",
        "id": 4369955422,
        "node_id": "PR_kwDOSNUxQM7Xr8ar",
        "number": 242,
        "title": "feat(release): add Layer-1 immutable-Releases probe (#233)",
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
        "comments": 4,
        "created_at": "2026-05-02T20:33:28Z",
        "updated_at": "2026-05-02T21:26:46Z",
        "closed_at": "2026-05-02T21:26:44Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/242",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/242",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/242.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/242.patch",
          "merged_at": "2026-05-02T21:26:44Z"
        },
        "body": "## Summary\n\nPrevention **E** from #233 punch list — closes the punch list (A, B, C, D, F all merged today).\n\nEmits a non-blocking warning when the most recent Release on the repository was auto-flagged immutable. That's the heuristic that Repo Setting \"Immutable releases\" is on. The setting itself is UI-only beta and the \\`/repos/{owner}/{repo}\\` API does not expose it, so a probe against the latest Release is the best signal available before a dispatch.\n\n## Why warning, not error\n\n- **Setting can be org-controlled.** The v0.5.0 incident showed the setting is not always operator-controlled — org-level defaults can propagate and the operator may not have permission to flip it on the repo. Failing closed here could block legitimate dispatches.\n- **Heuristic, not authoritative.** Operator could have toggled the setting between the most recent Release and the current dispatch.\n- **Existing JSON contract.** Anything in \\`report.diagnostics\\` is a hard failure that the workflow's readiness step fails on. Warnings live alongside via the new \\`ReadinessWarning\\` type so consumers of the existing contract are not silently upgraded into a hard failure.\n\nThe warning surfaces as a \\`::warning::\\` GitHub Actions annotation inline with the readiness step output. Operators see it; the dispatch continues.\n\n## Changes\n\n### Library\n\n- \\`scripts/lib/release-readiness.ts\\`\n  - \\`RELEASE_READINESS_WARNING_CODES.ImmutableRepo\\` constant.\n  - \\`GitHubInterface { latestReleaseImmutable(): boolean | null }\\` (null = no releases yet OR API error — fail-quiet).\n  - \\`ReadinessWarning\\` type (separate from \\`Diagnostic\\`).\n  - \\`checkRepoImmutableSetting(github): ReadinessWarning[]\\` — returns one warning when latest Release immutable, none otherwise.\n\n### CLI\n\n- \\`scripts/check-release-readiness.ts\\`\n  - \\`realGitHub()\\` wires \\`gh api repos/{owner}/{repo}/releases?per_page=1 --jq '.[0].immutable'\\`.\n  - Emits \\`::warning::CODE: message\\` to stderr when probe returns true.\n  - Skipped under \\`--json\\` so the JSON output contract stays clean.\n\n### Tests\n\n- 3 new test cases in \\`tests/scripts/release-readiness.test.ts\\` — immutable=true emits warning, immutable=false silent, null silent (fail-quiet).\n\n### Docs\n\n- \\`docs/release-operator-guide.md\\` §10 gains a \"Layer 1 warnings\" sub-table documenting the code and severity.\n- Regenerated typedoc for the new exports.\n\n## Test plan\n\n- [x] \\`npm run test:scripts\\` — 3 new tests pass.\n- [x] \\`npm run verify\\` green locally (26.2s).\n- [ ] Next dispatch will exercise the probe against the live repo. Expected behaviour: immutable setting is currently OFF (cleared during the v0.5.1 recovery), so no warning fires. If someone flips it back on, the next dispatch warns inline.\n\n## What this does NOT do\n\n- Does not block dispatch. Intentional — see \"Why warning, not error\".\n- Does not detect the setting itself if no Release exists yet. Cannot — \\`/repos/{owner}/{repo}\\` does not expose it. Closes when GitHub adds the setting to the API surface; until then this is the best signal.\n\nRefs #233 prevention E (closes the prevention punch list) · ADR-0020 · SPEC-V05-005.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/242/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/242/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25098669644,
      "node_id": "REFE_lADOSNUxQM8AAAABBHg6Xs8AAAAF1_9OTA",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25098669644",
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
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/242",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/242/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/242/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/242/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/242",
        "id": 4369955422,
        "node_id": "PR_kwDOSNUxQM7Xr8ar",
        "number": 242,
        "title": "feat(release): add Layer-1 immutable-Releases probe (#233)",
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
        "comments": 4,
        "created_at": "2026-05-02T20:33:28Z",
        "updated_at": "2026-05-02T21:26:46Z",
        "closed_at": "2026-05-02T21:26:44Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/242",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/242",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/242.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/242.patch",
          "merged_at": "2026-05-02T21:26:44Z"
        },
        "body": "## Summary\n\nPrevention **E** from #233 punch list — closes the punch list (A, B, C, D, F all merged today).\n\nEmits a non-blocking warning when the most recent Release on the repository was auto-flagged immutable. That's the heuristic that Repo Setting \"Immutable releases\" is on. The setting itself is UI-only beta and the \\`/repos/{owner}/{repo}\\` API does not expose it, so a probe against the latest Release is the best signal available before a dispatch.\n\n## Why warning, not error\n\n- **Setting can be org-controlled.** The v0.5.0 incident showed the setting is not always operator-controlled — org-level defaults can propagate and the operator may not have permission to flip it on the repo. Failing closed here could block legitimate dispatches.\n- **Heuristic, not authoritative.** Operator could have toggled the setting between the most recent Release and the current dispatch.\n- **Existing JSON contract.** Anything in \\`report.diagnostics\\` is a hard failure that the workflow's readiness step fails on. Warnings live alongside via the new \\`ReadinessWarning\\` type so consumers of the existing contract are not silently upgraded into a hard failure.\n\nThe warning surfaces as a \\`::warning::\\` GitHub Actions annotation inline with the readiness step output. Operators see it; the dispatch continues.\n\n## Changes\n\n### Library\n\n- \\`scripts/lib/release-readiness.ts\\`\n  - \\`RELEASE_READINESS_WARNING_CODES.ImmutableRepo\\` constant.\n  - \\`GitHubInterface { latestReleaseImmutable(): boolean | null }\\` (null = no releases yet OR API error — fail-quiet).\n  - \\`ReadinessWarning\\` type (separate from \\`Diagnostic\\`).\n  - \\`checkRepoImmutableSetting(github): ReadinessWarning[]\\` — returns one warning when latest Release immutable, none otherwise.\n\n### CLI\n\n- \\`scripts/check-release-readiness.ts\\`\n  - \\`realGitHub()\\` wires \\`gh api repos/{owner}/{repo}/releases?per_page=1 --jq '.[0].immutable'\\`.\n  - Emits \\`::warning::CODE: message\\` to stderr when probe returns true.\n  - Skipped under \\`--json\\` so the JSON output contract stays clean.\n\n### Tests\n\n- 3 new test cases in \\`tests/scripts/release-readiness.test.ts\\` — immutable=true emits warning, immutable=false silent, null silent (fail-quiet).\n\n### Docs\n\n- \\`docs/release-operator-guide.md\\` §10 gains a \"Layer 1 warnings\" sub-table documenting the code and severity.\n- Regenerated typedoc for the new exports.\n\n## Test plan\n\n- [x] \\`npm run test:scripts\\` — 3 new tests pass.\n- [x] \\`npm run verify\\` green locally (26.2s).\n- [ ] Next dispatch will exercise the probe against the live repo. Expected behaviour: immutable setting is currently OFF (cleared during the v0.5.1 recovery), so no warning fires. If someone flips it back on, the next dispatch warns inline.\n\n## What this does NOT do\n\n- Does not block dispatch. Intentional — see \"Why warning, not error\".\n- Does not detect the setting itself if no Release exists yet. Cannot — \\`/repos/{owner}/{repo}\\` does not expose it. Closes when GitHub adds the setting to the API surface; until then this is the best signal.\n\nRefs #233 prevention E (closes the prevention punch list) · ADR-0020 · SPEC-V05-005.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/242/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/242/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25098660467,
      "node_id": "REFE_lADOSNUxQM8AAAABBHg6Xs8AAAAF1_8qcw",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25098660467",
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
      "commit_id": "cf3166ef3a0fde7b5f3eb3a4f3f3e53fb965442a",
      "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/cf3166ef3a0fde7b5f3eb3a4f3f3e53fb965442a",
      "created_at": "2026-05-02T21:04:29Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/242",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/242/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/242/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/242/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/242",
        "id": 4369955422,
        "node_id": "PR_kwDOSNUxQM7Xr8ar",
        "number": 242,
        "title": "feat(release): add Layer-1 immutable-Releases probe (#233)",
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
        "comments": 4,
        "created_at": "2026-05-02T20:33:28Z",
        "updated_at": "2026-05-02T21:26:46Z",
        "closed_at": "2026-05-02T21:26:44Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/242",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/242",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/242.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/242.patch",
          "merged_at": "2026-05-02T21:26:44Z"
        },
        "body": "## Summary\n\nPrevention **E** from #233 punch list — closes the punch list (A, B, C, D, F all merged today).\n\nEmits a non-blocking warning when the most recent Release on the repository was auto-flagged immutable. That's the heuristic that Repo Setting \"Immutable releases\" is on. The setting itself is UI-only beta and the \\`/repos/{owner}/{repo}\\` API does not expose it, so a probe against the latest Release is the best signal available before a dispatch.\n\n## Why warning, not error\n\n- **Setting can be org-controlled.** The v0.5.0 incident showed the setting is not always operator-controlled — org-level defaults can propagate and the operator may not have permission to flip it on the repo. Failing closed here could block legitimate dispatches.\n- **Heuristic, not authoritative.** Operator could have toggled the setting between the most recent Release and the current dispatch.\n- **Existing JSON contract.** Anything in \\`report.diagnostics\\` is a hard failure that the workflow's readiness step fails on. Warnings live alongside via the new \\`ReadinessWarning\\` type so consumers of the existing contract are not silently upgraded into a hard failure.\n\nThe warning surfaces as a \\`::warning::\\` GitHub Actions annotation inline with the readiness step output. Operators see it; the dispatch continues.\n\n## Changes\n\n### Library\n\n- \\`scripts/lib/release-readiness.ts\\`\n  - \\`RELEASE_READINESS_WARNING_CODES.ImmutableRepo\\` constant.\n  - \\`GitHubInterface { latestReleaseImmutable(): boolean | null }\\` (null = no releases yet OR API error — fail-quiet).\n  - \\`ReadinessWarning\\` type (separate from \\`Diagnostic\\`).\n  - \\`checkRepoImmutableSetting(github): ReadinessWarning[]\\` — returns one warning when latest Release immutable, none otherwise.\n\n### CLI\n\n- \\`scripts/check-release-readiness.ts\\`\n  - \\`realGitHub()\\` wires \\`gh api repos/{owner}/{repo}/releases?per_page=1 --jq '.[0].immutable'\\`.\n  - Emits \\`::warning::CODE: message\\` to stderr when probe returns true.\n  - Skipped under \\`--json\\` so the JSON output contract stays clean.\n\n### Tests\n\n- 3 new test cases in \\`tests/scripts/release-readiness.test.ts\\` — immutable=true emits warning, immutable=false silent, null silent (fail-quiet).\n\n### Docs\n\n- \\`docs/release-operator-guide.md\\` §10 gains a \"Layer 1 warnings\" sub-table documenting the code and severity.\n- Regenerated typedoc for the new exports.\n\n## Test plan\n\n- [x] \\`npm run test:scripts\\` — 3 new tests pass.\n- [x] \\`npm run verify\\` green locally (26.2s).\n- [ ] Next dispatch will exercise the probe against the live repo. Expected behaviour: immutable setting is currently OFF (cleared during the v0.5.1 recovery), so no warning fires. If someone flips it back on, the next dispatch warns inline.\n\n## What this does NOT do\n\n- Does not block dispatch. Intentional — see \"Why warning, not error\".\n- Does not detect the setting itself if no Release exists yet. Cannot — \\`/repos/{owner}/{repo}\\` does not expose it. Closes when GitHub adds the setting to the API surface; until then this is the best signal.\n\nRefs #233 prevention E (closes the prevention punch list) · ADR-0020 · SPEC-V05-005.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/242/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/242/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25098467099,
      "node_id": "SE_lADOSNUxQM8AAAABBHg6Xs8AAAAF1_w3Gw",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25098467099",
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
      "created_at": "2026-05-02T20:44:23Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/242",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/242/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/242/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/242/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/242",
        "id": 4369955422,
        "node_id": "PR_kwDOSNUxQM7Xr8ar",
        "number": 242,
        "title": "feat(release): add Layer-1 immutable-Releases probe (#233)",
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
        "comments": 4,
        "created_at": "2026-05-02T20:33:28Z",
        "updated_at": "2026-05-02T21:26:46Z",
        "closed_at": "2026-05-02T21:26:44Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/242",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/242",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/242.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/242.patch",
          "merged_at": "2026-05-02T21:26:44Z"
        },
        "body": "## Summary\n\nPrevention **E** from #233 punch list — closes the punch list (A, B, C, D, F all merged today).\n\nEmits a non-blocking warning when the most recent Release on the repository was auto-flagged immutable. That's the heuristic that Repo Setting \"Immutable releases\" is on. The setting itself is UI-only beta and the \\`/repos/{owner}/{repo}\\` API does not expose it, so a probe against the latest Release is the best signal available before a dispatch.\n\n## Why warning, not error\n\n- **Setting can be org-controlled.** The v0.5.0 incident showed the setting is not always operator-controlled — org-level defaults can propagate and the operator may not have permission to flip it on the repo. Failing closed here could block legitimate dispatches.\n- **Heuristic, not authoritative.** Operator could have toggled the setting between the most recent Release and the current dispatch.\n- **Existing JSON contract.** Anything in \\`report.diagnostics\\` is a hard failure that the workflow's readiness step fails on. Warnings live alongside via the new \\`ReadinessWarning\\` type so consumers of the existing contract are not silently upgraded into a hard failure.\n\nThe warning surfaces as a \\`::warning::\\` GitHub Actions annotation inline with the readiness step output. Operators see it; the dispatch continues.\n\n## Changes\n\n### Library\n\n- \\`scripts/lib/release-readiness.ts\\`\n  - \\`RELEASE_READINESS_WARNING_CODES.ImmutableRepo\\` constant.\n  - \\`GitHubInterface { latestReleaseImmutable(): boolean | null }\\` (null = no releases yet OR API error — fail-quiet).\n  - \\`ReadinessWarning\\` type (separate from \\`Diagnostic\\`).\n  - \\`checkRepoImmutableSetting(github): ReadinessWarning[]\\` — returns one warning when latest Release immutable, none otherwise.\n\n### CLI\n\n- \\`scripts/check-release-readiness.ts\\`\n  - \\`realGitHub()\\` wires \\`gh api repos/{owner}/{repo}/releases?per_page=1 --jq '.[0].immutable'\\`.\n  - Emits \\`::warning::CODE: message\\` to stderr when probe returns true.\n  - Skipped under \\`--json\\` so the JSON output contract stays clean.\n\n### Tests\n\n- 3 new test cases in \\`tests/scripts/release-readiness.test.ts\\` — immutable=true emits warning, immutable=false silent, null silent (fail-quiet).\n\n### Docs\n\n- \\`docs/release-operator-guide.md\\` §10 gains a \"Layer 1 warnings\" sub-table documenting the code and severity.\n- Regenerated typedoc for the new exports.\n\n## Test plan\n\n- [x] \\`npm run test:scripts\\` — 3 new tests pass.\n- [x] \\`npm run verify\\` green locally (26.2s).\n- [ ] Next dispatch will exercise the probe against the live repo. Expected behaviour: immutable setting is currently OFF (cleared during the v0.5.1 recovery), so no warning fires. If someone flips it back on, the next dispatch warns inline.\n\n## What this does NOT do\n\n- Does not block dispatch. Intentional — see \"Why warning, not error\".\n- Does not detect the setting itself if no Release exists yet. Cannot — \\`/repos/{owner}/{repo}\\` does not expose it. Closes when GitHub adds the setting to the API surface; until then this is the best signal.\n\nRefs #233 prevention E (closes the prevention punch list) · ADR-0020 · SPEC-V05-005.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/242/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/242/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25098467083,
      "node_id": "MEE_lADOSNUxQM8AAAABBHg6Xs8AAAAF1_w3Cw",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25098467083",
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
      "created_at": "2026-05-02T20:44:23Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/242",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/242/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/242/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/242/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/242",
        "id": 4369955422,
        "node_id": "PR_kwDOSNUxQM7Xr8ar",
        "number": 242,
        "title": "feat(release): add Layer-1 immutable-Releases probe (#233)",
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
        "comments": 4,
        "created_at": "2026-05-02T20:33:28Z",
        "updated_at": "2026-05-02T21:26:46Z",
        "closed_at": "2026-05-02T21:26:44Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/242",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/242",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/242.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/242.patch",
          "merged_at": "2026-05-02T21:26:44Z"
        },
        "body": "## Summary\n\nPrevention **E** from #233 punch list — closes the punch list (A, B, C, D, F all merged today).\n\nEmits a non-blocking warning when the most recent Release on the repository was auto-flagged immutable. That's the heuristic that Repo Setting \"Immutable releases\" is on. The setting itself is UI-only beta and the \\`/repos/{owner}/{repo}\\` API does not expose it, so a probe against the latest Release is the best signal available before a dispatch.\n\n## Why warning, not error\n\n- **Setting can be org-controlled.** The v0.5.0 incident showed the setting is not always operator-controlled — org-level defaults can propagate and the operator may not have permission to flip it on the repo. Failing closed here could block legitimate dispatches.\n- **Heuristic, not authoritative.** Operator could have toggled the setting between the most recent Release and the current dispatch.\n- **Existing JSON contract.** Anything in \\`report.diagnostics\\` is a hard failure that the workflow's readiness step fails on. Warnings live alongside via the new \\`ReadinessWarning\\` type so consumers of the existing contract are not silently upgraded into a hard failure.\n\nThe warning surfaces as a \\`::warning::\\` GitHub Actions annotation inline with the readiness step output. Operators see it; the dispatch continues.\n\n## Changes\n\n### Library\n\n- \\`scripts/lib/release-readiness.ts\\`\n  - \\`RELEASE_READINESS_WARNING_CODES.ImmutableRepo\\` constant.\n  - \\`GitHubInterface { latestReleaseImmutable(): boolean | null }\\` (null = no releases yet OR API error — fail-quiet).\n  - \\`ReadinessWarning\\` type (separate from \\`Diagnostic\\`).\n  - \\`checkRepoImmutableSetting(github): ReadinessWarning[]\\` — returns one warning when latest Release immutable, none otherwise.\n\n### CLI\n\n- \\`scripts/check-release-readiness.ts\\`\n  - \\`realGitHub()\\` wires \\`gh api repos/{owner}/{repo}/releases?per_page=1 --jq '.[0].immutable'\\`.\n  - Emits \\`::warning::CODE: message\\` to stderr when probe returns true.\n  - Skipped under \\`--json\\` so the JSON output contract stays clean.\n\n### Tests\n\n- 3 new test cases in \\`tests/scripts/release-readiness.test.ts\\` — immutable=true emits warning, immutable=false silent, null silent (fail-quiet).\n\n### Docs\n\n- \\`docs/release-operator-guide.md\\` §10 gains a \"Layer 1 warnings\" sub-table documenting the code and severity.\n- Regenerated typedoc for the new exports.\n\n## Test plan\n\n- [x] \\`npm run test:scripts\\` — 3 new tests pass.\n- [x] \\`npm run verify\\` green locally (26.2s).\n- [ ] Next dispatch will exercise the probe against the live repo. Expected behaviour: immutable setting is currently OFF (cleared during the v0.5.1 recovery), so no warning fires. If someone flips it back on, the next dispatch warns inline.\n\n## What this does NOT do\n\n- Does not block dispatch. Intentional — see \"Why warning, not error\".\n- Does not detect the setting itself if no Release exists yet. Cannot — \\`/repos/{owner}/{repo}\\` does not expose it. Closes when GitHub adds the setting to the API surface; until then this is the best signal.\n\nRefs #233 prevention E (closes the prevention punch list) · ADR-0020 · SPEC-V05-005.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/242/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/242/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25098451336,
      "node_id": "REFE_lADOSNUxQM8AAAABBHg6Xs8AAAAF1_v5iA",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25098451336",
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
      "created_at": "2026-05-02T20:42:48Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/242",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/242/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/242/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/242/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/242",
        "id": 4369955422,
        "node_id": "PR_kwDOSNUxQM7Xr8ar",
        "number": 242,
        "title": "feat(release): add Layer-1 immutable-Releases probe (#233)",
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
        "comments": 4,
        "created_at": "2026-05-02T20:33:28Z",
        "updated_at": "2026-05-02T21:26:46Z",
        "closed_at": "2026-05-02T21:26:44Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/242",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/242",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/242.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/242.patch",
          "merged_at": "2026-05-02T21:26:44Z"
        },
        "body": "## Summary\n\nPrevention **E** from #233 punch list — closes the punch list (A, B, C, D, F all merged today).\n\nEmits a non-blocking warning when the most recent Release on the repository was auto-flagged immutable. That's the heuristic that Repo Setting \"Immutable releases\" is on. The setting itself is UI-only beta and the \\`/repos/{owner}/{repo}\\` API does not expose it, so a probe against the latest Release is the best signal available before a dispatch.\n\n## Why warning, not error\n\n- **Setting can be org-controlled.** The v0.5.0 incident showed the setting is not always operator-controlled — org-level defaults can propagate and the operator may not have permission to flip it on the repo. Failing closed here could block legitimate dispatches.\n- **Heuristic, not authoritative.** Operator could have toggled the setting between the most recent Release and the current dispatch.\n- **Existing JSON contract.** Anything in \\`report.diagnostics\\` is a hard failure that the workflow's readiness step fails on. Warnings live alongside via the new \\`ReadinessWarning\\` type so consumers of the existing contract are not silently upgraded into a hard failure.\n\nThe warning surfaces as a \\`::warning::\\` GitHub Actions annotation inline with the readiness step output. Operators see it; the dispatch continues.\n\n## Changes\n\n### Library\n\n- \\`scripts/lib/release-readiness.ts\\`\n  - \\`RELEASE_READINESS_WARNING_CODES.ImmutableRepo\\` constant.\n  - \\`GitHubInterface { latestReleaseImmutable(): boolean | null }\\` (null = no releases yet OR API error — fail-quiet).\n  - \\`ReadinessWarning\\` type (separate from \\`Diagnostic\\`).\n  - \\`checkRepoImmutableSetting(github): ReadinessWarning[]\\` — returns one warning when latest Release immutable, none otherwise.\n\n### CLI\n\n- \\`scripts/check-release-readiness.ts\\`\n  - \\`realGitHub()\\` wires \\`gh api repos/{owner}/{repo}/releases?per_page=1 --jq '.[0].immutable'\\`.\n  - Emits \\`::warning::CODE: message\\` to stderr when probe returns true.\n  - Skipped under \\`--json\\` so the JSON output contract stays clean.\n\n### Tests\n\n- 3 new test cases in \\`tests/scripts/release-readiness.test.ts\\` — immutable=true emits warning, immutable=false silent, null silent (fail-quiet).\n\n### Docs\n\n- \\`docs/release-operator-guide.md\\` §10 gains a \"Layer 1 warnings\" sub-table documenting the code and severity.\n- Regenerated typedoc for the new exports.\n\n## Test plan\n\n- [x] \\`npm run test:scripts\\` — 3 new tests pass.\n- [x] \\`npm run verify\\` green locally (26.2s).\n- [ ] Next dispatch will exercise the probe against the live repo. Expected behaviour: immutable setting is currently OFF (cleared during the v0.5.1 recovery), so no warning fires. If someone flips it back on, the next dispatch warns inline.\n\n## What this does NOT do\n\n- Does not block dispatch. Intentional — see \"Why warning, not error\".\n- Does not detect the setting itself if no Release exists yet. Cannot — \\`/repos/{owner}/{repo}\\` does not expose it. Closes when GitHub adds the setting to the API surface; until then this is the best signal.\n\nRefs #233 prevention E (closes the prevention punch list) · ADR-0020 · SPEC-V05-005.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/242/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/242/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25098437494,
      "node_id": "REFE_lADOSNUxQM8AAAABBHg6Xs8AAAAF1_vDdg",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25098437494",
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
      "commit_id": "fe181d9f93325d45355612391b8dacde130633c3",
      "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/fe181d9f93325d45355612391b8dacde130633c3",
      "created_at": "2026-05-02T20:41:22Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/242",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/242/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/242/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/242/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/242",
        "id": 4369955422,
        "node_id": "PR_kwDOSNUxQM7Xr8ar",
        "number": 242,
        "title": "feat(release): add Layer-1 immutable-Releases probe (#233)",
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
        "comments": 4,
        "created_at": "2026-05-02T20:33:28Z",
        "updated_at": "2026-05-02T21:26:46Z",
        "closed_at": "2026-05-02T21:26:44Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/242",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/242",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/242.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/242.patch",
          "merged_at": "2026-05-02T21:26:44Z"
        },
        "body": "## Summary\n\nPrevention **E** from #233 punch list — closes the punch list (A, B, C, D, F all merged today).\n\nEmits a non-blocking warning when the most recent Release on the repository was auto-flagged immutable. That's the heuristic that Repo Setting \"Immutable releases\" is on. The setting itself is UI-only beta and the \\`/repos/{owner}/{repo}\\` API does not expose it, so a probe against the latest Release is the best signal available before a dispatch.\n\n## Why warning, not error\n\n- **Setting can be org-controlled.** The v0.5.0 incident showed the setting is not always operator-controlled — org-level defaults can propagate and the operator may not have permission to flip it on the repo. Failing closed here could block legitimate dispatches.\n- **Heuristic, not authoritative.** Operator could have toggled the setting between the most recent Release and the current dispatch.\n- **Existing JSON contract.** Anything in \\`report.diagnostics\\` is a hard failure that the workflow's readiness step fails on. Warnings live alongside via the new \\`ReadinessWarning\\` type so consumers of the existing contract are not silently upgraded into a hard failure.\n\nThe warning surfaces as a \\`::warning::\\` GitHub Actions annotation inline with the readiness step output. Operators see it; the dispatch continues.\n\n## Changes\n\n### Library\n\n- \\`scripts/lib/release-readiness.ts\\`\n  - \\`RELEASE_READINESS_WARNING_CODES.ImmutableRepo\\` constant.\n  - \\`GitHubInterface { latestReleaseImmutable(): boolean | null }\\` (null = no releases yet OR API error — fail-quiet).\n  - \\`ReadinessWarning\\` type (separate from \\`Diagnostic\\`).\n  - \\`checkRepoImmutableSetting(github): ReadinessWarning[]\\` — returns one warning when latest Release immutable, none otherwise.\n\n### CLI\n\n- \\`scripts/check-release-readiness.ts\\`\n  - \\`realGitHub()\\` wires \\`gh api repos/{owner}/{repo}/releases?per_page=1 --jq '.[0].immutable'\\`.\n  - Emits \\`::warning::CODE: message\\` to stderr when probe returns true.\n  - Skipped under \\`--json\\` so the JSON output contract stays clean.\n\n### Tests\n\n- 3 new test cases in \\`tests/scripts/release-readiness.test.ts\\` — immutable=true emits warning, immutable=false silent, null silent (fail-quiet).\n\n### Docs\n\n- \\`docs/release-operator-guide.md\\` §10 gains a \"Layer 1 warnings\" sub-table documenting the code and severity.\n- Regenerated typedoc for the new exports.\n\n## Test plan\n\n- [x] \\`npm run test:scripts\\` — 3 new tests pass.\n- [x] \\`npm run verify\\` green locally (26.2s).\n- [ ] Next dispatch will exercise the probe against the live repo. Expected behaviour: immutable setting is currently OFF (cleared during the v0.5.1 recovery), so no warning fires. If someone flips it back on, the next dispatch warns inline.\n\n## What this does NOT do\n\n- Does not block dispatch. Intentional — see \"Why warning, not error\".\n- Does not detect the setting itself if no Release exists yet. Cannot — \\`/repos/{owner}/{repo}\\` does not expose it. Closes when GitHub adds the setting to the API surface; until then this is the best signal.\n\nRefs #233 prevention E (closes the prevention punch list) · ADR-0020 · SPEC-V05-005.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/242/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/242/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25098401529,
      "node_id": "SE_lADOSNUxQM8AAAABBHg6Xs8AAAAF1_s2-Q",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25098401529",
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
      "created_at": "2026-05-02T20:37:27Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/242",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/242/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/242/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/242/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/242",
        "id": 4369955422,
        "node_id": "PR_kwDOSNUxQM7Xr8ar",
        "number": 242,
        "title": "feat(release): add Layer-1 immutable-Releases probe (#233)",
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
        "comments": 4,
        "created_at": "2026-05-02T20:33:28Z",
        "updated_at": "2026-05-02T21:26:46Z",
        "closed_at": "2026-05-02T21:26:44Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/242",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/242",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/242.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/242.patch",
          "merged_at": "2026-05-02T21:26:44Z"
        },
        "body": "## Summary\n\nPrevention **E** from #233 punch list — closes the punch list (A, B, C, D, F all merged today).\n\nEmits a non-blocking warning when the most recent Release on the repository was auto-flagged immutable. That's the heuristic that Repo Setting \"Immutable releases\" is on. The setting itself is UI-only beta and the \\`/repos/{owner}/{repo}\\` API does not expose it, so a probe against the latest Release is the best signal available before a dispatch.\n\n## Why warning, not error\n\n- **Setting can be org-controlled.** The v0.5.0 incident showed the setting is not always operator-controlled — org-level defaults can propagate and the operator may not have permission to flip it on the repo. Failing closed here could block legitimate dispatches.\n- **Heuristic, not authoritative.** Operator could have toggled the setting between the most recent Release and the current dispatch.\n- **Existing JSON contract.** Anything in \\`report.diagnostics\\` is a hard failure that the workflow's readiness step fails on. Warnings live alongside via the new \\`ReadinessWarning\\` type so consumers of the existing contract are not silently upgraded into a hard failure.\n\nThe warning surfaces as a \\`::warning::\\` GitHub Actions annotation inline with the readiness step output. Operators see it; the dispatch continues.\n\n## Changes\n\n### Library\n\n- \\`scripts/lib/release-readiness.ts\\`\n  - \\`RELEASE_READINESS_WARNING_CODES.ImmutableRepo\\` constant.\n  - \\`GitHubInterface { latestReleaseImmutable(): boolean | null }\\` (null = no releases yet OR API error — fail-quiet).\n  - \\`ReadinessWarning\\` type (separate from \\`Diagnostic\\`).\n  - \\`checkRepoImmutableSetting(github): ReadinessWarning[]\\` — returns one warning when latest Release immutable, none otherwise.\n\n### CLI\n\n- \\`scripts/check-release-readiness.ts\\`\n  - \\`realGitHub()\\` wires \\`gh api repos/{owner}/{repo}/releases?per_page=1 --jq '.[0].immutable'\\`.\n  - Emits \\`::warning::CODE: message\\` to stderr when probe returns true.\n  - Skipped under \\`--json\\` so the JSON output contract stays clean.\n\n### Tests\n\n- 3 new test cases in \\`tests/scripts/release-readiness.test.ts\\` — immutable=true emits warning, immutable=false silent, null silent (fail-quiet).\n\n### Docs\n\n- \\`docs/release-operator-guide.md\\` §10 gains a \"Layer 1 warnings\" sub-table documenting the code and severity.\n- Regenerated typedoc for the new exports.\n\n## Test plan\n\n- [x] \\`npm run test:scripts\\` — 3 new tests pass.\n- [x] \\`npm run verify\\` green locally (26.2s).\n- [ ] Next dispatch will exercise the probe against the live repo. Expected behaviour: immutable setting is currently OFF (cleared during the v0.5.1 recovery), so no warning fires. If someone flips it back on, the next dispatch warns inline.\n\n## What this does NOT do\n\n- Does not block dispatch. Intentional — see \"Why warning, not error\".\n- Does not detect the setting itself if no Release exists yet. Cannot — \\`/repos/{owner}/{repo}\\` does not expose it. Closes when GitHub adds the setting to the API surface; until then this is the best signal.\n\nRefs #233 prevention E (closes the prevention punch list) · ADR-0020 · SPEC-V05-005.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/242/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/242/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25098401514,
      "node_id": "MEE_lADOSNUxQM8AAAABBHg6Xs8AAAAF1_s26g",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25098401514",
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
      "created_at": "2026-05-02T20:37:27Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/242",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/242/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/242/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/242/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/242",
        "id": 4369955422,
        "node_id": "PR_kwDOSNUxQM7Xr8ar",
        "number": 242,
        "title": "feat(release): add Layer-1 immutable-Releases probe (#233)",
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
        "comments": 4,
        "created_at": "2026-05-02T20:33:28Z",
        "updated_at": "2026-05-02T21:26:46Z",
        "closed_at": "2026-05-02T21:26:44Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/242",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/242",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/242.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/242.patch",
          "merged_at": "2026-05-02T21:26:44Z"
        },
        "body": "## Summary\n\nPrevention **E** from #233 punch list — closes the punch list (A, B, C, D, F all merged today).\n\nEmits a non-blocking warning when the most recent Release on the repository was auto-flagged immutable. That's the heuristic that Repo Setting \"Immutable releases\" is on. The setting itself is UI-only beta and the \\`/repos/{owner}/{repo}\\` API does not expose it, so a probe against the latest Release is the best signal available before a dispatch.\n\n## Why warning, not error\n\n- **Setting can be org-controlled.** The v0.5.0 incident showed the setting is not always operator-controlled — org-level defaults can propagate and the operator may not have permission to flip it on the repo. Failing closed here could block legitimate dispatches.\n- **Heuristic, not authoritative.** Operator could have toggled the setting between the most recent Release and the current dispatch.\n- **Existing JSON contract.** Anything in \\`report.diagnostics\\` is a hard failure that the workflow's readiness step fails on. Warnings live alongside via the new \\`ReadinessWarning\\` type so consumers of the existing contract are not silently upgraded into a hard failure.\n\nThe warning surfaces as a \\`::warning::\\` GitHub Actions annotation inline with the readiness step output. Operators see it; the dispatch continues.\n\n## Changes\n\n### Library\n\n- \\`scripts/lib/release-readiness.ts\\`\n  - \\`RELEASE_READINESS_WARNING_CODES.ImmutableRepo\\` constant.\n  - \\`GitHubInterface { latestReleaseImmutable(): boolean | null }\\` (null = no releases yet OR API error — fail-quiet).\n  - \\`ReadinessWarning\\` type (separate from \\`Diagnostic\\`).\n  - \\`checkRepoImmutableSetting(github): ReadinessWarning[]\\` — returns one warning when latest Release immutable, none otherwise.\n\n### CLI\n\n- \\`scripts/check-release-readiness.ts\\`\n  - \\`realGitHub()\\` wires \\`gh api repos/{owner}/{repo}/releases?per_page=1 --jq '.[0].immutable'\\`.\n  - Emits \\`::warning::CODE: message\\` to stderr when probe returns true.\n  - Skipped under \\`--json\\` so the JSON output contract stays clean.\n\n### Tests\n\n- 3 new test cases in \\`tests/scripts/release-readiness.test.ts\\` — immutable=true emits warning, immutable=false silent, null silent (fail-quiet).\n\n### Docs\n\n- \\`docs/release-operator-guide.md\\` §10 gains a \"Layer 1 warnings\" sub-table documenting the code and severity.\n- Regenerated typedoc for the new exports.\n\n## Test plan\n\n- [x] \\`npm run test:scripts\\` — 3 new tests pass.\n- [x] \\`npm run verify\\` green locally (26.2s).\n- [ ] Next dispatch will exercise the probe against the live repo. Expected behaviour: immutable setting is currently OFF (cleared during the v0.5.1 recovery), so no warning fires. If someone flips it back on, the next dispatch warns inline.\n\n## What this does NOT do\n\n- Does not block dispatch. Intentional — see \"Why warning, not error\".\n- Does not detect the setting itself if no Release exists yet. Cannot — \\`/repos/{owner}/{repo}\\` does not expose it. Closes when GitHub adds the setting to the API surface; until then this is the best signal.\n\nRefs #233 prevention E (closes the prevention punch list) · ADR-0020 · SPEC-V05-005.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/242/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/242/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25098400890,
      "node_id": "REFE_lADOSNUxQM8AAAABBHg6Xs8AAAAF1_s0eg",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25098400890",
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
      "commit_id": "7b1f996e6d4e47d98e5f7d81380b6f1290c8bf96",
      "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/7b1f996e6d4e47d98e5f7d81380b6f1290c8bf96",
      "created_at": "2026-05-02T20:37:23Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/242",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/242/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/242/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/242/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/242",
        "id": 4369955422,
        "node_id": "PR_kwDOSNUxQM7Xr8ar",
        "number": 242,
        "title": "feat(release): add Layer-1 immutable-Releases probe (#233)",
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
        "comments": 4,
        "created_at": "2026-05-02T20:33:28Z",
        "updated_at": "2026-05-02T21:26:46Z",
        "closed_at": "2026-05-02T21:26:44Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/242",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/242",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/242.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/242.patch",
          "merged_at": "2026-05-02T21:26:44Z"
        },
        "body": "## Summary\n\nPrevention **E** from #233 punch list — closes the punch list (A, B, C, D, F all merged today).\n\nEmits a non-blocking warning when the most recent Release on the repository was auto-flagged immutable. That's the heuristic that Repo Setting \"Immutable releases\" is on. The setting itself is UI-only beta and the \\`/repos/{owner}/{repo}\\` API does not expose it, so a probe against the latest Release is the best signal available before a dispatch.\n\n## Why warning, not error\n\n- **Setting can be org-controlled.** The v0.5.0 incident showed the setting is not always operator-controlled — org-level defaults can propagate and the operator may not have permission to flip it on the repo. Failing closed here could block legitimate dispatches.\n- **Heuristic, not authoritative.** Operator could have toggled the setting between the most recent Release and the current dispatch.\n- **Existing JSON contract.** Anything in \\`report.diagnostics\\` is a hard failure that the workflow's readiness step fails on. Warnings live alongside via the new \\`ReadinessWarning\\` type so consumers of the existing contract are not silently upgraded into a hard failure.\n\nThe warning surfaces as a \\`::warning::\\` GitHub Actions annotation inline with the readiness step output. Operators see it; the dispatch continues.\n\n## Changes\n\n### Library\n\n- \\`scripts/lib/release-readiness.ts\\`\n  - \\`RELEASE_READINESS_WARNING_CODES.ImmutableRepo\\` constant.\n  - \\`GitHubInterface { latestReleaseImmutable(): boolean | null }\\` (null = no releases yet OR API error — fail-quiet).\n  - \\`ReadinessWarning\\` type (separate from \\`Diagnostic\\`).\n  - \\`checkRepoImmutableSetting(github): ReadinessWarning[]\\` — returns one warning when latest Release immutable, none otherwise.\n\n### CLI\n\n- \\`scripts/check-release-readiness.ts\\`\n  - \\`realGitHub()\\` wires \\`gh api repos/{owner}/{repo}/releases?per_page=1 --jq '.[0].immutable'\\`.\n  - Emits \\`::warning::CODE: message\\` to stderr when probe returns true.\n  - Skipped under \\`--json\\` so the JSON output contract stays clean.\n\n### Tests\n\n- 3 new test cases in \\`tests/scripts/release-readiness.test.ts\\` — immutable=true emits warning, immutable=false silent, null silent (fail-quiet).\n\n### Docs\n\n- \\`docs/release-operator-guide.md\\` §10 gains a \"Layer 1 warnings\" sub-table documenting the code and severity.\n- Regenerated typedoc for the new exports.\n\n## Test plan\n\n- [x] \\`npm run test:scripts\\` — 3 new tests pass.\n- [x] \\`npm run verify\\` green locally (26.2s).\n- [ ] Next dispatch will exercise the probe against the live repo. Expected behaviour: immutable setting is currently OFF (cleared during the v0.5.1 recovery), so no warning fires. If someone flips it back on, the next dispatch warns inline.\n\n## What this does NOT do\n\n- Does not block dispatch. Intentional — see \"Why warning, not error\".\n- Does not detect the setting itself if no Release exists yet. Cannot — \\`/repos/{owner}/{repo}\\` does not expose it. Closes when GitHub adds the setting to the API surface; until then this is the best signal.\n\nRefs #233 prevention E (closes the prevention punch list) · ADR-0020 · SPEC-V05-005.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/242/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/242/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    }
  ],
  "reviews": [
    {
      "id": 4215485161,
      "node_id": "PRR_kwDOSNUxQM77QzLp",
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
      "body": "\n### 💡 Codex Review\n\nHere are some automated review suggestions for this pull request.\n\n**Reviewed commit:** `29a02a9975`\n    \n\n<details> <summary>ℹ️ About Codex in GitHub</summary>\n<br/>\n\n[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you\n- Open a pull request for review\n- Mark a draft as ready\n- Comment \"@codex review\".\n\nIf Codex has suggestions, it will comment; otherwise it will react with 👍.\n\n\n\n\nCodex can also answer questions or update the PR. Try commenting \"@codex address that feedback\".\n            \n</details>",
      "state": "COMMENTED",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/242#pullrequestreview-4215485161",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/242",
      "author_association": "NONE",
      "_links": {
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/242#pullrequestreview-4215485161"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/242"
        }
      },
      "submitted_at": "2026-05-02T20:35:16Z",
      "commit_id": "29a02a9975780c41613d0af0aa6c7c2c8fa95405"
    },
    {
      "id": 4215490862,
      "node_id": "PRR_kwDOSNUxQM77Q0ku",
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
      "body": "\n### 💡 Codex Review\n\nHere are some automated review suggestions for this pull request.\n\n**Reviewed commit:** `7b1f996e6d`\n    \n\n<details> <summary>ℹ️ About Codex in GitHub</summary>\n<br/>\n\n[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you\n- Open a pull request for review\n- Mark a draft as ready\n- Comment \"@codex review\".\n\nIf Codex has suggestions, it will comment; otherwise it will react with 👍.\n\n\n\n\nCodex can also answer questions or update the PR. Try commenting \"@codex address that feedback\".\n            \n</details>",
      "state": "COMMENTED",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/242#pullrequestreview-4215490862",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/242",
      "author_association": "NONE",
      "_links": {
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/242#pullrequestreview-4215490862"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/242"
        }
      },
      "submitted_at": "2026-05-02T20:40:32Z",
      "commit_id": "7b1f996e6d4e47d98e5f7d81380b6f1290c8bf96"
    },
    {
      "id": 4215494048,
      "node_id": "PRR_kwDOSNUxQM77Q1Wg",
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
      "body": "\n### 💡 Codex Review\n\nHere are some automated review suggestions for this pull request.\n\n**Reviewed commit:** `fe181d9f93`\n    \n\n<details> <summary>ℹ️ About Codex in GitHub</summary>\n<br/>\n\n[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you\n- Open a pull request for review\n- Mark a draft as ready\n- Comment \"@codex review\".\n\nIf Codex has suggestions, it will comment; otherwise it will react with 👍.\n\n\n\n\nCodex can also answer questions or update the PR. Try commenting \"@codex address that feedback\".\n            \n</details>",
      "state": "COMMENTED",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/242#pullrequestreview-4215494048",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/242",
      "author_association": "NONE",
      "_links": {
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/242#pullrequestreview-4215494048"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/242"
        }
      },
      "submitted_at": "2026-05-02T20:44:27Z",
      "commit_id": "fe181d9f93325d45355612391b8dacde130633c3"
    },
    {
      "id": 4215497453,
      "node_id": "PRR_kwDOSNUxQM77Q2Lt",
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
      "body": "\n### 💡 Codex Review\n\nHere are some automated review suggestions for this pull request.\n\n**Reviewed commit:** `fe181d9f93`\n    \n\n<details> <summary>ℹ️ About Codex in GitHub</summary>\n<br/>\n\n[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you\n- Open a pull request for review\n- Mark a draft as ready\n- Comment \"@codex review\".\n\nIf Codex has suggestions, it will comment; otherwise it will react with 👍.\n\n\n\n\nCodex can also answer questions or update the PR. Try commenting \"@codex address that feedback\".\n            \n</details>",
      "state": "COMMENTED",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/242#pullrequestreview-4215497453",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/242",
      "author_association": "NONE",
      "_links": {
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/242#pullrequestreview-4215497453"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/242"
        }
      },
      "submitted_at": "2026-05-02T20:48:12Z",
      "commit_id": "fe181d9f93325d45355612391b8dacde130633c3"
    },
    {
      "id": 4215514850,
      "node_id": "PRR_kwDOSNUxQM77Q6bi",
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
      "body": "\n### 💡 Codex Review\n\nHere are some automated review suggestions for this pull request.\n\n**Reviewed commit:** `cf3166ef3a`\n    \n\n<details> <summary>ℹ️ About Codex in GitHub</summary>\n<br/>\n\n[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you\n- Open a pull request for review\n- Mark a draft as ready\n- Comment \"@codex review\".\n\nIf Codex has suggestions, it will comment; otherwise it will react with 👍.\n\n\n\n\nCodex can also answer questions or update the PR. Try commenting \"@codex address that feedback\".\n            \n</details>",
      "state": "COMMENTED",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/242#pullrequestreview-4215514850",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/242",
      "author_association": "NONE",
      "_links": {
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/242#pullrequestreview-4215514850"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/242"
        }
      },
      "submitted_at": "2026-05-02T21:08:53Z",
      "commit_id": "cf3166ef3a0fde7b5f3eb3a4f3f3e53fb965442a"
    }
  ],
  "reviewComments": [
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3177188788",
      "pull_request_review_id": 4215485161,
      "id": 3177188788,
      "node_id": "PRRC_kwDOSNUxQM69YA20",
      "diff_hunk": "@@ -128,6 +130,23 @@ const report = checkReleaseReadiness({\n   qualitySignals,\n });\n \n+// Prevention E from #233 — emit a non-blocking warning when the most\n+// recent Release is immutable (heuristic: Repo Setting \"Immutable\n+// releases\" is on). Surface as a GitHub Actions `::warning::` annotation\n+// so dispatch operators see it inline; also write to stderr for local\n+// CLI invocations. The probe never adds to `report.diagnostics` so it\n+// cannot fail the gate (the v0.5.0 incident showed the setting is not\n+// always operator-controlled — failing closed could block legitimate\n+// dispatches). The probe is skipped under `--json` to keep the JSON\n+// contract clean for downstream consumers; `--json` callers can run\n+// the API call themselves if they want the signal.\n+if (!process.argv.includes(\"--json\")) {",
      "path": "scripts/check-release-readiness.ts",
      "commit_id": "29a02a9975780c41613d0af0aa6c7c2c8fa95405",
      "original_commit_id": "29a02a9975780c41613d0af0aa6c7c2c8fa95405",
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
      "body": "**<sub><sub>![P1 Badge](https://img.shields.io/badge/P1-orange?style=flat)</sub></sub>  Run immutable-release probe even in JSON mode**\n\nThis guard disables the new immutable-release probe whenever `--json` is passed, but the release pipeline invokes this script as `npm run check:release-readiness -- --json` in `.github/workflows/release.yml` (step “Readiness — Layer 1”, line 107). In the production dispatch path, that means `checkRepoImmutableSetting` never runs and no `RELEASE_READINESS_IMMUTABLE_REPO` warning is emitted, so the prevention added by this commit is effectively bypassed for real releases.\n\nUseful? React with 👍 / 👎.",
      "created_at": "2026-05-02T20:35:16Z",
      "updated_at": "2026-05-02T20:35:16Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/242#discussion_r3177188788",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/242",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3177188788"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/242#discussion_r3177188788"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/242"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3177188788/reactions",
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
      "original_line": 143,
      "side": "RIGHT",
      "author_association": "NONE",
      "original_position": 24,
      "position": 1,
      "subject_type": "line"
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3177195597",
      "pull_request_review_id": 4215490862,
      "id": 3177195597,
      "node_id": "PRRC_kwDOSNUxQM69YChN",
      "diff_hunk": "@@ -182,6 +203,47 @@ function realGit(): GitInterface {\n   };\n }\n \n+function realGitHub(): GitHubInterface {\n+  return {\n+    latestReleaseImmutable(): boolean | null {\n+      // `gh api repos/{owner}/{repo}/releases?per_page=1` returns an array\n+      // of the most recent Releases (newest first). The `immutable` flag\n+      // on entry [0] is the heuristic for whether the repo's Immutable\n+      // Releases setting is on — see `checkRepoImmutableSetting` for why\n+      // the heuristic is necessary. Empty array (no releases yet) and any\n+      // gh / API error fail quiet to `null` — the warning is informational,\n+      // not a gate, so a missing signal must not block dispatch.\n+      //\n+      // GITHUB_REPOSITORY is set on every workflow run; locally, gh's\n+      // default repo (configured via `gh repo set-default` or the current\n+      // git remote) is used implicitly.\n+      try {\n+        const out = execFileSync(\n+          \"gh\",\n+          [\n+            \"api\",\n+            \"repos/{owner}/{repo}/releases?per_page=1\",",
      "path": "scripts/check-release-readiness.ts",
      "commit_id": "7b1f996e6d4e47d98e5f7d81380b6f1290c8bf96",
      "original_commit_id": "7b1f996e6d4e47d98e5f7d81380b6f1290c8bf96",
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
      "body": "**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Use latest published release endpoint for immutable probe**\n\n`repos/{owner}/{repo}/releases?per_page=1` does not guarantee a published release: GitHub’s List releases API includes draft entries for callers with push access, and this workflow runs with write permissions. If a draft (or other non-final release) is most recent, `.[0].immutable` can be `false` even when the latest published release is immutable, so the new warning is silently skipped in exactly the scenario this probe is meant to catch. Use `repos/{owner}/{repo}/releases/latest` or explicitly filter out drafts before reading `immutable`.\n\nUseful? React with 👍 / 👎.",
      "created_at": "2026-05-02T20:40:32Z",
      "updated_at": "2026-05-02T20:40:32Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/242#discussion_r3177195597",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/242",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3177195597"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/242#discussion_r3177195597"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/242"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3177195597/reactions",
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
      "original_line": 225,
      "side": "RIGHT",
      "author_association": "NONE",
      "original_position": 59,
      "position": 1,
      "subject_type": "line"
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3177199894",
      "pull_request_review_id": 4215494048,
      "id": 3177199894,
      "node_id": "PRRC_kwDOSNUxQM69YDkW",
      "diff_hunk": "@@ -182,6 +203,49 @@ function realGit(): GitInterface {\n   };\n }\n \n+function realGitHub(): GitHubInterface {\n+  return {\n+    immutableReleasesEnabled(): boolean | null {\n+      // `gh api repos/{owner}/{repo}/immutable-releases` returns\n+      // `{enabled: bool, enforced_by_owner: bool}`. The setting is on if\n+      // either flag is true (org-level enforcement counts even when the\n+      // repo's own toggle is off).\n+      //\n+      // Endpoint not found (older GitHub instances), API access denied\n+      // (token lacks scope), or any network error fail quiet to `null` —\n+      // the warning is informational, not a gate, so a missing signal\n+      // must not block dispatch.\n+      //\n+      // GITHUB_REPOSITORY is set on every workflow run; locally, gh's\n+      // default repo (configured via `gh repo set-default` or the current\n+      // git remote) is used implicitly.\n+      try {\n+        const out = execFileSync(\n+          \"gh\",\n+          [\n+            \"api\",\n+            \"repos/{owner}/{repo}/immutable-releases\",",
      "path": "scripts/check-release-readiness.ts",
      "commit_id": "fe181d9f93325d45355612391b8dacde130633c3",
      "original_commit_id": "fe181d9f93325d45355612391b8dacde130633c3",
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
      "body": "**<sub><sub>![P1 Badge](https://img.shields.io/badge/P1-orange?style=flat)</sub></sub>  Provide GH_TOKEN before invoking `gh api` probe**\n\nThis probe calls `gh api` without passing any token, but the release workflow step that runs this script (`.github/workflows/release.yml`, \"Readiness — Layer 1\", lines 101-107) also does not set `GH_TOKEN`. GitHub’s \"Using GitHub CLI in workflows\" docs state each step using `gh` must set `GH_TOKEN`; without it, `gh api` fails and this function returns `null` from the catch block, so the immutable-release warning is silently skipped in the actual dispatch path the check is meant to protect.\n\nUseful? React with 👍 / 👎.",
      "created_at": "2026-05-02T20:44:27Z",
      "updated_at": "2026-05-02T20:44:27Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/242#discussion_r3177199894",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/242",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3177199894"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/242#discussion_r3177199894"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/242"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3177199894/reactions",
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
      "original_start_line": 223,
      "start_side": "RIGHT",
      "line": null,
      "original_line": 227,
      "side": "RIGHT",
      "author_association": "NONE",
      "original_position": 61,
      "position": 1,
      "subject_type": "line"
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3177203938",
      "pull_request_review_id": 4215497453,
      "id": 3177203938,
      "node_id": "PRRC_kwDOSNUxQM69YEji",
      "diff_hunk": "@@ -182,6 +203,49 @@ function realGit(): GitInterface {\n   };\n }\n \n+function realGitHub(): GitHubInterface {\n+  return {\n+    immutableReleasesEnabled(): boolean | null {\n+      // `gh api repos/{owner}/{repo}/immutable-releases` returns\n+      // `{enabled: bool, enforced_by_owner: bool}`. The setting is on if\n+      // either flag is true (org-level enforcement counts even when the\n+      // repo's own toggle is off).\n+      //\n+      // Endpoint not found (older GitHub instances), API access denied\n+      // (token lacks scope), or any network error fail quiet to `null` —\n+      // the warning is informational, not a gate, so a missing signal\n+      // must not block dispatch.\n+      //\n+      // GITHUB_REPOSITORY is set on every workflow run; locally, gh's\n+      // default repo (configured via `gh repo set-default` or the current\n+      // git remote) is used implicitly.\n+      try {\n+        const out = execFileSync(\n+          \"gh\",\n+          [\n+            \"api\",\n+            \"repos/{owner}/{repo}/immutable-releases\",\n+            \"--jq\",\n+            \".enabled or (.enforced_by_owner // false)\",\n+          ],\n+          {\n+            cwd: repoRoot,\n+            encoding: \"utf8\",\n+            windowsHide: true,\n+            stdio: [\"ignore\", \"pipe\", \"ignore\"],\n+          },\n+        );\n+        const trimmed = out.trim();\n+        if (trimmed === \"true\") return true;\n+        if (trimmed === \"false\") return false;\n+        return null;\n+      } catch {\n+        return null;",
      "path": "scripts/check-release-readiness.ts",
      "commit_id": "fe181d9f93325d45355612391b8dacde130633c3",
      "original_commit_id": "fe181d9f93325d45355612391b8dacde130633c3",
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
      "body": "**<sub><sub>![P1 Badge](https://img.shields.io/badge/P1-orange?style=flat)</sub></sub>  Surface unauthorized immutable-release probes**\n\nDo not treat every `gh api` failure as a quiet `null` here: in this repo’s release workflow, `GH_TOKEN` is `secrets.GITHUB_TOKEN` with only `contents`/`packages` permissions, while `GET /repos/{owner}/{repo}/immutable-releases` requires admin-level repository access. In that common dispatch path, the probe will fail and this catch suppresses it, so the new prevention warning never appears even when immutable releases are enabled, leaving operators with a false sense that the check is active.\n\nUseful? React with 👍 / 👎.",
      "created_at": "2026-05-02T20:48:13Z",
      "updated_at": "2026-05-02T20:48:13Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/242#discussion_r3177203938",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/242",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3177203938"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/242#discussion_r3177203938"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/242"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3177203938/reactions",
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
      "original_start_line": 242,
      "start_side": "RIGHT",
      "line": null,
      "original_line": 243,
      "side": "RIGHT",
      "author_association": "NONE",
      "original_position": 77,
      "position": 1,
      "subject_type": "line"
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3177224772",
      "pull_request_review_id": 4215514850,
      "id": 3177224772,
      "node_id": "PRRC_kwDOSNUxQM69YJpE",
      "diff_hunk": "@@ -182,6 +203,67 @@ function realGit(): GitInterface {\n   };\n }\n \n+function realGitHub(): GitHubInterface {\n+  return {\n+    immutableReleasesEnabled(): boolean | null {\n+      // `gh api repos/{owner}/{repo}/immutable-releases` returns\n+      // `{enabled: bool, enforced_by_owner: bool}`. The setting is on if\n+      // either flag is true (org-level enforcement counts even when the\n+      // repo's own toggle is off).\n+      //\n+      // Failure handling distinguishes three cases (Codex P1 round 3 on\n+      // PR #242 — the bare `catch { return null }` would silently\n+      // swallow auth / permission errors and the warning would never\n+      // fire in production):\n+      //\n+      //   - Endpoint missing (404 — older GitHub instance) → `null`,\n+      //     fail quiet. The warning was never going to be authoritative\n+      //     on a host without the endpoint.\n+      //   - Auth / permission failure (401, 403) → return `true`. The\n+      //     setting MIGHT be on; we cannot tell. Surface the warning\n+      //     instead of staying silent so the operator does not get a\n+      //     false sense the probe ran cleanly.\n+      //   - Anything else (network blip, parse error) → `null`, fail\n+      //     quiet. Transient errors should not pollute the warning.\n+      //\n+      // GITHUB_REPOSITORY is set on every workflow run; locally, gh's\n+      // default repo (configured via `gh repo set-default` or the current\n+      // git remote) is used implicitly.\n+      let out: string;\n+      try {\n+        out = execFileSync(\n+          \"gh\",\n+          [\n+            \"api\",\n+            \"repos/{owner}/{repo}/immutable-releases\",\n+            \"--jq\",\n+            \".enabled or (.enforced_by_owner // false)\",\n+          ],\n+          {\n+            cwd: repoRoot,\n+            encoding: \"utf8\",\n+            windowsHide: true,\n+            stdio: [\"ignore\", \"pipe\", \"pipe\"],\n+          },\n+        );\n+      } catch (err) {\n+        const stderr = String((err as { stderr?: Buffer | string }).stderr ?? \"\");\n+        // 401 / 403 mean the probe could not verify the setting — the\n+        // safe default is \"warn anyway\" so operators do not act on a\n+        // silent skip.\n+        if (/HTTP 401|HTTP 403|Bad credentials|Resource not accessible/i.test(stderr)) {\n+          return true;",
      "path": "scripts/check-release-readiness.ts",
      "commit_id": "cf3166ef3a0fde7b5f3eb3a4f3f3e53fb965442a",
      "original_commit_id": "cf3166ef3a0fde7b5f3eb3a4f3f3e53fb965442a",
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
      "body": "**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Do not coerce 403 probe failures to immutable enabled**\n\nReturning `true` on `HTTP 401/403` makes the immutable-releases warning fire even when the setting is actually off, because this workflow only grants `contents`/`packages` permissions (`.github/workflows/release.yml`) and the immutable-releases endpoint requires repository administration read access. In that common dispatch context, `gh api repos/{owner}/{repo}/immutable-releases` will return `Resource not accessible by integration`, so this branch produces a persistent false positive and trains operators to ignore the warning signal.\n\nUseful? React with 👍 / 👎.",
      "created_at": "2026-05-02T21:08:53Z",
      "updated_at": "2026-05-02T21:08:53Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/242#discussion_r3177224772",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/242",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3177224772"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/242#discussion_r3177224772"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/242"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3177224772/reactions",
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
      "original_start_line": 254,
      "start_side": "RIGHT",
      "line": null,
      "original_line": 255,
      "side": "RIGHT",
      "author_association": "NONE",
      "original_position": 89,
      "position": 1,
      "subject_type": "line"
    }
  ]
}
```

</details>
