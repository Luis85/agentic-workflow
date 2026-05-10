---
number: 170
kind: pull-request
type: pull-request
type_locked: false
title: "feat(v04): T-V04-012 v0.5 release-quality handoff"
aliases:
  - "feat(v04): T-V04-012 v0.5 release-quality handoff"
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/170
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-05-01T20:34:17Z
updated_at: 2026-05-01T21:02:30Z
closed_at: 2026-05-01T21:02:29Z
comments_count: 5
events_count: 19
locked: false
feature_slug: null
stage: null
roadmap_status: cancelled
draft: false
merged: true
merged_at: 2026-05-01T21:02:29Z
merge_commit_sha: a55a7cf7f5da42db0f1f3a87c2128dd648c2a38f
base_ref: main
head_ref: feat/v04-t012-v05-handoff
review_count: 4
review_comments_count: 6
commit_count: 5
changed_files: 3
additions: 297
deletions: 1
tags:
  - kind/pull-request
  - type/pull-request
  - status/cancelled
---

# feat(v04): T-V04-012 v0.5 release-quality handoff

Source: https://github.com/Luis85/agentic-workflow/pull/170

## Body

## Summary

- Document the consumption contract for the four machine-readable quality signals v0.5 release-readiness must read before any GitHub Release or GitHub Package publish: `npm run quality:metrics --json` (QualityMetrics shape and per-field blocker rules), `--save` snapshot directory layout with `compareQualityMetrics` trend deltas, `npm run doctor` exit-code semantics, `npm run verify` exit-code semantics.
- Pick option 2 — doc lives at `specs/version-0-5-plan/v04-handoff.md` rather than expanding v0.4 `release-notes.md` §Validation baseline for v0.5. The consumption contract is forward-looking and belongs alongside its v0.5 consumers; v0.4 release notes stay scoped to what v0.4 ships. Decision rationale recorded in `specs/version-0-4-plan/implementation-log.md` §Task T-V04-012.
- Defer T-V04-009 final close (README §Roadmap flip, `docs/specorator.md` v0.4 refs, final §Changes cross-check, frontmatter `status: complete`) to a follow-up PR alongside the v0.4 release tag. These are release-time operations; the v0.4 tag has not been cut. Stage 10 stays `in-progress` until that PR lands.

Satisfies REQ-V04-009 (Expose release-quality signals for v0.5), NFR-V04-005 (machine-readability), SPEC-V04-008 (Release-quality output).

## Files

- `specs/version-0-5-plan/v04-handoff.md` (new) — the consumption contract.
- `specs/version-0-4-plan/implementation-log.md` — appended §Task T-V04-012 with the location decision, edits, traceability, and the explicit T-V04-009 deferral.
- `specs/version-0-4-plan/workflow-state.md` — T-V04-012 closeout hand-off note; `last_updated` and `last_agent` refreshed.

No changes to `release-notes.md` — handoff doc adds no new release-time verification commands; T-V04-011 already exercised the four signals end-to-end.

## Test plan

- [x] `npm ci` — exit 0 in fresh worktree.
- [x] `npm run verify` — `verify: ok in 18.1s`. All bundled checks pass including `check:traceability` (no cross-feature ID leaks; the handoff doc deliberately uses prose / file paths for v0.5 IDs in v0.4 narrative artifacts per `docs/pr-ci-gate.md` §Cross-feature ID references in narrative).
- [x] Manually re-read `specs/version-0-5-plan/v04-handoff.md` against `scripts/lib/quality-metrics.ts` types — every JSON shape claim matches the source.
- [x] Manually re-read against `docs/pr-ci-gate.md` and `docs/quality-metrics.md` — no duplication; cross-links only.

🤖 Generated with [Claude Code](https://claude.com/claude-code)

## Comments

### Comment 4361546135

- Author: Luis85
- Created: 2026-05-01T20:42:10Z
- Updated: 2026-05-01T20:42:10Z
- URL: https://github.com/Luis85/agentic-workflow/pull/170#issuecomment-4361546135

@codex review - addressed both P2 findings in df531f7:

**Round 1 fixes:**

1. **`signals.activeBlockers` / `signals.openClarifications` cardinality** — corrected. The handoff doc previously claimed one entry per unresolved line item, which would have caused v0.5 release-readiness to systematically undercount. The doc now states: arrays are one entry per *workflow* that has any unresolved items (formatted `<feature> (<workflow-state path>)`); for *item* cardinality, sum `workflows[].blockers` / `workflows[].openClarifications` (the integer fields on `WorkflowMetric`). The blocker-rule table now references both forms so v0.5 can pick the one matching the gate it is enforcing.

2. **`summary.maturity.level` range** — widened from `1..5` to `0..5`. `maturityLevels[0]` (`Uninstrumented`) is reachable when no workflow evidence exists (first-run / new-scope cases). v0.5 schema validation against the prior `1..5` range would have rejected valid snapshots. The `< 3` blocker rule already covers level 0; the doc now makes that explicit so first-run hard-blocks are not surprising.

### Comment 4361569864

- Author: Luis85
- Created: 2026-05-01T20:47:57Z
- Updated: 2026-05-01T20:47:57Z
- URL: https://github.com/Luis85/agentic-workflow/pull/170#issuecomment-4361569864

@codex review - addressed round 2 P2 finding in f0dbab8.

**Round 2 fix:**

`doctor` advisory tier — the doc previously claimed "no advisory tier" and "every doctor task is part of the gate", but `scripts/doctor.ts` lines 36–46 only counts `fail` results when computing the exit code. `warn` results print to stdout but do not affect exit. Several checks emit `warn` (dependency readiness, branch divergence, worktree hygiene, dirty working tree). A literal v0.5 implementation of the prior contract would have blocked publish on advisory hygiene warnings that current tooling does not gate on.

Corrections:
- Exit-code table distinguishes "no `fail`" (warns allowed) from "at least one `fail`".
- New three-tier status table: `pass` / `warn` / `fail` with effect on exit and v0.5 action.
- Per-check status table — Node / verify / workflow contract are fail-tier; branch / working tree / worktree / dependency are warn-tier (with the specific `branchReadinessCheck` fail edge cases — no upstream / git error).
- Blocker-rule table replaces the "no advisory tier" claim: exit non-zero blocks; exit 0 with `warn` lines surfaces in release notes only by default; v0.5 owns the policy if it elects to elevate any specific warning to a gate.
- Operator-waiver caveat reframed: `fail` exits trace to broken gate / contract and are not defensibly waivable; warns do not need waiving because they do not block.

### Comment 4361595292

- Author: Luis85
- Created: 2026-05-01T20:54:08Z
- Updated: 2026-05-01T20:54:08Z
- URL: https://github.com/Luis85/agentic-workflow/pull/170#issuecomment-4361595292

@codex review - addressed round 3 P2 finding in 164923b.

**Round 3 fix:**

Branch readiness status — round 2 listed `branchReadinessCheck` as returning `fail` for "no upstream / git error", but `checkGitBranch` in `scripts/doctor.ts` lines 81–83 returns `pass` when `git rev-parse @{u}` fails. The topic-branch-without-upstream case is intentionally non-blocking (it is the normal state of a freshly created topic branch). Only `git branch --show-current` failing — i.e. not in a git checkout at all — returns `fail`.

Doc now states the actual fail edge case (only the not-a-git-checkout case), notes that no-upstream returns `pass`, and notes that divergence vs. upstream returns `warn`. v0.5 release-readiness now sees the same signal the tooling actually emits.

Per-edge-case verification against `scripts/doctor.ts` `checkGitBranch`:
- `branch.status !== 0` -> fail "not in a git checkout"
- `upstream.status !== 0` -> pass "<branch> -> no upstream"
- `counts.status !== 0` -> fail "could not compare branch with upstream"
- otherwise -> `branchReadinessCheck` pass / warn

### Comment 4361616165

- Author: Luis85
- Created: 2026-05-01T20:59:15Z
- Updated: 2026-05-01T20:59:15Z
- URL: https://github.com/Luis85/agentic-workflow/pull/170#issuecomment-4361616165

@codex review - addressed round 4 findings in 9df053b.

**Round 4 fixes:**

P2 — branch readiness fail edge cases. Round 3 missed integration-branch-ahead. Doc now lists the three real `fail` cases:
1. Not in a git checkout (`git branch --show-current` fails).
2. Cannot compare HEAD with upstream (`git rev-list` fails).
3. Integration branch (`main` / `develop`) with `ahead > 0` (`scripts/lib/doctor.ts` lines 164–170 — the publish blocker).

`warn` covers behind-upstream and topic-branch-ahead. `pass` is the topic-branch-no-upstream case. v0.5 release-readiness now sees the integration-branch-ahead block as the real publish blocker it is.

P3 — maturity level names. Round 1 had `1 Initial`, `2 Repeatable`. Actual emitted names per `scripts/lib/quality-metrics.ts` lines 456 / 462 are `Documented` and `Managed`. Corrected; full 0..5 level/name mapping cross-linked to `docs/quality-metrics.md` so this doc does not duplicate it. v0.5 assertions on both level + name from the JSON payload now match the shipped schema.

### Comment 4361622635

- Author: chatgpt-codex-connector[bot]
- Created: 2026-05-01T21:00:50Z
- Updated: 2026-05-01T21:00:50Z
- URL: https://github.com/Luis85/agentic-workflow/pull/170#issuecomment-4361622635

Codex Review: Didn't find any major issues. Nice work!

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
    "id": 25083760338,
    "node_id": "REFE_lADOSNUxQM8AAAABBERF7s8AAAAF1xvO0g",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25083760338",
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
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/170",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/170/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/170/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/170/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/170",
      "id": 4366550510,
      "node_id": "PR_kwDOSNUxQM7Xhrza",
      "number": 170,
      "title": "feat(v04): T-V04-012 v0.5 release-quality handoff",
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
      "created_at": "2026-05-01T20:34:17Z",
      "updated_at": "2026-05-01T21:02:30Z",
      "closed_at": "2026-05-01T21:02:29Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/170",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/170",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/170.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/170.patch",
        "merged_at": "2026-05-01T21:02:29Z"
      },
      "body": "## Summary\n\n- Document the consumption contract for the four machine-readable quality signals v0.5 release-readiness must read before any GitHub Release or GitHub Package publish: `npm run quality:metrics --json` (QualityMetrics shape and per-field blocker rules), `--save` snapshot directory layout with `compareQualityMetrics` trend deltas, `npm run doctor` exit-code semantics, `npm run verify` exit-code semantics.\n- Pick option 2 — doc lives at `specs/version-0-5-plan/v04-handoff.md` rather than expanding v0.4 `release-notes.md` §Validation baseline for v0.5. The consumption contract is forward-looking and belongs alongside its v0.5 consumers; v0.4 release notes stay scoped to what v0.4 ships. Decision rationale recorded in `specs/version-0-4-plan/implementation-log.md` §Task T-V04-012.\n- Defer T-V04-009 final close (README §Roadmap flip, `docs/specorator.md` v0.4 refs, final §Changes cross-check, frontmatter `status: complete`) to a follow-up PR alongside the v0.4 release tag. These are release-time operations; the v0.4 tag has not been cut. Stage 10 stays `in-progress` until that PR lands.\n\nSatisfies REQ-V04-009 (Expose release-quality signals for v0.5), NFR-V04-005 (machine-readability), SPEC-V04-008 (Release-quality output).\n\n## Files\n\n- `specs/version-0-5-plan/v04-handoff.md` (new) — the consumption contract.\n- `specs/version-0-4-plan/implementation-log.md` — appended §Task T-V04-012 with the location decision, edits, traceability, and the explicit T-V04-009 deferral.\n- `specs/version-0-4-plan/workflow-state.md` — T-V04-012 closeout hand-off note; `last_updated` and `last_agent` refreshed.\n\nNo changes to `release-notes.md` — handoff doc adds no new release-time verification commands; T-V04-011 already exercised the four signals end-to-end.\n\n## Test plan\n\n- [x] `npm ci` — exit 0 in fresh worktree.\n- [x] `npm run verify` — `verify: ok in 18.1s`. All bundled checks pass including `check:traceability` (no cross-feature ID leaks; the handoff doc deliberately uses prose / file paths for v0.5 IDs in v0.4 narrative artifacts per `docs/pr-ci-gate.md` §Cross-feature ID references in narrative).\n- [x] Manually re-read `specs/version-0-5-plan/v04-handoff.md` against `scripts/lib/quality-metrics.ts` types — every JSON shape claim matches the source.\n- [x] Manually re-read against `docs/pr-ci-gate.md` and `docs/quality-metrics.md` — no duplication; cross-links only.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/170/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/170/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25083630754,
    "node_id": "REFE_lADOSNUxQM8AAAABBERF7s8AAAAF1xnUog",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25083630754",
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
    "created_at": "2026-05-01T21:40:00Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/170",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/170/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/170/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/170/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/170",
      "id": 4366550510,
      "node_id": "PR_kwDOSNUxQM7Xhrza",
      "number": 170,
      "title": "feat(v04): T-V04-012 v0.5 release-quality handoff",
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
      "created_at": "2026-05-01T20:34:17Z",
      "updated_at": "2026-05-01T21:02:30Z",
      "closed_at": "2026-05-01T21:02:29Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/170",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/170",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/170.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/170.patch",
        "merged_at": "2026-05-01T21:02:29Z"
      },
      "body": "## Summary\n\n- Document the consumption contract for the four machine-readable quality signals v0.5 release-readiness must read before any GitHub Release or GitHub Package publish: `npm run quality:metrics --json` (QualityMetrics shape and per-field blocker rules), `--save` snapshot directory layout with `compareQualityMetrics` trend deltas, `npm run doctor` exit-code semantics, `npm run verify` exit-code semantics.\n- Pick option 2 — doc lives at `specs/version-0-5-plan/v04-handoff.md` rather than expanding v0.4 `release-notes.md` §Validation baseline for v0.5. The consumption contract is forward-looking and belongs alongside its v0.5 consumers; v0.4 release notes stay scoped to what v0.4 ships. Decision rationale recorded in `specs/version-0-4-plan/implementation-log.md` §Task T-V04-012.\n- Defer T-V04-009 final close (README §Roadmap flip, `docs/specorator.md` v0.4 refs, final §Changes cross-check, frontmatter `status: complete`) to a follow-up PR alongside the v0.4 release tag. These are release-time operations; the v0.4 tag has not been cut. Stage 10 stays `in-progress` until that PR lands.\n\nSatisfies REQ-V04-009 (Expose release-quality signals for v0.5), NFR-V04-005 (machine-readability), SPEC-V04-008 (Release-quality output).\n\n## Files\n\n- `specs/version-0-5-plan/v04-handoff.md` (new) — the consumption contract.\n- `specs/version-0-4-plan/implementation-log.md` — appended §Task T-V04-012 with the location decision, edits, traceability, and the explicit T-V04-009 deferral.\n- `specs/version-0-4-plan/workflow-state.md` — T-V04-012 closeout hand-off note; `last_updated` and `last_agent` refreshed.\n\nNo changes to `release-notes.md` — handoff doc adds no new release-time verification commands; T-V04-011 already exercised the four signals end-to-end.\n\n## Test plan\n\n- [x] `npm ci` — exit 0 in fresh worktree.\n- [x] `npm run verify` — `verify: ok in 18.1s`. All bundled checks pass including `check:traceability` (no cross-feature ID leaks; the handoff doc deliberately uses prose / file paths for v0.5 IDs in v0.4 narrative artifacts per `docs/pr-ci-gate.md` §Cross-feature ID references in narrative).\n- [x] Manually re-read `specs/version-0-5-plan/v04-handoff.md` against `scripts/lib/quality-metrics.ts` types — every JSON shape claim matches the source.\n- [x] Manually re-read against `docs/pr-ci-gate.md` and `docs/quality-metrics.md` — no duplication; cross-links only.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/170/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/170/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25082806036,
    "node_id": "HRDE_lADOSNUxQM8AAAABBERF7s8AAAAF1w0_FA",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25082806036",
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
    "created_at": "2026-05-01T21:02:30Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/170",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/170/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/170/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/170/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/170",
      "id": 4366550510,
      "node_id": "PR_kwDOSNUxQM7Xhrza",
      "number": 170,
      "title": "feat(v04): T-V04-012 v0.5 release-quality handoff",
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
      "created_at": "2026-05-01T20:34:17Z",
      "updated_at": "2026-05-01T21:02:30Z",
      "closed_at": "2026-05-01T21:02:29Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/170",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/170",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/170.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/170.patch",
        "merged_at": "2026-05-01T21:02:29Z"
      },
      "body": "## Summary\n\n- Document the consumption contract for the four machine-readable quality signals v0.5 release-readiness must read before any GitHub Release or GitHub Package publish: `npm run quality:metrics --json` (QualityMetrics shape and per-field blocker rules), `--save` snapshot directory layout with `compareQualityMetrics` trend deltas, `npm run doctor` exit-code semantics, `npm run verify` exit-code semantics.\n- Pick option 2 — doc lives at `specs/version-0-5-plan/v04-handoff.md` rather than expanding v0.4 `release-notes.md` §Validation baseline for v0.5. The consumption contract is forward-looking and belongs alongside its v0.5 consumers; v0.4 release notes stay scoped to what v0.4 ships. Decision rationale recorded in `specs/version-0-4-plan/implementation-log.md` §Task T-V04-012.\n- Defer T-V04-009 final close (README §Roadmap flip, `docs/specorator.md` v0.4 refs, final §Changes cross-check, frontmatter `status: complete`) to a follow-up PR alongside the v0.4 release tag. These are release-time operations; the v0.4 tag has not been cut. Stage 10 stays `in-progress` until that PR lands.\n\nSatisfies REQ-V04-009 (Expose release-quality signals for v0.5), NFR-V04-005 (machine-readability), SPEC-V04-008 (Release-quality output).\n\n## Files\n\n- `specs/version-0-5-plan/v04-handoff.md` (new) — the consumption contract.\n- `specs/version-0-4-plan/implementation-log.md` — appended §Task T-V04-012 with the location decision, edits, traceability, and the explicit T-V04-009 deferral.\n- `specs/version-0-4-plan/workflow-state.md` — T-V04-012 closeout hand-off note; `last_updated` and `last_agent` refreshed.\n\nNo changes to `release-notes.md` — handoff doc adds no new release-time verification commands; T-V04-011 already exercised the four signals end-to-end.\n\n## Test plan\n\n- [x] `npm ci` — exit 0 in fresh worktree.\n- [x] `npm run verify` — `verify: ok in 18.1s`. All bundled checks pass including `check:traceability` (no cross-feature ID leaks; the handoff doc deliberately uses prose / file paths for v0.5 IDs in v0.4 narrative artifacts per `docs/pr-ci-gate.md` §Cross-feature ID references in narrative).\n- [x] Manually re-read `specs/version-0-5-plan/v04-handoff.md` against `scripts/lib/quality-metrics.ts` types — every JSON shape claim matches the source.\n- [x] Manually re-read against `docs/pr-ci-gate.md` and `docs/quality-metrics.md` — no duplication; cross-links only.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/170/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/170/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25082805495,
    "node_id": "CE_lADOSNUxQM8AAAABBERF7s8AAAAF1w089w",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25082805495",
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
    "created_at": "2026-05-01T21:02:29Z",
    "state_reason": null,
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/170",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/170/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/170/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/170/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/170",
      "id": 4366550510,
      "node_id": "PR_kwDOSNUxQM7Xhrza",
      "number": 170,
      "title": "feat(v04): T-V04-012 v0.5 release-quality handoff",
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
      "created_at": "2026-05-01T20:34:17Z",
      "updated_at": "2026-05-01T21:02:30Z",
      "closed_at": "2026-05-01T21:02:29Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/170",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/170",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/170.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/170.patch",
        "merged_at": "2026-05-01T21:02:29Z"
      },
      "body": "## Summary\n\n- Document the consumption contract for the four machine-readable quality signals v0.5 release-readiness must read before any GitHub Release or GitHub Package publish: `npm run quality:metrics --json` (QualityMetrics shape and per-field blocker rules), `--save` snapshot directory layout with `compareQualityMetrics` trend deltas, `npm run doctor` exit-code semantics, `npm run verify` exit-code semantics.\n- Pick option 2 — doc lives at `specs/version-0-5-plan/v04-handoff.md` rather than expanding v0.4 `release-notes.md` §Validation baseline for v0.5. The consumption contract is forward-looking and belongs alongside its v0.5 consumers; v0.4 release notes stay scoped to what v0.4 ships. Decision rationale recorded in `specs/version-0-4-plan/implementation-log.md` §Task T-V04-012.\n- Defer T-V04-009 final close (README §Roadmap flip, `docs/specorator.md` v0.4 refs, final §Changes cross-check, frontmatter `status: complete`) to a follow-up PR alongside the v0.4 release tag. These are release-time operations; the v0.4 tag has not been cut. Stage 10 stays `in-progress` until that PR lands.\n\nSatisfies REQ-V04-009 (Expose release-quality signals for v0.5), NFR-V04-005 (machine-readability), SPEC-V04-008 (Release-quality output).\n\n## Files\n\n- `specs/version-0-5-plan/v04-handoff.md` (new) — the consumption contract.\n- `specs/version-0-4-plan/implementation-log.md` — appended §Task T-V04-012 with the location decision, edits, traceability, and the explicit T-V04-009 deferral.\n- `specs/version-0-4-plan/workflow-state.md` — T-V04-012 closeout hand-off note; `last_updated` and `last_agent` refreshed.\n\nNo changes to `release-notes.md` — handoff doc adds no new release-time verification commands; T-V04-011 already exercised the four signals end-to-end.\n\n## Test plan\n\n- [x] `npm ci` — exit 0 in fresh worktree.\n- [x] `npm run verify` — `verify: ok in 18.1s`. All bundled checks pass including `check:traceability` (no cross-feature ID leaks; the handoff doc deliberately uses prose / file paths for v0.5 IDs in v0.4 narrative artifacts per `docs/pr-ci-gate.md` §Cross-feature ID references in narrative).\n- [x] Manually re-read `specs/version-0-5-plan/v04-handoff.md` against `scripts/lib/quality-metrics.ts` types — every JSON shape claim matches the source.\n- [x] Manually re-read against `docs/pr-ci-gate.md` and `docs/quality-metrics.md` — no duplication; cross-links only.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/170/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/170/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25082805467,
    "node_id": "ME_lADOSNUxQM8AAAABBERF7s8AAAAF1w082w",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25082805467",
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
    "commit_id": "a55a7cf7f5da42db0f1f3a87c2128dd648c2a38f",
    "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/a55a7cf7f5da42db0f1f3a87c2128dd648c2a38f",
    "created_at": "2026-05-01T21:02:29Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/170",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/170/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/170/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/170/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/170",
      "id": 4366550510,
      "node_id": "PR_kwDOSNUxQM7Xhrza",
      "number": 170,
      "title": "feat(v04): T-V04-012 v0.5 release-quality handoff",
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
      "created_at": "2026-05-01T20:34:17Z",
      "updated_at": "2026-05-01T21:02:30Z",
      "closed_at": "2026-05-01T21:02:29Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/170",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/170",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/170.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/170.patch",
        "merged_at": "2026-05-01T21:02:29Z"
      },
      "body": "## Summary\n\n- Document the consumption contract for the four machine-readable quality signals v0.5 release-readiness must read before any GitHub Release or GitHub Package publish: `npm run quality:metrics --json` (QualityMetrics shape and per-field blocker rules), `--save` snapshot directory layout with `compareQualityMetrics` trend deltas, `npm run doctor` exit-code semantics, `npm run verify` exit-code semantics.\n- Pick option 2 — doc lives at `specs/version-0-5-plan/v04-handoff.md` rather than expanding v0.4 `release-notes.md` §Validation baseline for v0.5. The consumption contract is forward-looking and belongs alongside its v0.5 consumers; v0.4 release notes stay scoped to what v0.4 ships. Decision rationale recorded in `specs/version-0-4-plan/implementation-log.md` §Task T-V04-012.\n- Defer T-V04-009 final close (README §Roadmap flip, `docs/specorator.md` v0.4 refs, final §Changes cross-check, frontmatter `status: complete`) to a follow-up PR alongside the v0.4 release tag. These are release-time operations; the v0.4 tag has not been cut. Stage 10 stays `in-progress` until that PR lands.\n\nSatisfies REQ-V04-009 (Expose release-quality signals for v0.5), NFR-V04-005 (machine-readability), SPEC-V04-008 (Release-quality output).\n\n## Files\n\n- `specs/version-0-5-plan/v04-handoff.md` (new) — the consumption contract.\n- `specs/version-0-4-plan/implementation-log.md` — appended §Task T-V04-012 with the location decision, edits, traceability, and the explicit T-V04-009 deferral.\n- `specs/version-0-4-plan/workflow-state.md` — T-V04-012 closeout hand-off note; `last_updated` and `last_agent` refreshed.\n\nNo changes to `release-notes.md` — handoff doc adds no new release-time verification commands; T-V04-011 already exercised the four signals end-to-end.\n\n## Test plan\n\n- [x] `npm ci` — exit 0 in fresh worktree.\n- [x] `npm run verify` — `verify: ok in 18.1s`. All bundled checks pass including `check:traceability` (no cross-feature ID leaks; the handoff doc deliberately uses prose / file paths for v0.5 IDs in v0.4 narrative artifacts per `docs/pr-ci-gate.md` §Cross-feature ID references in narrative).\n- [x] Manually re-read `specs/version-0-5-plan/v04-handoff.md` against `scripts/lib/quality-metrics.ts` types — every JSON shape claim matches the source.\n- [x] Manually re-read against `docs/pr-ci-gate.md` and `docs/quality-metrics.md` — no duplication; cross-links only.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/170/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/170/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25082771611,
    "node_id": "SE_lADOSNUxQM8AAAABBERF7s8AAAAF1wy4mw",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25082771611",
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
    "created_at": "2026-05-01T21:00:52Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/170",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/170/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/170/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/170/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/170",
      "id": 4366550510,
      "node_id": "PR_kwDOSNUxQM7Xhrza",
      "number": 170,
      "title": "feat(v04): T-V04-012 v0.5 release-quality handoff",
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
      "created_at": "2026-05-01T20:34:17Z",
      "updated_at": "2026-05-01T21:02:30Z",
      "closed_at": "2026-05-01T21:02:29Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/170",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/170",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/170.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/170.patch",
        "merged_at": "2026-05-01T21:02:29Z"
      },
      "body": "## Summary\n\n- Document the consumption contract for the four machine-readable quality signals v0.5 release-readiness must read before any GitHub Release or GitHub Package publish: `npm run quality:metrics --json` (QualityMetrics shape and per-field blocker rules), `--save` snapshot directory layout with `compareQualityMetrics` trend deltas, `npm run doctor` exit-code semantics, `npm run verify` exit-code semantics.\n- Pick option 2 — doc lives at `specs/version-0-5-plan/v04-handoff.md` rather than expanding v0.4 `release-notes.md` §Validation baseline for v0.5. The consumption contract is forward-looking and belongs alongside its v0.5 consumers; v0.4 release notes stay scoped to what v0.4 ships. Decision rationale recorded in `specs/version-0-4-plan/implementation-log.md` §Task T-V04-012.\n- Defer T-V04-009 final close (README §Roadmap flip, `docs/specorator.md` v0.4 refs, final §Changes cross-check, frontmatter `status: complete`) to a follow-up PR alongside the v0.4 release tag. These are release-time operations; the v0.4 tag has not been cut. Stage 10 stays `in-progress` until that PR lands.\n\nSatisfies REQ-V04-009 (Expose release-quality signals for v0.5), NFR-V04-005 (machine-readability), SPEC-V04-008 (Release-quality output).\n\n## Files\n\n- `specs/version-0-5-plan/v04-handoff.md` (new) — the consumption contract.\n- `specs/version-0-4-plan/implementation-log.md` — appended §Task T-V04-012 with the location decision, edits, traceability, and the explicit T-V04-009 deferral.\n- `specs/version-0-4-plan/workflow-state.md` — T-V04-012 closeout hand-off note; `last_updated` and `last_agent` refreshed.\n\nNo changes to `release-notes.md` — handoff doc adds no new release-time verification commands; T-V04-011 already exercised the four signals end-to-end.\n\n## Test plan\n\n- [x] `npm ci` — exit 0 in fresh worktree.\n- [x] `npm run verify` — `verify: ok in 18.1s`. All bundled checks pass including `check:traceability` (no cross-feature ID leaks; the handoff doc deliberately uses prose / file paths for v0.5 IDs in v0.4 narrative artifacts per `docs/pr-ci-gate.md` §Cross-feature ID references in narrative).\n- [x] Manually re-read `specs/version-0-5-plan/v04-handoff.md` against `scripts/lib/quality-metrics.ts` types — every JSON shape claim matches the source.\n- [x] Manually re-read against `docs/pr-ci-gate.md` and `docs/quality-metrics.md` — no duplication; cross-links only.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/170/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/170/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25082771587,
    "node_id": "MEE_lADOSNUxQM8AAAABBERF7s8AAAAF1wy4gw",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25082771587",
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
    "created_at": "2026-05-01T21:00:52Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/170",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/170/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/170/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/170/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/170",
      "id": 4366550510,
      "node_id": "PR_kwDOSNUxQM7Xhrza",
      "number": 170,
      "title": "feat(v04): T-V04-012 v0.5 release-quality handoff",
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
      "created_at": "2026-05-01T20:34:17Z",
      "updated_at": "2026-05-01T21:02:30Z",
      "closed_at": "2026-05-01T21:02:29Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/170",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/170",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/170.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/170.patch",
        "merged_at": "2026-05-01T21:02:29Z"
      },
      "body": "## Summary\n\n- Document the consumption contract for the four machine-readable quality signals v0.5 release-readiness must read before any GitHub Release or GitHub Package publish: `npm run quality:metrics --json` (QualityMetrics shape and per-field blocker rules), `--save` snapshot directory layout with `compareQualityMetrics` trend deltas, `npm run doctor` exit-code semantics, `npm run verify` exit-code semantics.\n- Pick option 2 — doc lives at `specs/version-0-5-plan/v04-handoff.md` rather than expanding v0.4 `release-notes.md` §Validation baseline for v0.5. The consumption contract is forward-looking and belongs alongside its v0.5 consumers; v0.4 release notes stay scoped to what v0.4 ships. Decision rationale recorded in `specs/version-0-4-plan/implementation-log.md` §Task T-V04-012.\n- Defer T-V04-009 final close (README §Roadmap flip, `docs/specorator.md` v0.4 refs, final §Changes cross-check, frontmatter `status: complete`) to a follow-up PR alongside the v0.4 release tag. These are release-time operations; the v0.4 tag has not been cut. Stage 10 stays `in-progress` until that PR lands.\n\nSatisfies REQ-V04-009 (Expose release-quality signals for v0.5), NFR-V04-005 (machine-readability), SPEC-V04-008 (Release-quality output).\n\n## Files\n\n- `specs/version-0-5-plan/v04-handoff.md` (new) — the consumption contract.\n- `specs/version-0-4-plan/implementation-log.md` — appended §Task T-V04-012 with the location decision, edits, traceability, and the explicit T-V04-009 deferral.\n- `specs/version-0-4-plan/workflow-state.md` — T-V04-012 closeout hand-off note; `last_updated` and `last_agent` refreshed.\n\nNo changes to `release-notes.md` — handoff doc adds no new release-time verification commands; T-V04-011 already exercised the four signals end-to-end.\n\n## Test plan\n\n- [x] `npm ci` — exit 0 in fresh worktree.\n- [x] `npm run verify` — `verify: ok in 18.1s`. All bundled checks pass including `check:traceability` (no cross-feature ID leaks; the handoff doc deliberately uses prose / file paths for v0.5 IDs in v0.4 narrative artifacts per `docs/pr-ci-gate.md` §Cross-feature ID references in narrative).\n- [x] Manually re-read `specs/version-0-5-plan/v04-handoff.md` against `scripts/lib/quality-metrics.ts` types — every JSON shape claim matches the source.\n- [x] Manually re-read against `docs/pr-ci-gate.md` and `docs/quality-metrics.md` — no duplication; cross-links only.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/170/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/170/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25082738516,
    "node_id": "SE_lADOSNUxQM8AAAABBERF7s8AAAAF1ww3VA",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25082738516",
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
    "created_at": "2026-05-01T20:59:17Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/170",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/170/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/170/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/170/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/170",
      "id": 4366550510,
      "node_id": "PR_kwDOSNUxQM7Xhrza",
      "number": 170,
      "title": "feat(v04): T-V04-012 v0.5 release-quality handoff",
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
      "created_at": "2026-05-01T20:34:17Z",
      "updated_at": "2026-05-01T21:02:30Z",
      "closed_at": "2026-05-01T21:02:29Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/170",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/170",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/170.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/170.patch",
        "merged_at": "2026-05-01T21:02:29Z"
      },
      "body": "## Summary\n\n- Document the consumption contract for the four machine-readable quality signals v0.5 release-readiness must read before any GitHub Release or GitHub Package publish: `npm run quality:metrics --json` (QualityMetrics shape and per-field blocker rules), `--save` snapshot directory layout with `compareQualityMetrics` trend deltas, `npm run doctor` exit-code semantics, `npm run verify` exit-code semantics.\n- Pick option 2 — doc lives at `specs/version-0-5-plan/v04-handoff.md` rather than expanding v0.4 `release-notes.md` §Validation baseline for v0.5. The consumption contract is forward-looking and belongs alongside its v0.5 consumers; v0.4 release notes stay scoped to what v0.4 ships. Decision rationale recorded in `specs/version-0-4-plan/implementation-log.md` §Task T-V04-012.\n- Defer T-V04-009 final close (README §Roadmap flip, `docs/specorator.md` v0.4 refs, final §Changes cross-check, frontmatter `status: complete`) to a follow-up PR alongside the v0.4 release tag. These are release-time operations; the v0.4 tag has not been cut. Stage 10 stays `in-progress` until that PR lands.\n\nSatisfies REQ-V04-009 (Expose release-quality signals for v0.5), NFR-V04-005 (machine-readability), SPEC-V04-008 (Release-quality output).\n\n## Files\n\n- `specs/version-0-5-plan/v04-handoff.md` (new) — the consumption contract.\n- `specs/version-0-4-plan/implementation-log.md` — appended §Task T-V04-012 with the location decision, edits, traceability, and the explicit T-V04-009 deferral.\n- `specs/version-0-4-plan/workflow-state.md` — T-V04-012 closeout hand-off note; `last_updated` and `last_agent` refreshed.\n\nNo changes to `release-notes.md` — handoff doc adds no new release-time verification commands; T-V04-011 already exercised the four signals end-to-end.\n\n## Test plan\n\n- [x] `npm ci` — exit 0 in fresh worktree.\n- [x] `npm run verify` — `verify: ok in 18.1s`. All bundled checks pass including `check:traceability` (no cross-feature ID leaks; the handoff doc deliberately uses prose / file paths for v0.5 IDs in v0.4 narrative artifacts per `docs/pr-ci-gate.md` §Cross-feature ID references in narrative).\n- [x] Manually re-read `specs/version-0-5-plan/v04-handoff.md` against `scripts/lib/quality-metrics.ts` types — every JSON shape claim matches the source.\n- [x] Manually re-read against `docs/pr-ci-gate.md` and `docs/quality-metrics.md` — no duplication; cross-links only.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/170/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/170/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25082738453,
    "node_id": "MEE_lADOSNUxQM8AAAABBERF7s8AAAAF1ww3FQ",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25082738453",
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
    "created_at": "2026-05-01T20:59:17Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/170",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/170/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/170/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/170/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/170",
      "id": 4366550510,
      "node_id": "PR_kwDOSNUxQM7Xhrza",
      "number": 170,
      "title": "feat(v04): T-V04-012 v0.5 release-quality handoff",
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
      "created_at": "2026-05-01T20:34:17Z",
      "updated_at": "2026-05-01T21:02:30Z",
      "closed_at": "2026-05-01T21:02:29Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/170",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/170",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/170.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/170.patch",
        "merged_at": "2026-05-01T21:02:29Z"
      },
      "body": "## Summary\n\n- Document the consumption contract for the four machine-readable quality signals v0.5 release-readiness must read before any GitHub Release or GitHub Package publish: `npm run quality:metrics --json` (QualityMetrics shape and per-field blocker rules), `--save` snapshot directory layout with `compareQualityMetrics` trend deltas, `npm run doctor` exit-code semantics, `npm run verify` exit-code semantics.\n- Pick option 2 — doc lives at `specs/version-0-5-plan/v04-handoff.md` rather than expanding v0.4 `release-notes.md` §Validation baseline for v0.5. The consumption contract is forward-looking and belongs alongside its v0.5 consumers; v0.4 release notes stay scoped to what v0.4 ships. Decision rationale recorded in `specs/version-0-4-plan/implementation-log.md` §Task T-V04-012.\n- Defer T-V04-009 final close (README §Roadmap flip, `docs/specorator.md` v0.4 refs, final §Changes cross-check, frontmatter `status: complete`) to a follow-up PR alongside the v0.4 release tag. These are release-time operations; the v0.4 tag has not been cut. Stage 10 stays `in-progress` until that PR lands.\n\nSatisfies REQ-V04-009 (Expose release-quality signals for v0.5), NFR-V04-005 (machine-readability), SPEC-V04-008 (Release-quality output).\n\n## Files\n\n- `specs/version-0-5-plan/v04-handoff.md` (new) — the consumption contract.\n- `specs/version-0-4-plan/implementation-log.md` — appended §Task T-V04-012 with the location decision, edits, traceability, and the explicit T-V04-009 deferral.\n- `specs/version-0-4-plan/workflow-state.md` — T-V04-012 closeout hand-off note; `last_updated` and `last_agent` refreshed.\n\nNo changes to `release-notes.md` — handoff doc adds no new release-time verification commands; T-V04-011 already exercised the four signals end-to-end.\n\n## Test plan\n\n- [x] `npm ci` — exit 0 in fresh worktree.\n- [x] `npm run verify` — `verify: ok in 18.1s`. All bundled checks pass including `check:traceability` (no cross-feature ID leaks; the handoff doc deliberately uses prose / file paths for v0.5 IDs in v0.4 narrative artifacts per `docs/pr-ci-gate.md` §Cross-feature ID references in narrative).\n- [x] Manually re-read `specs/version-0-5-plan/v04-handoff.md` against `scripts/lib/quality-metrics.ts` types — every JSON shape claim matches the source.\n- [x] Manually re-read against `docs/pr-ci-gate.md` and `docs/quality-metrics.md` — no duplication; cross-links only.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/170/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/170/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25082735128,
    "node_id": "REFE_lADOSNUxQM8AAAABBERF7s8AAAAF1wwqGA",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25082735128",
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
    "commit_id": "9df053b061764d20199f4943873d537b7e08fa08",
    "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/9df053b061764d20199f4943873d537b7e08fa08",
    "created_at": "2026-05-01T20:59:07Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/170",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/170/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/170/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/170/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/170",
      "id": 4366550510,
      "node_id": "PR_kwDOSNUxQM7Xhrza",
      "number": 170,
      "title": "feat(v04): T-V04-012 v0.5 release-quality handoff",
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
      "created_at": "2026-05-01T20:34:17Z",
      "updated_at": "2026-05-01T21:02:30Z",
      "closed_at": "2026-05-01T21:02:29Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/170",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/170",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/170.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/170.patch",
        "merged_at": "2026-05-01T21:02:29Z"
      },
      "body": "## Summary\n\n- Document the consumption contract for the four machine-readable quality signals v0.5 release-readiness must read before any GitHub Release or GitHub Package publish: `npm run quality:metrics --json` (QualityMetrics shape and per-field blocker rules), `--save` snapshot directory layout with `compareQualityMetrics` trend deltas, `npm run doctor` exit-code semantics, `npm run verify` exit-code semantics.\n- Pick option 2 — doc lives at `specs/version-0-5-plan/v04-handoff.md` rather than expanding v0.4 `release-notes.md` §Validation baseline for v0.5. The consumption contract is forward-looking and belongs alongside its v0.5 consumers; v0.4 release notes stay scoped to what v0.4 ships. Decision rationale recorded in `specs/version-0-4-plan/implementation-log.md` §Task T-V04-012.\n- Defer T-V04-009 final close (README §Roadmap flip, `docs/specorator.md` v0.4 refs, final §Changes cross-check, frontmatter `status: complete`) to a follow-up PR alongside the v0.4 release tag. These are release-time operations; the v0.4 tag has not been cut. Stage 10 stays `in-progress` until that PR lands.\n\nSatisfies REQ-V04-009 (Expose release-quality signals for v0.5), NFR-V04-005 (machine-readability), SPEC-V04-008 (Release-quality output).\n\n## Files\n\n- `specs/version-0-5-plan/v04-handoff.md` (new) — the consumption contract.\n- `specs/version-0-4-plan/implementation-log.md` — appended §Task T-V04-012 with the location decision, edits, traceability, and the explicit T-V04-009 deferral.\n- `specs/version-0-4-plan/workflow-state.md` — T-V04-012 closeout hand-off note; `last_updated` and `last_agent` refreshed.\n\nNo changes to `release-notes.md` — handoff doc adds no new release-time verification commands; T-V04-011 already exercised the four signals end-to-end.\n\n## Test plan\n\n- [x] `npm ci` — exit 0 in fresh worktree.\n- [x] `npm run verify` — `verify: ok in 18.1s`. All bundled checks pass including `check:traceability` (no cross-feature ID leaks; the handoff doc deliberately uses prose / file paths for v0.5 IDs in v0.4 narrative artifacts per `docs/pr-ci-gate.md` §Cross-feature ID references in narrative).\n- [x] Manually re-read `specs/version-0-5-plan/v04-handoff.md` against `scripts/lib/quality-metrics.ts` types — every JSON shape claim matches the source.\n- [x] Manually re-read against `docs/pr-ci-gate.md` and `docs/quality-metrics.md` — no duplication; cross-links only.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/170/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/170/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25082619420,
    "node_id": "SE_lADOSNUxQM8AAAABBERF7s8AAAAF1wpmHA",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25082619420",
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
    "created_at": "2026-05-01T20:54:09Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/170",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/170/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/170/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/170/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/170",
      "id": 4366550510,
      "node_id": "PR_kwDOSNUxQM7Xhrza",
      "number": 170,
      "title": "feat(v04): T-V04-012 v0.5 release-quality handoff",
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
      "created_at": "2026-05-01T20:34:17Z",
      "updated_at": "2026-05-01T21:02:30Z",
      "closed_at": "2026-05-01T21:02:29Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/170",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/170",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/170.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/170.patch",
        "merged_at": "2026-05-01T21:02:29Z"
      },
      "body": "## Summary\n\n- Document the consumption contract for the four machine-readable quality signals v0.5 release-readiness must read before any GitHub Release or GitHub Package publish: `npm run quality:metrics --json` (QualityMetrics shape and per-field blocker rules), `--save` snapshot directory layout with `compareQualityMetrics` trend deltas, `npm run doctor` exit-code semantics, `npm run verify` exit-code semantics.\n- Pick option 2 — doc lives at `specs/version-0-5-plan/v04-handoff.md` rather than expanding v0.4 `release-notes.md` §Validation baseline for v0.5. The consumption contract is forward-looking and belongs alongside its v0.5 consumers; v0.4 release notes stay scoped to what v0.4 ships. Decision rationale recorded in `specs/version-0-4-plan/implementation-log.md` §Task T-V04-012.\n- Defer T-V04-009 final close (README §Roadmap flip, `docs/specorator.md` v0.4 refs, final §Changes cross-check, frontmatter `status: complete`) to a follow-up PR alongside the v0.4 release tag. These are release-time operations; the v0.4 tag has not been cut. Stage 10 stays `in-progress` until that PR lands.\n\nSatisfies REQ-V04-009 (Expose release-quality signals for v0.5), NFR-V04-005 (machine-readability), SPEC-V04-008 (Release-quality output).\n\n## Files\n\n- `specs/version-0-5-plan/v04-handoff.md` (new) — the consumption contract.\n- `specs/version-0-4-plan/implementation-log.md` — appended §Task T-V04-012 with the location decision, edits, traceability, and the explicit T-V04-009 deferral.\n- `specs/version-0-4-plan/workflow-state.md` — T-V04-012 closeout hand-off note; `last_updated` and `last_agent` refreshed.\n\nNo changes to `release-notes.md` — handoff doc adds no new release-time verification commands; T-V04-011 already exercised the four signals end-to-end.\n\n## Test plan\n\n- [x] `npm ci` — exit 0 in fresh worktree.\n- [x] `npm run verify` — `verify: ok in 18.1s`. All bundled checks pass including `check:traceability` (no cross-feature ID leaks; the handoff doc deliberately uses prose / file paths for v0.5 IDs in v0.4 narrative artifacts per `docs/pr-ci-gate.md` §Cross-feature ID references in narrative).\n- [x] Manually re-read `specs/version-0-5-plan/v04-handoff.md` against `scripts/lib/quality-metrics.ts` types — every JSON shape claim matches the source.\n- [x] Manually re-read against `docs/pr-ci-gate.md` and `docs/quality-metrics.md` — no duplication; cross-links only.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/170/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/170/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25082619395,
    "node_id": "MEE_lADOSNUxQM8AAAABBERF7s8AAAAF1wpmAw",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25082619395",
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
    "created_at": "2026-05-01T20:54:09Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/170",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/170/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/170/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/170/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/170",
      "id": 4366550510,
      "node_id": "PR_kwDOSNUxQM7Xhrza",
      "number": 170,
      "title": "feat(v04): T-V04-012 v0.5 release-quality handoff",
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
      "created_at": "2026-05-01T20:34:17Z",
      "updated_at": "2026-05-01T21:02:30Z",
      "closed_at": "2026-05-01T21:02:29Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/170",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/170",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/170.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/170.patch",
        "merged_at": "2026-05-01T21:02:29Z"
      },
      "body": "## Summary\n\n- Document the consumption contract for the four machine-readable quality signals v0.5 release-readiness must read before any GitHub Release or GitHub Package publish: `npm run quality:metrics --json` (QualityMetrics shape and per-field blocker rules), `--save` snapshot directory layout with `compareQualityMetrics` trend deltas, `npm run doctor` exit-code semantics, `npm run verify` exit-code semantics.\n- Pick option 2 — doc lives at `specs/version-0-5-plan/v04-handoff.md` rather than expanding v0.4 `release-notes.md` §Validation baseline for v0.5. The consumption contract is forward-looking and belongs alongside its v0.5 consumers; v0.4 release notes stay scoped to what v0.4 ships. Decision rationale recorded in `specs/version-0-4-plan/implementation-log.md` §Task T-V04-012.\n- Defer T-V04-009 final close (README §Roadmap flip, `docs/specorator.md` v0.4 refs, final §Changes cross-check, frontmatter `status: complete`) to a follow-up PR alongside the v0.4 release tag. These are release-time operations; the v0.4 tag has not been cut. Stage 10 stays `in-progress` until that PR lands.\n\nSatisfies REQ-V04-009 (Expose release-quality signals for v0.5), NFR-V04-005 (machine-readability), SPEC-V04-008 (Release-quality output).\n\n## Files\n\n- `specs/version-0-5-plan/v04-handoff.md` (new) — the consumption contract.\n- `specs/version-0-4-plan/implementation-log.md` — appended §Task T-V04-012 with the location decision, edits, traceability, and the explicit T-V04-009 deferral.\n- `specs/version-0-4-plan/workflow-state.md` — T-V04-012 closeout hand-off note; `last_updated` and `last_agent` refreshed.\n\nNo changes to `release-notes.md` — handoff doc adds no new release-time verification commands; T-V04-011 already exercised the four signals end-to-end.\n\n## Test plan\n\n- [x] `npm ci` — exit 0 in fresh worktree.\n- [x] `npm run verify` — `verify: ok in 18.1s`. All bundled checks pass including `check:traceability` (no cross-feature ID leaks; the handoff doc deliberately uses prose / file paths for v0.5 IDs in v0.4 narrative artifacts per `docs/pr-ci-gate.md` §Cross-feature ID references in narrative).\n- [x] Manually re-read `specs/version-0-5-plan/v04-handoff.md` against `scripts/lib/quality-metrics.ts` types — every JSON shape claim matches the source.\n- [x] Manually re-read against `docs/pr-ci-gate.md` and `docs/quality-metrics.md` — no duplication; cross-links only.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/170/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/170/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25082615741,
    "node_id": "REFE_lADOSNUxQM8AAAABBERF7s8AAAAF1wpXvQ",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25082615741",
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
    "commit_id": "164923b9551476f202426b6553c3a2308195b586",
    "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/164923b9551476f202426b6553c3a2308195b586",
    "created_at": "2026-05-01T20:53:59Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/170",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/170/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/170/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/170/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/170",
      "id": 4366550510,
      "node_id": "PR_kwDOSNUxQM7Xhrza",
      "number": 170,
      "title": "feat(v04): T-V04-012 v0.5 release-quality handoff",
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
      "created_at": "2026-05-01T20:34:17Z",
      "updated_at": "2026-05-01T21:02:30Z",
      "closed_at": "2026-05-01T21:02:29Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/170",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/170",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/170.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/170.patch",
        "merged_at": "2026-05-01T21:02:29Z"
      },
      "body": "## Summary\n\n- Document the consumption contract for the four machine-readable quality signals v0.5 release-readiness must read before any GitHub Release or GitHub Package publish: `npm run quality:metrics --json` (QualityMetrics shape and per-field blocker rules), `--save` snapshot directory layout with `compareQualityMetrics` trend deltas, `npm run doctor` exit-code semantics, `npm run verify` exit-code semantics.\n- Pick option 2 — doc lives at `specs/version-0-5-plan/v04-handoff.md` rather than expanding v0.4 `release-notes.md` §Validation baseline for v0.5. The consumption contract is forward-looking and belongs alongside its v0.5 consumers; v0.4 release notes stay scoped to what v0.4 ships. Decision rationale recorded in `specs/version-0-4-plan/implementation-log.md` §Task T-V04-012.\n- Defer T-V04-009 final close (README §Roadmap flip, `docs/specorator.md` v0.4 refs, final §Changes cross-check, frontmatter `status: complete`) to a follow-up PR alongside the v0.4 release tag. These are release-time operations; the v0.4 tag has not been cut. Stage 10 stays `in-progress` until that PR lands.\n\nSatisfies REQ-V04-009 (Expose release-quality signals for v0.5), NFR-V04-005 (machine-readability), SPEC-V04-008 (Release-quality output).\n\n## Files\n\n- `specs/version-0-5-plan/v04-handoff.md` (new) — the consumption contract.\n- `specs/version-0-4-plan/implementation-log.md` — appended §Task T-V04-012 with the location decision, edits, traceability, and the explicit T-V04-009 deferral.\n- `specs/version-0-4-plan/workflow-state.md` — T-V04-012 closeout hand-off note; `last_updated` and `last_agent` refreshed.\n\nNo changes to `release-notes.md` — handoff doc adds no new release-time verification commands; T-V04-011 already exercised the four signals end-to-end.\n\n## Test plan\n\n- [x] `npm ci` — exit 0 in fresh worktree.\n- [x] `npm run verify` — `verify: ok in 18.1s`. All bundled checks pass including `check:traceability` (no cross-feature ID leaks; the handoff doc deliberately uses prose / file paths for v0.5 IDs in v0.4 narrative artifacts per `docs/pr-ci-gate.md` §Cross-feature ID references in narrative).\n- [x] Manually re-read `specs/version-0-5-plan/v04-handoff.md` against `scripts/lib/quality-metrics.ts` types — every JSON shape claim matches the source.\n- [x] Manually re-read against `docs/pr-ci-gate.md` and `docs/quality-metrics.md` — no duplication; cross-links only.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/170/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/170/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25082449098,
    "node_id": "SE_lADOSNUxQM8AAAABBERF7s8AAAAF1wfMyg",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25082449098",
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
    "created_at": "2026-05-01T20:47:58Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/170",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/170/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/170/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/170/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/170",
      "id": 4366550510,
      "node_id": "PR_kwDOSNUxQM7Xhrza",
      "number": 170,
      "title": "feat(v04): T-V04-012 v0.5 release-quality handoff",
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
      "created_at": "2026-05-01T20:34:17Z",
      "updated_at": "2026-05-01T21:02:30Z",
      "closed_at": "2026-05-01T21:02:29Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/170",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/170",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/170.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/170.patch",
        "merged_at": "2026-05-01T21:02:29Z"
      },
      "body": "## Summary\n\n- Document the consumption contract for the four machine-readable quality signals v0.5 release-readiness must read before any GitHub Release or GitHub Package publish: `npm run quality:metrics --json` (QualityMetrics shape and per-field blocker rules), `--save` snapshot directory layout with `compareQualityMetrics` trend deltas, `npm run doctor` exit-code semantics, `npm run verify` exit-code semantics.\n- Pick option 2 — doc lives at `specs/version-0-5-plan/v04-handoff.md` rather than expanding v0.4 `release-notes.md` §Validation baseline for v0.5. The consumption contract is forward-looking and belongs alongside its v0.5 consumers; v0.4 release notes stay scoped to what v0.4 ships. Decision rationale recorded in `specs/version-0-4-plan/implementation-log.md` §Task T-V04-012.\n- Defer T-V04-009 final close (README §Roadmap flip, `docs/specorator.md` v0.4 refs, final §Changes cross-check, frontmatter `status: complete`) to a follow-up PR alongside the v0.4 release tag. These are release-time operations; the v0.4 tag has not been cut. Stage 10 stays `in-progress` until that PR lands.\n\nSatisfies REQ-V04-009 (Expose release-quality signals for v0.5), NFR-V04-005 (machine-readability), SPEC-V04-008 (Release-quality output).\n\n## Files\n\n- `specs/version-0-5-plan/v04-handoff.md` (new) — the consumption contract.\n- `specs/version-0-4-plan/implementation-log.md` — appended §Task T-V04-012 with the location decision, edits, traceability, and the explicit T-V04-009 deferral.\n- `specs/version-0-4-plan/workflow-state.md` — T-V04-012 closeout hand-off note; `last_updated` and `last_agent` refreshed.\n\nNo changes to `release-notes.md` — handoff doc adds no new release-time verification commands; T-V04-011 already exercised the four signals end-to-end.\n\n## Test plan\n\n- [x] `npm ci` — exit 0 in fresh worktree.\n- [x] `npm run verify` — `verify: ok in 18.1s`. All bundled checks pass including `check:traceability` (no cross-feature ID leaks; the handoff doc deliberately uses prose / file paths for v0.5 IDs in v0.4 narrative artifacts per `docs/pr-ci-gate.md` §Cross-feature ID references in narrative).\n- [x] Manually re-read `specs/version-0-5-plan/v04-handoff.md` against `scripts/lib/quality-metrics.ts` types — every JSON shape claim matches the source.\n- [x] Manually re-read against `docs/pr-ci-gate.md` and `docs/quality-metrics.md` — no duplication; cross-links only.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/170/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/170/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25082449049,
    "node_id": "MEE_lADOSNUxQM8AAAABBERF7s8AAAAF1wfMmQ",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25082449049",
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
    "created_at": "2026-05-01T20:47:58Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/170",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/170/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/170/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/170/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/170",
      "id": 4366550510,
      "node_id": "PR_kwDOSNUxQM7Xhrza",
      "number": 170,
      "title": "feat(v04): T-V04-012 v0.5 release-quality handoff",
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
      "created_at": "2026-05-01T20:34:17Z",
      "updated_at": "2026-05-01T21:02:30Z",
      "closed_at": "2026-05-01T21:02:29Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/170",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/170",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/170.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/170.patch",
        "merged_at": "2026-05-01T21:02:29Z"
      },
      "body": "## Summary\n\n- Document the consumption contract for the four machine-readable quality signals v0.5 release-readiness must read before any GitHub Release or GitHub Package publish: `npm run quality:metrics --json` (QualityMetrics shape and per-field blocker rules), `--save` snapshot directory layout with `compareQualityMetrics` trend deltas, `npm run doctor` exit-code semantics, `npm run verify` exit-code semantics.\n- Pick option 2 — doc lives at `specs/version-0-5-plan/v04-handoff.md` rather than expanding v0.4 `release-notes.md` §Validation baseline for v0.5. The consumption contract is forward-looking and belongs alongside its v0.5 consumers; v0.4 release notes stay scoped to what v0.4 ships. Decision rationale recorded in `specs/version-0-4-plan/implementation-log.md` §Task T-V04-012.\n- Defer T-V04-009 final close (README §Roadmap flip, `docs/specorator.md` v0.4 refs, final §Changes cross-check, frontmatter `status: complete`) to a follow-up PR alongside the v0.4 release tag. These are release-time operations; the v0.4 tag has not been cut. Stage 10 stays `in-progress` until that PR lands.\n\nSatisfies REQ-V04-009 (Expose release-quality signals for v0.5), NFR-V04-005 (machine-readability), SPEC-V04-008 (Release-quality output).\n\n## Files\n\n- `specs/version-0-5-plan/v04-handoff.md` (new) — the consumption contract.\n- `specs/version-0-4-plan/implementation-log.md` — appended §Task T-V04-012 with the location decision, edits, traceability, and the explicit T-V04-009 deferral.\n- `specs/version-0-4-plan/workflow-state.md` — T-V04-012 closeout hand-off note; `last_updated` and `last_agent` refreshed.\n\nNo changes to `release-notes.md` — handoff doc adds no new release-time verification commands; T-V04-011 already exercised the four signals end-to-end.\n\n## Test plan\n\n- [x] `npm ci` — exit 0 in fresh worktree.\n- [x] `npm run verify` — `verify: ok in 18.1s`. All bundled checks pass including `check:traceability` (no cross-feature ID leaks; the handoff doc deliberately uses prose / file paths for v0.5 IDs in v0.4 narrative artifacts per `docs/pr-ci-gate.md` §Cross-feature ID references in narrative).\n- [x] Manually re-read `specs/version-0-5-plan/v04-handoff.md` against `scripts/lib/quality-metrics.ts` types — every JSON shape claim matches the source.\n- [x] Manually re-read against `docs/pr-ci-gate.md` and `docs/quality-metrics.md` — no duplication; cross-links only.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/170/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/170/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25082445383,
    "node_id": "REFE_lADOSNUxQM8AAAABBERF7s8AAAAF1we-Rw",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25082445383",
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
    "commit_id": "f0dbab8a5076ae55cea237a19c77f8e46754150f",
    "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/f0dbab8a5076ae55cea237a19c77f8e46754150f",
    "created_at": "2026-05-01T20:47:49Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/170",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/170/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/170/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/170/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/170",
      "id": 4366550510,
      "node_id": "PR_kwDOSNUxQM7Xhrza",
      "number": 170,
      "title": "feat(v04): T-V04-012 v0.5 release-quality handoff",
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
      "created_at": "2026-05-01T20:34:17Z",
      "updated_at": "2026-05-01T21:02:30Z",
      "closed_at": "2026-05-01T21:02:29Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/170",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/170",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/170.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/170.patch",
        "merged_at": "2026-05-01T21:02:29Z"
      },
      "body": "## Summary\n\n- Document the consumption contract for the four machine-readable quality signals v0.5 release-readiness must read before any GitHub Release or GitHub Package publish: `npm run quality:metrics --json` (QualityMetrics shape and per-field blocker rules), `--save` snapshot directory layout with `compareQualityMetrics` trend deltas, `npm run doctor` exit-code semantics, `npm run verify` exit-code semantics.\n- Pick option 2 — doc lives at `specs/version-0-5-plan/v04-handoff.md` rather than expanding v0.4 `release-notes.md` §Validation baseline for v0.5. The consumption contract is forward-looking and belongs alongside its v0.5 consumers; v0.4 release notes stay scoped to what v0.4 ships. Decision rationale recorded in `specs/version-0-4-plan/implementation-log.md` §Task T-V04-012.\n- Defer T-V04-009 final close (README §Roadmap flip, `docs/specorator.md` v0.4 refs, final §Changes cross-check, frontmatter `status: complete`) to a follow-up PR alongside the v0.4 release tag. These are release-time operations; the v0.4 tag has not been cut. Stage 10 stays `in-progress` until that PR lands.\n\nSatisfies REQ-V04-009 (Expose release-quality signals for v0.5), NFR-V04-005 (machine-readability), SPEC-V04-008 (Release-quality output).\n\n## Files\n\n- `specs/version-0-5-plan/v04-handoff.md` (new) — the consumption contract.\n- `specs/version-0-4-plan/implementation-log.md` — appended §Task T-V04-012 with the location decision, edits, traceability, and the explicit T-V04-009 deferral.\n- `specs/version-0-4-plan/workflow-state.md` — T-V04-012 closeout hand-off note; `last_updated` and `last_agent` refreshed.\n\nNo changes to `release-notes.md` — handoff doc adds no new release-time verification commands; T-V04-011 already exercised the four signals end-to-end.\n\n## Test plan\n\n- [x] `npm ci` — exit 0 in fresh worktree.\n- [x] `npm run verify` — `verify: ok in 18.1s`. All bundled checks pass including `check:traceability` (no cross-feature ID leaks; the handoff doc deliberately uses prose / file paths for v0.5 IDs in v0.4 narrative artifacts per `docs/pr-ci-gate.md` §Cross-feature ID references in narrative).\n- [x] Manually re-read `specs/version-0-5-plan/v04-handoff.md` against `scripts/lib/quality-metrics.ts` types — every JSON shape claim matches the source.\n- [x] Manually re-read against `docs/pr-ci-gate.md` and `docs/quality-metrics.md` — no duplication; cross-links only.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/170/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/170/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25082305528,
    "node_id": "SE_lADOSNUxQM8AAAABBERF7s8AAAAF1wWb-A",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25082305528",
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
    "created_at": "2026-05-01T20:42:11Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/170",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/170/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/170/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/170/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/170",
      "id": 4366550510,
      "node_id": "PR_kwDOSNUxQM7Xhrza",
      "number": 170,
      "title": "feat(v04): T-V04-012 v0.5 release-quality handoff",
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
      "created_at": "2026-05-01T20:34:17Z",
      "updated_at": "2026-05-01T21:02:30Z",
      "closed_at": "2026-05-01T21:02:29Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/170",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/170",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/170.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/170.patch",
        "merged_at": "2026-05-01T21:02:29Z"
      },
      "body": "## Summary\n\n- Document the consumption contract for the four machine-readable quality signals v0.5 release-readiness must read before any GitHub Release or GitHub Package publish: `npm run quality:metrics --json` (QualityMetrics shape and per-field blocker rules), `--save` snapshot directory layout with `compareQualityMetrics` trend deltas, `npm run doctor` exit-code semantics, `npm run verify` exit-code semantics.\n- Pick option 2 — doc lives at `specs/version-0-5-plan/v04-handoff.md` rather than expanding v0.4 `release-notes.md` §Validation baseline for v0.5. The consumption contract is forward-looking and belongs alongside its v0.5 consumers; v0.4 release notes stay scoped to what v0.4 ships. Decision rationale recorded in `specs/version-0-4-plan/implementation-log.md` §Task T-V04-012.\n- Defer T-V04-009 final close (README §Roadmap flip, `docs/specorator.md` v0.4 refs, final §Changes cross-check, frontmatter `status: complete`) to a follow-up PR alongside the v0.4 release tag. These are release-time operations; the v0.4 tag has not been cut. Stage 10 stays `in-progress` until that PR lands.\n\nSatisfies REQ-V04-009 (Expose release-quality signals for v0.5), NFR-V04-005 (machine-readability), SPEC-V04-008 (Release-quality output).\n\n## Files\n\n- `specs/version-0-5-plan/v04-handoff.md` (new) — the consumption contract.\n- `specs/version-0-4-plan/implementation-log.md` — appended §Task T-V04-012 with the location decision, edits, traceability, and the explicit T-V04-009 deferral.\n- `specs/version-0-4-plan/workflow-state.md` — T-V04-012 closeout hand-off note; `last_updated` and `last_agent` refreshed.\n\nNo changes to `release-notes.md` — handoff doc adds no new release-time verification commands; T-V04-011 already exercised the four signals end-to-end.\n\n## Test plan\n\n- [x] `npm ci` — exit 0 in fresh worktree.\n- [x] `npm run verify` — `verify: ok in 18.1s`. All bundled checks pass including `check:traceability` (no cross-feature ID leaks; the handoff doc deliberately uses prose / file paths for v0.5 IDs in v0.4 narrative artifacts per `docs/pr-ci-gate.md` §Cross-feature ID references in narrative).\n- [x] Manually re-read `specs/version-0-5-plan/v04-handoff.md` against `scripts/lib/quality-metrics.ts` types — every JSON shape claim matches the source.\n- [x] Manually re-read against `docs/pr-ci-gate.md` and `docs/quality-metrics.md` — no duplication; cross-links only.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/170/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/170/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25082305469,
    "node_id": "MEE_lADOSNUxQM8AAAABBERF7s8AAAAF1wWbvQ",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25082305469",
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
    "created_at": "2026-05-01T20:42:11Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/170",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/170/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/170/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/170/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/170",
      "id": 4366550510,
      "node_id": "PR_kwDOSNUxQM7Xhrza",
      "number": 170,
      "title": "feat(v04): T-V04-012 v0.5 release-quality handoff",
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
      "created_at": "2026-05-01T20:34:17Z",
      "updated_at": "2026-05-01T21:02:30Z",
      "closed_at": "2026-05-01T21:02:29Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/170",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/170",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/170.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/170.patch",
        "merged_at": "2026-05-01T21:02:29Z"
      },
      "body": "## Summary\n\n- Document the consumption contract for the four machine-readable quality signals v0.5 release-readiness must read before any GitHub Release or GitHub Package publish: `npm run quality:metrics --json` (QualityMetrics shape and per-field blocker rules), `--save` snapshot directory layout with `compareQualityMetrics` trend deltas, `npm run doctor` exit-code semantics, `npm run verify` exit-code semantics.\n- Pick option 2 — doc lives at `specs/version-0-5-plan/v04-handoff.md` rather than expanding v0.4 `release-notes.md` §Validation baseline for v0.5. The consumption contract is forward-looking and belongs alongside its v0.5 consumers; v0.4 release notes stay scoped to what v0.4 ships. Decision rationale recorded in `specs/version-0-4-plan/implementation-log.md` §Task T-V04-012.\n- Defer T-V04-009 final close (README §Roadmap flip, `docs/specorator.md` v0.4 refs, final §Changes cross-check, frontmatter `status: complete`) to a follow-up PR alongside the v0.4 release tag. These are release-time operations; the v0.4 tag has not been cut. Stage 10 stays `in-progress` until that PR lands.\n\nSatisfies REQ-V04-009 (Expose release-quality signals for v0.5), NFR-V04-005 (machine-readability), SPEC-V04-008 (Release-quality output).\n\n## Files\n\n- `specs/version-0-5-plan/v04-handoff.md` (new) — the consumption contract.\n- `specs/version-0-4-plan/implementation-log.md` — appended §Task T-V04-012 with the location decision, edits, traceability, and the explicit T-V04-009 deferral.\n- `specs/version-0-4-plan/workflow-state.md` — T-V04-012 closeout hand-off note; `last_updated` and `last_agent` refreshed.\n\nNo changes to `release-notes.md` — handoff doc adds no new release-time verification commands; T-V04-011 already exercised the four signals end-to-end.\n\n## Test plan\n\n- [x] `npm ci` — exit 0 in fresh worktree.\n- [x] `npm run verify` — `verify: ok in 18.1s`. All bundled checks pass including `check:traceability` (no cross-feature ID leaks; the handoff doc deliberately uses prose / file paths for v0.5 IDs in v0.4 narrative artifacts per `docs/pr-ci-gate.md` §Cross-feature ID references in narrative).\n- [x] Manually re-read `specs/version-0-5-plan/v04-handoff.md` against `scripts/lib/quality-metrics.ts` types — every JSON shape claim matches the source.\n- [x] Manually re-read against `docs/pr-ci-gate.md` and `docs/quality-metrics.md` — no duplication; cross-links only.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/170/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/170/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25082301690,
    "node_id": "REFE_lADOSNUxQM8AAAABBERF7s8AAAAF1wWM-g",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25082301690",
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
    "commit_id": "df531f7dfeed2e10f5be58368b08cf20e7f1038f",
    "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/df531f7dfeed2e10f5be58368b08cf20e7f1038f",
    "created_at": "2026-05-01T20:42:01Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/170",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/170/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/170/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/170/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/170",
      "id": 4366550510,
      "node_id": "PR_kwDOSNUxQM7Xhrza",
      "number": 170,
      "title": "feat(v04): T-V04-012 v0.5 release-quality handoff",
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
      "created_at": "2026-05-01T20:34:17Z",
      "updated_at": "2026-05-01T21:02:30Z",
      "closed_at": "2026-05-01T21:02:29Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/170",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/170",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/170.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/170.patch",
        "merged_at": "2026-05-01T21:02:29Z"
      },
      "body": "## Summary\n\n- Document the consumption contract for the four machine-readable quality signals v0.5 release-readiness must read before any GitHub Release or GitHub Package publish: `npm run quality:metrics --json` (QualityMetrics shape and per-field blocker rules), `--save` snapshot directory layout with `compareQualityMetrics` trend deltas, `npm run doctor` exit-code semantics, `npm run verify` exit-code semantics.\n- Pick option 2 — doc lives at `specs/version-0-5-plan/v04-handoff.md` rather than expanding v0.4 `release-notes.md` §Validation baseline for v0.5. The consumption contract is forward-looking and belongs alongside its v0.5 consumers; v0.4 release notes stay scoped to what v0.4 ships. Decision rationale recorded in `specs/version-0-4-plan/implementation-log.md` §Task T-V04-012.\n- Defer T-V04-009 final close (README §Roadmap flip, `docs/specorator.md` v0.4 refs, final §Changes cross-check, frontmatter `status: complete`) to a follow-up PR alongside the v0.4 release tag. These are release-time operations; the v0.4 tag has not been cut. Stage 10 stays `in-progress` until that PR lands.\n\nSatisfies REQ-V04-009 (Expose release-quality signals for v0.5), NFR-V04-005 (machine-readability), SPEC-V04-008 (Release-quality output).\n\n## Files\n\n- `specs/version-0-5-plan/v04-handoff.md` (new) — the consumption contract.\n- `specs/version-0-4-plan/implementation-log.md` — appended §Task T-V04-012 with the location decision, edits, traceability, and the explicit T-V04-009 deferral.\n- `specs/version-0-4-plan/workflow-state.md` — T-V04-012 closeout hand-off note; `last_updated` and `last_agent` refreshed.\n\nNo changes to `release-notes.md` — handoff doc adds no new release-time verification commands; T-V04-011 already exercised the four signals end-to-end.\n\n## Test plan\n\n- [x] `npm ci` — exit 0 in fresh worktree.\n- [x] `npm run verify` — `verify: ok in 18.1s`. All bundled checks pass including `check:traceability` (no cross-feature ID leaks; the handoff doc deliberately uses prose / file paths for v0.5 IDs in v0.4 narrative artifacts per `docs/pr-ci-gate.md` §Cross-feature ID references in narrative).\n- [x] Manually re-read `specs/version-0-5-plan/v04-handoff.md` against `scripts/lib/quality-metrics.ts` types — every JSON shape claim matches the source.\n- [x] Manually re-read against `docs/pr-ci-gate.md` and `docs/quality-metrics.md` — no duplication; cross-links only.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/170/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/170/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  }
]
```

## Reviews

### Review 4213299934

- Author: chatgpt-codex-connector[bot]
- State: COMMENTED
- Commit: 4968ad4ab130419f54262e9f409b4d694ca73cd0
- Submitted: 2026-05-01T20:36:30Z
- URL: https://github.com/Luis85/agentic-workflow/pull/170#pullrequestreview-4213299934


### 💡 Codex Review

Here are some automated review suggestions for this pull request.

**Reviewed commit:** `4968ad4ab1`
    

<details> <summary>ℹ️ About Codex in GitHub</summary>
<br/>

[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you
- Open a pull request for review
- Mark a draft as ready
- Comment "@codex review".

If Codex has suggestions, it will comment; otherwise it will react with 👍.




Codex can also answer questions or update the PR. Try commenting "@codex address that feedback".
            
</details>

### Review 4213341850

- Author: chatgpt-codex-connector[bot]
- State: COMMENTED
- Commit: df531f7dfeed2e10f5be58368b08cf20e7f1038f
- Submitted: 2026-05-01T20:44:43Z
- URL: https://github.com/Luis85/agentic-workflow/pull/170#pullrequestreview-4213341850


### 💡 Codex Review

Here are some automated review suggestions for this pull request.

**Reviewed commit:** `df531f7dfe`
    

<details> <summary>ℹ️ About Codex in GitHub</summary>
<br/>

[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you
- Open a pull request for review
- Mark a draft as ready
- Comment "@codex review".

If Codex has suggestions, it will comment; otherwise it will react with 👍.




Codex can also answer questions or update the PR. Try commenting "@codex address that feedback".
            
</details>

### Review 4213363808

- Author: chatgpt-codex-connector[bot]
- State: COMMENTED
- Commit: f0dbab8a5076ae55cea237a19c77f8e46754150f
- Submitted: 2026-05-01T20:49:57Z
- URL: https://github.com/Luis85/agentic-workflow/pull/170#pullrequestreview-4213363808


### 💡 Codex Review

Here are some automated review suggestions for this pull request.

**Reviewed commit:** `f0dbab8a50`
    

<details> <summary>ℹ️ About Codex in GitHub</summary>
<br/>

[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you
- Open a pull request for review
- Mark a draft as ready
- Comment "@codex review".

If Codex has suggestions, it will comment; otherwise it will react with 👍.




Codex can also answer questions or update the PR. Try commenting "@codex address that feedback".
            
</details>

### Review 4213394397

- Author: chatgpt-codex-connector[bot]
- State: COMMENTED
- Commit: 164923b9551476f202426b6553c3a2308195b586
- Submitted: 2026-05-01T20:56:18Z
- URL: https://github.com/Luis85/agentic-workflow/pull/170#pullrequestreview-4213394397


### 💡 Codex Review

Here are some automated review suggestions for this pull request.

**Reviewed commit:** `164923b955`
    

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

### Review Comment 3175108619

- Author: chatgpt-codex-connector[bot]
- Path: specs/version-0-5-plan/v04-handoff.md
- Line: 51
- Commit: 4968ad4ab130419f54262e9f409b4d694ca73cd0
- Created: 2026-05-01T20:36:30Z
- Updated: 2026-05-01T20:36:30Z
- URL: https://github.com/Luis85/agentic-workflow/pull/170#discussion_r3175108619

```diff
@@ -0,0 +1,176 @@
+---
+title: v0.4 to v0.5 release-quality handoff
+feature: version-0-5-plan
+stage: research
+status: accepted
+owner: release-manager
+created: 2026-05-01
+updated: 2026-05-01
+---
+
+# v0.4 to v0.5 release-quality handoff
+
+The consumption contract for the machine-readable quality signals v0.5 release-readiness must read before any GitHub Release or GitHub Package publish.
+
+This doc is the canonical input for T-V05-004 (release readiness check), T-V05-005 (release readiness tests), T-V05-008 (release operator guide), and T-V05-010 (release dry run). It satisfies SPEC-V05-008 and REQ-V05-010 by naming exactly what a publish workflow consumes, what each signal means, and which exit conditions block a publish versus require an operator waiver.
+
+Upstream of this doc:
+
+- The v0.4 release notes (`specs/version-0-4-plan/release-notes.md` §Validation baseline for v0.5) list which surfaces v0.4 ships for v0.5.
+- This doc is the v0.5 side: it pins the API shape, exit semantics, blocker rules, and test fixture expectations that v0.5 release-readiness automation depends on.
+
+Cross-references rather than duplicating documentation:
+
+- Workflow file contract and CI ≡ local rule: [`docs/pr-ci-gate.md`](../../docs/pr-ci-gate.md) §Required gate, §Workflow file contract.
+- Metric semantics and what each metric must not be used to infer: [`docs/quality-metrics.md`](../../docs/quality-metrics.md) §Metric interpretation.
+- The implementing types: [`scripts/lib/quality-metrics.ts`](../../scripts/lib/quality-metrics.ts) (`QualityMetrics`, `MaturityAssessment`, `WorkflowMetric`, `QualityTrend`).
+
+If this doc and any of the three sources above disagree, the source documents win and this doc must be updated.
+
+## Signals v0.5 consumes
+
+Four surfaces. v0.5 release-readiness reads all four; any one of the listed blocker conditions stops a publish unless the human release operator records an explicit waiver in the release artifacts (per REQ-V05-010 acceptance criteria).
+
+### 1. `npm run quality:metrics --json`
+
+Canonical machine-readable workflow health snapshot. v0.5 invokes the script with the `--json` flag and parses the resulting JSON.
+
+**Shape.** `QualityMetrics` (declared at [`scripts/lib/quality-metrics.ts:69`](../../scripts/lib/quality-metrics.ts)). Top-level keys:
+
+| Key | Type | What it carries |
+|---|---|---|
+| `generatedAt` | ISO timestamp | When the snapshot ran. v0.5 records this with the publish artifact for traceability. |
+| `root` | string | Absolute repo path. Informational. |
+| `scope` | string | `"repository"` for repo-wide runs, `"feature:<slug>"` when `--feature` is passed. |
+| `summary.workflowCount` | number | Workflow-state files scanned. |
+| `summary.overallScore` | number 0..1 | Average stage-aware score across workflows. |
+| `summary.maturity` | `MaturityAssessment` | `level` (1..5), `name`, `summary`, `evidence[]`, `gaps[]`, `nextStep`. |
+| `summary.checklistGaps` | number | QA checklist gaps / nonconformities. |
+| `workflows[]` | `WorkflowMetric[]` | Per-feature row: `feature`, `area`, `status`, `currentStage`, `stageScore`, `blockers`, `openClarifications`, plus coverage ratios for frontmatter / requirement chain / test coverage / EARS. |
+| `signals.activeBlockers[]` | string[] | One entry per workflow-state `Blocks` line that is not yet resolved. |
+| `signals.openClarifications[]` | string[] | One entry per unresolved `[ ] CLAR-<area>-<n>` line. |
```

**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Document blocker and clarification signals per workflow**

The handoff contract says `signals.activeBlockers[]` and `signals.openClarifications[]` contain one entry per unresolved line item, but the implementation emits one entry per workflow that has any blockers/clarifications (`scripts/lib/quality-metrics.ts` maps workflows to `feature (path)` strings). If v0.5 release-readiness consumes `length` as “number of unresolved items,” it will systematically undercount and can make trend/blocking decisions on the wrong cardinality.

Useful? React with 👍 / 👎.

### Review Comment 3175108625

- Author: chatgpt-codex-connector[bot]
- Path: specs/version-0-5-plan/v04-handoff.md
- Line: 47
- Commit: 4968ad4ab130419f54262e9f409b4d694ca73cd0
- Created: 2026-05-01T20:36:30Z
- Updated: 2026-05-01T20:36:30Z
- URL: https://github.com/Luis85/agentic-workflow/pull/170#discussion_r3175108625

```diff
@@ -0,0 +1,176 @@
+---
+title: v0.4 to v0.5 release-quality handoff
+feature: version-0-5-plan
+stage: research
+status: accepted
+owner: release-manager
+created: 2026-05-01
+updated: 2026-05-01
+---
+
+# v0.4 to v0.5 release-quality handoff
+
+The consumption contract for the machine-readable quality signals v0.5 release-readiness must read before any GitHub Release or GitHub Package publish.
+
+This doc is the canonical input for T-V05-004 (release readiness check), T-V05-005 (release readiness tests), T-V05-008 (release operator guide), and T-V05-010 (release dry run). It satisfies SPEC-V05-008 and REQ-V05-010 by naming exactly what a publish workflow consumes, what each signal means, and which exit conditions block a publish versus require an operator waiver.
+
+Upstream of this doc:
+
+- The v0.4 release notes (`specs/version-0-4-plan/release-notes.md` §Validation baseline for v0.5) list which surfaces v0.4 ships for v0.5.
+- This doc is the v0.5 side: it pins the API shape, exit semantics, blocker rules, and test fixture expectations that v0.5 release-readiness automation depends on.
+
+Cross-references rather than duplicating documentation:
+
+- Workflow file contract and CI ≡ local rule: [`docs/pr-ci-gate.md`](../../docs/pr-ci-gate.md) §Required gate, §Workflow file contract.
+- Metric semantics and what each metric must not be used to infer: [`docs/quality-metrics.md`](../../docs/quality-metrics.md) §Metric interpretation.
+- The implementing types: [`scripts/lib/quality-metrics.ts`](../../scripts/lib/quality-metrics.ts) (`QualityMetrics`, `MaturityAssessment`, `WorkflowMetric`, `QualityTrend`).
+
+If this doc and any of the three sources above disagree, the source documents win and this doc must be updated.
+
+## Signals v0.5 consumes
+
+Four surfaces. v0.5 release-readiness reads all four; any one of the listed blocker conditions stops a publish unless the human release operator records an explicit waiver in the release artifacts (per REQ-V05-010 acceptance criteria).
+
+### 1. `npm run quality:metrics --json`
+
+Canonical machine-readable workflow health snapshot. v0.5 invokes the script with the `--json` flag and parses the resulting JSON.
+
+**Shape.** `QualityMetrics` (declared at [`scripts/lib/quality-metrics.ts:69`](../../scripts/lib/quality-metrics.ts)). Top-level keys:
+
+| Key | Type | What it carries |
+|---|---|---|
+| `generatedAt` | ISO timestamp | When the snapshot ran. v0.5 records this with the publish artifact for traceability. |
+| `root` | string | Absolute repo path. Informational. |
+| `scope` | string | `"repository"` for repo-wide runs, `"feature:<slug>"` when `--feature` is passed. |
+| `summary.workflowCount` | number | Workflow-state files scanned. |
+| `summary.overallScore` | number 0..1 | Average stage-aware score across workflows. |
+| `summary.maturity` | `MaturityAssessment` | `level` (1..5), `name`, `summary`, `evidence[]`, `gaps[]`, `nextStep`. |
```

**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Include maturity level 0 in the declared schema range**

The contract constrains `summary.maturity.level` to `1..5`, but `quality-metrics` can return level `0` (`Uninstrumented`) when no workflow evidence exists (`scripts/lib/quality-metrics.ts`). A v0.5 consumer that validates against this documented range could reject valid snapshots for first-run/new-scope cases and fail readiness for the wrong reason.

Useful? React with 👍 / 👎.

### Review Comment 3175145563

- Author: chatgpt-codex-connector[bot]
- Path: specs/version-0-5-plan/v04-handoff.md
- Line: 113
- Commit: df531f7dfeed2e10f5be58368b08cf20e7f1038f
- Created: 2026-05-01T20:44:43Z
- Updated: 2026-05-01T20:44:43Z
- URL: https://github.com/Luis85/agentic-workflow/pull/170#discussion_r3175145563

```diff
@@ -0,0 +1,176 @@
+---
+title: v0.4 to v0.5 release-quality handoff
+feature: version-0-5-plan
+stage: research
+status: accepted
+owner: release-manager
+created: 2026-05-01
+updated: 2026-05-01
+---
+
+# v0.4 to v0.5 release-quality handoff
+
+The consumption contract for the machine-readable quality signals v0.5 release-readiness must read before any GitHub Release or GitHub Package publish.
+
+This doc is the canonical input for T-V05-004 (release readiness check), T-V05-005 (release readiness tests), T-V05-008 (release operator guide), and T-V05-010 (release dry run). It satisfies SPEC-V05-008 and REQ-V05-010 by naming exactly what a publish workflow consumes, what each signal means, and which exit conditions block a publish versus require an operator waiver.
+
+Upstream of this doc:
+
+- The v0.4 release notes (`specs/version-0-4-plan/release-notes.md` §Validation baseline for v0.5) list which surfaces v0.4 ships for v0.5.
+- This doc is the v0.5 side: it pins the API shape, exit semantics, blocker rules, and test fixture expectations that v0.5 release-readiness automation depends on.
+
+Cross-references rather than duplicating documentation:
+
+- Workflow file contract and CI ≡ local rule: [`docs/pr-ci-gate.md`](../../docs/pr-ci-gate.md) §Required gate, §Workflow file contract.
+- Metric semantics and what each metric must not be used to infer: [`docs/quality-metrics.md`](../../docs/quality-metrics.md) §Metric interpretation.
+- The implementing types: [`scripts/lib/quality-metrics.ts`](../../scripts/lib/quality-metrics.ts) (`QualityMetrics`, `MaturityAssessment`, `WorkflowMetric`, `QualityTrend`).
+
+If this doc and any of the three sources above disagree, the source documents win and this doc must be updated.
+
+## Signals v0.5 consumes
+
+Four surfaces. v0.5 release-readiness reads all four; any one of the listed blocker conditions stops a publish unless the human release operator records an explicit waiver in the release artifacts (per REQ-V05-010 acceptance criteria).
+
+### 1. `npm run quality:metrics --json`
+
+Canonical machine-readable workflow health snapshot. v0.5 invokes the script with the `--json` flag and parses the resulting JSON.
+
+**Shape.** `QualityMetrics` (declared at [`scripts/lib/quality-metrics.ts:69`](../../scripts/lib/quality-metrics.ts)). Top-level keys:
+
+| Key | Type | What it carries |
+|---|---|---|
+| `generatedAt` | ISO timestamp | When the snapshot ran. v0.5 records this with the publish artifact for traceability. |
+| `root` | string | Absolute repo path. Informational. |
+| `scope` | string | `"repository"` for repo-wide runs, `"feature:<slug>"` when `--feature` is passed. |
+| `summary.workflowCount` | number | Workflow-state files scanned. |
+| `summary.overallScore` | number 0..1 | Average stage-aware score across workflows. |
+| `summary.maturity` | `MaturityAssessment` | `level` (0..5; `0` = `Uninstrumented`, returned when no workflow evidence exists), `name`, `summary`, `evidence[]`, `gaps[]`, `nextStep`. |
+| `summary.checklistGaps` | number | QA checklist gaps / nonconformities. |
+| `workflows[]` | `WorkflowMetric[]` | Per-feature row: `feature`, `area`, `status`, `currentStage`, `stageScore`, `blockers` (integer item count for that workflow), `openClarifications` (integer item count for that workflow), plus coverage ratios for frontmatter / requirement chain / test coverage / EARS. |
+| `signals.activeBlockers[]` | string[] | One entry **per workflow** that has any unresolved blockers, formatted `<feature> (<workflow-state path>)`. The string array carries workflow identity, not item count — to count items, sum `workflows[].blockers`. |
+| `signals.openClarifications[]` | string[] | One entry **per workflow** that has any unresolved `[ ] CLAR-<area>-<n>` lines, formatted `<feature> (<workflow-state path>)`. To count items, sum `workflows[].openClarifications`. |
+| `signals.missingFrontmatter[]` | string[] | Markdown files missing required frontmatter. One entry per file. |
+
+**Exit semantics.** The script always exits 0 on a successful run. The JSON itself is the signal — v0.5 must not infer pass / fail from the exit code. A non-zero exit means the script crashed (filesystem error, malformed workflow-state YAML), which is itself a release blocker because the snapshot is unusable.
+
+**`--feature <slug>` flag.** Use the `--` separator (`npm run quality:metrics -- --json --feature <slug>`) when invoking through `npm run`; bare `--feature=<slug>` after `npm run quality:metrics` is silently swallowed by the npm CLI and the script falls back to repo scope. v0.5 release-readiness should call `tsx scripts/quality-metrics.ts --json --feature <slug>` directly to avoid the trap. Documented in v0.4 release notes §Verification steps.
+
+**Blocker rules v0.5 should enforce.** v0.4 does not gate on these — it reports them. v0.5 release-readiness owns the enforcement logic:
+
+| Field | Block publish when | Reason |
+|---|---|---|
+| `signals.activeBlockers.length` (or `sum(workflows[].blockers)` for item-level cardinality) | > 0 | Any workflow with unresolved blockers signals a feature paused for cause; releasing past it is the regression we want to prevent. The string array length is workflow count; the per-workflow integer is item count. v0.5 should pick the cardinality that matches the gate it is enforcing (workflow-level vs. item-level). |
+| `signals.openClarifications.length` (or `sum(workflows[].openClarifications)` for item-level cardinality) | > 0 for the feature being released | Unresolved clarification = unresolved spec ambiguity per Article I.4. Same workflow-vs-item cardinality note as blockers. |
+| `summary.overallScore` (repo scope) | < threshold | Threshold is a v0.5 decision (release-readiness check task); recommend 0.85 as the initial floor based on v0.4 observed 0.915. |
+| `summary.maturity.level` | < 3 (treats `0` `Uninstrumented` and `1` `Initial` and `2` `Repeatable` all as block) | Below Level 3 (Traceable) the lifecycle has gaps the release process depends on. v0.4 currently reports Level 3. Level `0` (`Uninstrumented`) is expected only on first-run / new-scope cases and is a hard block: nothing useful can be said about a release with zero workflow evidence. |
+| `summary.checklistGaps` | > 0 with no waiver | QA checklist nonconformities are explicit gaps. |
+
+**Advisory (do not block, but surface in release notes).** `summary.workflowCount` (informational), `signals.missingFrontmatter` (often legacy docs, not blocking a release), per-workflow `stageScore` for non-released features.
+
+### 2. `npm run quality:metrics --save` snapshot directory
+
+Trend signal for cycle-over-cycle drift. v0.5 release-readiness reads the most recent saved snapshot to compare current metrics against the prior release cycle.
+
+**Layout.** `quality/metrics/<scope>/<timestamp>.json`. `<scope>` is `repository` for repo-wide runs and `feature-<slug>` for feature-scoped runs (slugified by `slugifyScope` at [`scripts/lib/quality-metrics.ts:606`](../../scripts/lib/quality-metrics.ts)). Each file is a full `QualityMetrics` JSON document, identical to the `--json` output.
+
+**Latest snapshot semantics.** `latestQualityMetricsSnapshot` reads the directory, filters by the snapshot file pattern, and returns the lexicographically last entry. Timestamps in filenames are ISO-formatted, so lexicographic order equals chronological order.
+
+**Trend deltas.** When v0.5 calls `compareQualityMetrics(current, previous)` it gets a `QualityTrend` with deltas for: overall score, maturity level, workflow count, open blockers, open clarifications, missing frontmatter, QA checklist gaps. Each delta has `previous`, `current`, `delta`, and `unit` (`percent` / `level` / `count`).
+
+**Blocker rules v0.5 should enforce.**
+
+| Delta | Block publish when | Reason |
+|---|---|---|
+| Open blockers | `delta > 0` | Cycle introduced new blockers. Publishing past a regression is the failure mode. |
+| Maturity level | `delta < 0` | Downward maturity drift signals process erosion; investigate before publishing. |
+| Overall score | `delta < -0.05` | A 5+ point regression cycle-over-cycle warrants an operator review even if the absolute score is above the floor. |
+
+**Advisory.** Frontmatter delta, QA checklist delta, workflow-count delta. Surface in release notes; not a publish block.
+
+**Missing baseline.** If no prior snapshot exists for the scope, v0.5 release-readiness must either skip the trend check (first release) or treat it as advisory. It must not block on `null`.
+
+### 3. `npm run doctor` exit code
+
+CI readiness + branch / worktree hygiene check. v0.5 invokes it before publish.
+
+**Exit semantics.**
+
+| Exit code | Meaning |
+|---|---|
+| 0 | All checks passed, including the verify.yml workflow contract and `npm run verify` itself (doctor includes verify in its task list — see [`scripts/doctor.ts:33`](../../scripts/doctor.ts)). |
+| Non-zero (1) | At least one check failed. Doctor prints the failing task name and diagnostic output. |
+
+**What doctor enforces** (per v0.4 §New, §Improved):
+
+- `.github/workflows/verify.yml` workflow contract: `pull_request:` and `push:` triggers, push-covers-main, SHA-pinned `actions/checkout` + `actions/setup-node` inside the verify job (per `docs/pr-ci-gate.md` §Workflow file contract).
+- Dependency readiness (`node_modules` present, lockfile present).
+- Branch readiness (current branch position relative to upstream / integration branch).
+- Worktree hygiene (no merged-but-stale worktrees registered) — advisory warning, not a hard fail in current implementation.
+- `npm run verify` exit 0.
+
+**Blocker rule v0.5 should enforce.** `doctor` exit non-zero is a hard publish block. There is no advisory tier here — every doctor task is part of the gate.
+
+**Operator-waiver caveat.** Worktree hygiene warnings are cosmetic. If the v0.5 release operator has a doctor failure that traces only to a stale worktree warning, it is a defensible waiver. Any other doctor failure is not a defensible waiver: it means the verify gate or workflow contract is broken.
```

**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Treat doctor warnings as advisory in the handoff contract**

The handoff currently says there is “no advisory tier” for `doctor` and that every doctor task is part of the publish gate, but `doctor` only exits non-zero when a check returns `fail` (`scripts/doctor.ts` counts failures and ignores `warn`), and several readiness checks are intentionally warning-only (for example dependency readiness, branch divergence, and worktree hygiene in `scripts/lib/doctor.ts`). If v0.5 implements this section literally, it may incorrectly block releases on non-failing hygiene warnings that the current tooling treats as advisory.

Useful? React with 👍 / 👎.

### Review Comment 3175166681

- Author: chatgpt-codex-connector[bot]
- Path: specs/version-0-5-plan/v04-handoff.md
- Line: 116
- Commit: f0dbab8a5076ae55cea237a19c77f8e46754150f
- Created: 2026-05-01T20:49:57Z
- Updated: 2026-05-01T20:49:57Z
- URL: https://github.com/Luis85/agentic-workflow/pull/170#discussion_r3175166681

```diff
@@ -0,0 +1,194 @@
+---
+title: v0.4 to v0.5 release-quality handoff
+feature: version-0-5-plan
+stage: research
+status: accepted
+owner: release-manager
+created: 2026-05-01
+updated: 2026-05-01
+---
+
+# v0.4 to v0.5 release-quality handoff
+
+The consumption contract for the machine-readable quality signals v0.5 release-readiness must read before any GitHub Release or GitHub Package publish.
+
+This doc is the canonical input for T-V05-004 (release readiness check), T-V05-005 (release readiness tests), T-V05-008 (release operator guide), and T-V05-010 (release dry run). It satisfies SPEC-V05-008 and REQ-V05-010 by naming exactly what a publish workflow consumes, what each signal means, and which exit conditions block a publish versus require an operator waiver.
+
+Upstream of this doc:
+
+- The v0.4 release notes (`specs/version-0-4-plan/release-notes.md` §Validation baseline for v0.5) list which surfaces v0.4 ships for v0.5.
+- This doc is the v0.5 side: it pins the API shape, exit semantics, blocker rules, and test fixture expectations that v0.5 release-readiness automation depends on.
+
+Cross-references rather than duplicating documentation:
+
+- Workflow file contract and CI ≡ local rule: [`docs/pr-ci-gate.md`](../../docs/pr-ci-gate.md) §Required gate, §Workflow file contract.
+- Metric semantics and what each metric must not be used to infer: [`docs/quality-metrics.md`](../../docs/quality-metrics.md) §Metric interpretation.
+- The implementing types: [`scripts/lib/quality-metrics.ts`](../../scripts/lib/quality-metrics.ts) (`QualityMetrics`, `MaturityAssessment`, `WorkflowMetric`, `QualityTrend`).
+
+If this doc and any of the three sources above disagree, the source documents win and this doc must be updated.
+
+## Signals v0.5 consumes
+
+Four surfaces. v0.5 release-readiness reads all four; any one of the listed blocker conditions stops a publish unless the human release operator records an explicit waiver in the release artifacts (per REQ-V05-010 acceptance criteria).
+
+### 1. `npm run quality:metrics --json`
+
+Canonical machine-readable workflow health snapshot. v0.5 invokes the script with the `--json` flag and parses the resulting JSON.
+
+**Shape.** `QualityMetrics` (declared at [`scripts/lib/quality-metrics.ts:69`](../../scripts/lib/quality-metrics.ts)). Top-level keys:
+
+| Key | Type | What it carries |
+|---|---|---|
+| `generatedAt` | ISO timestamp | When the snapshot ran. v0.5 records this with the publish artifact for traceability. |
+| `root` | string | Absolute repo path. Informational. |
+| `scope` | string | `"repository"` for repo-wide runs, `"feature:<slug>"` when `--feature` is passed. |
+| `summary.workflowCount` | number | Workflow-state files scanned. |
+| `summary.overallScore` | number 0..1 | Average stage-aware score across workflows. |
+| `summary.maturity` | `MaturityAssessment` | `level` (0..5; `0` = `Uninstrumented`, returned when no workflow evidence exists), `name`, `summary`, `evidence[]`, `gaps[]`, `nextStep`. |
+| `summary.checklistGaps` | number | QA checklist gaps / nonconformities. |
+| `workflows[]` | `WorkflowMetric[]` | Per-feature row: `feature`, `area`, `status`, `currentStage`, `stageScore`, `blockers` (integer item count for that workflow), `openClarifications` (integer item count for that workflow), plus coverage ratios for frontmatter / requirement chain / test coverage / EARS. |
+| `signals.activeBlockers[]` | string[] | One entry **per workflow** that has any unresolved blockers, formatted `<feature> (<workflow-state path>)`. The string array carries workflow identity, not item count — to count items, sum `workflows[].blockers`. |
+| `signals.openClarifications[]` | string[] | One entry **per workflow** that has any unresolved `[ ] CLAR-<area>-<n>` lines, formatted `<feature> (<workflow-state path>)`. To count items, sum `workflows[].openClarifications`. |
+| `signals.missingFrontmatter[]` | string[] | Markdown files missing required frontmatter. One entry per file. |
+
+**Exit semantics.** The script always exits 0 on a successful run. The JSON itself is the signal — v0.5 must not infer pass / fail from the exit code. A non-zero exit means the script crashed (filesystem error, malformed workflow-state YAML), which is itself a release blocker because the snapshot is unusable.
+
+**`--feature <slug>` flag.** Use the `--` separator (`npm run quality:metrics -- --json --feature <slug>`) when invoking through `npm run`; bare `--feature=<slug>` after `npm run quality:metrics` is silently swallowed by the npm CLI and the script falls back to repo scope. v0.5 release-readiness should call `tsx scripts/quality-metrics.ts --json --feature <slug>` directly to avoid the trap. Documented in v0.4 release notes §Verification steps.
+
+**Blocker rules v0.5 should enforce.** v0.4 does not gate on these — it reports them. v0.5 release-readiness owns the enforcement logic:
+
+| Field | Block publish when | Reason |
+|---|---|---|
+| `signals.activeBlockers.length` (or `sum(workflows[].blockers)` for item-level cardinality) | > 0 | Any workflow with unresolved blockers signals a feature paused for cause; releasing past it is the regression we want to prevent. The string array length is workflow count; the per-workflow integer is item count. v0.5 should pick the cardinality that matches the gate it is enforcing (workflow-level vs. item-level). |
+| `signals.openClarifications.length` (or `sum(workflows[].openClarifications)` for item-level cardinality) | > 0 for the feature being released | Unresolved clarification = unresolved spec ambiguity per Article I.4. Same workflow-vs-item cardinality note as blockers. |
+| `summary.overallScore` (repo scope) | < threshold | Threshold is a v0.5 decision (release-readiness check task); recommend 0.85 as the initial floor based on v0.4 observed 0.915. |
+| `summary.maturity.level` | < 3 (treats `0` `Uninstrumented` and `1` `Initial` and `2` `Repeatable` all as block) | Below Level 3 (Traceable) the lifecycle has gaps the release process depends on. v0.4 currently reports Level 3. Level `0` (`Uninstrumented`) is expected only on first-run / new-scope cases and is a hard block: nothing useful can be said about a release with zero workflow evidence. |
+| `summary.checklistGaps` | > 0 with no waiver | QA checklist nonconformities are explicit gaps. |
+
+**Advisory (do not block, but surface in release notes).** `summary.workflowCount` (informational), `signals.missingFrontmatter` (often legacy docs, not blocking a release), per-workflow `stageScore` for non-released features.
+
+### 2. `npm run quality:metrics --save` snapshot directory
+
+Trend signal for cycle-over-cycle drift. v0.5 release-readiness reads the most recent saved snapshot to compare current metrics against the prior release cycle.
+
+**Layout.** `quality/metrics/<scope>/<timestamp>.json`. `<scope>` is `repository` for repo-wide runs and `feature-<slug>` for feature-scoped runs (slugified by `slugifyScope` at [`scripts/lib/quality-metrics.ts:606`](../../scripts/lib/quality-metrics.ts)). Each file is a full `QualityMetrics` JSON document, identical to the `--json` output.
+
+**Latest snapshot semantics.** `latestQualityMetricsSnapshot` reads the directory, filters by the snapshot file pattern, and returns the lexicographically last entry. Timestamps in filenames are ISO-formatted, so lexicographic order equals chronological order.
+
+**Trend deltas.** When v0.5 calls `compareQualityMetrics(current, previous)` it gets a `QualityTrend` with deltas for: overall score, maturity level, workflow count, open blockers, open clarifications, missing frontmatter, QA checklist gaps. Each delta has `previous`, `current`, `delta`, and `unit` (`percent` / `level` / `count`).
+
+**Blocker rules v0.5 should enforce.**
+
+| Delta | Block publish when | Reason |
+|---|---|---|
+| Open blockers | `delta > 0` | Cycle introduced new blockers. Publishing past a regression is the failure mode. |
+| Maturity level | `delta < 0` | Downward maturity drift signals process erosion; investigate before publishing. |
+| Overall score | `delta < -0.05` | A 5+ point regression cycle-over-cycle warrants an operator review even if the absolute score is above the floor. |
+
+**Advisory.** Frontmatter delta, QA checklist delta, workflow-count delta. Surface in release notes; not a publish block.
+
+**Missing baseline.** If no prior snapshot exists for the scope, v0.5 release-readiness must either skip the trend check (first release) or treat it as advisory. It must not block on `null`.
+
+### 3. `npm run doctor` exit code
+
+CI readiness + branch / worktree hygiene check. v0.5 invokes it before publish.
+
+**Exit semantics.**
+
+| Exit code | Meaning |
+|---|---|
+| 0 | No check returned `fail`. Warnings (status `warn`) do not affect the exit code — the doctor script counts only `fail` results (`scripts/doctor.ts` lines 36–46). v0.5 must read stdout to discover warnings. |
+| Non-zero (1) | At least one check returned `fail`. Doctor prints the failing task name and diagnostic output. |
+
+**Status tiers.** Each doctor check emits one of three statuses:
+
+| Status | Effect on exit code | What v0.5 should do |
+|---|---|---|
+| `pass` | none | Nothing. Check succeeded. |
+| `warn` | none — exit code stays 0 | Advisory. Surface in release notes; do not block publish by default. |
+| `fail` | counted; exit code becomes 1 if any | Hard publish block. |
+
+**What doctor enforces** (per v0.4 §New, §Improved). The status column reflects current implementation:
+
+| Check | Source | Status when degraded |
+|---|---|---|
+| Node / npm / git availability and Node ≥ 20 | `scripts/doctor.ts` | `fail` |
+| Branch readiness (ahead / behind / topic vs. integration) | `scripts/lib/doctor.ts` `branchReadinessCheck` | `warn` (most cases) or `fail` (no upstream / git error) |
```

**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Correct no-upstream branch status in doctor contract**

The handoff table says branch readiness can degrade to `fail` for a "no upstream" branch, but `checkGitBranch` currently returns `pass` in that case (`scripts/doctor.ts` returns `status: "pass"` when `git rev-parse @{u}` fails). This misstates the v0.4 contract and can cause v0.5 release-readiness to implement stricter gating than the actual `doctor` signal, producing false publish blocks or inconsistent test fixtures when a topic branch intentionally has no upstream.

Useful? React with 👍 / 👎.

### Review Comment 3175191650

- Author: chatgpt-codex-connector[bot]
- Path: specs/version-0-5-plan/v04-handoff.md
- Line: 116
- Commit: 164923b9551476f202426b6553c3a2308195b586
- Created: 2026-05-01T20:56:18Z
- Updated: 2026-05-01T20:56:18Z
- URL: https://github.com/Luis85/agentic-workflow/pull/170#discussion_r3175191650

```diff
@@ -0,0 +1,194 @@
+---
+title: v0.4 to v0.5 release-quality handoff
+feature: version-0-5-plan
+stage: research
+status: accepted
+owner: release-manager
+created: 2026-05-01
+updated: 2026-05-01
+---
+
+# v0.4 to v0.5 release-quality handoff
+
+The consumption contract for the machine-readable quality signals v0.5 release-readiness must read before any GitHub Release or GitHub Package publish.
+
+This doc is the canonical input for T-V05-004 (release readiness check), T-V05-005 (release readiness tests), T-V05-008 (release operator guide), and T-V05-010 (release dry run). It satisfies SPEC-V05-008 and REQ-V05-010 by naming exactly what a publish workflow consumes, what each signal means, and which exit conditions block a publish versus require an operator waiver.
+
+Upstream of this doc:
+
+- The v0.4 release notes (`specs/version-0-4-plan/release-notes.md` §Validation baseline for v0.5) list which surfaces v0.4 ships for v0.5.
+- This doc is the v0.5 side: it pins the API shape, exit semantics, blocker rules, and test fixture expectations that v0.5 release-readiness automation depends on.
+
+Cross-references rather than duplicating documentation:
+
+- Workflow file contract and CI ≡ local rule: [`docs/pr-ci-gate.md`](../../docs/pr-ci-gate.md) §Required gate, §Workflow file contract.
+- Metric semantics and what each metric must not be used to infer: [`docs/quality-metrics.md`](../../docs/quality-metrics.md) §Metric interpretation.
+- The implementing types: [`scripts/lib/quality-metrics.ts`](../../scripts/lib/quality-metrics.ts) (`QualityMetrics`, `MaturityAssessment`, `WorkflowMetric`, `QualityTrend`).
+
+If this doc and any of the three sources above disagree, the source documents win and this doc must be updated.
+
+## Signals v0.5 consumes
+
+Four surfaces. v0.5 release-readiness reads all four; any one of the listed blocker conditions stops a publish unless the human release operator records an explicit waiver in the release artifacts (per REQ-V05-010 acceptance criteria).
+
+### 1. `npm run quality:metrics --json`
+
+Canonical machine-readable workflow health snapshot. v0.5 invokes the script with the `--json` flag and parses the resulting JSON.
+
+**Shape.** `QualityMetrics` (declared at [`scripts/lib/quality-metrics.ts:69`](../../scripts/lib/quality-metrics.ts)). Top-level keys:
+
+| Key | Type | What it carries |
+|---|---|---|
+| `generatedAt` | ISO timestamp | When the snapshot ran. v0.5 records this with the publish artifact for traceability. |
+| `root` | string | Absolute repo path. Informational. |
+| `scope` | string | `"repository"` for repo-wide runs, `"feature:<slug>"` when `--feature` is passed. |
+| `summary.workflowCount` | number | Workflow-state files scanned. |
+| `summary.overallScore` | number 0..1 | Average stage-aware score across workflows. |
+| `summary.maturity` | `MaturityAssessment` | `level` (0..5; `0` = `Uninstrumented`, returned when no workflow evidence exists), `name`, `summary`, `evidence[]`, `gaps[]`, `nextStep`. |
+| `summary.checklistGaps` | number | QA checklist gaps / nonconformities. |
+| `workflows[]` | `WorkflowMetric[]` | Per-feature row: `feature`, `area`, `status`, `currentStage`, `stageScore`, `blockers` (integer item count for that workflow), `openClarifications` (integer item count for that workflow), plus coverage ratios for frontmatter / requirement chain / test coverage / EARS. |
+| `signals.activeBlockers[]` | string[] | One entry **per workflow** that has any unresolved blockers, formatted `<feature> (<workflow-state path>)`. The string array carries workflow identity, not item count — to count items, sum `workflows[].blockers`. |
+| `signals.openClarifications[]` | string[] | One entry **per workflow** that has any unresolved `[ ] CLAR-<area>-<n>` lines, formatted `<feature> (<workflow-state path>)`. To count items, sum `workflows[].openClarifications`. |
+| `signals.missingFrontmatter[]` | string[] | Markdown files missing required frontmatter. One entry per file. |
+
+**Exit semantics.** The script always exits 0 on a successful run. The JSON itself is the signal — v0.5 must not infer pass / fail from the exit code. A non-zero exit means the script crashed (filesystem error, malformed workflow-state YAML), which is itself a release blocker because the snapshot is unusable.
+
+**`--feature <slug>` flag.** Use the `--` separator (`npm run quality:metrics -- --json --feature <slug>`) when invoking through `npm run`; bare `--feature=<slug>` after `npm run quality:metrics` is silently swallowed by the npm CLI and the script falls back to repo scope. v0.5 release-readiness should call `tsx scripts/quality-metrics.ts --json --feature <slug>` directly to avoid the trap. Documented in v0.4 release notes §Verification steps.
+
+**Blocker rules v0.5 should enforce.** v0.4 does not gate on these — it reports them. v0.5 release-readiness owns the enforcement logic:
+
+| Field | Block publish when | Reason |
+|---|---|---|
+| `signals.activeBlockers.length` (or `sum(workflows[].blockers)` for item-level cardinality) | > 0 | Any workflow with unresolved blockers signals a feature paused for cause; releasing past it is the regression we want to prevent. The string array length is workflow count; the per-workflow integer is item count. v0.5 should pick the cardinality that matches the gate it is enforcing (workflow-level vs. item-level). |
+| `signals.openClarifications.length` (or `sum(workflows[].openClarifications)` for item-level cardinality) | > 0 for the feature being released | Unresolved clarification = unresolved spec ambiguity per Article I.4. Same workflow-vs-item cardinality note as blockers. |
+| `summary.overallScore` (repo scope) | < threshold | Threshold is a v0.5 decision (release-readiness check task); recommend 0.85 as the initial floor based on v0.4 observed 0.915. |
+| `summary.maturity.level` | < 3 (treats `0` `Uninstrumented` and `1` `Initial` and `2` `Repeatable` all as block) | Below Level 3 (Traceable) the lifecycle has gaps the release process depends on. v0.4 currently reports Level 3. Level `0` (`Uninstrumented`) is expected only on first-run / new-scope cases and is a hard block: nothing useful can be said about a release with zero workflow evidence. |
+| `summary.checklistGaps` | > 0 with no waiver | QA checklist nonconformities are explicit gaps. |
+
+**Advisory (do not block, but surface in release notes).** `summary.workflowCount` (informational), `signals.missingFrontmatter` (often legacy docs, not blocking a release), per-workflow `stageScore` for non-released features.
+
+### 2. `npm run quality:metrics --save` snapshot directory
+
+Trend signal for cycle-over-cycle drift. v0.5 release-readiness reads the most recent saved snapshot to compare current metrics against the prior release cycle.
+
+**Layout.** `quality/metrics/<scope>/<timestamp>.json`. `<scope>` is `repository` for repo-wide runs and `feature-<slug>` for feature-scoped runs (slugified by `slugifyScope` at [`scripts/lib/quality-metrics.ts:606`](../../scripts/lib/quality-metrics.ts)). Each file is a full `QualityMetrics` JSON document, identical to the `--json` output.
+
+**Latest snapshot semantics.** `latestQualityMetricsSnapshot` reads the directory, filters by the snapshot file pattern, and returns the lexicographically last entry. Timestamps in filenames are ISO-formatted, so lexicographic order equals chronological order.
+
+**Trend deltas.** When v0.5 calls `compareQualityMetrics(current, previous)` it gets a `QualityTrend` with deltas for: overall score, maturity level, workflow count, open blockers, open clarifications, missing frontmatter, QA checklist gaps. Each delta has `previous`, `current`, `delta`, and `unit` (`percent` / `level` / `count`).
+
+**Blocker rules v0.5 should enforce.**
+
+| Delta | Block publish when | Reason |
+|---|---|---|
+| Open blockers | `delta > 0` | Cycle introduced new blockers. Publishing past a regression is the failure mode. |
+| Maturity level | `delta < 0` | Downward maturity drift signals process erosion; investigate before publishing. |
+| Overall score | `delta < -0.05` | A 5+ point regression cycle-over-cycle warrants an operator review even if the absolute score is above the floor. |
+
+**Advisory.** Frontmatter delta, QA checklist delta, workflow-count delta. Surface in release notes; not a publish block.
+
+**Missing baseline.** If no prior snapshot exists for the scope, v0.5 release-readiness must either skip the trend check (first release) or treat it as advisory. It must not block on `null`.
+
+### 3. `npm run doctor` exit code
+
+CI readiness + branch / worktree hygiene check. v0.5 invokes it before publish.
+
+**Exit semantics.**
+
+| Exit code | Meaning |
+|---|---|
+| 0 | No check returned `fail`. Warnings (status `warn`) do not affect the exit code — the doctor script counts only `fail` results (`scripts/doctor.ts` lines 36–46). v0.5 must read stdout to discover warnings. |
+| Non-zero (1) | At least one check returned `fail`. Doctor prints the failing task name and diagnostic output. |
+
+**Status tiers.** Each doctor check emits one of three statuses:
+
+| Status | Effect on exit code | What v0.5 should do |
+|---|---|---|
+| `pass` | none | Nothing. Check succeeded. |
+| `warn` | none — exit code stays 0 | Advisory. Surface in release notes; do not block publish by default. |
+| `fail` | counted; exit code becomes 1 if any | Hard publish block. |
+
+**What doctor enforces** (per v0.4 §New, §Improved). The status column reflects current implementation:
+
+| Check | Source | Status when degraded |
+|---|---|---|
+| Node / npm / git availability and Node ≥ 20 | `scripts/doctor.ts` | `fail` |
+| Branch readiness (ahead / behind / topic vs. integration) | `scripts/lib/doctor.ts` `branchReadinessCheck` | `warn` (most cases) or `fail` (only when `git branch --show-current` fails — i.e. not in a git checkout). A topic branch with no upstream returns `pass` (`scripts/doctor.ts` `checkGitBranch`); divergence vs. upstream returns `warn`. |
```

**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Correct branch-failure condition in doctor contract**

This row states branch readiness only fails when `git branch --show-current` fails, but `branchReadinessCheck` also returns `fail` when running on `main`/`develop` with local commits ahead of upstream (`scripts/lib/doctor.ts` lines 164–170). If v0.5 implements gating from this handoff as written, it will treat an integration-branch-ahead failure as advisory and misclassify a real publish blocker.

Useful? React with 👍 / 👎.

### Review Comment 3175191655

- Author: chatgpt-codex-connector[bot]
- Path: specs/version-0-5-plan/v04-handoff.md
- Line: 65
- Commit: 164923b9551476f202426b6553c3a2308195b586
- Created: 2026-05-01T20:56:18Z
- Updated: 2026-05-01T20:56:18Z
- URL: https://github.com/Luis85/agentic-workflow/pull/170#discussion_r3175191655

```diff
@@ -0,0 +1,194 @@
+---
+title: v0.4 to v0.5 release-quality handoff
+feature: version-0-5-plan
+stage: research
+status: accepted
+owner: release-manager
+created: 2026-05-01
+updated: 2026-05-01
+---
+
+# v0.4 to v0.5 release-quality handoff
+
+The consumption contract for the machine-readable quality signals v0.5 release-readiness must read before any GitHub Release or GitHub Package publish.
+
+This doc is the canonical input for T-V05-004 (release readiness check), T-V05-005 (release readiness tests), T-V05-008 (release operator guide), and T-V05-010 (release dry run). It satisfies SPEC-V05-008 and REQ-V05-010 by naming exactly what a publish workflow consumes, what each signal means, and which exit conditions block a publish versus require an operator waiver.
+
+Upstream of this doc:
+
+- The v0.4 release notes (`specs/version-0-4-plan/release-notes.md` §Validation baseline for v0.5) list which surfaces v0.4 ships for v0.5.
+- This doc is the v0.5 side: it pins the API shape, exit semantics, blocker rules, and test fixture expectations that v0.5 release-readiness automation depends on.
+
+Cross-references rather than duplicating documentation:
+
+- Workflow file contract and CI ≡ local rule: [`docs/pr-ci-gate.md`](../../docs/pr-ci-gate.md) §Required gate, §Workflow file contract.
+- Metric semantics and what each metric must not be used to infer: [`docs/quality-metrics.md`](../../docs/quality-metrics.md) §Metric interpretation.
+- The implementing types: [`scripts/lib/quality-metrics.ts`](../../scripts/lib/quality-metrics.ts) (`QualityMetrics`, `MaturityAssessment`, `WorkflowMetric`, `QualityTrend`).
+
+If this doc and any of the three sources above disagree, the source documents win and this doc must be updated.
+
+## Signals v0.5 consumes
+
+Four surfaces. v0.5 release-readiness reads all four; any one of the listed blocker conditions stops a publish unless the human release operator records an explicit waiver in the release artifacts (per REQ-V05-010 acceptance criteria).
+
+### 1. `npm run quality:metrics --json`
+
+Canonical machine-readable workflow health snapshot. v0.5 invokes the script with the `--json` flag and parses the resulting JSON.
+
+**Shape.** `QualityMetrics` (declared at [`scripts/lib/quality-metrics.ts:69`](../../scripts/lib/quality-metrics.ts)). Top-level keys:
+
+| Key | Type | What it carries |
+|---|---|---|
+| `generatedAt` | ISO timestamp | When the snapshot ran. v0.5 records this with the publish artifact for traceability. |
+| `root` | string | Absolute repo path. Informational. |
+| `scope` | string | `"repository"` for repo-wide runs, `"feature:<slug>"` when `--feature` is passed. |
+| `summary.workflowCount` | number | Workflow-state files scanned. |
+| `summary.overallScore` | number 0..1 | Average stage-aware score across workflows. |
+| `summary.maturity` | `MaturityAssessment` | `level` (0..5; `0` = `Uninstrumented`, returned when no workflow evidence exists), `name`, `summary`, `evidence[]`, `gaps[]`, `nextStep`. |
+| `summary.checklistGaps` | number | QA checklist gaps / nonconformities. |
+| `workflows[]` | `WorkflowMetric[]` | Per-feature row: `feature`, `area`, `status`, `currentStage`, `stageScore`, `blockers` (integer item count for that workflow), `openClarifications` (integer item count for that workflow), plus coverage ratios for frontmatter / requirement chain / test coverage / EARS. |
+| `signals.activeBlockers[]` | string[] | One entry **per workflow** that has any unresolved blockers, formatted `<feature> (<workflow-state path>)`. The string array carries workflow identity, not item count — to count items, sum `workflows[].blockers`. |
+| `signals.openClarifications[]` | string[] | One entry **per workflow** that has any unresolved `[ ] CLAR-<area>-<n>` lines, formatted `<feature> (<workflow-state path>)`. To count items, sum `workflows[].openClarifications`. |
+| `signals.missingFrontmatter[]` | string[] | Markdown files missing required frontmatter. One entry per file. |
+
+**Exit semantics.** The script always exits 0 on a successful run. The JSON itself is the signal — v0.5 must not infer pass / fail from the exit code. A non-zero exit means the script crashed (filesystem error, malformed workflow-state YAML), which is itself a release blocker because the snapshot is unusable.
+
+**`--feature <slug>` flag.** Use the `--` separator (`npm run quality:metrics -- --json --feature <slug>`) when invoking through `npm run`; bare `--feature=<slug>` after `npm run quality:metrics` is silently swallowed by the npm CLI and the script falls back to repo scope. v0.5 release-readiness should call `tsx scripts/quality-metrics.ts --json --feature <slug>` directly to avoid the trap. Documented in v0.4 release notes §Verification steps.
+
+**Blocker rules v0.5 should enforce.** v0.4 does not gate on these — it reports them. v0.5 release-readiness owns the enforcement logic:
+
+| Field | Block publish when | Reason |
+|---|---|---|
+| `signals.activeBlockers.length` (or `sum(workflows[].blockers)` for item-level cardinality) | > 0 | Any workflow with unresolved blockers signals a feature paused for cause; releasing past it is the regression we want to prevent. The string array length is workflow count; the per-workflow integer is item count. v0.5 should pick the cardinality that matches the gate it is enforcing (workflow-level vs. item-level). |
+| `signals.openClarifications.length` (or `sum(workflows[].openClarifications)` for item-level cardinality) | > 0 for the feature being released | Unresolved clarification = unresolved spec ambiguity per Article I.4. Same workflow-vs-item cardinality note as blockers. |
+| `summary.overallScore` (repo scope) | < threshold | Threshold is a v0.5 decision (release-readiness check task); recommend 0.85 as the initial floor based on v0.4 observed 0.915. |
+| `summary.maturity.level` | < 3 (treats `0` `Uninstrumented` and `1` `Initial` and `2` `Repeatable` all as block) | Below Level 3 (Traceable) the lifecycle has gaps the release process depends on. v0.4 currently reports Level 3. Level `0` (`Uninstrumented`) is expected only on first-run / new-scope cases and is a hard block: nothing useful can be said about a release with zero workflow evidence. |
```

**<sub><sub>![P3 Badge](https://img.shields.io/badge/P3-lightgrey?style=flat)</sub></sub>  Align maturity-level names with shipped metrics schema**

The contract maps level 1/2 to `Initial`/`Repeatable`, but the actual emitted maturity names are `Documented`/`Managed` (`scripts/lib/quality-metrics.ts` lines 456 and 462, and `docs/quality-metrics.md` table). This mismatch can break v0.5 assertions or operator guidance that validates both level and name from the JSON payload.

Useful? React with 👍 / 👎.

## Raw API Payload

<details>
<summary>JSON snapshot</summary>

```json
{
  "type": "pull_request",
  "item": {
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/170",
    "id": 3615931610,
    "node_id": "PR_kwDOSNUxQM7Xhrza",
    "html_url": "https://github.com/Luis85/agentic-workflow/pull/170",
    "diff_url": "https://github.com/Luis85/agentic-workflow/pull/170.diff",
    "patch_url": "https://github.com/Luis85/agentic-workflow/pull/170.patch",
    "issue_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/170",
    "number": 170,
    "state": "closed",
    "locked": false,
    "title": "feat(v04): T-V04-012 v0.5 release-quality handoff",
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
    "body": "## Summary\n\n- Document the consumption contract for the four machine-readable quality signals v0.5 release-readiness must read before any GitHub Release or GitHub Package publish: `npm run quality:metrics --json` (QualityMetrics shape and per-field blocker rules), `--save` snapshot directory layout with `compareQualityMetrics` trend deltas, `npm run doctor` exit-code semantics, `npm run verify` exit-code semantics.\n- Pick option 2 — doc lives at `specs/version-0-5-plan/v04-handoff.md` rather than expanding v0.4 `release-notes.md` §Validation baseline for v0.5. The consumption contract is forward-looking and belongs alongside its v0.5 consumers; v0.4 release notes stay scoped to what v0.4 ships. Decision rationale recorded in `specs/version-0-4-plan/implementation-log.md` §Task T-V04-012.\n- Defer T-V04-009 final close (README §Roadmap flip, `docs/specorator.md` v0.4 refs, final §Changes cross-check, frontmatter `status: complete`) to a follow-up PR alongside the v0.4 release tag. These are release-time operations; the v0.4 tag has not been cut. Stage 10 stays `in-progress` until that PR lands.\n\nSatisfies REQ-V04-009 (Expose release-quality signals for v0.5), NFR-V04-005 (machine-readability), SPEC-V04-008 (Release-quality output).\n\n## Files\n\n- `specs/version-0-5-plan/v04-handoff.md` (new) — the consumption contract.\n- `specs/version-0-4-plan/implementation-log.md` — appended §Task T-V04-012 with the location decision, edits, traceability, and the explicit T-V04-009 deferral.\n- `specs/version-0-4-plan/workflow-state.md` — T-V04-012 closeout hand-off note; `last_updated` and `last_agent` refreshed.\n\nNo changes to `release-notes.md` — handoff doc adds no new release-time verification commands; T-V04-011 already exercised the four signals end-to-end.\n\n## Test plan\n\n- [x] `npm ci` — exit 0 in fresh worktree.\n- [x] `npm run verify` — `verify: ok in 18.1s`. All bundled checks pass including `check:traceability` (no cross-feature ID leaks; the handoff doc deliberately uses prose / file paths for v0.5 IDs in v0.4 narrative artifacts per `docs/pr-ci-gate.md` §Cross-feature ID references in narrative).\n- [x] Manually re-read `specs/version-0-5-plan/v04-handoff.md` against `scripts/lib/quality-metrics.ts` types — every JSON shape claim matches the source.\n- [x] Manually re-read against `docs/pr-ci-gate.md` and `docs/quality-metrics.md` — no duplication; cross-links only.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
    "created_at": "2026-05-01T20:34:17Z",
    "updated_at": "2026-05-01T21:02:30Z",
    "closed_at": "2026-05-01T21:02:29Z",
    "merged_at": "2026-05-01T21:02:29Z",
    "merge_commit_sha": "a55a7cf7f5da42db0f1f3a87c2128dd648c2a38f",
    "assignees": [],
    "requested_reviewers": [],
    "requested_teams": [],
    "labels": [],
    "milestone": null,
    "draft": false,
    "commits_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/170/commits",
    "review_comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/170/comments",
    "review_comment_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments{/number}",
    "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/170/comments",
    "statuses_url": "https://api.github.com/repos/Luis85/agentic-workflow/statuses/9df053b061764d20199f4943873d537b7e08fa08",
    "head": {
      "label": "Luis85:feat/v04-t012-v05-handoff",
      "ref": "feat/v04-t012-v05-handoff",
      "sha": "9df053b061764d20199f4943873d537b7e08fa08",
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
      "sha": "f6d566e0c0541c0f7450ee1be335eb7bdac6ac52",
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
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/170"
      },
      "html": {
        "href": "https://github.com/Luis85/agentic-workflow/pull/170"
      },
      "issue": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/issues/170"
      },
      "comments": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/issues/170/comments"
      },
      "review_comments": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/170/comments"
      },
      "review_comment": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments{/number}"
      },
      "commits": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/170/commits"
      },
      "statuses": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/statuses/9df053b061764d20199f4943873d537b7e08fa08"
      }
    },
    "author_association": "OWNER",
    "auto_merge": null,
    "assignee": null,
    "active_lock_reason": null,
    "commits": 5,
    "changed_files": 3,
    "additions": 297,
    "deletions": 1
  },
  "comments": [
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/comments/4361546135",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/170#issuecomment-4361546135",
      "issue_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/170",
      "id": 4361546135,
      "node_id": "IC_kwDOSNUxQM8AAAABA_fplw",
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
      "created_at": "2026-05-01T20:42:10Z",
      "updated_at": "2026-05-01T20:42:10Z",
      "body": "@codex review - addressed both P2 findings in df531f7:\n\n**Round 1 fixes:**\n\n1. **`signals.activeBlockers` / `signals.openClarifications` cardinality** — corrected. The handoff doc previously claimed one entry per unresolved line item, which would have caused v0.5 release-readiness to systematically undercount. The doc now states: arrays are one entry per *workflow* that has any unresolved items (formatted `<feature> (<workflow-state path>)`); for *item* cardinality, sum `workflows[].blockers` / `workflows[].openClarifications` (the integer fields on `WorkflowMetric`). The blocker-rule table now references both forms so v0.5 can pick the one matching the gate it is enforcing.\n\n2. **`summary.maturity.level` range** — widened from `1..5` to `0..5`. `maturityLevels[0]` (`Uninstrumented`) is reachable when no workflow evidence exists (first-run / new-scope cases). v0.5 schema validation against the prior `1..5` range would have rejected valid snapshots. The `< 3` blocker rule already covers level 0; the doc now makes that explicit so first-run hard-blocks are not surprising.",
      "author_association": "OWNER",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/comments/4361546135/reactions",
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
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/comments/4361569864",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/170#issuecomment-4361569864",
      "issue_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/170",
      "id": 4361569864,
      "node_id": "IC_kwDOSNUxQM8AAAABA_hGSA",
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
      "created_at": "2026-05-01T20:47:57Z",
      "updated_at": "2026-05-01T20:47:57Z",
      "body": "@codex review - addressed round 2 P2 finding in f0dbab8.\n\n**Round 2 fix:**\n\n`doctor` advisory tier — the doc previously claimed \"no advisory tier\" and \"every doctor task is part of the gate\", but `scripts/doctor.ts` lines 36–46 only counts `fail` results when computing the exit code. `warn` results print to stdout but do not affect exit. Several checks emit `warn` (dependency readiness, branch divergence, worktree hygiene, dirty working tree). A literal v0.5 implementation of the prior contract would have blocked publish on advisory hygiene warnings that current tooling does not gate on.\n\nCorrections:\n- Exit-code table distinguishes \"no `fail`\" (warns allowed) from \"at least one `fail`\".\n- New three-tier status table: `pass` / `warn` / `fail` with effect on exit and v0.5 action.\n- Per-check status table — Node / verify / workflow contract are fail-tier; branch / working tree / worktree / dependency are warn-tier (with the specific `branchReadinessCheck` fail edge cases — no upstream / git error).\n- Blocker-rule table replaces the \"no advisory tier\" claim: exit non-zero blocks; exit 0 with `warn` lines surfaces in release notes only by default; v0.5 owns the policy if it elects to elevate any specific warning to a gate.\n- Operator-waiver caveat reframed: `fail` exits trace to broken gate / contract and are not defensibly waivable; warns do not need waiving because they do not block.",
      "author_association": "OWNER",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/comments/4361569864/reactions",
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
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/comments/4361595292",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/170#issuecomment-4361595292",
      "issue_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/170",
      "id": 4361595292,
      "node_id": "IC_kwDOSNUxQM8AAAABA_ipnA",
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
      "created_at": "2026-05-01T20:54:08Z",
      "updated_at": "2026-05-01T20:54:08Z",
      "body": "@codex review - addressed round 3 P2 finding in 164923b.\n\n**Round 3 fix:**\n\nBranch readiness status — round 2 listed `branchReadinessCheck` as returning `fail` for \"no upstream / git error\", but `checkGitBranch` in `scripts/doctor.ts` lines 81–83 returns `pass` when `git rev-parse @{u}` fails. The topic-branch-without-upstream case is intentionally non-blocking (it is the normal state of a freshly created topic branch). Only `git branch --show-current` failing — i.e. not in a git checkout at all — returns `fail`.\n\nDoc now states the actual fail edge case (only the not-a-git-checkout case), notes that no-upstream returns `pass`, and notes that divergence vs. upstream returns `warn`. v0.5 release-readiness now sees the same signal the tooling actually emits.\n\nPer-edge-case verification against `scripts/doctor.ts` `checkGitBranch`:\n- `branch.status !== 0` -> fail \"not in a git checkout\"\n- `upstream.status !== 0` -> pass \"<branch> -> no upstream\"\n- `counts.status !== 0` -> fail \"could not compare branch with upstream\"\n- otherwise -> `branchReadinessCheck` pass / warn",
      "author_association": "OWNER",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/comments/4361595292/reactions",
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
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/comments/4361616165",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/170#issuecomment-4361616165",
      "issue_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/170",
      "id": 4361616165,
      "node_id": "IC_kwDOSNUxQM8AAAABA_j7JQ",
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
      "created_at": "2026-05-01T20:59:15Z",
      "updated_at": "2026-05-01T20:59:15Z",
      "body": "@codex review - addressed round 4 findings in 9df053b.\n\n**Round 4 fixes:**\n\nP2 — branch readiness fail edge cases. Round 3 missed integration-branch-ahead. Doc now lists the three real `fail` cases:\n1. Not in a git checkout (`git branch --show-current` fails).\n2. Cannot compare HEAD with upstream (`git rev-list` fails).\n3. Integration branch (`main` / `develop`) with `ahead > 0` (`scripts/lib/doctor.ts` lines 164–170 — the publish blocker).\n\n`warn` covers behind-upstream and topic-branch-ahead. `pass` is the topic-branch-no-upstream case. v0.5 release-readiness now sees the integration-branch-ahead block as the real publish blocker it is.\n\nP3 — maturity level names. Round 1 had `1 Initial`, `2 Repeatable`. Actual emitted names per `scripts/lib/quality-metrics.ts` lines 456 / 462 are `Documented` and `Managed`. Corrected; full 0..5 level/name mapping cross-linked to `docs/quality-metrics.md` so this doc does not duplicate it. v0.5 assertions on both level + name from the JSON payload now match the shipped schema.",
      "author_association": "OWNER",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/comments/4361616165/reactions",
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
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/comments/4361622635",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/170#issuecomment-4361622635",
      "issue_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/170",
      "id": 4361622635,
      "node_id": "IC_kwDOSNUxQM8AAAABA_kUaw",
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
      "created_at": "2026-05-01T21:00:50Z",
      "updated_at": "2026-05-01T21:00:50Z",
      "body": "Codex Review: Didn't find any major issues. Nice work!\n\n<details> <summary>ℹ️ About Codex in GitHub</summary>\n<br/>\n\n[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you\n- Open a pull request for review\n- Mark a draft as ready\n- Comment \"@codex review\".\n\nIf Codex has suggestions, it will comment; otherwise it will react with 👍.\n\n\n\n\nCodex can also answer questions or update the PR. Try commenting \"@codex address that feedback\".\n            \n</details>",
      "author_association": "NONE",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/comments/4361622635/reactions",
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
      "id": 25083760338,
      "node_id": "REFE_lADOSNUxQM8AAAABBERF7s8AAAAF1xvO0g",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25083760338",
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
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/170",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/170/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/170/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/170/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/170",
        "id": 4366550510,
        "node_id": "PR_kwDOSNUxQM7Xhrza",
        "number": 170,
        "title": "feat(v04): T-V04-012 v0.5 release-quality handoff",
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
        "created_at": "2026-05-01T20:34:17Z",
        "updated_at": "2026-05-01T21:02:30Z",
        "closed_at": "2026-05-01T21:02:29Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/170",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/170",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/170.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/170.patch",
          "merged_at": "2026-05-01T21:02:29Z"
        },
        "body": "## Summary\n\n- Document the consumption contract for the four machine-readable quality signals v0.5 release-readiness must read before any GitHub Release or GitHub Package publish: `npm run quality:metrics --json` (QualityMetrics shape and per-field blocker rules), `--save` snapshot directory layout with `compareQualityMetrics` trend deltas, `npm run doctor` exit-code semantics, `npm run verify` exit-code semantics.\n- Pick option 2 — doc lives at `specs/version-0-5-plan/v04-handoff.md` rather than expanding v0.4 `release-notes.md` §Validation baseline for v0.5. The consumption contract is forward-looking and belongs alongside its v0.5 consumers; v0.4 release notes stay scoped to what v0.4 ships. Decision rationale recorded in `specs/version-0-4-plan/implementation-log.md` §Task T-V04-012.\n- Defer T-V04-009 final close (README §Roadmap flip, `docs/specorator.md` v0.4 refs, final §Changes cross-check, frontmatter `status: complete`) to a follow-up PR alongside the v0.4 release tag. These are release-time operations; the v0.4 tag has not been cut. Stage 10 stays `in-progress` until that PR lands.\n\nSatisfies REQ-V04-009 (Expose release-quality signals for v0.5), NFR-V04-005 (machine-readability), SPEC-V04-008 (Release-quality output).\n\n## Files\n\n- `specs/version-0-5-plan/v04-handoff.md` (new) — the consumption contract.\n- `specs/version-0-4-plan/implementation-log.md` — appended §Task T-V04-012 with the location decision, edits, traceability, and the explicit T-V04-009 deferral.\n- `specs/version-0-4-plan/workflow-state.md` — T-V04-012 closeout hand-off note; `last_updated` and `last_agent` refreshed.\n\nNo changes to `release-notes.md` — handoff doc adds no new release-time verification commands; T-V04-011 already exercised the four signals end-to-end.\n\n## Test plan\n\n- [x] `npm ci` — exit 0 in fresh worktree.\n- [x] `npm run verify` — `verify: ok in 18.1s`. All bundled checks pass including `check:traceability` (no cross-feature ID leaks; the handoff doc deliberately uses prose / file paths for v0.5 IDs in v0.4 narrative artifacts per `docs/pr-ci-gate.md` §Cross-feature ID references in narrative).\n- [x] Manually re-read `specs/version-0-5-plan/v04-handoff.md` against `scripts/lib/quality-metrics.ts` types — every JSON shape claim matches the source.\n- [x] Manually re-read against `docs/pr-ci-gate.md` and `docs/quality-metrics.md` — no duplication; cross-links only.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/170/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/170/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25083630754,
      "node_id": "REFE_lADOSNUxQM8AAAABBERF7s8AAAAF1xnUog",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25083630754",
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
      "created_at": "2026-05-01T21:40:00Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/170",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/170/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/170/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/170/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/170",
        "id": 4366550510,
        "node_id": "PR_kwDOSNUxQM7Xhrza",
        "number": 170,
        "title": "feat(v04): T-V04-012 v0.5 release-quality handoff",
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
        "created_at": "2026-05-01T20:34:17Z",
        "updated_at": "2026-05-01T21:02:30Z",
        "closed_at": "2026-05-01T21:02:29Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/170",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/170",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/170.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/170.patch",
          "merged_at": "2026-05-01T21:02:29Z"
        },
        "body": "## Summary\n\n- Document the consumption contract for the four machine-readable quality signals v0.5 release-readiness must read before any GitHub Release or GitHub Package publish: `npm run quality:metrics --json` (QualityMetrics shape and per-field blocker rules), `--save` snapshot directory layout with `compareQualityMetrics` trend deltas, `npm run doctor` exit-code semantics, `npm run verify` exit-code semantics.\n- Pick option 2 — doc lives at `specs/version-0-5-plan/v04-handoff.md` rather than expanding v0.4 `release-notes.md` §Validation baseline for v0.5. The consumption contract is forward-looking and belongs alongside its v0.5 consumers; v0.4 release notes stay scoped to what v0.4 ships. Decision rationale recorded in `specs/version-0-4-plan/implementation-log.md` §Task T-V04-012.\n- Defer T-V04-009 final close (README §Roadmap flip, `docs/specorator.md` v0.4 refs, final §Changes cross-check, frontmatter `status: complete`) to a follow-up PR alongside the v0.4 release tag. These are release-time operations; the v0.4 tag has not been cut. Stage 10 stays `in-progress` until that PR lands.\n\nSatisfies REQ-V04-009 (Expose release-quality signals for v0.5), NFR-V04-005 (machine-readability), SPEC-V04-008 (Release-quality output).\n\n## Files\n\n- `specs/version-0-5-plan/v04-handoff.md` (new) — the consumption contract.\n- `specs/version-0-4-plan/implementation-log.md` — appended §Task T-V04-012 with the location decision, edits, traceability, and the explicit T-V04-009 deferral.\n- `specs/version-0-4-plan/workflow-state.md` — T-V04-012 closeout hand-off note; `last_updated` and `last_agent` refreshed.\n\nNo changes to `release-notes.md` — handoff doc adds no new release-time verification commands; T-V04-011 already exercised the four signals end-to-end.\n\n## Test plan\n\n- [x] `npm ci` — exit 0 in fresh worktree.\n- [x] `npm run verify` — `verify: ok in 18.1s`. All bundled checks pass including `check:traceability` (no cross-feature ID leaks; the handoff doc deliberately uses prose / file paths for v0.5 IDs in v0.4 narrative artifacts per `docs/pr-ci-gate.md` §Cross-feature ID references in narrative).\n- [x] Manually re-read `specs/version-0-5-plan/v04-handoff.md` against `scripts/lib/quality-metrics.ts` types — every JSON shape claim matches the source.\n- [x] Manually re-read against `docs/pr-ci-gate.md` and `docs/quality-metrics.md` — no duplication; cross-links only.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/170/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/170/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25082806036,
      "node_id": "HRDE_lADOSNUxQM8AAAABBERF7s8AAAAF1w0_FA",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25082806036",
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
      "created_at": "2026-05-01T21:02:30Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/170",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/170/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/170/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/170/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/170",
        "id": 4366550510,
        "node_id": "PR_kwDOSNUxQM7Xhrza",
        "number": 170,
        "title": "feat(v04): T-V04-012 v0.5 release-quality handoff",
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
        "created_at": "2026-05-01T20:34:17Z",
        "updated_at": "2026-05-01T21:02:30Z",
        "closed_at": "2026-05-01T21:02:29Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/170",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/170",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/170.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/170.patch",
          "merged_at": "2026-05-01T21:02:29Z"
        },
        "body": "## Summary\n\n- Document the consumption contract for the four machine-readable quality signals v0.5 release-readiness must read before any GitHub Release or GitHub Package publish: `npm run quality:metrics --json` (QualityMetrics shape and per-field blocker rules), `--save` snapshot directory layout with `compareQualityMetrics` trend deltas, `npm run doctor` exit-code semantics, `npm run verify` exit-code semantics.\n- Pick option 2 — doc lives at `specs/version-0-5-plan/v04-handoff.md` rather than expanding v0.4 `release-notes.md` §Validation baseline for v0.5. The consumption contract is forward-looking and belongs alongside its v0.5 consumers; v0.4 release notes stay scoped to what v0.4 ships. Decision rationale recorded in `specs/version-0-4-plan/implementation-log.md` §Task T-V04-012.\n- Defer T-V04-009 final close (README §Roadmap flip, `docs/specorator.md` v0.4 refs, final §Changes cross-check, frontmatter `status: complete`) to a follow-up PR alongside the v0.4 release tag. These are release-time operations; the v0.4 tag has not been cut. Stage 10 stays `in-progress` until that PR lands.\n\nSatisfies REQ-V04-009 (Expose release-quality signals for v0.5), NFR-V04-005 (machine-readability), SPEC-V04-008 (Release-quality output).\n\n## Files\n\n- `specs/version-0-5-plan/v04-handoff.md` (new) — the consumption contract.\n- `specs/version-0-4-plan/implementation-log.md` — appended §Task T-V04-012 with the location decision, edits, traceability, and the explicit T-V04-009 deferral.\n- `specs/version-0-4-plan/workflow-state.md` — T-V04-012 closeout hand-off note; `last_updated` and `last_agent` refreshed.\n\nNo changes to `release-notes.md` — handoff doc adds no new release-time verification commands; T-V04-011 already exercised the four signals end-to-end.\n\n## Test plan\n\n- [x] `npm ci` — exit 0 in fresh worktree.\n- [x] `npm run verify` — `verify: ok in 18.1s`. All bundled checks pass including `check:traceability` (no cross-feature ID leaks; the handoff doc deliberately uses prose / file paths for v0.5 IDs in v0.4 narrative artifacts per `docs/pr-ci-gate.md` §Cross-feature ID references in narrative).\n- [x] Manually re-read `specs/version-0-5-plan/v04-handoff.md` against `scripts/lib/quality-metrics.ts` types — every JSON shape claim matches the source.\n- [x] Manually re-read against `docs/pr-ci-gate.md` and `docs/quality-metrics.md` — no duplication; cross-links only.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/170/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/170/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25082805495,
      "node_id": "CE_lADOSNUxQM8AAAABBERF7s8AAAAF1w089w",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25082805495",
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
      "created_at": "2026-05-01T21:02:29Z",
      "state_reason": null,
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/170",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/170/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/170/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/170/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/170",
        "id": 4366550510,
        "node_id": "PR_kwDOSNUxQM7Xhrza",
        "number": 170,
        "title": "feat(v04): T-V04-012 v0.5 release-quality handoff",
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
        "created_at": "2026-05-01T20:34:17Z",
        "updated_at": "2026-05-01T21:02:30Z",
        "closed_at": "2026-05-01T21:02:29Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/170",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/170",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/170.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/170.patch",
          "merged_at": "2026-05-01T21:02:29Z"
        },
        "body": "## Summary\n\n- Document the consumption contract for the four machine-readable quality signals v0.5 release-readiness must read before any GitHub Release or GitHub Package publish: `npm run quality:metrics --json` (QualityMetrics shape and per-field blocker rules), `--save` snapshot directory layout with `compareQualityMetrics` trend deltas, `npm run doctor` exit-code semantics, `npm run verify` exit-code semantics.\n- Pick option 2 — doc lives at `specs/version-0-5-plan/v04-handoff.md` rather than expanding v0.4 `release-notes.md` §Validation baseline for v0.5. The consumption contract is forward-looking and belongs alongside its v0.5 consumers; v0.4 release notes stay scoped to what v0.4 ships. Decision rationale recorded in `specs/version-0-4-plan/implementation-log.md` §Task T-V04-012.\n- Defer T-V04-009 final close (README §Roadmap flip, `docs/specorator.md` v0.4 refs, final §Changes cross-check, frontmatter `status: complete`) to a follow-up PR alongside the v0.4 release tag. These are release-time operations; the v0.4 tag has not been cut. Stage 10 stays `in-progress` until that PR lands.\n\nSatisfies REQ-V04-009 (Expose release-quality signals for v0.5), NFR-V04-005 (machine-readability), SPEC-V04-008 (Release-quality output).\n\n## Files\n\n- `specs/version-0-5-plan/v04-handoff.md` (new) — the consumption contract.\n- `specs/version-0-4-plan/implementation-log.md` — appended §Task T-V04-012 with the location decision, edits, traceability, and the explicit T-V04-009 deferral.\n- `specs/version-0-4-plan/workflow-state.md` — T-V04-012 closeout hand-off note; `last_updated` and `last_agent` refreshed.\n\nNo changes to `release-notes.md` — handoff doc adds no new release-time verification commands; T-V04-011 already exercised the four signals end-to-end.\n\n## Test plan\n\n- [x] `npm ci` — exit 0 in fresh worktree.\n- [x] `npm run verify` — `verify: ok in 18.1s`. All bundled checks pass including `check:traceability` (no cross-feature ID leaks; the handoff doc deliberately uses prose / file paths for v0.5 IDs in v0.4 narrative artifacts per `docs/pr-ci-gate.md` §Cross-feature ID references in narrative).\n- [x] Manually re-read `specs/version-0-5-plan/v04-handoff.md` against `scripts/lib/quality-metrics.ts` types — every JSON shape claim matches the source.\n- [x] Manually re-read against `docs/pr-ci-gate.md` and `docs/quality-metrics.md` — no duplication; cross-links only.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/170/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/170/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25082805467,
      "node_id": "ME_lADOSNUxQM8AAAABBERF7s8AAAAF1w082w",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25082805467",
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
      "commit_id": "a55a7cf7f5da42db0f1f3a87c2128dd648c2a38f",
      "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/a55a7cf7f5da42db0f1f3a87c2128dd648c2a38f",
      "created_at": "2026-05-01T21:02:29Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/170",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/170/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/170/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/170/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/170",
        "id": 4366550510,
        "node_id": "PR_kwDOSNUxQM7Xhrza",
        "number": 170,
        "title": "feat(v04): T-V04-012 v0.5 release-quality handoff",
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
        "created_at": "2026-05-01T20:34:17Z",
        "updated_at": "2026-05-01T21:02:30Z",
        "closed_at": "2026-05-01T21:02:29Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/170",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/170",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/170.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/170.patch",
          "merged_at": "2026-05-01T21:02:29Z"
        },
        "body": "## Summary\n\n- Document the consumption contract for the four machine-readable quality signals v0.5 release-readiness must read before any GitHub Release or GitHub Package publish: `npm run quality:metrics --json` (QualityMetrics shape and per-field blocker rules), `--save` snapshot directory layout with `compareQualityMetrics` trend deltas, `npm run doctor` exit-code semantics, `npm run verify` exit-code semantics.\n- Pick option 2 — doc lives at `specs/version-0-5-plan/v04-handoff.md` rather than expanding v0.4 `release-notes.md` §Validation baseline for v0.5. The consumption contract is forward-looking and belongs alongside its v0.5 consumers; v0.4 release notes stay scoped to what v0.4 ships. Decision rationale recorded in `specs/version-0-4-plan/implementation-log.md` §Task T-V04-012.\n- Defer T-V04-009 final close (README §Roadmap flip, `docs/specorator.md` v0.4 refs, final §Changes cross-check, frontmatter `status: complete`) to a follow-up PR alongside the v0.4 release tag. These are release-time operations; the v0.4 tag has not been cut. Stage 10 stays `in-progress` until that PR lands.\n\nSatisfies REQ-V04-009 (Expose release-quality signals for v0.5), NFR-V04-005 (machine-readability), SPEC-V04-008 (Release-quality output).\n\n## Files\n\n- `specs/version-0-5-plan/v04-handoff.md` (new) — the consumption contract.\n- `specs/version-0-4-plan/implementation-log.md` — appended §Task T-V04-012 with the location decision, edits, traceability, and the explicit T-V04-009 deferral.\n- `specs/version-0-4-plan/workflow-state.md` — T-V04-012 closeout hand-off note; `last_updated` and `last_agent` refreshed.\n\nNo changes to `release-notes.md` — handoff doc adds no new release-time verification commands; T-V04-011 already exercised the four signals end-to-end.\n\n## Test plan\n\n- [x] `npm ci` — exit 0 in fresh worktree.\n- [x] `npm run verify` — `verify: ok in 18.1s`. All bundled checks pass including `check:traceability` (no cross-feature ID leaks; the handoff doc deliberately uses prose / file paths for v0.5 IDs in v0.4 narrative artifacts per `docs/pr-ci-gate.md` §Cross-feature ID references in narrative).\n- [x] Manually re-read `specs/version-0-5-plan/v04-handoff.md` against `scripts/lib/quality-metrics.ts` types — every JSON shape claim matches the source.\n- [x] Manually re-read against `docs/pr-ci-gate.md` and `docs/quality-metrics.md` — no duplication; cross-links only.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/170/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/170/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25082771611,
      "node_id": "SE_lADOSNUxQM8AAAABBERF7s8AAAAF1wy4mw",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25082771611",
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
      "created_at": "2026-05-01T21:00:52Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/170",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/170/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/170/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/170/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/170",
        "id": 4366550510,
        "node_id": "PR_kwDOSNUxQM7Xhrza",
        "number": 170,
        "title": "feat(v04): T-V04-012 v0.5 release-quality handoff",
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
        "created_at": "2026-05-01T20:34:17Z",
        "updated_at": "2026-05-01T21:02:30Z",
        "closed_at": "2026-05-01T21:02:29Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/170",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/170",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/170.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/170.patch",
          "merged_at": "2026-05-01T21:02:29Z"
        },
        "body": "## Summary\n\n- Document the consumption contract for the four machine-readable quality signals v0.5 release-readiness must read before any GitHub Release or GitHub Package publish: `npm run quality:metrics --json` (QualityMetrics shape and per-field blocker rules), `--save` snapshot directory layout with `compareQualityMetrics` trend deltas, `npm run doctor` exit-code semantics, `npm run verify` exit-code semantics.\n- Pick option 2 — doc lives at `specs/version-0-5-plan/v04-handoff.md` rather than expanding v0.4 `release-notes.md` §Validation baseline for v0.5. The consumption contract is forward-looking and belongs alongside its v0.5 consumers; v0.4 release notes stay scoped to what v0.4 ships. Decision rationale recorded in `specs/version-0-4-plan/implementation-log.md` §Task T-V04-012.\n- Defer T-V04-009 final close (README §Roadmap flip, `docs/specorator.md` v0.4 refs, final §Changes cross-check, frontmatter `status: complete`) to a follow-up PR alongside the v0.4 release tag. These are release-time operations; the v0.4 tag has not been cut. Stage 10 stays `in-progress` until that PR lands.\n\nSatisfies REQ-V04-009 (Expose release-quality signals for v0.5), NFR-V04-005 (machine-readability), SPEC-V04-008 (Release-quality output).\n\n## Files\n\n- `specs/version-0-5-plan/v04-handoff.md` (new) — the consumption contract.\n- `specs/version-0-4-plan/implementation-log.md` — appended §Task T-V04-012 with the location decision, edits, traceability, and the explicit T-V04-009 deferral.\n- `specs/version-0-4-plan/workflow-state.md` — T-V04-012 closeout hand-off note; `last_updated` and `last_agent` refreshed.\n\nNo changes to `release-notes.md` — handoff doc adds no new release-time verification commands; T-V04-011 already exercised the four signals end-to-end.\n\n## Test plan\n\n- [x] `npm ci` — exit 0 in fresh worktree.\n- [x] `npm run verify` — `verify: ok in 18.1s`. All bundled checks pass including `check:traceability` (no cross-feature ID leaks; the handoff doc deliberately uses prose / file paths for v0.5 IDs in v0.4 narrative artifacts per `docs/pr-ci-gate.md` §Cross-feature ID references in narrative).\n- [x] Manually re-read `specs/version-0-5-plan/v04-handoff.md` against `scripts/lib/quality-metrics.ts` types — every JSON shape claim matches the source.\n- [x] Manually re-read against `docs/pr-ci-gate.md` and `docs/quality-metrics.md` — no duplication; cross-links only.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/170/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/170/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25082771587,
      "node_id": "MEE_lADOSNUxQM8AAAABBERF7s8AAAAF1wy4gw",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25082771587",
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
      "created_at": "2026-05-01T21:00:52Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/170",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/170/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/170/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/170/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/170",
        "id": 4366550510,
        "node_id": "PR_kwDOSNUxQM7Xhrza",
        "number": 170,
        "title": "feat(v04): T-V04-012 v0.5 release-quality handoff",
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
        "created_at": "2026-05-01T20:34:17Z",
        "updated_at": "2026-05-01T21:02:30Z",
        "closed_at": "2026-05-01T21:02:29Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/170",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/170",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/170.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/170.patch",
          "merged_at": "2026-05-01T21:02:29Z"
        },
        "body": "## Summary\n\n- Document the consumption contract for the four machine-readable quality signals v0.5 release-readiness must read before any GitHub Release or GitHub Package publish: `npm run quality:metrics --json` (QualityMetrics shape and per-field blocker rules), `--save` snapshot directory layout with `compareQualityMetrics` trend deltas, `npm run doctor` exit-code semantics, `npm run verify` exit-code semantics.\n- Pick option 2 — doc lives at `specs/version-0-5-plan/v04-handoff.md` rather than expanding v0.4 `release-notes.md` §Validation baseline for v0.5. The consumption contract is forward-looking and belongs alongside its v0.5 consumers; v0.4 release notes stay scoped to what v0.4 ships. Decision rationale recorded in `specs/version-0-4-plan/implementation-log.md` §Task T-V04-012.\n- Defer T-V04-009 final close (README §Roadmap flip, `docs/specorator.md` v0.4 refs, final §Changes cross-check, frontmatter `status: complete`) to a follow-up PR alongside the v0.4 release tag. These are release-time operations; the v0.4 tag has not been cut. Stage 10 stays `in-progress` until that PR lands.\n\nSatisfies REQ-V04-009 (Expose release-quality signals for v0.5), NFR-V04-005 (machine-readability), SPEC-V04-008 (Release-quality output).\n\n## Files\n\n- `specs/version-0-5-plan/v04-handoff.md` (new) — the consumption contract.\n- `specs/version-0-4-plan/implementation-log.md` — appended §Task T-V04-012 with the location decision, edits, traceability, and the explicit T-V04-009 deferral.\n- `specs/version-0-4-plan/workflow-state.md` — T-V04-012 closeout hand-off note; `last_updated` and `last_agent` refreshed.\n\nNo changes to `release-notes.md` — handoff doc adds no new release-time verification commands; T-V04-011 already exercised the four signals end-to-end.\n\n## Test plan\n\n- [x] `npm ci` — exit 0 in fresh worktree.\n- [x] `npm run verify` — `verify: ok in 18.1s`. All bundled checks pass including `check:traceability` (no cross-feature ID leaks; the handoff doc deliberately uses prose / file paths for v0.5 IDs in v0.4 narrative artifacts per `docs/pr-ci-gate.md` §Cross-feature ID references in narrative).\n- [x] Manually re-read `specs/version-0-5-plan/v04-handoff.md` against `scripts/lib/quality-metrics.ts` types — every JSON shape claim matches the source.\n- [x] Manually re-read against `docs/pr-ci-gate.md` and `docs/quality-metrics.md` — no duplication; cross-links only.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/170/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/170/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25082738516,
      "node_id": "SE_lADOSNUxQM8AAAABBERF7s8AAAAF1ww3VA",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25082738516",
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
      "created_at": "2026-05-01T20:59:17Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/170",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/170/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/170/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/170/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/170",
        "id": 4366550510,
        "node_id": "PR_kwDOSNUxQM7Xhrza",
        "number": 170,
        "title": "feat(v04): T-V04-012 v0.5 release-quality handoff",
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
        "created_at": "2026-05-01T20:34:17Z",
        "updated_at": "2026-05-01T21:02:30Z",
        "closed_at": "2026-05-01T21:02:29Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/170",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/170",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/170.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/170.patch",
          "merged_at": "2026-05-01T21:02:29Z"
        },
        "body": "## Summary\n\n- Document the consumption contract for the four machine-readable quality signals v0.5 release-readiness must read before any GitHub Release or GitHub Package publish: `npm run quality:metrics --json` (QualityMetrics shape and per-field blocker rules), `--save` snapshot directory layout with `compareQualityMetrics` trend deltas, `npm run doctor` exit-code semantics, `npm run verify` exit-code semantics.\n- Pick option 2 — doc lives at `specs/version-0-5-plan/v04-handoff.md` rather than expanding v0.4 `release-notes.md` §Validation baseline for v0.5. The consumption contract is forward-looking and belongs alongside its v0.5 consumers; v0.4 release notes stay scoped to what v0.4 ships. Decision rationale recorded in `specs/version-0-4-plan/implementation-log.md` §Task T-V04-012.\n- Defer T-V04-009 final close (README §Roadmap flip, `docs/specorator.md` v0.4 refs, final §Changes cross-check, frontmatter `status: complete`) to a follow-up PR alongside the v0.4 release tag. These are release-time operations; the v0.4 tag has not been cut. Stage 10 stays `in-progress` until that PR lands.\n\nSatisfies REQ-V04-009 (Expose release-quality signals for v0.5), NFR-V04-005 (machine-readability), SPEC-V04-008 (Release-quality output).\n\n## Files\n\n- `specs/version-0-5-plan/v04-handoff.md` (new) — the consumption contract.\n- `specs/version-0-4-plan/implementation-log.md` — appended §Task T-V04-012 with the location decision, edits, traceability, and the explicit T-V04-009 deferral.\n- `specs/version-0-4-plan/workflow-state.md` — T-V04-012 closeout hand-off note; `last_updated` and `last_agent` refreshed.\n\nNo changes to `release-notes.md` — handoff doc adds no new release-time verification commands; T-V04-011 already exercised the four signals end-to-end.\n\n## Test plan\n\n- [x] `npm ci` — exit 0 in fresh worktree.\n- [x] `npm run verify` — `verify: ok in 18.1s`. All bundled checks pass including `check:traceability` (no cross-feature ID leaks; the handoff doc deliberately uses prose / file paths for v0.5 IDs in v0.4 narrative artifacts per `docs/pr-ci-gate.md` §Cross-feature ID references in narrative).\n- [x] Manually re-read `specs/version-0-5-plan/v04-handoff.md` against `scripts/lib/quality-metrics.ts` types — every JSON shape claim matches the source.\n- [x] Manually re-read against `docs/pr-ci-gate.md` and `docs/quality-metrics.md` — no duplication; cross-links only.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/170/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/170/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25082738453,
      "node_id": "MEE_lADOSNUxQM8AAAABBERF7s8AAAAF1ww3FQ",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25082738453",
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
      "created_at": "2026-05-01T20:59:17Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/170",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/170/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/170/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/170/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/170",
        "id": 4366550510,
        "node_id": "PR_kwDOSNUxQM7Xhrza",
        "number": 170,
        "title": "feat(v04): T-V04-012 v0.5 release-quality handoff",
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
        "created_at": "2026-05-01T20:34:17Z",
        "updated_at": "2026-05-01T21:02:30Z",
        "closed_at": "2026-05-01T21:02:29Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/170",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/170",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/170.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/170.patch",
          "merged_at": "2026-05-01T21:02:29Z"
        },
        "body": "## Summary\n\n- Document the consumption contract for the four machine-readable quality signals v0.5 release-readiness must read before any GitHub Release or GitHub Package publish: `npm run quality:metrics --json` (QualityMetrics shape and per-field blocker rules), `--save` snapshot directory layout with `compareQualityMetrics` trend deltas, `npm run doctor` exit-code semantics, `npm run verify` exit-code semantics.\n- Pick option 2 — doc lives at `specs/version-0-5-plan/v04-handoff.md` rather than expanding v0.4 `release-notes.md` §Validation baseline for v0.5. The consumption contract is forward-looking and belongs alongside its v0.5 consumers; v0.4 release notes stay scoped to what v0.4 ships. Decision rationale recorded in `specs/version-0-4-plan/implementation-log.md` §Task T-V04-012.\n- Defer T-V04-009 final close (README §Roadmap flip, `docs/specorator.md` v0.4 refs, final §Changes cross-check, frontmatter `status: complete`) to a follow-up PR alongside the v0.4 release tag. These are release-time operations; the v0.4 tag has not been cut. Stage 10 stays `in-progress` until that PR lands.\n\nSatisfies REQ-V04-009 (Expose release-quality signals for v0.5), NFR-V04-005 (machine-readability), SPEC-V04-008 (Release-quality output).\n\n## Files\n\n- `specs/version-0-5-plan/v04-handoff.md` (new) — the consumption contract.\n- `specs/version-0-4-plan/implementation-log.md` — appended §Task T-V04-012 with the location decision, edits, traceability, and the explicit T-V04-009 deferral.\n- `specs/version-0-4-plan/workflow-state.md` — T-V04-012 closeout hand-off note; `last_updated` and `last_agent` refreshed.\n\nNo changes to `release-notes.md` — handoff doc adds no new release-time verification commands; T-V04-011 already exercised the four signals end-to-end.\n\n## Test plan\n\n- [x] `npm ci` — exit 0 in fresh worktree.\n- [x] `npm run verify` — `verify: ok in 18.1s`. All bundled checks pass including `check:traceability` (no cross-feature ID leaks; the handoff doc deliberately uses prose / file paths for v0.5 IDs in v0.4 narrative artifacts per `docs/pr-ci-gate.md` §Cross-feature ID references in narrative).\n- [x] Manually re-read `specs/version-0-5-plan/v04-handoff.md` against `scripts/lib/quality-metrics.ts` types — every JSON shape claim matches the source.\n- [x] Manually re-read against `docs/pr-ci-gate.md` and `docs/quality-metrics.md` — no duplication; cross-links only.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/170/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/170/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25082735128,
      "node_id": "REFE_lADOSNUxQM8AAAABBERF7s8AAAAF1wwqGA",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25082735128",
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
      "commit_id": "9df053b061764d20199f4943873d537b7e08fa08",
      "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/9df053b061764d20199f4943873d537b7e08fa08",
      "created_at": "2026-05-01T20:59:07Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/170",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/170/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/170/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/170/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/170",
        "id": 4366550510,
        "node_id": "PR_kwDOSNUxQM7Xhrza",
        "number": 170,
        "title": "feat(v04): T-V04-012 v0.5 release-quality handoff",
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
        "created_at": "2026-05-01T20:34:17Z",
        "updated_at": "2026-05-01T21:02:30Z",
        "closed_at": "2026-05-01T21:02:29Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/170",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/170",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/170.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/170.patch",
          "merged_at": "2026-05-01T21:02:29Z"
        },
        "body": "## Summary\n\n- Document the consumption contract for the four machine-readable quality signals v0.5 release-readiness must read before any GitHub Release or GitHub Package publish: `npm run quality:metrics --json` (QualityMetrics shape and per-field blocker rules), `--save` snapshot directory layout with `compareQualityMetrics` trend deltas, `npm run doctor` exit-code semantics, `npm run verify` exit-code semantics.\n- Pick option 2 — doc lives at `specs/version-0-5-plan/v04-handoff.md` rather than expanding v0.4 `release-notes.md` §Validation baseline for v0.5. The consumption contract is forward-looking and belongs alongside its v0.5 consumers; v0.4 release notes stay scoped to what v0.4 ships. Decision rationale recorded in `specs/version-0-4-plan/implementation-log.md` §Task T-V04-012.\n- Defer T-V04-009 final close (README §Roadmap flip, `docs/specorator.md` v0.4 refs, final §Changes cross-check, frontmatter `status: complete`) to a follow-up PR alongside the v0.4 release tag. These are release-time operations; the v0.4 tag has not been cut. Stage 10 stays `in-progress` until that PR lands.\n\nSatisfies REQ-V04-009 (Expose release-quality signals for v0.5), NFR-V04-005 (machine-readability), SPEC-V04-008 (Release-quality output).\n\n## Files\n\n- `specs/version-0-5-plan/v04-handoff.md` (new) — the consumption contract.\n- `specs/version-0-4-plan/implementation-log.md` — appended §Task T-V04-012 with the location decision, edits, traceability, and the explicit T-V04-009 deferral.\n- `specs/version-0-4-plan/workflow-state.md` — T-V04-012 closeout hand-off note; `last_updated` and `last_agent` refreshed.\n\nNo changes to `release-notes.md` — handoff doc adds no new release-time verification commands; T-V04-011 already exercised the four signals end-to-end.\n\n## Test plan\n\n- [x] `npm ci` — exit 0 in fresh worktree.\n- [x] `npm run verify` — `verify: ok in 18.1s`. All bundled checks pass including `check:traceability` (no cross-feature ID leaks; the handoff doc deliberately uses prose / file paths for v0.5 IDs in v0.4 narrative artifacts per `docs/pr-ci-gate.md` §Cross-feature ID references in narrative).\n- [x] Manually re-read `specs/version-0-5-plan/v04-handoff.md` against `scripts/lib/quality-metrics.ts` types — every JSON shape claim matches the source.\n- [x] Manually re-read against `docs/pr-ci-gate.md` and `docs/quality-metrics.md` — no duplication; cross-links only.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/170/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/170/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25082619420,
      "node_id": "SE_lADOSNUxQM8AAAABBERF7s8AAAAF1wpmHA",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25082619420",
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
      "created_at": "2026-05-01T20:54:09Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/170",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/170/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/170/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/170/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/170",
        "id": 4366550510,
        "node_id": "PR_kwDOSNUxQM7Xhrza",
        "number": 170,
        "title": "feat(v04): T-V04-012 v0.5 release-quality handoff",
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
        "created_at": "2026-05-01T20:34:17Z",
        "updated_at": "2026-05-01T21:02:30Z",
        "closed_at": "2026-05-01T21:02:29Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/170",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/170",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/170.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/170.patch",
          "merged_at": "2026-05-01T21:02:29Z"
        },
        "body": "## Summary\n\n- Document the consumption contract for the four machine-readable quality signals v0.5 release-readiness must read before any GitHub Release or GitHub Package publish: `npm run quality:metrics --json` (QualityMetrics shape and per-field blocker rules), `--save` snapshot directory layout with `compareQualityMetrics` trend deltas, `npm run doctor` exit-code semantics, `npm run verify` exit-code semantics.\n- Pick option 2 — doc lives at `specs/version-0-5-plan/v04-handoff.md` rather than expanding v0.4 `release-notes.md` §Validation baseline for v0.5. The consumption contract is forward-looking and belongs alongside its v0.5 consumers; v0.4 release notes stay scoped to what v0.4 ships. Decision rationale recorded in `specs/version-0-4-plan/implementation-log.md` §Task T-V04-012.\n- Defer T-V04-009 final close (README §Roadmap flip, `docs/specorator.md` v0.4 refs, final §Changes cross-check, frontmatter `status: complete`) to a follow-up PR alongside the v0.4 release tag. These are release-time operations; the v0.4 tag has not been cut. Stage 10 stays `in-progress` until that PR lands.\n\nSatisfies REQ-V04-009 (Expose release-quality signals for v0.5), NFR-V04-005 (machine-readability), SPEC-V04-008 (Release-quality output).\n\n## Files\n\n- `specs/version-0-5-plan/v04-handoff.md` (new) — the consumption contract.\n- `specs/version-0-4-plan/implementation-log.md` — appended §Task T-V04-012 with the location decision, edits, traceability, and the explicit T-V04-009 deferral.\n- `specs/version-0-4-plan/workflow-state.md` — T-V04-012 closeout hand-off note; `last_updated` and `last_agent` refreshed.\n\nNo changes to `release-notes.md` — handoff doc adds no new release-time verification commands; T-V04-011 already exercised the four signals end-to-end.\n\n## Test plan\n\n- [x] `npm ci` — exit 0 in fresh worktree.\n- [x] `npm run verify` — `verify: ok in 18.1s`. All bundled checks pass including `check:traceability` (no cross-feature ID leaks; the handoff doc deliberately uses prose / file paths for v0.5 IDs in v0.4 narrative artifacts per `docs/pr-ci-gate.md` §Cross-feature ID references in narrative).\n- [x] Manually re-read `specs/version-0-5-plan/v04-handoff.md` against `scripts/lib/quality-metrics.ts` types — every JSON shape claim matches the source.\n- [x] Manually re-read against `docs/pr-ci-gate.md` and `docs/quality-metrics.md` — no duplication; cross-links only.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/170/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/170/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25082619395,
      "node_id": "MEE_lADOSNUxQM8AAAABBERF7s8AAAAF1wpmAw",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25082619395",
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
      "created_at": "2026-05-01T20:54:09Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/170",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/170/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/170/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/170/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/170",
        "id": 4366550510,
        "node_id": "PR_kwDOSNUxQM7Xhrza",
        "number": 170,
        "title": "feat(v04): T-V04-012 v0.5 release-quality handoff",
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
        "created_at": "2026-05-01T20:34:17Z",
        "updated_at": "2026-05-01T21:02:30Z",
        "closed_at": "2026-05-01T21:02:29Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/170",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/170",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/170.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/170.patch",
          "merged_at": "2026-05-01T21:02:29Z"
        },
        "body": "## Summary\n\n- Document the consumption contract for the four machine-readable quality signals v0.5 release-readiness must read before any GitHub Release or GitHub Package publish: `npm run quality:metrics --json` (QualityMetrics shape and per-field blocker rules), `--save` snapshot directory layout with `compareQualityMetrics` trend deltas, `npm run doctor` exit-code semantics, `npm run verify` exit-code semantics.\n- Pick option 2 — doc lives at `specs/version-0-5-plan/v04-handoff.md` rather than expanding v0.4 `release-notes.md` §Validation baseline for v0.5. The consumption contract is forward-looking and belongs alongside its v0.5 consumers; v0.4 release notes stay scoped to what v0.4 ships. Decision rationale recorded in `specs/version-0-4-plan/implementation-log.md` §Task T-V04-012.\n- Defer T-V04-009 final close (README §Roadmap flip, `docs/specorator.md` v0.4 refs, final §Changes cross-check, frontmatter `status: complete`) to a follow-up PR alongside the v0.4 release tag. These are release-time operations; the v0.4 tag has not been cut. Stage 10 stays `in-progress` until that PR lands.\n\nSatisfies REQ-V04-009 (Expose release-quality signals for v0.5), NFR-V04-005 (machine-readability), SPEC-V04-008 (Release-quality output).\n\n## Files\n\n- `specs/version-0-5-plan/v04-handoff.md` (new) — the consumption contract.\n- `specs/version-0-4-plan/implementation-log.md` — appended §Task T-V04-012 with the location decision, edits, traceability, and the explicit T-V04-009 deferral.\n- `specs/version-0-4-plan/workflow-state.md` — T-V04-012 closeout hand-off note; `last_updated` and `last_agent` refreshed.\n\nNo changes to `release-notes.md` — handoff doc adds no new release-time verification commands; T-V04-011 already exercised the four signals end-to-end.\n\n## Test plan\n\n- [x] `npm ci` — exit 0 in fresh worktree.\n- [x] `npm run verify` — `verify: ok in 18.1s`. All bundled checks pass including `check:traceability` (no cross-feature ID leaks; the handoff doc deliberately uses prose / file paths for v0.5 IDs in v0.4 narrative artifacts per `docs/pr-ci-gate.md` §Cross-feature ID references in narrative).\n- [x] Manually re-read `specs/version-0-5-plan/v04-handoff.md` against `scripts/lib/quality-metrics.ts` types — every JSON shape claim matches the source.\n- [x] Manually re-read against `docs/pr-ci-gate.md` and `docs/quality-metrics.md` — no duplication; cross-links only.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/170/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/170/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25082615741,
      "node_id": "REFE_lADOSNUxQM8AAAABBERF7s8AAAAF1wpXvQ",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25082615741",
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
      "commit_id": "164923b9551476f202426b6553c3a2308195b586",
      "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/164923b9551476f202426b6553c3a2308195b586",
      "created_at": "2026-05-01T20:53:59Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/170",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/170/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/170/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/170/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/170",
        "id": 4366550510,
        "node_id": "PR_kwDOSNUxQM7Xhrza",
        "number": 170,
        "title": "feat(v04): T-V04-012 v0.5 release-quality handoff",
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
        "created_at": "2026-05-01T20:34:17Z",
        "updated_at": "2026-05-01T21:02:30Z",
        "closed_at": "2026-05-01T21:02:29Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/170",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/170",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/170.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/170.patch",
          "merged_at": "2026-05-01T21:02:29Z"
        },
        "body": "## Summary\n\n- Document the consumption contract for the four machine-readable quality signals v0.5 release-readiness must read before any GitHub Release or GitHub Package publish: `npm run quality:metrics --json` (QualityMetrics shape and per-field blocker rules), `--save` snapshot directory layout with `compareQualityMetrics` trend deltas, `npm run doctor` exit-code semantics, `npm run verify` exit-code semantics.\n- Pick option 2 — doc lives at `specs/version-0-5-plan/v04-handoff.md` rather than expanding v0.4 `release-notes.md` §Validation baseline for v0.5. The consumption contract is forward-looking and belongs alongside its v0.5 consumers; v0.4 release notes stay scoped to what v0.4 ships. Decision rationale recorded in `specs/version-0-4-plan/implementation-log.md` §Task T-V04-012.\n- Defer T-V04-009 final close (README §Roadmap flip, `docs/specorator.md` v0.4 refs, final §Changes cross-check, frontmatter `status: complete`) to a follow-up PR alongside the v0.4 release tag. These are release-time operations; the v0.4 tag has not been cut. Stage 10 stays `in-progress` until that PR lands.\n\nSatisfies REQ-V04-009 (Expose release-quality signals for v0.5), NFR-V04-005 (machine-readability), SPEC-V04-008 (Release-quality output).\n\n## Files\n\n- `specs/version-0-5-plan/v04-handoff.md` (new) — the consumption contract.\n- `specs/version-0-4-plan/implementation-log.md` — appended §Task T-V04-012 with the location decision, edits, traceability, and the explicit T-V04-009 deferral.\n- `specs/version-0-4-plan/workflow-state.md` — T-V04-012 closeout hand-off note; `last_updated` and `last_agent` refreshed.\n\nNo changes to `release-notes.md` — handoff doc adds no new release-time verification commands; T-V04-011 already exercised the four signals end-to-end.\n\n## Test plan\n\n- [x] `npm ci` — exit 0 in fresh worktree.\n- [x] `npm run verify` — `verify: ok in 18.1s`. All bundled checks pass including `check:traceability` (no cross-feature ID leaks; the handoff doc deliberately uses prose / file paths for v0.5 IDs in v0.4 narrative artifacts per `docs/pr-ci-gate.md` §Cross-feature ID references in narrative).\n- [x] Manually re-read `specs/version-0-5-plan/v04-handoff.md` against `scripts/lib/quality-metrics.ts` types — every JSON shape claim matches the source.\n- [x] Manually re-read against `docs/pr-ci-gate.md` and `docs/quality-metrics.md` — no duplication; cross-links only.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/170/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/170/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25082449098,
      "node_id": "SE_lADOSNUxQM8AAAABBERF7s8AAAAF1wfMyg",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25082449098",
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
      "created_at": "2026-05-01T20:47:58Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/170",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/170/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/170/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/170/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/170",
        "id": 4366550510,
        "node_id": "PR_kwDOSNUxQM7Xhrza",
        "number": 170,
        "title": "feat(v04): T-V04-012 v0.5 release-quality handoff",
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
        "created_at": "2026-05-01T20:34:17Z",
        "updated_at": "2026-05-01T21:02:30Z",
        "closed_at": "2026-05-01T21:02:29Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/170",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/170",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/170.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/170.patch",
          "merged_at": "2026-05-01T21:02:29Z"
        },
        "body": "## Summary\n\n- Document the consumption contract for the four machine-readable quality signals v0.5 release-readiness must read before any GitHub Release or GitHub Package publish: `npm run quality:metrics --json` (QualityMetrics shape and per-field blocker rules), `--save` snapshot directory layout with `compareQualityMetrics` trend deltas, `npm run doctor` exit-code semantics, `npm run verify` exit-code semantics.\n- Pick option 2 — doc lives at `specs/version-0-5-plan/v04-handoff.md` rather than expanding v0.4 `release-notes.md` §Validation baseline for v0.5. The consumption contract is forward-looking and belongs alongside its v0.5 consumers; v0.4 release notes stay scoped to what v0.4 ships. Decision rationale recorded in `specs/version-0-4-plan/implementation-log.md` §Task T-V04-012.\n- Defer T-V04-009 final close (README §Roadmap flip, `docs/specorator.md` v0.4 refs, final §Changes cross-check, frontmatter `status: complete`) to a follow-up PR alongside the v0.4 release tag. These are release-time operations; the v0.4 tag has not been cut. Stage 10 stays `in-progress` until that PR lands.\n\nSatisfies REQ-V04-009 (Expose release-quality signals for v0.5), NFR-V04-005 (machine-readability), SPEC-V04-008 (Release-quality output).\n\n## Files\n\n- `specs/version-0-5-plan/v04-handoff.md` (new) — the consumption contract.\n- `specs/version-0-4-plan/implementation-log.md` — appended §Task T-V04-012 with the location decision, edits, traceability, and the explicit T-V04-009 deferral.\n- `specs/version-0-4-plan/workflow-state.md` — T-V04-012 closeout hand-off note; `last_updated` and `last_agent` refreshed.\n\nNo changes to `release-notes.md` — handoff doc adds no new release-time verification commands; T-V04-011 already exercised the four signals end-to-end.\n\n## Test plan\n\n- [x] `npm ci` — exit 0 in fresh worktree.\n- [x] `npm run verify` — `verify: ok in 18.1s`. All bundled checks pass including `check:traceability` (no cross-feature ID leaks; the handoff doc deliberately uses prose / file paths for v0.5 IDs in v0.4 narrative artifacts per `docs/pr-ci-gate.md` §Cross-feature ID references in narrative).\n- [x] Manually re-read `specs/version-0-5-plan/v04-handoff.md` against `scripts/lib/quality-metrics.ts` types — every JSON shape claim matches the source.\n- [x] Manually re-read against `docs/pr-ci-gate.md` and `docs/quality-metrics.md` — no duplication; cross-links only.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/170/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/170/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25082449049,
      "node_id": "MEE_lADOSNUxQM8AAAABBERF7s8AAAAF1wfMmQ",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25082449049",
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
      "created_at": "2026-05-01T20:47:58Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/170",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/170/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/170/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/170/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/170",
        "id": 4366550510,
        "node_id": "PR_kwDOSNUxQM7Xhrza",
        "number": 170,
        "title": "feat(v04): T-V04-012 v0.5 release-quality handoff",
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
        "created_at": "2026-05-01T20:34:17Z",
        "updated_at": "2026-05-01T21:02:30Z",
        "closed_at": "2026-05-01T21:02:29Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/170",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/170",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/170.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/170.patch",
          "merged_at": "2026-05-01T21:02:29Z"
        },
        "body": "## Summary\n\n- Document the consumption contract for the four machine-readable quality signals v0.5 release-readiness must read before any GitHub Release or GitHub Package publish: `npm run quality:metrics --json` (QualityMetrics shape and per-field blocker rules), `--save` snapshot directory layout with `compareQualityMetrics` trend deltas, `npm run doctor` exit-code semantics, `npm run verify` exit-code semantics.\n- Pick option 2 — doc lives at `specs/version-0-5-plan/v04-handoff.md` rather than expanding v0.4 `release-notes.md` §Validation baseline for v0.5. The consumption contract is forward-looking and belongs alongside its v0.5 consumers; v0.4 release notes stay scoped to what v0.4 ships. Decision rationale recorded in `specs/version-0-4-plan/implementation-log.md` §Task T-V04-012.\n- Defer T-V04-009 final close (README §Roadmap flip, `docs/specorator.md` v0.4 refs, final §Changes cross-check, frontmatter `status: complete`) to a follow-up PR alongside the v0.4 release tag. These are release-time operations; the v0.4 tag has not been cut. Stage 10 stays `in-progress` until that PR lands.\n\nSatisfies REQ-V04-009 (Expose release-quality signals for v0.5), NFR-V04-005 (machine-readability), SPEC-V04-008 (Release-quality output).\n\n## Files\n\n- `specs/version-0-5-plan/v04-handoff.md` (new) — the consumption contract.\n- `specs/version-0-4-plan/implementation-log.md` — appended §Task T-V04-012 with the location decision, edits, traceability, and the explicit T-V04-009 deferral.\n- `specs/version-0-4-plan/workflow-state.md` — T-V04-012 closeout hand-off note; `last_updated` and `last_agent` refreshed.\n\nNo changes to `release-notes.md` — handoff doc adds no new release-time verification commands; T-V04-011 already exercised the four signals end-to-end.\n\n## Test plan\n\n- [x] `npm ci` — exit 0 in fresh worktree.\n- [x] `npm run verify` — `verify: ok in 18.1s`. All bundled checks pass including `check:traceability` (no cross-feature ID leaks; the handoff doc deliberately uses prose / file paths for v0.5 IDs in v0.4 narrative artifacts per `docs/pr-ci-gate.md` §Cross-feature ID references in narrative).\n- [x] Manually re-read `specs/version-0-5-plan/v04-handoff.md` against `scripts/lib/quality-metrics.ts` types — every JSON shape claim matches the source.\n- [x] Manually re-read against `docs/pr-ci-gate.md` and `docs/quality-metrics.md` — no duplication; cross-links only.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/170/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/170/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25082445383,
      "node_id": "REFE_lADOSNUxQM8AAAABBERF7s8AAAAF1we-Rw",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25082445383",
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
      "commit_id": "f0dbab8a5076ae55cea237a19c77f8e46754150f",
      "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/f0dbab8a5076ae55cea237a19c77f8e46754150f",
      "created_at": "2026-05-01T20:47:49Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/170",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/170/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/170/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/170/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/170",
        "id": 4366550510,
        "node_id": "PR_kwDOSNUxQM7Xhrza",
        "number": 170,
        "title": "feat(v04): T-V04-012 v0.5 release-quality handoff",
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
        "created_at": "2026-05-01T20:34:17Z",
        "updated_at": "2026-05-01T21:02:30Z",
        "closed_at": "2026-05-01T21:02:29Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/170",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/170",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/170.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/170.patch",
          "merged_at": "2026-05-01T21:02:29Z"
        },
        "body": "## Summary\n\n- Document the consumption contract for the four machine-readable quality signals v0.5 release-readiness must read before any GitHub Release or GitHub Package publish: `npm run quality:metrics --json` (QualityMetrics shape and per-field blocker rules), `--save` snapshot directory layout with `compareQualityMetrics` trend deltas, `npm run doctor` exit-code semantics, `npm run verify` exit-code semantics.\n- Pick option 2 — doc lives at `specs/version-0-5-plan/v04-handoff.md` rather than expanding v0.4 `release-notes.md` §Validation baseline for v0.5. The consumption contract is forward-looking and belongs alongside its v0.5 consumers; v0.4 release notes stay scoped to what v0.4 ships. Decision rationale recorded in `specs/version-0-4-plan/implementation-log.md` §Task T-V04-012.\n- Defer T-V04-009 final close (README §Roadmap flip, `docs/specorator.md` v0.4 refs, final §Changes cross-check, frontmatter `status: complete`) to a follow-up PR alongside the v0.4 release tag. These are release-time operations; the v0.4 tag has not been cut. Stage 10 stays `in-progress` until that PR lands.\n\nSatisfies REQ-V04-009 (Expose release-quality signals for v0.5), NFR-V04-005 (machine-readability), SPEC-V04-008 (Release-quality output).\n\n## Files\n\n- `specs/version-0-5-plan/v04-handoff.md` (new) — the consumption contract.\n- `specs/version-0-4-plan/implementation-log.md` — appended §Task T-V04-012 with the location decision, edits, traceability, and the explicit T-V04-009 deferral.\n- `specs/version-0-4-plan/workflow-state.md` — T-V04-012 closeout hand-off note; `last_updated` and `last_agent` refreshed.\n\nNo changes to `release-notes.md` — handoff doc adds no new release-time verification commands; T-V04-011 already exercised the four signals end-to-end.\n\n## Test plan\n\n- [x] `npm ci` — exit 0 in fresh worktree.\n- [x] `npm run verify` — `verify: ok in 18.1s`. All bundled checks pass including `check:traceability` (no cross-feature ID leaks; the handoff doc deliberately uses prose / file paths for v0.5 IDs in v0.4 narrative artifacts per `docs/pr-ci-gate.md` §Cross-feature ID references in narrative).\n- [x] Manually re-read `specs/version-0-5-plan/v04-handoff.md` against `scripts/lib/quality-metrics.ts` types — every JSON shape claim matches the source.\n- [x] Manually re-read against `docs/pr-ci-gate.md` and `docs/quality-metrics.md` — no duplication; cross-links only.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/170/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/170/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25082305528,
      "node_id": "SE_lADOSNUxQM8AAAABBERF7s8AAAAF1wWb-A",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25082305528",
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
      "created_at": "2026-05-01T20:42:11Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/170",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/170/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/170/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/170/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/170",
        "id": 4366550510,
        "node_id": "PR_kwDOSNUxQM7Xhrza",
        "number": 170,
        "title": "feat(v04): T-V04-012 v0.5 release-quality handoff",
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
        "created_at": "2026-05-01T20:34:17Z",
        "updated_at": "2026-05-01T21:02:30Z",
        "closed_at": "2026-05-01T21:02:29Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/170",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/170",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/170.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/170.patch",
          "merged_at": "2026-05-01T21:02:29Z"
        },
        "body": "## Summary\n\n- Document the consumption contract for the four machine-readable quality signals v0.5 release-readiness must read before any GitHub Release or GitHub Package publish: `npm run quality:metrics --json` (QualityMetrics shape and per-field blocker rules), `--save` snapshot directory layout with `compareQualityMetrics` trend deltas, `npm run doctor` exit-code semantics, `npm run verify` exit-code semantics.\n- Pick option 2 — doc lives at `specs/version-0-5-plan/v04-handoff.md` rather than expanding v0.4 `release-notes.md` §Validation baseline for v0.5. The consumption contract is forward-looking and belongs alongside its v0.5 consumers; v0.4 release notes stay scoped to what v0.4 ships. Decision rationale recorded in `specs/version-0-4-plan/implementation-log.md` §Task T-V04-012.\n- Defer T-V04-009 final close (README §Roadmap flip, `docs/specorator.md` v0.4 refs, final §Changes cross-check, frontmatter `status: complete`) to a follow-up PR alongside the v0.4 release tag. These are release-time operations; the v0.4 tag has not been cut. Stage 10 stays `in-progress` until that PR lands.\n\nSatisfies REQ-V04-009 (Expose release-quality signals for v0.5), NFR-V04-005 (machine-readability), SPEC-V04-008 (Release-quality output).\n\n## Files\n\n- `specs/version-0-5-plan/v04-handoff.md` (new) — the consumption contract.\n- `specs/version-0-4-plan/implementation-log.md` — appended §Task T-V04-012 with the location decision, edits, traceability, and the explicit T-V04-009 deferral.\n- `specs/version-0-4-plan/workflow-state.md` — T-V04-012 closeout hand-off note; `last_updated` and `last_agent` refreshed.\n\nNo changes to `release-notes.md` — handoff doc adds no new release-time verification commands; T-V04-011 already exercised the four signals end-to-end.\n\n## Test plan\n\n- [x] `npm ci` — exit 0 in fresh worktree.\n- [x] `npm run verify` — `verify: ok in 18.1s`. All bundled checks pass including `check:traceability` (no cross-feature ID leaks; the handoff doc deliberately uses prose / file paths for v0.5 IDs in v0.4 narrative artifacts per `docs/pr-ci-gate.md` §Cross-feature ID references in narrative).\n- [x] Manually re-read `specs/version-0-5-plan/v04-handoff.md` against `scripts/lib/quality-metrics.ts` types — every JSON shape claim matches the source.\n- [x] Manually re-read against `docs/pr-ci-gate.md` and `docs/quality-metrics.md` — no duplication; cross-links only.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/170/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/170/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25082305469,
      "node_id": "MEE_lADOSNUxQM8AAAABBERF7s8AAAAF1wWbvQ",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25082305469",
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
      "created_at": "2026-05-01T20:42:11Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/170",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/170/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/170/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/170/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/170",
        "id": 4366550510,
        "node_id": "PR_kwDOSNUxQM7Xhrza",
        "number": 170,
        "title": "feat(v04): T-V04-012 v0.5 release-quality handoff",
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
        "created_at": "2026-05-01T20:34:17Z",
        "updated_at": "2026-05-01T21:02:30Z",
        "closed_at": "2026-05-01T21:02:29Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/170",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/170",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/170.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/170.patch",
          "merged_at": "2026-05-01T21:02:29Z"
        },
        "body": "## Summary\n\n- Document the consumption contract for the four machine-readable quality signals v0.5 release-readiness must read before any GitHub Release or GitHub Package publish: `npm run quality:metrics --json` (QualityMetrics shape and per-field blocker rules), `--save` snapshot directory layout with `compareQualityMetrics` trend deltas, `npm run doctor` exit-code semantics, `npm run verify` exit-code semantics.\n- Pick option 2 — doc lives at `specs/version-0-5-plan/v04-handoff.md` rather than expanding v0.4 `release-notes.md` §Validation baseline for v0.5. The consumption contract is forward-looking and belongs alongside its v0.5 consumers; v0.4 release notes stay scoped to what v0.4 ships. Decision rationale recorded in `specs/version-0-4-plan/implementation-log.md` §Task T-V04-012.\n- Defer T-V04-009 final close (README §Roadmap flip, `docs/specorator.md` v0.4 refs, final §Changes cross-check, frontmatter `status: complete`) to a follow-up PR alongside the v0.4 release tag. These are release-time operations; the v0.4 tag has not been cut. Stage 10 stays `in-progress` until that PR lands.\n\nSatisfies REQ-V04-009 (Expose release-quality signals for v0.5), NFR-V04-005 (machine-readability), SPEC-V04-008 (Release-quality output).\n\n## Files\n\n- `specs/version-0-5-plan/v04-handoff.md` (new) — the consumption contract.\n- `specs/version-0-4-plan/implementation-log.md` — appended §Task T-V04-012 with the location decision, edits, traceability, and the explicit T-V04-009 deferral.\n- `specs/version-0-4-plan/workflow-state.md` — T-V04-012 closeout hand-off note; `last_updated` and `last_agent` refreshed.\n\nNo changes to `release-notes.md` — handoff doc adds no new release-time verification commands; T-V04-011 already exercised the four signals end-to-end.\n\n## Test plan\n\n- [x] `npm ci` — exit 0 in fresh worktree.\n- [x] `npm run verify` — `verify: ok in 18.1s`. All bundled checks pass including `check:traceability` (no cross-feature ID leaks; the handoff doc deliberately uses prose / file paths for v0.5 IDs in v0.4 narrative artifacts per `docs/pr-ci-gate.md` §Cross-feature ID references in narrative).\n- [x] Manually re-read `specs/version-0-5-plan/v04-handoff.md` against `scripts/lib/quality-metrics.ts` types — every JSON shape claim matches the source.\n- [x] Manually re-read against `docs/pr-ci-gate.md` and `docs/quality-metrics.md` — no duplication; cross-links only.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/170/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/170/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25082301690,
      "node_id": "REFE_lADOSNUxQM8AAAABBERF7s8AAAAF1wWM-g",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25082301690",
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
      "commit_id": "df531f7dfeed2e10f5be58368b08cf20e7f1038f",
      "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/df531f7dfeed2e10f5be58368b08cf20e7f1038f",
      "created_at": "2026-05-01T20:42:01Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/170",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/170/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/170/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/170/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/170",
        "id": 4366550510,
        "node_id": "PR_kwDOSNUxQM7Xhrza",
        "number": 170,
        "title": "feat(v04): T-V04-012 v0.5 release-quality handoff",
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
        "created_at": "2026-05-01T20:34:17Z",
        "updated_at": "2026-05-01T21:02:30Z",
        "closed_at": "2026-05-01T21:02:29Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/170",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/170",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/170.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/170.patch",
          "merged_at": "2026-05-01T21:02:29Z"
        },
        "body": "## Summary\n\n- Document the consumption contract for the four machine-readable quality signals v0.5 release-readiness must read before any GitHub Release or GitHub Package publish: `npm run quality:metrics --json` (QualityMetrics shape and per-field blocker rules), `--save` snapshot directory layout with `compareQualityMetrics` trend deltas, `npm run doctor` exit-code semantics, `npm run verify` exit-code semantics.\n- Pick option 2 — doc lives at `specs/version-0-5-plan/v04-handoff.md` rather than expanding v0.4 `release-notes.md` §Validation baseline for v0.5. The consumption contract is forward-looking and belongs alongside its v0.5 consumers; v0.4 release notes stay scoped to what v0.4 ships. Decision rationale recorded in `specs/version-0-4-plan/implementation-log.md` §Task T-V04-012.\n- Defer T-V04-009 final close (README §Roadmap flip, `docs/specorator.md` v0.4 refs, final §Changes cross-check, frontmatter `status: complete`) to a follow-up PR alongside the v0.4 release tag. These are release-time operations; the v0.4 tag has not been cut. Stage 10 stays `in-progress` until that PR lands.\n\nSatisfies REQ-V04-009 (Expose release-quality signals for v0.5), NFR-V04-005 (machine-readability), SPEC-V04-008 (Release-quality output).\n\n## Files\n\n- `specs/version-0-5-plan/v04-handoff.md` (new) — the consumption contract.\n- `specs/version-0-4-plan/implementation-log.md` — appended §Task T-V04-012 with the location decision, edits, traceability, and the explicit T-V04-009 deferral.\n- `specs/version-0-4-plan/workflow-state.md` — T-V04-012 closeout hand-off note; `last_updated` and `last_agent` refreshed.\n\nNo changes to `release-notes.md` — handoff doc adds no new release-time verification commands; T-V04-011 already exercised the four signals end-to-end.\n\n## Test plan\n\n- [x] `npm ci` — exit 0 in fresh worktree.\n- [x] `npm run verify` — `verify: ok in 18.1s`. All bundled checks pass including `check:traceability` (no cross-feature ID leaks; the handoff doc deliberately uses prose / file paths for v0.5 IDs in v0.4 narrative artifacts per `docs/pr-ci-gate.md` §Cross-feature ID references in narrative).\n- [x] Manually re-read `specs/version-0-5-plan/v04-handoff.md` against `scripts/lib/quality-metrics.ts` types — every JSON shape claim matches the source.\n- [x] Manually re-read against `docs/pr-ci-gate.md` and `docs/quality-metrics.md` — no duplication; cross-links only.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/170/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/170/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    }
  ],
  "reviews": [
    {
      "id": 4213299934,
      "node_id": "PRR_kwDOSNUxQM77Idre",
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
      "body": "\n### 💡 Codex Review\n\nHere are some automated review suggestions for this pull request.\n\n**Reviewed commit:** `4968ad4ab1`\n    \n\n<details> <summary>ℹ️ About Codex in GitHub</summary>\n<br/>\n\n[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you\n- Open a pull request for review\n- Mark a draft as ready\n- Comment \"@codex review\".\n\nIf Codex has suggestions, it will comment; otherwise it will react with 👍.\n\n\n\n\nCodex can also answer questions or update the PR. Try commenting \"@codex address that feedback\".\n            \n</details>",
      "state": "COMMENTED",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/170#pullrequestreview-4213299934",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/170",
      "author_association": "NONE",
      "_links": {
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/170#pullrequestreview-4213299934"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/170"
        }
      },
      "submitted_at": "2026-05-01T20:36:30Z",
      "commit_id": "4968ad4ab130419f54262e9f409b4d694ca73cd0"
    },
    {
      "id": 4213341850,
      "node_id": "PRR_kwDOSNUxQM77In6a",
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
      "body": "\n### 💡 Codex Review\n\nHere are some automated review suggestions for this pull request.\n\n**Reviewed commit:** `df531f7dfe`\n    \n\n<details> <summary>ℹ️ About Codex in GitHub</summary>\n<br/>\n\n[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you\n- Open a pull request for review\n- Mark a draft as ready\n- Comment \"@codex review\".\n\nIf Codex has suggestions, it will comment; otherwise it will react with 👍.\n\n\n\n\nCodex can also answer questions or update the PR. Try commenting \"@codex address that feedback\".\n            \n</details>",
      "state": "COMMENTED",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/170#pullrequestreview-4213341850",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/170",
      "author_association": "NONE",
      "_links": {
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/170#pullrequestreview-4213341850"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/170"
        }
      },
      "submitted_at": "2026-05-01T20:44:43Z",
      "commit_id": "df531f7dfeed2e10f5be58368b08cf20e7f1038f"
    },
    {
      "id": 4213363808,
      "node_id": "PRR_kwDOSNUxQM77ItRg",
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
      "body": "\n### 💡 Codex Review\n\nHere are some automated review suggestions for this pull request.\n\n**Reviewed commit:** `f0dbab8a50`\n    \n\n<details> <summary>ℹ️ About Codex in GitHub</summary>\n<br/>\n\n[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you\n- Open a pull request for review\n- Mark a draft as ready\n- Comment \"@codex review\".\n\nIf Codex has suggestions, it will comment; otherwise it will react with 👍.\n\n\n\n\nCodex can also answer questions or update the PR. Try commenting \"@codex address that feedback\".\n            \n</details>",
      "state": "COMMENTED",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/170#pullrequestreview-4213363808",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/170",
      "author_association": "NONE",
      "_links": {
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/170#pullrequestreview-4213363808"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/170"
        }
      },
      "submitted_at": "2026-05-01T20:49:57Z",
      "commit_id": "f0dbab8a5076ae55cea237a19c77f8e46754150f"
    },
    {
      "id": 4213394397,
      "node_id": "PRR_kwDOSNUxQM77I0vd",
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
      "body": "\n### 💡 Codex Review\n\nHere are some automated review suggestions for this pull request.\n\n**Reviewed commit:** `164923b955`\n    \n\n<details> <summary>ℹ️ About Codex in GitHub</summary>\n<br/>\n\n[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you\n- Open a pull request for review\n- Mark a draft as ready\n- Comment \"@codex review\".\n\nIf Codex has suggestions, it will comment; otherwise it will react with 👍.\n\n\n\n\nCodex can also answer questions or update the PR. Try commenting \"@codex address that feedback\".\n            \n</details>",
      "state": "COMMENTED",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/170#pullrequestreview-4213394397",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/170",
      "author_association": "NONE",
      "_links": {
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/170#pullrequestreview-4213394397"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/170"
        }
      },
      "submitted_at": "2026-05-01T20:56:18Z",
      "commit_id": "164923b9551476f202426b6553c3a2308195b586"
    }
  ],
  "reviewComments": [
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3175108619",
      "pull_request_review_id": 4213299934,
      "id": 3175108619,
      "node_id": "PRRC_kwDOSNUxQM69QFAL",
      "diff_hunk": "@@ -0,0 +1,176 @@\n+---\n+title: v0.4 to v0.5 release-quality handoff\n+feature: version-0-5-plan\n+stage: research\n+status: accepted\n+owner: release-manager\n+created: 2026-05-01\n+updated: 2026-05-01\n+---\n+\n+# v0.4 to v0.5 release-quality handoff\n+\n+The consumption contract for the machine-readable quality signals v0.5 release-readiness must read before any GitHub Release or GitHub Package publish.\n+\n+This doc is the canonical input for T-V05-004 (release readiness check), T-V05-005 (release readiness tests), T-V05-008 (release operator guide), and T-V05-010 (release dry run). It satisfies SPEC-V05-008 and REQ-V05-010 by naming exactly what a publish workflow consumes, what each signal means, and which exit conditions block a publish versus require an operator waiver.\n+\n+Upstream of this doc:\n+\n+- The v0.4 release notes (`specs/version-0-4-plan/release-notes.md` §Validation baseline for v0.5) list which surfaces v0.4 ships for v0.5.\n+- This doc is the v0.5 side: it pins the API shape, exit semantics, blocker rules, and test fixture expectations that v0.5 release-readiness automation depends on.\n+\n+Cross-references rather than duplicating documentation:\n+\n+- Workflow file contract and CI ≡ local rule: [`docs/pr-ci-gate.md`](../../docs/pr-ci-gate.md) §Required gate, §Workflow file contract.\n+- Metric semantics and what each metric must not be used to infer: [`docs/quality-metrics.md`](../../docs/quality-metrics.md) §Metric interpretation.\n+- The implementing types: [`scripts/lib/quality-metrics.ts`](../../scripts/lib/quality-metrics.ts) (`QualityMetrics`, `MaturityAssessment`, `WorkflowMetric`, `QualityTrend`).\n+\n+If this doc and any of the three sources above disagree, the source documents win and this doc must be updated.\n+\n+## Signals v0.5 consumes\n+\n+Four surfaces. v0.5 release-readiness reads all four; any one of the listed blocker conditions stops a publish unless the human release operator records an explicit waiver in the release artifacts (per REQ-V05-010 acceptance criteria).\n+\n+### 1. `npm run quality:metrics --json`\n+\n+Canonical machine-readable workflow health snapshot. v0.5 invokes the script with the `--json` flag and parses the resulting JSON.\n+\n+**Shape.** `QualityMetrics` (declared at [`scripts/lib/quality-metrics.ts:69`](../../scripts/lib/quality-metrics.ts)). Top-level keys:\n+\n+| Key | Type | What it carries |\n+|---|---|---|\n+| `generatedAt` | ISO timestamp | When the snapshot ran. v0.5 records this with the publish artifact for traceability. |\n+| `root` | string | Absolute repo path. Informational. |\n+| `scope` | string | `\"repository\"` for repo-wide runs, `\"feature:<slug>\"` when `--feature` is passed. |\n+| `summary.workflowCount` | number | Workflow-state files scanned. |\n+| `summary.overallScore` | number 0..1 | Average stage-aware score across workflows. |\n+| `summary.maturity` | `MaturityAssessment` | `level` (1..5), `name`, `summary`, `evidence[]`, `gaps[]`, `nextStep`. |\n+| `summary.checklistGaps` | number | QA checklist gaps / nonconformities. |\n+| `workflows[]` | `WorkflowMetric[]` | Per-feature row: `feature`, `area`, `status`, `currentStage`, `stageScore`, `blockers`, `openClarifications`, plus coverage ratios for frontmatter / requirement chain / test coverage / EARS. |\n+| `signals.activeBlockers[]` | string[] | One entry per workflow-state `Blocks` line that is not yet resolved. |\n+| `signals.openClarifications[]` | string[] | One entry per unresolved `[ ] CLAR-<area>-<n>` line. |",
      "path": "specs/version-0-5-plan/v04-handoff.md",
      "commit_id": "4968ad4ab130419f54262e9f409b4d694ca73cd0",
      "original_commit_id": "4968ad4ab130419f54262e9f409b4d694ca73cd0",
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
      "body": "**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Document blocker and clarification signals per workflow**\n\nThe handoff contract says `signals.activeBlockers[]` and `signals.openClarifications[]` contain one entry per unresolved line item, but the implementation emits one entry per workflow that has any blockers/clarifications (`scripts/lib/quality-metrics.ts` maps workflows to `feature (path)` strings). If v0.5 release-readiness consumes `length` as “number of unresolved items,” it will systematically undercount and can make trend/blocking decisions on the wrong cardinality.\n\nUseful? React with 👍 / 👎.",
      "created_at": "2026-05-01T20:36:30Z",
      "updated_at": "2026-05-01T20:36:30Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/170#discussion_r3175108619",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/170",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3175108619"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/170#discussion_r3175108619"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/170"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3175108619/reactions",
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
      "original_start_line": 50,
      "start_side": "RIGHT",
      "line": null,
      "original_line": 51,
      "side": "RIGHT",
      "author_association": "NONE",
      "original_position": 51,
      "position": 1,
      "subject_type": "line"
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3175108625",
      "pull_request_review_id": 4213299934,
      "id": 3175108625,
      "node_id": "PRRC_kwDOSNUxQM69QFAR",
      "diff_hunk": "@@ -0,0 +1,176 @@\n+---\n+title: v0.4 to v0.5 release-quality handoff\n+feature: version-0-5-plan\n+stage: research\n+status: accepted\n+owner: release-manager\n+created: 2026-05-01\n+updated: 2026-05-01\n+---\n+\n+# v0.4 to v0.5 release-quality handoff\n+\n+The consumption contract for the machine-readable quality signals v0.5 release-readiness must read before any GitHub Release or GitHub Package publish.\n+\n+This doc is the canonical input for T-V05-004 (release readiness check), T-V05-005 (release readiness tests), T-V05-008 (release operator guide), and T-V05-010 (release dry run). It satisfies SPEC-V05-008 and REQ-V05-010 by naming exactly what a publish workflow consumes, what each signal means, and which exit conditions block a publish versus require an operator waiver.\n+\n+Upstream of this doc:\n+\n+- The v0.4 release notes (`specs/version-0-4-plan/release-notes.md` §Validation baseline for v0.5) list which surfaces v0.4 ships for v0.5.\n+- This doc is the v0.5 side: it pins the API shape, exit semantics, blocker rules, and test fixture expectations that v0.5 release-readiness automation depends on.\n+\n+Cross-references rather than duplicating documentation:\n+\n+- Workflow file contract and CI ≡ local rule: [`docs/pr-ci-gate.md`](../../docs/pr-ci-gate.md) §Required gate, §Workflow file contract.\n+- Metric semantics and what each metric must not be used to infer: [`docs/quality-metrics.md`](../../docs/quality-metrics.md) §Metric interpretation.\n+- The implementing types: [`scripts/lib/quality-metrics.ts`](../../scripts/lib/quality-metrics.ts) (`QualityMetrics`, `MaturityAssessment`, `WorkflowMetric`, `QualityTrend`).\n+\n+If this doc and any of the three sources above disagree, the source documents win and this doc must be updated.\n+\n+## Signals v0.5 consumes\n+\n+Four surfaces. v0.5 release-readiness reads all four; any one of the listed blocker conditions stops a publish unless the human release operator records an explicit waiver in the release artifacts (per REQ-V05-010 acceptance criteria).\n+\n+### 1. `npm run quality:metrics --json`\n+\n+Canonical machine-readable workflow health snapshot. v0.5 invokes the script with the `--json` flag and parses the resulting JSON.\n+\n+**Shape.** `QualityMetrics` (declared at [`scripts/lib/quality-metrics.ts:69`](../../scripts/lib/quality-metrics.ts)). Top-level keys:\n+\n+| Key | Type | What it carries |\n+|---|---|---|\n+| `generatedAt` | ISO timestamp | When the snapshot ran. v0.5 records this with the publish artifact for traceability. |\n+| `root` | string | Absolute repo path. Informational. |\n+| `scope` | string | `\"repository\"` for repo-wide runs, `\"feature:<slug>\"` when `--feature` is passed. |\n+| `summary.workflowCount` | number | Workflow-state files scanned. |\n+| `summary.overallScore` | number 0..1 | Average stage-aware score across workflows. |\n+| `summary.maturity` | `MaturityAssessment` | `level` (1..5), `name`, `summary`, `evidence[]`, `gaps[]`, `nextStep`. |",
      "path": "specs/version-0-5-plan/v04-handoff.md",
      "commit_id": "4968ad4ab130419f54262e9f409b4d694ca73cd0",
      "original_commit_id": "4968ad4ab130419f54262e9f409b4d694ca73cd0",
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
      "body": "**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Include maturity level 0 in the declared schema range**\n\nThe contract constrains `summary.maturity.level` to `1..5`, but `quality-metrics` can return level `0` (`Uninstrumented`) when no workflow evidence exists (`scripts/lib/quality-metrics.ts`). A v0.5 consumer that validates against this documented range could reject valid snapshots for first-run/new-scope cases and fail readiness for the wrong reason.\n\nUseful? React with 👍 / 👎.",
      "created_at": "2026-05-01T20:36:30Z",
      "updated_at": "2026-05-01T20:36:30Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/170#discussion_r3175108625",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/170",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3175108625"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/170#discussion_r3175108625"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/170"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3175108625/reactions",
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
      "original_line": 47,
      "side": "RIGHT",
      "author_association": "NONE",
      "original_position": 47,
      "position": 1,
      "subject_type": "line"
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3175145563",
      "pull_request_review_id": 4213341850,
      "id": 3175145563,
      "node_id": "PRRC_kwDOSNUxQM69QOBb",
      "diff_hunk": "@@ -0,0 +1,176 @@\n+---\n+title: v0.4 to v0.5 release-quality handoff\n+feature: version-0-5-plan\n+stage: research\n+status: accepted\n+owner: release-manager\n+created: 2026-05-01\n+updated: 2026-05-01\n+---\n+\n+# v0.4 to v0.5 release-quality handoff\n+\n+The consumption contract for the machine-readable quality signals v0.5 release-readiness must read before any GitHub Release or GitHub Package publish.\n+\n+This doc is the canonical input for T-V05-004 (release readiness check), T-V05-005 (release readiness tests), T-V05-008 (release operator guide), and T-V05-010 (release dry run). It satisfies SPEC-V05-008 and REQ-V05-010 by naming exactly what a publish workflow consumes, what each signal means, and which exit conditions block a publish versus require an operator waiver.\n+\n+Upstream of this doc:\n+\n+- The v0.4 release notes (`specs/version-0-4-plan/release-notes.md` §Validation baseline for v0.5) list which surfaces v0.4 ships for v0.5.\n+- This doc is the v0.5 side: it pins the API shape, exit semantics, blocker rules, and test fixture expectations that v0.5 release-readiness automation depends on.\n+\n+Cross-references rather than duplicating documentation:\n+\n+- Workflow file contract and CI ≡ local rule: [`docs/pr-ci-gate.md`](../../docs/pr-ci-gate.md) §Required gate, §Workflow file contract.\n+- Metric semantics and what each metric must not be used to infer: [`docs/quality-metrics.md`](../../docs/quality-metrics.md) §Metric interpretation.\n+- The implementing types: [`scripts/lib/quality-metrics.ts`](../../scripts/lib/quality-metrics.ts) (`QualityMetrics`, `MaturityAssessment`, `WorkflowMetric`, `QualityTrend`).\n+\n+If this doc and any of the three sources above disagree, the source documents win and this doc must be updated.\n+\n+## Signals v0.5 consumes\n+\n+Four surfaces. v0.5 release-readiness reads all four; any one of the listed blocker conditions stops a publish unless the human release operator records an explicit waiver in the release artifacts (per REQ-V05-010 acceptance criteria).\n+\n+### 1. `npm run quality:metrics --json`\n+\n+Canonical machine-readable workflow health snapshot. v0.5 invokes the script with the `--json` flag and parses the resulting JSON.\n+\n+**Shape.** `QualityMetrics` (declared at [`scripts/lib/quality-metrics.ts:69`](../../scripts/lib/quality-metrics.ts)). Top-level keys:\n+\n+| Key | Type | What it carries |\n+|---|---|---|\n+| `generatedAt` | ISO timestamp | When the snapshot ran. v0.5 records this with the publish artifact for traceability. |\n+| `root` | string | Absolute repo path. Informational. |\n+| `scope` | string | `\"repository\"` for repo-wide runs, `\"feature:<slug>\"` when `--feature` is passed. |\n+| `summary.workflowCount` | number | Workflow-state files scanned. |\n+| `summary.overallScore` | number 0..1 | Average stage-aware score across workflows. |\n+| `summary.maturity` | `MaturityAssessment` | `level` (0..5; `0` = `Uninstrumented`, returned when no workflow evidence exists), `name`, `summary`, `evidence[]`, `gaps[]`, `nextStep`. |\n+| `summary.checklistGaps` | number | QA checklist gaps / nonconformities. |\n+| `workflows[]` | `WorkflowMetric[]` | Per-feature row: `feature`, `area`, `status`, `currentStage`, `stageScore`, `blockers` (integer item count for that workflow), `openClarifications` (integer item count for that workflow), plus coverage ratios for frontmatter / requirement chain / test coverage / EARS. |\n+| `signals.activeBlockers[]` | string[] | One entry **per workflow** that has any unresolved blockers, formatted `<feature> (<workflow-state path>)`. The string array carries workflow identity, not item count — to count items, sum `workflows[].blockers`. |\n+| `signals.openClarifications[]` | string[] | One entry **per workflow** that has any unresolved `[ ] CLAR-<area>-<n>` lines, formatted `<feature> (<workflow-state path>)`. To count items, sum `workflows[].openClarifications`. |\n+| `signals.missingFrontmatter[]` | string[] | Markdown files missing required frontmatter. One entry per file. |\n+\n+**Exit semantics.** The script always exits 0 on a successful run. The JSON itself is the signal — v0.5 must not infer pass / fail from the exit code. A non-zero exit means the script crashed (filesystem error, malformed workflow-state YAML), which is itself a release blocker because the snapshot is unusable.\n+\n+**`--feature <slug>` flag.** Use the `--` separator (`npm run quality:metrics -- --json --feature <slug>`) when invoking through `npm run`; bare `--feature=<slug>` after `npm run quality:metrics` is silently swallowed by the npm CLI and the script falls back to repo scope. v0.5 release-readiness should call `tsx scripts/quality-metrics.ts --json --feature <slug>` directly to avoid the trap. Documented in v0.4 release notes §Verification steps.\n+\n+**Blocker rules v0.5 should enforce.** v0.4 does not gate on these — it reports them. v0.5 release-readiness owns the enforcement logic:\n+\n+| Field | Block publish when | Reason |\n+|---|---|---|\n+| `signals.activeBlockers.length` (or `sum(workflows[].blockers)` for item-level cardinality) | > 0 | Any workflow with unresolved blockers signals a feature paused for cause; releasing past it is the regression we want to prevent. The string array length is workflow count; the per-workflow integer is item count. v0.5 should pick the cardinality that matches the gate it is enforcing (workflow-level vs. item-level). |\n+| `signals.openClarifications.length` (or `sum(workflows[].openClarifications)` for item-level cardinality) | > 0 for the feature being released | Unresolved clarification = unresolved spec ambiguity per Article I.4. Same workflow-vs-item cardinality note as blockers. |\n+| `summary.overallScore` (repo scope) | < threshold | Threshold is a v0.5 decision (release-readiness check task); recommend 0.85 as the initial floor based on v0.4 observed 0.915. |\n+| `summary.maturity.level` | < 3 (treats `0` `Uninstrumented` and `1` `Initial` and `2` `Repeatable` all as block) | Below Level 3 (Traceable) the lifecycle has gaps the release process depends on. v0.4 currently reports Level 3. Level `0` (`Uninstrumented`) is expected only on first-run / new-scope cases and is a hard block: nothing useful can be said about a release with zero workflow evidence. |\n+| `summary.checklistGaps` | > 0 with no waiver | QA checklist nonconformities are explicit gaps. |\n+\n+**Advisory (do not block, but surface in release notes).** `summary.workflowCount` (informational), `signals.missingFrontmatter` (often legacy docs, not blocking a release), per-workflow `stageScore` for non-released features.\n+\n+### 2. `npm run quality:metrics --save` snapshot directory\n+\n+Trend signal for cycle-over-cycle drift. v0.5 release-readiness reads the most recent saved snapshot to compare current metrics against the prior release cycle.\n+\n+**Layout.** `quality/metrics/<scope>/<timestamp>.json`. `<scope>` is `repository` for repo-wide runs and `feature-<slug>` for feature-scoped runs (slugified by `slugifyScope` at [`scripts/lib/quality-metrics.ts:606`](../../scripts/lib/quality-metrics.ts)). Each file is a full `QualityMetrics` JSON document, identical to the `--json` output.\n+\n+**Latest snapshot semantics.** `latestQualityMetricsSnapshot` reads the directory, filters by the snapshot file pattern, and returns the lexicographically last entry. Timestamps in filenames are ISO-formatted, so lexicographic order equals chronological order.\n+\n+**Trend deltas.** When v0.5 calls `compareQualityMetrics(current, previous)` it gets a `QualityTrend` with deltas for: overall score, maturity level, workflow count, open blockers, open clarifications, missing frontmatter, QA checklist gaps. Each delta has `previous`, `current`, `delta`, and `unit` (`percent` / `level` / `count`).\n+\n+**Blocker rules v0.5 should enforce.**\n+\n+| Delta | Block publish when | Reason |\n+|---|---|---|\n+| Open blockers | `delta > 0` | Cycle introduced new blockers. Publishing past a regression is the failure mode. |\n+| Maturity level | `delta < 0` | Downward maturity drift signals process erosion; investigate before publishing. |\n+| Overall score | `delta < -0.05` | A 5+ point regression cycle-over-cycle warrants an operator review even if the absolute score is above the floor. |\n+\n+**Advisory.** Frontmatter delta, QA checklist delta, workflow-count delta. Surface in release notes; not a publish block.\n+\n+**Missing baseline.** If no prior snapshot exists for the scope, v0.5 release-readiness must either skip the trend check (first release) or treat it as advisory. It must not block on `null`.\n+\n+### 3. `npm run doctor` exit code\n+\n+CI readiness + branch / worktree hygiene check. v0.5 invokes it before publish.\n+\n+**Exit semantics.**\n+\n+| Exit code | Meaning |\n+|---|---|\n+| 0 | All checks passed, including the verify.yml workflow contract and `npm run verify` itself (doctor includes verify in its task list — see [`scripts/doctor.ts:33`](../../scripts/doctor.ts)). |\n+| Non-zero (1) | At least one check failed. Doctor prints the failing task name and diagnostic output. |\n+\n+**What doctor enforces** (per v0.4 §New, §Improved):\n+\n+- `.github/workflows/verify.yml` workflow contract: `pull_request:` and `push:` triggers, push-covers-main, SHA-pinned `actions/checkout` + `actions/setup-node` inside the verify job (per `docs/pr-ci-gate.md` §Workflow file contract).\n+- Dependency readiness (`node_modules` present, lockfile present).\n+- Branch readiness (current branch position relative to upstream / integration branch).\n+- Worktree hygiene (no merged-but-stale worktrees registered) — advisory warning, not a hard fail in current implementation.\n+- `npm run verify` exit 0.\n+\n+**Blocker rule v0.5 should enforce.** `doctor` exit non-zero is a hard publish block. There is no advisory tier here — every doctor task is part of the gate.\n+\n+**Operator-waiver caveat.** Worktree hygiene warnings are cosmetic. If the v0.5 release operator has a doctor failure that traces only to a stale worktree warning, it is a defensible waiver. Any other doctor failure is not a defensible waiver: it means the verify gate or workflow contract is broken.",
      "path": "specs/version-0-5-plan/v04-handoff.md",
      "commit_id": "df531f7dfeed2e10f5be58368b08cf20e7f1038f",
      "original_commit_id": "df531f7dfeed2e10f5be58368b08cf20e7f1038f",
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
      "body": "**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Treat doctor warnings as advisory in the handoff contract**\n\nThe handoff currently says there is “no advisory tier” for `doctor` and that every doctor task is part of the publish gate, but `doctor` only exits non-zero when a check returns `fail` (`scripts/doctor.ts` counts failures and ignores `warn`), and several readiness checks are intentionally warning-only (for example dependency readiness, branch divergence, and worktree hygiene in `scripts/lib/doctor.ts`). If v0.5 implements this section literally, it may incorrectly block releases on non-failing hygiene warnings that the current tooling treats as advisory.\n\nUseful? React with 👍 / 👎.",
      "created_at": "2026-05-01T20:44:43Z",
      "updated_at": "2026-05-01T20:44:43Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/170#discussion_r3175145563",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/170",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3175145563"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/170#discussion_r3175145563"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/170"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3175145563/reactions",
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
      "original_start_line": 111,
      "start_side": "RIGHT",
      "line": null,
      "original_line": 113,
      "side": "RIGHT",
      "author_association": "NONE",
      "original_position": 113,
      "position": 1,
      "subject_type": "line"
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3175166681",
      "pull_request_review_id": 4213363808,
      "id": 3175166681,
      "node_id": "PRRC_kwDOSNUxQM69QTLZ",
      "diff_hunk": "@@ -0,0 +1,194 @@\n+---\n+title: v0.4 to v0.5 release-quality handoff\n+feature: version-0-5-plan\n+stage: research\n+status: accepted\n+owner: release-manager\n+created: 2026-05-01\n+updated: 2026-05-01\n+---\n+\n+# v0.4 to v0.5 release-quality handoff\n+\n+The consumption contract for the machine-readable quality signals v0.5 release-readiness must read before any GitHub Release or GitHub Package publish.\n+\n+This doc is the canonical input for T-V05-004 (release readiness check), T-V05-005 (release readiness tests), T-V05-008 (release operator guide), and T-V05-010 (release dry run). It satisfies SPEC-V05-008 and REQ-V05-010 by naming exactly what a publish workflow consumes, what each signal means, and which exit conditions block a publish versus require an operator waiver.\n+\n+Upstream of this doc:\n+\n+- The v0.4 release notes (`specs/version-0-4-plan/release-notes.md` §Validation baseline for v0.5) list which surfaces v0.4 ships for v0.5.\n+- This doc is the v0.5 side: it pins the API shape, exit semantics, blocker rules, and test fixture expectations that v0.5 release-readiness automation depends on.\n+\n+Cross-references rather than duplicating documentation:\n+\n+- Workflow file contract and CI ≡ local rule: [`docs/pr-ci-gate.md`](../../docs/pr-ci-gate.md) §Required gate, §Workflow file contract.\n+- Metric semantics and what each metric must not be used to infer: [`docs/quality-metrics.md`](../../docs/quality-metrics.md) §Metric interpretation.\n+- The implementing types: [`scripts/lib/quality-metrics.ts`](../../scripts/lib/quality-metrics.ts) (`QualityMetrics`, `MaturityAssessment`, `WorkflowMetric`, `QualityTrend`).\n+\n+If this doc and any of the three sources above disagree, the source documents win and this doc must be updated.\n+\n+## Signals v0.5 consumes\n+\n+Four surfaces. v0.5 release-readiness reads all four; any one of the listed blocker conditions stops a publish unless the human release operator records an explicit waiver in the release artifacts (per REQ-V05-010 acceptance criteria).\n+\n+### 1. `npm run quality:metrics --json`\n+\n+Canonical machine-readable workflow health snapshot. v0.5 invokes the script with the `--json` flag and parses the resulting JSON.\n+\n+**Shape.** `QualityMetrics` (declared at [`scripts/lib/quality-metrics.ts:69`](../../scripts/lib/quality-metrics.ts)). Top-level keys:\n+\n+| Key | Type | What it carries |\n+|---|---|---|\n+| `generatedAt` | ISO timestamp | When the snapshot ran. v0.5 records this with the publish artifact for traceability. |\n+| `root` | string | Absolute repo path. Informational. |\n+| `scope` | string | `\"repository\"` for repo-wide runs, `\"feature:<slug>\"` when `--feature` is passed. |\n+| `summary.workflowCount` | number | Workflow-state files scanned. |\n+| `summary.overallScore` | number 0..1 | Average stage-aware score across workflows. |\n+| `summary.maturity` | `MaturityAssessment` | `level` (0..5; `0` = `Uninstrumented`, returned when no workflow evidence exists), `name`, `summary`, `evidence[]`, `gaps[]`, `nextStep`. |\n+| `summary.checklistGaps` | number | QA checklist gaps / nonconformities. |\n+| `workflows[]` | `WorkflowMetric[]` | Per-feature row: `feature`, `area`, `status`, `currentStage`, `stageScore`, `blockers` (integer item count for that workflow), `openClarifications` (integer item count for that workflow), plus coverage ratios for frontmatter / requirement chain / test coverage / EARS. |\n+| `signals.activeBlockers[]` | string[] | One entry **per workflow** that has any unresolved blockers, formatted `<feature> (<workflow-state path>)`. The string array carries workflow identity, not item count — to count items, sum `workflows[].blockers`. |\n+| `signals.openClarifications[]` | string[] | One entry **per workflow** that has any unresolved `[ ] CLAR-<area>-<n>` lines, formatted `<feature> (<workflow-state path>)`. To count items, sum `workflows[].openClarifications`. |\n+| `signals.missingFrontmatter[]` | string[] | Markdown files missing required frontmatter. One entry per file. |\n+\n+**Exit semantics.** The script always exits 0 on a successful run. The JSON itself is the signal — v0.5 must not infer pass / fail from the exit code. A non-zero exit means the script crashed (filesystem error, malformed workflow-state YAML), which is itself a release blocker because the snapshot is unusable.\n+\n+**`--feature <slug>` flag.** Use the `--` separator (`npm run quality:metrics -- --json --feature <slug>`) when invoking through `npm run`; bare `--feature=<slug>` after `npm run quality:metrics` is silently swallowed by the npm CLI and the script falls back to repo scope. v0.5 release-readiness should call `tsx scripts/quality-metrics.ts --json --feature <slug>` directly to avoid the trap. Documented in v0.4 release notes §Verification steps.\n+\n+**Blocker rules v0.5 should enforce.** v0.4 does not gate on these — it reports them. v0.5 release-readiness owns the enforcement logic:\n+\n+| Field | Block publish when | Reason |\n+|---|---|---|\n+| `signals.activeBlockers.length` (or `sum(workflows[].blockers)` for item-level cardinality) | > 0 | Any workflow with unresolved blockers signals a feature paused for cause; releasing past it is the regression we want to prevent. The string array length is workflow count; the per-workflow integer is item count. v0.5 should pick the cardinality that matches the gate it is enforcing (workflow-level vs. item-level). |\n+| `signals.openClarifications.length` (or `sum(workflows[].openClarifications)` for item-level cardinality) | > 0 for the feature being released | Unresolved clarification = unresolved spec ambiguity per Article I.4. Same workflow-vs-item cardinality note as blockers. |\n+| `summary.overallScore` (repo scope) | < threshold | Threshold is a v0.5 decision (release-readiness check task); recommend 0.85 as the initial floor based on v0.4 observed 0.915. |\n+| `summary.maturity.level` | < 3 (treats `0` `Uninstrumented` and `1` `Initial` and `2` `Repeatable` all as block) | Below Level 3 (Traceable) the lifecycle has gaps the release process depends on. v0.4 currently reports Level 3. Level `0` (`Uninstrumented`) is expected only on first-run / new-scope cases and is a hard block: nothing useful can be said about a release with zero workflow evidence. |\n+| `summary.checklistGaps` | > 0 with no waiver | QA checklist nonconformities are explicit gaps. |\n+\n+**Advisory (do not block, but surface in release notes).** `summary.workflowCount` (informational), `signals.missingFrontmatter` (often legacy docs, not blocking a release), per-workflow `stageScore` for non-released features.\n+\n+### 2. `npm run quality:metrics --save` snapshot directory\n+\n+Trend signal for cycle-over-cycle drift. v0.5 release-readiness reads the most recent saved snapshot to compare current metrics against the prior release cycle.\n+\n+**Layout.** `quality/metrics/<scope>/<timestamp>.json`. `<scope>` is `repository` for repo-wide runs and `feature-<slug>` for feature-scoped runs (slugified by `slugifyScope` at [`scripts/lib/quality-metrics.ts:606`](../../scripts/lib/quality-metrics.ts)). Each file is a full `QualityMetrics` JSON document, identical to the `--json` output.\n+\n+**Latest snapshot semantics.** `latestQualityMetricsSnapshot` reads the directory, filters by the snapshot file pattern, and returns the lexicographically last entry. Timestamps in filenames are ISO-formatted, so lexicographic order equals chronological order.\n+\n+**Trend deltas.** When v0.5 calls `compareQualityMetrics(current, previous)` it gets a `QualityTrend` with deltas for: overall score, maturity level, workflow count, open blockers, open clarifications, missing frontmatter, QA checklist gaps. Each delta has `previous`, `current`, `delta`, and `unit` (`percent` / `level` / `count`).\n+\n+**Blocker rules v0.5 should enforce.**\n+\n+| Delta | Block publish when | Reason |\n+|---|---|---|\n+| Open blockers | `delta > 0` | Cycle introduced new blockers. Publishing past a regression is the failure mode. |\n+| Maturity level | `delta < 0` | Downward maturity drift signals process erosion; investigate before publishing. |\n+| Overall score | `delta < -0.05` | A 5+ point regression cycle-over-cycle warrants an operator review even if the absolute score is above the floor. |\n+\n+**Advisory.** Frontmatter delta, QA checklist delta, workflow-count delta. Surface in release notes; not a publish block.\n+\n+**Missing baseline.** If no prior snapshot exists for the scope, v0.5 release-readiness must either skip the trend check (first release) or treat it as advisory. It must not block on `null`.\n+\n+### 3. `npm run doctor` exit code\n+\n+CI readiness + branch / worktree hygiene check. v0.5 invokes it before publish.\n+\n+**Exit semantics.**\n+\n+| Exit code | Meaning |\n+|---|---|\n+| 0 | No check returned `fail`. Warnings (status `warn`) do not affect the exit code — the doctor script counts only `fail` results (`scripts/doctor.ts` lines 36–46). v0.5 must read stdout to discover warnings. |\n+| Non-zero (1) | At least one check returned `fail`. Doctor prints the failing task name and diagnostic output. |\n+\n+**Status tiers.** Each doctor check emits one of three statuses:\n+\n+| Status | Effect on exit code | What v0.5 should do |\n+|---|---|---|\n+| `pass` | none | Nothing. Check succeeded. |\n+| `warn` | none — exit code stays 0 | Advisory. Surface in release notes; do not block publish by default. |\n+| `fail` | counted; exit code becomes 1 if any | Hard publish block. |\n+\n+**What doctor enforces** (per v0.4 §New, §Improved). The status column reflects current implementation:\n+\n+| Check | Source | Status when degraded |\n+|---|---|---|\n+| Node / npm / git availability and Node ≥ 20 | `scripts/doctor.ts` | `fail` |\n+| Branch readiness (ahead / behind / topic vs. integration) | `scripts/lib/doctor.ts` `branchReadinessCheck` | `warn` (most cases) or `fail` (no upstream / git error) |",
      "path": "specs/version-0-5-plan/v04-handoff.md",
      "commit_id": "f0dbab8a5076ae55cea237a19c77f8e46754150f",
      "original_commit_id": "f0dbab8a5076ae55cea237a19c77f8e46754150f",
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
      "body": "**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Correct no-upstream branch status in doctor contract**\n\nThe handoff table says branch readiness can degrade to `fail` for a \"no upstream\" branch, but `checkGitBranch` currently returns `pass` in that case (`scripts/doctor.ts` returns `status: \"pass\"` when `git rev-parse @{u}` fails). This misstates the v0.4 contract and can cause v0.5 release-readiness to implement stricter gating than the actual `doctor` signal, producing false publish blocks or inconsistent test fixtures when a topic branch intentionally has no upstream.\n\nUseful? React with 👍 / 👎.",
      "created_at": "2026-05-01T20:49:57Z",
      "updated_at": "2026-05-01T20:49:57Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/170#discussion_r3175166681",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/170",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3175166681"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/170#discussion_r3175166681"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/170"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3175166681/reactions",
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
      "original_line": 116,
      "side": "RIGHT",
      "author_association": "NONE",
      "original_position": 116,
      "position": 1,
      "subject_type": "line"
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3175191650",
      "pull_request_review_id": 4213394397,
      "id": 3175191650,
      "node_id": "PRRC_kwDOSNUxQM69QZRi",
      "diff_hunk": "@@ -0,0 +1,194 @@\n+---\n+title: v0.4 to v0.5 release-quality handoff\n+feature: version-0-5-plan\n+stage: research\n+status: accepted\n+owner: release-manager\n+created: 2026-05-01\n+updated: 2026-05-01\n+---\n+\n+# v0.4 to v0.5 release-quality handoff\n+\n+The consumption contract for the machine-readable quality signals v0.5 release-readiness must read before any GitHub Release or GitHub Package publish.\n+\n+This doc is the canonical input for T-V05-004 (release readiness check), T-V05-005 (release readiness tests), T-V05-008 (release operator guide), and T-V05-010 (release dry run). It satisfies SPEC-V05-008 and REQ-V05-010 by naming exactly what a publish workflow consumes, what each signal means, and which exit conditions block a publish versus require an operator waiver.\n+\n+Upstream of this doc:\n+\n+- The v0.4 release notes (`specs/version-0-4-plan/release-notes.md` §Validation baseline for v0.5) list which surfaces v0.4 ships for v0.5.\n+- This doc is the v0.5 side: it pins the API shape, exit semantics, blocker rules, and test fixture expectations that v0.5 release-readiness automation depends on.\n+\n+Cross-references rather than duplicating documentation:\n+\n+- Workflow file contract and CI ≡ local rule: [`docs/pr-ci-gate.md`](../../docs/pr-ci-gate.md) §Required gate, §Workflow file contract.\n+- Metric semantics and what each metric must not be used to infer: [`docs/quality-metrics.md`](../../docs/quality-metrics.md) §Metric interpretation.\n+- The implementing types: [`scripts/lib/quality-metrics.ts`](../../scripts/lib/quality-metrics.ts) (`QualityMetrics`, `MaturityAssessment`, `WorkflowMetric`, `QualityTrend`).\n+\n+If this doc and any of the three sources above disagree, the source documents win and this doc must be updated.\n+\n+## Signals v0.5 consumes\n+\n+Four surfaces. v0.5 release-readiness reads all four; any one of the listed blocker conditions stops a publish unless the human release operator records an explicit waiver in the release artifacts (per REQ-V05-010 acceptance criteria).\n+\n+### 1. `npm run quality:metrics --json`\n+\n+Canonical machine-readable workflow health snapshot. v0.5 invokes the script with the `--json` flag and parses the resulting JSON.\n+\n+**Shape.** `QualityMetrics` (declared at [`scripts/lib/quality-metrics.ts:69`](../../scripts/lib/quality-metrics.ts)). Top-level keys:\n+\n+| Key | Type | What it carries |\n+|---|---|---|\n+| `generatedAt` | ISO timestamp | When the snapshot ran. v0.5 records this with the publish artifact for traceability. |\n+| `root` | string | Absolute repo path. Informational. |\n+| `scope` | string | `\"repository\"` for repo-wide runs, `\"feature:<slug>\"` when `--feature` is passed. |\n+| `summary.workflowCount` | number | Workflow-state files scanned. |\n+| `summary.overallScore` | number 0..1 | Average stage-aware score across workflows. |\n+| `summary.maturity` | `MaturityAssessment` | `level` (0..5; `0` = `Uninstrumented`, returned when no workflow evidence exists), `name`, `summary`, `evidence[]`, `gaps[]`, `nextStep`. |\n+| `summary.checklistGaps` | number | QA checklist gaps / nonconformities. |\n+| `workflows[]` | `WorkflowMetric[]` | Per-feature row: `feature`, `area`, `status`, `currentStage`, `stageScore`, `blockers` (integer item count for that workflow), `openClarifications` (integer item count for that workflow), plus coverage ratios for frontmatter / requirement chain / test coverage / EARS. |\n+| `signals.activeBlockers[]` | string[] | One entry **per workflow** that has any unresolved blockers, formatted `<feature> (<workflow-state path>)`. The string array carries workflow identity, not item count — to count items, sum `workflows[].blockers`. |\n+| `signals.openClarifications[]` | string[] | One entry **per workflow** that has any unresolved `[ ] CLAR-<area>-<n>` lines, formatted `<feature> (<workflow-state path>)`. To count items, sum `workflows[].openClarifications`. |\n+| `signals.missingFrontmatter[]` | string[] | Markdown files missing required frontmatter. One entry per file. |\n+\n+**Exit semantics.** The script always exits 0 on a successful run. The JSON itself is the signal — v0.5 must not infer pass / fail from the exit code. A non-zero exit means the script crashed (filesystem error, malformed workflow-state YAML), which is itself a release blocker because the snapshot is unusable.\n+\n+**`--feature <slug>` flag.** Use the `--` separator (`npm run quality:metrics -- --json --feature <slug>`) when invoking through `npm run`; bare `--feature=<slug>` after `npm run quality:metrics` is silently swallowed by the npm CLI and the script falls back to repo scope. v0.5 release-readiness should call `tsx scripts/quality-metrics.ts --json --feature <slug>` directly to avoid the trap. Documented in v0.4 release notes §Verification steps.\n+\n+**Blocker rules v0.5 should enforce.** v0.4 does not gate on these — it reports them. v0.5 release-readiness owns the enforcement logic:\n+\n+| Field | Block publish when | Reason |\n+|---|---|---|\n+| `signals.activeBlockers.length` (or `sum(workflows[].blockers)` for item-level cardinality) | > 0 | Any workflow with unresolved blockers signals a feature paused for cause; releasing past it is the regression we want to prevent. The string array length is workflow count; the per-workflow integer is item count. v0.5 should pick the cardinality that matches the gate it is enforcing (workflow-level vs. item-level). |\n+| `signals.openClarifications.length` (or `sum(workflows[].openClarifications)` for item-level cardinality) | > 0 for the feature being released | Unresolved clarification = unresolved spec ambiguity per Article I.4. Same workflow-vs-item cardinality note as blockers. |\n+| `summary.overallScore` (repo scope) | < threshold | Threshold is a v0.5 decision (release-readiness check task); recommend 0.85 as the initial floor based on v0.4 observed 0.915. |\n+| `summary.maturity.level` | < 3 (treats `0` `Uninstrumented` and `1` `Initial` and `2` `Repeatable` all as block) | Below Level 3 (Traceable) the lifecycle has gaps the release process depends on. v0.4 currently reports Level 3. Level `0` (`Uninstrumented`) is expected only on first-run / new-scope cases and is a hard block: nothing useful can be said about a release with zero workflow evidence. |\n+| `summary.checklistGaps` | > 0 with no waiver | QA checklist nonconformities are explicit gaps. |\n+\n+**Advisory (do not block, but surface in release notes).** `summary.workflowCount` (informational), `signals.missingFrontmatter` (often legacy docs, not blocking a release), per-workflow `stageScore` for non-released features.\n+\n+### 2. `npm run quality:metrics --save` snapshot directory\n+\n+Trend signal for cycle-over-cycle drift. v0.5 release-readiness reads the most recent saved snapshot to compare current metrics against the prior release cycle.\n+\n+**Layout.** `quality/metrics/<scope>/<timestamp>.json`. `<scope>` is `repository` for repo-wide runs and `feature-<slug>` for feature-scoped runs (slugified by `slugifyScope` at [`scripts/lib/quality-metrics.ts:606`](../../scripts/lib/quality-metrics.ts)). Each file is a full `QualityMetrics` JSON document, identical to the `--json` output.\n+\n+**Latest snapshot semantics.** `latestQualityMetricsSnapshot` reads the directory, filters by the snapshot file pattern, and returns the lexicographically last entry. Timestamps in filenames are ISO-formatted, so lexicographic order equals chronological order.\n+\n+**Trend deltas.** When v0.5 calls `compareQualityMetrics(current, previous)` it gets a `QualityTrend` with deltas for: overall score, maturity level, workflow count, open blockers, open clarifications, missing frontmatter, QA checklist gaps. Each delta has `previous`, `current`, `delta`, and `unit` (`percent` / `level` / `count`).\n+\n+**Blocker rules v0.5 should enforce.**\n+\n+| Delta | Block publish when | Reason |\n+|---|---|---|\n+| Open blockers | `delta > 0` | Cycle introduced new blockers. Publishing past a regression is the failure mode. |\n+| Maturity level | `delta < 0` | Downward maturity drift signals process erosion; investigate before publishing. |\n+| Overall score | `delta < -0.05` | A 5+ point regression cycle-over-cycle warrants an operator review even if the absolute score is above the floor. |\n+\n+**Advisory.** Frontmatter delta, QA checklist delta, workflow-count delta. Surface in release notes; not a publish block.\n+\n+**Missing baseline.** If no prior snapshot exists for the scope, v0.5 release-readiness must either skip the trend check (first release) or treat it as advisory. It must not block on `null`.\n+\n+### 3. `npm run doctor` exit code\n+\n+CI readiness + branch / worktree hygiene check. v0.5 invokes it before publish.\n+\n+**Exit semantics.**\n+\n+| Exit code | Meaning |\n+|---|---|\n+| 0 | No check returned `fail`. Warnings (status `warn`) do not affect the exit code — the doctor script counts only `fail` results (`scripts/doctor.ts` lines 36–46). v0.5 must read stdout to discover warnings. |\n+| Non-zero (1) | At least one check returned `fail`. Doctor prints the failing task name and diagnostic output. |\n+\n+**Status tiers.** Each doctor check emits one of three statuses:\n+\n+| Status | Effect on exit code | What v0.5 should do |\n+|---|---|---|\n+| `pass` | none | Nothing. Check succeeded. |\n+| `warn` | none — exit code stays 0 | Advisory. Surface in release notes; do not block publish by default. |\n+| `fail` | counted; exit code becomes 1 if any | Hard publish block. |\n+\n+**What doctor enforces** (per v0.4 §New, §Improved). The status column reflects current implementation:\n+\n+| Check | Source | Status when degraded |\n+|---|---|---|\n+| Node / npm / git availability and Node ≥ 20 | `scripts/doctor.ts` | `fail` |\n+| Branch readiness (ahead / behind / topic vs. integration) | `scripts/lib/doctor.ts` `branchReadinessCheck` | `warn` (most cases) or `fail` (only when `git branch --show-current` fails — i.e. not in a git checkout). A topic branch with no upstream returns `pass` (`scripts/doctor.ts` `checkGitBranch`); divergence vs. upstream returns `warn`. |",
      "path": "specs/version-0-5-plan/v04-handoff.md",
      "commit_id": "164923b9551476f202426b6553c3a2308195b586",
      "original_commit_id": "164923b9551476f202426b6553c3a2308195b586",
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
      "body": "**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Correct branch-failure condition in doctor contract**\n\nThis row states branch readiness only fails when `git branch --show-current` fails, but `branchReadinessCheck` also returns `fail` when running on `main`/`develop` with local commits ahead of upstream (`scripts/lib/doctor.ts` lines 164–170). If v0.5 implements gating from this handoff as written, it will treat an integration-branch-ahead failure as advisory and misclassify a real publish blocker.\n\nUseful? React with 👍 / 👎.",
      "created_at": "2026-05-01T20:56:18Z",
      "updated_at": "2026-05-01T20:56:18Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/170#discussion_r3175191650",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/170",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3175191650"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/170#discussion_r3175191650"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/170"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3175191650/reactions",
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
      "original_line": 116,
      "side": "RIGHT",
      "author_association": "NONE",
      "original_position": 116,
      "position": 1,
      "subject_type": "line"
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3175191655",
      "pull_request_review_id": 4213394397,
      "id": 3175191655,
      "node_id": "PRRC_kwDOSNUxQM69QZRn",
      "diff_hunk": "@@ -0,0 +1,194 @@\n+---\n+title: v0.4 to v0.5 release-quality handoff\n+feature: version-0-5-plan\n+stage: research\n+status: accepted\n+owner: release-manager\n+created: 2026-05-01\n+updated: 2026-05-01\n+---\n+\n+# v0.4 to v0.5 release-quality handoff\n+\n+The consumption contract for the machine-readable quality signals v0.5 release-readiness must read before any GitHub Release or GitHub Package publish.\n+\n+This doc is the canonical input for T-V05-004 (release readiness check), T-V05-005 (release readiness tests), T-V05-008 (release operator guide), and T-V05-010 (release dry run). It satisfies SPEC-V05-008 and REQ-V05-010 by naming exactly what a publish workflow consumes, what each signal means, and which exit conditions block a publish versus require an operator waiver.\n+\n+Upstream of this doc:\n+\n+- The v0.4 release notes (`specs/version-0-4-plan/release-notes.md` §Validation baseline for v0.5) list which surfaces v0.4 ships for v0.5.\n+- This doc is the v0.5 side: it pins the API shape, exit semantics, blocker rules, and test fixture expectations that v0.5 release-readiness automation depends on.\n+\n+Cross-references rather than duplicating documentation:\n+\n+- Workflow file contract and CI ≡ local rule: [`docs/pr-ci-gate.md`](../../docs/pr-ci-gate.md) §Required gate, §Workflow file contract.\n+- Metric semantics and what each metric must not be used to infer: [`docs/quality-metrics.md`](../../docs/quality-metrics.md) §Metric interpretation.\n+- The implementing types: [`scripts/lib/quality-metrics.ts`](../../scripts/lib/quality-metrics.ts) (`QualityMetrics`, `MaturityAssessment`, `WorkflowMetric`, `QualityTrend`).\n+\n+If this doc and any of the three sources above disagree, the source documents win and this doc must be updated.\n+\n+## Signals v0.5 consumes\n+\n+Four surfaces. v0.5 release-readiness reads all four; any one of the listed blocker conditions stops a publish unless the human release operator records an explicit waiver in the release artifacts (per REQ-V05-010 acceptance criteria).\n+\n+### 1. `npm run quality:metrics --json`\n+\n+Canonical machine-readable workflow health snapshot. v0.5 invokes the script with the `--json` flag and parses the resulting JSON.\n+\n+**Shape.** `QualityMetrics` (declared at [`scripts/lib/quality-metrics.ts:69`](../../scripts/lib/quality-metrics.ts)). Top-level keys:\n+\n+| Key | Type | What it carries |\n+|---|---|---|\n+| `generatedAt` | ISO timestamp | When the snapshot ran. v0.5 records this with the publish artifact for traceability. |\n+| `root` | string | Absolute repo path. Informational. |\n+| `scope` | string | `\"repository\"` for repo-wide runs, `\"feature:<slug>\"` when `--feature` is passed. |\n+| `summary.workflowCount` | number | Workflow-state files scanned. |\n+| `summary.overallScore` | number 0..1 | Average stage-aware score across workflows. |\n+| `summary.maturity` | `MaturityAssessment` | `level` (0..5; `0` = `Uninstrumented`, returned when no workflow evidence exists), `name`, `summary`, `evidence[]`, `gaps[]`, `nextStep`. |\n+| `summary.checklistGaps` | number | QA checklist gaps / nonconformities. |\n+| `workflows[]` | `WorkflowMetric[]` | Per-feature row: `feature`, `area`, `status`, `currentStage`, `stageScore`, `blockers` (integer item count for that workflow), `openClarifications` (integer item count for that workflow), plus coverage ratios for frontmatter / requirement chain / test coverage / EARS. |\n+| `signals.activeBlockers[]` | string[] | One entry **per workflow** that has any unresolved blockers, formatted `<feature> (<workflow-state path>)`. The string array carries workflow identity, not item count — to count items, sum `workflows[].blockers`. |\n+| `signals.openClarifications[]` | string[] | One entry **per workflow** that has any unresolved `[ ] CLAR-<area>-<n>` lines, formatted `<feature> (<workflow-state path>)`. To count items, sum `workflows[].openClarifications`. |\n+| `signals.missingFrontmatter[]` | string[] | Markdown files missing required frontmatter. One entry per file. |\n+\n+**Exit semantics.** The script always exits 0 on a successful run. The JSON itself is the signal — v0.5 must not infer pass / fail from the exit code. A non-zero exit means the script crashed (filesystem error, malformed workflow-state YAML), which is itself a release blocker because the snapshot is unusable.\n+\n+**`--feature <slug>` flag.** Use the `--` separator (`npm run quality:metrics -- --json --feature <slug>`) when invoking through `npm run`; bare `--feature=<slug>` after `npm run quality:metrics` is silently swallowed by the npm CLI and the script falls back to repo scope. v0.5 release-readiness should call `tsx scripts/quality-metrics.ts --json --feature <slug>` directly to avoid the trap. Documented in v0.4 release notes §Verification steps.\n+\n+**Blocker rules v0.5 should enforce.** v0.4 does not gate on these — it reports them. v0.5 release-readiness owns the enforcement logic:\n+\n+| Field | Block publish when | Reason |\n+|---|---|---|\n+| `signals.activeBlockers.length` (or `sum(workflows[].blockers)` for item-level cardinality) | > 0 | Any workflow with unresolved blockers signals a feature paused for cause; releasing past it is the regression we want to prevent. The string array length is workflow count; the per-workflow integer is item count. v0.5 should pick the cardinality that matches the gate it is enforcing (workflow-level vs. item-level). |\n+| `signals.openClarifications.length` (or `sum(workflows[].openClarifications)` for item-level cardinality) | > 0 for the feature being released | Unresolved clarification = unresolved spec ambiguity per Article I.4. Same workflow-vs-item cardinality note as blockers. |\n+| `summary.overallScore` (repo scope) | < threshold | Threshold is a v0.5 decision (release-readiness check task); recommend 0.85 as the initial floor based on v0.4 observed 0.915. |\n+| `summary.maturity.level` | < 3 (treats `0` `Uninstrumented` and `1` `Initial` and `2` `Repeatable` all as block) | Below Level 3 (Traceable) the lifecycle has gaps the release process depends on. v0.4 currently reports Level 3. Level `0` (`Uninstrumented`) is expected only on first-run / new-scope cases and is a hard block: nothing useful can be said about a release with zero workflow evidence. |",
      "path": "specs/version-0-5-plan/v04-handoff.md",
      "commit_id": "164923b9551476f202426b6553c3a2308195b586",
      "original_commit_id": "164923b9551476f202426b6553c3a2308195b586",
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
      "body": "**<sub><sub>![P3 Badge](https://img.shields.io/badge/P3-lightgrey?style=flat)</sub></sub>  Align maturity-level names with shipped metrics schema**\n\nThe contract maps level 1/2 to `Initial`/`Repeatable`, but the actual emitted maturity names are `Documented`/`Managed` (`scripts/lib/quality-metrics.ts` lines 456 and 462, and `docs/quality-metrics.md` table). This mismatch can break v0.5 assertions or operator guidance that validates both level and name from the JSON payload.\n\nUseful? React with 👍 / 👎.",
      "created_at": "2026-05-01T20:56:18Z",
      "updated_at": "2026-05-01T20:56:18Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/170#discussion_r3175191655",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/170",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3175191655"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/170#discussion_r3175191655"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/170"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3175191655/reactions",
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
      "original_line": 65,
      "side": "RIGHT",
      "author_association": "NONE",
      "original_position": 65,
      "position": 1,
      "subject_type": "line"
    }
  ]
}
```

</details>
